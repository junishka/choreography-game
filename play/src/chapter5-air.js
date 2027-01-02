// What is heard in chapter five besides the music, and above all the breath. The score has none of it, and it isn't changed: these are made here, with the browser's own sound, and go out beside it.
//   air(w)              the one place they come from. Null while no sound has been let in; everything below is then silent and harmless
//   breathOf(w, who)    a breath that goes on for as long as it is told to: .at(way, u, move, level) every frame. way: 'out' or 'in'; u: how far through it, 0 to 1; move: 1 while it goes, 0 while it is held.
//                       Held at the top or empty at the bottom there is nothing to hear, for as long as the player likes, and it goes on from there. who: 'berit', 'sunniva' (older, lower, slower to open), 'six' (six people, soft, not quite together)
//   sound5(w, what)     one sound: bell, lift, doors, tape, cry, click. wheels(w, v): the bed's wheels, at that speed, every frame
// The breath out begins at once and gets thinner over its five; the breath in begins with almost nothing and opens over its four. It is Berit's own, near, with no voice in it, and it is the count of this chapter
import { TUNE } from './tuning.js';
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

let kit = null, asked = 0, on = true;
const quiet = () => { const t = performance.now(); if (t - asked > 300) { asked = t; const b = document.querySelector('.hush'); on = !b || b.getAttribute('aria-pressed') !== 'false'; } return !on; }; /* the player's own switch for the sound: front.js */

export function air(w) {
  const c = w.sound?.score?.context; if (!c || c.state !== 'running') return null;
  if (kit?.c !== c) {
    const out = c.createGain(), press = c.createDynamicsCompressor(); out.gain.value = 0; press.threshold.value = -14; press.ratio.value = 4; out.connect(press).connect(c.destination);
    const n = c.sampleRate * 3, buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0); let a = 0, b = 0, s = 7; const r = () => { s = Math.imul(s ^ s >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0; return (s >>> 0) / 2147483648 - 1; };
    for (let i = 0; i < n; i++) { const v = r(); a = .97 * a + .03 * v * 3; b = .6 * b + .4 * v; d[i] = a * .5 + b * .5; } for (let i = 0; i < 4000; i++) { const k = i / 4000; d[i] = d[i] * k + d[n - 4000 + i] * (1 - k); }
    kit = { c, out, noise: buf, end: 3 - 4000 / c.sampleRate, breaths: {} };
  }
  kit.out.gain.setTargetAtTime(quiet() ? 0 : TUNE.volume, c.currentTime, .05); return kit;
}

const VOICES = { berit: { lo: 480, hi: 1280, q: 1.9, level: .58, pan: 0, throat: 340, cap: 1850 }, sunniva: { lo: 360, hi: 980, q: 1.8, level: .36, pan: -.3, throat: 260, cap: 1500 }, six: { lo: 320, hi: 860, q: 1.2, level: .34, pan: 0, throat: 230, cap: 1400 } };
class Breath {
  constructor(who) { this.who = who; this.v = VOICES[who]; }
  make(K) {
    const c = K.c, v = this.v; this.K = K; this.src = c.createBufferSource(); this.src.buffer = K.noise; this.src.loop = true; this.src.loopEnd = K.end; this.src.playbackRate.value = this.who === 'six' ? .8 : 1;
    this.a = c.createBiquadFilter(); this.a.type = 'bandpass'; this.a.Q.value = v.q; this.b = c.createBiquadFilter(); this.b.type = 'bandpass'; this.b.Q.value = 2.6; this.b.frequency.value = v.throat; this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = v.cap; this.lp.Q.value = .7; const low = c.createGain(); low.gain.value = .85; this.g = c.createGain(); this.g.gain.value = 0; const p = c.createStereoPanner(); p.pan.value = v.pan;
    this.src.connect(this.a).connect(this.g); this.src.connect(this.b).connect(low).connect(this.g); this.g.connect(this.lp).connect(p).connect(K.out); this.src.start();
    if (this.who === 'six') { const d = c.createDelay(.5), q = c.createStereoPanner(), g = c.createGain(); d.delayTime.value = .09; q.pan.value = .5; p.pan.value = -.5; g.gain.value = .8; this.g.connect(d).connect(g).connect(q).connect(K.out); }
  }
  at(way, u, move, level = 1) {
    const K = air(this.w); if (!K) return; if (this.K !== K) this.make(K); const t = K.c.currentTime, v = this.v; u = clamp(u);
    const g = way === 'out' ? Math.min(1, .25 + u * 14) * Math.pow(1 - u, 1.1) * .95 + .02 * (1 - u) : (.1 + .9 * Math.pow(u, .8)) * (1 - Math.max(0, u - .9) * 6) * .8, f = way === 'out' ? v.lo * (1.45 - .65 * u) : v.lo * 1.15 + (v.hi - v.lo * 1.15) * u;
    this.g.gain.setTargetAtTime(g * move * level * v.level, t, move ? .035 : .09); this.a.frequency.setTargetAtTime(f, t, .05); this.last = performance.now(); this.said = { way, u, move, g: g * move };
  }
  hush() { if (this.K) this.g.gain.setTargetAtTime(0, this.K.c.currentTime, .12); this.said = null; }
}
export function breathOf(w, who) { const L = w.breaths5 ||= {}, B = L[who] ||= new Breath(who); B.w = w; return B; }
export function stale(w) { const t = performance.now(); for (const B of Object.values(w.breaths5 || {})) if (B.said && t - B.last > 150) B.hush(); if (w.wheels5 && t - w.wheels5.t > 150) wheels(w, 0); } /* whoever has stopped being told to breathe is quiet */

const tone = (K, type, f, t, len, level, to) => { const o = K.c.createOscillator(), g = K.c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level, t + .012); g.gain.exponentialRampToValueAtTime(level * .001 + 1e-5, t + len); o.connect(g).connect(K.out); o.start(t); o.stop(t + len + .05); return g; };
const rush = (K, t, len, level, f0, f1, q = 1, type = 'bandpass', shape = null) => { const s = K.c.createBufferSource(), a = K.c.createBiquadFilter(), g = K.c.createGain(); s.buffer = K.noise; s.loop = true; a.type = type; a.Q.value = q; a.frequency.setValueAtTime(f0, t); a.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(0, t); for (const [k, v] of shape || [[.15, 1], [.8, .8], [1, 0]]) g.gain.linearRampToValueAtTime(level * v, t + len * k); s.connect(a).connect(g).connect(K.out); s.start(t, Math.random() * 2); s.stop(t + len + .05); };
const MADE = {
  bell(K, t) { for (const [f, l] of [[880, .09], [1320, .05], [2637, .015]]) tone(K, 'sine', f, t, 1.6, l); },
  lift(K, t) { rush(K, t, 1.5, .13, 180, 120, .7); rush(K, t + 1.35, .25, .16, 110, 70, 1); },
  click(K, t) { rush(K, t, .03, .2, 2600, 1500, 1.4); tone(K, 'sine', 310, t, .07, .05, 180); rush(K, t + .085, .025, .09, 1800, 1100, 1.4); }, /* the button of the lift, in and out again */
  doors(K, t) { rush(K, t, .7, .1, 300, 200, .7); },
  buzz(K, t) { for (const d of [0, .55]) for (const f of [196, 247]) { const o = K.c.createOscillator(), g = K.c.createGain(), a = K.c.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = f; a.type = 'lowpass'; a.frequency.value = 700; g.gain.setValueAtTime(0, t + d); g.gain.linearRampToValueAtTime(.045, t + d + .04); g.gain.setValueAtTime(.045, t + d + .32); g.gain.linearRampToValueAtTime(0, t + d + .4); o.connect(a).connect(g).connect(K.out); o.start(t + d); o.stop(t + d + .45); } },
  tape(K, t) { rush(K, t, .75, .22, 1800, 4200, .6, 'bandpass', [[.05, .7], [.2, .3], [.35, 1], [.5, .4], [.8, 1], [1, 0]]); },
  // the breath first, and then the yell, both behind a door: nothing above the middle of it gets through
  cry(K, t) {
    rush(K, t, .42, .3, 500, 1100, 1.2, 'bandpass', [[.2, .3], [.85, 1], [1, 0]]); const a = K.c.createBiquadFilter(), g = K.c.createGain(); a.type = 'lowpass'; a.frequency.value = 1250; g.gain.value = .11; a.connect(g).connect(K.out);
    let s = t + .62; for (const [len, f, l] of [[.95, 455, 1], [.8, 480, .9], [1.15, 440, 1], [.7, 465, .6]]) { for (const [k, v] of [[1, 1], [2, .7], [3, .5], [5, .2]]) { const o = K.c.createOscillator(), e = K.c.createGain(), shake = K.c.createOscillator(), much = K.c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * k * .86, s); o.frequency.linearRampToValueAtTime(f * k * 1.1, s + len * .25); o.frequency.linearRampToValueAtTime(f * k * .8, s + len); shake.frequency.value = 13; much.gain.value = f * k * .018; shake.connect(much).connect(o.frequency); e.gain.setValueAtTime(0, s); e.gain.linearRampToValueAtTime(v * l * .35, s + .06); e.gain.setValueAtTime(v * l * .3, s + len * .6); e.gain.linearRampToValueAtTime(0, s + len); o.connect(e).connect(a); o.start(s); shake.start(s); o.stop(s + len + .02); shake.stop(s + len + .02); } s += len + .33; if (s > t) rush(K, s - .3, .26, .1 * l, 500, 1000, 1.2); }
  },
};
export function sound5(w, what) { const K = air(w); if (!K) return false; MADE[what]?.(K, K.c.currentTime + .02); return true; }
export function wheels(w, v) {
  const K = air(w); if (!K) return; let W = w.wheels5; if (W?.K !== K) { const c = K.c, s = c.createBufferSource(), a = c.createBiquadFilter(), g = c.createGain(); s.buffer = K.noise; s.loop = true; a.type = 'lowpass'; a.Q.value = 3; g.gain.value = 0; s.connect(a).connect(g).connect(K.out); s.start(); W = w.wheels5 = { K, s, a, g }; }
  W.t = v ? performance.now() : 1e15; const t = K.c.currentTime; W.g.gain.setTargetAtTime(Math.min(.16, v * .14), t, .08); W.a.frequency.setTargetAtTime(110 + v * 190, t, .1); W.s.playbackRate.setTargetAtTime(.5 + Math.min(1, v) * .5, t, .1);
}
