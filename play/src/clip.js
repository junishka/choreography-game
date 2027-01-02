// A tracked passage on anybody, by frame. motion.json is 30 frames a second; Herring is frames 1165 to 1589, thirteen counts of 32.7.
//   c      where in the phrase somebody is, in its own numbers: 1 is the first instant of count one, 13.5 the middle of the last, 14 the end
//   place  { x, z, turn, scale, ref }: where the pelvis stands at frame `ref` (metres), how far the dance is turned on the floor (degrees), how big the dancer is
//   b.clip { f, place, own }  put on a body, that body shows frame f. Taken off, it comes to rest from there, or walks on if somebody has sent it on its way. So a dance that is over, or that is still being counted in, puts none on: she stands (rest.js). own: whoever put it there
import { CLIPS, OPEN, SHUT, ik, knuckles } from './body.js';
import { clamp, lerp, smooth } from './draw.js';
import { settle, rises, ease } from './rest.js';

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

// Put on a body what it is doing, after everything else has moved it. Into it and out of it by the way of rest.js, and wherever it jumps one body turns into the other in half a second
export function wearClip(w, b, dt) {
  const N = b.clip, was = b.clipWas; if (!N && !was && !b.clipFade) return; b.stir = true; /* she is painted as she is in this frame */
  const M = b.clipMade ||= new Float32Array(w.m.n * 3); let at = null, to = b.pose, walks = 0;
  if (N) { at = poseAt(w, N.f, N.place, M); if (N.grip) at = keepUp(w, N.place, M, at); to = M; }
  if (b.clipCut) { b.clipFade = null; b.clipCut = false; }
  else if (N ? !was || Math.abs(N.f - was.f) > 14 || N.place !== was.place : was) { const from = b.clipShown || b.pose; walks = !N && b.strode === w.t; b.clipFade = N ? was ? { t: 0, len: .55, from: from.slice() } : rises(from) : walks ? { t: 0, len: .6, from: from.slice() } : settle(w, b, from, { sits: !!b.restSeat }); }
  if (!N && was) { if (b.onElbow && !w.keeps) { b.letGo = 1; b.onElbow = null; } /* he lets go as he comes out of the dance, or keeps it: elbow.js */ if (walks) { b.place(b.x, b.z, b.heading); b.face = Math.cos(b.heading) < 0 ? Math.PI : 0; } }
  b.clipWas = N ? { f: N.f, place: N.place } : null;
  const F = b.clipFade; if (F?.t === 0 && !N && was) { F.t = 1e-6; b.pose.set(F.from); } /* put down where the dance left them, but this frame's pose was made before that: measured against it, they would jump in the next */ else if (F?.rest || F?.starts) { const q = ease(w, F, b, to, dt); if (q) to = q; else b.clipFade = null; } else if (F) { F.t += dt; if (F.t >= F.len) b.clipFade = null; else to = w.passage.into_(F, to, smooth(0, F.len, F.t), b.clipMix ||= new Float32Array(w.m.n * 3)); }
  if (to !== b.pose) b.pose.set(to);
  if (b.letGo && !N) { b.letGo = b.clipFade ? 1 : 0; if (b.strode !== w.t) b.going = b.letGo && 1e-4; } /* somebody standing is painted again only every two seconds: until his arm is down he counts as moving, or it hangs in the air beside her */
  if (N?.grip) { if (dt) b.gripDt = dt; else holdElbow(w, b, N.grip.pose, b.pose, b.gripDt || 1 / 60); } /* a hand on somebody's elbow, whatever the frames say that arm does. He is dressed twice in a frame, and only the second time, when no time passes, is she in this frame's shape: the first time her elbow is where she would have it standing still */
  if (at) { const p = w.m.i.pelvis * 3; b.x = F ? b.pose[p] / 1000 : at.x; b.z = F ? b.pose[p + 2] / 1000 : at.z; /* where she is seen */ b.vx = b.vz = 0; b.heading = b.face = w.passage.heading(b.pose); b.walkW = b.runW = 0; if (N.loud) steps(w, b, N.loud); }
  (b.clipShown ||= new Float32Array(w.m.n * 3)).set(b.pose);
}
// Two things walk them: their own body, which plants its feet (companyStep), and stride(), below. Each has its legs somewhere else, so from the one to the other, and from a walk to standing, they go in a quarter of a second. After everything has moved them, and before wearClip
export function handOver(w, b) {
  const now = b.strode === w.t; if (now !== !!b.strodeWas && b.seenPose && !b.clip && !b.clipWas && !b.clipFade && Math.hypot(b.pose[0] - b.seenPose[0], b.pose[2] - b.seenPose[2]) < 200) b.clipFade = { t: 0, len: .28, from: (b.onElbow?.k > 0 && w.t - b.onElbow.t < .2 ? b.onElbow.bare : b.seenPose).slice() /* his hand is laid on her elbow after this, and he leans: from the pose without them, or he would lean twice */ }; b.strodeWas = now;
}
// He is bigger than she is, and the same steps took him further: by thirteen he was 34 cm further from her than when he took hold, and no arm is so long. With his hand on her he goes only as far as she does, and his feet come down as far apart as hers, so that none of them slides
function keepUp(w, place, M, at) {
  const I = w.m.i, p = I.pelvis * 3, k = 1 - 1 / (place.scale || 1), g = n => [M[I[n] * 3], M[I[n] * 3 + 1], M[I[n] * 3 + 2]], far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), dx = (M[p] - place.x * 1000) * k, dz = (M[p + 2] - place.z * 1000) * k;
  for (let i = 0; i < M.length; i += 3) { M[i] -= dx; M[i + 2] -= dz; }
  for (const c of 'lr') {
    const h = g(c + 'Hip'), n = g(c + 'Knee'), a = g(c + 'Ankle'), x = (a[0] - M[p]) * k, z = (a[2] - M[p + 2]) * k, F = w.passage.heading(M), to = [a[0] - x, a[1], a[2] - z];
    const [kn, an] = ik(h, to, far(h, n), far(n, a), [n[0] - (h[0] + a[0]) / 2 + 60 * Math.cos(F), n[1] - (h[1] + a[1]) / 2, n[2] - (h[2] + a[2]) / 2 + 60 * Math.sin(F)]); M.set(kn, I[c + 'Knee'] * 3);
    for (const q of ['Ankle', 'Heel', 'Toe']) { const i = I[c + q] * 3; for (let d = 0; d < 3; d++) M[i + d] += an[d] - a[d]; }
  }
  return { x: M[p] / 1000, y: at.y, z: M[p + 2] / 1000 };
}
// His right hand under her right elbow, and never the other one: that is on the far side of her. q: her body, out: his. want: how much he is to hold it, 0 to 1. His hand goes there and away again in a third of a second, whoever asks, and never in one frame.
// Where her elbow is too far for his arm, or too near, he leans. His own elbow hangs down and a little out
const UPPER = { spine: .35, chest: .8 }, ARM = 509 /* shoulder to wrist of somebody of her size, mm. With the hand it is a seventh more */, HOLDS = ['Elbow', 'Wrist', 'Hand', 'Index', 'Pinky', 'Thumb'];
export function holdElbow(w, b, q, out, dt, want = 1) {
  const H = b.onElbow && w.t - b.onElbow.t < .2 ? b.onElbow : b.onElbow = { k: 0, x: 0, z: 0 }; H.t = w.t; H.k += clamp(want - H.k, -dt / .24, dt / .3); const k = smooth(0, 1, H.k); if (!(k > 0)) return; (H.bare ||= new Float32Array(out.length)).set(out);
  const I = w.m.i, K = b.scale || 1, g = (n, p = out) => [p[I[n] * 3], p[I[n] * 3 + 1], p[I[n] * 3 + 2]], mix = (a, c) => a.map((v, i) => lerp(v, c[i], k)), sub = (a, c) => a.map((v, i) => v - c[i]), unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
  const e = g('rElbow', q), F = w.passage.heading(out), C = Math.cos(F), S = Math.sin(F), v = sub(e, g('rShoulder')), far = Math.hypot(...v), lean = (clamp(far - ARM * K * 1.05, 0, 130) - clamp(300 - far, 0, 110)) / far, soon = 1 - Math.exp(-9 * dt); H.x += (v[0] * lean - H.x) * soon; H.z += (v[2] * lean - H.z) * soon;
  for (const n in I) if (!/Hip|Knee|Ankle|Heel|Toe|pelvis/.test(n)) { const u = k * (UPPER[n] || 1); out[I[n] * 3] += H.x * u; out[I[n] * 3 + 2] += H.z * u; }
  const s = g('rShoulder'), was = Object.fromEntries(HOLDS.map(n => [n, g('r' + n)])), t = unit([q[0] - out[0], 0, q[2] - out[2]]), o = [-.6 * t[0], -.8, -.6 * t[2]], palm = o.map(x => -x), at = e.map((x, i) => x + o[i] * 42);
  const pole = [-.4 * C - .5 * S, -1, -.4 * S + .5 * C], arm = (to, p) => ik(s, to, 265 * K, 244 * K, p), back = d => at.map((x, i) => x - d[i] * 75 * K), u = unit(sub(at, s)), [e1, w1] = arm(back(u), pole), f = unit(sub(w1, e1)), dir = unit(u.map((x, i) => x + .5 * f[i]));
  const free = unit(sub(was.Hand, was.Wrist)), side = unit(sub(was.Index, was.Pinky)), flat = [side[1] * free[2] - side[2] * free[1], side[2] * free[0] - side[0] * free[2], side[0] * free[1] - side[1] * free[0]], bend = unit(sub(was.Elbow, s.map((x, i) => (x + was.Wrist[i]) / 2)));
  const [el, wr] = arm(mix(was.Wrist, back(dir)), mix(bend, pole)), P = { rElbow: el, rWrist: wr }; knuckles(P, 'r', 1, mix(free, dir), mix(flat, palm));
  for (const n in P) out.set(n === 'rElbow' ? el : P[n].map((x, i) => wr[i] + (x - wr[i]) * K), I[n] * 3);
  if (b.fing?.[1]) b.fing = [b.fing[0], OPEN.map((x, i) => lerp(x, SHUT[i], .55 * k))];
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
  if (W > .01) { for (let i = 0; i < P.length; i++) P[i] = lerp(P[i], Q[i], W); headUp(P, b.m.i, W * .8); }
  for (let i = 0; i < P.length; i += 3) { const x = P[i], z = P[i + 2]; b.pose[i] = b.x * 1000 + (x * C - z * S) * K; b.pose[i + 1] = y + P[i + 1] * K; b.pose[i + 2] = b.z * 1000 + (x * S + z * C) * K; }
}
// Their heads at a walk (the developer, 2 January: "Sunniva walks funny with her chin down"). The captured cycle nods the head at every step, 33 to 45 degrees forward of the neck and the face as far down, where standing they are 20 and 15. finish() in body.js takes that out of Berit's own walk, and whoever is walked by stride() still had all of it: everybody else, in every chapter. It is the same thing done here, with the same numbers: the neck and the head are set on the chest as they are when she stands, and a fifth of the nod is left in
function headUp(P, I, k) {
  const at = n => I[n] * 3, to = (n, v) => { const j = at(n); for (let a = 0; a < 3; a++) P[j + a] = lerp(P[j + a], v[a], k); }, c = at('chest'), nz = P[at('neck') + 2], hz = P[at('head') + 2], nk = [P[c] + Math.sin(.12) * 140, P[c + 1] + Math.cos(.12) * 140], hd = [nk[0] + Math.sin(.26) * 90, nk[1] + Math.cos(.26) * 90];
  to('neck', [nk[0], nk[1], nz]); to('head', [hd[0], hd[1], hz]); to('nose', [hd[0] + Math.cos(-.1) * 115, hd[1] + Math.sin(-.1) * 115, hz]); to('lEar', [hd[0] - 6, hd[1], hz - 73]); to('rEar', [hd[0] - 6, hd[1], hz + 73]);
}
