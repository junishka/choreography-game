// Chapter seven, the Holding, on the same engine and in the manner of chapter5.js: its own save, ?chapter=7, and ?from= lock | boards | cabin | bag | slack | holding-stage | holding-asks | curtain | holding-decision | holding-end.
// The story is story/chapter7.ink. What is danced and how is in design/chapter7/plan.md. The files: chapter7-clip (the tracked passage), -phrase (the relay and its strip), -wheel (the round without a dance), -reeds (chapter six's stretch, until it has rounds), -top (from the top), -six (the porters), -watched, -people, -sets, -air (the sounds), -words.
// Who is where, and what has happened, is all in w.shown (X below), because that is what a saved game keeps: arrive() puts everybody where it says.
// It touches nothing while another chapter is open. TO LET PLAYERS IN set SHUT7 to false: onward7() is then a button for the closing card of chapter six
import { World } from './world.js';
import { SETS, CARDS } from './sets.js';
import { rooms } from './rooms.js';
import { BOUTS, KINDS } from './bout.js';
import { OTHERS } from './company.js';
import { Drawn } from './drawn.js';
import { HOW, OPEN } from './how.js';
import { saveAs } from './saved.js';
import { eightPairs } from './front.js';
import { line, shape, clamp, lerp, smooth } from './draw.js';
import { ART } from './art.js';
import { flat } from './chapter2-people.js';
import { listen3 } from './chapter3-phrase.js';
import { strip5 as slip5, Phrase5 } from './chapter5-phrase.js';
import { breathe5 } from './chapter5-clip.js';
import { stale } from './chapter5-air.js';
import { pool } from './chapter5-sets.js';
import { walk5, go5, soft5 } from './chapter5-move.js';
import { BY_HEART } from './heart.js';
import { joinBeside } from './beside.js';
import { offerAgain } from './again.js';
import { waits } from './walks.js';
import { Phrase7, PHRASES7, strip7 as slip7 } from './chapter7-phrase.js';
import { Wheel7, WHEELS7, wheelTurns, grip } from './chapter7-wheel.js';
import { Top7, TopHeart7 } from './chapter7-top.js';
import { strip6 as slip6 } from './chapter6-phrase.js';
import { windOver, hairs } from './chapter6-sets.js';
import { stale6 } from './chapter6-air.js';
import { wear7, sink7 } from './chapter7-clip.js';
import { bare6 } from './chapter6-clip.js';
import { sound7, flows, still7 } from './chapter7-air.js';
import { begin7, resume7, watch7On, watch7View, endWatch7, lets7 } from './chapter7-watched.js';
import { six7, porters7, wall7, backing7 } from './chapter7-six.js';
import { PEOPLE7, PORTERS7, details7 } from './chapter7-people.js';
import { SETS7, CARDS7, seaLock, cabin, drawWheel, drawGates, drawLamps, drawShip, drawDoor, drawBuzz, drawAway, stools, bagShape, sackShape } from './chapter7-sets.js';
import { ENDINGS7, CLOSE7 } from './chapter7-words.js';

const Q = new URLSearchParams(location.search), KEY7 = 'marking-play-7-1', SHUT7 = true;
const shelf = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* private window */ } } };
const stage = rooms['weighhouse-stage'];
let the7 = null; const was7 = (o, on) => tale => { the7.shown = { ...the7.shown, ...o }; on?.(tale); };
const until = re => tale => { for (let i = 0; i < 120; i++) { const l = tale.next(); if (!l) { const c = tale.choices(); if (!c.length) return; tale.choose(0); } else if (re.test(l.text)) return; } }; /* the story read on to just after a line, with the first answer given each time */
const wheeled = { wheel: 'done', bag: 'wall', em: 'boards' }, inside = { ...wheeled, bag: 'table', em: 'sits' }, out = { ...wheeled, bag: 'door', lock: 'slack', em: 'boards' }, onStage = { bag: 'desk', sack: 1, six: 'on', em: 'side', bare: 1, form: 'scattered' };
const learned = { sure_holding: .7, saw_logbook: true, c07_objects: 2 }, asks = { ...learned, sure_holding: .9, holding_shape: 'scattered', c07_stage: 'asks' }, told = { ...asks, theory: 'danced', emeric: 'thanked' };
export const FROM7 = {
  lock: ['sea_lock', 'blank', {}],
  boards: ['sea_lock', 'sea-lock', {}, was7(wheeled, until(/^There isn't any standing still in it/))],
  cabin: ['lock_cabin', 'sea-lock', { c07_stage: 'learn' }, was7({ ...wheeled, bag: 'on', em: 'in' })],
  bag: ['lock_cabin.back_again', 'lock-cabin', { c07_stage: 'things', c07_objects: 2, saw_logbook: true }, was7({ ...inside, em: 'gauge' })],
  slack: ['slack', 'lock-cabin', { c07_stage: 'bag', c07_objects: 2, saw_logbook: true }, was7({ ...inside, em: 'out', bag: 'on' })],
  'holding-stage': ['stage_', 'sea-lock', { ...learned, c07_stage: 'slack' }, was7({ ...out, gates: 'open', bag: 'on' })],
  'holding-asks': ['pell_asks_again', 'weighhouse-stage', { ...asks, c07_stage: 'stage' }, was7(onStage)],
  curtain: ['curtain', 'weighhouse-stage', asks, was7(onStage)],
  'holding-decision': ['holding_decision', 'weighhouse-stage', { ...told, c07_stage: 'curtain' }, was7({ ...onStage, six: 'tea', em: 'up', looks: 1 })],
  'holding-end': ['door', 'weighhouse-stage', { ...told, c07_stage: 'decide', holding: 'restore' }, was7({ ...onStage, em: 'up', looks: 1 })],
};
const test = Q.get('test'), asked = Q.get('chapter');
export const SEVEN = !test && !!window.MARKING_STORY_7 && (asked === '7' || Q.get('from') in FROM7);
const first = () => { const u = new URL(location.href); for (const k of ['from', 'as', 'chapter', 'ch']) u.searchParams.delete(k); u.searchParams.set('ch', '1'); location.replace(u); };

// ---- the closing card ----
const everybody = w => [w.b, ...Object.values(w.people || {}).map(P => P.b)];
const showing = (id, memory, music) => ({ id, memory,
  dress(w) { endWatch7(w); for (const b of everybody(w)) { bare6(b); b.head7 = null; } w.walks5 = {}; w.down7 = null; Object.assign(w.shown ||= {}, { held7: null, downs: null, last7: null, stool: 0, cups: 0, tea7: 0 }); w.dance7 = music; for (const n of ['Emeric', ...PORTERS7]) { const P = w.people[n]; P.gone = 0; P.sits = P.arms = null; if (id === 'holding-left' && n !== 'Emeric') P.hold = 'cup7'; } w.drape = 1; },
  stands(w) { const S = w.watch7; return Object.entries(S.on).map(([n, s]) => [n === 'Berit' ? w.b : w.people[n].b, s]); },
  end(w) { endWatch7(w); w.dance7 = null; w.walks5 = {}; for (const P of Object.values(w.people)) { P.b.air5 = null; P.arms = null; } for (const b of everybody(w)) bare6(b); } });
const SHOWINGS = { restore: showing('holding-restored', .1, 'holding-certain'), leave: showing('holding-left', 1, null), remake: showing('holding-remade', .1, 'holding-remade') };
export function closing7(tale, sheet, again) {
  if (!SEVEN) return false; if (the7) the7.said = null; const { c, el } = sheet('close', '7. The Holding'), way = tale.get('holding'); el('p', '', ENDINGS7[way] || ''); el('p', '', CLOSE7.all); c.append(eightPairs(7)); el('p', 'last', CLOSE7.last);
  const b = el('button', '', 'Begin it again'); b.onclick = again; if (the7?.set === stage && SHOWINGS[way]) offerAgain(the7, c, b, SHOWINGS[way]); const f = el('button', '', 'Back to the first chapter'); f.onclick = first; f.style.marginLeft = '8px'; c.tabIndex = -1; c.focus({ preventScroll: true }); return true;
}
export function onward7() { // a button on chapter six's closing card, when there is one: called there as onward5() is on chapter four's
  if (SHUT7 || !window.MARKING_STORY_7) return; const card = document.getElementById('close'); if (!card) return; const b = document.createElement('button'); b.textContent = 'Go on to the seventh chapter'; b.style.marginRight = '8px'; b.onclick = () => { const u = new URL(location.href); for (const k of ['from', 'as', 'ch']) u.searchParams.delete(k); u.searchParams.set('chapter', '7'); location.replace(u); }; card.insertBefore(b, card.querySelector('button'));
}

// ---- before a line is said: which of its two visits a place is having, and what a line waits for ----
export function before7(l, w) {
  if (!SEVEN) return null; const t = l.tags, X = w.shown ||= {}; if (t.scene === 'sea-lock') X.lock = t.act === 'bag-out' ? 'slack' : 'first'; if (t.scene === 'weighhouse-stage' && w.set !== stage) { X.bag = 'on'; X.sack = 1; X.six = 'on'; X.em = 'edge'; } if (t.scene === 'lock-cabin' && w.set !== cabin) { X.em = 'sits'; X.bag = 'table'; }
  return t.by ? waits(l, w) : null;
}

// ---- before every line from show() in main.js ----
export function tell7(l, { tale }) {
  if (!SEVEN || !the7) return; const t = l.tags, w = the7, act = t.act, X = w.shown ||= {}, A = w.set.at || {}, P = n => w.people?.[n], E = P('Emeric'), text = l.text || '', go = (n, s, o = {}) => P(n) && w.goes5(n, { ...s, v: 1.3, ...o });
  X.stage = tale.get('c07_stage'); X.form = tale.get('holding_shape'); w.dance7 = null; if (t.dance && t.music && t.music !== 'off') { w.dance7 = t.music; delete t.music; } else if (t.music && t.music !== 'off' && !w.sound.score?.listCues?.()[t.music]) delete t.music;
  if (w.watch7?.done && (t.learn || t.scene || t.dance)) endWatch7(w);
  // the lock
  if (act === 'bag-down') { X.bag = 'ground'; sound7(w, 'bag'); }
  if (act === 'radio-calls') { w.radio7 = 3; sound7(w, 'radio'); }
  if (act === 'wheel-pin') { X.wheel = 'done'; w.free7 = 1; w.pin7 = 0; }
  if (t.dance === 'holding-short') { if (X.bag !== 'wall') sound7(w, 'bag'); X.bag = 'wall'; X.em = 'boards'; }
  if (t.dance === 'holding-place') { X.em = 'floor'; w.atWing(); }
  if (/^holding-(restored|left|remade)$/.test(t.dance || '')) { X.em = 'places'; w.atWing(); }
  if (act === 'emeric-up') { rises(w); X.em = w.set === stage ? 'up' : 'boards'; if (w.set === stage) { X.looks = 1; w.after_(2, () => { if (E) E.b.head7 = null; }); } }
  if (act === 'emeric-in' || act === 'emeric-out' || act === 'emeric-gauge') { X.em = { 'emeric-in': 'in', 'emeric-out': 'out', 'emeric-gauge': 'gauge' }[act]; if (act === 'emeric-gauge') w.away7 = { t: 0 }; if (E) { E.sits = null; const D = A.door, f = w.set === cabin ? .45 : .5; go('Emeric', { x: D.x, z: f, face: -Math.PI / 2 }, { then: () => { w.door7.want = 1; w.after_(.35, () => go('Emeric', { ...D, face: -Math.PI / 2 }, { v: 1.1, through: 1, then: () => { E.gone = 1; w.after_(.3, () => { w.door7.want = 0; }); } })); } }); } }
  if (act === 'emeric-back' && E) { X.em = 'sits'; w.away7 = null; E.gone = 0; E.sits = null; w.door7.want = 1; E.b.place(A.door.x, A.door.z, Math.PI / 2); w.b.face = w.b.x > A.dark.x ? Math.PI - .4 : .4; go('Emeric', { x: A.door.x + .1, z: .5, face: .3 }, { through: 1, then: () => { w.door7.want = 0; sits(w, 'Emeric', A.dark); } }); }
  if (t.object === 'old-bag') { X.open = 1; sound7(w, 'zip'); } if (t.object === 'stop-letter') sound7(w, 'paper');
  if (act === 'letter-pocket') { sound7(w, 'paper'); X.letter = 1; w.after_(.8, () => { w.buzz7 = 2.4; sound7(w, 'buzz'); }); }
  if (act === 'bag-out') { X.bag = 'door'; sound7(w, 'bag'); }
  if (act === 'gates-open') { X.gates = 'opens'; w.press7 = { t: 0 }; go('Emeric', A.rail, { then: () => { w.press7 = { t: 0, on: 1 }; sound7(w, 'press'); } }); }
  if (t.learn === 'holding-stay') X.gates ||= 'opens'; if (/^The gates are open/.test(text)) X.gates = 'open';
  if (act === 'ship-through') { X.gates = 'open'; w.ship7 = { t: 0 }; sound7(w, 'horn'); }
  if (/^I've got it\.( You can get up|\s*Up you get)/.test(text)) rises(w);
  if (w.keep7 && !w.bout) { const K = w.keep7, me = w.b; if (/^Yes\. It never really stops/.test(text)) w.after_(.6, () => { K.who = [me]; }); else if (!/^(I'm still going down|One of us is on our back)/.test(text)) w.keep7 = null; } /* in the bow for as long as they talk about it: he comes up first, and she when they have done */
  if (/^(Your left foot is on the line|I saw you)/.test(text)) w.after_(.6, () => lets7(w));
  if (act === 'log-written') { w.book7 = { t: 0 }; if (E) { E.hold = 'book7'; sound7(w, 'paper'); w.after_(4.5, () => { if (!w.book7 || w.set !== seaLock) return; w.book7 = null; E.hold = null; w.goes5('Emeric', { ...A.leave, v: 1.2 }); }); } } else if (t.scene && E) { E.hold = null; w.book7 = null; }
  // the stage
  if (act === 'stage-edge') { X.bag = 'desk'; X.sack = 1; X.em = 'edge'; X.six = 'on'; sound7(w, 'bag'); }
  if (act === 'right-pattens') { X.sack = 1; sound7(w, 'clogs'); }
  if (act === 'report-look') { X.page = 1; if (P('Pell')) P('Pell').hold = 'page7'; sound7(w, 'paper'); } else if (X.page && /^They stood up when/.test(text)) { X.page = 0; if (P('Pell')) P('Pell').hold = null; }
  if (act === 'places-learn') bares(w);
  if (act === 'porters-tea') { X.six = 'tea'; if (!X.bare) bares(w); go('Emeric', { x: 4.6, z: 1.9, face: Math.PI }); PORTERS7.filter(n => P(n) && !P(n).gone).sort((a, b) => P(b).b.x - P(a).b.x).forEach((n, i) => w.after_(i * .65, () => go(n, { x: 9.55, z: .95 + i % 2 * .25, face: 0 }, { v: 1.4, then: () => go(n, { ...A.off, face: 0 }, { v: 1.4, through: 1, then: () => { P(n).gone = 1; } }) }))); }
  if (act === 'places-holding') { X.six = 'on'; X.cups = 1; const leave = tale.get('holding') === 'leave', seven = w.set.seven; X.em = 'places'; X.stay = leave ? 1 : 0; go('Pell', { x: 8.6, z: 1.25, face: Math.PI }, { v: 1.2 }); if (E) { E.b.head7 = null; go('Emeric', leave ? { x: A.stool.x, z: A.stool.z + .5, face: 2.6 } : { x: seven.emeric[0], z: seven.emeric[1], face: 0 }); }
    w.set.cups.forEach(([n, s], i) => { const p = P(n); if (!p) return; if (p.gone) { p.gone = 0; p.b.place(A.off.x + .1, A.off.z, Math.PI); p.b.face = Math.PI; p.hold = 'cup7'; } else if (leave) p.hold = 'cup7'; else return; p.late7 = 1; w.after_(.2 + i * .6, () => go(n, { ...s }, { v: 1.5, first: 1, then: () => { p.late7 = 0; if (leave) return; p.hold = null; (X.cupsAt ||= []).push([s.x, s.z - .1]); const to = seven.six[n]; go(n, { x: to[0], z: to[1], face: 0 }, { v: 1.35 }); } })); }); }
  if (act === 'pell-looks') { X.pell = 1; go('Pell', { x: 7.35, z: 1.25, face: Math.PI }, { v: 1.5 }); if (w.b.x < 3) w.atWing(); }
  if (act === 'curtain-swings') { w.drape = 0; w.b.hands = { l: null, r: null }; w.curtain = { t: 0 }; sound7(w, 'cloth'); }
  if (t.try) w.drape = 0;
}
function sits(w, n, s) { const P = w.people[n]; P.on7 = 0; w.goes5(n, { ...s, v: 1.25, then: () => { P.sits = { ...s }; P.on7 = 1; P.b.seatY = s.y || .46; } }); }
function rises(w) { const X = w.shown; X.held7 = X.downs = X.last7 = null; X.up77 = 0; w.down7 = null; endWatch7(w); for (const P of Object.values(w.people || {})) if (P.b.clip5?.own === 'held') P.b.clip5 = null; } /* whoever was left on the floor gets up */
function bares(w) { const X = w.shown, E = w.people.Emeric; if (X.bare || !E) return; X.em = 'side'; w.goes5('Emeric', { x: 9.35, z: 1.2, face: 0, v: 1.35, then: () => { X.bare = 1; sound7(w, 'cloth'); w.goes5('Emeric', { ...w.set.at.side, v: 1.2 }); } }); } /* his coat, his hat and his boots stay on Pell's desk */

export const strip7 = (B, counting) => { if (!SEVEN) return; const I = B && !B.over && B.inner5 ? B.inner5 : B; slip5(I instanceof Phrase5 ? I : null, counting); slip6(I?.asks6 ? I : null, counting); slip7(I instanceof Phrase7 ? I : null, counting); };

if (SEVEN) {
  let again = false; try { again = performance.getEntriesByType('navigation')[0]?.type === 'reload'; } catch { /* then it begins */ }
  window.MARKING_STORY = window.MARKING_STORY_7; saveAs(KEY7); if (asked === '7' && !again) shelf.set(KEY7, null); /* the page read again goes on where it was */
  Object.assign(OPEN, { chapter: '7. The Holding', other: { label: 'or go back to the first chapter', go: first } }); Object.assign(CARDS, CARDS7); Object.assign(OTHERS, PEOPLE7); Object.assign(rooms, SETS7); Object.assign(SETS, SETS7);
  const all = s => ({ hold: s, press: s });
  Object.assign(HOW, {
    'holding-wheel': { hold: 'Hold ←. When the next arrow comes, press it first, and then let go of the last one. Always keep one down.', press: 'Press ← once, and then each arrow once as its bar comes.' },
    'holding-go': all('The next key goes down before the last one comes up.'),
    'holding-stop': { hold: 'Space is the hand on your back. Hold it down under ↓ to the end.', press: 'Space is the hand on your back. Press it once, and it stays under ↓.' },
    'holding-round': { hold: 'Keep space down under the arrows, then let go of it on ↓.', press: 'Press space once under the arrows, then press ↓ alone on five.' },
    'holding-stay': { hold: 'Change from one key to the other on one. Touch nothing else.', press: 'Press the next key on one. Touch nothing else.' },
    holding: all('All six fives, at their own speed.'), 'holding-six': all('All six fives. They take it from you.'), 'holding-again': all('All six fives. They take it from you.'), 'holding-top': all('Each part has the keys you learned it with.'), 'holding-heart': BY_HEART, 'holding-top-heart': BY_HEART,
  });
  Object.assign(KINDS, { phrase7: Phrase7, wheel7: Wheel7, top: Top7, heart: function (w, id, data, o) { return id === 'holding-heart' ? new Phrase7(w, id, data, o) : new TopHeart7(w, id, data, o); } }); for (const k in PHRASES7) BOUTS[k] = { kind: 'phrase7', as: 'phrase', ...PHRASES7[k] }; for (const k in WHEELS7) BOUTS[k] = { ...WHEELS7[k], kind: 'wheel7', as: 'wheel' };
  BOUTS['holding-top'] = { kind: 'top' }; BOUTS['holding-heart'] = { ...PHRASES7['holding-again'], kind: 'heart', heart: 1 }; BOUTS['holding-top-heart'] = { kind: 'heart' };
  Object.assign(stage, { dance: { x: 3.1, z: 1.75 }, beside: { x: 0, z: -.9 }, run7: [1.5, 9.5], under: 140 / 165, cups: PORTERS7.map((n, i) => [n, { x: [2.6, 3.4, 4.2, 5.0, 5.8, 7.2][i], z: .5, face: 1.2 }]) });
  stage.seven = { emeric: [1.8, 2.4], six: { Wen: [1.95, 1.15], Mags: [2.9, .8], Oskar: [3.15, 1.15], Porter1: [3.55, 2.0], Porter2: [3.35, 2.9], Porter3: [2.45, 3.1] } };
  stage.bounds = [1.15, stage.bounds[1]];
  Object.assign(stage.at, { edge: { x: 9.25, z: 1.7, face: Math.PI }, side: { x: 9.42, z: 1.05, face: 2.5 }, up: { x: 5.6, z: 2.2, face: Math.PI }, wing: { x: 1.25, z: stage.at.wing.z }, bag: { x: 9.5, z: 2.35 }, sack: { x: 8.75, z: .35 }, stool: { x: 6.6, z: 1.35, y: .46, face: Math.PI - .7 }, light: { x: 4.7, z: 2.3 } });
  stage.spots['stage-right-wing'] = { ...stage.spots['stage-right-wing'], x: 1.25 }; stage.spots['bare-stage'] = { ...stage.spots['bare-stage'], x: 4.0 }; stage.spots['right-pattens'] = { x: 8.6, z: stage.z[1], face: -1.2, look: [8.75, .3, .35] }; stage.spots['pass-door'] = { x: 9.25, z: stage.z[1], face: 0, look: [10, 1.4, .5] };

  const W = World.prototype, over = (name, f) => { const was = W[name]; W[name] = function (...a) { return f.call(this, (...b) => was.apply(this, b), ...a); }; }, ours = w => w.set.id in SETS7 || w.set === stage, painted = w => w.set.id in SETS7; let heard = false;
  const DECIDE = { 'bare-stage': 'restore', 'work-light': 'leave', emeric: 'remake' };
  over('remark', function (was, what, how, n) { return was(ours(this) && how === 'try' && DECIDE[what] || what, how, n); });
  over('go', function (was, ...a) { the7 = this; if (!heard) { heard = true; listen3(this); } was(...a); });
  over('size', function (was) { const S = this.set, A = S.wide && ART[S.id + '-ground']; if (painted(this) && A?.ready && A.x0 == null) Object.assign(A, { px: A.img.width / S.wide * S.k, x0: -79 / S.k, top: S.f / S.k }); was(); });
  over('at', function (was, z) { const S = this.set; if (!painted(this)) return was(z); const V = this.view(), s = V.S * S.size(z), c = V.x(S.middle); return { S: s, x: x => c + (x - S.middle) * s, y: (y, w) => this.F - y * s + z * V.S * .28 + (w - z) * s * .28 }; });
  over('aim', function (was, V) { const A = was(V); if (A && ours(this)) A.y = Math.max(A.y - this.H * .05 * this.zk, this.H - (this.H - A.zy) * A.z); return A; });
  over('wearing', function (was) { const o = was(); if (painted(this)) { o.coat = 1; o.shoes = 1; } return o; });
  W.goes5 = function (n, to) { go5(this, n, to); }; W.six7 = function (B) { return this.people?.Wen && !B.data.from ? six7(this, B) : null; }; W.porters7 = function (at) { return porters7(this, at); }; W.wall7 = function () { wall7(this); }; W.backing7 = function () { return backing7(this); }; W.risen7 = P => P.b.up7;
  if (!W.toward) W.toward = function (kx, v) { const B = this.bout, z = B?.stand?.z ?? (this.set === stage && this.hot?.['stage-right-wing'] && this.b.x < 2.2 ? this.set.at.wing.z : this.set.box?.[3]); if (!ours(this) || z == null) return { x: kx * v, z: 0 }; return { x: kx * v, z: clamp((z - this.b.z) * 1.4, -.5, .5) }; };

  // ---- arriving: who is there, and what has already happened ----
  // Emeric never turns only his head: he doesn't look at anybody, he turns all of himself (turns() below). When she has taken it from him, he looks as others do
  function keeper(w, s) { const P = w.person('Emeric', s), b = P.b; let v = null; Object.defineProperty(b, 'look', { configurable: true, enumerable: true, get: () => w.shown?.looks ? v : null, set: q => { v = q; } }); return P; }
  const lying = (w, n, s) => { const P = w.people[n]; if (!P || !s) return; P.b.clip5 = { f: s.f, place: { x: s.x, z: s.z, ref: 3248, turn: 0, scale: s.scale }, own: 'held', loud: 0 }; P.b.clip5Cut = true; };
  function arrive(w) {
    const S = w.set, A = S.at, X = w.shown ||= {}; w.shownWas = w.shown; w.ambHere = false; w.walks5 = {}; w.watch7 = w.watch3 = w.backs5 = w.wallAt7 = w.away7 = w.ship7 = w.press7 = w.book7 = w.curtain = w.down7 = w.keep7 = null; w.radio7 = w.buzz7 = 0; w.door7 = { open: 0, want: 0 }; w.b.air5 = w.b.clip5 = null; w.free7 = X.wheel === 'done' ? 1 : 0; if (S === seaLock && !X.bag) X.bag = 'on'; w.wheel7 = { turn: 0, to: 0, pin: X.wheel === 'done' ? 1 : 0 };
    if (S === seaLock) { const E = keeper(w, X.wheel === 'done' ? A.stand : A.emeric); if (/^(in|out|gauge)$/.test(X.em) && X.lock !== 'slack') E.gone = 1; if (X.lock === 'slack') { if (X.wheel !== 'done') w.wheel7.pin = 1; w.b.place(A.out.x, A.out.z, A.out.heading); w.cam = w.camAt(); } }
    else if (S === cabin) { const E = keeper(w, A.dark); if (/^(gauge|out|in)$/.test(X.em)) E.gone = 1; else { E.sits = { ...A.dark }; E.on7 = 1; E.b.seatY = A.dark.y; E.b.chair = E.b.want.chair = 1; } if (X.em === 'gauge') w.away7 = { t: 3 }; }
    else if (S === stage) {
      delete w.people.Casimir; const px = [5.7, 6.3, 7.0, 7.6, 6.0, 7.3], pz = [.95, 1.05, .95, .9, .55, .5]; PORTERS7.forEach((n, i) => { const c = X.cups && X.stay ? S.cups[i][1] : null, P = w.person(n, c || { x: px[i], z: pz[i], face: .5 }); if (X.six === 'tea') P.gone = 1; if (c) P.hold = 'cup7'; }); const E = keeper(w, A[X.em] || A.edge); if (X.em === 'places') { E.b.place(S.seven.emeric[0], S.seven.emeric[1], 0); E.b.face = 0; } if (X.pell && w.people.Pell) { w.people.Pell.b.place(7.35, 1.25, Math.PI); w.people.Pell.b.face = Math.PI; }
    }
    lying(w, 'Emeric', X.held7); for (const n in X.downs || {}) lying(w, n, X.downs[n]); if (S === stage && X.last7) resume7(w, X.last7, X.up77);
  }
  over('enter_', function (was, id) { was(id); if (ours(this)) arrive(this); });

  // ---- every frame ----
  const taken = w => w.bout?.owns?.() || w.bout?.inner5 || !!w.watch7 && !w.watch7.done, KEPT = (w, q, own) => q !== w.b && w.down7?.by === own || w.keep7?.by === own && w.keep7.who.includes(q);
  over('update', function (was, dt) { const K = this.keys; this.dt7 = dt; if (ours(this) && taken(this)) this.keys = {}; try { was(dt); } finally { if (this.keys !== K) this.keys = K; } });
  over('zones', function (was, dt) { if (!this.finale && (!this.watch7 || this.watch7.done)) was(dt); });
  over('dancing', function (was, dt) {
    was(dt); if (!ours(this)) return; if (this.shownWas !== this.shown) { const at = [this.b.x, this.b.z, this.b.heading]; if (!this.bout) { arrive(this); this.b.place(...at); } this.shownWas = this.shown; } const X = this.shown, b = this.b, P = this.people || {}, E = P.Emeric, all = everybody(this);
    { const D = this.door7; D.open += clamp(D.want - D.open, -dt / .5, dt / .5); } this.radio7 = Math.max(0, this.radio7 - dt); this.buzz7 = Math.max(0, this.buzz7 - dt); if (this.away7) this.away7.t += dt; if (this.curtain) this.curtain.t += dt; if (this.press7) this.press7.t += dt; if (this.book7) this.book7.t += dt; if (this.ship7 && (this.ship7.t += dt) > SHIP) this.ship7 = null;
    if (this.pin7 != null) { this.pin7 += dt; if (this.pin7 > .7 && !this.wheel7.pin) { this.wheel7.pin = 1; sound7(this, 'pin'); } if (this.pin7 > 1.5) this.pin7 = null; }
    watch7On(this, dt); wheelTurns(this, dt); gates(this, dt); aside(this); walk5(this, dt); seats(this, dt); carries(this); stale(this); heardHere(this); still7(this); { const R = this.bout?.inner5; if (this.wind6 && !(R?.asks6 && !R.over)) this.wind6 = null; } stale6(this); /* chapter six's wind, in its stretch of the run from the top */
    if (E && !E.gone) { gestures(this, E, E.b, dt); turns(this, E); }
    if (this.down7 && !X.downs) { X.downs = {}; for (const n of this.down7.who === 'six' ? PORTERS7 : ['Emeric']) { const c = P[n]?.b.clip5; if (c) X.downs[n] = { f: 3611, x: c.place.x, z: c.place.z, scale: c.place.scale }; } }
    for (const q of all) { const own = q.clip5?.own, round = own instanceof Phrase7 || own instanceof Phrase5 || own instanceof Top7; if (round && this.bout !== own && this.bout?.inner5 !== own && !KEPT(this, q, own) || own?.asks6 && this.bout !== own.outer) q.clip5 = null; wear7(this, q, dt); if (q.clip5) { if (q.sunk7 > .01) sink7(this, q, q.sunk7); if (q.twitch7) twitches(this, q); } else q.sunk7 = 0; }
    for (const q of all) { const A = q.air5; if (A) { const c = q.airNow ||= { k: 0, shrug: 0 }; for (const k of ['k', 'shrug']) c[k] += (A[k] - c[k]) * (1 - Math.exp(-14 * dt)); breathe5(this, q, c.k, c.shrug, A.big || 1); } else q.airNow = null; if (q.head7?.k > .001) headTo(this, q); }
    if (this.bout === null && b.air5 && !this.watch7) { b.air5.k *= Math.exp(-dt); b.air5.shrug *= Math.exp(-4 * dt); if (b.air5.k < .02) b.air5 = null; }
    soft5(this, b, dt); if (E && !E.gone) soft5(this, E.b, dt);
  });
  const SHIP = 12;
  function gates(w, dt) { // they open by themselves all through the round in which nobody moves, and stop on its last pulse
    const X = w.shown, B = w.bout; if (X.gates === 'open') { w.gate7 = 1; return; } if (X.gates !== 'opens') { w.gate7 = 0; return; } const live = B?.id === 'holding-stay' && B.state !== 'place' ? clamp((B.p - 14) / 17) : 0; w.gate7 = Math.max(w.gate7 || 0, .02, live); if (live > .001 && live < .999) flows(w, 'motor', B.hang ? .5 : .8); if (live >= .999) X.gates = 'open'; void dt;
  }
  function heardHere(w) { const X = w.shown; if (w.set === seaLock) { if (X.lock === 'slack') flows(w, 'sea', .8); else flows(w, 'sluice', X.wheel === 'done' ? .55 : .8); if (w.ship7) flows(w, 'ship', smooth(0, 3, w.ship7.t) * (1 - smooth(SHIP - 3, SHIP, w.ship7.t))); } else if (w.set === cabin && w.t - (w.kettle7 || -99) > 22) { w.kettle7 = w.t; sound7(w, 'kettle'); } }
  function carries(w) { // the bag. It is taken up as she passes it on her way out of a place, and it is put down before anything is danced
    const X = w.shown, b = w.b, A = w.set.at, H = w.hot || {}, up = () => { X.bag = 'on'; sound7(w, 'cloth', { soft: .8 }); }; if (w.bout || w.watch7 && !w.watch7.done) { if (X.bag === 'on') X.bag = w.set === seaLock ? X.lock === 'slack' ? 'door' : X.wheel === 'done' ? 'wall' : 'ground' : w.set === cabin ? 'table' : 'desk'; return; }
    if (X.bag === 'ground' && H['watch-boards'] && b.x > A.ground.x + .25) up(); if (X.bag === 'wall' && H['cabin-door'] && b.x > A.wall.x - .35) up(); if (X.bag === 'door' && H['lock-path'] && b.x > A.bagdoor.x - .5) up(); if (X.bag === 'table' && H['cabin-out'] && (b.speed > .2 || Math.abs(b.x - A.table.x) < .4) && b.x < A.table.x + .5) up();
  }
  function turns(w, E) { // all of him, feet first
    const b = E.b, X = w.shown, me = w.b; if (w.bout && w.bout.id !== 'holding-wheel' || b.clip5 || b.up7 || E.sits || w.walks5.Emeric || w.watch7 && !w.watch7.done) return; if (w.set === seaLock && X.wheel !== 'done') { b.face = Math.PI; return; } if (w.ship7) { b.face = -1.45; return; } if (w.press7 && w.press7.t < 1.6 || w.book7) return; if (X.em === 'edge' || X.em === 'side' && w.set === stage && !X.looks) { b.face = X.em === 'edge' ? Math.PI - .15 : 2.5; return; } if (Math.abs(me.x - b.x) > .25) b.face = me.x > b.x ? .4 : Math.PI - .4;
  }
  function aside(w) { // Berit is walked at somebody who only stands there: they step back out of the way
    const b = w.b, K = w.keys, dir = (K.right ? 1 : 0) - (K.left ? 1 : 0) || Math.sign(w.path ? w.path.x - b.x : 0); if (!dir || w.watch7 && !w.watch7.done || w.bout?.owns?.()) return; for (const [n, P] of Object.entries(w.people || {})) { const q = P.b, dx = q.x - b.x; if (P.gone || P.sits || w.walks5[n] || q.clip5 || q.up7 || n === 'Pell' || w.set === seaLock && w.shown.wheel !== 'done' || dx * dir < 0 || Math.abs(dx) > 1.3 || Math.abs(q.z - b.z) > .5) continue; if (w.path && Math.abs(w.path.x - b.x) < Math.abs(dx) - .5) continue; go5(w, n, { x: q.x, z: Math.max(.4, b.z - .85), face: dx > 0 ? Math.PI : 0, v: 1.1 }); }
  }
  function seats(w, dt) {
    for (const P of Object.values(w.people || {})) { const s = P.sits, b = P.b; if (!s) { if (b.want.chair && P.name === 'Emeric') b.want.chair = 0; continue; } b.seatY = s.y || .46; b.want.chair = 1; b.face = s.face ?? 1.2; const k = 1 - Math.exp(-5 * dt); b.x += (s.x - b.x) * k; b.z += (s.z - b.z) * k; }
    const X = w.shown, b = w.b; if (w.set !== cabin) return; const s = w.set.at.pale, moves = !!w.keys.left !== !!w.keys.right || w.path || w.touching; if (moves || w.hold) { if (!X.up7) { X.up7 = 1; b.want.chair = 0; if (X.on7) b.z = Math.max(b.z, s.z); } } /* she sits on the pale stool until she is walked away from it, and again when she comes back */
    else if (X.up7 && Math.abs(b.x - s.x) < .18 && !Object.keys(w.hot || {}).some(k => k !== 'cabin-out' && Math.abs((w.spot(k)?.x ?? 99) - b.x) < .5) && b.speed < .05) X.up7 = 0; if (!X.up7) { b.seatY = s.y; b.want.chair = 1; b.face = s.face; const k = 1 - Math.exp(-5 * dt); b.x += (s.x - b.x) * k; b.z += (s.z - b.z) * k; }
  }
  function gestures(w, P, b, dt) {
    const X = w.shown; void dt; if (b.clip5 || b.up7) { b.hands = { l: null, r: null }; return; }
    if (w.set === seaLock && (X.wheel !== 'done' || w.pin7 != null)) { const G = w.set.wheel, S = w.wheel7, B = w.bout?.id === 'holding-wheel' ? w.bout : null, sway = Math.sin(w.t * 1.1) * .03; b.want.fold = .1; if (w.pin7 != null) { b.hands = { l: { x: G.x + .2, y: G.y - .02, z: G.z + .08, dir: [.8, -.2, 0], palm: [.2, -1, 0], curl: .85 }, r: null }; b.want.fold = .16; return; } if (w.free7) { b.hands = { l: null, r: { p: [.2, 1.38, .06], dir: [-.2, .8, -.4], palm: [-.8, 0, -.4], curl: .85 } }; b.want.fold = 0; return; } const g = a => grip(G, 1, a + sway); b.hands = { r: g(.75), l: B && B.running ? null : g(-.35) }; if (S.knee) b.legUp = Math.min(1, (b.legUp || 0) + .1); return; }
    if (P.arms) { const { fold, up, tea } = P.arms, cross = { l: { p: [.27, 1.0 + fold * .12, .12 - .3 * (1 - fold) * .5], dir: [.3, 0, 1], palm: [-1, 0, 0], curl: .5 }, r: { p: [.29, 1.0 + fold * .1, -.12 + .15 * (1 - fold)], dir: [.3, 0, -1], palm: [-1, 0, 0], curl: .5 } }, lap = b.chair > .5 ? -.42 : 0; for (const c of 'lr') cross[c].p[1] += lap; b.hands = tea > .05 ? { l: { p: [.34, .72, .02], dir: [.9, 0, .3], palm: [0, .3, 1], curl: .8 }, r: { p: [.34, .72, .1], dir: [.9, 0, -.3], palm: [0, .3, -1], curl: .8 } } : fold > .3 ? cross : up > .3 ? { l: { p: [-.05, .72, -.28], dir: [0, -1, 0], palm: [0, 0, 1], curl: .2 }, r: { p: [-.05, .72, .28], dir: [0, -1, 0], palm: [0, 0, -1], curl: .2 } } : { l: null, r: null }; return; }
    if (P.arms === null && P.sits && P.on7) { b.hands = { l: null, r: null }; }
    b.want.fold = 0; if (w.press7?.on && w.press7.t < .8) { b.hands = { r: { p: [.42, 1.02, .1], dir: [.8, -.5, 0], palm: [0, -1, 0], curl: .2 }, l: null }; return; } if (w.book7) { b.hands = { l: { p: [.3, 1.12, -.06], dir: [1, .1, .3], palm: [0, 1, 0], curl: .4 }, r: { p: [.3, 1.2 + Math.sin(w.t * 9) * .008, .08 + Math.sin(w.t * 5) * .01], dir: [.7, -.3, -.5], palm: [0, -.8, -.4], curl: .7 } }; b.want.lean = 0; return; } b.hands = { l: null, r: null };
  }
  function twitches(w, b) { const t = b.twitch7.t, c = b.twitch7.side, k = smooth(0, .09, t) * (1 - smooth(.12, .6, t)) * (b.scale || 1), I = w.m.i; for (const [n, a] of [['Shoulder', 14], ['Elbow', 34], ['Wrist', 52], ['Hand', 58], ['Thumb', 58], ['Index', 60], ['Pinky', 58]]) b.pose[I[c + n] * 3 + 1] += a * k; b.stir = true; }
  function headTo(w, b) { // the head alone, round to where it looks
    const { k, to } = b.head7, I = w.m.i, q = b.pose, at = n => [0, 1, 2].map(i => q[I[n] * 3 + i]), h = at('head'), d = at('nose').map((v, i) => v - h[i]), l = Math.hypot(...d) || 1, u = d.map(v => v / l), T = Math.hypot(...to), v = to.map(a => a / T), c = clamp(u[0] * v[0] + u[1] * v[1] + u[2] * v[2], -1, 1), ang = Math.acos(c) * k; let ax = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const m = Math.hypot(...ax); if (m < 1e-3) return; ax = ax.map(a => a / m); const C = Math.cos(ang), S = Math.sin(ang);
    for (const n of ['nose', 'lEar', 'rEar']) { const p = at(n).map((a, i) => a - h[i]), dot = p[0] * ax[0] + p[1] * ax[1] + p[2] * ax[2], cr = [ax[1] * p[2] - ax[2] * p[1], ax[2] * p[0] - ax[0] * p[2], ax[0] * p[1] - ax[1] * p[0]]; for (let i = 0; i < 3; i++) q[I[n] * 3 + i] = h[i] + p[i] * C + cr[i] * S + ax[i] * dot * (1 - C); } b.stir = true;
  }

  over('startBout', function (was, id, args, fn) { if (this.watch7) endWatch7(this); this.keep7 = null; if (ours(this)) { if (this.down7 || this.shown.downs || this.shown.held7) rises(this); this.touching = null; this.drape = 0; const E = this.people?.Emeric; if (E) { E.sits = null; E.hold = null; this.book7 = null; if (id !== 'holding-wheel' && this.set === seaLock) this.shown.em = 'boards'; } if (id === 'holding-heart' || id === 'holding-again' || id === 'holding-six') { this.wallAt7 = null; if (this.shown.bare) this.goes5('Emeric', { ...this.set.at.side, v: 1.3 }); } } return was(id, args, fn); });
  over('endBout', function (was, v, fn) { for (const P of Object.values(this.people || {})) P.b.air5 = null; was(v, fn); if (ours(this)) this.wallAt7 = null; });
  over('playDance', function (was, id, memory) { if (!begin7(this, id, memory, this.dance7)) was(id, memory); });

  // ---- how near we are ----
  over('near', function (was) {
    const v = this.bout?.view?.() || this.watch7 && watch7View(this); if (v) return v; if (this.finale?.kind === 'watched7') return null; if (!ours(this)) return was(); const P = this.people || {}, E = P.Emeric, X = this.shown || {}, S = this.set, b = this.b, z = S.z[1], deciding = Object.values(this.hot || {}).some(c => c.decision);
    if (S === seaLock) { if (this.ship7) return this.hold_([[{ x: S.dance.x + 1.5, z }, 4, 4]], .36); if (E && !E.gone && Math.abs(E.b.x - b.x) < (X.wheel === 'done' ? 3.2 : 4.4)) return this.hold_([[b, .8, .8], [E.b, .8, .8], ...(X.wheel !== 'done' ? [[S.wheel, .7, .7]] : [])], .54); return was(); }
    if (S === cabin) { if (E && !E.gone && !Object.keys(this.hot || {}).length) return this.hold_([[b, .6, .6], [E.b, .6, .6]], !X.up7 ? .66 : .52); if (!X.up7 && E) return this.hold_([[b, .6, 1.0], [{ x: S.at.dark.x, z }, .7, .3]], .66); return was(); }
    if (S === stage && X.held7 && this.drape) return this.hold_([[{ x: 1.25, z: 2.4 }, .05, 0], [{ x: 7.55, z: 2.4 }, 0, .2]], .5); if (deciding && S === stage && E && !E.gone) return this.hold_([[b, .8, .8], [E.b, .8, .8]], .52); if (!deciding && S === stage && E && !E.gone && X.em === 'edge' && Math.abs(E.b.x - b.x) < 2.6) return this.hold_([[b, 1, .4], [E.b, .4, .5], ...(P.Pell && !P.Pell.gone ? [[P.Pell.b, .4, .4]] : [])], .48); return was();
  });
  over('bodySpot', function (was, id) { const s = was(id); if (s || !ours(this)) return s; if (id !== 'emeric') return null; const P = this.people?.Emeric; if (!P || P.gone) return null; const side = this.set === stage && Math.abs(P.b.x + .9 - this.set.spots['work-light'].x) < .6 ? -.8 : this.b.x <= P.b.x ? -.9 : .9, x = clamp(P.b.x + side, ...this.set.bounds); return { x, z: this.set.box[3], face: x < P.b.x ? 0 : Math.PI, look: [P.b.x, 1.6, P.b.z] }; });

  // ---- drawing ----
  over('drawPerson', function (was, g, V, P) {
    if (!ours(this) || P.name === 'Pell') { was(g, V, P); if (ours(this) && P.hold === 'page7') this.heldThing(g, V, P.b, P.b.pose, P.hold, 1); return; } const b = P.b, look = PEOPLE7[P.name]?.look, X = this.shown || {}; if (b.z < .05 && this.holes7?.has(P.name) && !this.inside7) return; /* drawn in the doorway */
    if (look) { if (!b.chair) this.stand(g, V, b, { x: b.x, y: b.gy, z: b.z }); const was = b.going; if (b.clip5 && b.clip5.own !== 'held' || b.up7) b.going = 1; /* dancing is moving: they are drawn again at every step, and not twice a second as when they only stand */ try { flat(this, g, P.name, b, look, V); } finally { b.going = was; } if (P.hold) this.heldThing(g, V, b, b.pose, P.hold, 1); return; }
    const n = X.bare ? 'EmericIn' : 'Emeric', F = this.figs7 ||= {}; F[n] ||= new Drawn(n, PEOPLE7[n].person); this.figD = F[n]; const hold = P.hold; was(g, V, { ...P, name: n, hold: null }); const pose = this.figD?.is && !this.plainFigure ? this.figD.inDrawing({ x: b.x, y: b.gy, z: b.z }) : b.pose; details7(this, g, V, { name: 'Emeric', b, coat: !X.bare, hat: !X.bare, radio: this.radio7 > 0 && Math.sin(this.t * 14) > -.3 }, pose); if (hold) this.heldThing(g, V, b, pose, hold, 1);
  });
  over('peopleAt', function (was, front, g, V, B) {
    if (!ours(this)) return was(front, g, V, B); const S = this.set, P = this.people || {}, X = this.shown || {}, A = S.at, H = this.holes7 = new Set(), inn = n => { const q = P[n]; if (!q || q.gone) return; this.inside7 = 1; try { this.drawPerson(g, this.at(q.b.z), q); } finally { this.inside7 = 0; } }, behind = painted(this) ? Object.values(P).filter(q => !q.gone && q.b.z < .05).map(q => q.name) : []; for (const n of behind) H.add(n);
    const bag = (x, z, up = 0) => front.push([z, () => { const Z = this.at(z); bagShape(g, Z.x(x), Z.y(up, z), Z.S, { open: X.open && X.bag === 'table' }); }]);
    if (S === seaLock) {
      front.push([-9, () => { drawGates(this, g, V, this.gate7 || 0); drawLamps(this, g, V, X.lock === 'slack'); }]); if (this.ship7) front.push([-8.5, () => drawShip(this, g, V, clamp(this.ship7.t / SHIP))]); if (this.wheel7 && (X.wheel !== 'done' || this.wheel7.pin || this.wheel7.turn)) front.push([S.wheel.z - .02, () => drawWheel(this, g, V)]);
      front.push([-8, () => drawDoor(this, g, V, this.door7.open, () => behind.forEach(inn), 1)]); if (X.bag === 'ground' || !X.bag && X.wheel === 'done') bag(A.ground.x, A.ground.z); if (X.bag === 'wall') bag(A.wall.x, A.wall.z); if (X.bag === 'door') bag(A.bagdoor.x, A.bagdoor.z);
    } else if (S === cabin) {
      front.push([-9, () => { if (this.away7) drawAway(this, g, V, this.away7.t); if (this.buzz7 > 0) drawBuzz(this, g, V, smooth(0, .15, this.buzz7) * (.65 + .35 * Math.sin(this.t * 22))); }]); front.push([-8, () => drawDoor(this, g, V, this.door7.open, () => behind.forEach(inn), 0)]); stools(this, front, g, V); if (X.bag === 'table') front.push([-7, () => bagShape(g, V.x(A.table.x), V.y(A.table.y, 0), V.S * .8, { open: X.open })]);
    } else {
      const W7 = this.watch7, k = W7?.light || 0; if (k > .01) front.push([-9, () => { g.fillStyle = `rgba(14,11,16,${.5 * k})`; g.fillRect(V.x(0) - 50, -200, S.width * V.S + 100, this.H + 400); pool(this, g, V, A.light.x, A.light.z, k); }]);
      if (X.sack) front.push([A.sack.z, () => { const Z = this.at(A.sack.z); sackShape(g, Z.x(A.sack.x), Z.y(0, A.sack.z), Z.S); }]); if (X.bag === 'desk') bag(A.bag.x, A.bag.z);
      if (X.bare) front.push([3.2, () => { const q = (a, b) => [V.x((a - 79) / 165), this.F - (828 - b) / 165 * V.S], O = (L, c, n) => { const R = L.map(p => q(...p)); shape(g, R, c); line(g, [...R, R[0]], { w: 1.7, seed: n }); }; O([[1690, 684], [1760, 672], [1800, 690], [1792, 770], [1770, 742], [1752, 806], [1722, 760], [1700, 790]], '#c8992e', 31); O([[1712, 676], [1722, 648], [1746, 642], [1764, 654], [1768, 676]], '#252a33', 32); }]); /* over the corner of the desk */
      if (X.stool) front.push([A.stool.z - .05, () => { const Z = this.at(A.stool.z), p = (a, b) => [Z.x(A.stool.x + a), Z.y(b, A.stool.z)], y = .45; for (const s of [-1, 1]) line(g, [p(s * .12, y), p(s * .19, 0)], { w: 4, color: '#3e2816', seed: 5 + s }); line(g, [p(-.16, .17), p(.16, .17)], { w: 2.4, color: '#3e2816', seed: 9 }); const T = Array.from({ length: 19 }, (_, i) => p(Math.cos(i / 9 * Math.PI) * .19, y + Math.sin(i / 9 * Math.PI) * .045)); shape(g, T, '#7a5434'); line(g, T, { w: 1.6, seed: 12 }); }]);
      for (const [x, z] of X.cupsAt || []) front.push([z, () => { const Z = this.at(z); cup(g, Z.x(x), Z.y(0, z), Z.S); }]);
    }
    was(front, g, V, B); const G = this.wind6; if (G) front.push([90, () => { windOver(this, g, V, G, this.b); hairs(this, g, this.at(this.b.z), this.b, smooth(-.7, .1, G.t) * (1 - smooth(.7, 1.5, G.t)) * (G.missed ? 1.3 : 1), '#6b5a48'); }]);
  });
  const cup = (g, x, y, u) => { const q = [[x - .042 * u, y - .1 * u], [x + .042 * u, y - .1 * u], [x + .034 * u, y], [x - .034 * u, y]]; shape(g, q, '#ece5d0', { straight: true }); line(g, [...q, q[0]], { w: 1.3, seed: 8, straight: true }); };
  over('drawBerit', function (was, g, V, B, D, pt) { // the bag hangs on the side that is towards us
    was(g, V, B, D, pt); const X = this.shown || {}; if (!ours(this) || X.bag !== 'on' || B) return; const b = this.b, s = b.joint('lShoulder'), r = b.joint('rShoulder'), h = b.joint('pelvis'), n = s[2] > r[2] ? s : r, Z = this.at(b.z), sw = Math.sin(b.phase * 6.283) * .02 * b.walkW, x = Z.x(h[0] - Math.cos(b.heading) * .1 + sw), y = Z.y(h[1] - .3, h[2] + .15), u = Z.S * .82; line(g, [[Z.x(n[0]), Z.y(n[1] + .03, n[2])], [x + Math.cos(b.heading) * .05 * u, y - .38 * u]], { w: 3.4, color: '#3d3a2c', seed: 44 }); bagShape(g, x, y, u);
  });
  over('floorMarks', function (was, g, V, B, D, pt) { was(g, V, B, D, pt); if (!ours(this) || !B || B.over || B.state !== 'place' || !B.startAt) return; const pos = B.startAt, A = this.at(pos.z), x = A.x(pos.x), y = A.y(0, pos.z), u = A.S * .14; g.save(); g.lineCap = 'butt'; for (const c of [1, -1]) { g.strokeStyle = this.set === stage ? '#c98078' : '#b4532f'; g.lineWidth = u * .3; g.beginPath(); g.moveTo(x - u, y - c * u * .5); g.lineTo(x + u, y + c * u * .5); g.stroke(); } g.restore(); });
  over('heldThing', function (was, g, V, b, pose, what, when) {
    if (!/7$/.test(what || '')) return was(g, V, b, pose, what, when); if (!when) return; const u = V.S * (b.scale || 1), J = n => this.seen_(V, b, b.joint(n, pose)), [x, y] = J(what === 'cup7' ? 'rHand' : 'lHand');
    if (what === 'cup7') cup(g, x, y + .03 * u, u); else if (what === 'book7') { const q = [[x - .06 * u, y - .03 * u], [x + .2 * u, y - .09 * u], [x + .24 * u, y + .02 * u], [x - .02 * u, y + .07 * u]]; shape(g, q, '#7b3f3a', { straight: true }); line(g, [...q, q[0]], { w: 1.5, seed: 8, straight: true }); const p = q.map(([a, c]) => [a + (x + .09 * u - a) * .14, c - .012 * u]); shape(g, p, '#f1e8cf', { straight: true }); line(g, [...p, p[0]], { w: 1, seed: 9, straight: true }); } else { const q = [[x - .04 * u, y - .15 * u], [x + .13 * u, y - .17 * u], [x + .14 * u, y + .04 * u], [x - .03 * u, y + .06 * u]]; shape(g, q, '#f1e8cf', { straight: true }); line(g, [...q, q[0]], { w: 1.3, seed: 8, straight: true }); }
  });
  over('blitThing', function (was, g, T, V) { const c = T.id === 'drape-left' && ours(this) && this.curtain; if (!c) return was(g, T, V); const a = Math.sin(c.t * 2.2) * .05 * Math.exp(-c.t / 2.6), y = V.y(T.box[1], 0); g.save(); g.transform(1, 0, a, 1, -a * y, 0); was(g, T, V); g.restore(); }); /* it hangs from its top */

  // what isn't a choice yet, and is asked for all the same
  addEventListener('keydown', e => { const w = the7; if (e.key !== ' ' || e.repeat || !w || !ours(w) || w.bout || w.finale || w.watch7 && !w.watch7.done || w.nearest() || !Object.keys(w.hot).length) return; const S = w.set.spots, id = ['lock-path', 'cabin-door', 'cabin-out', 'pass-door'].find(n => S[n] && Math.abs(S[n].x - w.b.x) < .6) || Object.keys(S).find(n => Math.abs(S[n].x - w.b.x) < .45) && 'thing'; if (id && w.t - (w.early7 || -9) > 2) { w.early7 = w.t; w.remark(id, 'early'); } }, true);
  joinBeside(W); void lerp;

  // ---- the first page: Emeric at the wheel ----
  // From the picture with him in it when that is there, or his portrait. Until then it is taken from the game itself: the lock as it will be, drawn once behind the title page
  if (asked === '7' && !Q.get('from')) {
    const fade = (img, sx, sy, sw, sh) => { const c = document.createElement('canvas'); c.width = 680; c.height = 795; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, sx, sy, sw, sh, 0, 0, 680, 795); g.globalCompositeOperation = 'destination-in'; g.save(); g.translate(340, 405); g.scale(340, 397); const G = g.createRadialGradient(0, 0, .62, 0, 0, 1); G.addColorStop(0, '#000'); G.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = G; g.fillRect(-2, -2, 4, 4); g.restore(); return c.toDataURL('image/png'); };
    const put = src => { const i = document.querySelector('#front .berit'); if (i && src) i.src = src; }, whole = window.MARKING_ART['chapter7/sea-lock-emeric'], face = window.MARKING_ART['portrait-emeric'];
    const go = () => { if (whole) { const I = new Image(); I.onload = () => { const n = I.width / 3000; OPEN.face = fade(I, 330 * n, 330 * n, 520 * n, 608 * n); put(OPEN.face); }; I.src = whole.src; } else if (face) { OPEN.face = face.src; put(face.src); } };
    if (whole || face) go(); else { let n = 0, tries = 0, was = 0; const look = () => { if (!document.getElementById('open')) { if (!was && ++tries < 900) requestAnimationFrame(look); return; } if (!was) { was = 1; put(OPEN.face = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'); } /* nobody else's face while it is being drawn */ const w = window.MARKING?.world; if (!w || ++n < 6) return requestAnimationFrame(look); try { snap(w, fade, put); } catch (e) { console.warn('no picture for the first page:', e); } }; requestAnimationFrame(look); }
  }
  function snap(w, fade, put) {
    const kept = { shown: w.shown, seen: w.seen, states: w.states, t: w.t, was: w.set.id }, foot = w.sound.foot; w.sound.foot = () => {}; Object.assign(w, { shown: {}, seen: {} }); w.go('sea-lock'); w.edge = 1; w.b.place(14, 2.5, 0); const G = w.set.wheel; w.near = () => w.hold_([[{ x: G.x + .42, z: G.z }, 1.25, 1.25]], .62); w.straight = 1; for (let i = 0; i < 40; i++) w.update(1 / 40); w.cam = w.camAt(); w.render(); w.render();
    const V = w.view(), Z = w.at(G.z), [x, y] = w.toScreen(V, Z.x(G.x + .42), Z.y(1.02, G.z)), z = w.aim(V)?.z || 1, d = w.cv.width / w.W, h = 2.55 * Z.S * z, wide = h * .856; put(OPEN.face = fade(w.cv, (x - wide / 2) * d, (y - h / 2) * d, wide * d, h * d)); delete w.near; w.sound.foot = foot; w.go(kept.was); Object.assign(w, { shown: kept.shown, seen: kept.seen, states: kept.states, t: kept.t });
  }
}
