// What is watched in chapter two: the tracked passage on whoever it is, from any count to any count, starting so many counts late. One entry in WATCHED for each dance id in the story.
//   cast   { who: a name in w.people, or 'Berit', or ghost: one of the seven of twenty years ago, or lamp: a light and nobody, or glass: 1 for Casimir seen through the window
//            x, z: where they stand at `from`; late: counts after the first; from, to: the counts they dance; turn: degrees; hold: 13 is held until everybody is up }
//   pace   seconds to a count. SUNG is with its music, OWN is the dance's own speed (clip.js)
//   sung   1: its music is at its pace, though that isn't SUNG, and the dancers are drawn on to it
//   lead   counts of the music before the first count is danced, in which whoever it is gets up and walks to where they begin, in sight. The music is begun that much before the same place in the phrase
//   walk(w, cast)  everybody goes to where they begin, in sight, and it begins when the last of the cast is there. They have mostly gone already, at `# act: places` in the story: chapter2-walk.js
//   Everybody stands before their first count, and comes to rest after their last; the page goes on when they have (rest.js)
//   keeps  1: its last shape is what is talked about next. It is held while that is said, for `stay` seconds or until the story has done with it (tell in chapter2.js), and then they come to rest
//   more   counts it goes on after the last of them has done, before the page may go on. free: the page may go on after so many counts, and they dance to the end by themselves
//   before(w)  what is put in place first, behind a held picture
// While one is on, w.finale is set, and the page does what it does for the last dance of chapter one: it waits, says so, and M goes to the end.
import { clamp, lerp, smooth, rgba, INK, line } from './draw.js';
import { atRest, START } from './rest.js';
import { REMEMBERED } from './company.js';
import { YOUNG_AMBROSE } from './chapter2-people.js';
import { LEAD, BESIDE } from './lead.js';
import { start, row, beside } from './chapter2-walk.js';
import { frameAt, countAt, poseAt, reach, OWN, SUNG } from './clip.js';

// THE PORTERS. They are all on one count, and it is Berit's: she teaches it them by holding it. Each does it in their own way, and nobody is a whole count off
//   late   counts behind her. small: how much of it is only marked, 0 to 1, by smaller() in passage.js, as Ambrose does the five in chapter one: the leg goes less high, the arms less far, the steps are the same
//   learnt how much of both is left: all of it on her first count, half by ten, and a third when they dance it for good after the decision
const WAYS = { Wen: [.05, .1], Mags: [.2, .5], Oskar: [.42, .42], Porter1: [.16, .3], Porter2: [.3, .38], Porter3: [.12, .25], Porter4: [.34, .45], Porter5: [.24, .33] }, SHOWN = .33;
export const learnt = c => lerp(1, .5, smooth(1, 10, c)), lateOf = (n, k) => (WAYS[n]?.[0] || 0) * k;
export function wayOf(n, k, place) { const s = WAYS[n]?.[1]; if (!s) return place; place.much = s * k; place.own ||= (w, q) => { if (place.much > .01) q.set(w.passage.smaller(q, place.much, place.made ||= new Float32Array(q.length))); }; return place; }
// where they stand is where she put them (lead.js): a loose shoal round the mark `four`, which is hers. as: who is on which mark, when it is not as she put them; late: who is later than their own way
function together(w, as = {}, late = {}) { const at = { one: 'Wen', seven: 'Mags', ten: 'Oskar', ...as }, m = w.set.marks, put = (who, x, z) => ({ who, x, z, late: late[who] ?? lateOf(who, SHOWN), much: SHOWN, from: 1, to: 13.98, hold: 1 }); return [...Object.entries(at).map(([k, who]) => put(who, m[k].x, m[k].z)), ...LEAD.flatMap(L => L.with.map(n => put(n, m[L.mark].x + BESIDE[n][0], m[L.mark].z + BESIDE[n][1])))]; }
export const WATCHED = {
  'herring-warped': { cast: w => [{ who: 'Casimir', x: 5.4, z: 1.75, turn: 12, from: 8, to: 12.94 }], lead: 3, more: 1, keeps: 1 /* the bow */, stay: 3, pace: SUNG, follow: 1, before(w) { w.b.release(); w.b.place(1.45, w.set.z[1], .1); w.b.face = .1; w.goes('Casimir', null); const C = w.people.Casimir.b; C.place(2.13, 1.15, 0); C.face = 0; } },
  'herring-alone': { cast: () => [{ glass: 1, x: -.6, z: 0, from: 10 /* both feet are on the floor. It was 10.4, in the middle of the kick */, to: 13.98, ref: 11.6, hold: 1 }], more: 1, stay: 99, pace: OWN, walk(w) { w.b.face = Math.PI + .5; } /* she has been walked to the glass, by a choice with that place */ },
  'count-lost': { cast: w => crowd(w, w.canon?.c ?? 7.83), more: 0, stay: 1.5, pace: SUNG * 2.2, lost: 1 },
  'herring-restored': { cast: w => together(w, { four: 'Casimir' }, { Mags: .6 }), walk: start, more: 2.4, stay: 12, pace: SUNG },
  'herring-left': { cast: () => Array.from({ length: 7 }, (_, i) => ({ lamp: i, x: 2.1 + (i * 3 % 7) * .5, z: 1.7 + i * .2 /* well out on the floor: the porters are in the dark along the back (row() in chapter2-walk.js), and no pool comes to anybody's feet */, late: i * .06, from: 1, to: 13.98 })), more: 1.5, stay: 14, pace: OWN, dark: 1, walk(w) { row(w); beside(w); } },
  'herring-remade': { cast: w => together(w, { four: 'Mags', one: 'Casimir', seven: 'Wen' }), walk: start, more: 4, keeps: 1 /* "Is that the end?" "Not yet." */, stay: 12, sung: 1, pace: OWN * 1.5 },
  'herring-last': { cast: w => [{ who: 'Berit', x: w.b.x, z: w.b.z, from: 12.96, to: 13.98, turn: 180 }], more: 1, stay: 1e9, pace: OWN },
};
// the porters while she dances it in the middle of them. c is her count, and it is theirs, until she loses it on seven: then they go on by themselves, slowly, because that is how it is to be lost, and they are on ten when she stops
export const theirs = c => c < 7 ? c : 7 + (c - 7) * 3.5;
export function crowd(w, c) { const m = w.set.marks, t = w.canon?.whole ? c : theirs(c) /* whole: a run in which the count is not lost (top.js), so they go with her to thirteen */, k = learnt(t); return LEAD.flatMap(L => [L.who, ...L.with].map(who => ({ who, x: m[L.mark].x + (BESIDE[who]?.[0] || 0), z: m[L.mark].z + (BESIDE[who]?.[1] || 0), late: 1 - t + lateOf(who, k), much: k, from: 1, to: w.canon?.whole ? 13.98 : 10.98 }))); }

export const castOf = (w, id) => WATCHED[id].cast(w);

export function begin(w, id, memory) {
  const D = WATCHED[id]; if (!D) return false; endWatch(w); w.touching = null; w.path = null; w.lit2 = null; const S = w.watch = { id, D, c: D.lost ? 1e-3 : -(D.lead || 0), /* the lost count goes straight on from the round, and waits for no music */ wait: 0, a: 0, cast: null, memory, done: 0, music: w.dance2 || null }; w.dance2 = null; w.sound.memory(memory ?? .1); w.finale = { id, kind: 'watched', t: 0, len: 1e3, c: 0, paint: 0, me: { q: 0, started: true, prints: [] }, set: {}, prints: [], passed: [] };
  const lay = () => { if (w.watch !== S) return; if (!w.risen) D.before?.(w); S.cast = D.cast(w).map(o => ({ late: 0, turn: 0, ...o, place: { x: o.x, z: o.z, ref: frameAt(o.ref ?? o.from), turn: o.turn || 0, scale: o.ghost ? REMEMBERED[o.ghost] ? 1 : 1.05 : body(w, o)?.scale || 1 } })); for (const o of S.cast) if (o.much) wayOf(o.who, o.much, o.place); D.walk?.(w, S.cast); S.end = Math.max(...S.cast.map(o => o.late + o.to - o.from)); w.finale.len = (S.end + D.more) * D.pace; if (D.free) S.free = D.free; S.ends = ends(w, S); w.risen = null; };
  if (D.lead && w.sound.now().id) w.sound.cue(w.sound.now().id, { from: 3 * (D.cast(w)[0].from - 1 - D.lead) }); if (D.before && !w.risen) w.cut(lay, .5); else lay(); return true; /* w.risen: he is in the lunge that Herring begins in (rise.js), so the picture is not held and he goes on from there */
}
export const inGlass = w => { const o = WATCHED['herring-alone'].cast()[0], q = new Float32Array(w.m.n * 3), s = poseAt(w, frameAt(o.from), { x: o.x, z: o.z, ref: frameAt(o.ref), turn: 0, scale: 1.05 }, q); return { x: s.x, z: s.z, face: w.passage.heading(q) }; }; /* where he stands, behind the glass, before he dances the end again */
const body = (w, o) => o.glass ? w.behind : o.who === 'Berit' ? w.b : o.who ? w.people[o.who]?.b : null;
function ends(w, S) { const L = []; for (const o of S.cast) { if (o.glass) continue; const R = reach(w, o.from, o.to, o.turn, o.place.scale); const m = o.lamp != null ? .5 : 1.1; /* an arm's length past where the hips go: at .7 two of them were half out of the picture */ L.push([{ x: o.x + R.x0, z: o.z }, m, 0], [{ x: o.x + R.x1, z: o.z }, 0, m]); } return L; }

// Skipped with M: nobody is put where the dance would have left them. They stop where they are in it and walk there, a little quicker than they walk otherwise, and stand, or take up the last of it on arriving if that is what is talked about (keeps)
function toEnd(w, S) {
  S.on = 1; S.skipped = 1e-3; const T = new Float32Array(w.m.n * 3); for (const o of S.cast) { const b = o.who && o.who !== 'Berit' && body(w, o); if (!b) continue; const f = frameAt(o.to), e = poseAt(w, f, o.place, T); w.goes(o.who, null); if (Math.hypot(e.x - b.x, e.z - b.z) < .3) continue; b.clip = null; w.goes(o.who, { x: e.x, z: e.z, v: 1.8, face: w.passage.heading(T), free: 1 }); }
}
export function watchOn(w, dt) {
  const S = w.watch, F = w.finale; if (!S?.cast) return; const D = S.D;
  if (F?.t >= F?.len && F.kind === 'watched') { if (S.music) { w.sound.cue(S.music); S.music = null; } if (S.c < S.end - 1) toEnd(w, S); S.c = Math.max(S.c, S.end + D.more); } /* skipped with M, or done */
  if (!S.on) { // everybody in place, and then the music's first note
    S.wait += dt; const id = w.sound.now().id, m = id && w.sound.place(), there = S.cast.every(o => !w.walks?.[o.who]) || S.wait > 7; if (there && S.music) { w.sound.cue(S.music); S.music = null; S.wait = 0; return; } /* its music was kept back (tell in chapter2.js) until they had walked to their places: begun at the line, it was a count ahead of them all the way, and ended a count before they did */ if (there && (S.c > 0 || !id || m?.started || S.wait > 6 || !m && S.wait > 1.5)) { S.on = 1; S.c0 = m ? Math.ceil(m.since * 2 / 3 - .15) + (D.lead || 0) : null; S.id0 = id; S.sent = D.lead ? 0 : 1; if (S.c0 == null && !(S.c > 0) && !D.lead && S.cast.some(o => body(w, o))) S.c = -START / D.pace; /* no music: a breath to go into it */ }
  } else if (!S.done || S.c < S.end) {
    S.c += dt / D.pace;
    if (S.c0 != null && (D.pace === SUNG || D.sung) && w.sound.now().id === S.id0) { const m = w.sound.place(); if (m) { const d = m.since * 2 / 3 - S.c0 - S.c; if (Math.abs(d) < 3) S.c += clamp(d, -dt * .3, dt * .3); } } /* drawn on to the music, and nothing jumps */
  }
  if (S.on && !S.sent && !S.skipped && S.cast.every(o => { const c = body(w, o)?.comes; return !c || c.t > c.len * .8 || w.t - c.at > .3; })) { S.sent = 1; for (const o of S.cast) { const b = body(w, o), left = (o.late - S.c) * D.pace - START; w.goes(o.who, { x: o.x, z: o.z, v: clamp(Math.hypot(o.x - b.x, o.z - b.z) / Math.max(.5, left - .5), 1.75, 2.6), face: w.passage.heading(w.m.at(frameAt(o.from) / w.m.fps)) }); } } /* he has got up first */
  if (S.skipped && !S.there) { S.skipped += dt; S.there = S.skipped > 6 || S.cast.every(o => !w.walks?.[o.who]); }
  S.a = clamp(S.a + (S.gone ? -dt / 1.2 : dt / .8)); if (F?.kind === 'watched') { F.t = Math.min(F.len, S.c * D.pace); F.c = S.c; F.paint = clamp(F.paint + dt / .8); }
  for (const o of S.cast) {
    const k = clamp(o.from + S.c - o.late, o.from, o.to); o.c = k; o.f = frameAt(k); const b = body(w, o); if (b) { if (S.rests) { if (b.clip?.own === S) b.clip = null; } else if (S.on && !S.gone && S.c > o.late - START / D.pace && !(S.skipped && w.walks?.[o.who] && !S.there)) { if (w.walks?.[o.who]) w.goes(o.who, null); b.clip = { f: o.f, place: o.place, own: S, loud: o.glass ? 0 : o.who === 'Berit' ? .4 : .2 }; } } else if (o.ghost) { o.pose ||= new Float32Array(w.m.n * 3); o.at = poseAt(w, o.f, o.place, o.pose); o.a = S.a * smooth(o.late - 1.1, o.late - .2, S.on ? S.c + (o.late ? 0 : 1) : 0); } else if (o.lamp != null) { o.pose ||= new Float32Array(w.m.n * 3); o.at = poseAt(w, o.f, o.place, o.pose); o.a = (S.gone ? S.a : 1) * smooth(o.late - .1, o.late + .3, S.c); } else o.pose = null;
  }
  if (D.lost && w.canon) { const b = w.b; b.look = { x: b.x + Math.sin(w.t * 1.1) * 3, y: 1.5, z: b.z + 1 }; b.face = Math.PI / 2 - Math.sin(w.t * .8) * 1.3; }
  if (!S.rests && !D.keeps && S.c >= S.end + D.more) { S.rests = 1; S.restAt = w.t; }
  if (!S.done && (!S.skipped || S.there) && (S.rests ? w.t > S.restAt + .1 && (atRest(w) || w.t > S.restAt + 4) : S.c >= S.end + D.more || S.free && S.c > S.free)) { S.done = w.t; if (F?.kind === 'watched') w.finale = null; if (D.lost) w.canon = null; }
  if (S.done && !S.gone && S.c >= S.end && w.t - S.done > D.stay) endWatch(w);
  if (S.gone && S.a <= 0) w.watch = null;
}
export function endWatch(w) { const S = w.watch; if (!S || S.gone) return; S.gone = 1; for (const o of S.cast || []) { const b = body(w, o); if (b?.clip?.own === S) b.clip = null; } if (w.finale?.kind === 'watched') w.finale = null; }
export const watchView = w => { const S = w.watch; if (S?.D.follow && !S.gone && S.cast) { const b = body(w, S.cast[0]), near = Math.abs(w.b.x - b.x) < 3.4; /* she is kept in the picture while she watches from close by, and is not cut in half by its edge */ return w.hold_(near ? [[b, 1.1, 1.1], [w.b, .5, .5]] : [[b, 1.1, 1.1]], .46); } const L = S && !S.gone ? S.cast?.map(o => body(w, o)).filter(Boolean) : null; if (L?.length > 1) return w.hold_(L.map(b => [b, .9, .9]), .46); /* so many go further than a picture is wide: it goes with them, or the last two are half out of it at the right */ return S && !S.gone && S.ends?.length ? w.hold_(S.ends, .46) : null; };
export const DARK = 50; /* the dark of herring-left is drawn over everybody who watches, and the lamps after it: the crowd is unlit, and what is lit is empty */
export function watchAt(w, front, g) {
  const S = w.watch; if (!S?.cast) return; S.cast.forEach((o, i) => { if (!o.at || !(o.a > .01)) return; const V = w.at(o.at.z);
    if (o.ghost) front.push([o.at.z, () => { const who = { chair: 0, lie: 0 }; if (o.a > .5) w.stand(g, V, who, o.at); w.pastel.draw(g, 'seven-' + o.ghost, o.pose, o.at, V, REMEMBERED[o.ghost] || YOUNG_AMBROSE, o.a, { t: w.t + i * .0067, res: w.res(), tall: 2.62 }); }]);
    else if (o.lamp != null) front.push([DARK + 1 + o.at.z, () => lampAt(w, g, V, o)]); });
}
function lampAt(w, g, V, o) { // a lamp hung over nobody, its light on the boards, going where a dancer would
  const x = V.x(o.at.x), y = V.y(0, o.at.z), S = V.S, top = V.y(2.35, o.at.z), up = V.y(5, o.at.z), a = o.a; g.save(); g.globalCompositeOperation = 'lighter'; const c = g.createLinearGradient(0, top, 0, y); c.addColorStop(0, `rgba(255,214,130,${.30 * a})`); c.addColorStop(.3, `rgba(255,214,130,${.09 * a})`); c.addColorStop(.5, `rgba(255,214,130,${.03 * a})`); c.addColorStop(1, `rgba(255,214,130,${.03 * a})`); /* hardly there from the shoulders down: whoever stands behind a beam stays solid and dark, and it is the boards that are lit */ g.fillStyle = c; g.beginPath(); g.moveTo(x - .05 * S, top); g.lineTo(x + .05 * S, top); g.lineTo(x + .42 * S, y); g.lineTo(x - .42 * S, y); g.fill();
  g.translate(x, y); g.scale(1, .3); const r = g.createRadialGradient(0, 0, 0, 0, 0, .5 * S); r.addColorStop(0, `rgba(255,214,130,${.6 * a})`); r.addColorStop(.75, `rgba(255,200,110,${.4 * a})`); r.addColorStop(1, 'rgba(255,190,90,0)'); g.fillStyle = r; g.beginPath(); g.arc(0, 0, .5 * S, 0, 7); g.fill(); g.restore();
  line(g, [[x, up], [x, top]], { w: 1.2, seed: 3 + o.lamp, straight: true }); g.fillStyle = rgba('#3a2f28', 1); g.beginPath(); g.moveTo(x - .05 * S, top - .08 * S); g.lineTo(x + .05 * S, top - .08 * S); g.lineTo(x + .11 * S, top); g.lineTo(x - .11 * S, top); g.fill(); g.fillStyle = `rgba(255,226,150,${a})`; g.beginPath(); g.arc(x, top + .015 * S, .045 * S, 0, 7); g.fill(); }
