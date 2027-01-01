// Chapter two, Herring, on the same engine. This file is everything that is only chapter two's: which chapter is opened, who is where, what each act and dance in its story does, its places' extra pictures, and its closing card.
// It is imported first of all by main.js. When chapter one is open it changes nothing but the closing card, which gets a way on.
//   ?chapter=2            chapter two from its beginning, with the stand-in decisions of story/chapter2-alone.ink. ?chapter=1 goes back to chapter one
//   ?from=studio, store, square, bench, porters or herring-decision      from there, and nothing is saved over
// The rest of it: clip.js (a tracked passage on anybody), phrase.js, flock.js and lead.js (its three kinds of learning), watched.js (its dances), chapter2-sets.js, chapter2-people.js
import { World } from './world.js';
import { SETS, CARDS } from './sets.js';
import { rooms } from './rooms.js';
import { BOUTS, KINDS } from './bout.js';
import { OTHERS } from './company.js';
import { Drawn } from './drawn.js';
import { HOLD } from './handling.js';
import { HOW, OPEN } from './how.js';
import { Body } from './body.js';
import { saveAs } from './saved.js';
import { eightPairs } from './front.js';
import { piece } from './art.js';
import { line, shape, letter as write, clamp, smooth, INK } from './draw.js';
import { SETS2, CARDS2, fit } from './chapter2-sets.js';
import { PEOPLE2, PAINTED, PORTERS, flat, forget, mirror, inGlass } from './chapter2-people.js';
import { wearClip, handOver, stride, poseAt, frameAt, SUNG } from './clip.js';
import { START } from './rest.js';
import { Phrase, PHRASES, listen, strip } from './phrase.js';
import { Flock, FLOCKS, crowd, oldMan, flockOn, Leaving } from './flock.js';
import CASIMIR from '../art/front/casimir.webp'; /* the first page of this chapter is his */
import { Lead, LEAD, NUMBER } from './lead.js';
import { Rise, RISES, risen, toFloor, joinFloor, floorOn } from './rise.js';
import { offerAgain } from './again.js';
import { begin, watchOn, watchView, watchAt, endWatch, inGlass as behindGlass, crowd as porters, theirs, learnt, lateOf, wayOf, WATCHED, DARK } from './watched.js';
import { startElbow, elbowOn, elbowGrip } from './elbow.js';
import { roam, places, shoes, off, teach, SIDE } from './chapter2-walk.js'; /* and on the stage nobody vanishes */
import { joinBench, toBench, atBench } from './chapter2-bench.js'; /* after Herring they go and sit down, in sight */
import { joinStreet, fromStreet } from './chapter2-street.js'; /* the street outside, and the lobby on Sunday */
import { joinTop, fromTop } from './top.js'; /* from the top, or Herring once more: what Pell asks after the practice */

// ---- which chapter ----
const Q = new URLSearchParams(location.search), shelf = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* private window */ } } }, OPENED = 'marking-chapter', CARRY = 'marking-carry';
const alone = { laying_out: 'restore', told: 'unknown', facing: 'home' };
export const FROM2 = { studio: ['vold_studio', 'blank', alone], store: ['store', 'vold-studio', alone], square: ['square', 'vold-studio', { ...alone, saw_shirt: true, c02_saw_envelope: true }], bench: ['bench', 'tram-terminus', { ...alone, saw_shirt: true, c02_saw_envelope: true, sure_herring: .7 }, () => atBench(the)], porters: ['porters', 'tram-terminus', { ...alone, saw_shirt: true, letter: 'read', sure_herring: .7 }], 'herring-decision': ['herring_decision', 'weighhouse-stage', { ...alone, saw_shirt: true, letter: 'read', sure_herring: .9, theory: 'count' }] };
Object.assign(FROM2, fromTop(alone));
Object.assign(FROM2, fromStreet(alone));
const test = Q.get('test'), asked = Q.get('chapter'), ch = Q.get('ch'); /* ch: which chapter is open, said in the address too, so that going from one to the other does not rest on the browser keeping anything (a page inside another page may keep nothing). Unlike chapter=2 it begins nothing again */ if (asked === '1' || ch === '1') shelf.set(OPENED, null);
export const TWO = !test && !!window.MARKING_STORY_2 && (asked === '2' || Q.get('from') in FROM2 || !asked && !Q.get('from') && (ch === '2' || !ch && shelf.get(OPENED) === '2'));
let the = null; // the world, once it goes anywhere

// ---- the closing cards. First in closing() in main.js: true when it has made the card itself ----
const showing = (id, memory, music) => ({ id, memory,
  dress(w) { w.dance2 = music; Object.assign(w.shown ||= {}, { wing: 0 }); w.walks = {}; w.canon = w.topped = null; for (const n of [...PORTERS, 'Casimir']) if (w.people[n]) w.people[n].gone = 0; w.b.place(SIDE.x, w.set.z[1], Math.PI - .35); w.b.face = Math.PI - .35; },
  stands(w) { const L = Object.entries(w.walks || {}).map(([n, o]) => [w.people[n].b, { x: o.x, z: o.z, face: o.face }]); w.walks = {}; return L; } /* they are where they would have walked to */,
  held: w => w.watch, end(w, held) { endWatch(w); w.watch = w.canon = null; w.walks = {}; if (held) { held.gone = 0; held.a = 1; w.watch = held; } } /* she stands under the card where her own thirteen left her */ });
const SHOWINGS = { restore: showing('herring-restored', .1, 'herring-certain'), leave: showing('herring-left', 1, null), remake: showing('herring-remade', .1, 'herring-remade') }; /* as the story has them, after the decision */
export function closing2(tale, sheet, again) {
  if (!TWO) return false; const { c, el } = sheet('close', '2. Herring'), way = tale.get('herring'), L = tale.get('letter');
  el('p', '', { restore: 'Casimir will dance it in the middle, to thirteen, and the programme says where Shoal came from.', leave: 'Seven lights will go over and come back, and nobody will be under them.', remake: 'It will be danced slower, by the people who are here, and nobody stops looking.' }[way] || ''); if (L) el('p', '', { read: 'You have read the letter.', taken: 'The letter is in your pocket, shut.', left: 'Casimir still has the letter.' }[L]);
  c.append(eightPairs(2)); el('p', 'last', 'This was the second chapter of eight.'); const b = el('button', '', 'Begin it again'); b.onclick = again; if (the && SHOWINGS[way] && the.set.id === 'weighhouse-stage') offerAgain(the, c, b, SHOWINGS[way]); const a = el('button', '', 'Back to the first chapter'); a.onclick = () => { shelf.set(OPENED, null); open('1'); }; a.style.marginLeft = '8px'; c.tabIndex = -1; c.focus({ preventScroll: true }); return true;
}
const open = (n, keep) => { const u = new URL(location.href); for (const k of ['from', 'as', 'chapter', 'ch']) u.searchParams.delete(k); u.searchParams.set('ch', n); if (n === '2') { shelf.set(OPENED, '2'); if (!keep) shelf.set(KEY2, null); } if (n === '3') shelf.set(OPENED, '3'); location.replace(u); };
if (window.MARKING_STORY_2 && !test) OPEN.other = TWO ? { label: 'or go back to 1. Laying Out', go: () => { shelf.set(OPENED, null); open('1'); } } : { label: 'or go to 2. Herring', go: () => open('2', true) }; /* on each chapter's first page, the way to the other: her place in each is kept */ if (window.MARKING_STORY_2 && window.MARKING_STORY_3 && !test) OPEN.more = [{ label: 'or go to 3. Mooring, her half', go: () => open('3', true) }]; /* and to the third, which before this could only be reached from the second chapter's last card (the developer, 31 December: "I only see chapter 1 and 2, I cannot choose chapter 3") */
export function onward(el, tale) { // on chapter one's card
  if (!window.MARKING_STORY_2) return; const b = el('button', '', 'Go on to the second chapter'); b.style.marginRight = '8px'; b.onclick = () => { const v = {}; for (const k of KEEP) { const x = tale.get(k); if (x !== undefined && x !== null) v[k] = x; } shelf.set(CARRY, JSON.stringify(v)); open('2'); }; }
const KEEP = ['heed_knee', 'heed_spine', 'heed_breath', 'heed_hands', 'heed_ear', 'laying_out', 'theory', 'asked', 'told', 'facing', 'kept_programme', 'opened_kneeler', 'saw_lasts', 'saw_pair', 'saw_programme', 'saw_kneeler', 'saw_hook', 'sure_laying_out'], KEY2 = 'marking-play-2-1'; /* what crosses from one chapter to the next: story/state.ink */

// ---- the line that begins the whole dance waits until the square is empty, from before() in main.js. What comes back: how to go on at once, and whether this player has watched it before ----
const GONE = 'marking-trams-gone';
export function emptied(l, go) {
  const w = the; if (!TWO) return null;
  if (l.tags.act === 'elbow' && w.people?.Oskar && !w.elbow) { const G = startElbow(w, go); stayBy(w); return G; }
  if (l.tags.act !== 'tram-goes' || !w.crowd || w.shown?.sq === 'gone') return null; const seen = !!shelf.get(GONE), S = w.set, V = () => w.view();
  const doors = () => { const v = V(), A = w.at(S.lanes[0] - .12), W2 = 9.2 * S.size((S.rail - S.f) / (S.k * .28)) * v.S, right = v.x((S.tram.left - 79) / S.k), o = A.x(0), one = A.x(1) - o; return [.44, .865].map(f => (right - W2 * (1 - f) - o) / one); };
  w.leaving = new Leaving(w, doors, () => { shelf.set(GONE, '1'); w.shown.sq = 'gone'; go(); }); const E = w.leaving; return { watch: 1, seen, skip: () => E.end() };
}

// while Oskar goes to her the others do not leave: they have stopped on ten, and wait about where they are, clear of the way he goes, to do the last three counts with her (all of them together: shoal() below)
function stayBy(w) { const U = w.elbow?.walkers || [], x = u => w.people[u.name].b.x; for (const u of U) if (u.name === 'Casimir') Object.assign(u, { tx: 9.9, tz: 1 }); else Object.assign(u, { tx: Math.max(3.4, x(u)), tz: w.people[u.name].b.z }); U.filter(u => u.name !== 'Casimir' && x(u) > 5.2).sort((a, b) => x(a) - x(b)).forEach((u, i) => Object.assign(u, { tx: 5.4 + i * .68, tz: i % 2 ? 1.3 : .85 })); }
function shoal(w) { const B = w.bout; if (B?.id !== 'herring-elbow') return; if (B.over || B.stands) { for (const P of Object.values(w.people)) if (P.b.clip?.own === B && P.name !== 'Oskar') P.b.clip = null; return; } const at = B.shoal ||= {}, k = learnt(B.c); for (const n of [...PORTERS, 'Casimir']) { const P = w.people[n]; if (n === 'Oskar' || !P || P.gone) continue; const b = P.b; P.path = null; w.goes(n, null); b.look = null; at[n] ||= { x: b.x, z: b.z, ref: frameAt(11), turn: 0, scale: b.scale }; b.clip = { f: frameAt(clamp(B.c - lateOf(n, k), 11, 13.98)), place: wayOf(n, k, at[n]), own: B, loud: B.running ? .15 : 0 }; } }

const ONE_MORE = 'Look at one more thing.';
// ---- before every line, from show() in main.js: what this chapter's tags do that the engine does not know ----
export function tell(l, { tale, book, card, bout }) {
  if (!TWO) return; const t = l.tags, w = the, act = t.act, C = w.people?.Casimir, P = w.people || {}, S = w.shown ||= {};
  { const D = t.dance && WATCHED[t.dance]; if (D?.walk && (D.sung || D.pace === WATCHED['herring-restored'].pace) && t.music && t.music !== 'off') { w.dance2 = t.music; delete t.music; } else w.dance2 = null; } /* a dance they walk to their places for: its music begins when they are there (watchOn in watched.js) */
  if (t.chapter && !Q.get('from')) { let v = null; try { v = JSON.parse(shelf.get(CARRY)); } catch { /* none */ } if (v && asked !== '2') for (const k in v) tale.set(k, v[k]); } // what was decided in chapter one. The first line does not depend on it, and the second does
  if (t.aim === ONE_MORE && tale.more /* the story goes straight on, and offers nothing more */) t.aim = 'none'; /* the second of the two things in the store: there is no other to look at */
  if (w.watch?.done && (t.learn || t.act || t.scene || t.move) && !/curtain/.test(act)) endWatch(w);
  if (w.watch?.id === 'herring-remade' && w.watch.done && t.music === 'off') endWatch(w); /* they are let go of on thirteen */
  if (w.keeps && (l.who === 'Pell' || t.scene || t.move || t.act)) w.keeps = 0;
  if (act === 'coat-off') w.cut(() => { S.coat = 1; }, .7);
  if (act === 'out-backwards' && C) { C.path = null; const D = w.set.at.door; w.goes('Casimir', { x: D.x + .1, z: D.z, face: 0, v: 1.05, back: 1, then: () => { C.gone = 1; } }); S.coat = 0; }
  if (act === 'to-bench') toBench(w); if (act === 'to-floor') toFloor(w); if (act === 'places') places(w, tale.get('herring'));
  if (act === 'phone-ring') w.ringing = { t: 0, n: 0 }; if (act === 'phone-up') { w.ringing = null; w.sound.make('phone', { stop: true }); S.phone = 1; } else if (t.pace === 'walk') S.phone = 0;
  if (act === 'envelope-out') S.env = 1; if (l.who === 'Casimir' && tale.get('letter') === 'left') S.env = 2;
  if (t.object === 'letter') { const st = w.state('letter'); st.open = tale.get('letter') === 'read' ? 1 : 0; if (st.open && card === 'letter') book.card('letter', st); }
  if (tale.get('letter') === 'read' || tale.get('letter') === 'taken') S.env = 0;
  if (t.hold === 'grey-shirt') S.shirt = 1; if (t.hold === 'none') S.shirt = 0;
  if (act === 'last-man' && w.crowd) oldMan(w, w.set.home + 4.2); if (act === 'tram-goes') { w.crowd = null; S.sq = 'gone'; } /* they have been seen to go: emptied(), below */
  if (act === 'elbow') { if (!w.elbow) { startElbow(w, null); stayBy(w); } if (w.elbow) w.elbow.shown = true; }
  if (act === 'curtain-moves') w.curtain = { t: 0 }; if (t.light === 'stage-right-wing') S.wing = 1;
  if (t.move === 'casimir' && C) off(w);
  if (t.move === 'pell' && t['move.']?.to === 'off') shoes(w);
}
export { strip };

if (TWO) {
  window.MARKING_STORY = window.MARKING_STORY_2; saveAs(KEY2); if (asked === '2') shelf.set(KEY2, null); /* asked for by name it is new each time */ else if (!Q.get('from')) shelf.set(OPENED, '2');
  Object.assign(OPEN, { chapter: '2. Herring', face: CASIMIR }); Object.assign(CARDS, CARDS2); Object.assign(OTHERS, PEOPLE2); Object.assign(rooms, SETS2); /* main.js puts rooms into SETS */ Object.assign(SETS, SETS2);
  Object.assign(HOW, {
    'herring-across': { hold: 'Hold right for five counts, and let go on 6.', press: 'Press right once, and once again on 6.' },
    'herring-far-side': { hold: 'Press up, press down, and then hold left.', press: 'Press up, down and left, once each.' },
    'herring-over': { hold: 'Hold right to go with the crowd, and press up or down to stay in among people.', press: 'Press right once to go with the crowd, and up or down to stay in among people.' },
    'herring-back': { hold: 'Hold left, and let go when they all stop.', press: 'Press left once, and once again when they all stop.' },
    herring: { hold: 'Hold right for five, press up, press down, hold left for four, and let go.', press: 'Press right, and again on 6. Press up, down and left, and left again on 13.' },
    'herring-places': 'Lead each of them to the number they stand on, and press space there.',
    'herring-middle': 'As you learned it. They take it from you.',
    'herring-elbow': { hold: 'Hold left for two counts, and let go.', press: 'Press left once, and once again after two counts.' },
  });
  Object.assign(KINDS, { phrase: Phrase, flock: Flock, lead: Lead }); for (const k in PHRASES) BOUTS[k] = { kind: 'phrase', ...PHRASES[k] }; for (const k in FLOCKS) BOUTS[k] = { kind: 'flock', ...FLOCKS[k] }; BOUTS['herring-places'] = { kind: 'lead', as: 'place' };
  const stage = rooms['weighhouse-stage'], [zn, zf] = stage.z; stage.marks = { one: { x: 2.6, z: 1.7 }, four: { x: 3.45, z: 2.3 }, seven: { x: 4.35, z: 1.7 }, ten: { x: 5.1, z: 1.3 } }; stage.at.casimir = { x: 8.25, z: zn, face: Math.PI - .5 };

  KINDS.rise = Rise; for (const k in RISES) { BOUTS[k] = { kind: 'rise', ...RISES[k] }; HOW[k] = RISES[k].how; } // getting up, before Herring
  const W = World.prototype, over = (name, f) => { const was = W[name]; W[name] = function (...a) { return f.call(this, (...b) => was.apply(this, b), ...a); }; }, ours = w => w.set.id in SETS2 || w.set.id === 'weighhouse-stage';
  let heard = false;

  const TRIED = { 'bare-stage': 'restore', 'work-light': 'leave', casimir: 'remake' }; over('remark', function (was, what, how, n) { return was(how === 'try' && ours(this) && TRIED[what] || what, how, n); }); /* a decision tried is asked for by what it decides, and not by where it stands */
  // ---- coming into a place ----
  over('camAt', function (was) { const o = this.walks?.Casimir; if (this.set.id !== 'vold-studio' || Math.abs(this.b.vx) > .1) this.sees = null; else if (o?.back) this.sees = this.people.Casimir.b.x; if (this.sees == null) return was(); const x = this.b.x, v = this.b.vx; this.b.x = this.sees; this.b.vx = 0; const c = was(); this.b.x = x; this.b.vx = v; return c; }); /* he goes out backwards at the far end of the room, and the picture goes with him; when she walks it is hers again */
  over('go', function (was, ...a) { the = this; if (!heard) { heard = true; listen(this); } const back = a[0] === 'vold-studio' && this.set.id === 'vold-store' && a[1] == null; if (back) { a[1] = SETS2['vold-studio'].spots['store-door'].x - .3; a[2] = Math.PI; } was(...a); if (back) { const C = this.people.Casimir.b; C.heading = C.face = .5; } }); /* from the store she comes in by the store's door, and he has turned to it. She was put at the street end of the room, and the telephone that rings by that door was out of the picture */
  over('size', function (was) { fit(this.set); was(); });
  over('enter_', function (was, id) {
    was(id); if (!ours(this)) return; const S = this.set, A = S.at; this.ambHere = false; if (this.ringing) this.sound.make('phone', { stop: true }); this.watch = this.canon = this.crowd = this.leaving = this.elbow = this.ringing = this.curtain = null; this.walks = {}; forget(); const C = this.shown ||= {}; C.shirt = 0; C.phone = 0; C.env = 0;
    if (id === 'vold-store') { C.coat = 1; const b = this.behind = new Body(this.m, { scale: 1.05, seed: 7 }); b.ground = this.b.ground; const s = behindGlass(this); b.place(s.x, s.z, s.face); b.face = s.face; return; } this.behind = null;
    this.person('Casimir', A.casimir); const c = this.people.Casimir.b; if (id === 'tram-terminus') { this.b.seatY = A.bench.y; c.seatY = A.sits.y; this.trams = { left: { x: 0, go: 0 }, right: { x: 0, go: 0 } }; }
    if (id === 'weighhouse-stage') PORTERS.forEach((n, i) => this.person(n, { x: [5.9, 6.7, 7.6, 5.5, 6.3, 7.15, 8.0, 5.05][i], z: [.95, 1.05, .9, .5, .45, .5, .4, .7][i], face: .5 }));
  });
  over('wearing', function (was) { const o = was(); if (this.set.id === 'vold-studio' || this.set.id === 'vold-store') { o.coat = this.shown?.coat ? 0 : 1; } return o; });
  over('at', function (was, z) { const S = this.set; if (!S.size) return was(z); const V = this.view(), s = V.S * S.size(z), vp = S.middle, c = V.x(vp); return { S: s, x: x => c + (x - vp) * s, y: (y, w) => this.F - y * s + z * V.S * .28 + (w - z) * s * .28 }; });
  over('who', function (was, n) { return was(n) || null; });

  // ---- somebody going somewhere by themselves, forwards or backwards: { x, z, face, v, back, then } or null ----
  W.goes = function (n, to) { this.walks ||= {}; if (!to) delete this.walks[n]; else this.walks[n] = Object.assign(this.walks[n] || { s: 0 }, { back: 0, then: null }, to); };
  function walkOn(w, dt) { for (const n in w.walks) { const o = w.walks[n], P = w.people[n]; if (!P) { delete w.walks[n]; continue; } if (o.free) { roam(w, n, o, dt); continue; } const b = P.b, dx = o.x - b.x, dz = o.z - b.z, v = Math.abs(dx) < .04 ? 0 : clamp(dx * 2.6, -o.v, o.v); P.path = null; o.s += clamp(v - o.s, -5 * dt, 5 * dt); if (Math.sign(o.s) !== Math.sign(dx) && Math.abs(dx) < .04) o.s = 0; b.z += clamp(dz, -.7 * dt, .7 * dt); b.going = o.s; if (Math.abs(o.s) < .05) b.face = o.face ?? b.face; stride(w, b, dt, o.s, o.back); if (Math.abs(dx) < .05 && Math.abs(dz) < .03) { delete w.walks[n]; b.going = 0; o.then?.(); } } }

  // ---- every frame ----
  const taken = w => w.leaving || w.bout?.owns?.(); // while a round has the keys they do not walk her, nor while she watches the square empty
  over('update', function (was, dt) { const K = this.keys; this.dt2 = dt; const B = this.bout; if (taken(this)) this.keys = {}; try { was(dt); } finally { if (this.keys !== K) this.keys = K; } });
  over('hold_', function (was, L, h) { return was(L, this.set.size ? h * .74 : h); }); // out of doors, with room round them
  over('zones', function (was, dt) { if (!this.finale && !this.watch && !this.leaving) was(dt); });
  over('dancing', function (was, dt) {
    was(dt); if (!ours(this)) return; const S = this.set, X = this.shown ||= {}, P = this.people || {}, C = P.Casimir;
    if (S.edge_) { const e = S.edge_(this.b.z) - .35; this.b.x = clamp(this.b.x, S.middle - e, S.middle + e); if (X.sq !== 'gone' && !this.crowd) crowd(this, X.sq || 'left'); if (this.leaving) { this.leaving.update(dt); if (this.leaving?.shut && !this.leaving.taught) { this.leaving.taught = 1; teach(this); } /* the last of them is in, and the floor is clear */ } else if (this.crowd && this.bout?.data.kind !== 'flock') { X.sq = this.crowd.where === 'going' ? X.sq : this.crowd.where; flockOn(this, dt, 0, [{ b: this.b, lane: -1 }]); }
      if (this.crowd?.last) { const o = this.crowd.last, on = !this.leaving; if (on) { o.s = o.b.x > S.home + 1.3 ? -o.v : 0; o.b.going = o.s; } o.b.hands = { r: { p: [.3, 1.0, .12], dir: [1, -.1, 0], palm: [0, 1, 0], curl: .5 }, l: { p: [.3, 1.0, -.05], dir: [1, -.1, 0], palm: [0, 1, 0], curl: .5 } }; if (on) stride(this, o.b, dt, o.s, false); }
      for (const k of ['left', 'right']) { const T = this.trams[k]; if (T.go && Math.abs(T.x) > 1500) T.go = 0; if (X.sq === 'gone' && !T.go) { T.x = k === 'left' ? -1500 : 1500; } if (T.go) { T.v = (T.v || 0) + dt * (k === 'left' ? 480 : 260); T.x += T.go * T.v * dt; } T.open = k === 'left' ? !this.leaving?.shut && (X.sq === 'home' || X.sq === 'left') : X.sq === 'left' || X.sq === 'right'; } }
    watchOn(this, dt); walkOn(this, dt); elbowOn(this, dt);
    if (this.canon && !this.watch) for (const o of porters(this, this.canon.c)) { const b = P[o.who].b, c = clamp(1 - o.late, o.from, o.to); o.place = this.canon['p' + o.who] ||= { x: o.x, z: o.z, ref: frameAt(1), turn: 0, scale: b.scale }; wayOf(o.who, o.much, o.place); b.clip = 1 - o.late > 1 - START / SUNG ? { f: frameAt(c), place: o.place, own: this.canon, loud: .15 } : null; } /* until just before her first count they stand and watch her, and then they do what she does */ shoal(this);
    if (C && !C.gone) { const b = C.b, o = b.clip || this.walks.Casimir; C.hold = X.env ? 'letter' : null; b.hands = X.phone ? { r: { p: [.12, b.chair > .5 ? 1.13 : 1.52, .13], dir: [-.2, .9, -.3], palm: [-.2, 0, -1], curl: .7 }, l: null } : X.env && !o ? HOLD.offer : b.want.sit ? b.hands : { l: null, r: null }; }
    if (X.shirt) this.b.hands = HOLD.paper; for (const n of ['Wen', 'Mags', 'Oskar']) if (P[n] && !this.bout && !this.finale && !this.busy && !this.seen['by' + n] && Math.abs(P[n].b.x - this.b.x) < .4 && this.t - this.remarkAt > 8) { this.seen['by' + n] = 1; this.remark(n.toLowerCase(), 'near'); }
    if (this.behind) { const b = this.behind; b.update(dt, null); wearClip(this, b, dt); }
    risen(this); floorOn(this, dt); const all = [this.b, ...Object.values(P).map(p => p.b)]; for (const b of all) { if (!b.clip && !b.clipWas && !b.clipFade) b.clipShown = null; /* into the next dance they go from how they stand, and not from the last thing they danced */ if (b.clip?.own instanceof Phrase && this.bout !== b.clip.own) b.clip = null; handOver(this, b); if (b !== this.b) wearClip(this, b, dt); } wearClip(this, this.b, dt); elbowGrip(this); if (P.Oskar?.b.clip?.grip) wearClip(this, P.Oskar.b, 0); for (const b of all) (b.seenPose ||= new Float32Array(this.m.n * 3)).set(b.pose);
    if (this.ringing) { const r = this.ringing; r.t += dt; const u = r.t % 2.8; r.on = r.t < 7.5 && (u < .35 || (u > .58 && u < .95)); if (r.t < 6.5 && Math.floor(r.t / 2.8) >= r.n) { r.n++; this.sound.make('phone', { level: 1 }); } if (r.t > 7.5) this.ringing = null; } if (this.curtain) this.curtain.t += dt;
  });
  over('startBout', function (was, id, args, fn) { if (this.watch) { endWatch(this); this.watch = null; } this.touching = null; this.sat = 0; if (this.b.chair) this.b.chair = this.b.want.chair = 0; const P = PHRASES[id]; if (P?.canon) { this.goes('Casimir', { x: 9.7, z: .6, face: Math.PI - .4, v: 1.3 }); this.canon = { c: -2, numbers: () => [clamp(Math.floor(theirs(this.canon.c)), 1, 13)] /* whoever is nearest, it is the same one */ }; for (const n of PORTERS) this.goes(n, null); } return was(id, args, fn); });
  over('playDance', function (was, id, memory) { if (!begin(this, id, memory)) was(id, memory); });

  // ---- how near ----
  over('near', function (was) { const v = this.bout?.view?.() || this.leaving?.view?.() || (this.watch && watchView(this)); if (v) return v; if (this.finale?.kind === 'watched') return null; const N = this.set.at?.bench, C = this.people?.Casimir; if (N && C && this.shown?.sq === 'gone' && !this.trams.left.go && Math.abs(this.b.x - N.x) < 2) return this.hold_([[this.b, .8, .8], [C.b, .8, .8]], .56); return was(); });
  over('come', function (was, dt) { was(dt); if (this.bout?.data.kind === 'flock') this.solid += (this.bout.inn - this.solid) * (1 - Math.exp(-4 * dt)); });

  // ---- where things are that move ----
  over('bodySpot', function (was, id) {
    const s = was(id); if (s || !ours(this)) return s; const P = this.people?.[id[0].toUpperCase() + id.slice(1)], B = this.b, S = this.set, bench = S.at.bench;
    if (bench && this.shown?.sq === 'gone' && /^(letter|coat|casimir)$/.test(id)) { const c = this.people.Casimir.b, k = { coat: -.45, letter: .1, casimir: .7 }[id]; return { x: bench.x + k, z: bench.z, face: id === 'casimir' ? .2 : 1.2, look: id === 'coat' ? [bench.x, .8, bench.z] : [c.x, id === 'letter' ? 1 : 1.3, c.z] }; }
    if (id === 'stage-side' && S.marks) return { x: SIDE.x, z: S.z[1], face: Math.PI - .35, look: [5, 1.2, 1] };
    if (id === 'bare-stage' && this.shown?.marks && S.marks) { const m = S.marks.four; return { ...S.spots[id], x: m.x, z: m.z, look: [m.x + .3, 0, m.z] }; }
    if (!P || P.gone) return null; const b = P.b, side = B.x <= b.x ? -1 : 1, x = clamp(b.x + side * .75, ...S.bounds); return { x, z: clamp(b.z + .2, ...S.z), face: x < b.x ? 0 : Math.PI, look: [b.x, b.gy + 1.5, b.z] };
  });

  // ---- what is drawn ----
  const pixel = (w, V, q, r) => [V.x((q - 79) / w.set.k), w.F - (w.set.f - r) / w.set.k * V.S], look = P => PEOPLE2[P.name].look;
  over('drawPerson', function (was, g, V, P) { if (!ours(this)) return was(g, V, P); if (PEOPLE2[P.name]?.look) { if (!P.b.chair) this.stand(g, V, P.b, { x: P.b.x, y: P.b.gy, z: P.b.z }); return flat(this, g, P.name, P.b, look(P), V); } if (!PAINTED.includes(P.name)) return was(g, V, P); const F = this.figs2 ||= {}; F[P.name] ||= new Drawn(P.name, OTHERS[P.name].person); this.figD = F[P.name]; was(g, V, P.name === 'Casimir' && this.set.id === 'tram-terminus' ? { ...P, name: 'CasimirOut' } : P); });
  over('peopleAt', function (was, front, g, V, B) {
    was(front, g, V, B); if (!ours(this)) return; const S = this.set, X = this.shown || {}, C = this.people?.Casimir; watchAt(this, front, g);
    if (S.glass) front.push([-9, () => mirror(this, g, V, [...(C && !C.gone ? [['c', C.b, inGlass.casimir]] : []), ['b', this.b, this.wearing().coat ? inGlass.beritCoat : inGlass.berit]].sort((a, b) => b[1].z - a[1].z))]);
    if (S.at.hook && X.coat) front.push([-8, () => { const x = V.x(S.at.hook.x), y = V.y(S.at.hook.y, 0), u = V.S * .72, q = [[-.1, .02], [.04, 0], [.13, .12], [.17, .95], [-.18, .98], [-.17, .14]].map(([a, b]) => [x + a * u, y + b * u]); shape(g, q, '#8a6166'); line(g, [...q, q[0]], { w: 1.5, seed: 12 }); line(g, [[x, y + .05 * u], [x + .02 * u, y + .9 * u]], { w: 1.1, seed: 13 }); }]);
    if (this.ringing?.on && S.at.phone) front.push([-7, () => { const [x, y] = [V.x(S.at.phone.x), V.y(S.at.phone.y, 0)], j = Math.sin(this.t * 90) * 2, u = V.S; for (const [s, a] of [[-1, .3], [-1, .37], [1, .3], [1, .37]]) line(g, [[x + s * a * u + j, y - .14 * u], [x + s * (a + .04) * u + j, y - .05 * u], [x + s * a * u + j, y + .04 * u]], { w: 1.8, seed: 5 + a * 100, color: INK }); }]);
    if (S.pane && this.behind) front.push([-9, () => this.through(g, V)]);
    if (S.size) this.squareAt(front, g, V);
    if (X.wing && S.marks) front.push([-1, () => { const x = V.x(S.at.wing.x), y = V.y(0, S.at.wing.z), r = V.S * .9, c = g.createRadialGradient(0, 0, 0, 0, 0, r); c.addColorStop(0, 'rgba(255,220,150,.55)'); c.addColorStop(1, 'rgba(255,220,150,0)'); g.save(); g.translate(x, y); g.scale(1, .35); g.fillStyle = c; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); }]);
    if (S.marks && this.watch?.D.dark) front.push([DARK, () => { g.fillStyle = `rgba(14,11,16,${.6 * this.watch.a})`; g.fillRect(V.x(0), -200, S.width * V.S, this.H + 400); }]);
  });
  // the crowd, the trams, and a post where the picture has none
  W.squareAt = function (front, g, V) {
    const S = this.set, k = V.S / S.k * 1, T = this.trams; for (const n of ['left', 'right']) { const t = T[n]; if (Math.abs(t.x) > 1400) continue; front.push([S.lanes[0] - 1.0, () => { const s = S.size((S.rail - S.f) / (S.k * .28)) * V.S, w = 9.2 * s, h = w * 710 / 1770, /* its doors are then 2.3 m */ [x, y] = pixel(this, V, S.tram[n] + t.x, S.rail); const id = t.open && !t.go ? 'tram-open' : 'tram-shut', A = this.art && piece; g.save(); g.translate(n === 'left' ? x - w : x + w, y - h); if (n === 'right') g.scale(-1, 1); /* each has its nose the way it goes */ drawFit(g, id, w, h); g.restore(); }]); }
    if (T.right.x > 1400 || T.right.go) front.push([S.lanes[0] - 1.2, () => { const [x, y] = pixel(this, V, ...S.at.post), u = 94 * V.S / S.k; line(g, [[x, y], [x, y - 2.5 * u]], { w: 4, seed: 3, straight: true }); const q = [[x, y - 2.5 * u], [x + .5 * u, y - 2.5 * u], [x + .5 * u, y - 2.05 * u], [x, y - 2.05 * u]]; shape(g, q, '#8e939b', { straight: true }); line(g, [...q, q[0]], { w: 1.8, seed: 4, straight: true }); }]);
    for (const p of [...this.crowd?.list || [], ...(this.crowd?.last ? [this.crowd.last] : [])]) { const b = p.b, V2 = this.at(b.z), x = V2.x(b.x); if (x < V.x(0) - 40 || x > V.x(S.width) + 40) continue; front.push([b.z, () => { this.stand(g, V2, { chair: 0, lie: 0 }, { x: b.x, y: 0, z: b.z }); const front = b.z > this.b.z && Math.abs(b.x - this.b.x) < .5 && (this.bout || this.leaving); p.a = (p.a ?? 1) + ((front ? .42 : 1) - (p.a ?? 1)) * .12; flat(this, g, 'crowd' + p.i, b, p.look, V2, { a: p.a * (p.fade ?? 1) }); /* whoever is between us and her is seen through */ }]); }
  };
  const drawFit = (g, id, w, h) => { const A = the.art[id]; if (A?.ready) { g.imageSmoothingQuality = 'high'; g.drawImage(A.img, 0, 0, w, h); } };
  // the studio seen from the store: small, bright, and behind glass
  W.through = function (g, V) {
    const S = this.set, [a, b, lo, hi] = S.pane, T = S.there, o = this.watch?.cast?.find(o => o.glass), B = this.behind, q = B.seen ||= new Float32Array(this.m.n * 3), s = V.S * T.k, X = V.x(T.x), Y = V.y(T.y, 0); let at = { x: 0, y: 0, z: 0 };
    q.set(B.pose);
    g.save(); g.beginPath(); g.rect(V.x(a), V.y(hi, 0), (b - a) * V.S, (hi - lo) * V.S); g.clip(); flat(this, g, 'through', { pose: q, gy: 0, clip: B.clip || B.clipFade ? 1 : 0, walkW: 0 }, inGlass.casimir, { S: s, x: x => X + x * s, y: (y, z) => Y - y * s + z * s * .2 }); g.fillStyle = 'rgba(214,220,206,.18)'; g.fillRect(V.x(a), V.y(hi, 0), (b - a) * V.S, (hi - lo) * V.S); g.restore();
  };
  over('stageFloor', function (was, g, V) { was(g, V); const S = this.set; if (!S.marks || !this.shown?.marks) return; const B = this.bout?.data.kind === 'lead' && !this.bout.over ? this.bout : null, zf = S.z[1] + .55; for (const n in S.marks) { // the numbers are along the front edge, each straight before its place, so that nobody ever stands on one. The one that is asked for is lit, and so is its place
    const m = S.marks[n], A = this.at(m.z), F = this.at(zf), x = A.x(m.x), on = B?.here === n, ask = B?.now_?.mark === n; if (B) { g.save(); g.lineWidth = A.S * (ask ? .035 : .018); g.strokeStyle = ask ? '#ffd27a' : '#efe6d0'; g.globalAlpha = ask ? 1 : on ? .9 : .4; g.beginPath(); g.ellipse(x, A.y(0, m.z), .38 * A.S, .15 * A.S, 0, 0, Math.PI * 2); if (ask) { g.save(); g.globalAlpha = on ? .4 : .2; g.fillStyle = '#ffd27a'; g.fill(); g.restore(); } g.stroke(); g.restore(); }
    g.save(); g.translate(x, F.y(0, zf)); g.scale(1, .7); write(g, String(NUMBER[n]), 0, .12 * F.S, (ask || on ? .5 : .42) * F.S, { align: 'center', color: ask ? '#ffd27a' : '#efe6d0', a: ask || on ? 1 : .75, tilt: 0 }); g.restore(); } });
  over('floorMarks', function (was, g, V, B, D, pt) { was(g, V, B, D, pt); if (B instanceof Phrase && !B.running && !B.over) { const A = this.at(B.place.z), x = A.x(B.place.x), y = A.y(0, B.place.z), u = A.S * .13; g.save(); g.lineCap = 'butt'; for (const [a, b] of [[-1, 1], [1, 1]]) { g.strokeStyle = '#c98078'; g.lineWidth = u * .3; g.beginPath(); g.moveTo(x - a * u, y - b * u * .5); g.lineTo(x + a * u, y + b * u * .5); g.stroke(); } g.restore(); } });
  over('heldThing', function (was, g, V, b, pose, what, when) { if (what !== 'letter') return was(g, V, b, pose, what, when); if (!when) return; const h = b.joint('lHand', pose), x = V.x(h[0]), y = V.y(h[1], h[2]), u = V.S, q = [[x - .02 * u, y - .07 * u], [x + .2 * u, y - .1 * u], [x + .21 * u, y + .03 * u], [x - .01 * u, y + .05 * u]]; shape(g, q, '#e6d7a2', { straight: true }); line(g, [...q, q[0]], { w: 1.3, seed: 8, straight: true }); });
  over('drawBerit', function (was, g, V, B, D, pt) { was(g, V, B, D, pt); if (!this.shown?.shirt || !ours(this)) return; const h = this.b.joint('rHand'), x = V.x(h[0]), y = V.y(h[1], h[2]), u = V.S, q = [[x - .16 * u, y - .05 * u], [x + .12 * u, y - .06 * u], [x + .13 * u, y + .05 * u], [x - .15 * u, y + .06 * u]]; shape(g, q, '#a3a19a', { straight: true }); line(g, [...q, q[0]], { w: 1.4, seed: 9, straight: true }); line(g, [[x - .15 * u, y], [x + .12 * u, y]], { w: 1, seed: 10 }); });
  over('blitThing', function (was, g, T, V) { const c = T.id === 'drape-left' && this.curtain; if (!c) return was(g, T, V); const a = Math.sin(c.t * 1.5) * .018 * Math.exp(-c.t / 5), x = V.x(T.box[0]); g.save(); g.transform(1, 0, a, 1, 0, 0); g.translate(-a * V.y(T.box[3], 0) * 0, 0); was(g, T, V); g.restore(); });

  // ---- a door before its time, or a thing: somebody says what is still to do ----
  addEventListener('keydown', e => { if (e.key !== ' ' || e.repeat || !the || !ours(the) || the.bout || the.finale || the.leaving || the.nearest() || !Object.keys(the.hot).length) return; const id = ['store-door', 'studio-door', 'square-edge'].find(n => { const s = the.set.spots[n]; return s && Math.abs(s.x - the.b.x) < .5; }) || Object.keys(the.set.spots).find(n => Math.abs(the.set.spots[n].x - the.b.x) < .4) && 'thing'; if (id && the.t - (the.early2 || -9) > 2) { the.early2 = the.t; the.remark(id, 'early'); } }, true);
  joinBench(W); joinFloor(W); joinTop(W, { BOUTS, KINDS, HOW });
  joinStreet(W);
}
