// A tracked passage on anybody, by frame. motion.json is 30 frames a second; Herring is frames 1165 to 1589, thirteen counts of 32.7.
//   c      where in the phrase somebody is, in its own numbers: 1 is the first instant of count one, 13.5 the middle of the last, 14 the end
//   place  { x, z, turn, scale, ref }: where the pelvis stands at frame `ref` (metres), how far the dance is turned on the floor (degrees), how big the dancer is
//   b.clip { f, place, own }  put on a body, that body shows frame f. Taken off, it goes back to its own standing or walking. own: whoever put it there
import { CLIPS, armTo } from './body.js';
import { clamp, lerp, smooth } from './draw.js';

export const FROM = 1165, TO = 1589, COUNTS = 13, COUNT = (TO + 1 - FROM) / COUNTS, FPS = 30;
export const OWN = COUNT / FPS; /* seconds to a count at the dance's own speed: 1.09 */
export const RATE = 1.101; /* how fast the score plays Herring's cues, so three pulses are 1.090 s (the dance's own speed) */
export const SUNG = 1.2 / RATE; /* seconds to a count with music: three of its pulses */
export const frameAt = c => clamp(FROM + (c - 1) * COUNT, FROM, TO), countAt = f => 1 + (f - FROM) / COUNT;

const HEAD = .4, LOOKING = .85; /* how much of the head's own turning is kept (see HEAD in passage.js), and how much while she looks back on thirteen */

export function poseAt(w, f, place, out) {
  const m = w.m, p = m.i.pelvis * 3, q = m.at(f / m.fps, w.clipRaw ||= new Float32Array(m.n * 3)), k = m.n * 3, D = m.data, r = Math.round(place.ref ?? FROM), ox = D[r * k + p], oz = D[r * k + p + 2];
  w.passage.calm(q, lerp(HEAD, LOOKING, smooth(1562, 1580, f))); place.own?.(w, q); /* own: somebody's own way of doing it, as in rise.js */
  const a = (place.turn || 0) * Math.PI / 180, C = Math.cos(a), S = Math.sin(a), K = place.scale || 1, y = w.set.ground(place.x) * 1000;
  for (let i = 0; i < q.length; i += 3) {
    const x = q[i] - ox, z = q[i + 2] - oz;
    out[i] = place.x * 1000 + (x * C - z * S) * K; out[i + 1] = y + q[i + 1] * K; out[i + 2] = place.z * 1000 + (x * S + z * C) * K;
  }
  return { x: out[p] / 1000, y: y / 1000, z: out[p + 2] / 1000 };
}

// how far the pelvis goes to either side, and nearer and further, between two counts, from where it is at the first
export function reach(w, c0, c1, turn = 0, scale = 1) {
  const m = w.m, k = m.n * 3, D = m.data, p = m.i.pelvis * 3, a = Math.round(frameAt(c0)), b = Math.round(frameAt(c1)), t = turn * Math.PI / 180, C = Math.cos(t), S = Math.sin(t), R = { x0: 0, x1: 0, z0: 0, z1: 0 };
  for (let f = a; f <= b; f++) {
    const x = D[f * k + p] - D[a * k + p], z = D[f * k + p + 2] - D[a * k + p + 2], X = (x * C - z * S) * scale / 1000, Z = (x * S + z * C) * scale / 1000;
    R.x0 = Math.min(R.x0, X); R.x1 = Math.max(R.x1, X); R.z0 = Math.min(R.z0, Z); R.z1 = Math.max(R.z1, Z);
  }
  return R;
}

// Put on a body what it is doing, after everything else has moved it. Into it, out of it, and wherever it jumps, one body turns into the other in half a second
export function wearClip(w, b, dt) {
  const N = b.clip, was = b.clipWas; if (!N && !was && !b.clipFade) return;
  const M = b.clipMade ||= new Float32Array(w.m.n * 3); let at = null, to = b.pose;
  if (N) { at = poseAt(w, N.f, N.place, M); to = M; }
  if (b.clipCut) { b.clipFade = null; b.clipCut = false; }
  else if (N ? !was || Math.abs(N.f - was.f) > 14 || N.place !== was.place : was) b.clipFade = { t: 0, len: N ? .55 : .6, from: (b.clipShown || b.pose).slice() };
  if (!N && was) { b.place(b.x, b.z, b.heading); b.face = Math.cos(b.heading) < 0 ? Math.PI : 0; }
  b.clipWas = N ? { f: N.f, place: N.place } : null;
  const F = b.clipFade; if (F?.t === 0 && !N && was) { F.t = 1e-6; b.pose.set(F.from); } /* put down where the dance left them, but this frame's pose was made before that: measured against it, they would jump in the next */ else if (F) { F.t += dt; if (F.t >= F.len) b.clipFade = null; else to = w.passage.into_(F, to, smooth(0, F.len, F.t), b.clipMix ||= new Float32Array(w.m.n * 3)); }
  if (to !== b.pose) b.pose.set(to);
  if (N?.grip) holdElbow(w, b, N.grip.pose, b.pose, dt); /* a hand on somebody's elbow, whatever the frames say that arm does */
  if (at) { b.x = at.x; b.z = at.z; b.vx = b.vz = 0; b.heading = b.face = w.passage.heading(b.pose); b.walkW = b.runW = 0; if (N.loud) steps(w, b, N.loud); }
  (b.clipShown ||= new Float32Array(w.m.n * 3)).set(b.pose);
}
// Two things walk them: their own body, which plants its feet (companyStep), and stride(), below. Each has its legs somewhere else, so from the one to the other, and from a walk to standing, they go in a quarter of a second. After everything has moved them, and before wearClip
export function handOver(w, b) {
  const now = b.strode === w.t; if (now !== !!b.strodeWas && b.seenPose && !b.clip && !b.clipWas && !b.clipFade && Math.hypot(b.pose[0] - b.seenPose[0], b.pose[2] - b.seenPose[2]) < 200) b.clipFade = { t: 0, len: .28, from: b.seenPose.slice() }; b.strodeWas = now;
}
// His right hand on her elbow. Which of her elbows it is, and the side of it that his palm comes from, change only when the other has been clearly the nearer one for a while, and then the hand goes over to it and is not there at once. q: her body, out: his
export function holdElbow(w, b, q, out, dt) {
  const I = w.m.i, X = out[0], at = c => I[c + 'Elbow'] * 3, far = c => Math.abs(q[at(c)] - X) + 1.5 * Math.max(0, q[at(c) + 1] - q[I[c + 'Shoulder'] * 3 + 1] + 60) /* not one that is over her head: his hand would be at her cheek */ + (c === 'l' ? 350 : 0) /* the left is on the far side of her, and on the last count held out before her: across to it he would be holding her by the neck */, H = b.onElbow && w.t - b.onElbow.t < .2 ? b.onElbow : b.onElbow = { e: far('r') < far('l') ? 'r' : 'l', d: [0, 0, 0], side: null }, o = H.e === 'r' ? 'l' : 'r';
  H.n = far(o) < far(H.e) - 250 ? (H.n || 0) + dt : 0; if (H.n > .35) { H.n = 0; for (let i = 0; i < 3; i++) H.d[i] += q[at(H.e) + i] - q[at(o) + i]; H.e = o; } const k = at(H.e), want = clamp((q[k] - X) / 160, -1, 1), fade = Math.exp(-5 * dt); H.side = H.side == null ? want : want + (H.side - want) * fade; for (let i = 0; i < 3; i++) H.d[i] *= fade; H.t = w.t;
  const C = H.side; armTo(out, I, 'r', 1, [q[k] + H.d[0] - C * 40, q[k + 1] + H.d[1] - 20, q[k + 2] + H.d[2] + 30], [-.3, -1, .4], [C, .1, -.5 * (1 - Math.abs(C))], [0, -.2, -1], b.scale);
}
function steps(w, b, level) { // a foot is heard where it comes down in the frames
  const i = w.m.i; b.down2 ||= { l: { on: true, t: 0 }, r: { on: true, t: 0 } };
  for (const c of 'lr') {
    const y = Math.min(b.pose[i[c + 'Toe'] * 3 + 1], b.pose[i[c + 'Heel'] * 3 + 1]), D = b.down2[c];
    if (D.on ? y > 45 : y < 24) { D.on = !D.on; if (D.on && w.t - D.t > .2) { D.t = w.t; w.sound.foot(w.surface(b.x), level); } }
  }
}

// Somebody going along the picture on the captured walking cycle, forwards or backwards. v: metres a second, less than nothing is to the left.
// back: they go one way and face the other. Their feet stay on the ground because the cycle turns exactly as fast as they go
// aim: a heading to go along instead, into the picture or out of it as well
export function stride(w, b, dt, v, back, aim) {
  const s = Math.abs(v), Wt = smooth(0, .6, s), W = b.strideW = w.t - (b.strode ?? -9) < .2 ? b.strideW + clamp(Wt - b.strideW, -6 * dt, 6 * dt) : Wt /* how much of it is walking: somebody sent another way in the middle of a step has no speed for a moment, and their feet do not jump together for it */, K = b.scale || 1; b.t += dt; b.phase = (b.phase + (back ? -1 : 1) * s * dt / (b.stride / 1000 * K) + 1) % 1; if (aim == null) b.x += v * dt; else { b.x += s * Math.cos(aim) * dt; b.z += s * Math.sin(aim) * dt; } b.vx = b.vz = 0; b.strode = w.t;
  const to = aim != null ? aim : s > .05 ? (v > 0) !== !!back ? .12 : Math.PI - .12 : b.face ?? b.heading; let d = to - b.heading; d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.abs(d) > 2.4 && Math.sin(b.heading + d / 2) < 0) d += d > 0 ? -2 * Math.PI : 2 * Math.PI; b.heading += clamp(d * (1 - Math.exp(-8 * dt)), -9 * dt, 9 * dt); b.face = to;
  const P = CLIPS['berit-stand'](b), Q = W > .01 ? CLIPS['berit-walk'](b) : P, C = Math.cos(b.heading), S = Math.sin(b.heading), y = b.ground(b.x) * 1000;
  for (let i = 0; i < P.length; i += 3) { const x = lerp(P[i], Q[i], W), z = lerp(P[i + 2], Q[i + 2], W); b.pose[i] = b.x * 1000 + (x * C - z * S) * K; b.pose[i + 1] = y + lerp(P[i + 1], Q[i + 1], W) * K; b.pose[i + 2] = b.z * 1000 + (x * S + z * C) * K; }
}
