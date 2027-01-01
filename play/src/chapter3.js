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
import { line, shape, clamp, lerp, smooth } from './draw.js';
import { armTo } from './body.js';
import { walk3, aside3, soft3, arms3, tilt3, holds3, begins3 } from './chapter3-move.js';
import { SETS3, CARDS3, fit3, drawQuaySky, drawCabBox, drawRope, drawTurns, sillFingers, SILL } from './chapter3-sets.js';
import { PEOPLE3, PAINTED3, drawNoorDetails } from './chapter3-people.js';
import { wear3, reachPost, FROM3 as FIRST3 } from './chapter3-clip.js';
import { Phrase3, PHRASES3, listen3, strip3 } from './chapter3-phrase.js';
import { Rope } from './chapter3-rope.js';
import { Post } from './chapter3-post.js';
import { Top3, HALF } from './chapter3-top.js';
import { heart, BY_HEART } from './heart.js';
import { joinBeside } from './beside.js';
import { offerAgain } from './again.js';
import { hatOff, hatOn, hatWait, hatHand, drawHat } from './chapter3-hat.js';
import { coatOff, coatOn, coatWait, coatGoes, coatEnds } from './chapter3-coat.js';
import { waitGlasses, tellGlasses, glasses3, drawGlasses } from './chapter3-binoculars.js';
import { Far, tellFar, waitFar, farbank3, farNoor, farCovers, drawFar, howFar } from './chapter3-farbank.js';
import { begin3, watch3On, watch3View, endWatch3 } from './chapter3-watched.js';
import { joinWalks, fromWalks, before3walks } from './chapter3-walks.js'; /* the dock road and the long quay: they put themselves into SETS3 */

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
  'noor-asks': ['noor_asks', 'crane-quay', { ...alone3, c03_stage: 'floor', c03_objects: 2, saw_eggcup: true, c03_saw_envelope: true, sure_mooring_noor: .6 }, () => {
    const S = (the3.shown ||= {});
    S.visit2 = 1; S.bare = 1; S.helmetOff = 1;
  }],
  'mooring-decision': ['mooring_decision', 'crane-quay', { ...alone3, c03_stage: 'post', c03_objects: 2, saw_eggcup: true, c03_saw_envelope: true, sure_mooring_noor: .9, envelope: 'taken' }, () => {
    const S = (the3.shown ||= {});
    S.visit2 = 1; S.bare = 1; S.helmetOff = 1;
  }],
  'far-bank': ['far_bank', 'crane-quay', { ...alone3, c03_stage: 'decide', c03_objects: 2, saw_eggcup: true, c03_saw_envelope: true, c03_saw_window: true, sure_mooring_noor: .9, envelope: 'taken', mooring_noor: 'restore' }, () => {
    const S = (the3.shown ||= {});
    S.visit2 = 1; S.bare = 1; S.helmetOff = 1;
  }],
};

Object.assign(FROM3, fromWalks(alone3, () => the3));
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
const showing3 = (id, memory, music) => ({ id, memory, at: 'crane-quay', /* the card lies on the long quay, on her way home */
  dress(w) { coatEnds(w); Object.assign(w.shown ||= {}, { lightsOut: 0, bare: 1, coatOff: 1 }); w.humming = null; w.walks3 = {}; w.people.Noor.gone = 0; w.dance3 = music; },
  stands(w) { const S = w.watch3; return [[w.people.Noor.b, S.stop || S.noorStand || begins3(w, FIRST3, S.noorPlace)], [w.b, S.berit]]; },
  end(w) { endWatch3(w); w.dance3 = null; w.walks3 = {}; } });
const SHOWINGS3 = { restore: showing3('mooring-noor-restored', .1, 'mooring-noor-certain'), leave: showing3('mooring-noor-left', 1, null), remake: showing3('mooring-noor-remade', .1, 'mooring-noor-remade') };
export function closing3(tale, sheet, again) {
  if (!THREE) return false;
  if (the3) the3.said = null;
  const { c, el } = sheet('close', '3. Mooring, her half');
  if (the3?.set.id !== 'long-quay') c.style.marginRight = '19%'; /* on the way home she is alone, and it is laid at the edge. Under the crane it was between the two of them: Berit stands at the edge that it is laid along in the other chapters */
  const way = tale.get('mooring_noor'), env = tale.get('envelope');
  el('p', '', {
    restore: 'Noor will dance it with Piet, let go of his wrist in front of everybody, and get up twice by herself.',
    leave: 'One person will stand with an arm held out for twenty-four counts, and nobody will come and take it.',
    remake: 'Noor will dance it on a rope tied to an iron bollard, and drop the rope on eight.',
  }[way] || '');
  if (env) el('p', '', { taken: 'Her letter to Piet is in your pocket.', left: 'She is writing Piet a shorter letter.' }[env] || '');
  c.append(eightPairs(3));
  el('p', 'last', 'This was the third chapter of eight. The rest is being made.');
  const b = el('button', '', 'Begin it again'); b.onclick = again; if (the3 && SHOWINGS3[way]) offerAgain(the3, c, b, SHOWINGS3[way]);
  const prev = el('button', '', 'Back to the second chapter'); prev.onclick = () => openCh('2'); prev.style.marginLeft = '8px';
  c.tabIndex = -1;
  c.focus({ preventScroll: true });
  return true;
}

// Inserted onto chapter two's closing card from main.js without modifying chapter2.js
const KEEP3 = ['heed_knee', 'heed_spine', 'heed_breath', 'heed_hands', 'heed_ear', 'laying_out', 'herring', 'letter', 'theory', 'asked', 'told', 'facing', 'saw_shirt', 'sure_laying_out', 'sure_herring'];
// The way in for players is shut while the chapter's pictures are stand-ins: no button on chapter two's closing card.
// ?chapter=3 and its ?from= still open it. Set SHUT3 to false when the pictures are in.
const SHUT3 = false;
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
  { const G = before3walks(l, w); if (G) return G; } /* a line said halfway along a walk */
  { const G = hatWait(l, w); if (G) return G; } /* she puts her hat down first: no slip, no cross and no dance while it is in her hand, however fast the player goes on */
  { const G = coatWait(l, w); if (G) return G; } /* and she her coat, and her boots */
  { const G = waitGlasses(w, l); if (G) return G; } /* what is seen in the binoculars, when they are at her eyes */
  { const G = waitFar(w, l); if (G) return G; } /* Noor has her binoculars back before the lamp goes off */
  const s = l.tags.scene, now = w.set.id;
  if (s === 'crane-quay' && l.tags.until && (now !== s || (took?.gated && w.b.x >= SETS3['crane-quay'].at.gate))) {
    if (now !== s) w.go(s);
    const gateX = SETS3['crane-quay'].at.gate;
    return { test: () => w.b.x < gateX, way: [gateX - 2, 1.3, w.set.z[1]], to: gateX - .4 };
  }
  return null;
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
  if (t.aim === 'Look at one more thing.' && tale.more /* the story goes straight on, and offers nothing more */) t.aim = 'none'; /* the second of the two things in the cab: there is no other to look at */
  tellGlasses(w, l); tellFar(w, l);
  if (t.scene === 'crane-quay' && !t.until) {
    // Second visit (ten o'clock, after cab): ship has gone
    S.visit2 = 1;
    S.shipNear = 0;
  }
  if (/Boots off, then/.test(l.text || '') && !S.bare) coatOff(w, 1); /* her coat, and then the boots of both: chapter3-coat.js */
  if (t.dance && t.music && t.music !== 'off') { w.dance3 = t.music; delete t.music; } else w.dance3 = null; /* its music begins when they are both in their places: gather() in chapter3-watched.js */
  if (/On eight her hand comes out of yours again/.test(l.text || '')) begin3(w, 'mooring-wrist-again', .1);
  if (w.watch3?.done && (t.learn || t.act && act !== 'coat-off' /* the picture stays as near as it is */ || t.scene || t.dance)) endWatch3(w);

  if (!S.shipNear) w.sound.make('ship-horn', { ready: true }); /* the horn and the hum are built during the first lines of talk, one at a line, and not as the horn begins */
  if (act === 'flat-hand') w.flatHand = { t: 0 };
  if (act === 'ship-horn') {
    const wait = Math.max(.3, 1.2 - (w.t - (w.off3 ?? -9))); /* a breath after the music stops */
    w.after_(wait, () => { S.shipNear = 1; S.shipAt = w.t; w.sound.make('ship-horn'); });
    if (N) w.after_(wait + .3, () => {
      const L = w.set.at.ladder;
      hatOn(w, () => w.goes3('Noor', { x: L.x, z: L.z, face: -1.5, v: 1.7, must: 1, then: () => { N.gone = 1; } })); /* she is going to work, so the hat goes on first. The crane's leg hides the foot of the ladder */
    });
  }
  if (act === 'box-swings') { w.cabSwing = { t: 0 }; S.handsOff = 1; }
  if (act === 'knuckles') S.knocking = 1;
  if (t.music === 'off') { S.knocking = 0; w.off3 = w.t; }
  if (act === 'fingers-fall') { w.said = null; w.fingersFall = { t: 0 }; }
  if (act === 'palms') w.palms = { t: 0 };
  if (act === 'helmet-off') hatOff(w); /* before she first dances, and again before she dances on the second visit. The line that begins the round or the dance waits until she has put it down (hatWait) */
  if (act === 'coat-off') coatOff(w); /* before she first dances. The round waits until she has laid it down (coatWait) */
  if (act === 'letter-over') {
    w.envTimer = { t: 0 }; if (N && !N.gone && Math.abs(N.b.x - w.b.x) > 1.12) w.goes3('Noor', { x: w.b.x + Math.sign(N.b.x - w.b.x) * 1, z: w.b.z, v: 1.2 });
  }
  if (act === 'lights-out') {
    // At eleven the lights go off; both pull boots back on and Berit puts her coat on before walking home on the wet quay
    w.cut(() => {
      S.lightsOut = 1;
      endWatch3(w);
      w.b.face = N && N.b.x < w.b.x ? Math.PI : 0; if (N && !N.gone) N.b.face = w.b.x >= N.b.x ? 0 : Math.PI; /* and they are where they were */
      coatOn(w); /* their boots; and her coat, from where it lies */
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

  Object.assign(OPEN, { chapter: '3. Mooring, her half', face: NOOR, other: { label: 'or go back to 2. Herring', go: () => openCh('2') }, more: [{ label: 'or go back to 1. Laying Out', go: () => openCh('1') }] });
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
    'mooring-noor': { hold: 'All eight threes at full speed.', press: 'All eight threes at full speed, pressing once to begin and end each hold.' },
    'mooring-top': { hold: 'Each part has the keys you learned it with.', press: 'Each part has the keys you learned it with.' },
    'far-bank': howFar(() => the3),
    'mooring-post': { hold: 'Press space to put your arm out. Hold space on 7: your hand closes.', press: 'Press space to put your arm out. Press space on 7: your hand closes.' },
  });

  Object.assign(KINDS, { phrase3: Phrase3, rope: Rope, post: Post, far: Far, top: Top3, heart: heart(Top3) });
  for (const k in PHRASES3) BOUTS[k] = { kind: 'phrase3', as: 'phrase', ...PHRASES3[k] };
  BOUTS['mooring-top'] = { kind: 'top' };
  BOUTS['mooring-noor-heart'] = { kind: 'heart', parts: HALF, music: 'heart-mooring-noor' }; BOUTS['mooring-top-heart'] = { kind: 'heart' }; HOW['mooring-noor-heart'] = HOW['mooring-top-heart'] = BY_HEART;
  BOUTS['mooring-rope'] = { kind: 'rope' };
  BOUTS['far-bank'] = { kind: 'far' };
  BOUTS['mooring-post'] = { kind: 'post', cue: 'learn-mooring-noor' };

  const W = World.prototype;
  const over = (name, f) => {
    const was = W[name];
    W[name] = function (...a) { return f.call(this, (...b) => was.apply(this, b), ...a); };
  };
  const ours = w => w.set.id in SETS3;
  let heard3 = false;

  // Map chapter three's decision spots to the ink's bark keys (restore/leave/remake) without editing main.js
  const DECIDE_MAP = { belt: 'restore', 'empty-belt': 'leave', 'long-rope': 'remake' };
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
    this.dance3 = this.watch3 = this.flatHand = this.palms = this.cabSwing = this.fingersFall = this.envTimer = this.humming = null;
    coatEnds(this); this.walks3 = {}; this.hat3 = null; this.eyes = this.hooking = this.inHand3 = 0;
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
      X.cab = 1; X.coatOff = 0; X.helmetOff = 0; /* she is at work */
    }
  });

  // how big somebody is at a depth: the size grows evenly down the picture from its horizon (as chapter two's square does it)
  over('at', function (was, z) { const S = this.set; if (!ours(this)) return was(z); const V = this.view(), s = V.S * S.size(z), c = V.x(S.middle); return { S: s, x: x => c + (x - S.middle) * s, y: (y, w) => this.F - y * s + z * V.S * .28 + (w - z) * s * .28 }; });

  // the near view stands a little lower here: her hands go down on the near side of the belt, and they have to be in the picture
  over('aim', function (was, V) { const A = was(V); if (A && ours(this) && this.set.belt) A.y = Math.max(A.y - this.H * .075 * this.zk, this.H - (this.H - A.zy) * A.z); if (A && this.set.panes && this.fingersFall) { this.sillK = Math.min(1, (this.sillK || 0) + (this.dt3 || .016) * 1.2); const k = smooth(0, 1, this.sillK), want = this.H * .56 - (V.y(SILL.y, 0) - A.zy) * A.z; A.y = lerp(A.y, clamp(want, this.H - (this.H - A.zy) * A.z, A.zy * A.z), k); } else this.sillK = 0; /* up to her hand on the sill */ return A; });

  // Coat off during belt rounds on visit 1; coat off + barefoot from "Boots off, then." onward
  over('wearing', function (was) {
    const o = was();
    if (!ours(this)) return o;
    const X = this.shown || {};
    if (X.bare) { o.coat = 0; o.shoes = 0; return o; }
    o.coat = X.coatOff ? 0 : 1; /* off before the first round on the belt, by her own hand, and on again for the ladder */ o.shoes = 1;
    return o;
  });

  // ---- NPC walking in chapter three ----
  W.goes3 = function (n, to) {
    this.walks3 ||= {};
    if (this.walks3[n]?.must && !to?.must) return; /* she finishes it, whoever asks: a dance that began while she was carrying her hat stopped her on the way, and she kept it in her hand from then on */
    if (!to) delete this.walks3[n];
    else this.walks3[n] = Object.assign(this.walks3[n] || { s: 0 }, { back: 0, then: null }, to);
  };
  // in a deep place an arrow takes her along it, and gradually back to the line that she walks on, or to the mark that she is walking to
  if (!W.toward) W.toward = function (kx, v) { const B = this.bout, z = B?.stand?.z ?? this.set.box?.[3]; if (!ours(this) || z == null) return { x: kx * v, z: 0 }; return { x: kx * v, z: clamp((z - this.b.z) * 1.4, -.5, .5) }; };

  // ---- every frame ----
  const taken3 = w => w.bout?.owns?.() || !!w.watch3 || !!w.coat3; /* and for the two seconds that her coat takes her */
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
    coatGoes(this); watch3On(this, dt);
    if (!this.shown?.far) aside3(this); walk3(this, dt); glasses3(this); farbank3(this, dt);

    if (this.flatHand) { this.flatHand.t += dt; if (this.flatHand.t > 2.6) this.flatHand = null; }
    if (this.palms) { this.palms.t += dt; if (this.palms.t > 3.2) this.palms = null; }
    if (this.cabSwing) this.cabSwing.t += dt;
    if (this.fingersFall) { this.fingersFall.t += dt; if (this.fingersFall.t > SILL.len) this.fingersFall = null; }
    const E = this.envTimer; if (E && !this.walks3?.Noor) { E.t += dt; if (E.t > 3.3) this.envTimer = null; }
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
        } else if (X.handsOff && this.cabSwing?.t < 12) {
          nb.hands = { r: { p: [.36, .87, .24], dir: [.9, .05, 0], palm: [0, -1, 0], curl: .25 }, l: { p: [.17, .67, -.30], dir: [.75, -.45, 0], palm: [0, -1, 0], curl: .25 } }; /* off the levers and held a hand's breadth over them, open, while the box swings; when it has stopped she takes them again. They were up beside her head, palms out, and stayed there for the whole talk (the developer, 31 December: "I don't know why her hand is just up in the air like that") */
        } else {
          // Holding the two crane levers: the far one in front of her, the near one beside her knee
          nb.hands = { r: { p: [.37, .74, .24], dir: [.9, -.1, 0], palm: [0, -1, 0], curl: .9 }, l: { p: [.15, .53, -.30], dir: [.7, -.6, 0], palm: [0, -1, 0], curl: .9 } };
        }
      } else if (this.flatHand) {
        nb.face = this.b.x >= nb.x ? 0 : Math.PI;
        nb.hands = { r: { p: [.44, 1.32, .12], dir: [1, .15, 0], palm: [1, 0, 0], curl: .05 }, l: null };
      } else if (this.palms) {
        nb.hands = { r: { p: [.30, 1.15, .14], dir: [.7, .4, -.2], palm: [-.5, .8, 0], curl: .08 }, l: { p: [.30, 1.15, -.14], dir: [.7, .4, .2], palm: [-.5, .8, 0], curl: .08 } };
      } else if (E) {
        nb.face = this.b.x >= nb.x ? 0 : Math.PI;
        nb.hands = E.t < 2 ? HOLD.offer : { l: null, r: null };
        N.hold = E.t < 1.7 ? 'noor-envelope' : null;
      } else if (farNoor(this, N)) { /* she has her binoculars out: chapter3-farbank.js */
      } else {
        N.hold = null;
        if (!this.bout?.postGrip) nb.hands = { l: null, r: null };
      }
    }

    // Apply chapter three clips to Berit and Noor
    for (const b of [this.b, ...(N ? [N.b] : [])]) {
      if ([Phrase3, Rope, Post, Top3].some(K => b.clip3?.own instanceof K) && this.bout !== b.clip3.own) b.clip3 = null;
      wear3(this, b, dt);
    }
    { const R = this.watch3?.rope; if (R && R.f != null && !R.gone && N && !N.gone) { const h = N.b.joint('rHand'); R.h = [h[0], h[1], h[2]]; } } /* the remake's rope end is taken from her hand as the dance has just put it. Taken in watch3On, before the dance was worn, it was where her hand hangs when she stands: 40 to 80 cm from the hand that was dancing */

    // What the hands and the backs do comes after the walking and the dancing have made the bodies: a hand meets a wrist or a rope with no frame of delay
    const B = this.bout, nb = N && !N.gone ? N.b : null;
    const reach = (w, who, g) => {
      let t = g.target;
      if (g.live) { t = g.live.joint('rWrist'); g.save?.(t); }
      else if (g.aimLive) { const wr = g.aimLive.joint('rWrist'); t = [0, 1, 2].map(i => lerp(t[i], wr[i], g.k)); g.save?.(wr); }
      reachPost(w, who, t, g);
    };
    const wound = this.wound = B instanceof Phrase3 && B.data.wind && nb && B.came && (B.state !== 'place' || B.near) && !(B.over && B.c > 17) ? B : null;
    if (wound) this.ropeAt = holds3(this, nb, -1, 1.04, .32);
    if (B instanceof Rope) B.pose();
    if (nb) { const g = hatHand(this, N, dt) || B?.postGrip, to = g?.lean || 0; nb.lean3 = lerp(nb.lean3 || 0, to, 1 - Math.exp(-8 * dt)); tilt3(this, nb, nb.lean3); if (!wound && !(B instanceof Rope)) arms3(this, nb, g, dt, reach); } /* she takes the weight */
    let hers = B?.beritPost || this.watch3?.beritPost;
    if (E && E.t > 1 && E.t < 2.6 && nb) { const h = nb.joint('lHand'), far = smooth(1.8, 2.5, E.t); hers = { target: [lerp(h[0], this.b.x + Math.sign(h[0] - this.b.x) * .3, far), lerp(h[1], .95, far), lerp(h[2], this.b.z + .1, far)], closed: E.t > 1.6, recoil: 0 }; }
    if (this.fingersFall) { const s = sillFingers(this.fingersFall.t); hers = { sill: s }; }
    arms3(this, this.b, hers, dt, (w, b, g) => {
      if (!g.sill) return reach(w, b, g); const s = g.sill, K = b.scale || 1; armTo(b.pose, this.m.i, 'l', -1, s.at.map((v, i) => (v - s.dir[i] * .0) * 1000), [-.2, -1, .5], s.dir, s.palm, K); b.fing = [s.fing.slice(), b.fing[1]]; b.stir = true;
    });
    soft3(this, this.b, dt); if (nb) soft3(this, nb, dt);
  });

  over('startBout', function (was, id, args, fn) {
    if (this.watch3) { endWatch3(this); }
    this.touching = null; const X = this.shown ||= {}, coat = ours(this) && BOUTS[id]?.kind === 'phrase3' && !X.bare && !X.coatOff, r = was(id, args, fn);
    if (coat) this.cut(() => { X.coatOff = 1; }, .35); /* a round begun without the line before it: coatWait has seen to it otherwise */
    return r;
  });
  over('playDance', function (was, id, memory) {
    if (!begin3(this, id, memory, this.dance3)) was(id, memory);
  });

  // ---- camera framing ----
  over('near', function (was) {
    const v = this.bout?.view?.() || (this.watch3 && watch3View(this));
    if (v) return v;
    if (this.hat3 && this.hat3.do !== 'go' && !this.shown?.shipNear && this.people?.Noor) return this.hold_([[this.b, .6, .6], [this.people.Noor.b, .9, .9]], .36); /* her hat comes off in the picture, wherever Berit walks meanwhile */
    if (this.coat3 && this.people?.Noor) return this.hold_([[this.b, .7, .7], [this.people.Noor.b, .5, .5]], .42); /* and her coat */
    if (this.finale?.kind === 'watched3') return null;
    if (this.set.panes) { const [PX] = this.set.pixel, N = this.people?.Noor, z = this.set.box[3]; if (this.fingersFall) return this.hold_([[{ x: SILL.x, z }, .55, .62]], 1.5); if (N && (this.cabSwing?.t < 11 || this.shown?.knocking)) return this.hold_([[{ x: PX(640), z }, .5, 0], [N.b, .5, .45], [this.b, .35, .35]], .95); } /* her fingers on the sill; and Noor with the glass floor in front of her, when it is the box or her knuckles that are spoken of */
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
    const pose = P.b.drawn3 = this.figD?.is ? this.figD.inDrawing(at) : P.b.pose;
    drawNoorDetails(this, g, V, P.b, pose, !this.shown?.helmetOff && !this.hat3?.held);
  });

  over('peopleAt', function (was, front, g, V, B) {
    was(front, g, V, B);
    if (!ours(this)) return;
    if (this.set.id === 'crane-quay') {
      front.push([-9, () => drawQuaySky(this, g, V)]);
      drawHat(this, front, g);
    }
    if (this.set.id === 'crane-cab') {
      front.push([-9, () => drawCabBox(this, g, V)]);
    }
    const rope = (z, A, b, len) => front.push([z, () => (this.laid?.rope || drawRope)(this, g, A, b, len)]), N = this.people?.Noor;
    if (B instanceof Rope) { const p = B.ropePoints(); if (p) { const d = Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1], p[1][2] - p[0][2]); rope(Math.max(this.b.z, N.b.z) + .05, p[0], p[1], B.tautLean && !B.over ? d : Math.max(d + .01, B.L - .5)); } } /* half a metre of it is in their hands */
    // the rope she winds herself into, and spins out of
    const Q = this.wound; if (Q && this.ropeAt) {
      const b = this.b, p = b.joint('pelvis'), A = this.ropeAt, up = Q.state === 'place' ? 0 : smooth(0, .05, Q.wind), out = Q.running || Q.over ? smooth(13, 14.4, Q.c) : 0, fall = Q.running || Q.over ? smooth(14, 15.2, Q.c) : 0, side = Math.sign(A[0] - p[0]);
      if (!out || !Q.tied) Q.tied = [p[0] + side * .1, lerp(.03, p[1] + .07, up), p[2] + .06]; const T = Q.tied, F = [A[0] + side * -.55, .03, A[2] + .2], e = [lerp(T[0], F[0], out), lerp(T[1], F[1], fall), lerp(T[2], F[2], out)], d = Math.hypot(e[0] - A[0], e[1] - A[1], e[2] - A[2]);
      rope(Math.max(b.z, N.b.z) + .05, A, e, d + lerp(.5, .1, Q.wind * (1 - fall)));
      if (Q.wind > .02 && out < .75) front.push([b.z + .06, () => (this.laid?.turns || drawTurns)(this, g, b, Q.wind * 3 * (1 - out / .75))]);
    }
    // the rope in the last picture: it goes on from the loose end of the painted coil, is paid out as she goes, and lies where it falls when she lets go of it
    const R = this.watch3?.rope; if (R?.h) {
      const C = this.set.at.ropeEnd, A = [C.x, .04, C.z], y = Math.max(.03, R.h[1] - 4.9 * (R.gone || 0) ** 2), e = [R.h[0], y, R.h[2]], d = Math.hypot(e[0] - A[0], e[1] - A[1], e[2] - A[2]); if (!R.gone) R.len = Math.max(R.len || 0, d * 1.03 + .1); rope(R.gone ? Math.min(this.b.z, N.b.z) - .4 : N.b.z + .05, A, e, Math.max(R.len, d + .02));
    }
    // the envelope, once it is Berit's
    if (this.envTimer?.t >= 1.7 && this.envTimer.t < 2.9) { const h = this.b.joint('rHand'), A = this.at(h[2]); front.push([this.b.z + .1, () => envelope3(g, A.x(h[0]), A.y(h[1], h[2]), A.S)]); }
  });

  // Cross on the belt before a phrase or post round starts
  const envelope3 = (g, x, y, u) => { const q = [[x - .08 * u, y - .07 * u], [x + .1 * u, y - .08 * u], [x + .11 * u, y + .05 * u], [x - .07 * u, y + .06 * u]]; shape(g, q, '#dfd3b4', { straight: true }); line(g, [...q, q[0]], { w: 1.3, seed: 28, straight: true }); };
  over('floorMarks', function (was, g, V, B, D, pt) {
    was(g, V, B, D, pt);
    if ((B instanceof Phrase3 || B instanceof Post || B instanceof Top3) && B.state === 'place' && !B.over) {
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
    if (what === 'binoculars') return drawGlasses(this, g, V, b, pose, when);
    if (what !== 'noor-envelope') return was(g, V, b, pose, what, when);
    if (!when) return;
    const h = b.joint('lHand', pose), x = V.x(h[0]), y = V.y(h[1], h[2]), u = V.S;
    const q = [[x - .03 * u, y - .08 * u], [x + .16 * u, y - .09 * u], [x + .17 * u, y + .06 * u], [x - .02 * u, y + .07 * u]];
    shape(g, q, '#dfd3b4', { straight: true });
    line(g, [...q, q[0]], { w: 1.3, seed: 28, straight: true });
  });

  // Overlay lettering: watched silent counts (mooring-noor-left), fingers-fall vignette, and soft hum note
  over('render', function (was) { const all = farCovers(this) && !(this.modelled && !this.modelled.prepared), g = this.g; if (all) this.draws++; else was(); if (this.far3?.v > 0) { g.setTransform(this.d, 0, 0, this.d, 0, 0); drawFar(this, g); } }); /* through the binoculars nobody is drawn */
  over('lettering', function (was, g, V, B) {
    was(g, V, B);
    if (!ours(this)) return;
    if (this.watch3?.D.draw) this.watch3.D.draw(this, this.watch3, g);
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
  joinWalks(W);
  joinBeside(W); /* last, so that the picture is raised from where this chapter has it */
}
