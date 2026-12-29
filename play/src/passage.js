// The dance itself, on anybody. Where a round of a count is danced, what is seen is the tracked passage (motion.json) and not a walk made up here.
//   Which frames: PASSAGE in bout.js. A place in it is p, in counts: -2 to 0 the two for nothing, 0 to 5 the five, 5 to 9 the four.
//   A body dances by having `dancing` set: { p, spot, small }. wear() then puts the tracked pose on it, every frame, after everything else has moved it.
//   spot: { x, z, turn, scale }. x, z is where the foot she balances on stands (that is where the tape is); turn, in degrees, is how far the whole dance is turned on the floor.
//   small, 0 to 1: how much of it is only marked. Ambrose is past sixty: the leg goes a little way up, the arms go to the shoulder, and the steps, the turn and the sitting down are the same.
import { PASSAGE } from './bout.js';
import { ik, CLIPS } from './body.js';
import { clamp, lerp, smooth } from './draw.js';

const TREE = [['spine', 'pelvis'], ['chest', 'spine'], ['neck', 'chest'], ['head', 'neck'], ['nose', 'head'], ['lEar', 'head'], ['rEar', 'head'], ...'lr'.split('').flatMap(c => [['Shoulder', 'chest'], ['Elbow', c + 'Shoulder'], ['Wrist', c + 'Elbow'], ['Hand', c + 'Wrist'], ['Thumb', c + 'Wrist'], ['Index', c + 'Wrist'], ['Pinky', c + 'Wrist'], ['Hip', 'pelvis'], ['Knee', c + 'Hip'], ['Ankle', c + 'Knee'], ['Heel', c + 'Ankle'], ['Toe', c + 'Ankle']].map(([a, b]) => [c + a, b]))];
const FLOOR = ['lToe', 'lHeel', 'rToe', 'rHeel', 'pelvis'];
export const HANDS_DOWN = 6.35; // where in it both hands are at the feet: frame 917. A pair is on the floor from here

export class Passage {
  constructor(m) { this.m = m; this.tree = TREE.map(([a, b]) => [m.i[a] * 3, m.i[b] * 3]); this.low = FLOOR.map(n => m.i[n] * 3); this.raw = new Float32Array(m.n * 3); this.t = new Float32Array(m.n * 3); this.end = {}; const q = this.frame(PASSAGE.two[0], this.raw), i = m.i; this.ox = (q[i.lToe * 3] + q[i.lHeel * 3]) / 2; this.oz = (q[i.lToe * 3 + 2] + q[i.lHeel * 3 + 2]) / 2; const s = CLIPS['berit-stand']({ m, t: 0, seed: 0 }); this.stood = s; }
  // one frame of it, with the tracker's worst mended (see MENDS in bout.js): between two frames that can be trusted the body goes evenly from one to the other
  frame(f, out) { const m = this.m; for (const [a, b] of PASSAGE.mends) if (f > a && f < b) { const A = m.at(a / m.fps), Z = m.at(b / m.fps); return this.mix(A, Z, smooth(a, b, f), out); } return m.at(f / m.fps, out); }
  // from one body to another: every bone keeps its length and turns, and whatever stands on the floor goes on standing on it
  mix(a, b, k, out) { const w = k => (i, j, d) => a[i + d] - a[j + d] + (b[i + d] - b[j + d] - a[i + d] + a[j + d]) * k, v = w(k); let la = 1e9, lb = 1e9, lo = 1e9; for (let d = 0; d < 3; d++) out[d] = lerp(a[d], b[d], k); for (const [i, j] of this.tree) { const A = Math.hypot(a[i] - a[j], a[i + 1] - a[j + 1], a[i + 2] - a[j + 2]), Z = Math.hypot(b[i] - b[j], b[i + 1] - b[j + 1], b[i + 2] - b[j + 2]), x = v(i, j, 0), y = v(i, j, 1), z = v(i, j, 2), s = lerp(A, Z, k) / Math.max(20, Math.hypot(x, y, z)); out[i] = out[j] + x * s; out[i + 1] = out[j + 1] + y * s; out[i + 2] = out[j + 2] + z * s; }
    for (const i of this.low) { la = Math.min(la, a[i + 1]); lb = Math.min(lb, b[i + 1]); lo = Math.min(lo, out[i + 1]); } const up = lerp(la, lb, k) - lo; for (let i = 1; i < out.length; i += 3) out[i] += up; return out; }
  heading(q) { const i = this.m.i, r = n => [q[i['r' + n] * 3] - q[i['l' + n] * 3], q[i['r' + n] * 3 + 2] - q[i['l' + n] * 3 + 2]], h = r('Hip'), s = r('Shoulder'), x = h[0] / 184 + s[0] / 300, z = h[1] / 184 + s[1] / 300; return Math.atan2(-x, z); } // which way somebody faces, from the hips and the shoulders
  // the same frame, smaller: the feet are where they were, a foot in the air is nearer the floor, and the rest is part of the way to simply standing there
  smaller(q, m, out) { const i = this.m.i, a = this.heading(q), C = Math.cos(a), S = Math.sin(a), N = this.t, s = this.stood; for (let k = 0; k < s.length; k += 3) { N[k] = s[k] * C - s[k + 2] * S + q[0]; N[k + 1] = s[k + 1]; N[k + 2] = s[k] * S + s[k + 2] * C + q[2]; } const from = q.slice(); this.mix(q, N, m, out); let top = lerp(from[1], 880, m); const legs = [];
    for (const c of 'lr') { const A = i[c + 'Ankle'] * 3, h = Math.max(0, Math.min(from[i[c + 'Toe'] * 3 + 1], from[i[c + 'Heel'] * 3 + 1]) - 15), up = smooth(20, 260, h) * m, t = [lerp(from[A], N[A], up), from[A + 1] - h * m * .75, lerp(from[A + 2], N[A + 2], up)]; legs.push([c, t]); if (h < 40) top = Math.min(top, t[1] + Math.sqrt(Math.max(1, 785 * 785 - (t[0] - from[0]) ** 2 - (t[2] - from[2]) ** 2))); }
    const d = top - out[1]; for (let k = 1; k < out.length; k += 3) out[k] += d;
    for (const [c, t] of legs) { const g = n => { const k = i[c + n] * 3; return [out[k], out[k + 1], out[k + 2]]; }, P = n => from[i[c + n] * 3], Q = n => from[i[c + n] * 3 + 2], hip = g('Hip'), pole = [P('Knee') - (P('Hip') + P('Ankle')) / 2 + C * 60, from[i[c + 'Knee'] * 3 + 1] - (from[i[c + 'Hip'] * 3 + 1] + from[i[c + 'Ankle'] * 3 + 1]) / 2, Q('Knee') - (Q('Hip') + Q('Ankle')) / 2 + S * 60], [kn, an] = ik(hip, t, 401, 392, pole), was = g('Ankle'), low = lerp(1, 0, smooth(20, 260, Math.max(0, from[i[c + 'Toe'] * 3 + 1] - 15))); for (const n of ['Heel', 'Toe']) { const k = i[c + n] * 3, A = i[c + 'Ankle'] * 3; for (let j = 0; j < 3; j++) out[k + j] = an[j] + lerp(out[k + j] - was[j], from[k + j] - from[A + j], low); } out.set(kn, i[c + 'Knee'] * 3); out.set(an, i[c + 'Ankle'] * 3); } return out; }
  // somebody at place p of it, in the scene, in millimetres. Gives back where they are
  pose(p, spot, small, y, out) {
    const f = clamp(PASSAGE.five[0] + p * PASSAGE.count, PASSAGE.two[0], PASSAGE.four[1]), q = this.frame(f, this.raw), k = small ? small * (1 - smooth(5.1, 5.9, p)) : 0; if (k > .001) q.set(this.smaller(q, k, out)); // nobody sits down by half
    const a = (spot.turn || 0) * Math.PI / 180, C = Math.cos(a), S = Math.sin(a), K = spot.scale || 1; for (let i = 0; i < q.length; i += 3) { const x = q[i] - this.ox, z = q[i + 2] - this.oz; out[i] = spot.x * 1000 + (x * C - z * S) * K; out[i + 1] = y * 1000 + q[i + 1] * K; out[i + 2] = spot.z * 1000 + (x * S + z * C) * K; } return { x: out[0] / 1000, y, z: out[2] / 1000 }; }
  // how far somebody has come by the end of it, from the foot they began on (metres). For whoever has to end in a place
  travel(turn, scale = 1) { return this.end[turn + ':' + scale] ||= this.pose(9, { x: 0, z: 0, turn, scale }, 0, 0, new Float32Array(this.m.n * 3)); }
  endingAt(x, z, turn, scale) { const e = this.travel(turn, scale); return { x: x - e.x, z: z - e.z, turn, scale }; }
  handsAt(x, z, turn, scale) { const q = new Float32Array(this.m.n * 3); this.pose(HANDS_DOWN, { x: 0, z: 0, turn, scale }, 0, 0, q); const h = this.hands(q); return { x: x - h.x, z: z - h.z, turn, scale }; } // or whose pair has to go down in a place
  hands(q) { const i = this.m.i, h = c => i[c + 'Hand'] * 3; return { x: (q[h('l')] + q[h('r')]) / 2000, z: (q[h('l') + 2] + q[h('r') + 2]) / 2000 }; }
  // put on a body what it is dancing. Into it and out of it, and wherever it jumps, the one body turns into the other in half a second; b.cutTo: not this time, the picture was held
  wear(b, dt) {
    const D = b.dancing, was = b.wore; if (!D && !was && !b.fade) { b.shown = null; return; } const T = this.w ||= new Float32Array(this.m.n * 3); let to = b.pose, at = null;
    if (D) { at = this.pose(D.p, D.spot, D.small || 0, b.ground(D.spot.x, D.spot.z), T); to = T; }
    if (b.cutTo) { b.fade = null; b.cutTo = false; } else if (D ? !was || Math.abs(D.p - was.p) > .4 || Math.hypot(D.spot.x - was.spot.x, D.spot.z - was.spot.z) > .05 : was) b.fade = { t: 0, len: D ? .55 : b.task ? .3 : .6, from: (b.shown || b.pose).slice() };
    b.wore = D ? { p: D.p, spot: D.spot } : null; if (b.fade) { const F = b.fade; F.t += dt; if (F.t >= F.len) b.fade = null; else to = this.mix(F.from, to, smooth(0, F.len, F.t), this.x ||= new Float32Array(this.m.n * 3)); }
    if (to !== b.pose) b.pose.set(to); if (at) { b.x = at.x; b.z = at.z; b.vx = b.vz = 0; b.heading = b.face = this.heading(b.pose); b.walkW = 0; } (b.shown ||= new Float32Array(this.m.n * 3)).set(b.pose); }
}
