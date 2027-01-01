// Chapter four's tracked passage, frames 2183 to 2561, on any body: pose4 makes one frame of it at a place, wear4 puts on a body what it is dancing (b.clip4) and takes it off again in half a second, begins4 says where somebody stands at a frame
import { armTo, OPEN as OPEN_HAND } from './body.js';
import { clamp, lerp, smooth } from './draw.js';
import { FOLD_FRAME, FROM4, TO4, CUT4, CUT4_OFF, CUT4_END } from './chapter4-phrase.js';
import { tilt3 } from './chapter3-move.js';
import { held, settle, rises, ease } from './rest.js';

export function begins4(w, f, place) { const q = w.c4T ||= new Float32Array(w.m.n * 3), s = pose4(w, f, place, q); return { x: s.x, z: s.z, face: w.passage.heading(q) }; }

// ---- Tracked passage for chapter four: join at 2280 (+1.82, 0, -0.17 m) with 8-frame blend, early head-lift, and hands to the desk ----
const HEAD4 = .4;
const UPPER_SUBTREE = [
  'chest', 'neck', 'head', 'nose', 'lEar', 'rEar',
  'lShoulder', 'lElbow', 'lWrist', 'lHand', 'lThumb', 'lIndex', 'lPinky',
  'rShoulder', 'rElbow', 'rWrist', 'rHand', 'rThumb', 'rIndex', 'rPinky',
];
const HEAD_SUBTREE = ['head', 'nose', 'lEar', 'rEar'];
const LARM_SUBTREE = ['lElbow', 'lWrist', 'lHand', 'lThumb', 'lIndex', 'lPinky'];

function rawFrame4(m, f, out) {
  const k = m.n * 3, D = m.data;
  if (f <= FOLD_FRAME) {
    const i = clamp(Math.floor(f), 0, FOLD_FRAME);
    const t = i === FOLD_FRAME ? 0 : f - i;
    const j = Math.min(i + 1, FOLD_FRAME);
    for (let q = 0; q < k; q++) out[q] = lerp(D[i * k + q], D[j * k + q], t);
    return out;
  }
  const fc = clamp(f, CUT4, m.frames - 1.001);
  const i = Math.floor(fc), t = fc - i;
  for (let q = 0; q < k; q++) {
    const o = CUT4_OFF[q % 3];
    out[q] = lerp(D[i * k + q] + o, D[(i + 1) * k + q] + o, t);
  }
  return out;
}

function sample4(w, f, out) {
  const m = w.m;
  if (f > FOLD_FRAME && f < CUT4_END) {
    const A = rawFrame4(m, FOLD_FRAME, w.c4A ||= new Float32Array(m.n * 3));
    const B = rawFrame4(m, CUT4_END, w.c4B ||= new Float32Array(m.n * 3));
    return w.passage.mix(A, B, smooth(FOLD_FRAME, CUT4_END, f), out);
  }
  return rawFrame4(m, f, out);
}

function rotZ(q, I, pivotName, names, ang) {
  const pi = I[pivotName] * 3, px = q[pi], py = q[pi + 1];
  const c = Math.cos(ang), s = Math.sin(ang);
  for (const n of names) {
    const i = I[n] * 3, dx = q[i] - px, dy = q[i + 1] - py;
    q[i] = px + dx * c - dy * s;
    q[i + 1] = py + dx * s + dy * c;
  }
}

function rotX(q, I, pivotName, names, ang) {
  const pi = I[pivotName] * 3, py = q[pi + 1], pz = q[pi + 2];
  const c = Math.cos(ang), s = Math.sin(ang);
  for (const n of names) {
    const i = I[n] * 3, dy = q[i + 1] - py, dz = q[i + 2] - pz;
    q[i + 1] = py + dy * c + dz * s;
    q[i + 2] = pz - dy * s + dz * c;
  }
}

function rotY(q, I, pivotName, names, ang) {
  const pi = I[pivotName] * 3, px = q[pi], pz = q[pi + 2];
  const c = Math.cos(ang), s = Math.sin(ang);
  for (const n of names) {
    const i = I[n] * 3, dx = q[i] - px, dz = q[i + 2] - pz;
    q[i] = px + dx * c - dz * s;
    q[i + 2] = pz + dx * s + dz * c;
  }
}

function applyPeek(q, I, k) {
  // Gentle head lift while folded: lift upper spine slightly, raise chin toward the plank on the left, part left arm slightly
  rotZ(q, I, 'spine', UPPER_SUBTREE, -.18 * k);
  rotX(q, I, 'neck', HEAD_SUBTREE, .42 * k);
  rotY(q, I, 'neck', HEAD_SUBTREE, -.24 * k);
  rotZ(q, I, 'lShoulder', LARM_SUBTREE, -.18 * k);
}

function applyDeskHands(w, q, I, k) {
  // Over the last 6 frames (2365..2371) she turns to the desk that has stopped her, leans, and puts both hands on its edge. The front foot, which the last frame leaves on its heel, comes down flat
  const D = w.set.desk;
  if (!D) return;
  rotY(q, I, 'spine', UPPER_SUBTREE, 1.05 * k);
  rotZ(q, I, 'spine', UPPER_SUBTREE, -.54 * k);
  rotZ(q, I, 'neck', HEAD_SUBTREE, .2 * k);
  const toe = I.rToe * 3, heel = I.rHeel * 3, tilt = Math.atan2(q[toe + 1] - q[heel + 1], q[toe] - q[heel]) * k * k, c = Math.cos(-tilt), s = Math.sin(-tilt);
  const dx = q[toe] - q[heel], dy = q[toe + 1] - q[heel + 1];
  q[toe] = q[heel] + dx * c - dy * s;
  q[toe + 1] = q[heel + 1] + dx * s + dy * c;
  const z = q[I.pelvis * 3 + 2] / 1000, targets = [
    ['l', -1, D.hands[0], [-.3, -.4, -.7], [.94, -.1, -.3]],
    ['r', 1, D.hands[1], [-.3, -.4, .7], [.94, -.1, .2]],
  ];
  for (const [side, sgn, [c, r, row], pole, dir] of targets) {
    const wi = I[side + 'Wrist'] * 3, on = w.set.reach(c, r, row, z);
    // The wrist is behind the edge and a little over it, and the hand lies on the wood
    const goal = [on[0] * 1000 - 62, on[1] * 1000 + 34, on[2] * 1000];
    armTo(q, I, side, sgn, [0, 1, 2].map(i => lerp(q[wi + i], goal[i], k)), pole, dir, [0, -1, 0], 1);
  }
}

export function pose4(w, f, place, out, { peek = 0, desk = 0 } = {}) {
  const m = w.m, p = m.i.pelvis * 3;
  const q = sample4(w, f, w.clip4Raw ||= new Float32Array(m.n * 3));
  const k = m.n * 3, D = m.data, r = Math.round(place.ref ?? FOLD_FRAME);
  const ox = D[r * k + p], oz = D[r * k + p + 2];
  w.passage.calm(q, HEAD4);
  const a = (place.turn || 0) * Math.PI / 180, C = Math.cos(a), S = Math.sin(a), K = place.scale || 1, y = w.set.ground(place.x) * 1000;
  for (let i = 0; i < q.length; i += 3) {
    const x = q[i] - ox, z = q[i + 2] - oz;
    out[i] = place.x * 1000 + (x * C - z * S) * K;
    out[i + 1] = y + q[i + 1] * K;
    out[i + 2] = place.z * 1000 + (x * S + z * C) * K;
  }
  if (peek > .001) applyPeek(out, m.i, peek);
  if (desk > .001) applyDeskHands(w, out, m.i, desk);
  return { x: out[p] / 1000, y: y / 1000, z: out[p + 2] / 1000 };
}

function contactSounds4(w, b, level) {
  const i = w.m.i;
  b.down4 ||= { l: { on: true, t: 0 }, r: { on: true, t: 0 }, lh: { on: false, t: 0 }, rh: { on: false, t: 0 } };
  for (const c of 'lr') {
    const y = Math.min(b.pose[i[c + 'Toe'] * 3 + 1], b.pose[i[c + 'Heel'] * 3 + 1]), D = b.down4[c];
    if (D.on ? y > 50 : y < 26) {
      D.on = !D.on;
      if (D.on && w.t - D.t > .2) { D.t = w.t; w.sound.foot('boards', level); }
    }
    const hy = b.pose[i[c + 'Hand'] * 3 + 1], H = b.down4[c + 'h'];
    if (H.on ? hy > 155 : hy < 85) {
      H.on = !H.on;
      if (H.on && w.t - H.t > .28) { H.t = w.t; w.sound.make('thump', { level: level * .35 }); }
    }
  }
}

// The passage stops where the film cuts, and at that frame (2560) he is on the toes of one foot with the other leg out at the height of the hip. As wear3() has it in chapter three: once the dance is over (N.end), a body that has come to the last frame is let go of there, and comes down on to its feet over a second and a half
export function wear4(w, b, dt) {
  let N = b.clip4; const N0 = N, was = b.clip4Was;
  b.clip4End = N?.rest || N?.end && N.f >= TO4 - 1.01 ? (b.clip4End || 0) + dt : 0; const ended = N?.rest ? 1 : b.clip4End > .1; if (ended) N = null;
  /* And the same at its beginning. His half starts on the frame her half stopped at: on the toes, both arms straight over the head. Every round and every watched dance stood in that through its count-in (the developer, 31 December: "again dance start from strange position, which was fixed in three but not in here"). So a body still on the first frame is not yet taken hold of: it stands where the dance begins, and rises into it over a second when the frame first moves, or on the last count of her count-in if the round says so (stands; held() in rest.js). The run from the top comes to this frame out of her half, on chapter five's clip, and is not touched */
  /* stands: a round that begins in the middle of his half (the run on seven, the arms on thirteen) says so for as long as she is being counted in or is waiting for a foot. She stands easily, and rises into the first shape when it is nearly time */
  const waits = held(b, 'four', N), leans = waits && N.sway; if (waits) N = null; const rising = !!N && b.clip4Waited; b.clip4Waited = waits;
  if (!N && !was && !b.clip4Fade) { if (leans) { tilt3(w, b, leans); b.stir = true; } return; }
  b.stir = true;
  const M = b.clip4Made ||= new Float32Array(w.m.n * 3);
  let at = null, to = b.pose;
  if (N) {
    at = pose4(w, N.f, N.place, M, { peek: N.peek || 0, desk: N.desk || 0 });
    to = M;
    if ((N.desk || 0) > .5) b.fing = [OPEN_HAND.slice(), OPEN_HAND.slice()];
  }
  if (b.clip4Cut) { b.clip4Fade = null; b.clip4Cut = false; }
  else if (N ? !was || Math.abs(N.f - was.f) > 16 || N.place !== was.place : was) {
    const from = (rising && !b.clip4Fade ? b.pose : b.clip4Shown || b.pose).slice(), sits = b.want.sit;
    if (N) b.clip4Fade = rising ? rises(from) : { t: 0, len: .45, from };
    else { if (ended || was) b.clip4Fade = settle(w, b, from, { sits, len: N0?.end && !N0.rest ? 1.5 : 0 }); } /* danced down to the floor and staying there (sits): not up on to the feet and down again */
  }
  if (!N && was && !b.clip4Fade) b.place(b.x, b.z, b.heading);
  b.clip4Was = N ? { f: N.f, place: N.place } : null;
  const F = b.clip4Fade;
  if (F) {
    if (F.rest || F.starts) { const q = ease(w, F, b, to, dt); if (q) to = q; else b.clip4Fade = null; }
    else if ((F.t += dt) >= F.len) b.clip4Fade = null;
    else to = w.passage.mix(F.from, to, smooth(0, F.len, F.t), b.clip4Mix ||= new Float32Array(w.m.n * 3));
  }
  if (to !== b.pose) b.pose.set(to);
  if (N?.sway) tilt3(w, b, N.sway); /* a key before its time: she only leans */
  if (at) {
    b.x = at.x; b.z = at.z; b.vx = b.vz = 0;
    b.heading = b.face = w.passage.heading(b.pose);
    b.walkW = b.runW = 0;
    b.lock.l = b.lock.r = null;
    b.step.l = b.step.r = 0;
    if (w.prints.length) w.prints.length = 0;
    if (N.loud) contactSounds4(w, b, N.loud);
  }
  (b.clip4Shown ||= new Float32Array(w.m.n * 3)).set(b.pose);
}
