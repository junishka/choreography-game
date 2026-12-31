// What is heard in chapter six besides the music, and above all the wind. The score has none of it and isn't changed: these are made here with the browser's own sound, as chapter five's are (air() in chapter5-air.js is the one place they come from; while no sound has been let in everything is silent and harmless).
//   Wind      one wind of a round: .at(g, level) every frame, with g the pulses since it arrived: -2 it begins to be heard, 0 it is here, 1 it has gone by. It says NOW by what it does at 0: it opens, and leaves. Dry reeds and water running in are both in it, and it doesn't say which
//   tap6      two fingertips on the kitchen table, or on a cushion: the pulse of the rounds while Reeds has no music of its own
//   sound6    one sound: pencil, rain, tape, knock, alarm, cups, cup, phone
import { air } from './chapter5-air.js';
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export class Wind {
  constructor(w) { this.w = w; }
  make(K) {
    const c = K.c; this.K = K; this.g = c.createGain(); this.g.gain.value = 0; this.p = c.createStereoPanner(); this.g.connect(this.p).connect(K.out);
    const src = (rate, type, q) => { const s = c.createBufferSource(), a = c.createBiquadFilter(), g = c.createGain(); s.buffer = K.noise; s.loop = true; s.loopEnd = K.end; s.playbackRate.value = rate; a.type = type; a.Q.value = q; g.gain.value = 0; s.connect(a).connect(g).connect(this.g); s.start(0, Math.random() * 2); return { a, g }; };
    this.low = src(.7, 'bandpass', .7); /* the body of it */ this.reeds = src(1.25, 'bandpass', 2.4); /* the dry top */ this.stones = src(.45, 'bandpass', 5); /* what runs in over stones */
  }
  at(g, level = 1, seed = 0) {
    const K = air(this.w); if (!K) return; if (this.K !== K) this.make(K); const t = K.c.currentTime, come = clamp((g + 2) / 2), here = g < 0 ? come * come * (.35 + .65 * come) : Math.exp(-g * 1.9), now = Math.exp(-Math.pow((g - .06) * 5.2, 2)), v = level * (g < -2 || g > 2 ? 0 : 1), w = Math.sin(seed * 2.1), set = (p, x, k = .035) => p.setTargetAtTime(x, t, k);
    set(this.g.gain, v); set(this.low.g.gain, .5 * here + .22 * now); set(this.low.a.frequency, 230 + 560 * here + 260 * now + w * 40); set(this.reeds.g.gain, .16 * here * here + .3 * now); set(this.reeds.a.frequency, 1700 + 1500 * here + 900 * now + 260 * Math.sin(t * 31) * here); set(this.stones.g.gain, .3 * here * (.6 + .4 * Math.sin(t * 19 + Math.sin(t * 7) * 3))); set(this.stones.a.frequency, 520 + 300 * Math.sin(t * 11 + seed) * here + w * 60);
    set(this.p.pan, clamp(-.55 + .55 * come + (g > 0 ? g * .5 : 0), -1, 1)); this.last = performance.now(); this.said = g;
  }
  hush() { if (this.K) this.g.gain.setTargetAtTime(0, this.K.c.currentTime, .1); this.said = null; }
}
export function windOf(w) { return w.windSound ||= new Wind(w); }
export function stale6(w) { const W = w.windSound; if (W?.said != null && performance.now() - W.last > 160) W.hush(); if (w.pencils6 && performance.now() - w.pencils6.t > 600) { const P = w.pencils6, t = P.K.c.currentTime; P.g.gain.setTargetAtTime(0, t, .2); P.s.stop(t + 1.5); w.pencils6 = null; } }

const tone = (K, type, f, t, len, level, to) => { const o = K.c.createOscillator(), g = K.c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level, t + .004); g.gain.exponentialRampToValueAtTime(level * .001 + 1e-5, t + len); o.connect(g).connect(K.out); o.start(t); o.stop(t + len + .05); };
const rush = (K, t, len, level, f0, f1, q = 1, type = 'bandpass', shape = null) => { const s = K.c.createBufferSource(), a = K.c.createBiquadFilter(), g = K.c.createGain(); s.buffer = K.noise; s.loop = true; a.type = type; a.Q.value = q; a.frequency.setValueAtTime(f0, t); a.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(0, t); for (const [k, v] of shape || [[.15, 1], [.8, .8], [1, 0]]) g.gain.linearRampToValueAtTime(level * v, t + len * k); s.connect(a).connect(g).connect(K.out); s.start(t, Math.random() * 2); s.stop(t + len + .05); };
const wood = (K, t, level, f) => { tone(K, 'sine', f, t, .13, level, f * .72); tone(K, 'triangle', f * 2.76, t, .05, level * .35); rush(K, t, .022, level * .9, 1900, 900, .8, 'bandpass', [[.05, 1], [1, 0]]); };
export function tap6(w, n, level = .16, soft = 0) { const K = air(w); if (!K) return; const t = K.c.currentTime + .01; wood(K, t, level * (n % 2 ? 1 : .72), soft ? 128 + n % 2 * 14 : n % 2 ? 196 : 238); }
const MADE = {
  knock(K, t) { wood(K, t, .3, 142); }, cup(K, t) { tone(K, 'sine', 2350, t, .22, .03); tone(K, 'sine', 3710, t, .12, .014); },
  tape(K, t) { for (let i = 0; i < 4; i++) rush(K, t + i * .42, .3, .17, 1700, 3900, .6, 'bandpass', [[.05, .7], [.3, .5], [.7, 1], [1, 0]]); },
  alarm(K, t) { for (let r = 0; r < 3; r++) for (const [d, f] of [[0, 1180], [.12, 1480], [.24, 1180]]) { tone(K, 'square', f, t + r * .62 + d, .1, .018); } },
  cups(K, t) { for (let i = 0; i < 26; i++) tone(K, 'sine', [2210, 2480, 2790, 3130][i % 4] * (1 + (i % 3) * .004), t + i * .085 + (i % 4) * .013, .09, .011 * (1 - i / 34)); },
  phone(K, t) { for (const d of [0, 1.1]) for (const f of [425, 440]) { const o = K.c.createOscillator(), g = K.c.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0, t + d); g.gain.linearRampToValueAtTime(.02, t + d + .03); g.gain.setValueAtTime(.02, t + d + .55); g.gain.linearRampToValueAtTime(0, t + d + .6); o.connect(g).connect(K.out); o.start(t + d); o.stop(t + d + .65); } },
};
export function sound6(w, what) { const K = air(w); if (!K) return false; MADE[what]?.(K, K.c.currentTime + .02); return true; }
export function pencils(w) { // six people drawing, and rain on a roof. Every frame while it is to be heard
  const K = air(w); if (!K) return; let P = w.pencils6; if (P?.K !== K) { const c = K.c, s = c.createBufferSource(), a = c.createBiquadFilter(), g = c.createGain(); s.buffer = K.noise; s.loop = true; s.loopEnd = K.end; a.type = 'highpass'; a.frequency.value = 900; g.gain.value = 0; g.gain.setTargetAtTime(.02, c.currentTime, .6); s.connect(a).connect(g).connect(K.out); s.start(); P = w.pencils6 = { K, g, s, next: 0 }; }
  P.t = performance.now(); if (w.t > P.next) { P.next = w.t + .16 + Math.random() * .5; rush(K, K.c.currentTime + .01, .09 + Math.random() * .22, .02 + Math.random() * .025, 2600 + Math.random() * 1200, 3200 + Math.random() * 1700, 1.6); }
}
