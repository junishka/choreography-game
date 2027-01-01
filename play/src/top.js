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
//   stretch, beat    which stretch of the music it is danced to (STRETCHES in score/score.js), and its seconds to a count, for when there is no sound. The counts of the parts of one stretch add up to the counts of that stretch: the music has the time, and the dance is fitted to it
//   tail    seconds of breath that the music has at the end of the part's last count. She is still in it
//   join    { x, z } in metres, only where the film cuts: how far from where she stood the first frame of this part is put down
//   mark    the chalk mark that this part begins on. One part has it, and the places of all the others follow from it
//   with    1: the porters dance it round her. They walk to their places while the part before it is danced
// Chapter three's stretch would be one line more, with KEYS3 and COUNT3, SUNG3 from its own files (a key tapped while another is held is `tap` in KEYS3, and is asked for here too), and the name of a cue that has that stretch in it, in MUSIC:
//   { frames: [1590, 2182], per: COUNT3, counts: 24, way: 'steps', keys: KEYS3, stretch: 'mooring-noor', beat: SUNG3 },
//
// THE MUSIC is one cue from the first count to the last chord, and begins when she does. She is wherever it is: nothing here counts by itself once it has begun.
// Late costs a wait and never a restart. Up to half a count, the music goes on and she catches it up. After that she stays in the shape she is in, and the music holds with her at the end of its count (score.wait()). With the right key she goes on, the music is told (score.go()), and the two meet on the count it stopped before.
import { afterRest, atRest } from './rest.js';
import { TUNE } from './tuning.js';
import { clamp } from './draw.js';
import { PASSAGE } from './bout.js';
import { HEAD } from './passage.js';
import { COUNT, COUNTS, FROM, TO, SUNG, poseAt } from './clip.js';
import { FIRST, LAST, FIVE, STEP } from './rise.js';
import { Phrase, PHRASES, KEYS, HELD, row } from './phrase.js';
import { heart, BY_HEART } from './heart.js';
import { joinBeside } from './beside.js';
import { PORTERS } from './chapter2-people.js';
import * as watched from './watched.js';
const all = Object(watched), crowd = all.crowd || all.canon; /* who dances Herring round her, and where each begins: what herring-middle uses. w.canon.whole is set in both rounds here, because in them nobody loses the count */

const hold = n => Object.fromEntries(Array.from({ length: n }, (_, i) => [i + 1, { do: i ? 'on' : 'press', key: 'space' }]));
const UP = { 1: { do: 'press', key: 'down', word: 'arm' }, 2: { do: 'on', key: 'down', word: 'leg' }, 3: { do: 'press', key: 'up', word: 'knee' }, 4: { do: 'press', key: 'down', word: 'round' }, 5: { do: 'press', key: 'up', word: 'stand' } }; /* as PARTS and WORDS in rise.js */
const MUSIC = 'top-herring', ONE = { per: 24, stretch: 'laying-out', beat: .8 };
export const TOP = [
  { per: 24, beat: .8, frames: [160, 160], counts: 2, way: 'rest' }, /* two for nothing, before the music */
  { ...ONE, frames: [161, 280], counts: 5, way: 'held', keys: hold(5) },
  { ...ONE, frames: [281, 396], per: 116 / 5, counts: 5, way: 'rest', word: 'arm' },
  { ...ONE, frames: [397, 516], counts: 5, way: 'held', keys: hold(5) },
  { ...ONE, frames: [517, 612], counts: 4, way: 'held', keys: hold(4) },
  { ...ONE, frames: [613, 732], counts: 5, way: 'held', keys: hold(5) },
  { ...ONE, frames: [733, 764], per: 32, counts: 1, way: 'rest' }, /* the balance. On the steps it is 717 to 764, because that round begins again in it; 717 to 732 have just been danced, and here only the rest of it is left */
  { ...ONE, frames: [765, 884], counts: 5, way: 'held', keys: hold(5) },
  { ...ONE, frames: [885, 980], counts: 4, way: 'held', keys: hold(4), tail: 4 / 30 },
  { stretch: 'rise', beat: STEP / 30, frames: [FIRST, LAST], per: STEP, counts: FIVE, way: 'turns', keys: UP },
  { stretch: 'herring', beat: SUNG, frames: [FROM, TO], per: COUNT, counts: COUNTS, way: 'steps', keys: KEYS, join: { x: -.04, z: .03 } /* JOIN in rise.js */, mark: 'four', with: 1 },
];
/* Herring alone, as a run of this kind: two for nothing, and then the last part. It is danced by heart (heart.js) */
const HERRING = [{ per: 24, beat: SUNG, frames: [FROM, FROM], counts: 2, way: 'rest' }, TOP.at(-1)].map(({ join: _, ...p }) => p);
// firm: she moves only while the key is down. late: counts after its number that a key may still come. let: counts before the end that it may be let go of. over: counts after it that it may still be down. lit: which number is lit, against the counts gone by
const WAYS = { held: { firm: 1, late: .5, let: .5, over: .5, lit: -.5 }, turns: { late: .4, let: .4, swap: 1, lit: 0 }, steps: { late: .5, let: 1.5, over: .5, lit: .5 }, rest: { lit: 0 } };
const SLACK = .12, NAME = { up: '↑', down: '↓', left: '←', right: '→', space: 'space' };

// ---- a list of parts made into one line of counts, g, from 0: what is asked at which count, and what is written on the slip ----
function lay(parts) {
  const asks = [], cells = []; let g = 0;
  parts = parts.map(p => { const q = { ...p, at: g, end: g + p.counts, W: WAYS[p.way] }; g = q.end; return q; });
  parts.forEach((p, i) => {
    const K = p.keys || {}, W = p.W, put = (o, n) => asks.push({ at: p.at + n - 1, W, late: W.late, ...o });
    for (let n = 1; n <= p.counts; n++) {
      const e = K[n]; if (!e) continue; if (e.do === 'press' || e.do === 'on' && n === 1) { let to = n + 1; while (K[to]?.do === 'on') to++; const before = asks.at(-1); put({ do: 'press', key: e.key, to: p.at + to - 1, early: W.swap ? W.late : !W.firm || before?.at > p.at + n - 1.01 ? .5 : 0, ...((W.firm || n === 1 && parts[i - 1]?.W.firm) && { late: SLACK, grace: .4 }) }, n); /* after a hold of chapter one's she stands until the next key is down, and it is late after half a count. A tenth of a second late is on time, and nothing is seen of it */ if (W.firm) { const on = to > p.counts && parts[i + 1]?.way === 'rest'; put({ do: 'free', key: e.key, late: on ? W.over : SLACK, grace: on ? 0 : .4 }, to); } /* with nothing to press after it, she needn't stop for a key that is a little late up */ }
      if (e.do === 'on' && e.tap) put({ do: 'tap', key: e.tap }, n); if (e.do === 'free') put({ do: 'free', key: e.key, late: W.over }, n); if (e.do === 'tap') { if (e.free) put({ do: 'free', key: e.free, late: W.over }, n); put({ do: 'tap', key: e.key }, n); } if (e.do === 'nothing') put({ do: 'off', late: .25 }, n);
    }
    for (let n = 1; n <= p.counts; n++) cells.push({ p, n });
  });
  return { parts, asks, cells, end: g };
}

export class Top extends Phrase {
  constructor(w, id, data, o) {
    super(w, id, { ...data, counts: [1, COUNTS] }, o); this.data = data; Object.assign(this, lay(data.parts), { g: 0, k: 0, grip: null, cued: 0, silent: 0, order: [], slow: 0, waits: 0, frames: [], met: [] });
    const m = w.set.marks[this.parts.find(p => p.mark).mark]; let x = m.x, z = m.z, i = this.parts.findIndex(p => p.mark); /* from her mark back to where she has to begin, and on from it to whatever comes after */
    const own = (w, q) => { if (PASSAGE.mends.some(([a, b]) => this.f > a && this.f < b)) w.passage.calm(w.passage.frame(this.f, q, PASSAGE), HEAD); }; /* the frames in which the tracker lost her, mended as they are on the steps */
    const place = (x, z, ref) => ({ x, z, ref, turn: 0, scale: 1, own }), T = new Float32Array(w.m.n * 3), at = (P, f) => poseAt(w, f, P, T);
    this.f = 0; let P = this.parts[i].place = place(x, z, this.parts[i].frames[0]); for (let j = i; j > 0; j--) { const p = this.parts[j], q = this.parts[j - 1]; if (p.join) { const s = at(P, p.frames[0]); P = place(s.x - p.join.x, s.z - p.join.z, q.frames[1]); } q.place = P; }
    P = this.parts[i].place; for (let j = i + 1; j < this.parts.length; j++) { const p = this.parts[j]; if (p.join) { const s = at(P, this.parts[j - 1].frames[1]); P = place(s.x + p.join.x, s.z + p.join.z, p.frames[0]); } p.place = P; }
    const f0 = this.parts[0].frames[0], s = at(this.parts[0].place, f0); this.place = { x: s.x, z: s.z, ref: f0, turn: 0, scale: 1 };
    this.wall = -1e9; for (const p of this.parts.slice(0, this.parts.findIndex(p => p.with) - 1)) for (let f = p.frames[0]; f <= p.frames[1]; f += 3) { poseAt(w, f, p.place, T); for (let j = 0; j < T.length; j += 3) this.wall = Math.max(this.wall, T[j] / 1000); } this.wall += .3; /* the furthest that a hand or a foot of hers comes, and past it: nobody stands behind any of it */
    this.box = [1e9, -1e9]; for (const p of this.parts) if (!p.with) for (let f = p.frames[0]; f <= p.frames[1]; f += 4) { const s = at(p.place, f); this.box = [Math.min(this.box[0], s.x), Math.max(this.box[1], s.x)]; } /* how far she goes before the others come in: the picture holds all of it, and stays still */
    this.music = data.music || MUSIC; this.near_ = data.near; if (this.near_) { w.topped = null; w.canon = null; gather(w); } else aside(w, this.wall); /* near: it is Herring alone, and they are round her from the first count */ w.sound.cue('off'); this.memory = .45; /* she has learned all of it, and it is not yet one thing */
  }
  get part() { return this.parts.find(p => this.g < p.end - 1e-6) || this.parts.at(-1); }
  frame(g = this.g) { const p = this.parts.find(p => g < p.end - 1e-6) || this.parts.at(-1); return clamp(p.frames[0] + (g - p.at) * p.per, ...p.frames); }

  // ---- the hands ----
  key(k, on) {
    this.order = this.order.filter(q => q !== k); if (on) this.order.push(k); if (this.over || !on) return;
    if (TUNE.pressMode && this.running) { /* once to begin a hold, once to end it */ const V = this.virtual ||= {}, A = this.asks.slice(this.k).find(a => a.do === 'press' || a.key === k); if (V[k]) V[k] = false; else if (this.grip?.key === k /* let go of too soon, and taken again */ || A?.do === 'press' && A.key === k) this.virtual = { [k]: true }; }
    if (this.state === 'ready') { if (k === 'space') { if (this.clear()) this.set(); else this.asked1 = 1; } else if (k === 'left' || k === 'right') { this.state = 'place'; this.w.b.clip = null; this.w.keys[k] = true; } return; } /* walking off is always allowed */
    const A = this.asks.slice(this.k).find(a => a.do !== 'free'); if (this.running && A?.do === 'tap' && A.key === k && this.g >= A.at - .5) A.hit = 1;
  }
  down1(k, swap) { return TUNE.pressMode ? !!this.virtual?.[k] : !!HELD[k] && (!swap || this.order.filter(q => HELD[q]).at(-1) === k); } /* swap: of the arrows that are down, the last one pressed */
  clear() { return !walking(this.w) || this.wait > 8; } /* everybody is at the wall */
  set() { this.state = 'run'; this.clock = -.08; this.w.sound.eleven(null); this.w.sound.make('breath', { level: .4 }); }
  // what is asked now, and how far she may go: the count she has to stop at until it is done, and what is wrong if she is there
  asked() { // { stop: the count, what is wrong, key, grace: how long nothing is said of it, creep: she sinks a little further into the shape }
    const W = this.part.W, creep = !W.firm;
    for (let i = 0; i < 12; i++) {
      const G = this.grip, A = this.asks[this.k];
      if (G && !this.down1(G.key, G.W.swap)) {
        if (this.g < G.at - 1e-6) { this.k = this.asks.indexOf(G); this.grip = null; continue; } /* taken before its count and let go of again before it: nothing has been done too soon, it is only asked for still */
        if (this.g < G.to - G.W.let - 1e-6) return { stop: this.g, what: 'early', key: G.key, at: Math.min(Math.floor(this.g + 1e-6), G.to - 1), grace: 0, creep }; this.grip = null; continue;
      }
      if (G?.W.swap && this.g >= G.to - 1e-6) { this.grip = null; continue; }
      if (!A) return null; const S = { stop: A.at + A.late, what: 'late', key: A.key, at: A.at, grace: A.grace || 0, creep: creep && !A.grace };
      if (A.hit) { this.k++; continue; }
      if (A.do === 'free') { const N = this.asks[this.k + 1]; if (!G || G.to > A.at + .01) { this.k++; continue; } if (N?.do === 'press' && N.key !== G.key && this.g >= N.at - N.early && this.down1(N.key, N.W.swap)) { this.grip = null; continue; } /* the next key is down already */ return { ...S, what: 'long', at: A.W.firm ? A.at - 1 : A.at }; }
      if (A.do === 'off') { if (this.g >= A.at - .5 && !this.any()) { this.k++; continue; } return { ...S, what: 'bow', creep: false }; }
      if (A.do === 'press') { if (this.g >= A.at - A.early - 1e-6 && this.down1(A.key, A.W.swap)) { this.grip = A; this.k++; continue; } } /* let go of on the last number, she goes on to the end of it */
      return S;
    }
  }

  // ---- the music ----
  // where it is: { G: its count, on the line of counts that the run is, still: in the breath at the end of a stretch, held: it is holding, start: when the hold begins or began, end: when it goes on, next: when its next count is, each: milliseconds to a count }. Null when there is no telling
  read() {
    if (this.silent) { const P = this.page, each = this.part.beat * 1000; return { G: this.clock, held: P.held, start: P.start, end: P.end, next: P.t + (Math.floor(this.clock + 1e-6) + 1 - this.clock) * each, each }; }
    const s = this.w.sound, c = s.playing(this.music) && s.score?.context?.state === 'running' ? s.score.clock() : null; if (!c?.stretch) return null;
    const own = this.parts.filter(p => p.stretch === c.stretch), at = own[0].at, last = own.at(-1), stretched = c.count === c.of && last.tail ? 1 + last.tail / c.countSeconds : 1, f = Math.min(1, c.countPhase * stretched);
    return { G: at + c.count - 1 + (c.started ? f : 0), begun: c.started, still: stretched > 1 && f === 1, held: c.waiting, start: c.waitHeardAt, end: c.resumeHeardAt, next: c.nextCountHeardAt, each: c.countSeconds * 1000 };
  }
  get stands() { return !this.over && !this.taken && this.g < this.parts[0].counts - 1; } /* she stands until the last count before the first, and then goes into the shape that it begins in (rest.js) */
  get moment() { return this.silent ? this.page.t : performance.now(); }
  begin() { const s = this.w.sound; this.cued = 1; this.lost = 0; if (s.score?.context?.state === 'running') s.cue(this.music, { from: 0, now: true, memory: 'follow' }); else this.mute(); } /* on the first press */
  mute() { this.silent = 1; this.page = { t: 0, held: false, start: null, end: null, B: null }; this.w.sound.cue('off'); } /* no sound is let in, or it has gone: the page keeps the count, and holds it in the same way */
  tick(dt) {
    const p = this.part, first = this.parts[1].at; if (!this.cued) { const c = Math.floor(this.clock); this.clock = Math.min(first, this.clock + dt / p.beat); if (Math.floor(this.clock) > c && this.clock < first) this.w.sound.make('knuckle', { level: .25 }); return; }
    if (this.silent) { const P = this.page; P.t += dt * 1000; if (P.end != null && P.t >= P.end) { P.held = false; P.start = P.end = P.B = null; } if (!P.held) { this.clock += dt / p.beat; if (P.B != null && this.clock >= P.B) { this.clock = P.B; P.held = true; } } return; }
    const m = this.read(); if (!m) { if ((this.lost += dt) > 1.5) this.mute(); return; } this.lost = 0; if (!m.begun || m.held) { this.clock = m.G; return; }
    const c = this.clock + dt / p.beat, d = m.G - c, q = dt * (.6 + 2 * Math.abs(d)); this.clock = Math.abs(d) > 1 ? m.G : c + clamp(d, -q, q); if (m.still) this.clock = Math.min(this.clock, m.G); /* the sound's own clock moves in small jumps, and the page may stop for a moment. She doesn't jump: she is on it again within the count */
  }
  hold() { // the music is to stop at the end of its count, and with it at the end of the next one if this one is nearly over. B: the count it will go on with
    const m = this.read(); if (!m) return; let B = m.held ? m.G : Math.floor(m.G + 1e-6) + 1, at = m.held ? m.end : m.next; let start;
    if (this.silent) { const P = this.page; P.B = B; P.start = at; P.end = null; if (P.held) { P.B = B + 1; P.start = at + m.each; P.held = false; B++; } start = P.start; } else start = this.w.sound.score.wait(); if (start == null) return;
    if (!this.silent) for (let t = at ?? start; B < this.end; B++) { const each = this.parts.find(p => B < p.end).beat * 1000; if (start - t < each / 2) break; t += each; }
    this.waiting = { B, k: 0 };
  }
  back(dt) { // she is dancing again. The music goes on at the first of its counts that she can be there for without hurrying: how far she has got by now
    const W = this.waiting, m = this.read(); if (!m) return this.g; if (m.held) W.B = m.G; if (W.told && !m.held && m.start == null) { this.waiting = null; return this.clock; }
    const now = this.moment; let to = m.end; if (to == null) {
      const late = 90 + (this.silent ? 0 : this.w.sound.score.latency() * 1000), at = k => m.start + k * m.each; if (!W.k || at(W.k) < now + late) { W.k = Math.max(1, Math.ceil((now + late - m.start) / m.each)); while ((W.B - this.g) / ((at(W.k) - now) / m.each) > 1.5) W.k++; }
      to = at(W.k); if (now >= at(W.k - 1) + 20) { W.told = 1; if (this.silent) this.page.end = to; else to = this.w.sound.score.go() ?? to; }
    }
    return this.g + Math.max(0, W.B - this.g) * clamp(dt * 1000 / Math.max(1, to - now + dt * 1000));
  }
  run(dt, was) { // was: the music's count a moment ago
    const p = this.part, S = this.asked(), g0 = this.g, H = this.hang; for (const k in HELD) if (HELD[k]) this.idle = 0;
    if (!this.cued && this.clock >= this.parts[1].at - .1 && this.down1(this.asks[0].key)) this.begin();
    if (H) { // she stands in the shape she is in
      H.t += dt; if (!S || S.stop > this.g + 1e-6) { this.hang = null; if (!this.waiting) { let m = Math.ceil(this.g + .25); while (m <= this.clock || (m - this.g) / (m - this.clock) > 1.6) m++; this.go = m; } }
      else { if (S.what !== H.what || S.at !== H.at) Object.assign(H, S, { said: 0 }); if (H.creep) { this.slow *= Math.exp(-5 * dt); this.g += this.slow * dt / p.beat; } if (!H.said && (!this.cued ? H.t > .4 : this.waiting || this.clock - this.g >= H.grace)) { H.said = 1; this.waits++; if (this.cued && !this.waiting) this.hold(); } }
      if (this.hang) return;
    }
    let to = this.clock; if (this.waiting) to = this.back(dt); else if (this.go) { const m = this.go; to = was < m ? this.g + (m - this.g) * clamp((this.clock - was) / (m - was)) : this.clock; if (this.clock >= m) { this.go = null; to = this.clock; } } to = Math.max(g0, to);
    const stop = S ? Math.max(S.stop, g0) : 1e9; if (S && to > stop - 1e-9) { this.g = stop; this.hang = { ...S, t: 0, said: 0 }; this.go = null; this.slow = .6; if (this.waiting?.told) this.waiting = null; } else this.g = to;
    const q = this.part; if (q !== p && q.stretch) this.due = q; if (this.waited && !this.waiting) this.due ||= q; this.waited = !!this.waiting; if (this.due && !this.hang && !this.waiting && !this.go) { const m = this.read(); if (m) this.met.push([this.due.frames[0], this.g - this.due.at + 1, this.g - m.G]); this.due = null; } /* for the check: how far she is from the music where a part begins, and after a wait */
    if (this.g >= this.end - .05 && this.k >= this.asks.length) this.finish(null);
  }
  update(dt) {
    const w = this.w; if (this.over) { this.show(); return; } this.idle += dt;
    if (this.state !== 'run') { const s = this.state; this.wait = (this.wait || 0) + dt; if (s === 'ready' && this.asked1 && this.clear()) this.set(); else if (s === 'place') { const b = w.b, dx = this.place.x - b.x, dz = this.place.z - b.z, dir = w.keys.left || w.keys.right; this.near = Math.abs(dx) < .45; if (this.near && !dir) { b.face = w.passage.heading(w.m.at(this.place.ref / w.m.fps)); const k = Math.min(1, dt * 6); b.x += dx * k; b.z += dz * k; if (Math.hypot(dx, dz) < .05) this.state = 'ready'; } } }
    else { const was = this.clock; this.tick(dt); this.run(dt, was); this.memory += ((this.hang?.said ? .6 : .45 * (1 - this.g / this.end)) - this.memory) * (1 - Math.exp(-3 * dt)); this.w.sound.memory(this.memory); }
    this.others(); this.show();
  }
  others() { // everybody watches her, until it is Herring. They walk to their places while she gets up
    const w = this.w, b = w.b, q = this.parts.find(p => p.with), c = q ? this.g - q.at + 1 : -99; for (const n of PORTERS) { const P = w.people[n]; if (P && !P.gone) P.b.look = this.canon_ ? null : { x: b.x, y: b.gy + 1.2, z: b.z }; } if (!q || !this.running) return;
    if (!this.called && !this.near_ && this.g >= this.parts[this.parts.indexOf(q) - 1].at) { this.called = 1; gather(w); }
    if ((this.called || this.near_) && !this.canon_ && c > -2.4 && (c > .4 || !walking(w))) { this.canon_ = w.canon = { c, whole: 1, numbers: () => [] }; } if (this.canon_ && w.canon === this.canon_) w.canon.c = c;
  }
  show() { const b = this.w.b; if (this.state === 'place' || this.over || this.stands) { if (b.clip?.own === this) b.clip = null; return; } const p = this.part; this.f = this.frame(); const moving = this.running && !this.over && !this.hang; if (this.running) this.frames.push(this.f); b.clip = { f: this.f, place: p.place, own: this, loud: moving ? .4 : 0 }; }
  finish(v) { if (this.over) return; const w = this.w; this.g = this.end; this.over = 'done'; w.keys.left = w.keys.right = false; after(w); afterRest(w, 1.6, () => { this.done = w.t; this.o.finish(v); }, () => this.ended()); }
  ended() { return !(this.canon_ && this.w.canon === this.canon_); } /* the others are done too: follow() */ /* the last chord is heard before anybody speaks */
  mark() { if (this.over) return; const w = this.w, b = w.b; this.over = 'done'; w.sound.cue('off'); b.clip = null; b.release(); if (this.canon_ && w.canon === this.canon_) { for (const n of PORTERS) { const q = w.people[n]?.b; if (q?.clip?.own === w.canon) q.clip = null; } w.canon = null; } after(w); afterRest(w, 1, () => this.o.finish(null)); } /* fifty seconds of it with nothing to press would be watching, so it counts as done: she stands up out of it where she is, and they walk back to the wall */
  kept() { return { over: !!this.over }; } // for a saved game: a run broken off begins again from the top
  take({ over }) { if (!over) return; this.over = 'done'; this.w.after_(.4, () => { after(this.w); this.o.finish(null); }); }
  view() { const w = this.w, z = this.place.z; if (this.part.with || this.state === 'place' && Math.abs(w.b.x - this.place.x) > 1.2) /* or she isn't there yet: the picture goes with her */ return super.view(); return w.hold_([[{ x: this.box[0], z }, 1.05, 0], [{ x: Math.max(this.box[1], this.wall), z }, 0, 1.1]], .52); }

  // ---- the slip: the numbers of the whole run, on a band that goes along with her ----
  lit() { const p = this.part, k = Math.floor(this.g + p.W.lit + 1e-6), q = this.cells[k]?.p; return k < p.at ? q?.W.firm ? k : -1 : Math.min(k, this.end - 1); } /* chapter one's numbers are lit as the count is over, and so the last one still is a little into what comes next */
  strip() {
    const [say, names] = this.telling(), g = Math.min(Math.floor(this.g + 1e-6), this.end - 1), at = names ?? g, list = [], run = this.running && !this.over, lit = !run ? -1 : names ?? this.lit();
    for (const p of this.parts) {
      if (!p.keys) for (let n = 1; n <= p.counts; n++) list.push({ n: p.at + n > 2 ? '·' : ['7', '8'][n - 1], word: n === 1 && p.word || '', lit: lit === p.at + n - 1, was: run && p.at + n - 1 < Math.max(at, lit), bar: null });
      else for (const q of row(p.keys, 1, p.counts, lit >= p.at && lit < p.end ? lit - p.at + 1 : 0, n => run && p.at + n <= at + (p.W.firm ? 0 : 1) && p.at + n - 1 < this.g + p.W.lit && (lit < 0 || p.at + n - 1 < lit))) { const B = q.bar, e = p.keys[+q.n]; if (B?.kind === 'hold' && B.span === 1) B.text = NAME[e.key]; if (e.tap) q.word = NAME[e.tap] + ' ' + q.word; list.push(q); }
    }
    return { list, say, at: g }; /* all of the run, one long band: roll.js shows the part of it that she is in, and what comes next */
  }
  saying() { return this.telling()[0]; }
  // one short thing at a time, in the words of the rounds it was learned in, and the count that it is about: that is the one lit, always. No count is given for what goes for the whole of a hold
  telling() {
    if (this.over) return ['']; const press = TUNE.pressMode, Hold = press ? 'Press' : 'Hold', hold = Hold.toLowerCase(); if (this.state === 'place') return [this.near ? '' : 'Walk to the cross on the floor.']; if (this.state === 'ready') return [this.clear() ? 'Press space to stand ready.' : 'They are going to the wall.'];
    const H = this.hang, G = this.grip, g = this.g, A = this.asks[this.k], N = this.asks.slice(this.k).find(a => a.do !== 'free' || !G || a.at < G.to - .01), ask = a => [`${a.do === 'press' ? Hold : 'Press'} ${NAME[a.key]}.`, a.at];
    if (H && (H.said || H.what !== 'late')) return [H.what === 'early' ? `Too soon. ${Hold} ${NAME[H.key]} again.` : H.what === 'long' ? press ? `Press ${NAME[H.key]} again to let go.` : N && N.do !== 'off' && !H.W?.firm && !this.part.W.firm && N.at <= H.at + .01 ? `Let go of ${NAME[H.key]}, and ${N.do === 'press' ? hold : 'press'} ${NAME[N.key]}.` : 'Let go.' : H.what === 'bow' ? 'Take your hands off the keys.' : ask(A)[0], H.at];
    if (G) {
      const left = G.to - g, P = this.asks.slice(this.k).find(a => a.do === 'press'), T = !press && !G.W.firm && !G.W.swap && this.asks.slice(this.k).find(a => a.do !== 'free' && a.at <= G.to + .01), keep = [press ? '' : `Keep holding ${NAME[G.key]}.`, Math.min(Math.max(this.lit(), G.at), G.to - 1)];
      if (A?.do === 'tap') return A.at - g >= .5 ? keep : A.at > G.to - .01 ? ask(A) : [`${press ? 'With' : 'Keep holding'} ${NAME[G.key]}, press ${NAME[A.key]}.`, A.at]; /* two keys at once: the one that stays down is said too, as in the rounds */ if (left >= .5) return keep; if (G.W.swap && P?.at === G.to) return P.key === G.key ? keep : [`Now ${hold} ${NAME[P.key]}.`, P.at]; if (G.W.swap) return keep;
      if (T && T.do !== 'off') return [`Let go of ${NAME[G.key]}, and ${T.do === 'press' ? hold : 'press'} ${NAME[T.key]}${T.key === G.key ? ' again' : ''}.`, T.at]; /* the count that is lit says what is to be pressed on it, and not only what is to be let go of */
      return [press ? G.W.firm ? 'Press now.' : `Press ${NAME[G.key]} again to let go.` : 'Let go.', G.W.firm ? G.to - 1 : Math.min(G.to, this.end - 1)];
    }
    if (!N) return ['']; const wait = N.at - g; if (N.do === 'off') return wait < .5 && this.any() ? ['Let go.', N.at] : ['']; if (g < 2 - 1e-6 && !this.cued) return g < 1 ? ['Seven.', 0] : [`Eight. Then ${hold} ${NAME[N.key]}.`, 1];
    return wait < .5 ? ask(N) : [this.part.way === 'rest' ? 'Nothing to press.' : ''];
  }
}

// ---- Herring once more: the round as it is, once the porters are back in their places ----
export class Again extends Phrase {
  constructor(w, id, data, o) { super(w, id, data, o); this.canon_ = w.canon; if (w.canon) w.canon.whole = 1; w.canon = null; gather(w); }
  key(k, on) { if (this.there || on && this.state === 'ready' && k !== this.keys[this.c0].key || TUNE.pressMode && !on) super.key(k, on); }
  update(dt) { const w = this.w, k = this.keys[this.c0].key; this.waited = (this.waited || 0) + dt; if (!this.there && (!walking(w) || this.waited > 7)) { this.there = 1; w.canon = this.canon_; } if (this.there && this.state === 'ready' && !TUNE.pressMode && HELD[k]) super.key(k, true); /* held already while they walked: it begins when they are there */ super.update(dt); }
  mark() { if (!this.there) { this.waited = 99; } super.mark(); }
  finish(v) { if (this.over) return; super.finish(v); this.data = { ...this.data, canon: false }; after(this.w); } /* she is done, and they go on by themselves to the end of theirs: follow() */
  ended() { return this.w.canon !== this.canon_; }
  saying() { return !this.there && this.state === 'ready' ? 'They are going to their places.' : super.saying(); }
}
PHRASES['herring-again'] = { counts: [1, 13], cue: 'learn-herring', canon: true, mark: 'four' };

// ---- the porters, before and after ----
const walking = w => PORTERS.some(n => w.walks?.[n]);
const send = (w, n, to) => { const P = w.people[n]; if (!P || P.gone) return; P.path = null; w.goes(n, null); w.goes(n, { v: 1.75, ...to, free: 1 }); }; /* free: round one another and round her, and not straight through (roam() in chapter2-walk.js) */
const gather = w => { for (const o of crowd(w, -9)) send(w, o.who, { x: o.x, z: o.z, face: .4 }); send(w, 'Casimir', { x: 9.7, z: .6, face: Math.PI - .4, v: 1.3 }); }; /* he goes where he goes for herring-middle */
const slots = x0 => PORTERS.map((_, i) => ({ x: x0 + i * .36, z: i % 2 ? .85 : .6 }));
function aside(w, x0) { // they stand along the wall from x0 on, which is past anything of hers, and walk there. Whoever is nearest to it stands nearest
  const S = slots(x0); w.goes('Casimir', null); w.canon = null; w.topped = { wait: 0, wall: x0 };
  PORTERS.map(n => [n, w.people[n]]).filter(q => q[1] && !q[1].gone).sort((a, b) => a[1].b.x - b[1].b.x).forEach(([n, P], i) => { w.goes(n, null); P.b.clip = null; const b = P.b, to = S[i]; if (Math.hypot(b.x - to.x, b.z - to.z) > .08) send(w, n, { ...to, face: Math.PI - .7 }); else b.face = Math.PI - .7; });
}
const after = w => { w.topped = { end: 1, wait: 0, wall: w.topped?.wall ?? 3.6 }; }; /* she has done: they finish what they are in, and go back to the wall */
function follow(w, dt) { // every frame, before the clips are put on
  const T = w.topped; if (!T) return; for (const P of Object.values(w.people || {})) { const b = P.b; if (!b.clip && !b.clipWas && !b.clipFade) b.clipShown = null; } if (!w.b.clip && !w.b.clipWas && !w.b.clipFade) w.b.clipShown = null; /* into the next dance they go from how they stand now, and not from the last thing they danced */
  if (!T.end || w.bout && !w.bout.over) return; if (w.watch) { w.canon = w.topped = null; return; }
  if (w.canon) { const L = crowd(w, w.canon.c); if (L.some(o => 1 - o.late < 13.95)) { w.canon.c += dt / SUNG; return; } for (const o of L) { const b = w.people[o.who].b; if (b.clip?.own === w.canon) b.clip = null; } w.canon = null; }
  if ((T.wait += dt) < .7 || T.wait < 3 && !atRest(w)) return; T.end = 0; const S = slots(T.wall); PORTERS.map(n => [n, w.people[n]]).filter(q => q[1] && !q[1].gone).sort((a, b) => a[1].b.x - b[1].b.x).forEach(([n, P], i) => { P.b.look = null; send(w, n, { ...S[i], face: 2.4, v: 1.4 }); });
}

// ---- joined to the chapter: from the end of chapter2.js, and its address ?from=pell-asks ----
export const fromTop = alone => ({ 'pell-asks': ['pell_asks', 'weighhouse-stage', { ...alone, saw_shirt: true, letter: 'read', sure_herring: .9, theory: 'count', c02_stage: 'middle' }] });
export function joinTop(W, { BOUTS, KINDS, HOW }) {
  joinBeside(W); KINDS.top = Top; KINDS.again = Again; KINDS.heart = heart(Top); BOUTS['herring-heart'] = { kind: 'heart', parts: HERRING, music: 'heart-herring', near: 1 }; BOUTS['top-heart'] = { kind: 'heart', parts: TOP }; HOW['herring-heart'] = HOW['top-heart'] = BY_HEART; BOUTS['from-the-top'] = { kind: 'top', parts: TOP }; BOUTS['herring-again'] = { ...PHRASES['herring-again'], kind: 'again', as: 'phrase' };
  HOW['from-the-top'] = 'Each part has the keys you learned it with.'; HOW['herring-again'] = 'As you learned it, with everybody.';
  const was = W.dancing; W.dancing = function (dt) { follow(this, dt); was.call(this, dt); };
}
