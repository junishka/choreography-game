// What is watched in chapter two: the tracked passage on whoever it is, from any count to any count, starting so many counts late. One entry in WATCHED for each dance id in the story.
//   cast   { who: a name in w.people, or 'Berit', or ghost: one of the seven of twenty years ago, or lamp: a light and nobody, or glass: 1 for Casimir seen through the window
//            x, z: where they stand at `from`; late: counts after the first; from, to: the counts they dance; turn: degrees; hold: 13 is held until everybody is up }
//   pace   seconds to a count. SUNG is with its music, OWN is the dance's own speed (clip.js)
//   more   counts it goes on after the last of them has done, before the page may go on. free: the page may go on after so many counts, and they dance to the end by themselves
//   before(w)  what is put in place first, behind a held picture
// While one is on, w.finale is set, and the page does what it does for the last dance of chapter one: it waits, says so, and M goes to the end.
import { clamp, smooth, rgba, INK, line } from './draw.js';
import { REMEMBERED } from './company.js';
import { YOUNG_AMBROSE } from './chapter2-people.js';
import { frameAt, countAt, poseAt, reach, OWN, SUNG } from './clip.js';

const stageSide = (w, x = 9.15) => { w.b.release(); w.b.place(x, w.set.z[1], Math.PI + .3); w.b.face = Math.PI - .35; w.goes('Pell', null); };
const row = (w, names, x0 = 1.9, dx = .95, z = .35) => names.forEach((n, i) => { const P = w.people[n]; if (!P) return; w.goes(n, null); P.path = null; P.b.place(x0 + i * dx, z, 1.2); P.b.face = 1.2; });
const REST = c => ['Casimir', 'Wen', 'Mags', 'Oskar', 'Porter1', 'Porter2', 'Porter3', 'Porter4', 'Porter5'].filter(n => !c.includes(n));
const M = w => w.set.marks;
export const WATCHED = {
  'herring-warped': { cast: () => [{ who: 'Casimir', x: 2.75, z: 1.15, from: 1, to: 12.94 }], more: 1, stay: 5.5, pace: SUNG, follow: 1, before(w) { w.b.release(); w.b.place(1.45, w.set.z[1], .1); w.b.face = .1; w.goes('Casimir', null); const C = w.people.Casimir.b; C.place(2.75, 1.15, 0); C.face = 0; } },
  'herring-alone': { cast: () => [{ glass: 1, x: -.6, z: 0, from: 10.4, to: 13.98 }], more: 1, stay: 99, pace: OWN, before(w) { w.b.release(); w.b.place(w.set.watch, w.set.z[1], Math.PI + .5); w.b.face = Math.PI + .5; } },
  herring: { cast: w => { const { x, z } = w.set.dance, G = [['emeric', 0, -.9, 0], ['sunniva', .75, .5, 0], ['hedda', -.75, 1.35, 0], ['ambrose', .35, -.2, 3], ['piet', -.5, .15, 3], ['noor', .6, 1.0, 6], ['casimir', -.2, 2.0, 6]]; return G.map(([ghost, dx, dz, late]) => ({ ghost, x: x + .4 + dx, z: z + dz, late, from: 1, to: 13.98 })); }, more: 1.2, stay: 2, pace: SUNG,
    before(w) { const D = w.set.dance, z = D.z + 1.2; w.b.release(); w.b.place(D.x - 1.75, z, .1); w.b.face = .1; w.goes('Casimir', null); const C = w.people.Casimir; if (C) { C.b.place(D.x - 2.5, z - .35, .1); C.b.face = .1; } } },
  'count-lost': { cast: w => canon(w, w.canon?.c ?? 7.7), more: 0, free: 6.5, stay: 1.5, pace: SUNG, lost: 1 },
  'herring-restored': { cast: w => { const m = M(w), G = [['Wen', m.one, 0], ['Porter1', m.one, 0, 1], ['Oskar', m.seven, 3], ['Porter4', m.seven, 3, 2], ['Casimir', { x: 3.3, z: 1.85 }, 6], ['Porter2', { x: 3.3, z: 1.85 }, 6, 1], ['Porter3', { x: 3.3, z: 1.85 }, 6, 2], ['Mags', m.ten, 9], ['Porter5', m.ten, 9, 2]]; return G.map(([who, q, late, k]) => ({ who, x: q.x + (k === 1 ? -.45 : k === 2 ? .4 : 0), z: q.z + (k ? k === 1 ? -.5 : .45 : 0), late, from: 1, to: 13.98, hold: 1 })); }, more: 2.4, stay: 12, pace: SUNG, before(w) { stageSide(w); } },
  'herring-left': { cast: () => Array.from({ length: 7 }, (_, i) => ({ lamp: i, x: 2.5 + (i * 3 % 7) * .34, z: 1.0 + i * .3, late: i, from: 1, to: 13.98 })), more: 1.5, stay: 14, pace: OWN, dark: 1, before(w) { row(w, REST([]).slice(1), 1.6, .9, .3); stageSide(w); const C = w.people.Casimir; w.goes('Casimir', null); C.b.place(8.4, w.set.z[0], Math.PI); C.b.face = Math.PI - .4; } },
  'herring-remade': { cast: w => { const m = M(w); return [['Mags', 2.5, 1.35], ['Casimir', 3.5, 1.7], ['Oskar', 2.7, 2.15], ['Wen', 3.7, 2.5]].map(([who, x, z]) => ({ who, x, z, from: 1, to: 13.98 })); }, more: 4, stay: 12, slow: 2 / 3, pace: OWN * 1.5, before(w) { row(w, REST(['Mags', 'Casimir', 'Oskar', 'Wen']), 5.2, .8, .3); stageSide(w); } },
  'herring-last': { cast: w => [{ who: 'Berit', x: w.b.x, z: w.b.z, from: 12.96, to: 13.98, turn: 180 }], more: 1, stay: 1e9, pace: OWN },
};
// the porters in the middle of the phrase: Berit is on count c, Wen's three before hers, Mags's three after, Oskar's six
export function canon(w, c) { const m = M(w), G = [['Wen', m.one, 3], ['Porter1', m.one, 3, 0], ['Mags', m.seven, -3], ['Porter2', m.seven, -3, 0], ['Porter3', m.seven, -3, 1], ['Oskar', m.ten, -6], ['Porter4', m.ten, -6, 0], ['Porter5', m.ten, -6, 1]]; return G.map(([who, q, d, k]) => ({ who, x: q.x + (k == null ? 0 : [-.42, .34][k]), z: q.z + (k == null ? 0 : [-.42, -.5][k]), late: -(c - 1) - d, from: 1, to: 13.98 })); }

export function begin(w, id, memory) {
  const D = WATCHED[id]; if (!D) return false; endWatch(w); w.touching = null; w.path = null; w.lit2 = null; const S = w.watch = { id, D, c: 0, wait: 0, a: 0, cast: null, memory, done: 0 }; w.sound.memory(memory ?? .1); w.finale = { id, kind: 'watched', t: 0, len: 1e3, c: 0, paint: 0, me: { q: 0, started: true, prints: [] }, set: {}, prints: [], passed: [] };
  const lay = () => { if (w.watch !== S) return; D.before?.(w); S.cast = D.cast(w).map(o => ({ late: 0, turn: 0, ...o, place: { x: o.x, z: o.z, ref: frameAt(o.from), turn: o.turn || 0, scale: o.ghost ? REMEMBERED[o.ghost] ? 1 : 1.05 : body(w, o)?.scale || 1 } })); S.end = Math.max(...S.cast.map(o => o.late + o.to - o.from)); w.finale.len = (S.end + D.more) * D.pace; if (D.free) S.free = D.free; S.ends = ends(w, S); };
  if (D.before) w.cut(lay, .5); else lay(); return true;
}
const body = (w, o) => o.who === 'Berit' ? w.b : o.who ? w.people[o.who]?.b : null;
function ends(w, S) { const L = []; for (const o of S.cast) { if (o.glass) continue; const R = reach(w, o.from, o.to, o.turn, o.place.scale); const m = o.lamp != null ? .5 : .7; L.push([{ x: o.x + R.x0, z: o.z }, m, 0], [{ x: o.x + R.x1, z: o.z }, 0, m]); } return L; }

export function watchOn(w, dt) {
  const S = w.watch, F = w.finale; if (!S?.cast) return; const D = S.D;
  if (F?.t >= F?.len && F.kind === 'watched') S.c = Math.max(S.c, S.end + D.more); /* skipped with M, or done */
  if (!S.on) { // everybody in place, and then the music's first note
    S.wait += dt; const id = w.sound.now().id, m = id && w.sound.place(), there = S.cast.every(o => !w.walks?.[o.who]) || S.wait > 7; if (there && (S.c > 0 || !id || m?.started || S.wait > 6 || !m && S.wait > 1.5)) { S.on = 1; S.c0 = m ? Math.ceil(m.since * 2 / 3 - .15) : null; S.id0 = id; }
  } else if (!S.done || S.c < S.end) {
    let go = dt / D.pace; if (D.slow) { const f = frameAt(S.c + 1); go = f > 1515 && f < 1535 ? dt / OWN : go; } S.c += go;
    if (S.c0 != null && D.pace === SUNG && w.sound.now().id === S.id0) { const m = w.sound.place(); if (m) { const d = m.since * 2 / 3 - S.c0 - S.c; if (Math.abs(d) < 3) S.c += clamp(d, -dt * .3, dt * .3); } } /* drawn on to the music, and nothing jumps */
  }
  S.a = clamp(S.a + (S.gone ? -dt / 1.2 : dt / .8)); if (F?.kind === 'watched') { F.t = Math.min(F.len, S.c * D.pace); F.c = S.c; F.paint = clamp(F.paint + dt / .8); }
  for (const o of S.cast) {
    const last = S.c >= S.end - .02 || !o.hold, k = clamp(o.from + S.c - o.late, o.from, o.to); o.c = k; o.f = frameAt(k); const b = body(w, o); if (b) { if (S.on && !S.gone && S.c > o.late - .5) b.clip = { f: o.f, place: o.place, own: S, loud: o.who === 'Berit' ? .4 : .2 }; } else if (o.ghost) { o.pose ||= new Float32Array(w.m.n * 3); o.at = poseAt(w, o.f, o.place, o.pose); o.a = S.a * smooth(o.late - 1.1, o.late - .2, S.on ? S.c + (o.late ? 0 : 1) : 0); } else if (o.lamp != null) { o.pose ||= new Float32Array(w.m.n * 3); o.at = poseAt(w, o.f, o.place, o.pose); o.a = (S.gone ? S.a : 1) * smooth(o.late - .1, o.late + .3, S.c); } else o.pose = null;
  }
  if (D.lost && w.canon) { const b = w.b; b.look = { x: b.x + Math.sin(w.t * 1.1) * 3, y: 1.5, z: b.z + 1 }; b.face = Math.PI / 2 - Math.sin(w.t * .8) * 1.3; }
  if (!S.done && (S.c >= S.end + D.more || S.free && S.c > S.free)) { S.done = w.t; if (F?.kind === 'watched') w.finale = null; if (D.lost) w.canon = null; }
  if (S.done && !S.gone && S.c >= S.end && w.t - S.done > D.stay) endWatch(w);
  if (S.gone && S.a <= 0) w.watch = null;
}
export function endWatch(w) { const S = w.watch; if (!S || S.gone) return; S.gone = 1; for (const o of S.cast || []) { const b = body(w, o); if (b?.clip?.own === S) b.clip = null; } if (w.finale?.kind === 'watched') w.finale = null; }
export const watchView = w => { const S = w.watch; if (S?.D.follow && !S.gone && S.cast) { const b = body(w, S.cast[0]); return w.hold_([[b, 1.1, 1.1]], .46); } return S && !S.gone && S.ends?.length ? w.hold_(S.ends, .46) : null; };
export function watchAt(w, front, g) {
  const S = w.watch; if (!S?.cast) return; S.cast.forEach((o, i) => { if (!o.at || !(o.a > .01)) return; const V = w.at(o.at.z);
    if (o.ghost) front.push([o.at.z, () => { const who = { chair: 0, lie: 0 }; if (o.a > .5) w.stand(g, V, who, o.at); w.pastel.draw(g, 'seven-' + o.ghost, o.pose, o.at, V, REMEMBERED[o.ghost] || YOUNG_AMBROSE, o.a, { t: w.t + i * .0067, res: w.res(), tall: 2.62 }); }]);
    else if (o.lamp != null) front.push([o.at.z - 3, () => lampAt(w, g, V, o)]); });
}
function lampAt(w, g, V, o) { // a lamp hung over nobody, its light on the boards, going where a dancer would
  const x = V.x(o.at.x), y = V.y(0, o.at.z), S = V.S, top = V.y(2.35, o.at.z), up = V.y(5, o.at.z), a = o.a; g.save(); g.globalCompositeOperation = 'lighter'; const c = g.createLinearGradient(0, top, 0, y); c.addColorStop(0, `rgba(255,214,130,${.30 * a})`); c.addColorStop(1, `rgba(255,214,130,${.05 * a})`); g.fillStyle = c; g.beginPath(); g.moveTo(x - .05 * S, top); g.lineTo(x + .05 * S, top); g.lineTo(x + .42 * S, y); g.lineTo(x - .42 * S, y); g.fill();
  g.translate(x, y); g.scale(1, .3); const r = g.createRadialGradient(0, 0, 0, 0, 0, .5 * S); r.addColorStop(0, `rgba(255,214,130,${.6 * a})`); r.addColorStop(.75, `rgba(255,200,110,${.4 * a})`); r.addColorStop(1, 'rgba(255,190,90,0)'); g.fillStyle = r; g.beginPath(); g.arc(0, 0, .5 * S, 0, 7); g.fill(); g.restore();
  line(g, [[x, up], [x, top]], { w: 1.2, seed: 3 + o.lamp, straight: true }); g.fillStyle = rgba('#3a2f28', 1); g.beginPath(); g.moveTo(x - .05 * S, top - .08 * S); g.lineTo(x + .05 * S, top - .08 * S); g.lineTo(x + .11 * S, top); g.lineTo(x - .11 * S, top); g.fill(); g.fillStyle = `rgba(255,226,150,${a})`; g.beginPath(); g.arc(x, top + .015 * S, .045 * S, 0, 7); g.fill(); }
