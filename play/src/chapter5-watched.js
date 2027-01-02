// What is watched in chapter five, as chapter three does it (chapter3-watched.js): everybody walks to where it begins, in sight, and then it begins.
//   ebb-warped     Sunniva as she does it now: she breathes in as she goes down, and sticks there with her shoulders up. 2562 to 2611. What is watched is over half a second after that, and she is still stuck in it, shaking, for as long as the page says so; at her own line the air goes out of her and she comes to rest (letsGo)
//   ebb-restored   all five breaths, barefoot, with six backs round her. She stays on her hands a little longer than it was
//   ebb-left       a light on a clean piece of floor and nobody in it. The six breathe, and Sunniva looks
//   ebb-remade     Sunniva lays both hands on Berit's back, and they stand still and breathe once. Then Berit goes and dances it alone, the second breath and the fifth slowly, and Sunniva stays where she stood: her hands are up where the back was for the whole of the first breath, and come slowly down. What the page says of it is said at the moment she goes, and the rest of the dance goes on under it (says5, before5() and tell5() in chapter5.js). Nobody is touched who moves (the developer, 1 January: hands that go after a moving back are never believed)
import { clamp, smooth } from './draw.js';
import { ik } from './body.js';
import { frame5, begins5, lowArm, SUNG5, PULSES5, LAST5 } from './chapter5-clip.js';
import { breathAt, fits5, round5 } from './chapter5-phrase.js';
import { step5, at5 } from './chapter5-move.js';
import { stride } from './clip.js';
import { breathOf } from './chapter5-air.js';

const spot = w => { const D = w.set.dance; return { x: D.x, z: D.z, ref: 2562, turn: 0, scale: 1 }; };
const sixth = (w, S, p, dt, own = 1) => { const on = p < 45.9, B = breathAt(clamp(p, 1, 45.99)); w.backs5?.breathe(on ? B.full : .45, 0, p, on, B, null); breathOf(w, 'six').at(B.way, B.u, on && S.t > 0 && S.t < S.D.len ? 1 : 0, own); }; /* five breaths and no more: after the last of them they stand as they do after a round, and no sixth begins */
const ON = 1.15, IN = 2.5, OUT = 4.1, LATE = .35; /* seconds: her hands are there; she is full; she is empty. And how much later Berit is with all of it */
// Sunniva's two hands between her sides (S.up 0) and the place on Berit's back (1), on the arc of an arm that is nearly long: nothing bends out behind her on the way. That place is taken once, while Berit stands, and does not move any more
function lays(w, S, a, b) {
  if (b && !S.at) { const C = b.joint('chest'), P = b.joint('spine'), T = a.joint('lShoulder'), [fx, fz] = S.fwd = [Math.cos(S.on.Berit.face), Math.sin(S.on.Berit.face)], m = [0, 1, 2].map(i => C[i] * .7 + P[i] * .3); S.top = T[1]; S.at = [(m[0] - a.x) * fx + (m[2] - a.z) * fz - .065, m[1] - S.top]; /* how far before her, and how far below her shoulder */ }
  const k = S.up; if (!S.at || k <= .001) { a.hands = { l: null, r: null }; return; }
  const [fx, fz] = S.fwd, q = (a.scale || 1), far = Math.hypot(...S.at), t = Math.atan2(S.at[1], S.at[0]), turn = -1.5 + (t + 1.5) * k, r = .53 * q + (far - .53 * q) * smooth(.45, 1, k), x = Math.min(Math.cos(turn) * r, S.hands === 'back' ? S.at[0] - .09 * (1 - smooth(.8, 1, k)) : 9) /* on the way up they come to her from behind, and not through her */, y = S.top + Math.sin(turn) * r, wide = .17 - .08 * k;
  const h = s => { const on = x + (s < 0 ? .05 * smooth(.6, 1, k) : 0); return { x: a.x + fx * on + s * fz * wide, y, z: a.z + fz * on - s * fx * wide, dir: [.15 + Math.sin(Math.PI * k) + .3 * k, -1 + 1.85 * k, 0], palm: [.1 + .9 * k, -.5 * Math.sin(Math.PI * k), s * (1 - k)], curl: .25 - .2 * k }; }; a.hands = { l: h(1), r: h(-1) };
}
// Berit has gone. They stay for the first breath of the dance, for as long as it takes to read that they do, and then take two seconds and a half to come down
const falls = (w, S, dt) => { if (S.hands === null) return; S.hands = 'air'; S.up = 1 - smooth(4, 6.5, S.t); lays(w, S, w.people.Sunniva.b); if (S.up <= .001) S.hands = null; };
// Sunniva stuck with all her breath in her (ebb-warped), t seconds since she stuck. She pushes against it: the raised arm and the two knees shake by three to five centimetres, unevenly and more as the time goes on, she sinks a little, tries to get up and can't, and her head goes back as the air runs out. The feet stay where they are, and every bone as long as it was. It is done to the joints of the dance itself (place.own), so whoever draws them has it
const DOWN = 2.2; /* seconds until she sticks */
const shake = (t, a) => (Math.sin(t * 37 + a) + .8 * Math.sin(t * 27.3 + a * 2.1) + .6 * Math.sin(t * 46.1 + a * 3.7)) / 1.9;
const heaves = t => smooth(.5, 1, t) * smooth(-.1, 1, Math.sin(t * 2.9 + .8 * Math.sin(t * 1.3))); /* about every two seconds she tries to get up out of it, and can't */
const HEADS = ['head', 'nose', 'lEar', 'rEar'], ARMS = ['Elbow', 'Wrist', 'Hand', 'Thumb', 'Index', 'Pinky'];
function strains(w, q, t) {
  if (t <= 0) return; const I = w.m.i, get = n => { const i = I[n] * 3; return [q[i], q[i + 1], q[i + 2]]; }, put = (n, v) => q.set(v, I[n] * 3), less = (a, b) => a.map((v, d) => v - b[d]), long = v => Math.hypot(...v), much = smooth(0, .5, t) * (.55 + .45 * smooth(0, 10, t)) * (.85 + .3 * heaves(t));
  const turn = (names, at, axis, a) => { const l = long(axis) || 1, [x, y, z] = axis.map(v => v / l), C = Math.cos(a), S = Math.sin(a); for (const n of names) { const [i, j, k] = less(get(n), at), e = (x * i + y * j + z * k) * (1 - C); put(n, [at[0] + i * C + (y * k - z * j) * S + x * e, at[1] + j * C + (z * i - x * k) * S + y * e, at[2] + k * C + (x * j - y * i) * S + z * e]); } };
  const legs = ['l', 'r'].map(c => { const h = get(c + 'Hip'), k = get(c + 'Knee'), a = get(c + 'Ankle'); return { c, k, a, L1: long(less(k, h)), L2: long(less(a, k)) }; }), down = 20 * smooth(0, 9, t) + 8 * much * shake(t, 1) - 42 * heaves(t); for (const n of w.m.names) if (!/Knee|Ankle|Heel|Toe/.test(n)) q[I[n] * 3 + 1] -= down;
  for (const { c, k, a, L1, L2 } of legs) { const h = get(c + 'Hip'), [kn] = ik(h, a, L1, L2, k.map((v, d) => v - (h[d] + a[d]) / 2)); put(c + 'Knee', kn); turn([c + 'Knee'], h, less(a, h), (c === 'l' ? .34 : .2) * much * shake(t, c === 'l' ? 2 : 3)); }
  for (const [c, k] of [['r', 1], ['l', .6]]) { const names = ARMS.map(n => c + n); turn(names, get(c + 'Shoulder'), [0, 0, 1], k * much * (.08 * shake(t, k * 4) + .1 * heaves(t))); turn(names.slice(1), get(c + 'Elbow'), [0, 0, 1], k * much * .14 * shake(t, k * 7)); }
  const ears = less(get('lEar'), get('rEar')), back = .42 * smooth(.3, 7, t) + .05 * much * shake(t, 6); turn(HEADS, get('neck'), ears, -back);
}
// and she lets go: all the air at once, and she comes up out of it on to her two feet as anybody does who comes to rest (rest.js, through wear5), with a hand on her chest until she has it back
export const LETS = 1.9; /* seconds: then she stands, and somebody else may speak */
export function letsGo(w) { const S = w.watch5; if (S?.id !== 'ebb-warped' || !S.done || S.lets != null) return; const b = w.people.Sunniva.b; S.lets = 0; b.clip5 = null; b.rest5 = 2; b.faces5 = b.heading; /* she comes up as she was, turned to us: wear5() in chapter5-clip.js */ }
function lets(w, S, b, dt) {
  const t = S.lets += dt, B = breathOf(w, 'sunniva'); b.air5 = { k: t < .8 ? 1 - smooth(0, .6, t) : .5 * smooth(1.3, 2.3, t) * (1 - .6 * smooth(2.6, 3.8, t)), shrug: .95 * (1 - smooth(0, .35, t)) }; if (t < 1.3) B.at('out', clamp(t / 1.2), 1, 2.6); else B.at('in', clamp((t - 1.3) / 1), t < 2.3 ? 1 : 0, .8);
  b.want.fold = t < .8 ? .2 : 0; b.hands = { l: null, r: t < 2.3 ? { p: [.115, 1.2, .03], dir: [.15, .35, -1], palm: [-1, 0, 0], curl: .15 } : null }; b.look = t > .7 ? { x: w.b.x, y: 1.4, z: w.b.z } : null;
  if (t >= 2.3 && !S.turned) { S.turned = 1; if (!w.walks5?.Sunniva) b.face = w.b.x > b.x ? .35 : Math.PI - .35; } /* her eyes go to Berit first. She herself turns to her when the hand comes down: turned away sooner, she hid it from us */
}
export const WATCHED5 = {
  'ebb-warped': { len: DOWN + .5,
    init(w, S) { const P = w.people.Sunniva, D = w.set.dance; S.place = { x: D.x, z: D.z, ref: 2562, turn: 0, scale: P.b.scale, own: (w, q) => { lowArm(w, q); strains(w, q, S.t - DOWN + .1); } }; S.on = { Sunniva: begins5(w, 2562, S.place) }; },
    frame(w, S, dt) { const b = w.people.Sunniva.b; w.b.look = { x: b.x, y: 1, z: b.z }; w.quiet = 0; if (!w.path && !w.keys.left && !w.keys.right) w.b.face = Math.atan2(b.z - w.b.z, b.x - w.b.x); /* Berit is turned to her for as long as she stands there, and her hands find nothing to do meanwhile: idle() in world.js */ if (S.lets != null) { lets(w, S, b, dt); return; }
      const u = clamp(S.t / DOWN), t = S.t - DOWN; b.clip5 = { f: Math.min(2611, frame5(1 + 4.9 * u)), place: S.place, own: S, loud: u < 1 ? .3 : 0 }; b.air5 = { k: smooth(0, 2, S.t), shrug: .35 * u + .25 * smooth(-.1, .4, t) + .35 * smooth(.3, 9, t) + .03 * shake(t, 5) * smooth(0, .5, t) }; breathOf(w, 'sunniva').at('in', u, u < 1 ? 1 : 0, 1.2); } },
  'ebb-restored': { len: PULSES5 * SUNG5 + 3, /* the breath that she waits on her hands, and then she comes to rest */ cue: 'ebb-certain',
    init(w, S) { const P = w.people.Sunniva; S.place = { ...spot(w), scale: P.b.scale }; S.on = { Sunniva: begins5(w, 2562, S.place), Berit: w.set.at.watch }; S.p = 1; },
    frame(w, S, dt) { const b = w.people.Sunniva.b, q = 1 + S.t / SUNG5, p = S.p = q < 42 ? q : Math.max(42, q - 3); b.clip5 = { f: frame5(p), place: S.place, own: S, loud: p < 45.9 ? .45 : 0, end: LAST5 }; const B = breathAt(clamp(p, 1, 45.99)); b.air5 = { k: B.full, shrug: 0 }; breathOf(w, 'sunniva').at(B.way, B.u, q < 42 || q > 45 ? 1 : 0, 1.3); sixth(w, S, p, dt, .7); w.b.look = { x: b.x, y: 1, z: b.z }; } },
  'ebb-left': { len: PULSES5 * SUNG5,
    init(w, S) { const R = w.set.at.rail; S.on = { Sunniva: R, Berit: w.set.at.watch }; S.light = 0; if (w.backs5) w.backs5.deep = 1; },
    frame(w, S, dt) { const p = 1 + S.t / SUNG5, D = w.set.dance; S.light = smooth(0, 1.6, S.t); sixth(w, S, p, dt, 1.15); w.people.Sunniva.b.look = w.b.look = { x: D.x, y: .3, z: D.z }; } },
  // For whoever draws them (modelled/ too), on w.watch5: hands is 'back' while Sunniva's are on Berit's back or on their way to it, and both stand still; 'air' from the moment Berit goes, where the back was, until they are down; null before and after. up is how far up they are, 0 to 1. The places themselves are in Sunniva's b.hands, as ever
  'ebb-remade': { len: 23.1, /* the dance is 21.6 */ cue: 'ebb-remade',
    init(w, S) { S.place = spot(w); const s = S.from = begins5(w, 2562, S.place), x = s.x + .84, z = s.z + .37, face = Math.atan2(s.z - z, s.x - x); S.on = { Berit: { x, z, face }, Sunniva: { x: x - Math.cos(face) * .47, z: z - Math.sin(face) * .47, face } }; S.p = 1; S.hands = null; S.up = 0;
      S.nears = { x: S.on.Sunniva.x + .5, z: S.on.Sunniva.z - .05, face: Math.PI }; /* Berit's dance goes through every place that is an arm's length behind where it begins. So they stand a metre to the right of that and a little nearer to us, where it never comes, and Berit goes to her dance from there, the way that it goes itself. Sunniva waits at nears until Berit stands, and then comes up behind her */ },
    before(w, S, dt) { // the hands, and one breath together. Then Berit is on her way, and the music is called so that its first count is there when she is
      const t = S.b4 = (S.b4 || 0) + dt, a = w.people.Sunniva.b, b = w.b, air = t => t < IN ? [smooth(ON, IN, t), 'in', clamp((t - ON) / (IN - ON))] : t < OUT ? [1 - smooth(IN, OUT, t), 'out', clamp((t - IN) / (OUT - IN))] : [smooth(OUT, OUT + 1.3, t), 'in', clamp((t - OUT) / 1.3)];
      if (S.says && w.finale && t > .2) { S.says = 0; w.finale.end = 1; } /* from here the page may go on. By itself it does so after about the four seconds that this breath takes (auto in main.js), and nobody waits: what it says next is kept until she goes, in before5() */
      b.clip5Cut = false; if (t < OUT + LATE) b.face = S.on.Berit.face; if (t < .25) return false; const [k, way, u] = air(t), [k2, way2, u2] = air(t - LATE); a.air5 = { k, shrug: 0, big: 2.3 }; b.air5 = { k: k2, shrug: 0, big: 1.9 }; breathOf(w, 'sunniva').at(way, u, t > ON ? 1 : 0, 1.2); breathOf(w, 'berit').at(way2, u2, t - LATE > ON ? .7 : 0, .7);
      if (t < OUT + LATE) { S.hands = 'back'; S.up = smooth(.25, ON - .1, t); lays(w, S, a, b); return false; }
      return this.goes(w, S, dt); },
    goes(w, S, dt) { falls(w, S, dt); const b = w.b, s = S.from; step5(w, b, S.way ||= { x: s.x, z: s.z, v: 1.5, through: 1 }, dt); return Math.hypot(b.x - s.x, b.z - s.z) < .3; },
    frame(w, S, dt) {
      const slow = S.p >= 10 && S.p < 19 || S.p >= 37 && S.p < 46 ? 2 / 3 : 1; S.p = Math.min(46, S.p + dt / SUNG5 * slow); if (S.ck && S.ck.started && !S.ck.finished) S.p = clamp(S.p + clamp(1 + S.ck.sinceCue + S.ck.phase - S.p, -dt * 3, dt * 3), 1, 46); if (S.t >= S.D.len) S.p = 46; /* skipped: she is where it ends, and comes to rest there */
      const a = w.people.Sunniva.b, b = w.b, B = breathAt(Math.min(45.99, S.p)), A = breathAt(Math.min(36.99, S.p + .6)), on = S.p < 45.9 ? 1 : 0, hers = S.p + .6 < 36.9 ? 1 : 0; S.out = on ? 0 : (S.out || 0) + dt; S.outs = hers ? 0 : Math.max(S.out, (S.outs || 0) + dt); const ends = t => 1 - .65 * smooth(0, 1.3, t), rest = ends(S.out), k = A.full * ends(S.outs); /* nobody is left standing with it held. Sunniva has done when Berit has one breath still to go */
      b.clip5 = { f: frame5(S.p), place: S.place, own: S, loud: on * .42, end: LAST5, into: .5 }; b.air5 = { k: breathAt(Math.max(1, Math.min(45.9, S.p - .3))).full * rest, shrug: 0 }; a.air5 = { k, shrug: .2 * k, big: 2.6 }; a.want.drop = .03 * (1 - k) * (1 - smooth(0, 1.3, S.outs)); /* she stands, and gives a little on the breath out: at .09 she sat on nothing for most of the dance */ /* hers is the first, and it is all that she does: with all of her, so that it is seen from where we are */
      breathOf(w, 'sunniva').at(A.way, A.u, hers, 1.2); breathOf(w, 'berit').at(B.way, Math.max(0, B.u - .06), on * .7, .7); sixth(w, S, S.p, dt, .5); falls(w, S, dt); },
    over(w, S) { (w.shown ||= {}).remade = { ...S.on.Sunniva }; /* for a page that is opened again before anybody has walked on: arrive() in chapter5.js */ S.hands = null; S.up = 0; w.people.Sunniva.b.hands = { l: null, r: null }; } },
};

export function begin5(w, id, memory, music) {
  const D = WATCHED5[id]; if (!D) return false; endWatch5(w); w.touching = null; w.path = null; const S = w.watch5 = w.watch3 = { id, D, t: 0, done: 0, says: w.says5, music: fits5(w, music) ? music : null }; w.sound.memory(memory ?? .1);
  w.finale = { id, kind: 'watched5', t: 0, len: D.len, c: 0, paint: 0, me: { q: 0, started: true, prints: [] }, set: {}, prints: [], passed: [] }; w.says5 = 0; if (!w.bout) w.b.release(); w.b.clip5 = null; w.goes5('Sunniva', null); D.init(w, S); return true;
}
// a page that is opened again while it says that she goes: they stand there, with Sunniva behind her, and it is danced from the one breath on
export function goesOn(w) { if (!begin5(w, 'ebb-remade', .1, 'ebb-remade')) return; const S = w.watch5; for (const n in S.on) { const b = bodyOf(w, n), s = S.on[n]; b.place(s.x, s.z, s.face); b.face = s.face; } S.there = 1; }
const bodyOf = (w, n) => n === 'Berit' ? w.b : w.people[n]?.b;
function gather(w, S, dt) {
  S.wait = (S.wait || 0) + dt; if (S.there) { if (!S.D.before(w, S, dt)) return false; return begins(w, S); } let all = !w.backs5 || S.id === 'ebb-warped' || w.backs5.there(dt); for (const n in S.on) { const b = bodyOf(w, n), early = n === 'Sunniva' && S.nears && !S.walk?.Berit?.ok, o = (S.walk ||= {})[early ? 'nears' : n] ||= { ...(early ? S.nears : S.on[n]), v: 1.35 }; if (!b) continue; if (n !== 'Berit') w.people[n].path = null; for (const k of ['sit', 'chair', 'fold']) b.want[k] = 0; const near = step5(w, b, o, dt); if (!near) o.ok = 0; else { b.look = null; if (at5(b, S.on[n])) o.ok = 1; } if (!o.ok || early) all = false; }
  if (!all && S.wait < 16) return false; if (S.D.before) { S.there = 1; return false; } return begins(w, S);
}
function begins(w, S) {
  S.ready = 1; if (S.music) w.sound.cue(S.music, { from: 0, now: true, ...(S.id === 'ebb-restored' ? { hold42: 3 } : {}) }); return true;
}
// skipped, at whatever moment: everybody is at once where the whole of it would have left them, whoever danced in the last shape of it, and they come to rest from that as they do after it. A jump in time, and seen as one: nobody slides there
function skips(w, S) {
  const puts = (b, s) => { b.place(s.x, s.z, s.face); b.face = s.face; for (const k of ['sit', 'chair', 'fold']) b[k] = b.want[k] = 0; b.look = null; };
  if (!S.ready) for (const n in S.on) { const b = bodyOf(w, n); if (b) puts(b, S.on[n]); } if (w.backs5 && S.id !== 'ebb-warped') for (const n in w.backs5.spots) { const P = w.people[n]; if (!P || P.gone) continue; delete w.walks5?.[n]; puts(P.b, w.backs5.spots[n]); }
  for (const b of [w.b, ...Object.values(w.people || {}).map(P => P.b)]) if (b.soft3) b.soft3.cut = null; S.ready = 1; S.out = 9; /* and the last breath of it has gone */
}
export function watch5On(w, dt) {
  const S = w.watch5, F = w.finale; if (!S) return; const mine = F?.kind === 'watched5', skip = mine && F.t >= F.len;
  if (skip && !S.done) skips(w, S); else if (!S.ready && !gather(w, S, dt)) return;
  if (skip) S.t = S.D.len; if (S.done) { if (S.id === 'ebb-left') S.light = 1; if (S.id === 'ebb-warped') { S.t += dt; S.D.frame(w, S, dt); } /* she is stuck there until she says that she is: tell5 in chapter5.js lets go of her (letsGo) */ return; }
  const sc = S.music && w.sound.playing(S.music) ? w.sound.score : null, ck = sc?.context?.state === 'running' ? sc.clock() : null;
  S.ck = ck; if (!skip && ck && !ck.started) { S.D.goes?.(w, S, dt); return; } /* they stand at rest until the music has begun, and go into the dance with it */
  S.t += dt; if (!skip && S.id === 'ebb-restored' && ck && ck.started && !ck.finished) { const mt = (ck.sinceCue + ck.phase) * SUNG5 + (ck.waitedSeconds || 0); S.t += clamp(mt - S.t, -dt * .5, dt * .5); }
  S.D.frame(w, S, dt); if (skip) for (const n in S.on) { const b = bodyOf(w, n); if (b?.clip5?.own === S) b.clip5Cut = true; } if (mine) F.t = Math.min(F.len, S.t); if (S.t >= S.D.len) { S.done = w.t; S.D.over?.(w, S); for (const P of Object.values(w.people || {})) P.b.want.drop = 0; /* the six went a little low with the last breath (breathe() in chapter5.js), and stand up again */ if (mine) w.finale = null; }
}
export function endWatch5(w) { const S = w.watch5; if (!S) return; w.watch5 = w.watch3 = null; for (const b of [w.b, ...Object.values(w.people || {}).map(P => P.b)]) { if (b.clip5?.own === S) { b.clip5 = null; if (S.id === 'ebb-warped') b.rest5 = 2; } b.air5 = null; } const a = w.people?.Sunniva?.b; if (a && S.lets != null) a.look = null; if (a && (S.id === 'ebb-remade' || S.lets != null)) { a.hands = { l: null, r: null }; a.want.fold = a.want.drop = 0; } if (w.finale?.kind === 'watched5') w.finale = null; }
export function watch5View(w) {
  const S = w.watch5; if (!S) return null; if (S.id === 'ebb-warped') return w.hold_([[w.people.Sunniva.b, 1, 1], [w.b, .5, .5]], .5);
  return round5(w);
}
