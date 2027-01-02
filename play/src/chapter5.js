// Chapter five, Ebb, on the same engine and in the manner of chapter3.js: its own save, ?chapter=5, and ?from= hospital-street | hall | corridor | room | held | night-floor | talk | six | asks | ebb-decision | lifts-again.
// The story is story/chapter5.ink. What is danced and how is in design/chapter5/plan.md. The files: chapter5-clip (the tracked passage), -air (the breath and the other sounds), -phrase (the rounds and their slip), -bed (the two rounds without a dance), -top (from the top), -watched, -move, -people, -sets.
// It touches nothing while another chapter is open. TO LET PLAYERS IN set SHUT5 to false: there is then a button for it on chapter four's closing card
import { World } from './world.js';
import { SETS, CARDS } from './sets.js';
import { rooms } from './rooms.js';
import { BOUTS, KINDS } from './bout.js';
import { OTHERS } from './company.js';
import { Drawn } from './drawn.js';
import { HOLD } from './handling.js';
import { HOW, OPEN, PLACES } from './how.js';
import { saveAs } from './saved.js';
import { eightPairs } from './front.js';
import { line, shape, clamp, lerp, smooth } from './draw.js';
import { arms3 } from './chapter3-move.js';
import { armTo, PALM, SHUT } from './body.js';
import { ENDINGS5, CLOSE5, AIM5 } from './chapter5-words.js';
import SUNNIVA from '../art/front/sunniva.webp'; /* the first page of this chapter is hers */
import { SETS5, CARDS5, fit5, liftHall, ward, midwives, morning, hole, doorway, below, drawLift, drawDoor, wardOut, redLamp, pool, drawBed, inesHead, wheelchair, BED } from './chapter5-sets.js';
import { PEOPLE5, PORTERS5, details5 } from './chapter5-people.js';
import { flat } from './chapter2-people.js';
import { wear5, breathe5, begins5 } from './chapter5-clip.js';
import { Phrase5, PHRASES5, strip5 as slip5, fits5, breathAt } from './chapter5-phrase.js';
import { Bed5, Held5, BEDS5 } from './chapter5-bed.js';
import { Top5, TopHeart5 } from './chapter5-top.js';
import { listen3 } from './chapter3-phrase.js';
import { BY_HEART } from './heart.js';
import { joinBeside } from './beside.js';
import { offerAgain } from './again.js';
import { waits } from './walks.js';
import { joinWalk5 } from './chapter5-walk.js'; /* the street outside the hospital */
import { walk5, go5, soft5, step5, at5 } from './chapter5-move.js';
import { begin5, goesOn, watch5On, watch5View, endWatch5, letsGo, LETS, WATCHED5 } from './chapter5-watched.js';
import { sound5, stale, breathOf } from './chapter5-air.js';

const Q = new URLSearchParams(location.search), KEY5 = 'marking-play-5-1', OPENED = 'marking-chapter', CARRY5 = 'marking-carry-5', BEGUN5 = 'marking-begun-5'; /* BEGUN5: what had been carried over when the saved game was begun */
// The way in is shut to players. Set it to false, and nothing else in this file: chapter four's card goes on to this one, the first page of every chapter offers it, its own card goes back to chapter four, it is taken up again where it was left, and which.js gives it the modelled figure
export const SHUT5 = false;
// what goes on from chapter four: everything that was decided, heard and seen so far, for this chapter and for those after it. Kept from chapter four's closing card, and read when this one is opened from there, and not by ?chapter=5
const KEEP5 = ['heed_knee', 'heed_spine', 'heed_breath', 'heed_hands', 'heed_ear', 'laying_out', 'herring', 'mooring_noor', 'mooring_piet', 'letter', 'envelope', 'theory', 'asked', 'told', 'facing', 'report_early', 'saw_shirt', 'saw_eggcup', 'sure_laying_out', 'sure_herring', 'sure_mooring_noor', 'sure_mooring_piet'];
const shelf = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* private window */ } } };
const alone5 = { laying_out: 'restore', herring: 'restore', letter: 'taken', mooring_noor: 'restore', envelope: 'taken', mooring_piet: 'restore', report_early: true, theory: 'knee' };
let the5 = null; const was5 = o => () => { the5.shown = { ...the5.shown, ...o }; }, late = { ...alone5, c05_objects: 2, c05_tin: true, saw_wall: true };
export const FROM5 = {
  'hospital-street': ['hospital_street', 'blank', alone5],
  hall: ['lift_hall', 'blank', alone5],
  corridor: ['maternity', 'lift-hall', alone5],
  room: ['midwives_room', 'maternity-corridor', { ...alone5, c05_stage: 'bed' }],
  held: ['midwives_room.back_again', 'midwives-room', { ...late, c05_stage: 'things' }, was5({ room: 'back' })],
  'night-floor': ['corridor', 'midwives-room', { ...late, c05_stage: 'learn' }],
  talk: ['corridor', 'midwives-room', { ...late, c05_stage: 'learn', sure_ebb: .7 }],
  six: ['six', 'maternity-corridor', { ...late, c05_stage: 'talk', sure_ebb: .7, theory: 'count' }],
  asks: ['sunniva_asks', 'lift-hall', { ...late, c05_stage: 'six', sure_ebb: .9, theory: 'count', ebb_backs: 'ring' }, was5({ hall: 'six', stood: 1 })],
  'ebb-decision': ['odile', 'lift-hall', { ...late, c05_stage: 'asks', sure_ebb: .9, theory: 'count', ebb_backs: 'ring' }, was5({ hall: 'six', stood: 1 })],
  'lifts-again': ['ten_o_clock', 'lift-hall', { ...late, c05_stage: 'decide', sure_ebb: .9, theory: 'count', ebb_backs: 'ring', ebb: 'restore' }, was5({ hall: 'six', stood: 1 })],
};
const test = Q.get('test'), asked = Q.get('chapter'), ch = Q.get('ch');
export const FIVE = !test && !!window.MARKING_STORY_5 && (asked === '5' || Q.get('from') in FROM5 || !SHUT5 && !asked && !Q.get('from') && (ch === '5' || !ch && shelf.get(OPENED) === '5'));
const openCh = (n, keep) => { const u = new URL(location.href); for (const k of ['from', 'as', 'chapter', 'ch']) u.searchParams.delete(k); u.searchParams.set('ch', n); shelf.set(OPENED, n === '1' ? null : n); if (n === '5' && !keep) shelf.set(KEY5, null); location.replace(u); }, first = () => openCh('1');
if (!SHUT5 && !FIVE && window.MARKING_STORY_5 && !test) (OPEN.more ||= []).push({ label: 'or go to 5. Ebb', go: () => openCh('5', true) });

// ---- the closing card ----
const showing = (id, memory, music) => ({ id, memory,
  dress(w) { endWatch5(w); for (const b of [w.b, ...Object.values(w.people || {}).map(P => P.b)]) { b.clip5 = b.clip5Was = b.clip5Fade = null; b.clip5Cut = true; if (b.soft3) b.soft3.cut = null; } w.walks5 = {}; Object.assign(w.shown ||= {}, { hall: 'six' }); w.dance5 = music; const o = w.lifts5; if (o) for (const L of o) L.want = L.open = 0; for (const n of ['Sunniva', ...PORTERS5]) if (w.people[n]) { w.people[n].gone = 0; w.people[n].in5 = null; } backs(w, w.shown.backs || 'ring'); },
  stands(w) { const S = w.watch5, L = Object.entries(S.on).map(([n, s]) => [n === 'Berit' ? w.b : w.people[n].b, s]); for (const [n, s] of Object.entries(w.backs5?.spots || {})) L.push([w.people[n].b, s]); if (!S.on.Berit) L.push([w.b, w.set.at.watch]); return L; },
  end(w) { endWatch5(w); w.kept5 = 1; w.dance5 = null; w.walks5 = {}; w.backs5 = null; for (const P of Object.values(w.people)) P.b.air5 = null; } });
const SHOWINGS = { restore: showing('ebb-restored', .1, 'ebb-certain'), leave: showing('ebb-left', 1, null), remake: showing('ebb-remade', .1, 'ebb-remade') };
export function closing5(tale, sheet, again) {
  if (!FIVE) return false; if (the5) the5.said = null; const { c, el } = sheet('close', '5. Ebb'), way = tale.get('ebb'); el('p', '', ENDINGS5[way] || ''); el('p', '', CLOSE5.knee); c.append(eightPairs(5)); el('p', 'last', CLOSE5.last);
  const b = el('button', '', 'Begin it again'); b.onclick = again; if (the5?.set === liftHall && SHOWINGS[way]) offerAgain(the5, c, b, SHOWINGS[way]); const f = el('button', '', SHUT5 ? 'Back to the first chapter' : 'Back to the fourth chapter'); f.onclick = () => openCh(SHUT5 ? '1' : '4'); f.style.marginLeft = '8px'; c.tabIndex = -1; c.focus({ preventScroll: true }); return true;
}
export function onward5(tale) { // a button on chapter four's closing card
  if (tale && window.MARKING_STORY_5) { const v = {}; for (const k of KEEP5) { const x = tale.get(k); if (x != null) v[k] = x; } shelf.set(CARRY5, JSON.stringify(v)); }
  const card = document.getElementById('close'); if (SHUT5 || !window.MARKING_STORY_5 || !card) return; const b = document.createElement('button'), last = card.querySelector('.last'); b.textContent = 'Go on to the fifth chapter'; b.style.marginRight = '8px'; b.onclick = () => openCh('5', shelf.get(BEGUN5) === shelf.get(CARRY5)); /* taken up where it was left. Begun again only when chapter four has been danced again since, and what it ended with is no longer what this chapter was begun with */ if (last) last.textContent = last.textContent.replace(' The rest is being made.', ''); card.insertBefore(b, card.querySelector('button'));
}

const OUT5 = /^Sunniva gets out of the lift/, WALL5 = /puts her hand flat on the wall/, GOES5 = /^She breathes, and a moment later so do you/; /* what is seen at the moment that it is said, and not before or after */
// ---- before a line is said: which of its two visits a place is having, and what a line waits for ----
export function before5(l, w, took) {
  if (!FIVE) return null; const t = l.tags, X = w.shown ||= {}; if (took && t.act === 'lift-shuts') X.lift = 1; /* she is still in it while that is said */ if (took && t.act === 'porters-stairs') X.stairs = 0; if (took && OUT5.test(l.text || '')) X.down = 0; /* and she has not got out yet */ if (took && t.act === 'lift-for-odile') X.lifted = 0; if (took && t.act === 'lift-goes') { X.lifted = 1; X.odileGone = 0; } /* and the other lift: she is wheeled in while the one is said, and is still in it while the other is */ if (took && !t.scene && w.again5 && w.shownWas !== w.shown && w.set.id in SETS5) w.again5(1); /* a page opened again: everybody is where they were before the line is taken up, or a round would begin without its bed or its porters */ if (t.scene === 'lift-hall') X.hall = t.act === 'lift-opens' ? 'night' : 'six'; if (t.scene === 'maternity-corridor') { X.ward = t.auto ? 'one' : 'three'; X.bare = X.ward === 'three' ? 1 : 0; if (!took) X.sat = X.tin = 0; } if (t.scene === 'midwives-room') { X.room = 'in'; if (!took) X.risen = X.lying = X.out = X.wall = 0; }
  if (t.by) { const G = waits(l, w); if (G) return G; }
  const S = w.people?.Sunniva, t0 = w.t, hold = (most, test) => ({ quiet: 1, test: () => w.t - t0 > most || test() });
  if (OUT5.test(l.text || '') && S?.gone) { if (took) ringed(w); comesIn(w); return hold(5, () => w.lifts5[0].open >= 1 && !PORTERS5.some(n => w.walks5[n]) && inView(w, S.b)); } /* the lift comes and opens with her in it, and she steps out of it when that is said: tell5() */
  if (/^I.m off shift, and/.test(l.text || '') && S && !S.gone && w.walks5.Sunniva && !took) return hold(7, () => !w.walks5.Sunniva && inView(w, S.b)); /* she comes to Berit first, and asks it there */
  if (WALL5.test(l.text || '') && S && !w.palm5) { toWall(w); return hold(9, () => w.palm5?.t > .3 && inView(w, S.b)); } /* her hand is on the wall when that is said */
  if (GOES5.test(l.text || '') && w.watch5?.id === 'ebb-remade' && !w.watch5.done) { const R = w.watch5; return hold(24, () => w.watch5 !== R || R.done || R.hands === 'air'); } /* said at the moment she goes, with Sunniva's hands where her back was */
  if (t.act === 'porters-stairs' && S && !S.gone) { toDoor(w); const D = w.set.at.door; return hold(8, () => !w.walks5.Sunniva && Math.hypot(S.b.x - D.x, S.b.z - D.z) < .1 && S.b.handW.r > .8 && Math.abs(Math.sin((S.b.heading - S.b.face) / 2)) < .1 && !PORTERS5.some(n => { const q = w.people[n]; return q && !q.gone && q.b.x < D.x + 1.3; }) && inView(w, S.b)); } /* she is at the door and has hold of it */
  if (/^Well, don.t look at me/.test(l.text || '') && S && !X.by) { X.by = 1; w.who5 = w.last5 = 'Sunniva'; w.goes5('Sunniva', { ...w.set.at.asks, v: 1.3 }); return hold(3, () => !w.walks5.Sunniva && inView(w, S.b)); } /* she comes nearer first: this is asked of the two of them */
  if (/^You.re holding yourself up/.test(l.text || '') && S && !w.lies5) { lies(w); return hold(8, () => w.lies5?.k >= 1 && S.on5); } /* when she is down, and Sunniva sits by her */
 /* Odile can't come to her: where a dance has left her at the other end of the hall, she goes over before she speaks to her, and the player walks her */
  const still = b => { let was = -1e9, t = w.t; return () => { const x = onPage(w, b); if (Math.abs(x - was) > .6) t = w.t; was = x; return w.t - t > .1; }; }; /* the picture has come to rest: what is said is put beside whoever says it once, where they are then */
  if (t.act === 'odile-speaks' && w.people?.Odile && w.chair5 && !w.bout) { X.odile = 1; w.who5 = 'Odile'; w.look5 = w.chair5.x - w.b.x > 2.7; const O = w.people.Odile.b, rests = still(O), hid = () => PORTERS5.some(n => before_(w, n)); if (hid()) toLine(w); return hold(4.5, () => rests() && inView(w, O, .8) && !hid()); } /* she hasn't been looked at before this: the picture goes to her first, with room beside her as there is for all that she says after it. When Berit is too far off for both of them to be in it, it is hers alone until Berit speaks (look5) */ else if (l.who === 'Berit') w.look5 = 0;
  if (/Why is it under my chin/.test(l.text || '') && S && w.lies5 && (w.walks5.Sunniva || w.palm5 || w.wall5)) { const rests = still(S.b); return hold(9, () => rests() && !w.walks5.Sunniva && inView(w, S.b)); } /* when she is at the wall */
  if (/^Did you use my note/.test(l.text || '') && (w.walks5.Oskar || w.wheel5 && w.wheel5.t < WHEEL)) return hold(14, () => !w.walks5.Oskar && (!w.wheel5 || w.wheel5.t >= WHEEL)); /* to take hold of her chair Oskar has to stand between her and us: she speaks when she has been turned round and is in the lift, with him behind her */
  if (l.who === 'Berit' && w.watch5?.lets < LETS) return hold(LETS + .5, () => !(w.watch5?.lets < LETS)); /* Sunniva has let go of her breath, and stands again before she is answered */
  if (/^It was a pity that you/.test(l.text || '') && w.chair5) w.who5 = 'Odile'; /* it is said to her: the picture goes to the two of them, and is not left with Sunniva who spoke last */
  const C = w.chair5, far = (/^Odile\?$/.test(l.text || '') || /^It was a pity that you/.test(l.text || '')) && C && !w.shown.odileGone && C.x - w.b.x > 2.7; if (far) { if (w.watch5?.done) endWatch5(w); l.tags.until = AIM5.odile; return { test: () => C.x - w.b.x < 2.1, way: [C.x, 1.2, C.z], to: C.x - 1.95 }; }
  const side = l.who === 'Odile' ? .8 : .935; /* she needs room beside her, or what she says is laid over the porters */
  const P = l.who && !l.voice && !w.bout && !w.finale && !t.scene && !t.act && !t.learn && (l.who === 'Berit' ? { b: w.b } : w.people?.[l.who]); if (P && !P.gone && P.in5 == null && ours5(w) && !inView(w, P.b, side)) { if (l.who !== 'Berit') w.who5 = l.who; else if (!w.chair5) w.who5 = null; return hold(1.5, () => inView(w, P.b, side)); } /* the picture goes to whoever speaks before they do, and what they say is put beside them */
  return null;
}
// the porters go back to the lifts. before_: somebody stands between Odile and us
const before_ = (w, n) => { const P = w.people?.[n], C = w.chair5; return !!P && !P.gone && !!C && Math.abs(P.b.x - C.x) < .45 && P.b.z > C.z - .2; };
function toLine(w) { w.line5(); const G = w.backs5, on = () => { if (w.bout || w.backs5 !== G || G.there(.1)) return; w.after_(.1, on); }; on(); }
const ours5 = w => w.set.id in SETS5, onPage = (w, b) => w.toScreen(w.view(), w.at(b.z).x(b.x), 0)[0], inView = (w, b, side = .935) => { const x = onPage(w, b); return x > w.W * .065 && x < w.W * side; };

// ---- who is talking: she turns to them, and Sunniva to her. It stays so until she walks. Flat and painted figure only: the modelled one turns by modelled/ (see chapter four) ----
const hears = (w, l) => { const t = l.tags; if (t.scene || t.learn || t.dance) w.talker5 = null; if (t.scene) w.last5 = null; if (!l.who || l.voice) return; if (l.who !== 'Berit') w.last5 = l.who; w.talker5 = w.last5; };
function turns5(w) {
  const b = w.b, P = w.people?.[w.talker5], K = w.keys; if (K.left || K.right || w.path) { w.talker5 = null; return; } if (!P || P.gone || P.in5 != null || w.bout || w.finale || w.watch5 || w.lies5 || w.shown.sitting || w.bedOut?.way > 0) return;
  const q = P.b, dx = q.x - b.x, at = (a, c, s) => { a.face = s > 0 ? .35 : Math.PI - .35; a.look = { x: c.x, y: c.chair || c.sit ? 1.05 : 1.45, z: c.z }; }; if (Math.abs(dx) < .25) return;
  if (!b.clip5 && !b.task && Math.abs(b.vx) < .05) at(b, q, dx); if (w.talker5 === 'Sunniva' && !P.sits && !w.walks5.Sunniva && !q.clip5 && !w.palm5 && !w.arm5 && !w.shown.atDoor && !w.bed5) at(q, b, -dx);
}

// ---- hands on the bed, whoever stands at an end of it: while it rolls they walk by stride(), which knows nothing of hands, and while they talk beside it they have still got it ----
function grips5(w, dt) {
  const B = w.bed5, N = w.people?.Sunniva; for (const [q, e] of [[w.b, -1], ...(N && !N.gone ? [[N.b, 1]] : [])]) {
    let g = null; if (B && B.z > .9 && w.bedOut?.way !== -1 && !(e > 0 ? w.walks5.Sunniva : w.path || w.bout?.state === 'place')) { const f = [Math.cos(B.turn) * e, Math.sin(B.turn) * e], d = Math.hypot(B.x + f[0] * (BED.half + .42) - q.x, B.z + f[1] * (BED.half + .42) - q.z); if (d < (e > 0 ? .3 : .16)) g = { x: B.x + f[0] * (BED.half + .02), z: B.z + f[1] * (BED.half + .02), f, y: e > 0 ? .9 : 1.0 }; }
    arms3(w, q, g, dt, (w, q, g) => { const k = (q.scale || 1), I = w.m.i; q.stir = true; for (const [c, s] of [['l', -1], ['r', 1]]) { const D = [-g.f[0], -.25, -g.f[1]], r = [g.f[1] * s, -g.f[0] * s], p = [(g.x + r[0] * .2) * 1000, g.y * 1000, (g.z + r[1] * .2) * 1000]; armTo(q.pose, I, c, s, [p[0] - D[0] * PALM * k, p[1] - D[1] * PALM * k, p[2] - D[2] * PALM * k], [g.f[0] * .6 + r[0] * .3, -1, g.f[1] * .6 + r[1] * .3], D, [0, -1, 0], k); } q.fing = [SHUT.slice(), SHUT.slice()]; });
  }
}

// ---- six people with their backs to her ----
// how: 'ring' round her, or 'line' in front of the lifts. spots: where each of them stands. there(): they have all got there. breathe(): they breathe when she does, a moment late, and as she goes low they go a little low
const RING = [['Wen', -1.5, -.98, -1.7], ['Oskar', -.25, -1.05, -1.55], ['Porter1', .95, -.95, -1.4], ['Mags', -2.95, .62, 2.5], ['Porter2', -3.1, -.7, Math.PI], ['Porter3', 1.62, -.55, -.5] /* and not in front of Odile */] /* the floor of the painted hall is 2.85 m deep: this is as wide round her as it lets them stand */;
function backs(w, how) {
  const D = w.set.dance, line = w.set.line, spots = {}; (w.shown ||= {}).backs = how; if (how === 'line') PORTERS5.map(n => [n, w.people[n].b.x]).sort((a, b) => a[1] - b[1]).forEach(([n], i) => { spots[n] = line[i]; }); else for (const [n, x, z, face] of RING) spots[n] = { x: D.x + x, z: D.z + z, face };
  const G = w.backs5 = { how, spots, air: .5, wait: 0,
    there(dt = .016) { let all = true; G.wait += dt; for (const n in spots) { const P = w.people[n]; if (!P || P.gone) continue; P.path = null; P.b.look = null; if (Math.hypot(P.b.x - spots[n].x, P.b.z - spots[n].z) < .12) { P.b.face = spots[n].face; continue; } all = false; if (!w.walks5?.[n]) { const q = P.b, s = spots[n], m = w.b, over = (q.x - m.x) * (s.x - m.x) < 0 && Math.max(q.z, s.z) > m.z - .5 && !(P.round5 > w.t - 6); if (over) P.round5 = w.t; go5(w, n, over ? { x: m.x + Math.sign(q.x - m.x) * .5, z: Math.max(.25, m.z - 1), v: 1.3, through: 1 } : { ...s, v: 1.25 }); } /* behind her, and not across in front of her */ } return all || G.wait > 14; },
    breathe(full, shrug, p, live, B, round) { G.air += (full - G.air) * .09; PORTERS5.forEach((n, i) => { const P = w.people[n]; if (!P || P.gone || w.walks5?.[n]) return; const k = P.air = (P.air ?? .5) + (full - (P.air ?? .5)) * (.07 + i % 3 * .025); P.b.air5 = { k, shrug: shrug * .5, big: G.deep ? 2.6 : 1.5 }; P.b.want.drop = live ? (G.deep ? .1 : .055) * (1 - k) : 0; /* deep: with nobody to look at, their breath is what is watched */ P.b.want.lean = 0; }); if (round && live) breathOf(w, 'six').at(B.way, B.u, round.speed > .05 ? Math.min(1, round.speed) : 0, .7); } };
  return G;
}

// the porters beside where Sunniva stands for the last talk (at.talk) make room for her: they stand closer than that along the lifts, and not round Berit
function room5(w, G) { const T = w.set.at.talk, S = Object.values(G.spots); if (!S.some(s => Math.abs(s.x - T.x) < .42)) return false; for (const n in G.spots) { const s = G.spots[n]; if (s.x < T.x + .3) G.spots[n] = { ...s, x: s.x - .7 }; } return true; }

// ---- before every line from show() in main.js ----
export function tell5(l, { tale }) {
  if (!FIVE || !the5) return; if (l.tags.chapter && asked !== '5' && !Q.get('from')) { let v = null; try { v = JSON.parse(shelf.get(CARRY5)); } catch { /* none */ } for (const k in v || {}) tale.set(k, v[k]); shelf.set(BEGUN5, shelf.get(CARRY5)); }
  const t = l.tags, w = the5;
  hears(w, l); if (/^Look at one more thing/.test(t.aim || '') && tale.get('c05_objects') >= 2) t.aim = AIM5.both; /* that was the second of two */
  const act = t.act, X = w.shown ||= {}, A = w.set.at, P = n => w.people?.[n], text = l.text || '', S = P('Sunniva'), go = (n, s, o = {}) => w.goes5(n, { ...s, v: 1.3, ...o });
  if (t.scene || t.learn) w.who5 = null; if (l.who && !l.voice && l.who !== 'Berit') w.who5 = l.who; X.stage = tale.get('c05_stage'); w.dance5 = null; if (t.dance && t.music && t.music !== 'off') { w.dance5 = t.music; delete t.music; } else if (t.music && t.music !== 'off' && t.music !== 'ebb-hum' && t.music !== 'rain-square' && !fits5(w, t.music)) delete t.music;
  if ((w.watch5?.done || X.remade) && (t.learn || t.act || t.scene || t.dance || /Berit: It was a pity/.test(text) || t.aim === 'Ask Odile why she stopped Inward.')) { endWatch5(w); X.remade = null; if (S && X.odile && t.aim === 'Ask Odile why she stopped Inward.') go('Sunniva', X.talk = w.b.x > A.odile.x ? { ...A.talk } : { x: w.b.x - 1.15, z: 1.55, face: .3 }); /* to where Berit is, and in front of neither of them, nor of a porter. talk: for a page that is opened again after it */ if (S && X.talk && w.b.x > A.odile.x) { const G = w.backs5 || backs(w, X.backs || 'ring'); if (room5(w, G)) for (const n in G.spots) if (P(n) && !P(n).gone) go(n, G.spots[n]); } }
  if (/^There's more, but I can never get out of that bit/.test(text)) letsGo(w); /* she was stuck in it for as long as the page said so */
  if (S && S.sits && /Mind the lamp|Get up\. Get up/.test(text)) S.sits = null;
  // the hall
  if (act === 'lift-opens') { const L = w.lifts5[0]; X.lift = 1; L.want = 1; sound5(w, 'lift'); }
  if (act === 'lift-shuts') X.lift = 2; if (act === 'lift-shuts') w.after_(1.5, /* while she says it */ () => { sound5(w, 'click'); w.lifts5[0].want = 0; sound5(w, 'doors'); w.after_(1.2, () => { if (S && X.hall === 'night') S.gone = 1; }); });
  if (/^I'm off shift|^Again\?|^You've gone/.test(text) && P('Mags') && !P('Mags').gone && P('Mags').b.x < 3.5 && w.line5) toLine(w); /* the dance is over: they go back to the lifts, and stand in front of nobody who speaks */
  if (/^I'm off shift|^Again\?|^You've gone/.test(text) && S && !S.gone && X.down && !w.walks5.Sunniva && !X.by) { const dx = S.b.x - w.b.x; if (Math.abs(dx) < .8) go('Sunniva', { x: w.b.x - 1.15 < w.set.bounds[0] + .4 ? w.b.x + 1.15 : w.b.x - 1.15, z: .62, face: .35 }); } /* out from behind Berit, when she has ended there */
  if (t.learn && X.hall === 'six' && S && !S.gone && X.down && Math.hypot(S.b.x - A.desk.x, S.b.z - A.desk.z) > .3) go('Sunniva', A.desk);
  
  if (act === 'backs') backs(w, tale.get('ebb_backs') || 'ring');
  if (/One lift's stuck/.test(text) || t.scene === 'lift-hall' && X.hall === 'six') X.brake = 1;
  if (/^You needn.t/.test(text) && S && X.by && w.set === liftHall) go('Sunniva', { x: 3.25, z: 1, face: .15 }); /* near enough to the handrail for both of them to be in the picture */
  if (OUT5.test(text)) { comesIn(w); stepsOut(w, 1); } if (/^I'm off shift|^Again\?|^You've gone/.test(text) && S?.gone) { comesIn(w); w.after_(.7, () => stepsOut(w)); }
  if (t.dance === 'ebb-remade') { t.auto = 1; w.says5 = 1; } /* the page goes on by itself at the moment that Berit goes: before() in chapter5-watched.js */
  if (GOES5.test(text)) { delete t.aim; /* there is more of it to watch */ if (w.watch5 && !w.watch5.done) { if (w.finale) w.finale.end = 0; } else if (!w.watch5 && !X.remade) { ringed(w); goesOn(w); } } if (/^There are two of them, and one.s late/.test(text)) t.aim = 'none';
  if (act === 'odile-speaks') { const O = P('Odile'); X.odile = 1; if (O) O.b.look = { x: w.b.x, y: 1.4, z: w.b.z }; if (w.backs5 && w.backs5.how !== 'line' && !w.bout) w.backs5 = null; /* whoever is still on the way to the lifts gets there */ for (const n of PORTERS5) if (P(n)) { P(n).b.air5 = null; P(n).b.want.drop = 0; } }
  if (act === 'places-ebb') backs(w, tale.get('ebb_backs') || X.backs || 'ring');
  if (act === 'lift-for-odile') { X.lifted = 1; w.backs5 = null; const O = P('Oskar'), C = w.chair5; w.lifts5[1].want = 1; sound5(w, 'lift'); go('Oskar', { x: C.x + Math.cos(C.turn + Math.PI) * .72, z: C.z + Math.sin(C.turn + Math.PI) * .72, face: C.turn }, { then: () => { w.wheel5 = { t: 0, turn: C.turn, x: C.x, z: C.z }; } }); if (!O) w.wheel5 = { t: 0, turn: C.turn, x: C.x, z: C.z }; }
  if (act === 'lift-goes') { X.lifted = 2; w.wheel5 && (w.wheel5.last = 1); w.after_(.9, function shut() { if (w.wheel5 && w.wheel5.t < WHEEL) return w.after_(.3, shut); w.lifts5[1].want = 0; sound5(w, 'doors'); w.after_(1.3, () => { X.odileGone = 1; for (const n of ['Odile', 'Oskar']) if (P(n)) P(n).gone = 1; w.chair5 = null; }); }); }
  if (act === 'sunniva-to-door' && S) { S.b.want.chair = S.b.chair = 0; X.atDoor = 1; w.after_(.6, () => toDoor(w)); let i = 0; for (const n of PORTERS5) { const q = P(n); if (q && !q.gone && q.b.x < A.door.x + 1.8) go(n, { x: A.door.x + 2.85 + .5 * i++, z: .6, face: -1.5 }); } } /* she goes as she says it, and whoever stands before the door goes out of her way: they take the stairs in a moment */
  if (act === 'porters-stairs') X.stairs = 1; if (act === 'porters-stairs') PORTERS5.filter(n => P(n) && !P(n).gone && !(n === 'Oskar' && w.wheel5)).sort((a, b) => P(b).b.x - P(a).b.x).forEach((n, i) => w.after_(i * .7, () => go(n, { ...A.stairs, face: -1.4 }, { v: 1.5, then: () => go(n, { ...A.up, face: -1.4 }, { v: 1.2, through: 1, then: () => { P(n).gone = 1; } }) })));
  // the ward
  if (act === 'bed-out') { bedOut(w); w.path = null; w.b.face = .2; }
  if (act === 'ines-in') bedIn(w);
  if (act === 'shoulder') w.arm5 = { t: 0 };
  if (act === 'baby-cries') sound5(w, 'cry');
  if (/Sit down a minute/.test(text) && S) { X.sat = 1; sits(w, 'Sunniva', A.sit); } if (/What was "hm"\?/.test(text)) { X.sitting = 1; if (S && !S.sits) sits(w, 'Sunniva', A.sit); }
  if (act === 'tin-out') { X.tin = 1; w.tin5 = { t: 0 }; } if (t.object === 'tin-open') { sound5(w, 'tape'); X.tin = 2; if (w.tin5) w.tin5.open = 1; } if (/try Ebb with six people/.test(text)) { X.sitting = 0; X.tin = 0; w.tin5 = null; }
  // the midwives' room
  if (act === 'sideways') sits(w, 'Sunniva', A.chair, 1);
  if (WALL5.test(text) && S && !w.palm5) toWall(w);
  if (act === 'palm-wall') X.wall = 1; if (/^Oh, for heaven.s sake/.test(text) && X.wall) X.wall = 2; /* 1: her hand is on it, and the watch is under her chin, until that has been said. 2: she still stands there */
  if (act === 'sunniva-up' && S) { S.sits = null; X.risen = 1; go('Sunniva', A.sunniva); }
  if (act === 'call-bell') { w.bell5 = 8; sound5(w, 'buzz'); }
  if (act === 'sunniva-out' && S) { S.sits = null; X.out = 1; X.risen = 1; go('Sunniva', { ...A.round, face: Math.PI }, { v: 1.6, then: () => go('Sunniva', { ...A.inside, face: -1.6 }, { v: 1.5, through: 1, then: () => go('Sunniva', { ...A.door, face: -1.6 }, { v: 1.3, through: 1, then: () => { S.gone = 1; } }) }) }); } /* round in front of the armchair */
  if (act === 'sunniva-back' && S) { X.out = 0; X.risen = 1; S.sits = null; S.on5 = 0; S.b.chair = S.b.want.chair = 0; S.gone = 0; S.b.place(A.door.x, A.door.z, Math.PI / 2); go('Sunniva', { ...A.inside, face: .9 }, { through: 1, then: () => go('Sunniva', { ...A.round, face: 0 }, { through: 1, then: () => go('Sunniva', A.sunniva) }) }); }
  if (/^My turn\. Lie on the bed/.test(text) && S) go('Sunniva', { x: A.sit.x - .95, z: A.sit.z, face: .3 }); if (/You're holding yourself up/.test(text)) lies(w); if (/One of her hands has gone to your knee/.test(text) && w.lies5) w.lies5.knee = 0; if (/You sit up, take a big breath/.test(text) && w.lies5) w.lies5.curl = 0; if (/Get up\. Get up/.test(text)) gets(w);
}
const WHEEL = 4.6, TAKES = .45, PROVES = 4; /* TAKES: how long Oskar takes to turn in behind the wheelchair. PROVES: so far into it her hand is on the wall and her breath is all in */
function sits(w, n, s, sideways) { const P = w.people[n]; P.on5 = 0; w.goes5(n, { ...s, v: 1.25, then: () => { P.sits = { ...s, sideways }; P.on5 = 1; P.b.seatY = s.y || .43; } }); }
function lies(w) { const A = w.set.at; if (w.lies5) return; w.shown.lying = 1; w.path = null; w.lies5 = { k: 0, tight: 1, head: 0, air: .5, x: A.bed.x, z: A.bed.z, y: A.bed.y, from: null, out: w.set.spots['exam-bed'].z }; sits(w, 'Sunniva', A.sit); w.people.Sunniva.b.seatY = A.sit.y; }
function gets(w) { w.shown.lying = w.shown.wall = 0; if (w.lies5) w.lies5.up = 1; const S = w.people.Sunniva; S.sits = null; S.on5 = 0; w.palm5 = null; w.wall5 = w.look5 = 0; w.goes5('Sunniva', { ...w.set.at.sunniva, v: 1.3 }); }
function ringed(w) { const G = backs(w, w.shown.backs || 'ring'); for (const n in G.spots) { const o = G.spots[n], q = w.people[n]?.b; if (q) { q.place(o.x, o.z, o.face); q.face = o.face; } } } /* a page that is opened again: the six are where the dance left them */
function comesIn(w) { // the lift comes down and opens, with Sunniva in it and her coat over one arm. Whoever stands before it makes way
  const S = w.people?.Sunniva, A = w.set.at, X = w.shown; if (!S || !S.gone || X.hall !== 'six') return; S.gone = 0; S.in5 = 0; S.coat = 1; X.down = 1; S.b.place(A.sunniva.x, A.sunniva.z, Math.PI / 2); S.b.face = Math.PI / 2; w.lifts5[0].want = 1; w.out5 = 1; sound5(w, 'lift');
  const L = A.sunniva.x, all = PORTERS5.filter(n => w.people[n] && !w.people[n].gone && !w.walks5[n]).map(n => [n, w.people[n].b]).sort((a, b) => b[1].x - a[1].x); let i = 0; if (!w.bout) for (const [n, b] of all) { const x = b.x > L + .1 ? Math.max(b.x, L + .52) : Math.min(b.x, L - .95 - .42 * i++); if (Math.abs(x - b.x) > .03) go5(w, n, { x, z: b.z, face: -1.5, v: 1.1, through: 1 }); }
}
function stepsOut(w, slow) { // and she comes out of it, and along behind them to where Berit is (when a round begins she goes to the desk from there). slow: it stands open and empty for a moment before it shuts, and nobody gets in
  const S = w.people?.Sunniva, A = w.set.at; if (!S || S.gone || S.in5 == null) return; S.in5 = null; w.goes5('Sunniva', { x: A.sunniva.x - .1, z: .41, face: Math.PI, v: 1.2, through: 1, then: () => { w.after_(slow ? 2 : 0, () => { w.lifts5[0].want = 0; sound5(w, 'doors'); w.after_(slow ? 1 : 0, () => { if (slow && w.out5 && w.backs5?.how !== 'line' && !w.bout && !w.watch5) toLine(w); w.out5 = 0; }); }); /* and only when it has shut do they go back and stand before it */ const x = w.b.x - 1.15 < w.set.bounds[0] + .4 ? w.b.x + 1.15 : w.b.x - 1.15; w.goes5('Sunniva', { x: x + .4, z: .41, face: Math.PI, v: 1.25, through: 1, then: () => w.goes5('Sunniva', { x, z: .62, face: .35, v: 1.1 }) }); } });
}
function toWall(w) { const S = w.people?.Sunniva; if (!S || w.wall5 === 2) return; S.sits = null; S.on5 = 0; w.wall5 = 2; /* she is in the picture on the way there, and for as long as she stands there */ w.goes5('Sunniva', { ...w.set.at.palm, v: 1.6, then: () => { w.palm5 = { t: 0, l: !!w.lies5 }; w.wall5 = w.lies5 ? 1 : 0; } }); }
function toDoor(w) { const S = w.people?.Sunniva, D = w.set.at.door; if (!S || S.gone || w.walks5.Sunniva || Math.hypot(S.b.x - D.x, S.b.z - D.z) < .1) return; w.goes5('Sunniva', { ...D, v: 1.6 }); }
function bedOut(w) { const A = w.set.at, S = w.people.Sunniva; S.gone = 0; S.in5 = null; w.door5.ward = 1; w.bed5 = { x: A.from, z: -1.5, turn: Math.PI / 2, breath: .5 }; w.bedOut = { t: 0, way: 1 }; S.b.place(A.from, -1.5 + BED.half + .42, -Math.PI / 2); S.b.face = -Math.PI / 2; S.b.handW = { l: 1, r: 1 }; w.shown.bed = 1; }
function bedIn(w) { // Sunniva goes round the foot of it to the side by the wall, and a hand on it; Marit comes out to the threshold, to where the foot of it will be: goesIn()
  if (!w.bed5) { const S = w.people.Sunniva, s = w.set.at.sunniva; if (S) { S.b.place(s.x, s.z, s.face); S.b.face = s.face; } w.shown.bed = 2; return; } /* the page was opened again while she says it: the bed is in, and the door is shut */
  const A = w.set.at, R = w.bedOut = { t: 0, way: -1, x: w.bed5.x, z: w.bed5.z, by: null, there: null, took: null }, M = w.people.Marit, B = w.bed5, mine = () => w.bedOut === R; w.door5.far = 1; w.shown.bed = 2; w.b.hands = { l: null, r: null }; w.b.want.fold = 0; /* the bed has left her: she stands up and her hands come down */ if (M) { M.gone = 0; M.b.place(A.away.x - .3, -1.1, 2.2); M.b.face = 2.2; M.b.hands = { l: null, r: null }; }
  w.goes5('Sunniva', { x: B.x + BED.half + .24, z: besideBed(B, .5).z, v: 1.6, through: 1 }); w.after_(.7, () => { if (!mine() || !M || M.gone) return; const o = takes5(door5(A)); w.goes5('Marit', { x: o.x, z: o.z, face: o.face, v: 1.25, through: 1, then: () => { R.there ??= R.t; } }); });
}

// where a thing is that is seen in the middle of a doorway while it goes deeper in: what is farther off is drawn nearer to the middle of the picture
const deep = (w, s, z) => { const S = w.set, m = S.middle; return z >= s.z ? s.x + (m + (s.x - m) * S.size(s.z) / S.size(0) - s.x) * smooth(s.z, 0, z) : m + (s.x - m) * S.size(s.z) / S.size(z); };
// the bed comes out of a door foot first, turns, and stands along the wall. At the last door it turns the other way and goes in foot first, and Marit has got it: goesIn()
const door5 = A => ({ x: A.gone, z: 1.32, turn: -Math.PI / 2 }), inside5 = A => ({ x: A.gone, z: -1.8, turn: -Math.PI / 2 }); /* where the bed is given over, all of it still in the corridor, straight before the middle of the door with its foot to it, and where it is when the door shuts, clear of both leaves. Between the two it is only drawn straight in: it is two metres long, and would not go through aslant. We look in at that door from far to the left, and so what goes straight in goes behind the left door post as we see it */
const onBed = (B, f, r) => ({ x: B.x + f * Math.cos(B.turn) - r * Math.sin(B.turn), z: B.z + f * Math.sin(B.turn) + r * Math.cos(B.turn) }), footOf = B => ({ ...onBed(B, BED.half + .42, 0), face: B.turn + Math.PI }), takes5 = B => ({ ...footOf(B), ...onBed(B, BED.half + .42, .14) }), besideBed = (B, f = .5, r = -.7) => onBed(B, f, r); /* whoever has the rail at its foot; Marit there, a little to the side that the door post does not hide; and whoever is beside it by the wall */
const towards = (b, a, most) => { const d = a - b.heading; return b.heading + clamp(Math.atan2(Math.sin(d), Math.cos(d)), -most, most); }, glide = (t, T, r) => t <= 0 ? 0 : t >= T ? 1 : (t < r ? t * t / 2 / r : t > T - r ? T - r - (T - t) * (T - t) / 2 / r : t - r / 2) / (T - r); /* sets off, goes on at one speed, and comes to rest */
const seenOn = (w, q, o, y) => { const A = w.at(q.z), R = w.at(o.z), k = 6.4 / (6.4 - o.z + q.z); return { x: q.x + (R.x(o.x) - A.x(q.x)) / A.S / k, y: q.gy + 1.35 + ((A.y(0, q.z) - R.y(y, o.z)) / A.S - 1.35) / k, z: o.z }; }; /* a place on the bed in the picture of somebody who stands nearer to us or farther off (seen_() in handling.js): a hand that is put there is seen on it */
const LED = 2.7, DRAWN = 3.4; /* seconds: as far as the door with Sunniva's hand on it, and in with Marit */
function goesIn(w, dt, R, B) { // gives true when the door has shut on them
  const A = w.set.at, S = w.people.Sunniva, M = w.people.Marit, b = S.b, m = M.b, D = door5(A), I = inside5(A), back = (q, o, a) => { w.back5(q, dt, Math.hypot(o.x - q.x, o.z - q.z), o.x, o.z, towards(q, a, 3 * dt)); q.walkW += (Math.min(1, q.walk5 * 1.4) - q.walkW) * (1 - Math.exp(-8 * dt)); };
  if (R.by == null) { const o = w.walks5.Sunniva, s = besideBed(B, .5); if (o && b.z < .88) { o.x = s.x; o.z = s.z; } /* round the corner of it without stopping */ if (Math.hypot(s.x - b.x, s.z - b.z) < .12) { w.goes5('Sunniva', null); R.by = R.t; } }
  if (R.t > 4) { if (R.by == null) { w.goes5('Sunniva', null); R.by = R.t; } R.there ??= R.t; } const a = R.by == null ? 0 : glide(R.t - R.by - .2, LED, .6), c = R.took == null ? 0 : glide(R.t - R.took, DRAWN, .6), from = { x: R.x, z: R.z, turn: 0 }; for (const k of ['x', 'z', 'turn']) B[k] = lerp(lerp(from[k], D[k], k === 'turn' ? smooth(.12, 1, a) : a), I[k], c); /* along, and round as it goes; and not in before it stands straight */
  const head = onBed(B, -.6, 0), to = Math.atan2(head.z - b.z, head.x - b.x), along = smooth(.3, .9, a), near = seenOn(w, b, onBed(B, lerp(.2, BED.half, along), -BED.wide + .05), lerp(BED.top + .07, .95, along)); /* her hand goes along the side of it to the end of the rail that Marit takes */
  S.away = R.by != null && !R.home; /* it is Ines she looks at, and not Berit: companyStep() in company.js */
  if (R.by != null && !R.free) { const s = besideBed(B, lerp(.5, .94, a * a), lerp(-.7, -.84, a * a)) /* she comes to stand by the door post, and not between us and Marit */, k = 1 - Math.exp(-9 * dt); back(b, { x: lerp(b.x, s.x, k), z: lerp(b.z, s.z, k) }, to); b.hands = { l: { ...near, dir: [.7, -.3, .3], palm: [0, -1, 0], curl: .25 }, r: null }; b.look = { x: head.x, y: 1, z: head.z }; if (R.took != null) { R.free = R.t; b.hands = { l: null, r: null }; b.walk5 = 0; } }
  else if (R.free && !R.home) { const k = 1 - Math.exp(-3.5 * dt); back(b, { x: lerp(b.x, A.gone - 1.14, k), z: lerp(b.z, .4, k) }, to); /* a step aside: out of its way, and we see Marit */ b.look = { x: head.x, y: 1, z: head.z }; if (c > .85) { R.home = 1; b.walk5 = 0; b.look = null; w.goes5('Sunniva', { ...A.sunniva, v: 1.1, back: 1 }); } }
  if (R.there != null) {
    if (R.took == null && a >= 1 && Math.min(m.handW.l, m.handW.r) > .9) R.took = R.t; if (R.took != null) { const o = takes5(B), e = Math.exp(-5 * (R.t - R.took)); R.off ??= [m.x - o.x, m.z - o.z]; /* the two or three centimetres that she stopped short by */ back(m, { x: o.x + R.off[0] * e, z: o.z + R.off[1] * e }, o.face); m.look = { x: head.x, y: 1, z: head.z }; }
    if (a > .8) { const on = r => ({ ...seenOn(w, m, onBed(B, BED.half, r), .95), dir: [1, -.2, 0], palm: [0, -1, 0], curl: .85 }); m.hands = { l: on(.22), r: on(-.22) }; }
  }
  soft5(w, m, dt); const t = R.took == null ? 0 : R.t - R.took; if (t > DRAWN - .3) w.door5.far = 0; if (t < DRAWN + .6) return 0; w.bed5 = null; M.gone = 1; m.hands = { l: null, r: null }; m.look = null; m.walk5 = 0; return 1;
}
function rolls(w, dt) {
  const R = w.bedOut, B = w.bed5; if (!R || !B) return; R.t += dt; const A = w.set.at, S = w.people.Sunniva, b = S.b, x0 = B.x, z0 = B.z, turn0 = B.turn; let done = 0;
  if (R.way > 0) { const a = smooth(0, 2.6, R.t), c = smooth(2.4, 5.2, R.t); B.z = lerp(lerp(-1.5, 1.2, a), A.bed.z, c); B.x = lerp(A.from, A.bed.x, c); /* straight out, and then along */ B.turn = Math.PI / 2 * (1 - c); if (R.t > 3.2) w.door5.ward = 0; const f = [Math.cos(B.turn), Math.sin(B.turn)], X = B.x + f[0] * (BED.half + .42), Z = B.z + f[1] * (BED.half + .42), d = Math.hypot(X - b.x, Z - b.z); w.back5?.(b, dt, d, X, Z, B.turn + Math.PI); b.hands = { l: { p: [.42, .9, -.24], dir: [1, -.2, 0], palm: [0, -1, 0], curl: .85 }, r: { p: [.42, .9, .24], dir: [1, -.2, 0], palm: [0, -1, 0], curl: .85 } }; if (R.t > 5.3) { done = 1; b.hands = { l: null, r: null }; } }
  else done = goesIn(w, dt, R, B);
  const v = Math.hypot(B.x - x0, B.z - z0) / Math.max(dt, 1e-3) + Math.abs(B.turn - turn0) / Math.max(dt, 1e-3) * .5; w.wheelsAt = v; if (done) { w.bedOut = null; w.wheelsAt = 0; }
}

export const strip5 = (B, counting) => { if (FIVE) slip5(B?.inner5 && !B.over ? B.inner5 : B, counting); };

if (FIVE) {
  window.MARKING_STORY = window.MARKING_STORY_5; saveAs(KEY5); if (asked === '5') shelf.set(KEY5, null); else if (!SHUT5 && !Q.get('from')) shelf.set(OPENED, '5');
  Object.assign(OPEN, { chapter: '5. Ebb', face: SUNNIVA, other: SHUT5 ? { label: 'or go back to the first chapter', go: first } : { label: 'or go back to 4. Mooring, his half', go: () => openCh('4', true) }, more: SHUT5 ? [] : [{ label: 'or go back to 3. Mooring, her half', go: () => openCh('3') }, { label: 'or go back to 2. Herring', go: () => openCh('2') }, { label: 'or go back to 1. Laying Out', go: first }] }); Object.assign(CARDS, CARDS5); Object.assign(OTHERS, PEOPLE5); Object.assign(rooms, SETS5); Object.assign(SETS, SETS5);
  Object.assign(HOW, {
    'ebb-bed': { hold: 'Hold → and breathe with space: hold it to breathe in, let go to breathe out. The bed rolls when you let go.', press: 'Press → once, and breathe with space: press to breathe in, press again to breathe out. The bed rolls on the breath out.' },
    'ebb-held': { hold: 'Hold space: in for four. Let go: out for five.', press: 'Press space: in for four. Again: out for five.' },
    'ebb-one': { hold: 'Let go of space to breathe out, hold it to breathe in. The arrows say where you go.', press: 'Press space to breathe in, press again to breathe out. The arrows say where you go.' },
    'ebb-two': { hold: 'Keep ← down for the whole breath out, and press ↑ in the middle of it.', press: 'Press ← once, and ↑ in the middle of the breath out.' },
    'ebb-three': { hold: 'You come in on the breath that you know. Then ←, then ↓, then → while the air comes back.', press: 'You come in on the breath that you know. Then ←, then ↓, then →.' },
    'ebb-four': { hold: 'At the top of the jump, let go of every key.', press: 'At the top of the jump, press space to let go. Then nothing until the air comes back.' },
    ebb: { hold: 'All five breaths, at their own speed.', press: 'All five breaths, at their own speed.' }, 'ebb-six': { hold: 'All five breaths. They breathe when you breathe.', press: 'All five breaths. They breathe when you breathe.' }, 'ebb-again': { hold: 'All five breaths. They breathe when you breathe.', press: 'All five breaths. They breathe when you breathe.' },
    'ebb-top': { hold: 'Each part has the keys you learned it with.', press: 'Each part has the keys you learned it with.' }, 'ebb-heart': BY_HEART, 'ebb-top-heart': BY_HEART,
  });
  Object.assign(KINDS, { phrase5: Phrase5, bed5: Bed5, held5: Held5, top: Top5, heart: function (w, id, data, o) { return id === 'ebb-heart' ? new Phrase5(w, id, data, o) : new TopHeart5(w, id, data, o); } }); for (const k in PHRASES5) BOUTS[k] = { kind: 'phrase5', as: 'phrase', ...PHRASES5[k] }; for (const k in BEDS5) BOUTS[k] = BEDS5[k];
  BOUTS['ebb-top'] = { kind: 'top', rests: 1 }; BOUTS['ebb-heart'] = { ...PHRASES5['ebb-six'], cue: 'heart-ebb', kind: 'heart', heart: 1, off: {} }; BOUTS['ebb-top-heart'] = { kind: 'heart', rests: 1 };

  Object.assign(PLACES, { 'night-door': 'the night door', 'lift-two': 'the other lift', 'ward-door': 'the open door', 'midwives-door': 'the lit door', 'watch-ebb': 'the bed', 'exam-bed': 'the bed', 'peppermint-tin': 'the shelf', 'baby-wall': 'the photographs', 'shift-menu': 'the menu', 'pell-stopwatch': 'the stopwatch', 'midwives-out': 'the door', 'corridor-wall': 'Sunniva', 'tin-lid': 'the tin', 'corridor-end': 'the lift', 'hall-floor': 'the middle of the floor', 'hall-rail': 'the handrail', 'front-door': 'the front door' }); /* what the places are called when the page says the way */
  const W = World.prototype, over = (name, f) => { const was = W[name]; W[name] = function (...a) { return f.call(this, (...b) => was.apply(this, b), ...a); }; }, ours = w => w.set.id in SETS5; let heard = false;
  const DECIDE = { 'hall-floor': 'restore', 'hall-rail': 'leave', sunniva: 'remake' };
  over('remark', function (was, what, how, n) { return was(ours(this) && how === 'try' && DECIDE[what] || what, how, n); });
  over('go', function (was, ...a) { the5 = this; if (!heard) { heard = true; listen3(this); } was(...a); });
  over('size', function (was) { if (ours(this)) fit5(this.set); was(); });
  over('at', function (was, z) { const S = this.set; if (!ours(this)) return was(z); const V = this.view(), s = V.S * S.size(z), c = V.x(S.middle); return { S: s, x: x => c + (x - S.middle) * s, y: (y, w) => this.F - y * s + z * V.S * .28 + (w - z) * s * .28 }; });
  over('aim', function (was, V) { const A = was(V); if (A && ours(this) && !this.lies5) A.y = Math.max(A.y - this.H * .05 * this.zk, this.H - (this.H - A.zy) * A.z); return A; });
  over('wearing', function (was) { const o = was(); if (ours(this)) { o.coat = 0; o.shoes = this.shown?.bare ? 0 : 1; } return o; });
  const CAB = 1366, IN_FRONT = 1.28; /* the cupboard with the kettle stands against the wall: whoever goes past it goes round in front of it */
  W.goes5 = function (n, to) { const b = this.people?.[n]?.b, x = this.set === midwives && this.set.pixel[0](CAB); if (x && to && b && !to.through && !to.back && (b.x - x) * (to.x - x) < 0 && Math.min(b.z, to.z) < IN_FRONT - .1 && !this.bout) { const s = Math.sign(to.x - x); go5(this, n, { x: x - s * .55, z: IN_FRONT, v: to.v, through: 1, then: () => go5(this, n, { x: x + s * .55, z: IN_FRONT, v: to.v, through: 1, then: () => go5(this, n, to) }) }); return; } go5(this, n, to); }; W.sits5 = function (n, s) { const P = this.people[n]; if (!P.on5 && !this.walks5?.[n]) sits(this, n, s); }; W.six5 = function (B) { if (B.data.from) return this.backs5; const how = this.shown?.backs || 'ring'; return this.backs5?.how === how ? Object.assign(this.backs5, { wait: 0 }) : backs(this, how); };
  W.line5 = function () { const how = this.shown?.backs; backs(this, 'line'); if (how) this.shown.backs = how; };
  if (!W.toward) W.toward = function (kx, v) { const B = this.bout, z = B?.stand?.z ?? this.set.box?.[3]; if (!ours(this) || z == null) return { x: kx * v, z: 0 }; return { x: kx * v, z: clamp((z - this.b.z) * 1.4, -.5, .5) }; };
  W.back5 = function (b, dt, d, X, Z, face) { const v = Math.min(2.2, d / Math.max(dt, 1e-3)); b.phase = (b.phase - v * dt / 1.25 + 1) % 1; b.x = X; b.z = Z; b.heading = b.face = face; b.vx = b.vz = 0; b.lock = { l: null, r: null }; b.off = { l: [0, 0], r: [0, 0] }; b.walk5 = v; };

  // ---- arriving: who is there, and what has already happened ----
  function arrive(w) {
    const S = w.set, A = S.at, X = w.shown ||= {}; w.shownWas = w.shown; w.ambHere = false; w.wall5 = w.look5 = w.out5 = 0; w.walks5 = {}; w.watch5 = w.watch3 = w.backs5 = w.bed5 = w.bedOut = w.lies5 = w.palm5 = w.arm5 = w.tin5 = w.wheel5 = w.chair5 = null; w.bell5 = 0; w.lifts5 = [{ open: 0, want: 0 }, { open: 0, want: 0 }]; w.door5 = { ward: 0, wardO: 0, far: 0, farO: 0 }; w.b.air5 = null; w.b.clip5 = null;
    const P = (n, s, o) => Object.assign(w.person(n, s), o);
    if (S === liftHall) {
      if (X.hall !== 'six') { const N = P('Sunniva', A.sunniva, { cups: 1 }); N.in5 = 0; if (X.lift === 1) w.lifts5[0] = { open: 1, want: 1 }; else if (X.lift === 2) N.gone = 1; /* the page was opened again: the lift stands open with her in it, or she has gone up */ }
      else {
        S.line.forEach((s, i) => P(PORTERS5[i], PORTERS5[i] === 'Oskar' && !X.down && !X.stood && !X.odile ? A.oskar : s /* behind her chair until they have danced, and then with the others: nobody stands between her and us when she speaks */)); const O = P('Odile', A.odile); O.b.seatY = .5; O.b.chair = O.b.want.chair = 1; w.chair5 = { x: A.odile.x, z: A.odile.z, turn: A.odile.face }; const N = P('Sunniva', X.atDoor ? { ...A.door, face: .3 } : X.talk ? X.talk : X.by ? A.asks : X.stood ? A.desk : A.sunniva, { coat: 1 }); if (!X.stood && !X.down) N.gone = 1; else if (X.down && !X.by) { N.b.place(A.desk.x, A.desk.z, A.desk.face); N.b.face = A.desk.face; }
        if (X.remade) { const s = X.remade, G = backs(w, X.backs || 'ring'); N.b.place(s.x, s.z, s.face); N.b.face = s.face; for (const n in G.spots) { const o = G.spots[n], q = w.people[n].b; q.place(o.x, o.z, o.face); q.face = o.face; } } /* just after she stood behind Berit: she is there still, and they have their backs to her */
        if (X.talk) { const G = backs(w, X.backs || 'ring'); if (X.talk.x === A.talk.x) room5(w, G); for (const n in G.spots) { const o = G.spots[n], q = w.people[n].b; q.place(o.x, o.z, o.face); q.face = o.face; } } /* the last talk: they have not gone back to the lifts since the dance */
        if (X.lifted === 2) X.odileGone = 1; if (X.lifted === 1 && !X.odileGone) { const L = A.inLift, k = w.people.Oskar.b, q = behind5(L.x, L.z, Math.PI / 2, 1); w.backs5 = null; w.who5 = 'Odile'; w.lifts5[1] = { open: 1, want: 1 }; w.chair5 = { x: L.x, z: L.z, turn: Math.PI / 2 }; w.wheel5 = { t: WHEEL - 1e-3, turn: Math.PI / 2, x: L.x, z: L.z }; O.b.place(L.x, L.z, Math.PI / 2); k.place(q.x, q.z, Math.PI / 2); k.handW = { l: 1, r: 1 }; } /* Oskar has wheeled her into the lift, and it stands open: wheelIn() does the last thousandth of it, and his hands are on her chair */
        if (X.odileGone) { O.gone = 1; w.people.Oskar.gone = 1; w.chair5 = null; } if (X.stairs) for (const n of PORTERS5) w.people[n].gone = 1; /* they have taken the stairs */
      }
    } else if (S === ward) {
      const N = P('Sunniva', A.sunniva); P('Marit', A.away).gone = 1; if (X.ward !== 'three') { if (X.bed === 1) { const at = X.rolled ? A.last : A.bed; /* it stays where the two of them have rolled it to */ w.bed5 = { ...at, turn: 0, breath: .5 }; N.b.place(at.x + 1.44, at.z, Math.PI); N.b.face = Math.PI; } else if (!X.bed) N.gone = 1; } else { if (X.sat) { N.b.place(A.sit.x, A.sit.z, A.sit.face ?? 0); N.sits = { ...A.sit }; N.on5 = 1; if (X.tin) w.tin5 = { t: 9, open: X.tin > 1 ? 1 : 0 }; } w.b.place(X.fromRoom === 0 ? S.start.x : S.spots['midwives-door'].x, S.start.z, Math.PI); w.b.face = Math.PI; w.cam = w.camAt(); }
    } else if (X.lying || X.risen) { const up = X.lying && X.wall, N = P('Sunniva', up ? A.palm : X.lying ? A.sit : A.sunniva); if (X.out) N.gone = 1; else if (X.lying) { w.lies5 = { k: 1, tight: 1, head: 0, air: .5, x: A.bed.x, z: A.bed.z, y: A.bed.y, from: null, out: S.spots['exam-bed'].z }; if (up) { N.b.place(A.palm.x, A.palm.z, A.palm.face); N.b.face = A.palm.face; w.wall5 = 1; if (X.wall === 1) w.palm5 = { t: PROVES, l: true }; } else { N.b.place(A.sit.x, A.sit.z, A.sit.face ?? 0); N.sits = { ...A.sit }; N.on5 = 1; N.b.seatY = A.sit.y; N.b.chair = N.b.want.chair = 1; } } /* the page was opened again: on the bed, with her beside it or at the wall with her hand on it, or up from the chair, or away at a bell */
    } else { const N = P('Sunniva', X.room === 'back' ? A.door : A.chair); if (X.room === 'back') { if (X.out === 0) w.goes5('Sunniva', { ...A.inside, face: .9, through: 1, then: () => w.goes5('Sunniva', { ...A.round, face: 0, v: 1.3, through: 1, then: () => w.goes5('Sunniva', { ...A.sunniva, v: 1.3 }) }) }); else N.gone = 1; } else { N.b.seatY = A.chair.y; N.sits = { ...A.chair, sideways: 1 }; N.on5 = 1; N.b.chair = N.b.want.chair = 1; } }
  }
  over('enter_', function (was, id) { was(id); if (ours(this)) arrive(this); });

  // ---- every frame ----
  const taken = w => w.bout?.owns?.() || w.bout?.inner5 || !!w.watch5 && !w.watch5.done || !!w.lies5;
  over('update', function (was, dt) { const K = this.keys; this.dt5 = dt; if (ours(this) && taken(this)) this.keys = {}; try { was(dt); } finally { if (this.keys !== K) this.keys = K; } });
  over('zones', function (was, dt) { if (!this.finale && !this.watch5 && !this.lies5) was(dt); });
  over('dancing', function (was, dt) {
    was(dt); if (!ours(this)) return; if (this.kept5 && this.shownWas !== this.shown) { this.kept5 = 0; this.shownWas = this.shown; if (this.shown.atDoor) { for (const n of [...PORTERS5, 'Odile']) if (this.people[n]) this.people[n].gone = 1; const S = this.people.Sunniva, d = this.set.at.door; S.b.place(d.x, d.z, .3); S.b.face = .3; } } /* the dance was watched again from the closing card: everybody is as the chapter left them, and whoever was on the way out has gone */
    if (this.shownWas !== this.shown) this.again5(); const X = this.shown, S = this.set, b = this.b, N = this.people?.Sunniva, nb = N && !N.gone ? N.b : null;
    for (const L of this.lifts5) L.open += clamp(L.want - L.open, -dt / .9, dt / .9); { const D = this.door5; D.wardO += clamp(D.ward - D.wardO, -dt / .7, dt / .7); D.farO += clamp(D.far - D.farO, -dt / .7, dt / .7); } this.bell5 = Math.max(0, this.bell5 - dt);
    watch5On(this, dt); rolls(this, dt); wheelIn(this, dt); aside(this); walk5(this, dt); seats(this, dt); stale(this);
    for (const n of PORTERS5) if (this.people?.[n]) this.people[n].away = !this.walks5[n]; /* wherever they stand in this hall their backs are turned to her, and so are their heads, or there is a face on a back: companyStep() in company.js */
    if (nb) gestures(this, N, nb, dt); turns5(this);
    if (nb && N.b.walk5 && this.bedOut?.way > 0) { /* backwards, pulling */ N.b.walkW += (Math.min(1, N.b.walk5 * 1.4) - N.b.walkW) * (1 - Math.exp(-8 * dt)); }
    if (X.sitting && !this.bout) { const moves = !!this.keys.left !== !!this.keys.right || this.path; if (moves) X.up5 = 1; else if (!X.up5 || Math.abs(b.x - S.spots['corridor-wall'].x) < .3) { X.up5 = 0; b.want.sit = 1; b.face = 1.25; b.look = nb ? { x: nb.x, y: .9, z: nb.z } : null; } }
    if (this.shown.atDoor && nb && !this.walks5.Sunniva && !this.watch5) nb.face = b.x < nb.x - .1 ? Math.PI - .35 : 1.05; /* out to us, and her right hand goes to the door beside her */
    for (const q of [b, ...Object.values(this.people || {}).map(P => P.b)]) { const own = q.clip5?.own; if (own && (own instanceof Phrase5 || own instanceof Top5) && this.bout !== own && this.bout?.inner5 !== own) q.clip5 = null; wear5(this, q, dt); }
    if (this.bout === null && b.air5 && !this.watch5) { b.air5.k *= Math.exp(-dt); b.air5.shrug *= Math.exp(-4 * dt); if (b.air5.k < .02) b.air5 = null; }
    if (this.lies5) bedside(this, dt);
    for (const [n, q] of [['', b], ...Object.entries(this.people || {}).map(([n, P]) => [n, P.b])]) { const A = q.air5; if (A) { const c = q.airNow ||= { k: 0, shrug: 0 }; for (const k of ['k', 'shrug']) c[k] += (A[k] - c[k]) * (1 - Math.exp(-14 * dt)); breathe5(this, q, c.k, c.shrug, A.big || 1); } else q.airNow = null; }
    grips5(this, dt); soft5(this, b, dt); if (nb) soft5(this, nb, dt);
  });
  // Ines is a head and two hands on the bed (inesHead) and nobody's body. What she says is lettered beside that head all the same
  over('who', function (was, n) { const w = this; if (n !== 'Ines' || !ours(w) || !w.bed5) return was(n); return w.ines5 ||= { scale: .9, get x() { return (w.bed5?.x ?? w.set.at.last.x) - .6; }, joint: j => { const B = w.bed5 || { ...w.set.at.last, turn: 0 }, C = Math.cos(B.turn), S = Math.sin(B.turn), f = { head: -.6, neck: -.56 }[j] ?? -.2, y = BED.top + ({ head: .33, neck: .24 }[j] ?? .2); return [B.x + f * C, y, B.z + f * S]; } }; });
  Object.defineProperty(HOW, 'turn', { get: () => undefined }); /* nothing that is looked at in this chapter has a back to be seen */
  function aside(w) { // Berit is walked at somebody who only stands there: they step back out of the way
    const b = w.b, K = w.keys, dir = (K.right ? 1 : 0) - (K.left ? 1 : 0) || Math.sign(w.path ? w.path.x - b.x : 0); if (!dir || w.watch5 || w.bout?.owns?.()) return; for (const [n, P] of Object.entries(w.people || {})) { const q = P.b, dx = q.x - b.x; if (P.gone || P.sits || P.in5 != null || n === 'Odile' || n === 'Marit' || w.walks5[n] || q.clip5 || w.bedOut || w.bed5 && n === 'Sunniva' || dx * dir < 0 || Math.abs(dx) > 1.3 || Math.abs(q.z - b.z) > .55) continue; if (w.path && Math.abs(w.path.x - b.x) < Math.abs(dx) - .5) continue; go5(w, n, { x: q.x, z: b.z - .85, face: dx > 0 ? Math.PI : 0, v: 1.1 }); }
  }
  function seats(w, dt) { for (const P of Object.values(w.people || {})) { const s = P.sits; if (!s) continue; const b = P.b; if (s.y) { b.seatY = s.y; b.want.chair = 1; } else { b.want.sit = 1; if (!w.arm5 && !w.tin5) b.hands = { l: { p: [.34, .4, -.2], dir: [1, -.2, .2], palm: [0, -1, 0], curl: .3 }, r: { p: [.34, .4, .2], dir: [1, -.2, -.2], palm: [0, -1, 0], curl: .3 } }; } b.face = s.face ?? 1.2; const k = 1 - Math.exp(-5 * dt); b.x += (s.x - b.x) * k; b.z += (s.z - b.z) * k; } if (w.set === midwives) { const P = w.people.Sunniva; if (P && !P.sits && P.b.want.chair) P.b.want.chair = 0; } }
  function gestures(w, P, b, dt) {
    const idle = !b.clip5 && !w.walks5.Sunniva && !w.bout?.bed; if (w.arm5) { w.arm5.t += dt; const t = w.arm5.t; if (t > 6.5) w.arm5 = null; b.face = 1.5; /* out to us: it is her right arm, and from the side it is behind her head */ b.look = null; b.hands = t > 5.9 ? { l: null, r: null } : { l: null, r: { p: [.14, 1.3 + .16 * smooth(0, .6, t) + (t > 1.4 ? .012 * Math.sin(t * 20) * smooth(3, 2, t) : 0), .4], dir: [.2, 1, .25], palm: [0, 0, -1], curl: .2 } }; b.air5 = null; return; }
    if (w.palm5) { w.palm5.t += dt; if (w.shown.wall === 1) w.palm5.t = Math.min(w.palm5.t, PROVES); const t = w.palm5.t; const on = t > 5 ? null : { x: b.x + .42, y: 1.28, z: .02, dir: [.4, .9, -.2], palm: [.2, 0, -1], curl: .03 }; b.hands = w.palm5.l ? { l: on, r: null } : { l: null, r: on }; if (w.palm5.l) b.face = .85; /* l: when she is going to prove it, it is the hand by the wall, and she is turned to us: it is the watch on her chest that is looked at */ b.want.fold = t > 5 ? 0 : .1; b.look = t < 4.4 ? { x: b.x + .6, y: 1, z: 0 } : null; /* down, and not so far that her face is gone */ if (w.shown.wall) { const k = smooth(.5, 2.4, t) * (1 - smooth(4.1, 5.1, t)); b.air5 = { k, shrug: .7 * k, big: 1.8 }; } /* she breathes in to go down, and the watch on her chest goes up with it */ if (t > 5.6) { w.palm5 = null; b.air5 = null; } return; }
    if (w.tin5) { w.tin5.t += dt; b.look = { x: b.x + .2, y: .5, z: b.z + .4 }; b.hands = { l: { p: [.3, .5, -.06], dir: [1, .1, .3], palm: [0, 1, 0], curl: .4 }, r: { p: [.32, .52, .1], dir: [1, .1, -.3], palm: [0, .4, -1], curl: .5 } }; P.hold = w.tin5.t > .8 ? w.tin5.open ? 'tin5-open' : 'tin5' : null; return; }
    if (P.hold === 'tin5' || P.hold === 'tin5-open') P.hold = null;
    if (P.cups) { b.hands = { l: { p: [.3, 1.0, -.2], dir: [1, .1, 0], palm: [0, 0, 1], curl: .8 }, r: { p: [.3, 1.0, .2], dir: [1, .1, 0], palm: [0, 0, -1], curl: .8 } }; P.hold = 'cups5'; return; }
    if (P.coat && idle && !w.watch5) { b.hands = { l: { p: [.24, .98, -.12], dir: [.6, .1, .6], palm: [0, 1, 0], curl: .4 }, r: w.shown.atDoor && Math.hypot(b.x - w.set.at.door.x, b.z - w.set.at.door.z) < .15 ? { x: w.set.at.door.x - .4, y: 1.08, z: .1, dir: [1, .1, -.2], palm: [0, -.3, -1], curl: .5 } /* she is holding the front door */ : null }; P.hold = 'coat5'; } else if (P.hold === 'coat5') { P.hold = w.walks5.Sunniva && !w.watch5 ? 'coat5' : null; if (!w.walks5.Sunniva) b.hands = { l: null, r: null }; }
    if (w.set.id === 'maternity-corridor' && !w.bout && idle && !P.sits && !w.bedOut && b.hands.l && !w.arm5) b.hands = { l: null, r: null };
  }

  // ---- lying on the bed, on her side with her back to us. The body's own lying is on its back: it is turned about its length ----
  const SIDE = {}; function sidePose(w, L) {
    const m = w.m, I = m.i, q = SIDE.q ||= new Float32Array(m.n * 3), b = w.b, was = [b.x, b.z, b.heading], t = b.t, set = (n, x, y, z) => { const i = I[/^[lr][A-Z]/.test(n) ? (n[0] === 'l' ? 'r' : 'l') + n.slice(1) : n] * 3; q[i] = (L.x - x) * 1000; q[i + 1] = (L.y + y) * 1000; q[i + 2] = (L.z + z) * 1000; }; void was; void t;
    // along x. It is written with her head to the left, and the painted bed has its pillow at the right: set() turns it over, her left side for her right. y up from the mattress, z towards us: her back is on our side
    const T = L.tight, a = L.air, up = .035 * T + .012 * a, hd = .055 * (1 - L.head) * 1, br = .012 * a, k = L.kneeK || 0; set('pelvis', 0, .17, 0); set('spine', -.225, .15 + .02 * T, .02 + br); set('chest', -.45, .165 + up * .5, .03 + br * 1.5); set('neck', -.6, .17 + hd * .7, .01); set('head', -.69, .165 + hd, -.03); set('nose', -.68, .16 + hd, -.145); set('lEar', -.685, .092 + hd, -.035); set('rEar', -.695, .238 + hd, -.03);
    for (const [c, s] of [['l', -1], ['r', 1]]) { const y = s > 0 ? 1 : 0, sh = [-.46 - (y ? .045 * T : 0), y ? .33 + up * 1.4 : .035, y ? .02 + .045 * T : -.02]; set(c + 'Shoulder', ...sh); const el = y ? [-.28, .27 + up, -.2] : [-.3, .04, -.24], wr = y ? [-.4, .1, -.36] : [-.52, .05, -.3]; set(c + 'Elbow', ...el); set(c + 'Wrist', ...wr); set(c + 'Hand', wr[0] - .06, wr[1] - .02, wr[2] - .05); set(c + 'Index', wr[0] - .07, wr[1], wr[2] - .06); set(c + 'Pinky', wr[0] - .05, wr[1] - .035, wr[2] - .04); set(c + 'Thumb', wr[0] - .03, wr[1] + .02, wr[2] - .06);
      const h = [0, y ? .27 : .085, 0], f = y ? .34 + .3 * k : .28, th = .4, sn = .4, kn = [h[0] + Math.cos(f + .2) * th, y ? .235 + .05 * k : .06, -Math.sin(f + .2) * th], an = [kn[0] + Math.cos(y ? .45 + .9 * k : .4) * sn, y ? .14 : .045, kn[2] + Math.sin(y ? .45 + .9 * k : .4) * sn]; set(c + 'Hip', ...h); set(c + 'Knee', ...kn); set(c + 'Ankle', ...an); set(c + 'Heel', an[0] + .04, an[1], an[2] + .04); set(c + 'Toe', an[0] + .1, an[1] - .01, an[2] - .1); }
    return q;
  }
  function bedside(w, dt) {
    const L = w.lies5, b = w.b, N = w.people.Sunniva, n = b.pose.length; if (L.k === 0 && !L.up) L.from = null; L.k = clamp(L.k + (L.up ? -1 : 1) * dt / 1.5); if (!w.bout || w.bout.over) L.air += (.5 + .5 * Math.sin(w.t * 1.2) - L.air) * (1 - Math.exp(-2.5 * dt));
    if (L.knee != null) { L.knee += dt; const t = L.knee; L.kneeK = smooth(.6, 1.8, t) - smooth(2.2, 3.4, t); if (t > 4.4) { L.knee = null; L.kneeK = 0; } } if (L.curl != null) { L.curl += dt; if (L.curl > 5) L.curl = null; } const curl = L.curl == null ? 0 : smooth(0, 1, L.curl) - smooth(3.6, 4.8, L.curl);
    if (L.up && L.k <= 0) { w.lies5 = null; b.want.chair = b.chair = 0; b.face = .5; return; }
    // first she sits on the edge, and then she is down
    b.vx = b.vz = 0; const sit = smooth(0, .42, L.k), down = smooth(.4, 1, L.k) * (1 - curl); b.seatY = L.y; b.face = 1.45; b.want.chair = b.chair = Math.max(sit, curl); b.x += (L.x + .5 * curl - b.x) * Math.min(1, dt * 4); /* she sits up beside Sunniva, towards the pillow, and not behind her */ L.at ??= b.z; b.z = L.at += ((L.up ? lerp(L.out, L.z, L.k) : L.z) - L.at) * Math.min(1, dt * 4); if (down > 0) { const q = sidePose(w, L); b.pose.set(down >= 1 ? q : w.passage.mix(b.pose, q, down, L.mix ||= new Float32Array(n))); } if (down > .5) b.air5 = null; b.stir = true; if (!w.bout && curl) b.air5 = { k: smooth(0, 1.2, L.curl), shrug: .4 * smooth(1, 2, L.curl) };
    if (N.on5 && N.sits && down > .8) { const a = N.b, h = (x, y, s) => ({ x: L.x + x, y: L.y + y, z: L.z + .1, dir: [-.6, .7, 0], palm: [-.4, -.2, s], curl: .06 }), kn = b.joint('lKnee'); a.hands = { r: h(.36, .24, 0), l: L.knee != null && L.knee < 3.7 ? { x: kn[0], y: kn[1] + .05, z: kn[2] + .06, dir: [-.7, -.4, 0], palm: [0, -1, 0], curl: .4 } : h(.16, .22, 0) }; a.look = { x: L.x + .3, y: L.y + .3, z: L.z }; a.want.fold = .12; } else if (N.on5) { N.b.hands = { l: null, r: null }; N.b.want.fold = 0; }
  }
  const behind5 = (x, z, turn, c) => ({ x: x - Math.cos(turn) * .72 + .4 * c /* in the lift he is straight behind her as we see it, and not behind the door post: see deep() */, z: z - Math.sin(turn) * (.72 - .25 * c) });
  function wheelIn(w, dt) { // she is turned round, and goes into the lift backwards with Oskar behind her
    const C = w.chair5, O = w.people?.Odile, R = w.wheel5; if (!C || !O || O.gone) return; if (R && R.t < WHEEL) { R.t += dt; const L = w.set.at, a = smooth(0, 1.8, R.t), c = smooth(1.7, WHEEL, R.t); C.turn = lerp(R.turn, Math.PI / 2, a); C.x = lerp(R.x, L.inLift.x, c); const z = lerp(R.z, L.inLift.z, c); C.roll = (C.roll || 0) + (z - C.z) / .31; C.z = z; const k = w.people.Oskar; if (k && !k.gone) { const { x: X, z: Z } = behind5(C.x, C.z, C.turn, c), d = Math.hypot(X - k.b.x, Z - k.b.z); R.off ??= Math.atan2(Math.sin(k.b.heading - C.turn), Math.cos(k.b.heading - C.turn)); const o = R.off * (1 - smooth(0, TAKES, R.t)), cs = Math.cos(o), sn = Math.sin(o), grip = s => ({ p: [.4 * cs + s * .24 * sn, .97, s * .24 * cs - .4 * sn], dir: [cs, 0, -sn], palm: [0, -1, 0], curl: .8 }); /* he has walked up to it some other way round, and turns in behind it while his hands are on the handles: o is how far he has still to turn */ w.back5(k.b, dt, d, X, Z, C.turn + o); k.b.hands = { l: grip(-1), r: grip(1) }; } void L; }
    O.b.x = C.x - Math.cos(C.turn) * .05; O.b.z = C.z - Math.sin(C.turn) * .05; O.b.heading = O.b.face = C.turn; O.b.chair = O.b.want.chair = 1; O.b.seatY = .5; O.b.lap = R ? .4 : 0; /* what she says from the lift is put clear of her: boxes.js */ O.b.hands = { l: { p: [.3, .72, -.2], dir: [1, 0, .2], palm: [0, -1, 0], curl: .3 }, r: { p: [.3, .72, .2], dir: [1, 0, -.2], palm: [0, -1, 0], curl: .3 } };
  }

  over('startBout', function (was, id, args, fn) { if (this.watch5) endWatch5(this); this.touching = null; if (this.lies5 && id !== 'ebb-held') gets(this); const S = this.shown; if (S) S.sitting = 0; if (ours(this) && id !== 'ebb-held' && this.people.Sunniva) this.people.Sunniva.sits = null; return was(id, args, fn); });
  over('idle', function (was, dt) { if (!ours(this) || !this.bedOut) return was(dt); if (this.idling) { this.idling = 0; this.b.hands = { l: null, r: null }; } }); /* while the bed comes out or goes in she watches it: her hand does not begin to mark the dance at it */
  over('endBout', function (was, v, fn) { for (const P of Object.values(this.people || {})) { if (!this.backs5?.spots[P.name]) P.b.air5 = null; P.b.want.drop = 0; if (P.name === 'Sunniva' && !this.lies5) P.b.want.fold = 0; } was(v, fn); });
  over('playDance', function (was, id, memory) { if (!begin5(this, id, memory, this.dance5)) was(id, memory); });

  // ---- how near we are ----
  over('near', function (was) {
    const v = this.bout?.view?.() || this.watch5 && !(this.watch5.done && this.who5 === 'Odile') && watch5View(this); if (v) return v; if (this.finale?.kind === 'watched5') return null; if (!ours(this)) return was(); const P = this.people || {}, z = this.set.z[1]; if (this.look5 && this.chair5 && P.Odile && !this.bout && !this.finale) return this.hold_([[P.Odile.b, 2.5, 2.3]], .5);
    const said = !this.bout && !this.finale && !this.lies5 && !this.bed5 && !this.arm5 && !this.palm5 && !this.tin5 && !this.shown.sitting && !Object.keys(this.hot).length && P[this.who5], to = said && !said.gone && said.in5 == null && said.b; /* whoever is speaking is in the picture, and Berit with them where there is room */
    if (said && this.shown.odile && this.shown.by && !this.shown.atDoor && this.chair5 && !this.watch5 && P.Sunniva && !P.Sunniva.gone && P.Odile) { const L = [[this.b, .5, .5], [P.Odile.b, .7, 1.2], [P.Sunniva.b, .5, .5]]; if (Math.max(...L.map(q => q[0].x + q[2])) - Math.min(...L.map(q => q[0].x - q[1])) < this.W / this.S - .1) return this.hold_(L, .5); } /* the last talk is between the three of them: one picture of it, and not to and fro at every line */
    if (to) { const v = this.W / this.S, c = this.camAt(), d = to.x - this.b.x; if (to.x < c + .5 || to.x > c + v - .5 || this.who5 === 'Sunniva' && this.shown.odile && !this.shown.atDoor) return Math.abs(d) < v - 1.2 ? this.hold_([[this.b, .5, .5], [to, .6, .6]], .4) : Math.abs(d) < v - .9 ? this.hold_([[this.b, .42, .42], [to, .42, .42]], .4) : { ...this.hold_([[to, d > 0 ? v - 1.1 : .8, d > 0 ? .8 : v - 1.1]], .4), z: 1 }; }
    const N5 = P.Sunniva, seen = N5 && !N5.gone ? N5.b : null, v5 = this.W / this.S, me = [this.b, .5, .5]; if (!this.bout && !this.finale && this.set === midwives) { const D = { x: this.set.at.door.x, z }, fit = (...L) => { while (L.length > 1 && Math.max(...L.map(q => q[0].x + q[2])) - Math.min(...L.map(q => q[0].x - q[1])) > v5 - .2) L.pop(); return this.hold_(L, .5); }; /* the last of them is left out when there is no room */
      if (this.bell5 > 0 || this.shown.out && seen) return seen ? fit([D, .7, .7], [seen, .6, .6], me) : fit([D, .7, .7], me); /* the lamp over the door, and whoever goes out under it */
      if (seen && (this.hot['watch-ebb'] || this.hot['exam-bed'] && !this.lies5 || this.lies5?.up)) return fit([seen, .6, .6], me); }
    if (this.lies5 && !this.palm5 && !this.wall5) return this.hold_([[{ x: this.lies5.x, z }, 1.1, .95]], .7); if (this.tin5 || this.shown.sitting && !this.shown.up5 && this.b.sit > .5) return this.hold_([[this.b, .7, .4], [P.Sunniva.b, .4, .8]], .8); if (this.arm5 || this.palm5 || this.wall5) return this.hold_([[P.Sunniva.b, .8, .8], [this.b, .5, .5]], .55); if (this.bedOut || this.bed5) return this.hold_([[{ x: this.bed5?.x ?? this.set.at.away.x, z }, 2.2, 2.2]], .42);
    if (this.set === ward && seen && this.hot['corridor-wall'] && !this.bout && Math.abs(seen.x - this.b.x) < v5 - 1.4) return this.hold_([[this.b, .5, .5], [seen, .8, .8]], .5); /* she has sat down by the wall, and is who Berit walks to */
    if (this.set === liftHall && !this.bout && !this.finale) { const X = this.shown, [one, two] = this.set.lifts.map(L => ({ x: this.set.pixel[0](L.m), z })), S = P.Sunniva; if (X.hall === 'night' && S && !S.gone) return this.hold_([[this.b, .5, .5], [one, .6, .8]], .46); if (X.hall === 'night' && two.x - this.b.x < this.W / this.S - 1.2 && !this.keys.left) return this.hold_([[this.b, .5, .5], [one, .6, .6], [two, .6, .7]], .46); /* and when she has gone up, the lift that is shut, and the other */ if (this.out5) return this.hold_([[this.b, .5, .5], [one, .7, .7]], .46); /* and when Sunniva comes out of it */ if (X.hall === 'six' && !X.down && !X.stood && !X.odile && !X.odileGone && !this.backs5) return this.hold_([[this.b, .4, .4], [two, .6, .6]], .46); } /* who is talked to is seen: the lift with Sunniva in it, and the six with their backs to her */
    if (this.set === liftHall && !this.bout && !this.finale && P.Sunniva && !P.Sunniva.gone && !this.shown.atDoor && Object.values(this.hot).some(c => c.decision) && Math.abs(P.Sunniva.b.x - this.b.x) < v5 - 1.2) return this.hold_([[this.b, .5, .5], [P.Sunniva.b, .55, .55]], .5); /* what is to be done is done with her: she is in the picture as far as there is room */
    if (this.shown.odile && this.chair5 && !this.bout && Math.abs(this.b.x - this.chair5.x) < 6.5 && !Object.values(this.hot).some(c => c.decision)) return this.hold_([[this.b, .6, .6], [P.Odile.b, .7, 1.5]], .5); return was(); /* room beside her for what she says */
  });
  over('touch', function (was, id, run) { if (this.lies5 && !this.lies5.up && id === 'exam-bed') return this.arrive(id); /* she lies on it: there is nowhere to walk to */ was(id, run); });
  over('bodySpot', function (was, id) { const s = was(id); if (s || !ours(this)) return s; if (id !== 'sunniva') return null; const P = this.people?.Sunniva; if (!P || P.gone) return null; const x = clamp(P.b.x + (this.b.x <= P.b.x ? -.85 : .85), ...this.set.bounds); return { x, z: this.set.box[3], face: x < P.b.x ? 0 : Math.PI, look: [P.b.x, 1.4, P.b.z] }; });

  // ---- drawing ----
  over('drawPerson', function (was, g, V, P) {
    if (!ours(this)) return was(g, V, P); const b = P.b, look = PEOPLE5[P.name]?.look; if (P.in5 != null && !this.inside5) return; if (b.z < .05 && this.holes5?.has(P.name) && !this.inside5) return; /* drawn in the doorway */
    if (P.name === 'Odile' && this.chair5) wheelchair(this, g, this.chair5, 'under'); if (look) { if (!b.chair) this.stand(g, V, b, { x: b.x, y: b.gy, z: b.z }); flat(this, g, P.name, b, look, V); }
    else { const F = this.figs5 ||= {}; F[P.name] ||= new Drawn(P.name, PEOPLE5[P.name].person); this.figD = F[P.name]; was(g, V, { ...P, name: P.name === 'Sunniva' && this.shown?.bare ? 'SunnivaBare' : P.name }); const pose = this.figD?.is && !this.plainFigure ? this.figD.inDrawing({ x: b.x, y: b.gy, z: b.z }) : b.pose; details5(this, g, V, P, pose); if (P.hold) this.heldThing(g, V, b, pose, P.hold, 1); }
    if (P.name === 'Odile' && this.chair5) wheelchair(this, g, this.chair5, 'over');
  });
  over('peopleAt', function (was, front, g, V, B) {
    if (!ours(this)) return was(front, g, V, B); const S = this.set, P = this.people || {}, X = this.shown || {}, H = this.holes5 = new Set(), inn = n => { const q = P[n]; if (!q || q.gone) return; this.inside5 = 1; try { this.drawPerson(g, this.at(q.b.z), q); } finally { this.inside5 = 0; } }, behind = Object.values(P).filter(q => !q.gone && (q.b.z < .05 || q.in5 != null)).sort((a, b) => a.b.z - b.b.z).map(q => q.name); for (const n of behind) H.add(n); const near = (n, x, r) => Math.abs(P[n].b.x - x) < r;
    const who = (x, r) => behind.filter(n => near(n, x, r)), door = (D, x) => doorway(this, g, V, D, who(x, .8).map(n => ({ b: P[n].b, draw: () => inn(n) }))); front.push([-10, () => below(this, g, V)]);
    if (S === liftHall) {
      if (this.watch5?.light) front.push([-7.4, () => pool(this, g, V, S.dance.x, S.dance.z, this.watch5.light, 1)]);
      S.lifts.forEach((L, i) => front.push([-8 + i * .1, () => drawLift(this, g, V, i, this.lifts5[i].open, () => who(S.at[i ? 'inLift' : 'sunniva'].x, .7).forEach(inn))])); front.push([-7.7, () => door(S.stairs, S.at.up.x)]); if (X.hall === 'six') front.push([-7.5, () => morning(this, g, V)]); /* over the open lifts too: they are part of the picture */
    } else if (S === ward) {
      const bedIn = this.bed5 && this.bed5.z < 1.15, outside = () => { const B = this.bed5; (this.drawBed5 || drawBed)(this, g, { ...B, out: 1 }); (this.drawInes5 || inesHead)(this, g, { ...B, out: 1 }, { shut: Math.sin(this.t * .9) > .97 }); }, bed = () => { (this.drawBed5 || drawBed)(this, g, this.bed5); (this.drawInes5 || inesHead)(this, g, this.bed5, { shut: Math.sin(this.t * .9) > .97 }); };
      front.push([-8, () => wardOut(this, g, V, this.door5.wardO, () => { who(S.at.out.x, .9).forEach(inn); if (bedIn && near5(this.bed5.x, S.at.from)) bed(); })]); front.push([-7.9, () => drawDoor(this, g, V, this.door5.farO, () => { who(S.at.away.x, 2).forEach(inn); if (bedIn && this.bed5.x > S.at.gone - 2) bed(); })]);
      if (this.bed5) front.push([Math.max(this.bed5.z, .02), () => bedIn ? outside() : bed()]); if (this.bell5 > 0) front.push([-7, () => redLamp(this, g, V, smooth(0, .4, this.bell5))]);
    } else { front.push([-8, () => door(S.door, S.at.door.x)]); if (this.bell5 > 0) front.push([-7, () => redLamp(this, g, V, smooth(0, .4, this.bell5) * (.82 + .18 * Math.sin(this.t * 9)))]); }
    was(front, g, V, B);
  });
  W.again5 = function (keep) { const at = [this.b.x, this.b.z, this.b.heading]; if (!this.bout) { arrive(this); if (keep || S0(this)) this.b.place(...at); } this.shownWas = this.shown; };
  const S0 = w => w.set !== ward || w.shown.ward !== 'three';
  const near5 = (a, b) => Math.abs(a - b) < .6;
  over('floorMarks', function (was, g, V, B, D, pt) { was(g, V, B, D, pt); if (!ours(this) || !B || B.over || B.state !== 'place' || !B.startAt) return; const pos = B.startAt, A = this.at(pos.z), x = A.x(pos.x), y = A.y(0, pos.z), u = A.S * .14; g.save(); g.lineCap = 'butt'; for (const c of [1, -1]) { g.strokeStyle = '#b4532f'; g.lineWidth = u * .3; g.beginPath(); g.moveTo(x - u, y - c * u * .5); g.lineTo(x + u, y + c * u * .5); g.stroke(); } g.restore(); });
  over('heldThing', function (was, g, V, b, pose, what, when) {
    if (!/5(-open)?$/.test(what || '')) return was(g, V, b, pose, what, when); if (!when) return; const J = n => this.seen_(V, b, b.joint(n, pose)), u = V.S * (b.scale || 1), el = (x, y, rx, ry, c) => { const P = Array.from({ length: 15 }, (_, i) => [x + Math.cos(i / 7 * Math.PI) * rx * u, y + Math.sin(i / 7 * Math.PI) * ry * u]); shape(g, P, c); line(g, P, { w: 1.3, seed: Math.round(rx * 700) }); };
    if (what === 'cups5') for (const n of ['lHand', 'rHand']) { const [x, y] = J(n), q = [[x - .035 * u, y - .07 * u], [x + .035 * u, y - .07 * u], [x + .027 * u, y + .02 * u], [x - .027 * u, y + .02 * u]]; shape(g, q, '#ece5d0', { straight: true }); line(g, [...q, q[0]], { w: 1.4, seed: 8, straight: true }); for (const d of [-.01, .014]) line(g, [[x + d * u, y - .09 * u], [x + (d + .012 * Math.sin(this.t * 2 + d * 90)) * u, y - .13 * u], [x + d * u, y - .17 * u]], { w: 1, color: '#8c8778', a: .5, seed: 5 }); }
    if (what === 'coat5') { const [x, y] = J('lWrist'), q = [[x - .1 * u, y - .05 * u], [x + .06 * u, y - .06 * u], [x + .12 * u, y + .1 * u], [x + .1 * u, y + .42 * u], [x - .02 * u, y + .45 * u], [x - .13 * u, y + .4 * u], [x - .12 * u, y + .1 * u]]; shape(g, q, '#7b6a4e'); line(g, [...q, q[0]], { w: 1.7, seed: 14 }); line(g, [[x - .02 * u, y - .02 * u], [x, y + .4 * u]], { w: 1, seed: 15, a: .6 }); }
    if (/^tin5/.test(what)) { const [a, b2] = [J('lHand'), J('rHand')], x = (a[0] + b2[0]) / 2, y = (a[1] + b2[1]) / 2 - .01 * u; el(x, y + .008 * u, .058, .026, '#87a58c'); el(x, y - .006 * u, .058, .026, what === 'tin5' ? '#a9c5a6' : '#f1ead6'); if (what === 'tin5') { const q = [[x - .058 * u, y - .012 * u], [x + .058 * u, y - .016 * u], [x + .058 * u, y], [x - .058 * u, y + .004 * u]]; shape(g, q, '#e4ddc9', { straight: true }); } else for (const [dx, dy] of [[-.026, -.008], [0, -.014], [.024, -.006], [-.008, .002]]) el(x + dx * u, y + dy * u, .012, .006, '#fbf5e2'); }
  });
  // what isn't a choice yet, and is asked for all the same
  addEventListener('keydown', e => { const w = the5; if (e.key !== ' ' || e.repeat || !w || !ours(w) || w.bout || w.finale || w.watch5 && !w.watch5.done || w.nearest() || !Object.keys(w.hot).length) return; const S = w.set.spots, id = ['front-door', 'corridor-end', 'midwives-out'].find(n => S[n] && Math.abs(S[n].x - w.b.x) < .6) || Object.keys(S).find(n => Math.abs(S[n].x - w.b.x) < .45) && 'thing'; if (id && w.t - (w.early5 || -9) > 2) { w.early5 = w.t; w.remark(id, 'early'); } }, true);
  joinWalk5(W); joinBeside(W); void HOLD; void begins5; void breathAt; void midwives; void step5; void at5; void WATCHED5;
}
