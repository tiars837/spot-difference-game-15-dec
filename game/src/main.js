// Twin Lanterns: page wiring, input (mouse and keyboard), the render loop and
// the overlay screens. Rules live in game.js, painting in scenes.js/render.js.

import { LEVELS, totalDifferences } from './levels.js';
import {
  createGame, currentLevel, remainingCount, startLevel, startRun,
  attemptMark, useHint, finishLevel, tickTimer, formatClock,
} from './game.js';
import { paintPanel, drawPanel } from './render.js';
import {
  playFind, playMiss, playHint, playTick, playClick, playFanfare, playTimeUp,
  setMuted, isMuted,
} from './audio.js';

const params = new URLSearchParams(location.search);
const SHOT = params.get('shot');

const els = {
  levelLabel: document.getElementById('level-label'),
  levelName: document.getElementById('level-name'),
  counter: document.getElementById('counter'),
  pips: document.getElementById('pips'),
  clock: document.getElementById('clock'),
  timerFill: document.getElementById('timer-fill'),
  score: document.getElementById('score'),
  combo: document.getElementById('combo'),
  left: document.getElementById('panel-left'),
  right: document.getElementById('panel-right'),
  toast: document.getElementById('toast'),
  overlay: document.getElementById('overlay'),
  hint: document.getElementById('btn-hint'),
  hintCount: document.getElementById('hint-count'),
  pause: document.getElementById('btn-pause'),
  restart: document.getElementById('btn-restart'),
  mute: document.getElementById('btn-mute'),
  levelDots: document.getElementById('level-dots'),
};

const game = createGame();
let panelImages = [null, null];
let foundAt = new Map();
let missMarks = [[], []];
let hintMark = null;
let toastTimer = 0;
let lastTickSecond = -1;
const crosshair = { x: 300, y: 225, panel: 1, active: false };

function loadLevelPanels() {
  const level = currentLevel(game);
  panelImages = [paintPanel(level, false), paintPanel(level, true)];
  foundAt = new Map();
  missMarks = [[], []];
  hintMark = null;
  crosshair.x = 300;
  crosshair.y = 225;
}

function showToast(text, ms = 2200) {
  els.toast.textContent = text;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('show'), ms);
}

function refreshHud() {
  const level = currentLevel(game);
  const total = level.differences.length;
  const found = game.found.size;
  const remain = remainingCount(game);
  els.levelLabel.textContent = `Level ${game.levelIndex + 1} of ${LEVELS.length}`;
  els.levelName.textContent = level.name;
  els.counter.textContent = `${found} of ${total} found · ${remain} remain${remain === 1 ? 's' : ''}`;
  els.pips.innerHTML = level.differences
    .map((_, i) => `<span class="pip${game.found.has(i) ? ' found' : ''}"></span>`)
    .join('');
  els.clock.textContent = formatClock(game.timeLeft);
  const frac = Math.max(0, Math.min(1, game.timeLeft / level.seconds));
  els.timerFill.style.width = `${frac * 100}%`;
  const low = game.timeLeft <= 20 && game.screen === 'playing';
  els.timerFill.classList.toggle('low', low);
  els.clock.classList.toggle('low', low);
  els.score.textContent = game.score.toLocaleString('en-US');
  els.combo.textContent = game.combo >= 2 ? `Combo ×${game.combo}` : '';
  els.hintCount.textContent = game.hintsLeft;
  els.hint.disabled = game.screen !== 'playing' || game.hintsLeft <= 0;
  els.pause.textContent = game.screen === 'paused' ? 'Resume' : 'Pause';
  els.levelDots.innerHTML = LEVELS.map((lvl, i) => {
    const cls = i === game.levelIndex ? 'current' : (game.stars[i] > 0 ? 'done' : '');
    const locked = i > game.unlocked && game.stars[i] === 0;
    return `<button type="button" class="level-dot ${cls}" data-level="${i}" ${locked ? 'disabled' : ''} title="${lvl.name}" aria-label="${lvl.name}"></button>`;
  }).join('');
  els.levelDots.querySelectorAll('.level-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      const index = Number(dot.dataset.level);
      playClick();
      game.score = game.levelScoreStart;
      beginLevel(index);
    });
  });
}

function starsHtml(stars) {
  return [1, 2, 3].map((i) => `<span class="${i <= stars ? 'lit' : ''}">★</span>`).join('');
}

function showOverlay(html) {
  els.overlay.innerHTML = html;
  els.overlay.classList.add('show');
}

function hideOverlay() {
  els.overlay.classList.remove('show');
  els.overlay.innerHTML = '';
}

function menuOverlay() {
  const levelButtons = LEVELS.map((lvl, i) => {
    const locked = i > game.unlocked && game.stars[i] === 0;
    const stars = game.stars[i] > 0 ? '★'.repeat(game.stars[i]) : '· · ·';
    return `<button type="button" data-start="${i}" ${locked ? 'disabled' : ''}>${lvl.name.split(' ')[0]}<span class="lvl-stars">${stars}</span></button>`;
  }).join('');
  showOverlay(`
    <div class="card">
      <h2>Twin Lanterns</h2>
      <p class="card-tagline">Two pictures, lit by the same lantern — almost.</p>
      <p>Each pair of pictures hides a handful of quiet changes. Find them all
      before the light runs out, across ${LEVELS.length} scenes and
      ${totalDifferences()} differences.</p>
      <ul class="rules">
        <li><strong>Click</strong> either picture where the two differ.</li>
        <li>A wrong click costs <strong>5 seconds</strong> and breaks your combo.</li>
        <li>Quick finds in a row build a <strong>combo multiplier</strong>.</li>
        <li><strong>Hints</strong> pulse around a difference you have not found.</li>
        <li>Keyboard: arrows move the ring, <strong>Enter</strong> marks, <strong>Tab</strong> switches picture.</li>
      </ul>
      <div class="card-actions">
        <button type="button" class="primary" id="ov-start">Light the lanterns</button>
      </div>
      <div class="level-select">${levelButtons}</div>
    </div>`);
  document.getElementById('ov-start').addEventListener('click', () => {
    playClick();
    startRun(game, performance.now());
    loadLevelPanels();
    hideOverlay();
    refreshHud();
    showToast(currentLevel(game).tagline, 2600);
  });
  els.overlay.querySelectorAll('[data-start]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playClick();
      game.score = 0;
      beginLevel(Number(btn.dataset.start));
    });
  });
}

function levelCompleteOverlay(result) {
  const level = currentLevel(game);
  showOverlay(`
    <div class="card">
      <h2>${level.name} — solved</h2>
      <div class="stars">${starsHtml(result.stars)}</div>
      <p>Every difference found. Time bonus <strong>+${result.bonus}</strong>.</p>
      <p class="big-score">${game.score.toLocaleString('en-US')} points</p>
      <div class="card-actions">
        <button type="button" id="ov-replay">Replay level</button>
        <button type="button" class="primary" id="ov-next">Next: ${LEVELS[game.levelIndex + 1].name}</button>
      </div>
    </div>`);
  document.getElementById('ov-next').addEventListener('click', () => {
    playClick();
    beginLevel(game.levelIndex + 1);
  });
  document.getElementById('ov-replay').addEventListener('click', () => {
    playClick();
    game.score = game.levelScoreStart;
    beginLevel(game.levelIndex);
  });
}

function timeUpOverlay() {
  const level = currentLevel(game);
  const remain = remainingCount(game);
  showOverlay(`
    <div class="card">
      <h2>The light ran out</h2>
      <p class="card-tagline">${level.name}</p>
      <p>${remain} difference${remain === 1 ? '' : 's'} stayed hidden. The lanterns can be lit again.</p>
      <p class="big-score">${game.score.toLocaleString('en-US')} points</p>
      <div class="card-actions">
        <button type="button" id="ov-menu">Menu</button>
        <button type="button" class="primary" id="ov-retry">Try again</button>
      </div>
    </div>`);
  document.getElementById('ov-retry').addEventListener('click', () => {
    playClick();
    game.score = game.levelScoreStart;
    beginLevel(game.levelIndex);
  });
  document.getElementById('ov-menu').addEventListener('click', () => {
    playClick();
    game.screen = 'menu';
    menuOverlay();
    refreshHud();
  });
}

function gameCompleteOverlay(result) {
  const totalStars = game.stars.reduce((a, b) => a + b, 0);
  showOverlay(`
    <div class="card">
      <h2>All lanterns lit</h2>
      <div class="stars">${starsHtml(result.stars)}</div>
      <p>You found your way through every scene — ${game.totalFound} differences,
      ${game.totalMisses} wrong clicks, best combo ×${game.bestCombo}.</p>
      <p>${totalStars} of ${LEVELS.length * 3} stars</p>
      <p class="big-score">${game.score.toLocaleString('en-US')} points</p>
      <div class="card-actions">
        <button type="button" id="ov-menu">Menu</button>
        <button type="button" class="primary" id="ov-again">Play again</button>
      </div>
    </div>`);
  document.getElementById('ov-again').addEventListener('click', () => {
    playClick();
    startRun(game, performance.now());
    loadLevelPanels();
    hideOverlay();
    refreshHud();
  });
  document.getElementById('ov-menu').addEventListener('click', () => {
    playClick();
    game.screen = 'menu';
    menuOverlay();
    refreshHud();
  });
}

function pauseOverlay() {
  showOverlay(`
    <div class="card">
      <h2>Paused</h2>
      <p class="card-tagline">The pictures wait, patiently identical.</p>
      <div class="card-actions">
        <button type="button" id="ov-menu">Menu</button>
        <button type="button" class="primary" id="ov-resume">Keep hunting</button>
      </div>
    </div>`);
  document.getElementById('ov-resume').addEventListener('click', togglePause);
  document.getElementById('ov-menu').addEventListener('click', () => {
    playClick();
    game.screen = 'menu';
    menuOverlay();
    refreshHud();
  });
}

function beginLevel(index) {
  startLevel(game, index, performance.now());
  loadLevelPanels();
  hideOverlay();
  refreshHud();
  showToast(currentLevel(game).tagline, 2600);
}

function togglePause() {
  if (game.screen === 'playing') {
    game.screen = 'paused';
    pauseOverlay();
  } else if (game.screen === 'paused') {
    game.screen = 'playing';
    hideOverlay();
  } else {
    return;
  }
  playClick();
  refreshHud();
}

function markAt(panel, x, y) {
  const now = performance.now();
  const result = attemptMark(game, x, y, now);
  if (result.kind === 'found') {
    foundAt.set(result.index, now);
    playFind(result.combo);
    showToast(`${result.diff.label}  +${result.points}${result.combo >= 2 ? `  (combo ×${result.combo})` : ''}`);
    if (result.done) {
      const outcome = finishLevel(game);
      playFanfare();
      setTimeout(() => {
        if (outcome.isLast) gameCompleteOverlay(outcome);
        else levelCompleteOverlay(outcome);
        refreshHud();
      }, 650);
    }
  } else if (result.kind === 'miss') {
    missMarks[panel].push({ x, y, at: now });
    playMiss();
    showToast('Nothing changed there — 5 seconds lost', 1500);
    if (game.timeLeft <= 0 && game.screen === 'playing') {
      game.screen = 'timeUp';
      playTimeUp();
      timeUpOverlay();
    }
  }
  refreshHud();
}

function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 600,
    y: ((event.clientY - rect.top) / rect.height) * 450,
  };
}

[els.left, els.right].forEach((canvas, panel) => {
  canvas.addEventListener('pointerdown', (event) => {
    if (game.screen !== 'playing') return;
    crosshair.active = false;
    const point = panelPoint(canvas, event);
    markAt(panel, point.x, point.y);
  });
});

function requestHint() {
  const hint = useHint(game);
  if (!hint) return;
  hintMark = { index: hint.index, at: performance.now() };
  playHint();
  showToast('A lantern glows near something unfound…', 1800);
  refreshHud();
}

els.hint.addEventListener('click', requestHint);
els.pause.addEventListener('click', togglePause);
els.restart.addEventListener('click', () => {
  if (game.screen === 'menu') return;
  playClick();
  game.score = game.levelScoreStart;
  beginLevel(game.levelIndex);
});
els.mute.addEventListener('click', () => {
  setMuted(!isMuted());
  els.mute.innerHTML = isMuted() ? 'Sound off <span class="key">M</span>' : 'Sound on <span class="key">M</span>';
  if (!isMuted()) playClick();
});

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') { requestHint(); return; }
  if (key === 'p' || key === 'escape') { togglePause(); return; }
  if (key === 'm') { els.mute.click(); return; }
  if (key === 'r' && game.screen !== 'menu') { els.restart.click(); return; }
  if (game.screen !== 'playing') return;
  const step = event.shiftKey ? 3 : 15;
  let handled = true;
  if (key === 'arrowleft') crosshair.x = Math.max(8, crosshair.x - step);
  else if (key === 'arrowright') crosshair.x = Math.min(592, crosshair.x + step);
  else if (key === 'arrowup') crosshair.y = Math.max(8, crosshair.y - step);
  else if (key === 'arrowdown') crosshair.y = Math.min(442, crosshair.y + step);
  else if (key === 'tab') crosshair.panel = 1 - crosshair.panel;
  else if (key === 'enter' || key === ' ') markAt(crosshair.panel, crosshair.x, crosshair.y);
  else handled = false;
  if (handled) {
    crosshair.active = true;
    event.preventDefault();
  }
});

const ctxLeft = els.left.getContext('2d');
const ctxRight = els.right.getContext('2d');
let lastFrame = performance.now();

function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!SHOT && tickTimer(game, dt)) {
    playTimeUp();
    timeUpOverlay();
    refreshHud();
  }
  if (game.screen === 'playing' && game.timeLeft <= 10.5) {
    const second = Math.ceil(game.timeLeft);
    if (second !== lastTickSecond && second > 0) {
      lastTickSecond = second;
      playTick();
    }
  }
  if (game.screen === 'playing') refreshHud();
  const level = currentLevel(game);
  [ctxLeft, ctxRight].forEach((ctx, panel) => {
    drawPanel(ctx, panelImages[panel], {
      level,
      found: game.found,
      foundAt,
      misses: missMarks[panel],
      hint: hintMark,
      crosshair: crosshair.panel === panel ? crosshair : null,
      now,
    });
  });
  requestAnimationFrame(frame);
}

// Screenshot setups: a mid-hunt moment in four scenes, markers on the found
// differences and several still hiding, exactly as a player would see it.
const SHOTS = {
  cover: { level: 0, found: [0, 2, 3], score: 1250, timeLeft: 107, combo: 2 },
  market: { level: 1, found: [0, 1, 3, 5], score: 2400, timeLeft: 96, combo: 3 },
  orchard: { level: 2, found: [0, 1, 4, 5], score: 3300, timeLeft: 118, combo: 2 },
  night: { level: 3, found: [0, 1, 3, 5, 6], score: 4150, timeLeft: 132, combo: 2 },
  desk: { level: 4, found: [0, 2, 3, 5, 6, 9], score: 5900, timeLeft: 158, combo: 4 },
};

function setupShot(name) {
  const shot = SHOTS[name] || SHOTS.cover;
  game.unlocked = LEVELS.length - 1;
  game.stars = [3, 2, 3, 2, 0];
  startLevel(game, shot.level, performance.now());
  game.score = shot.score;
  game.levelScoreStart = shot.score;
  game.timeLeft = shot.timeLeft;
  game.combo = shot.combo;
  game.hintsLeft = 2;
  loadLevelPanels();
  const settled = performance.now() - 5000;
  for (const index of shot.found) {
    game.found.add(index);
    foundAt.set(index, settled);
  }
  hideOverlay();
  refreshHud();
}

if (SHOT) {
  setupShot(SHOT);
} else {
  const startAt = Math.min(Math.max(Number(params.get('level') || 1) - 1, 0), LEVELS.length - 1);
  game.unlocked = startAt;
  startLevel(game, startAt, performance.now());
  game.screen = 'menu';
  loadLevelPanels();
  menuOverlay();
  refreshHud();
}
requestAnimationFrame(frame);
