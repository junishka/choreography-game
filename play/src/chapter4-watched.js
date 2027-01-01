// What is watched in chapter four, in the manner of chapter5-watched.js: everybody walks to where it begins, in sight, and then it begins.
//   mooring-sorry           Piet's jump: 2325 to 2443, and he stands on the one leg for a second
//   mooring-help            the same with everybody being kind: he hurries, and Noor's foot, which was up in time, comes down when he has been standing there most of a second
//   mooring-piet-restored   all sixteen, two counts after Noor's foot, and she has him by the wrist at the end
//   mooring-piet-left       a light on the floor for sixteen counts, and nobody in it. He counts them with his lips
//   mooring-piet-remade     he holds the end of a rope, and goes two counts after it falls. The last four are slower, and nobody catches him
// The rope is silent when it is let go of, and is heard when it lands: that is on the music's first pulse, .8 s in, where Noor's foot would be, and so the hand opens before it (OPENS)
// The last three depend on what was decided about Noor's half (w.noor4: restore, leave or remake): a foot, nothing at all, or a rope that is dropped
import { clamp, smooth } from './draw.js';
import { frame4, FOLD_FRAME, SUNG4, COUNT4 } from './chapter4-phrase.js';
import { begins4 } from './chapter4-clip.js';
import { step5, at5 } from './chapter5-move.js';
import { lifted, stay4 } from './chapter4-people.js';
import { atRest, START } from './rest.js';

const RATE = COUNT4 / SUNG4, piet = (w, x, z = 1.75) => ({ x, z, ref: FOLD_FRAME, turn: 0, scale: w.people.Piet.b.scale }), MID = 4.6, SEES = { x: 8.9, z: 2.2, face: Math.PI }; /* SEES: where Berit watches all of it from, so that she is in the picture with him from the first count. Her part of the floor begins at 1.89, and a place further back than that is one she never comes to */ /* frames to a second at the dance's own speed. MID: where he sits down when he dances all of it, so that what he puts his wrist into isn't the bench */
const LANDS = .8, FALLS = .55, OPENS = LANDS - FALLS / 1.7; /* the end that is let go of is on the floor when drop is 1 / 1.7 (drawRope4), and the other end when it is 1 */
const falls = S => { S.rope.drop = clamp((S.t - OPENS) / FALLS); S.rope.hold = S.t < OPENS; };
const ahead = w => (w.sound.score?.latency?.() || 0) + .04;
const once = (S, k, t, f) => { if (S.t >= t && !S[k]) { S[k] = 1; f(); } };
const foot = (w, inSec = 0) => w.sound.make('bare-foot', { level: 1, ...(inSec > 0 ? { heardAt: performance.now() + inSec * 1000 } : {}) });
const rope = (w, inSec = 0) => w.sound.make('rope', { level: 1, ...(inSec > 0 ? { heardAt: performance.now() + inSec * 1000 } : {}) });
const stageOpts = S => S.music === 'mooring-piet-certain' ? { post: S.noor === 'remake' ? 'rope' : 'none', wrist: S.noor === 'remake' } : S.music === 'mooring-together' ? { post: 'foot', wrist: true } : { post: 'rope', wrist: false };
const dances = (w, S, f, loud = .4) => { w.people.Piet.b.clip4 = { f: clamp(f, 2183, 2560), place: S.place, own: S, loud, rest: !!S.rests, ...(S.stands != null ? { stands: S.stands } : {}) }; };
const room4 = (w, S, c, x, dt) => { if (c >= 6.5) step5(w, w.b, S.back4 ||= { ...SEES, x, v: 1.2 }, dt); if (c >= 12 && x > 9.5 && S.back4.x < 10) S.back4 = { ...SEES, x: 10.8, v: 1.2 }; /* and once he is past the middle, clear of the kitchen door: that is where he goes out after it */ }; /* he comes at her when he runs, and she goes back out of his way: not as far when Noor is there */
const watches = (w, n, b, y = 1) => { const q = n === 'Berit' ? w.b : w.people[n]?.b; if (q) q.look = { x: b.x, y, z: b.z }; };
// the rope from her hand to his, or to the bars
const farEnd = (w, S) => { if (S.tied) return [11.35, 1.25, 1]; const h = w.people.Noor.b.joint('rHand'); return [h[0], h[1], h[2]]; };

export const WATCHED4 = {
  'mooring-sorry': { len: (2443 - 2325) / RATE + .7, lead: START,
    init(w, S) { S.place = piet(w, 2.3, 1.9); S.on = { Piet: begins4(w, 2325, S.place), Berit: { x: 8.3, z: 2.45, face: Math.PI }, Noor: w.set.at.foot }; },
    frame(w, S) { dances(w, S, Math.min(2443, 2325 + S.t * RATE), .1); watches(w, 'Berit', w.people.Piet.b); watches(w, 'Noor', w.people.Piet.b); } },
  'mooring-help': { len: (2372 - 2325) / RATE + 48 / (RATE * 1.35) + 23 / RATE + .8, lead: START,
    init(w, S) { S.place = piet(w, 2.3, 1.9); S.on = { Piet: begins4(w, 2325, S.place), Berit: { x: 8.3, z: 2.4, face: Math.PI }, Noor: w.set.at.foot }; S.f = 2325; },
    frame(w, S, dt) { S.f = Math.min(2443, S.f + dt * RATE * (S.f > 2372 && S.f < 2420 ? 1.35 : .987)); dances(w, S, S.f, .3); if (S.f > 2392 && S.up == null) S.up = S.t; if (S.f >= 2423 && S.land == null) S.land = S.t; if (S.land != null) once(S, 'foot', S.land + .8 - ahead(w), () => foot(w, S.land + .8 - S.t)); S.lift = S.up == null ? 0 : smooth(0, .35, S.t - S.up) * (S.land == null ? 1 : 1 - smooth(.66, .8, S.t - S.land)); watches(w, 'Berit', w.people.Piet.b); const P = w.people.Piet.b; watches(w, 'Noor', P); } },
  'mooring-piet-restored': { len: 2.4 + 16 * SUNG4,
    init(w, S) { S.place = piet(w, MID); S.noor = w.noor4 || 'restore'; S.on = { Piet: begins4(w, 2183, S.place), Berit: SEES, Noor: w.set.at.post2 }; S.c = -2; S.stands = 1; if (S.noor === 'remake') S.rope = { drop: 0 }; },
    frame(w, S, dt) {
      S.c = 1 + (S.t - 2.4) / SUNG4; const c = Math.max(1, S.c), N = w.people.Noor.b, P = w.people.Piet.b; S.stands = S.t < 2.4 - START; dances(w, S, frame4(Math.min(c, 16.95)), .4); room4(w, S, c, 9.7, dt); watches(w, 'Berit', P); if (c < 14) watches(w, 'Noor', P);
      if (S.noor === 'restore') { S.lift = lifted(S.c, [-1, 3, 7, 11, 15]); if (!S.music) for (const f of [-1, 3, 7, 11, 15]) once(S, 'f' + f, 2.4 + (f - 1) * SUNG4, () => foot(w)); }
      if (S.noor === 'remake') { falls(S); if (!S.music) once(S, 'rope1', LANDS - ahead(w), () => rope(w, LANDS - S.t)); }
      S.grip = S.noor !== 'leave' && c > 15.35 ? { of: P, step: S.rests ? 0 : 1, closed: c > 16.25 } : null; } },
  'mooring-piet-left': { len: 2.4 + 16 * SUNG4 + .6,
    init(w, S) { S.noor = w.noor4 || 'restore'; S.on = { Piet: S.noor === 'leave' ? { x: 5.85, z: 1.3, face: .1 } : w.set.at.bench2, Berit: { x: 3.9, z: 2.1, face: .1 } /* in front of nobody: Piet counts with his lips, and it is Bruno who asks when he comes on */, Noor: { x: 8.8, z: 1.4, face: Math.PI - .1 } }; S.sit = S.noor === 'leave' ? null : 'bench2'; S.light = 0; S.x = 7.15; S.z = 1.9; if (S.noor === 'remake') S.rope = { drop: 0, end: [6, .03, 1.5] }; },
    frame(w, S) {
      S.light = smooth(0, 1.4, S.t); S.c = 1 + (S.t - 2.4) / SUNG4; const at = { x: S.x, z: S.z }; for (const n of ['Berit', 'Noor', 'Piet']) watches(w, n, at, .4); S.lips = S.c >= 1 && S.c < 17 ? Math.floor(S.c) : 0;
      const lead = ahead(w);
      if (S.noor === 'restore') { S.lift = lifted(S.c, [-1]); once(S, 'foot', Math.max(0, .8 - lead), () => foot(w, Math.max(0, .8 - S.t))); } if (S.noor === 'remake') { falls(S); once(S, 'rope1', Math.max(0, LANDS - lead), () => rope(w, Math.max(0, LANDS - S.t))); } } },
  'mooring-piet-remade': { len: 2.4 + 12 * SUNG4 + 4 * SUNG4 * 1.5,
    init(w, S) { S.place = piet(w, MID); S.noor = w.noor4 || 'restore'; S.tied = S.noor === 'leave'; S.on = { Piet: begins4(w, 2183, S.place), Berit: SEES, Noor: S.tied ? { x: 7.35, z: .4, face: Math.PI - .5 } : { x: 8.6, z: 1.2, face: Math.PI - .1 } }; S.rope = { drop: 0, his: 1 }; S.c = -2; S.stands = 1; },
    frame(w, S, dt) {
      S.c = S.t < 12 ? 1 + (S.t - 2.4) / SUNG4 : 13 + (S.t - 12) / (SUNG4 * 1.5); const c = clamp(S.c, 1, 16.95), P = w.people.Piet.b; S.stands = S.t < 2.4 - START; dances(w, S, frame4(c), .4); room4(w, S, c, S.tied ? 9.7 : 9.3, dt); watches(w, 'Berit', P); watches(w, 'Noor', P);
      falls(S); S.rope.mine = c < 1.3; if (!S.tied && S.t > 2.6 && !S.away) S.away = step5(w, w.people.Noor.b, S.back ||= { x: 10.6, z: 1.2, face: Math.PI - .1, v: 1 }, dt); /* out of the way of his leg */ if (!S.music) once(S, 'rope1', LANDS - ahead(w), () => rope(w, LANDS - S.t)); } },
};

export function begin4(w, id, memory, music) {
  const D = WATCHED4[id]; if (!D || !w.people?.Piet) return false; endWatch4(w); w.focus4 = 'both'; /* and when it is over, the picture stays with the two of them */ w.touching = null; w.path = null; w.walks4 = {}; const S = w.watch4 = w.watch3 = { id, D, t: 0, done: 0, music }; w.sound.memory(memory ?? .1);
  w.finale = { id, kind: 'watched4', t: 0, len: D.len, c: 0, paint: 0, me: { q: 0, started: true, prints: [] }, set: {}, prints: [], passed: [] }; if (!w.bout) w.b.release(); w.b.clip4 = null; D.init(w, S); return true;
}
export const bodyOf4 = (w, n) => n === 'Berit' ? w.b : w.people[n]?.b;
function gather(w, S, dt) {
  S.wait = (S.wait || 0) + dt; let all = true;
  for (const n in S.on) { const b = bodyOf4(w, n), o = (S.walk ||= {})[n] ||= { ...S.on[n], v: 1.35 }; if (!b) continue; if (S.sit && n === 'Piet' && b.chair > .5) { b.want.chair = 1; continue; } for (const k of ['sit', 'chair', 'fold']) b.want[k] = 0; if (Math.max(b.sit, b.chair) > .12) { all = false; continue; } const near = step5(w, b, o, dt); if (!near) o.ok = 0; else { b.look = null; if (at5(b, S.on[n])) o.ok = 1; if (S.sit && n === 'Piet') { b.seatY = .43; b.want.chair = 1; b.face = S.on[n].face; } } if (!o.ok) all = false; }
  if (!all && S.wait < 14) return false; S.ready = 1; if (S.music && !/restored|remade/.test(S.id)) w.sound.cue(S.music, { from: 0, now: true }); return true;
}
export function watch4On(w, dt) {
  const S = w.watch4, F = w.finale; if (!S) return; const mine = F?.kind === 'watched4', skip = mine && F.t >= F.len;
  if (!S.ready) { if (skip) { S.ready = 1; S.t = S.D.len; S.done = w.t; w.finale = null; if (S.id === 'mooring-piet-left') S.light = 1; endWatch4(w, 1); return; } if (!gather(w, S, dt)) return; }
  if (S.done) return; if (S.D.lead && !skip && (S.led = (S.led || 0) + dt) < S.D.lead) { S.stands = 0; S.D.frame(w, S, 0); return; } /* out of standing, into the shape it begins with */ if (skip) S.t = Math.max(S.t, S.D.len); S.t += dt;
  if (S.music && /restored|remade/.test(S.id)) {
    const startAt = Math.max(0, .8 - .06 - (w.sound.score?.latency?.() || 0));
    if (!S.cue4 && S.t >= startAt && !skip) { S.cue4 = 1; w.sound.cue(S.music, { from: 0, now: true, ...stageOpts(S) }); }
    if (S.cue4 && !skip && w.sound.playing(S.music) && w.sound.score?.context?.state === 'running') {
      const c = w.sound.counts();
      if (c != null && c >= 0 && c < 18) {
        const p = 2 * c, want = .8 + (S.id === 'mooring-piet-remade' ? (p <= 28 ? p * .4 : 11.2 + (p - 28) * .6) : p * .4);
        S.t = Math.max(0, S.t + clamp(want - S.t, -dt * .6, dt * .6));
      }
    }
  }
  S.D.frame(w, S, dt); if (mine) F.t = Math.min(F.len, S.t);
  if (S.t >= S.D.len && !S.rests) { S.rests = 1; S.restAt = S.t; return; } /* it is danced: he comes to rest, and then it is over */
  if (S.rests && S.t > S.restAt + .1 && atRest(w) || S.t > S.D.len + 4) { S.done = w.t; S.lift = 0; S.lips = 0; for (const n of ['Piet', 'Noor']) if (S.sit && n === 'Piet') (w.shown.who ||= {}).Piet = S.sit; else stay4(w, n); /* or seat4 would take him back to where he sat before, which is in the light */ if (mine) w.finale = null; if (/sorry|help/.test(S.id)) endWatch4(w); }
}
// they stand where it has left them, and that is where they are from now on
export function endWatch4(w, quick) {
  const S = w.watch4; if (!S) return; if (!quick || S.id !== 'mooring-piet-left') w.watch4 = w.watch3 = null; for (const n of ['Berit', 'Piet', 'Noor']) { const b = bodyOf4(w, n); if (!b) continue; if (b.clip4?.own === S) b.clip4 = null; b.look = null; b.hands = { l: null, r: null }; if (n !== 'Berit') { if (S.sit && n === 'Piet') (w.shown.who ||= {}).Piet = S.sit; else if (S.ready) stay4(w, n); } } if (w.finale?.kind === 'watched4') w.finale = null;
}
// as many of them as the picture is wide enough for, the one who matters most first: two who stand seven metres apart used to be cut off at either edge, and one of them was he who danced
const fits = (w, list) => { const L = []; let a = 1e9, b = -1e9; for (const q of list) { const V = w.at(q[0].z), a1 = Math.min(a, V.x(q[0].x - q[1])), b1 = Math.max(b, V.x(q[0].x + q[2])); if (L.length && b1 - a1 > w.W) continue; a = a1; b = b1; L.push(q); } return w.hold_(L, .5); };
export function watch4View(w) {
  const S = w.watch4; if (!S) return null; const P = w.people.Piet.b, N = w.people.Noor.b, id = S.id; if (id === 'mooring-piet-left') return w.hold_([[{ x: 3.9, z: 2.1 }, .4, 0], [{ x: 8.8, z: 1.4 }, 0, .4]], .5); if (/restored/.test(id) || /remade/.test(id) && !S.tied && S.c < 3) return fits(w, [[P, .8, .8], [N, .5, .5], [w.b, .35, .35]]); if (/remade/.test(id) && S.c < 7) return fits(w, [[P, .8, .8], [w.b, .35, .35]]); return fits(w, [[P, 1.6, 2.1], ...(/remade/.test(id) ? [[w.b, .35, .35]] : [])]); /* the picture goes along with him */
}
export { farEnd };
