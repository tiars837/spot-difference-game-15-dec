// Panel rendering: each scene is painted once into an offscreen canvas per
// side, then every frame blits it and draws markers, pulses and the keyboard
// crosshair on top.

import { PANEL_W, PANEL_H, ring, circle, line } from './paint.js';
import { makeRng } from './rng.js';

export const SCALE = 2; // backing-store pixels per panel unit

export function paintPanel(level, variant) {
  const canvas = document.createElement('canvas');
  canvas.width = PANEL_W * SCALE;
  canvas.height = PANEL_H * SCALE;
  const ctx = canvas.getContext('2d');
  ctx.scale(SCALE, SCALE);
  const flags = {};
  if (variant) {
    for (const diff of level.differences) flags[diff.flag] = true;
  }
  level.draw(ctx, flags, makeRng(level.seed));
  return canvas;
}

function drawFoundRing(ctx, x, y, r, age) {
  // A satisfying double ring that pops in, then settles.
  const pop = age < 0.35 ? 1 + Math.sin((age / 0.35) * Math.PI) * 0.45 : 1;
  const radius = r * pop;
  ctx.save();
  ctx.shadowColor = 'rgba(40, 20, 10, 0.45)';
  ctx.shadowBlur = 5;
  ring(ctx, x, y, radius, '#ffffff', 5.5);
  ring(ctx, x, y, radius, '#e4572e', 3);
  ctx.restore();
  // Tick badge at the ring's shoulder.
  const bx = x + radius * 0.72;
  const by = y - radius * 0.72;
  circle(ctx, bx, by, 10, '#2a9d8f');
  ring(ctx, bx, by, 10, '#ffffff', 2.4);
  line(ctx, bx - 4.5, by + 0.5, bx - 1.2, by + 4, '#ffffff', 2.6);
  line(ctx, bx - 1.2, by + 4, bx + 5, by - 3.6, '#ffffff', 2.6);
}

function drawSparkles(ctx, x, y, r, age) {
  if (age > 0.7) return;
  const t = age / 0.7;
  for (let i = 0; i < 10; i += 1) {
    const a = (i / 10) * Math.PI * 2 + 0.4;
    const dist = r * (0.7 + t * 0.9);
    const px = x + Math.cos(a) * dist;
    const py = y + Math.sin(a) * dist;
    circle(ctx, px, py, 3.4 * (1 - t) + 0.6, `rgba(255, 205, 90, ${1 - t})`);
  }
}

function drawMissMark(ctx, x, y, age) {
  const alpha = Math.max(0, 1 - age / 0.9);
  if (alpha <= 0) return;
  const s = 13;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.shadowColor = 'rgba(40, 10, 10, 0.5)';
  ctx.shadowBlur = 4;
  line(ctx, x - s, y - s, x + s, y + s, '#ffffff', 6.5);
  line(ctx, x + s, y - s, x - s, y + s, '#ffffff', 6.5);
  line(ctx, x - s, y - s, x + s, y + s, '#c0392b', 3.6);
  line(ctx, x + s, y - s, x - s, y + s, '#c0392b', 3.6);
  ctx.restore();
}

function drawHintPulse(ctx, x, y, r, age) {
  const t = (age % 1.1) / 1.1;
  const radius = r * (0.55 + t * 0.85);
  ctx.save();
  ctx.globalAlpha = 1 - t * 0.75;
  ring(ctx, x, y, radius, '#ffd98a', 4.5);
  ring(ctx, x, y, radius, '#e8913a', 2);
  ctx.restore();
  circle(ctx, x, y, 4, '#ffd98a');
}

function drawCrosshair(ctx, x, y, now) {
  const r = 20 + Math.sin(now / 240) * 2.5;
  ctx.save();
  ctx.shadowColor = 'rgba(30, 20, 40, 0.55)';
  ctx.shadowBlur = 4;
  ring(ctx, x, y, r, '#ffffff', 4.5);
  ring(ctx, x, y, r, '#2a9d8f', 2.4);
  line(ctx, x - r - 7, y, x - r + 6, y, '#2a9d8f', 3);
  line(ctx, x + r - 6, y, x + r + 7, y, '#2a9d8f', 3);
  line(ctx, x, y - r - 7, x, y - r + 6, '#2a9d8f', 3);
  line(ctx, x, y + r - 6, x, y + r + 7, '#2a9d8f', 3);
  circle(ctx, x, y, 2.6, '#e4572e');
  ctx.restore();
}

// view: { level, found:Set, foundAt:Map(index->ms), misses:[{x,y,at}],
//         hint:{index, at}|null, crosshair:{x,y,active}|null, now }
export function drawPanel(ctx, image, view) {
  ctx.save();
  ctx.scale(SCALE, SCALE);
  ctx.drawImage(image, 0, 0, PANEL_W, PANEL_H);
  const { level, now } = view;
  level.differences.forEach((diff, i) => {
    if (!view.found.has(i)) return;
    const age = (now - (view.foundAt.get(i) || 0)) / 1000;
    const r = Math.max(24, (diff.r || level.radius) * 0.82);
    drawFoundRing(ctx, diff.x, diff.y, r, age);
    drawSparkles(ctx, diff.x, diff.y, r, age);
  });
  if (view.hint) {
    const diff = level.differences[view.hint.index];
    const age = (now - view.hint.at) / 1000;
    if (age < 2.4) drawHintPulse(ctx, diff.x, diff.y, diff.r || level.radius, age);
  }
  for (const miss of view.misses) {
    drawMissMark(ctx, miss.x, miss.y, (now - miss.at) / 1000);
  }
  if (view.crosshair && view.crosshair.active) {
    drawCrosshair(ctx, view.crosshair.x, view.crosshair.y, now);
  }
  ctx.restore();
}
