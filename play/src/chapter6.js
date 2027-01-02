// Chapter six, Reeds, on the same engine and in the manner of chapter5.js: its own save, ?chapter=6, and ?from= school-landing | class | brill-hall | kitchen | reeds-learn | reeds-talk | reeds-stage | reeds-asks | reeds-tell | reeds-decision | reeds-end.
// The story is story/chapter6.ink. What is danced and how is in design/chapter6/plan.md. The files: chapter6-clip (the tracked passage), -air (the wind and the other sounds), -phrase (the rounds, the tape and their slip), -find (looking for what comes next, before each of the three kitchen rounds), -top (from the top), -watched (what Hedda does), -people, -sets.
// It touches nothing while another chapter is open. TO LET PLAYERS IN set SHUT6 to false: there is then a button for it on chapter five's closing card
import { World } from './world.js';
import { TUNE } from './tuning.js';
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
import { ik, armTo } from './body.js';
import { ENDINGS6, CLOSE6 } from './chapter6-words.js';
import { SETS6, CARDS6, landing, life, hall, kitchen, hole, over as over6, easel, strips, seat6, trembles6, windBehind, windOver, tea, hairs, light6 } from './chapter6-sets.js';
import { PEOPLE6, PORTERS6, PUPILS, details6, folds6, shakes6, sleeve6, tremble } from './chapter6-people.js';
import { flat } from './chapter2-people.js';
import { begins5 } from './chapter5-clip.js';
import { below } from './chapter5-sets.js';
import HEDDA from '../art/front/hedda.webp';
import { strip5 as slip5 } from './chapter5-phrase.js';
import { Phrase6, PHRASES6, Tape6, TAPE6, fits6, strip6 as slip6 } from './chapter6-phrase.js';
import { Find6, FINDS } from './chapter6-find.js';
import { frame6, bend6, wear6, bare6, FIRST6 } from './chapter6-clip.js';
import { Top6, TopHeart6 } from './chapter6-top.js';
import { listen3 } from './chapter3-phrase.js';
import { BY_HEART } from './heart.js';
import { joinBeside } from './beside.js';
import { offerAgain } from './again.js';
import { waits } from './walks.js';
import { walk5, go5, soft5, step5 } from './chapter5-move.js';
import { begin6, watch6On, watch6View, endWatch6, restored6 } from './chapter6-watched.js';
import { sound6, stale6, pencils } from './chapter6-air.js';

const Q = new URLSearchParams(location.search), KEY6 = 'marking-play-6-1', SHUT6 = true;
const shelf = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* private window */ } } };
const alone6 = { laying_out: 'restore', herring: 'restore', letter: 'taken', mooring_noor: 'restore', envelope: 'taken', mooring_piet: 'restore', report_early: true, ebb: 'restore', saw_wall: true, theory: 'count' };
let the6 = null; const was6 = o => () => { the6.shown = { ...the6.shown, ...o }; }, late = { ...alone6, c06_objects: 2, saw_cigarette: true }, stage6 = { ...late, sure_reeds: .7, theory: 'left' };
export const FROM6 = {
  'school-landing': ['life_class', 'blank', alone6],
  class: ['life_class', 'blank', alone6, was6({ landed: 1 })],
  'brill-hall': ['brill_hall', 'life-class', alone6, was6({ off: 1 })],
  kitchen: ['brill_kitchen', 'brill-hall', { ...alone6, c06_stage: 'hall' }, was6({ tape6: 1 })],
  'reeds-learn': ['brill_kitchen.working', 'brill-kitchen', { ...late, c06_stage: 'things' }],
  'reeds-talk': ['at_the_table', 'brill-kitchen', { ...late, c06_stage: 'talk', sure_reeds: .7 }, was6({ middle: 1, talk: 1 })],
  'reeds-stage': ['sunday', 'brill-kitchen', stage6, was6({ middle: 1 })],
  'reeds-asks': ['pell_asks_reeds', 'weighhouse-stage', { ...stage6, c06_stage: 'stage', sure_reeds: .9 }],
  'reeds-tell': ['tea', 'weighhouse-stage', { ...stage6, c06_stage: 'asks', sure_reeds: .9 }],
  'reeds-decision': ['reeds_decision', 'weighhouse-stage', { ...stage6, c06_stage: 'tell', sure_reeds: .9, confession: 'plain' }, was6({ tea: 1, casimirGone: 1 })],
  'reeds-end': ['the_bag', 'weighhouse-stage', { ...stage6, c06_stage: 'decide', sure_reeds: .9, confession: 'plain', reeds: 'restore' }, was6({ tea: 1, casimirGone: 1 })],
};
const test = Q.get('test'), asked = Q.get('chapter');
export const SIX = !test && !!window.MARKING_STORY_6 && (asked === '6' || Q.get('from') in FROM6);
const first = () => { const u = new URL(location.href); for (const k of ['from', 'as', 'chapter', 'ch']) u.searchParams.delete(k); u.searchParams.set('ch', '1'); location.replace(u); };
const everybody = w => [w.b, ...Object.values(w.people || {}).map(P => P.b)];

// ---- the closing card ----
const showing = (id, memory, music) => ({ id, memory,
  dress(w) { endWatch6(w); w.fall6 = null; for (const b of everybody(w)) { bare6(b); b.reed6 = null; } w.walks5 = {}; w.dance6 = music; for (const n of ['Hedda', 'Ruth', ...PORTERS6]) if (w.people[n]) { w.people[n].gone = 0; w.people[n].sits = null; } const A = w.set.at; if (w.people.Ruth) w.people.Ruth.sits = A.ruth; w.chairs6 = { hedda: { ...A.hedda }, ruth: { ...A.ruth } }; w.quick6 = 1; },
  stands(w) { const S = w.watch6, A = w.set.at, L = Object.entries(S.on).map(([n, s]) => [n === 'Berit' ? w.b : w.people[n].b, s]); if (w.people.Ruth) L.push([w.people.Ruth.b, A.ruth]); PORTERS6.forEach((n, i) => { if (!S.on[n] && w.people[n]) L.push([w.people[n].b, A.line[i]]); }); w.settle6(); w.quick6 = 0; if (S.D.sits) { const h = w.people.Hedda; h.sits = { ...S.on.Hedda, y: .45 }; h.b.chair = h.b.want.chair = 1; } return L; },
  end(w) { endWatch6(w); w.fall6 = null; for (const b of everybody(w)) bare6(b); w.dance6 = null; w.walks5 = {}; for (const P of Object.values(w.people)) P.sits = null; } });
const SHOWINGS = { restore: showing('reeds-restored', .1, 'reeds-certain'), leave: showing('reeds-left', 1, null), remake: showing('reeds-remade', .1, 'reeds-remade') };
export function closing6(tale, sheet, again) {
  if (!SIX) return false; if (the6) { the6.said = null; the6.next = ''; } /* the last thing her back said is on the page. Beside her it lay over the card's first button */ const { c, el } = sheet('close', '6. Reeds'), way = tale.get('reeds'); el('p', '', ENDINGS6[way] || ''); el('p', '', CLOSE6.knee); c.append(eightPairs(6)); el('p', 'last', CLOSE6.last);
  const b = el('button', '', 'Begin it again'); b.onclick = again; if (the6?.set.id === 'weighhouse-stage' && SHOWINGS[way]) offerAgain(the6, c, b, SHOWINGS[way]); const f = el('button', '', 'Back to the first chapter'); f.onclick = first; f.style.marginLeft = '8px'; c.tabIndex = -1; c.focus({ preventScroll: true }); return true;
}
export function onward6() { // a button on chapter five's closing card
  if (SHUT6 || !window.MARKING_STORY_6) return; const card = document.getElementById('close'); if (!card) return; const b = document.createElement('button'); b.textContent = 'Go on to the sixth chapter'; b.style.marginRight = '8px'; b.onclick = () => { const u = new URL(location.href); for (const k of ['from', 'as', 'ch']) u.searchParams.delete(k); u.searchParams.set('chapter', '6'); location.replace(u); }; card.insertBefore(b, card.querySelector('button'));
}
// ---- the way in ----
// The chapter opens in the corridor outside the drawing room, and its first line waits until she has walked along it to the lit door. The words on the way from there into the room are the game's, as WAYS in company.js are; the line's own `# way:` is said over the corridor
const INTO = 'In at the lit door.';
export function enter6(l, w) {
  if (!SIX || l.tags.scene !== 'life-class' || w.shown?.landed || w.set !== landing && w.set.id !== 'blank') return null; const to = landing.door; let pass = 0;
  if (w.set !== landing) { w.go('school-landing'); w.edge = 1; if (l.tags.way) w.pass(l.tags.way, () => {}); }
  return { to, looks: 1, way: landing.way, test() { if (!pass && !w.hold && w.b.x > to - .1) { pass = 1; w.pass(INTO, () => { (w.shown ||= {}).landed = 1; w.go('life-class'); pass = 2; }); } return pass === 2; } };
}
export function before6(l, w) { return SIX && l.tags.by ? waits(l, w) || null : null; }

// ---- six people who go when she goes ----
// Round her, and a little behind: three at the back, one at each side, and one in front of her on the left, each of them in a gap between two others, so that all seven are seen. In the run from the top they stand in a line at the back until it is their part
const ROUND = [['Wen', -.72, -.85, .30], ['Mags', .66, -1.0, .22], ['Oskar', 1.36, -.8, .42], ['Porter1', -2.1, -.1, .26], ['Porter2', 1.84, -.05, .36], ['Porter3', -1.42, .72, .48]];
function six(w, B, row) {
  const wide = w.shown?.apart || 1, A = w.set.at, G = { wait: 0, sway: null, spots: {} }; for (const [i, [n, x, z, late]] of ROUND.entries()) { const P = w.people?.[n]; if (!P || P.gone) continue; const at = row ? A.line[i] : null, place = { x: (B?.place?.x ?? 0) + x * wide, z: (B?.place?.z ?? 0) + z, ref: FIRST6, turn: 0, scale: P.b.scale, small: .3 }; if (at) { const s = begins5(w, FIRST6, { ...place, x: at.x, z: at.z }); place.x = at.x * 2 - s.x; place.z = at.z * 2 - s.z; } G.spots[n] = { place, late, at }; place.own = (w_, q) => { const S = G.sway, k = S && (i === 0 || i === 3) ? Math.sin(clamp(S.t / .9) * Math.PI) * .16 * S.d : 0; bend6(w_, q, Math.sin(w.t * 1.7 + i * 2.2) * .012 + k); if (G.hands) { const [a, c] = tremble(w.t, i * 1.9); for (const j of ['lHand', 'lIndex', 'lPinky', 'lThumb']) { const o = w.m.i[j] * 3; q[o] += a * 7 * G.hands * (.5 + i % 3 * .3); q[o + 1] += c * 5 * G.hands; } } }; }
  G.there = dt => { let all = true; G.wait += dt; for (const n in G.spots) { const P = w.people[n], s = G.spots[n], to = s.at || begins5(w, frame6(1), s.place); if (P.gone) continue; P.path = null; if (Math.hypot(P.b.x - to.x, P.b.z - to.z) < .1 && !w.walks5?.[n] /* and has come to a stop there */) { P.b.face = to.face; continue; } all = false; if (!w.walks5?.[n]) go5(w, n, { ...to, v: 1.25, t: 6 }); } return all || G.wait > 14; };
  G.lean = k => { G.sway = { t: 0, d: k === 'left' ? -1 : k === 'right' ? 1 : .4 }; };
  G.dance = (B, on, dt) => { if (G.sway && (G.sway.t += dt) > .9) G.sway = null; if (B.state === 'place') return; G.hands = B.p > 32.4 && on ? smooth(32.4, 34, B.p) : 0; for (const n in G.spots) { const P = w.people[n], s = G.spots[n]; if (P.gone || w.walks5?.[n]) continue; const p = Math.max(B.p0, B.p + (B.let6 || 0) / B.pace - s.late), end = B.p1 - .001; s.p = (s.p ?? p) + (p - (s.p ?? p)) * (1 - Math.exp(-14 * dt)); s.p = Math.min(s.p, end); P.b.clip5 = { f: frame6(s.p, B.more, !B.data.next), place: s.place, ...B.worn(s.late) }; P.b.going = P.b.clip5.stands ? 0 : .5; P.b.look = null; } };
  return G;
}

// ---- Hedda's hands ----
// free: how far a hand is out. shake: how much it shakes. The one under her left arm is the worse, so while both are away it is the left sleeve that moves
const HANDS = () => ({ free: { l: 0, r: 0 }, want: { l: 0, r: 0 }, shake: 0, wantShake: 0 });

// ---- what is chosen where she sits ----
// Two things at the one easel, and two at the table with the bill: by walking only one of them could ever be reached, and she had to get up for it. While she sits there (or stands there again) they are answers with a number, and when she has walked away from them they are places again
const SEATED6 = /^(empty-easel|gas-bill|bill-pocket)$/;
function seated6(tale, w) { const choices = tale.choices; tale.choices = function () { const L = choices.call(this); if (L.length > 1) for (const c of L) { const at = c.at; if (!SEATED6.test(at)) continue; Object.defineProperty(c, 'at', { configurable: true, enumerable: true, get: () => L.some(o => { const s = w.set.spots[o === c ? at : o.at6]; return s && Math.abs(s.x - w.b.x) < TUNE.near + .15; }) || w.sit6 ? undefined : at }); c.at6 = at; } return L; }; }

// ---- before every line from show() in main.js ----
export function tell6(l, { tale }) {
  if (!SIX || !the6) return; const t = l.tags, w = the6, act = t.act, X = w.shown ||= {}, A = w.set.at, S = w.set, P = n => w.people?.[n], text = l.text || '', H = P('Hedda'), R = P('Ruth'), hd = w.hands6 ||= HANDS(), go = (n, s, o = {}) => { const q = P(n); if (!q || q.gone) return; q.sits = null; w.goes5(n, { v: n === 'Hedda' ? .95 : 1.25, ...s, ...o }); }, sits = (n, s, o) => go(n, s, { ...o, then: () => { P(n).sits = s; } });
  if (!tale.six6) { const bark = tale.bark; tale.six6 = 1; tale.bark = function (scene, what, how) { const f = 'c06_bark_' + String(scene).replace(/-/g, '_'); try { if (this.ink?.HasFunction?.(f)) return String(this.ink.EvaluateFunction(f, [what, how], true).output || '').trim(); } catch { /* then as in every chapter */ } return bark.call(this, scene, what, how); }; seated6(tale, w); }
  X.stage = tale.get('c06_stage'); w.dance6 = null; if (t.dance && t.music && t.music !== 'off') { w.dance6 = t.music; delete t.music; } else if (t.music && t.music !== 'off' && !fits6(w, t.music, t.music === 'table-keys' ? [8, 35] : [35])) delete t.music; /* table-keys is still the phrase of the first score */
  if (w.watch6?.done && (t.learn || t.act || t.scene || t.dance || /^That's enough|^It was me/.test(text))) { if (w.watch6.id === 'reeds-restored') w.fall6 = w.watch6; endWatch6(w); }
  if (w.hand6?.B.over && !w.bout) { const h = w.hand6; w.after_(/^(Put it down now|You can all put your hands)/.test(text) ? .5 : 0, () => { if (w.hand6 === h) w.hand6 = null; }); } /* the hands that were kept up come down as she says it */
  // what stands at the top of the page as `now:`, where the story's own is about something that is over, or that nobody is to do
  if (t.dance === 'reeds-remade') t.aim = 'Watch them all go when Hedda\'s hand goes.'; if (/^You can walk me home/.test(text)) t.aim = 'Walk home with Hedda.'; if (/^As long as a cigarette|puts the telephone back/.test(text)) t.aim = 'none'; w.says6 = l.who || null;
  // the class
  if (/^Start anywhere/.test(text) || S === life && /^You (draw|look for)|^Her left sleeve|^I can hear/.test(text)) w.sit6 ||= { ...S.seats[4], face: -Math.PI / 2, id: 'empty-easel' };
  if (/^You draw a nose/.test(text)) X.drewFace = 1; if (/^You look for her hands/.test(text)) X.drewHands = 1;
  if (act === 'off-box' && !X.off) { X.off = 1; S.posing = 0; delete w.layers.back; w.after_(.3, () => go('Hedda', A.off, { through: 1, v: .7, then: () => go('Hedda', S.between(1315)) })); } /* the picture with the empty box, and she is on it herself in the same frame */
  if (/^Mags has drawn/.test(text)) go('Hedda', S.between(1475)); if (/^I've come about Reeds/.test(text)) { go('Hedda', A.talk); }
  if (/^I wouldn't dare/.test(text)) { w.sit6 = null; go('Hedda', A.door); }
  // the hall
  if (act === 'over-tape') go('Hedda', { ...A.edge, v: 1.0 }); if (act === 'freeze') w.freeze6 = { t: 0 };
  if (act === 'tape-down') { w.laying6 = { t: 0 }; sound6(w, 'tape'); } if (act === 'table-knock') w.knocks6 = { t: 0, n: 0 }; if (/^There\. You needn't/.test(text) || t.scene === 'brill-kitchen') w.knocks6 = null;
  if (/^I was looking at your foot/.test(text)) go('Hedda', A.door, { then: () => go('Hedda', A.in, { through: 1, then: () => { H.gone = 1; } }) });
  // the kitchen
  if (act === 'pill-alarm') { sound6(w, 'alarm'); w.pill6 = { t: 0 }; sits('Hedda', A.hedda); }
  if (act === 'hedda-middle' || t.dance === 'reeds-warped' || S === kitchen && t.learn && t.learn !== 'find-three') { X.middle = 1; if (H?.sits || !w.bout && t.dance !== 'reeds-warped' && Math.hypot((H?.b.x ?? 0) - A.middle.x, (H?.b.z ?? 0) - A.middle.z) > .15) go('Hedda', A.middle); }
  w.five6 = null; if (act === 'table-five') { w.play6 = 0; w.five6 = { t: -.5, n: -1 }; } /* as long as the line stays. With the next one her hands lie still, and so does the foot */ w.dress6 = act === 'look-dress' ? { from: w.t } : w.dress6 && /^It's your size/.test(text) ? { from: null } : null; /* she turns to it, and then the picture goes there. With her answer it is back, and she is still looking */
  if (act === 'table-play') { w.play6 = 1; sound6(w, 'cups'); } if (S === kitchen && t.learn) w.play6 = 1;
  if (S === kitchen && /^That's four\.$/.test(text)) go('Hedda', A.lean); if (act === 'right-hand') { if (!w.walks5.Hedda && H && Math.abs(H.b.x - A.lean.x) > .15) go('Hedda', A.lean); hd.want.r = 1; w.play6 = 1; }
  if (act === 'left-hand') { hd.want.r = 0; hd.want.l = 1; hd.wantShake = 0; w.play6 = 0; if (H) { H.b.look = null; H.b.face = Math.PI / 2 + .35; } /* round to us, or the hand lies over her own head */ } if (act === 'left-hand-shakes') { hd.want.l = 1; hd.wantShake = 1; } if (act === 'hand-away' || t.learn) { hd.want.l = 0; hd.want.r = t.learn === 'find-three' ? 1 : 0; /* she is at the table, and it goes on beating time there while Berit looks for the feet */ hd.wantShake = 0; }
  if (/^You've gone red/.test(text)) { w.play6 = 0; sits('Hedda', A.hedda); } if (/grey dress by the door\. I had|dress for my solo behind/.test(text)) { X.talk = 1; if (!w.sit6) w.sit6 = { ...A.sit, id: 'kitchen-chair' }; if (H && !H.sits && !w.walks5.Hedda) sits('Hedda', A.hedda); }
  if (act === 'bill') { w.bill6 = { t: 0 }; w.play6 = 0; } if (t.object === 'gas-bill') w.bill6 = null;
  if (S === kitchen && /^I'll come\. I'll want a chair/.test(text)) { w.sit6 = null; X.talk = 0; }
  // the stage
  if (/^I've driven buses/.test(text)) X.apart = .88; if (/^Whose arm/.test(text)) X.apart = 1.04; /* more, and the last of them is in Hedda's lap */
  if (act === 'reeds-places') { const G = six(w, { place: { x: S.dance.x, z: S.dance.z } }); G.there(0); }
  if (t.learn === 'reeds-six') X.danced6 = 1; if (/^Wen puts the pencil away/.test(text)) { w.pocket6 = { t: 0 }; }
  if (act === 'tea') { X.tea = 1; const C = P('Casimir'); go('Casimir', A.tea, { then: () => { if (C) C.hold = 'cup6'; } }); w.ambWalk6 = { ...A.ambTea, v: .8 }; PORTERS6.forEach((n, i) => go(n, A.line[i])); sound6(w, 'cup'); }
  if (act === 'pencil-ready') w.pencil6 = 1; else if (/^Lome\.$/.test(text) || t.scene) w.pencil6 = 0;
  if (act === 'casimir-goes') { const C = P('Casimir'); X.casimirGone = 1; if (C) { C.hold = null; sound6(w, 'cup'); go('Casimir', { ...A.lobby, v: 1.5 }, { then: () => { C.gone = 1; } }); } }
  if (act === 'places-reeds') { PORTERS6.forEach((n, i) => { if (tale.get('reeds') !== 'remake') go(n, A.line[i]); }); w.ambWalk6 = { x: 2.4, z: 1.6, face: .4, v: 1.1 }; } /* back to his pairs: where he had his tea he was half in the picture */
  if (act === 'hedda-phone' && H && R) { X.rings = 1; sound6(w, 'phone'); hd.want.l = hd.want.r = 0; hd.wantShake = 0; const x = H.b.x, z = H.b.z; R.hold = null; go('Ruth', { x: x + .62, z: z - .12, face: Math.PI - .35 }, { then: () => { if (!w.shown.rings) return; /* the page has gone on, and it's back in the pocket */ w.phone6 = { t: 0 }; R.hold = 'phone6'; } }); }
  if (/puts the telephone back/.test(text)) { X.rings = 0; w.phone6 = null; if (R) R.hold = null; }
  if (act === 'drawing-given' && H) { const M = P('Mags'); if (M) { M.hold = 'sheet6'; go('Mags', { x: H.b.x - .85, z: H.b.z + .05, face: .2 }); w.gives6 = { t: 0 }; } }
  if (/^It can hang over/.test(text)) { const M = P('Mags'); if (M) M.hold = null; if (R) R.hold = 'sheet6'; w.gives6 = null; }
  if (act === 'hedda-goes') { w.phone6 = null; X.gone = 1; const on = (L, end) => { const [s, ...more] = L; go('Hedda', s, { through: 1, v: 1, then: more.length ? () => on(more, end) : end }); }; on([{ x: H.b.x + .5, z: 2.6 }, { x: Math.max(8.3, H.b.x + 1.6), z: 1.72 }, { x: 9.35, z: 1.7 }, A.lobby], () => { H.gone = 1; }); /* round Ruth, and not through her */ w.after_(1.3, () => go('Ruth', { x: 9.2, z: 1.8, v: .92 }, { through: 1, then: () => go('Ruth', A.lobby, { through: 1, then: () => { R.gone = 1; } }) })); }
  if (act === 'porters-go') { PORTERS6.filter(n => P(n) && !P(n).gone).sort((a, b) => P(a).b.x - P(b).b.x).forEach((n, i) => w.after_(i * .5, () => go(n, { ...A.wing, v: 1.4 }, { then: () => { P(n).gone = 1; } }))); w.after_(2.2, () => { w.ambWalk6 = { ...A.wing, v: .95, then: () => { w.ambHere = false; } }; }); w.wipes6 = 1; X.left6 = 1; }
}

export const strip6 = (B, counting) => { if (!SIX) return; const I = B?.inner5 && !B.over ? B.inner5 : B; if (I?.strip6) { slip5(null, counting); slip6(I, counting); } else { slip6(null, counting); slip5(I, counting); } };

if (SIX) {
  window.MARKING_STORY = window.MARKING_STORY_6; saveAs(KEY6); { let how = ''; try { how = performance.getEntriesByType('navigation')[0].type; } catch { /* then it is new */ } if (asked === '6' && !/reload|back/.test(how)) shelf.set(KEY6, null); } /* asked for by name it is new each time, but the same page loaded again goes on where it was */
  Object.assign(OPEN, { chapter: '6. Reeds', face: HEDDA, other: { label: 'or go back to the first chapter', go: first } }); Object.assign(CARDS, CARDS6); Object.assign(OTHERS, PEOPLE6); Object.assign(rooms, SETS6); Object.assign(SETS, SETS6);
  const same = s => ({ hold: s, press: s }), all = 'All five winds, at their own speed. Listen for each one, and watch the curtain. Go when it gets to you.', six6 = 'All five winds. Listen, and watch for the dust in the air. They go when you go.'; HOW.turn = ''; /* no picture in this chapter has a back */
  Object.assign(HOW, {
    'reeds-tape': { hold: 'Let go of space, and a foot comes up. Hold it, and the foot goes down.', press: 'Press space, and a foot comes up. Press it again, and the foot goes down.' },
    'reeds-one': { hold: 'Hold space to keep a foot on the floor. The red strokes are the wind. When it gets to you, hold the arrow that comes with it.', press: 'Press space to put a foot on the floor. The red strokes are the wind. When it gets to you, press the arrow that comes with it.' },
    'reeds-two': same('Wait for each wind, with a foot on the floor. The one that you know is →. Then ↓, and then the slow →.'), 'reeds-three': { hold: 'First ↑. Then let go of space for each foot. Then the last wind, ↓, and then ↑ until Hedda says.', press: 'First ↑. Then press space for each foot, up and down. Then the last wind, ↓, and then ↑ until Hedda says.' },
    reeds: same(all), 'reeds-six': same(six6), 'reeds-again': same(six6), 'reeds-top': same('Each part has the keys you learned it with.'), 'reeds-heart': BY_HEART, 'reeds-top-heart': BY_HEART,
  });
  Object.assign(KINDS, { find6: Find6, phrase6: Phrase6, tape6: Tape6, top: Top6, heart: function (w, id, data, o) { return id === 'reeds-heart' ? new Phrase6(w, id, data, o) : new TopHeart6(w, id, data, o); } }); for (const k in PHRASES6) BOUTS[k] = { kind: 'phrase6', as: 'phrase', ...PHRASES6[k] }; Object.assign(BOUTS, TAPE6, FINDS);
  BOUTS['reeds-top'] = { kind: 'top' }; BOUTS['reeds-heart'] = { ...PHRASES6['reeds-six'], more: 0, kind: 'heart', heart: 1, off: {} }; BOUTS['reeds-top-heart'] = { kind: 'heart' };
  // the stage, as it is this Sunday
  const stage = rooms['weighhouse-stage'], back = stage.z[0] + .12, box = stage.box[3], sp = (x, z, face, look, o = {}) => ({ x, z, face, look, ...o });
  Object.assign(stage, { dance: { x: 6.1, z: 2.3 }, stageMid: 5.1 }); Object.assign(stage.at, { hedda: { x: 8.45, z: 2.62, face: Math.PI - .55, y: .45 }, ruth: { x: 9.2, z: 2.55, face: Math.PI - .75, y: .45 }, casimir: { x: 9.85, z: back - .1, face: Math.PI / 2 + .5 }, tea: { x: 5.75, z: 1.7, face: .4 }, ambTea: { x: 3.5, z: 1.5, face: .35 }, pairs: { x: 2.85, z: 1.6, face: .9 }, lobby: { x: 10.95, z: 1.5, face: 0 }, wing: { x: .7, z: 1.45, face: Math.PI }, /* nobody of them behind the middle, where Hedda is watched, nor behind Ambrose */ line: [1.9, 2.95, 4.05, 5.15, 6.95, 7.5].map((x, i) => ({ x, z: back - .02 + i % 2 * .06, face: Math.PI / 2 + (x < 5 ? -.35 : .35) })), porters: [[4.55, 1.7], [5.05, 1.5], [5.5, 1.75], [5.95, 1.5], [6.4, 1.72], [6.85, 1.5]], comes: 7.5 });
  Object.assign(stage.spots, { hedda: sp(7.6, box, .1, [8.45, 1.1, 2.6]), 'tea-cup': sp(9.15, box, 0, [10.2, 1, 2]), }); stage.zones = [['ruth', 9.2, .3], ['casimir', 9.65, .25], ['oskar', 5.0, .3], ['ambrose-pairs', 2.9, .35], ['tape-cross', 2.19, .3], ['hedda', 8.3, .35]];

  const W = World.prototype, over = (name, f) => { const was = W[name]; W[name] = function (...a) { return f.call(this, (...b) => was.apply(this, b), ...a); }; }, mine = w => w.set.id in SETS6, ours = w => mine(w) || w.set === stage; let heard = false;
  const DECIDE = { 'bare-stage': 'restore', 'work-light': 'leave', hedda: 'remake' };
  over('remark', function (was, what, how, n) { return was(ours(this) && how === 'try' && DECIDE[what] || what, how, n); });
  over('go', function (was, ...a) { the6 = this; if (!heard) { heard = true; listen3(this); } was(...a); });
  over('size', function (was) { const S = this.set; if (mine(this)) for (const n of [S.id, S.id + '-empty']) { const A = ART[n + '-ground']; if (A?.ready && A.x0 == null) Object.assign(A, { px: A.img.width / S.wide * S.k, x0: -79 / S.k, top: S.f / S.k }); } was(); });
  over('at', function (was, z) { const S = this.set; if (!mine(this)) return was(z); const V = this.view(), s = V.S * S.size(z), c = V.x(S.middle); return { S: s, x: x => c + (x - S.middle) * s, y: (y, w) => this.F - y * s + z * V.S * .28 + (w - z) * s * .28 }; });
  over('aim', function (was, V) { const A = was(V); if (A && mine(this)) A.y = Math.max(A.y - this.H * .05 * this.zk, this.H - (this.H - A.zy) * A.z); return A; });
  over('wearing', function (was) { const o = was(); if (mine(this)) { o.coat = this.set === landing ? 1 : 0; /* it's on a peg in the corridor while she is inside */ o.shoes = 1; } return o; });
  W.goes5 = function (n, to) { // behind the kitchen table and out again is by its left end, past the back of the chair that stands there
    const S = this.set, A = S.at, b = S === kitchen && n === 'Hedda' && to && this.people?.Hedda?.b, near = p => Math.hypot(p.x - A.hedda.x, p.z - A.hedda.z) < .35; if (!b || near(b) === near(to)) return go5(this, n, to);
    const on = near(to) ? () => go5(this, n, { ...A.chair6, v: to.v, through: 1, then: () => go5(this, n, { ...to, through: 1 }) }) : () => go5(this, n, to); go5(this, n, { ...A.behind, face: null, v: to.v, through: 1, then: on }); }; W.six6 = function (B) { return six(this, B); }; W.row6 = function () { return six(this, null, 1); }; W.line5 = function () { this.backs5 = this.row6(); }; W.knock6 = function (n) { if (!this.sound.playing?.('table-keys')) sound6(this, 'knock'); void n; };
  if (!W.toward) W.toward = function (kx, v) { const B = this.bout, z = B?.stand?.z ?? this.set.box?.[3]; if (!ours(this) || z == null) return { x: kx * v, z: 0 }; return { x: kx * v, z: clamp((z - this.b.z) * 1.4, -.5, .5) }; };

  // her chair is wanted somewhere else: Oskar takes it there, when she has got up off it
  W.fetch6 = function (to) {
    const C = this.chairs6?.hedda, O = this.people.Oskar; if (!C || Math.hypot(C.x - to.x, C.z - to.z) < .1) return; this.fetching6 = 'Oskar'; this.chairTo6 = to; if (this.quick6 || !O || O.gone) { this.settle6(); return; } const H = this.people.Hedda, side = to.x < C.x ? 1 : -1; if (H.sits) { H.sits = null; this.goes5('Hedda', { x: C.x - .75 * side, z: C.z + .1, face: Math.PI / 2, v: .8 }); }
    this.after_(1.1, () => { if (this.fetching6) this.goes5('Oskar', { x: C.x, z: C.z - .42, face: Math.PI / 2, v: 1.5, then: () => { if (!this.fetching6) return; C.by = 'Oskar'; this.goes5('Oskar', { x: to.x, z: to.z - .5, face: Math.PI / 2, v: 1.1, through: 1, then: () => { this.settle6(); this.goes5('Oskar', this.set.at.line[PORTERS6.indexOf('Oskar')]); } }); } }); });
  };
  W.settle6 = function () { const C = this.chairs6?.hedda, to = this.chairTo6; if (C && to) { Object.assign(C, { x: to.x, z: to.z, turn: to.turn, by: null }); } this.chairTo6 = null; this.fetching6 = null; };

  // ---- arriving: who is there, and what has already happened ----
  function arrive(w) {
    const S = w.set, A = S.at, X = w.shown ||= {}; w.shownWas = w.shown; w.walks5 = {}; Object.assign(w, { watch6: null, backs5: null, sit6: null, freeze6: null, laying6: null, knocks6: null, pill6: null, play6: 0, five6: null, dress6: null, pencil6: 0, bill6: null, phone6: null, gives6: null, wind6: null, fall6: null, hand6: null, fetching6: null, chairTo6: null, ambWalk6: null, wipes6: 0, chairs6: null, hands6: HANDS(), tapped6: null }); w.b.clip5 = null; w.b.step6 = null; w.b.gone6 = 0;
    const P = (n, s, o) => Object.assign(w.person(n, s), o), sat = (n, s) => { const p = P(n, s); p.sits = s; p.b.seatY = s.y; p.b.chair = p.b.want.chair = 1; return p; };
    if (S !== stage) w.ambHere = false;
    if (S === life) { S.posing = X.off ? 0 : 1; delete w.layers.back; for (const s of S.seats) if (s.n) sat(s.n, { ...s, face: -Math.PI / 2 }); const H = P('Hedda', X.off ? A.talk : A.box); H.b.ground = (x, z = H.b.z) => S.boxAt.y * (H.off6 || x < S.boxAt.x[0] || x > S.boxAt.x[1] ? 0 : 1 - smooth(...S.boxAt.z, z)); /* she gets down over its front edge */ if (X.off) H.off6 = 1; H.b.place(H.b.x, H.b.z, H.b.heading); }
    else if (S === landing) { /* nobody else is there */ }
    else if (S === hall) { P('Hedda', X.tape6 ? A.edge : A.hedda); }
    else if (S === kitchen) { sat('Ruth', A.ruth); if (X.talk) w.sit6 = { ...A.sit, id: 'kitchen-chair' }; /* the three of them, at the table */ if (X.stage === 'things' || X.talk) sat('Hedda', A.hedda); else P('Hedda', X.middle ? A.middle : A.come); }
    else { // everybody is there from the first
      if (X.stage !== 'end' && !X.tea) { w.b.place(A.comes, w.b.z, Math.PI); } /* she comes in on the near side of the two chairs, and not between them */ w.chairs6 = { hedda: { ...A.hedda, turn: A.hedda.face }, ruth: { ...A.ruth, turn: A.ruth.face } }; if (!X.gone) { sat('Hedda', A.hedda); sat('Ruth', A.ruth); } if (!X.casimirGone) P('Casimir', X.tea ? A.tea : A.casimir); for (const n of [X.casimirGone && 'Casimir', X.gone && 'Hedda', X.gone && 'Ruth', ...(X.left6 ? PORTERS6 : [])]) if (n && w.people[n]) w.people[n].gone = 1; /* who had left before */ if (!X.left6) PORTERS6.forEach((n, i) => P(n, X.tea ? A.line[i] : { x: A.porters[i][0], z: A.porters[i][1], face: .25 })); w.ambHere = !X.left6; const a = X.tea ? A.ambTea : A.pairs; w.amb.place(a.x, a.z, a.face); w.amb.face = a.face;
    }
  }
  over('enter_', function (was, id) { was(id); if (ours(this)) arrive(this); });

  // ---- every frame ----
  // whoever stands or sits still and is given something else to do: the arm or the foot goes there in a third of a second and doesn't leap. soft5 has the big ones, of Berit and Hedda alone. Dances have their own way in and out (rest.js)
  function still6(w, b, dt) {
    const q = b.pose, I = w.m.i, n = q.length, cut = (w.cuts || 0) + w.set.id, S = b.still6 ||= { raw: new Float32Array(n), shown: new Float32Array(n), from: new Float32Array(n), mix: new Float32Array(n), t: 9, v: 0, len: 0, cut: null }; if (S.cut !== cut || b.clip5 || b.worn?.fade || b.step6 || b.clip5Cut) { S.cut = cut; S.t = 9; S.v = 9; S.raw.set(q); S.shown.set(q); return; }
    const p = I.pelvis * 3; let most = 0; for (const j of ['lIndex', 'rIndex', 'lElbow', 'rElbow', 'lToe', 'rToe', 'lKnee', 'rKnee', 'nose']) { const i = I[j] * 3; most = Math.max(most, Math.hypot(...[0, 1, 2].map(a => q[i + a] - q[p + a] - S.raw[i + a] + S.raw[p + a])) / 1000); }
    const gone = Math.hypot(...[0, 1, 2].map(a => q[p + a] - S.raw[p + a])) / 1000, rises = gone > .08 && gone < .7 && gone / Math.max(dt, .008) > 4.5 /* up off a chair */, v = most / Math.max(dt, .008); S.raw.set(q); if (rises || most > .07 && v > 4.5 && v > 3 * S.v + 1) { S.from.set(S.shown); S.len = rises ? .55 : .34; S.off = [0, 1, 2].map(a => rises ? S.shown[p + a] - q[p + a] : 0); for (let i = 0; i < n; i++) S.from[i] -= S.shown[p + i % 3]; S.t = 0; } S.v = v;
    if (S.t < S.len) { S.t += dt; if (S.t < S.len) { b.stir = true; const at = [q[p], q[p + 1], q[p + 2]], F = S.now ||= new Float32Array(n); for (let i = 0; i < n; i++) F[i] = S.from[i] + at[i % 3] + S.off[i % 3]; q.set(w.passage.mix(F, q, smooth(0, S.len, S.t), S.mix)); } } S.shown.set(q);
  }
  const taken = w => w.bout?.owns?.() || w.bout?.inner5 || !!w.watch6 && !w.watch6.done;
  over('update', function (was, dt) { const K = this.keys; if (ours(this) && taken(this)) this.keys = {}; try { was(dt); } finally { if (this.keys !== K) this.keys = K; } });
  over('zones', function (was, dt) { if (!this.finale && !this.watch6 && !(ours(this) && this.set === stage && this.shown?.gone)) was(dt); }); /* once Hedda has gone home nobody says that you are in her light */
  over('others', function (was, dt) { const o = ours(this) && this.set === stage && this.ambHere && this.ambWalk6; if (!o) return was(dt); this.ambPath = []; if (step5(this, this.amb, o, dt)) { if (this.ambWalk6 === o) this.ambWalk6 = null; o.then?.(); } this.amb.update(dt * .001, null); was(0); });
  over('dancing', function (was, dt) {
    was(dt); if (!ours(this)) return; if (this.shownWas !== this.shown) { const at = [this.b.x, this.b.z, this.b.heading]; if (!this.bout) { arrive(this); this.b.place(...at); } this.shownWas = this.shown; } const X = this.shown, S = this.set, b = this.b, H = this.people?.Hedda, h = H && !H.gone ? H.b : null, R = this.people?.Ruth;
    watch6On(this, dt); aside(this); walk5(this, dt); seats(this, dt); stale6(this); if (S === life) { pencils(this); this.sleeve6k = (this.sleeve6k || 0) + ((this.sit6 ? 1 : 0) - (this.sleeve6k || 0)) * (1 - Math.exp(-1.2 * dt)); } /* from the door she isn't moving at all. From the stool she is */
    if (S === landing && !this.touching) { const q = Object.values(S.spots).find(q => Math.abs(q.x - b.x) < .42); if (q && !this.hold) b.look = { x: q.look[0], y: q.look[1], z: q.look[2] }; } /* her head turns to each of the three as she goes by */
    if (this.laying6) { const L = this.laying6; L.t += dt; b.want.kneel = L.t < 1.9 ? 1 : 0; if (L.t >= 2) { X.tape6 = 1; this.laying6 = null; b.want.kneel = 0; } }
    if (S === kitchen && h && this.busy && !this.bout && !this.sit6 && !this.watch6 && !this.path && !this.keys.left && !this.keys.right) b.face = h.x > b.x ? .35 : Math.PI - .35; /* a dance may leave her with her back to them */
    { const e = document.getElementById('said'), q = this.says6 && this.who(this.says6); if (q) { const V = this.view(), J = q.joint('head'), x = this.toScreen(V, this.at(J[2]).x(J[0]), 0)[0]; e.style.visibility = x < -10 || x > this.W + 10 ? 'hidden' : ''; } else e.style.visibility = ''; } /* somebody who isn't in the picture has no box in it: it hung over whoever stood nearest. The words are on the page */
    if (this.knocks6 && !this.bout) { this.knocks6.t += dt; if (this.knocks6.t > .8) { this.knocks6.t = 0; this.knock6(++this.knocks6.n); } }
    if (this.sit6) { const s = this.sit6, moves = !!this.keys.left !== !!this.keys.right; if (moves || this.path && Math.abs(this.path.x - s.x) > .6 || this.bout || this.watch6) { this.sit6 = null; b.want.chair = 0; b.hands = { l: null, r: null }; } else { const k = 1 - Math.exp(-5 * dt); b.want.chair = 1; b.seatY = s.y; b.face = null; { const to = s.face + (this.dress6 ? .6 : 0), d = Math.atan2(Math.sin(to - b.heading), Math.cos(to - b.heading)); b.heading += clamp(d * (1 - Math.exp(-6 * dt)), -5 * dt, 5 * dt); } /* a body left to itself always turns round by our side, and here she has her back to us */ b.x += (s.x - b.x) * k; b.z += (s.z - b.z) * k; b.look = S === life ? { x: life.at.box.x, y: 1.6, z: .3 } : this.dress6 ? { x: s.x - 3, y: 1.35, z: s.z + 2 } /* it is behind her: round over her near shoulder, as far as a neck goes */ : { x: s.x + 1.5, y: 1.2, z: .1 }; } } else if (b.want.chair && !this.bout && !this.finale) b.want.chair = 0;
    for (const n in this.people || {}) hands(this, n, this.people[n], dt);
    if (S === life && this.sit6) b.hands = { l: null, r: { p: [.44, 1.02 + .02 * Math.sin(this.t * 3), .14], dir: [1, .3, 0], palm: [0, 0, -1], curl: .7 } };
    if (this.pose6x !== b.step6) { this.pose6x = b.step6; }
    for (const q of everybody(this)) { const own = q.clip5?.own; if (own && own !== this.watch6 && own !== this.hand6?.B && this.bout !== own && this.bout?.inner5 !== own && (own instanceof Phrase6 || own instanceof Top6 || own instanceof TopHeart6 || own.asks6)) { q.clip5 = null; q.going = 0; } wear6(this, q, dt); }
    if (this.bout !== null) this.lasts6 = 1; for (const q of [b, h]) if (q?.step6) tread(this, q, q.step6);
    feels(this, b, dt); if (h) heddas(this, H, h, dt); if (R && !R.gone) { R.b.stir = true; if (S === kitchen) plays(this, R, dt); } if (S === kitchen) for (const P of [H, R]) if (P && !P.gone) feet(this, P);
    soft5(this, b, dt); if (h && !this.fall6 && !this.watch6?.dancing) soft5(this, h, dt); for (const q of everybody(this)) if (!(q === h && (this.fall6 || this.watch6?.dancing))) still6(this, q, dt);
  });
  over('touch', function (was, id, run) { const s = this.spot(id), at = this.sit6; if (!at || !s || Math.abs(s.x - at.x) > .3) return was(id, run); this.touching = id; this.touchT = 0; this.on.touch?.(id); }); /* what is in front of her where she sits is taken sitting down */
  over('startBout', function (was, id, args, fn) { if (this.watch6) endWatch6(this); this.touching = null; this.sit6 = null; this.hand6 = null; if (ours(this)) this.b.want.chair = 0; return was(id, args, fn); });
  over('playDance', function (was, id, memory) { if (!begin6(this, id, memory, this.dance6)) was(id, memory); });
  function aside(w) { // Berit is walked at somebody who only stands there: they step back out of the way
    const b = w.b, K = w.keys, dir = (K.right ? 1 : 0) - (K.left ? 1 : 0) || Math.sign(w.path ? w.path.x - b.x : 0); if (!dir || w.watch6 || w.bout?.owns?.()) return; for (const [n, P] of Object.entries(w.people || {})) { const q = P.b, dx = q.x - b.x; if (P.gone || P.sits || n === 'Pell' || w.set === life && !w.shown.off || w.set === hall || w.walks5[n] || q.clip5 || dx * dir < 0 || Math.abs(dx) > 1.3 || Math.abs(q.z - b.z) > .5) continue; if (w.path && Math.abs(w.path.x - b.x) < Math.abs(dx) - .5) continue; go5(w, n, { x: q.x, z: Math.max(w.set.z[0] - .2, b.z - .8), face: dx > 0 ? Math.PI : 0, v: 1.1 }); }
  }
  function seats(w, dt) { for (const P of Object.values(w.people || {})) { const s = P.sits, b = P.b; if (!s) { if (b.want.chair) b.want.chair = 0; continue; } b.seatY = s.y || .45; b.want.chair = 1; b.face = s.face; b.look ||= null; const k = 1 - Math.exp(-5 * dt); b.x += (s.x - b.x) * k; b.z += (s.z - b.z) * k; } }
  // Ruth's five notes: the first round whole, and after that without the fourth. The right hand has the first, third and fifth of them, the left one the others
  const FIVE = .4, OUT = 3, played = n => n >= 0 && (n < 5 || n % 5 !== OUT), lifted = (t, c) => { const n = Math.floor(t / FIVE), mine = k => played(k) && (k % 5) % 2 === c; let a = 9, z = 9; for (let k = Math.max(0, n - 6); k <= n + 6; k++) if (mine(k)) { const d = t - k * FIVE; if (d >= 0) a = Math.min(a, d); else z = Math.min(z, -d); } const gap = t - (Math.floor(n / 5) * 5 + OUT) * FIVE; return smooth(.06, .2, a) * smooth(0, .13, z) + (c && n >= 5 ? .6 * smooth(-.1, .08, gap) * (1 - smooth(.3, .5, gap)) : 0); };
  // and Berit's far foot, which has room in front of it: on the note that is missing it slides out along the floor, puts its toe down twice, and comes back. w.b.feels6: { k: how far out it is, 0 to 1, toe: how far the toe is up, 0 to 1, far: metres at 1 }
  function feels(w, b, dt) {
    const F = w.five6, G = b.feels6 ||= { k: 0, toe: 0, far: .13 }; let k = 0, toe = 0; w.blockIdle = false; if (F && w.sit6) { F.t += dt; const n = Math.floor(F.t / FIVE); if (n !== F.n) { F.n = n; if (played(n)) { w.tapped6 = w.t; sound6(w, 'cup'); } } w.blockIdle = true; const r = Math.floor((F.t + .1) / FIVE / 5), e = F.t - (r * 5 + OUT) * FIVE; if (r > 0) { k = smooth(-.08, .14, e) * (1 - smooth(.52, .85, e)); toe = e > 0 && e < .5 ? Math.abs(Math.sin(e / .25 * Math.PI)) : 0; if (k < .02) G.far = [.08, .11, .07][(r - 1) % 3]; } }
    G.k += (k - G.k) * (1 - Math.exp(-22 * dt)); G.toe += (toe - G.toe) * (1 - Math.exp(-26 * dt)); if (G.k < .004 && G.toe < .004) return;
    const q = b.pose, I = w.m.i, K = b.scale || 1, C = Math.cos(b.heading), S = Math.sin(b.heading), g = n => { const i = I['l' + n] * 3; return [q[i], q[i + 1], q[i + 2]]; }, set = (n, v) => q.set(v, I['l' + n] * 3), h = g('Hip'), a = g('Ankle'), heel = g('Heel'), ball = g('Toe'), d = G.far * G.k * 1000 * K, up = 4 * G.k * (1 - G.k) * 22 * K, [kn, an] = ik(h, [a[0] + d * C, a[1] + up, a[2] + d * S], 401 * K, 392 * K, [C * .5, 1, S * .5 - .12]), to = an.map((v, i) => v - a[i]);
    set('Knee', kn); set('Ankle', an); set('Heel', heel.map((v, i) => v + to[i])); set('Toe', ball.map((v, i) => v + to[i] + (i === 1 ? G.toe * 48 * K : 0))); b.stir = true;
  }
  const tapping = (w, i) => { const e = w.tapped6 == null ? 9 : w.t - w.tapped6; return .05 * smooth(.05, .22, e + i * .02) * (1 - smooth(.9, 1.2, e)); };
  function hands(w, n, P, dt) { // what everybody else has in theirs
    const b = P.b, S = w.set, o = (f, u, r, more) => ({ p: [f, u, r], dir: [1, .1, 0], palm: [0, -1, 0], curl: .4, ...more }); if (P.gone || n === 'Hedda') return; const idle = !w.walks5[n] && !b.clip5;
    if (S === life && P.sits) { const s = n.length + n.charCodeAt(n.length - 1) * 1.7, go = Math.sin(w.t * .37 + s) > -.2 && !w.shown.off ? 1 : 0, k = P.draws = (P.draws ?? go) + (go - (P.draws ?? go)) * Math.min(1, dt * 3); b.hands = { l: null, r: o(.4 + .03 * k * Math.sin(w.t * 5.3 + s), lerp(.72, 1.02 + .03 * Math.sin(w.t * 7.1 + s * 2), k), .13 + .05 * k * Math.sin(w.t * 2.1 + s), { palm: [0, 0, -1], curl: .7 }) }; b.look = go ? { x: S.at.box.x, y: 1.7, z: .3 } : null; }
    if (n === 'Ruth' && S === kitchen) { const T = S.table.y;
      if (w.bill6) { w.bill6.t += dt; b.hands = { l: o(.5, T + .05, -.24), r: o(.58, T + .07 + .012 * Math.sin(w.t * 11), .06 + .06 * Math.sin(w.t * .9), { palm: [0, 0, -1], curl: .75 }) }; b.look = { x: b.x, y: .8, z: b.z + .5 }; }
      else if (w.pill6) { w.pill6.t += dt; const k = w.pill6.t; b.hands = { l: o(.4, T + .2, -.26, { palm: [0, 0, 1], curl: .8 }), r: null }; P.hold = 'glass6'; if (k > 4.5) { w.pill6 = null; P.hold = null; } }
      else if (w.five6) { const F = w.five6, u = c => T + .05 + .14 * lifted(F.t + .07, c), down = { dir: [.6, -.8, 0], palm: [-.8, -.6, 0], curl: .25 }; b.hands = { l: o(.6, u(1), -.26, down), r: o(.6, u(0), .2, down) }; b.look = { x: b.x + .2, y: 1, z: b.z + .6 }; }
      else if (w.play6) { const beat = w.bout || w.t - (w.auto6 ?? -9) > .8; if (!w.bout && beat) { w.auto6 = w.t; w.tapped6 = w.t; sound6(w, w.sound.playing?.('table-keys') ? '' : 'cup'); } const u = i => T + .06 + tapping(w, i); b.hands = { l: o(.6, u(0), -.26), r: o(.6, u(3), .2) }; b.look = { x: b.x + .2, y: 1, z: b.z + .6 }; }
      else b.hands = { l: o(.52, T + .05, -.2), r: o(.52, T + .05, .2) };
    } else if (n === 'Ruth') {
      if (w.phone6 && w.people.Hedda) { w.phone6.t += dt; const e = w.people.Hedda.b.joint('lEar'); b.hands = { l: null, r: null }; b.hands.r = { x: e[0] + .07, y: e[1] - .02, z: e[2] + .06, dir: [-.4, 1, 0], palm: [-1, 0, 0], curl: .7 }; b.look = null; } else if (P.hold === 'sheet6') b.hands = { l: o(.3, 1.02, -.18), r: o(.3, 1.02, .18) }; else if (P.sits) b.hands = { l: o(.3, .56 + (w.bout && w.bout.running ? tapping(w, 0) : 0), -.12), r: o(.3, .56 + (w.bout && w.bout.running ? tapping(w, 2) : 0), .12) }; else b.hands = { l: null, r: null };
    } else if (n === 'Wen' && S === stage && w.shown.stage === 'stage' && !w.shown.pen6) { const k = w.pocket6; if (k && (k.t += dt) > 1.3) { w.shown.pen6 = 1; w.pocket6 = null; P.hold = null; } else P.hold = 'pencil6'; if (!b.clip5) b.hands = { l: null, r: k ? o(.2, 1.16, -.06, { dir: [-.2, .3, -1], palm: [-1, 0, 0] }) : o(.3, .98, .12) }; /* the pencil that is put away before they dance */
    } else if (n === 'Mags' && P.hold === 'sheet6') { b.hands = { l: o(.36, 1.06, -.16), r: o(.36, 1.06, .16) }; } else if (n === 'Casimir') b.hands = P.hold === 'cup6' ? { l: null, r: o(.28, 1.12, .14, { palm: [0, 0, -1], curl: .8 }) } : { l: null, r: null };
    else if (n === 'Pell' && S === stage && !w.wipes6) { P.does6 = w.pencil6 ? { l: o(.3, 1.0, -.2), r: o(.46, .985, .1, { dir: [.9, -.35, -.25], palm: [0, -.3, -1], curl: .7 }) } : null; if (w.pencil6) P.hold = 'pencil6'; else if (P.hold === 'pencil6') P.hold = null; }
    else if (n === 'Pell' && w.wipes6) { b.hands = { l: o(.3, 1.02, -.08, { palm: [0, 0, 1], curl: .8 }), r: o(.3 + .03 * Math.sin(w.t * 5), 1.05 + .03 * Math.cos(w.t * 5), .06, { palm: [0, 0, -1] }) }; P.hold = 'cup6'; } else if (S !== life && n !== 'Pell' && idle) b.hands = { l: null, r: null };
  }

  // ---- at the painted table ----
  // the place beside somebody that is seen at a pixel of the picture (q, r), when it is deep metres nearer to us than they are
  const FAR = 6.4, EYE = 1.35; /* the figure's camera, as in handling.js */
  const onto = (w, b, q, r, deep) => { const V = w.at(b.z), [x, y] = hole(w, w.view())(q, r), k = FAR / (FAR - deep); return [b.x + (x - V.x(b.x)) / V.S / k, b.gy + EYE + ((V.y(b.gy, b.z) - y) / V.S - EYE) / k, b.z + deep].map(v => v * 1000); };
  // from the hips up over to one side, the way (x, z) of the room, by an angle: a back that bends, more of it the higher up
  function over6b(w, b, x, z, a) { const q = b.pose, I = w.m.i, o = I.pelvis * 3, P = [q[o], q[o + 1], q[o + 2]], l = Math.hypot(x, z) || 1, ux = x / l, uz = z / l, A = { spine: .6, chest: .9, head: .92 }, h0 = b.joint('head'); for (const j of w.m.names) { if (/pelvis|Hip|Knee|Ankle|Heel|Toe|nose|Ear/.test(j)) continue; const i = I[j] * 3, t = a * (A[j] ?? 1), h = q[i + 1] - P[1], d = (q[i] - P[0]) * ux + (q[i + 2] - P[2]) * uz, C = Math.cos(t), S = Math.sin(t), e = d * C + h * S - d; q[i] += e * ux; q[i + 1] = P[1] + h * C - d * S; q[i + 2] += e * uz; } const h1 = b.joint('head'); for (const j of ['nose', 'lEar', 'rEar']) for (let i = 0; i < 3; i++) q[I[j] * 3 + i] += (h1[i] - h0[i]) * 1000; /* the face stays up */ b.stir = true; }
  // the knuckles just short of a pixel of the picture, and the fingers on it. k: how much of it, from wherever that arm was
  function tip6(w, b, c, [q, r], deep, up, dir, pole, k) { const I = w.m.i, K = b.scale || 1, n = Math.hypot(...dir), d = dir.map(v => v / n), at = onto(w, b, q, r, deep), i = I[c + 'Wrist'] * 3, to = at.map((v, j) => lerp(b.pose[i + j], v - d[j] * 95 * K + (j === 1 ? up * 1000 : 0), k)); armTo(b.pose, I, c, c === 'l' ? -1 : 1, to, pole, d, [0, -1, 0], K); }
  // Ruth sits across from the keys, so she leans over the table to them. Each of her two fingers has its own place on the painted strip
  function plays(w, P, dt) {
    const b = P.b, T = w.set.table, F = w.five6, on = (w.play6 || F) && P.sits && !w.bill6 && !w.pill6 ? 1 : 0; P.over6 = (P.over6 || 0) + (on - (P.over6 || 0)) * (1 - Math.exp(-5 * dt)); const k = P.over6; if (k < .01) return; over6b(w, b, 0, 1, T.lean * smooth(0, 1, k));
    for (const c of 'lr') tip6(w, b, c, T.keys[c], T.keys.deep, F ? .1 * lifted(F.t + .07, c === 'l' ? 1 : 0) : tapping(w, c === 'l' ? 0 : 3), [0, -.45, 1], [c === 'l' ? .7 : -.7, -.5, -.2], k);
  }
  // whoever sits behind the table has both feet on the tiles, where the picture leaves room for them
  function feet(w, P) {
    const b = P.b, s = P.sits, L = s?.feet, k = L ? smooth(.5, 1, b.chair) : 0; if (k < .01) return; const q = b.pose, I = w.m.i, K = b.scale || 1, g = n => [0, 1, 2].map(i => q[I[n] * 3 + i]), put = (n, v) => { const i = I[n] * 3; for (let j = 0; j < 3; j++) q[i + j] = lerp(q[i + j], v[j], k); };
    for (const c of 'lr') { const [x, z, a] = L[c], ux = Math.cos(a), uz = Math.sin(a), [kn, an] = ik(g(c + 'Hip'), [(s.x + x) * 1000, 85 * K, (s.z + z) * 1000], 401 * K, 392 * K, [x * .6, .7, 1]); put(c + 'Knee', kn); put(c + 'Ankle', an); put(c + 'Heel', [an[0] - ux * 50 * K, an[1] - 65 * K, an[2] - uz * 50 * K]); put(c + 'Toe', [an[0] + ux * 150 * K, an[1] - 73 * K, an[2] + uz * 150 * K]); } b.stir = true;
  }

  // ---- Hedda, last of all ----
  function heddas(w, P, b, dt) {
    const D = w.hands6 ||= HANDS(), S = w.watch6, X = w.shown, I = w.m.i, k = 1 - Math.exp(-3.2 * dt), A = w.set.at; let l = D.want.l, r = D.want.r, sh = D.wantShake; b.stir = true;
    if (S?.id === 'reeds-remade' && S.ready) { l = S.up || 0; sh = S.shake || 0; } for (const [c, v] of [['l', l], ['r', r]]) { const fast = S?.id === 'reeds-remade' ? 1 - Math.exp(-14 * dt) : k; D.free[c] += (v - D.free[c]) * fast; } D.shake += (sh - D.shake) * (1 - Math.exp(-1.6 * dt));
    const put = {}; if (l > .01 || D.free.l > .02) put.l = { p: [.14, (b.chair > .5 ? 1.42 : 1.68), -.27], dir: [.05, 1, 0], palm: [1, 0, .2], curl: .12 }; if (r > .01 || D.free.r > .02) put.r = w.set === kitchen ? { x: b.x - .24, y: w.set.table.front - .02 + tapping(w, 0) * .8, z: w.set.table.edge - .05, dir: [-.3, 0, -1], palm: [0, -1, 0], curl: .2 } : null; /* and the fingers themselves are put on the painted edge further down */ b.hands = { l: put.l || null, r: put.r || null };
    // over like a reed, while Berit learns it
    const Rd = P.reed6 ||= { x: 0, z: 0, d: 0 }; if (!w.bout?.hedda) { const e = Math.exp(-3 * dt); Rd.x *= e; Rd.z *= e; Rd.d *= e; if (!w.bout) b.want.drop = 0; } let lean = Rd.x; if (w.freeze6) { const t = w.freeze6.t += dt; lean += .17 * Math.exp(-t * 1.1) * Math.cos(t * 5) * smooth(0, .15, t) + .03 * Math.exp(-t * .1); if (w.bout || X.tape6) w.freeze6 = null; }
    if (b.reeds6 !== P) b.reeds6 = P; if (Math.abs(lean) + Math.abs(Rd.z) > .002) bend6(w, b.pose, lean, Rd.z);
    const at = w.set === kitchen && !b.chair ? D.free.r : 0, T = w.set.table; if (at > .02) over6b(w, b, -.55, -.85, T.stoop * smooth(0, 1, at)); /* she leans over to the table from the hips, on two straight legs */ folds6(w, b, D.free); if (at > .02) tip6(w, b, 'r', T.beats, T.beats.deep, tapping(w, 0) * .8, [-.45, -.45, -.8], [.5, -.3, .9], smooth(.1, .9, at)); const out = Math.max(D.free.l, D.free.r); sleeve6(w, b, (.55 + .5 * (S?.sleeves || 0)) * (1 - D.free.r)); if (S?.sleeves) sleeve6(w, b, S.sleeves * .9, 'r'); if (D.free.l > .3) shakes6(w, b, { l: D.shake * 1.5 * D.free.l }); void out; void I; void A;
    // the restored one is danced over the top of all that, and comes out of it and goes back into it gently
    const F = S?.dancing ? S : w.fall6; if (F?.dancing) { if (F !== S || S.lets) { F.k6 -= dt / 1.1; if (F.k6 <= 0) { w.fall6 = null; return; } } else F.k6 = Math.min(1, (F.k6 || 0) + dt / .8); const n = b.pose.length, a = F.was6 ||= new Float32Array(n); a.set(b.pose); const c = F.dancing.chair; restored6(w, b, F.dancing.p, F, c); const u = smooth(0, 1, F.k6); if (u < 1) { const i = I.rWrist * 3, K = b.scale || 1, to = [0, 1, 2].map(d => lerp(a[i + d], b.pose[i + d], u) + (d === 2 ? 130 * Math.sin(u * Math.PI) : 0)), m = w.passage.mix(a, b.pose, u, F.mix6 ||= new Float32Array(n)), e = smooth(0, .3, u), q = F.arm6 ||= new Float32Array(n); q.set(m); armTo(q, I, 'r', 1, to, [-1, -.5, -.3], [.2, -.75, .5], [0, -1, .2], K); for (const j of ['Elbow', 'Wrist', 'Hand', 'Index', 'Pinky', 'Thumb']) { const o = I['r' + j] * 3; for (let d = 0; d < 3; d++) m[o + d] = lerp(m[o + d], q[o + d], e); } b.pose.set(m); } } /* the right hand goes from under her arm to the chair by way of in front of her: turned straight into the new shape the arm flew round in one frame */
  }
  // one foot over the tape, and then the other. s: which step it is (i), how far the foot is up (lift) and how far it has gone over (go)
  function tread(w, b, s) {
    if (!(w.t - (b.trodAt ?? -9) < .2)) b.trod0 = { t: w.t, q: new Float32Array(b.pose) }; b.trodAt = w.t; /* and into the first shape of it, from how they stood */ const q = b.pose, I = w.m.i, K = b.scale || 1, set = (n, v) => { const i = I[n] * 3; for (let k = 0; k < 3; k++) q[i + k] = v[k] * 1000; }, land = i => i < 0 ? s.x - .06 - (i % 2 ? .03 : 0) : s.x + .3 + i * s.one, ease = smooth(0, 1, s.go), foot = i => { const c = i % 2 ? 'r' : 'l', now = s.i % 2 ? 'r' : 'l', last = c === now ? land(s.i - 2) : land(s.i - 1); return c === now ? { x: lerp(last, land(s.i), ease), y: .24 * s.lift * (1 - ease * ease) * K, on: 0 } : { x: last, y: 0, on: 1 }; }, F = { l: foot(0), r: foot(1) }, up = s.lift * (1 - ease), st = s.i % 2 ? 'l' : 'r', mid = (F.l.x + F.r.x) / 2, px = lerp(mid, F[st].x + .05, .55 * smooth(0, .6, up)); b.x = px; b.z = s.z; b.vx = b.vz = 0; b.heading = b.face = 0; b.lock = { l: null, r: null };
    const p = I.pelvis * 3, dx = px * 1000 - q[p], dz = s.z * 1000 - q[p + 2], low = -clamp(Math.abs(F.l.x - F.r.x) - .2, 0, .4) * 90 - 12; for (let i = 0; i < q.length; i += 3) { q[i] += dx; q[i + 2] += dz; q[i + 1] += low; }
    const g = (b.gy || 0) * 1000; for (const c of 'lr') { const f = F[c], h = [0, 1, 2].map(i => q[I[c + 'Hip'] * 3 + i]), z = h[2] + (c === 'l' ? -12 : 12), tip = c === st ? 0 : .3 * up, an = [f.x * 1000 - 60 * K, g + 85 * K + f.y * 1000 + tip * 60, z], [kn, to] = ik(h, an, 401 * K, 392 * K, [1, .1, 0]), d = [to[0] / 1000, to[1] / 1000, to[2] / 1000]; set(c + 'Knee', kn.map(v => v / 1000)); set(c + 'Ankle', d); set(c + 'Heel', [d[0] - .05 * K, d[1] - (.065 - tip * .1) * K, d[2]]); set(c + 'Toe', [d[0] + .16 * K, d[1] - (.07 + tip * .18) * K, d[2]]); } b.stir = true; { const e = w.t - b.trod0.t; if (e < .35) q.set(w.passage.mix(b.trod0.q, q, smooth(0, .35, e), b.trodMix ||= new Float32Array(q.length))); } (b.trod6 ||= new Float32Array(q.length)).set(q);
  }

  // ---- how near we are ----
  over('near', function (was) {
    const v = this.bout?.view?.() || this.watch6 && watch6View(this); if (v) return v; if (this.finale?.kind === 'watched6') return null; if (!ours(this)) return was(); const P = this.people || {}, b = this.b, S = this.set, h = P.Hedda && !P.Hedda.gone ? P.Hedda.b : null, X = this.shown;
    if (S === life) { if (this.sit6) return this.hold_([[h, 1.1, 1.1], [b, 1.0, 1.5]], .42); if (!X.off && h) return this.hold_([[h, 1.7, 1.0], [b, .5, .4]], .5); return h ? this.hold_([[h, .8, .8], [b, .8, .8]], .46) : null; }
    if (S === hall && h && Math.abs(h.x - b.x) < 5) return this.hold_([[b, .8, .8], [h, .8, 1.0]], .44); if (S === kitchen) { if (this.sit6 && this.dress6?.from != null && this.t - this.dress6.from > .7) return { z: 1, x: S.spots['solo-costume'].look[0] - .62 + this.W / this.S / 2 }; /* from the dress as far along as the picture goes: with a window wide enough, to Berit */ if (this.sit6) return this.hold_([[b, .7, .4], [P.Ruth.b, .5, .7]], .62); if (h && (this.hands6?.want.l || this.hands6?.want.r)) return this.hold_([[b, .4, .4], [h, .7, .7]], .5); if (h && this.busy && Math.abs(h.x - b.x) < 5) return this.hold_([[b, .5, .5], [h, .6, .6], ...(Math.min(b.x, h.x) > 2.7 ? [[P.Ruth.b, .4, .4]] : [])], .42); return null; } /* Ruth too, where there is room for all three: when there isn't it was Berit who was out of the picture */
    if (S === stage) { if (this.pencil6 && P.Pell && h) return this.hold_([[h, .9, .3], [P.Pell.b, .4, .5]], .5); if (h && !X.gone && (this.phone6 || this.gives6 || X.stage === 'end')) return this.hold_([[b, .5, .5], [h, 1.3, 1.1]], .5); if (Object.values(this.hot).some(c => c.decision)) return this.hold_([[{ x: 6.1, z: S.z[1] }, 1.9, 3.3]], .44); const c = X.gone || X.stage === 'asks' ? 8.1 : X.stage === 'stage' && X.danced6 ? 6.7 /* the seven of them and Hedda, who are talking */ : { stage: 7.45, tell: 6.05, decide: 7 }[X.stage]; return c && !this.bout ? { z: 1, x: clamp(c, b.x - 2.55, b.x + 2.55) } : null; } /* whoever is talking is in the picture, and she always is */ return was();
  });

  // ---- drawing ----
  over('drawPerson', function (was, g, V, P) {
    if (!ours(this)) return was(g, V, P); const b = P.b, look = PEOPLE6[P.name]?.look, J = this.set.jamb; if (J && !this.inside6 && b.z < (950 - this.set.f) / (this.set.k * .28)) { const at = hole(this, this.view()); if (this.at(b.z).x(b.x) > at(J - 110, 0)[0]) { this.inside6 = 1; g.save(); g.beginPath(); g.rect(-9999, -9999, at(J, 0)[0] + 9999, 29999); g.clip(); try { this.drawPerson(g, V, P); } finally { this.inside6 = 0; g.restore(); } return; } } /* whoever goes out at the door in the right wall goes behind its near post */ if (P.name === 'Hedda' && this.set === life && this.set.painted()) return; /* she is in the picture */
    if (look) { if (!b.chair) this.stand(g, V, b, { x: b.x, y: b.gy, z: b.z }); flat(this, g, P.name, b, look, V); if (P.hold) this.heldThing(g, V, b, b.pose, P.hold, 1); return; }
    if (!PEOPLE6[P.name]) return was(g, V, P); const F = this.figs6 ||= {}; F[P.name] ||= new Drawn(P.name, PEOPLE6[P.name].person); const had = this.figD; this.figD = F[P.name]; was(g, V, P); const pose = this.figD?.is && !this.plainFigure ? this.figD.inDrawing({ x: b.x, y: b.gy, z: b.z }) : b.pose; this.figD = had; details6(this, g, V, P, pose); if (P.hold) this.heldThing(g, V, b, pose, P.hold, 1);
  });
  // Ruth's hands are on the table, and the table is drawn over her: her forearms once more, on top of it
  function onTable(w, g) { const P = w.people?.Ruth; if (!P || P.gone || !P.sits || w.pill6) return; const V = w.at(P.b.z), J = n => w.seen_(V, P.b, P.b.joint(n)), R = V.S * (P.b.scale || 1); g.save(); g.beginPath(); for (const c of 'lr') for (const [m, n] of [['Elbow', 'Wrist'], ['Wrist', 'Index'], ['Wrist', 'Pinky']]) { const a = J(c + m), e = J(c + n), d = Math.atan2(e[1] - a[1], e[0] - a[0]), k = m === 'Elbow' ? .2 : 0, r = (k ? .044 : .034) * R, s = [lerp(a[0], e[0], k), lerp(a[1], e[1], k)]; g.moveTo(s[0] + Math.cos(d + Math.PI / 2) * r, s[1] + Math.sin(d + Math.PI / 2) * r); g.arc(s[0], s[1], r, d + Math.PI / 2, d + Math.PI * 1.5); g.arc(e[0], e[1], r, d - Math.PI / 2, d + Math.PI / 2); g.closePath(); } g.clip(); w.drawPerson(g, V, P); g.restore(); }
  const stool = (w, g, x, z) => { const V = w.at(z), p = (a, y, c) => [V.x(x + a), V.y(y, z + c)]; for (const [a, c] of [[-.15, -.12], [.15, -.12], [-.17, .12], [.17, .12]]) line(g, [p(a, 0, c), p(a * .7, .42, c * .7)], { w: 3, color: '#5f452c', seed: 7 + a * 50 }); const T = Array.from({ length: 13 }, (_, i) => p(Math.cos(i / 6 * Math.PI) * .18, .43, Math.sin(i / 6 * Math.PI) * .16)); shape(g, T, '#94703f'); line(g, T, { w: 1.4, seed: 12 }); };
  over('peopleAt', function (was, front, g, V, B) {
    if (!ours(this)) return was(front, g, V, B); const S = this.set, P = this.people || {}, X = this.shown || {}, G = this.wind6;
    if (mine(this)) front.push([-10, () => below(this, g, V)]);
    if (S === life && S.painted() && this.sleeve6k > .01) front.push([-8, () => trembles6(this, g, V, this.sleeve6k)]);
    if (S === life) S.seats.forEach((s, i) => { front.push([s.z - .6, () => easel(this, g, s, i, s.n ? null : { face: X.drewFace, hands: X.drewHands })]); front.push([s.z - .05, () => stool(this, g, s.x, s.z)]); });
    if (S === kitchen) { const T = S.table, back = Object.values(P).some(p => !p.gone && p !== P.Ruth && p.b.z < T.chair); if (back) front.push([T.chair, () => over6(this, g, V, 'kitchen-chair')]); front.push([T.z, () => { over6(this, g, V, 'kitchen-table'); onTable(this, g); over6(this, g, V, 'kitchen-cups'); }]); front.push([T.z + .01, () => { const e = this.tapped6 == null ? 0 : Math.exp(-(this.t - this.tapped6) * 4), k = G ? smooth(-1.6, -.4, G.t) * (1 - smooth(.6, 1.6, G.t)) : 0; tea(this, g, V, Math.max(this.play6 || this.five6 || B?.asks6 ? e * .8 : 0, k)); }]); if (G) front.push([-8, () => windBehind(this, g, V, G)]); }
    if (S === stage) { const A = S.at; for (const k in this.chairs6 || {}) { const c = this.chairs6[k], by = c.by && P[c.by], x = by ? by.b.x + Math.cos(by.b.heading) * .4 : c.x, z = by ? by.b.z + Math.sin(by.b.heading) * .4 + .02 : c.z, up = by ? .42 : 0; front.push([z - .04, () => seat6(this, g, x, z, c.turn ?? c.face, 'under', up)]); front.push([z + .01, () => seat6(this, g, x, z, c.turn ?? c.face, 'over', up)]); } front.push([1.42, () => { for (let i = 0; i < 6; i++) this.shoePair(g, this.at(1.42), A.pairs.x - .95 + i * .27, 0, 1.42, 1); }]); if (this.watch6?.light) front.push([-9, () => light6(this, g, V, S.dance.x, S.dance.z, this.watch6.light)]); }
    was(front, g, V, B); if (G) { const h = P.Hedda && !P.Hedda.gone ? P.Hedda.b : null, up = (t, d) => smooth(-.7 - d, .1 - d, t) * (1 - smooth(.7 - d, 1.5 - d, t)), who = G.b || this.b; front.push([90, () => { windOver(this, g, V, G, who); if (h) hairs(this, g, this.at(h.z), h, up(G.t, who === h ? 0 : .5), '#cfcabd'); if (who === this.b) hairs(this, g, this.at(this.b.z), this.b, up(G.t, 0) * (G.missed ? 1.3 : 1), '#6b5a48'); }]); }
  });
  over('floorMarks', function (was, g, V, B, D, pt) {
    was(g, V, B, D, pt); if (!ours(this)) return; if (this.set === hall) strips(this, g, V, this.laying6 ? this.laying6.t / 1.7 * 4 : 0); const cross = (x0, z0, c0, k = .14) => { const A = this.at(z0), x = A.x(x0), y = A.y(0, z0), u = A.S * k; g.save(); g.lineCap = 'butt'; for (const c of [1, -1]) { g.strokeStyle = c0; g.lineWidth = u * .3; g.beginPath(); g.moveTo(x - u, y - c * u * .5); g.lineTo(x + u, y + c * u * .5); g.stroke(); } g.restore(); };
    if (this.set === stage) for (const [x, z] of [[3.3, 2.5], [4.15, 1.9], [5.0, 2.45], [5.75, 1.95], [6.55, 2.2], [7.15, 1.9], [7.8, 2.05], [8.5, 1.8], [9.1, 1.95]]) cross(x, z, 'rgba(226,216,188,.75)', .1); const I = B?.inner5 || B; if (B && !B.over && B.state === 'place' && B.startAt && I) cross(B.startAt.x, B.startAt.z, '#b4532f');
  });
  over('heldThing', function (was, g, V, b, pose, what, when) {
    if (!/6$/.test(what || '')) return was(g, V, b, pose, what, when); if (!when) return; const J = n => this.seen_(V, b, b.joint(n, pose)), u = V.S * (b.scale || 1), quad = (q, c, w = 1.4) => { shape(g, q, c, { straight: true }); line(g, [...q, q[0]], { w, seed: 8, straight: true }); };
    if (what === 'pencil6') { const [x, y] = J('rIndex'); line(g, [[x + .07 * u, y - .1 * u], [x - .035 * u, y + .05 * u]], { w: Math.max(2, .014 * u), color: '#c69a36', seed: 4, straight: true }); line(g, [[x - .027 * u, y + .039 * u], [x - .035 * u, y + .05 * u]], { w: Math.max(1.6, .01 * u), color: '#2b2622', seed: 4, straight: true }); }
    if (what === 'phone6') { const [x, y] = J('rHand'); quad([[x - .02 * u, y - .08 * u], [x + .02 * u, y - .08 * u], [x + .02 * u, y + .06 * u], [x - .02 * u, y + .06 * u]], '#23262b'); } if (what === 'cup6') { const [x, y] = J('rHand'); quad([[x - .04 * u, y - .07 * u], [x + .035 * u, y - .07 * u], [x + .027 * u, y + .02 * u], [x - .03 * u, y + .02 * u]], '#ece5d0'); } if (what === 'glass6') { const [x, y] = J('lHand'); quad([[x - .032 * u, y - .1 * u], [x + .032 * u, y - .1 * u], [x + .026 * u, y + .02 * u], [x - .026 * u, y + .02 * u]], '#cfdcd9'); }
    if (what === 'sheet6') { const a = J('lHand'), c = J('rHand'), x = (a[0] + c[0]) / 2, y = Math.min(a[1], c[1]), w = Math.max(.13, Math.abs(a[0] - c[0]) / u / 2 + .05) * u; quad([[x - w, y - .3 * u], [x + w, y - .31 * u], [x + w, y + .08 * u], [x - w, y + .09 * u]], '#e6e0cf'); for (const d of [0, .025, .05, .075]) line(g, [[x + w * .2 + d * u, y - .2 * u], [x + w * .4 + d * u, y - .1 * u], [x + w * .1 + d * u, y]], { w: 1.2, color: '#4b4a50', seed: 5 + d * 90 }); line(g, [[x - w * .5, y + .02 * u], [x - w * .4, y - .16 * u], [x - .02 * u, y - .2 * u]], { w: 1.3, color: '#4b4a50', seed: 9 }); }
  });
  // what isn't a choice yet, and is asked for all the same
  addEventListener('keydown', e => { const w = the6; if (e.key !== ' ' || e.repeat || !w || !ours(w) || w.bout || w.finale || w.watch6 && !w.watch6.done || w.nearest() || !Object.keys(w.hot).length) return; const S = w.set.spots, id = ['class-door', 'street-door', 'kitchen-door', 'kitchen-out'].find(n => S[n] && Math.abs(S[n].x - w.b.x) < .6) || Object.keys(S).find(n => Math.abs(S[n].x - w.b.x) < .45) && 'thing'; if (id && w.t - (w.early6 || -9) > 2) { w.early6 = w.t; w.remark(id, 'early'); } }, true);
  joinBeside(W); void PUPILS;
}
