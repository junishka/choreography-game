// Chapter six's tracked passage: frames 2933 to 3247 of motion/motion.json, Hedda's Reeds.
// Thirty-five pulses, and the wind comes on 1, 5, 9, 16 and 27 (design/chapter6/plan.md, section 1). The table says which frame each pulse begins on.
//   frame6(p, more)   the frame at pulse p. 1 is the first instant of the first pulse, 36 the end of the last. more: pulses that the hand is kept up longer (between 3222 and 3237, where she is nearly still)
//   place6(...)       where she stands for a round. The film is cut at 2933: a round of Reeds is put down from its own first frame, and the run from the top (chapter6-top.js) puts it down where Ebb left her
//   bend6(...)        a body bending over like a reed, more the higher up. It is for what is not in the film: leaning early, swaying the wrong way, being passed
//   putting a frame on a body is chapter five's: b.clip5 = { f, place, own } and wear5()
import { armTo } from './body.js';
import { clamp, lerp, smooth } from './draw.js';

export const FIRST6 = 2933, LAST6 = 3247, PULSES6 = 35, WINDS6 = [1, 5, 9, 16, 27];
export const SUNG6 = .4, LEARN6 = SUNG6 / .75; /* seconds to a pulse */
const AT = [2933, 2943, 2953, 2963, 2973, 2982, 2991, 3000, 3009, 3019, 3029, 3041, 3053, 3058, 3063, 3068, 3076, 3085, 3093, 3105, 3117, 3127, 3137, 3149, 3161, 3169, 3177, 3189, 3199, 3209, 3216, 3222, 3227, 3232, 3238, 3247];
// how fast it goes at each of them, so that the speed never jumps from one pulse to the next (the slopes of Fritsch and Carlson: it never runs backwards)
const D = AT.map((v, i) => { const a = i ? v - AT[i - 1] : 0, b = i < AT.length - 1 ? AT[i + 1] - v : 0; return !a ? b : !b ? a : 2 * a * b / (a + b); });
const curve = q => { const i = Math.min(Math.floor(q), PULSES6) - 1, t = q - 1 - i, a = AT[i], b = AT[i + 1], m = D[i], n = D[i + 1], t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * a + (t3 - 2 * t2 + t) * m + (3 * t2 - 2 * t3) * b + (t3 - t2) * n; };
export function frame6(p, more = 0) {
  if (more && p > 32) { const end = 35 + more; p = p < end ? 32 + (p - 32) * 3 / (end - 32) : p - more; } return curve(clamp(p, 1, PULSES6 + .9999));
}
export const place6 = (w, id, o = {}) => { const S = w.set.dance, s = S[id] || {}; return { x: S.x + (s.dx || 0), z: S.z + (s.dz || 0), ref: FIRST6, turn: 0, scale: 1, ...o }; };

// ---- bending. to: metres at the height of the head, along the picture; deep: the same towards us ----
export function bend6(w, q, to, deep = 0) {
  if (Math.abs(to) + Math.abs(deep) < .001) return; const n = q.length; let low = 1e9; for (let i = 1; i < n; i += 3) low = Math.min(low, q[i]);
  for (let i = 0; i < n; i += 3) { const h = Math.max(0, q[i + 1] - low - 90) / 1500, k = h * h * 1000; q[i] += to * k; q[i + 2] += deep * k; q[i + 1] -= Math.abs(to) * k * .22 * h; }
}
// the hand at the end, taken down before it was allowed: 0 where it is, 1 at the shoulder
export function sink6(w, q, k) {
  if (k < .004) return; const I = w.m.i, g = n => { const i = I[n] * 3; return [q[i], q[i + 1], q[i + 2]]; }, s = g('lShoulder'), h = g('lWrist'), to = [s[0] + (h[0] - s[0]) * .7, s[1] - 60, s[2] + 190], u = smooth(0, 1, k);
  armTo(q, I, 'l', -1, h.map((v, i) => lerp(v, to[i], u)), [-.3, -1, .2], [.3, 1 - u * .7, .4 * u], [0, -.2, 1], 1);
}

// what is heard of a foot when it lands
export function lands6(w, b, level) {
  const i = w.m.i, S = b.down6 ||= {}; for (const c of 'lr') { const y = Math.min(b.pose[i[c + 'Toe'] * 3 + 1], b.pose[i[c + 'Heel'] * 3 + 1]) - (b.gy || 0) * 1000, F = S[c] ||= { on: true, t: 0 }; if (F.on ? y > 55 : y < 28) { F.on = !F.on; if (F.on && w.t - F.t > .2) { F.t = w.t; if (level > .02) w.sound.foot(w.set.floorOf || 'boards', level); } } }
}
