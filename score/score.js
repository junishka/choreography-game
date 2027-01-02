/**
 * score.js: the generative score for "Marking" (in the fiction, Ruth Ebeling's
 * score for Inward: two organs, clarinet, French horn (and bass clarinet), viola, marimba, voice).
 *
 * One dependency-free ES module. Every sound has a synthesised version; recordings replace them when given.
 *
 *   const score = createScore();
 *   await score.unlock();            // inside a click/keydown handler
 *   score.setVoices([true, false, false, false, false, false, false]);
 *   score.cue('laying-out-certain', { eleven: 'both' });
 *
 * Units
 *   pulse   one count at 150 to the minute (0.4 s). The whole game has one clock.
 *   step    half a pulse; the smallest written division
 *   chord   FIELDS below; where they fall is placeAt()
 *
 * See README.md for the composition and for how to add a cue.
 */

// ───────────────────────────── composition ─────────────────────────────

export const PULSE_PER_MINUTE = 150;
export const STEPS = 2;                 // steps per pulse
export const FIELD_STEPS = 360;         // 180 pulses: 36 fives, 20 nines, 15 twelves
export const SOLO_PULSES = 625;         // 1+2+…+25+…+2+1 = 25² = 125 fives = 4:10

/**
 * The harmony: eight chords, always in this order, under everything. The bass walks down five steps and back up
 * three, each chord keeps at least one note of the one before, and A belongs to all eight, which is why the
 * soloist's single note and the held note of the Holding can sit still while the ground moves.
 * fig: six rising notes the figures are drawn from.
 */
export const FIELDS = [
  { name: 'Dm7',     bass: 50, fig: [53, 57, 60, 62, 65, 69] },
  { name: 'C6',      bass: 48, fig: [52, 55, 60, 64, 67, 69] },
  { name: 'B♭maj9',  bass: 46, fig: [53, 58, 60, 62, 65, 69] },
  { name: 'F/A',     bass: 45, fig: [53, 57, 60, 65, 67, 69] },
  { name: 'Gadd9',   bass: 43, fig: [55, 59, 62, 67, 69, 71] },
  { name: 'Am7',     bass: 45, fig: [52, 57, 60, 64, 67, 72] },
  { name: 'B♭6',     bass: 46, fig: [53, 55, 58, 62, 65, 67] },
  { name: 'C6/9',    bass: 48, fig: [52, 55, 60, 62, 64, 69] },
].map((c) => ({ ...c, pcs: [...new Set([c.bass, ...c.fig].map((m) => m % 12))], label: c.name }));

/** The seven, in the bible's order. `counts` is in pulses unless it says otherwise. */
export const VOICES = [
  { id: 'laying-out',   who: 'Ambrose', name: 'Laying Out',      role: 'keyboard: Ruth’s piano, first organ', counts: 'elevens at 75: five and six, or seven and four' },
  { id: 'herring',      who: 'Casimir', name: 'Herring',         role: 'clarinet',       counts: 'thirteens, entries three apart' },
  { id: 'mooring-noor', who: 'Noor',    name: 'Mooring (Noor)',  role: 'French horn',    counts: 'threes, twelve to meet' },
  { id: 'mooring-piet', who: 'Piet',    name: 'Mooring (Piet)',  role: 'viola',          counts: 'fours, twelve to meet' },
  { id: 'ebb',          who: 'Sunniva', name: 'Ebb',             role: 'voice, no words', counts: 'nines: out over five, back over four' },
  { id: 'reeds',        who: 'Hedda',   name: 'Reeds',           role: 'marimba',        counts: 'a pulse and no counts' },
  { id: 'the-holding',  who: 'Emeric',  name: 'The Holding',     role: 'second organ',   counts: 'one five, turning' },
];
// Parts outside the seven, reachable only through a cue's `only` list.
const TAPE = 7, SOLO = 8, FEET = 9, KICK = 10, RAIL = 11, PARTS = 12;
const PART_NAMES = { tape: TAPE, solo: SOLO, feet: FEET, kick: KICK, rail: RAIL };
const CYCLE = [44, 26, 24, 24, 18, 0, 10, 44, 0, 44, 4, 44];            // steps
const STILL_SPAN = 360, STILL_LEN = [44, 26, 24, 24, 18, 20, 20]; // a stillness lasts that voice's own count

/**
 * The tune. Seven phrases over the same eight chords, one for each section, each in its own count. End to end they
 * are 625 pulses, which is also the length of the solo and of the wait. [note, length in pulses], a row per chord;
 * Laying Out is written by the eleven instead: five notes at counts 1, 3, 4, 6 and 8, so that it moves for seven
 * and holds for four. 0 is a rest.
 */
export const TUNE = [
  [[74, 76, 77, 76, 72], [70, 72, 74, 72, 69], [71, 72, 74, 76, 79], [77, 76, 74, 72, 74]],
  [[[69, 6], [74, 7]], [[76, 6], [72, 7]], [[74, 6], [77, 7]], [[76, 6], [72, 7]], [[74, 6], [79, 7]], [[76, 6], [72, 7]], [[74, 3], [76, 3], [77, 7]], [[76, 13]]],
  [[[65, 9], [64, 3]], [[64, 9], [60, 3]], [[62, 9], [60, 3]], [[60, 12]], [[62, 9], [59, 3]], [[60, 9], [64, 3]], [[65, 9], [62, 3]], [[64, 12]]],
  [[[69, 8], [74, 4]], [[72, 8], [67, 4]], [[69, 8], [70, 4]], [[72, 12]], [[74, 8], [71, 4]], [[72, 8], [76, 4]], [[74, 8], [77, 4]], [[76, 4], [74, 8]]],
  [[[69, 5]], [[67, 5]], [[65, 5]], [[67, 5]], [[71, 5]], [[72, 5]], [[74, 5]], [[76, 5]]],
  [[[74, 11]], [[76, 11]], [[77, 11]], [[76, 11]], [[74, 11]], [[72, 11]], [[74, 11]], [[76, 12]]],
  [[[74, 10]], [[72, 10]], [[70, 10]], [[69, 10]], [[69, 10]], [[69, 10]], [[69, 10]], [[69, 10]]],
];
const BARS = [null, 13, 12, 12, 9, 11, 10]; // pulses to a chord while that section has the tune
const PART_LEN = [88, 104, 96, 96, 72, 89, 80], PART_AT = PART_LEN.map((_, i) => PART_LEN.slice(0, i).reduce((a, b) => a + b, 0)), PART_AT_BACK = PART_LEN.map((_, i) => PART_LEN.slice(i + 1).reduce((a, b) => a + b, 0)); // 625, and the Flood's order, last section first
const NOTE_AT = [0, 2, 3, 5, 7], NOTE_LEN = [2, 1, 2, 2, 4], NOTE_KEEP = [1.2, .5, .72, .6, 1.1]; // counts; keep: how sure memory must be to lose it

/** Where pulse n (0-based) of the solo falls: group g of 1…25…1, place k of g. */
export function soloAt(n) {
  const T = (g) => g * (g + 1) / 2, up = n < 325, m = up ? n : SOLO_PULSES - 1 - n;
  let g = 1; while (T(g) <= m) g++;
  const k = m - T(g - 1) + 1; return { group: g, place: up ? k : g + 1 - k, rising: up };
}
// short-count: the same climb with a pulse of rest after each group.
const SHORT = []; for (const g of [...Array(25).keys()].map((i) => i + 1).concat([...Array(24).keys()].map((i) => 24 - i))) {
  for (let k = 1; k <= g; k++) SHORT.push([g, k]); SHORT.push([g, 0]);
}

/**
 * No round is a copy. Every `turn` pulses a part changes one inner note of its figure and keeps the change for a while.
 * The walk is seeded by the visit and does not come round again.
 */
const SLOTS = [8, 4, 4, 3, 4, 2, 3], walks = new Map();
function walk(v, n, seed) {
  const key = v * 1e6 + seed; let w = walks.get(key); if (!w) { if (walks.size > 40) walks.clear(); walks.set(key, w = [Array(SLOTS[v]).fill(0)]); }
  while (w.length <= n) {
    const i = w.length, now = w[i - 1], away = now.flatMap((x, j) => (x ? [j] : [])), home = now.flatMap((x, j) => (x ? [] : [j]));
    const back = away.length && (away.length >= Math.min(3, SLOTS[v]) || hash(i, v + 300, seed) < .3), from = back ? away : home;
    const next = [...now], j = from[Math.floor(hash(i, v + 320, seed) * from.length)]; next[j] = back ? 0 : 1 + Math.floor(hash(i, v + 340, seed) * 3); w.push(next);
  }
  return w[Math.max(0, n)];
}

/**
 * Where step P is in the piece. Returns { c chord 0..7, a, b its first step and the step after its last, pass how many
 * times the tune has come round, bar, arc 0..1.2 how full the music is, sing: does the tune sound, bare: how much of the figure }.
 *   'laying'  chords turn inside the eleven, on 1 and 6 (five and six) or on 1 and 8 (seven and four). The form is
 *             one eleven to walk in, four with the tune, four fuller, two thin ones, and two with the tune left almost alone
 *   1…6       that section's own phrase: two chords to walk in, eight with the tune, eight with only the figure
 *   'round'   all seven phrases in order, 625 pulses
 *   a number of pulses in `each`: the chords at that pace, for the wait and the solo
 */
function placeAt(P, o) {
  if (o.g) return placeSeven(P, o);
  if (o.moveTo && P >= o.moveTo.at * STEPS) return { c: o.moveTo.field, a: o.moveTo.at * STEPS, b: Infinity, pass: 0, bar: 1, arc: .9, sing: false, bare: 0, frozen: true };
  if (o.freeze != null) return { c: o.freeze, a: 0, b: o.moveTo ? o.moveTo.at * STEPS : Infinity, pass: 0, bar: 0, arc: .85, sing: false, bare: 0, frozen: true };
  if (o.each) { const n = Math.floor(P / (o.each * STEPS)); return { c: n % 8, a: n * o.each * STEPS, b: (n + 1) * o.each * STEPS, pass: Math.floor(n / 8), bar: n % 8, arc: .85, sing: false, bare: 0 }; }
  let plan = o.plan ?? 'laying', base = 0, round = 0, own = 0;
  if (plan === 'round') {
    const R = SOLO_PULSES * STEPS; round = Math.floor(P / R); base = round * R; const starts = o.backwards ? PART_AT_BACK : PART_AT, R0 = (P - base) / STEPS; own = PART_LEN.findIndex((n, i) => R0 >= starts[i] && R0 < starts[i] + n); base += starts[own] * STEPS; plan = own || 'laying';
    if (plan !== 'laying') { const bar = BARS[own] * STEPS, k = Math.min(7, Math.floor((P - base) / bar)); return { c: k, a: base + k * bar, b: k === 7 ? base + PART_LEN[own] * STEPS : base + (k + 1) * bar, pass: round, bar: k, own, base, sing: true, bare: 0, arc: [0, .9, .84, .95, .72, 1, 1.1][own] * [.92, .96, 1, .96, 1.02, 1.1, 1, .9][k] }; }
  }
  const mode = o.eleven === '7+4' ? 7 : 5;
  if (plan === 'laying') {
    const e = Math.floor((P - base) / 44), a = base + e * 44, late = P - a >= mode * 4, k = o.plan === 'round' ? e + (round % 2 ? 4 : 0) : e - (o.intro ?? 1);
    const at = { a: late ? a + mode * 4 : a, b: late ? a + 44 : a + mode * 4, bar: a, own: 0, base, split: mode };
    if (k < 0) return { ...at, c: 6 + late, pass: 0, arc: .62, sing: false, bare: 2, part: -1 };
    const j = k % 12, pair = k % 4;
    return { ...at, c: pair * 2 + late, pass: o.plan === 'round' ? round : Math.floor(k / 12) * 2 + (j > 3), part: j, eleven: pair, sing: j < 8 || j > 9, full: j > 3 && j < 8, bare: j === 0 ? 2 : j < 3 ? 1 : j < 8 ? 0 : j === 8 ? 2 : j === 9 && !late ? 2 : 3,
      arc: [.72, .78, .92, .8, .9, .96, 1.14, .98, .66, .54, .64, .58][j] };
  }
  const bar = (o.square ? 12 : BARS[plan]) * STEPS, n = Math.floor(P / bar), k = n - (o.intro ?? 2), at = { a: n * bar, b: (n + 1) * bar, own: plan };
  if (k < 0) return { ...at, c: 8 + k, bar: 0, pass: 0, arc: .7, sing: false, bare: 1 };
  return { ...at, c: k % 8, bar: k % 8, pass: Math.floor(k / 16), sing: k % 16 < 8, bare: 0, arc: [.84, .86, .92, .88, 1, 1.1, .98, .84][k % 8] * (k % 16 < 8 ? 1 : .8) };
}
const fieldAt = (P, o) => placeAt(P, o).c;
/** The step inside voice v's own cycle. In the round everybody's count starts again from where their own phrase begins. */
function cycleAt(v, P, L, o) { if (o.q != null) return ((o.q % L) + L) % L; if (o.g && o.plan === 'round') { const x = P - placeSeven(P, o).base; return x % L; } const x = o.plan === 'round' ? (P % (SOLO_PULSES * STEPS)) - (v < 7 ? (o.backwards ? PART_AT_BACK : PART_AT)[v] * STEPS : 0) : P; return ((x % L) + L) % L; }
/** The nearest note of the chord at least three semitones under the tune: somebody joining in. */
function under(c, midi, gap = 3) { for (let m = midi - gap; m > midi - 12; m--) if (FIELDS[c].pcs.includes(m % 12)) return m; return midi - 12; }

/**
 * The written notes of part v at absolute step P. Pure function of its inputs.
 * o: { plan, each, intro, freeze, moveTo, state per-voice, eleven, short, square, hold, gap, tunes: which voices have their phrase, piano: Laying Out on the piano, turn, seed }
 * Event: { d steps, midi, w structural weight, vel, keep how much forgetting it survives (over 1: all of it), start phrase start, inst?, tune?, after? steps later }
 */
export function writtenAt(v, P, o = {}) {
  if (o.g && v <= TAPE) return writtenSeven(v, P, o);
  const at = o.at || placeAt(P, o), C = o.chord || (o.g ? FIELDS_SEVEN : FIELDS)[at.c], L = v === 1 && o.square ? 24 : CYCLE[v], q = L ? cycleAt(v, P, L, o) : 0;
  const remade = o.state?.[v] === 'remade', out = [], left = at.b - P, sing = at.sing && !!o.tunes?.includes(v === TAPE ? 0 : v) && at.own != null && (o.plan !== 'round' || at.own === v);
  const w8 = v === TAPE ? 0 : v, turned = w8 < 7 && o.turn ? walk(w8, Math.floor((P - q) / ((v === 6 ? Math.min(o.turn, 45) : o.turn) * STEPS)), o.seed || 0) : [0, 0, 0, 0, 0, 0, 0, 0];
  const add = (d, midi, w, vel, x) => out.push({ d, midi, w, vel: vel * (x?.inst === 'pedal' ? .5 + .5 * at.arc : at.arc), start: false, ...x });
  const quiet = at.own != null && at.own !== v && o.plan === 'round' ? .58 : 1; // somebody else is singing
  switch (v) {
    case 0: case TAPE: {
      const tape = v === TAPE, key = tape || o.piano ? 'piano' : 'organ', lead = key === 'piano' ? 'piano' : 'clarinet', seven = o.eleven === '7+4' && !tape, second = seven || remade ? 7 : 5;
      const c = Math.floor(q / 4), r = q % 4, group = c < (seven ? 7 : 5) ? 0 : 1, k = group ? c - (seven ? 7 : 5) : c, len = group ? 11 - (seven ? 7 : 5) : seven ? 7 : 5;
      // the figure. Five and six: five steps up, then the same five and one more. Seven and four: seven up, four down
      const stair = seven ? (group ? [3, 2, 1, 0] : [0, 1, 2, 2, 3, 4, 5])[k] : k, head = k === 0;
      const ring = (d) => (key === 'piano' ? Math.max(d, Math.min(left, 9)) : d); // the pedal is down until the harmony moves
      if (r === 0 && at.bare < 3) add(ring(k === len - 1 ? 3 : 4), C.fig[stair], head ? 1 : .8, (head ? .62 : .44 + .02 * stair) * quiet, { start: head && c === 0, keep: head ? 1.2 : .62 + .04 * stair, inst: key });
      if (r === 2 && at.bare < 2 && !(at.bare === 1 && k % 2)) { // between the steps, a foot going back for the last one
        const y = turned[c % 8], back = Math.max(0, stair - 2 + (y === 1 ? 1 : 0)), n = seven && group ? Math.min(5, stair + 1 + (y === 1 ? 1 : 0)) : y === 2 ? Math.min(5, stair + 1) : k === 0 ? 2 : back;
        if (y !== 3) add(ring(2), C.fig[n], .4, .28 * quiet, { keep: .3, inst: key });
      }
      // the ground: a low note where the harmony turns, on 1 and 6, or on 1 and 8
      if (P === at.a) {
        const n = at.b - at.a; if (tape || o.piano) { add(n - 1, C.bass - 12, 1, tape ? .42 : .3, { inst: key, keep: 1.3 }); add(n - 1, C.bass, .9, tape ? .55 : .5, { inst: key, keep: 1.3 }); }
        if (!tape) { add(n - .6, C.bass - 12, 1, o.piano ? .3 : .5, { inst: 'pedal', keep: 1.3 }); if (at.full || (o.plan === 'round' && at.pass) || key === 'organ') { add(n - .4, C.fig[1], .5, .3, { inst: 'organ', keep: .5 }); add(n - .4, C.fig[3], .5, .3, { inst: 'organ', keep: .45 }); } }
      }
      if (remade && c === 7 && r === 0) { add(15, C.bass, 1, .6, { inst: tape ? key : 'pedal', keep: 1.2 }); add(15, C.fig[4], .9, .4, { inst: 'organ', keep: 1 }); } // his weight in a palm: the last four, held
      // the tune: moves for seven, holds for four
      if (sing && r === 0) {
        const i = NOTE_AT.indexOf(c), row = TUNE[0][at.eleven]; if (i >= 0) {
          const m = row[i], long = i === 4, d = NOTE_LEN[i] * 4, vel = (long ? .98 : [1, .84, .96, .94][i]) * (at.bare === 3 ? 1.15 : 1);
          add(d - (long ? 1.5 : key === 'piano' ? -.6 : .15), m, 1, vel * (lead === 'piano' ? 1.32 : 1.2), { inst: lead, keep: NOTE_KEEP[i], tune: true, free: true, start: i === 0 });
          if (lead === 'piano' && !tape) add(d - (long ? 1 : .1), m, .9, vel * .5, { inst: 'organ', keep: NOTE_KEEP[i] - .05, free: true }); // the organ holds what the piano has struck
          if (lead === 'piano' && !tape) add(d - (long ? 4 : 0), m + 12, .9, vel * (at.full ? .44 : .32), { inst: lead, keep: NOTE_KEEP[i] - .1, free: true }); // the octave above, touched, so that it carries
          if (at.full || remade || (lead !== 'piano' && at.eleven > 1)) add(d - (long ? 2 : 0), under(at.c, m), .6, vel * .5, { inst: lead === 'piano' ? 'piano' : 'viola', keep: .4, free: true }); // second time round, somebody joins in below
        }
        if (at.full && c > 7 && (at.pass + at.eleven) % 2 && at.eleven < 3) add(4, C.fig[c - 6] + 12 > 76 ? C.fig[c - 6] : C.fig[c - 6] + 12, .5, .42, { inst: lead === 'piano' ? 'piano' : 'viola', keep: .35 }); // and answers in the four
      }
      if (tape && q === 0) add(4, 57, 1, .8, { inst: 'call-five', optional: true });
      if (tape && q === 20) add(4, 57, 1, .8, { inst: 'call-six', optional: true });
      break; }
    case 5: { // a pulse and no counts: a shake between two neighbouring bars, weight falling where it falls
      const x = hash(P, 55, 3 + (o.seed || 0) * 16);
      if (sing) { const m = TUNE[5][at.bar][0][0], t = P - at.a; add(1, t % 2 ? under(at.c, m) : m, t % 2 ? .3 : .9, (t % 2 ? .45 : .95) * (t < 2 ? 1.15 : .86 + .1 * x), { start: t === 0, tune: t % 2 === 0, keep: t ? .6 : 1.1 }); break; }
      const i = remade ? Math.floor(hash(P, 55, 9) * (1 + Math.min(5, Math.floor(P / 160)))) : clamp(1 + turned[0] + (P % 2) * (turned[1] === 2 ? 2 : 1), 0, 5);
      add(1, C.fig[i], .2 + .8 * x, (.42 + .3 * (x > .84) - .1 * (x < .3)) * quiet, { start: true });
      break; }
    case 6: { // five that turns in place and never grows: one note to a pulse
      const k = q >> 1, head = remade && !o.hold ? 4 : 0, cyc = Math.floor((P - q) / 10);
      if (o.hold && P === at.a) add(Math.min(50, at.b - at.a) - 1, C.bass - 12, 1, remade ? .04 + .9 * Math.min(1, P / 1250) ** 1.6 : .8, { inst: 'pedal' });
      else if (o.hold && at.frozen && P % 50 === 0) add(49, C.bass - 12, 1, .8, { inst: 'pedal' });
      if (sing && P === at.a) add(at.b - at.a - .4, TUNE[6][at.bar][0][0], 1, 1, { tune: true, keep: 1.1, inst: 'combo' });
      if (q % 2 || (o.gap && cyc % 5 === 4)) break; // the scene changes leave every fifth five empty, for a count or for none
      const j = [0, 2, 4, 3, 1][k], y = k && k < 4 ? turned[k - 1] : 0, to = y === 1 ? j - 1 : y === 2 ? j + 1 : j;
      add(2, C.fig[to], k === head ? 1 : .8, (k === head ? .74 : y === 3 ? .6 : .5) * quiet, { start: k === 0 });
      break; }
    case KICK: if (P % 4 === 0) add(1, 33, 1, P % 8 ? .8 : 1, { start: P % 24 === 0 }); break;
    case RAIL: { const Q = P % 44; if (Q % 4 === 0) add(1, 36, 1, Q === 0 || Q === 20 ? 1 : .35, { start: Q === 0 || Q === 20 }); break; }
    case SOLO: {
      if (P % 2) break; const n = P >> 1;
      if (o.short) { const [g, k] = SHORT[n % SHORT.length]; if (k) add(1.3, 69, 1, k === 1 ? 1 : .86, { start: k === 1 }); break; }
      if (n >= SOLO_PULSES) break;
      const s = soloAt(n); // no accent on the very first count: you have to be inside it already
      add(1.5, 69, 1, .95, { start: s.place === 1 });
      if (s.place === 1 && n > 0) add(1.7, 57, .9, .58, { inst: 'solo' });
      break; }
    case FEET: { // what the dancers do over five and six: walk seven, go down in four
      const c = q / 4; if (q % 4) break;
      if (c < 7) add(1, 45, c ? .8 : 1, c ? .5 : 1, { start: c === 0 });
      if (c === 7) { add(1, 40, 1, 1); add(15, C.bass, 1, .5, { inst: 'descent' }); }
      break; }
    default: { // clarinet, bass clarinet, viola, voice: one breath or one bow each, so whoever has the tune puts the figure down
      if (sing) {
        const row = TUNE[v][at.bar]; let t = P - at.a, s = 0;
        for (const [m, d] of row) { if (t === s * 2) { const fits = Math.min(d * 2, at.b - P); add(fits - (d > 8 ? 1.2 : .25), m, 1, (at.own === v && o.plan !== 'round' ? 1.1 : 1.4) - (s ? .08 : 0), { tune: true, start: s === 0, keep: s ? .6 : 1.1 }); if (remade) add(fits - .6, under(at.c, m), .7, .5, { keep: .4 }); } s += d; }
        if (v === 4 && t === 10) add(6, 69, .9, .5, { inst: 'inbreath' });
        break;
      }
      if (v === 1) { // thirteen: the same rising figure enters on 1, 4, 7 and 10; nothing on the thirteenth
        [0, 6, 12, 18].forEach((e, i) => {
          if (remade && i % 2) return; const y = turned[i], n = remade ? 3 : 4 - (y === 1), k = (q - e) / (remade ? 2 : 1); if (k < 0 || k >= n || !Number.isInteger(k)) return;
          add(k === n - 1 ? 3 : remade ? 2 : 1, C.fig[Math.min(5, [1, 2, 2, 1][i] + k + (y === 2 ? 1 : 0))], k ? .5 : .9, (k ? .5 : .72) * quiet, { start: q === 0 });
        });
      } else if (v === 2) { // threes: low, and the answer
        const g = Math.floor(q / 6), r = q % 6, y = turned[g];
        if (r === 0) add(y === 3 || (remade && g % 2) ? 6 : 4, g === 0 || P === at.a ? C.bass : [0, C.fig[0], C.bass, C.fig[1]][g], g ? .85 : 1, (g ? .7 : .9) * quiet, { start: g === 0 });
        if (r === 4 && y !== 3 && !(remade && g % 2)) add(2, C.fig[(g % 2) + (y === 1 ? 1 : 0)], .7, .55 * quiet);
      } else if (v === 3) { // fours
        const g = Math.floor(q / 8), r = q % 8, y = turned[g], a = C.fig[1 + g], b = C.fig[Math.min(5, 3 + g - (y === 1 ? 1 : 0))];
        if (remade) { if (r === 0) add(2, b, .7, .45, { start: g === 0 }); if (r === 2) add(6, a, 1, .72); break; }
        if (r === 0) add(y === 3 ? 7.5 : 6, a, g ? .85 : 1, (g ? .62 : .74) * quiet, { start: g === 0 });
        if (r === 6 && y !== 3) add(2, b, .7, .5 * quiet);
      } else if (v === 4) { // nine: a tone goes out over five, four counts bring the breath back
        if (q === 0) add(10, turned[0] ? C.fig[4] : 69, 1, .66 * quiet, { start: true });
        if (q === 10 && remade) add(7, C.fig[3], .9, .4); else if (q === 10) add(6, 69, .9, .45, { inst: 'inbreath' });
      }
    }
  }
  return out;
}

// ───────────── 'piano' and 'band': the outside musician's tune, chords and figure ─────────────
/*
 * Laying Out was composed by an outside musician (design/gemini-music/answer.md, parts 2 to 4) and chosen by ear.
 * 'piano' has the piano on the tune; 'band', further down, is the musician's own sound. The notes are kept exactly in both. The other six phrases follow the same musician's contours, cut to
 * each section's own count. Four chords, twice to nothing: every phrase goes round all four once.
 */
const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, noteNo = (s) => PC[s[0]] + (s[1] === '#' ? 1 : 0) + 12 * (+s.at(-1) + 1);
/** bass is written an octave above the note that sounds, as in FIELDS. A belongs to all four. `pad` is the held chord. */
export const FIELDS_SEVEN = [
  { name: 'Am9', bass: 57, fig: [52, 57, 60, 64, 67, 71], pad: [57, 60, 64, 67, 71] }, { name: 'Fmaj7', bass: 53, fig: [53, 57, 60, 64, 69, 72], pad: [53, 57, 60, 64] },
  { name: 'D6/9', bass: 50, fig: [54, 57, 59, 64, 66, 69], pad: [50, 54, 57, 59, 64] }, { name: 'G6/9', bass: 55, fig: [55, 59, 62, 64, 69, 71], pad: [55, 59, 62, 64, 69] },
].map((c) => ({ ...c, pcs: [...new Set([c.bass, ...c.pad, ...c.fig].map((m) => m % 12))], label: c.name }));
/** The figure: a pulse to a note, * two pulses. The low note is struck again at the start of every group. */
const FIGURE = Object.fromEntries(Object.entries({
  '5+6': ['A3 E4 B4 C5 B4 E4 A3 E4 E4* F3 C4 A4 C5 A4 E4 F3 C4 E4 A4 E4*', 'D3 A3 F#4 A4 F#4 E4 D3 A3 F#4* G3 D4 A4 B4 A4 E4 G3 D4 G4 E4 D4*'],
  '7+4': ['A3 E4 B4 C5 B4 E4 A3 E4 B4 E4 A3 E4 C5* F3 C4 A4 E4 F3 C4 A4*', 'D3 A3 F#4 A4 F#4 E4 D3 A3 F#4 A3 D3 A3 F#4* G3 D4 B4 E4 G3 D4 G4*'],
}).map(([k, bars]) => [k, bars.map((b) => { const at = {}; let t = 0; for (const s of b.split(' ')) { const d = s.endsWith('*') ? 2 : 1; at[t] = [noteNo(s.replace('*', '')), d]; t += d; } return at; })]));
const GROUPS = { '5+6': { 0: 6, 6: 4, 10: 6, 16: 6 }, '7+4': { 0: 6, 6: 4, 10: 4, 14: 4, 18: 4 } }; // pulse a group starts on: its length
/** The tune. Laying Out: { pulse in the eleven: [note, pulses, keep] }, two elevens. The rest: a row to a chord, [note, pulses], 0 a rest. */
export const TUNE_SEVEN = [
  [{ 2: [76, 4, 1.2], 6: [72, 2, .5], 8: [71, 2, .62], 10: [76, 6, 1.1], 16: [72, 4, .78] }, { 2: [78, 4, 1.2], 6: [76, 2, .5], 8: [74, 2, .62], 10: [76, 6, 1.1], 16: [71, 4, .78] }],
  [[[72, 3], [74, 3], [76, 3], [79, 3], [0, 1]], [[76, 6], [74, 3], [72, 3], [0, 1]], [[74, 3], [71, 3], [69, 3], [76, 3], [0, 1]], [[74, 6], [71, 3], [69, 3], [0, 1]]],
  // Mooring (Noor), Version D ("The Brass Counterweight"): French horn, [midi, pulses, keep]
  [[[57, 2, 1.2], [64, 1, .35], [67, 2, .72], [0, 1], [59, 2, .78], [64, 1, .38], [67, 2, .72], [0, 1]],
    [[69, 2, 1.2], [0, 1], [60, 2, .68], [0, 1], [53, 2, .68], [0, 1], [57, 2, .74], [0, 1]],
    [[66, 2, 1.2], [62, 1, .56], [57, 1, .54], [50, 2, 1.15], [54, 2, .66], [0, 1], [57, 2, .74], [59, 1, .4]],
    [[62, 2, 1.2], [59, 1, .56], [55, 1, .54], [43, 2, 1.15], [59, 2, .66], [0, 1], [62, 2, 1.1], [64, 1, .36]]],
  [[[72, 4], [74, 4], [76, 4]], [[76, 4], [72, 4], [69, 4]], [[74, 4], [78, 4], [76, 4]], [[74, 4], [76, 4], [79, 4]]],
  [[[81, 3], [79, 2], [0, 4]], [[76, 5], [0, 4]], [[78, 3], [76, 2], [0, 4]], [[74, 3], [71, 2], [0, 4]]],
  [[[72, 1], [76, 1], [79, 2], [76, 1], [72, 1], [71, 2], [72, 1], [76, 2]], [[76, 2], [72, 1], [69, 1], [72, 2], [76, 1], [72, 1], [69, 2], [0, 1]],
    [[74, 1], [78, 1], [76, 2], [78, 1], [76, 1], [74, 2], [71, 1], [74, 2]], [[76, 2], [74, 1], [71, 1], [74, 2], [76, 1], [74, 1], [71, 2], [0, 1]]],
  [[[76, 5], [72, 3], [71, 2]], [[72, 5], [69, 5]], [[74, 5], [71, 3], [69, 2]], [[71, 3], [67, 2], [69, 5]]],
];
const MOORING_END = [[62, 2, 1.2], [59, 1, .56], [55, 1, .54], [43, 2, 1.15], [59, 2, .66], [0, 1], [62, 1, 1.1], [64, 2, 1.2, 1]];
// Mooring (Noor) remade ("The Rope Song"): 32-note solo horn variation [midi, pulses, keep, fade, vel, start]; pulse 14 empty
const MOORING_REMADE = [
  [[64, 2, 1.2, 0, 1.02, 1], [67, 1, .56, 0, .90], [69, 2, .85, 0, 1.04], [67, 1, .54, 0, .88], [59, 2, .82, 0, .96], [64, 1, .52, 0, .88], [67, 2, .82, 0, .98], [64, 1, .48, 0, .86]],
  [[69, 2, 1.2, 0, 1.06, 1], [0, 1], [60, 1, .68, 0, .94, 1], [65, 2, .85, 0, 1.08], [64, 1, .56, 0, .96], [60, 2, .80, 0, 1.02], [57, 2, .82, 0, 1.04], [60, 1, .56, 0, .94]],
  [[66, 2, 1.2, 0, 1.10, 1], [62, 1, .56, 0, .96], [57, 1, .54, 0, .94], [50, 2, 1.15, 0, 1.16], [54, 1, .56, 0, .94], [57, 1, .58, 0, .96], [59, 2, .80, 0, 1.04], [57, 2, .78, 0, 1.00]],
  [[62, 2, 1.2, 0, 1.10, 1], [59, 1, .56, 0, .96], [55, 1, .54, 0, .96], [43, 2, 1.15, 0, 1.18], [59, 1, .58, 0, .98], [64, 1, .62, 0, 1.02], [62, 1, .58, 0, 1.00], [59, 1, .54, 0, .96], [64, 2, 1.2, 0, 1.04]],
];
const MOORING_REMADE_END = [[62, 2, 1.2, 0, 1.10, 1], [59, 1, .56, 0, .96], [55, 1, .54, 0, .96], [43, 2, 1.15, 0, 1.18], [59, 1, .58, 0, .98], [64, 1, .62, 0, 1.02], [62, 1, .58, 0, 1.00], [59, 1, .54, 0, .96], [64, 2, 1.2, 1, 1.04]];
// Mooring (Piet), Version T ("Phased Cycles: Six Against Eight"): 36 pulses (0..35), pulse 0 = Noor's foot (or rope).
// Viola: [p0, lenPulses, midi, vel, keep]; Cello: 36 pulses [midi, vel, keep]; Horn (together): [p0, midi, vel, keep].
const PIET_T_VIOLA = [
  [4, 2, 60, .92, 1.18], [6, 1, 57, .84, .64], [7, 1, 60, .86, .42], [8, 2, 64, .94, 1.06], [10, 1, 60, .84, .80],
  [12, 2, 60, .92, 1.16], [14, 1, 57, .84, .58], [15, 1, 60, .86, .38], [16, 2, 65, .94, 1.02], [18, 1, 60, .84, .54],
  [20, 2, 65, .94, 1.04], [22, 1, 60, .86, .48], [23, 1, 65, .88, .36], [24, 2, 69, .96, 1.25], [26, 1, 66, .88, .72],
  [28, 2, 66, .94, 1.08], [30, 1, 62, .86, .62], [31, 1, 67, .88, .46], [32, 2, 71, .96, 1.14], [34, 1, 67, .90, 1.18],
];
const PIET_T_CELLO = [
  [45, .74, 1.2], [48, .54, .3], [52, .62, .52], [48, .54, .3], [45, .7, .52], [40, .56, .3],
  [45, .8, .88], [48, .58, .3], [52, .66, .52], [48, .58, .3], [45, .7, .52], [40, .56, .3],
  [41, .8, 1.2], [45, .58, .3], [48, .66, .52], [45, .58, .3], [41, .7, .52], [48, .56, .3],
  [41, .8, .88], [45, .58, .3], [48, .66, .52], [45, .58, .3], [41, .7, .52], [48, .56, .3],
  [38, .8, 1.2], [42, .58, .3], [45, .66, .52], [42, .58, .3], [38, .7, .52], [45, .56, .3],
  [43, .8, 1.2], [47, .58, .3], [50, .66, .52], [47, .58, .3], [43, .7, .52], [50, .56, .3],
];
const PIET_T_HORN = [
  [0, 64, .82, 1.2], [5, 64, .74, .58], [6, 57, .80, .92], [11, 64, .74, .58], [12, 57, .80, 1.2], [17, 60, .74, .58],
  [18, 53, .88, .92], [23, 57, .76, .58], [24, 50, .94, 1.25], [29, 62, .76, .58], [30, 55, .86, 1.2], [35, 62, .82, 1.15],
];
const PIET_T_REMADE_VIOLA = [
  [4, 1, 64, .9], [5, 1, 60, .86], [6, 2, 57, .92], [8, 1, 60, .86], [9, 2, 64, .92],
  [12, 1, 65, .92], [13, 1, 60, .86], [14, 2, 57, .92], [16, 1, 60, .86], [17, 2, 65, .92],
  [20, 1, 69, .94], [21, 1, 65, .88], [22, 2, 60, .92], [24, 1, 66, .92], [25, 2, 69, .96],
  [28, 1, 69, .92], [29, 1, 66, .88], [30, 2, 62, .92], [32, 1, 67, .9], [33, 2, 71, .94],
];
const PIET_T_REMADE_CELLO = [
  [52, .78], [48, .58], [45, .66], [48, .58], [52, .7], [45, .56],
  [52, .78], [48, .58], [45, .66], [48, .58], [52, .7], [45, .56],
  [48, .78], [45, .58], [41, .66], [45, .58], [48, .7], [41, .56],
  [48, .78], [45, .58], [41, .66], [45, .58], [48, .7], [41, .56],
  [45, .78], [42, .58], [38, .66], [42, .58], [45, .7], [38, .56],
  [50, .78], [47, .58], [43, .66], [47, .58], [50, .7],
];
const PIET_T_FEET = new Set([0, 8, 16, 24, 32]);
// Ebb, Version V ("Five Against Nine"): 45 pulses (five nines of 5 out + 4 in; 0..44).
// Voice: [p0, lenPulses, midi, vel, keep]; Marimba: 45 pulses [midi, vel, keep]; Alto flute: [p0, lenPulses, midi, vel, keep, prev].
const EBB_V_VOICE = [[0, 5, 60, .96, 1.15], [9, 5, 57, .95, 1.15], [18, 5, 57, .95, 1.15], [27, 5, 55, .94, 1.15]];
const EBB_V_MARIMBA = [
  [45, .86, .92], [52, .78, .36], [48, .78, .68], [45, .74, .68], [48, .78, .36], [45, .86, .92], [52, .78, .36], [48, .78, .68], [45, .74, .68],
  [53, .78, .36], [48, .86, .92], [57, .78, .36], [53, .78, .68], [48, .74, .68], [53, .78, .36], [48, .86, .92], [57, .78, .36], [53, .78, .68],
  [50, .74, .68], [54, .78, .36], [50, .86, .92], [57, .78, .36], [54, .78, .68], [50, .74, .68], [54, .78, .36], [50, .86, .92], [57, .78, .36],
  [47, .78, .68], [43, .74, .68], [47, .78, .36], [43, .86, .92], [50, .78, .36], [47, .78, .68], [43, .74, .68], [47, .78, .36], [43, .86, .92],
  [57, .671, .36], [52, .671, .68], [45, .636, .68], [52, .671, .36], [45, .74, .92], [57, .671, .36], [52, .671, .68], [45, .636, .68], [52, .671, .36],
];
const EBB_V_FLUTE = [
  [5, 1, 57, .78, .62, 0], [6, 1, 60, .84, .62, 57], [7, 2, 64, .88, .76, 60],
  [14, 1, 57, .78, .62, 0], [15, 1, 60, .84, .62, 57], [16, 2, 65, .88, .76, 60],
  [23, 1, 57, .78, .62, 0], [24, 1, 62, .84, .62, 57], [25, 2, 66, .88, .76, 62],
  [32, 1, 55, .78, .62, 0], [33, 1, 59, .84, .62, 55], [34, 2, 62, .88, .76, 59],
  [41, 1, 57, .78, .62, 0], [42, 1, 60, .84, .62, 57], [43, 2, 64, .88, .76, 60],
];
const EBB_V_HUM = [[0, 4, 60, .74, 1.15], [9, 4, 57, .70, 1.15], [18, 4, 57, .70, 1.15], [27, 4, 55, .70, 1.15]];
const EBB_V_HELD = [0, 5, 55, .80, 1.15];
const EBB_V_REMADE_V1 = [
  [0, 2, 64, .94, 1.15, 0], [2, 3, 60, .90, 1.10, 64],
  [9, 2, 60, .94, 1.15, 0], [11, 3, 57, .90, 1.10, 60],
  [18, 2, 62, .94, 1.15, 0], [20, 3, 54, .90, 1.10, 62],
  [27, 2, 59, .94, 1.15, 0], [29, 3, 62, .92, 1.10, 59],
];
const EBB_V_REMADE_V2 = [[1, 4, 57, .86, 1.0], [10, 4, 53, .86, 1.0], [19, 4, 57, .86, 1.0], [28, 4, 55, .86, 1.0]];
const EBB_V_REMADE_MARIMBA = [
  [45, .86, .92], [48, .78, .36], [52, .78, .68], [45, .74, .68], [52, .78, .36], [45, .86, .92], [48, .78, .36], [52, .78, .68], [45, .74, .68],
  [57, .78, .36], [48, .86, .92], [53, .78, .36], [57, .78, .68], [48, .74, .68], [57, .78, .36], [48, .86, .92], [53, .78, .36], [57, .78, .68],
  [50, .74, .68], [57, .78, .36], [50, .86, .92], [54, .78, .36], [57, .78, .68], [50, .74, .68], [57, .78, .36], [50, .86, .92], [54, .78, .36],
  [50, .78, .68], [43, .74, .68], [50, .78, .36], [43, .86, .92], [47, .78, .36], [50, .78, .68], [43, .74, .68], [50, .78, .36], [43, .86, .92],
  [52, .671, .36], [57, .671, .68], [45, .636, .68], [57, .671, .36], [45, .74, .92], [52, .671, .36], [57, .671, .68], [45, .636, .68], [57, .671, .36],
];
const EBB_V_REMADE_FLUTE = [
  [5, 1, 60, .78, .48, 0], [6, 1, 64, .84, .48, 60], [7, 2, 69, .88, .76, 64],
  [14, 1, 60, .78, .48, 0], [15, 1, 65, .84, .48, 60], [16, 2, 69, .88, .76, 65],
  [23, 1, 62, .78, .48, 0], [24, 1, 66, .84, .48, 62], [25, 2, 69, .88, .76, 66],
  [32, 1, 59, .78, .48, 0], [33, 1, 62, .84, .48, 59], [34, 2, 67, .88, .76, 62],
  [41, 1, 60, .78, .48, 0], [42, 1, 57, .84, .48, 60], [43, 2, 64, .88, .76, 57],
];
// Herring remade ("The Answered Line"): equal call-and-response duet between viola and clarinet, walking bass clarinet, shimmering 1-pulse marimba arpeggio, half-bar organ posts
const ORG_PADS_PURE_F = [[60, 64, 67], [57, 60], [54, 57, 59], [59, 62, 64]]; // Am9, pure Fmaj (leaves E5/F5 clean), D6/9, G6/9
const HERRING_REMADE = {
  clar: [[3,1.92,79,1.02,1],[5,.94,76,.90],[9,1.92,76,.98,1],[11,.94,79,.92],
    [13,1.92,77,1.04,1],[15,.94,76,.92],[19,1.92,72,.96,1],[21,.94,76,.92],[22,1.92,77,1.00],[24,.94,76,.88],
    [29,1.92,74,1.02,1],[31,.94,78,1.06],[32,1.92,76,1.00,1],[34,.94,74,.90],[35,1.92,74,.94],[37,.94,71,.88]],
  viola: [[0,1.92,72,1.38,1],[2,.94,76,1.24],[3,2.75,71,.86],[6,1.92,72,1.34,1],[8,.94,71,1.22],[9,1.92,69,1.05],[11,.94,71,.98],
    [13,2.75,69,.90,1],[16,1.92,72,1.36,1],[18,.94,69,1.22],[22,1.92,69,1.06,1],[24,.94,72,.98],
    [26,1.92,69,1.36,1],[28,.94,74,1.26],[29,2.75,69,.92],[32,1.92,71,1.08,1],[34,.94,67,.96],[35,1.92,67,1.02],[37,.94,64,.92]],
  bass: [[0,2.75,45,.86,1],[3,2.75,40,.78],[6,2.75,43,.80],[9,2.75,40,.74],
    [13,1.9,41,.86,1],[15,.95,48,.76],[16,2.75,41,.78],[19,2.75,45,.80],[22,1.9,41,.82],[24,.95,48,.74],
    [26,2.75,38,.88,1],[29,2.75,38,.76],[32,2.75,43,.88,1],[35,2.75,43,.78]],
  mar: [[0,57,.62,1],[1,64,.38],[2,69,.44],[3,64,.52],[4,67,.38],[5,71,.44],[6,55,.54],[7,64,.38],[8,67,.44],[9,64,.52],[10,69,.38],[11,64,.42],
    [13,53,.62,1],[14,60,.38],[15,69,.44],[16,53,.52],[17,60,.38],[18,64,.44],[19,57,.54],[20,64,.38],[21,69,.44],[22,53,.52],[23,60,.38],[24,69,.44],
    [26,50,.62,1],[27,57,.38],[28,66,.46],[29,62,.52],[30,69,.38],[31,62,.44],[32,55,.62,1],[33,59,.38],[34,62,.44],[35,55,.54],[36,62,.38],[37,67,.46]],
  orgAt: [[0,3.2,0,.24],[6,3.2,0,.20],[13,3.2,1,.24],[19,3.2,1,.20],[26,3.2,2,.24],[32,3.2,3,.24]],
};
// 4-bar composite of Herring remade's 2+1 melody for company rounds and reading cues (13 pulses/bar, 13th empty)
const HERRING_REMADE_ROUND = [
  [[72, 2], [76, 1], [79, 2], [76, 1], [72, 2], [71, 1], [76, 2], [79, 1], [0, 1]],
  [[77, 2], [76, 1], [72, 2], [69, 1], [72, 2], [76, 1], [77, 2], [76, 1], [0, 1]],
  [[69, 2], [74, 1], [74, 2], [78, 1], [76, 2], [74, 1], [78, 2], [74, 1], [0, 1]],
  [[67, 2], [71, 1], [74, 2], [71, 1], [76, 2], [74, 1], [74, 2], [71, 1], [0, 1]],
];
// First organ posts under Mooring (Version D): { pulse in bar: [len, vel, keep] }; silent on pulse 14 (bar 1, p=2) and both floor drops
const MOORING_ORGAN = [
  { 0: [5, .92, .88], 6: [5, .76, .52] },
  { 0: [1.82, .9, 1.15], 6: [5, .76, .52] },
  { 0: [3, .92, .88], 6: [5, .76, .52] },
  { 0: [3, .92, .88], 6: [5, .76, .52] },
];
// 44 + 52 + 48 + 48 + 36 + 44 + 40 = 312, twice, and one pulse: 625
const LEN_SEVEN = [44, 52, 48, 48, 36, 44, 40], HALF = 312, STARTS = [LEN_SEVEN.map((_, i) => LEN_SEVEN.slice(0, i).reduce((a, b) => a + b, 0)), LEN_SEVEN.map((_, i) => LEN_SEVEN.slice(i + 1).reduce((a, b) => a + b, 0))];
const GROUPING = [null, [3, 3, 3, 3, 1], [3, 3, 3, 3], [4, 4, 4], [5, 4], [3, 3, 3, 2], [5, 5]];
/** Who plays under whose phrase in the round, first and second time, and how strongly. Absent: silent. */
const UNDER = [
  [{}, { 0: .8 }, { 0: .7, 3: .35 }, { 0: .75, 2: .55 }, { 0: .8 }, { 0: .95, 3: .5 }, { 0: 1.1, 2: .8, 5: .7, 6: .6 }],
  [{}, { 0: .9, 3: .45, 5: .5 }, { 0: .9, 5: .5 }, { 0: 1, 5: .6 }, { 0: .95, 2: .5, 5: .4 }, { 0: 1.2, 2: .8, 3: .7, 6: .6 }, { 0: 1.5, 2: 1.1, 5: 1.1, 6: .9 }],
];
const ARC = [[1, .95, 1, 1.05, 1.05, 1.1, 1.2], [.8, 1.05, 1.1, 1.15, 1.2, 1.3, 1.45]];
const LIFT = [1, .7, .78, .84, 1.2, .62, .62]; // what each instrument needs to be heard over the others
/** Laying Out by pairs of elevens: the tune with wood under it, the tune over the organ alone, the first again with more in it, the figure alone. */
const SCENES = [{ fig: 'marimba', f: .6, hold: 1, bass: .95, viola: [0, 1.2], tune: [.95, 1.12] }, { fig: 'organ', f: .42, bass: 1, viola: [0, .7], tune: [.92, .98], touch: 1 },
  { fig: 'marimba', f: .66, hold: 1.1, bass: 1.05, viola: [.8, 1.25], tune: [1.02, 1.18] }, { fig: 'organ', f: .53, bass: .82, viola: [0, 0] }];

function placeSeven(P, o) {
  if (o.piet36) {
    const p = Math.floor(P / STEPS), lp = ((p % 36) + 36) % 36, base = (p - lp) * STEPS;
    const [c, a, b] = lp < 12 ? [0, 0, 12] : lp < 24 ? [1, 12, 24] : lp < 30 ? [2, 24, 30] : [3, 30, 36];
    return { c, a: base + a * STEPS, b: base + b * STEPS, own: 3, bar: c, pass: Math.floor(p / 36), base, sing: o.piet36 !== 'foot', arc: 1 };
  }
  if (o.ebb45) {
    const p = Math.floor(P / STEPS), span = o.ebb45 === 'held' ? 9 : o.ebb45 === 'hum' ? 36 : 45;
    const lp = ((p % span) + span) % span, base = (p - lp) * STEPS, nine = Math.floor(lp / 9);
    return { c: nine % 4, a: base + nine * 9 * STEPS, b: base + (nine + 1) * 9 * STEPS, own: 4, bar: nine, pass: Math.floor(p / span), base, sing: o.ebb45 === 'held' ? true : nine < 4, arc: 1 };
  }
  if (o.moveTo && P >= o.moveTo.at * STEPS) return { c: 3, a: o.moveTo.at * STEPS, b: Infinity, pass: 0, bar: 1, arc: .9, sing: false, frozen: true, base: 0 };
  if (o.freeze != null) return { c: 0, a: 0, b: o.moveTo ? o.moveTo.at * STEPS : Infinity, pass: 0, bar: 0, arc: .85, sing: false, frozen: true, base: 0 };
  if (o.each) { const n = Math.floor(P / (o.each * STEPS)); return { c: n % 4, a: n * o.each * STEPS, b: (n + 1) * o.each * STEPS, pass: n >> 2, bar: n % 4, arc: .85, sing: false, base: 0 }; }
  const plan = o.plan ?? 'laying', split = (o.eleven === '7+4' || o.state?.[0] === 'remade') && !o.tape ? 14 : 10;
  const laying = (e, start, x) => { const row = ((e % 2) + 2) % 2, late = P - start >= split * STEPS; return { c: row * 2 + late, a: late ? start + split * STEPS : start, b: late ? start + 44 : start + split * STEPS, start, row, split, own: 0, bar: row, ...x }; };
  if (plan === 'round') {
    const R = SOLO_PULSES * STEPS, pass = Math.floor(P / R), r = (P - pass * R) / STEPS, time = r >= HALF ? 1 : 0;
    if (r >= 2 * HALF) return { c: 0, a: P - (P % STEPS), b: (pass + 1) * R, pass, bar: 0, arc: 1, sing: false, end: true, own: 0, base: pass * R + 2 * HALF * STEPS, time };
    const inside = r - time * HALF, starts = STARTS[o.backwards ? 1 : 0], own = LEN_SEVEN.findIndex((n, i) => inside >= starts[i] && inside < starts[i] + n), base = pass * R + (time * HALF + starts[own]) * STEPS;
    if (!own) { const e = Math.floor((P - base) / 44); return laying(e, base + e * 44, { pass, time, base, arc: ARC[time][0], sing: true, k: e }); }
    const len = BARS[own] * STEPS, k = Math.floor((P - base) / len); return { c: k, a: base + k * len, b: base + (k + 1) * len, pass, time, own, base, bar: k, arc: ARC[time][own] * (own === 5 ? .88 + .08 * k : 1), sing: true };
  }
  if (plan === 'laying') { const e = Math.floor(P / 44), k = e - (o.intro ?? 0); return laying(k, e * 44, { pass: Math.max(0, k >> 3), arc: 1, base: 0, k, sing: k >= 0 && (k & 7) < 6 }); }
  if (plan === 1 && o.ending === 'herring' && !o.square) {
    const len = 13 * STEPS, n = Math.floor(P / len);
    if (n >= 3) return { c: 0, a: 3 * len, b: 3 * len + STEPS, own: 1, bar: 0, pass: 0, base: 0, sing: false, arc: 1, end: true };
    if (n === 2) { const lp = (P - 2 * len) / STEPS; return { c: lp < 6 ? 2 : 3, a: 2 * len, b: 3 * len, own: 1, bar: 2, pass: 0, base: 0, sing: true, arc: 1, cadence: true }; }
  }
  const len = (o.square ? 12 : BARS[plan]) * STEPS, n = Math.floor(P / len), k = n - (o.intro ?? 2); // two chords to walk in, the phrase twice, and twice without it
  return { c: ((k % 4) + 4) % 4, a: n * len, b: (n + 1) * len, own: plan, bar: ((k % 4) + 4) % 4, pass: Math.max(0, k >> 4), base: 0, sing: plan === 2 ? k >= 0 : k >= 0 && k % 16 < 8, arc: k < 0 ? .7 : (plan === 2 || k % 16 < 8) ? 1 : .85 };
}
/** What sounds in the arrangement 'piano'. Events also carry `seat`, the chair a note of the first player's part comes from. */
function writtenSeven(v, P, o) { return o.band && v < 7 && !(o.each || o.freeze != null) ? writtenChairs(v, P, o).map((e) => (e.inst?.startsWith('band-') ? e : toBand(v, e))).filter(Boolean) : writtenChairs(v, P, o); }
function writtenHerringRemade(v, P, o) {
  if (P % STEPS) return [];
  const p = P / STEPS, spec = HERRING_REMADE, out = [];
  const addP = (seat, pulses, midi, vel, keep, x) => out.push({ seat, inst: SEATS[seat]?.[0], d: pulses * STEPS, midi, vel, keep, w: 1, start: false, gain: .47, level: true, free: true, ...x });
  if (v === 1) {
    if (p === 39) {
      out.push({ seat: null, inst: undefined, d: STEPS, midi: 69, vel: LIFT[1] * .90, keep: 1.2, w: 1, start: true, free: true, tune: true, ending: true, sec: 3.68, gain: 1, level: true, take: { fade: 1 } });
      return out;
    }
    for (const [st, d, m, vel, s] of spec.clar) if (st === p) out.push({ seat: null, inst: undefined, d: d * STEPS, midi: m, vel: LIFT[1] * vel, keep: 1.1, w: 1, start: !!s, free: true, tune: true, gain: 1, level: true });
    return out;
  }
  if (v === 0) {
    if (p === 39) {
      if (o.band) {
        out.push({ inst: 'band-bassclar', seat: 'band-bassclar', d: 2, sec: 3.68, midi: 45, vel: .72, keep: 1.3, w: 1, start: true, gain: 1, free: true, ending: true, take: { fade: 1 } });
        out.push({ inst: 'band-chord', seat: 'band-organ', d: 2, sec: 3.68, midi: 57, vel: .58, keep: 1.1, w: 1, start: false, gain: 1, free: true, ending: true, take: { fade: 1, chord: 0 } });
        out.push({ inst: 'band-viola', seat: 'band-viola', d: 2, sec: 3.68, midi: 60, vel: .58, keep: 1, w: 1, start: false, gain: 1, free: true, ending: true, take: { fade: 1 } });
        out.push({ inst: 'band-marimba', seat: 'band-marimba', d: 2, midi: 57, vel: .60, keep: 1.1, w: 1, start: false, gain: 1, free: true, ending: true, take: { br: .86 } });
      } else {
        [57, 64, 71].forEach((m) => addP('organ', 7, m, .22, 1, { ending: true, sec: 3.68 }));
        addP('pedal', 7, 45, .36, 1.3, { start: true, ending: true, sec: 3.68 });
        addP('viola', 7, 60, .34, 1, { ending: true, sec: 3.68 });
        addP('marimba', 1, 57, .48, 1.1, { ring: true, ending: true });
      }
      return out;
    }
    for (const [st, d, m, vel, s] of spec.viola) if (st === p) {
      if (o.band) out.push({ inst: 'band-viola', seat: 'band-viola', d: d * STEPS, midi: m, vel, keep: 1, w: 1, start: !!s, gain: 1, free: true });
      else addP('viola', d, m, vel * .52, 1, { start: !!s });
    }
    for (const [st, d, m, vel, s] of spec.bass) if (st === p) {
      if (o.band) out.push({ inst: 'band-bassclar', seat: 'band-bassclar', d: d * STEPS, midi: m, vel, keep: 1.3, w: 1, start: !!s, gain: 1, free: true });
      else addP('bassclar', d, m, vel * .55, 1.3, { start: !!s });
    }
    for (const [st, m, vel, s] of spec.mar) if (st === p) {
      if (o.band) out.push({ inst: 'band-marimba', seat: 'band-marimba', d: STEPS, midi: m, vel, keep: 1, w: 1, start: !!s, gain: 1, free: true, ring: true });
      else addP('marimba', 1, m, vel * .65, 1, { start: !!s, ring: true });
    }
    for (const [st, d, ci, vel] of spec.orgAt) if (st === p) {
      for (const m of ORG_PADS_PURE_F[ci]) {
        if (o.band) out.push({ inst: 'band-organ', seat: 'band-organ', d: d * STEPS, midi: m, vel, keep: .8, w: .8, start: st === 0 || st === 13 || st === 26 || st === 32, gain: 1, free: true });
        else addP('organ', d, m, vel * .72, .8, { start: st === 0 || st === 13 || st === 26 || st === 32 });
      }
    }
    return out;
  }
  return out;
}
function writtenMooringPiet(P, o) {
  if (P % STEPS) return [];
  const p = ((P / STEPS) % 36 + 36) % 36, mode = o.piet36, out = [], sc = o.pietScale ?? 1;
  const post = o.post ?? (mode === 'alone' ? 'none' : mode === 'remade' ? 'rope' : 'foot');
  const wrist = o.wrist ?? (mode === 'together' || mode === 'loop');
  const isStage = mode !== 'loop' && mode !== 'foot';
  const add = (inst, pulses, midi, vel, keep, x) => out.push({ inst: `band-${inst}`, seat: `band-${inst}`, d: pulses * STEPS, midi, vel: vel * sc, keep, w: keep > .9 ? 1 : keep > .5 ? .8 : .4, start: false, gain: 1, free: true, ...x });
  if (post === 'foot' && PIET_T_FEET.has(p)) {
    const lvl = p === 24 ? 1.18 : 1;
    out.push({ inst: 'band-bare-foot', seat: 'band-bare-foot', d: STEPS, midi: 0, vel: 3.9 * lvl * sc, keep: 2, w: 1, start: p === 0, gain: 1, free: true, exact: true, ending: isStage && p === 32 });
  } else if (post === 'rope' && p === 0) {
    out.push({ inst: 'band-rope', seat: 'band-rope', d: 2 * STEPS, midi: 0, vel: 4.0 * sc, keep: 2, w: 1, start: true, gain: 1, free: true, exact: true });
  }
  if (mode === 'foot') return o.band ? out : bandToPiano(out);
  const rem = mode === 'remade';
  const vList = rem ? PIET_T_REMADE_VIOLA : PIET_T_VIOLA;
  for (const [st, d, m, vel, kv] of vList) if (st === p) add('soloviola', d, m, vel * 1.05, kv ?? 1.1, { tune: true, start: st === 4 || st === 12 || st === 20 || st === 28, ending: isStage && st >= 33 });
  const cRow = rem ? PIET_T_REMADE_CELLO[p] : (p < 35 || wrist ? PIET_T_CELLO[p] : null);
  if (cRow) add('cello', 1, cRow[0], cRow[1] * 1.14, cRow[2] ?? (p % 6 === 0 ? 1.1 : .55), { start: p === 0 || p === 12 || p === 24 || p === 30, ending: isStage && p >= 34 });
  if (mode === 'together') {
    for (const [st, m, vel, kv] of PIET_T_HORN) if (st === p && (st < 35 || wrist)) add('horn', 1, m, vel * .88, kv, { start: st === 0 || st === 6 || st === 12 || st === 18 || st === 24 || st === 30, ending: isStage && st === 35 });
  }
  return o.band ? out : bandToPiano(out);
}
function writtenEbbV(P, o) {
  if (P % STEPS) return [];
  const pRaw = Math.floor(P / STEPS), mode = o.ebb45, out = [], sc = o.ebbScale ?? 1;
  const isStage = mode === 'certain' || mode === 'remade';
  let p;
  if (mode === 'held') p = ((pRaw % 9) + 9) % 9;
  else if (mode === 'hum') p = ((pRaw % 36) + 36) % 36;
  else if (o.loop > 0) { const lf = o.loopFrom || 0; p = ((lf + (((pRaw - lf) % o.loop) + o.loop) % o.loop) % 45 + 45) % 45; }
  else p = ((pRaw % 45) + 45) % 45;
  const add = (inst, seat, pulses, midi, vel, keep, x) => out.push({ inst: `band-${inst}`, seat: `band-${seat}`, d: pulses * STEPS, midi, vel: vel * sc, keep, w: keep > .9 ? 1 : keep > .5 ? .8 : .4, start: false, gain: 1, free: true, ...x });
  if (mode === 'held') {
    const [st, d, m, vel, kv] = EBB_V_HELD;
    if (p === st) add('humlow', 'humlow', d, m, vel * 1.62, kv, { tune: true, start: true });
    return o.band ? out : bandToPiano(out);
  }
  if (mode === 'hum') {
    for (const [st, d, m, vel, kv] of EBB_V_HUM) if (st === p) add('hum', 'humfar', d, m, vel * 1.62 * .76, kv, { tune: true, start: true, take: { prev: 0 } });
    return o.band ? out : bandToPiano(out);
  }
  if (mode === 'remade') {
    for (const [st, d, m, vel, kv, prev] of EBB_V_REMADE_V1) if (st === p) add('hum', 'hum1', d, m, vel * 1.42, kv, { tune: true, start: st % 9 === 0, take: { prev } });
    for (const [st, d, m, vel, kv] of EBB_V_REMADE_V2) if (st === p) add('hum2', 'hum2', d, m, vel * 1.32, kv, { tune: true, start: st === 1 });
    const mr = EBB_V_REMADE_MARIMBA[p];
    if (mr) add('ebbmarimba', 'ebbmarimba', 1, mr[0], mr[1] * .45, mr[2], { ring: true, start: p % 9 === 0 || p % 9 === 5, ending: isStage && p >= 41 });
    for (const [st, d, m, vel, kv, prev] of EBB_V_REMADE_FLUTE) if (st === p) add('altoflute', 'altoflute', d, m, vel * .68, kv, { start: prev === 0, take: { prev }, ending: isStage && st >= 41 });
    return o.band ? out : bandToPiano(out);
  }
  for (const [st, d, m, vel, kv] of EBB_V_VOICE) if (st === p) add('hum', 'hum', d, m, vel * 1.62, kv, { tune: true, start: true, take: { prev: 0 } });
  const mr = EBB_V_MARIMBA[p];
  if (mr) add('ebbmarimba', 'ebbmarimba', 1, mr[0], mr[1] * .45, mr[2], { ring: true, start: p % 9 === 0 || p % 9 === 5, ending: isStage && p >= 41 });
  for (const [st, d, m, vel, kv, prev] of EBB_V_FLUTE) if (st === p) add('altoflute', 'altoflute', d, m, vel * .68, kv, { start: prev === 0, take: { prev }, ending: isStage && st >= 41 });
  return o.band ? out : bandToPiano(out);
}
function writtenChairs(v, P, o) {
  if (o.piet36) return v === 0 ? writtenMooringPiet(P, o) : [];
  if (o.ebb45) return v === 0 ? writtenEbbV(P, o) : [];
  if (o.ending === 'herring' && o.plan === 1 && o.state?.[1] === 'remade') return writtenHerringRemade(v, P, o);
  const at = placeSeven(P, o), C = FIELDS_SEVEN[at.c], out = [], tape = v === TAPE, round = o.plan === 'round', p = (P - (at.start ?? at.a)) / STEPS, remade = o.state?.[v] === 'remade';
  const add = (seat, pulses, midi, vel, keep, x) => out.push({ seat, inst: SEATS[seat]?.[0], d: pulses * STEPS, midi, vel, keep, w: keep > .9 ? 1 : keep > .5 ? .8 : .4, start: false, gain: .47, level: true, ...x });
  if (v > 0 && v < 7) { // the other six
    if (at.end) {
      if (o.ending === 'herring' && v === 1 && P === at.a) {
        add(null, 1, 69, LIFT[1] * .88, 1.2, { inst: undefined, tune: true, start: true, free: true, ending: true, sec: 3.68, gain: 1, take: { fade: 1 } });
        if (remade) add(null, 1, 64, .45 * .95, .9, { inst: undefined, free: true, ending: true, sec: 3.68, gain: 1, take: { fade: 1 } });
      }
      return out;
    }
    if (round && at.own === 0) return out;
    const all = at.own === 6 && round && (v === 1 || v === 3 || v === 4), pair = round && at.time && (at.own === 2 || at.own === 3) && (v === 2 || v === 3), low = round && at.time && at.own === 4 && v === 1; // everybody takes the last phrase; the two halves of Mooring meet; the clarinet goes along under the voice
    const line = at.sing && (round ? (at.own === v || pair ? v : all ? 6 : low ? 4 : 0) : o.tunes?.includes(v) ? v : 0), hush = round && at.own === 6 && at.bar === 3 && p >= 5; // the last five is left to one organ
    if (line) {
      if (line === 2) {
        const endM = !round && o.ending === 'mooring-noor' && at.bar === 3;
        const row = remade ? (endM ? MOORING_REMADE_END : MOORING_REMADE[at.bar]) : (endM ? MOORING_END : TUNE_SEVEN[2][at.bar]);
        let t = 0; for (const [m, d, kv, fade, rv, rs] of row) {
          if (m && p === t && !(hush && v !== 6)) {
            const sp = at.bar * 12 + t, n = Math.min(d, (at.b - P) / STEPS), keep = kv ?? (t ? (d >= 3 ? .8 : .55) : 1.1);
            if (o.knuckle) {
              const kAcc = sp % 12 === 0 ? 1.12 : sp === 28 || sp === 40 ? 1.04 : sp % 3 === 0 ? .95 : .78;
              add(null, n, m, kAcc * at.arc, keep, { inst: undefined, tune: true, start: !t, free: true, gain: 1 });
            } else {
              const acc = remade ? rv : (sp % 12 === 0 ? 1.04 : sp % 3 === 0 ? .94 : .86) * (m < 51 ? 1.08 : 1);
              const vel = LIFT[2] * acc * at.arc * (pair && at.own !== 2 ? .88 : 1);
              add(null, n, m, vel, keep, { inst: undefined, tune: true, start: remade ? !!rs : !t, free: true, gain: 1, ...(fade ? { ending: true, take: { fade: 1 } } : {}) });
            }
          }
          t += d;
        }
        return out;
      }
      const row = line === 1 && remade ? HERRING_REMADE_ROUND[at.bar] : at.cadence && line === 1 ? HERRING_CADENCE : TUNE_SEVEN[line][at.bar];
      let t = 0; for (const [m, d] of row) {
        if (m && p === t && !(hush && v !== 6)) { const vel = LIFT[v] * at.arc * (hush ? .4 : 1) * (all ? .72 : low ? .7 : pair && at.own !== v ? .8 : 1), n = Math.min(d, (at.b - P) / STEPS); add(null, v === 5 ? 1 : n - .1, m - (low ? 12 : 0), vel, t ? (d >= 3 ? .8 : .55) : 1.1, { inst: undefined, tune: true, start: !t, free: v !== 5, ring: v === 5, gain: 1 });
          if (v === 5 && d > 1) add(null, 1, C.fig[2], .34 * at.arc, .4, { inst: undefined, after: STEPS, gain: 1, ring: true }); // the left hand keeps the pulse going under the longer strokes
          if (remade && line === v && line !== 1) add(null, n - .3, underOf(C, m), .45 * at.arc, .4, { inst: undefined, gain: 1 }); }
        t += d;
      }
      if (line === v && v === 4 && p === 5) out.push({ d: 6, midi: 69, w: .9, vel: .5, inst: 'inbreath' });
      if (v !== 6 || hush) return out;
    }
    if (hush && !line) return out;
    const how = round ? UNDER[at.time][at.own][v] : 1; if (!how) return out;
    for (const e of writtenAt(v, P, { ...o, g: false, at: { ...at, arc: 1 }, chord: C, q: round ? P - at.base : P, tunes: [] })) out.push({ ...e, vel: e.vel * how * (line ? .3 : .5) * (round ? .8 + .2 * at.arc : at.arc) });
    return out;
  }
  if (P % STEPS) return out;
  if (o.band && !tape && at.own === 0) return writtenBand(P, at, p, o);
  const roll = (t, midis, n, vel, seat = 'hand') => midis.forEach((m, i) => add(i || seat !== 'hand' ? seat : 'low', n, m, vel, 1.1, { after: i * .3, free: true }));
  if (at.end) {
    if (P === at.a) {
      if (o.ending === 'herring' && o.band) {
        out.push({ inst: 'band-bassclar', seat: 'band-bassclar', d: 2, sec: 3.68, midi: 45, vel: .62, keep: 1.3, w: 1, start: true, gain: 1, free: true, ending: true, take: { fade: 1 } });
        out.push({ inst: 'band-chord', seat: 'band-organ', d: 2, sec: 3.68, midi: 57, vel: .54, keep: 1.1, w: 1, start: false, gain: 1, free: true, ending: true, take: { fade: 1, chord: 0 } });
        if (o.full) {
          out.push({ inst: 'band-viola', seat: 'band-viola', d: 2, sec: 3.68, midi: 60, vel: .44, keep: 1, w: 1, start: false, gain: 1, free: true, ending: true, take: { fade: 1 } });
          out.push({ inst: 'band-marimba', seat: 'band-marimba', d: 2, midi: 57, vel: .56, keep: 1.1, w: 1, start: false, gain: 1, free: true, ending: true, take: { br: .86 } });
        }
        return out;
      }
      const ex = o.ending === 'herring' ? { ending: true, sec: 3.68 } : {};
      roll(0, [45, 57, 64, 71, 72], 8, .6); [57, 64, 71].forEach((m) => add('organ', 7, m, .2, 1, ex)); add('pedal', 7, 45, .35, 1.3, { start: true, free: true, ...ex });
    }
    return out;
  }
  if (at.own !== 0) { // under somebody else's phrase, in that section's count; or slow chords under the solo and the wait
    if (at.own === 2 && !at.frozen) { // Mooring (Version D): sparse first-organ posts only, silent on pulse 14 and both floor drops
      if (o.tap) return out;
      const noorRemade = o.state?.[2] === 'remade';
      if (noorRemade && (at.bar > 1 || (at.bar === 1 && p > 0))) return out; // rope dropped on count 8: organ stays gone
      const post = MOORING_ORGAN[at.bar]?.[p]; if (!post) return out;
      const [len, bVel, kv] = post, isEnd = !round && o.ending === 'mooring-noor' && at.bar === 3 && p === 6 && !noorRemade;
      const how = (round ? UNDER[at.time][2][0] : 1) * (round ? .5 + .5 * at.arc : at.arc);
      if (o.band) {
        const scale = round ? how * .68 : o.tunes?.length > 1 ? .68 * at.arc : 1.24 * at.arc;
        out.push({ inst: 'band-chord', seat: 'band-organ', d: (isEnd ? 6 : len) * STEPS, midi: ORGAN_CHORDS[at.c][0], vel: bVel * scale, keep: isEnd ? 1.15 : kv, w: kv > .9 ? 1 : .8, start: p === 0, gain: 1, free: true, ...(isEnd ? { ending: true, sec: 2.56, take: { chord: at.c, fade: 1 } } : { take: { chord: at.c } }) });
      } else {
        ORGAN_CHORDS[at.c].forEach((m) => add('organ', isEnd ? 6 : len - .15, m, bVel * .26 * how, isEnd ? 1.15 : kv, { start: p === 0, free: true, ...(isEnd ? { ending: true, sec: 2.56 } : {}) }));
      }
      return out;
    }
    const g = GROUPING[at.own] || [5, 5, 5, 5, 5], n = (at.b - at.a) / STEPS, how = (round ? UNDER[at.time][at.own][0] : 1) * (round ? .5 + .5 * at.arc : at.arc); let s = at.frozen ? Math.floor(p / 25) * 25 : 0;
    if (round && at.own === 6 && at.bar === 3 && p >= 5) return out;
    for (const [i, len] of (at.frozen ? [25] : at.own ? g : Array(Math.ceil(n / 5)).fill(5)).entries()) {
      if (p >= s && p < s + len) {
        const j = p - s, first = i === 0 || !!(at.cadence && i === 2);
        if (!j && len > 1) { if (!o.tap) { add('pedal', len - .3, C.bass - 12, (first ? .42 : .26) * how, first ? 1.3 : .8, { start: first }); (at.own === 1 && o.state?.[1] === 'remade' && at.c === 1 ? [57, 60] : C.pad.slice(1, 4)).forEach((m) => add('organ', len - .3, m, .24 * how, .6)); if (round && at.own > 4) { add('low', len - .3, C.bass - 12, .6 * how, 1.2); }
          if (o.full && at.own === 1 && (i === 0 || i === 2)) add('viola', 5.7, at.cadence && i === 2 ? 62 : [[64, 60], [60, 64], [66, 59], [62, 69]][at.c][i >> 1], .34 * how, .65); } }
        if (len > 1 && !at.frozen) {
          if (o.full && at.own === 1) {
            const mp = [[57, 60, 64, 67, 71], [53, 57, 60, 64, 69], [50, 57, 59, 64, 66], [55, 59, 62, 64, 69]][at.c];
            add('marimba', 1, mp[[0, 2, 4, 3, 1][j % 5]], (j ? .38 : .62) * how, j ? (j % 2 ? .4 : .65) : 1, { start: first && !j, ring: true });
          } else add(round && at.own > 4 ? 'hand' : 'organ', .85, C.fig[[0, 2, 4, 3, 1][j % 5]], (j ? .3 : .46) * how, j ? (j % 2 ? .35 : .6) : 1, { start: first && !j });
        }
      }
      s += len;
    }
    return out;
  }
  // Laying Out itself
  const late = at.split === 14 && !tape, key = late ? '7+4' : '5+6', bars = FIGURE[key], groups = GROUPS[key], turn = late ? 14 : 10, row = at.row, i = at.k < 0 ? 3 : (at.k >> 1) % 4, alone = round && at.time === 1;
  let S = SCENES[i]; if (round) S = alone ? { fig: 'organ', f: row ? .3 : 0, bass: .55, viola: [0, 0], tune: [.85, .95] } : { fig: 'organ', f: .5, bass: .85, viola: [0, .6], tune: [.92, 1.05] };
  else if (late && S.fig === 'marimba') S = { ...SCENES[1], tune: i ? [.98, 1.06] : SCENES[1].tune }; // at the wrong count the wood drops out, and you hear the turn come late
  const step = bars[row][p], hit = p in groups, still = remade && !tape && p >= turn; // his weight in a palm: the last four, held
  if (step && S.f && !still && !(at.pass && !hit && p % 2 && hash(P, 61, o.seed || 0) < .1)) {
    const [m, n] = step, vel = (tape ? .4 : S.f) * (hit ? 1.5 : p % 2 ? .85 : 1), keep = p === 0 || p === turn ? 1.2 : hit ? .85 : p % 2 ? .36 : .6;
    add(tape ? 'hand' : S.fig, n * .85, m, vel, keep, { start: p === 0 || p === turn, ring: true });
  }
  if (o.tap) return out;
  if (hit && (!still || p === turn)) {
    const n = still ? 8 : groups[p], b = C.bass - 12, strong = p === 0 || p === turn;
    if (tape) { add('low', n - .3, b, strong ? .62 : .46, 1.3); }
    else { if (alone) add('low', n - .3, b, .5, 1.3); else add('bassclar', n - .3, b, .62 * S.bass * (strong ? 1.15 : .9), 1.3); add('pedal', n - .3, b, .3 * S.bass, 1.3); }
    if (S.hold && !tape || still) C.pad.slice(0, 3).forEach((m) => add('organ', n - .5, m, .26 * (S.hold || 1.3), .62));
    if (!tape && strong && S.viola[row]) (row ? (p ? [59] : [54, 57]) : [p ? 57 : 60]).forEach((m) => add('viola', (p ? 22 - turn : turn) - .3, m, .42 * S.viola[row], .5));
  }
  if (late && !remade && row && p === turn && S.touch) [55, 59, 62, 64, 69].forEach((m, j) => add('hand', 6, m, .35, .7, { after: j * .1 })); // the piano touches the late turn
  const note = at.sing && o.tunes?.length && TUNE_SEVEN[0][row][p];
  if (note) { const [m, n, keep] = note, vel = (S.tune || SCENES[0].tune)[row]; add('lead', n + .2, m, vel * (tape ? .95 : 1.05), keep, { tune: true, free: true, start: p === 2 }); if (!tape) add('organ', n - .2, m, .4 * vel, keep - .05, { free: true }); }
  if (tape && p === 0) add(null, 4, 57, .8, 1, { inst: 'call-five', optional: true });
  if (tape && p === 10) add(null, 4, 57, .8, 1, { inst: 'call-six', optional: true });
  return out;
}
const underOf = (C, midi) => { for (let m = midi - 3; m > midi - 12; m--) if (C.pcs.includes(m % 12)) return m; return midi - 12; };
/** The chairs, in the arrangement 'piano': instrument, left to right, how much of the room. */
const SEATS = { lead: ['piano', -.04, .75], hand: ['piano', -.12, .35], low: ['piano', -.1, .3], organ: ['organ', -.28, .7], pedal: ['pedal', 0, .3], bassclar: ['bassclar', -.06, .5], clarinet: ['clarinet', .1, .9], viola: ['viola', -.4, .9], marimba: ['marimba', .34, .5], combo: ['combo', .3, .7] };
const CHAIR = [null, 'clarinet', 'bassclar', 'viola', null, 'marimba', 'combo'];

// ───────────── the arrangement the game plays: 'band' ─────────────
/*
 * The outside musician's second sketch as they made it sound (design/gemini-music/sketch/render_laying_out_v2.py): wood on
 * the figure, organ chords only where a group starts, a low reed under them, the clarinet on the tune, viola and voice where
 * it opens. The notes are those of 'piano'. Every number below is theirs. Their program made each note at each length used
 * here (samples/make-band.py), so loudness inside a note is theirs too; and their room is loaded with them.
 */
const BAND_LEVEL = .34; // brings the sketch to the level of the rest of the game
const PAN_BAND = { marimba: [.46, .28], ebbmarimba: [.22, .34], organ: [-.42, .4], bassclar: [-.1, .24], horn: [-.12, .36], clarinet: [.1, .34], altoflute: [-.20, .38], viola: [-.52, .48], soloviola: [-.14, .36], cello: [.18, .28], 'bare-foot': [.15, .30], rope: [-.16, .28], voice: [.36, .58], hum: [-.04, .26], humfar: [.16, .52], humlow: [-.04, .26], hum1: [-.15, .26], hum2: [.15, .26], organ2: [.3, .4] };
const ACCENT = { // how hard each note of the figure, each chord and each low note is played, in order
  '5+6': { fig: ['100 72 82 88 72 68 88 72 82 102 74 84 90 72 68 88 72 78 84 80', '100 72 86 90 76 68 88 72 86 102 74 84 92 74 68 88 72 78 82 80'], organ: ['95 70 100 74', '98 74 102 76'], bass: '100 76 102 78' },
  '7+4': { fig: ['100 72 82 88 72 68 88 72 84 70 98 76 88 105 76 88 72 90 74 86', '100 72 86 90 76 68 88 72 84 70 98 76 88 105 76 90 72 90 74 86'], organ: ['95 70 92 106 76', '98 72 94 106 78'], bass: '100 76 96 108 80' },
};
const nums = (s) => s.split(' ').map((x) => x / 100), ORGAN_CHORDS = [[57, 60, 64, 71], [53, 57, 60, 64], [50, 54, 57, 59, 64], [55, 59, 62, 64, 69]], TUNE_TOUCH = [[.94, .82, .86, 1.04, .86], [1.05, .88, .84, 1.02, .84]];
const BAND = Object.fromEntries(Object.entries(ACCENT).map(([k, a]) => [k, [0, 1].map((row) => {
  const f = nums(a.fig[row]), o = nums(a.organ[row]), b = nums(a.bass), at = {}; Object.keys(FIGURE[k][row]).map(Number).sort((x, y) => x - y).forEach((p, i) => { at[p] = { f: f[i] }; });
  Object.keys(GROUPS[k]).map(Number).sort((x, y) => x - y).forEach((p, i) => { Object.assign(at[p], { o: o[i], b: b[i] }); }); return at;
})]));
/** Pairs of elevens. wood, organ, low reed, tune; how bright the wood; and who joins: soft, then opening, then full, then suddenly quieter. */
const SHAPE = {
  soft: [{ m: .56, o: .46, b: .5, br: .86, late: true }, { m: .68, o: .56, b: .62, br: 1 }],
  full: [{ m: .74, o: .64, b: .7, t: .98, br: 1.04, voice: .44 }, { m: .84, o: .74, b: .8, t: 1.08, br: 1.14, voice: .515, viola: .635 }],
  less: [{ m: .7, o: .58, b: .76, t: .84, br: 1.08 }, { m: .76, o: .66, b: .8, t: .94, br: 1.1, viola: .444 }],
};
const FORM = ['full', 'less', 'full', 'soft'];

function writtenBand(P, at, p, o) {
  const out = [], add = (inst, pulses, midi, vel, keep, x) => out.push({ inst: `band-${inst}`, seat: `band-${inst === 'chord' ? 'organ' : inst}`, d: pulses * STEPS, midi, vel, keep, w: keep > .9 ? 1 : keep > .5 ? .8 : .4, start: false, gain: 1, free: true, ...x });
  if (at.end) { // the last pulse, and what hangs after it
    if (P !== at.a) return out; const n = 9.2, fade = { fade: 1 };
    add('bassclar', n, 45, .45, 1.3, { start: true, take: fade }); add('chord', n, 57, .405, 1.1, { take: { ...fade, chord: 0 } }); [[57, .68], [64, .58], [71, .52], [72, .44]].forEach(([m, x], i) => add('marimba', 1, m, x * .56, 1.1, { after: i * STEPS, take: { br: .86 } }));
    add('clarinet', n, 69, .59, 1.1, { take: fade }); add('viola', n, 60, .317, 1, { take: fade }); add('voice', n, 76, .294, 1, { after: 1.5, take: fade }); return out;
  }
  const remade = o.state?.[0] === 'remade', late = at.split === 14, key = late ? '7+4' : '5+6', turn = late ? 14 : 10, row = at.row, k = at.k ?? 0, time = o.plan === 'round' ? at.time : null;
  const name = time != null ? (time ? 'less' : k < 0 ? 'soft' : 'full') : k < 0 ? 'soft' : FORM[(k >> 1) % 4], S = SHAPE[name][row], x = BAND[key][row][p], still = remade && p >= turn, chord = row * 2 + (p >= turn ? 1 : 0), again = k >= 0 && (k >> 1) % 4 === 2;
  if (x && !still) { const [m, n] = FIGURE[key][row][p]; add('marimba', n, m, S.m * x.f, p === 0 || p === turn ? 1.2 : x.o ? .85 : p % 2 ? .36 : .6, { start: p === 0 || p === turn, take: { br: S.br } }); }
  if (o.tap) return out;
  if (x?.o && (!still || p === turn)) {
    const n = still ? 8 : GROUPS[key][p];
    add('chord', n, ORGAN_CHORDS[chord][0], S.o * x.o, .75, { take: { chord } });
    if (!(S.late && k < 0 && p < turn)) add('bassclar', n, FIELDS_SEVEN[chord].bass - 12, S.b * x.b, 1.3);
  }
  if (S.viola && (p === 0 || p === turn)) add('viola', p ? 22 - turn : turn, (late ? [66, 67] : [69, 71])[p ? 1 : 0], S.viola * (p ? 1.06 : .96), .5);
  if (S.voice && p === 10 && !again && at.sing) add('voice', 6, 76, S.voice, .45);
  const note = at.sing && o.tunes?.length && S.t && TUNE_SEVEN[0][row][p];
  if (note) { const all = Object.entries(TUNE_SEVEN[0][row]), i = all.findIndex(([q]) => +q === p); add('clarinet', note[1], note[0], S.t * TUNE_TOUCH[row][i], note[2], { tune: true, start: p === 2, take: { prev: i ? all[i - 1][1][0] : 0 } }); }
  return out;
}
/** The other six in the same sounds. How loud each is when it plays as written for 'piano'. */
const TO_BAND = [null, ['clarinet', 1.25], ['horn', 1.25], ['viola', 1.35], ['voice', 1.4], ['marimba', 1.75], ['organ2', 1.4]], UNDER_BAND = { organ: ['organ', 1.1], hand: ['organ', .75], pedal: ['bassclar', 1.1], marimba: ['marimba', 1.15], viola: ['viola', 1.05] };
function toBand(v, e) {
  const to = v ? !e.inst && TO_BAND[v] : UNDER_BAND[e.seat]; if (!to) return v ? e : null;
  return { ...e, inst: `band-${to[0]}`, seat: `band-${to[0]}`, vel: e.vel * to[1], gain: 1, as: undefined };
}

// ───────────── piece-so-far stretches ('top-herring' and later chapters) ─────────────
const HERRING_CADENCE = [[74, 3], [71, 3], [69, 3], [71, 3], [0, 1]]; // Bar 2 of 39-pulse Herring: D5, B4 (D6/9), A4, B4 (G6/9), empty 13th -> resolves to A4 on Am9
const HERRING_MARIMBA = [[57, 60, 64, 67, 71], [53, 57, 60, 64, 69], [50, 57, 59, 64, 66], [55, 59, 62, 64, 69]];
const VAMP_MARIMBA = [[57, 64, 60], [53, 60, 57], [50, 57, 59], [55, 62, 59]];
/**
 * Table of stretches for piece-so-far cues. Each entry defines a chapter's stretch: count total, pulses per count,
 * pulse rate relative to 150 ppm, optional tail (seconds at end of the last count), and musical writer (`plan`).
 * A chapter adds one stretch entry here, one cue row in CUE_TABLE, and its chords and notes below ('top-mooring-noor' is chapter three's).
 */
export const STRETCHES = {
  'laying-out': { id: 'laying-out', counts: 34, unit: 2, rate: 1,       tail: 4 / 30, plan: 'laying-out' },
  'rise':       { id: 'rise',       counts: 5,  unit: 3, rate: 45 / 46, tail: 0,      plan: 'rise' },
  'herring':    { id: 'herring',    counts: 13, unit: 3, rate: 1.101,   tail: 0,      plan: 'herring' },
  'mooring-noor': { id: 'mooring-noor', counts: 24, unit: 2, rate: 1,   tail: 0,      plan: 'mooring-noor' },
  'mooring-piet': { id: 'mooring-piet', counts: 18, unit: 2, rate: 1,   tail: 0,      plan: 'mooring-piet' },
  'ebb':          { id: 'ebb',          counts: 45, unit: 1, rate: 1,   tail: 0,      plan: 'ebb', noVamp: true },
};
function buildStretches(list, basePd) {
  let step = 0, sec = 0;
  return list.map((item, idx) => {
    const def = typeof item === 'string' ? STRETCHES[item] : item;
    const pulses = def.counts * def.unit, steps = pulses * STEPS, pd = basePd / def.rate;
    const pulseSec = pd * STEPS, countSec = pulseSec * def.unit, tail = def.tail || 0;
    const s = { ...def, idx, pulses, steps, pd, pulseSec, countSec, tail, stepStart: step, stepEnd: step + steps, secStart: sec, secEnd: sec + steps * pd + tail, isLast: idx === list.length - 1 };
    step = s.stepEnd; sec = s.secEnd;
    return s;
  });
}
function stretchForStep(stretches, P) {
  for (const s of stretches) if (P < s.stepEnd) return s;
  return stretches[stretches.length - 1];
}
function pieceSecAt(stretches, P) {
  const last = stretches[stretches.length - 1];
  if (P >= last.stepEnd) return last.secEnd + (P - last.stepEnd) * last.pd;
  const s = stretchForStep(stretches, P);
  return s.secStart + (P - s.stepStart) * s.pd;
}
function buildTempoMap(segs, basePd) {
  let sec = 0;
  return segs.map(([p, rate], i) => {
    const step = p * STEPS, pd = basePd / rate;
    if (i > 0) { const prev = segs[i - 1]; sec += (p - prev[0]) * STEPS * (basePd / prev[1]); }
    return { step, pd, rate, sec };
  });
}
function mapTime(tm, step) {
  let s = tm[0]; for (let i = 1; i < tm.length; i++) if (step >= tm[i].step) s = tm[i]; else break;
  return s.sec + (step - s.step) * s.pd;
}
function mapStep(tm, sec) {
  let s = tm[0]; for (let i = 1; i < tm.length; i++) if (sec >= tm[i].sec) s = tm[i]; else break;
  return s.step + (sec - s.sec) / s.pd;
}
function mapPd(tm, step) {
  let s = tm[0]; for (let i = 1; i < tm.length; i++) if (step >= tm[i].step) s = tm[i]; else break;
  return s.pd;
}
function chordAtStretchStep(stretches, P) {
  const last = stretches[stretches.length - 1];
  if (P >= last.stepEnd) return last.plan === 'mooring-noor' || last.plan === 'mooring-piet' ? 3 : 0; // Mooring ends on G, everything before it resolves to Am9
  const s = stretchForStep(stretches, P), lp = Math.floor((P - s.stepStart) / STEPS);
  if (s.plan === 'laying-out') {
    if (lp >= 66) return 1; // Fmaj7 seated cadence at pulses 66-67
    const e = Math.floor(lp / 22), row = e % 2, late = lp % 22 >= 10 ? 1 : 0;
    return row * 2 + late;
  }
  if (s.plan === 'rise') return lp < 6 ? 2 : 3; // D6/9 (counts 1-2) -> G6/9 (counts 3-5)
  if (s.plan === 'herring') return lp < 13 ? 0 : lp < 26 ? 1 : lp < 32 || !s.isLast ? 2 : 3;
  if (s.plan === 'mooring-noor') return Math.floor(lp / 12) % 4;
  if (s.plan === 'mooring-piet') return lp < 12 ? 0 : lp < 24 ? 1 : lp < 30 ? 2 : 3;
  if (s.plan === 'ebb') return Math.floor(lp / 9) % 4;
  return 0;
}
/** Maps 'band-*' stretch events to recorded 'piano' seats when arrangement === 'piano'. */
function bandToPiano(list) {
  const map = { 'band-clarinet': ['clarinet', 'clarinet', .9], 'band-bassclar': ['bassclar', 'bassclar', .75], 'band-horn': ['bassclar', 'bassclar', .8], 'band-organ': ['organ', 'organ', .75], 'band-chord': ['organ', 'organ', .6], 'band-marimba': ['marimba', 'marimba', .7], 'band-ebbmarimba': ['marimba', 'marimba', .5], 'band-viola': ['viola', 'viola', .8], 'band-soloviola': ['viola', 'viola', .85], 'band-cello': ['pedal', 'pedal', .65], 'band-voice': ['voice', 'voice', .8], 'band-hum': ['voice', 'voice', .7], 'band-humlow': ['voice', 'voice', .6], 'band-hum2': ['voice', 'voice', .65], 'band-altoflute': ['clarinet', 'clarinet', .5] };
  return list.flatMap((e) => {
    if (e.inst === 'band-bare-foot' || e.inst === 'band-rope') return [{ ...e, inst: e.inst.slice(5), seat: null, gain: .47 }];
    if (e.inst === 'band-chord' && e.take?.chord != null) return ORGAN_CHORDS[e.take.chord].slice(0, 3).map((m) => ({ ...e, inst: 'organ', seat: 'organ', midi: m, vel: e.vel * .42, gain: .47, level: true }));
    const to = map[e.inst]; return to ? [{ ...e, inst: to[0], seat: to[1], vel: e.vel * to[2], gain: .47, level: true }] : [e];
  });
}
/** Notes for one piece step P of a multi-stretch cue ('top-herring'). */
function writtenStretch(l, v, P) {
  if (v !== 0 || P % STEPS) return [];
  const o = l.score, out = [], add = (inst, pulses, midi, vel, keep, x) => out.push({ inst: `band-${inst}`, seat: `band-${inst === 'chord' ? 'organ' : inst}`, d: pulses * STEPS, midi, vel, keep, w: keep > .9 ? 1 : keep > .5 ? .8 : .4, start: false, gain: 1, free: true, ...x });
  if (P >= l.stretchEnd) {
    if (P === l.stretchEnd && l.cue.ending === 'herring') {
      add('bassclar', 1, 45, .46, 1.3, { sec: 3.68, start: true, ending: true, take: { fade: 1 } });
      add('chord', 1, 57, .42, 1.1, { sec: 3.68, ending: true, take: { fade: 1, chord: 0 } });
      add('clarinet', 1, 69, .72, 1.2, { sec: 3.68, tune: true, start: true, ending: true, take: { fade: 1 } });
      add('viola', 1, 60, .32, 1, { sec: 3.68, ending: true, take: { fade: 1 } });
      add('marimba', 1, 57, .44, 1.1, { ending: true, take: { br: .86 } });
    }
    return o.band ? out : bandToPiano(out);
  }
  const s = stretchForStep(l.stretches, P), lp = (P - s.stepStart) / STEPS;
  if (s.plan === 'laying-out') {
    if (lp < 66) {
      const layO = { ...o, plan: 'laying', intro: 0, tunes: [0] }, at = placeSeven(P, layO);
      return o.band ? writtenBand(P, at, lp % 22, layO) : writtenChairs(0, P, layO);
    }
    if (lp === 66) {
      // Join 1: seated Fmaj7 cadence (count 34, pulses 66-67) followed by the 1/3-pulse breath (4/30 s) before D6/9 in Getting Up
      add('bassclar', 2, 41, .56, 1.3, { start: true });
      add('chord', 2, 53, .44, .75, { take: { chord: 1 } });
      add('marimba', 1, 53, .48, 1.1, { start: true, take: { br: .86 } });
    } else if (lp === 67) {
      add('marimba', 1, 60, .34, .6, { take: { br: .86 } });
    }
    return o.band ? out : bandToPiano(out);
  }
  if (s.plan === 'rise') {
    // Getting up: 5 counts of 3 pulses (15 pulses, rate 45/46). D6/9 on counts 1-2 (floor), G6/9 on counts 3-5 (rise to lunge).
    // Join 2: pulse 14 is an empty breath pulse foreshadowing Herring's empty 13th and launching Herring cleanly on Am9 / C5.
    if (lp === 14) return [];
    const ci = Math.floor(lp / 3), j = lp % 3, c = lp < 6 ? 2 : 3, C = FIELDS_SEVEN[c], len = ci === 4 ? 2 : 3;
    const riseMar = [[50, 57, 66], [50, 57, 64], [55, 62, 71], [55, 62, 69], [55, 62]][ci];
    add('marimba', 1, riseMar[j], (j === 0 ? .56 : j === 1 ? .40 : .45) * (.94 + .04 * ci), j === 0 ? 1.1 : .5, { start: j === 0 && (ci === 0 || ci === 2), take: { br: [.92, .96, 1.02, 1.04, 1.08][ci] } });
    if (j === 0) {
      add('bassclar', len - .25, C.bass - 12, [.68, .62, .74, .68, .76][ci], 1.3, { start: ci === 0 || ci === 2 });
      C.pad.slice(1, 4).forEach((m) => add('organ', len - .25, m, [.19, .18, .21, .20, .22][ci], .65));
      add('clarinet', len - .15, [66, 69, 71, 69, 71][ci], [.78, .86, .96, .90, 1.02][ci], [1.15, .75, 1.05, .65, 1.15][ci], { tune: true, start: ci === 0 || ci === 2 });
      if (ci >= 2) add('viola', len - .2, [0, 0, 62, 64, 62][ci], [0, 0, .33, .35, .37][ci], .55);
    }
    return o.band ? out : bandToPiano(out);
  }
  if (s.plan === 'herring') {
    const bar = Math.floor(lp / 13), q = lp % 13;
    if (q === 12) return []; // empty 13th pulse of every bar
    const cad = bar === 2 && s.isLast && l.cue.ending === 'herring';
    const c = bar < 2 ? bar : cad ? (q < 6 ? 2 : 3) : 2, C = FIELDS_SEVEN[c];
    const i = Math.floor(q / 3), j = q % 3, first = i === 0 || (cad && i === 2);
    // Accompaniment matched to herring-certain's exact band balance and loudness
    const mp = HERRING_MARIMBA[c];
    add('marimba', 1, mp[[0, 2, 4, 3, 1][j % 5]], j ? .31 : .50, j ? (j % 2 ? .4 : .65) : 1, { start: first && !j, take: { br: 1.04 } });
    if (j === 0) {
      add('bassclar', 2.7, C.bass - 12, first ? .34 : .21, first ? 1.3 : .8, { start: first });
      C.pad.slice(1, 4).forEach((m) => add('organ', 2.7, m, .19, .6));
      if (i === 0 || i === 2) add('viola', 5.7, cad && i === 2 ? 62 : [[64, 60], [60, 64], [66, 59], [62, 69]][c][i >> 1], .26, .65);
    }
    const row = cad ? HERRING_CADENCE : TUNE_SEVEN[1][bar];
    let t = 0;
    for (const [m, d] of row) {
      if (m && q === t) add('clarinet', d - .1, m, 1.08, t ? (d >= 3 ? .8 : .55) : 1.1, { tune: true, start: !t });
      t += d;
    }
    return o.band ? out : bandToPiano(out);
  }
  if (s.plan === 'mooring-noor') { // the horn's line and the organ's posts, exactly as 'mooring-noor-certain' has them
    const at = P - s.stepStart, noor = { ...o, band: true, plan: 2, intro: 0, tunes: [2], ending: s.isLast ? l.cue.ending : l.stretches[s.idx + 1]?.plan === 'mooring-piet' ? 'mooring-noor' : null, state: null }; // when his half follows, her half still ends as it does alone (D4 for one pulse, E4 for two, on her last count): his first pulse comes on the pulse after
    const list = [2, 0].flatMap((who) => writtenSeven(who, at, noor));
    return o.band ? list : bandToPiano(list);
  }
  if (s.plan === 'mooring-piet') { // Piet's half (Version T, together_wrist), joined straight onto Noor's last pulse
    const at = P - s.stepStart;
    return writtenMooringPiet(at, { ...o, piet36: 'together', post: 'foot', wrist: true, pietScale: .64 });
  }
  if (s.plan === 'ebb') { // Ebb (Version V), joined straight onto Piet's last pulse (36 -> 1)
    const at = P - s.stepStart;
    return writtenEbbV(at, { ...o, ebb45: 'certain', ebbScale: .72 });
  }
  return [];
}
/** Quiet vamp pulse while waiting: tune stops, band holds the chord quietly in the stretch's own pulse. */
function writtenVamp(w, vp, o) {
  const C = FIELDS_SEVEN[w.chord], j = vp % w.unit, out = [];
  const add = (inst, pulses, midi, vel, keep, x) => out.push({ inst: `band-${inst}`, seat: `band-${inst === 'chord' ? 'organ' : inst}`, d: pulses * STEPS, midi, vel, keep, w: keep > .9 ? 1 : .6, start: false, gain: 1, free: true, pd: w.pd, ...x });
  add('marimba', 1, VAMP_MARIMBA[w.chord][j % 3], j === 0 ? .36 : .24, j === 0 ? 1.1 : .5, { start: j === 0, take: { br: .86 } });
  if (j === 0) {
    add('bassclar', w.unit - .3, C.bass - 12, .34, 1.3, { start: true });
    if (w.stretchIdx === 0) add('chord', w.unit - .3, ORGAN_CHORDS[w.chord][0], .28, .75, { take: { chord: w.chord } });
    else C.pad.slice(1, 4).forEach((m) => add('organ', w.unit - .3, m, .11, .75));
  }
  return o.band ? out : bandToPiano(out);
}

/**
 * How each player plays. Nobody is on the clock, and nobody is off it for no reason. Every figure in
 * `habit` is milliseconds late (negative is early), and every habit is home again by the end of a cycle.
 *   touch  how unevenly the hands or lungs weigh notes · hand  what is left over: tired fingers, ms (sd)
 *   tune   where this instrument sits, cents
 */
export const PLAYERS = [
  { who: 'Ruth, first organ', touch: .08, hand: 2.5, tune: 0, why: 'Slows into the top of the six because she looks up at the wing, and is back by the one. Wide reaches cost her hands a moment. Her foot gets there first.' },
  { who: 'the clarinet', touch: .12, hand: 3, tune: 3, why: 'Wants to get there. Each note of a run is a little earlier than the last, and the breath before the next entry puts it right.' },
  { who: 'the French horn', touch: .10, hand: 3, tune: -3, why: 'Low notes take longer to speak, so the lower it goes the later it is.' },
  { who: 'the viola', touch: .11, hand: 3.5, tune: 1, why: 'Late by the size of the shift, and a shade sharp when the shift is upward.' },
  { who: 'the singer', touch: .10, hand: 5, tune: -3, why: 'Waits for air. High notes need more of it, and so does the end of a long stretch.' },
  { who: 'the marimba', touch: .16, hand: 3, tune: 0, why: 'Right hand leads left. The arms tire over a stretch, and she shakes them out and starts it again.' },
  { who: 'second organ', touch: .08, hand: 2.5, tune: 2, why: 'Watches Ruth and does what she did, a moment later. Starts each five as if deciding to.' },
  { who: 'Ruth, rehearsal piano', touch: .12, hand: 4, tune: 0, why: 'The same hands, twenty years younger, calling counts while she plays.' },
  { who: 'Ruth, one key', touch: .06, hand: 2, tune: 0, why: 'A hair late on the first of each group, while she thinks of the new number.' },
  { who: 'the feet', touch: .15, hand: 5, tune: 0, why: 'The seventh step is late, because the weight is already going down.' },
  { who: 'a machine', touch: 0, hand: 0, tune: 0, why: '' }, { who: 'the rails', touch: .1, hand: 6, tune: 0, why: 'Joints are not evenly spaced.' },
];
/** @returns {[number, number]} ms and cents. leap = semitones from this player's last note; ruth = her latest lateness. */
function habit(v, P, F, midi, leap, ruth, inst) {
  const up = Math.max(0, leap), far = Math.abs(leap), tired = (P % F) / F;
  switch (v) {
    case 0: case TAPE: { const q = P % 44; return [inst === 'pedal' ? -7 : (q >= 36 ? 7 + 3 * (q - 36) / 4 : 0) + Math.max(0, far - 5) * 1.1, 0]; }
    case 1: return [2 - 3.6 * (P % 26 % 6), 0];
    case 2: return [2 + Math.max(0, 60 - midi) * .65, 0];
    case 3: return [2 + far * 1.7, up * .7];
    case 4: return [4 + Math.max(0, midi - 64) * 1.8 + 12 * tired, -Math.max(0, midi - 66) * .7];
    case 5: return [(P % 2 ? -4 : 3) + 7 * (P % 80) / 80, 0];
    case 6: return [4 + .6 * ruth + (P % 10 === 0 ? 7 : 0), 0];
    case SOLO: return [P > 1 && soloAt(Math.min(SOLO_PULSES - 1, P >> 1)).place === 1 ? 7 : 0, 0];
    case FEET: return [P % 44 === 24 ? 13 : P % 44 === 28 ? 18 : 3, 0];
    default: return [0, 0];
  }
}
/** The band pushes on through the first half of a harmony, eases through the second, and is level when it turns (ms). */
const together = (P, F) => -8 * Math.sin(2 * Math.PI * (P % F) / F);
/** A repeatable bell-shaped number, sd 1, never beyond ±2.4. */
const bell = (x, y, z) => clamp((x + y + z - 1.5) * 2, -2.4, 2.4);

/** The phrases inside each voice's cycle, in its own counts. Laying Out's follow the reading in force. */
const PHRASES = [[5, 6], [3, 3, 3, 3, 1], [3, 3, 3, 3], [4, 4, 4], [5, 4], null, [5]];
/** The first pulse of group g (1…25) of the solo on the way up, or on the way down. For cue(id, { from }). */
export const soloStart = (g, down = false) => (down ? SOLO_PULSES - g * (g + 1) / 2 : g * (g - 1) / 2);
/** Where step n of a repeating list of phrases falls. unit = steps to a count. */
function inPhrases(n, phrases, unit) {
  const L = phrases.reduce((a, b) => a + b, 0), c = Math.floor(n / unit), q = ((c % L) + L) % L; let i = 0, at = 0; while (q >= at + phrases[i]) at += phrases[i++];
  const begins = n % unit === 0, k = q - at + 1;
  return { index: i, count: k, of: phrases[i], begins, starts: begins && k === 1, last: k === phrases[i], stepsToEnd: (phrases[i] - k + 1) * unit - (n % unit) };
}

/** Reading cues: a player sits out for about twenty seconds now and then, from the start of a cycle to the start of another. */
export const resting = (v, P, rest, seed) => {
  if (v > 6) return false; const block = Math.floor((P - P % (CYCLE[v] || 40)) / 100); // never two in a row
  return block % 2 === 1 && hash(block, v + 400, seed) < rest * 2;
};

/** Holes left by 'still' voices: [start, end) in steps inside every STILL_SPAN, ending on a five. */
function stillHoles(states) {
  return states.flatMap((s, v) => s === 'still' ? [[50 * (v + 1) - STILL_LEN[v], 50 * (v + 1)]].map(([a, b]) => [Math.max(0, a), b]) : []);
}

// ─────────────────────────────── cues ───────────────────────────────

/**
 * voices    most of the seven that may sound at once, chosen from those recovered
 * order     preference order for that choice (0..6)
 * add       voices this cue sounds whether or not setVoices has them
 * only      exactly these parts, whatever setVoices says: 0..6, 'tape', 'solo', 'feet', 'kick', 'rail'
 * extra     parts sounded as well as the voices
 * play      { voice: instrument } to hand a line to something else, e.g. { 2: 'knuckle' }
 * focus     voice brought forward
 * remade    voices heard in their remade form for this cue
 * memory    fixed uncertainty for this cue (0 locks it); absent = follow setMemory
 * density   0..1, how much of the figure sounds; structural notes stay longest
 * levels, octave   per-voice arrays · sustain  length multiplier · bright 0..1.3 · room 0..2 · level 0..1.2
 * tape      0..1, how much the cue is heard through an old cassette: wow and flutter, saturation, narrow band, hiss.
 *           Uncertain memory adds to it. 0 = the players are in the room with you
 * human     looseness of the playing, 1 = as in PLAYERS, 0 = exact
 * people    0..1, breaths before entries, bow and key noise, chairs, pedals, the air of the room
 * bed       very quiet held A and D · tram  a tram's motion
 * top       start from pulse 0 · length  in pulses, then stop · freeze  hold one field · field  its length in pulses
 * moveTo    { at: pulse, field } the one change in an otherwise frozen harmony
 * plan, each, intro   where the harmony comes from (see placeAt): the section of whoever has the tune unless told otherwise; bars before the tune
 * tunes     voices that have their phrase of the tune in this cue. Absent = the one in focus, or the first that sounds; [] = nobody
 * turn      pulses between one small change in a part and its next (0 = never) · rest  0..1, how often a player sits out
 * rotate    pulses until one player hands over to another, when more are recovered than `voices` allows
 * enter, leave   per-voice, in pulses after the cue starts
 * settle    { from, to, over } memory moving by itself, over so many pulses
 * hold      a held low A under the five · gap  every fifth five empty · square  Herring cut to twelve · shift, flat  voices displaced, accents gone
 * eleven    '5+6', '7+4' or 'both' · fade  crossfade seconds on entry
 */
const ALL = [0, 1, 2, 3, 4, 5, 6];
const BASE = { voices: 7, order: ALL, add: [], only: null, extra: [], play: {}, focus: null, remade: [], memory: null, density: 1, levels: [1, 1, 1, 1, 1, 1, 1],
  octave: [0, 0, 0, 0, 0, 0, 0], sustain: 1, bright: 1, room: 1, level: 1, bed: 0, tram: 0, rain: 0, tape: .25, human: 1, people: .7, top: false, length: 0,
  freeze: null, field: 180, moveTo: null, plan: null, each: null, intro: null, tunes: null, backwards: false, turn: 125, rest: 0, rotate: 0, enter: null, leave: null, settle: null, hold: false, gap: false, square: false, full: false, shift: null, flat: false, eleven: '5+6', short: false, rate: 1, fade: 2.5, cut: 0, ending: null, stretches: null, tempoMap: null, piet36: null, post: null, wrist: null, ebb45: null, loop: null, hold42: 0 };
const CUE_TABLE = {
  // nobody playing: a section left as stillness. The room is still on
  'left': { only: [], tape: 0, people: 1, fade: 1 },
  // chapter 1
  'pulse-lost': { only: [0, 'rail'], memory: .8, density: .6, sustain: 1.3, bright: .3, room: 1.3, level: .62, tram: 1, tape: .75, people: .4, top: true, fade: 5 },
  'tape-laying-out': { only: ['tape'], level: .8, memory: 0, room: .35, tape: 1, people: 1, top: true, fade: 1 },
  'laying-out-certain': { only: [0], level: .64, memory: 0, bright: .95, room: 1.05, tape: .08, top: true },
  'laying-out-remade': { only: [0], level: .64, remade: [0], memory: 0, bright: 1, room: 1.05, tape: .03, top: true },
  'short-count': { only: ['solo'], short: true, memory: 0, bright: .26, room: .9, level: .58, tape: .12, people: 0, top: true, freeze: 0, fade: 1.5 },
  // Herring
  'shoal': { only: [1, 'kick'], square: true, memory: 0, human: 0, people: .15, bright: 1.2, room: .5, tape: .04, top: true, intro: 0, rate: 1.101, fade: 1 },
  'herring-certain': { add: [1], focus: 1, voices: 2, memory: 0, top: true, intro: 0, rate: 1.101, full: true, length: 40, ending: 'herring' },
  'count-lost': { memory: .3, human: 1.6, shift: [6, 3, 8, 14, 5, 0, 4], flat: true, level: .72, room: 1.1, tape: .3, freeze: 0, rate: 1.101, fade: 3 },
  'rain-square': { only: [], voices: 0, rain: 1, room: 1.2, bright: .65, level: .75, tape: 0, people: 0, fade: 3 },
  // piece so far: one continuous cue built from STRETCHES
  'top-herring': { only: [0], level: .64, memory: 0, bright: 1.05, room: .8, tape: 0, human: .3, people: .4, top: true, fade: 1.5, stretches: ['laying-out', 'rise', 'herring'], ending: 'herring' },
  'top-mooring-noor': { only: [0], level: .64, memory: 0, bright: 1.05, room: .8, tape: 0, human: .3, people: .4, top: true, fade: 1.5, stretches: ['laying-out', 'rise', 'herring', 'mooring-noor'], ending: 'mooring-noor' },
  'top-mooring-piet': { only: [0], level: .64, memory: 0, bright: 1.05, room: .8, tape: 0, human: .3, people: .4, top: true, fade: 1.5, stretches: ['laying-out', 'rise', 'herring', 'mooring-noor', 'mooring-piet'], ending: 'mooring-piet' },
  'top-ebb': { only: [0], level: .64, memory: 0, bright: 1.05, room: .8, tape: 0, human: .3, people: .4, top: true, fade: 1.5, pulses: 45, stretches: ['laying-out', 'rise', 'herring', 'mooring-noor', 'mooring-piet', 'ebb'], ending: 'ebb' },
  'heart-herring': { only: [0], level: .64, memory: 0, bright: 1.05, room: .8, tape: 0, human: .3, people: .4, top: true, fade: 1.5, stretches: ['herring'], ending: 'herring' },
  'heart-mooring-noor': { only: [0], level: .64, memory: 0, bright: 1.05, room: .8, tape: 0, human: .3, people: .4, top: true, fade: 1.5, stretches: ['mooring-noor'], ending: 'mooring-noor' },
  'heart-mooring-piet': { only: [0], level: .64, memory: 0, bright: 1.05, room: .8, tape: 0, human: .3, people: .4, top: true, fade: 1.5, stretches: ['mooring-piet'], ending: 'mooring-piet' },
  'heart-ebb': { only: [0], level: .64, memory: 0, bright: 1.05, room: .8, tape: 0, human: .3, people: .4, top: true, fade: 1.5, pulses: 45, stretches: ['ebb'], ending: 'ebb' },
  // Mooring
  'table-tap': { only: [2], play: { 2: 'knuckle' }, memory: 0, room: .4, level: .82, tape: .05, tunes: [2], intro: 0, top: true, human: .25, people: .2, fade: .6 },
  'exercise-book': { only: [3], play: { 3: 'chime' }, memory: 0, human: 2.2, bright: .8, room: .5, tape: .2, intro: 0, top: true, level: .8, fade: 1 },
  'mooring-noor-certain': { add: [2], focus: 2, voices: 2, memory: 0, top: true, intro: 0, length: 48, ending: 'mooring-noor' },
  'mooring-piet-certain': { only: [0], piet36: 'alone', post: 'none', wrist: false, memory: 0, level: .41, bright: 1.05, room: .8, tape: 0, human: .3, people: .4, top: true, intro: 0, length: 36, ending: 'mooring-piet' },
  'mooring-certain': { add: [2, 3], tunes: [2, 3], voices: 3, memory: 0, level: .72, top: true, intro: 0 },
  'mooring-together': { only: [0], piet36: 'together', post: 'foot', wrist: true, memory: 0, level: .385, bright: 1.05, room: .8, tape: 0, human: .3, people: .4, top: true, intro: 0, length: 36, ending: 'mooring-piet' },
  'mooring-foot': { only: [0], piet36: 'foot', post: 'foot', wrist: false, memory: 0, level: .68, bright: 1.05, room: .8, tape: 0, human: 0, people: 0, top: true, intro: 0, length: 0, ending: null, cut: .42 },
  // Ebb (Version V: "Five Against Nine")
  'ebb-hum': { only: [0], ebb45: 'hum', memory: .06, room: 1.7, level: .56, bright: 1.05, tape: 0, human: .3, people: .5, intro: 0, top: true, length: 0, fade: 1.2, cut: .08 },
  'ebb-held': { only: [0], ebb45: 'held', pulses: 45, memory: 0, room: .8, level: .29, bright: 1.05, tape: 0, human: .3, people: .35, intro: 0, top: true, length: 0, fade: 1.5, cut: .42 },
  'ebb-certain': { only: [0], ebb45: 'certain', pulses: 45, memory: 0, room: .8, level: .425, bright: 1.05, tape: 0, human: .3, people: .4, intro: 0, top: true, length: 45, ending: 'ebb' },
  // Reeds
  'table-keys': { only: [0], play: { 0: 'fingertip' }, memory: 0, room: .25, tape: .2, tunes: [], top: true, fade: .6 },
  'reeds-certain': { add: [5], focus: 5, voices: 3, memory: 0, level: .85 },
  // the Holding, the wing, the solo
  'the-five': { only: [6], level: 1.2, memory: 0, bright: .8, room: .9, tape: .3, top: true, each: 20 },
  'holding-certain': { only: [6], hold: true, memory: 0, bright: .8, tape: .2, top: true },
  'holding-remade': { only: [6], hold: true, remade: [6], memory: 0, bright: .8, tape: .08, top: true },
  'inward-wing': { only: [6, 'solo'], memory: 0, tape: 0, people: 1, bright: .8, room: .9, levels: [1, 1, 1, 1, 1, 1, .8], top: true, length: SOLO_PULSES, each: 25 },
  'inward-solo': { extra: ['solo'], memory: 0, tape: 0, bright: .8, room: .8, level: .9, top: true, length: SOLO_PULSES, each: 25,
    enter: [136, 153, 171, 190, 210, 231, 253], leave: [489, 472, 454, 435, 415, 394, 372] }, // in at the tops of 17…23, out the same way
  // the five scene changes: one organ, one harmony, and in the last it moves once
  ...Object.fromEntries([1, 2, 3, 4, 5].map((n) => [`change-${n}`, { only: [6], gap: true, memory: 0, density: 1, bright: .8, room: .9, level: 1.2, tape: .2, people: 1, top: true, freeze: 0, moveTo: n === 5 ? { at: 75, field: 4 } : null, fade: 1.5 }])),
  // the company
  'rehearsal': { density: .9, sustain: .9, bright: .85, room: .5, level: .9, tape: .15, people: 1, human: 1.3, plan: 'round', top: true },
  'performance': { tape: 0, people: 1, plan: 'round', top: true },
  'flood': { tape: 0, people: 1, plan: 'round', backwards: true, top: true, enter: [530, 430, 330, 235, 165, 78, 0], room: 1.05, fade: 3 },
  // reading
  'room-sparse': { turn: 30, rest: .24, top: true, voices: 2, order: [0, 4, 6, 3, 2, 5, 1], density: .38, sustain: 1.8, bright: .8, room: 1.15, level: .58, bed: .15, tape: .18, fade: 5 },
  'room-warm': { turn: 30, rest: .24, top: true, voices: 3, order: [0, 4, 3, 2, 6, 5, 1], density: .62, sustain: 1.5, bright: .85, room: 1.1, level: .56, bed: .1, tape: .15, fade: 4.5 },
  'threshold': { turn: 30, rest: .24, top: true, voices: 2, order: [4, 2, 3, 0, 6, 5, 1], density: .3, sustain: 2.2, bright: .45, room: 1.4, level: .75, bed: .2, tape: 0, people: 1, fade: 6 },
  'ground': { voices: 0, bed: 1, room: 1.1, bright: .5, fade: 5 },
};
for (const id of ['herring', 'mooring-noor', 'mooring', 'ebb', 'reeds']) {
  const c = CUE_TABLE[`${id}-certain`]; CUE_TABLE[`${id}-remade`] = { ...c, remade: c.add, full: false, tape: .08 };
}
CUE_TABLE['herring-remade'] = { ...CUE_TABLE['herring-remade'], rate: .734, level: 1.08 };
CUE_TABLE['mooring-noor-remade'] = { ...CUE_TABLE['mooring-noor-remade'], level: .85, tempoMap: [[0, 1], [16, 2 / 3], [34, 1]] };
CUE_TABLE['mooring-piet-remade'] = { ...CUE_TABLE['mooring-piet-certain'], piet36: 'remade', post: 'rope', wrist: false, level: .415, tempoMap: [[0, 1], [28, 2 / 3]] };
CUE_TABLE['ebb-remade'] = { ...CUE_TABLE['ebb-certain'], ebb45: 'remade', remade: [], level: .44, tempoMap: [[0, 1], [9, 2 / 3], [18, 1], [36, 2 / 3]] };
// for learning: the same music, but it follows setMemory while it plays
for (const [id, from] of [['laying-out', 'laying-out-certain'], ['herring', 'herring-certain'], ['mooring-noor', 'mooring-noor-certain'], ['mooring', 'mooring-certain'],
  ['ebb', 'ebb-certain'], ['reeds', 'reeds-certain'], ['holding', 'holding-certain'], ['inward', 'inward-solo']]) CUE_TABLE[`learn-${id}`] = { ...CUE_TABLE[from], memory: null, full: false, top: true, intro: 0, ...(id === 'herring' || id === 'mooring-noor' ? { length: 0, ending: null, cut: .42 } : {}) };
CUE_TABLE['learn-mooring-piet'] = { ...CUE_TABLE['mooring-piet-certain'], piet36: 'loop', post: 'foot', wrist: true, memory: null, level: .42, length: 0, ending: null, cut: .42 };
CUE_TABLE['learn-ebb'] = { ...CUE_TABLE['ebb-certain'], ebb45: 'loop', memory: null, length: 0, ending: null, cut: .42 };
CUE_TABLE['learn-herring-rain'] = { ...CUE_TABLE['learn-herring'], rain: 1 }; // the same, learned out of doors: the rain of rain-square goes on under it
const DEFAULT_CUES = Object.fromEntries(Object.entries(CUE_TABLE).map(([k, c]) => [k, { ...BASE, turn: c.only?.length < 3 ? 22 : c.voices < 4 ? 60 : 125, ...c }]));
const MADE = { patten: .5, knuckle: .65 }; /* sound(): wood on wood stood out over the quiet cues */
/** What the arrangements 'piano' and 'band' ask of a cue that the others do not. The room and the brightness are the ones it was chosen in. */
const SEVEN_CUES = { 'laying-out-certain': { room: .8, bright: 1.05, tape: 0, intro: 0, bar: true }, 'laying-out-remade': { room: .8, bright: 1.05, tape: 0, intro: 0, bar: true }, 'learn-laying-out': { room: .8, bright: 1.05, tape: 0, intro: 0 }, 'tape-laying-out': { intro: 1, bright: 1.05, level: .95 }, 'short-count': { level: .64, bright: .22, room: .95, people: 0 },
  'mooring-noor-certain': { room: .8, bright: 1.05, tape: 0 }, 'mooring-noor-remade': { room: .8, bright: 1.05, tape: 0 }, 'learn-mooring-noor': { room: .8, bright: 1.05, tape: 0 }, 'mooring-certain': { room: .8, bright: 1.05, tape: .05 },
  'pulse-lost': { level: .42 }, performance: { level: .9 }, rehearsal: { level: .8 }, flood: { level: .9, enter: [268, 216, 168, 120, 84, 40, 0] } };
/** And 'band' on top of that. The sketch opens softly for two elevens before the tune (intro: 2), but the dances on the stage are over in 27 and 19 counts, so here the tune starts at once. */
/** How much louder a section's own cues have to be with 'band' to sit beside Laying Out: herring-certain, learn-herring and so on. */
const BAND_LOUD = { herring: .66, shoal: .66, 'mooring-noor': .52, mooring: .90, holding: 1.9, reeds: 1.3 }, sectionOf = (id) => id.replace(/^learn-|-(certain|remade|rain)$/g, '');
const BAND_CUES = { 'laying-out-certain': { human: .3 }, 'laying-out-remade': { human: .3 }, 'learn-laying-out': { human: .3 }, 'mooring-noor-certain': { human: .3 }, 'mooring-noor-remade': { human: .3 }, 'learn-mooring-noor': { human: .3 }, 'mooring-certain': { human: .3 }, 'pulse-lost': { level: .6 }, 'short-count': { play: { [SOLO]: 'band-organ' }, level: .4, bright: .2, room: 1.05, people: 0 } };
const FALLBACK_CUE = 'room-sparse';
const ALIASES = { 'inward-wait': 'inward-wing', 'the-holding-certain': 'holding-certain', 'the-holding-remade': 'holding-remade' };

// ────────────────────────────── helpers ──────────────────────────────

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, Number.isFinite(+x) ? +x : a));
const mtof = (m) => 440 * 2 ** ((m - 69) / 12);
const lerp = (a, b, x) => a + (b - a) * x;
/** Repeatable 0..1 noise from integers, so every render of the same input is the same. */
function hash(a, b = 0, c = 0) {
  let h = Math.imul(a ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(b + 0x7f4a7c15, 0xc2b2ae35) ^ Math.imul(c + 0x165667b1, 0x27d4eb2f);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d); h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
  return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
}
function rng(seed) { let i = 0; return () => hash(seed, i++, 7) * 2 - 1; }

/** The only way gains move: exponential approach from wherever the value is. Cannot step. */
function glide(param, value, t, tau) {
  param.cancelScheduledValues(t);
  param.setTargetAtTime(value, t, Math.max(.004, tau));
}

// ───────────────────────────── instruments ─────────────────────────────

//            organ I clar  b.cl  viola voice marimba organ II tape solo feet
const PAN =  [-.06,   .56,  -.18, .3,   .03,  -.6,    .3,     0,   0,   .08, 0,    -.1];
const SEND = [.8,     .95,  .6,   1,    1.35, .75,    .6,     .3,  .5,  .7,  .25,  .4];
const CHORUS = [0,    0,    0,    0,    0,    0,      0,      0,   0,   0,   0,    0];
const INST = ['organ', 'clarinet', 'bassclar', 'viola', 'voice', 'marimba', 'combo', 'piano', 'solo', 'foot', 'kick', 'rail'];
const TRIM = { organ: .125, clarinet: .135, bassclar: .165, horn: .17, viola: .108, voice: .14, marimba: .23, combo: .22, piano: .22, solo: .2, foot: .16,
  pedal: .15, inbreath: .05, gasp: .035, bow: .03, thump: .05, chair: .03, page: .02, knuckle: .3, fingertip: .13, chime: .12, hum: .13, kick: .3, rail: .2, patten: .2, switch: .06, phone: .34, 'tram-door': .28, 'tram-leave': .25, 'ship-horn': .35, 'bare-foot': 2.75, rope: 2.15, 'call-five': .2, 'call-six': .2, descent: .12 };

/** Recordings that will do for an instrument that has none of its own. */
const STAND_IN = { bassclar: 'clarinet', solo: 'organ', descent: 'pedal' }, STRUCK = ['piano', 'marimba'];

class Rig {
  constructor(ctx) {
    this.ctx = ctx;
    const g = (v = 1) => { const n = ctx.createGain(); n.gain.value = v; return n; };
    const bq = (type, f, q = .7, gain = 0) => {
      const n = ctx.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; n.gain.value = gain; return n;
    };
    this.g = g; this.bq = bq;
    const wave = (amps, phase = 3) => {
      const r = rng(phase), re = new Float32Array(amps.length + 1), im = new Float32Array(amps.length + 1);
      amps.forEach((a, i) => { const ph = r() * Math.PI; re[i + 1] = a * Math.sin(ph); im[i + 1] = a * Math.cos(ph); });
      return ctx.createPeriodicWave(re, im);
    };
    const from = (o, n) => Array.from({ length: n }, (_, i) => o[i + 1] || 0);
    this.waves = {
      // written an octave down so that partial 1 is the 16-foot stop
      organA: wave(from({ 1: .20, 2: 1, 3: .10, 4: .38, 6: .25, 8: .155, 10: .06, 12: .065, 16: .035 }, 16), 3),
      organB: wave(from({ 1: .16, 2: 1, 4: .26, 6: .13, 8: .07 }, 16), 5),
      combo: wave([1, .55, .34, .30, .16, .15, .08, .09, .04, .04, .02, .02], 11),
      flute: wave([1, .30, .11, .035, .015, .006], 13),
      reed: wave([.62, 1, .74, .46, .36, .22, .15, .11, .07, .05, .035, .025, .015, .01], 17),
      dark: wave([1, .05, .52, .05, .27, .045, .13, .03, .055, .02, .025, .01], 19),
      bow: wave(Array.from({ length: 22 }, (_, i) => (i % 2 ? .8 : 1) / (i + 1) ** 1.15), 31),
      throat: wave(Array.from({ length: 30 }, (_, i) => 1 / (i + 1) ** 1.05), 23),
      bass: wave([1, .62, .36, .2, .11, .07, .035, .02], 29),
    };
    this.takes = {}; this.lastTake = {};
    // two seconds of repeatable noise
    const nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), nd = nb.getChannelData(0), r = rng(101);
    for (let i = 0; i < nd.length; i++) nd[i] = r();
    this.noise = nb;

    // output: sum → DC/rumble filter → level → hidden-tab gate → mute → safety curve
    this.sum = g(1); this.level = g(1.6); this.gate = g(1); this.volume = g(0);
    const hp = bq('highpass', 26, .7), air = bq('highshelf', 1700, .7, 5);
    const safe = ctx.createWaveShaper(), curve = new Float32Array(4097);
    for (let i = 0; i < curve.length; i++) { // identity to ±0.75, then bends; cannot pass ±0.96
      const x = (i / 2048 - 1), a = Math.abs(x);
      curve[i] = a <= .75 ? x : Math.sign(x) * (.75 + .21 * Math.tanh((a - .75) / .21));
    }
    safe.curve = curve;
    this.makeTape();
    this.sum.connect(hp).connect(air).connect(this.tape.input); this.tape.output.connect(this.level); this.level.connect(this.gate).connect(this.volume).connect(safe).connect(ctx.destination);

    // room
    this.dry = g(1); this.dry.connect(this.sum);
    this.wetIn = g(1); this.wet = g(.3);
    const conv = ctx.createConvolver(); conv.buffer = this.makeRoom(2.4);
    const wlp = this.wetTone = bq('lowpass', 6200, .5), whp = bq('highpass', 150, .5);
    this.wetIn.connect(whp).connect(wlp).connect(conv).connect(this.wet).connect(this.sum);

    this.lfos = [5.05, 4.62, 5.43, .19].map((f) => { const o = ctx.createOscillator(); o.frequency.value = f; o.start(); return o; });
    this.strips = Array.from({ length: PARTS }, (_, v) => this.makeStrip(v));
    this.seats = {};
    this.phoneBuf = null; this.phoneOut = null; this.tramBufs = {}; this.tramOut = null; this.quayBufs = {}; this.quayOut = {}; this.hallBufs = {}; this.lastHall = {};
  }

  /** The cassette. In series and always present; at 0 it is transparent, so nothing combs or switches. */
  makeTape() {
    const { ctx, g, bq } = this, input = bq('highpass', 20, .7), clean = g(1), pre = g(1.25), sh = ctx.createWaveShaper(), sat = g(0), join = bq('highpass', 18, .7), dl = ctx.createDelay(.1);
    const box = bq('peaking', 850, .8, 0), lp = bq('lowpass', 20000, .7), output = g(1), k = new Float32Array(2049);
    for (let i = 0; i < k.length; i++) k[i] = Math.tanh((i / 1024 - 1) * 1.8) / 1.8;
    sh.curve = k; dl.delayTime.value = .02;
    // wow (slow, from the reel), flutter (fast, from the capstan), and an uneven grip on the level
    const wow = g(0), grip = g(0); wow.connect(dl.delayTime); grip.connect(output.gain);
    [[.43, 1, .05], [1.17, .3, .03], [6.7, .035, 0], [9.3, .02, 0]].forEach(([f, a, lvl]) => { const o = ctx.createOscillator(), d = g(a), e = g(lvl); o.frequency.value = f; o.connect(d).connect(wow); o.connect(e).connect(grip); o.start(); (this.extra ||= []).push(o); });
    const hiss = g(0), shape = bq('highshelf', 2500, .7, 5);
    [1, .83].forEach((rate) => { const n = ctx.createBufferSource(); n.buffer = this.noise; n.loop = true; n.playbackRate.value = rate; n.connect(shape); n.start(0, rate); (this.extra ||= []).push(n); });
    shape.connect(hiss).connect(box);
    input.connect(clean).connect(join); input.connect(pre).connect(sh).connect(sat).connect(join); join.connect(dl).connect(box).connect(lp).connect(output);
    this.tape = { input, output, clean, sat, wow, grip, box, lp, hiss };
  }
  setTape(x, running, t, tau) {
    const T = this.tape, k = Math.min(1, x * 1.4); // clean and saturated paths are in step, so they add without phasing
    glide(T.input.frequency, lerp(20, 165, x), t, tau); glide(T.lp.frequency, 20000 * (3600 / 20000) ** (x ** .8), t, tau);
    glide(T.clean.gain, (1 - k) * lerp(1, .8, x), t, tau); glide(T.sat.gain, k / 1.25 * lerp(1, .8, x), t, tau); glide(T.box.gain, 5 * x, t, tau);
    glide(T.wow.gain, .0021 * x ** 1.2, t, tau); glide(T.grip.gain, x, t, tau); glide(T.hiss.gain, running ? .0042 * x ** 1.3 : 0, t, tau);
  }

  makeRoom(seconds) {
    const { ctx } = this, sr = ctx.sampleRate, n = Math.floor(seconds * sr);
    const buf = ctx.createBuffer(2, n, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch), r = rng(500 + ch);
      let lo = 0, lo2 = 0;
      const pre = Math.floor(.018 * sr);
      for (let i = pre; i < n; i++) {
        const t = (i - pre) / sr, x = r();
        // highs die sooner than lows, as in a wooden hall with people and coats in it
        const k = lerp(.5, .06, Math.min(1, t / .9));
        lo += k * (x - lo); lo2 += k * (lo - lo2);
        const build = 1 - Math.exp(-t / .022);
        const tail = Math.min(1, (n - i) / (sr * .4));
        d[i] = lo2 * (1 / Math.sqrt(k)) * build * Math.exp(-t * 6.9 / 1.9) * (1 + .35 * Math.sin(t * 61 + ch) * Math.sin(t * 23.7)) * tail;
      }
      [.011, .017, .023, .031, .041, .053].forEach((tap, i) => {
        d[Math.floor((tap + ch * .0023 * (i % 2 ? 1 : -1)) * sr)] += .9 / (i + 1.5) * (i % 2 ? -1 : 1);
      });
    }
    return buf;
  }

  makeStrip(v) {
    const { ctx, g, bq } = this;
    const input = g(1), tone = bq('lowpass', 9000, .5), pan = ctx.createStereoPanner(), send = g(SEND[v]);
    pan.pan.value = PAN[v];
    let node = input;
    if (v === 3) { // the viola's box
      const f1 = bq('peaking', 380, 1.6, 4), f2 = bq('peaking', 1150, 1.3, 3.5), f3 = bq('peaking', 2600, 1.2, 2), hp = bq('highpass', 150, .6);
      node.connect(hp).connect(f1).connect(f2).connect(f3); node = f3;
    }
    if (v === 4) { // parallel formants between "oo" and "ah"
      const mix = g(1), lfo = this.lfos[3];
      [[480, 5, 1, 150], [860, 7, .55, 170], [2550, 9, .10, 90], [3300, 10, .05, 0]].forEach(([f, q, a, move]) => {
        const b = bq('bandpass', f, q), ga = g(a * 2.2), mv = g(move);
        lfo.connect(mv).connect(b.frequency); node.connect(b).connect(ga).connect(mix);
      });
      const body = bq('lowpass', 420, .5), bg = g(.42); node.connect(body).connect(bg).connect(mix); node = mix;
    }
    node.connect(tone); node = tone;
    if (CHORUS[v]) {
      const out = g(1), centre = g(.84); node.connect(centre).connect(out);
      [-1, 1].forEach((side) => {
        const dl = ctx.createDelay(.05), lfo = ctx.createOscillator(), depth = g(.0011), a = g(.25), p = ctx.createStereoPanner();
        dl.delayTime.value = .0125 + side * .0032; lfo.frequency.value = .46 + v * .037 + side * .06;
        p.pan.value = side * .75; lfo.connect(depth).connect(dl.delayTime); lfo.start();
        node.connect(dl).connect(a).connect(p).connect(out); (this.extra ||= []).push(lfo);
      });
      node = out;
    }
    node.connect(pan); pan.connect(this.dry); pan.connect(send); send.connect(this.wetIn);
    return { input, tone, send };
  }

  /** The sketch's mixing desk: its players dry, plus its own room, and its last touch of air. It joins before the tape. */
  makeBand() {
    const { ctx, g, bq } = this, dry = g(1), wet = g(1), tone = bq('lowpass', 18000, .5), room = ctx.createConvolver(), back = g(.74), hp = bq('highpass', 35, .7), air = bq('highshelf', 1600, .7, .9), out = g(BAND_LEVEL), split = ctx.createChannelSplitter(2), join = ctx.createChannelMerger(2);
    wet.channelCount = 2; wet.channelCountMode = 'explicit'; room.normalize = false; wet.connect(room).connect(split);
    [[0, 0, .9], [1, 0, .1], [1, 1, .9], [0, 1, .1]].forEach(([a, b, x]) => { const n = g(x); split.connect(n, a); n.connect(join, 0, b); });
    dry.connect(tone); join.connect(back).connect(tone); tone.connect(hp).connect(air).connect(out).connect(this.tape.input); return { dry, wet, tone, room, back };
  }
  bandRoom() { // the room arrives with the notes
    const B = this.band, take = this.takes['band-room']?.[0]; if (!B || B.room.buffer || !take) return;
    const sr = take.buffer.sampleRate, out = this.ctx.sampleRate, r = sr / out, i = Math.round(take.from * sr), n = take.buffer.length - i; if (n < 1) return; const N = Math.max(1, Math.floor((n - 1) / r) + 1), b = this.ctx.createBuffer(2, N, out), end = take.buffer.length - 1, chans = take.buffer.numberOfChannels; // a convolver takes a room only at the rate the machine is playing at. The take is at 44100 and most laptops play at 48000: there this threw at every note, and the band was silent
    for (const c of [0, 1]) { const from = take.buffer.getChannelData(Math.min(c, chans - 1)), to = b.getChannelData(c); for (let k = 0; k < N; k++) { const p = i + k * r, j = Math.floor(p), a = from[j], z = from[Math.min(end, j + 1)]; to[k] = (a + (z - a) * (p - j)) * take.gain * 44100 / out; } } B.room.buffer = b; // times 44100 / out, the rate it was made at over the rate it is played at, whichever of them decoded it: the convolver is not normalised, and a room made of more samples a second adds up to more by just that much (0.7 dB at 48000)
  }
  /** A note made for its length: played whole unless it has to stop sooner. */
  playBand(inst, dest, n) {
    const all = this.takes[inst]; if (!all?.length) return null; this.bandRoom();
    const w = n.take || {}, off = (x) => Math.abs(x.midi - n.midi) * 100 + (x.chord !== w.chord ? 1e4 : 0) + (!!x.fade !== !!w.fade ? 20 : 0) + Math.abs(x.dur - n.full) * (x.dur < n.full ? 12 : 8) + (x.prev !== undefined && w.prev !== undefined && x.prev !== w.prev ? 2 : 0) + (x.br && w.br ? Math.abs(x.br - w.br) : 0);
    const take = all.reduce((a, b) => (off(b) < off(a) ? b : a)), { ctx } = this, s = ctx.createBufferSource(), out = ctx.createGain(), rate = 2 ** ((n.midi - take.midi) / 12);
    const offSec = n.tie && n.offset > 0 ? clamp(n.offset, 0, Math.max(0, take.dur - Math.min(n.dur, .35) - .05)) : 0;
    const remTake = take.dur - offSec, length = Math.max(.05, (take.buffer.duration - take.from) / rate - offSec), ring = (inst === 'band-marimba' || inst === 'band-ebbmarimba') && n.dur > .3, whole = ring || !!w.fade || n.dur >= remTake - .03, peak = n.vel * n.gain * take.gain;
    s.buffer = take.buffer; s.playbackRate.value = rate; if (s.detune) { s.detune.setValueAtTime(n.det, n.t); s.detune.linearRampToValueAtTime(n.detEnd, n.t + n.dur); }
    const openTau = n.tie ? .04 : n.m > .02 ? .03 * n.m : 0, relAt = Math.max(n.t + .02, n.t + n.dur - .035);
    out.gain.value = 0; out.gain.setValueAtTime(openTau ? 0 : peak, n.t); if (openTau) out.gain.setTargetAtTime(peak, n.t, openTau); if (!whole) out.gain.setTargetAtTime(0, relAt, .045);
    s.connect(out).connect(dest); const end = n.t + (whole ? length : Math.min(length, n.dur + .36)); s.start(n.t, take.from + offSec * rate); s.stop(end);
    const note = { start: n.t, end, done: false, fadeAt: (at, tau = .03) => { if (note.done) return; glide(out.gain, 0, Math.max(ctx.currentTime, at || 0), tau); }, unfade: (at) => { if (note.done || ctx.currentTime >= at) return; out.gain.cancelScheduledValues(at); if (!whole) out.gain.setTargetAtTime(0, relAt, .045); }, stop: (at) => { if (note.done) return; const k = Math.max(ctx.currentTime, at || 0); if (k < n.t) { out.gain.cancelScheduledValues(0); out.gain.setValueAtTime(0, k); try { s.stop(k); } catch {} note.done = true; } else { glide(out.gain, 0, k, .006); try { s.stop(k + .045); } catch {} } } }; s.onended = () => { out.disconnect(); note.done = true; }; return note;
  }

  /** The chairs of the arrangement 'piano', put out only when it plays. */
  seat(name) {
    if (name.startsWith('band-')) return this.seats[name] ||= (() => { const B = this.band ||= this.makeBand(), [at, wet] = PAN_BAND[name.slice(5)], input = this.g(1), pan = this.ctx.createStereoPanner(), send = this.g(wet); pan.pan.value = at; input.connect(pan); pan.connect(B.dry); pan.connect(send).connect(B.wet); return { input }; })();
    return this.seats[name] ||= (() => { const [, at, wet] = SEATS[name], input = this.g(1), tone = this.bq('lowpass', this.strips[0].tone.frequency.value, .5), pan = this.ctx.createStereoPanner(), send = this.g(wet); pan.pan.value = at; input.connect(tone).connect(pan); pan.connect(this.dry); pan.connect(send).connect(this.wetIn); return { input, tone }; })();
  }

  /** Which take to use, if this sound has been recorded. Never the same one twice running. */
  recording(inst, n) {
    const slot = inst === 'foot' ? `step-${n.surface || 'boards'}` : inst === 'gasp' ? 'breath' : inst, takes = this.takes[slot] || this.takes[STAND_IN[inst]]; if (!takes?.length) return null;
    if (takes[0].midi != null) { // the nearest note; and of its soft and loud takes, the one that fits the touch
      const best = takes.reduce((a, b) => (Math.abs(b.midi - n.midi) < Math.abs(a.midi - n.midi) ? b : a)), same = takes.filter((x) => x.midi === best.midi);
      return same[same.length > 1 && n.vel > .62 ? same.length - 1 : 0];
    }
    const last = this.lastTake[slot] ?? -1, i = takes.length === 1 ? 0 : (last + 1 + Math.floor(n.seed * (takes.length - 1))) % takes.length;
    this.lastTake[slot] = i; return takes[i];
  }
  playRecording(take, inst, dest, n) {
    const { ctx } = this, s = ctx.createBufferSource(), out = ctx.createGain(), pitched = take.midi != null, rate = pitched ? 2 ** ((n.midi - take.midi) / 12) : .98 + .04 * n.seed;
    s.buffer = take.buffer; s.playbackRate.value = rate; if (pitched && s.detune) { const own = -(take.cents || 0); s.detune.setValueAtTime(n.det + own, n.t); s.detune.linearRampToValueAtTime(n.detEnd + own, n.t + n.dur); }
    const peak = TRIM[inst] * 1.6 * n.vel * n.gain / (n.level ? take.level : take.peak), whole = (take.buffer.duration - take.from) / rate, offSec = n.tie && n.offset > 0 && pitched ? clamp(n.offset, 0, Math.max(0, whole - .5)) : 0, struck = STRUCK.includes(inst), open = !pitched ? .001 : n.tie ? .04 : struck ? .0015 + .02 * n.m : .025 + .08 * n.m, shut = !pitched ? .008 : struck ? .11 : inst === 'pedal' ? .16 : .1, dur = pitched ? Math.min(n.dur, Math.max(.05, whole - offSec - .3)) : whole, relAt = n.t + dur - (pitched ? 0 : .03);
    out.gain.value = 0; out.gain.setValueAtTime(0, n.t); out.gain.setTargetAtTime(peak, n.t, open); out.gain.setTargetAtTime(0, relAt, shut);
    s.connect(out).connect(dest); const end = n.t + dur + (pitched ? Math.min(.3 + shut * 5, .8) : .05); s.start(n.t, take.from + offSec * rate); s.stop(end);
    const note = { start: n.t, end, done: false, fadeAt: (at, tau = .03) => { if (note.done) return; glide(out.gain, 0, Math.max(ctx.currentTime, at || 0), tau); }, unfade: (at) => { if (note.done || ctx.currentTime >= at) return; out.gain.cancelScheduledValues(at); out.gain.setTargetAtTime(0, relAt, shut); }, stop: (at) => { if (note.done) return; const k = Math.max(ctx.currentTime, at || 0); if (k < n.t) { out.gain.cancelScheduledValues(0); out.gain.setValueAtTime(0, k); try { s.stop(k); } catch {} note.done = true; } else { glide(out.gain, 0, k, .006); try { s.stop(k + .045); } catch {} } } }; s.onended = () => { out.disconnect(); note.done = true; }; return note;
  }

  /** Synthesised twin-gong studio telephone: two strokes close together and a natural metallic tail, heard across a room. */
  makePhone() {
    const sr = this.ctx.sampleRate, dur = 1.75, n = Math.ceil(dur * sr), buf = this.ctx.createBuffer(1, n, sr), d = buf.getChannelData(0), r = rng(313);
    /* Two slightly detuned brass/steel domes with split shell modes; alternating ~20 Hz clapper strikes. */
    const gongs = [
      [[924, .12, .11], [1510, .78, .15], [1517.5, .48, .13], [2915, .56, .085], [2927, .34, .075], [4410, .36, .048], [4425, .20, .042], [6240, .18, .025]],
      [[1114, .11, .10], [1828, .75, .14], [1836.5, .46, .12], [3540, .52, .078], [3554, .32, .068], [5320, .32, .042], [7280, .15, .022]],
    ];
    const half = 1 / (2 * 20.0), strikes = [];
    for (const [start, count] of [[0, 14], [.58, 15]]) {
      for (let i = 0; i < count; i++) {
        const ramp = i === 0 ? .55 : i === 1 ? .85 : i === count - 1 ? .95 : 1;
        strikes.push([start + i * half + r() * .0006, i & 1, ramp * (.86 + .20 * r())]);
      }
    }
    const modeSt = gongs.map((modes) => modes.map(([f, a, tau]) => { const w = 2 * Math.PI * f / sr; return { c: Math.cos(w), sn: Math.sin(w), a, dec: Math.exp(-1 / (tau * sr)), re: 0, im: 0, ph: r() * Math.PI }; }));
    const bw0 = 2 * Math.PI * 305 / sr, bw1 = 2 * Math.PI * 520 / sr, bc0 = Math.cos(bw0), bs0 = Math.sin(bw0), bc1 = Math.cos(bw1), bs1 = Math.sin(bw1);
    const bodyDec0 = Math.exp(-1 / (.011 * sr)), bodyDec1 = Math.exp(-1 / (.007 * sr)), clickDec = Math.exp(-1 / (.0012 * sr));
    let bx0 = 0, by0 = 0, bx1 = 0, by1 = 0, click = 0, clickHp = 0, prevN = 0, si = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      while (si < strikes.length && t >= strikes[si][0]) {
        const [, g, vel] = strikes[si++];
        for (const m of modeSt[g]) {
          /* Clapper contact briefly damps the struck gong before re-exciting its modes. */
          m.re = m.re * .48 + vel * m.a * Math.cos(m.ph);
          m.im = m.im * .48 + vel * m.a * Math.sin(m.ph);
          m.ph += 2.13;
        }
        bx0 += vel * .07; bx1 += vel * .05; click += vel * .52;
      }
      let y = 0;
      for (let g = 0; g < 2; g++) {
        for (const m of modeSt[g]) {
          const nr = (m.re * m.c - m.im * m.sn) * m.dec, ni = (m.re * m.sn + m.im * m.c) * m.dec;
          m.re = nr; m.im = ni; y += nr;
        }
      }
      const nbx0 = (bx0 * bc0 - by0 * bs0) * bodyDec0, nby0 = (bx0 * bs0 + by0 * bc0) * bodyDec0; bx0 = nbx0; by0 = nby0;
      const nbx1 = (bx1 * bc1 - by1 * bs1) * bodyDec1, nby1 = (bx1 * bs1 + by1 * bc1) * bodyDec1; bx1 = nbx1; by1 = nby1;
      const wn = r(); clickHp = wn - prevN + .62 * clickHp; prevN = wn;
      y += bx0 + bx1 + clickHp * click * .24;
      click *= clickDec;
      const fade = i > n - sr * .08 ? (n - i) / (sr * .08) : 1;
      d[i] = y * fade;
    }
    let pk = .001; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(d[i]));
    const sc = .88 / pk; for (let i = 0; i < n; i++) d[i] *= sc;
    return buf;
  }
  phoneDest() {
    const { ctx, g, bq } = this, sr = ctx.sampleRate, len = Math.floor(.85 * sr), ir = ctx.createBuffer(2, len, sr);
    /* Short wooden rehearsal-studio impulse response for across-the-room distance, independent of music reverb. */
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch), r = rng(701 + ch); let lo = 0;
      const pre = Math.floor(.013 * sr);
      for (let i = pre; i < len; i++) {
        const t = (i - pre) / sr, k = lerp(.45, .10, Math.min(1, t / .45));
        lo += k * (r() - lo);
        d[i] = lo * .26 * Math.exp(-t * 6.9 / .62) * Math.min(1, (len - i) / (sr * .1));
      }
      [.012, .021, .031, .044].forEach((tap, i) => {
        const idx = Math.floor((tap + ch * .0021 * (i % 2 ? 1 : -1)) * sr);
        if (idx < len) d[idx] += .22 / (i + 1.2) * (i % 2 ? -1 : 1);
      });
    }
    const input = g(1), hp = bq('highpass', 280, .6), lp = bq('lowpass', 5200, .55), pan = ctx.createStereoPanner();
    const dry = g(.44), wet = g(.74), conv = ctx.createConvolver(), bus = g(1);
    conv.buffer = ir; pan.pan.value = .34;
    input.connect(hp).connect(lp).connect(pan);
    pan.connect(dry).connect(bus);
    pan.connect(wet).connect(conv).connect(bus);
    bus.connect(this.level);
    return { input, bus };
  }
  playPhone(n) {
    const { ctx } = this, buf = this.phoneBuf ||= this.makePhone(), dest = this.phoneOut ||= this.phoneDest();
    glide(dest.bus.gain, 1, Math.max(ctx.currentTime, n.t - .005), .004);
    const s = ctx.createBufferSource(), out = ctx.createGain(), peak = TRIM.phone * n.vel * n.gain;
    s.buffer = buf; out.gain.value = 0; out.gain.setValueAtTime(0, n.t); out.gain.linearRampToValueAtTime(peak, n.t + .002);
    s.connect(out).connect(dest.input); const end = n.t + buf.duration; s.start(n.t); s.stop(end);
    const note = { end, done: false, stop: (at, tau = .006) => { if (note.done) return; note.done = true; const k = Math.max(ctx.currentTime, at || 0); glide(out.gain, 0, k, tau); try { s.stop(k + tau * 7.5); } catch {} } };
    s.onended = () => { out.disconnect(); note.done = true; }; return note;
  }

  /** Tram doors shutting and tram departing across a rainy square: synthesised buffers, lazily cached. */
  makeTramDoor() {
    const sr = this.ctx.sampleRate, dur = .65, n = Math.ceil(dur * sr), buf = this.ctx.createBuffer(1, n, sr), d = buf.getChannelData(0), r = rng(419);
    let lp = 0, hp = 0, prev = 0;
    const thuds = [[.14, 108, 255, .035, .75], [.23, 96, 232, .048, 1.0]];
    for (let i = 0; i < n; i++) {
      const t = i / sr, wn = r();
      hp = wn - prev + .78 * hp; prev = wn; lp += .18 * (hp - lp);
      const airEnv = t < .22 ? Math.min(1, t / .018) * Math.exp(-Math.max(0, t - .05) / .075) : 0;
      let y = lp * airEnv * .34;
      for (const [at, f1, f2, tau, amp] of thuds) {
        if (t >= at) {
          const dt = t - at, env = Math.exp(-dt / tau);
          y += amp * env * (.65 * Math.sin(2 * Math.PI * f1 * dt) + .35 * Math.sin(2 * Math.PI * f2 * dt) + .22 * lp * Math.exp(-dt / .008));
        }
      }
      d[i] = y * (i > n - sr * .04 ? (n - i) / (sr * .04) : 1);
    }
    let pk = .001; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(d[i]));
    const sc = .85 / pk; for (let i = 0; i < n; i++) d[i] *= sc;
    return buf;
  }
  makeTramLeave() {
    const sr = this.ctx.sampleRate, dur = 2.6, n = Math.ceil(dur * sr), buf = this.ctx.createBuffer(1, n, sr), d = buf.getChannelData(0), r = rng(431);
    let ph = 0, lp1 = 0, lp2 = 0;
    const joints = [.42, .56, .95, 1.08, 1.42, 1.54, 1.84, 1.95];
    for (let i = 0; i < n; i++) {
      const t = i / sr, wn = r();
      /* Brief distant brass warning bell at departure. */
      const bell = t < .55 ? Math.exp(-t / .16) * (.22 * Math.sin(2 * Math.PI * 1160 * t) + .11 * Math.sin(2 * Math.PI * 2730 * t)) : 0;
      /* Rising electric traction-motor hum pulling out and receding into the rain. */
      const mEnv = t < .18 ? 0 : Math.min(1, (t - .18) / .35) * Math.exp(-Math.max(0, t - .85) / 1.05);
      const freq = 92 + 68 * Math.min(1, Math.max(0, t - .18) / 1.8);
      ph += 2 * Math.PI * freq / sr;
      const motor = mEnv * (.38 * Math.sin(ph) + .16 * Math.sin(ph * 2) + .07 * Math.sin(ph * 3));
      /* Heavy rolling rumble and wheel joints fading away. */
      lp1 += .035 * (wn - lp1); lp2 += .035 * (lp1 - lp2);
      let jHit = 0;
      for (const jt of joints) if (t >= jt && t < jt + .14) { const dt = t - jt; jHit += Math.exp(-dt / .028) * Math.exp(-jt / 2.2) * (.55 * Math.sin(2 * Math.PI * 62 * dt) + .3 * Math.sin(2 * Math.PI * 148 * dt)); }
      const roll = mEnv * lp2 * 2.4 + jHit * .36;
      const fade = i > n - sr * .25 ? (n - i) / (sr * .25) : 1;
      d[i] = (bell + motor + roll) * fade;
    }
    let pk = .001; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(d[i]));
    const sc = .85 / pk; for (let i = 0; i < n; i++) d[i] *= sc;
    return buf;
  }
  playTram(kind, n) {
    const { ctx } = this, buf = this.tramBufs[kind] ||= (kind === 'tram-door' ? this.makeTramDoor() : this.makeTramLeave());
    const dest = this.tramOut ||= (() => { const input = this.g(1), lp = this.bq('lowpass', 4800, .55), dry = this.g(.68), wet = this.g(.38); input.connect(lp); lp.connect(dry).connect(this.level); lp.connect(wet).connect(this.wetIn); return input; })();
    const s = ctx.createBufferSource(), out = ctx.createGain(), peak = TRIM[kind] * n.vel * n.gain;
    s.buffer = buf; out.gain.value = 0; out.gain.setValueAtTime(0, n.t); out.gain.linearRampToValueAtTime(peak, n.t + .003);
    s.connect(out).connect(dest); const end = n.t + buf.duration; s.start(n.t); s.stop(end);
    const note = { start: n.t, end, done: false, stop: (at) => { if (note.done) return; const k = Math.max(ctx.currentTime, at || 0); glide(out.gain, 0, k, .01); try { s.stop(k + .06); } catch {} } };
    s.onended = () => { out.disconnect(); note.done = true; }; return note;
  }

  /** Offline biquad helpers for the synthesised Chapter 3 quay sounds (ship's horn and Berit's hum). */
  bqRun(x, b0, b1, b2, a1, a2) {
    const y = new Float64Array(x.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (let i = 0; i < x.length; i++) { const x0 = x[i], v = b0 * x0 + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; y[i] = v; x2 = x1; x1 = x0; y2 = y1; y1 = v; }
    return y;
  }
  bqLP(x, fc, sr) { const w = 2 * Math.PI * clamp(fc, 20, .45 * sr) / sr, c = Math.cos(w), a = Math.sin(w) / Math.SQRT2, d = 1 + a; return this.bqRun(x, (1 - c) / 2 / d, (1 - c) / d, (1 - c) / 2 / d, -2 * c / d, (1 - a) / d); }
  bqHP(x, fc, sr) { const w = 2 * Math.PI * clamp(fc, 20, .45 * sr) / sr, c = Math.cos(w), a = Math.sin(w) / Math.SQRT2, d = 1 + a; return this.bqRun(x, (1 + c) / 2 / d, -(1 + c) / d, (1 + c) / 2 / d, -2 * c / d, (1 - a) / d); }
  bqBP(x, lo, hi, sr) { return this.bqLP(this.bqHP(x, lo, sr), hi, sr); }
  bqFormant(x, freq, bw, sr) { const r = Math.exp(-Math.PI * bw / sr), w = 2 * Math.PI * freq / sr; return this.bqRun(x, 1 - r, 0, -(1 - r), -2 * r * Math.cos(w), r * r); }
  bqNotch(x, freq, q, sr) { const w = 2 * Math.PI * freq / sr, a = Math.sin(w) / (2 * q), d = 1 + a; return this.bqRun(x, 1 / d, -2 * Math.cos(w) / d, 1 / d, -2 * Math.cos(w) / d, (1 - a) / d); }
  bqPeak(x, fc, q, gainDb, sr) { const A = 10 ** (gainDb / 40), w = 2 * Math.PI * clamp(fc, 20, .45 * sr) / sr, c = Math.cos(w), a = Math.sin(w) / (2 * q), d = 1 + a / A; return this.bqRun(x, (1 + a * A) / d, -2 * c / d, (1 - a * A) / d, -2 * c / d, (1 - a / A) / d); }
  gauss(n, seed) { const r = rng(seed), a = new Float64Array(n); for (let i = 0; i < n; i++) a[i] = (r() + r() + r()) * .8; return a; }

  /** Noor's bare foot flat on varnished hall floorboards (from design/chapter4/music/sketch/instruments4.py). */
  makeBareFoot(seed, variation = 0) {
    const sr = this.ctx.sampleRate, n = Math.floor(.24 * sr), v = 1 + .04 * variation;
    const cav = this.bqBP(this.gauss(n, seed), 62 * v, 195 * v, sr);
    const wood = this.bqBP(this.gauss(n, seed + 1), 210 * v, 540 * v, sr);
    const slap = new Float64Array(n);
    [[0, 1, .0075, 2], [.0055, .72, .0095, 4]].forEach(([dt, amp, tau, off]) => {
      const i0 = Math.floor(dt * sr), m = Math.min(n - i0, Math.floor(.05 * sr));
      if (m <= 12) return;
      const sm = this.bqBP(this.gauss(m, seed + off), 520, 2100, sr), sh = this.bqBP(this.gauss(m, seed + off + 1), 1900, 4400, sr);
      for (let i = 0; i < m; i++) slap[i0 + i] += amp * (.85 * sm[i] + .34 * sh[i]) * Math.exp(-(i / sr) / tau);
    });
    let y = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / sr, att = Math.min(1, t / .0014);
      const board = .62 * Math.sin(2 * Math.PI * 86 * v * t) * Math.exp(-t / .018);
      y[i] = (cav[i] * 1.45 * Math.exp(-t / .024) + board + wood[i] * 1.15 * Math.exp(-t / .014) + slap[i]) * att;
    }
    y = this.bqLP(this.bqPeak(this.bqHP(y, 48, sr), 920, 1.3, 2.5, sr), 4600, sr);
    let pk = 1e-6; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(y[i]));
    const buf = this.ctx.createBuffer(1, n, sr), d = buf.getChannelData(0), sc = .80 / pk;
    for (let i = 0; i < n; i++) d[i] = y[i] * sc;
    return buf;
  }
  /** Heavy 9 m braided hemp rope dropped onto wooden floorboards (from instruments4.py). */
  makeFallingRope(seed, variation = 0) {
    const sr = this.ctx.sampleRate, n = Math.floor(.78 * sr), v = 1 + .04 * variation;
    let y = new Float64Array(n);
    const coils = [
      [0, .58, 120, 380, .013, .016], [.068, .44, 140, 460, .011, .014], [.132, .96, 82, 300, .018, .022],
      [.215, .72, 105, 360, .015, .019], [.308, .50, 130, 440, .013, .016], [.405, .34, 155, 520, .011, .014], [.495, .20, 180, 620, .009, .012],
    ];
    coils.forEach(([dt, amp, lo, hi, tb, tf], ci) => {
      const i0 = Math.floor(dt * sr), m = Math.min(n - i0, Math.floor(.16 * sr));
      if (m < 20) return;
      const wd = this.bqBP(this.gauss(m, seed + ci * 3), lo * v, hi * v, sr);
      const hm = this.bqBP(this.gauss(m, seed + ci * 3 + 1), 480, 1850, sr);
      const fb = this.bqBP(this.gauss(m, seed + ci * 3 + 2), 1850, 3600, sr);
      for (let i = 0; i < m; i++) {
        const tt = i / sr, att = Math.min(1, tt / .0038);
        y[i0 + i] += amp * att * (.95 * wd[i] * Math.exp(-tt / tb) + .58 * hm[i] * Math.exp(-tt / tf) + .16 * fb[i] * Math.exp(-tt / (tf * .55)));
      }
    });
    const sl = this.bqBP(this.gauss(n, seed + 50), 620, 2600, sr);
    for (let i = 0; i < n; i++) {
      const t = i / sr, env = clamp((t - .04) / .08) * Math.exp(-Math.max(0, t - .20) / .18);
      y[i] += .16 * sl[i] * env;
    }
    y = this.bqLP(this.bqHP(y, 55, sr), 3500, sr);
    let pk = 1e-6; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(y[i]));
    const buf = this.ctx.createBuffer(1, n, sr), d = buf.getChannelData(0), sc = .36 / pk;
    for (let i = 0; i < n; i++) d[i] = y[i] * sc;
    return buf;
  }
  hallTakes(kind) {
    return this.hallBufs[kind] ||= (kind === 'bare-foot'
      ? [-.6, 0, .6].map((v, i) => this.makeBareFoot(910 + i * 20, v))
      : [-.5, .5].map((v, i) => this.makeFallingRope(970 + i * 60, v)));
  }
  playHall(kind, dest, n) {
    this.bandRoom();
    const { ctx } = this, takes = this.hallTakes(kind), last = this.lastHall[kind] ?? -1;
    const idx = takes.length === 1 ? 0 : (last + 1 + Math.floor((n.seed || 0) * (takes.length - 1))) % takes.length;
    this.lastHall[kind] = idx;
    const buf = takes[idx], s = ctx.createBufferSource(), out = ctx.createGain(), peak = n.vel * n.gain;
    s.buffer = buf; out.gain.value = 0; out.gain.setValueAtTime(peak, n.t);
    s.connect(out).connect(dest); const end = n.t + buf.duration; s.start(n.t); s.stop(end);
    const note = { start: n.t, end, done: false, fadeAt: (at, tau = .02) => { if (note.done) return; glide(out.gain, 0, Math.max(ctx.currentTime, at || 0), tau); }, stop: (at) => { if (note.done) return; const k = Math.max(ctx.currentTime, at || 0); if (k < n.t) { out.gain.cancelScheduledValues(0); out.gain.setValueAtTime(0, k); try { s.stop(k); } catch {} note.done = true; } else { glide(out.gain, 0, k, .006); try { s.stop(k + .045); } catch {} } } };
    s.onended = () => { out.disconnect(); note.done = true; }; return note;
  }

  /** Container ship's deep pneumatic air horn (95.5 Hz + 96.3 Hz + 120.2 Hz chime, off concert pitch), wet quay slaps. */
  makeShipHorn() {
    const sr = this.ctx.sampleRate, n = Math.ceil(5.0 * sr), t0 = .08, t1 = 2.42;
    const gate = new Float64Array(n), pitch = new Float64Array(n);
    const flt = this.bqLP(this.gauss(n, 701), 8, sr);
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      if (t >= t0) {
        const on = clamp((t - t0) / .18), off = clamp((t - t1) / .34);
        gate[i] = t < t1 ? .5 * (1 - Math.cos(Math.PI * on)) : .5 * (1 + Math.cos(Math.PI * off));
      }
      const scoop = -.025 * Math.exp(-Math.max(0, t - t0) / .14);
      const sag = t > t1 ? -.032 * clamp((t - t1) / .32) : 0;
      pitch[i] = 1 + scoop + sag + .0022 * Math.sin(2 * Math.PI * 3.1 * t) + .0014 * flt[i];
    }
    const partials = [[1, 1], [2.001, .86], [3.004, .72], [4.009, .56], [5.016, .36], [6.025, .22], [7.036, .13], [8.05, .07], [9.07, .04]];
    const pipe = (baseF, scale, seed) => {
      const r = rng(seed), ph = new Float64Array(n), ph0 = partials.map(() => (r() + 1) * Math.PI);
      let acc = 0; for (let i = 0; i < n; i++) { acc += 2 * Math.PI * baseF * pitch[i] / sr; ph[i] = acc; }
      const y = new Float64Array(n);
      for (let i = 0; i < n; i++) {
        const dt = i / sr - t0; let s = 0;
        if (dt > 0) {
          for (let k = 0; k < partials.length; k++) {
            const [m, amp] = partials[k], bloom = Math.min(1, dt / (.12 + .025 * m));
            s += amp * bloom * Math.sin(m * ph[i] + ph0[k]);
          }
          y[i] = scale * Math.tanh(1.35 * s) / 1.35;
        }
      }
      return y;
    };
    const p1 = pipe(95.5, 1, 702), p2 = pipe(96.3, .32, 703), p3 = pipe(120.2, .38, 704);
    const raw = new Float64Array(n), rushN = this.bqBP(this.gauss(n, 705), 280, 1650, sr), mix0 = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / sr, r = (p1[i] + p2[i] + p3[i]) * gate[i];
      raw[i] = r;
      const vEnv = t >= t0 ? Math.exp(-Math.max(0, t - t0) / .16) : 0;
      mix0[i] = r + rushN[i] * (.18 * vEnv + .055 * gate[i]);
    }
    const base = this.bqLP(this.bqHP(mix0, 55, sr), 1250, sr);
    const f1 = this.bqFormant(raw, 285, 85, sr), f2 = this.bqFormant(raw, 540, 130, sr);
    const bell = new Float64Array(n);
    for (let i = 0; i < n; i++) bell[i] = base[i] + .3 * f1[i] + .2 * f2[i];
    const bellWet = this.bqLP(bell, 1200, sr);
    const slaps = [[[.085, .34], [.165, -.26], [.295, .21], [.47, -.15], [.71, .1]], [[.102, .31], [.19, -.24], [.33, .19], [.52, -.14], [.78, .09]]];
    const buf = this.ctx.createBuffer(2, n, sr), fi = Math.floor(.02 * sr), fo = Math.floor(.45 * sr);
    let pk = .001;
    const chs = [new Float64Array(n), new Float64Array(n)];
    for (let ch = 0; ch < 2; ch++) {
      const dryG = ch === 0 ? .72 : .56, out = chs[ch];
      for (let i = 0; i < n; i++) out[i] = bell[i] * dryG;
      for (const [dt, g] of slaps[ch]) {
        const off = Math.round(dt * sr);
        for (let i = off; i < n; i++) out[i] += bellWet[i - off] * g * .65;
      }
      for (let i = 0; i < fi; i++) out[i] *= i / fi;
      for (let i = 0; i < fo; i++) out[n - fo + i] *= (fo - i) / fo;
      for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(out[i]));
    }
    const sc = .85 / pk;
    for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch), out = chs[ch]; for (let i = 0; i < n; i++) d[i] = out[i] * sc; }
    return buf;
  }

  /** Berit humming under her breath on the way home: closed-mouth A3 (220 Hz), solo count 1 | 1 2 | 1 2 3 at 0.4 s/pulse. */
  makeBeritHum() {
    const sr = this.ctx.sampleRate, n = Math.ceil(4.0 * sr), mono = new Float64Array(n), pulse = .4, f0 = 220;
    const addAt = (x, startS, gain) => { const s0 = Math.round(startS * sr), s1 = Math.min(n, s0 + x.length); for (let i = s0; i < s1; i++) mono[i] += x[i - s0] * gain; };
    const humGroup = (baseF, count, finalG, seed) => {
      const r = rng(seed), dur = count * pulse + (finalG ? .34 : .14), m = Math.floor(dur * sr), body = count * pulse - (finalG ? .01 : .05);
      const drift = this.bqLP(this.gauss(m, seed + 1), 3.5, sr), br = this.bqBP(this.gauss(m, seed + 2), 500, 1600, sr);
      const ph0 = (r() + 1) * Math.PI, src = new Float64Array(m);
      let ph = 0;
      for (let i = 0; i < m; i++) {
        const t = i / sr, scoop = -.014 * Math.exp(-t / .065), sag = -.01 * clamp((t - (body - .12)) / .2);
        const vibOn = clamp((t - .42) / .4), vib = .0032 * vibOn * Math.sin(2 * Math.PI * 4.8 * t + ph0);
        ph += 2 * Math.PI * baseF * (1 + scoop + sag + .0022 * drift[i] + vib) / sr;
        src[i] = Math.sin(ph) + .32 * Math.sin(2 * ph) + .095 * Math.sin(3 * ph) + .032 * Math.sin(4 * ph) + .012 * Math.sin(5 * ph) + .0055 * br[i];
      }
      const n1 = this.bqFormant(src, 255, 95, sr), n2 = this.bqFormant(src, 1150, 190, sr), lo = this.bqLP(src, 380, sr);
      const mur = new Float64Array(m); for (let i = 0; i < m; i++) mur[i] = .68 * n1[i] + .06 * n2[i] + .38 * lo[i];
      const filt = this.bqLP(this.bqNotch(mur, 820, 2, sr), 1050, sr);
      const att = Math.floor(.085 * sr), gateEnd = Math.floor(body * sr), rel = Math.min(m - gateEnd, Math.floor((finalG ? .26 : .12) * sr));
      const y = new Float64Array(m);
      for (let i = 0; i < m; i++) {
        const t = i / sr;
        let e = 1;
        if (i < att) e = .5 * (1 - Math.cos(Math.PI * i / Math.max(1, att)));
        else if (i >= gateEnd) e = i < gateEnd + rel ? .5 * (1 + Math.cos(Math.PI * (i - gateEnd) / Math.max(1, rel))) : 0;
        let pm = 1;
        if (count > 1) for (let k = 0; k < count; k++) {
          const ct = k * pulse;
          if (k > 0) pm *= 1 - .54 * Math.exp(-(((t - (ct - .03)) / .055) ** 2));
          pm *= 1 + .14 * Math.exp(-(((t - (ct + .08)) / .12) ** 2));
        }
        const arc = 1 - (finalG ? .24 : .14) * clamp(t / Math.max(.1, body));
        y[i] = filt[i] * e * pm * arc;
      }
      return y;
    };
    const inbreath = (dur, seed) => {
      const m = Math.floor(dur * sr), x = this.bqBP(this.gauss(m, seed), 550, 1500, sr);
      for (let i = 0; i < m; i++) x[i] *= .005 * (Math.sin(Math.PI * (i / sr) / dur) ** 1.6);
      return x;
    };
    addAt(humGroup(f0 * .998, 1, false, 810), .12, .88);
    addAt(inbreath(.18, 820), .66, .7);
    addAt(humGroup(f0, 2, false, 830), .92, .95);
    addAt(inbreath(.18, 840), 1.86, .75);
    addAt(humGroup(f0 * 1.001, 3, true, 850), 2.12, 1);
    const fi = Math.floor(.02 * sr), fo = Math.floor(.32 * sr);
    for (let i = 0; i < fi; i++) mono[i] *= i / fi;
    for (let i = 0; i < fo; i++) mono[n - fo + i] *= (fo - i) / fo;
    let pk = .001; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(mono[i]));
    const buf = this.ctx.createBuffer(1, n, sr), d = buf.getChannelData(0), sc = .85 / pk;
    for (let i = 0; i < n; i++) d[i] = mono[i] * sc;
    return buf;
  }
  playQuay(kind, n) {
    const { ctx } = this, horn = kind === 'ship-horn';
    const buf = this.quayBufs[kind] ||= (horn ? this.makeShipHorn() : this.makeBeritHum());
    const dest = this.quayOut[kind] ||= (() => {
      const input = this.g(1), dry = this.g(horn ? .78 : .94), wet = this.g(horn ? .42 : .14), bus = this.g(1);
      input.connect(dry).connect(bus); bus.connect(this.level); input.connect(wet).connect(this.wetIn);
      return { input, bus };
    })();
    glide(dest.bus.gain, 1, Math.max(ctx.currentTime, n.t - .005), .004);
    const s = ctx.createBufferSource(), out = ctx.createGain(), peak = (horn ? TRIM['ship-horn'] : .098) * n.vel * n.gain;
    s.buffer = buf; out.gain.value = 0; out.gain.setValueAtTime(0, n.t); out.gain.linearRampToValueAtTime(peak, n.t + .004);
    s.connect(out).connect(dest.input); const end = n.t + buf.duration; s.start(n.t); s.stop(end);
    const note = { start: n.t, end, done: false, stop: (at, tau = .012) => { if (note.done) return; note.done = true; const k = Math.max(ctx.currentTime, at || 0); glide(out.gain, 0, k, tau); try { s.stop(k + tau * 7.5); } catch {} } };
    s.onended = () => { out.disconnect(); note.done = true; }; return note;
  }

  /** One note. Returns { stopAt, stop(t) }. */
  play(inst, dest, n) {
    if (inst === 'band-bare-foot' || inst === 'band-rope' || inst === 'bare-foot' || inst === 'rope') return this.playHall(inst.replace(/^band-/, ''), dest, n);
    if (inst.startsWith('band-')) { const x = this.playBand(inst, dest, n); if (x) return x; inst = { chord: 'organ', organ2: 'combo', soloviola: 'viola', cello: 'pedal', hum: 'voice', humlow: 'voice', hum2: 'voice', altoflute: 'clarinet', ebbmarimba: 'marimba' }[inst.slice(5)] || inst.slice(5); n = { ...n, gain: n.gain * .5 }; } // not loaded: the synthesised stand-in
    const taken = this.recording(inst, n); if (taken) return this.playRecording(taken, inst, dest, n);
    const { ctx, waves: W } = this, { t, dur, midi, vel, m, bright, det, detEnd } = n;
    const f = mtof(midi), peak = TRIM[inst] * vel * n.gain, soft = m * m;
    const out = ctx.createGain(); out.gain.value = 0; out.connect(dest);
    const src = [], nodes = [out];
    const off = t + dur;
    let relAt = null, relTau = 0;
    const env = (a, decay, sus, rel) => {
      const A = n.tie ? .12 : a * (1 + 5 * soft) + .05 * m, R = rel * (1 + 3.2 * m);
      const hold = Math.min(A, dur * .8);
      out.gain.setValueAtTime(0, t);
      out.gain.setTargetAtTime(peak, t, A / 3);
      if (sus < 1) out.gain.setTargetAtTime(peak * sus, t + hold * 1.4 < off ? t + hold * 1.4 : off - .001, decay);
      relAt = off; relTau = R / 3; out.gain.setTargetAtTime(0, off, relTau);
      return off + R * 3.4;
    };
    const osc = (w, freq, cents, a, vib, scoop = 0) => {
      const o = ctx.createOscillator(), ga = ctx.createGain();
      if (w) o.setPeriodicWave(w);
      o.frequency.value = freq; ga.gain.setValueAtTime(a, t);
      o.detune.setValueAtTime(cents + det + scoop, t);
      if (scoop) o.detune.setTargetAtTime(cents + detEnd, t + .02, .07);
      else if (Math.abs(detEnd - det) > .5) o.detune.linearRampToValueAtTime(cents + detEnd, t + dur);
      if (vib) {
        const vg = ctx.createGain(); vg.gain.setValueAtTime(0, t);
        vg.gain.setTargetAtTime(vib.depth, t + vib.delay, vib.rise); this.lfos[vib.lfo].connect(vg).connect(o.detune);
        nodes.push(vg); (vibs ||= []).push([this.lfos[vib.lfo], vg]);
      }
      o.connect(ga).connect(out); src.push(o); nodes.push(ga); return ga;
    };
    let vibs = null;
    const air = (freq, q, a, attack, decay, sustainTo = 0) => { // key click, chiff, breath
      const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), ga = ctx.createGain();
      s.buffer = this.noise; s.loop = true; b.type = 'bandpass'; b.frequency.value = Math.min(9000, freq); b.Q.value = q;
      ga.gain.setValueAtTime(0, t); ga.gain.setTargetAtTime(a, t, attack);
      ga.gain.setTargetAtTime(sustainTo, t + attack * 3, decay);
      s.connect(b).connect(ga).connect(out); s.offs = n.seed * 1.7; src.push(s); nodes.push(b, ga);
    };
    const crisp = 1 - .85 * m;
    let end;
    switch (inst) {
      case 'organ': { // electric organ, drawbars with a touch of percussion
        end = env(.022, .5, .74, .14);
        osc(W.organA, f / 2, -2.6, .5 * lerp(.7, 1, bright)); osc(W.organB, f / 2, 3.1, .55);
        const pg = osc(null, f * 3, 0, 0); pg.gain.setValueAtTime(.15 * crisp * bright, t); pg.gain.setTargetAtTime(0, t + .01, .075);
        air(2300, .8, .16 * crisp * bright, .0012, .006);
        break; }
      case 'combo': // transistor combo organ, felted
        end = env(.02, .35, .66, .12);
        osc(W.combo, f, -3.4, .5); osc(W.combo, f, 3.0, .42);
        air(1500, .9, .12 * crisp * bright, .0012, .007);
        break;
      case 'solo': // one key, close to: hardly any stop drawn
        end = env(.018, .3, .7, .09);
        osc(W.organB, f / 2, -1.2, .6); osc(null, f, 1.4, .4);
        air(2000, .9, .12 * crisp * bright, .0012, .006);
        break;
      case 'clarinet':
        end = env(.028, .45, .82, .11);
        osc(W.dark, f, -1.8, .6); osc(W.dark, f, 2.1, .4, { depth: 5, delay: .25, rise: .3, lfo: 2 });
        air(1500, 1.2, .09 * crisp, .009, .035, .012);
        break;
      case 'bassclar':
        end = env(.036, .5, .74, .15);
        osc(W.dark, f, -1.5, .62); osc(W.reed, f, 2, .3 * lerp(.6, 1, bright));
        air(700, 1.1, .12 * crisp, .008, .04, .012);
        break;
      case 'horn':
        end = env(.06, .45, .82, .18);
        osc(W.bass, f, -1.2, .72); osc(W.reed, f, 1.6, .28 * lerp(.65, 1, bright));
        air(580, 1.2, .07 * crisp, .008, .035, .01);
        break;
      case 'viola':
        end = env(.075, .5, .85, .16);
        osc(W.bow, f, -2.2, .5, { depth: 9 + 7 * m, delay: .22, rise: .25, lfo: 0 }); osc(W.bow, f, 2.6, .36, { depth: 6, delay: .3, rise: .3, lfo: 1 });
        air(2600, .8, .07 * crisp, .02, .06, .018 + .03 * m);
        break;
      case 'voice': // one woman, not a choir: she finds the note from just under it and is spent by the end
        end = env(.2, 1.1, .5, .34);
        osc(W.throat, f, 0, .95, { depth: 6 + 12 * n.seed + 7 * m, delay: .35 + .5 * n.seed, rise: .5, lfo: n.seed > .5 ? 0 : 2 }, -28 - 30 * n.seed);
        osc(W.throat, f, 5, .13, { depth: 9, delay: .6, rise: .7, lfo: 1 });
        air(1700, .7, .09, .1, .4, .06 + .05 * m);
        break;
      case 'gasp': // a player's breath before an entry; higher and shorter for the clarinet
        end = env(.16, 1, 1, .035); air(f, .7, 1, .09, .3, .9); break;
      case 'bow': // the bow finding the string
        end = env(.05, 1, 1, .04); air(2400, .9, .8, .03, .1, .5); break;
      case 'thump': // a pedal coming up, a heel
        out.gain.setValueAtTime(0, t); out.gain.setTargetAtTime(peak, t, .006); out.gain.setTargetAtTime(0, t + .03, .05); end = t + .5;
        osc(null, f, 0, .8); air(210, .8, 1.6, .004, .04); break;
      case 'chair': // two or three short complaints from a wooden chair
        out.gain.value = 0; end = t + 1.1;
        [0, .11 + .1 * n.seed, .34 + .2 * n.seed].forEach((d, i) => { const at = t + d; out.gain.setTargetAtTime(peak * (1 - i * .3), at, .012); out.gain.setTargetAtTime(0, at + .05, .02); });
        air(560 + 500 * n.seed, 9, 3, .01, .5, 2); break;
      case 'page':
        end = env(.12, .2, .5, .1); air(3200, .5, 1, .05, .12, .5); break;
      case 'inbreath': // air drawn in, no pitch
        end = env(.55, 1, 1, .12);
        air(1100, .6, 1, .3, .5, .8);
        break;
      case 'marimba': { // struck wood: fundamental, fourth and tenth partials, felt mallet
        const A = .0045 + .02 * soft + .004 * (1 - bright), tail = lerp(.62, .24, clamp((midi - 45) / 32));
        out.gain.setValueAtTime(0, t); out.gain.setTargetAtTime(peak, t, A); out.gain.setTargetAtTime(0, t + A * 5, tail * (1 + m) / 2.2);
        end = t + tail * (1 + m) * 3.2;
        osc(null, f, 0, .8); const g4 = osc(null, f * 3.98, 0, 0), g10 = osc(null, Math.min(f * 9.6, 9000), 0, 0);
        g4.gain.setValueAtTime(.24 * crisp * bright, t); g4.gain.setTargetAtTime(0, t + .012, .055);
        g10.gain.setValueAtTime(.06 * crisp * bright, t); g10.gain.setTargetAtTime(0, t + .006, .014);
        break; }
      case 'piano': { // an old upright: slightly inharmonic, three strings never quite agreeing
        out.gain.setValueAtTime(0, t); out.gain.setTargetAtTime(peak, t, .0025); out.gain.setTargetAtTime(peak * .3, t + .02, .28);
        out.gain.setTargetAtTime(0, t + .5, .9); out.gain.setTargetAtTime(0, Math.max(off, t + .52), .09); end = Math.max(off, t + .52) + .6;
        [[1, .6, 0], [1, .4, 5.5], [2.002, .42, -3], [3.006, .26, 2], [4.014, .16, 0], [5.03, .1, 0], [6.05, .06, 0]].forEach(([k, a, c]) => {
          const pg = osc(null, f * k, c - 38, a); if (k > 1) pg.gain.setTargetAtTime(a * .25, t + .01, .5 / k); });
        air(900, .7, .5, .001, .012);
        break; }
      case 'foot': { // a shoe on: lino gives, stone clicks, boards answer, wet boards spit
        const [lo, body, nf, nq, na, nd] = { lino: [70, .7, 300, .8, 1.1, .03], stone: [120, .35, 1500, 1, 1.5, .012], boards: [f, 1, 480, 1.2, 1.3, .02], wet: [f * .9, .8, 1900, .5, 1.8, .06] }[n.surface] || [f, 1, 480, 1.2, 1.3, .02];
        out.gain.setValueAtTime(0, t); out.gain.setTargetAtTime(peak, t, .003); out.gain.setTargetAtTime(0, t + .015, .045); end = t + .55;
        osc(null, lo, 0, body); osc(null, lo * 2.7, 0, .3 * body); air(nf, nq, na, .002, nd);
        break; }
      case 'patten': case 'knuckle': case 'fingertip': { // wood
        const [w, dk, na] = { patten: [310, .03, .9], knuckle: [165, .024, 1], fingertip: [210, .014, 1.3] }[inst], k = 1 + .05 * (n.seed - .5);
        out.gain.setValueAtTime(0, t); out.gain.setTargetAtTime(peak, t, .0015); out.gain.setTargetAtTime(0, t + .006, dk); end = t + .4;
        osc(null, w * k, 0, .8); osc(null, w * 2.43 * k, 0, .3); osc(null, w * 4.1 * k, 0, .1); air(w * 5, .9, na, .001, .008);
        break; }
      case 'chime': { // a classroom chime bar and a rubber beater
        out.gain.setValueAtTime(0, t); out.gain.setTargetAtTime(peak, t, .003); out.gain.setTargetAtTime(0, t + .02, .38); end = t + 3;
        osc(null, f * 2, 0, .8); const g3 = osc(null, f * 5.5, 0, .2); g3.gain.setTargetAtTime(0, t + .01, .07); air(1800, .8, .3, .001, .01);
        break; }
      case 'hum': // mouth shut, thinking of something else
        end = env(.16, 1.2, .7, .3); osc(W.flute, f, 0, .8, { depth: 5 + 8 * n.seed, delay: .5, rise: .5, lfo: 0 }, -40 - 30 * n.seed); osc(W.dark, f, 3, .12); air(500, .7, .12, .1, .3, .08);
        break;
      case 'kick': {
        out.gain.setValueAtTime(0, t); out.gain.setTargetAtTime(peak, t, .003); out.gain.setTargetAtTime(0, t + .04, .07); end = t + .7;
        osc(null, 48, 0, 1); const o = src[0]; o.frequency.setValueAtTime(120, t); o.frequency.setTargetAtTime(48, t, .02);
        break; }
      case 'rail': // two wheels over one joint
        end = t + .7; [0, .13].forEach((d, i) => { out.gain.setTargetAtTime(peak * (1 - .35 * i), t + d, .006); out.gain.setTargetAtTime(0, t + d + .025, .03); });
        osc(null, 58, 0, .7); osc(null, 143, 0, .25); air(260, .8, 1.4, .004, .3, 1);
        break;
      case 'switch': // a lamp, or a cassette key
        out.gain.setValueAtTime(0, t); out.gain.setTargetAtTime(peak, t, .001); end = t + .3;
        out.gain.setTargetAtTime(0, t + .008, .006); out.gain.setTargetAtTime(peak * .5, t + .07, .001); out.gain.setTargetAtTime(0, t + .078, .008);
        osc(null, 420, 0, .3); air(2600, 1.2, 3, .001, .3, 2);
        break;
      case 'descent':
        end = env(.3, 1.6, .35, .4); osc(W.organB, f / 2, -2, .6); osc(null, f, 2, .4);
        break;
      default: // pedal
        end = env(.05, 2.4, .8, .22);
        osc(W.bass, f, -1.6, .6 * lerp(.8, 1, bright)); osc(null, f, 0, .3); osc(W.bass, f * 2, 2.3, .16 * bright);
    }
    for (const s of src) { s.offs !== undefined ? s.start(t, s.offs) : s.start(t); s.stop(end); }
    let live = src.length, ended = false;
    const clean = () => { if (--live <= 0 && !ended) { ended = true; nodes.forEach((x) => x.disconnect()); vibs?.forEach(([l, x]) => { try { l.disconnect(x); } catch {} }); note.done = true; } };
    const note = { start: t, end, done: false, fadeAt: (at, tau = .03) => { if (note.done) return; glide(out.gain, 0, Math.max(ctx.currentTime, at || 0), tau); }, unfade: (at) => { if (note.done || ctx.currentTime >= at) return; out.gain.cancelScheduledValues(at); if (relAt != null && relAt >= at) out.gain.setTargetAtTime(0, relAt, relTau); }, stop: (at) => { if (note.done) return; const k = Math.max(ctx.currentTime, at || 0); if (k < t) { out.gain.cancelScheduledValues(0); out.gain.setValueAtTime(0, k); for (const s of src) try { s.stop(k); } catch {} note.done = true; } else { glide(out.gain, 0, k, .006); for (const s of src) try { s.stop(k + .045); } catch {} } } };
    for (const s of src) s.onended = clean;
    return note;
  }

  setMemoryTone(m, room, bright, t, tau) {
    glide(this.dry.gain, lerp(1, .55, m ** 1.2), t, tau);
    glide(this.wet.gain, lerp(.72, 1.15, m) * room, t, tau);
    if (this.band) { glide(this.band.tone.frequency, 18000 * .12 ** m, t, tau); glide(this.band.back.gain, .74 * lerp(1, 1.6, m) * clamp(room / .8, .6, 1.6), t, tau); glide(this.band.dry.gain, lerp(1, .55, m ** 1.2), t, tau); }
    [...this.strips, ...Object.values(this.seats)].filter((s) => s.tone).forEach((s, v) => glide(s.tone.frequency, lerp(2400, 8200, bright) * lerp(1, v === 2 ? .5 : .4, m), t, tau));
  }
  dispose() { [...this.lfos, ...(this.extra || [])].forEach((o) => { try { o.stop(); } catch {} }); }
}

// ─────────────────────────────── engine ───────────────────────────────

const HORIZON = .75;          // seconds scheduled ahead of the audio clock
const HORIZON_HIDDEN = 2.6;   // when timers may be throttled to 1 Hz
const WAIT_MARGIN = .05;      // seconds before a count's audio time that wait() can still hold before it
const GO_MARGIN = .04;        // seconds before a vamp beat that go() can resume on it
const partIndex = (x) => (typeof x === 'number' ? x : PART_NAMES[x]);
const sounds = (x) => x === true || x === 'remade';

const P0 = (x) => Math.round(x * 100);

class Engine {
  constructor(ctx, state, onNote) {
    this.subs = new Set(); this.leanMs = 0; this.leanTo = 0; this.taps = []; this.lastMidi = []; this.ruth = 0;
    this.ctx = ctx; this.s = state; this.onNote = onNote;
    this.rig = new Rig(ctx);
    this.layers = []; this.current = null; this.position = state.position || 0; this.phones = new Set(); this.quays = new Set();
    this.m = state.memory; this.lastTick = ctx.currentTime;
    this.recent = VOICES.map(() => []);
    this.toneKey = ''; this.reindex(); this.pd = 60 / PULSE_PER_MINUTE / STEPS; this.horizon = HORIZON;
    this.rig.volume.gain.value = 0;
    this.applyVolume(.05); this.applyTone(ctx.currentTime, .01);
  }
  reindex() { this.holes = stillHoles(this.s.voices); }
  holesFor(l) { return l.cue.only ? [] : this.holes; }
  tapeFor(l, m) { const x = this.s.tape ?? l?.tape ?? 0; return this.s.tape === 0 ? 0 : x + .2 * m * (1 - x); }
  memoryFor(l) {
    if (!l) return this.m; if (l.memory !== undefined) return l.memory ?? this.m;
    const w = l.cue.settle; if (w) return lerp(w.from, w.to, clamp((this.pulseAt(l, this.ctx.currentTime) - l.p0) / STEPS / w.over));
    return l.cue.memory ?? this.m;
  }
  /** Repeatable within a visit, different on the next one. */
  h(a, b, c) { return hash(a + this.s.visit * 7919, b, c); }
  bell(a, b, c) { return bell(this.h(a, b, c), this.h(a, b, c + 101), this.h(a, b, c + 211)); }
  applyVolume(tau = .03) { glide(this.rig.volume.gain, this.s.muted ? 0 : this.s.volume, this.ctx.currentTime, tau); }
  applyTone(t, tau) {
    if (this.current) this.last = this.current; // after a stop, the room and the tape stay as they were
    const c = this.last?.cue || this.s.cues[FALLBACK_CUE];
    const active = !!(this.current && !(this.current.endSilenceAt != null && t >= this.current.endSilenceAt));
    const m = this.memoryFor(this.last), x = this.tapeFor(this.last, m), key = `${m.toFixed(3)}|${this.current?.id}|${x.toFixed(3)}|${active ? 1 : 0}`;
    if (key === this.toneKey) return;
    this.toneKey = key; if (this.s.band && !this.rig.band) this.rig.seat('band-organ'); this.rig.setMemoryTone(m, c.room, c.bright, t, tau); if (c.short) glide(this.rig.strips[SOLO].tone.frequency, 560, t, tau); this.rig.setTape(active ? x : 0, active, t, active ? tau : this.current ? .55 : .6);
  }

  /** Which voices this cue lets sound, given what has been recovered. */
  pick(cue, eleven, P = 0) {
    const on = Array(PARTS).fill(false); let n = 0;
    if (cue.only) cue.only.forEach((x) => { on[partIndex(x)] = true; });
    else {
      cue.add.forEach((v) => { on[v] = true; n++; });
      const free = cue.order.filter((v) => !on[v] && sounds(this.s.voices[v])), k = cue.rotate ? Math.floor(P / (cue.rotate * STEPS)) : 0;
      for (let i = 0; i < free.length && n < cue.voices; i++, n++) on[free[(i + k) % free.length]] = true;
    }
    cue.extra.forEach((x) => { on[partIndex(x)] = true; });
    if (eleven === 'both' && on[0]) on[FEET] = true;
    return on;
  }
  levelFor(layer, v) {
    const n = Math.max(1, layer.on.filter((x, i) => x && i < 7).length), who = this.s.focus ?? layer.cue.focus;
    const focus = who == null || v > 6 || n < 2 ? 1 : who === v ? 1.35 : .76;
    return layer.cue.level * (layer.cue.levels[v] ?? 1) * n ** -.3 * focus;
  }

  /** Open or close voice v. The first player's part comes from several chairs, which open and close together. */
  open(l, v, x, t, tau) { glide(l.gains[v].gate.gain, x, t, tau); if (v === 0 || v === TAPE) for (const s of Object.values(l.seats[v] || {})) glide(s.gate.gain, x, t, tau); }
  startCue(id, cue, { from, now = false, eleven, tape, memory, rate, post, wrist, loop, hold42, stopAfter } = {}) {
    if (this.s.g && SEVEN_CUES[id]) cue = { ...cue, ...SEVEN_CUES[id], ...(this.s.band && BAND_CUES[id]) };
    if (this.s.band && BAND_LOUD[sectionOf(id)]) cue = { ...cue, level: cue.level * BAND_LOUD[sectionOf(id)] };
    const stopN = stopAfter != null && +stopAfter > 0 ? Math.max(1, Math.round(+stopAfter)) : 0;
    if (post !== undefined || wrist !== undefined || loop !== undefined || hold42 !== undefined || stopN) {
      cue = { ...cue, ...(post !== undefined ? { post } : {}), ...(wrist !== undefined ? { wrist: !!wrist } : {}), ...(loop !== undefined ? { loop: loop ? Math.max(1, Math.round(loop)) : null } : {}), ...(hold42 !== undefined ? { hold42: Math.max(0, +hold42 || 0) } : {}), ...(stopN ? { ending: cue.ending || (cue.ebb45 ? 'ebb' : cue.piet36 ? 'mooring-piet' : 'round'), close: cue.ebb45 === 'loop' } : {}) };
    }
    const bar = cue.bar && !now && this.current?.score.plan === 'laying' && !this.current.cue.freeze && from == null; // it waits for the end of the eleven that is playing
    const old = this.current, cutOld = !!(old && old.cue.cut), t = this.ctx.currentTime + (old || !cue.people || now ? .06 : .5); // from silence, leave time for somebody to breathe in
    if (id === 'inward-wing' && this.s.tape == null) this.s.tape = 0; // the tape comes off here and stays off
    if (from == null && cue.top) from = 0;
    let at = t, pulse = from != null ? Math.round(from * STEPS) : Math.ceil(this.position / 10) * 10;
    if (old) {
      if (cutOld && (now || from != null)) {
        at = t;
      } else {
        const pos = this.pulseAt(old, t);
        const next = now ? Math.ceil(pos / 2) * 2 : bar ? Math.ceil(pos / 44) * 44 : Math.ceil(pos / 10) * 10; // the next pulse, or the next "one" of a five, or of an eleven
        const ot = this.timeAt(old, next);
        at = Math.max(t, Number.isFinite(ot) ? ot : t);
        if (from == null) pulse = next;
      }
    }
    const { g, strips } = this.rig, cueRate = rate != null ? clamp(rate, .25, 4) : cue.rate || 1;
    const basePd = cueRate === 1 ? this.pd : this.pd / cueRate;
    const layer = { id, cue, t0: at, p0: pulse, next: pulse, pd: basePd, rate: cueRate, tempoMap: cue.tempoMap ? buildTempoMap(cue.tempoMap, basePd) : null, notes: new Set(), joined: Array(PARTS).fill(false),
      eleven: eleven || this.s.eleven || cue.eleven, end: Infinity, fresh: true, gains: [], tape: tape ?? cue.tape, holdAt: Infinity };
    if (memory !== undefined) layer.memory = memory === 'follow' ? null : clamp(memory);
    layer.on = this.pick(cue, layer.eleven, pulse); this.compose(layer);
    if (cue.stretches?.length) {
      layer.stretches = buildStretches(cue.stretches, this.pd);
      layer.stretchEnd = layer.stretches[layer.stretches.length - 1].stepEnd;
      layer.waits = []; layer.activeWait = null;
      layer.stopAt = cue.ending ? layer.stretchEnd + STEPS : layer.stretchEnd;
    } else {
      layer.stopAt = stopN ? pulse + stopN * STEPS : cue.length ? cue.length * STEPS : Infinity;
      if (cue.ebb45 || cue.piet36) {
        layer.waits = []; layer.activeWait = null;
        if (cue.ebb45 === 'certain' && cue.hold42 > 0) {
          const hStep = 41 * STEPS, hStart = at + (hStep - pulse) * basePd, hDur = cue.hold42 * basePd * STEPS;
          layer.waits.push({ step: hStep, start: hStart, end: hStart + hDur, dur: hDur, noVamp: true, resumed: true, returnEnd: hStep });
        }
      }
    }
    const inTau = cue.ebb45 === 'hum' ? cue.fade / 3 : old && !bar && !cutOld ? cue.fade / 4 : .02;
    layer.gains = Array.from({ length: PARTS }, (_, v) => {
      const gate = g(0), fade = g(0);
      const knuckle = cue.play[v] === 'knuckle';
      const bandSeat = this.s.band && TO_BAND[v] && !knuckle ? (v === 2 && (cue.each || cue.freeze != null) ? 'band-bassclar' : `band-${TO_BAND[v][0]}`) : null;
      gate.connect(fade).connect(bandSeat ? this.rig.seat(bandSeat).input : this.s.g && !knuckle && CHAIR[v] ? this.rig.seat(CHAIR[v]).input : strips[v].input);
      // the first voice in should speak at once when nothing else is sounding
      glide(fade.gain, 1, at - .05, inTau);
      return { gate, fade };
    });
    const pietSeats = cue.piet36 || cue.stretches?.includes('mooring-piet') ? ['horn', 'soloviola', 'cello', 'bare-foot', 'rope'] : [];
    const ebbSeats = cue.ebb45 || cue.stretches?.includes('ebb') ? ['hum', 'humfar', 'humlow', 'hum1', 'hum2', 'ebbmarimba', 'altoflute'] : [];
    layer.seats = {}; if (this.s.g) for (const v of [0, TAPE]) if (cue.only ? layer.on[v] : v === 0) layer.seats[v] = Object.fromEntries((this.s.band && v === 0 ? ['organ', 'pedal', ...[...new Set(['marimba', 'organ', 'bassclar', 'clarinet', 'viola', 'voice', ...(cue.stretches ? ['horn'] : []), ...pietSeats, ...ebbSeats])].map((x) => `band-${x}`)] : ['lead', 'hand', 'low', 'organ', 'pedal', 'bassclar', 'viola', 'marimba']).map((k) => {
      const gate = g(0), fade = g(0); gate.connect(fade).connect(this.rig.seat(k).input); glide(fade.gain, 1, at - .05, inTau); return [k, { gate, fade }]; }));
    if (cue.bed || cue.tram || cue.people || cue.rain) this.startBed(layer, old);
    if (old) {
      if (cutOld) this.endLayer(old, this.ctx.currentTime + .01, old.cue.cut, true);
      else if (old.t0 > t) this.endLayer(old, Math.max(t, at - .06), .1); /* it had not begun: withdraw it */
      else { this.endLayer(old, at, bar ? 1.2 : cue.fade); if (bar) old.fadeUntil = Math.min(old.fadeUntil, at - .01); } /* nothing of the old eleven is played over the new one */
    }
    this.layers.push(layer); this.current = layer; this.toneKey = '';
    if (cue.people) { /* before every start, somebody */
      const n = this.h(Math.round(at * 10), 91, this.starts = (this.starts || 0) + 1), pool = cue.tape > .5 ? ['gasp', 'chair', 'thump', 'switch', 'page', 'gasp'] : ['gasp', 'chair', 'thump', 'page', 'gasp'], kind = cue.tape > .9 ? 'switch' : pool[Math.floor(n * pool.length)], when = at - (kind === 'gasp' ? .38 : .44);
      if (when > this.ctx.currentTime + .005) {
        const pre = this.rig.play(kind, this.rig.strips[FEET].input, { t: when, dur: .28, midi: kind === 'gasp' ? 82 : 41, vel: 1, gain: 1, m: 0, bright: 1, det: 0, detEnd: 0, seed: this.h(P0(at), 92, 1) });
        layer.pre = pre; layer.notes.add(pre);
      }
      this.onStart?.(kind);
    }
    this.applyTone(Math.max(t, at - .05), old ? (cutOld ? old.cue.cut / 4 : cue.fade / 4) : .2);
  }
  compose(l) {
    const c = l.cue, tunes = c.tunes ?? (c.plan === 'round' ? ALL : [c.focus ?? (c.only ? (c.only.includes('tape') ? 0 : c.only.find((x) => x < 7)) : l.on.findIndex((x) => x))]), first = tunes[0] ?? c.focus ?? c.only?.find((x) => x < 7) ?? 0;
    l.score = { g: this.s.g, band: this.s.band, tap: !!c.play[0], knuckle: c.play[2] === 'knuckle', tape: !!c.only?.includes('tape'), plan: c.plan ?? (first > 0 && first < 7 ? first : 'laying'), each: c.each, intro: c.intro ?? undefined, backwards: c.backwards, tunes, piano: this.s.arrangement !== 'old-organ', F: l.cue.field * STEPS, freeze: l.cue.freeze, eleven: l.eleven, short: l.cue.short, square: l.cue.square, full: !!l.cue.full, hold: l.cue.hold, gap: l.cue.gap, moveTo: l.cue.moveTo, turn: l.cue.turn, ending: l.cue.ending, piet36: c.piet36, post: c.post, wrist: c.wrist, ebb45: c.ebb45, loop: c.loop, loopFrom: Math.floor(l.p0 / STEPS), seed: this.s.visit,
      state: ALL.map((v) => (l.cue.remade.includes(v) || (!l.cue.only && !l.cue.add.includes(v) && this.s.voices[v] === 'remade') ? 'remade' : true)) };
  }
  setEleven(mode) {
    const l = this.current; if (!l) return;
    l.eleven = mode || l.cue.eleven; this.compose(l); this.voicesChanged();
  }
  makeBedPart(kind, val, t0) {
    const { ctx, rig } = this, bus = rig.g(0), oscs = [];
    bus.connect(rig.dry); bus.connect(rig.wetIn); glide(bus.gain, 1, t0, 1.8);
    const hum = (type, f, q, a, wobble) => { // noise floors: a tram's motion, a cassette's hiss
      const n = ctx.createBufferSource(), b = rig.bq(type, f, q), ga = rig.g(a), o = ctx.createOscillator(), d = rig.g(a * wobble);
      n.buffer = rig.noise; n.loop = true; o.frequency.value = .23; o.connect(d).connect(ga.gain); n.connect(b).connect(ga).connect(bus); n.start(t0); o.start(t0); oscs.push(n, o);
    };
    if (kind === 'bed') {
      const lp = rig.bq('lowpass', 520, .5), held = rig.g(.026 * val);
      [[45, -3], [45, 4], [50, 2], [57, -2]].forEach(([mm, c], i) => {
        const o = ctx.createOscillator(); o.setPeriodicWave(rig.waves.organB); o.frequency.value = mtof(mm); o.detune.value = c;
        const a = rig.g([.35, .35, .3, .12][i]), p = ctx.createStereoPanner(); p.pan.value = [-.5, .5, 0, .2][i];
        o.connect(a).connect(p).connect(lp); o.start(t0); oscs.push(o);
      });
      lp.connect(held).connect(bus);
    } else if (kind === 'tram') {
      hum('lowpass', 130, .8, .2 * val, .35); hum('bandpass', 420, .7, .022 * val, .5);
    } else if (kind === 'rain') {
      /* Cold outdoor rain on cobbles and soft distant harbour air, decorrelated stereo. */
      for (const [pan, off, f1, f2] of [[-.55, .1, 1450, 3900], [.55, .9, 1720, 4400]]) {
        const n = ctx.createBufferSource(), b1 = rig.bq('bandpass', f1, .45), b2 = rig.bq('bandpass', f2, .8), g1 = rig.g(.013 * val), g2 = rig.g(.0045 * val), p = ctx.createStereoPanner();
        n.buffer = rig.noise; n.loop = true; p.pan.value = pan;
        n.connect(b1).connect(g1).connect(p); n.connect(b2).connect(g2).connect(p); p.connect(bus);
        n.start(t0, off); oscs.push(n);
      }
      hum('lowpass', 150, .7, .018 * val, .25);
    } else if (kind === 'people') {
      hum('lowpass', 900, .5, .0022 * val, .2); /* the air of a room with people in it */
    }
    return { bus, oscs, base: val, cur: val, t0 };
  }
  startBed(layer, old = null) {
    const parts = {}, now = this.ctx.currentTime, keepOld = old?.bed?.parts && old.end === Infinity && old.endSilenceAt == null;
    for (const k of ['bed', 'tram', 'rain', 'people']) {
      const want = layer.cue[k]; if (!want) continue;
      const prev = keepOld ? old.bed.parts[k] : null;
      if (prev && prev.t0 <= now + .02) {
        delete old.bed.parts[k]; parts[k] = prev;
        if (Math.abs(want - prev.cur) > 1e-4) { glide(prev.bus.gain, want / prev.base, Math.max(now + .01, prev.t0 + .01), .25); prev.cur = want; }
      } else parts[k] = this.makeBedPart(k, want, layer.t0);
    }
    layer.bed = { parts };
  }
  endLayer(layer, at, fade, cut = false) {
    const tau = Math.max(.02, fade / 6), now = this.ctx.currentTime;
    if (at + tau * 6 >= (layer.fadeUntil ?? Infinity)) return; /* already leaving sooner */
    layer.end = at;
    if (layer.activeWait) layer.activeWait = null;
    if (layer.waits) for (const w of layer.waits) if (w.end > at) w.end = at;
    if (layer.pre && !layer.pre.done) layer.pre.stop(cut ? now : at);
    for (const n of layer.notes) {
      if (!n.done && n.start != null && n.start >= (cut ? now : at - .005)) {
        if (cut && n.rec) n.rec.cancelled = true;
        n.stop(cut ? now : at);
      }
    }
    [...layer.gains, ...Object.values(layer.seats).flatMap(Object.values)].forEach(({ fade: f }) => glide(f.gain, 0, at, tau));
    if (layer.bed) for (const p of Object.values(layer.bed.parts)) glide(p.bus.gain, 0, at, tau);
    layer.reap = at + tau * 13; layer.fadeUntil = cut ? at : at + tau * 6;
  }
  silence(fade, useCut = false) {
    const t = this.ctx.currentTime + .01;
    for (const l of this.layers) this.endLayer(l, t, useCut && l.cue.cut ? l.cue.cut : fade, !!(useCut && l.cue.cut));
    if (this.current) this.position = Math.max(0, this.pulseAt(this.current, t));
    this.current = null;
  }
  timeAt(l, p) {
    if (l.stretches) {
      let shift = 0;
      for (const w of l.waits) if (p >= (w.resumeStep ?? w.step)) shift += (w.shift ?? w.dur);
      if (l.activeWait && p >= l.activeWait.step) return Infinity;
      return l.t0 + pieceSecAt(l.stretches, p) - pieceSecAt(l.stretches, l.p0) + shift;
    }
    if (l.waits) {
      let shift = 0;
      for (const w of l.waits) if (p >= (w.resumeStep ?? w.step)) shift += (w.shift ?? w.dur);
      if (l.activeWait && p >= l.activeWait.step) return Infinity;
      const base = l.tempoMap ? mapTime(l.tempoMap, p) - mapTime(l.tempoMap, l.p0) : (p - l.p0) * l.pd;
      return l.t0 + base + shift;
    }
    if (l.tempoMap) return l.t0 + mapTime(l.tempoMap, p) - mapTime(l.tempoMap, l.p0);
    return l.t0 + (p - l.p0) * l.pd;
  }
  pulseAt(l, t) {
    if (l.stretches) {
      const info = this.stretchClockInfo(l, t);
      return Math.min(l.holdAt, Math.max(l.p0, info.step));
    }
    if (l.waits) {
      let prior = 0;
      for (const w of l.waits) {
        if (t >= w.start && t < w.end) return Math.min(l.holdAt, Math.max(l.p0, w.step));
        if (t >= w.end) prior += (w.shift ?? w.dur);
      }
      if (l.activeWait && t >= l.activeWait.start) return Math.min(l.holdAt, Math.max(l.p0, l.activeWait.step));
      const el = Math.max(0, t - l.t0 - prior);
      const raw = l.tempoMap ? mapStep(l.tempoMap, el + mapTime(l.tempoMap, l.p0)) : l.p0 + el / l.pd;
      return Math.min(l.holdAt, Math.max(l.p0, raw));
    }
    if (l.tempoMap) return Math.min(l.holdAt, Math.max(l.p0, mapStep(l.tempoMap, Math.max(0, t - l.t0) + mapTime(l.tempoMap, l.p0))));
    return Math.min(l.holdAt, Math.max(l.p0, l.p0 + (t - l.t0) / l.pd));
  }
  heardTime(t) { return this.s.offline ? t * 1000 : this.toPerf(t); }
  stretchClockInfo(l, t) {
    const ss = l.stretches, last = ss[ss.length - 1], baseSec = pieceSecAt(ss, l.p0);
    // Check if t lies inside a completed or open wait interval
    let waitHit = null, priorWait = 0, priorShift = 0;
    for (const w of l.waits) {
      if (t >= w.start && t < w.end) { waitHit = w; break; }
      if (t >= w.end) { priorWait += w.dur; priorShift += (w.shift ?? w.dur); }
    }
    if (!waitHit && l.activeWait && t >= l.activeWait.start) waitHit = l.activeWait;
    if (waitHit) {
      const prevStep = Math.max(0, waitHit.step - STEPS), s = stretchForStep(ss, prevStep);
      const countIdx = Math.floor((prevStep - s.stepStart) / (s.unit * STEPS));
      const vElapsed = Math.max(0, t - waitHit.start), vPulseSec = waitHit.pd * STEPS;
      const vPulse = Math.floor(vElapsed / vPulseSec), nextVamp = waitHit.start + (vPulse + 1) * vPulseSec;
      const cStart = s.secStart + countIdx * s.countSec;
      return {
        step: waitHit.step, whole: Math.floor(waitHit.step / STEPS) * STEPS, phase: 0,
        stretch: s.id, stretchIndex: s.idx, count: countIdx + 1, of: s.counts, countPhase: 1,
        countSeconds: s.countSec, period: s.pulseSec, rate: s.rate,
        countHeardAt: this.heardTime(l.t0 + cStart - baseSec + priorShift),
        nextCountHeardAt: waitHit.end < Infinity ? this.heardTime(waitHit.end) : null,
        nextPulseAt: nextVamp, nextPulseHeardAt: this.heardTime(nextVamp),
        waiting: true, waitPending: false,
        waitHeardAt: this.heardTime(waitHit.start),
        resumeHeardAt: waitHit.end < Infinity ? this.heardTime(waitHit.end) : null,
        waitedSeconds: priorWait + vElapsed, vampPhase: (vElapsed % vPulseSec) / vPulseSec,
        field: waitHit.chord,
      };
    }
    const pieceSec = Math.max(0, t - l.t0 - priorShift) + baseSec;
    const waitPending = !!(l.activeWait && t < l.activeWait.start);
    if (pieceSec >= last.secEnd) {
      const cStart = last.secStart + (last.counts - 1) * last.countSec;
      return {
        step: l.stretchEnd, whole: l.stretchEnd, phase: 0,
        stretch: last.id, stretchIndex: last.idx, count: last.counts, of: last.counts, countPhase: 1,
        countSeconds: last.countSec, period: last.pulseSec, rate: last.rate,
        countHeardAt: this.heardTime(l.t0 + cStart - baseSec + priorShift),
        nextCountHeardAt: null,
        nextPulseAt: l.t0 + last.secEnd - baseSec + priorShift, nextPulseHeardAt: this.heardTime(l.t0 + last.secEnd - baseSec + priorShift),
        waiting: false, waitPending, waitHeardAt: waitPending ? this.heardTime(l.activeWait.start) : null,
        resumeHeardAt: null, waitedSeconds: priorWait, vampPhase: 0, field: 0,
      };
    }
    let s = ss[0]; for (const x of ss) if (pieceSec < x.secEnd) { s = x; break; }
    const localSec = pieceSec - s.secStart, rawEnd = s.steps * s.pd;
    const step = localSec >= rawEnd ? s.stepEnd - 1e-4 : s.stepStart + localSec / s.pd;
    const whole = Math.min(s.stepEnd - STEPS, Math.floor(step / STEPS) * STEPS);
    const countIdx = Math.min(s.counts - 1, Math.floor(localSec / s.countSec));
    const cStart = s.secStart + countIdx * s.countSec, cDur = countIdx === s.counts - 1 ? s.countSec + s.tail : s.countSec;
    const nextStep = t < l.t0 ? l.p0 : whole + STEPS;
    const nextT = this.timeAt(l, nextStep);
    const safeNext = Number.isFinite(nextT) ? nextT : (l.activeWait ? l.activeWait.start : t + s.pulseSec);
    return {
      step, whole, phase: clamp((step - whole) / STEPS),
      stretch: s.id, stretchIndex: s.idx, count: countIdx + 1, of: s.counts,
      countPhase: clamp((pieceSec - cStart) / cDur),
      countSeconds: s.countSec, period: s.pulseSec, rate: s.rate,
      countHeardAt: this.heardTime(l.t0 + cStart - baseSec + priorShift),
      nextCountHeardAt: waitPending && l.activeWait.step <= s.stepStart + (countIdx + 1) * s.unit * STEPS ? null : this.heardTime(l.t0 + cStart + cDur - baseSec + priorShift),
      nextPulseAt: safeNext, nextPulseHeardAt: this.heardTime(safeNext),
      waiting: false, waitPending, waitHeardAt: waitPending ? this.heardTime(l.activeWait.start) : null,
      resumeHeardAt: null, waitedSeconds: priorWait, vampPhase: 0,
      field: chordAtStretchStep(ss, whole),
    };
  }
  /** True when step is the first pulse of an Ebb breath (p % 9 === 0), where a hum starts. */
  isEbbBreathStart(l, step) {
    if (step % STEPS) return false;
    if (l.stretches) {
      if (step >= l.stretchEnd) return false;
      const s = stretchForStep(l.stretches, step);
      return s.id === 'ebb' && Math.floor((step - s.stepStart) / STEPS) % 9 === 0;
    }
    if (!l.cue.ebb45 || l.cue.ebb45 === 'hum' || step >= l.stopAt) return false;
    const pRaw = Math.floor(step / STEPS), o = l.score;
    const p = o.ebb45 === 'held' ? ((pRaw % 9) + 9) % 9 : o.loop > 0 ? ((o.loopFrom + (((pRaw - o.loopFrom) % o.loop) + o.loop) % o.loop) % 45 + 45) % 45 : ((pRaw % 45) + 45) % 45;
    return p % 9 === 0;
  }
  /** Hold the current stretch or pulse-waitable Ebb cue after finishing the count/pulse it is in. Returns heardAt (ms) of the hold, or null. */
  wait() {
    const l = this.current; if (!l || (!l.stretches && !l.waits) || l.finished) return null;
    if (l.activeWait) return this.heardTime(l.activeWait.start);
    const now = this.ctx.currentTime;
    let holdStep = null, holdTime = Infinity, stretchIdx = 0, stretchId = null, chord = 0, unit = 1, pd = l.pd, noVamp = true, minStep = Math.ceil(l.p0 / STEPS) * STEPS;
    if (l.stretches) {
      const bounds = [];
      for (const s of l.stretches) {
        for (let k = (s.idx === 0 ? 1 : 0); k < s.counts; k++) bounds.push(s.stepStart + k * s.unit * STEPS);
      }
      if (l.cue.ending) bounds.push(l.stretchEnd);
      for (const b of bounds) {
        const bt = this.timeAt(l, b);
        if (bt >= now + WAIT_MARGIN) { holdStep = b; holdTime = bt; break; }
      }
      if (holdStep == null) return null;
      const prevStep = Math.max(0, holdStep - STEPS), s = stretchForStep(l.stretches, prevStep);
      stretchIdx = s.idx; stretchId = s.id; chord = chordAtStretchStep(l.stretches, prevStep); unit = s.unit; pd = s.pd; noVamp = !!s.noVamp; minStep = s.stepStart;
    } else {
      let k = Math.max(minStep, Math.ceil(this.pulseAt(l, now + WAIT_MARGIN) / STEPS) * STEPS);
      while (k < l.stopAt && this.timeAt(l, k) < now + WAIT_MARGIN) k += STEPS;
      if (k >= l.stopAt) return null;
      holdStep = k; holdTime = this.timeAt(l, holdStep);
      pd = l.tempoMap ? mapPd(l.tempoMap, Math.max(l.p0, holdStep - STEPS)) : l.pd;
      noVamp = true;
    }
    // At the start of an Ebb breath, catch a not-yet-started or just-started breath-out pulse so a late release never plays the hum twice.
    if (noVamp && (l.cue.ebb45 || stretchId === 'ebb') && holdStep - STEPS >= minStep) {
      const bs = holdStep - STEPS;
      if (this.isEbbBreathStart(l, bs)) {
        const bt = this.timeAt(l, bs);
        if (bt >= now + .004 || (now >= bt && now - bt < Math.min(.1, pd * STEPS * .25))) { holdStep = bs; holdTime = bt; }
      }
    }
    // Cancel any already-scheduled future piece notes >= holdStep, and cleanly release any crossing note at holdTime
    const faded = [];
    for (const n of l.notes) {
      if (n.done || n.vamp || n.pieceStep == null) continue;
      if (n.pieceStep >= holdStep) {
        if (n.rec) n.rec.cancelled = true;
        n.stop(now);
      } else if (noVamp ? (n.noteEnd ?? n.end) > holdTime + .05 : n.end > holdTime + .05) {
        n.fadeAt?.(holdTime, noVamp ? (l.cue.piet36 ? .075 : .14) : .03);
        faded.push(n);
      }
    }
    if (l.next > holdStep) l.next = holdStep;
    for (const sub of this.subs) { const at = sub.at.get(l); if (at != null && at > holdStep) sub.at.set(l, holdStep); }
    l.activeWait = { step: holdStep, start: holdTime, end: Infinity, stretchIdx, stretchId, chord, unit, pd, noVamp, vampNext: 0, faded };
    this.tick();
    return this.heardTime(holdTime);
  }
  /** Resume a waiting stretch or pulse-waitable Ebb cue at the next count (default), pulse, or immediately (noVamp). For noVamp waits, optional `at` names the 0-based pulse within the Ebb cue or stretch to resume from (never past the held step). Returns heardAt (ms), or null. */
  go({ by = 'count', at } = {}) {
    const l = this.current; if (!l || (!l.stretches && !l.waits) || !l.activeWait) return null;
    const w = l.activeWait, now = this.ctx.currentTime;
    if (now < w.start - (w.noVamp ? .012 : WAIT_MARGIN)) {
      for (const n of l.notes) if (!n.done && n.vamp) { if (n.rec) n.rec.cancelled = true; n.stop(now); }
      if (w.faded) for (const n of w.faded) n.unfade?.(w.start);
      l.activeWait = null;
      this.tick();
      return this.heardTime(w.start);
    }
    let resumeTime, resumeStep = w.step, backSec = 0;
    if (w.noVamp) {
      resumeTime = Math.max(now + GO_MARGIN, w.start);
      if (at != null && Number.isFinite(+at)) {
        const base = l.stretches ? stretchForStep(l.stretches, Math.max(0, w.step - STEPS)).stepStart : l.p0;
        const want = base + Math.max(0, Math.floor(+at)) * STEPS;
        resumeStep = clamp(want, base, w.step);
        if (resumeStep < w.step) {
          const pure = (p) => (l.stretches ? pieceSecAt(l.stretches, p) - pieceSecAt(l.stretches, l.p0) : l.tempoMap ? mapTime(l.tempoMap, p) - mapTime(l.tempoMap, l.p0) : (p - l.p0) * l.pd);
          backSec = pure(w.step) - pure(resumeStep);
          for (const n of l.notes) if (!n.done && !n.vamp && n.pieceStep != null && n.pieceStep >= resumeStep) n.fadeAt?.(Math.min(now, Math.max(0, resumeTime - .02)), .025);
          if (l.next > resumeStep) l.next = resumeStep;
          for (const sub of this.subs) { const sa = sub.at.get(l); if (sa != null && sa > resumeStep) sub.at.set(l, resumeStep); }
        }
      }
    } else {
      const gridSec = by === 'pulse' ? w.pd * STEPS : w.pd * STEPS * w.unit;
      const k = Math.max(1, Math.ceil((Math.max(now + GO_MARGIN, w.start) - w.start) / gridSec));
      resumeTime = w.start + k * gridSec;
      for (const n of l.notes) {
        if (n.done || !n.vamp) continue;
        if (n.start >= resumeTime - .005) { if (n.rec) n.rec.cancelled = true; n.stop(now); }
        else if (n.end > resumeTime + .04) n.fadeAt?.(resumeTime, .025);
      }
    }
    w.end = resumeTime; w.dur = resumeTime - w.start; w.resumeStep = resumeStep; w.shift = w.dur + backSec; w.resumed = false; w.faded = null;
    w.returnEnd = l.stretches ? (resumeStep < l.stretchEnd ? resumeStep + stretchForStep(l.stretches, resumeStep).unit * STEPS : l.stopAt) : resumeStep + STEPS;
    l.waits.push(w); l.activeWait = null;
    this.tick();
    return this.heardTime(resumeTime);
  }
  /** Take up again, softly, any sustained notes that would still be sounding at step after a wait ends. */
  resumeTies(l, step, resumeTime, now) {
    if (step <= l.p0) return;
    const isStruck = (e, inst) => e.ring || inst === 'band-marimba' || inst === 'band-ebbmarimba' || inst === 'marimba' || inst === 'piano' || inst === 'band-cello' || inst === 'band-bare-foot' || inst === 'band-rope' || inst === 'bare-foot' || inst === 'rope';
    if (l.stretches) {
      if (step >= l.stretchEnd) return;
      const tH = pieceSecAt(l.stretches, step), sH = stretchForStep(l.stretches, step);
      const startQ = Math.max(Math.ceil(l.p0 / STEPS) * STEPS, Math.floor((step - 64) / STEPS) * STEPS);
      for (let Q = startQ; Q < step; Q += STEPS) {
        const sQ = stretchForStep(l.stretches, Q), tQ = pieceSecAt(l.stretches, Q);
        const list = writtenStretch(l, 0, Q);
        list.forEach((e, k) => {
          const inst = l.cue.play[0] || e.inst || INST[0];
          if (isStruck(e, inst)) return;
          const startSec = tQ + ((e.late || 0) + (e.after || 0)) * sQ.pd;
          const origDur = e.sec ?? e.d * sQ.pd, rem = startSec + origDur - tH;
          if (rem <= .08) return;
          this.note(l, 0, { ...e, late: 0, after: 0, start: false, free: true, sec: rem, full: origDur, offset: Math.max(0, tH - startSec), tie: true, pd: sQ.pd },
            step, k + 100 + (step - Q), resumeTime, now, { pieceStep: step, stretch: sH.id, tie: true, origStep: Q, origK: k });
        });
      }
      return;
    }
    if ((!l.cue.ebb45 && !l.cue.piet36) || step >= l.stopAt) return;
    const pureSec = (p) => (l.tempoMap ? mapTime(l.tempoMap, p) - mapTime(l.tempoMap, l.p0) : (p - l.p0) * l.pd);
    const tH = pureSec(step), startQ = Math.max(Math.ceil(l.p0 / STEPS) * STEPS, Math.floor((step - 16) / STEPS) * STEPS);
    for (let Q = startQ; Q < step; Q += STEPS) {
      const tQ = pureSec(Q), pdQ = l.tempoMap ? mapPd(l.tempoMap, Q) : l.pd;
      const list = l.cue.piet36 ? writtenMooringPiet(Q, l.score) : writtenEbbV(Q, l.score);
      list.forEach((e, k) => {
        const inst = l.cue.play[0] || e.inst || INST[0];
        if (isStruck(e, inst) || (l.cue.piet36 && inst === 'pedal')) return;
        const origDur = e.sec ?? (l.tempoMap ? pureSec(Q + e.d) - tQ : e.d * pdQ), rem = tQ + origDur - tH;
        if (rem <= .08) return;
        this.note(l, 0, { ...e, late: 0, after: 0, start: false, free: true, sec: rem, full: origDur, offset: Math.max(0, tH - tQ), tie: true, pd: pdQ },
          step, k + 100 + (step - Q), resumeTime, now, { pieceStep: step, tie: true, origStep: Q, origK: k });
      });
    }
  }
  tickVamp(l, now, until) {
    const list = l.activeWait ? [...l.waits, l.activeWait] : l.waits;
    for (const w of list) {
      if (w.noVamp || w.end <= now) continue;
      const pulseSec = w.pd * STEPS;
      while (true) {
        const vt = w.start + w.vampNext * pulseSec;
        if (vt >= until || vt >= w.end - .002) break;
        const vp = w.vampNext++;
        if (!l.joined[0]) { l.joined[0] = true; this.open(l, 0, this.levelFor(l, 0), Math.max(now, vt - .03), .012); }
        const notes = writtenVamp(w, vp, l.score);
        notes.forEach((e, k) => this.note(l, 0, e, w.step + vp * STEPS, k, vt, now, { vamp: true, stretch: w.stretchId }));
      }
    }
  }

  /** Context time of the sound leaving the speakers at a given performance.now(), and back. */
  heard() {
    const { ctx } = this, perf = performance.now(), guess = { c: ctx.currentTime - (ctx.outputLatency || ctx.baseLatency || 0), p: perf };
    const s = ctx.getOutputTimestamp?.(); if (!s?.performanceTime || !s.contextTime) return guess;
    return Math.abs(s.contextTime + (perf - s.performanceTime) / 1000 - guess.c) < .25 ? { c: s.contextTime, p: s.performanceTime } : guess;
  }
  toAudio(perf) { const h = this.heard(); return h.c + (perf - h.p) / 1000; }
  toPerf(t) { const h = this.heard(); return h.p + (t - h.c) * 1000; }
  leanFor(l) { return l && !l.cue.length && !l.stretches ? this.leanMs : 0; }

  /** What a counting hand, a drawn count or a painted figure needs to know about step P of a layer. */
  describe(l, P) {
    const pulse = P / STEPS, since = (P - l.p0) / STEPS, solo = l.on[SOLO] && !l.cue.short && pulse < SOLO_PULSES ? soloAt(pulse) : null, accents = [];
    const inHole = this.holesFor(l).some(([a, b]) => P % STILL_SPAN >= a && P % STILL_SPAN < b);
    if (!inHole && !l.cue.flat && !l.stretches) for (let v = 0; v < PARTS; v++) if (l.on[v] && l.joined[v] && v !== 5 && writtenAt(v, P, l.score).some((e) => e.start)) accents.push(v < 7 ? VOICES[v].id : Object.keys(PART_NAMES).find((k) => PART_NAMES[k] === v));
    const field = l.stretches ? chordAtStretchStep(l.stretches, P) : fieldAt(P, l.score);
    return { cue: l.id, pulse, sinceCue: since, placeInFive: pulse % 5 + 1, fives: Math.floor(since / 5), solo, accents, inStillness: inHole, field,
      counts: VOICES.map((_, v) => this.countOf(l, v, P)) };
  }
  countOf(l, v, P) {
    const L = v === 1 && l?.cue.square ? 24 : CYCLE[v], Q = L ? cycleAt(v, P + (l?.cue.shift?.[v] || 0), L, l?.score || {}) : 0, unit = v === 0 ? 4 : STEPS; if (!L) return { count: null, of: null, begins: false, phrase: null };
    const split = v === 0 && (l?.eleven === '7+4' || l?.score.state[0] === 'remade') ? [7, 4] : v === 1 && l?.cue.square ? [3, 3, 3, 3] : PHRASES[v];
    return { count: Math.floor(Q % L / unit) + 1, of: L / unit, begins: Q % unit === 0, phrase: inPhrases(Q, split, unit) };
  }
  emit(now) {
    for (const s of this.subs) for (const l of this.layers) {
      let P = s.at.get(l) ?? Math.ceil(l.p0 / STEPS) * STEPS;
      const until = Math.min(now + s.ahead, l.end), lim = Math.min(l.holdAt, l.stretches ? l.stretchEnd : l.stopAt);
      for (; P < lim && this.timeAt(l, P) < until; P += STEPS) {
        const grid = this.timeAt(l, P), time = grid + this.leanFor(l) / 1000; if (grid < now - .25) continue;
        const heardAt = this.s.offline ? time * 1000 : this.toPerf(time), d = this.describe(l, P);
        const pd = l.stretches ? stretchForStep(l.stretches, P).pd : l.tempoMap ? mapPd(l.tempoMap, P) : l.pd;
        for (const c of d.counts) if (c.phrase) c.phrase.endHeardAt = heardAt + c.phrase.stepsToEnd * pd * 1000;
        let extra = null;
        if (l.stretches) {
          const st = stretchForStep(l.stretches, P), lp = (P - st.stepStart) / STEPS, cIdx = Math.floor(lp / st.unit);
          const cDur = cIdx === st.counts - 1 ? st.countSec + st.tail : st.countSec;
          const remSec = st.secEnd - (st.secStart + lp * st.pulseSec);
          extra = { stretch: st.id, stretchIndex: st.idx, stretchCount: cIdx + 1, stretchOf: st.counts, stretchBegins: lp % st.unit === 0,
            countSeconds: st.countSec, unit: st.unit, rate: st.rate, period: st.pulseSec, waiting: false,
            nextCountHeardAt: heardAt + (lp % st.unit === 0 ? cDur : (st.unit - lp % st.unit) * st.pulseSec + (cIdx === st.counts - 1 ? st.tail : 0)) * 1000,
            stretchEndHeardAt: heardAt + remSec * 1000 };
        }
        try { s.fn({ ...d, ...extra, step: P, stepMs: pd * 1000, time, gridTime: grid, heardAt }); } catch (e) { console.error('[score] onPulse listener', e); }
      }
      s.at.set(l, P);
    }
  }
  /** How many counts were held between a press and a release. See measure() in the API. */
  measure(down, up, unit, grace) {
    const l = this.current; if (!l) return null;
    const lean = this.leanFor(l) / 1000, u = unit * STEPS, at = (perf) => (this.toAudio(perf) - lean - l.t0) / l.pd + l.p0;
    const first = Math.max(Math.ceil(l.p0 / u), Math.ceil(at(down) / u - grace)), startsAt = this.toPerf(this.timeAt(l, first * u) + lean), held = up == null ? null : at(up) / u - first;
    return { startPulse: first * unit, startHeardAt: startsAt, counts: held == null ? null : Math.max(0, Math.round(held)), exact: held };
  }
  /** The player has counted. Judged by evenness; the band leans toward them. */
  lead(perf) {
    const l = this.current; if (!l) return null;
    const t = this.toAudio(perf), P = (t - l.t0) / l.pd + l.p0, mean = this.taps.length ? this.taps.reduce((a, b) => a + b.off, 0) / this.taps.length : 0;
    // nearest pulse to where this player has been putting them, so a steady lateness never flips over
    const pulse = Math.round((P - mean / 1000 / l.pd) / STEPS), off = (t - this.timeAt(l, pulse * STEPS)) * 1000;
    this.taps = [...this.taps.filter((x) => t - x.t < 9), { t, off, pulse }].slice(-8);
    const m = this.taps.reduce((a, b) => a + b.off, 0) / this.taps.length, sd = Math.sqrt(this.taps.reduce((a, b) => a + (b.off - m) ** 2, 0) / this.taps.length);
    if (this.taps.length >= 2 && !l.cue.length) this.leanTo = clamp(m * .5, -70, 70);
    return { pulse, offset: off, habit: m, spread: sd, steadiness: this.taps.length < 3 ? null : 1 - clamp((sd - 15) / 125), lean: this.leanFor(l) };
  }
  pause() {
    let t = this.ctx.currentTime; const l = this.current; this.stopPhone(t, .005, true); this.stopQuay(t, .005, true);
    for (const x of this.layers) { x.holdAt = Math.min(x.holdAt, Math.ceil(Math.max(x.next, this.pulseAt(x, t)) / 10) * 10); }
    if (l) t = this.timeAt(l, l.holdAt); glide(this.rig.gate.gain, 0, t + .7, .12); return t + 1.5; /* the round finishes, then the room */
  }
  playPhone(n) {
    this.stopPhone(n.t);
    const p = this.rig.playPhone(n); this.phones.add(p);
    for (const x of this.phones) if (x.done) this.phones.delete(x);
    return p;
  }
  stopPhone(at = this.ctx.currentTime, tau = .006, muteRoom = false) {
    for (const p of this.phones) p.stop(at, tau);
    this.phones.clear();
    if (muteRoom && this.rig.phoneOut) glide(this.rig.phoneOut.bus.gain, 0, Math.max(this.ctx.currentTime, at || 0), tau);
  }
  playQuay(kind, n) {
    const q = this.rig.playQuay(kind, n); q.kind = kind; this.quays.add(q);
    for (const x of this.quays) if (x.done) this.quays.delete(x);
    return q;
  }
  stopQuay(at = this.ctx.currentTime, tau = .008, muteBus = false, kind = null) {
    for (const q of this.quays) if (!kind || q.kind === kind) { q.stop(at, tau); this.quays.delete(q); }
    if (muteBus) for (const [k, d] of Object.entries(this.rig.quayOut)) if (!kind || k === kind) glide(d.bus.gain, 0, Math.max(this.ctx.currentTime, at || 0), tau);
  }
  unpause() {
    const now = this.ctx.currentTime;
    for (const x of this.layers) { if (x.holdAt === Infinity) continue; if (now > this.timeAt(x, x.holdAt) - .1) { const P = x.holdAt; x.t0 = now + .15; x.p0 = P; x.next = P; } x.holdAt = Infinity; }
    glide(this.rig.gate.gain, 1, now + .02, .1);
  }

  voicesChanged() {
    this.reindex(); const t = this.ctx.currentTime;
    for (const l of this.layers) {
      const on = this.pick(l.cue, l.eleven, l.next), was = l.on; l.on = on; this.compose(l); l.on = was;
      on.forEach((x, v) => {
        if (!x && l.on[v]) { l.joined[v] = false; this.open(l, v, 0, t + .01, .55); }
      });
      l.on = on;
      on.forEach((x, v) => { if (x && l.joined[v]) this.open(l, v, this.levelFor(l, v), t + .01, .5); });
    }
  }

  tick() {
    const now = this.ctx.currentTime, dt = Math.max(0, now - this.lastTick); this.lastTick = now;
    this.m += (this.s.memory - this.m) * (1 - Math.exp(-dt / this.s.memoryTau));
    if (Math.abs(this.s.memory - this.m) < .002) this.m = this.s.memory;
    this.applyTone(now + .01, .25);
    const last = this.taps[this.taps.length - 1]; if (last && now - last.t > 2.4) { this.taps = []; this.leanTo = 0; } // nobody counting: come home
    this.leanMs += (this.leanTo - this.leanMs) * (1 - Math.exp(-dt / .9)); if (!this.leanTo && Math.abs(this.leanMs) < .3) this.leanMs = 0;
    for (const l of this.layers) {
      const horizon = l.stretches || l.waits ? (this.s.offline ? .25 : .22) : (last && this.horizon === HORIZON ? .3 : this.horizon);
      const until = now + horizon; // answer sooner while somebody is leading or in a waitable stretch cue
      if (l.stretches) this.tickVamp(l, now, until);
      while (l.next < l.holdAt && this.timeAt(l, l.next) < until) {
        // an outgoing layer keeps its pulse until its fade is essentially done
        if (l.end !== Infinity && this.timeAt(l, l.next) >= l.fadeUntil) break;
        if (l.next >= l.stopAt) { // the cue has run its written length
          if (!l.finished) {
            l.finished = true;
            const endAt = this.timeAt(l, l.next);
            if (l.cue.close && l.cue.ebb45 === 'loop') {
              const lastP = Math.floor((l.next - STEPS) / STEPS), pMod = l.score.loop > 0 ? ((l.score.loopFrom + (((lastP - l.score.loopFrom) % l.score.loop) + l.score.loop) % l.score.loop) % 45 + 45) % 45 : ((lastP % 45) + 45) % 45;
              if (pMod !== 44) {
                const roots = [45, 53, 50, 43, 45], m = roots[Math.floor(pMod / 9) % 5];
                const ev = { inst: 'band-ebbmarimba', seat: 'band-ebbmarimba', d: STEPS, midi: m, vel: .72 * .45, keep: 2, w: 1, start: false, gain: 1, free: true, ring: true, ending: true };
                const list = l.score.band ? [ev] : bandToPiano([ev]);
                list.forEach((e, k) => this.note(l, 0, e, l.next, k, endAt, now, l.waits ? { pieceStep: l.next } : null));
              }
            }
            if (this.current === l) this.onEnd?.(l.id, endAt);
            if (l.cue.ending) {
              const shortEnd = l.cue.ending === 'mooring-noor' || l.cue.ending === 'mooring-piet' || l.cue.ending === 'ebb';
              l.endSilenceAt = endAt + (shortEnd ? 2.6 : 3.8);
              if (l.bed) for (const p of Object.values(l.bed.parts)) glide(p.bus.gain, 0, l.endSilenceAt, shortEnd ? .35 : .55);
            }
          }
          if (!l.cue.ending) this.people(l, l.next, this.timeAt(l, l.next), now);
          l.next++; continue; // the players have stopped; the room stays on unless the cue ends in silence
        }
        if (l.waits) for (const w of l.waits) if (!w.resumed && (w.resumeStep ?? w.step) === l.next) { w.resumed = true; const rs = w.resumeStep ?? w.step; this.resumeTies(l, rs, this.timeAt(l, rs), now); }
        this.pulse(l, l.next++, now);
      }
      for (const n of l.notes) if (n.done) l.notes.delete(n);
      if (now > (l.reap ?? Infinity)) {
        l.notes.forEach((n) => n.stop(now + .02));
        if (l.bed) for (const p of Object.values(l.bed.parts)) { p.oscs.forEach((o) => o.stop(now + .02)); p.bus.disconnect(); }
        l.dead = true; const old = l;
        [...old.gains, ...Object.values(old.seats).flatMap(Object.values)].forEach(({ gate, fade }) => { gate.gain.cancelScheduledValues(now); fade.disconnect(); });
      }
    }
    if (this.layers.some((l) => l.dead)) this.layers = this.layers.filter((l) => !l.dead);
    this.emit(now);
    if (this.current) this.position = this.pulseAt(this.current, now);
    for (const r of this.recent) while (r.length > 48 || (r.length && r[0].t1 < now - 3)) r.shift();
  }

  pulse(l, P, now) {
    const t = this.timeAt(l, P), sp = P % STILL_SPAN, holes = this.holesFor(l);
    const quietBreath = l.stretches && (() => {
      if (P >= l.stretchEnd) return true;
      const st = stretchForStep(l.stretches, P), lp = Math.floor((P - st.stepStart) / STEPS);
      return (st.plan === 'herring' && lp % 13 === 12) || (st.plan === 'rise' && lp === 14) || (st.plan === 'mooring-noor' && lp === 14);
    })() || (!l.stretches && l.cue.ending === 'herring' && Math.floor(P / STEPS) % 13 === 12) || (!l.stretches && l.score.plan === 2 && (Math.floor(P / STEPS) % 48) === 14);
    if (!quietBreath) this.people(l, P, t, now);
    if (l.cue.rotate && P > l.p0 && P % (l.cue.rotate * STEPS) === 0) this.voicesChanged(); // one player puts the instrument down, another picks one up
    for (const [a, b] of holes) if (sp >= a && sp < b) return;
    const stretchId = l.stretches ? (P >= l.stretchEnd ? l.stretches[l.stretches.length - 1].id : stretchForStep(l.stretches, P).id) : null;
    for (let v = 0; v < PARTS; v++) {
      const c = l.cue, n = P - l.p0; if (!l.on[v] || (c.enter && n < (c.enter[v] || 0) * STEPS) || (c.leave && n >= (c.leave[v] ?? Infinity) * STEPS)) continue;
      if (c.rest && n >= 100 && !l.score.tunes.includes(v) && resting(v, P, c.rest, this.s.visit)) continue;
      const list = l.stretches ? writtenStretch(l, v, P) : writtenAt(v, P + (c.shift?.[v] || 0), l.score);
      if (!l.joined[v]) {
        // a voice comes in when its own count comes round
        if (!l.fresh && !list.some((e) => e.start)) continue;
        l.joined[v] = true;
        this.open(l, v, this.levelFor(l, v), Math.max(now, t - .03), .012);
        l.gains.forEach((g, i) => { if (i !== v && l.joined[i]) this.open(l, i, this.levelFor(l, i), Math.max(now, t), .6); });
      }
      list.forEach((e, k) => this.note(l, v, e, P, k, t, now, l.stretches ? { pieceStep: P, stretch: stretchId } : l.waits ? { pieceStep: P } : null));
    }
    l.fresh = false;
  }

  /** Chairs, pedals, a page. Heard in the stillnesses as well: a silence has people in it. */
  people(l, P, t, now) {
    const { cue } = l; if (!cue.people || P % 5 || this.h(P, 77, 1) > .05 * cue.people) return;
    const x = this.h(P, 77, 2), kind = x < .5 ? 'thump' : x < .8 ? 'chair' : 'page', v = Math.floor(this.h(P, 77, 3) * 7);
    const at = t + .1 * this.h(P, 77, 4); if (at < now + .01) return;
    const pn = this.rig.play(kind, l.gains[FEET].fade, { t: at, dur: .25, midi: 40 + v, vel: .5 + .5 * this.h(P, 77, 5), gain: cue.level, m: 0, bright: cue.bright, det: 0, detEnd: 0, seed: this.h(P, 77, 6) });
    if (l.stretches || l.waits) pn.pieceStep = P;
    l.notes.add(pn);
  }

  note(l, v, e, P, k, t, now, meta = null) {
    const returnFull = !!((l.stretches || l.waits) && !meta?.vamp && l.waits.some((w) => P >= (w.resumeStep ?? w.step) && P < w.returnEnd));
    const { cue } = l, pd = e.pd || (l.stretches ? stretchForStep(l.stretches, P).pd : l.tempoMap ? mapPd(l.tempoMap, P) : l.pd), m = returnFull ? 0 : this.memoryFor(l), long = e.d >= 8, handed = cue.play[v], inst = handed || e.inst || INST[v];
    if (e.optional && !this.rig.takes[inst]?.length) return;
    if (handed && (e.inst === 'inbreath' || (e.inst === 'pedal' && handed !== 'fingertip'))) return;
    if (e.late || e.after) t += ((e.late || 0) + (e.after || 0)) * pd;
    const hP = meta?.origStep ?? P, hK = meta?.origK ?? k;
    const r1 = this.h(hP, v, 1 + hK * 16), r2 = this.h(hP, v, 2), r3 = this.h(hP, v, 3);
    // thinning for quiet cues: structural notes stay; which others speak changes each round
    if (!long && e.w < 1 && e.w * .75 + r3 * .25 < (1 - cue.density) * .95) return;
    // forgetting wears the piece down to its ground: first the notes between, then the figure, then the tune's
    // passing notes. The low notes and the first and last note of each phrase stay, so that the count can always be found
    if (m > 0 && m + (r1 - .5) * .16 > (e.keep ?? .3 + .5 * e.w)) return;
    const c = hP / 2, wander = Math.sin(c * (.071 + v * .0113) + v * 2.1) * .65 + Math.sin(c * (.173 + v * .017) + v * 4.4) * .35;
    const shift = e.tie || e.exact ? 0 : m ** 1.5 * pd * (e.start || e.keep > 1 ? .12 : .4) * (wander + (r2 - .5) * .7); // unsure hands hesitate; they do not lose the pulse
    // and before any of that, people (see PLAYERS)
    const who = PLAYERS[v], H = cue.human * 1.6, F = l.score.F, own = !e.inst || v === 0, leap = !e.tie && !e.exact && own && this.lastMidi[v] ? e.midi - this.lastMidi[v] : 0;
    const [ms, bent] = e.tie || e.exact ? [0, 0] : habit(v, P, F, e.midi, leap, this.ruth, e.inst); if (!e.tie && !e.exact && own && e.inst !== 'pedal') this.lastMidi[v] = e.midi;
    const late = e.tie || e.exact ? 0 : ms + together(P, F) + who.hand * (1 + .8 * (P % F) / F) * this.bell(P, v, 20 + k); if (!e.tie && !e.exact && v === 0 && !e.inst) this.ruth = late;
    const body = e.tie || e.exact ? 0 : (H * late + this.leanFor(l)) / 1000;
    const baseDur = l.tempoMap ? Math.max(pd * .5, l.waits && (l.cue.ebb45 || l.waits.length) ? mapTime(l.tempoMap, P + e.d) - mapTime(l.tempoMap, P) : this.timeAt(l, P + e.d) - t) : e.d * pd;
    let at = t + shift + body, dur = e.sec ?? baseDur * (long ? 1 : cue.sustain * (e.d === 1 ? .94 : .97)) * (1 + .05 * H * this.bell(P, v, 30));
    if (e.ring && inst === 'marimba') dur = .45; else if (inst.startsWith('band-') && e.sec == null) dur = baseDur; else if (['marimba', 'foot', 'knuckle', 'fingertip', 'kick', 'rail'].includes(inst)) dur = .2;
    if (!long && cue.sustain > 1 && e.sec == null) dur = Math.min(dur, baseDur + 2.2);
    // no written note may ring across a change of harmony, or into a stillness
    let wall = Math.min(e.free ? Infinity : placeAt(P + (cue.shift?.[v] || 0), l.score).b - (cue.shift?.[v] || 0), e.ending ? Infinity : l.stopAt);
    const base = P - (P % STILL_SPAN);
    for (const [a] of this.holesFor(l)) for (const w of [base + a, base + a + STILL_SPAN]) if (w > P && w < wall) wall = w;
    if (wall < Infinity) { const wallSec = l.tempoMap ? (l.waits && (l.cue.ebb45 || l.waits.length) ? mapTime(l.tempoMap, wall) - mapTime(l.tempoMap, P) : this.timeAt(l, wall) - t) : (wall - P) * pd; dur = Math.min(dur, Math.max(pd * .5, wallSec - .02 - Math.max(0, body))); }
    if (at < now + .004) { // woke late: a long tone may still enter, a short one is simply missed
      if (!long || at + dur - now < .8) { if (now - at > .03) return; }
      dur -= Math.max(0, now + .004 - at); at = now + .004;
    }
    // drifting out of tune
    const pitch = Math.sin(c * (.047 + v * .009) + v * 1.3) * 9 + (this.h(hP, v, 4) - .5) * 8;
    const det = pitch * m ** 1.5 + H * (who.tune + bent), detEnd = det + (this.h(hP, v, 5) - .62) * 8 * m ** 1.7;
    const midi = e.midi + 12 * (cue.octave[v] || 0);
    // weight: a figure fades a little as it turns to wallpaper and is played afresh when something changes; arms tire
    const half = (hP % (F / 2)) / (F / 2), arms = v === 5 ? 1 - .14 * (hP % 80) / 80 : 1;
    const vel = e.exact ? e.vel : (cue.flat ? .72 : e.vel) * arms * Math.max(.35, 1 + H * (.05 - .1 * half + who.touch * .6 * this.bell(hP, v, 32 + hK))) * (1 - .3 * m * this.h(hP, v, 7));
    const note = this.rig.play(inst, (!handed && l.seats[v]?.[e.seat] || l.gains[v]).gate, { take: e.take, full: e.full ?? e.sec ?? baseDur, offset: e.offset || 0, tie: !!e.tie, t: at, dur, midi, vel, gain: e.gain ?? 1, level: e.level, m, bright: cue.bright, det, detEnd, seed: this.h(hP, v, 8) });
    note.noteEnd = at + dur;
    if (meta) { if (meta.pieceStep != null) note.pieceStep = meta.pieceStep; if (meta.vamp) note.vamp = true; }
    l.notes.add(note);
    if (e.start && !handed && cue.people && P !== l.p0 && (v === 1 || v === 2 || v === 3)) { // the breath, or the bow, before the note
      const lead = v === 3 ? .09 : .3 + .08 * this.h(P, v, 40), from = at - lead;
      if (from > now + .01 && this.h(P, v, 41) < .75) l.notes.add(this.rig.play(v === 3 ? 'bow' : 'gasp', l.gains[v].gate, { t: from, dur: lead - .05, midi: v === 1 ? 86 : 78, vel: cue.people * (.5 + .5 * this.h(P, v, 42)), gain: 1, m: 0, bright: 1, det: 0, detEnd: 0, seed: this.h(P, v, 43) }));
    }
    const rec = { voice: v, midi, t0: at, t1: at + dur, grid: t, cents: det, step: P, pulse: P / STEPS, inst, start: e.start, cue: l.id, m, vel, tune: !!e.tune, seat: e.seat || undefined };
    if (meta) { if (meta.stretch) rec.stretch = meta.stretch; if (meta.vamp) rec.vamp = true; if (meta.tie) rec.tie = true; }
    if (meta || l.cue.cut) note.rec = rec;
    if (v < 7) this.recent[v].push(rec); this.onNote?.(rec);
  }
  dispose() { this.stopPhone(0); this.stopQuay(0); this.layers.forEach((l) => l.notes.forEach((n) => n.stop(0))); this.rig.dispose(); }
}

// ───────────────────────────── public API ─────────────────────────────

/**
 * options
 *   volume 0..1 (.8)       voices array (all true)     memory 0..1 (0)
 *   muted (false)          cues { id: cue }            pauseWhenHidden (true)
 *   memorySeconds (1.2)    time constant of setMemory
 *   visit                  a number; the playing differs from visit to visit (random by default)
 *   recordings             { slot: … } as for loadRecordings, decoded at once, before the first key press
 *   arrangement            'band' (what the game plays: the outside musician's second sketch in its own sounds), 'piano' (the same notes, the piano on the tune), or the two before them, 'old-piano' and 'old-organ' (FIELDS and TUNE)
 *   onEnd(cueId)           a cue with a written length has finished (inward-solo, inward-wing); the room stays on
 *   onNote(note)           called as each note is scheduled (ahead of sounding)
 *   warn(message)          defaults to console.warn, used once per unknown cue id
 */
export function createScore(options = {}) { return makeScore(options, null); }

function makeScore(options, offlineCtx) {
  const arrangement = ['piano', 'old-piano', 'old-organ'].includes(options.arrangement) ? options.arrangement : 'band';
  const cues = {}; for (const [k, c] of Object.entries(DEFAULT_CUES)) cues[k] = { ...c };
  const s = {
    volume: clamp(options.volume ?? .8), muted: !!options.muted, voices: VOICES.map(() => true),
    memory: clamp(options.memory ?? 0), memoryTau: Math.max(.01, options.memorySeconds ?? 1.2), focus: null, eleven: null, tape: null, paused: false, offline: !!offlineCtx, arrangement, g: arrangement === 'band' || arrangement === 'piano', band: arrangement === 'band', visit: Math.floor(options.visit ?? (offlineCtx ? 1 : Math.random() * 1e5)), cues, position: 0,
  };
  const warned = new Set(), warn = options.warn || ((m) => console.warn(m));
  let ctx = offlineCtx, eng = null, timer = null, wanted = null, disposed = false, unlocking = null, visToken = 0, ended = null, loading = null, pauseToken = 0;
  const early = new Set();

  const normVoices = (a) => VOICES.map((_, i) => (a?.[i] === 'still' || a?.[i] === 'remade' ? a[i] : !!a?.[i]));
  if (options.voices) s.voices = normVoices(options.voices);

  function defineCue(id, def = {}) {
    const base = cues[def.like] || cues[id] || cues[FALLBACK_CUE], c = { ...base, ...def }; delete c.like;
    c.density = clamp(c.density); c.voices = Math.round(clamp(c.voices, 0, 7));
    c.order = [...new Set([...(c.order || []), 0, 1, 2, 3, 4, 5, 6])].filter((v) => v >= 0 && v < 7);
    c.sustain = clamp(c.sustain, .3, 4); c.bright = clamp(c.bright, 0, 1.3); c.room = clamp(c.room, 0, 2);
    c.field = Math.max(10, Math.round(c.field)); c.memory = c.memory == null ? null : clamp(c.memory);
    if (c.only) c.only = c.only.filter((x) => partIndex(x) >= 0 && partIndex(x) < PARTS);
    c.level = clamp(c.level, 0, 1.2); c.extra = (c.extra || []).filter((x) => partIndex(x) >= 0); c.play ||= {}; c.bed = clamp(c.bed); c.tape = clamp(c.tape); c.human = clamp(c.human, 0, 3); c.people = clamp(c.people); c.rate = clamp(c.rate ?? 1, .25, 4); c.fade = clamp(c.fade, .2, 20);
    cues[id] = c; return api;
  }

  /** Unknown ids: longest known id sharing a leading word ("room-attic" → a room), else the quiet default. */
  function resolveCue(id) {
    if (Object.hasOwn(cues, id)) return id;
    if (Object.hasOwn(ALIASES, id)) return ALIASES[id];
    if (/-left$/.test(id)) return 'left';
    const head = String(id).split(/[-_: ]/)[0].toLowerCase();
    const kin = Object.keys(cues).find((k) => k.split('-')[0] === head) || FALLBACK_CUE;
    if (!warned.has(id)) { warned.add(id); warn(`[score] unknown cue "${id}", using "${kin}"`); }
    return kin;
  }
  const hidden = () => typeof document !== 'undefined' && document.visibilityState === 'hidden';
  const pauses = options.pauseWhenHidden !== false;

  async function onVisibility() {
    if (!eng || disposed || s.paused) return;
    const token = ++visToken;
    if (hidden()) {
      if (!pauses) { eng.horizon = HORIZON_HIDDEN; eng.tick(); return; }
      eng.stopPhone(ctx.currentTime, .005, true); eng.stopQuay(ctx.currentTime, .005, true);
      glide(eng.rig.gate.gain, 0, ctx.currentTime, .06);
      await new Promise((r) => setTimeout(r, 420));
      if (token === visToken && !disposed) await ctx.suspend();
    } else {
      eng.horizon = HORIZON;
      await ctx.resume(); if (disposed) return;
      glide(eng.rig.gate.gain, 1, ctx.currentTime + .02, .25); eng.tick();
    }
  }
  function startTimer() {
    // The timer only wakes the scheduler. All musical time comes from ctx.currentTime.
    const wake = () => { if (eng && ctx.state === 'running') eng.tick(); };
    try {
      const url = URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),40)'], { type: 'text/javascript' }));
      const w = new Worker(url); w.onmessage = wake; let iv = null;
      w.onerror = () => { iv ??= setInterval(wake, 60); };
      timer = () => { w.terminate(); URL.revokeObjectURL(url); clearInterval(iv); };
    } catch { const iv = setInterval(wake, 60); timer = () => clearInterval(iv); }
  }
  const ready = {}; // decoded before the first key press if they were given to createScore, so the first note is already real
  /** Fetch and decode recordings; anything that fails keeps its synthesised stand-in. */
  const bytesOf = async (src) => {
    if (typeof src !== 'string') return src.slice(0);
    if (src.startsWith('data:')) { const b = atob(src.slice(src.indexOf(',') + 1)), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; } // works from a file:// page
    const r = await fetch(src); if (!r.ok) throw new Error(r.status); return r.arrayBuffer();
  };
  let decoder = null; const decode = (bytes) => (ctx || (decoder ||= new OfflineAudioContext(1, 1, 44100))).decodeAudioData(bytes);
  async function loadInto(map) {
    const loaded = [], failed = [];
    await Promise.all(Object.entries(map).map(async ([slot, v]) => {
      const list = typeof v === 'string' || v instanceof ArrayBuffer ? [[null, v]] : Array.isArray(v) ? v.map((x) => [null, x]) : Object.entries(v).flatMap(([k, x]) => (Array.isArray(x) ? x : [x]).map((y) => [+k, y])); // { midi: one, or [softest … loudest], each a url, data: url, ArrayBuffer or { data, cents } }
      const takes = (await Promise.all(list.map(async ([midi, given]) => {
        const src = given?.data ?? given, cents = given?.cents || 0;
        try {
          const buffer = await decode(await bytesOf(src)); let peak = .001, from = 0, raw = 0;
          for (let c = 0; c < buffer.numberOfChannels; c++) for (const x of buffer.getChannelData(c)) peak = Math.max(peak, Math.abs(x));
          if (midi != null) { // held tones are matched by the loudest third of a second, not by peak: it is what the ear goes by
            const d = buffer.getChannelData(0), w = Math.floor(buffer.sampleRate / 3); let top = 0;
            for (let i = 0; i < d.length; i += w) { let e = 0; const n = Math.min(w, d.length - i); for (let k = 0; k < n; k++) e += d[i + k] ** 2; top = Math.max(top, e / w); }
            peak = Math.max(.001, Math.sqrt(top) * 5.4);
          }
          { const d = buffer.getChannelData(0); let top = 0, i = 0; for (const x of d) top = Math.max(top, Math.abs(x)); while (i < d.length && Math.abs(d[i]) < top * .012) i++; raw = i / buffer.sampleRate; from = Math.max(0, raw - .004); } // some browsers leave the encoder's silence in front
          let level = peak; if (midi != null) { const d = buffer.getChannelData(0), W = Math.round(buffer.sampleRate / 20); let top = 0; for (const x of d) top = Math.max(top, Math.abs(x)); if (!['piano', 'marimba'].includes(slot)) { let best = 0; for (let k = 0; k + W < d.length; k += W) { let e = 0; for (let i = k; i < k + W; i++) e += d[i] * d[i]; best = Math.max(best, e / W); } top = Math.sqrt(best) * 1.9; } level = Math.max(.001, top); } // the arrangement 'piano' was balanced this way: struck notes by peak, held ones by their loudest twentieth of a second
          if (given?.gain) return { ...given, data: undefined, buffer, peak, level, midi, cents, from: Math.max(0, raw - given.at) };
          return { buffer, peak, level, midi, cents, from };
        } catch (e) { failed.push(slot); warn(`[score] recording for "${slot}" not used: ${e.message || e}`); return null; }
      }))).filter(Boolean);
      if (takes.length) { const more = slot.endsWith('+'), to = more ? slot.slice(0, -1) : slot; ready[to] = [...((more || to.startsWith('band-')) && ready[to] || []), ...takes]; loaded.push(slot); } // 'name+' adds to a set already there
    }));
    return { loaded, failed };
  }
  if (options.recordings) loading = loadInto(options.recordings).catch(() => {});
  const boot = () => {
    eng = new Engine(ctx, s, options.onNote);
    for (const x of early) eng.subs.add(x);
    eng.rig.takes = ready;
    eng.onEnd = (id, at) => { ended = id; setTimeout(() => { if (!disposed) options.onEnd?.(id); }, offlineCtx ? 0 : Math.max(0, (at - ctx.currentTime) * 1000)); };
    if (wanted) { eng.startCue(wanted.id, cues[wanted.id], wanted.opts); eng.tick(); }
  };

  const api = {
    /** Create or resume the AudioContext. Call from a user gesture. Safe to call repeatedly. */
    unlock() {
      if (disposed) return Promise.resolve(false);
      if (offlineCtx) return (async () => { await loading; if (!eng) boot(); return true; })();
      return unlocking ||= (async () => {
        try {
          if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'playback' }); }
          if (ctx.state !== 'running') await ctx.resume();
          if (disposed) return false;
          if (!eng) { boot(); startTimer(); document.addEventListener('visibilitychange', onVisibility); }
          return ctx.state === 'running';
        } finally { unlocking = null; }
      })();
    },
    /** opts.from: start at this pulse. opts.now: do not wait for the next five. opts.eleven: '5+6' | '7+4' | 'both'. opts.tape: 0..1. opts.memory: 0..1, or 'follow' to obey setMemory. 'off' = silence. */
    cue(id, opts = {}) {
      if (id == null || id === 'off') { wanted = null; eng?.silence(2.5, true); return 'off'; }
      const k = resolveCue(id);
      if (opts.eleven && wanted?.id === k && opts.from == null) { wanted.opts = opts; eng?.setEleven(opts.eleven); return k; }
      if (wanted?.id === k && opts.from == null && opts.post == null && opts.wrist == null && opts.loop == null && opts.hold42 == null && opts.stopAfter == null && ended !== k) return k;
      wanted = { id: k, opts }; ended = null;
      if (eng) { eng.startCue(k, cues[k], opts); eng.tick(); }
      return k;
    },
    /** true = recovered or restored; 'remade'; false = absent; 'still' = left, and its silence cuts through the others. */
    setVoices(a) { s.voices = normVoices(a); eng?.voicesChanged(); },
    setMemory(m) { s.memory = clamp(m); if (!eng) return; if (!eng.current && !eng.layers.length) eng.m = s.memory; },
    /** How the eleven of Laying Out is weighted now: '5+6', '7+4', 'both' (organ five and six, feet seven and four). */
    setEleven(mode) { s.eleven = ['5+6', '7+4', 'both'].includes(mode) ? mode : null; eng?.setEleven(s.eleven); },
    /** 0..1 forces the tape character over any cue's own; null gives it back to the cue. */
    setTape(x) { s.tape = x == null ? null : clamp(x); },
    /** Finish the round of five, let the room go quiet, then stop the clock. resume() picks up on the next one.
     *  With now: stop where it is, in the middle of a note if need be, and resume() goes on from the same place. For a game that counts by it. */
    async pause({ now = false } = {}) {
      if (!eng || s.paused) return; s.paused = true; const token = ++pauseToken; let until;
      if (now) { eng.stopPhone(ctx.currentTime, .005, true); eng.stopQuay(ctx.currentTime, .005, true); glide(eng.rig.gate.gain, 0, ctx.currentTime, .012); until = ctx.currentTime + .055; } else until = eng.pause();
      await new Promise((r) => setTimeout(r, Math.max(0, until - ctx.currentTime) * 1000)); if (token === pauseToken && !disposed && !s.offline) await ctx.suspend();
    },
    async resume() {
      if (!eng || !s.paused) return; s.paused = false; pauseToken++; if (!s.offline) await ctx.resume(); if (disposed) return; eng.unpause(); eng.tick();
    },
    /**
     * Hear about each pulse a little before it sounds. fn receives { pulse, sinceCue, placeInFive, fives, counts, accents, solo,
     * field, inStillness, cue, time (audio clock), gridTime, heardAt (performance.now() when it leaves the speakers) }.
     * Returns a function that stops it.
     */
    onPulse(fn, { ahead = .12 } = {}) {
      const x = { fn, ahead: clamp(ahead, 0, .6), at: new WeakMap() }; early.add(x); eng?.subs.add(x);
      return () => { early.delete(x); eng?.subs.delete(x); };
    },
    /**
     * Counts and phrases instead of pulses. `of` is a voice id (its own cycle and phrases), or a list such as [7, 4] counted
     * from the start of the cue, with `unit` pulses to a count. fn receives the pulse event plus
     * { index, count, of, starts, last, endHeardAt }: `starts` on the first count of a phrase, `last` on its last, and
     * `endHeardAt` the performance.now() at which the phrase is over. Returns a function that stops it.
     */
    onCount(of, fn, { unit = 2, ahead } = {}) {
      if (typeof of === 'function') return api.onCount('stretch', of, fn || {});
      if (of === 'stretch' || cues[of]?.stretches) {
        return api.onPulse((p) => {
          if (!p.stretch || !p.stretchBegins) return;
          if (of !== 'stretch' && p.cue !== of) return;
          fn({ ...p, index: p.stretchIndex, count: p.stretchCount, of: p.stretchOf, starts: p.stretchCount === 1, last: p.stretchCount === p.stretchOf,
            countMs: p.countSeconds * 1000, endHeardAt: p.stretchEndHeardAt, nextCountHeardAt: p.nextCountHeardAt });
        }, { ahead });
      }
      const v = Array.isArray(of) ? -1 : VOICES.findIndex((x) => x.id === of); if (v < 0 && !Array.isArray(of)) { warn(`[score] onCount: no voice "${of}"`); return () => {}; }
      return api.onPulse((p) => {
        const c = v >= 0 ? p.counts[v].phrase : inPhrases(p.sinceCue * STEPS, of, unit * STEPS); if (!c?.begins) return;
        const { stepsToEnd, begins, ...rest } = c; fn({ ...p, ...rest, endHeardAt: p.heardAt + stepsToEnd * p.stepMs });
      }, { ahead });
    },
    /** Hold a stretch cue after finishing the count it is in; returns performance.now() when the hold is heard, or null. */
    wait() { return eng && !s.paused ? eng.wait() : null; },
    /** Resume a waiting stretch cue on the next count (default) or pulse (`{ by: 'pulse' }`) of the vamp; returns performance.now() when heard, or null. */
    go(opts) { return eng && !s.paused ? eng.go(opts) : null; },
    /**
     * Go, hold, let go. Pass the timeStamps of the press and the release: returns { startPulse, startHeardAt, counts, exact }.
     * The phrase starts on the next count after the press (a press up to `grace` of a count late still catches that count),
     * and its length is the nearest whole count to the release. Leave out `up` to ask, on the press, when it will start.
     */
    measure(down, up = null, { unit = 2, grace = .25 } = {}) { return eng && !s.paused ? eng.measure(down, up, unit, grace) : null; },
    /** The position as heard now. Null when nothing is playing. nextPulseAt is on the audio clock, nextPulseHeardAt on performance.now(). */
    /** Seconds between asking for a sound and hearing it on this machine. */
    latency: () => (eng ? Math.max(0, ctx.currentTime + .005 - eng.toAudio(performance.now())) : 0),
    clock() {
      const l = eng?.current; if (!l || s.paused) return null;
      if (l.stretches) {
        const t = offlineCtx ? ctx.currentTime : eng.toAudio(performance.now()), info = eng.stretchClockInfo(l, t);
        const one = eng.timeAt(l, (Math.floor(info.step / 10) + 1) * 10);
        return { ...eng.describe(l, info.whole), started: t >= l.t0, finished: !!l.finished, phase: info.phase, period: info.period, rate: info.rate, lean: 0,
          audioTime: ctx.currentTime, nextPulseAt: info.nextPulseAt, nextPulseHeardAt: info.nextPulseHeardAt,
          nextFiveAt: Number.isFinite(one) ? one : null, nextFiveHeardAt: Number.isFinite(one) ? eng.heardTime(one) : null,
          stretch: info.stretch, stretchIndex: info.stretchIndex, count: info.count, of: info.of, countPhase: info.countPhase,
          countSeconds: info.countSeconds, countHeardAt: info.countHeardAt, nextCountHeardAt: info.nextCountHeardAt,
          waiting: info.waiting, waitPending: info.waitPending, waitHeardAt: info.waitHeardAt, resumeHeardAt: info.resumeHeardAt,
          waitedSeconds: info.waitedSeconds, vampPhase: info.vampPhase };
      }
      const lean = eng.leanFor(l) / 1000, t = (offlineCtx ? ctx.currentTime : eng.toAudio(performance.now())) - lean, P = eng.pulseAt(l, t), whole = Math.floor(P / STEPS) * STEPS, nextRaw = eng.timeAt(l, t < l.t0 ? l.p0 : whole + STEPS), next = Number.isFinite(nextRaw) ? nextRaw + lean : null;
      const oneRaw = eng.timeAt(l, (Math.floor(P / 10) + 1) * 10), one = Number.isFinite(oneRaw) ? oneRaw + lean : null, curPd = l.tempoMap ? mapPd(l.tempoMap, whole) : l.pd, curRate = l.tempoMap ? eng.pd / curPd : l.rate;
      let waitHit = null, priorWait = 0, resumeW = null;
      if (l.waits) {
        for (const w of l.waits) { if (t >= w.start && t < w.end) { waitHit = w; break; } if (t >= w.end) priorWait += w.dur; }
        if (!waitHit && l.activeWait && t >= l.activeWait.start) waitHit = l.activeWait;
        resumeW = waitHit && waitHit.resumeStep != null && waitHit.end < Infinity ? waitHit : null;
        if (!resumeW) for (let i = l.waits.length - 1; i >= 0; i--) if (l.waits[i].resumeStep != null && t < l.waits[i].end) { resumeW = l.waits[i]; break; }
      }
      const waitPending = !!(l.activeWait && !waitHit && t < l.activeWait.start);
      return { ...eng.describe(l, whole), started: t >= l.t0, finished: !!l.finished, phase: waitHit ? 0 : (P - whole) / STEPS, period: curPd * STEPS, rate: curRate, lean: lean * 1000,
        audioTime: ctx.currentTime, nextPulseAt: next, nextPulseHeardAt: next != null ? eng.heardTime(next) : null, nextFiveAt: one, nextFiveHeardAt: one != null ? eng.heardTime(one) : null,
        waiting: !!waitHit, ...(l.waits ? { waitPending, waitHeardAt: waitHit ? eng.heardTime(waitHit.start) : waitPending ? eng.heardTime(l.activeWait.start) : null, resumeHeardAt: waitHit && waitHit.end < Infinity ? eng.heardTime(waitHit.end) : null, resumeSince: resumeW ? ((resumeW.resumeStep ?? resumeW.step) - l.p0) / STEPS : null, waitedSeconds: priorWait + (waitHit ? Math.max(0, t - waitHit.start) : 0) } : {}) };
    },
    /**
     * The player has made a count. Pass event.timeStamp. Returns { pulse, offset, habit, spread, steadiness, lean }, or null.
     * steadiness is about evenness (0..1, null until the third count); being late by a constant amount costs nothing.
     */
    lead(timeStamp = performance.now()) { return eng && !s.paused ? eng.lead(timeStamp) : null; },
    leadEnd() { if (eng) { eng.taps = []; eng.leanTo = 0; } },
    /** One sound for the play runtime: 'foot' (surface lino | stone | boards | wet), 'patten', 'knuckle', 'chair', 'breath', 'switch', 'phone' ({ stop: true } to silence), 'tram-door', 'tram-leave', 'ship-horn', 'hum'. { ready: true } with 'ship-horn' builds one of the last two that is not built yet and plays nothing. */
    sound(kind, { surface = 'boards', level = 1, delay = 0, heardAt, stop = false, ready = false } = {}) { /* heardAt: on performance.now(), when it should leave the loudspeakers. Ask at least latency() before it */
      const inst = kind === 'breath' ? 'gasp' : kind; if (!eng || !(inst in TRIM)) return false;
      const t = Math.max(ctx.currentTime + .005, heardAt == null ? 0 : eng.toAudio(heardAt)) + delay;
      if (inst === 'phone') { if (stop || level <= 0) { eng.stopPhone(t); return true; } if (s.paused) return false; eng.playPhone({ t, vel: level, gain: 1 }); return true; }
      if (inst === 'tram-door' || inst === 'tram-leave') { if (s.paused) return false; eng.rig.playTram(inst, { t, vel: level, gain: 1 }); return true; }
      if (ready) { const r = eng.rig; if (inst === 'bare-foot' || inst === 'rope') { r.hallTakes(inst); r.bandRoom(); return true; } const k = ['ship-horn', 'hum'].find(q => !r.quayBufs[q]); if (k) r.quayBufs[k] = k === 'hum' ? r.makeBeritHum() : r.makeShipHorn(); return true; } /* ready: build one of the quay's two long sounds ahead of its moment, and play nothing. Each takes a quarter of a second to make, which was a stopped picture as the ship's horn began */
      if (inst === 'ship-horn' || inst === 'hum') { if (stop || level <= 0) { eng.stopQuay(t, .012, false, inst); return true; } if (s.paused) return false; eng.playQuay(inst, { t, vel: level, gain: 1 }); return true; }
      if (inst === 'bare-foot' || inst === 'rope') { if (s.paused) return false; const dest = eng.rig.takes['band-room']?.length ? eng.rig.seat(`band-${inst}`).input : eng.rig.strips[FEET].input; eng.rig.playHall(inst, dest, { t, vel: level * TRIM[inst], gain: 1, seed: Math.random() }); return true; }
      eng.rig.play(inst, eng.rig.strips[FEET].input, { t, dur: .28, midi: inst === 'gasp' ? 82 : 45, vel: level * (MADE[kind] ?? 1) * (kind === 'foot' && surface === 'wet' ? .5 : 1), gain: 1, m: 0, bright: 1, det: 0, detEnd: 0, surface, seed: Math.random() }); return true;
    },
    /** { slot: url | [urls] | { midi: url } }, see README. Safe before unlock. Resolves to { loaded, failed }. */
    loadRecordings(map) { return loadInto(map); },
    /** Bring one voice forward (0..6), or null for an even ensemble. */
    setFocus(v) { s.focus = v == null ? null : Math.round(clamp(v, 0, 6)); eng?.voicesChanged(); },
    /** Stop playing over fadeSeconds. The room rings on naturally after that. */
    silence(fadeSeconds = 3) { wanted = null; eng?.silence(clamp(fadeSeconds, .05, 60)); },
    setMuted(b) { s.muted = !!b; eng?.applyVolume(); },
    setVolume(v) { s.volume = clamp(v); eng?.applyVolume(); },
    defineCue,
    listCues: () => Object.fromEntries(Object.entries(cues).map(([k, c]) => [k, { ...c }])),
    /** Snapshot for readouts: cheap enough to call every frame. */
    getState() {
      const l = eng?.current, live = eng && !offlineCtx, t = live ? eng.toAudio(performance.now()) : eng ? ctx.currentTime : 0;
      const si = l?.stretches ? eng.stretchClockInfo(l, t) : null;
      const P = l ? Math.max(l.p0, eng.pulseAt(l, t)) : (eng?.position || 0), whole = Math.floor(P / STEPS) * STEPS, at = placeAt(whole, l?.score || {});
      const d = l ? eng.describe(l, whole) : { pulse: whole / STEPS, sinceCue: 0, placeInFive: 1, fives: 0, solo: null, accents: [], inStillness: false, field: at.c, counts: VOICES.map(() => ({ count: null, of: null })) };
      const rate = si ? si.rate : (l?.tempoMap ? eng.pd / mapPd(l.tempoMap, whole) : (l?.rate ?? 1)), chordIdx = si ? si.field : at.c;
      return {
        ...d, context: ctx?.state || 'none', paused: s.paused, cue: wanted?.id ?? null, ended, memory: l ? eng.memoryFor(l) : s.memory, tape: l ? eng.tapeFor(l, eng.memoryFor(l)) : 0,
        bpm: rate !== 1 ? +(PULSE_PER_MINUTE * rate).toFixed(1) : PULSE_PER_MINUTE, phase: si ? si.phase : (P - whole) / STEPS, fieldPosition: at.b === Infinity ? 0 : (P - at.a) / (at.b - at.a), chord: (l?.score.g ? FIELDS_SEVEN : FIELDS)[chordIdx].name, singing: l && at.sing && l.score.tunes.length ? VOICES[at.own ?? 0].id : null, eleven: l?.eleven ?? '5+6', lean: l ? eng.leanFor(l) : 0,
        ...(si ? { stretch: si.stretch, waiting: si.waiting, count: si.count, of: si.of } : { waiting: false }),
        voices: VOICES.map((x, v) => ({ id: x.id, state: s.voices[v], playing: !!(l && l.joined[v] && !l.finished), ...(l ? d.counts[v] : eng ? eng.countOf(null, v, whole) : { count: null, of: null }),
          notes: eng ? eng.recent[v].filter((n) => n.t0 <= t && n.t1 > t).map((n) => n.midi) : [] })),
      };
    },
    get context() { return ctx; },
    dispose() {
      if (disposed) return; disposed = true; visToken++;
      timer?.(); if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', onVisibility);
      if (!eng || offlineCtx) return;
      glide(eng.rig.volume.gain, 0, ctx.currentTime, .025);
      const e = eng, c = ctx; setTimeout(() => { e.dispose(); c.close().catch(() => {}); }, 220);
    },
    _tick() { eng?.tick(); },
  };
  for (const [k, c] of Object.entries(options.cues || {})) defineCue(k, c);
  return api;
}

/**
 * Render the live engine faster than real time through an OfflineAudioContext.
 * `events` is [{ t, do: (score) => … }] in seconds. Same scheduler, same code path.
 * Resolves to { buffer, notes }.
 */
export async function renderOffline({ duration, sampleRate = 44100, events = [], ...options }) {
  const ctx = new OfflineAudioContext(2, Math.ceil(duration * sampleRate), sampleRate), notes = [];
  const score = makeScore({ volume: 1, ...options, onNote: (n) => { notes.push(n); options.onNote?.(n); } }, ctx);
  const queue = [...events].sort((a, b) => a.t - b.t);
  const run = (t) => { while (queue.length && queue[0].t <= t + 1e-6) queue.shift().do(score); };
  run(0); await score.unlock(); score._tick();
  const step = Math.round(.1 * sampleRate / 128) * 128 / sampleRate;
  const arm = (t) => {
    if (t >= duration) return;
    ctx.suspend(t).then(() => { run(t); score._tick(); arm(t + step); ctx.resume(); });
  };
  arm(step);
  return { buffer: await ctx.startRendering(), notes: notes.filter((n) => !n.cancelled) };
}

// For pieces.js, which plays written-out previews on the same instruments.
export { Rig as Instruments };
