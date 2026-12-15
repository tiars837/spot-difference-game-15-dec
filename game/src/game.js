// Game state and rules: levels, timer, scoring, combos, hints and stars.
// Rendering and DOM live elsewhere; this module only decides what happens.

import { LEVELS } from './levels.js';

export const FIND_POINTS = 100;
export const MISS_TIME_PENALTY = 5;
export const MISS_POINTS = 25;
export const HINT_POINTS = 50;
export const COMBO_WINDOW_MS = 6000;

export function createGame() {
  return {
    screen: 'menu', // menu | playing | paused | levelComplete | timeUp | gameComplete
    levelIndex: 0,
    unlocked: 0,
    score: 0,
    levelScoreStart: 0,
    found: new Set(),
    misses: 0,
    hintsLeft: 0,
    hintsUsed: 0,
    combo: 0,
    lastFindAt: 0,
    timeLeft: 0,
    stars: LEVELS.map(() => 0),
    bestCombo: 0,
    totalFound: 0,
    totalMisses: 0,
  };
}

export function currentLevel(game) {
  return LEVELS[game.levelIndex];
}

export function remainingCount(game) {
  return currentLevel(game).differences.length - game.found.size;
}

export function startLevel(game, index, now) {
  game.levelIndex = index;
  game.screen = 'playing';
  game.found = new Set();
  game.misses = 0;
  game.hintsUsed = 0;
  game.hintsLeft = currentLevel(game).hints;
  game.combo = 0;
  game.lastFindAt = 0;
  game.timeLeft = currentLevel(game).seconds;
  game.levelScoreStart = game.score;
  game.startedAt = now;
}

export function startRun(game, now) {
  game.score = 0;
  game.totalFound = 0;
  game.totalMisses = 0;
  game.bestCombo = 0;
  game.stars = LEVELS.map(() => 0);
  game.unlocked = Math.max(game.unlocked, 0);
  startLevel(game, 0, now);
}

// Try to mark a point (panel units) on either picture. Returns what happened
// so the caller can play sounds and spawn effects.
export function attemptMark(game, x, y, now) {
  if (game.screen !== 'playing') return { kind: 'ignored' };
  const level = currentLevel(game);
  let nearest = null;
  let nearestDist = Infinity;
  level.differences.forEach((diff, i) => {
    if (game.found.has(i)) return;
    const dist = Math.hypot(diff.x - x, diff.y - y);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearest = { diff, index: i };
    }
  });
  const reach = nearest ? (nearest.diff.r || level.radius) : level.radius;
  if (nearest && nearestDist <= reach) {
    game.found.add(nearest.index);
    game.totalFound += 1;
    game.combo = now - game.lastFindAt <= COMBO_WINDOW_MS ? game.combo + 1 : 1;
    game.lastFindAt = now;
    game.bestCombo = Math.max(game.bestCombo, game.combo);
    const points = FIND_POINTS * game.combo;
    game.score += points;
    const done = game.found.size === level.differences.length;
    return {
      kind: 'found', index: nearest.index, diff: nearest.diff,
      points, combo: game.combo, done,
    };
  }
  game.misses += 1;
  game.totalMisses += 1;
  game.combo = 0;
  game.score = Math.max(0, game.score - MISS_POINTS);
  game.timeLeft = Math.max(0, game.timeLeft - MISS_TIME_PENALTY);
  return { kind: 'miss', x, y };
}

export function useHint(game) {
  if (game.screen !== 'playing' || game.hintsLeft <= 0) return null;
  const level = currentLevel(game);
  const unfound = level.differences
    .map((diff, i) => ({ diff, index: i }))
    .filter((entry) => !game.found.has(entry.index));
  if (unfound.length === 0) return null;
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.score = Math.max(0, game.score - HINT_POINTS);
  // Hint at the unfound difference nearest the middle of the picture, so the
  // pulse is easy to spot on both panels.
  unfound.sort((a, b) => {
    const da = Math.hypot(a.diff.x - 300, a.diff.y - 225);
    const db = Math.hypot(b.diff.x - 300, b.diff.y - 225);
    return da - db;
  });
  return unfound[0];
}

export function starsForLevel(game) {
  const slips = game.misses + game.hintsUsed;
  if (slips === 0) return 3;
  if (slips <= 3) return 2;
  return 1;
}

export function finishLevel(game) {
  const bonus = Math.round(game.timeLeft) * 2;
  game.score += bonus;
  const stars = starsForLevel(game);
  game.stars[game.levelIndex] = Math.max(game.stars[game.levelIndex], stars);
  game.unlocked = Math.max(game.unlocked, Math.min(game.levelIndex + 1, LEVELS.length - 1));
  const isLast = game.levelIndex === LEVELS.length - 1;
  game.screen = isLast ? 'gameComplete' : 'levelComplete';
  return { bonus, stars, isLast };
}

export function tickTimer(game, dtSeconds) {
  if (game.screen !== 'playing') return false;
  game.timeLeft = Math.max(0, game.timeLeft - dtSeconds);
  if (game.timeLeft <= 0) {
    game.screen = 'timeUp';
    return true;
  }
  return false;
}

export function formatClock(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}
