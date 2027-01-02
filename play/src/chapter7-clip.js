// Chapter seven's tracked passage: frames 3248 to 3611 of motion/motion.json, Emeric's Holding, and how a body wears any part of the dance in this chapter.
// It is counted in pulses: thirty, six fives, twelve frames to a pulse, which at 150 a minute is the speed it was filmed at (design/chapter7/plan.md, section 1).
//   frame7(p)     the frame at pulse p. 1 is the first instant of the first pulse, 31 the end of the last
//   pose7(...)    one frame of the whole dance as somebody dances it at a place, from any chapter: where the film was cut, what comes after is put down where the body was (CUTS)
//   cheek7(...)   folded on the floor, the head turned so that one cheek is down. place.cheek asks for it, and CHEEKS7 has which way each of them faces
//   headTo7(...)  the head alone, from wherever it is, round to where b.head7 has it look
//   wear7(...)    put on a body what it is dancing, and take it off again: from rest, and to rest. It wears what chapter five's rounds ask for too (b.clip5), so that from the top one hand does all of it
//   sink7(...)    the hold gone out of somebody: a raised hand or foot comes down by a hand's breadth, and the back rounds
import { clamp, lerp, smooth } from './draw.js';
import { wears } from './chapter6-clip.js';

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

// ---- one cheek on the boards ----
// They sit folded towards us with the crown of the head to us, so a cheek is down when the face looks along the picture. It is a turn about the neck and nothing else of the body: the neck goes down a little, and the head lies lower, between the forearms, so that the eyes look out under one arm. All of them lie a little to the left, where there is room between the forearms, and who looks to the right more so: the near forearm would be over the face
// place.cheek: { to, turn, tilt, open }. to: -1 looks to the left of the picture, where Berit's wing is, 1 to the right. turn: degrees round from face down. tilt: degrees that the crown goes down to the boards, so that it is the upper ear that is seen. open: degrees that the face comes round to us along the floor. It goes by the frame, so it comes in as they fold, and a page opened in the middle of it has it. In frames 3612 to 3666, when Inward goes on out of the fold, the head comes up out of it
const ck = (to, turn, tilt, open = 0) => ({ to, turn, tilt, open }), DOWN7 = [3425, 3451], UP7 = [3612, 3666], LIES = 84 * Math.PI / 180;
// Noor looked at Piet, and Piet straight past her at Berit (chapters three and four). Emeric saw her foot and her hand under his arm (chapter seven)
export const CHEEKS7 = { Emeric: ck(-1, 72, 22), Berit: ck(-1, 72, 22), Noor: ck(1, 70, 20), Piet: ck(-1, 74, 24), Ambrose: ck(-1, 64, 16), Casimir: ck(1, 66, 18), Sunniva: ck(-1, 70, 24), Hedda: ck(1, 74, 22), Wen: ck(-1, 70, 20), Mags: ck(1, 66, 16), Oskar: ck(-1, 64, 18), Porter1: ck(1, 72, 23), Porter2: ck(-1, 74, 20), Porter3: ck(1, 68, 22) };
export const cheekOf7 = (w, n) => n === 'Emeric' && w.set.id === 'sea-lock' ? ck(-1, 72, 28, 32) : CHEEKS7[n]; /* at the lock his hat is over all of the crown, and he is showing her how: more of his face to us, and the head straight on the neck, which is how the hat is put on */
const around = (v, a, t) => { const c = Math.cos(t), s = Math.sin(t), d = (v[0] * a[0] + v[1] * a[1] + v[2] * a[2]) * (1 - c); return [v[0] * c + (a[1] * v[2] - a[2] * v[1]) * s + a[0] * d, v[1] * c + (a[2] * v[0] - a[0] * v[2]) * s + a[1] * d, v[2] * c + (a[0] * v[1] - a[1] * v[0]) * s + a[2] * d]; }, FACE = ['nose', 'lEar', 'rEar'];
const shortest = (A, B) => { const R = [0, 1, 2].map(r => [0, 1, 2].map(c => B[0][r] * A[0][c] + B[1][r] * A[1][c] + B[2][r] * A[2][c])), a = Math.acos(clamp((R[0][0] + R[1][1] + R[2][2] - 1) / 2, -1, 1)), x = [R[2][1] - R[1][2], R[0][2] - R[2][0], R[1][0] - R[0][1]], l = Math.hypot(...x); return [l > 1e-6 ? x.map(v => v / l) : [0, 1, 0], a]; }; /* the one turn that takes frame A to frame B */
export function cheek7(w, q, f, { to, turn, tilt, open }) {
  const k = smooth(...DOWN7, f) * (1 - smooth(...UP7, f)); if (k < .001) return; const I = w.m.i, at = n => { const i = I[n] * 3; return [q[i], q[i + 1], q[i + 2]]; }, set = (n, v) => q.set(v, I[n] * 3), less = (a, b) => a.map((v, i) => v - b[i]), D = Math.PI / 180;
  const fwd = [Math.cos(LIES), 0, Math.sin(LIES)], t = turn * D * -to, O = open * D * -to, face = around(around([0, -1, 0], fwd, -t), [0, 1, 0], O), crown = around(around(fwd, [0, 1, 0], O), face, tilt * D * to), right = [face[1] * crown[2] - face[2] * crown[1], face[2] * crown[0] - face[0] * crown[2], face[0] * crown[1] - face[1] * crown[0]];
  const neck = at('neck'), head = at('head'), rel = Object.fromEntries(FACE.map(n => [n, less(at(n), head)])), now = w.passage.frames(q)[1], [ax, ang] = shortest(now, [right, crown, face]);
  const chest = at('chest'), bone = less(neck, chest), nk = around(bone, [fwd[2], 0, -fwd[0]], .62 * k).map((v, i) => v + chest[i] + (i || !open ? 0 : 38 * to * k)), L = Math.hypot(...less(head, neck)), dir = less(head, neck).map((v, i) => lerp(v / L, crown[i] + (open ? [0, -.1, 0] : [to > 0 ? -.35 : -.2, -.3, 0])[i], k)), l = Math.hypot(...dir), hd = dir.map((v, i) => nk[i] + v / l * L);
  set('neck', nk); set('head', hd); for (const n of FACE) set(n, around(rel[n], ax, ang * k).map((v, i) => v + hd[i]));
}
export const UPTO7 = [-1, .22, .5]; /* from the floor to her face, in the wing */
export function headTo7(w, b) {
  const { k, to } = b.head7, I = w.m.i, q = b.pose, at = n => [0, 1, 2].map(i => q[I[n] * 3 + i]), h = at('head'), d = at('nose').map((v, i) => v - h[i]), l = Math.hypot(...d) || 1, u = d.map(v => v / l), T = Math.hypot(...to), v = to.map(a => a / T), ang = Math.acos(clamp(u[0] * v[0] + u[1] * v[1] + u[2] * v[2], -1, 1)) * k, ax = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], m = Math.hypot(...ax); if (m < 1e-3) return;
  for (const n of FACE) q.set(around(at(n).map((a, i) => a - h[i]), ax.map(a => a / m), ang).map((a, i) => a + h[i]), I[n] * 3); b.stir = true;
}

const HEAD = .4;
// place: { x, z, ref, turn, scale }: where the middle of the body stands in frame ref. small, leg: only marked (smaller() in passage.js): a number, or a number for each frame. own(w, q, f): somebody's own way of doing it
export function pose7(w, f, place, out) {
  const m = w.m, n = m.n * 3, p = m.i.pelvis * 3, q = sample7(w, f, w.c7Raw ||= new Float32Array(n)), r = Math.round(place.ref ?? FIRST7), D = m.data, [mx, mz] = moved(r), ox = D[r * n + p] + mx, oz = D[r * n + p + 2] + mz;
  const small = typeof place.small === 'function' ? place.small(f) : place.small; if (small > .01) q.set(w.passage.smaller(q, small, w.c7Small ||= new Float32Array(n), place.leg));
  w.passage.calm(q, HEAD); place.own?.(w, q, f); if (place.cheek) cheek7(w, q, f, place.cheek);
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
// Into it from rest and out of it to rest, as chapter six has it (wears() in chapter6-clip.js, by the way of rest.js). b.up7: they are coming to rest, and off the floor that takes longest. Until then nobody walks them anywhere
export function wear7(w, b, dt) {
  const at = wears(w, b, dt, { pose: pose7, jump: 40, onto: .7 }); b.up7 = !at && b.worn?.fade ? 1 : 0; if (!at) { if (!b.up7) b.down7 = null; } else if (b.clip5.loud) lands(w, b, b.clip5.loud);
}
// feet, and hands on the floor
function lands(w, b, level) {
  const i = w.m.i, S = b.down7 ||= {}, floor = w.surface(b.x);
  for (const c of 'lr') {
    const foot = Math.min(b.pose[i[c + 'Toe'] * 3 + 1], b.pose[i[c + 'Heel'] * 3 + 1]), hand = b.pose[i[c + 'Hand'] * 3 + 1];
    for (const [n, y, hi, lo] of [[c, foot, 60, 30], [c + 'h', hand, 170, 95]]) { const D = S[n] ||= { on: n.length === 1, t: 0 }; if (D.on ? y > hi : y < lo) { D.on = !D.on; if (D.on && w.t - D.t > .2) { D.t = w.t; w.sound.foot(floor, n.length > 1 ? level * .6 : level); } } }
  }
}
