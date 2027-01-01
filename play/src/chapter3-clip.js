// Chapter three's tracked passage: frames 1590 to 2182 of motion/motion.json.
// Twenty-four counts of 24.7083 frames (0.8236 s at the dance's own speed, 0.8 s = 2 pulses with music, 1.067 s while learning).
// Also places the partner ("the post") cleanly beside the lean so the post's right hand meets the dancer's right wrist on counts 7 to 8 (frames 1738 to 1760), and then steps back before the two falls.
import { armTo, OPEN, SHUT } from './body.js';
import { clamp, lerp, smooth } from './draw.js';
import { held, settle, rises, ease } from './rest.js';

export const FROM3 = 1590, TO3 = 2182, COUNTS3 = 24, COUNT3 = (TO3 + 1 - FROM3) / COUNTS3, FPS = 30;
export const OWN3 = COUNT3 / FPS;
export const SUNG3 = .8;
export const LEARN3 = SUNG3 / .75;
export const WRIST_GO = 1760;

export const frame3 = c => clamp(FROM3 + (c - 1) * COUNT3, FROM3, TO3);
export const count3 = f => 1 + (f - FROM3) / COUNT3;

const HEAD = .4;

export function pose3(w, f, place, out) {
  const m = w.m, p = m.i.pelvis * 3, q = m.at(f / m.fps, w.clip3Raw ||= new Float32Array(m.n * 3));
  const k = m.n * 3, D = m.data, r = Math.round(place.ref ?? FROM3), ox = D[r * k + p], oz = D[r * k + p + 2];
  if (place.small > .01) q.set(w.passage.smaller(q, place.small, w.clip3Small ||= new Float32Array(m.n * 3), place.leg)); /* only marked, by whoever is still learning it: see smaller() in passage.js */
  w.passage.calm(q, HEAD); place.own?.(w, q, f);
  const a = (place.turn || 0) * Math.PI / 180, C = Math.cos(a), S = Math.sin(a), K = place.scale || 1, y = w.set.ground(place.x) * 1000;
  for (let i = 0; i < q.length; i += 3) {
    const x = q[i] - ox, z = q[i + 2] - oz;
    out[i] = place.x * 1000 + (x * C - z * S) * K;
    out[i + 1] = y + q[i + 1] * K;
    out[i + 2] = place.z * 1000 + (x * S + z * C) * K;
  }
  return { x: out[p] / 1000, y: y / 1000, z: out[p + 2] / 1000 };
}

export function reach3(w, c0, c1, turn = 0, scale = 1) {
  const m = w.m, k = m.n * 3, D = m.data, p = m.i.pelvis * 3;
  const a = Math.round(frame3(c0)), b = Math.round(frame3(c1));
  const t = turn * Math.PI / 180, C = Math.cos(t), S = Math.sin(t);
  const R = { x0: 0, x1: 0, z0: 0, z1: 0 };
  for (let f = a; f <= b; f++) {
    const x = D[f * k + p] - D[a * k + p], z = D[f * k + p + 2] - D[a * k + p + 2];
    const X = (x * C - z * S) * scale / 1000, Z = (x * S + z * C) * scale / 1000;
    R.x0 = Math.min(R.x0, X); R.x1 = Math.max(R.x1, X);
    R.z0 = Math.min(R.z0, Z); R.z1 = Math.max(R.z1, Z);
  }
  return R;
}

// Where the post stands relative to a dancer's place (ref=1590, turn=0):
// At f1748 the dancer's pelvis is at (-2.075, +0.754) and right wrist at (-1.344, 1.239, +0.967) relative to f1590.
// Standing at dx = -0.80, dz = +1.00 puts the post's right shoulder ~0.44 m from the grip point (natural slight bend)
// and slightly in front in z so the post's closing hand draws over the dancer's wrist.
// Stepping right to backDx = +1.48, backDz = +0.42 stands completely clear of EVERY joint of both falls:
//   Fall 1 (c15..18): all joints x in [-2.48, -0.22] -> 1.70 m clear!
//   Fall 2 (c19..24): all joints x in [-1.54, +0.98] -> 0.50 m clear!
export function postSpot(place, scale = 1) {
  const dx = -.80 * scale, dz = 1.00 * scale;
  const backDx = 1.48 * scale, backDz = .42 * scale;
  const a = (place.turn || 0) * Math.PI / 180, C = Math.cos(a), S = Math.sin(a);
  return {
    x: place.x + dx * C - dz * S,
    z: place.z + dx * S + dz * C,
    backX: place.x + backDx * C - backDz * S,
    backZ: place.z + backDx * S + backDz * C,
    face: Math.PI + a,
  };
}

// Apply chapter 3 clip on a body, with smooth blending into and out of the dance and foot/hand floor contact sounds.
export function wear3(w, b, dt) {
  let N = b.clip3; const last = N, was = b.clip3Was;
  /* The passage stops where the film cuts to another camera, and at that frame she is half way up: on her toes, heels 22 cm off the floor, both arms straight over her head. Every round and every watched dance held that frame for as long as its last line was read (the developer, 31 December: "not finishing the dance in that very strange position"). So a body that has come to the last frame is let go of there: it comes down out of the reach onto its feet, over a second and a half, and stands. Whoever set the frame still owns the dance; only the picture of her is let go.
     And so wherever else a dance ends (N.rest), and before it begins: she stands until the last count before her first (held() in rest.js; the developer, 31 December: one rule, everywhere) */
  b.clip3End = N && (N.rest || N.f >= TO3 - .01) ? (b.clip3End || 0) + dt : 0; const ended = N?.rest || b.clip3End > .1; if (ended) N = null; const waits = held(b, 'three', N); if (waits) N = null; const rising = !!N && b.clip3Waited; b.clip3Waited = waits;
  if (!N && !was && !b.clip3Fade) return;
  // Signal busy() in world.js and exact in company.js so every dancing/blending frame draws exact (no stretched heads or torn limbs)
  b.stir = true;
  const M = b.clip3Made ||= new Float32Array(w.m.n * 3);
  let at = null, to = b.pose;
  if (N) { at = pose3(w, N.f, N.place, M); to = M; }
  if (b.clip3Cut) { b.clip3Fade = null; b.clip3Cut = false; }
  else if (N ? !was || Math.abs(N.f - was.f) > 16 || N.place !== was.place : was) {
    const from = b.soft3?.shown || b.pose; b.clip3Fade = !N ? settle(w, b, from, { sits: b.want.sit, len: last && !last.rest && ended ? 1.5 : 0 }) : rising ? rises(from) : { t: 0, len: .55, from: from.slice() }; /* from what was last seen of her. It was from the last dance she did, wherever that had been */
  }
  b.clip3Was = N ? { f: N.f, place: N.place } : null;
  const F = b.clip3Fade;
  if (F) {
    if (F.rest || F.starts) { const q = ease(w, F, b, to, dt); if (q) to = q; else b.clip3Fade = null; }
    else if ((F.t += dt) >= F.len) b.clip3Fade = null;
    else to = w.passage.mix(F.from, to, smooth(0, F.len, F.t), b.clip3Mix ||= new Float32Array(w.m.n * 3));
  }
  if (to !== b.pose) b.pose.set(to);
  if (at) {
    const p = w.m.i.pelvis * 3; b.x = F ? b.pose[p] / 1000 : at.x; b.z = F ? b.pose[p + 2] / 1000 : at.z; b.vx = b.vz = 0; /* where she is seen, and not where she is going: she is drawn round this point, and was outside her own drawing while the one body turned into the other */
    b.heading = b.face = w.passage.heading(b.pose);
    b.walkW = b.runW = 0;
    if (N.loud) contactSounds(w, b, N.loud);
  }
}

// Lead the post's right arm so the center of the post's palm wraps cleanly around the dancer's right wrist
// (or holds outstretched waiting / recoils empty with closed fist).
export function reachPost(w, postBody, target, { closed = false, recoil = 0, dir, palm: looks, pole = [-.15, -1, -.25] } = {}) { /* dir, palm, pole: the way the hand points, the way its palm looks and the way the elbow goes, for a hand that is not on a wrist (the hat) */
  const I = w.m.i, q = postBody.pose, sc = postBody.scale || 1;
  postBody.stir = true;
  const sh = [q[I.rShoulder * 3], q[I.rShoulder * 3 + 1], q[I.rShoulder * 3 + 2]];
  const tgt = [target[0] * 1000, (target[1] + recoil) * 1000, target[2] * 1000];
  const dx = tgt[0] - sh[0], dy = tgt[1] - sh[1], dz = tgt[2] - sh[2];
  const dl = Math.hypot(dx, dy, dz) || 1;
  const [ux, uy, uz] = dir || [dx / dl, dy / dl, dz / dl];
  // Pull post wrist back by ~66 mm (PALM = 75 mm) so the post's cupped palm and fingers land directly ON the dancer's wrist
  const palmOff = (closed ? 66 : 74) * sc;
  const wPt = [tgt[0] - ux * palmOff, tgt[1] - uy * palmOff, tgt[2] - uz * palmOff];
  // Anatomical right-hand palm normal: facing +z (toward audience, thumb up) so fingers wrap naturally around the wrist
  const palm = looks || (closed ? [0, -.22, .97] : [0, -.35, .94]);
  armTo(q, I, 'r', 1, wPt, pole, [ux, uy, uz], palm, sc);
  postBody.fing = [OPEN.slice(), closed ? SHUT.slice() : OPEN.slice()];
}

// Feet and hands touching the rubber belt are heard: a hand is as soft on it as a bare foot, and nothing like her knuckles in the cab
function contactSounds(w, b, level) {
  const i = w.m.i;
  b.down3 ||= { l: { on: true, t: 0 }, r: { on: true, t: 0 }, lh: { on: false, t: 0 }, rh: { on: false, t: 0 } };
  for (const c of 'lr') {
    const y = Math.min(b.pose[i[c + 'Toe'] * 3 + 1], b.pose[i[c + 'Heel'] * 3 + 1]), D = b.down3[c];
    if (D.on ? y > 50 : y < 26) {
      D.on = !D.on;
      if (D.on && w.t - D.t > .2) { D.t = w.t; w.sound.foot('lino', level); }
    }
    const hy = b.pose[i[c + 'Hand'] * 3 + 1], H = b.down3[c + 'h'];
    if (H.on ? hy > 160 : hy < 85) {
      H.on = !H.on;
      if (H.on && w.t - H.t > .25) { H.t = w.t; w.sound.foot('lino', level * .8); }
    }
  }
}
