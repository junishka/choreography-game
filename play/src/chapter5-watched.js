// What is watched in chapter five, as chapter three does it (chapter3-watched.js): everybody walks to where it begins, in sight, and then it begins.
//   ebb-warped     Sunniva as she does it now: she breathes in as she goes down, and sticks there with her shoulders up. 2562 to 2611, and held
//   ebb-restored   all five breaths, barefoot, with six backs round her. She stays on her hands a little longer than it was
//   ebb-left       a light on a clean piece of floor and nobody in it. The six breathe, and Sunniva looks
//   ebb-remade     Berit dances it with Sunniva's hands on her back until she runs, the second breath and the fifth slowly
import { clamp, smooth } from './draw.js';
import { frame5, begins5, lowArm, SUNG5, PULSES5, LAST5 } from './chapter5-clip.js';
import { breathAt, fits5, round5 } from './chapter5-phrase.js';
import { step5, at5 } from './chapter5-move.js';
import { stride } from './clip.js';
import { breathOf } from './chapter5-air.js';

const spot = w => { const D = w.set.dance; return { x: D.x, z: D.z, ref: 2562, turn: 0, scale: 1 }; };
const sixth = (w, S, p, dt, own = 1) => { w.backs5?.breathe(breathAt(Math.max(1, p)).full, 0, p, true, breathAt(p), null); const B = breathAt(Math.max(1, p)); breathOf(w, 'six').at(B.way, B.u, S.t > 0 && S.t < S.D.len ? 1 : 0, own); };
export const WATCHED5 = {
  'ebb-warped': { len: 5.4,
    init(w, S) { const P = w.people.Sunniva, D = w.set.dance; S.place = { x: D.x, z: D.z, ref: 2562, turn: 0, scale: P.b.scale, own: lowArm }; S.on = { Sunniva: begins5(w, 2562, S.place) }; },
    frame(w, S) { const b = w.people.Sunniva.b, u = clamp(S.t / 2.2), p = 1 + 4.9 * u, stuck = smooth(2.1, 2.6, S.t), f = Math.min(2611, frame5(p)) + stuck * Math.sin(S.t * 31) * .22; b.clip5 = { f, place: S.place, own: S, loud: u < 1 ? .3 : 0 }; b.air5 = { k: smooth(0, 2, S.t), shrug: .35 * u + .5 * stuck + Math.sin(S.t * 24) * .03 * stuck }; breathOf(w, 'sunniva').at('in', u, u < 1 ? 1 : 0, 1.2); w.b.look = { x: b.x, y: 1, z: b.z }; } },
  'ebb-restored': { len: PULSES5 * SUNG5 + 3, /* the breath that she waits on her hands, and then she comes to rest */ cue: 'ebb-certain',
    init(w, S) { const P = w.people.Sunniva; S.place = { ...spot(w), scale: P.b.scale }; S.on = { Sunniva: begins5(w, 2562, S.place), Berit: w.set.at.watch }; S.p = 1; },
    frame(w, S, dt) { const b = w.people.Sunniva.b, q = 1 + S.t / SUNG5, p = S.p = q < 42 ? q : Math.max(42, q - 3); b.clip5 = { f: frame5(p), place: S.place, own: S, loud: p < 45.9 ? .45 : 0, end: LAST5 }; const B = breathAt(clamp(p, 1, 45.99)); b.air5 = { k: B.full, shrug: 0 }; breathOf(w, 'sunniva').at(B.way, B.u, q < 42 || q > 45 ? 1 : 0, 1.3); sixth(w, S, p, dt, .7); w.b.look = { x: b.x, y: 1, z: b.z }; } },
  'ebb-left': { len: PULSES5 * SUNG5,
    init(w, S) { const R = w.set.at.rail; S.on = { Sunniva: R, Berit: w.set.at.watch }; S.light = 0; if (w.backs5) w.backs5.deep = 1; },
    frame(w, S, dt) { const p = 1 + S.t / SUNG5, D = w.set.dance; S.light = smooth(0, 1.6, S.t); sixth(w, S, p, dt, 1.15); w.people.Sunniva.b.look = w.b.look = { x: D.x, y: .3, z: D.z }; } },
  'ebb-remade': { len: 23.1, /* the dance is 21.6 */ cue: 'ebb-remade',
    init(w, S) { S.place = spot(w); const s = begins5(w, 2562, S.place); S.on = { Berit: s, Sunniva: { x: s.x - Math.cos(s.face) * .48, z: s.z - Math.sin(s.face) * .48, face: s.face } }; S.p = 1; },
    frame(w, S, dt) {
      const slow = S.p >= 10 && S.p < 19 || S.p >= 37 && S.p < 46 ? 2 / 3 : 1; S.p = Math.min(46, S.p + dt / SUNG5 * slow);
      if (S.ck && S.ck.started && !S.ck.finished) S.p = clamp(S.p + clamp(1 + S.ck.sinceCue + S.ck.phase - S.p, -dt * 3, dt * 3), 1, 46);
      const f = frame5(S.p), B = breathAt(Math.min(45.99, S.p)), a = w.people.Sunniva.b, b = w.b; b.clip5 = { f, place: S.place, own: S, loud: S.p < 45.9 ? .42 : 0, end: LAST5 }; b.air5 = { k: breathAt(Math.max(1, Math.min(45.9, S.p - .3))).full, shrug: 0 }; a.air5 = { k: B.full, shrug: 0 }; breathOf(w, 'sunniva').at(B.way, B.u, 1, 1.2); breathOf(w, 'berit').at(B.way, Math.max(0, B.u - .06), .7, .7); sixth(w, S, S.p, dt, .5);
      // she goes where Berit's back goes, a step behind it, and at the run it leaves her hands
      const ch = b.joint('chest'), sp = b.joint('spine'), ls = b.joint('lShoulder'), rs = b.joint('rShoulder'), l = [ls[0] - rs[0], ls[2] - rs[2]], n = Math.hypot(...l) || 1, back = [-l[1] / n, l[0] / n]; const hold = f < 2852; S.k = hold ? Math.min(1, (S.k ?? .3) + dt * 2) : 1; if (hold) S.back = [...back, l[0] / n, l[1] / n]; const [bx, bz, lx, lz] = S.back || [...back, l[0] / n, l[1] / n]; /* when Berit runs, her hands stay up where the back was */
      if (hold) { const side = S.side ||= back.slice(); for (const i of [0, 1]) side[i] += (back[i] - side[i]) * (1 - Math.exp(-3 * dt)); const to = [ch[0] + side[0] * .5, ch[2] + side[1] * .5], dx = to[0] - a.x, dz = to[1] - a.z, d = Math.hypot(dx, dz), v = d > .1 ? Math.min(1.9, 3.2 * d) : 0; S.v = (S.v || 0) + clamp(v - (S.v || 0), -5 * dt, 5 * dt); const face = Math.atan2(ch[2] - a.z, ch[0] - a.x); if (S.v > .06) stride(w, a, dt, S.v, false, Math.atan2(dz, dx)); a.vx = a.vz = 0; a.heading += Math.atan2(Math.sin(face - a.heading), Math.cos(face - a.heading)) * (1 - Math.exp(-9 * dt)); a.face = face; a.want.fold = clamp((1.25 - ch[1]) * .9, 0, .75); }
      else { a.want.fold = 0; a.look = { x: b.x, y: b.gy + .8, z: b.z }; }
      if (S.k > .02) { const m = [0, 1, 2].map(i => ch[i] * .7 + sp[i] * .3); S.at ||= m; if (hold) S.at = m; const h = s => ({ x: S.at[0] + bx * .13 + s * lx * .1, y: S.at[1] + .02, z: S.at[2] + bz * .13 + s * lz * .1, dir: [.5, .8, 0], palm: [1, 0, 0], curl: .05 }); a.hands = { l: h(1), r: h(-1) }; } else a.hands = { l: null, r: null };
    } },
};

export function begin5(w, id, memory, music) {
  const D = WATCHED5[id]; if (!D) return false; endWatch5(w); w.touching = null; w.path = null; const S = w.watch5 = w.watch3 = { id, D, t: 0, done: 0, music: fits5(w, music) ? music : null }; w.sound.memory(memory ?? .1);
  w.finale = { id, kind: 'watched5', t: 0, len: D.len, c: 0, paint: 0, me: { q: 0, started: true, prints: [] }, set: {}, prints: [], passed: [] }; if (!w.bout) w.b.release(); w.b.clip5 = null; w.goes5('Sunniva', null); D.init(w, S); return true;
}
const bodyOf = (w, n) => n === 'Berit' ? w.b : w.people[n]?.b;
function gather(w, S, dt) {
  S.wait = (S.wait || 0) + dt; let all = !w.backs5 || S.id === 'ebb-warped' || w.backs5.there(dt); for (const n in S.on) { const b = bodyOf(w, n), o = (S.walk ||= {})[n] ||= { ...S.on[n], v: 1.35 }; if (!b) continue; if (n !== 'Berit') w.people[n].path = null; for (const k of ['sit', 'chair', 'fold']) b.want[k] = 0; const near = step5(w, b, o, dt); if (!near) o.ok = 0; else { b.look = null; if (at5(b, S.on[n])) o.ok = 1; } if (!o.ok) all = false; }
  if (!all && S.wait < 16) return false; S.ready = 1; if (S.music) w.sound.cue(S.music, { from: 0, now: true, ...(S.id === 'ebb-restored' ? { hold42: 3 } : {}) }); return true;
}
export function watch5On(w, dt) {
  const S = w.watch5, F = w.finale; if (!S) return; const mine = F?.kind === 'watched5', skip = mine && F.t >= F.len;
  if (!S.ready) { if (skip) { S.ready = 1; S.t = S.D.len; S.done = w.t; w.finale = null; return; } if (!gather(w, S, dt)) return; }
  if (skip) S.t = S.D.len; if (S.done) { if (S.id === 'ebb-left') S.light = 1; if (S.id === 'ebb-warped') { S.t += dt; S.D.frame(w, S, dt); } /* she sticks there until she speaks: tell5 lets go of her */ return; }
  const sc = S.music && w.sound.playing(S.music) ? w.sound.score : null, ck = sc?.context?.state === 'running' ? sc.clock() : null;
  S.ck = ck; if (!skip && ck && !ck.started) return; /* they stand at rest until the music has begun, and go into the dance with it */
  S.t += dt; if (!skip && S.id === 'ebb-restored' && ck && ck.started && !ck.finished) { const mt = (ck.sinceCue + ck.phase) * SUNG5 + (ck.waitedSeconds || 0); S.t += clamp(mt - S.t, -dt * .5, dt * .5); }
  S.D.frame(w, S, dt); if (mine) F.t = Math.min(F.len, S.t); if (S.t >= S.D.len) { S.done = w.t; if (mine) w.finale = null; }
}
export function endWatch5(w) { const S = w.watch5; if (!S) return; w.watch5 = w.watch3 = null; for (const b of [w.b, ...Object.values(w.people || {}).map(P => P.b)]) { if (b.clip5?.own === S) { b.clip5 = null; if (S.id === 'ebb-warped') b.rest5 = 1; } b.air5 = null; } const a = w.people?.Sunniva?.b; if (a && S.id === 'ebb-remade') { a.hands = { l: null, r: null }; a.want.fold = 0; } if (w.finale?.kind === 'watched5') w.finale = null; }
export function watch5View(w) {
  const S = w.watch5; if (!S) return null; if (S.id === 'ebb-warped') return w.hold_([[w.people.Sunniva.b, 1, 1], [w.b, .5, .5]], .5);
  return round5(w);
}
