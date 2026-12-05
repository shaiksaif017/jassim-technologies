"use client";

/**
 * Tiny interface sound effects, synthesised with the Web Audio API (no audio files to download).
 *  - whoosh(): a soft airy swish for carousel movement
 *  - select(): a gentle two-note gold chime for choosing a department / service
 *
 * Browsers only allow sound after the visitor's first tap, click or key press, so nothing plays before that.
 * Visitors can mute with the speaker button; the choice is remembered on their device.
 */
const KEY = "anSfx";
type Listener = (on: boolean) => void;

let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;
let unlocked = false;
let enabled = true;
const listeners = new Set<Listener>();

if (typeof window !== "undefined") {
  try { enabled = localStorage.getItem(KEY) !== "off"; } catch { /* storage blocked */ }
  const unlock = () => {
    unlocked = true;
    if (enabled) ensure()?.resume().catch(() => {});
    window.removeEventListener("pointerdown", unlock, true);
    window.removeEventListener("keydown", unlock, true);
  };
  window.addEventListener("pointerdown", unlock, true);
  window.addEventListener("keydown", unlock, true);
}

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  // One second of soft noise, reused for every whoosh.
  noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return ctx;
}

function ready() {
  if (!enabled || !unlocked || typeof window === "undefined") return null;
  const c = ensure();
  if (!c) return null;
  if (c.state === "suspended") c.resume().catch(() => {});
  return c;
}

export const sfx = {
  /** Airy swish. `strength` 0–1 sets loudness and length (soft for autoplay, fuller for a flick). */
  whoosh(strength = 1, direction: 1 | -1 = 1) {
    const c = ready();
    if (!c || !noise) return;
    const s = Math.max(0.2, Math.min(1, strength));
    const t = c.currentTime;
    const dur = 0.28 + 0.22 * s;
    const src = c.createBufferSource();
    src.buffer = noise;
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 0.9;
    const [f0, f1] = direction === 1 ? [500, 2600] : [2600, 500];
    bp.frequency.setValueAtTime(f0, t);
    bp.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.8);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.11 * s, t + dur * 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(bp).connect(g).connect(c.destination);
    src.start(t, Math.random() * 0.4);
    src.stop(t + dur + 0.05);
  },

  /** Soft two-note chime with a light shimmer. */
  select() {
    const c = ready();
    if (!c) return;
    const t = c.currentTime;
    const out = c.createGain();
    out.gain.value = 0.09;
    out.connect(c.destination);
    [[987.77, 0], [1479.98, 0.07]].forEach(([freq, delay]) => {
      for (const [mult, level] of [[1, 1], [2.01, 0.18]]) {
        const o = c.createOscillator();
        o.type = "sine";
        o.frequency.value = freq * mult;
        const g = c.createGain();
        const s = t + delay;
        g.gain.setValueAtTime(0.0001, s);
        g.gain.exponentialRampToValueAtTime(level, s + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, s + 0.7);
        o.connect(g).connect(out);
        o.start(s);
        o.stop(s + 0.75);
      }
    });
  },

  isEnabled: () => enabled,
  setEnabled(on: boolean) {
    enabled = on;
    try { localStorage.setItem(KEY, on ? "on" : "off"); } catch { /* storage blocked */ }
    if (on) { unlocked = true; ready(); }
    listeners.forEach((l) => l(on));
  },
  subscribe(l: Listener) {
    listeners.add(l);
    return () => { listeners.delete(l); };
  },
};
