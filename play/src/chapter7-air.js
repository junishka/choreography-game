// What is heard in chapter seven besides the music: the lock, the water, the wheel, and the small things. The score has none of it and it isn't changed: these are made here, with the browser's own sound, and go out beside it (air() in chapter5-air.js).
// There is no music for the Holding yet. Until it is made the rounds are danced to this: a drop of water on every pulse, a deeper one on the first of each five. When she waits it goes round on the pulse that she waits on.
//   sound7(w, what, o)   one sound: drop, radio, pin, turn (the wheel comes round an eighth), back (it runs back, and stops against his knee), press, buzz, kettle, clogs, cloth, horn, bag, zip, paper, light, hum
//   flows(w, what, k)    a sound that goes on, as loud as k, every frame: sluice, sea (still water in a lock), motor (the gates), ship. Whoever stops asking for it is quiet
import { air } from './chapter5-air.js';

const tone = (K, type, f, t, len, level, to) => { const o = K.c.createOscillator(), g = K.c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level, t + .008); g.gain.exponentialRampToValueAtTime(level * .001 + 1e-5, t + len); o.connect(g).connect(K.out); o.start(t); o.stop(t + len + .05); };
const rush = (K, t, len, level, f0, f1, q = 1, type = 'bandpass', shape = null) => { const s = K.c.createBufferSource(), a = K.c.createBiquadFilter(), g = K.c.createGain(); s.buffer = K.noise; s.loop = true; a.type = type; a.Q.value = q; a.frequency.setValueAtTime(f0, t); a.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(0, t); for (const [k, v] of shape || [[.15, 1], [.8, .8], [1, 0]]) g.gain.linearRampToValueAtTime(level * v, t + len * k); s.connect(a).connect(g).connect(K.out); s.start(t, Math.random() * 2); s.stop(t + len + .05); };
const knock = (K, t, f, level) => { tone(K, 'triangle', f, t, .09, level, f * .6); rush(K, t, .05, level * .8, f * 4, f * 2, 1.5, 'bandpass', [[.05, 1], [1, 0]]); };
const MADE = {
  drop(K, t, { first, soft = 1 }) { const f = first ? 520 : 880; tone(K, 'sine', f, t, first ? .24 : .13, (first ? .13 : .055) * soft, f * 1.7); if (first) tone(K, 'sine', f / 2, t, .3, .06 * soft); },
  radio(K, t) { rush(K, t, .16, .1, 1800, 2400, 2, 'bandpass', [[.05, 1], [.8, .7], [1, 0]]); tone(K, 'square', 1180, t + .16, .07, .018); rush(K, t + .3, .9, .05, 900, 1300, 3, 'bandpass', [[.1, 1], [.2, .3], [.35, .9], [.5, .2], [.65, 1], [.85, .4], [1, 0]]); },
  pin(K, t) { knock(K, t, 420, .3); tone(K, 'triangle', 1240, t + .02, .7, .06); knock(K, t + .13, 260, .2); },
  turn(K, t) { rush(K, t, .5, .09, 170, 120, 3); tone(K, 'sawtooth', 93, t + .05, .35, .018, 81); knock(K, t + .42, 190, .16); },
  back(K, t) { for (let i = 0; i < 6; i++) knock(K, t + i * .07 * (1 - i * .05), 230 + i * 14, .1 + i * .015); knock(K, t + .5, 110, .34); },
  press(K, t) { knock(K, t, 340, .2); tone(K, 'sine', 90, t + .1, .5, .08, 60); },
  buzz(K, t) { for (const d of [0, .5]) for (const f of [165, 208]) tone(K, 'sawtooth', f, t + d, .36, .028); },
  kettle(K, t) { rush(K, t, 2.6, .05, 2600, 4200, 6, 'bandpass', [[.3, .4], [.8, 1], [1, 0]]); },
  clogs(K, t) { [0, .09, .15, .27, .33, .46].forEach((d, i) => knock(K, t + d, 300 + (i * 83) % 170, .17)); },
  cloth(K, t, { soft = 1 }) { rush(K, t, .34, .13 * soft, 620, 340, .8); },
  horn(K, t) { for (const f of [87, 130.5, 174.5]) tone(K, 'sawtooth', f, t, 2.2, .02); },
  bag(K, t) { rush(K, t, .16, .16, 260, 120, .8, 'bandpass', [[.1, 1], [1, 0]]); },
  zip(K, t) { rush(K, t, .16, .14, 2200, 2600, 2); rush(K, t + .7, .5, .18, 1800, 4200, 2, 'bandpass', [[.05, .8], [.9, 1], [1, 0]]); },
  paper(K, t) { rush(K, t, .3, .1, 2600, 3800, .8, 'bandpass', [[.1, 1], [.4, .3], [.6, .9], [1, 0]]); },
  light(K, t) { knock(K, t, 520, .14); },
};
export function sound7(w, what, o = {}) { const K = air(w); if (!K) return false; MADE[what]?.(K, K.c.currentTime + .012, o); return true; }

const FLOWS = { sluice: ['bandpass', 540, .5, .11, 1], sea: ['lowpass', 260, .6, .055, .5], motor: ['bandpass', 118, 4, .22, .6], ship: ['lowpass', 92, 1.4, .5, .45] };
export function flows(w, what, k) {
  const K = air(w); if (!K) return; const L = w.flows7 ||= {}, [type, f, q, level, rate] = FLOWS[what]; let S = L[what];
  if (S?.K !== K) { if (!(k > .001)) return; const c = K.c, s = c.createBufferSource(), a = c.createBiquadFilter(), g = c.createGain(); s.buffer = K.noise; s.loop = true; s.playbackRate.value = rate; a.type = type; a.frequency.value = f; a.Q.value = q; g.gain.value = 0; s.connect(a).connect(g).connect(K.out); s.start(); S = L[what] = { K, g }; }
  S.t = w.t; S.k = k; S.g.gain.setTargetAtTime(level * k, K.c.currentTime, .15);
}
export function still7(w) { for (const S of Object.values(w.flows7 || {})) if (S.k && w.t - S.t > .1) { S.k = 0; S.g.gain.setTargetAtTime(0, S.K.c.currentTime, .3); } }
