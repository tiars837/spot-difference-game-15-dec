// The five painted scenes. Each draw function takes the variant flags `v`:
// the left panel is drawn with every flag off, the right panel with every flag
// on, and each flag flips exactly one planted difference. Decorative scatter
// uses the seeded rng, reset for each panel, so both sides match elsewhere.

import {
  PANEL_W, PANEL_H, circle, ring, ellipse, rect, roundRect, poly, line, curve,
  star, heart, skyGradient, cloud, gull, pineTree, flower, softShadow,
} from './paint.js';
import { rngRange } from './rng.js';

function sailboat(ctx, x, y, scale, sail, hull, flagColor) {
  line(ctx, x, y, x, y - 58 * scale, '#4a3628', 3 * scale);
  poly(ctx, [[x + 3 * scale, y - 56 * scale], [x + 3 * scale, y - 6 * scale], [x + 34 * scale, y - 6 * scale]], sail);
  poly(ctx, [[x - 3 * scale, y - 50 * scale], [x - 3 * scale, y - 6 * scale], [x - 26 * scale, y - 6 * scale]], '#f6ead2');
  if (flagColor) {
    poly(ctx, [[x, y - 58 * scale], [x + 17 * scale, y - 53 * scale], [x, y - 48 * scale]], flagColor);
  }
  poly(ctx, [
    [x - 30 * scale, y], [x + 38 * scale, y], [x + 28 * scale, y + 13 * scale], [x - 20 * scale, y + 13 * scale],
  ], hull);
  rect(ctx, x - 30 * scale, y - 3 * scale, 68 * scale, 4 * scale, '#f6ead2');
}

function house(ctx, x, y, w, h, wall, roof, litWindow) {
  rect(ctx, x, y - h, w, h, wall);
  poly(ctx, [[x - 6, y - h], [x + w / 2, y - h - 26], [x + w + 6, y - h]], roof);
  rect(ctx, x + w / 2 - 7, y - 26, 14, 26, '#5b4232');
  const win = litWindow ? '#ffd98a' : '#33415e';
  rect(ctx, x + 9, y - h + 16, 15, 17, win);
  rect(ctx, x + w - 24, y - h + 16, 15, 17, '#ffd98a');
  line(ctx, x + 16.5, y - h + 16, x + 16.5, y - h + 33, '#5b4232', 2);
  line(ctx, x + w - 16.5, y - h + 16, x + w - 16.5, y - h + 33, '#5b4232', 2);
}

export function drawHarbor(ctx, v, rng) {
  skyGradient(ctx, [[0, '#2e3a67'], [0.45, '#8a4a72'], [0.72, '#d96f5e'], [1, '#f2a65a']], 305);
  // Sun low over the water, with a soft halo.
  circle(ctx, 150, 272, 58, 'rgba(255, 190, 110, 0.25)');
  circle(ctx, 150, 272, 40, 'rgba(255, 205, 130, 0.35)');
  circle(ctx, 150, 272, 31, '#ffd98a');
  cloud(ctx, 105, 66, 1.05, 'rgba(238, 170, 180, 0.85)');
  cloud(ctx, 335, 48, 0.8, 'rgba(226, 150, 175, 0.8)');
  cloud(ctx, 505, 92, 0.95, 'rgba(238, 170, 180, 0.85)');
  cloud(ctx, 430, 150, 0.6, 'rgba(240, 180, 170, 0.7)');
  gull(ctx, 88, 122, 1, '#3a3350');
  gull(ctx, 152, 100, 0.8, '#3a3350');
  if (!v.gull) gull(ctx, 208, 134, 1.1, '#3a3350');
  gull(ctx, 432, 82, 0.9, '#3a3350');
  gull(ctx, 478, 118, 0.7, '#3a3350');
  // Sea.
  const sea = ctx.createLinearGradient(0, 300, 0, PANEL_H);
  sea.addColorStop(0, '#7a5a74');
  sea.addColorStop(0.25, '#41597a');
  sea.addColorStop(1, '#1d3550');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 300, PANEL_W, PANEL_H - 300);
  // Sun glitter path.
  for (let i = 0; i < 46; i += 1) {
    const y = 308 + rng() * 128;
    const spread = 14 + (y - 300) * 0.55;
    const x = 150 + rngRange(rng, -spread, spread);
    const w = rngRange(rng, 8, 30);
    line(ctx, x - w / 2, y, x + w / 2, y, 'rgba(255, 205, 140, 0.55)', 2.4);
  }
  for (let i = 0; i < 30; i += 1) {
    const x = rng() * PANEL_W;
    const y = 312 + rng() * 126;
    const w = rngRange(rng, 10, 34);
    line(ctx, x, y, x + w, y, 'rgba(190, 215, 240, 0.28)', 2);
  }
  // Shore with houses, left.
  poly(ctx, [[0, 318], [215, 306], [235, 450], [0, 450]], '#4c3a52');
  poly(ctx, [[0, 318], [215, 306], [222, 340], [0, 352]], '#5d4763');
  house(ctx, 18, 318, 52, 58, '#e8dcc8', '#9c4a4a', true);
  house(ctx, 82, 312, 58, 68, '#d9c6a8', '#6e4a63', v.window);
  house(ctx, 152, 320, 48, 50, '#e8dcc8', '#9c4a4a', true);
  // Pier posts.
  for (let i = 0; i < 5; i += 1) {
    rect(ctx, 28 + i * 34, 392 + (i % 2) * 8, 7, 44, '#3a2c3e');
  }
  rect(ctx, 18, 390, 170, 7, '#4a3a4e');
  // Boats.
  sailboat(ctx, 252, 348, 1, '#f6ead2', '#9c4a4a', v.flag ? null : '#e4572e');
  sailboat(ctx, 368, 380, 0.82, '#7fc4bd', '#31556e', '#f2c14e');
  sailboat(ctx, 105, 402, 0.6, '#f6ead2', '#6e4a63', null);
  // Buoy.
  const buoyTop = v.buoy ? '#2a9d8f' : '#e4572e';
  const buoyMid = v.buoy ? '#e4572e' : '#f6ead2';
  ellipse(ctx, 432, 418, 20, 6, 'rgba(20, 30, 50, 0.35)');
  poly(ctx, [[418, 416], [446, 416], [440, 396], [424, 396]], buoyMid);
  poly(ctx, [[424, 396], [440, 396], [436, 382], [428, 382]], buoyTop);
  circle(ctx, 432, 378, 5, '#ffd98a');
  // Rocks and lighthouse, right.
  poly(ctx, [[452, 450], [478, 372], [520, 348], [566, 372], [600, 402], [600, 450]], '#3c3049');
  poly(ctx, [[478, 372], [520, 348], [548, 366], [512, 392], [486, 398]], '#4c3d5c');
  const tx = 522;
  poly(ctx, [[tx - 21, 356], [tx - 14, 168], [tx + 14, 168], [tx + 21, 356]], '#f2e8d8');
  poly(ctx, [[tx - 19.4, 316], [tx - 17.8, 272], [tx + 17.8, 272], [tx + 19.4, 316]], '#c94f4f');
  poly(ctx, [[tx - 16.4, 232], [tx - 15.2, 196], [tx + 15.2, 196], [tx + 16.4, 232]], '#c94f4f');
  rect(ctx, tx - 17, 158, 34, 12, '#33415e');
  rect(ctx, tx - 12, 130, 24, 28, '#ffd98a');
  line(ctx, tx, 130, tx, 158, '#33415e', 3);
  poly(ctx, [[tx - 16, 130], [tx, 108], [tx + 16, 130]], '#33415e');
  circle(ctx, tx, 104, 4, '#33415e');
  rect(ctx, tx - 6, 322, 12, 34, '#33415e');
  circle(ctx, tx, 286, 6, '#ffd98a');
  if (v.beam) {
    poly(ctx, [[tx - 10, 138], [tx - 10, 152], [330, 268], [318, 218]], 'rgba(255, 222, 140, 0.4)');
    circle(ctx, tx, 144, 20, 'rgba(255, 222, 140, 0.45)');
  }
}

function stall(ctx, cx, awningA, awningB, counter) {
  // Posts and counter.
  rect(ctx, cx - 82, 232, 7, 118, '#6b4a33');
  rect(ctx, cx + 75, 232, 7, 118, '#6b4a33');
  rect(ctx, cx - 88, 306, 176, 14, '#8a6242');
  rect(ctx, cx - 82, 320, 164, 34, counter);
  for (let i = 0; i < 5; i += 1) line(ctx, cx - 82 + i * 41, 320, cx - 82 + i * 41, 354, 'rgba(60,40,25,0.35)', 2);
  // Striped awning with a scalloped edge.
  const top = 196;
  const bottom = 240;
  for (let i = 0; i < 8; i += 1) {
    const x0 = cx - 96 + i * 24;
    poly(ctx, [
      [x0 + 8, top], [x0 + 32, top], [x0 + 24, bottom], [x0, bottom],
    ], i % 2 === 0 ? awningA : awningB);
    circle(ctx, x0 + 12, bottom, 12, i % 2 === 0 ? awningA : awningB);
  }
  rect(ctx, cx - 88, top - 6, 176, 8, '#6b4a33');
}

function crate(ctx, x, y, fruitColors, rng) {
  rect(ctx, x - 34, y - 16, 68, 22, '#a87c50');
  rect(ctx, x - 34, y - 16, 68, 6, '#8a6242');
  for (let row = 0; row < 2; row += 1) {
    for (let i = 0; i < 5; i += 1) {
      const fx = x - 24 + i * 12 + (row ? 6 : 0);
      const fy = y - 20 - row * 11;
      circle(ctx, fx, fy, 7, fruitColors[(i + row) % fruitColors.length]);
      circle(ctx, fx - 2, fy - 2, 2, 'rgba(255,255,255,0.5)');
    }
  }
  void rng;
}

function lantern(ctx, x, y, color) {
  line(ctx, x, y - 26, x, y - 12, '#6b4a33', 2);
  ellipse(ctx, x, y, 11, 14, color);
  ellipse(ctx, x, y, 6, 14, 'rgba(255,255,255,0.28)');
  rect(ctx, x - 6, y - 16, 12, 4, '#6b4a33');
  rect(ctx, x - 6, y + 12, 12, 4, '#6b4a33');
  line(ctx, x, y + 16, x, y + 24, '#c94f4f', 3);
}

export function drawMarket(ctx, v, rng) {
  skyGradient(ctx, [[0, '#a8d8ea'], [0.55, '#f7e8c9'], [1, '#f3d9a4']], 360);
  circle(ctx, 532, 58, 30, '#ffd98a');
  circle(ctx, 532, 58, 44, 'rgba(255, 217, 138, 0.3)');
  cloud(ctx, 110, 56, 0.9, 'rgba(255,255,255,0.9)');
  cloud(ctx, 330, 40, 0.7, 'rgba(255,255,255,0.85)');
  // Distant rooftops.
  ctx.fillStyle = '#d9b48f';
  const roofs = [[0, 210, 90], [80, 190, 110], [180, 216, 90], [265, 196, 120], [380, 214, 95], [465, 192, 135]];
  for (const [x, y, w] of roofs) {
    rect(ctx, x, y, w, 150, '#e3c39c');
    poly(ctx, [[x - 6, y], [x + w / 2, y - 34], [x + w + 6, y]], '#b5715a');
  }
  // Cobblestone ground.
  rect(ctx, 0, 352, PANEL_W, PANEL_H - 352, '#cbb59a');
  for (let i = 0; i < 90; i += 1) {
    const x = rng() * PANEL_W;
    const y = 358 + rng() * 86;
    ellipse(ctx, x, y, rngRange(rng, 10, 22), rngRange(rng, 4, 7), 'rgba(150, 125, 95, 0.5)');
  }
  // Bunting strung across the top.
  const buntColors = ['#e4572e', '#f2c14e', '#2a9d8f', '#e88ca0', '#5b8e7d'];
  curve(ctx, [[-10, 92], [150, 138], [300, 148], [450, 138], [610, 92]], '#6b4a33', 2.5);
  for (let i = 0; i < 15; i += 1) {
    const t = i / 14;
    const x = -2 + t * 604;
    const y = 94 + Math.sin(t * Math.PI) * 52;
    let color = buntColors[i % buntColors.length];
    if (i === 7 && v.bunting) color = '#7b5ea7';
    poly(ctx, [[x - 11, y], [x + 11, y], [x, y + 24]], color);
  }
  // Three stalls.
  stall(ctx, 105, '#c94f4f', '#f6ead2', '#a86a4a');
  stall(ctx, 300, '#2a9d8f', '#f6ead2', '#7d5a43');
  stall(ctx, 495, '#7b5ea7', '#f6ead2', '#a86a4a');
  // Goods: fruit crates, jars, bread.
  crate(ctx, 72, 306, v.fruit ? ['#9bc53d', '#7fb069', '#b5d99c'] : ['#d64545', '#c0392b', '#e57373'], rng);
  crate(ctx, 140, 306, ['#f39c3c', '#e67e22', '#f5b041'], rng);
  crate(ctx, 262, 306, ['#8e44ad', '#7d3c98', '#a569bd'], rng);
  crate(ctx, 338, 306, ['#f2c14e', '#e9b44c', '#f7dc6f'], rng);
  for (let i = 0; i < 4; i += 1) {
    const jx = 448 + i * 30;
    roundRect(ctx, jx, 276, 20, 30, 5, ['#e88ca0', '#f2c14e', '#7fc4bd', '#e4572e'][i]);
    rect(ctx, jx + 2, 270, 16, 7, '#6b4a33');
  }
  for (let i = 0; i < 3; i += 1) {
    ellipse(ctx, 528 + i * 26, 298, 15, 9, '#d9a05b', -0.25);
    line(ctx, 520 + i * 26, 293, 536 + i * 26, 301, '#b57e3e', 2);
  }
  // Hanging lanterns at the stall corners.
  lantern(ctx, 34, 268, v.lantern ? '#e88ca0' : '#f2c14e');
  lantern(ctx, 190, 268, '#e4572e');
  lantern(ctx, 408, 268, '#f2c14e');
  lantern(ctx, 578, 268, '#2a9d8f');
  // Sign board on the middle stall.
  roundRect(ctx, 272, 250, 56, 38, 6, '#6b4a33');
  roundRect(ctx, 277, 255, 46, 28, 4, '#f6ead2');
  if (v.sign) {
    circle(ctx, 304, 269, 10, '#f2c14e');
    circle(ctx, 310, 265, 9, '#f6ead2');
  } else {
    star(ctx, 300, 269, 12, '#e4572e');
  }
  // Pumpkins stacked at the left.
  ellipse(ctx, 48, 424, 30, 22, '#e67e22');
  ellipse(ctx, 48, 424, 14, 22, '#d35400');
  rect(ctx, 45, 398, 6, 9, '#5b8e7d');
  ellipse(ctx, 98, 432, 22, 16, '#f39c3c');
  rect(ctx, 95, 412, 5, 8, '#5b8e7d');
  if (!v.pumpkin) {
    ellipse(ctx, 70, 396, 17, 13, '#e67e22');
    rect(ctx, 67, 380, 5, 7, '#5b8e7d');
  }
  // Baskets and sacks in front of the stalls.
  poly(ctx, [[228, 420], [272, 420], [264, 390], [236, 390]], '#a87c50');
  for (let i = 0; i < 4; i += 1) circle(ctx, 240 + i * 8, 388, 7, '#d64545');
  ellipse(ctx, 392, 416, 24, 28, '#cbb59a');
  rect(ctx, 378, 388, 28, 10, '#a87c50');
  // The market cat, sitting front right.
  const cx = 522;
  const cy = 404;
  softShadow(ctx, cx, cy + 34, 34, 8);
  curve(ctx, [[cx + 20, cy + 30], [cx + 44, cy + 26], [cx + 46, cy + 2]], '#e8913a', 9);
  ellipse(ctx, cx, cy + 12, 24, 26, '#f0a24a');
  ellipse(ctx, cx, cy + 18, 14, 18, '#fbe3c2');
  circle(ctx, cx, cy - 22, 19, '#f0a24a');
  poly(ctx, [[cx - 17, cy - 32], [cx - 13, cy - 52], [cx - 3, cy - 38]], '#f0a24a');
  poly(ctx, [[cx + 17, cy - 32], [cx + 13, cy - 52], [cx + 3, cy - 38]], '#f0a24a');
  poly(ctx, [[cx - 14, cy - 35], [cx - 12, cy - 46], [cx - 6, cy - 37]], '#e88ca0');
  poly(ctx, [[cx + 14, cy - 35], [cx + 12, cy - 46], [cx + 6, cy - 37]], '#e88ca0');
  circle(ctx, cx - 7, cy - 24, 2.6, '#33302e');
  circle(ctx, cx + 7, cy - 24, 2.6, '#33302e');
  poly(ctx, [[cx - 3, cy - 16], [cx + 3, cy - 16], [cx, cy - 12]], '#d96f7e');
  line(ctx, cx - 20, cy - 14, cx - 9, cy - 13, '#c97e35', 1.6);
  line(ctx, cx + 20, cy - 14, cx + 9, cy - 13, '#c97e35', 1.6);
  if (v.bow) {
    poly(ctx, [[cx + 12, cy - 44], [cx + 26, cy - 52], [cx + 26, cy - 36]], '#2a9d8f');
    poly(ctx, [[cx + 12, cy - 44], [cx - 2, cy - 52], [cx - 2, cy - 36]], '#2a9d8f');
    circle(ctx, cx + 12, cy - 44, 4, '#1f7a6d');
  }
}

function butterfly(ctx, x, y, wing, scale = 1) {
  ellipse(ctx, x - 9 * scale, y - 5 * scale, 10 * scale, 7 * scale, wing, -0.6);
  ellipse(ctx, x + 9 * scale, y - 5 * scale, 10 * scale, 7 * scale, wing, 0.6);
  ellipse(ctx, x - 7 * scale, y + 6 * scale, 8 * scale, 6 * scale, wing, 0.5);
  ellipse(ctx, x + 7 * scale, y + 6 * scale, 8 * scale, 6 * scale, wing, -0.5);
  ellipse(ctx, x, y, 2.6 * scale, 9 * scale, '#4a3628');
  curve(ctx, [[x, y - 8 * scale], [x - 6 * scale, y - 16 * scale]], '#4a3628', 1.6);
  curve(ctx, [[x, y - 8 * scale], [x + 6 * scale, y - 16 * scale]], '#4a3628', 1.6);
}

export function drawOrchard(ctx, v, rng) {
  skyGradient(ctx, [[0, '#8ec9e8'], [0.6, '#cdeef2'], [1, '#eef7e3']], 330);
  circle(ctx, 524, 60, 28, '#ffe08a');
  circle(ctx, 524, 60, 42, 'rgba(255, 224, 138, 0.3)');
  cloud(ctx, 120, 54, 0.9, 'rgba(255,255,255,0.95)');
  cloud(ctx, 360, 84, 0.7, 'rgba(255,255,255,0.9)');
  // Rolling hills and meadow.
  ellipse(ctx, 90, 356, 280, 86, '#9ccb7a');
  ellipse(ctx, 520, 362, 300, 92, '#8abe68');
  const grass = ctx.createLinearGradient(0, 300, 0, PANEL_H);
  grass.addColorStop(0, '#7fb069');
  grass.addColorStop(1, '#5b8e4e');
  ctx.fillStyle = grass;
  ctx.fillRect(0, 322, PANEL_W, PANEL_H - 322);
  ellipse(ctx, 300, 322, 340, 26, '#7fb069');
  // Fence across the back of the meadow.
  for (let x = 14; x < PANEL_W; x += 46) {
    rect(ctx, x, 282, 8, 52, '#a87c50');
    poly(ctx, [[x, 282], [x + 4, 274], [x + 8, 282]], '#a87c50');
  }
  rect(ctx, 0, 296, PANEL_W, 6, '#b98d5f');
  rect(ctx, 0, 316, PANEL_W, 6, '#b98d5f');
  // Scattered meadow flowers (seeded, same on both panels).
  const petalColors = ['#ffffff', '#f7dc6f', '#e88ca0', '#c39bd3'];
  for (let i = 0; i < 42; i += 1) {
    const x = rng() * PANEL_W;
    const y = 348 + rng() * 94;
    flower(ctx, x, y, petalColors[i % petalColors.length], '#f2c14e', rngRange(rng, 0.7, 1.1));
  }
  for (let i = 0; i < 60; i += 1) {
    const x = rng() * PANEL_W;
    const y = 340 + rng() * 104;
    line(ctx, x, y, x + rngRange(rng, -3, 3), y - rngRange(rng, 6, 12), 'rgba(70, 120, 60, 0.7)', 2);
  }
  // The big apple tree.
  softShadow(ctx, 158, 368, 108, 16, 0.16);
  curve(ctx, [[150, 366], [146, 300], [140, 238]], '#6b4a33', 26);
  curve(ctx, [[148, 300], [110, 252], [84, 222]], '#6b4a33', 13);
  curve(ctx, [[146, 282], [196, 240], [232, 218]], '#6b4a33', 12);
  curve(ctx, [[144, 250], [150, 196], [158, 160]], '#6b4a33', 11);
  const canopy = [
    [150, 128, 84], [86, 168, 56], [216, 162, 60], [118, 96, 52], [192, 100, 50], [150, 182, 62],
  ];
  for (const [x, y, r] of canopy) circle(ctx, x, y, r, '#5e9c4e');
  for (const [x, y, r] of canopy) circle(ctx, x - r * 0.22, y - r * 0.24, r * 0.62, '#6fae5c');
  for (let i = 0; i < 26; i += 1) {
    const [cx, cy, r] = canopy[i % canopy.length];
    const a = rng() * Math.PI * 2;
    const d = rng() * r * 0.78;
    circle(ctx, cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.85, rngRange(rng, 8, 15), 'rgba(130, 190, 105, 0.55)');
  }
  // Apples dotted through the canopy.
  const apples = [
    [102, 140], [150, 104], [196, 128], [76, 196], [128, 178], [238, 186],
    [168, 208], [112, 226], [216, 96], [58, 158], [262, 150], [140, 140],
  ];
  for (const [x, y] of apples) {
    circle(ctx, x, y, 8, '#d64545');
    circle(ctx, x - 2.5, y - 2.5, 2.4, 'rgba(255,255,255,0.65)');
    line(ctx, x, y - 8, x + 2, y - 13, '#5b4232', 2);
    ellipse(ctx, x + 7, y - 12, 6, 3.4, '#7fb069', -0.5);
  }
  if (!v.apple) {
    circle(ctx, 205, 152, 9, '#e9b44c');
    circle(ctx, 202, 149, 2.6, 'rgba(255,255,255,0.7)');
    line(ctx, 205, 143, 207, 137, '#5b4232', 2);
    ellipse(ctx, 212, 136, 6, 3.4, '#7fb069', -0.5);
  }
  // A bird perched on the right branch.
  const birdBody = v.bird ? '#c0392b' : '#4a7fb5';
  ellipse(ctx, 252, 206, 15, 11, birdBody, -0.25);
  circle(ctx, 264, 196, 8.5, birdBody);
  ellipse(ctx, 250, 208, 9, 6, 'rgba(255,255,255,0.35)', -0.4);
  poly(ctx, [[271, 194], [281, 197], [271, 200]], '#f2c14e');
  circle(ctx, 266, 194, 2, '#26221f');
  poly(ctx, [[240, 210], [224, 220], [242, 218]], birdBody);
  line(ctx, 250, 216, 250, 224, '#e8913a', 2);
  line(ctx, 258, 216, 258, 224, '#e8913a', 2);
  // Kite with a bow tail, top right.
  line(ctx, 455, 128, 408, 262, 'rgba(90, 70, 60, 0.65)', 1.6);
  poly(ctx, [[455, 66], [486, 104], [455, 142], [424, 104]], '#e4572e');
  poly(ctx, [[455, 66], [486, 104], [455, 104]], '#f2c14e');
  poly(ctx, [[424, 104], [455, 104], [455, 142]], '#2a9d8f');
  const bowColors = ['#e88ca0', v.kiteBow ? '#7b5ea7' : '#f2c14e', '#5b8e7d'];
  const bowSpots = [[448, 162], [440, 190], [432, 218]];
  bowSpots.forEach(([x, y], i) => {
    poly(ctx, [[x, y], [x - 11, y - 6], [x - 11, y + 6]], bowColors[i]);
    poly(ctx, [[x, y], [x + 11, y - 6], [x + 11, y + 6]], bowColors[i]);
    circle(ctx, x, y, 3, '#6b4a33');
  });
  butterfly(ctx, 392, 244, v.butterfly ? '#5b8def' : '#f39c3c', 1.15);
  butterfly(ctx, 116, 304, '#c39bd3', 0.9);
  // Watering can by the trunk.
  const canColor = v.can ? '#d64545' : '#2a9d8f';
  roundRect(ctx, 78, 348, 38, 30, 7, canColor);
  poly(ctx, [[78, 356], [56, 340], [62, 332], [80, 344]], canColor);
  circle(ctx, 58, 336, 7, canColor);
  curve(ctx, [[116, 352], [132, 340], [130, 362]], canColor, 6);
  rect(ctx, 90, 340, 14, 9, canColor);
  // Picnic blanket with checks.
  softShadow(ctx, 352, 424, 128, 15, 0.15);
  ctx.save();
  ctx.translate(352, 404);
  ctx.rotate(-0.03);
  rect(ctx, -118, -34, 236, 68, '#f6ead2');
  for (let i = 0; i < 8; i += 1) rect(ctx, -118 + i * 30, -34, 15, 68, 'rgba(201, 79, 79, 0.75)');
  for (let i = 0; i < 3; i += 1) rect(ctx, -118, -34 + i * 24, 236, 12, 'rgba(201, 79, 79, 0.55)');
  ctx.restore();
  // Basket, lid open or shut.
  poly(ctx, [[262, 402], [318, 402], [310, 362], [270, 362]], '#b98d5f');
  for (let i = 0; i < 4; i += 1) line(ctx, 268 + i * 13, 364, 264 + i * 14, 400, 'rgba(110, 76, 45, 0.55)', 3);
  rect(ctx, 266, 356, 48, 9, '#a87c50');
  if (v.basket) {
    ctx.save();
    ctx.translate(268, 358);
    ctx.rotate(-1.15);
    roundRect(ctx, 0, -9, 48, 10, 4, '#c49a68');
    ctx.restore();
    circle(ctx, 282, 354, 9, '#d64545');
    circle(ctx, 300, 352, 9, '#f39c3c');
    ellipse(ctx, 291, 346, 12, 7, '#f6ead2');
  } else {
    roundRect(ctx, 266, 346, 48, 12, 5, '#c49a68');
    curve(ctx, [[276, 346], [290, 328], [304, 346]], '#8a6242', 5);
  }
  // Plate of strawberries and a jug of lemonade.
  ellipse(ctx, 368, 400, 34, 11, '#ffffff');
  ellipse(ctx, 368, 397, 27, 8, '#eef2f5');
  const berries = v.berries ? [[356, 392], [380, 392]] : [[352, 393], [368, 390], [384, 393]];
  for (const [x, y] of berries) {
    poly(ctx, [[x - 7, y - 4], [x + 7, y - 4], [x, y + 10]], '#d64545');
    ellipse(ctx, x, y - 6, 7, 3.6, '#5e9c4e');
    circle(ctx, x - 2, y + 1, 1.3, '#ffd9d9');
    circle(ctx, x + 3, y + 3, 1.3, '#ffd9d9');
  }
  poly(ctx, [[420, 404], [448, 404], [444, 366], [424, 366]], 'rgba(190, 225, 235, 0.75)');
  poly(ctx, [[422, 404], [446, 404], [443, 380], [425, 380]], '#f7dc6f');
  curve(ctx, [[448, 376], [462, 384], [448, 396]], 'rgba(150, 190, 205, 0.9)', 5);
  circle(ctx, 434, 374, 7, '#f2c14e');
  // A book left open on the blanket.
  poly(ctx, [[300, 424], [328, 418], [328, 434], [300, 438]], '#ffffff');
  poly(ctx, [[356, 424], [328, 418], [328, 434], [356, 438]], '#f2ede2');
  line(ctx, 328, 418, 328, 434, '#cbb59a', 2);
  for (let i = 0; i < 3; i += 1) {
    line(ctx, 306, 426 + i * 4, 322, 423 + i * 4, '#b8c4cc', 1.8);
    line(ctx, 334, 423 + i * 4, 350, 426 + i * 4, '#b8c4cc', 1.8);
  }
}

export function drawObservatory(ctx, v, rng) {
  skyGradient(ctx, [[0, '#101736'], [0.55, '#1e2a57'], [1, '#33477e']], 360);
  // Milky way band.
  ctx.save();
  ctx.translate(300, 130);
  ctx.rotate(-0.42);
  for (let i = 0; i < 130; i += 1) {
    const x = rngRange(rng, -360, 360);
    const y = rngRange(rng, -34, 34) * (1 - Math.abs(x) / 520);
    circle(ctx, x, y, rngRange(rng, 0.7, 2), `rgba(220, 230, 255, ${rngRange(rng, 0.25, 0.8)})`);
  }
  ctx.restore();
  for (let i = 0; i < 110; i += 1) {
    const x = rng() * PANEL_W;
    const y = rng() * 300;
    circle(ctx, x, y, rngRange(rng, 0.8, 2.1), `rgba(255, 250, 230, ${rngRange(rng, 0.4, 1)})`);
  }
  // A little constellation; one star is missing on the right panel.
  const constellation = [[268, 66], [296, 88], [322, 92], [348, 72], [372, 96]];
  for (let i = 0; i < constellation.length - 1; i += 1) {
    line(ctx, constellation[i][0], constellation[i][1], constellation[i + 1][0], constellation[i + 1][1],
      'rgba(180, 200, 255, 0.4)', 1.6);
  }
  constellation.forEach(([x, y], i) => {
    if (i === 2 && v.constellation) return;
    star(ctx, x, y, i === 2 ? 8 : 5.5, '#fff3c4', 4, 0.32);
  });
  // Moon: crescent on the left, full on the right.
  circle(ctx, 96, 80, 40, 'rgba(250, 240, 200, 0.16)');
  circle(ctx, 96, 80, 30, '#f7ead0');
  if (!v.moon) circle(ctx, 112, 70, 26, '#18224a');
  circle(ctx, 84, 92, 5, 'rgba(210, 195, 160, 0.8)');
  circle(ctx, 102, 64, 4, 'rgba(210, 195, 160, 0.7)');
  // Far ridge and the hill.
  poly(ctx, [[0, 330], [120, 292], [260, 322], [400, 288], [600, 326], [600, 450], [0, 450]], '#232f52');
  ellipse(ctx, 300, 486, 420, 150, '#2c3a63');
  ellipse(ctx, 120, 470, 260, 110, '#33477e');
  // Winding path up the hill.
  curve(ctx, [[268, 450], [292, 416], [272, 392], [312, 366], [392, 344]], '#8a7a5e', 13);
  curve(ctx, [[268, 450], [292, 416], [272, 392], [312, 366], [392, 344]], '#a89372', 8);
  // Pine trees.
  pineTree(ctx, 36, 392, 1.25, '#1d2c47', '#27405f');
  pineTree(ctx, 74, 414, 0.95, '#1d2c47', '#27405f');
  pineTree(ctx, 556, 400, 1.2, '#1d2c47', '#27405f');
  pineTree(ctx, 516, 424, 0.85, '#1d2c47', '#27405f');
  pineTree(ctx, 196, 356, 0.8, '#1d2c47', '#27405f');
  // The owl's branch tree, left of centre.
  curve(ctx, [[212, 372], [210, 318], [214, 272]], '#3a2f3f', 13);
  curve(ctx, [[212, 300], [182, 282], [160, 278]], '#3a2f3f', 7);
  curve(ctx, [[213, 288], [244, 270], [268, 268]], '#3a2f3f', 7);
  circle(ctx, 196, 252, 34, '#27405f');
  circle(ctx, 238, 244, 30, '#2c4a6b');
  circle(ctx, 216, 226, 30, '#27405f');
  // Owl perched on the branch.
  const ox = 252;
  const oy = 248;
  ellipse(ctx, ox, oy + 14, 15, 19, '#8a6a4a');
  ellipse(ctx, ox, oy + 18, 9, 13, '#e8d9bd');
  circle(ctx, ox, oy - 6, 14, '#9a7a54');
  poly(ctx, [[ox - 13, oy - 14], [ox - 10, oy - 26], [ox - 3, oy - 16]], '#8a6a4a');
  poly(ctx, [[ox + 13, oy - 14], [ox + 10, oy - 26], [ox + 3, oy - 16]], '#8a6a4a');
  circle(ctx, ox - 6, oy - 7, 5.6, '#f7ead0');
  circle(ctx, ox + 6, oy - 7, 5.6, '#f7ead0');
  if (v.owl) {
    curve(ctx, [[ox - 10, oy - 7], [ox - 6, oy - 4], [ox - 2, oy - 7]], '#33302e', 2.2);
    curve(ctx, [[ox + 2, oy - 7], [ox + 6, oy - 4], [ox + 10, oy - 7]], '#33302e', 2.2);
  } else {
    circle(ctx, ox - 6, oy - 7, 2.8, '#26221f');
    circle(ctx, ox + 6, oy - 7, 2.8, '#26221f');
  }
  poly(ctx, [[ox - 3, oy], [ox + 3, oy], [ox, oy + 5]], '#e8913a');
  // Tent with a warm doorway.
  softShadow(ctx, 128, 420, 66, 10, 0.25);
  poly(ctx, [[62, 418], [128, 332], [194, 418]], '#c96f4a');
  poly(ctx, [[128, 332], [194, 418], [128, 418]], '#b55f3d');
  poly(ctx, [[104, 418], [128, 362], [152, 418]], '#5e3a2e');
  poly(ctx, [[128, 362], [152, 418], [128, 418]], v.tent ? '#2a9d8f' : '#f2c14e');
  line(ctx, 128, 332, 128, 318, '#8a7a5e', 3);
  poly(ctx, [[128, 318], [146, 323], [128, 329]], '#e4572e');
  // Campfire with logs, stones and (sometimes) a kettle.
  const fx = 306;
  const fy = 414;
  for (let i = 0; i < 7; i += 1) {
    const a = (i / 7) * Math.PI * 2;
    ellipse(ctx, fx + Math.cos(a) * 30, fy + 8 + Math.sin(a) * 7, 8, 5.5, '#5a6478');
  }
  circle(ctx, fx, fy, 34, 'rgba(255, 160, 70, 0.22)');
  line(ctx, fx - 22, fy + 10, fx + 20, fy - 2, '#6b4a33', 8);
  line(ctx, fx + 22, fy + 10, fx - 20, fy - 2, '#7d5a43', 8);
  poly(ctx, [[fx - 15, fy + 4], [fx - 4, fy - 30], [fx + 4, fy - 12], [fx + 12, fy - 38], [fx + 16, fy + 4]], '#e4572e');
  poly(ctx, [[fx - 9, fy + 4], [fx, fy - 22], [fx + 9, fy + 4]], '#f39c3c');
  poly(ctx, [[fx - 4, fy + 4], [fx + 1, fy - 12], [fx + 5, fy + 4]], '#ffd98a');
  if (v.kettle) {
    ellipse(ctx, fx + 34, fy - 6, 13, 11, '#3f4a5e');
    poly(ctx, [[fx + 44, fy - 12], [fx + 56, fy - 18], [fx + 46, fy - 4]], '#3f4a5e');
    curve(ctx, [[fx + 24, fy - 14], [fx + 34, fy - 26], [fx + 44, fy - 14]], '#3f4a5e', 3.4);
    curve(ctx, [[fx + 54, fy - 20], [fx + 58, fy - 30], [fx + 52, fy - 38]], 'rgba(230,238,255,0.75)', 3);
  }
  // Lantern on a post beside the path.
  line(ctx, 238, 398, 238, 356, '#3a2f3f', 5);
  line(ctx, 238, 356, 254, 356, '#3a2f3f', 5);
  if (!v.lantern) circle(ctx, 254, 372, 22, 'rgba(255, 205, 120, 0.35)');
  roundRect(ctx, 244, 358, 20, 26, 4, '#2c3550');
  roundRect(ctx, 248, 362, 12, 18, 3, v.lantern ? '#46506e' : '#ffd98a');
  poly(ctx, [[242, 358], [254, 348], [266, 358]], '#2c3550');
  // Fireflies drifting over the grass.
  for (let i = 0; i < 16; i += 1) {
    const x = 40 + rng() * 520;
    const y = 356 + rng() * 76;
    circle(ctx, x, y, 2.2, 'rgba(255, 240, 160, 0.9)');
    circle(ctx, x, y, 5, 'rgba(255, 240, 160, 0.18)');
  }
  // The observatory: stone base, dome, telescope.
  softShadow(ctx, 458, 392, 92, 13, 0.28);
  rect(ctx, 398, 306, 120, 82, '#6a7290');
  rect(ctx, 398, 306, 120, 10, '#565f7c');
  for (let i = 0; i < 4; i += 1) line(ctx, 398, 330 + i * 16, 518, 330 + i * 16, 'rgba(40,48,74,0.4)', 2);
  roundRect(ctx, 444, 344, 28, 44, 12, '#3c3049');
  circle(ctx, 464, 368, 3, '#f2c14e');
  roundRect(ctx, 410, 330, 22, 26, 4, v.window ? '#2c3550' : '#ffd98a');
  line(ctx, 421, 330, 421, 356, '#565f7c', 2.4);
  roundRect(ctx, 486, 330, 22, 26, 4, '#ffd98a');
  line(ctx, 497, 330, 497, 356, '#565f7c', 2.4);
  // Dome with an open slit.
  ctx.beginPath();
  ctx.arc(458, 306, 64, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = '#8d97b5';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(458, 306, 64, Math.PI, Math.PI * 1.5);
  ctx.lineTo(458, 306);
  ctx.closePath();
  ctx.fillStyle = '#a7b1c9';
  ctx.fill();
  poly(ctx, [[446, 306], [452, 244], [472, 244], [474, 306]], '#232f52');
  // Telescope poking through the slit; its tilt flips between panels.
  ctx.save();
  ctx.translate(462, 268);
  ctx.rotate(v.telescope ? 0.62 : -0.62);
  roundRect(ctx, -11, -66, 22, 74, 8, '#c9a35c');
  roundRect(ctx, -13, -72, 26, 14, 5, '#a87f42');
  roundRect(ctx, -8, 2, 16, 16, 4, '#8a6a34');
  circle(ctx, 0, -66, 7, '#bfe3f2');
  ctx.restore();
  circle(ctx, 462, 272, 9, '#565f7c');
}

function gear(ctx, x, y, r, teeth, color, holeColor) {
  ctx.beginPath();
  for (let i = 0; i < teeth; i += 1) {
    const a = (i / teeth) * Math.PI * 2;
    const a2 = a + Math.PI / teeth;
    const steps = [
      [a, r * 0.82], [a + 0.09, r], [a2 - 0.09, r], [a2, r * 0.82],
    ];
    for (const [ang, rad] of steps) {
      const px = x + Math.cos(ang) * rad;
      const py = y + Math.sin(ang) * rad;
      if (i === 0 && ang === a) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  circle(ctx, x, y, r * 0.34, holeColor);
  circle(ctx, x, y, r * 0.16, color);
}

function bookRow(ctx, x, y, colors, heights) {
  let bx = x;
  colors.forEach((color, i) => {
    const w = 17;
    const h = heights[i % heights.length];
    roundRect(ctx, bx, y - h, w, h, 2, color);
    rect(ctx, bx + 3, y - h + 7, w - 6, 3, 'rgba(246, 234, 210, 0.8)');
    rect(ctx, bx + 3, y - 12, w - 6, 3, 'rgba(246, 234, 210, 0.8)');
    bx += w + 3;
  });
  return bx;
}

export function drawClockmaker(ctx, v, rng) {
  // Plaster wall and wooden desk.
  skyGradient(ctx, [[0, '#4a3b52'], [0.7, '#5d4a63'], [1, '#6b5570']], 352);
  for (let i = 0; i < 40; i += 1) {
    circle(ctx, rng() * PANEL_W, rng() * 330, rngRange(rng, 1, 2.6), 'rgba(255, 240, 220, 0.07)');
  }
  rect(ctx, 0, 338, PANEL_W, 14, '#3c3049');
  const desk = ctx.createLinearGradient(0, 352, 0, PANEL_H);
  desk.addColorStop(0, '#8a6242');
  desk.addColorStop(1, '#6b4a33');
  ctx.fillStyle = desk;
  ctx.fillRect(0, 352, PANEL_W, PANEL_H - 352);
  for (let i = 0; i < 5; i += 1) line(ctx, 0, 372 + i * 19, PANEL_W, 372 + i * 19, 'rgba(60, 40, 25, 0.4)', 2);
  for (let i = 0; i < 12; i += 1) {
    const x = rng() * PANEL_W;
    const y = 360 + rng() * 80;
    line(ctx, x, y, x + rngRange(rng, 24, 70), y, 'rgba(120, 84, 52, 0.5)', 2);
  }
  // The great wall clock; its hands tell a different time on the right.
  const clockX = 178;
  const clockY = 152;
  circle(ctx, clockX, clockY, 86, '#3c2c26');
  circle(ctx, clockX, clockY, 78, '#8a6242');
  circle(ctx, clockX, clockY, 68, '#f6ead2');
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    const inner = i % 3 === 0 ? 54 : 60;
    line(ctx,
      clockX + Math.sin(a) * inner, clockY - Math.cos(a) * inner,
      clockX + Math.sin(a) * 65, clockY - Math.cos(a) * 65,
      '#4a3628', i % 3 === 0 ? 4 : 2.4);
  }
  const hourAngle = v.clock ? (4.58 / 12) * Math.PI * 2 : (10.17 / 12) * Math.PI * 2;
  const minuteAngle = v.clock ? (35 / 60) * Math.PI * 2 : (10 / 60) * Math.PI * 2;
  line(ctx, clockX, clockY,
    clockX + Math.sin(hourAngle) * 36, clockY - Math.cos(hourAngle) * 36, '#33302e', 7);
  line(ctx, clockX, clockY,
    clockX + Math.sin(minuteAngle) * 54, clockY - Math.cos(minuteAngle) * 54, '#33302e', 4.5);
  circle(ctx, clockX, clockY, 6, '#c94f4f');
  // Pendulum case below the clock.
  roundRect(ctx, clockX - 26, clockY + 78, 52, 74, 8, '#5e4232');
  roundRect(ctx, clockX - 18, clockY + 86, 36, 58, 6, '#2c2438');
  line(ctx, clockX, clockY + 88, clockX + 12, clockY + 132, '#c9a35c', 3.4);
  circle(ctx, clockX + 13, clockY + 136, 10, '#e9b44c');
  // A brass key hanging on a nail; gone on the right panel.
  if (!v.key) {
    circle(ctx, 302, 168, 4, '#2c2438');
    ring(ctx, 302, 184, 11, '#c9a35c', 4.5);
    line(ctx, 302, 195, 302, 228, '#c9a35c', 5);
    line(ctx, 302, 216, 314, 216, '#c9a35c', 4.5);
    line(ctx, 302, 227, 312, 227, '#c9a35c', 4.5);
  } else {
    circle(ctx, 302, 168, 4, '#2c2438');
  }
  // Shelf with books and jars, top right.
  rect(ctx, 392, 122, 192, 9, '#5e4232');
  poly(ctx, [[404, 131], [404, 148], [420, 131]], '#4a3628');
  poly(ctx, [[560, 131], [560, 148], [544, 131]], '#4a3628');
  bookRow(ctx, 398, 122,
    ['#7d3c98', v.book ? '#c0392b' : '#2a9d8f', '#c96f4a', '#4a7fb5', '#5b8e4e'],
    [52, 60, 46, 56, 50]);
  for (let i = 0; i < 3; i += 1) {
    const jx = 508 + i * 27;
    roundRect(ctx, jx, 92, 22, 30, 6, 'rgba(190, 225, 235, 0.55)');
    ellipse(ctx, jx + 11, 112, 8, 7, ['#e88ca0', '#f2c14e', '#7fc4bd'][i]);
    rect(ctx, jx + 3, 86, 16, 7, '#8a6242');
  }
  // Framed picture: a star on the left, a heart on the right.
  roundRect(ctx, 468, 152, 76, 66, 5, '#8a6242');
  roundRect(ctx, 476, 160, 60, 50, 3, '#2c3a63');
  if (v.picture) heart(ctx, 506, 188, 15, '#e88ca0');
  else star(ctx, 506, 185, 17, '#ffd98a');
  circle(ctx, 488, 172, 2, '#fff3c4');
  circle(ctx, 526, 200, 2, '#fff3c4');
  circle(ctx, 520, 170, 1.6, '#fff3c4');
  // Small gears pinned to the wall as decoration.
  gear(ctx, 356, 196, 26, 9, '#a87f42', '#5d4a63');
  gear(ctx, 392, 232, 18, 8, '#8d97b5', '#5d4a63');
  gear(ctx, 338, 244, 14, 8, '#c9a35c', '#5d4a63');
  // Desk lamp with a coloured shade, left.
  softShadow(ctx, 84, 404, 52, 9, 0.25);
  ellipse(ctx, 84, 398, 30, 8, '#3c3049');
  curve(ctx, [[84, 396], [76, 340], [84, 300]], '#3c3049', 7);
  circle(ctx, 84, 396, 40, 'rgba(255, 214, 140, 0.14)');
  poly(ctx, [[52, 300], [66, 262], [102, 262], [116, 300]], v.lamp ? '#e9b44c' : '#2e7d6b');
  ellipse(ctx, 84, 300, 32, 7, v.lamp ? '#c9932f' : '#256857');
  circle(ctx, 84, 298, 9, '#ffe9b0');
  // Candle in a brass holder; snuffed out on the right.
  ellipse(ctx, 252, 402, 20, 6, '#8a6a34');
  rect(ctx, 244, 356, 16, 44, '#f2e8d8');
  ellipse(ctx, 252, 356, 8, 3.4, '#e3d5bd');
  if (!v.candle) {
    circle(ctx, 252, 338, 20, 'rgba(255, 190, 100, 0.3)');
    poly(ctx, [[246, 348], [252, 326], [258, 348]], '#f39c3c');
    poly(ctx, [[249, 348], [252, 336], [255, 348]], '#ffe9b0');
  } else {
    curve(ctx, [[252, 350], [258, 338], [250, 328]], 'rgba(200, 200, 215, 0.7)', 2.6);
  }
  // A loose gear on the desk; missing on the right.
  if (!v.gear) {
    softShadow(ctx, 332, 330, 34, 8, 0.22);
    gear(ctx, 332, 304, 30, 10, '#c9a35c', '#6b5570');
  }
  gear(ctx, 388, 338, 19, 8, '#8d97b5', '#7a5a3e');
  // Open book with spectacles resting on it.
  softShadow(ctx, 372, 420, 84, 10, 0.22);
  poly(ctx, [[306, 384], [372, 374], [372, 416], [306, 424]], '#f6ead2');
  poly(ctx, [[438, 384], [372, 374], [372, 416], [438, 424]], '#efe3cb');
  poly(ctx, [[306, 384], [372, 374], [372, 416], [306, 424]], 'rgba(0,0,0,0)');
  line(ctx, 372, 374, 372, 416, '#cbb59a', 2.4);
  for (let i = 0; i < 4; i += 1) {
    line(ctx, 318, 392 + i * 7, 360, 386 + i * 7, '#b8a888', 2);
    line(ctx, 384, 386 + i * 7, 426, 392 + i * 7, '#b8a888', 2);
  }
  rect(ctx, 302, 380, 8, 46, '#7d3c98');
  rect(ctx, 434, 380, 8, 46, '#7d3c98');
  if (!v.spectacles) {
    ring(ctx, 350, 396, 13, '#4a3628', 3);
    ring(ctx, 382, 394, 13, '#4a3628', 3);
    curve(ctx, [[363, 394], [366, 390], [369, 392]], '#4a3628', 3);
    line(ctx, 337, 392, 318, 384, '#4a3628', 2.6);
    line(ctx, 395, 390, 414, 382, '#4a3628', 2.6);
  }
  // Teapot with a curl of steam; no steam on the right.
  softShadow(ctx, 472, 404, 44, 8, 0.22);
  ellipse(ctx, 472, 378, 34, 26, '#4a7fb5');
  ellipse(ctx, 472, 366, 20, 10, '#5b8fc4');
  circle(ctx, 472, 356, 6, '#2c4a6b');
  poly(ctx, [[442, 372], [416, 356], [420, 346], [446, 360]], '#4a7fb5');
  curve(ctx, [[504, 364], [526, 372], [506, 392]], '#3c6690', 7);
  ellipse(ctx, 472, 402, 26, 5, '#2c4a6b');
  if (!v.steam) {
    curve(ctx, [[424, 340], [416, 324], [426, 310], [418, 296]], 'rgba(240, 244, 255, 0.85)', 4);
    curve(ctx, [[440, 336], [434, 322], [442, 308]], 'rgba(240, 244, 255, 0.55)', 3.2);
  }
  // The workshop cat asleep at the right end of the desk.
  const cx = 540;
  const cy = 386;
  softShadow(ctx, cx, cy + 22, 46, 9, 0.22);
  ellipse(ctx, cx, cy + 8, 42, 20, '#5a6478');
  curve(ctx, [[cx + 38, cy + 14], [cx + 58, cy + 6], [cx + 52, cy - 10]], '#5a6478', 9);
  circle(ctx, cx - 34, cy, 19, '#66738c');
  poly(ctx, [[cx - 50, cy - 10], [cx - 47, cy - 28], [cx - 36, cy - 16]], '#66738c');
  poly(ctx, [[cx - 24, cy - 16], [cx - 17, cy - 30], [cx - 12, cy - 13]], '#66738c');
  curve(ctx, [[cx - 44, cy - 2], [cx - 39, cy + 1], [cx - 34, cy - 2]], '#33302e', 2.2);
  curve(ctx, [[cx - 30, cy - 2], [cx - 25, cy + 1], [cx - 20, cy - 2]], '#33302e', 2.2);
  poly(ctx, [[cx - 35, cy + 5], [cx - 29, cy + 5], [cx - 32, cy + 9]], '#d96f7e');
  for (let i = 0; i < 3; i += 1) {
    curve(ctx, [[cx - 6 + i * 16, cy - 8], [cx - 2 + i * 16, cy + 2], [cx - 6 + i * 16, cy + 12]],
      'rgba(40, 48, 66, 0.55)', 4);
  }
  if (v.catHat) {
    poly(ctx, [[cx - 48, cy - 20], [cx - 32, cy - 52], [cx - 16, cy - 20]], '#c94f4f');
    ellipse(ctx, cx - 32, cy - 20, 19, 5, '#a83e3e');
    circle(ctx, cx - 32, cy - 52, 6, '#ffd98a');
  }
  // Scattered screws and a screwdriver.
  for (let i = 0; i < 6; i += 1) {
    const x = 150 + rng() * 130;
    const y = 404 + rng() * 30;
    circle(ctx, x, y, 3.4, '#b8c4cc');
    line(ctx, x - 2.4, y, x + 2.4, y, '#7d8a94', 1.6);
  }
  line(ctx, 168, 430, 214, 418, '#b8c4cc', 5);
  roundRect(ctx, 210, 410, 34, 13, 6, '#c94f4f');
}
