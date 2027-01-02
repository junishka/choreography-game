// Chapter eight, Inward, and the whole evening, on the same engine and in the manner of chapter7.js: its own save, ?chapter=8, and ?from= tell | stairs | alone | decide | friday | half | wing | night | solo | flood | home-lobby | home-street.
// The story is story/chapter8.ink. What is danced and how is in design/chapter8/plan.md. The files: chapter8-clip (the tracked passage), -phrase (one more each time, and its strip), -night (the evening, seen from the wing, and the Flood), -top (from the top), -people, -sets (the four new places, drawn until they are painted), -air (the sounds, and which music is still a stub), -words.
// What was decided in the chapters before comes from their own saves, one from each (carried() below). A chapter that hasn't been played counts as restored. For trying it: &was=restore,leave,remake,restore,... in the order of the evening (laying out, herring, mooring Noor, mooring Piet, ebb, reeds, holding), and &solo=restore|leave|remake with ?from=solo
// Who is where, and what has happened, is all in w.shown (X below), because that is what a saved game keeps: arrive() puts everybody where it says.
// It touches nothing while another chapter is open. TO LET PLAYERS IN set SHUT8 to false: onward8() is then a button for the closing card of chapter seven
import { World } from './world.js';
import { SETS, CARDS } from './sets.js';
import { rooms } from './rooms.js';
import { BOUTS, KINDS } from './bout.js';
import { OTHERS } from './company.js';
import { HOW, OPEN } from './how.js';
import { saveAs } from './saved.js';
import { line, clamp, lerp, smooth } from './draw.js';
import { ART } from './art.js';
import { flat } from './chapter2-people.js';
import { listen3 } from './chapter3-phrase.js';
import { strip5 as slip5, Phrase5 } from './chapter5-phrase.js';
import { stale } from './chapter5-air.js';
import { pool } from './chapter5-sets.js';
import { walk5, go5, step5, at5 } from './chapter5-move.js';
import { BY_HEART } from './heart.js';
import { joinBeside } from './beside.js';
import { waits } from './walks.js';
import { Phrase7, strip7 as slip7 } from './chapter7-phrase.js';
import { strip6 as slip6 } from './chapter6-phrase.js';
import { windOver, hairs } from './chapter6-sets.js';
import { stale6 } from './chapter6-air.js';
import { wear7, begins7 } from './chapter7-clip.js';
import { still7 } from './chapter7-air.js';
import { CARDS7 } from './chapter7-sets.js';
import { Add8, PHRASES8, lap8, strip8 as slip8 } from './chapter8-phrase.js';
import { atRest } from './rest.js';
import { Top8, TopHeart8, strips } from './chapter8-top.js';
import { Night8, PARTS8N, begin8, end8, resume8, free8, night8On, night8Draw, flood8, waiting8, chair, FOLD8, X8, onstage8 } from './chapter8-night.js';
import { FIRST8, sitting8, frame8 } from './chapter8-clip.js';
import { PEOPLE8, SEVEN8, PORTERS8, THIRTEEN8, GUESTS8 } from './chapter8-people.js';
import { SETS8, CARDS8, wings, stairs, corridor, street8, pen8, cueLamp, drapes, spotLight, lastStep, WINGS, DOORS, STREET } from './chapter8-sets.js';
import { sound8 } from './chapter8-air.js';
import { CREDIT8, AGAIN8 } from './chapter8-words.js';
import { programme8, wasOpen8 } from './chapter8-programme.js';

const Q = new URLSearchParams(location.search), KEY8 = 'marking-play-8-1', SHUT8 = true;
const shelf = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* private window */ } } };
const stage = rooms['weighhouse-stage'], lobby = rooms['weighhouse-lobby'];
let the8 = null, took8 = null, here8 = 0; /* took8: the save that is being taken up, while its line is said. here8: a line of the story has been said on this page, so the card at the end follows it and isn't come back to */

// ---- what was decided before. Each thing from the save of the chapter in which it was decided ----
const NAMES = ['laying_out', 'herring', 'mooring_noor', 'mooring_piet', 'ebb', 'reeds', 'holding'], PARTS = ['laying-out', 'herring', 'mooring-noor', 'mooring-piet', 'ebb', 'reeds', 'holding'], WAYS8 = ['restore', 'leave', 'remake'];
const SAVES = [['marking-play-6', ['laying_out', 'facing', 'kept_programme']], ['marking-play-2-1', ['herring', 'saw_shirt', 'sum_done']], ['marking-play-3-1', ['mooring_noor']], ['marking-play-4-1', ['mooring_piet']], ['marking-play-5-1', ['ebb']], ['marking-play-6-1', ['reeds', 'sum_done']], ['marking-play-7-1', ['holding']]], HEED = ['heed_knee', 'heed_spine', 'heed_breath', 'heed_hands', 'heed_ear'];
export function carried() {
  const out = {}; for (const [key, names] of SAVES) { let V = null; try { const s = JSON.parse(shelf.get(key)); V = s?.ink && JSON.parse(s.ink).variablesState; } catch { V = null; } if (!V) continue; const val = n => { const v = V[n]; return typeof v === 'string' ? v.replace(/^\^/, '') : v; }; for (const n of names) { const v = val(n); if (v == null || v === '' || v === 'none' || v === false || NAMES.includes(n) && !WAYS8.includes(v)) continue; out[n] = v; } for (const n of HEED) { const v = val(n); if (typeof v === 'number') out[n] = (out[n] || 0) + v; } }
  const was = (Q.get('was') || '').split(',').map(x => x.trim()); NAMES.forEach((n, i) => { if (WAYS8.includes(was[i])) out[n] = was[i]; out[n] ||= 'restore'; }); return out;
}
function carry(tale) { const C = carried(); for (const k in C) tale.set(k, C[k]); }

const sat = o => tale => { the8.shown = { ...o }; carry(tale); for (const k of ['inward', 'credit']) if (Q.get(k === 'inward' ? 'solo' : k)) tale.set(k, Q.get(k === 'inward' ? 'solo' : k)); };
const until = (re, on) => tale => { on?.(tale); for (let i = 0; i < 160; i++) { const l = tale.next(); if (!l) { const c = tale.choices(); if (!c.length) return; tale.choose(0); } else if (re.test(l.text)) return; } };
const told = { who_told: 'berit', sure_inward: .7 }, later = { ...told, sure_inward: .9, credit: 'after', knee_peace: 'thanked', inward: 'restore' };
export const FROM8 = {
  tell: ['who_says', 'blank', {}, t => { the8.shown = {}; carry(t); }],
  stairs: ['back_stairs', 'weighhouse-stage', told, sat({ ph: 'tell' })],
  alone: ['alone', 'back-stairs', { ...told, credit: 'after' }, sat({})],
  decide: ['inward_decision', 'weighhouse-stage', { ...told, credit: 'after', knee_peace: 'thanked' }, sat({ ph: 'alone', lamp: 1 })],
  friday: ['friday', 'blank', later, sat({})],
  half: ['the_half', 'weighhouse-stage', later, sat({ ph: 'friday' })],
  wing: ['wing', 'dressing-rooms', later, sat({})],
  night: ['night', 'weighhouse-wings', later, sat({ cue: 'red' })],
  solo: ['solo', 'weighhouse-wings', later, sat({ cue: 'red' })],
  flood: ['flood', 'weighhouse-wings', later, sat({ cue: 'green' })],
  'home-lobby': ['lobby', 'weighhouse-wings', later, sat({ pair: 'hand' })],
  'home-street': ['home', 'weighhouse-lobby', later, sat({ pair: 'hand' })],
};
const test = Q.get('test'), asked = Q.get('chapter');
export const EIGHT = !test && !!window.MARKING_STORY_8 && (asked === '8' || Q.get('from') in FROM8);
let reread = false; try { reread = performance.getEntriesByType('navigation')[0]?.type === 'reload'; } catch { /* then it begins */ }
const ended = () => { try { return !!JSON.parse(shelf.get(KEY8))?.over; } catch { return false; } };
const first = () => { const u = new URL(location.href); for (const k of ['from', 'as', 'chapter', 'ch', 'was', 'solo', 'credit']) u.searchParams.delete(k); u.searchParams.set('ch', '1'); location.replace(u); };
const everybody = w => [w.b, ...Object.values(w.people || {}).map(P => P.b)];

// ---- the closing card: the step, with the old pair on it and the water round it, and under it INWARD and whose it is. The buttons come after four seconds, or as soon as anything is pressed ----
export function closing8(tale, sheet, again) {
  if (!EIGHT) return false; const w = the8; if (!here8 && w && (!reread || wasOpen8())) { programme8({ w, sheet, again, first, X: w.shown, play: (card, steps, hands) => evening(w, card, steps, hands) }); return true; } /* the game opened again another day opens on the programme. The same page read again shows its card again */ if (w) w.said = null; const { c, el } = sheet('close', 'Inward'); c.classList.add('eight8'); c.querySelector('h2').remove(); const p = document.createElement('canvas'); p.width = 1120; p.height = 627; p.style.cssText = 'width:min(560px,100%);display:block;margin:0 auto 14px;'; c.append(p); const g = p.getContext('2d'), draw = () => lastStep(g, w, p.width, p.height, (x, y, s) => { const V = { S: s, x: q => x + q * s, y: q => y - q * s }; w?.shoePair(g, V, 0, 0, 0, 1, 1); }); draw();
  const L = CREDIT8[tale.get('credit')] || CREDIT8.odile, h = el('h2', '', L[0]); h.style.letterSpacing = '.12em'; for (const t of L.slice(1)) el('p', '', t);
  const row = document.createElement('div'); row.style.cssText = 'visibility:hidden;margin-top:18px;'; const b = document.createElement('button'), a = document.createElement('button'), f = document.createElement('button'); b.textContent = AGAIN8; b.onclick = () => w && evening(w, c); a.textContent = 'Begin it again'; a.onclick = again; f.textContent = 'Back to the first chapter'; f.onclick = first; for (const q of [b, a, f]) { q.style.margin = '0 4px'; row.append(q); } c.append(row); row.style.opacity = 0; row.style.transition = 'opacity 1.2s'; const seen = e => { if (e?.repeat) return; removeEventListener('keydown', seen, true); removeEventListener('pointerdown', seen, true); clearTimeout(wait); row.style.visibility = ''; row.style.opacity = 1; }, wait = setTimeout(seen, 4000); addEventListener('keydown', seen, true); addEventListener('pointerdown', seen, true); c.tabIndex = -1; c.focus({ preventScroll: true }); return true;
}
export function onward8() { // a button on chapter seven's closing card, when players may come in
  if (SHUT8 || !window.MARKING_STORY_8) return; const card = document.getElementById('close'); if (!card) return; const b = document.createElement('button'); b.textContent = 'Go on to the last chapter'; b.style.marginRight = '8px'; b.onclick = () => { const u = new URL(location.href); for (const k of ['from', 'as', 'ch']) u.searchParams.delete(k); u.searchParams.set('chapter', '8'); location.replace(u); }; card.insertBefore(b, card.querySelector('button'));
}
// "Watch it again": the whole evening in the forms that were chosen, with no words and nothing to press. M or Esc ends it
//   steps   which of it: 0 to 6 the seven parts, 7 her solo, 8 the Flood. hands: the player dances it, from the wing and with the keys it was learned with, as in the evening itself (the programme, chapter8-programme.js)
const ALL8 = [0, 1, 2, 3, 4, 5, 6, 7, 8];
function evening(w, card, steps = ALL8, hands = 0) {
  if (w.again) return; const X = w.shown, kept = JSON.stringify(X), home = { id: w.set.id, x: w.b.x, face: w.b.heading }; w.again = 1; w.zones = () => {}; card.hidden = true; w.said = null; w.next = ''; let i = -1, over = 0, busy = 1, fin = 0; const ids = PARTS.map(p => `${p}-${{ restore: 'restored', leave: 'left', remake: 'remade' }[X.f8?.[p]] || 'restored'}`), slip = document.createElement('div'); slip.setAttribute('role', 'status'); slip.textContent = hands ? 'The keys are the ones you learned. M ends it.' : 'M ends it.'; slip.style.cssText = "grid-area: 1 / 1; align-self: start; justify-self: center; z-index: 1; margin-top: 16px; padding: 9px 16px 7px; background: #ece2c6; border: 1.5px solid #3b2f26; font: 17px/1.4 'Special Elite', monospace; pointer-events: none;"; card.parentNode.append(slip);
  const DANCE = /^(arrow(left|right|up|down)|[wasd ])$/, key = e => { const k = e.key.toLowerCase(); if (e.metaKey || e.ctrlKey || e.altKey || k === 'tab' || k === 'v' || hands && w.bout && DANCE.test(k)) return; e.stopImmediatePropagation(); e.preventDefault(); if (k === 'm' || k === 'escape') over = 1; }; addEventListener('keydown', key, true);
  const inWing = () => { const A = w.set.at.wing; w.b.clip5 = null; w.b.place(A.x, A.z, A.face); w.b.face = A.face; }, round = id => { fin = 0; if (!w.startBout(id, { most: 0 }, () => { fin = 1; })) fin = 1; };
  const solo = () => { const how = X.inward || 'restore', name = { restore: 'inward-restored', leave: 'inward-left', remake: 'inward-remade' }[how]; end8(w); w.shown.night8 = name; if (how === 'remake') { wings.open8 = 1; w.rise8 = { t: 9 }; } if (hands) { const P = w.set.solo8[name]; w.b.place(P.x - .5, P.z, 0); w.b.face = 0; round('inward-night'); return; } const S = w.solo8 = { how, t: 0 }; if (how === 'leave') slip.textContent = 'Her light, with nobody in it. M ends it.'; if (how !== 'leave') { const B = S.B = new Add8(w, 'inward-night', { ...PHRASES8['inward-night'], heart: 1, place8: w.set.solo8[name] }, { most: 0, finish: () => { S.end = 1; } }); w.b.place(B.stand.x, B.stand.z, B.stand.face); w.b.face = B.stand.face; B.state = 'ready'; B.held = () => true; } };
  const begin = () => { const n = steps[i]; w.rest8 = null; if (!hands) slip.textContent = 'M ends it.'; if (n > 7) { w.solo8 = null; w.b.clip5 = null; flood(w); return; } if (n === 7) return solo(); if (!hands) { const N = begin8(w, ids[n]); if (N?.F.on) onstage8(w, N); return; } w.nights8 = ids[n]; round('night-' + PARTS[n]); if (w.bout?.on) { const P = w.bout.stand; w.b.place(P.x - .5, P.z, 0); w.b.face = 0; } };
  const done = () => { const n = steps[i]; if (n > 7) return !w.finale; if (hands) return !!fin; if (n === 7) return !w.solo8 || w.solo8.end || w.solo8.how === 'leave' && w.solo8.t > 9; return !!w.night8?.done && w.t - w.night8.done > .8 && (!(w.night8.F.settle || w.night8.F.keeps) || w.night8.after > 1.1) && atRest(w); };
  w.cut(() => { w.shown = { ...JSON.parse(kept), stage: 'night', cue: 'green', pell: 'desk', pair: null, pairs: null, empty: 0, open: 0, inside: 0, flooded: 0, fallen: 0, on8: null, rest: null, watch: 1 }; w.go('weighhouse-wings'); w.shownWas = w.shown; for (const n of SEVEN8) if (w.people[n]) w.people[n].pair8 = 0; /* the pairs they picked up at the end belong to the end */ inWing(); w.edge = 1; i = 0; begin(); w.cam = w.camAt(); w.straight = .4; busy = 0; }, .5);
  const look = () => {
    if (!over && !busy && i >= 0 && done()) { if (i === steps.length - 1) { if (steps[i] > 7) over = 1; else { busy = 1; w.after_(1.6, () => { over = 1; }); } } else { const S = w.night8, apart = !hands && (S?.me || ids[steps[i + 1]] === 'ebb-remade') || hands && (steps[i + 1] === 7 || ids[steps[i + 1]] === 'ebb-remade'); if (apart) { busy = 1; w.cut(() => { busy = 0; if (over) return; const me = S?.me; end8(w); if (me) inWing(); i++; begin(); w.cam = w.camAt(); }, .5); } else { i++; begin(); } } }
    if (!over) return requestAnimationFrame(look);
    slip.remove(); removeEventListener('keydown', key, true); if (w.bout) { w.bout.over = 'left'; w.bout = null; } w.solo8 = w.rest8 = null; end8(w); w.finale = null; w.flood8 = null; w.keys = {}; w.cut(() => { w.shown = JSON.parse(kept); wings.open8 = 0; w.go(home.id, home.x, home.face); w.shownWas = null; w.b.clip5 = null; w.again = 0; delete w.zones; card.hidden = false; card.focus({ preventScroll: true }); }, .5);
  }; requestAnimationFrame(look);
}
function flood(w, from = 0) { if (w.shownWas !== w.shown) w.arrive8(); /* when the Flood is the first thing on the page, everybody has to be there before it begins */ w.rest8 = null; const S = flood8.init(w, from); w.finale = { id: 'flood', kind: 'watched8', t: from, len: flood8.len, c: 0, paint: 0, me: { q: 0, started: true, prints: [] }, set: {}, prints: [], passed: [] }; return S; }

// ---- a page opened again: the place as it was before its line is said, which then does what it does the second time over ----
function retake(w, l, took) {
  const X = w.shown, act = l.tags.act, at = [w.b.x, w.b.z, w.b.heading], rest = X.rest, on = X.on8; if (act === 'pell-crosses') X.pell = 'lamp'; if (act === 'piet-climbs' || act === 'pairs-up') X.pairs = null; /* what the line is about to do has not been done */
  w.arrive8(); if (act === 'pairs-up' && X.f8?.['mooring-piet'] === 'leave' && w.people.Piet) { const q = w.people.Piet, s = w.set.at.row[SEVEN8.indexOf('Piet')]; q.gone = 0; q.b.place(s.x, s.z, s.face); } /* he has climbed up already */ w.b.place(...at); w.b.face = at[2]; w.shownWas = w.shown; if (on && !took.bout && !l.tags.dance && w.set === wings) resume8(w, on); if (rest && !took.bout && !l.tags.scene) { w.rest8 = { f: rest.f, place: rest.place, sits: rest.sits, let: 9 }; w.b.clip5Cut = true; if (rest.sits) w.b.sit = w.b.want.sit = 1; if (rest.ring) { const R = w.ring8({ w }); R.settle(); w.ringed8 = R.L; if (rest.sits) for (const c of R.L) c.q.b.sit = c.q.b.want.sit = 1; } w.restWas = w.rest8; X.rest = rest; }
}

// what she is still in the last shape for, and the thirteen with her. Any other line, and they come to rest first. In the night "Your head comes up" is that: she sits up out of the last fold, and looks at the second curtain, and then out in front (w.look8)
const HELD8 = /Your right hand's still pointing at|That's where we were|But your head has come round|Thirteen people are pointing|Who are we looking at|Whoever's come|Your left arm didn't get/;

// ---- before a line is said ----
export function before8(l, w, took) { if (!EIGHT) return null; the8 ||= w; took8 = took || null; here8 = 1; if (took) retake(w, l, took); const t = l.tags, X = w.shown ||= {}, act = t.act; /* main.js goes to the place before the line is shown, and arrive() has to know which visit it is */
  if (act === 'all-seven') X.ph = 'tell'; if (act === 'lamp-lit') X.ph = 'alone'; if (act === 'all-on-stage') X.ph = 'friday'; if (t.scene === 'back-stairs') X.down = X.pellIn = 0; if (t.scene === 'dressing-rooms') { X.emil = 1; X.door = null; } if (t.scene === 'weighhouse-wings' && w.set !== wings) { X.pell = 'lamp'; X.cue = X.pairs = X.pair = null; X.open = X.flooded = X.fallen = 0; } if (t.scene === 'weighhouse-lobby') X.emil = 1;
  return t.by ? waits(l, w) : null; }

// ---- before every line from show() in main.js ----
export function tell8(l, { tale }) {
  if (!EIGHT || !the8) return; const t = l.tags, w = the8, act = t.act, X = w.shown ||= {}, text = l.text || ''; if (act === 'all-seven' && !Q.get('from')) carry(tale);
  const P = n => w.people?.[n], A = w.set.at || {}, go = (n, s, o = {}) => P(n) && w.goes5(n, { ...s, v: 1.3, ...o }), away = (n, s, o = {}) => go(n, s, { through: 1, ...o, then: () => { P(n).gone = 1; } });
  X.stage = tale.get('c08_stage'); X.credit = tale.get('credit'); X.inward = tale.get('inward'); X.f8 = Object.fromEntries(NAMES.map((n, i) => [PARTS[i], tale.get(n) || 'restore'])); CARDS8.now = { credit: X.credit, herring: X.f8.herring };
  if (t.music && t.music !== 'off' && !w.sound.score?.listCues?.()[t.music]) delete t.music; /* the cues that are asked for and not there yet: CUES8 in chapter8-air.js */ if (/^(performance|inward-solo|flood|water)$/.test(t.music || '')) delete t.music; /* those that are there go by their own clock, and here the player's hands or the stage have it */
  if (t.scene) { w.rest8 = null; end8(w); w.flood8 = null; X.door = null; wings.open8 = 0; if (t.scene !== w.set.id) X.at8 = null; }
  if (act === 'all-on-stage' && w.set === stage) { X.dark = 1; w.pass(t.way, () => { X.dark = 0; w.b.clip5 = null; w.arrive8(); w.b.place(4.9, w.set.z[1], .5); w.b.face = .5; w.cam = w.camAt(); }); } /* the same place two days later: the picture is held, as between two places */
  if (w.rest8 && !w.rest8.sits && !w.bout && !t.learn && !t.dance && text && !HELD8.test(text)) w.rest8 = { ...w.rest8, sits: 1 };
  w.look8 = w.set !== wings || X.inward !== 'restore' ? null : /^Your head comes up/.test(text) ? { x: w.set.at.wing.x, y: 1.1, z: w.set.at.wing.z } : /^And out in front/.test(text) ? { x: w.b.x, y: 1.2, z: 9 } : null;
  if (!w.bout && text && !/^(At the end (he puts|Noor's got|his hand)|Her left hand's up)/.test(text)) free8(w); if (/^One hand came down/.test(text)) sound8(w, 'hush'); /* in the night: whoever is still in the last shape of their part because it is spoken of */
  // the stage
  if (act === 'all-seven') X.ph = 'tell'; if (act === 'lamp-lit') { X.ph = 'alone'; X.lamp = 1; sound8(w, 'lamp'); } if (act === 'all-on-stage') { X.ph = 'friday'; X.lamp = 0; }
  if (act === 'all-seven') { w.b.place(4.9, w.set.z[1], .9); w.b.face = .9; w.cam = w.camAt(); w.straight = .4; }
  if (act === 'piet-laughs') { X.piet = 1; const q = P('Piet'); if (q) q.seat8 = { ...q.seat8, floor: 1 }; } if (act === 'wen-sum') { sound8(w, 'paper'); w.wen8 = { t: 0 }; } if (act === 'nothing-comes') w.hands8 = { t: 0 };
  if (/^(Casimir: )?To the end\?$/.test(text) || act === 'lamp-off') w.drape = 0; if (act === 'lamp-off') { X.lamp = 0; X.dark = 1; w.rest8 = null; sound8(w, 'lamp'); } else if (t.scene && act !== 'all-on-stage') X.dark = 0;
  if (t.learn === 'inward-all') X.ph = 'ring'; if (t.learn === 'inward-top' || t.learn === 'inward-top-heart') { w.rest8 = null; if (X.ph !== 'alone') X.ph = 'wall'; } if (/^inward-(again|heart)$/.test(t.learn || '') && X.ph !== 'alone') X.ph = 'wall'; if (X.stage === 'decide') w.rest8 = null;
  // the back stairs
  if (act === 'pell-door') { const q = P('Pell'); if (q) { q.gone = 0; q.b.place(A.pell.x + .5, A.pell.z, Math.PI); go('Pell', A.pell, { v: 1 }); sound8(w, 'door'); X.pellIn = 1; } } if (/^Were you where you always stood/.test(text)) { X.pellIn = 0; away('Pell', { x: A.pell.x + .9, z: A.pell.z }); }
  if (act === 'stairs-down') { X.down = 1; sound8(w, 'squeak'); w.cut(() => { const q = P('Odile'), D = A.down; if (!q) return; q.b.ground = () => 0; q.b.place(D.x - .45, D.z, .4); q.b.face = .4; w.b.place(D.x - 1, w.set.z[1], .3); w.b.face = .3; w.cam = w.camAt(); }, .5); } if (t.object === 'stop-letter') sound8(w, 'paper');
  // the doors
  if (act === 'emil-programme') { X.emil = 1; const q = P('Emil'); if (q) q.gone = 0; } if (act === 'emil-goes') { X.emil = 0; away('Emil', A.emilOff, { v: 1.4 }); } if (w.set === corridor || t.scene === 'dressing-rooms') doorway(w, l);
  // the wing
  if (act === 'odile-chair') X.pell = 'lamp'; if (act === 'pell-crosses') { X.pell = 'desk'; go('Pell', { x: w.set.seamX + 1, z: .5, face: 0 }, { through: 1, then: () => go('Pell', A.desk, { v: 1.6 }) }); } if (act === 'cue-red') { X.cue = 'red'; sound8(w, 'cue'); } if (act === 'cue-green') { X.cue = 'green'; end8(w); sound8(w, 'cue'); for (const n of [...SEVEN8, ...PORTERS8]) if (P(n) && !P(n).gone) away(n, { x: 15.2, z: .6 }, { v: 2 }); } if (t.scene === 'weighhouse-wings') { X.cue = null; X.pairs = null; }
  const N = /^night-(.+)$/.exec(t.learn || ''); if (N && t.dance) { X.part = N[1]; w.nights8 = t.dance; } if (/^inward-(restored|left|remade)$/.test(t.dance || '')) { X.night8 = t.dance; if (t.dance === 'inward-left') X.empty = 1; } if (act === 'left-foot') sound8(w, 'step'); if (act === 'curtains-up') { X.open = 1; w.rise8 = { t: 0 }; sound8(w, 'curtain'); }
  if (t.dance === 'flood') { X.empty = 0; end8(w); } if (act === 'piet-climbs' || act === 'pairs-up') { X.pairs = 1; pairsUp(w, act); } if (act === 'pair-in-hand') { X.pair = 'hand'; sound8(w, 'step'); } if (act === 'curtain-in') { X.fallen = 1; w.fall8 = { t: 0 }; sound8(w, 'curtain', { len: 6 }); w.after_(3, () => sound8(w, 'clap')); }
  // the lobby and the street
  if (t.scene === 'weighhouse-lobby') { X.pair = 'hand'; X.emil = 1; w.fall8 = null; } if (act === 'seven-in-socks') X.seven = 1; if (act === 'emil-ahead') { X.emil = 0; sound8(w, 'door'); away('Emil', { x: lobby.bounds[0] - .3, z: lobby.z[0] }, { v: 1.8 }); }
  if (t.scene === 'own-street') { X.pair = 'hand'; X.step = 'old'; X.inside = 0; } if (act === 'step-seen') w.near8 = { t: 0 }; if (act === 'old-pair-down') { w.cut(() => { X.pair = null; X.step = 'eighth'; X.shod = 1; }, .6); sound8(w, 'step'); } if (act === 'door-shuts') { sound8(w, 'door'); w.cut(() => { X.inside = 1; }, .5); }
}
// whoever is speaking stands in their own doorway, and nobody else does
function doorway(w, l) { const X = w.shown, D = { Ambrose: 'ambrose', Casimir: 'casimir', Noor: 'noor-piet', Piet: 'noor-piet', Sunniva: 'sunniva', Hedda: 'hedda', Emeric: 'emeric' }[l.who] || (/^They've got one kettle/.test(l.text || '') ? 'noor-piet' : /^Oskar's putting on/.test(l.text || '') ? 'hedda' : null), same = X.door && D === X.door; if (l.who === 'Pell') X.door = null; else if (D && !same) { X.door = D; sound8(w, 'knock'); } else if (!D && l.who !== 'Berit' && !/^He looks/.test(l.text || '')) X.door = null; doors(w); }
function doors(w) { if (w.set !== corridor) return; const X = w.shown, at = n => corridor.px(corridor.doors8[n], .12), put = (n, x, on) => { const q = w.people[n]; if (!q) return; if (on && q.gone) { q.b.place(x, .12, 1.4); q.b.face = 2.2; } q.gone = on ? 0 : 1; }; for (const n of ['Ambrose', 'Casimir', 'Sunniva', 'Hedda', 'Emeric']) put(n, at(n.toLowerCase()), X.door === n.toLowerCase()); put('Noor', at('noor-piet') - .22, X.door === 'noor-piet'); put('Piet', at('noor-piet') + .22, X.door === 'noor-piet'); }
function pairsUp(w, act) { const S = w.set.at, X = w.shown; SEVEN8.forEach((n, i) => { const q = w.people[n]; if (!q || act === 'piet-climbs' && n !== 'Piet') return; const s = n === 'Emeric' ? { x: w.set.spots['tape-cross-home'].x + .75, z: 2.2, face: Math.PI } : S.row[i]; if (q.gone) { q.gone = 0; q.b.place(n === 'Piet' && X.f8?.['mooring-piet'] === 'leave' ? s.x : 12.9, n === 'Piet' && X.f8?.['mooring-piet'] === 'leave' ? w.set.z[1] : 1, Math.PI); } w.after_(i * .5, () => w.goes5(n, { ...s, v: 1.6, then: () => { if (n !== 'Emeric') q.pair8 = 1; } })); }); }

export const strip8 = (B, counting) => { if (!EIGHT) return; const I = B && !B.over && B.inner5 ? B.inner5 : B; slip5(I instanceof Phrase5 ? I : null, counting); slip6(I?.asks6 ? I : null, counting); slip7(I instanceof Phrase7 ? I : null, counting); slip8(I?.strip8 ? I : null, counting); strips(B); };

if (EIGHT) {
    window.MARKING_STORY = window.MARKING_STORY_8; saveAs(KEY8); if (asked === '8' && !reread && !ended()) shelf.set(KEY8, null); /* the page read again goes on where it was, and when it has been danced to its end it opens on the programme */
  Object.assign(OPEN, { chapter: '8. Inward', other: { label: 'or go back to the first chapter', go: first } }); Object.assign(CARDS, CARDS8, { 'stop-letter': CARDS7['stop-letter'] }); Object.assign(OTHERS, PEOPLE8); Object.assign(rooms, SETS8); Object.assign(SETS, SETS8);
  const all = s => ({ hold: s, press: s }), strip = { hold: 'Hold each key until its piece of the bar is full, then change to the next. It waits for you.', press: 'Press each key once when the last piece is full. It waits for you.' };
  Object.assign(HOW, { 'inward-stairs': strip, 'inward-floor': strip, 'inward-open': { hold: 'From the beginning each time, and one more. On the last one let go of everything.', press: 'From the beginning each time, and one more.' }, inward: all('Up to five, and down again.'), 'inward-all': all('They start when you start.'), 'inward-again': all('Up to five, and down again.'), 'inward-night': all('It starts when you do.'), 'inward-heart': BY_HEART, 'inward-top-heart': BY_HEART, 'inward-top': all('Each part has the keys you learned it with. The first is space.') });
  for (const p in PARTS8N) { HOW['night-' + p] = all('The keys are the ones you learned. Nobody is waiting for you.'); BOUTS['night-' + p] = { kind: 'night8', as: 'night' }; }
  Object.assign(KINDS, { add: Add8, night8: Night8, top: Top8, heart: function (w, id, data, o) { return id === 'inward-heart' ? new Add8(w, id, data, o) : new TopHeart8(w, id, data, o); } }); for (const k in PHRASES8) BOUTS[k] = { kind: 'add', ...PHRASES8[k] }; BOUTS['inward-top'] = { kind: 'top' }; BOUTS['inward-heart'] = { kind: 'heart', ...PHRASES8['inward-again'], heart: 1 }; BOUTS['inward-top-heart'] = { kind: 'heart' };
  Object.assign(stage, { dance: { x: 3.1, z: 1.75 }, dance8: { x: 4.9, z: 1.9 }, run7: [1.5, 9.5], under: 140 / 165 }); stage.bounds = [1.15, stage.bounds[1]]; stage.at = { ...stage.at, wing: { x: 1.25, z: stage.at.wing.z }, lamp: { x: 6.6, z: 1.1 } };
  const S0 = stage.spots; Object.assign(S0, { 'stage-right-wing': { ...S0['stage-right-wing'], x: 1.25 }, 'bare-stage': { ...S0['bare-stage'], x: 4.9 }, 'own-knee': { ...S0['bare-stage'], x: 4.9, look: [5.0, .2, 2] }, 'pass-door': { x: 9.25, z: stage.z[1], face: 0, look: [10, 1.4, .5] } });
  // who is where on the stage. y: on a chair. floor: on the floor
  const TELL = { Ruth: [1.7, .75, .46], Noor: [2.5, .55, 0, 1], Piet: [3.15, .8, .46], Sunniva: [3.8, .45, .46], Emeric: [4.45, .35], Hedda: [5.35, .4, .46], Casimir: [6.1, .6, .46], Mags: [6.85, .4, .46], Ambrose: [7.5, .85, .46], Wen: [8.2, .5, .46], Oskar: [8.85, .9, .46] };
  const STAND = { Wen: [1.9, 1.0], Porter1: [2.45, .5], Noor: [3.0, 1.1], Piet: [3.6, .55], Mags: [4.2, .4], Sunniva: [5.6, .45], Casimir: [6.1, 1.05], Porter2: [6.6, .45], Emeric: [7.15, .9], Hedda: [7.7, .5], Ambrose: [8.25, 1.0], Porter3: [8.8, .5], Oskar: [9.25, 1.05] };
  const RING = { Porter1: [2.45, .3], Casimir: [3.3, .3], Mags: [4.14, .3], Oskar: [4.98, .3], Sunniva: [5.82, .3], Porter2: [6.66, .3], Hedda: [7.5, .3], Piet: [2.9, 1.2], Noor: [3.72, 1.2], Emeric: [6.24, 1.2], Ambrose: [7.1, 1.2], Wen: [2.92, 2.5], Porter3: [7.2, 2.5] }; /* three rows, each in the gaps of the one behind it, and nobody cut off at the sides */
  const WALL = Object.fromEntries(THIRTEEN8.map((n, i) => [n, [1.5 + i * .62, .28 + i % 2 * .1]]));

  const W = World.prototype, over = (name, f) => { const was = W[name]; W[name] = function (...a) { return f.call(this, (...b) => was.apply(this, b), ...a); }; }, ours = w => w.set.id in SETS8 || w.set === stage || w.set === lobby, painted = w => w.set.id in SETS8; let heard = false;
  const DECIDE = { 'bare-stage': 'restore', 'work-light': 'leave', 'stage-right-wing': 'remake' };
  over('remark', function (was, what, how, n) { return was(ours(this) && how === 'try' && DECIDE[what] || what, how, n); });
  over('go', function (was, ...a) { the8 = this; if (!heard) { heard = true; listen3(this); } was(...a); });
  over('who', function (was, name) { if (!ours(this) || name === 'Berit') return was(name); const q = this.people?.[name]; return q && !q.gone ? q.b : null; });
  over('size', function (was) { const S = this.set, A = S.wide && ART[S.id + '-ground']; if (painted(this) && A?.ready && A.x0 == null) Object.assign(A, { px: A.img.width / S.wide * S.k, x0: -79 / S.k, top: S.f / S.k }); was(); });
  over('at', function (was, z) { const S = this.set; if (!painted(this)) return was(z); const V = this.view(), s = V.S * S.size(z), c = V.x(S.middle); return { S: s, x: x => c + (x - S.middle) * s, y: (y, w) => this.F - y * s + z * V.S * .28 + (w - z) * s * .28 }; });
  over('aim', function (was, V) { const A = was(V); if (A && ours(this)) A.y = Math.max(A.y - this.H * .05 * this.zk, this.H - (this.H - A.zy) * A.z); return A; });
  over('wearing', function (was) { const o = was(); if (this.set === street8) { o.coat = 1; o.shoes = this.shown?.shod ? 1 : 0; } return o; });
  W.goes5 = function (n, to) { go5(this, n, to); }; W.wall7 = function () { if (this.shown.ph === 'wall') ranks(this, WALL); }; W.backing7 = function () { return !Object.keys(this.walks5 || {}).length; }; W.risen7 = P => P.b.up7; W.ring8 = function (B) { return this.set === stage && this.people?.Wen ? ring(B) : null; };
  if (!W.toward) W.toward = function (kx, v) { const B = this.bout, z = B?.stand?.z ?? (this.set === stage && this.hot?.['stage-right-wing'] && this.b.x < 2.2 ? this.set.at.wing.z : this.set.box?.[3]); if (!ours(this) || z == null) return { x: kx * v, z: 0 }; return { x: kx * v, z: clamp((z - this.b.z) * 1.4, -.5, .5) }; };
  const ranks = (w, T, v = 1.5) => { for (const n in T) { const q = w.people?.[n]; if (!q || q.gone) continue; q.seat8 = null; if (q.b.clip5?.own === 'seat8') q.b.clip5 = null; const [x, z] = T[n]; if (Math.hypot(q.b.x - x, q.b.z - z) > .15) w.goes5(n, { x, z, face: 1.3, v }); } };

  // ---- the thirteen round her: they take it from her, smaller and a shade late. Hedda's arm isn't high, and Oskar's goes too far ----
  function ring(B) {
    const w = B.w, L = Object.entries(RING).map(([n, [x, z]], i) => { const q = w.people[n]; if (!q) return null; const place = sitting8(w, x, z, { much: n === 'Hedda' ? .55 : n === 'Oskar' ? 1 : .8, scale: q.b.scale }), s = begins7(w, FIRST8, place); q.seat8 = null; return { n, q, place, s, late: .12 + i * 37 % 13 * .022 + (n === 'Oskar' ? .14 : 0) }; }).filter(Boolean), past = []; let t = 0, wait = 0; for (const c of L) w.goes5(c.n, { ...c.s, v: 1.6, then: () => { c.here = 1; } });
    return { L, settle() { for (const c of L) { w.goes5(c.n, null); c.q.gone = 0; c.q.b.place(c.s.x, c.s.z, c.s.face); c.q.b.face = c.s.face; c.q.b.clip5Cut = true; c.here = 1; } },
      there(dt) { wait += dt; let ok = true; for (const c of L) { if (c.here && !c.q.b.up7) c.q.b.clip5 = { f: FIRST8, place: c.place, own: this, loud: 0 }; else if (wait < 10) ok = false; else { w.goes5(c.n, null); c.here = 1; } } return ok; },
      dance(B, f, dt) { t += dt || 0; past.push([t, f]); while (past.length > 2 && past[1][0] < t - 1) past.shift(); for (const c of L) { let g = past[0][1]; for (const [a, v] of past) if (a <= t - c.late) g = v; c.q.b.clip5 = { f: g, place: c.place, own: this, loud: 0 }; } } };
  }

  // ---- arriving: who is there, and what has already happened ----
  function arrive(w) {
    const S = w.set, A = S.at || {}, X = w.shown ||= {}; w.shownWas = w.shown; w.ambHere = false; w.walks5 = {}; w.night8 = w.flood8 = w.rest8 = w.ringed8 = w.solo8 = w.rise8 = w.fall8 = w.wen8 = w.hands8 = w.near8 = null; w.b.clip5 = null; const person = (n, x, z, face = 1.2, seat) => { const P = w.person(n, { x, z, face }); P.b.face = face; if (seat?.floor) P.b.clip5Cut = true; if (seat) { P.seat8 = { x, z, face, ...seat }; if (seat.y) { P.b.seatY = seat.y; P.b.chair = P.b.want.chair = 1; }  } return P; };
    if (S === stage) {
      if (X.ph === 'alone' || !X.ph) delete w.people.Pell; else if (X.ph === 'tell') { const D = A.pell; person('Pell', D.x, D.z, D.face); for (const n in TELL) { const [x, z, y, floor] = TELL[n]; person(n, x, z, x < 4.9 ? .5 : Math.PI - .5, y ? { y } : floor ? { floor: 1 } : null); } if (X.piet) { const P = w.people.Piet; P.seat8 = { ...P.seat8, floor: 1 }; } }
      else { const T = X.ph === 'friday' ? STAND : X.ph === 'wall' ? WALL : RING; for (const n in T) person(n, ...T[n], 1.2); person('Ruth', 9.9, .5, Math.PI - .4, { y: .46 }); }
    } else if (S === stairs) { const O = person('Odile', A.odile.x, A.odile.z, A.odile.face); if (X.down) O.b.place(A.down.x - .45, A.down.z, .4); else { O.b.ground = () => S.high8 + .16; O.b.gy = S.high8 + .16; } const P = person('Pell', A.pell.x, A.pell.z, Math.PI); P.gone = X.pellIn ? 0 : 1; }
    else if (S === corridor) { for (const n of SEVEN8) person(n, 1, .12).gone = 1; const E = person('Emil', A.emil.x, A.emil.z, Math.PI); E.gone = X.stage === 'half' && X.emil === 0 ? 1 : 0; E.hold = 'programme8'; doors(w); }
    else if (S === wings) {
      person('Odile', A.chair.x, A.chair.z, A.chair.face, { y: A.chair.y }); const P = X.pell === 'desk' || X.cue ? A.desk : A.lampman; person('Pell', P.x, P.z, P.face); for (const n of THIRTEEN8) person(n, 15.2, .6).gone = 1; wings.open8 = X.open ? 1 : 0; if (X.open) w.rise8 = { t: 9 }; if (X.fallen) w.fall8 = { t: 9 }; if (X.flooded === 99) for (const [n, s] of Object.entries(waiting8(w))) { if (X.pairs && SEVEN8.includes(n)) continue; const q = w.people[n]; q.gone = 0; q.b.place(s.x, s.z, s.face); q.b.face = s.face; }
      if (X.pairs) { SEVEN8.forEach((n, i) => { const q = w.people[n], s = n === 'Emeric' ? { x: S.spots['tape-cross-home'].x + .75, z: 2.2, face: Math.PI } : A.row[i]; q.gone = 0; q.b.place(s.x, s.z, s.face); q.b.face = s.face; if (n !== 'Emeric') q.pair8 = 1; }); }
    } else if (S === lobby) {
      const z0 = S.z[0], sx = S.spots.scale.x; person('Child', S.start.x + 1.3, z0 - .1, Math.PI); [['Odile', .2, -.55], ['Ambrose', 1.0, -.75], ['Pell', -.45, -.7], ['Casimir', 1.6, -.5], ['Noor', 2.3, -.75], ['Piet', 2.85, -.55], ['Sunniva', 3.5, -.7], ['Emeric', 4.15, -.5]].forEach(([n, x, z]) => person(n, sx + 1.1 + x, z0 + z, x < 1 ? .5 : Math.PI - .5)); const H = person('Hedda', S.bounds[0] - .35, z0 - .75, .4); H.hold = null; person('Ruth', S.bounds[0] + .1, z0 - .95, Math.PI - .4); const E = person('Emil', S.bounds[0] + .75, z0 - .35, .3); E.gone = X.emil === 0 ? 1 : 0; GUESTS8.forEach((n, i) => person(n, sx - .6 + i * .95, .3 + i % 3 * .12, i % 2 ? 1.2 : Math.PI - 1));
    }
  }
  W.arrive8 = function () { arrive(this); }; over('enter_', function (was, id) { was(id); if (ours(this)) arrive(this); });

  // ---- every frame ----
  const taken = w => w.bout?.owns?.() || w.bout?.inner5 || w.finale?.kind === 'watched8' || w.b.up7 && !w.bout || w.b.sit > .2 && !w.b.want.sit && !w.b.clip5 || !!w.solo8;
  over('update', function (was, dt) { const K = this.keys; if (ours(this) && this.rest8 && !this.bout && (K.left || K.right)) { this.rest8 = null; this.b.clip5 = null; this.b.want.sit = 0; } if (ours(this) && taken(this)) this.keys = {}; try { was(dt); } finally { if (this.keys !== K) this.keys = K; } });
  over('zones', function (was, dt) { if (!this.finale && !this.night8) was(dt); });
  over('startBout', function (was, id, args, fn) { if (ours(this)) { this.touching = null; this.drape = 0; if (this.nights8) { begin8(this, this.nights8); this.nights8 = null; } else if (!/^inward-night$/.test(id)) end8(this); } const ok = was(id, args, fn); if (ours(this) && id.startsWith('inward')) this.rest8 = null; return ok; });
  over('endBout', function (was, v, fn) { const B = this.bout; if (ours(this) && B instanceof Add8 && B.over === 'done' && B.sits && this.set !== stairs) this.rest8 = { f: B.auto || B.f == null ? frame8(B.to) : B.f, place: B.place, sits: B.keeps ? 0 : 1 }; if (ours(this)) this.ringed8 = this.rest8 && B?.ring?.L || null; was(v, fn); });
  over('playDance', function (was, id, memory) { if (!ours(this)) return was(id, memory); if (id === 'flood') { const from = took8 && this.shown.flooded || 0; if (from < flood8.len - 1) flood(this, from); } /* opened again in the middle of it, it goes on from there, and if it was over it isn't danced again */ /* the parts of the night begin with the hands, in startBout above, and the solo is the player's */ });
  over('dancing', function (was, dt) {
    was(dt); if (!ours(this)) return; if (this.shownWas !== this.shown) { const at = [this.b.x, this.b.z, this.b.heading]; if (!this.bout && !this.again) { arrive(this); this.b.place(...at); } this.shownWas = this.shown; } const b = this.b, P = this.people || {}, X = this.shown;
    if (X.ph === 'friday' && this.bout == null && this.set === stage && !this.ranked8 && P.Wen) this.ranked8 = 1; for (const k of ['wen8', 'hands8', 'rise8', 'fall8', 'near8']) if (this[k]) this[k].t += dt;
    { const R = this.rest8 || null; if (R !== this.restWas) { this.restWas = R; const p = R?.place; if (!R && !this.bout) for (const q of everybody(this)) q.want.sit = 0; X.rest = R ? { f: R.f, sits: R.sits ? 1 : 0, ring: this.ringed8 ? 1 : 0, place: { x: p.x, z: p.z, ref: p.ref, turn: p.turn, scale: p.scale } } : null; } } /* how she sits, for a saved game */ if (this.solo8) { const S = this.solo8; S.t += dt; if (S.B) { if (S.B.state === 'ready' && S.t > 1.1) S.B.state = 'run'; S.B.update(dt); } } night8On(this, dt); if (this.flood8) flood8.frame(this, dt); walks(this, dt); seats(this, dt); stale(this); still7(this); { const R = this.bout?.inner5; if (this.wind6 && !(R?.asks6 && !R.over)) this.wind6 = null; } stale6(this); aside(this);
    const R8 = this.bout ? null : this.rest8, sitting = (q, late = 0) => { if (!R8.sits || R8.let < late) return false; if (q.worn?.was) q.restSeat = { ...lap8(this, q), ...(this.look8 && q === b ? { face: 2.2 } : {}) }; else q.want.sit = 1; q.clip5 = null; return true; }; if (R8) { if (R8.sits) R8.let = (R8.let || 0) + dt; if (!sitting(b)) b.clip5 = { f: R8.f, place: R8.place, own: 'rest8', loud: 0 }; } if (!this.rest8 && !(this.bout instanceof Add8)) this.ringed8 = null; if (this.rest8 && this.ringed8 && !this.bout) for (const c of this.ringed8) if (!this.walks5[c.n] && !sitting(c.q.b, c.late)) c.q.b.clip5 = { f: this.rest8.f, place: c.place, own: 'rest8', loud: 0 }; const B = this.bout, mine = o => o === B || o === B?.inner5 || o === B?.ring || o === this.night8 || o === this.flood8 || o === this.solo8?.B || o === 'rest8' && this.rest8 || o === 'seat8';
    for (const q of everybody(this)) { if (q.clip5 && !mine(q.clip5.own)) q.clip5 = null; wear7(this, q, dt); if (q.head7 && !this.night8 && (q.head7.k *= Math.exp(-4 * dt)) < .01) q.head7 = null; if (q.head7?.k > .001) headTo(this, q); } poses(this, dt);
  });
  // nobody walks away out of the middle of a dance, or sitting: they come to rest first, and get up
  function walks(w, dt) { const later = {}; for (const n in w.walks5) { const P = w.people?.[n], q = P?.b; if (!q || P.gone || !(q.clip5 || q.up7 || q.sit > .12)) continue; q.clip5 = null; q.want.sit = 0; later[n] = w.walks5[n]; delete w.walks5[n]; } walk5(w, dt); w.walks5 = { ...later, ...w.walks5 }; }
  function headTo(w, b) { const { k, to } = b.head7, I = w.m.i, q = b.pose, h = I.head * 3, a = Math.atan2(to[2], to[0]), now = w.passage.heading(q), d = Math.atan2(Math.sin(a - now), Math.cos(a - now)) * k * .6, C = Math.cos(d), S = Math.sin(d); for (const n of ['nose', 'lEar', 'rEar']) { const i = I[n] * 3, x = q[i] - q[h], z = q[i + 2] - q[h + 2]; q[i] = q[h] + x * C - z * S; q[i + 2] = q[h + 2] + x * S + z * C; } b.stir = true; }
  function seats(w, dt) { for (const P of Object.values(w.people || {})) { const s = P.seat8, b = P.b; if (!s || w.walks5[P.name]) continue; if (s.floor) { b.want.chair = 0; s.place ||= sitting8(w, s.x, s.z, { much: .99, scale: b.scale }); b.clip5 = { f: 3697 + Math.sin(w.t * 1.3 + s.x) * 2 + (P.name === 'Piet' && w.shown.piet ? Math.abs(Math.sin(w.t * 9)) * 3 * (1 + Math.sin(w.t * .9)) : 0), place: s.place, own: 'seat8', loud: 0 }; continue; } else { b.seatY = s.y; b.want.chair = 1; } b.face = s.face; const k = 1 - Math.exp(-5 * dt); b.x += (s.x - b.x) * k; b.z += (s.z - b.z) * k; } }
  function aside(w) { const b = w.b, K = w.keys, dir = (K.right ? 1 : 0) - (K.left ? 1 : 0); if (!dir || taken(w) || w.set === lobby) return; for (const [n, P] of Object.entries(w.people || {})) { const q = P.b, dx = q.x - b.x; if (P.gone || P.seat8 || w.walks5[n] || q.clip5 || q.up7 || dx * dir < 0 || Math.abs(dx) > 1.1 || Math.abs(q.z - b.z) > .4) continue; go5(w, n, { x: q.x, z: Math.max(.35, b.z - .8), face: dx > 0 ? Math.PI : 0, v: 1.1 }); } }
  function poses(w) { // where they look, and what their hands are doing
    const X = w.shown, b = w.b, P = w.people || {}; for (const q of Object.values(P)) { if (q.gone || q.b.clip5 || w.walks5[q.name] || w.night8 || w.flood8) continue; q.b.look = { x: b.x, y: 1.45, z: b.z }; if (!q.seat8 && !q.b.want.sit && !q.b.up7 && w.set !== corridor && w.set !== stairs && Math.abs(b.x - q.b.x) > .3) q.b.face = b.x > q.b.x ? .6 : Math.PI - .6; q.b.hands = q.b.want.sit ? { ...w.lapHands() } : q.hold || q.pair8 ? { l: { p: [.3, 1.05, -.05], dir: [1, .1, .2], palm: [0, 1, 0], curl: .5 }, r: null } : q.name === 'Casimir' && !q.seat8 && w.set === stage ? FOLD8 : { l: null, r: null }; }
    if (w.look8 && !b.clip5) b.look = w.look8;
    if (w.wen8 && P.Wen && w.wen8.t < 5) P.Wen.b.hands = { l: { p: [.3, .8, -.06], dir: [1, .1, .3], palm: [0, 1, 0], curl: .4 }, r: { p: [.3, .88 + Math.sin(w.t * 9) * .008, .06 + Math.sin(w.t * 5) * .012], dir: [.7, -.3, -.5], palm: [0, -.8, -.4], curl: .7 } };
    if (w.set === stairs && P.Odile) P.Odile.b.hands = X.down ? { l: null, r: null } : { l: null, r: { p: [.34, .92, .12], dir: [.8, -.3, 0], palm: [0, -1, 0], curl: .7 } }; if (w.set === wings && X.pell === 'lamp' && P.Pell && !w.walks5.Pell) { P.Pell.b.face = -.9; P.Pell.b.hands = { l: null, r: { p: [.2, 1.86, .05], dir: [.1, 1, 0], palm: [1, 0, 0], curl: .3 } }; }
    if (w.hands8 && w.hands8.t < 3 && !b.clip5) { const k = Math.sin(clamp(w.hands8.t / 3) * Math.PI); b.hands = { l: { p: [.16, .84 + .06 * k, -.26], dir: [.5, -.6, 0], palm: [0, .7, .6], curl: .9 - .8 * k }, r: { p: [.16, .84 + .06 * k, .26], dir: [.5, -.6, 0], palm: [0, .7, -.6], curl: .9 - .8 * k } }; }
    if (X.pair === 'hand' && !b.clip5 && !w.bout) b.hands = { l: { p: [.3, 1.05, -.05], dir: [1, .1, .2], palm: [0, 1, 0], curl: .5 }, r: null };
  }

  // ---- how near we are ----
  const night = w => { const A = w.set.at.wing; return w.hold_([[{ x: A.x, z: A.z }, .62, 0], [{ x: 10.45, z: A.z }, 0, 0]], .5); };
  over('near', function (was) {
    if (!ours(this)) return was(); const B = this.bout, X = this.shown || {}, S = this.set, b = this.b, P = this.people || {}, deciding = Object.values(this.hot || {}).some(c => c.decision); if (S === wings && (B instanceof Night8 || this.night8)) return night(this); if (S === wings && (this.flood8 || this.fall8)) return this.hold_([[{ x: 5, z: 2.9 }, 0, 0], [{ x: 12.3, z: 2.9 }, 0, 0]], .5); const v = B?.view?.(); if (v) return v; if (this.solo8) return this.hold_([[b, 1.6, 1.6]], .5);
    if (this.rest8) return this.ringed8 ? this.hold_([[b, 2.5, 2.9]], .5) : this.hold_([[b, 1.3, 1.3]], .5); if (S === stage && X.ph === 'tell' && !B) return X.stage === 'tell' && !Object.keys(this.hot || {}).length ? this.hold_([[b, 2.4, 2.6]], .5) : null; if (deciding) return this.hold_([[b, 1.1, 1.1]], .5); if (S === corridor && X.door) return this.hold_([[b, 1, .7], [{ x: corridor.px(corridor.doors8[X.door], .2), z: .2 }, .6, .9]], .52); 
    if (S === street8 && this.near8 && this.near8.t < 6 && !X.shod) return this.hold_([[{ x: S.stepX, z: b.z }, 1, 1.2]], .62); return S === stage ? null : was();
  });

  // ---- drawing ----
  over('drawPerson', function (was, g, V, P) {
    if (!ours(this)) return was(g, V, P); const b = P.b, look = PEOPLE8[P.name]?.look; if (!look) return was(g, V, P); if (!b.chair && !(b.ground?.(b.x) > .2)) this.stand(g, V, b, { x: b.x, y: b.gy, z: b.z }); const going = b.going; if (b.clip5 || b.up7) b.going = 1; try { flat(this, g, P.name, b, look, V); } finally { b.going = going; } if (P.hold) this.heldThing(g, V, b, b.pose, P.hold, 1); if (P.pair8) inHand(this, g, V, b);
  });
  const inHand = (w, g, V, b) => { const h = b.joint('lHand'), x = h[0], A = w.at(b.z); w.shoePair(g, A, x, h[1] - .12, h[2], Math.cos(b.heading) < 0 ? -1 : 1, .9); };
  over('drawBerit', function (was, g, V, B, D, pt) { const X = this.shown || {}; if (ours(this) && X.inside && this.set === street8) return; was(g, V, B, D, pt); if (ours(this) && X.pair === 'hand' && !B) inHand(this, g, this.at(this.b.z), this.b); });
  over('heldThing', function (was, g, V, b, pose, what, when) { if (what !== 'programme8') return was(g, V, b, pose, what, when); const [x, y] = this.seen_(V, b, b.joint('lHand', pose)), u = V.S * (b.scale || 1), T = [[x - .1 * u, y - .16 * u], [x + .1 * u, y - .17 * u], [x + .1 * u, y + .05 * u], [x - .1 * u, y + .06 * u]]; g.fillStyle = '#7d3b35'; g.beginPath(); T.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](...q)); g.fill(); line(g, [...T, T[0]], { w: 1.3, seed: 8, straight: true }); });
  over('peopleAt', function (was, front, g, V, B) {
    if (!ours(this)) return was(front, g, V, B); const S = this.set, X = this.shown || {}, P = this.people || {}, dark = k => { if (k > .01) front.push([-9, () => { g.fillStyle = `rgba(14,11,16,${k})`; g.fillRect(V.x(0) - 80, -400, S.width * V.S + 160, this.H + 800); }]); };
    for (const q of Object.values(P)) if (!q.gone && q.seat8 && !q.seat8.floor && !this.walks5[q.name]) front.push([q.b.z - .06, () => chair(this, g, q.b.x, q.b.z, q.seat8.y, Math.cos(q.seat8.face) < 0 ? -1 : 1)]);
    if (S === stage) {
      if (X.dark) dark(.72); if (X.ph === 'alone' && X.lamp) { dark(.5); const A = S.at.lamp; front.push([-8, () => pool(this, g, V, A.x, A.z, 1)]); front.push([A.z, () => { const Z = this.at(A.z), q = (a, b) => [Z.x(A.x + a), Z.y(b, A.z)]; line(g, [q(-.14, 0), q(0, .1), q(.14, 0)], { w: 3, color: '#2b241f', seed: 3 }); line(g, [q(0, .1), q(0, .34)], { w: 3.4, color: '#2b241f', seed: 4 }); g.fillStyle = '#fff0c0'; g.beginPath(); g.arc(...q(0, .4), .075 * Z.S, 0, 7); g.fill(); line(g, [q(-.1, .36), q(-.1, .5), q(.1, .5), q(.1, .36)], { w: 2, seed: 6 }); }]); }
      if (/friday|ring|wall/.test(X.ph || '')) front.push([.75, () => { const Z = this.at(.7), q = (a, b) => [Z.x(9.55 + a), Z.y(b, .7)], T = [q(-.42, .72), q(.18, .72), q(.18, .86), q(-.42, .86)]; g.fillStyle = '#5a3a2c'; g.beginPath(); T.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.fill(); line(g, [...T, T[0]], { w: 1.8, seed: 3 }); for (const a of [-.36, .12]) line(g, [q(a, .72), q(a, 0)], { w: 3, color: '#3e2816', seed: 5 }); line(g, [q(-.4, .79), q(.16, .79)], { w: 3, color: '#f1e8cf', seed: 7 }); }]);
      if (X.ph === 'tell' && X.pair == null) for (const [x, z, d] of [[S.cross.x, S.cross.z, 1]]) front.push([z, () => this.shoePair(g, this.at(z), x, 0, z, X.facing === 'out' ? -d : d, .9)]);
    } else if (S === corridor && X.door) { const T = pen8(this, V, g), x = DOORS[X.door]; front.push([-5, () => { T.box(x - 72, 368, x + 72, 752, '#3a2d26', 1.8); T.glow(x, 560, 90, 190, '#ffe0a0', .55); T.fill([[x + 72, 368], [x + 104, 352], [x + 104, 774], [x + 72, 752]], '#a8804f'); T.ink([[x + 72, 368], [x + 104, 352], [x + 104, 774], [x + 72, 752], [x + 72, 368]], 1.6); }]); }
    else if (S === wings) {
      const up = this.rise8 ? smooth(0, 3.2, this.rise8.t) : 0; if (this.rise8 && up > .5) S.open8 = 1; front.push([-3, () => { drapes(this, g, V, up, 'back'); cueLamp(this, g, V, X.cue); }]); if (up < 1 && !(this.b.x > S.seamX - .9 && this.b.x < S.seamX + .4)) front.push([.25, () => drapes(this, g, V, up, 'near')]); else if (up < 1) front.push([-3, () => drapes(this, g, V, up, 'near')]);
      night8Draw(this, front, g, V); flood8.draw(this, front, g, V); if (this.bout?.id === 'inward-night' || this.solo8 || this.rest8) { const k = X.night8 === 'inward-remade' ? 0 : 1, M = X.night8 === 'inward-left' ? { x: X8, z: 2.3 } : S.solo8['inward-restored']; if (k) front.push([-5, () => spotLight(this, g, V, M.x, M.z - .3, 1, 1.7)]); } if (X.cue && X.pair !== 'hand' && !this.night8) { const C = S.spots['tape-cross-home'], z = 2.55; front.push([z, () => this.shoePair(g, this.at(z), C.x + .1, 0, z, X.facing === 'out' ? -1 : 1, .9)]); }
      if (this.fall8) front.push([95, () => { const T = pen8(this, V, g), k = smooth(.5, 7, this.fall8.t), y = lerp(40, 838, k); T.fill([[WINGS.seam - 60, 20], [2960, 20], [2960, y], [WINGS.seam - 60, y]], '#7a2521', .98); for (let i = 0; i < 24; i++) { const x = WINGS.seam - 40 + i * 86; T.ink([[x, 24], [x + 6, y - 6]], 2, '#4c1412', .7); } T.ink([[WINGS.seam - 60, y], [2960, y]], 7, '#c79a4a'); }]);
    } else if (S === lobby) front.push([.55, () => { const x0 = S.spots.scale.x - .4, r = n => { const v = Math.sin(n * 91.7) * 4375.3; return v - Math.floor(v); }; for (let i = 0; i < 46; i++) { const row = Math.floor(i / 12), x = x0 + (i % 12) * .2 + row * .1 + r(i) * .06, y = row * .09 + r(i + 50) * .03, z = .55; if (row > 2 && i % 12 > 7) continue; this.shoe(g, this.at(z).x(x), this.at(z).y(y + .14, z), this.at(z).S, { dir: r(i + 9) > .5 ? 1 : -1, k: .85, turn: (r(i + 3) - .5) * .9, half: i % 3 === 0 }); } }]);
    else if (S === street8) { if (X.step) front.push([S.at.pair.z, () => this.shoePair(g, this.at(S.at.pair.z), S.px(S.at.pair.x, S.at.pair.z), .0, S.at.pair.z, 1, 1)]); const b = this.b, wet = smooth(S.edgeX - .1, S.edgeX + .15, b.x) * (1 - smooth(S.spots['own-door'].x - .55, S.spots['own-door'].x - .3, b.x)); if (wet > .02 && !X.inside) front.push([b.z + .02, () => { const A = this.at(b.z), x = A.x(b.x), y = A.y(0, b.z), u = A.S; g.save(); g.globalAlpha = wet; g.fillStyle = '#1d2b3c'; g.beginPath(); g.ellipse(x, y + .03 * u, .62 * u, .115 * u, 0, 0, 7); g.fill(); g.restore(); for (let i = 0; i < 3; i++) { const r = ((this.t * .5 + i / 3) % 1), a = wet * (1 - r) * .5; g.save(); g.globalAlpha = a; g.strokeStyle = '#8fa6b8'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(x, y - .04 * u, (.3 + r * .7) * u, (.06 + r * .14) * u, 0, 0, 7); g.stroke(); g.restore(); } }]); if (X.emil !== 2 && !X.inside) void STREET; }
    was(front, g, V, B); const G = this.wind6; if (G) front.push([90, () => { windOver(this, g, V, G, this.b); hairs(this, g, this.at(this.b.z), this.b, smooth(-.7, .1, G.t) * (1 - smooth(.7, 1.5, G.t)) * (G.missed ? 1.3 : 1), '#6b5a48'); }]);
  });
  over('floorMarks', function (was, g, V, B, D, pt) { was(g, V, B, D, pt); if (!ours(this) || !B || B.over || B.state !== 'place' || !B.startAt || B instanceof Night8 && !B.on) return; const pos = B.startAt, A = this.at(pos.z), x = A.x(pos.x), y = A.y(0, pos.z), u = A.S * .14; g.save(); g.lineCap = 'butt'; for (const c of [1, -1]) { g.strokeStyle = '#c98078'; g.lineWidth = u * .3; g.beginPath(); g.moveTo(x - u, y - c * u * .5); g.lineTo(x + u, y + c * u * .5); g.stroke(); } g.restore(); });

  // what isn't a choice yet, and is asked for all the same
  addEventListener('keydown', e => { const w = the8; if (e.key !== ' ' || e.repeat || !w || !ours(w) || w.bout || w.finale || w.again || w.nearest() || !Object.keys(w.hot).length) return; const S = w.set.spots, id = ['pass-door', 'wing-stairs', 'street-door', 'own-door'].find(n => S[n] && Math.abs(S[n].x - w.b.x) < .6) || Object.keys(S).find(n => Math.abs(S[n].x - w.b.x) < .45) && 'thing'; if (id && w.t - (w.early8 || -9) > 2) { w.early8 = w.t; w.remark(id, 'early'); } }, true);
  joinBeside(W); void step5; void at5; void line;
}
