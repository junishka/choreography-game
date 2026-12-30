// Chapter three, Mooring, her half, on the same engine.
// Mirrors chapter2.js: own save, ?chapter=3, ?from=quay|cab|floor|mooring-decision, painted Noor,
// rung-three two-keys-at-once phrase rounds, rope and post rounds, watched dances, all ten acts, and closing card.
// Touches nothing when chapter one or chapter two is open (except adding a way on from chapter two's closing card via onward3).
import { World } from './world.js';
import { SETS, CARDS } from './sets.js';
import { rooms } from './rooms.js';
import { BOUTS, KINDS } from './bout.js';
import { OTHERS } from './company.js';
import { Drawn } from './drawn.js';
import { HOLD } from './handling.js';
import { HOW, OPEN } from './how.js';
import NOOR from '../art/front/noor.webp'; /* the first page of this chapter is hers */
import { saveAs } from './saved.js';
import { eightPairs } from './front.js';
import { line, shape, clamp, smooth } from './draw.js';
import { stride } from './clip.js';
import { SETS3, CARDS3, fit3, drawQuaySky, helmetOnCrate, drawCabBox, drawRope, drawFingersFall } from './chapter3-sets.js';
import { PEOPLE3, PAINTED3, drawNoorDetails } from './chapter3-people.js';
import { wear3, reachPost } from './chapter3-clip.js';
import { Phrase3, PHRASES3, listen3, strip3 } from './chapter3-phrase.js';
import { Rope } from './chapter3-rope.js';
import { Post } from './chapter3-post.js';
import { begin3, watch3On, watch3View, endWatch3 } from './chapter3-watched.js';

// ---- which chapter ----
const Q = new URLSearchParams(location.search);
const shelf = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* private window */ } },
};
const OPENED = 'marking-chapter', CARRY3 = 'marking-carry-3', KEY3 = 'marking-play-3-1';
const alone3 = { laying_out: 'restore', herring: 'restore', letter: 'taken', theory: 'count' };

let the3 = null;
export const FROM3 = {
  quay: ['crane_quay', 'blank', alone3],
  cab: ['cab', 'crane-quay', { ...alone3, c03_stage: 'ship' }],
  floor: ['floor', 'crane-cab', { ...alone3, c03_stage: 'talk', c03_objects: 2, saw_eggcup: true, c03_saw_envelope: true }],
  'mooring-decision': ['mooring_decision', 'crane-quay', { ...alone3, c03_stage: 'post', c03_objects: 2, saw_eggcup: true, c03_saw_envelope: true, sure_mooring_noor: .9, envelope: 'taken' }, () => {
    const S = (the3.shown ||= {});
    S.visit2 = 1; S.bare = 1; S.helmetOff = 1;
  }],
};

const test = Q.get('test'), asked = Q.get('chapter'), ch = Q.get('ch');
export const THREE = !test && !!window.MARKING_STORY_3 && (asked === '3' || Q.get('from') in FROM3 || (!asked && !Q.get('from') && (ch === '3' || (!ch && shelf.get(OPENED) === '3'))));

const openCh = n => {
  const u = new URL(location.href);
  for (const k of ['from', 'as', 'chapter', 'ch']) u.searchParams.delete(k);
  if (n === '3') { u.searchParams.set('ch', '3'); shelf.set(OPENED, '3'); shelf.set(KEY3, null); }
  else if (n === '2') { u.searchParams.set('ch', '2'); shelf.set(OPENED, '2'); }
  else { u.searchParams.set('ch', '1'); shelf.set(OPENED, null); }
  location.replace(u);
};

// ---- closing card for chapter three ----
export function closing3(tale, sheet, again) {
  if (!THREE) return false;
  if (the3) the3.said = null;
  const { c, el } = sheet('close', '3. Mooring, her half');
  const way = tale.get('mooring_noor'), env = tale.get('envelope');
  el('p', '', {
    restore: 'Noor will dance it with Piet, let go of his wrist in front of everybody, and get up twice by herself.',
    leave: 'One person will stand with an arm held out for twenty-four counts, and nobody will come and take it.',
    remake: 'Noor will dance it on a rope tied to an iron bollard, and drop the rope on eight.',
  }[way] || '');
  if (env) el('p', '', { taken: 'Her letter to Piet is in your pocket.', left: 'She is writing Piet a shorter letter.' }[env] || '');
  c.append(eightPairs(3));
  el('p', 'last', 'This was the third chapter of eight. The rest is being made.');
  const b = el('button', '', 'Begin it again'); b.onclick = again;
  const prev = el('button', '', 'Back to the second chapter'); prev.onclick = () => openCh('2'); prev.style.marginLeft = '8px';
  c.tabIndex = -1;
  c.focus({ preventScroll: true });
  return true;
}

// Inserted onto chapter two's closing card from main.js without modifying chapter2.js
const KEEP3 = ['heed_knee', 'heed_spine', 'heed_breath', 'heed_hands', 'heed_ear', 'laying_out', 'herring', 'letter', 'theory', 'asked', 'told', 'facing', 'saw_shirt', 'sure_laying_out', 'sure_herring'];
// The way in for players is shut while the chapter's pictures are stand-ins: no button on chapter two's closing card.
// ?chapter=3 and its ?from= still open it. Set SHUT3 to false when the pictures are in.
const SHUT3 = true;
export function onward3(tale) {
  if (SHUT3 || !window.MARKING_STORY_3) return;
  const card = document.getElementById('close');
  if (!card) return;
  const b = document.createElement('button');
  b.textContent = 'Go on to the third chapter';
  b.style.marginRight = '8px';
  b.onclick = () => {
    const v = {};
    for (const k of KEEP3) { const x = tale.get(k); if (x !== undefined && x !== null) v[k] = x; }
    shelf.set(CARRY3, JSON.stringify(v));
    openCh('3');
  };
  const firstBtn = card.querySelector('button');
  if (firstBtn) card.insertBefore(b, firstBtn); else card.append(b);
}

// ---- opening gate: walk in under the crane before Noor speaks ----
export function before3(l, w, took) {
  if (!THREE) return null;
  const s = l.tags.scene, now = w.set.id;
  if (s === 'crane-quay' && l.tags.until && (now !== s || (took?.gated && w.b.x >= SETS3['crane-quay'].at.gate))) {
    if (now !== s) w.go(s);
    const gateX = SETS3['crane-quay'].at.gate;
    return { test: () => w.b.x < gateX, way: [gateX - 2, 1.3, w.set.z[1]], to: gateX - .4 };
  }
  return null;
}

// ---- gentle WebAudio helpers for ship horn and Berit humming the solo (not the tune) ----
function synthHorn(sound) {
  const ctx = sound?.score?.context;
  if (!ctx || ctx.state !== 'running') return;
  try {
    const now = ctx.currentTime, g = ctx.createGain();
    g.gain.setValueAtTime(.0001, now);
    g.gain.exponentialRampToValueAtTime(.14, now + .25);
    g.gain.setValueAtTime(.13, now + 1.5);
    g.gain.exponentialRampToValueAtTime(.0001, now + 2.5);
    g.connect(ctx.destination);
    for (const [f, amp] of [[82, 1], [123, .45], [164, .2]]) {
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.type = 'sawtooth'; o.frequency.value = f;
      const flt = ctx.createBiquadFilter(); flt.type = 'lowpass'; flt.frequency.value = 260;
      og.gain.value = amp;
      o.connect(flt); flt.connect(og); og.connect(g);
      o.start(now); o.stop(now + 2.6);
    }
  } catch { /* audio unavailable */ }
}

function synthHum(sound) {
  // Berit humming: one, one two, one two three on a single steady low note (not the tune)
  const ctx = sound?.score?.context;
  if (!ctx || ctx.state !== 'running') return;
  try {
    const now = ctx.currentTime, notes = [0, .6, 1.0, 1.6, 2.0, 2.4];
    for (const off of notes) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle'; o.frequency.value = 220;
      g.gain.setValueAtTime(.0001, now + off);
      g.gain.linearRampToValueAtTime(.055, now + off + .08);
      g.gain.exponentialRampToValueAtTime(.0001, now + off + .34);
      o.connect(g); g.connect(ctx.destination);
      o.start(now + off); o.stop(now + off + .38);
    }
  } catch { /* audio unavailable */ }
}

// ---- before every line from show() in main.js ----
export function tell3(l, { tale }) {
  if (!THREE) return;
  const t = l.tags, w = the3, act = t.act, S = w.shown ||= {}, N = w.people?.Noor;
  if (t.chapter && !Q.get('from')) {
    let v = null;
    try { v = JSON.parse(shelf.get(CARRY3)); } catch { /* none */ }
    if (v && asked !== '3') for (const k in v) tale.set(k, v[k]);
  }
  if (t.scene === 'crane-quay' && !t.until) {
    // Second visit (ten o'clock, after cab): ship has gone
    S.visit2 = 1;
    S.shipNear = 0;
  }
  if (/Boots off, then/.test(l.text || '')) S.bare = 1;
  if (/On eight her hand comes out of yours again/.test(l.text || '')) begin3(w, 'mooring-wrist-again', .1);
  if (w.watch3?.done && (t.learn || t.act || t.scene || t.dance)) endWatch3(w);

  if (act === 'flat-hand') w.flatHand = { t: 0 };
  if (act === 'ship-horn') {
    S.shipNear = 1; S.shipAt = w.t;
    w.sound.make('ship-horn');
    if (N) {
      const L = w.set.at.ladder;
      w.goes3('Noor', { x: L.x, z: L.z, face: -1.5, v: 1.55, then: () => { N.gone = 1; } });
    }
  }
  if (act === 'box-swings') { w.cabSwing = { t: 0 }; S.handsOff = 1; }
  if (act === 'knuckles') S.knocking = 1;
  if (t.music === 'off') S.knocking = 0;
  if (act === 'fingers-fall') { w.said = null; w.fingersFall = { t: 0 }; }
  if (act === 'palms') w.palms = { t: 0 };
  if (act === 'helmet-off') {
    S.helmetOff = 1;
    // "Move over. What's the second one like?": Noor steps cleanly beside Berit, a pace to the side and slightly behind
    if (N && !N.gone) {
      const nx = clamp(w.b.x + 1.38, w.set.bounds[0] + 1, w.set.bounds[1] - 1);
      const nz = clamp(w.b.z - .42, w.set.z[0], w.set.z[1]);
      w.goes3?.('Noor', { x: nx, z: nz, face: Math.PI, v: 1.4 });
    }
  }
  if (act === 'letter-over') {
    S.envGiven = 1;
    w.envTimer = { t: 0 };
  }
  if (act === 'lights-out') {
    // At eleven the lights go off; both pull boots back on and Berit puts her coat on before walking home on the wet quay
    w.cut(() => {
      S.lightsOut = 1;
      S.bare = 0;
      endWatch3(w);
      w.b.release();
      if (N && !N.gone) {
        N.b.release();
        N.b.clip3 = null;
        if (Math.abs(N.b.x - w.b.x) < 1.1) {
          N.b.place(clamp(w.b.x + 1.35, ...w.set.bounds), clamp(w.b.z - .1, ...w.set.z), Math.PI);
        }
        N.b.face = w.b.x >= N.b.x ? 0 : Math.PI;
      }
      w.b.face = N && N.b.x < w.b.x ? Math.PI : 0;
    }, .45);
  }
  if (act === 'hum') { w.humming = { t: 0 }; w.sound.make('hum'); }
}

export { strip3 };

if (THREE) {
  window.MARKING_STORY = window.MARKING_STORY_3;
  saveAs(KEY3);
  if (asked === '3') shelf.set(KEY3, null);
  else if (!Q.get('from')) shelf.set(OPENED, '3');

  Object.assign(OPEN, { chapter: '3. Mooring, her half', face: NOOR, other: { label: 'or go back to 2. Herring', go: () => openCh('2') } });
  Object.assign(CARDS, CARDS3);
  Object.assign(OTHERS, PEOPLE3);
  Object.assign(rooms, SETS3);
  Object.assign(SETS, SETS3);

  Object.assign(HOW, {
    'mooring-rope': { hold: 'Move left and right with Noor to keep the rope off the ground (Shift to run). When she stops, hold space to lean.', press: 'Press left or right to go with Noor. When she stops, press space to lean.' },
    'mooring-out': { hold: 'Press ↑, space, →, then hold ← for three counts.', press: 'Press ↑, space, →, then press ← and wait three counts.' },
    'mooring-lean': { hold: 'Hold space to lean on Noor, let go on 8, then keep your hands off the keys.', press: 'Press space to lean, press again on 8, then keep your hands off the keys.' },
    'mooring-down': { hold: 'Hold ← to wind in. Hold → to spin, hold ↓ to drop, and while holding ↓ press space then →. Then ↑.', press: 'Press ← to wind in. Press →, then ↓, then space and → while down, then ↑.' },
    'mooring-again': { hold: 'Hold → to spin, hold ↓ and press space then →, stay on the knee, then ↑.', press: 'Press →, then ↓, press space then → while down, stay on the knee, then ↑.' },
    'mooring-noor': { hold: 'All eight threes at full speed. One three at a time, with the next beside it.', press: 'All eight threes at full speed, pressing once to begin and end each hold.' },
    'mooring-post': { hold: 'Press space to put your arm out. Hold space on 7: your hand closes.', press: 'Press space to put your arm out. Press space on 7: your hand closes.' },
  });

  Object.assign(KINDS, { phrase3: Phrase3, rope: Rope, post: Post });
  for (const k in PHRASES3) BOUTS[k] = { kind: 'phrase3', as: 'phrase', ...PHRASES3[k] };
  BOUTS['mooring-rope'] = { kind: 'rope' };
  BOUTS['mooring-post'] = { kind: 'post' };

  const W = World.prototype;
  const over = (name, f) => {
    const was = W[name];
    W[name] = function (...a) { return f.call(this, (...b) => was.apply(this, b), ...a); };
  };
  const ours = w => w.set.id in SETS3;
  let heard3 = false;

  // Map chapter three's decision spots to the ink's bark keys (restore/leave/remake) without editing main.js
  const DECIDE_MAP = { belt: 'restore', bollard: 'leave', 'long-rope': 'remake' };
  over('remark', function (was, what, how, n) {
    if (ours(this) && how === 'try' && DECIDE_MAP[what]) what = DECIDE_MAP[what];
    return was(what, how, n);
  });

  // ---- entering a chapter three place ----
  over('go', function (was, ...a) {
    the3 = this;
    if (!heard3) { heard3 = true; listen3(this); }
    was(...a);
  });
  over('size', function (was) { fit3(this.set); was(); });
  over('enter_', function (was, id) {
    was(id);
    if (!ours(this)) return;
    const S = this.set, A = S.at;
    this.ambHere = false;
    this.watch3 = this.flatHand = this.palms = this.cabSwing = this.fingersFall = this.envTimer = this.humming = null;
    this.walks3 = {};
    const X = this.shown ||= {};
    if (id === 'crane-quay') {
      this.person('Noor', A.noor);
      if (X.cab) { X.visit2 = 1; X.shipNear = 0; } /* from the cab she comes down the ladder, on the other side from where she came in */
      if (X.visit2 && A.fromCab) {
        this.b.place(A.fromCab.x, A.fromCab.z, A.fromCab.face);
        this.b.face = A.fromCab.face;
        this.people.Noor.b.place(A.fromCab.noor, A.noor.z, Math.PI);
        this.people.Noor.b.face = Math.PI;
        this.cam = this.camAt();
      }
    } else if (id === 'crane-cab') {
      const N = this.person('Noor', A.noor);
      N.b.seatY = A.noor.y;
      N.b.chair = N.b.want.chair = 1;
      X.handsOff = 0;
      X.knocking = 0;
      X.cab = 1;
    }
  });

  // how big somebody is at a depth: the size grows evenly down the picture from its horizon (as chapter two's square does it)
  over('at', function (was, z) { const S = this.set; if (!ours(this)) return was(z); const V = this.view(), s = V.S * S.size(z), c = V.x(S.middle); return { S: s, x: x => c + (x - S.middle) * s, y: (y, w) => this.F - y * s + z * V.S * .28 + (w - z) * s * .28 }; });

  // the near view stands a little lower here: her hands go down on the near side of the belt, and they have to be in the picture
  over('aim', function (was, V) { const A = was(V); if (A && ours(this) && this.set.belt) A.y = Math.max(A.y - this.H * .075 * this.zk, this.H - (this.H - A.zy) * A.z); return A; });

  // Coat off during belt rounds on visit 1; coat off + barefoot from "Boots off, then." onward
  over('wearing', function (was) {
    const o = was();
    if (!ours(this)) return o;
    const X = this.shown || {}, B = this.bout;
    if (X.bare) { o.coat = 0; o.shoes = 0; return o; }
    if (B && B.data.kind === 'phrase3') { o.coat = 0; o.shoes = 1; return o; }
    if (this.set.id === 'crane-cab') { o.coat = 1; o.shoes = 1; return o; }
    o.coat = 1; o.shoes = 1;
    return o;
  });

  // ---- NPC walking in chapter three ----
  W.goes3 = function (n, to) {
    this.walks3 ||= {};
    if (!to) delete this.walks3[n];
    else this.walks3[n] = Object.assign(this.walks3[n] || { s: 0 }, { back: 0, then: null }, to);
  };
  function walkOn3(w, dt) {
    for (const n in w.walks3) {
      const o = w.walks3[n], P = w.people?.[n];
      if (!P) { delete w.walks3[n]; continue; }
      const b = P.b, dx = o.x - b.x, dz = o.z - b.z;
      const v = Math.abs(dx) < .04 ? 0 : clamp(dx * 2.8, -o.v, o.v);
      P.path = null;
      o.s += clamp(v - o.s, -5 * dt, 5 * dt);
      if (Math.sign(o.s) !== Math.sign(dx) && Math.abs(dx) < .04) o.s = 0;
      b.z += clamp(dz, -.8 * dt, .8 * dt);
      b.going = o.s;
      if (Math.abs(o.s) < .05) b.face = o.face ?? b.face;
      stride(w, b, dt, o.s, o.back);
      if (Math.abs(dx) < .05 && Math.abs(dz) < .04) {
        delete w.walks3[n];
        b.going = 0;
        o.then?.();
      }
    }
  }

  // ---- every frame ----
  const taken3 = w => w.bout?.owns?.() || !!w.watch3;
  over('update', function (was, dt) {
    const K = this.keys;
    this.dt3 = dt;
    if (ours(this) && taken3(this)) this.keys = {};
    try { was(dt); } finally { if (this.keys !== K) this.keys = K; }
  });
  over('zones', function (was, dt) { if (!this.finale && !this.watch3) was(dt); });
  over('dancing', function (was, dt) {
    was(dt);
    if (!ours(this)) return;
    const X = this.shown ||= {}, N = this.people?.Noor, S = this.set;
    if (S.unlit) { S.look = X.lightsOut ? S.unlit : S.lit; for (const T of S.things) Object.assign(this.state(T.id), { on: X.lightsOut ? 1 : 0, since: -9 }); } /* when the lamp is out, whoever is there and whatever stands in front of them are as dark as the rest */
    watch3On(this, dt);
    walkOn3(this, dt);

    if (this.flatHand) { this.flatHand.t += dt; if (this.flatHand.t > 2.6) this.flatHand = null; }
    if (this.palms) { this.palms.t += dt; if (this.palms.t > 3.2) this.palms = null; }
    if (this.cabSwing) this.cabSwing.t += dt;
    if (this.fingersFall) { this.fingersFall.t += dt; if (this.fingersFall.t > 7.8) this.fingersFall = null; }
    if (this.envTimer) { this.envTimer.t += dt; if (this.envTimer.t > 3.5) { this.envTimer = null; X.envGiven = 0; } }
    if (this.humming) { this.humming.t += dt; if (this.humming.t > 4.5) this.humming = null; }

    // Noor's gestures when not dancing or walking
    if (N && !N.gone && !N.b.clip3 && !this.walks3?.Noor && this.bout?.data.kind !== 'rope') {
      const nb = N.b;
      if (this.set.id === 'crane-cab') {
        nb.chair = nb.want.chair = 1;
        nb.face = Math.PI;
        if (X.knocking) {
          const k = (this.t * 2.5) % 3, tap = Math.max(0, Math.sin((k % 1) * Math.PI)) * .03;
          nb.hands = { r: { p: [.37, .77 + tap, .24], dir: [.9, .1, 0], palm: [0, -1, 0], curl: .8 }, l: null };
        } else if (X.handsOff) {
          nb.hands = { r: { p: [.18, .98, .22], dir: [.4, .5, .4], palm: [.2, -.8, 0], curl: .1 }, l: { p: [.18, .98, -.22], dir: [.4, .5, -.4], palm: [.2, -.8, 0], curl: .1 } };
        } else {
          // Holding the two crane levers: the far one in front of her, the near one beside her knee
          nb.hands = { r: { p: [.37, .74, .24], dir: [.9, -.1, 0], palm: [0, -1, 0], curl: .9 }, l: { p: [.15, .53, -.30], dir: [.7, -.6, 0], palm: [0, -1, 0], curl: .9 } };
        }
      } else if (this.flatHand) {
        nb.face = this.b.x >= nb.x ? 0 : Math.PI;
        nb.hands = { r: { p: [.44, 1.32, .12], dir: [1, .15, 0], palm: [1, 0, 0], curl: .05 }, l: null };
      } else if (this.palms) {
        nb.hands = { r: { p: [.30, 1.15, .14], dir: [.7, .4, -.2], palm: [-.5, .8, 0], curl: .08 }, l: { p: [.30, 1.15, -.14], dir: [.7, .4, .2], palm: [-.5, .8, 0], curl: .08 } };
      } else if (X.envGiven) {
        nb.face = this.b.x >= nb.x ? 0 : Math.PI;
        nb.hands = HOLD.offer;
        N.hold = 'noor-envelope';
      } else {
        N.hold = null;
        if (!this.bout?.postGrip) nb.hands = { l: null, r: null };
      }
    }

    // Apply chapter three clips to Berit and Noor
    for (const b of [this.b, ...(N ? [N.b] : [])]) {
      if (b.clip3?.own instanceof Phrase3 && this.bout !== b.clip3.own) b.clip3 = null;
      if (b.clip3?.own instanceof Rope && this.bout !== b.clip3.own) b.clip3 = null;
      if (b.clip3?.own instanceof Post && this.bout !== b.clip3.own) b.clip3 = null;
      wear3(this, b, dt);
    }

    // Apply post arm IK AFTER clips so hand meets wrist cleanly on counts 7..8 with zero frame lag
    const grip = (who, g) => {
      if (!g) return;
      let t = g.target;
      if (g.live) {
        t = g.live.joint('rWrist');
        if (g.save) g.save(t);
      } else if (g.aimLive) {
        const wr = g.aimLive.joint('rWrist');
        t = [t[0] + (wr[0] - t[0]) * g.k, t[1] + (wr[1] - t[1]) * g.k, t[2] + (wr[2] - t[2]) * g.k];
        if (g.save) g.save(wr);
      }
      reachPost(this, who, t, g);
    };
    if (this.bout?.postGrip && N && !N.gone) grip(N.b, this.bout.postGrip);
    if (this.bout?.beritPost) grip(this.b, this.bout.beritPost);
    if (this.watch3?.beritPost) grip(this.b, this.watch3.beritPost);
  });

  over('startBout', function (was, id, args, fn) {
    if (this.watch3) { endWatch3(this); }
    this.touching = null;
    return was(id, args, fn);
  });
  over('playDance', function (was, id, memory) {
    if (!begin3(this, id, memory)) was(id, memory);
  });

  // ---- camera framing ----
  over('near', function (was) {
    const v = this.bout?.view?.() || (this.watch3 && watch3View(this));
    if (v) return v;
    if (this.finale?.kind === 'watched3') return null;
    return was();
  });

  // ---- dynamic spots (e.g. # at: noor) ----
  over('bodySpot', function (was, id) {
    const s = was(id);
    if (s || !ours(this)) return s;
    if (id === 'noor') {
      const N = this.people?.Noor;
      if (!N || N.gone) return null;
      const side = this.b.x <= N.b.x ? -1 : 1;
      const x = clamp(N.b.x + side * .85, ...this.set.bounds);
      return { x, z: clamp(N.b.z + .15, ...this.set.z), face: x < N.b.x ? 0 : Math.PI, look: [N.b.x, N.b.gy + 1.45, N.b.z] };
    }
    return null;
  });

  // ---- drawing Noor painted + portrait details (jumper collar, hair claw grip, grey streak, hard hat) ----
  over('drawPerson', function (was, g, V, P) {
    if (!ours(this) || !PAINTED3.includes(P.name)) return was(g, V, P);
    const key = this.shown?.bare ? 'NoorBare' : 'Noor';
    const F = this.figs3 ||= {};
    F.Noor ||= new Drawn('Noor', PEOPLE3.Noor.person);
    this.figD = F.Noor;
    was(g, V, { ...P, name: key });
    const at = { x: P.b.x, y: P.b.gy, z: P.b.z };
    const pose = this.figD?.is ? this.figD.inDrawing(at) : P.b.pose;
    drawNoorDetails(this, g, V, P.b, pose, !this.shown?.helmetOff);
  });

  over('peopleAt', function (was, front, g, V, B) {
    was(front, g, V, B);
    if (!ours(this)) return;
    if (this.set.id === 'crane-quay') {
      front.push([-9, () => drawQuaySky(this, g, V)]);
      helmetOnCrate(this, front, g);
    }
    if (this.set.id === 'crane-cab') {
      front.push([-9, () => drawCabBox(this, g, V)]);
    }
    // Rope during mooring-rope
    if (B instanceof Rope && !B.over) {
      const pts = B.ropePoints();
      if (pts) {
        const d = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1], pts[1][2] - pts[0][2]);
        front.push([Math.max(this.b.z, this.people.Noor.b.z) + .05, () => drawRope(this, g, pts[0], pts[1], B.tautLean ? d : B.L, false)]);
      }
    }
    // Rope during mooring-down wind-in and spin-out (counts 13..14.2)
    if (B instanceof Phrase3 && B.data.wind && this.people?.Noor && (B.state === 'wind' || B.state === 'ready' || (B.running && B.c < 14.3))) {
      const nb = this.people.Noor.b, b = this.b;
      front.push([Math.max(b.z, nb.z) + .05, () => {
        const A = nb.joint('rHand'), pel = b.joint('pelvis');
        const out = B.running ? smooth(13.0, 14.2, B.c) : 0;
        const Bpt = [pel[0] + (A[0] - pel[0]) * out, pel[1] + .1, pel[2] + (A[2] - pel[2]) * out];
        const dl = Math.hypot(Bpt[0] - A[0], Bpt[1] - A[1], Bpt[2] - A[2]);
        drawRope(this, g, A, Bpt, dl + .08, false);
        // Coils around Berit's waist while wound in
        if (B.wind > .15 && out < .6) {
          const Vb = this.at(b.z), x = Vb.x(pel[0]), y = Vb.y(pel[1] + .08, pel[2]), u = Vb.S * .15;
          for (let i = 0; i < Math.ceil(B.wind * 3); i++) {
            line(g, [[x - u, y + (i - 1) * 4], [x + u, y + (i - 1) * 4 + 1]], { w: 3.4, color: '#e6d8b5', seed: 80 + i });
          }
        }
      }]);
    }
    // Rope during mooring-noor-remade
    if (this.watch3?.rope) {
      const R = this.watch3.rope;
      front.push([this.set.things.find(T => T.id === 'quay-bollard').front + .02, () => drawRope(this, g, R.A, R.B, R.len, R.slack)]); /* it comes off the near side of the bollard */
    }
  });

  // Cross on the belt before a phrase or post round starts
  over('floorMarks', function (was, g, V, B, D, pt) {
    was(g, V, B, D, pt);
    if ((B instanceof Phrase3 || B instanceof Post) && B.state === 'place' && !B.over) {
      const pos = B instanceof Post ? B.ps : B.startAt;
      const A = this.at(pos.z), x = A.x(pos.x), y = A.y(0, pos.z), u = A.S * .14;
      g.save();
      g.lineCap = 'butt';
      for (const [a, c] of [[-1, 1], [1, 1]]) {
        g.strokeStyle = '#d99866';
        g.lineWidth = u * .3;
        g.beginPath();
        g.moveTo(x - a * u, y - c * u * .5);
        g.lineTo(x + a * u, y + c * u * .5);
        g.stroke();
      }
      g.restore();
    }
  });

  // Envelope held by Noor on act: letter-over
  over('heldThing', function (was, g, V, b, pose, what, when) {
    if (what !== 'noor-envelope') return was(g, V, b, pose, what, when);
    if (!when) return;
    const h = b.joint('lHand', pose), x = V.x(h[0]), y = V.y(h[1], h[2]), u = V.S;
    const q = [[x - .03 * u, y - .08 * u], [x + .16 * u, y - .09 * u], [x + .17 * u, y + .06 * u], [x - .02 * u, y + .07 * u]];
    shape(g, q, '#dfd3b4', { straight: true });
    line(g, [...q, q[0]], { w: 1.3, seed: 28, straight: true });
  });

  // Overlay lettering: watched silent counts (mooring-noor-left), fingers-fall vignette, and soft hum note
  over('lettering', function (was, g, V, B) {
    was(g, V, B);
    if (!ours(this)) return;
    if (this.watch3?.D.draw) this.watch3.D.draw(this, this.watch3, g);
    if (this.fingersFall) drawFingersFall(this, g);
  });

  // Early-exit or early-thing remarks on space
  addEventListener('keydown', e => {
    if (e.key !== ' ' || e.repeat || !the3 || !ours(the3) || the3.bout || the3.finale || the3.watch3 || the3.nearest() || !Object.keys(the3.hot).length) return;
    const spots = the3.set.spots;
    const id = ['quay-end', 'crane-ladder', 'cab-hatch'].find(n => spots[n] && Math.abs(spots[n].x - the3.b.x) < .6)
      || (Object.keys(spots).find(n => Math.abs(spots[n].x - the3.b.x) < .45) && 'thing');
    if (id && the3.t - (the3.early3 || -9) > 2) {
      the3.early3 = the3.t;
      the3.remark(id, 'early');
    }
  }, true);
}
