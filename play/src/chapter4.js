// Chapter four, Mooring, his half, on the same engine: round 2 (mooring-wait) alone.
//   - ?chapter=4&from=wait opens in the plain classroom stand-in (piet-classroom) with Berit folded on the rug at frame 2279.
//   - The way in for players is shut (SHUT4 = true); only ?chapter=4 and its ?from= open it.
//   - Touches nothing when chapter one, two or three is open.
import { World } from './world.js';
import { SETS } from './sets.js';
import { rooms } from './rooms.js';
import { BOUTS, KINDS } from './bout.js';
import { HOW, OPEN } from './how.js';
import { saveAs } from './saved.js';
import { eightPairs } from './front.js';
import { armTo, OPEN as OPEN_HAND } from './body.js';
import { clamp, lerp, smooth } from './draw.js';
import { SETS4, drawPlank, drawFoldShade } from './chapter4-sets.js';
import { Phrase4, PHRASES4, listen4, strip4, FOLD_FRAME, CUT4, CUT4_OFF, CUT4_END } from './chapter4-phrase.js';

// ---- which chapter ----
const Q = new URLSearchParams(location.search);
const shelf = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* private window */ } },
};
const KEY4 = 'marking-play-4-1';
const alone4 = { laying_out: 'restore', herring: 'restore', letter: 'taken', theory: 'count', mooring_noor: 'restore', envelope: 'taken', saw_eggcup: true };

// The way in is shut to players: no button on chapter three's closing card, and no saved-chapter hijack.
// Only ?chapter=4 and its ?from= open it.
export const SHUT4 = true;

let the4 = null;

// Advance chapter4-alone.ink cleanly through the blackboard and mooring-sit to just before Bruno's plank line.
function skipToWait(tale) {
  for (let guard = 0; guard < 80; guard++) {
    const ch = tale.choices();
    if (ch.length) {
      tale.choose(ch[0].i);
      continue;
    }
    const l = tale.next();
    if (!l) break;
    if (l.who === 'Bruno' && /do the bang/.test(l.text)) break;
  }
  if (the4) {
    the4.shown ||= {};
    the4.shown.folded = 1;
    the4.shown.plankUp = 1;
    the4.shown.atCupboard = 0;
    const D = the4.set.dance || { x: 4.36, z: 2.30 };
    the4.b.place(D.x, D.z, 0);
    the4.b.clip4 = { f: FOLD_FRAME, place: { x: D.x, z: D.z, ref: FOLD_FRAME, turn: 0, scale: 1 }, own: null, loud: 0, peek: 0, cupboard: 0 };
    the4.b.clip4Cut = true;
    wear4(the4, the4.b, .016);
    the4.straight = .25;
  }
}

export const FROM4 = {
  wait: ['piet_classroom', 'piet-classroom', { ...alone4, c04_stage: 'learn' }, skipToWait],
};

const test = Q.get('test'), asked = Q.get('chapter');
export const FOUR = !test && !!window.MARKING_STORY_4 && (asked === '4' || Q.get('from') in FROM4);

const openCh = n => {
  const u = new URL(location.href);
  for (const k of ['from', 'as', 'chapter', 'ch']) u.searchParams.delete(k);
  if (n === '3') u.searchParams.set('chapter', '3');
  else if (n === '2') u.searchParams.set('ch', '2');
  else u.searchParams.set('ch', '1');
  location.replace(u);
};

export function closing4(tale, sheet, again) {
  if (!FOUR) return false;
  if (the4) the4.said = null;
  const { c, el } = sheet('close', '4. Mooring, his half');
  el('p', '', 'Round two (mooring-wait) alone: coming in off Bruno\u2019s plank.');
  c.append(eightPairs(4));
  el('p', 'last', 'This is a trial of the fourth chapter\u2019s second round.');
  const b = el('button', '', 'Try it again'); b.onclick = again;
  const prev = el('button', '', 'Back to the first chapter'); prev.onclick = () => openCh('1'); prev.style.marginLeft = '8px';
  c.tabIndex = -1;
  c.focus({ preventScroll: true });
  return true;
}

export function onward4() {
  if (SHUT4 || !window.MARKING_STORY_4) return;
}

export function before4() {
  return null;
}

export function tell4(l) {
  if (!FOUR || !the4) return;
  const t = l.tags, S = the4.shown ||= {};
  if (t.act === 'plank-up') {
    S.plankUp = 1;
    the4.plankState ||= { tilt: 1, target: 1, wobble: 0, impact: 0, bounce: 0 };
  }
}

export { strip4 };

// ---- Tracked passage for chapter four: join at 2280 (+1.82, 0, -0.17 m) with 8-frame blend, early head-lift, and hands to cupboard ----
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

function applyCupboardHands(w, q, I, k) {
  // Over the last 6 frames (2365..2371), ease upper body toward the paint cupboard door and plant both hands flat on it
  const C = w.set.cupboard;
  if (!C) return;
  rotY(q, I, 'spine', UPPER_SUBTREE, .82 * k);
  // Subtle forward lean of torso into the cupboard stop (keeps feet planted on the rug)
  const leanX = 85 * k;
  for (const n of UPPER_SUBTREE) q[I[n] * 3] += leanX;

  const doorX = (C.x0 - .025) * 1000;
  const pelZ = q[I.pelvis * 3 + 2];
  const targets = [
    ['l', -1, [doorX, 1240, pelZ - 190], [-.25, -.75, -.55], [0, 1, 0], [1, 0, 0]],
    ['r', 1, [doorX, 1190, pelZ + 60], [-.25, -.75, .55], [0, 1, 0], [1, 0, 0]],
  ];
  for (const [side, sgn, target, pole, dir, palm] of targets) {
    const wi = I[side + 'Wrist'] * 3;
    const cur = [q[wi], q[wi + 1], q[wi + 2]];
    // Pull wrist slightly back from palm contact so fingers press flat onto the door at C.x0
    const goal = [target[0] - 58, target[1], target[2]];
    const wPt = [lerp(cur[0], goal[0], k), lerp(cur[1], goal[1], k), lerp(cur[2], goal[2], k)];
    armTo(q, I, side, sgn, wPt, pole, dir, palm, 1);
  }
}

export function pose4(w, f, place, out, { peek = 0, cupboard = 0 } = {}) {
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
  if (cupboard > .001) applyCupboardHands(w, out, m.i, cupboard);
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

export function wear4(w, b, dt) {
  const N = b.clip4, was = b.clip4Was;
  if (!N && !was && !b.clip4Fade) return;
  b.stir = true;
  const M = b.clip4Made ||= new Float32Array(w.m.n * 3);
  let at = null, to = b.pose;
  if (N) {
    at = pose4(w, N.f, N.place, M, { peek: N.peek || 0, cupboard: N.cupboard || 0 });
    to = M;
    if ((N.cupboard || 0) > .5) b.fing = [OPEN_HAND.slice(), OPEN_HAND.slice()];
  }
  if (b.clip4Cut) { b.clip4Fade = null; b.clip4Cut = false; }
  else if (N ? !was || Math.abs(N.f - was.f) > 16 || N.place !== was.place : was) {
    b.clip4Fade = { t: 0, len: N ? .45 : .55, from: (b.clip4Shown || b.pose).slice() };
  }
  if (!N && was) { b.place(b.x, b.z, b.heading); b.face = Math.cos(b.heading) < 0 ? Math.PI : 0; }
  b.clip4Was = N ? { f: N.f, place: N.place } : null;
  const F = b.clip4Fade;
  if (F) {
    F.t += dt;
    if (F.t >= F.len) b.clip4Fade = null;
    else to = w.passage.mix(F.from, to, smooth(0, F.len, F.t), b.clip4Mix ||= new Float32Array(w.m.n * 3));
  }
  if (to !== b.pose) b.pose.set(to);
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

if (FOUR) {
  window.MARKING_STORY = window.MARKING_STORY_4;
  saveAs(KEY4);
  if (asked === '4') shelf.set(KEY4, null);

  Object.assign(OPEN, {
    chapter: '4. Mooring, his half',
    other: { label: 'or go back to 1. Laying Out', go: () => openCh('1') },
  });
  Object.assign(rooms, SETS4);
  Object.assign(SETS, SETS4);

  // One sentence on the page, said once (section 11 & brief)
  Object.assign(HOW, {
    'mooring-wait': {
      hold: 'Wait for the bang. Count two. Then hold ↓.',
      press: 'Wait for the bang. Count two. Then press ↓.',
    },
  });

  Object.assign(KINDS, { phrase4: Phrase4 });
  for (const k in PHRASES4) BOUTS[k] = { kind: 'phrase4', as: 'phrase', ...PHRASES4[k] };

  const W = World.prototype;
  const over = (name, f) => {
    const was = W[name];
    W[name] = function (...a) { return f.call(this, (...b) => was.apply(this, b), ...a); };
  };
  const ours = w => w.set.id in SETS4;
  let heard4 = false;

  over('go', function (was, ...a) {
    the4 = this;
    if (!heard4) { heard4 = true; listen4(this); }
    was(...a);
  });

  over('enter_', function (was, id) {
    was(id);
    if (!ours(this)) return;
    this.ambHere = false;
    this.plankState = { tilt: 1, target: 1, wobble: 0, impact: 0, bounce: 0 };
  });

  // Coat off and shoes off in the classroom (as chapter three's belt; Piet is barefoot too)
  over('wearing', function (was) {
    const o = was();
    if (!ours(this)) return o;
    o.coat = 0;
    o.shoes = 0;
    return o;
  });

  const taken4 = w => w.bout?.owns?.() || !!w.shown?.folded;
  over('update', function (was, dt) {
    const K = this.keys;
    if (ours(this) && this.shown?.atCupboard && !this.bout && (K.left || K.right)) {
      this.shown.atCupboard = 0;
      this.b.clip4 = null;
    }
    if (ours(this) && taken4(this)) this.keys = {};
    try { was(dt); } finally { if (this.keys !== K) this.keys = K; }
  });

  over('dancing', function (was, dt) {
    was(dt);
    if (!ours(this)) return;
    const b = this.b, D = this.set.dance || { x: 4.36, z: 2.30 };
    if (b.clip4?.own instanceof Phrase4 && this.bout !== b.clip4.own) {
      if (this.shown?.atCupboard) {
        b.clip4 = { f: 2371, place: { x: D.x, z: D.z, ref: FOLD_FRAME, turn: 0, scale: 1 }, own: null, loud: 0, peek: 0, cupboard: 1 };
      } else {
        b.clip4 = null;
      }
    }
    if (this.shown?.folded && !this.bout) {
      b.clip4 = { f: FOLD_FRAME, place: { x: D.x, z: D.z, ref: FOLD_FRAME, turn: 0, scale: 1 }, own: null, loud: 0, peek: 0, cupboard: 0 };
    }
    wear4(this, b, dt);
  });

  over('near', function (was) {
    const v = this.bout?.view?.();
    if (v) return v;
    if (ours(this) && (this.shown?.folded || this.shown?.atCupboard)) {
      const P = this.set.plank, C = this.set.cupboard;
      return this.hold_([
        [{ x: P.x - P.half, z: P.z }, .25, .2],
        [this.b, .9, .9],
        [{ x: C.x1, z: C.z1 }, .2, .25],
      ], .44);
    }
    return was();
  });

  over('peopleAt', function (was, front, g, V) {
    was(front, g, V);
    if (!ours(this)) return;
    const P = this.set.plank;
    if (P) {
      const st = this.bout?.plank || this.plankState || { tilt: 1, impact: 0, wobble: 0 };
      front.push([P.z, () => drawPlank(this, g, V, st)]);
    }
  });

  over('lettering', function (was, g, V, B) {
    if (ours(this) && B instanceof Phrase4 && B.foldDark > .01) {
      drawFoldShade(this, g, V, B.foldDark);
    }
    was(g, V, B);
  });
}
