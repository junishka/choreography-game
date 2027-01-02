// What is watched in chapter seven, as chapter five does it: everybody walks to where it begins, in sight, and then it begins.
// They stand where it begins, and in the last second before the first count they go into its first shape (S.led). What they end in is held for as long as the page speaks of it, and then they come to rest: rises() in chapter7.js, and lets7() here for the seven
//   holding-short      Emeric, in his coat and boots, the first ten pulses: and he stays in the bow until she says that she has got it
//   holding-place      Emeric on the stage, all of it, from beside her curtain. He stays folded on the floor through the whole of the next page
//   holding-restored   seven people, and three more fives in which nobody looks up
//   holding-left       a light on bare boards, and Emeric on Pell's stool with his arms
//   holding-remade     seven people. The bow slower, one more five at the end, and on its last pulse he turns his head to her
// What he is left in when a dance is over is kept in w.shown.held7 { f, x, z, scale } and is put on him again when a saved game is opened: held7() in chapter7.js
import { clamp, smooth } from './draw.js';
import { frame7, begins7, SUNG7, CHEEKS7, UPTO7 } from './chapter7-clip.js';
import { fits7 } from './chapter7-phrase.js';
import { step5, at5 } from './chapter5-move.js';
import { sound7 } from './chapter7-air.js';
import { WALL7, wall7 } from './chapter7-six.js';
import { START, afterRest, atRest } from './rest.js';

const five = (w, p, last, soft = .8) => { const n = Math.floor(p + 1e-6), S = w.watch7; if (S.music || S.led < START || n === S.n || n > last) return; S.n = n; sound7(w, 'drop', { first: (n - 1) % 5 === 0, soft }); };
const solo = (w, x, z) => ({ x, z, ref: 3248, turn: 0, scale: w.people.Emeric.b.scale, cheek: CHEEKS7.Emeric });
const wing = w => ({ x: w.set.at.wing.x, z: w.set.at.wing.z, face: .25 });
const lift = p => p < 16.5 ? 0 : Math.exp(-(((p - 1) % 5) * 1.3)) * smooth(0, .3, (p - 1) % 5); /* on each new five a back lifts a little, and settles */
function seven(w, S) { S.place = solo(w, w.set.seven.emeric[0], w.set.seven.emeric[1]); S.on = { Emeric: begins7(w, 3248, S.place), Berit: wing(w) }; S.six = w.porters7(w.set.seven.six); Object.assign(S.on, S.six.begins()); }
export const WATCHED7 = {
  'holding-short': { len: 9.2 * SUNG7 + .5, held: 3357,
    init(w, S) { const D = w.set.dance, B = w.set.beside; S.place = solo(w, D.x + B.x, D.z + B.z); S.on = { Emeric: begins7(w, 3248, S.place) }; },
    frame(w, S) { const b = w.people.Emeric.b, p = Math.min(10, 1 + S.t / SUNG7); five(w, p, 9); b.clip5 = { f: Math.min(3357, frame7(p)), place: S.place, loud: p < 9.9 ? .5 : 0, ...S.worn() }; w.b.look = { x: b.x, y: 1, z: b.z }; } },
  'holding-place': { len: 30 * SUNG7 + .6, held: 3611, wing: 1,
    init(w, S) { S.place = solo(w, w.set.seven.emeric[0], w.set.seven.emeric[1]); S.on = { Emeric: begins7(w, 3248, S.place), Berit: wing(w) }; },
    frame(w, S) { const p = Math.min(31, 1 + S.t / SUNG7); five(w, p, 30, .6); w.people.Emeric.b.clip5 = { f: frame7(p), place: S.place, loud: p < 17 && S.led >= START ? .5 : 0, ...S.worn() }; } },
  'holding-restored': { len: 45 * SUNG7, cue: 'holding-certain', wing: 1, init: seven,
    frame(w, S, dt) { const p = 1 + S.t / SUNG7, q = Math.min(31, p); five(w, p, 45, .7); w.people.Emeric.b.clip5 = { f: frame7(q), place: S.place, loud: p < 17 && S.led >= START ? .5 : 0, ...S.worn() }; S.six.show(S, q, dt, lift(p)); } },
  'holding-left': { len: 12,
    init(w, S) { S.on = { Emeric: w.set.at.stool, Berit: wing(w) }; S.light = 0; w.shown.stool = 1; for (const [n, s] of w.set.cups) S.on[n] = s; },
    frame(w, S) { const E = w.people.Emeric, b = E.b, t = S.t, X = w.shown; if (!S.lit) { S.lit = 1; sound7(w, 'light'); } S.light = smooth(0, 1.4, t); E.sits = { ...w.set.at.stool }; const fold = smooth(2.6, 3.4, t) - smooth(5.6, 6.3, t), up = smooth(7, 7.6, t) - smooth(8.6, 9.2, t); b.look = t < 9 ? { x: w.set.at.light.x, y: .2, z: w.set.at.light.z } : null; E.arms = { fold, up, tea: smooth(9.4, 10.4, t) }; if (t > 9.6 && w.people.Oskar?.hold === 'cup7') { w.people.Oskar.hold = null; E.hold = 'cup7'; X.tea7 = 1; } } },
  'holding-remade': { len: 32.6 * SUNG7 + 5 * SUNG7 + .3, cue: 'holding-remade', wing: 1, turns: 1, init(w, S) { seven(w, S); S.p = 1; },
    frame(w, S, dt) { S.p += dt / SUNG7 * (S.p >= 7 && S.p < 11 ? 2 / 3 : 1); const p = S.p, q = Math.min(31, p), E = w.people.Emeric; five(w, p, 35, .7); E.b.clip5 = { f: frame7(q), place: S.place, loud: p < 17 && S.led >= START ? .5 : 0, ...S.worn() }; E.b.head7 = { k: smooth(35, 36, p) * (1 - smooth(0, 1, S.lets || 0)), to: UPTO7 }; S.six.show(S, q, dt, lift(p)); } },
};

export function begin7(w, id, memory, music) {
  const D = WATCHED7[id]; if (!D) return false; endWatch7(w); w.touching = null; w.path = null; const S = w.watch7 = w.watch3 = { id, D, t: 0, led: id === 'holding-left' ? START : 0, done: 0, music: fits7(w, music) ? music : null }; S.worn = () => ({ own: S, rest: !!S.lets }); w.sound.memory(memory ?? .1);
  w.finale = { id, kind: 'watched7', t: 0, len: D.len, c: 0, paint: 0, me: { q: 0, started: true, prints: [] }, set: {}, prints: [], passed: [] }; if (!w.bout) w.b.release(); w.b.clip5 = null; w.goes5('Emeric', null); w.shown.held7 = w.shown.last7 = null; w.shown.up77 = 0; D.init(w, S); return true;
}
// the save was made after the last dance, and is opened again: they are where the dance left them
export function resume7(w, id, up) {
  const D = WATCHED7[id]; if (!D || !w.people?.Emeric) return; const S = w.watch7 = w.watch3 = { id, D, t: D.len, led: START, p: 36.5, n: 99, lit: 1, ready: 1, done: 1, music: null }; S.worn = () => ({ own: S, rest: !!S.lets }); D.init(w, S); S.p = 36.5; if (up && id !== 'holding-left') { S.lets = 9; for (const [n, s] of WALL7) if (w.people[n]) { w.people[n].b.place(s.x, s.z, s.face); w.people[n].b.face = s.face; } return; } /* they had got up again */ for (const n in S.on) { const b = bodyOf(w, n), s = S.on[n]; if (b && n !== 'Berit') { b.place(s.x, s.z, s.face ?? 0); b.face = s.face ?? 0; } } D.frame(w, S, 0); for (const P of Object.values(w.people)) if (P.b.clip5) P.b.clip5Cut = true;
}
const bodyOf = (w, n) => n === 'Berit' ? w.b : w.people[n]?.b;
function gather(w, S, dt) {
  S.wait = (S.wait || 0) + dt; let all = true; for (const n in S.on) { const b = bodyOf(w, n), o = (S.walk ||= {})[n] ||= { ...S.on[n], v: 1.35 }; if (!b) continue; if (b.up7) { all = false; continue; } if (n !== 'Berit') { w.people[n].path = null; w.people[n].sits = null; } if (w.walks5?.[n] && w.walks5[n].first) { all = false; continue; } delete w.walks5?.[n]; for (const k of ['sit', 'chair', 'fold']) b.want[k] = 0; const near = step5(w, b, o, dt); if (!near) o.ok = 0; else { b.look = null; if (at5(b, S.on[n])) o.ok = 1; } if (!o.ok) all = false; }
  if (!all && S.wait < 18) return false; S.ready = 1; return true;
}
export function watch7On(w, dt) {
  const S = w.watch7, F = w.finale; if (!S) return; const mine = F?.kind === 'watched7', skip = mine && F.t >= F.len, end = () => { S.done = w.t || 1; if (/restored|left|remade/.test(S.id)) w.shown.last7 = S.id; if (S.D.held) { const p = S.place; w.shown.held7 = { f: S.D.held, x: p.x, z: p.z, scale: p.scale }; } if (mine) w.finale = null; };
  if (!S.ready) { if (skip) { S.ready = 1; S.t = S.D.len; S.p = 36.5; for (const n in S.on) { const b = bodyOf(w, n), s = S.on[n]; if (b && !b.up7) { b.place(s.x, s.z, s.face ?? 0); b.face = s.face ?? 0; } } S.D.frame(w, S, 0); end(); return; } if (!gather(w, S, dt)) return; }
  if (S.lets) S.lets += dt; if (skip) { S.led = START; S.t = S.D.len; if (S.p) S.p = Math.max(S.p, 36.5); } if (S.done) { if (S.id === 'holding-left') S.D.frame(w, S, dt); return; } /* what they are in when it is over they stay in */
  if (S.led < START) { S.led += dt; S.D.frame(w, S, 0); if (S.led >= START && S.music) w.sound.cue(S.music, { from: 0, now: true }); return; }
  S.t += dt; S.D.frame(w, S, dt); if (mine) F.t = Math.min(F.len, S.t); if (S.t >= S.D.len) { if (w.again && S.id !== 'holding-left' && !(S.lets > .5 && atRest(w)) && !(S.lets > 4)) { S.lets ||= 1e-6; if (mine) F.t = F.len - .01; return; } /* from the card no page says that they can get up: they do it by themselves, and then it is over */ end(); }
}
// the seven get up again, when what is said has done with them on the floor, and go back to the wall. What is seen of the stage stays as it is
export function lets7(w) {
  const S = w.watch7; if (!S?.done || S.lets || !/restored|remade/.test(S.id)) return; S.lets = 1e-6; w.shown.up77 = 1; for (const n in S.on) if (n !== 'Berit') { const b = bodyOf(w, n); if (b?.clip5?.own === S) b.clip5 = null; b.air5 = null; } afterRest(w, .6, () => { if (w.watch7 === S) { wall7(w); w.wallAt7 = null; } });
}
export function endWatch7(w) { const S = w.watch7; if (!S) return; w.watch7 = w.watch3 = null; for (const b of [w.b, ...Object.values(w.people || {}).map(P => P.b)]) { if (b.clip5?.own === S) b.clip5 = null; b.air5 = null; b.head7 = null; } if (w.finale?.kind === 'watched7') w.finale = null; void clamp; }
export function watch7View(w) {
  const S = w.watch7; if (!S) return null; if (S.D.wing) return w.hold_([[{ x: 1.25, z: 2.4 }, .05, 0], [{ x: 7.55, z: 2.4 }, 0, .2]], .5); if (S.id === 'holding-left') return w.hold_([[{ x: 1.25, z: 2.4 }, .05, 0], [{ x: 7.55, z: 2.4 }, 0, .2]], .46);
  const D = w.set.dance, B = w.set.beside, x = D.x + B.x, E = w.people?.Emeric;
  if (S.id === 'holding-short' && !S.ready && E && E.b.x < x - .8) return w.hold_([[E.b, 1.1, 1.6]], .5);
  if (S.id === 'holding-short' && S.done && E) return w.hold_([[E.b, .9, .6], [w.b, .6, .9]], .52);
  return w.hold_([[{ x, z: D.z + B.z }, 1.3, 0], [{ x: x + 3.8, z: D.z + B.z }, 0, 1.2]], .5);
}
