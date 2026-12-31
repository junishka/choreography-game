// Chapter four, Mooring, his half, on the same engine. Its two places are the developer's pictures; of its five rounds the second (mooring-wait) is made.
//   - ?chapter=4 opens it at the start: she walks in to Piet's classroom. ?chapter=4&from=wait opens round two, folded on the rug at frame 2279. The other from= names are in FROM4.
//   - What is not made yet is said and not seen: rounds 1, 3, 4 and 5 are passed with "Go on.", the watched dances are only told, and Piet, Bruno, Noor and Pell are heard and not drawn.
//   - The way in for players is shut (SHUT4 = true); only ?chapter=4 and its ?from= open it.
//   - Touches nothing when chapter one, two or three is open.
import { World } from './world.js';
import { SETS, CARDS } from './sets.js';
import { rooms } from './rooms.js';
import { BOUTS, KINDS } from './bout.js';
import { HOW, OPEN, PLACES } from './how.js';
import { saveAs } from './saved.js';
import { eightPairs } from './front.js';
import { armTo, OPEN as OPEN_HAND } from './body.js';
import { clamp, lerp, smooth } from './draw.js';
import { joinBeside } from './beside.js';
import { SETS4, CARDS4, fit4, drawPlank, drawFoldShade } from './chapter4-sets.js';
import { Phrase4, PHRASES4, listen4, strip4, view4, FOLD_FRAME, LAST4, CUT4, CUT4_OFF, CUT4_END } from './chapter4-phrase.js';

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
// the thing that was looked at closely last
let close4 = '';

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
  if (the4) fold4(the4);
}

// She is sitting on the rug with her arms round her head, as round one leaves her
function fold4(w) {
  const X = w.shown ||= {}, D = w.set.dance, b = w.b;
  Object.assign(X, { folded: 1, atDesk: 0, coatOff: 1, bare: 1 });
  b.place(D.x, D.z, 0);
  b.clip4 = still4(D, FOLD_FRAME);
  b.clip4Cut = true;
  wear4(w, b, .016);
  w.straight = .25;
}
const still4 = (D, f, desk = 0) => ({ f, place: { x: D.x, z: D.z, ref: FOLD_FRAME, turn: 0, scale: 1 }, own: null, loud: 0, peek: 0, desk });

const bare4 = o => { if (the4) Object.assign(the4.shown ||= {}, o); };
export const FROM4 = {
  wait: ['piet_classroom', 'piet-classroom', { ...alone4, c04_stage: 'learn' }, skipToWait],
  things: ['piet_classroom.things', 'piet-classroom', { ...alone4, c04_stage: 'things' }, () => bare4({ coatOff: 1, bare: 1, atDesk: 1 })],
  hall: ['hall', 'piet-classroom', { ...alone4, c04_stage: 'talk', c04_objects: 2 }, () => bare4({ coatOff: 1, bare: 1 })],
  'piet-decision': ['piet_decision', 'school-hall', { ...alone4, c04_stage: 'floor', c04_objects: 2, sure_mooring_piet: .9 }, () => bare4({ coatOff: 1, bare: 1 })],
  report: ['report', 'school-hall', { ...alone4, c04_stage: 'decide', c04_objects: 2, sure_mooring_piet: .9, mooring_piet: 'restore' }, () => bare4({ coatOff: 1, bare: 1 })],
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
  el('p', '', 'Both places are in. Of the five rounds the second is made: coming in off Bruno\u2019s plank.');
  c.append(eightPairs(4));
  el('p', 'last', 'This is a trial of the fourth chapter.');
  const b = el('button', '', 'Try it again'); b.onclick = again;
  const prev = el('button', '', 'Back to the first chapter'); prev.onclick = () => openCh('1'); prev.style.marginLeft = '8px';
  c.tabIndex = -1;
  c.focus({ preventScroll: true });
  return true;
}

export function onward4() {
  if (SHUT4 || !window.MARKING_STORY_4) return;
}

// ---- the way in: the first line waits until she has walked in past the desk ----
export function before4(l, w, took) {
  if (!FOUR) return null;
  const s = l.tags.scene, now = w.set.id, gate = SETS4[s]?.gate;
  if (gate == null || !l.tags.until || (now === s && !(took?.gated && w.b.x >= gate))) return null;
  if (now !== s) w.go(s);
  return { test: () => w.b.x < gate, way: SETS4[s].way, to: gate - .3 };
}

export function tell4(l) {
  if (!FOUR || !the4) return;
  const t = l.tags, w = the4, X = w.shown ||= {}, said = l.text || '';
  if (t.object) close4 = t.object;
  // What she takes off, and puts on again to go. Each behind a held picture, and everybody is where they were
  if (/^Of course\. That's Bruno/.test(said) && !X.coatOff) w.cut(() => { X.coatOff = 1; }, .45);
  if (/^Shoes off in the hall/.test(said) && !X.bare) w.cut(() => { X.bare = 1; }, .45);
  if (/^Don't look at me/.test(said) && w.set.id === 'school-hall') w.cut(() => { X.coatOff = X.bare = 0; }, .45);
  // Round one ends with her folded on the rug. Until it is made, the line after it finds her there
  if (/^Getting down is easy/.test(said) && !BOUTS['mooring-sit'] && !X.folded) w.cut(() => fold4(w), .45);
  if (t.act === 'plank-up') {
    w.plankState.target = 1; /* he steps up on to the far end, and the near one rises */
    w.sound.make('chair', { level: .2 });
  }
}

export { strip4 };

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

export function wear4(w, b, dt) {
  const N = b.clip4, was = b.clip4Was;
  if (!N && !was && !b.clip4Fade) return;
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
  Object.assign(CARDS, CARDS4);
  Object.assign(rooms, SETS4);
  Object.assign(SETS, SETS4);

  // One sentence on the page, said once (section 11 & brief)
  Object.assign(HOW, {
    'mooring-wait': {
      hold: 'Wait for the bang. Count two. Then hold ↓.',
      press: 'Wait for the bang. Count two. Then press ↓.',
    },
  });

  // Only the egg cup has a back to be seen here. The clock has one side and the chair has no picture at all, so nothing is said about turning them over
  const turn = HOW.turn;
  Object.defineProperty(HOW, 'turn', { get: () => close4 === 'chalk-egg-cup' ? turn : undefined });

  // what the places are called when the page says the way
  Object.assign(PLACES, {
    blackboard: 'the blackboard', 'chalk-egg-cup': 'the egg cup', 'fast-clock': 'the clock', 'big-chair': 'Piet\u2019s chair', 'classroom-door': 'the door',
    'hall-floor': 'the middle of the floor', 'wall-bars': 'the wall bars', 'tug-rope': 'the rope', 'hall-door': 'the door',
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

  over('size', function (was) { fit4(this.set); was(); });
  over('enter_', function (was, id) {
    was(id);
    if (!ours(this)) return;
    this.ambHere = false;
    this.plankState = { tilt: -1, target: -1, wobble: 0, impact: 0, bounce: 0 }; /* as it is painted, until Bruno steps up */
    Object.assign(this.shown ||= {}, { folded: 0, atDesk: 0, bare: 0, coatOff: id === 'school-hall' ? 1 : 0 }); /* in the hall she has been pulling on a rope, and her coat is off already */
    this.b.clip4 = null;
  });

  // how big somebody is at a depth: the size grows evenly down the picture from its horizon, as in chapter three
  over('at', function (was, z) {
    const S = this.set;
    if (!ours(this)) return was(z);
    const V = this.view(), s = V.S * S.size(z), c = V.x(S.middle);
    return { S: s, x: x => c + (x - S.middle) * s, y: (y, w) => this.F - y * s + z * V.S * .28 + (w - z) * s * .28 };
  });

  // An arrow takes her along the picture, and gradually back to the line that she walks on. From the rug the desk is in the way to the right: she comes round its corner, and only while the arrow is held
  const toward = W.toward;
  W.toward = function (kx, v) {
    const S = this.set, b = this.b;
    if (!ours(this)) return toward?.call(this, kx, v);
    const D = S.desk, z = S.box[3], round = D && kx > 0 && b.z < D.front + .1 && b.x > D.side - .5 && b.x < D.side + .3;
    return { x: kx * v * (round ? .12 : 1), z: round ? .75 : clamp((z - b.z) * 1.4, -.5, .5) };
  };

  // On in the way in, and off as the story takes them off
  over('wearing', function (was) {
    const o = was();
    if (!ours(this)) return o;
    const X = this.shown || {};
    o.coat = X.coatOff ? 0 : 1;
    o.shoes = X.bare ? 0 : 1;
    return o;
  });

  // The three choices of the hall, by the names that the ink has for them
  const DECIDE4 = { 'hall-floor': 'restore', 'wall-bars': 'leave', 'tug-rope': 'remake' };
  over('remark', function (was, what, how, n) { return was(ours(this) && how === 'try' && DECIDE4[what] || what, how, n); });

  // None of this chapter's watched dances is made yet. Without this the six from Laying Out would come on
  // Her hand is off the spot all the same, as after any dance: or the first press at a decision on that spot would say nothing
  over('playDance', function (was, ...a) {
    if (ours(this)) this.touching = null;
    else was(...a);
  });

  const taken4 = w => w.bout?.owns?.() || !!w.shown?.folded;
  over('update', function (was, dt) {
    const K = this.keys;
    if (ours(this) && this.shown?.atDesk && !this.bout && (K.left || K.right)) {
      this.shown.atDesk = 0;
      this.b.clip4 = null;
    }
    if (ours(this) && taken4(this)) this.keys = {};
    try { was(dt); } finally { if (this.keys !== K) this.keys = K; }
  });

  over('dancing', function (was, dt) {
    was(dt);
    if (!ours(this)) return;
    const b = this.b, D = this.set.dance, X = this.shown || {}, P = this.plankState;
    if (b.clip4?.own instanceof Phrase4 && this.bout !== b.clip4.own) b.clip4 = X.atDesk ? still4(D, LAST4, 1) : null;
    if (D && X.folded && !this.bout) b.clip4 = still4(D, FOLD_FRAME);
    if (D && X.atDesk && !this.bout && !b.clip4) b.clip4 = still4(D, LAST4, 1); /* a game opened again finds her there */
    if (P && !this.bout) P.tilt += clamp(P.target - P.tilt, -18 * dt, 3.4 * dt);
    wear4(this, b, dt);
  });

  over('near', function (was) {
    const v = this.bout?.view?.();
    if (v) return v;
    if (this.set.dance && (this.shown?.folded || this.shown?.atDesk)) return view4(this);
    return was();
  });

  over('peopleAt', function (was, front, g, V) {
    was(front, g, V);
    const P = ours(this) && this.set.plank;
    if (P) front.push([P.z, () => drawPlank(this, g, V, this.bout?.plank || this.plankState)]);
  });

  over('lettering', function (was, g, V, B) {
    if (ours(this) && B instanceof Phrase4 && B.foldDark > .01) {
      drawFoldShade(this, g, V, B.foldDark);
    }
    was(g, V, B);
  });

  // The door before its time, or a thing that has been seen: somebody says so. Not where there is something to look at
  addEventListener('keydown', e => {
    const w = the4;
    if (e.key !== ' ' || e.repeat || !w || !ours(w) || w.bout || w.nearest() || !Object.keys(w.hot).length || w.t - (w.early4 ?? -9) < 2) return;
    const all = Object.keys(w.set.spots).filter(n => Math.abs(w.set.spots[n].x - w.b.x) < .45), door = all.find(n => /-door$/.test(n));
    if (!all.length || all.some(n => w.on.bark?.(n, 'name'))) return;
    w.early4 = w.t;
    w.remark(door || 'thing', 'early');
  }, true);
  joinBeside(W);
}
