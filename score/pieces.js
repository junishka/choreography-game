/**
 * pieces.js: written-out previews, not used by the game. Each piece is a plain list of notes, played by the same
 * recorded instruments and the same room as score.js.
 *   C       the present tune of Laying Out with the half-count made audible, then five and six against seven and four
 *   G       the outside musician's revised tables (design/gemini-music/answer.md, parts 2 and 4), note for note
 *   whole   seven short phrases that are turns of one tune
 * Times and lengths are in pulses (0.4 s). A count is two pulses.
 */
import { FIELDS, TUNE, Instruments } from './score.js';
const PULSE = .4, NAMES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const N = (s) => { const m = /^([A-G])([#b]?)(\d)$/.exec(s); return NAMES[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (+m[3] + 1); };
const rnd = (a, b = 0) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };

/** Who sits where: instrument, left to right, how much of the room. The voice keeps its own strip in score.js. */
const BAND = {
  lead: ['piano', -.04, .75], hand: ['piano', -.12, .35], low: ['piano', -.1, .3], organ: ['organ', -.28, .7], pedal: ['pedal', 0, .3], bassclar: ['bassclar', -.06, .5], clarinet: ['clarinet', .1, .9],
  viola: ['viola', -.4, .9], marimba: ['marimba', .34, .5], voice: ['voice', .03, 1], combo: ['combo', .3, .7],
};
class Page {
  constructor() { this.notes = []; this.turns = []; }
  add(who, t, d, midi, vel, x) { this.notes.push({ who, t, d, midi: typeof midi === 'string' ? N(midi) : midi, vel, ...x }); return this; }
  chord(t, name, bass, pcs, end) { this.turns.push({ t, name, bass, pcs, end }); }
}

// ── the half-count figure ──
// Three counts are six pulses, two counts are four. A group ends with a pulse of air when it closes one half of the eleven.
const THREE = [[0, 2, 3, 4, 3, 2], [0, 3, 2, 4, 2, 3]], TWO = [[0, 2, 4, 2], [0, 3, 4, 3]];
const GROUPS = { '5+6': [[3, 2], [3, 3]], '7+4': [[3, 2, 2], [2, 2]] };
function figure(p, t0, half, groups, c, o) {
  let t = t0; const C = FIELDS[c];
  groups.forEach((g, i) => {
    const row = (g === 3 ? THREE : TWO)[(o.turn || 0) % 2], last = i === groups.length - 1;
    row.forEach((k, j) => { if (last && j === row.length - 1) return; p.add(o.who || 'hand', t + j, last && j === row.length - 2 ? 1.2 : .62, C.fig[k], (j === 0 ? (i === 0 ? .92 : .84) : j % 2 ? .66 : .68) * o.vel); });
    if (o.bass) { const n = g * 2 - (last ? .9 : .5); p.add('low', t, n, C.bass - 12, (i ? .5 : .66) * o.bass); if (!i) p.add('low', t, n, C.bass, .5 * o.bass); p.add('pedal', t, n, C.bass - 12, (i ? .22 : .34) * o.bass); }
    t += g * 2;
  });
}
const AT = [0, 4, 6, 10, 14], LEN = [4, 2, 4, 4, 7];
/** One eleven of Laying Out. row: which of the four; the tune does not know which way it is divided. */
function eleven(p, t0, row, mode, o) {
  const [a, b] = GROUPS[mode], cut = mode === '7+4' ? 14 : 10, c = row * 2;
  [[a, 0, c, cut], [b, cut, c + 1, 22]].forEach(([g, s, k, e], h) => {
    p.chord(t0 + s, FIELDS[k].name, FIELDS[k].bass - 12, FIELDS[k].pcs, t0 + e);
    if (o.figure) figure(p, t0 + s, h, g, k, { vel: o.figure, bass: o.bass ?? 1, turn: row + h });
    else if (o.bass) { p.add('low', t0 + s, e - s - .6, FIELDS[k].bass - 12, .7 * o.bass); p.add('low', t0 + s, e - s - .6, FIELDS[k].bass, .45 * o.bass); }
    if (o.pad) [1, 3].forEach((i) => p.add('organ', t0 + s, e - s - .3, FIELDS[k].fig[i], .3 * o.pad));
  });
  if (o.tune) TUNE[0][row].forEach((m, i) => {
    const v = [1.06, .9, 1.04, 1, 1.08][i] * o.tune; p.add('lead', t0 + AT[i], LEN[i] + (i < 4 ? .25 : 0), m, v, { tune: true });
    if (o.hold) p.add('organ', t0 + AT[i], LEN[i] - .1, m, .42 * v * o.hold);
    if (o.octave) p.add('lead', t0 + AT[i], LEN[i] - .2, m + 12, .3 * v * o.octave);
  });
}
/** The end: the home chord, spread by a hand that is in no hurry. */
function home(p, t, vel, d = 9) {
  p.chord(t, 'Dm', 38, [2, 5, 9], t + d);
  [38, 45, 50, 57, 62, 65].forEach((m, i) => p.add(i < 3 ? 'low' : 'hand', t + i * .09, d, m, (i ? .5 : .75) * vel)); p.add('lead', t + .55, d - .5, 74, .95 * vel, { tune: true }); p.add('pedal', t, d - 1, 38, .3 * vel); p.add('organ', t, d - 1, 57, .22 * vel);
}

export function pieceC() {
  const p = new Page(), E = 22;
  eleven(p, 0, 0, '5+6', { figure: .66, bass: .6 });
  eleven(p, E, 0, '5+6', { figure: .64, bass: .62, tune: .8, hold: .4 });
  eleven(p, 2 * E, 1, '5+6', { figure: .78, bass: .78, tune: .92, hold: .7 });
  eleven(p, 3 * E, 2, '5+6', { figure: 1.15, bass: 1.2, tune: 1.25, hold: 1.1, pad: 1.4, octave: 1 });
  eleven(p, 4 * E, 3, '5+6', { figure: 1.1, bass: 1.15, tune: 1.18, hold: 1.1, pad: 1.2, octave: .7 });
  eleven(p, 5 * E, 0, '7+4', { figure: .6, bass: .72, tune: .8, hold: .4 });
  eleven(p, 6 * E, 3, '7+4', { figure: .74, bass: .9, tune: .95, hold: .7 });
  home(p, 7 * E, .85);
  return { page: p, seconds: 7 * E * PULSE + 6.5, room: .4, bright: 1.25, gain: .43 };
}

// ── the outside musician's version ──
const G_CHORDS = [['Am9', 'A2', 'A3 C4 E4 G4 B4'], ['Fmaj7', 'F2', 'F3 A3 C4 E4'], ['D6/9', 'D2', 'D3 F#3 A3 B3 E4'], ['G6/9', 'G2', 'G3 B3 D4 E4 A4']];
const G_FIGURE = { // half a count each; * is a whole count
  '5+6': ['A3 E4 B4 C5 B4 E4 A3 E4 E4* F3 C4 A4 C5 A4 E4 F3 C4 E4 A4 E4*', 'D3 A3 F#4 A4 F#4 E4 D3 A3 F#4* G3 D4 A4 B4 A4 E4 G3 D4 G4 E4 D4*'],
  '7+4': ['A3 E4 B4 C5 B4 E4 A3 E4 B4 E4 A3 E4 C5* F3 C4 A4 E4 F3 C4 A4*', 'D3 A3 F#4 A4 F#4 E4 D3 A3 F#4 A3 D3 A3 F#4* G3 D4 B4 E4 G3 D4 G4*'],
};
const G_BASS = { '5+6': [[1, 3], [4, 2], [6, 3], [9, 3]], '7+4': [[1, 3], [4, 2], [6, 2], [8, 2], [10, 2]] };
const G_TUNE = [[[2, 'E5', 2], [4, 'C5', 1], [5, 'B4', 1], [6, 'E5', 3], [9, 'C5', 2]], [[2, 'F#5', 2], [4, 'E5', 1], [5, 'D5', 1], [6, 'E5', 3], [9, 'B4', 2]]];
export function pieceG({ lead = 'clarinet' } = {}) {
  const p = new Page();
  const bar = (n, k, mode, o) => {
    const t0 = n * 22, late = mode === '7+4' ? 8 : 6, starts = G_BASS[mode].map((x) => x[0]);
    [[1, k * 2, late], [late, k * 2 + 1, 12]].forEach(([s, c, e]) => { const [name, bass, v] = G_CHORDS[c]; p.chord(t0 + (s - 1) * 2, name, N(bass), [...new Set([bass, ...v.split(' ')].map((x) => N(x) % 12))], t0 + (e - 1) * 2); });
    let t = 0; for (const s of G_FIGURE[mode][k].split(' ')) { const whole = s.endsWith('*'), d = whole ? 2 : 1, hit = starts.includes(t / 2 + 1); for (const [who, v] of o.figure) p.add(who, t0 + t, d * .85, s.replace('*', ''), v * (hit ? 1.5 : t % 2 ? .85 : 1)); t += d; }
    for (const [s, d] of G_BASS[mode]) { const b = N(G_CHORDS[k * 2 + (s >= late)][1]); p.add('bassclar', t0 + (s - 1) * 2, d * 2 - .3, b, .62 * o.bass * (s === 1 || s === late ? 1.15 : .9)); p.add('pedal', t0 + (s - 1) * 2, d * 2 - .3, b, .3 * o.bass); }
    if (o.anchors) for (const [s, d] of G_BASS[mode]) for (const x of G_CHORDS[k * 2 + (s >= late)][2].split(' ').slice(0, 3)) p.add('organ', t0 + (s - 1) * 2, d * 2 - .5, x, .26 * o.anchors);
    if (o.viola) for (const [s, e, x] of [[1, late, k ? 'F#3 A3' : 'C4'], [late, 12, k ? 'B3' : 'A3']]) for (const y of x.split(' ')) p.add('viola', t0 + (s - 1) * 2, (e - s) * 2 - .3, y, .42 * o.viola);
    if (o.tune) for (const [s, x, d] of G_TUNE[k]) { p.add(lead === 'piano' ? 'lead' : lead, t0 + (s - 1) * 2, d * 2 - (lead === 'piano' ? -.2 : .15), x, o.tune * (lead === 'piano' ? 1.05 : 1.15), { tune: true }); if (lead === 'piano') p.add('organ', t0 + (s - 1) * 2, d * 2 - .2, x, .4 * o.tune); }
  };
  bar(0, 0, '5+6', { figure: [['organ', .52]], bass: .8 }); bar(1, 1, '5+6', { figure: [['organ', .54]], bass: .85 });
  bar(2, 0, '5+6', { figure: [['marimba', .58]], anchors: 1, bass: .9, tune: .95 }); bar(3, 1, '5+6', { figure: [['marimba', .62]], anchors: 1.1, bass: 1.05, viola: 1.2, tune: 1.12 });
  bar(4, 0, '7+4', { figure: [['organ', .42]], bass: 1, tune: .92 }); bar(5, 1, '7+4', { figure: [['organ', .42]], bass: 1, tune: .98, viola: .7 });
  'G3 B3 D4 E4 A4'.split(' ').forEach((x, i) => p.add('hand', 5 * 22 + 14 + i * .05, 6, x, .35)); // the tape piano touches the late turn
  const t = 132; p.chord(t, 'Am9', 45, [9, 0, 4, 7, 11], t + 8);
  'A2 A3 E4 B4 C5'.split(' ').forEach((x, i) => { p.add(i ? 'hand' : 'low', t + i * .07, 8, x, .55); if (i) p.add('organ', t, 8, x, .22); }); p.add('bassclar', t, 8, 'A2', .55);
  return { page: p, seconds: t * PULSE + 7.2, room: .8, bright: 1.05, gain: lead === 'piano' ? .3 : .46 };
}

// ── the whole tune ──
/**
 * Four chords to a phrase, each section in its own count. D E F, E C is the seed; every phrase climbs by steps and falls by a third.
 * Pulses: 44 (Laying Out, first half), 52, 48, 48, 36, 44, 40 (= 268), 44 (Laying Out, second half). 44 + 268 + 44 + 268 + 1 = 625.
 * The preview stops after the second half and the last single pulse: 357.
 */
export const PHRASES_SHORT = {
  herring:        [13, [[74, 3], [76, 3], [79, 6], [0, 1]], [[76, 6], [72, 6], [0, 1]], [[74, 3], [76, 3], [77, 6], [0, 1]], [[76, 12], [0, 1]]],
  'mooring-noor': [12, [[65, 3], [67, 3], [69, 6]], [[67, 6], [64, 6]], [[62, 3], [64, 3], [65, 6]], [[69, 12]]],
  'mooring-piet': [12, [[71, 4], [72, 4], [74, 4]], [[76, 8], [72, 4]], [[74, 4], [76, 4], [77, 4]], [[79, 12]]],
  ebb:            [9,  [[81, 5], [79, 2], [77, 2]], [[79, 5], [76, 2], [72, 2]], [[77, 5], [76, 2], [74, 2]], [[72, 5], [74, 2], [76, 2]]],
  reeds:          [11, [[74, 3], [76, 3], [79, 5]], [[76, 3], [74, 3], [72, 5]], [[74, 3], [76, 3], [77, 5]], [[79, 6], [76, 5]]],
  'the-holding':  [10, [[74, 4], [76, 2], [77, 4]], [[76, 5], [79, 5]], [[77, 5], [74, 5]], [[72, 5], [0, 5]]],
};
export function pieceWhole() {
  const p = new Page(); let t = 0;
  const under = (c, m, gap = 3) => { for (let x = m - gap; x > m - 12; x--) if (FIELDS[c].pcs.includes(x % 12)) return x; return m - 12; };
  const phrase = (id, first, each) => { const [len, ...rows] = PHRASES_SHORT[id]; rows.forEach((row, i) => { const c = first + i, C = FIELDS[c]; p.chord(t, C.name, C.bass - 12, C.pcs, t + len); each({ t, len, row, i, c, C }); t += len; }); };
  const sing = (row, t0, f) => { let s = 0; row.forEach(([m, d], j) => { if (m) f(t0 + s, d, m, j); s += d; }); };
  const bass = (o, who, starts, v) => starts.forEach((s, j) => { const d = (starts[j + 1] ?? o.len) - s; for (const w of who) p.add(w, o.t + s, d - .4, o.C.bass - 12, v * (j ? .75 : 1) * (w === 'pedal' ? .5 : 1)); });
  // 1. Laying Out, first half: the piano, its own figure
  eleven(p, 0, 0, '5+6', { figure: .62, bass: .8, tune: .85, hold: .4 }); eleven(p, 22, 1, '5+6', { figure: .65, bass: .85, tune: .9, hold: .5 }); t = 44;
  // 2. Herring: the piano leaves; first organ short and light in threes
  phrase('herring', 4, (o) => { [0, 3, 6, 9].forEach((s, j) => [0, 2, 4].forEach((k, n) => p.add('organ', o.t + s + n, .8, o.C.fig[k], (n ? .3 : .46) * (j ? .9 : 1.1)))); bass(o, ['pedal'], [0, 6], .8); sing(o.row, o.t, (a, d, m) => p.add('clarinet', a, d - .2, m, 1.02, { tune: true })); });
  // 3. Mooring, her half: the bass clarinet up where it can sing, the viola in the same line; almost nothing under it
  phrase('mooring-noor', 0, (o) => { [0, 3, 6, 9].forEach((s) => { p.add('marimba', o.t + s, 1, o.C.fig[0], .3); p.add('marimba', o.t + s + 1, 1, o.C.fig[1], .18); p.add('marimba', o.t + s + 2, 1, o.C.fig[2], .18); }); bass(o, ['pedal'], [0], .8); sing(o.row, o.t, (a, d, m) => { p.add('bassclar', a, d - .15, m, .95, { tune: true }); p.add('viola', a, d - .1, m, .45); }); });
  // 4. Mooring, his half: fours over her threes
  phrase('mooring-piet', 4, (o) => { [0, 3, 6, 9].forEach((s, j) => p.add('bassclar', o.t + s, 2.4, j % 2 ? o.C.bass : o.C.bass - 12, j ? .5 : .66)); [0, 4, 8].forEach((s) => [1, 3, 2, 3].forEach((k, n) => p.add('organ', o.t + s + n, .8, o.C.fig[k], n ? .3 : .44))); bass(o, ['pedal'], [0], .8); sing(o.row, o.t, (a, d, m) => p.add('viola', a, d - .1, m, 1.42 + .05 * o.i, { tune: true })); });
  // 5. Ebb: a tone out over five; the clarinet fills the four in which the breath comes back
  phrase('ebb', 0, (o) => { [1, 3, 4].forEach((k) => p.add('organ', o.t, 8.6, o.C.fig[k], .3)); bass(o, ['pedal'], [0, 5], .9); [0, 1, 2, 3, 4, 5, 6, 7, 8].forEach((n) => p.add('marimba', o.t + n, 1, o.C.fig[[0, 2, 3, 2, 3, 0, 2, 3, 2][n]], n === 0 || n === 5 ? .32 : .17)); sing(o.row, o.t, (a, d, m, j) => { if (j) p.add('clarinet', a, d - .1, m, .95, { tune: true }); else { p.add('voice', a, d + .2, m, 1.75, { tune: true }); p.add('combo', a, d - .2, m, .3); } }); });
  // 6. Reeds: the marimba strikes the line on every pulse and the clarinet draws it out; the piano is back
  phrase('reeds', 4, (o) => { const g = .92 + .1 * o.i; sing(o.row, o.t, (a, d, m) => { for (let n = 0; n < d; n++) { p.add('marimba', a + n, 1, m, (n ? .8 : 1.15) * g, { tune: !n }); p.add('marimba', a + n + .5, .5, under(o.c, m), .34 * g); } p.add('clarinet', a, d - .15, m, .72 * g); });
    bass(o, ['low', 'pedal', 'bassclar'], [0, 3, 6], .72 * g); for (let n = 0; n < 11; n++) p.add('hand', o.t + n, .8, o.C.fig[[0, 2, 3, 0, 2, 3, 0, 2, 3, 4, 2][n]], ([0, 3, 6].includes(n) ? .52 : .3) * g); [1, 3].forEach((k) => p.add('viola', o.t, 10.7, o.C.fig[k], .3 * g)); });
  // 7. The Holding: everybody, in fives. The last five is empty
  const loud = p.notes.length; phrase('the-holding', 0, (o) => {
    const end = o.i === 3 ? 5 : 10; sing(o.row, o.t, (a, d, m) => { const D = o.i === 3 ? 4.6 : d - .15; p.add('combo', a, D, m, 1.5, { tune: true }); p.add('clarinet', a, D, m, 1.15); p.add('lead', a, D, m, 1.2); p.add('lead', a, D, m + 12, .5); p.add('voice', a, D, m, 1.5); p.add('viola', a, D, under(o.c, m), .9); });
    for (let n = 0; n < end; n++) { const k = [0, 2, 4, 3, 1][n % 5]; p.add('marimba', o.t + n, 1, o.C.fig[k] + 12, n % 5 ? .55 : .95); p.add('hand', o.t + n, .85, o.C.fig[k], n % 5 ? .55 : .85); }
    (end === 5 ? [0] : [0, 5]).forEach((s, j) => ['low', 'pedal', 'bassclar'].forEach((w) => p.add(w, o.t + s, 4.6, o.C.bass - 12, (w === 'pedal' ? .6 : 1.1) * (j ? .85 : 1)))); [1, 3].forEach((k) => p.add('organ', o.t, end - .4, o.C.fig[k], .55));
  });
  p.notes.slice(loud).forEach((n) => { n.vel *= .7; });
  // 8. Laying Out, second half: one piano in the room; the figure comes back only for the last eleven
  eleven(p, t, 2, '5+6', { bass: .6, tune: .85 }); eleven(p, t + 22, 3, '5+6', { figure: .42, bass: .65, tune: .9, hold: .5 }); t += 44;
  home(p, t, .62); ['viola', 'clarinet'].forEach((w, i) => p.add(w, t + .2, 8, [57, 65][i], .3));
  return { page: p, seconds: t * PULSE + 6.8, room: .7, bright: 1.1, gain: .4 };
}
export const PIECES = { 'c-laying-out': pieceC, 'g-laying-out': () => pieceG(), 'g-laying-out-piano': () => pieceG({ lead: 'piano' }), 'c-whole-tune': pieceWhole };

/** Render one piece. samples: chapter1.js and company.js merged. Resolves to { buffer, notes, turns }. */
export async function renderPiece(make, samples, sampleRate = 44100) {
  const { page, seconds, room, bright, gain } = make(), ctx = new OfflineAudioContext(2, Math.ceil(seconds * sampleRate), sampleRate), rig = new Instruments(ctx), lead = .35, notes = [];
  for (const [slot, takes] of Object.entries(samples)) {
    rig.takes[slot] = (await Promise.all(Object.entries(takes).flatMap(([midi, list]) => list.map(async ({ data, cents }) => {
      const buffer = await ctx.decodeAudioData(Uint8Array.from(atob(data.slice(data.indexOf(',') + 1)), (c) => c.charCodeAt(0)).buffer), d = buffer.getChannelData(0); let top = 0, i = 0, sq = 0, n = 0;
      for (const x of d) top = Math.max(top, Math.abs(x)); while (i < d.length && Math.abs(d[i]) < top * .012) i++;
      if (!['piano', 'marimba'].includes(slot)) { const W = 2205; let best = 0; for (let k = 0; k + W < d.length; k += W) { sq = 0; for (n = k; n < k + W; n++) sq += d[n] * d[n]; best = Math.max(best, sq / W); } top = Math.sqrt(best) * 1.9; } // held tones by loudness, struck ones by peak
      return { buffer, peak: top, midi: +midi, cents, from: Math.max(0, i / buffer.sampleRate - .004) };
    }))));
  }
  rig.volume.gain.value = 1; rig.setTape(0, true, 0, .001); rig.setMemoryTone(0, room, bright, 0, .001);
  const strips = {}; for (const [who, [inst, pan, send]] of Object.entries(BAND)) {
    if (inst === 'voice') { strips[who] = rig.strips[4].input; continue; }
    const g = rig.g(1), pn = ctx.createStereoPanner(), s = rig.g(send); pn.pan.value = pan; g.connect(pn); pn.connect(rig.dry); pn.connect(s).connect(rig.wetIn); strips[who] = g;
  }
  page.notes.sort((a, b) => a.t - b.t).forEach((e, i) => {
    const soft = ['viola', 'clarinet', 'bassclar', 'organ', 'combo', 'pedal', 'voice'].includes(e.who), slip = (rnd(i, 1) - .5) * (e.tune ? .022 : .012) - (soft && e.tune ? .02 : 0), t = lead + e.t * PULSE + slip, vel = e.vel * (1 + (rnd(i, 2) - .5) * .14), inst = BAND[e.who][0];
    rig.play(inst, strips[e.who], { t, dur: inst === 'marimba' ? .45 : e.d * PULSE, midi: e.midi, vel, gain, m: 0, bright, det: 0, detEnd: 0, seed: rnd(i, 3) });
    notes.push({ who: e.who, inst, midi: e.midi, t0: t, t1: t + e.d * PULSE, grid: lead + e.t * PULSE, vel, tune: !!e.tune });
  });
  const turns = page.turns.map((x) => ({ ...x, t: lead + x.t * PULSE, end: lead + x.end * PULSE })).sort((a, b) => a.t - b.t);
  return { buffer: await ctx.startRendering(), notes, turns };
}
