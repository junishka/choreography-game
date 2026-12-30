// What is watched in chapter two: the tracked passage on whoever it is, from any count to any count, starting so many counts late. One entry in WATCHED for each dance id in the story.
//   cast   { who: a name in w.people, or 'Berit', or ghost: one of the seven of twenty years ago, or lamp: a light and nobody, or glass: 1 for Casimir seen through the window
//            x, z: where they stand at `from`; late: counts after the first; from, to: the counts they dance; turn: degrees; hold: 13 is held until everybody is up }
//   pace   seconds to a count. SUNG is with its music, OWN is the dance's own speed (clip.js)
//   sung   1: its music is at its pace, though that isn't SUNG, and the dancers are drawn on to it
//   lead   counts of the music before the first count is danced, in which whoever it is gets up and walks to where they begin, in sight. The music is begun that much before the same place in the phrase
//   set    1: they are put in their places behind the held picture
//   more   counts it goes on after the last of them has done, before the page may go on. free: the page may go on after so many counts, and they dance to the end by themselves
//   before(w)  what is put in place first, behind a held picture
// While one is on, w.finale is set, and the page does what it does for the last dance of chapter one: it waits, says so, and M goes to the end.
import { clamp, lerp, smooth, rgba, INK, line } from './draw.js';
import { REMEMBERED } from './company.js';
import { YOUNG_AMBROSE } from './chapter2-people.js';
import { LEAD, BESIDE } from './lead.js';
import { frameAt, countAt, poseAt, reach, OWN, SUNG } from './clip.js';

const stageSide = (w, x = 9.15) => { w.b.release(); w.b.place(x, w.set.z[1], Math.PI + .3); w.b.face = Math.PI - .35; w.goes('Pell', null); };
const row = (w, names, x0 = 1.9, dx = .95, z = .35) => names.forEach((n, i) => { const P = w.people[n]; if (!P) return; w.goes(n, null); P.path = null; P.b.place(x0 + i * dx, z, 1.2); P.b.face = 1.2; });
const REST = c => ['Casimir', 'Wen', 'Mags', 'Oskar', 'Porter1', 'Porter2', 'Porter3', 'Porter4', 'Porter5'].filter(n => !c.includes(n));
// THE PORTERS. They are all on one count, and it is Berit's: she teaches it them by holding it. Each does it in their own way, and nobody is a whole count off
//   late   counts behind her. small: how much of it is only marked, 0 to 1, by smaller() in passage.js, as Ambrose does the five in chapter one: the leg goes less high, the arms less far, the steps are the same
//   learnt how much of both is left: all of it on her first count, half by ten, and a third when they dance it for good after the decision
const WAYS = { Wen: [.05, .1], Mags: [.2, .5], Oskar: [.42, .42], Porter1: [.16, .3], Porter2: [.3, .38], Porter3: [.12, .25], Porter4: [.34, .45], Porter5: [.24, .33] }, SHOWN = .33;
export const learnt = c => lerp(1, .5, smooth(1, 10, c)), lateOf = (n, k) => (WAYS[n]?.[0] || 0) * k;
export function wayOf(n, k, place) { const s = WAYS[n]?.[1]; if (!s) return place; place.much = s * k; place.own ||= (w, q) => { if (place.much > .01) q.set(w.passage.smaller(q, place.much, place.made ||= new Float32Array(q.length))); }; return place; }
// where they stand is where she put them (lead.js): a loose shoal round the mark `four`, which is hers. as: who is on which mark, when it is not as she put them; late: who is later than their own way
function together(w, as = {}, late = {}) { const at = { one: 'Wen', seven: 'Mags', ten: 'Oskar', ...as }, m = w.set.marks, put = (who, x, z) => ({ who, x, z, late: late[who] ?? lateOf(who, SHOWN), much: SHOWN, from: 1, to: 13.98, hold: 1 }); return [...Object.entries(at).map(([k, who]) => put(who, m[k].x, m[k].z)), ...LEAD.flatMap(L => L.with.map(n => put(n, m[L.mark].x + BESIDE[n][0], m[L.mark].z + BESIDE[n][1])))]; }
export const WATCHED = {
  'herring-warped': { cast: w => [{ who: 'Casimir', x: 5.4, z: 1.2, from: 8, to: 12.94 }], lead: 3, more: 1, stay: 5.5, pace: SUNG, follow: 1, before(w) { w.b.release(); w.b.place(1.45, w.set.z[1], .1); w.b.face = .1; w.goes('Casimir', null); const C = w.people.Casimir.b; C.place(2.13, 1.15, 0); C.face = 0; } },
  'herring-alone': { cast: () => [{ glass: 1, x: -.6, z: 0, from: 10.4, to: 13.98 }], more: 1, stay: 99, pace: OWN, before(w) { w.b.release(); w.b.place(w.set.watch, w.set.z[1], Math.PI + .5); w.b.face = Math.PI + .5; } },
  'count-lost': { cast: w => crowd(w, w.canon?.c ?? 7.83), more: 0, stay: 1.5, pace: SUNG * 2.2, lost: 1 },
  'herring-restored': { cast: w => together(w, { four: 'Casimir' }, { Mags: .6 }), set: 1, more: 2.4, stay: 12, pace: SUNG, before(w) { stageSide(w); } },
  'herring-left': { cast: () => Array.from({ length: 7 }, (_, i) => ({ lamp: i, x: 2.1 + (i * 3 % 7) * .5, z: 1.0 + i * .22, late: i * .06, from: 1, to: 13.98 })), more: 1.5, stay: 14, pace: OWN, dark: 1, before(w) { row(w, REST([]).slice(1), 1.6, .9, .6); stageSide(w); const C = w.people.Casimir; w.goes('Casimir', null); C.b.place(8.4, w.set.z[0], Math.PI); C.b.face = Math.PI - .4; } },
  'herring-remade': { cast: w => together(w, { four: 'Mags', one: 'Casimir', seven: 'Wen' }), set: 1, more: 4, stay: 12, sung: 1, pace: OWN * 1.5, before(w) { stageSide(w); } },
  'herring-last': { cast: w => [{ who: 'Berit', x: w.b.x, z: w.b.z, from: 12.96, to: 13.98, turn: 180 }], more: 1, stay: 1e9, pace: OWN },
};
// the porters while she dances it in the middle of them. c is her count, and it is theirs, until she loses it on seven: then they go on by themselves, slowly, because that is how it is to be lost, and they are on ten when she stops
export const theirs = c => c < 7 ? c : 7 + (c - 7) * 3.5;
export function crowd(w, c) { const m = w.set.marks, t = w.canon?.whole ? c : theirs(c) /* whole: a run in which the count is not lost (top.js), so they go with her to thirteen */, k = learnt(t); return LEAD.flatMap(L => [L.who, ...L.with].map(who => ({ who, x: m[L.mark].x + (BESIDE[who]?.[0] || 0), z: m[L.mark].z + (BESIDE[who]?.[1] || 0), late: 1 - t + lateOf(who, k), much: k, from: 1, to: w.canon?.whole ? 13.98 : 10.98 }))); }

export function begin(w, id, memory) {
  const D = WATCHED[id]; if (!D) return false; endWatch(w); w.touching = null; w.path = null; w.lit2 = null; const S = w.watch = { id, D, c: D.lost ? 1e-3 : -(D.lead || 0), /* the lost count goes straight on from the round, and waits for no music */ wait: 0, a: 0, cast: null, memory, done: 0 }; w.sound.memory(memory ?? .1); w.finale = { id, kind: 'watched', t: 0, len: 1e3, c: 0, paint: 0, me: { q: 0, started: true, prints: [] }, set: {}, prints: [], passed: [] };
  const lay = () => { if (w.watch !== S) return; if (!w.risen) D.before?.(w); S.cast = D.cast(w).map(o => ({ late: 0, turn: 0, ...o, place: { x: o.x, z: o.z, ref: frameAt(o.from), turn: o.turn || 0, scale: o.ghost ? REMEMBERED[o.ghost] ? 1 : 1.05 : body(w, o)?.scale || 1 } })); for (const o of S.cast) if (o.much) wayOf(o.who, o.much, o.place); if (D.set) for (const o of S.cast) { const b = body(w, o); if (!b) continue; w.goes(o.who, null); b.release(); b.clip = b.clipWas = b.clipFade = null; b.place(o.x, o.z, .3); b.face = .3; } /* behind the held picture: they are seen standing in their places, and begin from there */ S.end = Math.max(...S.cast.map(o => o.late + o.to - o.from)); w.finale.len = (S.end + D.more) * D.pace; if (D.free) S.free = D.free; S.ends = ends(w, S); w.risen = null; };
  if (D.lead && w.sound.now().id) w.sound.cue(w.sound.now().id, { from: 3 * (D.cast(w)[0].from - 1 - D.lead) }); if (D.before && !w.risen) w.cut(lay, .5); else lay(); return true; /* w.risen: he is in the lunge that Herring begins in (rise.js), so the picture is not held and he goes on from there */
}
const body = (w, o) => o.who === 'Berit' ? w.b : o.who ? w.people[o.who]?.b : null;
function ends(w, S) { const L = []; for (const o of S.cast) { if (o.glass) continue; const R = reach(w, o.from, o.to, o.turn, o.place.scale); const m = o.lamp != null ? .5 : .7; L.push([{ x: o.x + R.x0, z: o.z }, m, 0], [{ x: o.x + R.x1, z: o.z }, 0, m]); } return L; }

export function watchOn(w, dt) {
  const S = w.watch, F = w.finale; if (!S?.cast) return; const D = S.D;
  if (F?.t >= F?.len && F.kind === 'watched') S.c = Math.max(S.c, S.end + D.more); /* skipped with M, or done */
  if (!S.on) { // everybody in place, and then the music's first note
    S.wait += dt; const id = w.sound.now().id, m = id && w.sound.place(), there = S.cast.every(o => !w.walks?.[o.who]) || S.wait > 7; if (there && (S.c > 0 || !id || m?.started || S.wait > 6 || !m && S.wait > 1.5)) { S.on = 1; S.c0 = m ? Math.ceil(m.since * 2 / 3 - .15) + (D.lead || 0) : null; S.id0 = id; if (D.lead) for (const o of S.cast) w.goes(o.who, { x: o.x, z: o.z, v: 1.75, face: w.passage.heading(w.m.at(frameAt(o.from) / w.m.fps)) }); }
  } else if (!S.done || S.c < S.end) {
    S.c += dt / D.pace;
    if (S.c0 != null && (D.pace === SUNG || D.sung) && w.sound.now().id === S.id0) { const m = w.sound.place(); if (m) { const d = m.since * 2 / 3 - S.c0 - S.c; if (Math.abs(d) < 3) S.c += clamp(d, -dt * .3, dt * .3); } } /* drawn on to the music, and nothing jumps */
  }
  S.a = clamp(S.a + (S.gone ? -dt / 1.2 : dt / .8)); if (F?.kind === 'watched') { F.t = Math.min(F.len, S.c * D.pace); F.c = S.c; F.paint = clamp(F.paint + dt / .8); }
  for (const o of S.cast) {
    const last = S.c >= S.end - .02 || !o.hold, k = clamp(o.from + S.c - o.late, o.from, o.to); o.c = k; o.f = frameAt(k); const b = body(w, o); if (b) { if (S.on && !S.gone && S.c > o.late - .5) { if (w.walks?.[o.who]) w.goes(o.who, null); b.clip = { f: o.f, place: o.place, own: S, loud: o.who === 'Berit' ? .4 : .2 }; } } else if (o.ghost) { o.pose ||= new Float32Array(w.m.n * 3); o.at = poseAt(w, o.f, o.place, o.pose); o.a = S.a * smooth(o.late - 1.1, o.late - .2, S.on ? S.c + (o.late ? 0 : 1) : 0); } else if (o.lamp != null) { o.pose ||= new Float32Array(w.m.n * 3); o.at = poseAt(w, o.f, o.place, o.pose); o.a = (S.gone ? S.a : 1) * smooth(o.late - .1, o.late + .3, S.c); } else o.pose = null;
  }
  if (D.lost && w.canon) { const b = w.b; b.look = { x: b.x + Math.sin(w.t * 1.1) * 3, y: 1.5, z: b.z + 1 }; b.face = Math.PI / 2 - Math.sin(w.t * .8) * 1.3; }
  if (!S.done && (S.c >= S.end + D.more || S.free && S.c > S.free)) { S.done = w.t; if (F?.kind === 'watched') w.finale = null; if (D.lost) w.canon = null; }
  if (S.done && !S.gone && S.c >= S.end && w.t - S.done > D.stay) endWatch(w);
  if (S.gone && S.a <= 0) w.watch = null;
}
export function endWatch(w) { const S = w.watch; if (!S || S.gone) return; S.gone = 1; for (const o of S.cast || []) { const b = body(w, o); if (b?.clip?.own === S) b.clip = null; } if (w.finale?.kind === 'watched') w.finale = null; }
export const watchView = w => { const S = w.watch; if (S?.D.follow && !S.gone && S.cast) { const b = body(w, S.cast[0]), near = Math.abs(w.b.x - b.x) < 3.4; /* she is kept in the picture while she watches from close by, and is not cut in half by its edge */ return w.hold_(near ? [[b, 1.1, 1.1], [w.b, .5, .5]] : [[b, 1.1, 1.1]], .46); } return S && !S.gone && S.ends?.length ? w.hold_(S.ends, .46) : null; };
export function watchAt(w, front, g) {
  const S = w.watch; if (!S?.cast) return; S.cast.forEach((o, i) => { if (!o.at || !(o.a > .01)) return; const V = w.at(o.at.z);
    if (o.ghost) front.push([o.at.z, () => { const who = { chair: 0, lie: 0 }; if (o.a > .5) w.stand(g, V, who, o.at); w.pastel.draw(g, 'seven-' + o.ghost, o.pose, o.at, V, REMEMBERED[o.ghost] || YOUNG_AMBROSE, o.a, { t: w.t + i * .0067, res: w.res(), tall: 2.62 }); }]);
    else if (o.lamp != null) front.push([o.at.z - 3, () => lampAt(w, g, V, o)]); });
}
function lampAt(w, g, V, o) { // a lamp hung over nobody, its light on the boards, going where a dancer would
  const x = V.x(o.at.x), y = V.y(0, o.at.z), S = V.S, top = V.y(2.35, o.at.z), up = V.y(5, o.at.z), a = o.a; g.save(); g.globalCompositeOperation = 'lighter'; const c = g.createLinearGradient(0, top, 0, y); c.addColorStop(0, `rgba(255,214,130,${.30 * a})`); c.addColorStop(1, `rgba(255,214,130,${.05 * a})`); g.fillStyle = c; g.beginPath(); g.moveTo(x - .05 * S, top); g.lineTo(x + .05 * S, top); g.lineTo(x + .42 * S, y); g.lineTo(x - .42 * S, y); g.fill();
  g.translate(x, y); g.scale(1, .3); const r = g.createRadialGradient(0, 0, 0, 0, 0, .5 * S); r.addColorStop(0, `rgba(255,214,130,${.6 * a})`); r.addColorStop(.75, `rgba(255,200,110,${.4 * a})`); r.addColorStop(1, 'rgba(255,190,90,0)'); g.fillStyle = r; g.beginPath(); g.arc(0, 0, .5 * S, 0, 7); g.fill(); g.restore();
  line(g, [[x, up], [x, top]], { w: 1.2, seed: 3 + o.lamp, straight: true }); g.fillStyle = rgba('#3a2f28', 1); g.beginPath(); g.moveTo(x - .05 * S, top - .08 * S); g.lineTo(x + .05 * S, top - .08 * S); g.lineTo(x + .11 * S, top); g.lineTo(x - .11 * S, top); g.fill(); g.fillStyle = `rgba(255,226,150,${a})`; g.beginPath(); g.arc(x, top + .015 * S, .045 * S, 0, 7); g.fill(); }
