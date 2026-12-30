// Chapter three's tracked passage: frames 1590 to 2182 of motion/motion.json.
// Twenty-four counts of 24.7083 frames (0.8236 s at the dance's own speed, 0.8 s = 2 pulses with music, 1.067 s while learning).
// Also places the partner ("the post") cleanly beside the lean so the post's right hand meets the dancer's right wrist on counts 7 to 8 (frames 1738 to 1760), and then steps back before the two falls.
import { armTo, OPEN, SHUT } from './body.js';
import { clamp, lerp, smooth } from './draw.js';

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
  w.passage.calm(q, HEAD);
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
// At f1747 the dancer's pelvis is at (-2.08, +0.76) and right wrist at (-1.35, 1.24, +0.98) relative to f1590.
// Standing at dx = -0.78, dz = +1.15 puts the post's right shoulder right across from the dancer's right wrist (0.57 m reach),
// with 0.74 m clearance when the dancer passes behind on count 4. Stepping back to dz = -0.25 clears both falls cleanly.
export function postSpot(place, scale = 1) {
  const dx = -.88 * scale, dz = 1.12 * scale, backZ = -.25 * scale;
  const a = (place.turn || 0) * Math.PI / 180, C = Math.cos(a), S = Math.sin(a);
  return {
    x: place.x + dx * C - dz * S,
    z: place.z + dx * S + dz * C,
    backX: place.x + dx * C - backZ * S,
    backZ: place.z + dx * S + backZ * C,
    face: Math.PI + a,
  };
}

// Apply chapter 3 clip on a body, with smooth blending into and out of the dance and foot/hand floor contact sounds.
export function wear3(w, b, dt) {
  const N = b.clip3, was = b.clip3Was;
  if (!N && !was && !b.clip3Fade) return;
  const M = b.clip3Made ||= new Float32Array(w.m.n * 3);
  let at = null, to = b.pose;
  if (N) { at = pose3(w, N.f, N.place, M); to = M; }
  if (b.clip3Cut) { b.clip3Fade = null; b.clip3Cut = false; }
  else if (N ? !was || Math.abs(N.f - was.f) > 16 || N.place !== was.place : was) {
    b.clip3Fade = { t: 0, len: N ? .45 : .55, from: (b.clip3Shown || b.pose).slice() };
  }
  if (!N && was) { b.place(b.x, b.z, b.heading); b.face = Math.cos(b.heading) < 0 ? Math.PI : 0; }
  b.clip3Was = N ? { f: N.f, place: N.place } : null;
  const F = b.clip3Fade;
  if (F) {
    F.t += dt;
    if (F.t >= F.len) b.clip3Fade = null;
    else to = w.passage.mix(F.from, to, smooth(0, F.len, F.t), b.clip3Mix ||= new Float32Array(w.m.n * 3));
  }
  if (to !== b.pose) b.pose.set(to);
  if (at) {
    b.x = at.x; b.z = at.z; b.vx = b.vz = 0;
    b.heading = b.face = w.passage.heading(b.pose);
    b.walkW = b.runW = 0;
    if (N.loud) contactSounds(w, b, N.loud);
  }
  (b.clip3Shown ||= new Float32Array(w.m.n * 3)).set(b.pose);
}

// Lead the post's right arm to meet a dancer's right wrist (or hold outstretched / recoiled empty with closed fist).
export function reachPost(w, postBody, target, { closed = false, recoil = 0 } = {}) {
  const I = w.m.i, q = postBody.pose;
  const wPt = [target[0] * 1000, (target[1] + recoil) * 1000, target[2] * 1000];
  const sh = [q[I.rShoulder * 3], q[I.rShoulder * 3 + 1], q[I.rShoulder * 3 + 2]];
  const dir = [wPt[0] - sh[0], wPt[1] - sh[1], wPt[2] - sh[2]];
  const dl = Math.hypot(...dir) || 1;
  armTo(q, I, 'r', 1, wPt, [-.2, -1, .3], [dir[0] / dl, dir[1] / dl, dir[2] / dl], [0, -.4, -1], postBody.scale || 1);
  postBody.fing = [OPEN.slice(), closed ? SHUT.slice() : OPEN.slice()];
}

// Feet and hands touching the rubber belt make quiet percussive steps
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
      if (H.on && w.t - H.t > .25) { H.t = w.t; w.sound.make('knuckle', { level: level * .65 }); }
    }
  }
}
