// How people get about in chapter three. Inside one place nobody vanishes, appears or jumps: they walk, in sight, and a round or a watched dance waits until they are there.
//   w.goes3(name, { x, z, face, v, back, must, then })   she walks there, round whoever is in the way. back: backwards, along the belt only. must: nothing that begins meanwhile calls her off
//   step3(w, b, o, dt)     one step of such a walk for any body, Berit's too. True when they are there
//   come3(w, f, place)     Noor walks to where frame f of the dance begins at that place. True when she stands there, and then the dance can be put on her
//   aside3(w)              Berit is walked at her, so she moves a pace into the picture or out of it
//   soft3(w, b, dt)        the last thing done to a body in a frame: whatever still makes a hand or a foot leap turns into the new shape in a third of a second
//   arms3, tilt3, holds3   what is done to a pose after the walk has made it: an arm that comes and goes gradually, a whole body that leans on its feet, hands round a rope
import { armTo, OPEN, SHUT } from './body.js';
import { clamp, smooth } from './draw.js';
import { stride } from './clip.js';
import { pose3 } from './chapter3-clip.js';

const APART = 1, SOFT = .32, turn = a => Math.atan2(Math.sin(a), Math.cos(a));

export function step3(w, b, o, dt) {
  const other = b === w.b ? w.people?.Noor : null, near = b === w.b ? other && !other.gone && other.b : w.b;
  o.t = (o.t || 0) + dt; o.vx ??= 0; o.vz ??= 0;
  const dx = o.x - b.x, dz = o.z - b.z, d = Math.hypot(dx, dz), slow = smooth(.15, .7, d), late = o.t > 8 ? 0 : 1;
  let ux = d > .01 ? dx / d : 0, uz = d > .01 ? dz / d : 0;
  if (near) { /* round the other one, by the side she is on already */
    const x = b.x - near.x, z = b.z - near.z, l = Math.hypot(x, z);
    if (l < APART && l > 1e-3 && x * ux + z * uz < .3 * l) { const p = (1 - l / APART) * 1.8 * slow * late, s = Math.sign(x * -uz + z * ux) || 1, a = ux, c = uz; ux += x / l * p * .7 - c * s * p; uz += z / l * p * .7 + a * s * p; }
  }
  const l = Math.hypot(ux, uz) || 1, v = Math.min(o.v || 1.3, Math.sqrt(2.6 * d), 3 * d + .03), ax = ux / l * v - o.vx, az = uz / l * v - o.vz, a = Math.hypot(ax, az), most = 3.6 * dt, k = a > most ? most / a : 1;
  o.vx += ax * k; o.vz += az * k;
  const s = Math.hypot(o.vx, o.vz);
  if (d < .03) { b.going = 0; b.look = null; b.vx = b.vz = 0; b.lock = { l: null, r: null }; b.off = { l: [0, 0], r: [0, 0] }; if (o.face != null) b.face = o.face; return true; }
  stride(w, b, dt, Math.min(s, d / Math.max(dt, 1e-3)), false, s > .05 ? Math.atan2(o.vz, o.vx) : b.heading);
  const [lo, hi] = w.set.z; b.going = s; b.z = clamp(b.z, Math.min(lo, 1.85, o.z, o.z0 ??= b.z), Math.max(hi + .3, o.z, o.z0)); /* from behind the belt too, where Noor watches from; and from in front of it, where she puts her hat down: she was three quarters of a metre further back in one frame as she left the crate */ b.lock = { l: null, r: null }; b.off = { l: [0, 0], r: [0, 0] };
  return false;
}

// backwards, keeping her face to whoever she is leaving
export function back3(w, b, o, dt) {
  const dx = o.x - b.x, dz = o.z - b.z, d = Math.hypot(dx, dz), v = Math.sign(dx) * Math.min(o.v || .9, Math.sqrt(2 * Math.abs(dx)), 3 * Math.abs(dx) + .03);
  o.s = (o.s || 0) + clamp(v - (o.s || 0), -3 * dt, 3 * dt);
  if (d < .04 || Math.abs(dx) < .02) { b.going = 0; b.vx = b.vz = 0; b.face = o.face ?? b.face; b.lock = { l: null, r: null }; b.off = { l: [0, 0], r: [0, 0] }; return true; }
  b.z += dz * Math.min(1, Math.abs(o.s) * dt / Math.max(.02, Math.abs(dx))); stride(w, b, dt, o.s, true); b.going = Math.abs(o.s);
  return false;
}

export function walk3(w, dt) {
  for (const n in w.walks3) {
    const o = w.walks3[n], P = w.people?.[n]; if (!P || P.gone) { delete w.walks3[n]; continue; }
    P.path = null; P.b.clip3 = null;
    if ((o.back ? back3 : step3)(w, P.b, o, dt)) { delete w.walks3[n]; o.then?.(); }
  }
}

const T = { q: null };
export function begins3(w, f, place) { // where somebody stands, and which way they face, in frame f of a dance danced at that place
  const q = T.q ||= new Float32Array(w.m.n * 3), s = pose3(w, f, place, q); return { x: s.x, z: s.z, face: w.passage.heading(q) };
}
export function at3(b, to) { return Math.hypot(b.x - to.x, b.z - to.z) < .09 && Math.abs(turn((to.face ?? b.heading) - b.heading)) < .6; }

export function come3(w, f, place, v = 1.35) {
  const N = w.people?.Noor; if (!N || N.gone) return true; if (N.b.clip3?.place === place) return true;
  const to = place.ref == null ? place : begins3(w, f, place), o = w.walks3?.Noor; if (o?.must || w.hat3) return false;
  if (Math.hypot(N.b.x - to.x, N.b.z - to.z) < .09) { if (o) w.goes3('Noor', null); N.b.face = to.face; N.turning = (N.turning || 0) + 1; if (at3(N.b, to) || N.turning > 70) { N.turning = 0; return true; } return false; }
  N.turning = 0; if (!o || Math.hypot(o.x - to.x, o.z - to.z) > .02) w.goes3('Noor', { ...to, v }); return false;
}

export function aside3(w) {
  const N = w.people?.Noor, b = w.b, K = w.keys; if (!N || N.gone || N.b.clip3 || N.b.chair || w.walks3?.Noor || w.hat3 || w.watch3 || w.bout?.owns?.()) return;
  const n = N.b, dx = n.x - b.x, dir = (K.right ? 1 : 0) - (K.left ? 1 : 0) || Math.sign(w.path ? w.path.x - b.x : 0);
  if (!dir || dx * dir < 0 || Math.abs(dx) > 1.5 || Math.abs(n.z - b.z) > .62) return;
  if (w.path && Math.abs(w.path.x - b.x) < Math.abs(dx) - .5) return; /* she isn't coming as far as that */
  const [lo, hi] = w.set.z, z = b.z - .78 > lo - .3 ? b.z - .78 : Math.min(hi + .25, b.z + .78);
  w.goes3('Noor', { x: n.x + .1 * dir, z, face: dx > 0 ? Math.PI : 0, v: 1.1 });
}

const ENDS = ['lWrist', 'rWrist', 'lElbow', 'rElbow', 'lAnkle', 'rAnkle', 'lKnee', 'rKnee', 'head'];
export function soft3(w, b, dt) {
  const q = b.pose, I = w.m.i, cut = (w.cuts || 0) + w.set.id, S = b.soft3 ||= { raw: new Float32Array(q.length), shown: new Float32Array(q.length), from: new Float32Array(q.length), mix: new Float32Array(q.length), t: 9, cut: null };
  if (S.cut !== cut) { S.cut = cut; S.t = 9; S.raw.set(q); S.shown.set(q); return; }
  const p = I.pelvis * 3, move = Math.hypot(q[p] - S.raw[p], q[p + 1] - S.raw[p + 1], q[p + 2] - S.raw[p + 2]) / 1000; let most = 0;
  for (const n of ENDS) { const i = I[n] * 3; most = Math.max(most, Math.hypot(q[i] - q[p] - S.raw[i] + S.raw[p], q[i + 1] - q[p + 1] - S.raw[i + 1] + S.raw[p + 1], q[i + 2] - q[p + 2] - S.raw[i + 2] + S.raw[p + 2]) / 1000); }
  const v = Math.max(dt, .008); S.raw.set(q);
  if (most > .24 && most / v > 17 || /* her own fastest swings are 14 metres a second, and are left alone */ move > .08 && move / v > 5) { S.from.set(S.shown); S.t = 0; S.len = clamp(SOFT + move * .3, SOFT, .6); }
  if (S.t < S.len) { S.t += dt; if (S.t < S.len) { b.stir = true; q.set(w.passage.mix(S.from, q, smooth(0, S.len, S.t), S.mix)); } }
  S.shown.set(q);
}

// an arm that is asked to be somewhere (g: see reachPost) takes a quarter of a second to come and to go
export function arms3(w, b, g, dt, reach) {
  if (g) b.arm3 = { g, t: null, w: b.arm3?.w || 0 }; const A = b.arm3; if (!A) return;
  A.w = clamp(A.w + (g ? 1 : -1) * dt / .26); if (A.w <= 0) { b.arm3 = null; return; }
  if (A.w >= 1) { reach(w, b, A.g); return; }
  const was = (b.arm3was ||= new Float32Array(b.pose.length)); was.set(b.pose); reach(w, b, A.g); b.pose.set(w.passage.mix(was, b.pose, smooth(0, 1, A.w), b.arm3mix ||= new Float32Array(b.pose.length)));
}

// the whole body leaning from its feet, straight: a, in radians, to the right of the picture
export function tilt3(w, b, a) {
  if (Math.abs(a) < .002) return; const q = b.pose, I = w.m.i, f = n => I[n] * 3, x0 = (q[f('lAnkle')] + q[f('rAnkle')] + q[f('lToe')] + q[f('rToe')]) / 4, y0 = b.gy * 1000 + 20, C = Math.cos(a), S = Math.sin(a), keep = ['lToe', 'rToe', 'lHeel', 'rHeel'].map(n => [f(n), q.slice(f(n), f(n) + 3)]);
  for (let i = 0; i < q.length; i += 3) { const x = q[i] - x0, y = q[i + 1] - y0; q[i] = x0 + x * C + y * S; q[i + 1] = y0 - x * S + y * C; }
  for (const [i, v] of keep) q.set(v, i); b.stir = true;
}

// both hands round a rope that leaves her at `end`, a point in metres that is worked out here from where her middle is. dir: towards the other end. up: how high she holds it. out: how far in front of her
export function holds3(w, b, dir, up = 1.04, out = .34) {
  const q = b.pose, I = w.m.i, K = b.scale || 1, p = I.pelvis * 3, px = q[p], pz = q[p + 2], lead = dir > 0 ? ['r', 1, 'l', -1] : ['l', -1, 'r', 1]; b.stir = true;
  const y = b.gy * 1000 + up * K * 1000, hand = (c, s, o, dy) => armTo(q, I, c, s, [px + dir * o * 1000 * K, y + dy, pz + 60], [-dir * .2, -1, s * .4], [dir * .5, .1, -s * .8], [0, -.5, .8], K);
  hand(lead[0], lead[1], out, 0); hand(lead[2], lead[3], out - .17, -25); b.fing = [SHUT.slice(), SHUT.slice()];
  const h = b.joint(lead[0] + 'Hand'); return [h[0], h[1], h[2]];
}
export const open3 = b => { b.fing = [OPEN.slice(), OPEN.slice()]; };
