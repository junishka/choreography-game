// The night, in chapter eight: all eight parts one after another, each in the form that was chosen for it, seen from the wing. And the Flood, which is all of them backwards.
//   FORMS        what is on the stage for each part in each form: who, where, how much of it, and what there is instead of somebody
//   begin8(w, id)     a part begins: whoever is in it walks on from the far side, and then it goes, at thirty frames a second, and waits for nobody
//   Night8       the hands, which are Berit's. She does everybody's part small, in the wing, with the keys it was learned with and no strip. She moves only while the right keys are down.
//                Lost, her hands rest, and when the next phrase begins its key is drawn once. Space held then is by heart, for the rest of that part. Nothing at all: she watches, and that is all right too
//   resume8(w, id, t)   a part taken up again t seconds into it, with everybody where they then are: a page opened again in the middle of the evening
// They stand where the part begins, go into its first shape in the last second before it (S.led), and come to rest when it is over (S.after), before anything is said. After the Holding they stay on the floor, each with one cheek down, until she is on and has done it, or the light has: they are listening for her (down8). The Flood is what gets them up, and Emeric begins it from where he lies. keeps: what they end in is spoken of, and they come to rest after that line (free8)
// Who is late, and by how much, is in LATE: nobody is ever exactly with anybody
import { TUNE } from './tuning.js';
import { beside, unbeside } from './beside.js'; void beside; void unbeside;
import { HELD3 as HELD, NAME3 as NAME } from './chapter3-phrase.js';
import { clamp, lerp, smooth, line } from './draw.js';
import { pose7, begins7 } from './chapter7-clip.js';
import { frame5 } from './chapter5-clip.js';
import { frame6 } from './chapter6-clip.js';
import { tremble } from './chapter6-people.js';
import { frame7, CHEEKS7, UPTO7 } from './chapter7-clip.js';
import { standing8, sitting8, FIRST8 } from './chapter8-clip.js';
import { step5, at5 } from './chapter5-move.js';
import { PORTERS8, SEVEN8 } from './chapter8-people.js';
import { spotLight, WINGS } from './chapter8-sets.js';
import { sound8 } from './chapter8-air.js';
import { START, afterRest } from './rest.js';

export const LATE8 = { Ambrose: 0, Casimir: 0, Noor: .1, Piet: .14, Sunniva: .08, Hedda: .05, Emeric: .18, Wen: .12, Mags: .24, Oskar: .3, Porter1: .16, Porter2: .2, Porter3: .27 };
export const X8 = 7.62; /* the middle of what is danced, and no farther to the right: the picture is seven metres wide with the wing in it on the left, and whoever is last in the row has to be in it whole */
const MID = 2.0, OFF = 15.2, KEYS = ['left', 'right', 'up', 'down', 'space'];

// ---- the keys: tracks that are held, [key, from, to] in frames, and taps, [key, at] ----
const at = (a, n) => c => a + (c - 1) * n, H = at(1165, 32.7), N = at(1590, 24.7), P = at(2183, 23.7), E5 = frame5, R6 = frame6, O7 = frame7;
const breaths = []; for (let k = 0; k < 5; k++) breaths.push(['space', E5(6 + k * 9), E5(Math.min(46, 10 + k * 9))]);
export const PARTS8N = {
  'laying-out': { f: [161, 1164], hold: [['space', 161, 281], ['space', 397, 517], ['space', 613, 733], ['space', 765, 885], ['down', 981, 1055], ['up', 1055, 1092], ['down', 1092, 1129], ['up', 1129, 1165]], tap: [] },
  herring: { f: [1165, 1589], hold: [['right', H(1), H(6)], ['left', H(9), H(13)]], tap: [['up', H(7)], ['down', H(8)]] },
  'mooring-noor': { f: [1590, 2182], hold: [['left', N(4), N(7)], ['space', N(7), N(8)], ['right', N(13), N(15)], ['down', N(15), N(18)], ['right', N(19), N(20)], ['down', N(20), N(24)]], tap: [['up', N(1)], ['space', N(2)], ['right', N(3)], ['space', N(16)], ['right', N(17)], ['up', N(18)], ['space', N(21)], ['right', N(22)], ['up', N(24)]] },
  'mooring-piet': { f: [2183, 2561], hold: [['down', P(1), P(3)], ['space', P(4), P(5)], ['down', P(5), P(6)], ['right', P(7), P(13)], ['right', P(15), P(17)]], tap: [['up', P(3)], ['up', P(6)], ['up', P(10)], ['down', P(11)], ['up', P(13)], ['space', P(14)]] },
  ebb: { f: [2562, 2932], hold: [...breaths, ...[['left', 1, 4], ['right', 4, 6], ['left', 10, 15], ['left', 19, 21], ['down', 21, 24], ['right', 24, 31], ['left', 33, 37]].map(([k, a, b]) => [k, E5(a), E5(b)])], tap: [['up', E5(12)], ['up', E5(36)]] },
  reeds: { f: [2933, 3247], hold: [['space', R6(1), R6(3)], ['space', R6(4), R6(23)], ['space', R6(24), R6(25)], ['space', R6(26), 3248], ...[['left', 1, 3], ['up', 3, 5], ['right', 5, 7], ['up', 7, 9], ['down', 9, 11], ['up', 11, 13], ['right', 16, 19], ['up', 19, 21], ['down', 27, 28], ['up', 28, 30], ['up', 30, 36]].map(([k, a, b]) => [k, R6(a), b > 35 ? 3248 : R6(b)])], tap: [] },
  holding: { f: [3248, 3611], hold: [['left', 1, 2], ['right', 2, 5], ['up', 5, 6], ['space', 6, 15], ['down', 15, 16], ['space', 16, 21], ['down', 21, 26], ['space', 26, 31], ['down', 7, 11], ['left', 11, 13], ['right', 13, 14], ['up', 14, 15]].map(([k, a, b]) => [k, O7(a), O7(b)]), tap: [] },
};
export const keysAt = (D, f) => KEYS.filter(k => D.hold.some(([q, a, b]) => q === k && f >= a && f < b));
const starts = D => [...new Set(D.hold.map(h => Math.round(h[1])))].sort((a, b) => a - b);

// ---- who is in it. [name, metres from the middle, depth, { late, small: only marked, own, stand }] ----
const six = (o = {}, xs = [-2.1, -1.25, -.4, .5, 1.3, 2.1], zs = [.75, 1.15, .6, 1.2, .7, 1.1]) => PORTERS8.map((n, i) => [n, xs[i], zs[i], o]), rest = (lead, o = {}) => SEVEN8.filter(n => n !== lead).map((n, i) => [n, [-2.2, -1.45, -.75, .8, 1.5, 2.15][i], [.9, .6, 1.1, .6, 1.0, .75][i], o]);
const ropes = n => ({ rope: n });
export const FORMS = {
  'laying-out-restored': { cast: [['Ambrose', 0, MID, {}], ...rest('Ambrose', { small: .62 })], pairs: 8 }, 'laying-out-left': { cast: [], light: [[0, MID, 2.1]], pairs: 8 }, 'laying-out-remade': { cast: SEVEN8.map((n, i) => [n, -2.2 + i * .73, 1.5 + i % 2 * .12, { up: 1, late: i * .34 }]), pass: 1 },
  'herring-restored': { cast: [['Casimir', 0, MID, {}], ...six({ small: .35 })] }, 'herring-left': { cast: [], lights: 7, beside: 'Casimir' }, 'herring-remade': { cast: [['Casimir', 0, MID, { small: .5 }], ...six({ small: .5 })] },
  'mooring-noor-restored': { cast: [['Noor', 0, MID, {}], ['@', 1.25, MID - .35, { stand: 1, arm: 1, face: Math.PI }]] }, 'mooring-noor-left': { cast: [['Oskar', .3, MID, { stand: 1, arm: 1, face: Math.PI }]], light: [[-.5, MID, 1.5]], beside: 'Noor' }, 'mooring-noor-remade': { cast: [['Noor', 0, MID, {}]], ...ropes('Noor') },
  'mooring-piet-restored': { cast: [['Piet', 0, MID, {}], ['Noor?', 1.5, MID - .4, { stand: 1, arm: 1, face: Math.PI }]], keeps: 1 }, 'mooring-piet-left': { cast: [], light: [[0, MID, 1.9]] }, 'mooring-piet-remade': { cast: [['Piet', 0, MID, {}]], keeps: 1, ...ropes('Piet') },
  'ebb-restored': { cast: [['Sunniva', 0, MID, {}], ...six({ stand: 1, face: -1.57 })] }, 'ebb-left': { cast: six({ stand: 1, face: -1.57 }), light: [[0, MID, 1.8]], beside: 'Sunniva' }, 'ebb-remade': { cast: [['Sunniva', -.55, MID - .3, { stand: 1, back: 1, face: .2 }]], on: 1 },
  'reeds-restored': { cast: [['Hedda', 0, MID, {}]], keeps: 1, chair: [-1.1, MID - .5] }, 'reeds-left': { cast: [['Hedda', 0, MID, { stand: 1, face: 1.2, away: 1 }]], chair: [-1.1, MID - .5], light: [[0, MID, 1.5]] }, 'reeds-remade': { chair: [0, MID - .06], cast: [['Hedda', 0, MID, { sit: 1 }], ...six({ late: .5, small: .4 }, [-2.3, -1.6, -.9, .45, .95, 1.45])] /* they travel to the right in it */ },
  'holding-restored': { cast: SEVEN8.map((n, i) => [n, .75 + [-1.8, 1.8, -1.15, 1.15, -.9, .9, 0][i], [.75, .8, 2.1, 2.15, .6, .65, .55][i], {}]), light: [[.75, 2.1, .8]], settle: 1 }, 'holding-left': { cast: [['Emeric', 2.0, .5, { stand: 1, face: 2.6, away: 1 }]], light: [[0, MID, 1.7]] }, 'holding-remade': { cast: SEVEN8.map((n, i) => [n, .75 + [-1.8, 1.8, -1.15, 1.15, -.9, .9, 0][i], [.75, .8, 2.1, 2.15, .6, .65, .55][i], {}]), turns: 1, settle: 1 },
};
// the seven are still on the floor after the Holding, and the lamp is green: she walks on among them, and the picture goes with her and no longer with the evening
export const down8 = w => { const S = w.night8; return !!(S?.done && S.F.settle && !S.loose && (w.again ? w.solo8 : w.shown?.cue === 'green')); };
const PART = id => id.replace(/-(restored|left|remade)$/, '');

// a place in which the whole of a stretch is danced round x and z, however far it goes
const reach = {};
export function centred(w, f0, f1, x, z, o = {}) { const key = f0 + '/' + f1, R = reach[key] ||= (() => { const T = new Float32Array(w.m.n * 3), L = { x: [1e9, -1e9], z: [1e9, -1e9] }; for (let f = f0; f <= f1; f += 6) { const s = pose7(w, f, { x: 0, z: 0, ref: f0 }, T); for (const k of 'xz') { L[k][0] = Math.min(L[k][0], s[k]); L[k][1] = Math.max(L[k][1], s[k]); } } return L; })(), K = o.scale || 1; return { ref: f0, turn: 0, scale: 1, ...o, x: x - (R.x[0] + R.x[1]) / 2 * K, z: z - (R.z[0] + R.z[1]) / 2 * K }; }

export const ARM8 = { l: null, r: { p: [.52, 1.24, .02], dir: [1, -.1, 0], palm: [0, 1, 0], curl: .25 } }, FOLD8 = { l: { p: [.27, 1.12, -.1], dir: [.3, 0, 1], palm: [-1, 0, 0], curl: .5 }, r: { p: [.29, 1.1, .03], dir: [.3, 0, -1], palm: [-1, 0, 0], curl: .5 } }, BACK8 = { l: { p: [.42, 1.2, -.12], dir: [1, .2, 0], palm: [1, 0, 0], curl: .05 }, r: { p: [.42, 1.2, .12], dir: [1, .2, 0], palm: [1, 0, 0], curl: .05 } }, AWAY8 = { l: { p: [-.14, .98, -.1], dir: [0, -1, 0], palm: [1, 0, 0], curl: .4 }, r: { p: [-.14, .98, .1], dir: [0, -1, 0], palm: [1, 0, 0], curl: .4 } };
export function begin8(w, id) {
  const F = FORMS[id], part = PART(id), D = PARTS8N[part]; if (!F) return null; end8(w); w.shown.free8 = 0; const Xs = w.shown, S = w.night8 = { id, part, F, D, t: 0, f: D.f[0], ready: 0, done: 0, wait: 0, led: 0, after: 0, loose: 0, cast: [], lit: 0 }; w.sound.memory(.1);
  for (let [n, dx, z, o] of F.cast) { if (n === '@') n = Xs.f8?.['mooring-piet'] === 'leave' ? 'Oskar' : 'Piet'; if (n === 'Noor?') { if (Xs.f8?.['mooring-noor'] === 'leave') { S.side = 'Noor'; continue; } /* she stays next to Berit, and her hand goes out from there */ n = 'Noor'; } const Q = w.people[n]; if (!Q) continue; const scale = Q.b.scale || 1, x = X8 + dx; let place = null, s; if (!o.stand && !o.sit) { place = o.up ? standing8(w, x, z, { much: 1, face: 0, scale }) : centred(w, ...D.f, x, z, { scale, small: o.small || 0, cheek: part === 'holding' ? CHEEKS7[n] : null }); if (F.settle) { const e = begins7(w, D.f[1], place); place.x += x - e.x; place.z += z - e.z; } s = begins7(w, D.f[0], place); if (id === 'reeds-restored') { const own = place.own, I = w.m.i; place.own = (w, q, f) => { own?.(w, q, f); const k = S.done ? smooth(.2, 1.4, S.after) * (1 - smooth(0, .3, S.loose)) : 0, [a, c] = k ? tremble(w.t, 2.4) : [0, 0]; if (k) for (const n of ['Wrist', 'Hand', 'Thumb', 'Index', 'Pinky']) { const i = I['l' + n] * 3, m = n === 'Wrist' ? .7 : 1.3; q[i] += a * 9 * k * m; q[i + 1] += c * 7 * k * m; } }; } /* the left hand stays up when it is over, and isn't quite still */ } else s = { x, z, face: o.face ?? 0 }; S.cast.push({ n, o, place, s, late: (o.late ?? 0) + (LATE8[n] || 0) }); }
  if (F.beside) S.side = F.beside; const on = new Set([...S.cast.map(c => c.n), S.side].filter(Boolean)); for (const [n, Q] of Object.entries(w.people)) if (!on.has(n) && !Q.gone && (SEVEN8.includes(n) || PORTERS8.includes(n))) leaves(w, n);
  for (const c of S.cast) { const Q = w.people[c.n]; if (Q.gone) { Q.gone = 0; Q.b.place(OFF - 2.4, clamp(c.s.z - .3, .4, 2.4), Math.PI); } Q.b.hands = { l: null, r: null }; w.goes5(c.n, { ...c.s, v: 2.3, then: () => { c.here = 1; } }); }
  if (S.side) { const Q = w.people[S.side], A = w.set.at.wing; if (Q.gone) { Q.gone = 0; Q.b.place(.7, 1.6, 0); } w.goes5(S.side, { x: A.x + .5, z: A.z - .8, face: .3, v: 1.5 }); } return S;
}
// where somebody lies at the end of the Holding, for who isn't lying there already
function lies8(w, n) { const c = w.night8?.F.settle && w.night8.cast.find(c => c.n === n); if (c) return c.place; const D = PARTS8N.holding, [, dx, z] = FORMS['holding-restored'].cast.find(c => c[0] === n), x = X8 + dx, place = centred(w, ...D.f, x, z, { scale: w.people[n].b.scale || 1, cheek: CHEEKS7[n] }), e = begins7(w, D.f[1], place); place.x += x - e.x; place.z += z - e.z; return place; }
export function resume8(w, id, t = 1e9) {
  const free = w.shown?.free8, S = begin8(w, id); if (!S) return null; const len = (S.D.f[1] - S.D.f[0]) / 30; for (const c of S.cast) { const b = w.people[c.n].b; w.goes5(c.n, null); b.place(c.s.x, c.s.z, c.s.face); b.face = c.s.face; b.clip5Cut = true; c.here = 1; } if (S.side) { const A = w.set.at.wing, b = w.people[S.side].b; w.goes5(S.side, null); b.place(A.x + .5, A.z - .8, .3); }
  S.lit = S.ready = 1; S.led = START; S.t = Math.min(t, len); S.f = S.D.f[0] + S.t * 30; S.c = Math.floor(S.t / .4); if (S.t >= len) { S.f = S.D.f[1]; S.done = w.t - 2; S.after = 9; if (w.shown) w.shown.on8 = id; if (S.F.keeps && free) { S.loose = 9; w.shown.free8 = 1; } if (!S.F.settle && !(S.F.keeps && !free)) for (const c of S.cast) if (c.place) { const e = begins7(w, S.f, c.place), b = w.people[c.n].b, a = Math.cos(e.face) < 0 ? Math.PI : 0; b.place(e.x, e.z, a); b.face = a; } } else S.hold = 1.6; /* a moment to find the keys in, before it goes on */ return S;
}
function leaves(w, n) { const Q = w.people[n]; Q.b.clip5 = null; Q.b.hands = { l: null, r: null }; const back = Q.b.x < 5; w.after_(.5, () => { if (Q.gone || w.night8?.cast.some(c => c.n === n) || w.night8?.side === n) return; w.goes5(n, { x: back ? .6 : OFF, z: back ? 1.4 : .55 + n.length % 3 * .25, v: 2.1, through: 1, then: () => { Q.gone = 1; } }); }); }
/* "Watch it again" has no round to bring her on in the remade Ebb: there she is put on the stage, and goes by the clock of the part */
export function onstage8(w, S) { S.me = centred(w, ...S.D.f, X8 + .1, MID); const s = begins7(w, S.D.f[0], S.me); w.b.place(s.x, s.z, s.face); w.b.face = s.face; }
export function free8(w) { const S = w.night8; if (S?.done && S.F.keeps && !S.loose) { S.loose = 1e-6; w.shown.free8 = 1; } }
export function end8(w) { const S = w.night8; if (w.shown) w.shown.on8 = null; if (!S) return; if (S.me && w.b.clip5?.own === S) w.b.clip5 = null; for (const c of S.cast) { const b = w.people[c.n]?.b; if (b?.clip5?.own === S) b.clip5 = null; if (b) Object.assign(b, { hands: { l: null, r: null } }), b.want.chair = 0; } w.night8 = null; }

export function night8On(w, dt) {
  const S = w.night8; if (!S || w.set.id !== 'weighhouse-wings') return; const { F, D } = S, B = w.bout;
  if (!S.ready) { S.wait += dt; S.lit = clamp(S.lit + dt); if (F.on && !B?.on8 && !S.me) return; if (S.cast.every(c => c.here && !w.people[c.n].b.up7) || S.wait > 9) { if (F.rope === 'Piet' && (S.slack = (S.slack || 0) + dt) < 1.7) return; /* the rope goes slack, and he counts two */ S.ready = 1; } else return; for (const c of S.cast) if (!c.here) { w.goes5(c.n, null); w.people[c.n].b.place(c.s.x, c.s.z, c.s.face); } }
  S.lit = clamp(S.lit + dt); if (S.done) S.after += dt; if (S.loose) S.loose += dt; if (S.led < START) S.led += dt; else if (!S.done && !(S.hold > 0 && (S.hold -= dt) > 0)) { S.t += dt; S.f = D.f[0] + S.t * 30; if (S.f >= D.f[1]) { S.f = D.f[1]; S.done = w.t; w.shown.on8 = S.id; /* they stay where they are until the next part, in a saved game too */ } const c = Math.floor(S.t / .4); if (c !== S.c) { S.c = c; if (c % 2 === 0) sound8(w, 'step'); } }
  if (S.me) w.b.clip5 = { f: S.f, place: S.me, own: S, loud: S.led < START ? 0 : .35, rest: !!S.done };
  for (const c of S.cast) { const b = w.people[c.n].b, o = c.o; if (o.sit) { if (w.walks5?.[c.n]) continue; const t = S.t, up = smooth(1, 2.2, t) * (1 - .25 * smooth(.2, 1, Math.sin(t * 1.9)) * smooth(2.6, 3, t)), sh = smooth(6.5, 9.5, t); b.seatY = .46; b.want.chair = 1; b.face = 1.2; b.look = { x: X8, y: 1.9, z: 5 }; b.hands = { l: { p: [.24 - .06 * up, lerp(.62, 1.5, up), -.24 - .05 * Math.sin(t * 1.3) * up], dir: [.2 + Math.sin(t * 23) * .06 * sh, 1, Math.sin(t * 19) * .07 * sh], palm: [1, 0, 0], curl: .35 - .2 * up }, r: { p: [.3, .6, .12], dir: [1, 0, 0], palm: [0, -1, 0], curl: .3 } }; continue; } if (o.stand) { if (!w.walks5?.[c.n]) { b.face = o.face ?? 0; if (o.back && (B?.on8 || S.me)) { b.x = w.b.x - .5; b.z = w.b.z - .12; b.face = 0; } b.hands = (o.arm || o.back) && (F.keeps && !w.again ? S.loose : S.after) > .3 ? { l: null, r: null } /* there is nobody left to hold */ : o.arm ? ARM8 : o.back ? BACK8 : o.away ? AWAY8 : { l: null, r: null }; b.look = o.face === -1.57 ? null : { x: X8, y: .8, z: MID }; } continue; } if (w.walks5?.[c.n]) continue; /* the part was skipped while they were still coming on */ const late = S.led + S.t - c.late, f = clamp(S.f + Math.min(S.after, .5) * 30 - c.late * 30, D.f[0], D.f[1]), let_ = S.done && (F.settle || F.keeps ? w.again && !w.stay8 ? S.after - 1 : S.loose || -1 : S.after - Math.min(c.late, .5)) || 0; b.clip5 = { f, place: c.place, own: S, loud: o.small || o.up || late < START ? 0 : .35, stands: late < 0, rest: let_ > 0 }; b.head7 = F.turns && c.n === 'Emeric' && S.done ? { k: smooth(0, .8, w.t - S.done) * (1 - smooth(0, 1, let_)), to: UPTO7 } : null; }
  if (S.side && !w.walks5?.[S.side]) { const b = w.people[S.side].b; b.face = .3; b.hands = S.side === 'Casimir' ? FOLD8 : S.part === 'mooring-piet' && S.done && !S.loose ? { l: null, r: { ...ARM8.r, p: [.48, 1.46, .02] } } /* over Odile's head, not into it */ : { l: null, r: null }; b.look = { x: X8, y: .6, z: MID }; }
}

// ---- what is there besides people: lights, the pairs of shoes, a rope, a chair ----
export function night8Draw(w, front, g, V) {
  const S = w.night8; if (!S) return; const { F } = S, k = smooth(0, 1, S.lit) * (S.done && !F.light ? 1 : 1);
  if (!(down8(w) && (w.solo8 || w.rest8 || w.bout?.id === 'inward-night'))) for (const [dx, z, r] of F.light || []) front.push([-5, () => spotLight(w, g, V, X8 + dx, z, k, r)]);
  if (F.lights) front.push([-5, () => { for (let i = 0; i < F.lights; i++) { const q = clamp((S.f - S.D.f[0]) / (S.D.f[1] - S.D.f[0])), sway = Math.sin(q * 13 * Math.PI / 2 + i * .12) * .75 * smooth(0, .08, q) * (1 - smooth(.93, 1, q)); spotLight(w, g, V, X8 - 2.2 + i * .74 + sway, 1 + i % 2 * .9, k, .42); } }]);
  const pair = (x, z, d = 1, y = 0) => front.push([z + (y ? .2 : 0), () => w.shoePair(g, w.at(z), x, y, z, d, .9)]);
  if (F.pairs) for (let i = 0; i < 8; i++) pair(X8 - 2.2 + i * .62, 2.72 + i % 2 * .1, i === 7 ? -1 : 1);
  if (F.pass) { const t = S.t * .55; for (let j = 0; j < 8; j++) { const u = t - j * 1.5; if (u > 6.4) pair(X8 + 2.4, 1.9 + j % 4 * .22, 1); else if (u < 0) { if (u > -1.5) pair(X8 - 2.3, 1.75, 1, .78); } else { const e = Math.floor(u), q = u - e; pair(X8 - 2.05 + (e + smooth(.3, 1, q)) * .73, 1.78, 1, .78 + Math.sin(smooth(.3, 1, q) * Math.PI) * .1); } } }
  if (F.chair) { const [dx, z] = F.chair; front.push([z, () => chair(w, g, X8 + dx, z)]); }
  if (F.rope) front.push([MID - .6, () => { /* from the radiator to the hand that has it. Noor lets go of hers in the middle. Piet's goes slack before he does anything: it falls while he stands there, and he counts two, and goes. let8: where it was let go of, and there the end of it stays */
    const b = w.people[F.rope]?.b; if (!b) return; const q = (S.f - S.D.f[0]) / (S.D.f[1] - S.D.f[0]), k = F.rope === 'Piet' ? S.ready ? 1 : smooth(.1, .6, S.slack || 0) : smooth(.5, .53, q), W = w.at(.1), a = [W.x((1250 - 79) / 165), W.y(.35, .1)], h = k && S.let8 || b.joint('rHand'); S.let8 = k ? h.slice() : null; const A = w.at(h[2]), m = [A.x(h[0]), A.y(h[1], h[2])], end = [m[0], A.y(0, h[2])];
    if (!k) { line(g, [a, [(a[0] + m[0]) / 2, Math.max(a[1], m[1]) + 14], m], { w: 3.2, color: '#d8c79b', seed: 21 }); return; } const fall = (u, p) => [lerp(lerp(a[0], m[0], u), p[0], k), lerp(lerp(a[1], m[1], u), p[1], k)]; line(g, [a, fall(.08, [a[0] + 10, W.y(0, .4)]), fall(.5, [(a[0] + end[0]) / 2, w.at(.8).y(0, .8)]), fall(1, end)], { w: 3.2, color: '#d8c79b', seed: 21 });
  }]);
}
export function chair(w, g, x, z, y = .46, d = 1) { const Z = w.at(z), p = (a, b) => [Z.x(x + a * d), Z.y(b, z)], L = (q, o = {}) => line(g, q, { w: 3.6, color: '#3e2816', seed: 5, ...o }); L([p(-.2, y * 2), p(-.19, 0)]); L([p(.2, y), p(.21, 0)]); L([p(-.2, y), p(.21, y)], { w: 6, color: '#6d4a2c' }); L([p(-.2, y * 1.95), p(-.19, y * 1.55)], { w: 5 }); }

// ---- her hands ----
export class Night8 {
  constructor(w, id, data, o) {
    Object.assign(this, { w, id, data, o, state: 'place', over: null, auto: null, started: true, holding: false, seq: [], prints: [], pairs: [], changes: [], offs: 0, stage: 0, taught: 0, memory: .1, paint: 0, virtual: {}, idle: 0, told: {}, bad: 0, good: 0, lost: 0, misses: 0, by: 0, still: 0, moving: 0, hf: null, ever: 0 });
    this.S = w.night8; this.D = this.S?.D || PARTS8N[id.replace(/^night-/, '')]; this.on = !!this.S?.F.on; const A = w.set.at.wing; w.touching = null; w.b.release();
    this.place = this.on ? centred(w, ...this.D.f, X8 + .1, MID) : standing8(w, A.x, A.z, { much: .6, face: A.face }); const s = begins7(w, this.D.f[0], this.place); this.stand = this.startAt = { x: s.x, z: s.z, face: s.face };
  }
  now() { return null; } down() {} up() {} floor() {}
  owns() { return this.state !== 'place'; } get running() { return this.state === 'run'; }
  held(k) { return TUNE.pressMode ? !!this.virtual[k] : !!HELD[k]; }
  key(k, on) { if (this.over) return; if (on) this.idle = 0; if (TUNE.pressMode && on) { const want = this.f == null ? [] : keysAt(this.D, this.f + 8); if (this.virtual[k]) this.virtual[k] = false; else { for (const q of KEYS) if (!want.includes(q)) this.virtual[q] = false; this.virtual[k] = true; } } if (on) { this.ever = 1; (this.taps ||= []).push([k, this.f]); } }
  get on8() { return this.on && this.state !== 'place'; }
  say(k) { if (!this.told[k]) { this.told[k] = 1; this.w.remark('night', k); } }
  // are these the keys of this moment? A little early and a little late are both right, and a tap may be there or not
  right(f) { const H = KEYS.filter(k => this.held(k)), near = this.D.tap.filter(([, a]) => Math.abs(a - f) < 15).map(t => t[0]); for (const d of [0, -6, 7, -12, 12]) { const K = keysAt(this.D, f + d); if (K.every(k => H.includes(k)) && H.every(k => K.includes(k) || near.includes(k))) return true; } return false; }
  update(dt) {
    const w = this.w, b = w.b, S = this.S; if (this.over) { this.show(); return; } this.idle += dt; const f = this.f = S?.f ?? this.D.f[1];
    if (this.state === 'place') { const P = this.stand, dir = w.keys.left || w.keys.right; this.near = Math.abs(P.x - b.x) < .6; if (!this.near || dir) this.walk = null; else if (!b.up7 && step5(w, b, this.walk ||= { ...P, v: 1.1 }, dt) && at5(b, P)) this.state = 'run'; }
    if (S?.ready && !S.done) {
      const H = KEYS.some(k => this.held(k)), ok = this.right(f), want = keysAt(this.D, f); if (this.by) { this.moving = this.held('space') ? 1 : 0; if (!this.held('space')) { this.rest = (this.rest || 0) + dt; if (this.rest > .5) { this.by = 0; this.lost = 1; } } else this.rest = 0; }
      else if (this.lost) { this.moving = 0; this.good = ok && H ? this.good + dt : 0; this.still = this.held('space') ? this.still + dt : 0; if (this.good > .14) { this.lost = 0; this.bad = 0; this.cue = null; } else if (this.still > .8) { this.by = 1; this.cue = null; } else { const n = starts(this.D).find(a => a > f - 10); this.cue = n != null && n - f < 26 ? keysAt(this.D, n + 2) : null; } }
      else { this.moving = ok ? 1 : 0; this.bad = ok ? 0 : this.bad + dt; if (this.bad > .8) { this.lost = 1; this.misses++; this.still = 0; if (this.ever) this.say(this.misses > 2 ? 'help' : this.misses > 1 ? 'off2' : 'off1'); } if (!this.ever && !want.length) this.moving = 0; }
      if (this.idle > 9 && !this.ever) this.say('off3');
    } else this.moving = 0;
    if (S?.done && w.t - S.done > .6) this.finish(); this.show(dt);
  }
  show(dt = 0) { const w = this.w, b = w.b; if (this.state === 'place' || this.f == null) return; if (this.hf == null) this.hf = this.D.f[0]; if (this.moving) this.hf += clamp((this.f - this.hf) * (1 - Math.exp(-7 * dt)), -60 * dt * 4, 90 * dt); if (this.moving && this.f - this.hf > 110) this.hf = this.f; const S = this.S; b.clip5 = { f: this.hf, place: this.place, own: this, loud: 0, stands: !!S && !S.ready, rest: !S || !!S.done }; if (b.clip5.stands) b.face = this.stand.face; }
  finish() { if (this.over) return; this.over = 'done'; const w = this.w, go = () => { this.done = w.t; this.o.finish(null); }; w.keys.left = w.keys.right = false; if (!this.on || this.auto && this.state === 'place') return afterRest(w, .5, go); afterRest(w, .9, () => w.cut(() => { const A = w.set.at.wing; w.b.clip5 = null; w.b.clip5Cut = true; w.b.place(A.x, A.z, A.face); w.b.face = A.face; w.cam = w.camAt(); go(); }, .5)); }
  mark() { if (this.over) return; this.auto = 1; const S = this.S; if (S) { S.ready = 1; S.t = (S.D.f[1] - S.D.f[0]) / 30; S.f = S.D.f[1]; S.done = this.w.t - 1; if (this.w.shown) this.w.shown.on8 = S.id; } this.finish(); }
  leave() { this.over = 'left'; this.o.finish(null); } kept() { const S = this.S; return { over: !!this.over || !!S?.done, t: S?.ready ? Math.round(S.t * 10) / 10 : 0, by: this.by }; }
  // opened again: the part goes on from where it was, with her in her place, and her hands come in at the next phrase, as they do when they have been lost
  take({ over, t, by }) {
    const w = this.w; if (!over && !t) return; if (this.S) this.S = resume8(w, this.S.id, over ? 1e9 : Math.max(0, t - 1)); this.state = 'run'; const P = this.stand; w.b.place(P.x, P.z, P.face); w.b.face = P.face; w.b.clip5Cut = true; this.f = this.hf = this.S?.f ?? this.D.f[1]; this.ever = 1; if (over) { this.auto = 1; this.finish(); return; } this.by = by && this.S ? 1 : 0; this.lost = this.by ? 0 : 1;
  }
  view() { return null; }
  strip8() { const P = TUNE.pressMode ? 'Press' : 'Hold', n = K => K.map(k => NAME[k]).join(' and '); return { on: false, say: this.over || this.auto ? '' : this.state === 'place' ? this.near ? '' : this.on ? 'Walk on with → when you like.' : 'Stand where you always stood.' : this.by ? '' : this.cue?.length ? `Come in with ${n(this.cue)}.` : this.lost && this.misses > 1 ? `${P} space, and your hands do it.` : '' }; }
}

// ---- the Flood: the last of each part, backwards, from the Holding to Laying Out, each begun before the last is done. Where a part was left empty only the light goes over ----
const ORDER = [['holding', 'Emeric', 'Porter1'], ['reeds', 'Hedda', 'Porter2'], ['ebb', 'Sunniva', 'Porter3'], ['mooring-piet', 'Piet', null], ['mooring-noor', 'Noor', null], ['herring', 'Casimir', 'Mags'], ['laying-out', 'Ambrose', 'Wen']], EACH = 3.5, LONG = 4.7, BACK = 132;
// Who isn't dancing stands in one line along the back, each with room on both sides, near where they are going to dance. They come forward for their own part and go back to the line after it
const LINE = ['Ambrose', 'Wen', 'Casimir', 'Mags', 'Noor', 'Oskar', 'Piet', 'Sunniva', 'Porter3', 'Hedda', 'Porter2', 'Emeric', 'Porter1'], FORTH = 2.3;
export const waiting8 = w => { const L = LINE.filter(n => w.people?.[n] && !ORDER.some(([part, a, b]) => w.shown.f8?.[part] === 'leave' && (a === n || b === n))), n = L.length; return Object.fromEntries(L.map((q, i) => [q, { x: 5.75 + (i + .5) * 6.5 / n, z: .34 + i % 2 * .16, face: 1.3 }])); };
export const flood8 = {
  len: EACH * 6 + LONG + 1.4,
  init(w, from = 0) {
    const lain = w.shown.f8?.holding === 'leave' || from > LONG + 1 ? null : lies8(w, 'Emeric'); end8(w); const S = w.flood8 = { t: from, line: waiting8(w), L: ORDER.map(([part, n, m], i) => { const D = PARTS8N[part], left = w.shown.f8?.[part] === 'leave', f1 = part === 'laying-out' ? 980 : D.f[1], f0 = f1 - BACK, x = 11.4 - i * .93; return { part, left, x, a: i * EACH, f0, f1, who: left ? [] : [[n, 1.5 + i % 2 * .35, 0], ...(m ? [[m, .8, .25]] : [])].map(([n, z, late]) => ({ n, late, place: part === 'holding' && n === 'Emeric' && lain || centred(w, f0, f1, x + (late ? .45 : 0), z, { scale: w.people[n].b.scale, small: late ? .45 : 0, cheek: part === 'holding' ? CHEEKS7[n] : null }) })) }; }) };
    for (const l of S.L) for (const c of l.who) { c.s = begins7(w, l.f1, c.place); if (c.place !== lain) continue; const Q = w.people[c.n]; c.lain = 1; l.x = c.s.x; l.z = 1.1; w.goes5(c.n, null); if (Q.gone) { Q.gone = 0; Q.b.place(c.s.x, c.s.z, c.s.face); Q.b.clip5Cut = true; } Q.b.clip5 = { f: l.f1, place: lain, own: S, loud: 0 }; } /* he is still down from the Holding, and his part of the Flood begins there */
    for (const Q of Object.values(w.people)) if (SEVEN8.includes(Q.name) || PORTERS8.includes(Q.name)) { if (lain && Q.name === 'Emeric') continue; const P = S.line[Q.name]; w.goes5(Q.name, null); Q.b.clip5 = null; if (!P) { if (!Q.gone) leaves(w, Q.name); continue; } if (Q.gone) Q.gone = 0, Q.b.place(12.9, .6, Math.PI); if (from) { Q.b.place(P.x, P.z, P.face); Q.b.face = P.face; } else w.goes5(Q.name, { ...P, v: 2.2 }); } return S;
  },
  frame(w, dt) { const S = w.flood8, F = w.finale; if (!S) return; if (F?.kind !== 'watched8') return; S.t = F.t; F.t = Math.min(F.len, F.t + dt); w.shown.flooded = Math.floor(F.t);
    for (const l of S.L) for (const c of l.who) { const b = w.people[c.n].b, t = S.t - 1 - l.a - c.late, u = clamp(t / LONG), P = S.line[c.n]; if (t < -FORTH) continue; if (t < 0) { if (c.lain || c.out && t > -START && !w.walks5?.[c.n]) { b.clip5 = { f: l.f1, place: c.place, own: S, loud: 0 }; continue; } /* there, and into what the part ends with */ if (!c.out) { c.out = 1; w.goes5(c.n, { x: c.s.x, z: c.s.z, face: c.s.face, v: 2 }); } continue; } if (u < 1) { w.goes5(c.n, null); b.clip5 = { f: lerp(l.f1, l.f0, u), place: c.place, own: S, loud: .25 }; continue; } if (!c.home) { b.clip5 = null; if ((c.end ??= S.t) < S.t - .3 && !b.up7) { c.home = 1; w.goes5(c.n, { ...P, v: 1.5 }); } } }
    if (F.t >= F.len) { w.finale = null; w.flood8 = null; w.shown.flooded = 99; for (const l of S.L) for (const c of l.who) { const b = w.people[c.n].b; if (b.clip5?.own === S) b.clip5 = null; if (!c.home) w.after_(.4, () => { if (w.shown.flooded === 99 && !w.shown.pairs) w.goes5(c.n, { ...S.line[c.n], v: 1.5 }); }); } } },
  draw(w, front, g, V) { const S = w.flood8; if (!S) return; for (const l of S.L) { const u = clamp((S.t - 1 - l.a) / LONG); if (u <= 0 || u >= 1) continue; const k = smooth(0, .15, u) * (1 - smooth(.85, 1, u)) * (l.left ? 1 : .55); front.push([-5, () => spotLight(w, g, V, l.x + (l.left ? lerp(.9, -.9, u) : 0), l.z || 1.7, k, l.left ? .8 : 1.1)]); } },
};
void sitting8; void FIRST8; void WINGS;
