// Small canvas painting helpers shared by every scene. All coordinates are in
// panel units: the panel is 600 by 450, origin at the top left.

export const PANEL_W = 600;
export const PANEL_H = 450;

export function fill(ctx, color) {
  ctx.fillStyle = color;
}

export function circle(ctx, x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, color, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width, cap = 'round') {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.stroke();
}

export function curve(ctx, points, color, width) {
  // Smooth stroke through points using quadratic midpoints.
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length - 1; i += 1) {
    const mx = (points[i][0] + points[i + 1][0]) / 2;
    const my = (points[i][1] + points[i + 1][1]) / 2;
    ctx.quadraticCurveTo(points[i][0], points[i][1], mx, my);
  }
  const last = points[points.length - 1];
  ctx.lineTo(last[0], last[1]);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}

export function star(ctx, x, y, r, color, points = 5, inner = 0.48, rotation = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const rad = i % 2 === 0 ? r : r * inner;
    const a = rotation + (i * Math.PI) / points;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function heart(ctx, x, y, size, color) {
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.9);
  ctx.bezierCurveTo(x - size * 1.4, y, x - size * 0.7, y - size * 1.1, x, y - size * 0.35);
  ctx.bezierCurveTo(x + size * 0.7, y - size * 1.1, x + size * 1.4, y, x, y + size * 0.9);
  ctx.fillStyle = color;
  ctx.fill();
}

export function skyGradient(ctx, stops, height = PANEL_H) {
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  for (const [at, color] of stops) grad.addColorStop(at, color);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PANEL_W, height);
}

export function cloud(ctx, x, y, scale, color) {
  ellipse(ctx, x, y, 34 * scale, 15 * scale, color);
  ellipse(ctx, x - 24 * scale, y + 5 * scale, 24 * scale, 12 * scale, color);
  ellipse(ctx, x + 26 * scale, y + 5 * scale, 26 * scale, 12 * scale, color);
  ellipse(ctx, x + 2 * scale, y - 10 * scale, 22 * scale, 13 * scale, color);
}

export function gull(ctx, x, y, scale, color) {
  ctx.beginPath();
  ctx.arc(x - 9 * scale, y, 9 * scale, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 9 * scale, y, 9 * scale, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4 * scale;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function pineTree(ctx, x, y, scale, dark, light) {
  rect(ctx, x - 3 * scale, y - 14 * scale, 6 * scale, 16 * scale, '#5b4232');
  poly(ctx, [[x, y - 78 * scale], [x - 24 * scale, y - 34 * scale], [x + 24 * scale, y - 34 * scale]], dark);
  poly(ctx, [[x, y - 62 * scale], [x - 19 * scale, y - 22 * scale], [x + 19 * scale, y - 22 * scale]], light);
  poly(ctx, [[x, y - 46 * scale], [x - 15 * scale, y - 10 * scale], [x + 15 * scale, y - 10 * scale]], dark);
}

export function flower(ctx, x, y, petal, center, scale = 1) {
  for (let i = 0; i < 5; i += 1) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * 5 * scale, y + Math.sin(a) * 5 * scale, 4.2 * scale, petal);
  }
  circle(ctx, x, y, 3.2 * scale, center);
}

export function softShadow(ctx, x, y, rx, ry, alpha = 0.18) {
  ellipse(ctx, x, y, rx, ry, `rgba(30, 20, 40, ${alpha})`);
}
