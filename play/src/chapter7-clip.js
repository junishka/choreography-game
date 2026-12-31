// Chapter seven's tracked passage: frames 3248 to 3611 of motion/motion.json, Emeric's Holding, and how a body wears any part of the dance in this chapter.
// It is counted in pulses: thirty, six fives, twelve frames to a pulse, which at 150 a minute is the speed it was filmed at (design/chapter7/plan.md, section 1).
//   frame7(p)     the frame at pulse p. 1 is the first instant of the first pulse, 31 the end of the last
//   pose7(...)    one frame of the whole dance as somebody dances it at a place, from any chapter: where the film was cut, what comes after is put down where the body was (CUTS)
//   wear7(...)    put on a body what it is dancing, and take it off again. It wears what chapter five's rounds ask for too (b.clip5), so that from the top one hand does all of it
//   sink7(...)    the hold gone out of somebody: a raised hand or foot comes down by a hand's breadth, and the back rounds
import { clamp, lerp, smooth } from './draw.js';

export const FIRST7 = 3248, LAST7 = 3611, PULSES7 = 30;
export const SUNG7 = .4, LEARN7 = .6; /* seconds to a pulse, at the dance's own speed and while it is learned */
const AT = [3248, 3261, 3273, 3285, 3297, 3309, 3321, 3333, 3345, 3357, 3369, 3381, 3393, 3405, 3417, 3429, 3441, 3453, 3465, 3478, 3490, 3502, 3514, 3526, 3538, 3551, 3563, 3575, 3587, 3599, 3611];
export function frame7(p) { const q = clamp(p, 1, PULSES7 + 1), i = Math.min(Math.floor(q), PULSES7); return lerp(AT[i - 1], AT[i], q - i); }

// where the film was cut: everything from that frame on is moved by so much (metres), and the two bodies turn into one another in the frames beside it. The first three are chapter five's; the last is the join of Ebb with chapter six's Reeds
const CUTS = [[2183, -.34, -.08, 0], [2280, 1.82, -.17, 8], [2828, .51, -.26, 8], [2933, -.91, .33, 8]];
const moved = f => { let x = 0, z = 0; for (const [c, dx, dz] of CUTS) if (f >= c) { x += dx; z += dz; } return [x * 1000, z * 1000]; };
function raw(w, f, out) {
  const m = w.m, k = m.n * 3, D = m.data, fc = clamp(f, 0, m.frames - 1.001), i = Math.floor(fc), t = CUTS.some(c => c[0] === i + 1) ? 0 : fc - i, [ox, oz] = moved(i);
  for (let q = 0; q < k; q += 3) { out[q] = lerp(D[i * k + q], D[(i + 1) * k + q], t) + ox; out[q + 1] = lerp(D[i * k + q + 1], D[(i + 1) * k + q + 1], t); out[q + 2] = lerp(D[i * k + q + 2], D[(i + 1) * k + q + 2], t) + oz; }
  return out;
}
export function sample7(w, f, out) {
  const n = w.m.n * 3; for (const [c, , , wide] of CUTS) { const a = c - wide / 2 - 1, b = c + wide / 2; if (f > a && f < b) return w.passage.mix(raw(w, a, w.c7A ||= new Float32Array(n)), raw(w, b, w.c7B ||= new Float32Array(n)), smooth(a, b, f), out); }
  return raw(w, f, out);
}

const HEAD = .4;
// place: { x, z, ref, turn, scale }: where the middle of the body stands in frame ref. small, leg: only marked (smaller() in passage.js): a number, or a number for each frame. own(w, q, f): somebody's own way of doing it
export function pose7(w, f, place, out) {
  const m = w.m, n = m.n * 3, p = m.i.pelvis * 3, q = sample7(w, f, w.c7Raw ||= new Float32Array(n)), r = Math.round(place.ref ?? FIRST7), D = m.data, [mx, mz] = moved(r), ox = D[r * n + p] + mx, oz = D[r * n + p + 2] + mz;
  const small = typeof place.small === 'function' ? place.small(f) : place.small; if (small > .01) q.set(w.passage.smaller(q, small, w.c7Small ||= new Float32Array(n), place.leg));
  w.passage.calm(q, HEAD); place.own?.(w, q, f);
  const a = (place.turn || 0) * Math.PI / 180, C = Math.cos(a), S = Math.sin(a), K = place.scale || 1, y = w.set.ground(place.x) * 1000;
  for (let i = 0; i < n; i += 3) { const x = q[i] - ox, z = q[i + 2] - oz; out[i] = place.x * 1000 + (x * C - z * S) * K; out[i + 1] = y + q[i + 1] * K; out[i + 2] = place.z * 1000 + (x * S + z * C) * K; }
  return { x: out[p] / 1000, y: y / 1000, z: out[p + 2] / 1000 };
}
export function begins7(w, f, place) { const q = w.c7T ||= new Float32Array(w.m.n * 3), s = pose7(w, f, place, q); return { x: s.x, z: s.z, face: w.passage.heading(q) }; }

const ARM = /Elbow|Wrist|Hand|Thumb|Index|Pinky/, HEADS = /head|nose|Ear|neck/;
export function sink7(w, b, k) {
  if (k < .01) return; const q = b.pose, I = w.m.i, K = b.scale || 1, y = n => q[I[n] * 3 + 1], sh = Math.min(y('lShoulder'), y('rShoulder')), floor = b.gy * 1000 || 0, up = y('chest') - y('pelvis') > 250 * K;
  for (const c of 'lr') { const high = smooth(-60, 260, y(c + 'Wrist') - sh), low = smooth(180, 520, y(c + 'Ankle') - floor); for (const n of w.m.names) { if (n[0] !== c) continue; const i = I[n] * 3 + 1; if (ARM.test(n)) q[i] -= (n === c + 'Elbow' ? 45 : 100) * high * k * K; if (/Ankle|Heel|Toe/.test(n)) q[i] -= 105 * low * k * K; if (n === c + 'Knee') q[i] -= 50 * low * k * K; } }
  const f = w.passage.heading(q), fx = Math.cos(f), fz = Math.sin(f), d = up ? 1 : .35; for (const n of w.m.names) { const a = HEADS.test(n) ? 1 : /Shoulder/.test(n) || ARM.test(n) && y(n) > sh - 100 ? .5 : n === 'chest' ? .35 : 0; if (!a) continue; const i = I[n] * 3; q[i] += fx * 38 * a * k * d; q[i + 2] += fz * 38 * a * k * d; q[i + 1] -= 30 * a * k; } b.stir = true;
}

// ---- on a body ----
export function wear7(w, b, dt) {
  const N = b.clip5, was = b.clip7Was; if (!N && !was && !b.clip7Fade) { b.down7 = null; b.up7 = 0; return; } b.stir = true;
  const n = w.m.n * 3, M = b.clip7Made ||= new Float32Array(n); let at = null, to = b.pose; if (N) { at = pose7(w, N.f, N.place, M); to = M; }
  if (b.clip5Cut) { b.clip7Fade = null; b.clip5Cut = false; }
  else if (N ? !was || Math.abs(N.f - was.f) > 40 || N.place !== was.place && !N.join : was) { const from = (was || b.clip7Fade) && b.pose7 || b.pose, low = from[w.m.i.head * 3 + 1] / 1000 - (b.gy || 0) < .75; b.clip7Fade = { t: 0, len: N ? .7 : low ? 1.7 : .7, from: from.slice(), low: !N && low }; } /* off the floor takes longer */
  if (!N && was) { b.place(b.x, b.z, b.heading); b.face = Math.cos(b.heading) < 0 ? Math.PI : 0; }
  b.clip7Was = N ? { f: N.f, place: N.place } : null; b.up7 = !N && b.clip7Fade ? 1 : 0;
  const F = b.clip7Fade; if (F) { F.t += dt; if (F.t >= F.len) b.clip7Fade = null; else to = w.passage.mix(F.from, to, smooth(0, F.len, F.t), b.clip7Mix ||= new Float32Array(n)); }
  if (to !== b.pose) b.pose.set(to);
  if (at) { const p = w.m.i.pelvis * 3; b.x = F ? b.pose[p] / 1000 : at.x; b.z = F ? b.pose[p + 2] / 1000 : at.z; b.vx = b.vz = 0; b.heading = b.face = w.passage.heading(b.pose); b.walkW = b.runW = 0; if (N.loud) lands(w, b, N.loud); }
  (b.pose7 ||= new Float32Array(n)).set(b.pose);
}
// feet, and hands on the floor
function lands(w, b, level) {
  const i = w.m.i, S = b.down7 ||= {}, floor = w.surface(b.x);
  for (const c of 'lr') {
    const foot = Math.min(b.pose[i[c + 'Toe'] * 3 + 1], b.pose[i[c + 'Heel'] * 3 + 1]), hand = b.pose[i[c + 'Hand'] * 3 + 1];
    for (const [n, y, hi, lo] of [[c, foot, 60, 30], [c + 'h', hand, 170, 95]]) { const D = S[n] ||= { on: n.length === 1, t: 0 }; if (D.on ? y > hi : y < lo) { D.on = !D.on; if (D.on && w.t - D.t > .2) { D.t = w.t; w.sound.foot(floor, n.length > 1 ? level * .6 : level); } } }
  }
}
