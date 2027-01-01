// Chapter four, Mooring, his half, on the same engine and in the manner of chapter5.js.
//   - ?chapter=4 opens it at the start: she walks along the street to the school's gate, and in to Piet's classroom. The from= names are in FROM4.
//   - The files: -clip (the tracked passage), -phrase (round two, and the slip), -rounds (the other four), -top (from the top, by heart), -watched, -people, -sets, -words, -walk (the street). The story is story/chapter4.ink, with story/chapter4-asks.ink for what Piet asks when the half is learned.
//   - The way in for players is open (SHUT4 = false, on the developer's word, 1 January).
//   - Touches nothing when chapter one, two or three is open.
import { World } from './world.js';
import { SETS, CARDS } from './sets.js';
import { rooms } from './rooms.js';
import { BOUTS, KINDS } from './bout.js';
import { HOW, OPEN, PLACES } from './how.js';
import { saveAs } from './saved.js';
import { eightPairs } from './front.js';
import { clamp, lerp, smooth, letter } from './draw.js';
import { joinBeside } from './beside.js';
import { offerAgain } from './again.js';
import { BY_HEART } from './heart.js';
import { SETS4, CARDS4, fit4, drawPlank, drawFoldShade, below4, drawDesk, drawPaperOnDesk, drawDoor4, drawPrint4, drawBag4 } from './chapter4-sets.js';
import { Phrase4, PHRASES4, listen4, strip4, view4, FOLD_FRAME, LAST4, TO4 } from './chapter4-phrase.js';
import { wear4, begins4 } from './chapter4-clip.js';
import { Round4, ROUNDS4, sitView } from './chapter4-rounds.js';
import { Top4, TopHeart4, HisHeart4 } from './chapter4-top.js';
import { wear5 } from './chapter5-clip.js';
import { pool } from './chapter5-sets.js';
import { soft3 } from './chapter3-move.js';
import { ENDINGS4, CLOSE4 } from './chapter4-words.js';
import { PEOPLE4, place4, go4, walk4, seat4, aside4, stay4, walking4, lift4, wrist4, drawPerson4, drawRope4, noise4 } from './chapter4-people.js';
import { coatOff, coatOn, coatWait } from './chapter3-coat.js';
import { begin4, watch4On, endWatch4, watch4View, farEnd } from './chapter4-watched.js';
import { joinWindow4 } from './chapter4-window.js'; /* the look out of the classroom window */
import { joinWalk4 } from './chapter4-walk.js'; /* the street outside the school: it puts itself into SETS4 */
import { OTHERS } from './company.js';
import PIET from '../art/front/piet.webp';

// ---- which chapter ----
const Q = new URLSearchParams(location.search);
const shelf = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* private window */ } },
};
const OPENED = 'marking-chapter', KEY4 = 'marking-play-4-1', CARRY4 = 'marking-carry-4';
const alone4 = { laying_out: 'restore', herring: 'restore', letter: 'taken', theory: 'count', mooring_noor: 'restore', envelope: 'taken', saw_eggcup: true, c04_saw_window: false };
// what goes on from chapter three, and what it is called here. Kept from chapter three's closing card, and read when the chapter is opened from there, and not by ?chapter=4
const KEEP4 = { ...Object.fromEntries(['heed_knee', 'heed_spine', 'heed_breath', 'heed_hands', 'heed_ear', 'laying_out', 'herring', 'letter', 'theory', 'asked', 'told', 'facing', 'saw_shirt', 'sure_laying_out', 'sure_herring', 'mooring_noor', 'sure_mooring_noor', 'envelope', 'saw_eggcup'].map(k => [k, k])), c03_oskar: 'c04_oskar', c03_saw_window: 'c04_saw_window' };

// The way in is shut to players: no button on chapter three's closing card, and no saved-chapter hijack.
// Only ?chapter=4 and its ?from= open it. Set it to false, and nothing else: the first page offers the chapter, chapter three's card goes on to it, and which.js gives it the modelled figure.
export const SHUT4 = false;

let the4 = null;
// the thing that was looked at closely last
let close4 = '';

// Go through the story, taking the first answer every time, until a line that matches has gone by
const skipTo = (re, then) => tale => {
  for (let guard = 0; guard < 400; guard++) { const ch = tale.choices(); if (ch.length && !tale.more) { tale.choose(ch[0].i); continue; } const l = tale.next(); if (!l || re.test(l.text)) break; }
  then?.();
};

// She is sitting on the rug with her arms round her head, as round one leaves her
function fold4(w) {
  const X = w.shown ||= {}, D = w.set.dance, b = w.b;
  Object.assign(X, { folded: 1, beside: 0, atDesk: 0, coatOff: 1, bare: 1 });
  b.place(D.x, D.z, 0);
  b.clip4 = still4(D, FOLD_FRAME);
  b.clip4Cut = true;
  wear4(w, b, .016);
  w.straight = .25;
}
const still4 = (D, f, desk = 0) => ({ f, place: { x: D.x, z: D.z, ref: FOLD_FRAME, turn: 0, scale: 1 }, own: null, loud: 0, peek: 0, desk, stands: 0 });

const bare4 = o => { if (the4) Object.assign(the4.shown ||= {}, o); }, inHall = (who = {}) => () => { bare4({ coatOff: 1, bare: 1, pietBare: 1, who: { Piet: 'byPiet', Noor: 'foot', Pell: 'bench3', Bruno: 'bench1', ...who } }); if (the4) place4(the4); }, asked4 = () => { inHall({ Piet: { x: 8.1, z: 1.42, face: 1.2, sit: 1 }, Noor: { x: 7.93, z: .92, face: 1.9 } })(); if (the4) { the4.shown.all = 1; the4.b.place(6.16, the4.b.z, .55); the4.cam = the4.camAt(); } }; /* asked4: where the sixteen counts leave them, and he has sat down */
export const FROM4 = {
  'school-street': ['school_street', 'blank', { ...alone4 }],
  classroom: ['piet_classroom', 'blank', { ...alone4 }],
  wait: ['piet_classroom', 'piet-classroom', { ...alone4, c04_stage: 'learn' }, skipTo(/do the bang/, () => { if (the4) { fold4(the4); the4.shown.who = { Piet: 'rug', Bruno: 'pattern' }; place4(the4); } })],
  things: ['piet_classroom.things', 'piet-classroom', { ...alone4, c04_stage: 'things' }, () => { bare4({ coatOff: 1, bare: 1, atDesk: 1 }); if (the4) { const D = the4.set.dance, q = D && begins4(the4, LAST4, still4(D, LAST4).place); if (q) the4.b.place(q.x, q.z, 0); } }],
  'school-hall': ['hall', 'piet-classroom', { ...alone4, c04_stage: 'talk', c04_objects: 2 }, () => bare4({ coatOff: 1, bare: 1 })],
  leap: ['hall', 'school-hall', { ...alone4, c04_stage: 'floor', c04_objects: 2 }, skipTo(/mark the fours with my foot/, inHall())],
  back: ['hall', 'school-hall', { ...alone4, c04_stage: 'floor', c04_objects: 2 }, skipTo(/I had you by the wrist/, inHall())],
  all: ['hall', 'school-hall', { ...alone4, c04_stage: 'floor', c04_objects: 2 }, skipTo(/start when she starts/, inHall())],
  'piet-asks': ['piet_asks', 'school-hall', { ...alone4, c04_stage: 'floor', c04_objects: 2, sure_mooring_piet: .9 }, asked4],
  'piet-decision': ['piet_decision', 'school-hall', { ...alone4, c04_asked: true, c04_stage: 'floor', c04_objects: 2, sure_mooring_piet: .9 }, asked4],
  report: ['report', 'school-hall', { ...alone4, c04_stage: 'decide', c04_objects: 2, sure_mooring_piet: .9, mooring_piet: 'restore' }, inHall()],
};

const test = Q.get('test'), asked = Q.get('chapter'), ch = Q.get('ch');
export const FOUR = !test && !!window.MARKING_STORY_4 && (asked === '4' || Q.get('from') in FROM4 || (!SHUT4 && !asked && !Q.get('from') && (ch === '4' || (!ch && shelf.get(OPENED) === '4'))));

const openCh = (n, keep) => {
  const u = new URL(location.href);
  for (const k of ['from', 'as', 'chapter', 'ch']) u.searchParams.delete(k);
  u.searchParams.set('ch', n);
  shelf.set(OPENED, n === '1' ? null : n);
  if (n === '4' && !keep) shelf.set(KEY4, null);
  location.replace(u);
};
if (!SHUT4 && !FOUR && window.MARKING_STORY_4 && !test) (OPEN.more ||= []).push({ label: 'or go to 4. Mooring, his half', go: () => openCh('4', true) });

const showing = (id, memory, music) => ({ id, memory,
  dress(w) { endWatch4(w); w.keep4 = null; w.walks4 = {}; for (const P of [{ b: w.b }, ...Object.values(w.people || {})]) { const b = P.b; P.gone = 0; b.release(); b.clip4 = b.clip4Was = b.clip4Fade = b.clip5 = null; b.clip4Cut = true; if (b.soft3) b.soft3.cut = null; } Object.assign(w.shown ||= {}, { coatOff: 1, bare: 1, pietBare: 1, who: { Piet: 'bench2', Noor: 'byNoor', Bruno: 'bench1', Pell: 'bench3' } }); place4(w); w.dance4 = music; },
  stands(w) { const S = w.watch4; for (const n of Object.keys(S.on)) if (w.people[n]) w.people[n].b.release(); return Object.entries(S.on).map(([n, s]) => [n === 'Berit' ? w.b : w.people[n].b, s]); },
  end(w) { endWatch4(w); w.dance4 = null; w.walks4 = {}; for (const P of Object.values(w.people)) { P.b.clip4 = null; P.b.release(); } } });
const SHOWINGS = { restore: w => showing('mooring-piet-restored', .1, w.noor4 === 'restore' ? 'mooring-together' : 'mooring-piet-certain'), leave: () => showing('mooring-piet-left', 1, null), remake: () => showing('mooring-piet-remade', .1, 'mooring-piet-remade') };
export function closing4(tale, sheet, again) {
  if (!FOUR) return false;
  if (the4) the4.said = null;
  const { c, el } = sheet('close', '4. Mooring, his half'), way = tale.get('mooring_piet');
  el('p', '', ENDINGS4[way] || ''); el('p', '', CLOSE4.knee);
  c.append(eightPairs(4));
  el('p', 'last', CLOSE4.last);
  const b = el('button', '', 'Begin it again'); b.onclick = again;
  if (the4?.set.id === 'school-hall' && SHOWINGS[way]) { the4.noor4 = tale.get('mooring_noor'); offerAgain(the4, c, b, SHOWINGS[way](the4)); }
  const prev = el('button', '', SHUT4 ? 'Back to the first chapter' : 'Back to the third chapter'); prev.onclick = () => openCh(SHUT4 ? '1' : '3'); prev.style.marginLeft = '8px';
  c.tabIndex = -1;
  c.focus({ preventScroll: true });
  return true;
}

export function onward4(tale) {
  if (tale && window.MARKING_STORY_4) { const v = {}; for (const k in KEEP4) { const x = tale.get(k); if (x !== undefined && x !== null) v[KEEP4[k]] = x; } shelf.set(CARRY4, JSON.stringify(v)); }
  const card = document.getElementById('close'); if (SHUT4 || !window.MARKING_STORY_4 || !card) return;
  const b = document.createElement('button'), first = card.querySelector('button'), last = card.querySelector('.last'); b.textContent = 'Go on to the fourth chapter'; b.style.marginRight = '8px'; b.onclick = () => openCh('4');
  if (last) last.textContent = last.textContent.replace(' The rest is being made.', ''); card.insertBefore(b, first);
}

// ---- the way in: the first line waits until she has walked in past the desk ----
export function before4(l, w, took) {
  if (!FOUR) return null;
  const busy = coatWait(l, w); if (busy) return busy; /* she is still at her coat */
  if (/^Don't look at me/.test(l.text || '') && w.set.id === 'school-hall' && Object.values(w.people || {}).some(P => !P.gone)) { const t0 = w.t; return { quiet: 1, test: () => w.t - t0 > 9 || !Object.values(w.people || {}).some(P => !P.gone) }; } /* whoever is going out by the door that she goes out by is out of it first */
  if (w.set.doors && w.people?.Piet) { const Q = w.people, t0 = w.t, going = n => !Q[n] || Q[n].gone, there = () => ['Piet', 'Noor'].every(n => going(n) || Q[n].b.z > 0 && Math.abs(Q[n].b.x - w.set.at.door1.x) < 1.7); /* what is told of the two at the door is told when it is seen: they have a way to go to it, longer than it takes to read how they went */
    if (/^They get to it together/.test(l.text || '') && !there()) return { quiet: 1, test: () => w.t - t0 > 6 || there() };
    if (/^My report.s been in my bag/.test(l.text || '') && !(going('Piet') && going('Noor'))) return { quiet: 1, test: () => w.t - t0 > 6 || going('Piet') && (going('Noor') || Q.Noor.b.z < .1) }; }
  const s = l.tags.scene, now = w.set.id, gate = SETS4[s]?.gate;
  if (gate == null || !l.tags.until || (now === s && !(took?.gated && w.b.x >= gate))) return null;
  if (now !== s) w.go(s);
  return { test: () => w.b.x < gate, way: SETS4[s].way, to: gate - .3 };
}

// ---- who is talking: the picture takes in somebody who speaks from outside it, and she turns to them. It stays so until she walks ----
// The picture is kept here, for both figures. Her turning is done here for the flat figure only: the modelled one turns by modelled/four.js (faces()), which knows more about it (she hears two lines before she looks up from what she has gone to, and doesn't turn to and fro between two people). The names kept on the world are not those of that file: it has a with4 and a talk4 of its own
const talk4 = (w, l) => { const t = l.tags; if (t.scene || t.learn || t.dance) w.inView4 = w.third4 = null; w.talker4 = l.who && l.who !== 'Berit' && w.people?.[l.who] ? l.who : l.voice ? null : w.talker4; };
function heard4In(w) { // one frame of it: whoever speaks is added once they are seen to be outside
  const P = w.people?.[w.talker4]; if (!P || P.gone || w.bout || w.watch4 && !w.watch4.done || w.keep4) return;
  const V = w.at(P.b.z); if (w.inView4 || V.x(P.b.x - .3) < 0 || V.x(P.b.x + .3) > w.W) { const L = w.inView4 ||= []; if (L.at(-1) !== w.talker4) w.inView4 = [...L.filter(n => n !== w.talker4), w.talker4].slice(-2); }
}
function talkView4(w) {
  if (!w.inView4 || w.bout || Object.values(w.hot).some(c => c.decision)) return null;
  const on = n => { const P = w.people?.[n]; return P && !P.gone ? [P.b, .36, .36] : null; }, wide = L => { let a = 1e9, b = -1e9; for (const [q, l, r] of L) { const V = w.at(q.z); a = Math.min(a, V.x(q.x - l)); b = Math.max(b, V.x(q.x + r)); } return b - a > w.W; };
  let L = w.inView4.map(on).filter(Boolean); if (!L.length) return null; const me = [w.b, .36, .36], all = [...L, me], last = L.at(-1), two = [last, me];
  L = !wide(all) ? all : !wide(two) ? two : !wide(L) ? L : [last]; return w.hold_(L, .5);
}
function turn4(w) { if (w.modelled) return; const b = w.b, P = w.people?.[w.talker4], K = w.keys; if (!P || P.gone || w.bout || w.watch4 || w.keep4 || w.path || K.left || K.right || b.clip4 || b.task || b.hands.l || b.hands.r || w.shown?.folded || Math.abs(b.vx) > .05) return; const dx = P.b.x - b.x; if (Math.abs(dx) < .25) return; b.face = dx > 0 ? .35 : Math.PI - .35; b.look = { x: P.b.x, y: P.b.sit || P.b.chair ? 1 : 1.45, z: P.b.z }; }

// ---- small things that somebody does with their hands: who, for how long, and what (k: how far on, 0 to 1). They come and go gradually because the body's own hands do ----
const does = (w, who, len, f, wait = 0) => (w.acts4 ||= []).push({ who, len, f, t: -wait });
const out = (p = [.44, 1.12, .12], palm = [0, 0, -1]) => ({ p, dir: [1, .05, 0], palm, curl: .25 });
function acts4(w, dt) {
  const L = w.acts4 || []; w.acts4 = L.filter(A => { A.t += dt; const b = A.who === 'Berit' ? w.b : w.people?.[A.who]?.b; if (!b || A.t < 0) return !!b; const over = A.t >= A.len; if (over) { b.hands = { l: null, r: null }; b.want.fold = 0; A.end?.(); } else A.f(b, A.t / A.len, A.t); return !over; });
}
// ---- out by one of the hall's doors, or in: they walk to it, it opens, and they go through it into the dark ----
function through(w, n, i, o = {}) { const P = w.people?.[n]; if (!P || P.gone) return; (w.shown.who ||= {})[n] = o.gone ? 'gone' : 'in' + i; const last = o.gone ? 'gone' : 'in' + i;
  go4(w, n, 'door' + i, { v: o.v || 1.45, last, then: () => { P.door4 = i; noise4(w.sound, 'door', .5); w.after_(.35, () => { const back = P.turn4; P.turn4 = null; if (back && !o.gone) { w.after_(.2, () => { P.door4 = -1; back(); }); return; } /* he has looked in, and it is the wrong one */ go4(w, n, 'in' + i, { v: 1.2, through: 1, last, then: () => { P.door4 = -1; if (o.gone) P.gone = 1; o.then?.(); } }); }); } }); }
function backOut(w, n, i, then) { const P = w.people?.[n]; if (!P || P.gone) return; P.turn4 = null; const to = w.walks4[n]; if (P.b.z > .3 && (to ? to.h === w.set.at['door' + i] : P.door4 === i)) { P.turn4 = then; return; } /* not in yet: as soon as the door is open */ const go = () => { P.door4 = i; w.after_(.3, () => go4(w, n, 'door' + i, { v: 1.2, through: 1, last: 'gone', then: () => { P.door4 = -1; then(); } })); }; if (walking4(w, n)) w.after_(.3, function wait() { walking4(w, n) ? w.after_(.3, wait) : go(); }); else if (P.b.z > 0) then(); else go(); }

// ---- who goes out at the end, by which door, and with what ----
const when = (w, test, f, most = 12) => { const id = w.set.id, t0 = w.t, again = () => { if (w.set.id !== id) return; test() || w.t - t0 > most ? f() : w.after_(.1, again); }; again(); };
// how far from Berit a place is as it is seen, in metres of the line that she walks on: whoever stands there further back is behind her when it is less than about three quarters
const seenAt = (w, x, z) => Math.abs(w.at(w.b.z).x(w.b.x) - w.at(z).x(x)) / w.S;
const WAYS4 = ['way1', 'way2'];
// They come out again, and each goes to one side of the right door: he to the side that is his, or to the other if she stands before it, for he is talking. And there they wait for each other
function rightDoor(w) {
  const who = w.shown.who, P = w.people, D = w.set.at, i = +(/^in(\d)$/.exec(who.Piet)?.[1] ?? w.his4 ?? 2), near = i ? 1 : 0, mine = P.Piet?.b.z > 0 && WAYS4.includes(who.Piet) ? who.Piet : WAYS4[seenAt(w, D[WAYS4[near]].x, D[WAYS4[near]].z) < .75 ? 1 - near : near], hers = WAYS4[1 - WAYS4.indexOf(mine)];
  backOut(w, 'Piet', i, () => go4(w, 'Piet', mine, { v: 1.75, then: () => { const s = Math.sign(D.door1.x - P.Piet.b.x); does(w, 'Piet', 1.7, b => { b.look = null; b.face = s > 0 ? .35 : Math.PI - .35; b.hands = { l: null, r: null, [s > 0 ? 'r' : 'l']: { p: [.42, 1.02, s > 0 ? -.05 : .05], dir: [.9, .1, s > 0 ? -.4 : .4], palm: [0, .8, s > 0 ? -.5 : .5], curl: .15 } }; }); } }));
  w.after_(.2, () => backOut(w, 'Noor', 2 - i, () => go4(w, 'Noor', hers, { v: 1.75 })));
}
// Neither goes first, and so they go in at it one behind the other. Bruno has only just seen it: he is at the shoes when they are through, takes up what they forgot, and runs
function together(w) {
  const P = w.people, X = w.shown, D = w.set.at, who = X.who, k = w.tog4 = (w.tog4 || 0) + 1, mine = () => w.tog4 === k; /* a page opened again at this line tells it twice, and it is the second that counts */
  Object.assign(who, { Piet: 'gone', Noor: 'gone', Bruno: 'gone' }); /* and a page opened again after it doesn't find them waiting there */
  const at = n => !P[n] || P[n].gone || !walking4(w, n) && P[n].b.z > 0 && Math.abs(P[n].b.x - D.door1.x) < 1.2, go = n => { if (P[n]) P[n].b.hands = { l: null, r: null }; through(w, n, 1, { gone: 1 }); };
  when(w, () => at('Piet') && at('Noor'), () => { if (!mine()) return; go('Piet'); w.after_(.55, () => go('Noor')); });
  const B = P.Bruno; if (!B || B.gone) return; when(w, () => P.Noor?.door4 === 1 || P.Noor?.gone, () => mine() && go4(w, 'Bruno', 'shoes', { v: 2.4, last: 'gone', then: () => { const b = B.b, lay = (x, y) => ({ x: D.door1.x + x, y, z: D.door1.z + .12, dir: [.3, -1, 0], palm: [0, 0, -1], curl: .8 }), l = lay(.80, .13), r = lay(1.18, .13);
    b.do({ len: .95, fold: [[.42, b.foldFor(r, 1)], [.56, b.foldFor(r, 1)], [.95, 0]], l: [[.42, l], [.56, l], [.95, null]], r: [[.42, r], [.56, r], [.95, null]], at: [[.5, () => { B.hold = 'shoes4'; w.sound.foot('boards', .2); }]], then: () => through(w, 'Bruno', 1, { gone: 1, v: 2.4 }) }); } }), 20);
}
// Pell's bag stands by the end of the bench. The report is taken out of it, and at the end the bag goes too
const atBag = (w, up, f) => { const b = w.people.Pell.b, B = w.set.bag, h = { x: B.x - .03, y: up, z: B.z + .04, dir: [.25, -1, 0], palm: [0, 0, 1], curl: .5 }, k = b.foldFor(h, -1); b.do({ len: 1.5, fold: [[.6, k], [.9, k], [1.5, 0]], l: [[.6, h], [.9, h], [1.5, null]], at: [[.75, f]] }); };
function fromBag(w) { const P = w.people?.Pell, X = w.shown; if (!P || P.gone || X.took4) return; X.took4 = 1; P.b.look = null; go4(w, 'Pell', 'atBag', { v: 1.2, then: () => atBag(w, .26, () => { P.hold = 'report4'; w.sound.make('paper', { level: .25 }); }) }); }
function homeAgain(w) { const P = w.people?.Pell; if (!P || P.gone) return; w.shown.who.Pell = 'gone'; go4(w, 'Pell', 'atBag', { v: 1.45, last: 'gone', then: () => { atBag(w, .36, () => { P.hold = null; w.shown.bag4 = 1; }); when(w, () => !P.b.task, () => through(w, 'Pell', 1, { gone: 1 })); } }); }

export function tell4(l, { tale } = {}) {
  if (!FOUR || !the4) return;
  // What Piet asks when the half is learned is in a knot of its own, which chapter4.ink does not go to (story/chapter4-asks.ink)
  if (/^So how do we do your half/.test(l.text || '') && tale && tale.get('c04_asked') === false) { tale.ink.ChoosePathString('piet_asks', false); const n = tale.next(); if (n) { for (const k in l) delete l[k]; Object.assign(l, n); } }
  if (l.tags.chapter && asked !== '4' && !Q.get('from') && tale) { let v = null; try { v = JSON.parse(shelf.get(CARRY4)); } catch { /* none */ } for (const k in v || {}) tale.set(k, v[k]); }
  const t = l.tags, w = the4, X = w.shown ||= {}, said = l.text || '', act = t.act, P = n => w.people?.[n], hold = (n, what) => { if (P(n)) P(n).hold = what; };
  w.noor4 = tale?.get('mooring_noor'); w.meet4 = tale?.get('c04_stage') === 'meet'; w.dance4 = null; if (t.dance && t.music && t.music !== 'off') { w.dance4 = t.music; delete t.music; } /* the music begins when they are all in their places */
  if (t.object) close4 = t.object;
  talk4(w, l);
  /* (when the rope has been let go of it lies there while they talk, and until they go: see farEnd) */
  if (w.watch4?.done && (act || t.learn || t.dance || t.scene || /didn.t say sorry|having an evening off/.test(said) && w.watch4.id !== 'mooring-piet-left')) endWatch4(w);
  if (w.keep4 && !/^She has you by the wrist|This is how we.d do it/.test(said)) w.keep4 = X.keep4 = null;
  // What she takes off, and puts on again to go. Each behind a held picture, and everybody is where they were
  if (/^Of course\. That's Bruno/.test(said) && !X.coatOff) w.modelled ? coatOff(w) : w.cut(() => { X.coatOff = 1; }, .45); /* a modelled one takes it off in sight, and lays it down: chapter3-coat.js */
  if (t.learn && !X.coatOff && w.set.desk) X.coatOff = 1; /* whatever has been said: nobody dances in a coat */
  if (/^Shoes off in the hall/.test(said) && (!X.bare || !X.pietBare)) w.cut(() => { X.bare = X.pietBare = 1; }, .45);
  if (/^Don't look at me/.test(said) && w.set.id === 'school-hall') w.cut(() => { if (w.modelled) coatOn(w); else X.coatOff = X.bare = 0; }, .45);
  // ---- the classroom ----
  if (act === 'late-hand') { does(w, 'Berit', .9, b => { const p = P('Piet'); if (p) b.face = p.b.x > b.x ? .2 : Math.PI - .2;  b.hands = { l: null, r: out([.4, 1.05, .14]) }; }); does(w, 'Piet', 2.4, b => { b.look = { x: w.b.x, y: 1.4, z: w.b.z }; b.hands = { l: null, r: out([.46, 1.1, .12]) }; }, 1); }
  if (/^It's two pairs of feet and an arrow/.test(said)) go4(w, 'Piet', 'board');
  if (/^That's me, coming down/.test(said)) does(w, 'Piet', 2.6, b => { b.hands = { l: null, r: { p: [.42, 1.4, .3], dir: [.8, .4, -.4], palm: [0, -1, 0], curl: .1 } }; }, .6);
  if (act === 'plank-up') { X.beside = 0; /* the picture goes over to the plank, and she and Piet are where they were */ X.who.Piet = 'rug'; X.plank = 1; w.sound.make('chair', { level: .2 }); }
  if (/^Sit down and finish your pattern/.test(said)) { X.plank = 0; go4(w, 'Bruno', 'pattern'); go4(w, 'Piet', 'desk'); w.plankState.target = -1; }
  if (act === 'bruno-off' && P('Bruno')) { noise4(w.sound, 'horn', 1); X.plank = 0; hold('Bruno', 'pattern4'); X.coat4 = 1; go4(w, 'Bruno', 'marked', { v: 1.6, last: 'gone', then: () => { does(w, 'Bruno', 1.3, (b, k) => { if (k > .78) hold('Bruno', null); b.hands = k < .45 ? { l: { p: [.3, .98, -.03], dir: [.6, .3, .7], palm: [0, 0, 1], curl: .5 }, r: { p: [.3, .98, .05], dir: [.6, .3, -.7], palm: [0, 0, -1], curl: .5 } } : { l: null, r: { p: [.08, .86, .17], dir: [.25, -1, 0], palm: [0, 0, -1], curl: .4 } }; }); /* folded small, and into his pocket: he has it with him in the hall */ w.acts4.at(-1).end = () => { hold('Bruno', 'coat4'); go4(w, 'Bruno', 'out', { v: 1.9, last: 'gone', then: () => { P('Bruno').gone = 1; } }); }; } }); }
  if (act === 'letter-given' && P('Piet')) { does(w, 'Berit', 1.1, b => { b.hands = { l: null, r: out() }; }); does(w, 'Piet', 1.4, b => { b.hands = { l: null, r: out() }; }, .4); w.after_(.9, () => hold('Piet', 'letter4')); X.letter4 = 1; w.after_(2, () => { if (w.set.id === 'piet-classroom') go4(w, 'Piet', 'chair'); }); } /* the chair is his place once he sets out for it: said at once, he was put on it without a walk */
  // ---- the hall ----
  if (act === 'letter-back') { hold('Piet', 'letter4'); does(w, 'Piet', 5, b => { b.look = { x: w.b.x, y: 1.4, z: w.b.z }; b.hands = { l: null, r: out([.4, 1.2, .16]) }; }); } if (/^It's wrong, though/.test(said)) hold('Piet', null);
  if (act === 'note-over' && P('Noor')) { hold('Noor', 'note4'); go4(w, 'Noor', 'byPiet', { then: () => { does(w, 'Noor', 1.2, b => { b.hands = { l: null, r: out() }; }); w.after_(.8, () => { hold('Noor', null); hold('Piet', 'note4'); does(w, 'Piet', 5, b => { b.hands = { l: null, r: { p: [.34, 1.3, .06], dir: [.6, .6, 0], palm: [-1, 0, 0], curl: .4 } }; }); }); } }); }
  if (/^You knew\? I've told/.test(said)) hold('Piet', null);
  if (/^So how do we do your half/.test(said) && X.who?.Piet === 'bench2') go4(w, 'Piet', 'west'); /* he stands up for it, and to the side: on the bench he would be behind her while he speaks */
  if (l.who === 'Berit' && !w.watch4 && P('Piet') && w.set.doors && tale?.get('c04_stage') === 'decide' && tale.get('mooring_piet') && Math.abs(P('Piet').b.x - w.b.x) > 3) go4(w, 'Piet', { x: w.b.x + 1.6 * Math.sign(P('Piet').b.x - w.b.x), z: 1.3, face: P('Piet').b.x > w.b.x ? Math.PI - .2 : .2 }); /* she has decided at the rope or at the bars, seven metres off: he comes to hear it */
  if (/^Berit, be Piet\./.test(said)) go4(w, 'Piet', 'aside');
  if (act === 'piet-sits' && P('Piet')) { const b = P('Piet').b; X.all = 1; go4(w, 'Piet', { x: b.x, z: b.z, face: 1.2, sit: 1 }); }
  if (/^You both landed on thirteen/.test(said)) X.all = 1;
  if (/^Piet counts all sixteen/.test(said)) w.lips4 = { t: 0 };
  // ---- and out ----
  if (/^(You both landed|I could have reached|You didn.t say sorry)/.test(said) || /^When does he come on/.test(said)) w.focus4 = 'both'; if (/^He comes down on one leg/.test(said)) w.focus4 = 'both'; if (act === 'wrong-doors' || act === 'right-door') w.focus4 = 'Piet'; if (/^They get to it together/.test(said)) w.focus4 = 'door'; if (act === 'report-out' || t.scene) w.focus4 = null;
  if (act === 'wrong-doors') { w.lips4 = null; const i = w.his4 = seenAt(w, w.set.at.door2.x, w.set.at.door2.z) < .8 ? 0 : 2; /* not by the one that Berit stands in front of: he says it there */ through(w, 'Noor', 2 - i, { v: 1.75 }); through(w, 'Piet', i, { v: 1.75 }); }
  if (act === 'right-door') rightDoor(w);
  if (/^They get to it together/.test(said)) together(w);
  if (/^My report.s been in my bag/.test(said)) fromBag(w);
  if (act === 'report-out' && P('Pell')) { fromBag(w); when(w, () => !P('Pell').b.task && !walking4(w, 'Pell'), () => go4(w, 'Pell', { x: clamp(w.b.x + (w.b.x > 6 ? -1 : 1), .8, 11), z: 1.65, face: w.b.x > 6 ? .3 : Math.PI - .3 }, { then: () => { does(w, 'Pell', 2, b => { b.hands = { l: out([.42, 1.1, -.12], [0, 0, 1]), r: null }; }); does(w, 'Berit', 1.5, b => { b.face = P('Pell').b.x > b.x ? .2 : Math.PI - .2; b.hands = { l: null, r: out([.40, 1.08, .06]) }; }, .5); } })); }
  if (act === 'pell-goes') homeAgain(w); /* he holds it out to be read for as long as she reads it, and puts it back in the bag */
  w.blockIdle = w.set.doors && tale?.get('c04_stage') === 'end' && (!!P('Pell') && !P('Pell').gone || /^Under that|^Fuses/.test(said)); /* her hand doesn't count by itself while Pell has something for her: it was held out for the report long before there was one */
}

export { strip4 };

if (FOUR) {
  window.MARKING_STORY = window.MARKING_STORY_4;
  saveAs(KEY4);
  if (asked === '4') shelf.set(KEY4, null);
  else if (!SHUT4 && !Q.get('from')) shelf.set(OPENED, '4');

  Object.assign(OPEN, {
    chapter: '4. Mooring, his half', face: PIET,
    other: SHUT4 ? { label: 'or go back to 1. Laying Out', go: () => openCh('1') } : { label: 'or go back to 3. Mooring, her half', go: () => openCh('3') },
    more: SHUT4 ? [] : [{ label: 'or go back to 2. Herring', go: () => openCh('2') }, { label: 'or go back to 1. Laying Out', go: () => openCh('1') }],
  });
  Object.assign(CARDS, CARDS4); Object.assign(OTHERS, PEOPLE4);
  Object.assign(rooms, SETS4);
  Object.assign(SETS, SETS4);

  const ALL16 = { hold: 'All sixteen. Noor\u2019s foot comes two counts before each four. Keep → down from seven to twelve.', press: 'All sixteen. Noor\u2019s foot comes two counts before each four. → lasts from seven to twelve.' }; /* nine is a four that begins in the middle of a hold */
  // One sentence on the page, said once (section 11 & brief)
  Object.assign(HOW, {
    up: 'Hold ↑ to go in at the gate.',
    'mooring-wait': {
      hold: 'Wait for the bang. Count two. Then hold ↓.',
      press: 'Wait for the bang. Count two. Then press ↓.',
    },
    'mooring-sit': 'One key at a time, as you know it: down, up, and space to fold.',
    'mooring-leap': { hold: 'Keep → down all the way. Up on ten, and down on her foot.', press: 'Press → once. Up on ten, and down on her foot.' },
    'mooring-back': 'Wait for Noor\u2019s foot. Count two. Then ↑, space, and →.',
    'mooring-piet': ALL16, 'piet-again': ALL16,
    'piet-top': 'Each part has the keys you learned it with.', 'piet-heart': BY_HEART, 'piet-top-heart': BY_HEART,
  });

  // Only the egg cup has a back to be seen here. The clock has one side and the chair has no picture at all, so nothing is said about turning them over
  const turn = HOW.turn;
  Object.defineProperty(HOW, 'turn', { get: () => close4 === 'chalk-egg-cup' ? turn : undefined });

  // what the places are called when the page says the way
  Object.assign(PLACES, {
    blackboard: 'the blackboard', 'chalk-egg-cup': 'the egg cup', 'fast-clock': 'the clock', 'big-chair': 'Piet\u2019s chair', 'classroom-door': 'the door',
    'hall-floor': 'the middle of the floor', 'wall-bars': 'the wall bars', 'school-gate': 'the open gate', 'tug-rope': 'the rope', 'hall-door': 'the door',
  });

  Object.assign(KINDS, { phrase4: Phrase4 });
  for (const k in PHRASES4) BOUTS[k] = { kind: 'phrase4', as: 'phrase', ...PHRASES4[k] };
  KINDS.round4 = Round4; KINDS.top = Top4; KINDS.heart = function (w, id, data, o) { return id === 'piet-heart' ? new HisHeart4(w, id, data, o) : new TopHeart4(w, id, data, o); };
  for (const k in ROUNDS4) BOUTS[k] = { kind: 'round4', as: 'phrase', ...ROUNDS4[k] }; BOUTS['piet-again'] = BOUTS['mooring-piet']; BOUTS['piet-top'] = { kind: 'top' }; BOUTS['piet-heart'] = BOUTS['piet-top-heart'] = { kind: 'heart' };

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
    Object.assign(this.shown ||= {}, { folded: 0, beside: 0, atDesk: 0, bare: 0, pietBare: 0, coatOff: id === 'school-hall' ? 1 : 0 }); /* in the hall she has been pulling on a rope, and her coat is off already */
    this.b.clip4 = this.b.clip5 = null; this.watch4 = this.watch3 = this.keep4 = this.lips4 = this.inView4 = this.talker4 = null; this.acts4 = []; this.doorO4 = [0, 0, 0]; this.bruno4 = null; delete this.shown.who; this.shown.plank = 0; delete this.shown.took4; delete this.shown.bag4; this.his4 = null; this.blockIdle = 0;
    place4(this); this.shownWas = this.shown;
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
  over('remark', function (was, what, how, n) { return was(what === 'piet-again' ? 'mooring-piet' : ours(this) && how === 'try' && DECIDE4[what] || what, how, n); });

  over('playDance', function (was, id, memory) { if (!ours(this) || !begin4(this, id, memory, this.dance4)) { if (ours(this)) this.touching = null; else was(id, memory); } });
  over('startBout', function (was, id, args, fn) {
    if (ours(this)) { if (id === 'mooring-wait') this.shown.beside = 0; endWatch4(this); this.keep4 = null; this.touching = null; this.acts4 = []; if (/top|heart/.test(id)) { go4(this, 'Piet', 'bench2'); go4(this, 'Noor', 'post2'); } if (this.set.id === 'school-hall' && this.shown.atDesk) this.shown.atDesk = 0; }
    return was(id, args, fn);
  });

  const taken4 = w => w.bout?.owns?.() || !!w.shown?.folded || !!w.watch4 && !w.watch4.done || !!w.coat3;
  over('update', function (was, dt) {
    const K = this.keys;
    if (ours(this) && this.shown?.atDesk && !this.bout && (K.left || K.right)) {
      this.shown.atDesk = 0;
      this.b.clip4 = null;
    }
    if (ours(this) && this.keep4 && (K.left || K.right)) this.keep4 = null; if (K.left || K.right) this.focus4 = this.inView4 = this.talker4 = this.third4 = null; /* the picture is hers again as soon as she walks */
    if (ours(this) && taken4(this)) this.keys = {};
    try { was(dt); } finally { if (this.keys !== K) this.keys = K; }
  });
  over('zones', function (was, dt) { if (!ours(this) || !this.finale && !this.watch4) was(dt); });

  // Bruno on the plank. He stands on the far end with the near one up. Half a count before the bang he comes down it to the near end, and goes back up while it rises
  function onPlank(w, dt) {
    const P = w.people?.Bruno, L = w.bout?.plank || w.plankState, X = w.shown; if (!P || P.gone || !L) return; const b = P.b, B = w.bruno4;
    if (!X.plank) { if (B) { w.bruno4 = null; b.ground = () => P.up ?? 0; } return; } const spotAt = (u, h) => { const q = lerp(300, 490, u), r = lerp(930, 806, u), z = (r - 780) / (284 * .28); void h; return { x: w.set.middle + (q - 985) / 284 / w.set.size(z), z }; };
    if (!B) { const to = spotAt(.74); if (P.stepping) return; P.stepping = 1; go4(w, 'Bruno', { ...to, face: .5 }, { v: 1, last: 'pattern', then: () => { P.stepping = 0; w.bruno4 = { u: .74, hop: 0 }; if (!w.bout) L.target = 1; } }); return; }
    const F = w.bout instanceof Phrase4 ? w.bout : null; let rem = 9; if (F) { if (F.state === 'folded' && !F.bangFallen) rem = F.callAt - F.clock; else if (F.running && !F.midBangDone) rem = 7 - F.c; }
    const hopping = rem < .55 && rem > -.2, to = hopping ? .16 : L.target > 0 ? .74 : .16, v = hopping ? 2.6 : .75; const was = B.u; B.u += clamp(to - B.u, -v * dt, v * dt); B.hop = hopping ? Math.max(0, Math.sin(clamp(1 - rem / .55) * Math.PI)) * .16 : Math.max(0, B.hop - dt); const up = (clamp(L.tilt, -1, 1) + 1) / 2, y = .04 + .154 * B.u + up * lerp(.28, -.19, B.u) + B.hop, s = spotAt(B.u);
    b.ground = () => y; b.gy = y; b.x = s.x; b.z = s.z; b.vx = b.vz = 0; b.face = .5; if (Math.abs(B.u - was) > .001 && !hopping) b.phase = (b.phase + dt * 1.1) % 1; b.want.kneel = 0; b.look = { x: w.b.x, y: .7, z: w.b.z }; b.hands = hopping || up > .9 && !F ? null || { l: null, r: null } : { l: null, r: null };
  }
  // Piet looks at whoever speaks to him about a second after everybody else does, until he has landed on time
  function late(w) { const P = w.people?.Piet; if (!P || P.gone || w.shown.all) return; const b = P.b, Q = w.saw4 ||= []; Q.push([w.t, b.look]); while (Q.length > 1 && w.t - Q[1][0] > 1) Q.shift(); b.look = Q[0][1]; }

  over('dancing', function (was, dt) {
    was(dt);
    if (!ours(this)) return;
    if (this.shownWas !== this.shown) { this.shownWas = this.shown; this.keep4 = this.shown.keep4 || null; /* a game opened again while Noor has her by the wrist: they are as they were */ if (!this.shown.who) this.shown.who = null; if (!this.bout) { this.bruno4 = null; const held = Object.values(this.people || {}).map(q => [q.name, q.hold]), door = this.set.doors && /^They get to it together/.test(window.MARKING?.line?.text || '') && this.shown.who; if (door) Object.assign(door, { Piet: 'way2', Noor: 'way1', Bruno: 'bench1' }); place4(this); for (const [n, h] of held) if (this.people[n]) this.people[n].hold = h; if (door) together(this); if (this.shown.took4 && !this.shown.bag4 && this.people.Pell && !this.people.Pell.gone) this.people.Pell.hold = 'report4'; if (this.shown.plank) { const P = this.people.Bruno; P.b.want.sit = P.b.sit = 0; } } else if (!this.people?.Piet) place4(this); }
    const b = this.b, D = this.set.dance, X = this.shown || {}, P = this.plankState, B = this.bout, ps = Object.values(this.people || {}).filter(q => !q.gone);
    this.doorO4.forEach((_, i) => { const n = ps.some(q => q.door4 === i && this.set.doors && Math.abs(q.b.x - this.set.at['door' + i].x) < .8 && q.b.z < 1.2); /* open for whoever is on the way through it, and shut again behind them */ this.doorO4[i] += clamp((n ? 1 : 0) - this.doorO4[i], -dt / .5, dt / .35); });
    watch4On(this, dt); acts4(this, dt); aside4(this); walk4(this, dt); seat4(this, dt); heard4In(this); turn4(this); if (this.set.plank) onPlank(this, dt); late(this);
    for (const q of [b, ...ps.map(p => p.b)]) { const own = q.clip4?.own; if (own && own !== B && own !== this.watch4 && own !== this.keep4) q.clip4 = null; if (q.clip5 && q.clip5.own !== B) q.clip5 = null; }
    if (!this.keep4) delete X.keep4; /* keep4: Noor has her by the wrist. She stands by then */
    if (D && this.set.desk && !b.clip4 && !B) { if (X.folded) b.clip4 = still4(D, FOLD_FRAME); } /* a game opened again finds her there */
    if (P && !B) P.tilt += clamp(P.target - P.tilt, -18 * dt, 3.4 * dt);
    if (this.lips4 && (this.lips4.t += dt) > 13.5) this.lips4 = null;
    wear4(this, b, dt); for (const q of ps) wear4(this, q.b, dt); wear5(this, b, dt);
    const N = this.people?.Noor, up = B?.lift || this.watch4?.lift || 0; if (N && !N.gone) { if (up) lift4(this, N.b, up); wrist4(this, 'Noor', (B?.grip?.of ? B.grip : null) /* from the top has a grip of its own, on a key */ || this.watch4?.grip || (this.keep4 && !B ? { of: b, closed: 1 } : null), dt); }
    soft3(this, b, dt); for (const q of ps) soft3(this, q.b, dt);
  });

  over('near', function (was) {
    const v = this.bout?.view?.() || ours(this) && watch4View(this);
    if (v) return v;
    if (this.finale?.kind === 'watched4') return null;
    if (this.set.desk && this.shown?.folded && this.shown.beside) return sitView(this, this.set.dance);
    if (this.set.desk && this.set.dance && (this.shown?.folded || this.shown?.atDesk)) return !this.bout && !this.shown.folded && talkView4(this) || view4(this); /* at the desk too: Piet went to stand behind it, and told Bruno to colour it in from outside the picture */
    if (ours(this) && this.keep4) return this.hold_([[this.b, 1.6, 1.6]], .5);
    if (ours(this) && this.set.doors && this.meet4 && !this.bout && this.people.Piet) return this.hold_([[this.people.Piet.b, .45, .3], [this.people.Noor.b, .3, .45]], .5);
    if (ours(this) && this.set.doors && this.focus4 && !this.bout && this.people?.Piet && !Object.values(this.hot).some(c => c.decision)) { const f = this.focus4, p = this.people.Piet, n = this.people.Noor, d = this.set.at.door1, wide = [[{ x: d.x, z: 1 }, 2, 2]]; /* who is talking, where she isn't: the hall is wider than the picture */
      if (f === 'door') { const L = [[{ x: d.x, z: 1 }, 1.5, 1.5]]; let a = 1e9, c = -1e9; for (const q of [p, n, this.people.Bruno]) { if (!q || q.gone || q.name === 'Bruno' && !walking4(this, 'Bruno')) continue; const M = [...L, [q.b, .5, .5]]; a = Math.min(...M.map(([o, l]) => this.at(o.z).x(o.x - l))); c = Math.max(...M.map(([o, , r]) => this.at(o.z).x(o.x + r))); if (c - a <= this.W) L.push(M.at(-1)); } return this.hold_(L, .5); } /* the door, and whoever is on the way to it: it was there alone, and waited for them */
      if (p.gone) return this.hold_(wide, .5); if (f === 'Piet') return this.hold_([[{ x: p.b.x, z: Math.max(.3, p.b.z) }, 1.6, 1.6]], .5); const near = Math.abs(p.b.x - this.b.x) < 3.4 && Math.abs(n.b.x - this.b.x) < 3.4; const L = [[p.b, .5, .5], [n.b, .5, .5], ...(near ? [[this.b, .4, .4]] : [])], t = this.people[this.third4 = /Bruno|Pell/.test(this.talker4 || '') ? this.talker4 : this.third4]; if (t && !t.gone) { const M = [...L, [t.b, .4, .4]], X = M.map(([o, l, r]) => [this.at(o.z).x(o.x - l), this.at(o.z).x(o.x + r)]); if (Math.max(...X.map(x => x[1])) - Math.min(...X.map(x => x[0])) <= this.W) L.push(M.at(-1)); } /* and Bruno, who says that he'll count, and was half outside it. He stays in it, or it would go to and fro */ return this.hold_(L, .5); }
    return was() || (ours(this) && !this.finale ? talkView4(this) : null);
  });
  over('bodySpot', function (was, id) { const s = was(id); if (s || !ours(this) || id !== 'piet') return s; const P = this.people?.Piet; if (!P || P.gone) return null; const h = this.set.at[this.shown.who?.Piet], q = this.set.id === 'piet-classroom' && h === this.set.at.desk ? this.set.pixel[0](1175) : P.b.x + (this.b.x <= P.b.x ? -.8 : .8), x = clamp(q, ...this.set.bounds); return { x, z: this.set.box[3], face: x < P.b.x ? 0 : Math.PI, look: [P.b.x, 1.5, P.b.z] }; });

  // ---- drawing ----
  over('drawPerson', function (was, g, V, P) { if (!ours(this)) return was(g, V, P); if (P.b.z < -.02 && !this.inside4) return; drawPerson4(this, g, V, P); });
  const saysNumber = (w, g, n, q, big) => { if (!n || !q || q.gone) return; const h = q.b.joint('head'), A = w.at(h[2]); letter(g, String(n), A.x(h[0]), A.y(h[1] + .3 * (q.b.scale || 1), h[2]), Math.max(16, (big ? .34 : .2) * A.S), { color: '#2a2320', align: 'center', a: big ? 1 : .8 }); };
  over('peopleAt', function (was, front, g, V, B) {
    was(front, g, V, B); if (!ours(this)) return; const S = this.set, P = S.plank, Q = this.people || {}, W4 = this.watch4, R = this.bout;
    if (S.under) front.push([-10, () => below4(this, g, V)]);
    if (P) front.push([P.z - .3, () => drawPlank(this, g, V, this.bout?.plank || this.plankState)]);
    if (S.cut) { front.push([S.cut.z, () => drawDesk(this, g, V)]); if (this.shown?.paper) front.push([S.cut.z + .001, () => drawPaperOnDesk(this, g, V)]); }
    if (S.doors) S.doors.forEach((d, i) => front.push([-8 + i * .1, () => drawDoor4(this, g, V, i, this.doorO4[i], () => { for (const q of Object.values(Q)) if (!q.gone && q.b.z < 0 && Math.abs(q.b.x - S.at['door' + i].x) < .8) { this.inside4 = q.inside = 1; try { this.drawPerson(g, this.at(q.b.z), q); } finally { this.inside4 = q.inside = 0; } } })]));
    if (S.bag) { const P = Q.Pell, has = this.shown?.bag4, away = P?.gone; if (!has) front.push([S.bag.z, () => drawBag4(this, g, V)]); else if (P && !away) { const b = P.b, back = b.z < 0; front.push([back ? -7.75 : b.z + .002, () => drawBag4(this, g, V, b, back ? 1 : -1)]); } }
    if (W4?.light) front.push([-9, () => pool(this, g, V, W4.x, W4.z, W4.light)]);
    if (W4?.rope && W4.ready) front.push([1.05, () => { const r = W4.rope, his = r.his && Q.Piet.b.joint('rHand'), p = r.end || (W4.id === 'mooring-piet-restored' ? [9.5, .03, .55] : null), a = r.held = r.hold || !r.held ? farEnd(this, W4) : r.held, z = r.his ? r.mine === false ? r.near : r.near = [...his] : p; if (z) drawRope4(this, g, a, z, { sag: r.his ? .3 : .25, drop: r.drop, first: W4.tied ? 'b' : 'a', tied: W4.tied }); /* tied to the bars it is he who lets it fall, and the knot stays where it is */ }]);
    const n = R?.number || 0; if (n) front.push([40, () => saysNumber(this, g, n, Q.Bruno, n === 13)]); const lips = W4?.lips || this.lips4 && clamp(Math.floor(this.lips4.t / .8) + 1, 1, 16); if (lips) front.push([40, () => saysNumber(this, g, lips, Q.Piet, 0)]);
  });
  // What her feet leave on the floor as she walks: her own soles, and bare ones once her shoes are off. The world keeps a place for each; which foot it was and which way it went are kept beside it
  over('foot', function (was, x, z, v) { was(x, z, v); const p = this.prints.at(-1), b = this.b; if (!ours(this) || !p || p.t !== this.t) return; Object.assign(p, { h: b.heading, left: (z - b.z) * Math.cos(b.heading) - (x - b.x) * Math.sin(b.heading) < 0 ? 1 : 0, bare: this.shown?.bare ? 1 : 0 }); });
  over('print', function (was, g, V, x, z, color, a, ...o) { const p = ours(this) && this.prints.find(q => q.x === x && q.z === z && q.h != null); if (p) drawPrint4(this, g, p, color, a); else was(g, V, x, z, color, a, ...o); });
  over('floorMarks', function (was, g, V, B, D, pt) { was(g, V, B, D, pt); if (!ours(this) || !B || B.over || B.state !== 'place' || !B.startAt) return; const pos = B.startAt, A = this.at(pos.z), x = A.x(pos.x), y = A.y(0, pos.z), u = A.S * .14; g.save(); g.lineCap = 'butt'; for (const c of [1, -1]) { g.strokeStyle = '#b4532f'; g.lineWidth = u * .3; g.beginPath(); g.moveTo(x - u, y - c * u * .5); g.lineTo(x + u, y + c * u * .5); g.stroke(); } g.restore(); });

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
  joinWindow4(W);
  joinWalk4(W); joinBeside(W); void TO4; void stay4; void smooth;
}
