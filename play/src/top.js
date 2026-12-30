// "From the top, or Herring once more?" Pell asks it after the porters' practice (the knot pell_asks in story/chapter2.ink), and these are the two answers that are danced.
//   herring-again   the thirteen counts of Herring on her mark with the porters round her: the round `herring` of phrase.js, with the crowd of `herring-middle`
//   from-the-top    everything learned so far in one run, frames 161 to 1589, each part with the keys it was learned with
//
// THE RUN IS A LIST OF PARTS, in the order of the dance. To add a chapter's stretch, add its part at the end. A part is:
//   frames  [first, last] of motion.json. Each part begins on the frame after the one before it, so nothing is skipped and nothing is danced twice
//   per     frames to a count
//   counts  how many counts it lasts, a whole number. If the frames run out before that she stays in the last one
//   way     how it is played, one of WAYS below:
//             rest   nothing is pressed. One frame: she is still. More than one: it plays by the music
//             held   chapter one's: she goes while the key is down and stands where she is when it is not, and lets go on the last number
//             turns  the getting up: one arrow or another is always down, and the next takes over from the one before
//             steps  chapter two's: holds and taps, and she goes on through half a count of being late
//   keys    what each count asks, as KEYS in phrase.js: { 1: { do, key, word, tap, free }, ... }. A rest has none; its word is under its first mark
//   cue, beat, pulses    the music, seconds to a count with it, and how many of its pulses a count is
//   join    { x, z } in metres, only where the film cuts: how far from where she stood the first frame of this part is put down
//   mark    the chalk mark that this part begins on. One part has it, and the places of all the others follow from it
//   with    1: the porters dance it round her. They walk to their places while the part before it is danced
// Chapter three's stretch would be one line more, with KEYS3 and COUNT3, SUNG3 from its own files (a key tapped while another is held is `tap` in KEYS3, and is asked for here too):
//   { frames: [1590, 2182], per: COUNT3, counts: 24, way: 'steps', keys: KEYS3, cue: 'learn-mooring-noor', beat: SUNG3, pulses: 2 },
//
// Late costs a wait and never a restart: she stays in the shape she is in, the music goes on, and with the right key she is back on it by its next count.
import { TUNE } from './tuning.js';
import { clamp, lerp } from './draw.js';
import { PASSAGE } from './bout.js';
import { HEAD } from './passage.js';
import { COUNT, COUNTS, FROM, TO, SUNG, poseAt } from './clip.js';
import { FIRST, LAST, FIVE, STEP } from './rise.js';
import { Phrase, PHRASES, KEYS, HELD, row } from './phrase.js';
import { PORTERS } from './chapter2-people.js';
import * as watched from './watched.js';
const all = Object(watched), crowd = all.crowd || all.canon; /* who dances Herring round her, and where each begins: what herring-middle uses. w.canon.whole is set in both rounds here, because in them nobody loses the count */

const hold = n => Object.fromEntries(Array.from({ length: n }, (_, i) => [i + 1, { do: i ? 'on' : 'press', key: 'space' }]));
const UP = { 1: { do: 'press', key: 'down', word: 'arm' }, 2: { do: 'on', key: 'down', word: 'leg' }, 3: { do: 'press', key: 'up', word: 'knee' }, 4: { do: 'press', key: 'down', word: 'round' }, 5: { do: 'press', key: 'up', word: 'stand' } }; /* as PARTS and WORDS in rise.js */
const ONE = { per: 24, cue: 'learn-laying-out', beat: .8, pulses: 2 }, TWO = { cue: 'learn-herring', beat: SUNG, pulses: 3 };
export const TOP = [
  { ...ONE, frames: [160, 160], counts: 2, way: 'rest' },
  { ...ONE, frames: [161, 280], counts: 5, way: 'held', keys: hold(5) },
  { ...ONE, frames: [281, 396], counts: 6, way: 'rest', word: 'arm' }, /* 4.8 counts of the arm folding, and then the two for nothing, of which it has used a little */
  { ...ONE, frames: [397, 516], counts: 5, way: 'held', keys: hold(5) },
  { ...ONE, frames: [517, 612], counts: 4, way: 'held', keys: hold(4) },
  { ...ONE, frames: [612, 612], counts: 2, way: 'rest' },
  { ...ONE, frames: [613, 732], counts: 5, way: 'held', keys: hold(5) },
  { ...ONE, frames: [733, 764], counts: 2, way: 'rest' }, /* the balance. On the steps it is 717 to 764, because that round begins again in it; 717 to 732 have just been danced, and here only the rest of it is left */
  { ...ONE, frames: [765, 884], counts: 5, way: 'held', keys: hold(5) },
  { ...ONE, frames: [885, 980], counts: 4, way: 'held', keys: hold(4) },
  { ...TWO, frames: [FIRST, LAST], per: STEP, counts: FIVE, way: 'turns', keys: UP },
  { ...TWO, frames: [FROM, TO], per: COUNT, counts: COUNTS, way: 'steps', keys: KEYS, join: { x: -.04, z: .03 } /* JOIN in rise.js */, mark: 'four', with: 1 },
];
// firm: she moves only while the key is down. late: counts after its number that a key may still come. let: counts before the end that it may be let go of. over: counts after it that it may still be down. lit: which number is lit, against the counts gone by
const WAYS = { held: { firm: 1, late: .5, let: .5, over: .5, lit: -.5 }, turns: { late: .4, let: .4, swap: 1, lit: 0 }, steps: { late: .5, let: 1.5, over: .5, lit: .5 }, rest: { lit: 0 } };
const NAME = { up: '↑', down: '↓', left: '←', right: '→', space: 'space' }, WIDE = 13; /* numbers on the slip at once */

// ---- a list of parts made into one line of counts, g, from 0: what is asked at which count, and what is written on the slip ----
function lay(parts) {
  const asks = [], cells = [], groups = []; let g = 0;
  parts = parts.map(p => { const q = { ...p, at: g, end: g + p.counts, W: WAYS[p.way] }; g = q.end; return q; });
  parts.forEach((p, i) => {
    const K = p.keys || {}, W = p.W, put = (o, n) => asks.push({ at: p.at + n - 1, W, late: W.late, ...o });
    for (let n = 1; n <= p.counts; n++) {
      const e = K[n]; if (!e) continue; if (e.do === 'press' || e.do === 'on' && n === 1) { let to = n + 1; while (K[to]?.do === 'on') to++; const before = asks.at(-1); put({ do: 'press', key: e.key, to: p.at + to - 1, early: W.swap ? W.late : !W.firm || before?.at > p.at + n - 1.01 ? .5 : 0, ...((W.firm || n === 1 && parts[i - 1]?.W.firm) && { late: 0, grace: .5 }) }, n); /* where she is still until a key is down she begins with it, and it is late after half a count */ if (W.firm) put({ do: 'free', key: e.key, late: 0, grace: W.over }, to); }
      if (e.do === 'on' && e.tap) put({ do: 'tap', key: e.tap }, n); if (e.do === 'free') put({ do: 'free', key: e.key, late: W.over }, n); if (e.do === 'tap') { if (e.free) put({ do: 'free', key: e.free, late: W.over }, n); put({ do: 'tap', key: e.key }, n); } if (e.do === 'nothing') put({ do: 'off', late: .25 }, n);
    }
    for (let j = 0; j < p.counts; j += WIDE - 1) if (!j || p.counts > WIDE) groups.push([p.at + j, p.counts > WIDE ? Math.min(p.end, p.at + j + WIDE - 1) : p.end]);
    for (let n = 1; n <= p.counts; n++) cells.push({ p, n });
  });
  const pages = []; for (const [a, b] of groups) { const P = pages.at(-1); if (P && b - P[0] <= WIDE) P[1] = b; else pages.push([a, b]); } /* as many phrases to a page as there is room for */
  return { parts, asks, cells, pages, end: g };
}

export class Top extends Phrase {
  constructor(w, id, data, o) {
    super(w, id, { ...data, counts: [1, COUNTS] }, o); this.data = data; Object.assign(this, lay(data.parts), { g: 0, k: 0, grip: null, off: 0, cue: null, order: [], slow: 0, waits: 0, frames: [] });
    const m = w.set.marks[this.parts.find(p => p.mark).mark]; let x = m.x, z = m.z, i = this.parts.findIndex(p => p.mark); /* from her mark back to where she has to begin, and on from it to whatever comes after */
    const own = (w, q) => { if (PASSAGE.mends.some(([a, b]) => this.f > a && this.f < b)) w.passage.calm(w.passage.frame(this.f, q, PASSAGE), HEAD); }; /* the frames in which the tracker lost her, mended as they are on the steps */
    const place = (x, z, ref) => ({ x, z, ref, turn: 0, scale: 1, own }), T = new Float32Array(w.m.n * 3), at = (P, f) => poseAt(w, f, P, T);
    this.f = 0; let P = this.parts[i].place = place(x, z, this.parts[i].frames[0]); for (let j = i; j > 0; j--) { const p = this.parts[j], q = this.parts[j - 1]; if (p.join) { const s = at(P, p.frames[0]); P = place(s.x - p.join.x, s.z - p.join.z, q.frames[1]); } q.place = P; }
    P = this.parts[i].place; for (let j = i + 1; j < this.parts.length; j++) { const p = this.parts[j]; if (p.join) { const s = at(P, this.parts[j - 1].frames[1]); P = place(s.x + p.join.x, s.z + p.join.z, p.frames[0]); } p.place = P; }
    const f0 = this.parts[0].frames[0], s = at(this.parts[0].place, f0); this.place = { x: s.x, z: s.z, ref: f0, turn: 0, scale: 1 };
    this.box = [1e9, -1e9]; for (const p of this.parts) if (!p.with) for (let f = p.frames[0]; f <= p.frames[1]; f += 4) { const s = at(p.place, f); this.box = [Math.min(this.box[0], s.x), Math.max(this.box[1], s.x)]; } /* how far she goes before the others come in: the picture holds all of it, and stays still */
    aside(w, this.box); w.sound.cue('off'); this.memory = .45; /* she has learned all of it, and it is not yet one thing */
  }
  get part() { return this.parts.find(p => this.g < p.end - 1e-6) || this.parts.at(-1); }
  get aim() { return this.clock - this.off; } /* the count the music is on */
  frame(g = this.g) { const p = this.parts.find(p => g < p.end - 1e-6) || this.parts.at(-1); return clamp(p.frames[0] + (g - p.at) * p.per, ...p.frames); }

  // ---- the hands ----
  key(k, on) {
    this.order = this.order.filter(q => q !== k); if (on) this.order.push(k); if (this.over || !on) return;
    if (TUNE.pressMode && this.running) { /* once to begin a hold, once to end it */ const V = this.virtual ||= {}, A = this.asks.slice(this.k).find(a => a.do === 'press' || a.key === k); if (V[k]) V[k] = false; else if (this.grip?.key === k /* let go of too soon, and taken again */ || A?.do === 'press' && A.key === k) this.virtual = { [k]: true }; }
    if (this.state === 'ready') { if (k === 'space') this.set(); else if (k === 'left' || k === 'right') { this.state = 'place'; this.w.b.clip = null; this.w.keys[k] = true; } return; } /* walking off is always allowed */
    const A = this.asks.slice(this.k).find(a => a.do !== 'free'); if (this.running && A?.do === 'tap' && A.key === k && this.g >= A.at - .5) A.hit = 1;
  }
  down1(k, swap) { return TUNE.pressMode ? !!this.virtual?.[k] : !!HELD[k] && (!swap || this.order.filter(q => HELD[q]).at(-1) === k); } /* swap: of the arrows that are down, the last one pressed */
  set() { const p = this.parts[0]; this.state = 'run'; this.clock = -.08; this.off = 0; this.cue = p.cue; this.w.sound.cue(p.cue, { from: 0, now: true }); this.w.sound.eleven('7+4'); this.w.sound.make('breath', { level: .4 }); }
  // what is asked now, and how far she may go: the count she has to stop at until it is done, and what is wrong if she is there
  asked() { // { stop: the count, what is wrong, key, grace: how long nothing is said of it, creep: she sinks a little further into the shape }
    const W = this.part.W, creep = !W.firm;
    for (let i = 0; i < 12; i++) {
      const G = this.grip, A = this.asks[this.k];
      if (G && !this.down1(G.key, G.W.swap)) { if (this.g < G.to - G.W.let - 1e-6) return { stop: this.g, what: 'early', key: G.key, grace: 0, creep }; this.grip = null; continue; }
      if (G?.W.swap && this.g >= G.to - 1e-6) { this.grip = null; continue; }
      if (!A) return null; const S = { stop: A.at + A.late, what: 'late', key: A.key, grace: A.grace || 0, creep: creep && !A.grace };
      if (A.hit) { this.k++; continue; }
      if (A.do === 'free') { const N = this.asks[this.k + 1]; if (!G || G.to > A.at + .01) { this.k++; continue; } if (N?.do === 'press' && N.key !== G.key && this.g >= N.at - N.early && this.down1(N.key, N.W.swap)) { this.grip = null; continue; } /* the next key is down already */ return { ...S, what: 'long' }; }
      if (A.do === 'off') { if (this.g >= A.at - .5 && !this.any()) { this.k++; continue; } return { ...S, what: 'bow', creep: false }; }
      if (A.do === 'press') { if (this.g >= A.at - A.early - 1e-6 && this.down1(A.key, A.W.swap)) { this.grip = A; this.k++; continue; } if (W.firm && !G && this.g < A.at && this.g >= A.at - .5) return { ...S, stop: this.g }; /* let go of on the last number: she waits there for the next */ }
      return S;
    }
  }

  // ---- the count ----
  tick(dt) { // it goes by the page and is drawn on to the music, so it never jumps
    const p = this.part; this.clock += dt / p.beat; const s = this.w.sound, c = this.cue === p.cue && s.playing(p.cue) ? s.counts() : null; if (c == null || c < 0) return; const d = c * 2 / p.pulses - this.clock, off = d - Math.round(d); this.clock += clamp(off, -dt * .35, dt * .35);
  }
  music() { // the next part's music is asked for just before its first count, and begins on it
    const p = this.part, q = this.parts[this.parts.indexOf(p) + 1]; if (!q || q.cue === this.cue || this.hang || p.end - this.g > .4) return; this.cue = q.cue; this.w.sound.cue(q.cue, { from: 0, now: true }); this.w.sound.eleven(null);
  }
  resume() { // back on the music by one of its next counts, wherever in the move she was left
    let m = Math.ceil(this.g + .25), T = Math.ceil(this.clock + .35); const p = this.part, q = this.parts[this.parts.indexOf(p) + 1]; if (q && q.beat !== p.beat && this.g < p.end - 1e-3) m = Math.min(m, p.end); if ((m - this.g) / (T - this.clock) > 1.6) T++; this.hang = null; this.go = { from: this.g, t: this.clock, m, T };
  }
  run(dt) {
    const p = this.part, S = this.asked(), was = this.g, H = this.hang; for (const k in HELD) if (HELD[k]) this.idle = 0;
    if (H) { // she stands in the shape she is in, and the music goes on
      H.t += dt; if (!S || S.stop > this.g + 1e-6) this.resume(); else { if (S.what !== H.what) Object.assign(H, S, { said: 0 }); if (H.creep) { this.slow *= Math.exp(-5 * dt); this.g += this.slow * dt / p.beat; } if (!H.said && this.aim - this.g >= H.grace) { H.said = 1; this.waits++; } }
      if (this.hang) return;
    }
    let to = this.aim; if (this.go) { const G = this.go; to = lerp(G.from, G.m, clamp((this.clock - G.t) / (G.T - G.t))); if (this.clock >= G.T) { this.off = G.T - G.m; this.go = null; } } to = Math.max(was, to);
    const stop = S ? Math.max(S.stop, was) : 1e9; if (S && to > stop - 1e-9) { this.g = stop; this.hang = { ...S, t: 0, said: 0 }; this.go = null; this.slow = .6; } else this.g = to;
    const q = this.part; if (q !== p && q.beat !== p.beat) { /* another count to go by */ const over = Math.max(0, this.g - q.at) * p.beat / q.beat, c = this.w.sound.playing(q.cue) ? this.w.sound.counts() : null; this.g = q.at + over; this.clock = c == null || c < 0 ? over : c * 2 / q.pulses; const d = this.clock - over; this.off = Math.round(d) - q.at; if (this.hang) this.go = null; else if (Math.abs(d - Math.round(d)) > .1) this.resume(); else { this.clock = over + Math.round(d); this.go = null; } }
    if (this.g >= this.end - .05 && this.k >= this.asks.length) this.finish(null);
  }
  update(dt) {
    const w = this.w; if (this.over) { this.show(); return; } this.idle += dt;
    if (this.state !== 'run') { const s = this.state; if (s === 'place') { const b = w.b, dx = this.place.x - b.x, dz = this.place.z - b.z, dir = w.keys.left || w.keys.right; this.near = Math.abs(dx) < .45; if (this.near && !dir) { b.face = w.passage.heading(w.m.at(this.place.ref / w.m.fps)); const k = Math.min(1, dt * 6); b.x += dx * k; b.z += dz * k; if (Math.hypot(dx, dz) < .05) this.state = 'ready'; } } }
    else { this.tick(dt); this.run(dt); this.memory += ((this.hang?.said ? .8 : .45 * (1 - this.g / this.end)) - this.memory) * (1 - Math.exp(-3 * dt)); this.w.sound.memory(this.memory); if (!this.over) this.music(); }
    this.others(); this.show();
  }
  others() { // everybody watches her, until it is Herring. They walk to their places while she gets up
    const w = this.w, b = w.b, q = this.parts.find(p => p.with), c = q ? this.g - q.at + 1 : -99; for (const n of PORTERS) { const P = w.people[n]; if (P && !P.gone) P.b.look = this.canon_ ? null : { x: b.x, y: b.gy + 1.2, z: b.z }; } if (!q || !this.running) return;
    if (!this.called && this.g >= this.parts[this.parts.indexOf(q) - 1].at) { this.called = 1; gather(w); }
    if (this.called && !this.canon_ && c > -2.4 && (c > .4 || !walking(w))) { this.canon_ = w.canon = { c, whole: 1, numbers: () => [] }; } if (this.canon_ && w.canon === this.canon_) w.canon.c = c;
  }
  show() { const b = this.w.b; if (this.state === 'place') return; const p = this.part; this.f = this.frame(); const moving = this.running && !this.over && !this.hang; if (this.running) this.frames.push(this.f); b.clip = { f: this.f, place: p.place, own: this, loud: moving ? .4 : 0 }; }
  finish(v) { if (this.over) return; const w = this.w; this.g = this.end; this.over = 'done'; w.keys.left = w.keys.right = false; after(w); w.after_(.7, () => { this.done = w.t; this.o.finish(v); }); }
  mark() { if (this.over) return; const w = this.w; this.over = 'done'; w.cut(() => { const m = w.set.marks.four; w.b.clip = null; w.b.clipCut = true; w.b.release(); w.b.place(m.x, m.z, .4); w.b.face = .4; w.canon = null; after(w, 1); this.o.finish(null); }, .6); } /* fifty seconds of it with nothing to press would be watching: the picture is held, and it has been done */
  kept() { return { over: !!this.over }; } // for a saved game: a run broken off begins again from the top
  take({ over }) { if (!over) return; this.over = 'done'; this.w.after_(.4, () => { after(this.w); this.o.finish(null); }); }
  view() { const w = this.w, z = this.place.z; if (this.part.with) return super.view(); return w.hold_([[{ x: this.box[0], z }, 1.05, 0], [{ x: this.box[1], z }, 0, 1.05]], .46); }

  // ---- the slip: a page of numbers, as many phrases as there is room for, and from the page after it whatever still fits ----
  strip() {
    const say = this.saying(), at = Math.min(Math.floor(this.g + 1e-6), this.end - 1), [a, b] = this.pages.find(([a, b]) => at < b), i = this.pages.findIndex(p => p[0] === a), next = this.pages[i + 1], to = next ? Math.min(next[1], a + WIDE) : b, list = [], run = this.running && !this.over, p0 = this.part;
    const lit = !run ? -1 : (() => { const k = Math.floor(this.g + p0.W.lit + 1e-6), q = this.cells[k]?.p; return k < p0.at ? q?.W.firm && this.grip?.at !== p0.at ? k : -1 : Math.min(k, this.end - 1); })(); /* chapter one's numbers are lit as the count is over, and so the last one still is a little into what comes next */
    for (let c = a; c < Math.max(b, to);) {
      const p = this.cells[c].p, from = c - p.at + 1, last = Math.min(p.counts, Math.max(b, to) - p.at);
      if (!p.keys) for (let n = from; n <= last; n++) list.push({ n: '·', word: n === 1 && p.word || '', lit: lit === p.at + n - 1, was: run && p.at + n - 1 < at, bar: null });
      else for (const q of row(p.keys, from, last, lit >= p.at && lit < p.end ? lit - p.at + 1 : 0, n => run && p.at + n <= at + (p.W.firm ? 0 : 1) && p.at + n - 1 < this.g + p.W.lit)) { const B = q.bar, e = p.keys[+q.n]; if (B?.kind === 'hold' && B.span === 1) B.text = NAME[e.key]; if (e.tap) q.word = NAME[e.tap] + ' ' + q.word; list.push(q); }
      c = p.at + last;
    }
    return { list, say };
  }
  saying() { // one short thing at a time, in the words of the rounds it was learned in
    if (this.over) return ''; const press = TUNE.pressMode, Hold = press ? 'Press' : 'Hold', hold = Hold.toLowerCase(); if (this.state === 'place') return this.near ? '' : 'Walk to the cross on the floor.'; if (this.state === 'ready') return 'Press space to stand ready.';
    const H = this.hang, G = this.grip, g = this.g, N = this.asks.slice(this.k).find(a => a.do !== 'free' || !G || a.at < G.to - .01), A = this.asks[this.k];
    if (H?.said) { if (H.what === 'early') return `Too soon. ${Hold} ${NAME[H.key]} again.`; if (H.what === 'long') return press ? `Press ${NAME[H.key]} again to let go.` : 'Let go.'; if (H.what === 'bow') return 'Take your hands off the keys.'; return `${A?.do === 'tap' ? 'Press' : Hold} ${NAME[H.key]}.`; }
    const P = this.asks.slice(this.k).find(a => a.do === 'press'), other = P && G && P.key !== G.key;
    if (G) { const left = G.to - g; if (G.W.firm) return left < .5 ? press ? 'Press now.' : P && P.at === G.to && !other ? 'Let go, and hold again.' : other && P.at === G.to ? `Now ${hold} ${NAME[P.key]}.` : 'Let go.' : left < 1.6 && other && P.at === G.to ? `Then ${NAME[P.key]}.` : press ? '' : 'Keep holding space.'; if (G.W.swap) return left < .5 && other ? `Now ${hold} ${NAME[P.key]}.` : press ? '' : `Keep holding ${NAME[G.key]}.`; if (A?.do === 'tap' && A.at - g < .75) return `Press ${NAME[A.key]}.`; if (left < .5) return press ? `Press ${NAME[G.key]} again to let go.` : 'Let go.'; return press ? '' : `Keep holding ${NAME[G.key]}.`; }
    if (!N) return ''; const wait = N.at - g; if (N.do === 'off') return wait < .5 && this.any() ? 'Let go.' : ''; if (N.do === 'press' && N.W.firm) return wait > 2.05 ? 'Nothing to press.' : wait > .3 ? 'Two for nothing.' : `Now. ${Hold}.`; return wait > .75 ? '' : `${N.do === 'press' ? Hold : 'Press'} ${NAME[N.key]}.`;
  }
}

// ---- Herring once more: the round as it is, once the porters are back in their places ----
export class Again extends Phrase {
  constructor(w, id, data, o) { super(w, id, data, o); this.canon_ = w.canon; if (w.canon) w.canon.whole = 1; w.canon = null; gather(w); }
  key(k, on) { if (this.there || on && this.state === 'ready' && k !== this.keys[this.c0].key || TUNE.pressMode && !on) super.key(k, on); }
  update(dt) { const w = this.w, k = this.keys[this.c0].key; this.waited = (this.waited || 0) + dt; if (!this.there && (!walking(w) || this.waited > 7)) { this.there = 1; w.canon = this.canon_; } if (this.there && this.state === 'ready' && !TUNE.pressMode && HELD[k]) super.key(k, true); /* held already while they walked: it begins when they are there */ super.update(dt); }
  mark() { if (!this.there) { this.waited = 99; } super.mark(); }
  finish(v) { if (this.over) return; super.finish(v); this.data = { ...this.data, canon: false }; after(this.w); } /* she is done, and they go on by themselves to the end of theirs: follow() */
  saying() { return !this.there && this.state === 'ready' ? 'They are going to their places.' : super.saying(); }
}
PHRASES['herring-again'] = { counts: [1, 13], cue: 'learn-herring', canon: true, mark: 'four' };

// ---- the porters, before and after ----
const walking = w => PORTERS.some(n => w.walks?.[n]);
const send = (w, n, to) => { const P = w.people[n]; if (!P || P.gone) return; P.path = null; w.goes(n, { v: 1.75, ...to }); };
const gather = w => { for (const o of crowd(w, -9)) send(w, o.who, { x: o.x, z: o.z, face: .4 }); send(w, 'Casimir', { x: 9.7, z: .6, face: Math.PI - .4, v: 1.3 }); }; /* he goes where he goes for herring-middle */
function aside(w, [x0, x1]) { // whoever is at the wall already, in the picture, stays where they are and turns to her. The others go there, clear of the floor she needs
  const taken = [], mid = (x0 + x1) / 2, free = x => taken.every(t => Math.abs(t - x) > .33), here = PORTERS.map(n => [n, w.people[n]]).filter(q => q[1] && !q[1].gone), stay = b => b.z < 1 && b.x > 1.5 && b.x < 5.6; w.goes('Casimir', null); w.canon = null; w.topped = { wait: 0 };
  for (const [n, P] of here) { w.goes(n, null); P.b.clip = null; if (stay(P.b)) { taken.push(P.b.x); P.b.face = P.b.x < mid ? .7 : Math.PI - .7; } }
  for (const [n, P] of here) if (!stay(P.b)) { let x = clamp(P.b.x, 2.9, 5.5); for (let d = 0; d < 3 && !free(x); d += .1) x = [P.b.x, 5.5].map(q => clamp(q, 2.9, 5.5) - d).find(q => q >= 2.9 && free(q)) ?? x; taken.push(x); send(w, n, { x, z: taken.length % 2 ? .6 : .85, face: x < mid ? .7 : Math.PI - .7 }); }
}
const after = (w, now) => { w.topped = { end: 1, wait: 0, now }; }; /* she has done: they finish what they are in, and go back to the wall */
function follow(w, dt) { // every frame, before the clips are put on
  const T = w.topped; if (!T) return; for (const P of Object.values(w.people || {})) { const b = P.b; if (!b.clip && !b.clipWas && !b.clipFade) b.clipShown = null; } if (!w.b.clip && !w.b.clipWas && !w.b.clipFade) w.b.clipShown = null; /* into the next dance they go from how they stand now, and not from the last thing they danced */
  if (!T.end || w.bout && !w.bout.over) return; if (w.watch) { w.canon = w.topped = null; return; }
  if (w.canon) { const L = crowd(w, w.canon.c); if (!T.now && L.some(o => 1 - o.late < 13.95)) { w.canon.c += dt / SUNG; return; } for (const o of L) { const b = w.people[o.who].b; if (b.clip?.own === w.canon) b.clip = null; } w.canon = null; }
  if ((T.wait += dt) < .7 && !T.now) return; T.end = 0; PORTERS.forEach((n, i) => { const P = w.people[n]; if (!P || P.gone) return; const to = { x: [2.2, 4.2, 5.2, 2.7, 3.7, 4.7, 3.2, 1.7][i] + (T.now ? 0 : 1.2), z: i % 2 ? .83 : .6, face: .9, v: 1.4 }; P.b.look = null; if (T.now) { w.goes(n, null); P.b.release(); P.b.clip = null; P.b.clipCut = true; P.b.place(to.x, to.z, .9); P.b.face = .9; } else send(w, n, to); });
}

// ---- joined to the chapter: from the end of chapter2.js, and its address ?from=pell-asks ----
export const fromTop = alone => ({ 'pell-asks': ['pell_asks', 'weighhouse-stage', { ...alone, saw_shirt: true, letter: 'read', sure_herring: .9, theory: 'count', c02_stage: 'middle' }] });
export function joinTop(W, { BOUTS, KINDS, HOW }) {
  KINDS.top = Top; KINDS.again = Again; BOUTS['from-the-top'] = { kind: 'top', parts: TOP }; BOUTS['herring-again'] = { ...PHRASES['herring-again'], kind: 'again', as: 'phrase' };
  HOW['from-the-top'] = 'All of it, from the beginning. Each part has the keys you learned it with.'; HOW['herring-again'] = 'As you learned it, with everybody.';
  const was = W.dancing; W.dancing = function (dt) { follow(this, dt); was.call(this, dt); };
}
