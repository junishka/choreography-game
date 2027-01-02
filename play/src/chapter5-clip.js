// Chapter five's tracked passage: frames 2562 to 2932 of motion/motion.json, Sunniva's Ebb.
// It is counted in single pulses and not in counts: forty-five of them, five breaths of nine, out for five and in for four. The dancer doesn't divide them evenly (it nearly stops at the end of the second breath out, and runs in the fourth breath in),
// so there is a table: which frame each pulse begins on (design/chapter5/plan.md, section 1).
//   frame5(p)     the frame at pulse p. 1 is the first instant of the first pulse, 46 the end of the last
//   pose5(...)    one frame of the whole dance as somebody dances it at a place, from any chapter: where the film was cut, what comes after is put down where the plan says (CUTS)
//   wear5(...)    put on a body what it is dancing (b.clip5), and take it off again, in half a second each way
import { armTo } from './body.js';
import { clamp, lerp, smooth } from './draw.js';
import { settle, ease } from './rest.js';

export const FIRST5 = 2562, LAST5 = 2932, PULSES5 = 45;
export const SUNG5 = .4, LEARN5 = SUNG5 / .75; /* seconds to a pulse, at the dance's own speed and while it is learned */
const AT = [
  2562, 2572, 2581, 2591, 2602, 2612, 2621, 2630, 2639,
  2647, 2656, 2664, 2673, 2683, 2696, 2702, 2707, 2712,
  2719, 2728, 2738, 2748, 2758, 2769, 2779, 2788, 2797,
  2807, 2816, 2824, 2833, 2842, 2851, 2864, 2876, 2888,
  2900, 2910, 2914, 2916, 2918, 2919, 2922, 2925, 2929, 2932,
];
// the last breath in is fourteen frames for four pulses: it is let begin slowly and end slowly
const UP5 = (p) => lerp(2918.6, 2932, smooth(0, 1, (p - 42) / 4));
export function frame5(p) {
  const q = clamp(p, 1, PULSES5 + 1); if (q >= 41 && q < 42) return lerp(2918, 2918.6, q - 41); if (q >= 42) return UP5(q);
  const i = Math.min(Math.floor(q), PULSES5), a = AT[i - 1]; return lerp(a, AT[i], q - i);
}

// where the film was cut: everything from that frame on is moved by so much (metres), and the two bodies turn into one another in the frames beside it
const CUTS = [[2183, -.34, -.08, 0] /* a piece of movement is missing here: between 2182 and 2183 the one body turns into the other, over as long as whoever asks for it takes (chapter5-top.js gives it two counts) */, [2280, 1.82, -.17, 8], [2828, .51, -.26, 8]];
const moved = f => { let x = 0, z = 0; for (const [c, dx, dz] of CUTS) if (f >= c) { x += dx; z += dz; } return [x * 1000, z * 1000]; };
function raw(w, f, out) {
  const m = w.m, k = m.n * 3, D = m.data, fc = clamp(f, 0, m.frames - 1.001), i = Math.floor(fc), t = CUTS.some(c => c[0] === i + 1) ? 0 : fc - i, [ox, oz] = moved(i);
  for (let q = 0; q < k; q += 3) { out[q] = lerp(D[i * k + q], D[(i + 1) * k + q], t) + ox; out[q + 1] = lerp(D[i * k + q + 1], D[(i + 1) * k + q + 1], t); out[q + 2] = lerp(D[i * k + q + 2], D[(i + 1) * k + q + 2], t) + oz; }
  return out;
}
export function sample5(w, f, out) {
  const n = w.m.n * 3; for (const [c, , , wide] of CUTS) { const a = c - wide / 2 - 1, b = c + wide / 2; if (f > a && f < b) return w.passage.mix(raw(w, a, w.c5A ||= new Float32Array(n)), raw(w, b, w.c5B ||= new Float32Array(n)), smooth(a, b, f), out); }
  return raw(w, f, out);
}

const HEAD = .4;
// place: { x, z, ref, turn, scale }: where the middle of the body stands in frame ref. small, leg: only marked (smaller() in passage.js). own(w, q, f): somebody's own way of doing it
export function pose5(w, f, place, out) {
  const m = w.m, n = m.n * 3, p = m.i.pelvis * 3, q = sample5(w, f, w.c5Raw ||= new Float32Array(n)), r = Math.round(place.ref ?? FIRST5), D = m.data, [mx, mz] = moved(r), ox = D[r * n + p] + mx, oz = D[r * n + p + 2] + mz;
  if (place.small > .01) q.set(w.passage.smaller(q, place.small, w.c5Small ||= new Float32Array(n), place.leg));
  w.passage.calm(q, HEAD); place.own?.(w, q, f);
  const a = (place.turn || 0) * Math.PI / 180, C = Math.cos(a), S = Math.sin(a), K = place.scale || 1, y = w.set.ground(place.x) * 1000;
  for (let i = 0; i < n; i += 3) { const x = q[i] - ox, z = q[i + 2] - oz; out[i] = place.x * 1000 + (x * C - z * S) * K; out[i + 1] = y + q[i + 1] * K; out[i + 2] = place.z * 1000 + (x * S + z * C) * K; }
  return { x: out[p] / 1000, y: y / 1000, z: out[p + 2] / 1000 };
}
export function begins5(w, f, place) { const q = w.c5T ||= new Float32Array(w.m.n * 3), s = pose5(w, f, place, q); return { x: s.x, z: s.z, face: w.passage.heading(q) }; }

// Sunniva's right arm goes as high as her ear and stops there
export function lowArm(w, q) {
  const I = w.m.i, top = q[I.rEar * 3 + 1] - 20, k = I.rWrist * 3; if (q[k + 1] <= top) return;
  const s = I.rShoulder * 3, dx = q[k] - q[s], dz = q[k + 2] - q[s + 2], l = Math.hypot(dx, dz) || 1, far = clamp((q[k + 1] - top) * .6, 0, 260);
  const to = [q[k] + dx / l * far, top, q[k + 2] + dz / l * far + 30], d = [to[0] - q[s], to[1] - q[s + 1], to[2] - q[s + 2]], L = Math.hypot(...d) || 1;
  armTo(q, I, 'r', 1, to, [-.3, -1, .4], d.map(v => v / L), [0, -1, .3], 1);
}

// ---- the breath in a body: the shoulders and the chest go up with it. k: 0 empty to 1 full. shrug: held too long, the shoulders go on up to the ears ----
const ARM = /Shoulder|Elbow|Wrist|Hand|Thumb|Index|Pinky/, FACE = /head|nose|Ear|neck/;
export function breathe5(w, b, k, shrug = 0, big = 1) {
  if (k < .01 && shrug < .01) return; const q = b.pose, I = w.m.i, K = b.scale || 1, up = (15 * k + 52 * shrug) * K * big, ch = I.chest * 3, sp = I.spine * 3, ax = [q[ch] - q[sp], q[ch + 1] - q[sp + 1], q[ch + 2] - q[sp + 2]], l = Math.hypot(...ax) || 1, u = ax.map(v => v / l);
  const ls = I.lShoulder * 3, rs = I.rShoulder * 3, wide = [q[ls] - q[rs], q[ls + 1] - q[rs + 1], q[ls + 2] - q[rs + 2]].map(v => v * .035 * k * big);
  for (const n of w.m.names) { const i = I[n] * 3, a = ARM.test(n) ? 1 : FACE.test(n) ? .3 * (1 - shrug) : n === 'chest' ? .35 : 0; if (!a) continue; const s = ARM.test(n) ? n[0] === 'l' ? 1 : -1 : 0; for (let d = 0; d < 3; d++) q[i + d] += u[d] * up * a + wide[d] * s; }
  b.stir = true;
}

// ---- on a body ----
// N.end: the last frame of a dance that is over. The film is cut there too, and she is on her toes in it with her arms out: as wear3() has it in chapter three, a body that has come to that frame is let go of, and comes to rest on its feet. Every dance of the chapter ends so (the developer, 1 January: a dance finishes at rest, and not in the middle of something): whoever says that one is over gives its last frame as the end, whichever frame that is. REST5: how long that takes, and the next line waits for it
// And it begins at rest as well: whoever counts somebody in puts the dance on them on the last count, and into says how long that is, so that they are in the first shape when it begins
// b.rest5: the same for a shape that was held and is now let go of. 2: by the one way to rest that the other chapters have (rest.js), one foot after the other. That turns her to the left or to the right, whichever is nearer: b.faces5, if it is set, is the way that she stands instead
export const REST5 = 1.1, FLOOR5 = 1.5; /* seconds: from her feet, and from lower down than .62 of a metre at the hips */
export function wear5(w, b, dt) {
  let N = b.clip5; const was = b.clip5Was; b.clip5End = N?.end && N.f >= N.end - .01 ? (b.clip5End || 0) + dt : 0; const ended = b.clip5End > .1; if (ended) N = null; if (!N && !was && !b.clip5Fade) return; b.stir = true;
  const n = w.m.n * 3, M = b.clip5Made ||= new Float32Array(n); let at = null, to = b.pose; if (N) { at = pose5(w, N.f, N.place, M); to = M; }
  if (b.clip5Cut) { b.clip5Fade = null; b.clip5Cut = false; }
  else if (!N && was && b.rest5 === 2) { b.clip5Fade = settle(w, b, b.soft3?.shown || b.pose, { len: 1.5 }); if (b.clip5Fade && b.faces5 != null) b.heading = b.face = b.faces5; b.faces5 = null; }
  else if (N ? !was || Math.abs(N.f - was.f) > 16 || N.place !== was.place && !N.join : was) b.clip5Fade = { t: 0, len: ended || b.rest5 ? b.pose[w.m.i.pelvis * 3 + 1] - (b.gy || 0) * 1000 < 620 * (b.scale || 1) ? FLOOR5 : REST5 : N?.into ?? .55, from: (b.soft3?.shown || b.pose).slice() };
  if (!N) b.rest5 = 0; if (!N && was && !b.clip5Fade?.rest) { b.place(b.x, b.z, b.heading); b.face = Math.cos(b.heading) < 0 ? Math.PI : 0; }
  b.clip5Was = N ? { f: N.f, place: N.place } : null;
  const F = b.clip5Fade; if (F?.rest) { const q = ease(w, F, b, to, dt); if (q) to = q; else b.clip5Fade = null; } else if (F) { F.t += dt; if (F.t >= F.len) b.clip5Fade = null; else to = w.passage.mix(F.from, to, smooth(0, F.len, F.t), b.clip5Mix ||= new Float32Array(n)); }
  if (to !== b.pose) b.pose.set(to);
  if (at) { const p = w.m.i.pelvis * 3; b.x = F ? b.pose[p] / 1000 : at.x; b.z = F ? b.pose[p + 2] / 1000 : at.z; b.vx = b.vz = 0; b.heading = b.face = w.passage.heading(b.pose); b.walkW = b.runW = 0; if (N.loud) lands(w, b, N.loud, N.f); }
}
// bare feet and bare hands on hospital lino
function lands(w, b, level, f) {
  const i = w.m.i, S = b.down5 ||= {};
  for (const c of 'lr') {
    const foot = Math.min(b.pose[i[c + 'Toe'] * 3 + 1], b.pose[i[c + 'Heel'] * 3 + 1]), hand = b.pose[i[c + 'Hand'] * 3 + 1], hard = f > 2896 && f < 2912 ? 1.7 : 1;
    for (const [n, y, hi, lo] of [[c, foot, 50, 26], [c + 'h', hand, 160, 85]]) { const D = S[n] ||= { on: n.length === 1, t: 0 }; if (D.on ? y > hi : y < lo) { D.on = !D.on; if (D.on && w.t - D.t > .2) { D.t = w.t; w.sound.foot('lino', level * hard); } } }
  }
}
