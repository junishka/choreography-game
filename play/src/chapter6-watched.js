// What is watched in chapter six, as chapter five does it: everybody walks to where it begins, in sight, and then it begins.
//   reeds-warped     Hedda in the middle of her kitchen, as she stood on the box. She doesn't move. The left sleeve does
//   reeds-restored   all five winds at two thirds of the speed, as far down as she goes, one hand on the back of the chair. Then the left hand goes up, is still, and then isn't, until she says
//   reeds-left       the wind comes five times and she stands there in the light. No music
//   reeds-remade     she sits in the middle with her left hand up. Each time it goes, Berit and the six go with it: winds 1, 2 and 5, and then seven more hands
// HOW HEDDA DANCES (restored6): not the recorded body with a new head on it. She stands where she stands, on her own two feet and facing us. What she takes from the recording is which way its body leans and how much, how far it goes down, and where its left hand is; and each of these only as far as she can. So she doesn't turn, doesn't travel and puts no leg out long, and it is still that dance and in time with it
import { clamp, lerp, smooth } from './draw.js';
import { ik, armTo } from './body.js';
import { begins5, pose5 } from './chapter5-clip.js';
import { step5, at5 } from './chapter5-move.js';
import { frame6, bend6, SUNG6, FIRST6, WINDS6 } from './chapter6-clip.js';
import { START, atRest } from './rest.js';
import { windOf } from './chapter6-air.js';
import { fits6 } from './chapter6-phrase.js';
import { tremble } from './chapter6-people.js';

const LOW = .27, TILT = .74; /* metres that she goes down, at most, and how far over (radians). With these her head comes to about 1.1 m and no lower */
export function restored6(w, b, p, S, chair) {
  const I = w.m.i, n = w.m.n * 3, C = S.clip ||= new Float32Array(n), q = b.pose, K = b.scale || 1, g = (P, j) => { const i = I[j] * 3; return [P[i], P[i + 1], P[i + 2]]; }, put = (j, v) => q.set(v, I[j] * 3);
  pose5(w, frame6(p), { x: 0, z: 0, ref: FIRST6 }, C); const pe = g(C, 'pelvis'), nk = g(C, 'neck'), t = nk.map((v, i) => v - pe[i]), far = Math.hypot(t[0], t[2]), over = Math.min(TILT, Math.atan2(far, Math.max(60, t[1])) * .8), fl = Math.max(1, far), low = clamp((840 - pe[1]) / 330) * LOW + .1 * smooth(.3, 1.2, Math.atan2(far, Math.max(60, t[1])));
  const want = { x: t[0] / fl * Math.sin(over), z: t[2] / fl * Math.sin(over) * .8, low: Math.min(LOW, low) }, L = S.lean6 ||= { x: 0, z: 0, low: 0 }, e = S.ease ?? 1; for (const k in want) L[k] += (want[k] - L[k]) * e;
  // from the hips up: over, more the higher it is, and the head last and most
  const P0 = g(q, 'pelvis'), tilt = Math.hypot(L.x, L.z), ux = tilt > 1e-4 ? L.x / tilt : 0, uz = tilt > 1e-4 ? L.z / tilt : 0, bow = (v, k) => { const h = v[1] - P0[1], a = tilt * k, along = v[0] - P0[0], deep = v[2] - P0[2], d = along * ux + deep * uz, c = Math.cos(a), s = Math.sin(a), d2 = d * c + h * s, h2 = h * c - d * s; return [v[0] + (d2 - d) * ux, P0[1] + h2, v[2] + (d2 - d) * uz]; }, down = L.low * 1000, back = [-L.x * 130, -down, -L.z * 130];
  const hip = {}, feet = {}; for (const c of 'lr') { feet[c] = ['Ankle', 'Heel', 'Toe'].map(j => g(q, c + j)); } const A = { spine: .62, chest: .9, neck: 1, head: 1.12, nose: 1.12, lEar: 1.12, rEar: 1.12 }, Bs = {}; for (const j of w.m.names) if (!/Knee|Ankle|Heel|Toe/.test(j)) { const k = A[j] ?? (/Hip|pelvis/.test(j) ? 0 : .92), v = bow(g(q, j), k); Bs[j] = v.map((x, i) => x + back[i]); } for (const j in Bs) put(j, Bs[j]);
  // two feet that stay. At the bit with the feet one comes up, and then the other
  for (const c of 'lr') { hip[c] = g(q, c + 'Hip'); const at = c === 'l' ? 23 : 25, u = clamp((p - at) / 2), up = Math.sin(u * Math.PI) * 190, f = feet[c].map(v => [v[0], v[1] + up, v[2] + up * .4]), [kn, an] = ik(hip[c], f[0], 401 * K, 392 * K, [c === 'l' ? .25 : -.25, 0, 1]); put(c + 'Knee', kn); const d = an.map((v, i) => v - f[0][i]); put(c + 'Ankle', an); put(c + 'Heel', f[1].map((v, i) => v + d[i])); put(c + 'Toe', f[2].map((v, i) => v + d[i] - (i === 1 ? up * .25 : 0))); }
  // the left hand goes where the recorded one goes, and the right one is on the chair
  const cs = g(C, 'lShoulder'), cw = g(C, 'lWrist'), s = g(q, 'lShoulder'), v = cw.map((x, i) => x - cs[i]), end = smooth(29, 31, p), head = g(q, 'head'), to = [s[0] + v[0] * .85 + 30, Math.max(420, s[1] + v[1] * .85), s[2] + Math.abs(v[2]) * .5 + 90], up = [head[0] + 215, head[1] + 45, head[2] + 95], H = S.hand6 ||= to.slice(); for (let i = 0; i < 3; i++) H[i] += (lerp(to[i], up[i], end) - H[i]) * (S.ease2 ?? 1);
  const k = S.shake || 0, [a, c] = tremble(w.t, 2.4), wr = [H[0] + a * 7 * k, H[1] + c * 5 * k, H[2] + a * 3 * k], dr = [lerp(v[0] / 500, .1 + a * .14 * k, end), lerp(v[1] / 500, 1, end), lerp(.4, .1, end)]; armTo(q, I, 'l', -1, wr, [.6, -1, .1], dr, [-.2 * end, 0, 1], K);
  if (chair) armTo(q, I, 'r', 1, [chair.x * 1000, (chair.y || .93) * 1000 + 50, chair.z * 1000], [-1, -.5, -.3], [.2, -.75, .5], [0, -1, .2], K); b.stir = true;
}

const gustAt = (w, S, p, b, level = 1) => { const n = WINDS6.find(n => p < n + 1.6 && p > n - 2.1); w.wind6 = n == null ? null : { t: p - n, n, b, missed: 1 }; if (n != null) windOf(w).at(p - n, level, n); };
export const WATCHED6 = {
  'reeds-warped': { len: 4.2,
    init(w, S) { S.on = { Hedda: w.set.at.middle }; },
    frame(w, S) { const b = w.people.Hedda.b; w.b.look = { x: b.x, y: 1.25, z: b.z }; } },
  'reeds-restored': { len: 35 * .6 + 5.2, cue: 'reeds-certain', rate: 2 / 3, chair: D => ({ x: D.x - .62, z: D.z - .1, turn: Math.PI / 2 }),
    init(w, S) { const D = w.set.dance; S.on = { Hedda: { x: D.x, z: D.z, face: Math.PI / 2 }, Berit: { x: D.x + 2.05, z: D.z - .1, face: Math.PI - .5 } }; S.p = 1; },
    frame(w, S, dt) { const b = w.people.Hedda.b, p = S.p = 1 + S.t / .6, D = w.set.dance; b.face = Math.PI / 2; S.ease = 1 - Math.exp(-7 * dt); S.ease2 = 1 - Math.exp(-6 * dt); S.shake = smooth(36.4, 39, p); if (p < 30) gustAt(w, S, p, b, .7); else w.wind6 = null; S.dancing = { b, p: Math.min(p, 34), chair: { x: D.x - .62, z: D.z + .1, y: .92 } }; w.b.look = { x: b.x, y: 1.1, z: b.z }; } },
  'reeds-left': { len: 14.4,
    init(w, S) { const D = w.set.dance; S.on = { Hedda: { x: D.x, z: D.z, face: Math.PI / 2 }, Berit: { x: D.x - 1.5, z: D.z - .1, face: .5 } }; S.light = 0; },
    frame(w, S) { const b = w.people.Hedda.b, p = S.p = 1 + (S.t - .8) / SUNG6; S.light = smooth(0, 1.4, S.t); b.face = Math.PI / 2; gustAt(w, S, p, b, 1.1); S.sleeves = smooth(3, 24, p); w.b.look = { x: b.x, y: 1.2, z: b.z }; } },
  'reeds-remade': { len: 21, cue: 'reeds-remade', chair: D => ({ x: D.x + .3, z: D.z + .42, turn: Math.PI / 2 }), sits: 1,
    init(w, S) {
      const D = w.set.dance; S.go = [[3.4, 1, 5], [7.2, 5, 9], [11.2, 27, 29.6]]; /* when her hand goes, and what they dance then */ S.on = { Hedda: { x: D.x + .3, z: D.z + .42, face: Math.PI / 2 } }; S.ring = [['Berit', -1.35, .1, 1], ['Mags', -.62, -.72], ['Wen', 1.02, -.78], ['Oskar', 1.7, -.6], ['Porter1', 2.35, .25], ['Porter2', -2.0, -.85], ['Porter3', -2.65, .05]].map(([n, x, z, full]) => ({ n, full, place: { x: D.x + x, z: D.z + z, ref: FIRST6, turn: 0, scale: n === 'Berit' ? 1 : w.people[n]?.b.scale || 1, small: full ? 0 : .3 }, late: full ? .1 : .18 + (n.length * 7 % 5) * .04 }));
      for (const r of S.ring) S.on[r.n] = begins5(w, FIRST6, r.place);
    },
    frame(w, S, dt) {
      const h = w.people.Hedda.b, G = S.go, i = G.reduce((k, g, j) => S.t >= g[0] ? j : k, -1), near = G.find(g => S.t < g[0] + 1.2 && S.t > g[0] - 1.6), d = near ? S.t - near[0] : -9, last = S.t > G[2][0] + 1.1; S.up = (S.lets ? 1 - smooth(0, .9, S.lets) : 1) * smooth(.2, 1.3, S.t) * (last ? 1 : 1 - .75 * (smooth(-.12, .18, d) * (1 - smooth(.5, 1.1, d)))); S.shake = last ? smooth(15, 18, S.t) : near ? smooth(-1.5, -.5, d) * (d < .1 ? 1 : 0) : 0; S.way = i === 1 ? 1 : i === 2 ? 0 : -1; w.wind6 = null; void h; if (near && d > -1.4 && d < .9) { w.wind6 = { t: d / SUNG6 * .55, n: i, b: h, missed: 0 }; windOf(w).at(d / SUNG6 * .55, .6, i); }
      for (const r of S.ring) { const P = r.n === 'Berit' ? null : w.people[r.n], b = P ? P.b : w.b; if (P?.gone) continue; let p = 1; for (const [j, g] of G.entries()) { const t = S.t - g[0] - r.late * SUNG6; if (t < 0) { if (j) p = Math.max(p, G[j - 1][2]); break; } const own = Math.min(g[2], g[1] + t / SUNG6 * (j === 2 ? .8 : 1)); if (j === 2 && !r.at) { const f = r.now ||= b.clip5?.place, s = begins5(w, frame6(9), r.place), z = { ...r.place, ref: 3177 }; const c = begins5(w, frame6(27), z); r.at = { ...z, x: r.place.x + s.x - c.x, z: r.place.z + s.z - c.z }; void f; } p = own; if (j === 2 && t / SUNG6 * .8 > 2.6) p = Math.min(34, 29.6 + (t / SUNG6 * .8 - 2.6)); }
        const third = p >= 27, sway = Math.sin(S.t * 1.7 + r.place.x) * .012, trem = third && !r.full && S.t > 16.5 ? 1 : 0; b.clip5 = { f: frame6(third ? p : Math.min(p, 9)), place: Object.assign(third && r.at ? r.at : r.place, { own: (w_, q) => { bend6(w_, q, sway); if (trem) { const [a, c] = tremble(w.t, r.place.x * 3), m = w.m.i.lHand * 3; for (const j of ['lHand', 'lIndex', 'lPinky', 'lThumb']) { const o = w.m.i[j] * 3; q[o] += a * 5; q[o + 1] += c * 4; } void m; } } }), own: S, stands: S.t < G[0][0] - START - .25 + r.late * SUNG6 /* they stand round her until she puts her hand up, and are in the first shape before it goes */, rest: S.lets > r.late * SUNG6 }; if (P) b.going = .5; if (r.full) b.look = null; }
    } },
};

export function begin6(w, id, memory, music) {
  const D = WATCHED6[id]; if (!D) return false; endWatch6(w); w.touching = null; w.path = null; const S = w.watch6 = { id, D, t: 0, done: 0, music: fits6(w, music) ? music : null }; w.sound.memory(memory ?? .1);
  w.finale = { id, kind: 'watched6', t: 0, len: D.len, c: 0, paint: 0, me: { q: 0, started: true, prints: [] }, set: {}, prints: [], passed: [] }; if (!w.bout) w.b.release(); w.b.clip5 = null; w.goes5('Hedda', null); if (D.chair && w.people.Hedda) { S.chair = D.chair(w.set.dance); w.fetch6?.(S.chair); } D.init(w, S); return true;
}
const bodyOf = (w, n) => n === 'Berit' ? w.b : w.people[n]?.b;
function gather(w, S, dt) {
  S.wait = (S.wait || 0) + dt; let all = !w.fetching6; for (const n in S.on) { const b = bodyOf(w, n), P = w.people[n], o = (S.walk ||= {})[n] ||= { ...S.on[n], v: n === 'Hedda' ? .8 : 1.3, t: 5 }; if (!b || P?.gone) continue; if (P && w.fetching6 === n) { all = false; continue; } if (P) { P.path = null; P.sits = null; delete w.walks5?.[n]; /* one walk at a time, or the two pull her both ways */ } if (n === 'Hedda' && S.D.sits && w.fetching6) { all = false; continue; }
    for (const k of ['sit', 'chair', 'fold']) b.want[k] = 0; const near = step5(w, b, o, dt); if (!near) o.ok = 0; else { b.look = null; if (at5(b, S.on[n])) o.ok = 1; } if (!o.ok) all = false; }
  if (!all && S.wait < 20) return false; w.settle6?.(); if (S.D.sits && w.people.Hedda) { w.people.Hedda.sits = { ...S.on.Hedda, y: .45 }; } S.ready = 1; if (S.music) w.sound.cue(S.music, { from: 0, now: true, rate: S.D.rate || 1 }); return true;
}
export function watch6On(w, dt) {
  const S = w.watch6, F = w.finale; if (!S) return; const mine = F?.kind === 'watched6', skip = mine && F.t >= F.len;
  if (!S.ready) { if (skip) { w.settle6?.(); S.ready = 1; S.t = S.D.len; S.done = w.t; w.finale = null; if (S.id === 'reeds-warped') endWatch6(w); else S.skipped = 1; return; } if (!gather(w, S, dt)) return; }
  if (S.skipped) return; if (skip) S.t = S.D.len; S.t += dt; if (S.lets) S.lets += dt; S.D.frame(w, S, dt); if (S.done) return; if (mine) F.t = Math.min(F.len, S.t); if (S.t >= S.D.len) { if (w.again && !(S.lets > .5 && atRest(w) && !w.fall6) && !(S.lets > 4)) { if (!S.lets) { S.lets = 1e-6; if (S.dancing) w.fall6 = S; } if (mine) F.t = F.len - .01; return; } /* watched from the card, no page says that it is over: they come to rest by themselves, and then it is */ S.done = w.t; if (mine) w.finale = null; if (S.id === 'reeds-warped') endWatch6(w); } /* the other three are held, as they are at the end, until the page says that it's over */
}
export function endWatch6(w) { const S = w.watch6; if (!S) return; w.watch6 = null; w.wind6 = null; for (const b of [w.b, ...Object.values(w.people || {}).map(P => P.b)]) if (b.clip5?.own === S) { b.clip5 = null; b.going = 0; } if (w.finale?.kind === 'watched6') w.finale = null; }
export function watch6View(w) {
  const S = w.watch6; if (!S) return null; const D = w.set.dance, z = w.set.z[1]; if (S.id === 'reeds-warped') return w.hold_([[w.people.Hedda.b, .7, .7], [w.b, .4, .4]], .56); if (S.id === 'reeds-remade') return w.hold_([[{ x: D.x, z }, 2.85, 3.4]], .42); if (S.id === 'reeds-left') return w.hold_([[{ x: D.x, z: D.z }, 2.0, 1.7]], .56); return w.hold_([[{ x: D.x, z: D.z }, 1.55, 2.4]], .56);
}
