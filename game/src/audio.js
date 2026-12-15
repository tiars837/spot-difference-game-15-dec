// Tiny synthesized sound effects: no audio files, everything is oscillators.

let audioCtx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Factory = window.AudioContext || window.webkitAudioContext;
    if (!Factory) return null;
    audioCtx = new Factory();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(freq, start, length, type = 'sine', gain = 0.16) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const t0 = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
}

export function playFind(combo = 1) {
  const base = 660 * Math.pow(2, Math.min(combo - 1, 7) / 12);
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
  tone(base * 2, 0.14, 0.36, 'triangle', 0.1);
}

export function playMiss() {
  tone(150, 0, 0.22, 'triangle', 0.2);
  tone(110, 0.05, 0.26, 'triangle', 0.16);
}

export function playHint() {
  tone(1180, 0, 0.3, 'sine', 0.08);
  tone(1560, 0.12, 0.38, 'sine', 0.07);
}

export function playTick() {
  tone(980, 0, 0.07, 'square', 0.045);
}

export function playClick() {
  tone(520, 0, 0.08, 'triangle', 0.08);
}

export function playFanfare() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => tone(freq, i * 0.13, 0.5, 'triangle', 0.16));
  tone(1318.5, 0.55, 0.8, 'sine', 0.14);
}

export function playTimeUp() {
  const notes = [392, 329.63, 261.63];
  notes.forEach((freq, i) => tone(freq, i * 0.2, 0.45, 'triangle', 0.15));
}
