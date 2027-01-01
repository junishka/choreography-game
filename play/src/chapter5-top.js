// "From the top", in the hall: everything Berit has got back so far in one run, frames 161 to 2932. It is chapter two's run (top.js) with three things after it:
//   Mooring, her half   1590 to 2182, with the keys of chapter three
//   Mooring, his half   2183 to 2561, with the keys of chapter four
//   Ebb                 2562 to 2932. It isn't counted as the rest is, so it is a round of its own (Phrase5) that takes over in the middle of the movement: this.inner5. To let go of the last hold is the first breath out
// The music: the cue `top-ebb` when the score has one. Until then `top-mooring-piet` plays to the end of his half, and Ebb is danced to the breath alone
import { TUNE } from './tuning.js';
import { Top, TOP } from './top.js';
import { heart } from './heart.js';
import { KEYS3, HELD3, row3 } from './chapter3-phrase.js';
import { COUNT3, COUNTS3, SUNG3, FROM3, TO3 } from './chapter3-clip.js';
import { KEYS4, COUNT4, SUNG4 } from './chapter4-phrase.js';
import { Phrase5, PHRASES5, fits5 } from './chapter5-phrase.js';
import { pose5, begins5, SUNG5, FIRST5 } from './chapter5-clip.js';
import { step5, at5 } from './chapter5-move.js';

const HIS = { stretch: 'mooring-piet', beat: SUNG4 }, NEXT = { 1: { do: 'press', key: 'left', word: 'over' }, 2: { do: 'on', key: 'left' }, 3: { do: 'on', key: 'left' }, 4: { do: 'press', key: 'right', word: 'back' }, 5: { do: 'on', key: 'right' } }; /* NEXT: the first of Ebb, to be seen coming */
const PARTS = [
  ...TOP.map(({ mark, with: _, ...p }) => p),
  { frames: [FROM3, TO3], per: COUNT3, counts: COUNTS3, way: 'steps', keys: KEYS3, stretch: 'mooring-noor', beat: SUNG3, mark: 'mooring' },
  { ...HIS, frames: [TO3, TO3 + 1], per: .5, counts: 2, way: 'rest' }, /* the film is cut here, and a piece of the movement with it: she comes round into the next shape in two counts */
  { ...HIS, frames: [2183, FIRST5 - 1], per: COUNT4, counts: 16, way: 'steps', keys: KEYS4 },
];
const HALL = { left: -2.16, right: 5.15 }; /* how far her feet go to each side of where she begins, over the whole of it, in metres */

export class Top5 extends Top {
  constructor(w, id, data, o) {
    w.goes ||= () => {}; const D = w.set.dance; w.set.marks = { mooring: { x: D.x, z: D.z } }; super(w, id, { parts: PARTS, ...data }, o); delete w.set.marks; w.topped = null;
    const cues = w.sound.score?.listCues?.() || {}; this.cue5 = ['top-ebb', 'top-mooring-piet'].find(c => cues[c]) || 'top-mooring-noor'; this.full5 = this.cue5 !== 'top-mooring-noor'; /* whether it goes on to the end of what is counted */
    for (const P of new Set(this.parts.map(p => p.place))) { const own = P.own; P.own = (w, q, f) => { if (f < FROM3) own(w, q); }; }
    { const s = begins5(w, this.parts[0].frames[0], this.parts[0].place), dx = (w.set.width + (w.set.from || 0)) / 2 - (s.x + (HALL.left + HALL.right) / 2), dz = (w.set.top5 ?? 2.75) - s.z; for (const P of new Set(this.parts.map(p => p.place))) { P.x += dx; P.z += dz; } } /* all of it in the middle of the hall */
    this.last = this.parts.at(-1); this.moor = this.parts.find(p => p.stretch === 'mooring-noor'); this.stand = this.startAt = begins5(w, this.parts[0].frames[0], this.parts[0].place); this.z5 = this.stand.z; w.line5?.(); /* the six go and stand along the lifts */
  }
  key(k, on) { if (this.inner5) return this.inner5.key(k, on); super.key(k, on); if (this.state === 'place') { this.w.b.clip5 = null; this.walkIn = null; } }
  down1(k, swap) { return TUNE.pressMode ? !!this.virtual?.[k] : !!HELD3[k] && (!swap || this.order.filter(q => HELD3[q]).at(-1) === k); }
  held(k) { return TUNE.pressMode ? !!this.virtual?.[k] : !!HELD3[k]; }
  any() { return TUNE.pressMode ? Object.values(this.virtual || {}).some(Boolean) : ['left', 'right', 'up', 'down', 'space'].some(k => HELD3[k]); }
  clear() { return !!this.came || (this.wait || 0) > 14; }
  begin() { const s = this.w.sound; this.cued = 1; this.lost = 0; if (s.score?.context?.state === 'running') s.cue(this.cue5, { from: 0, now: true, memory: 'follow' }); else this.mute(); }
  read() {
    if (this.silent) return super.read(); const s = this.w.sound, c = s.playing(this.cue5) && s.score?.context?.state === 'running' ? s.score.clock() : null; if (!c?.stretch) return null; const own = this.parts.filter(p => p.stretch === c.stretch);
    if (!own.length) return { G: this.end + (c.count - 1 + (c.started ? c.phase : 0)) / 2, begun: c.started, still: false, held: c.waiting, start: c.waitHeardAt, end: c.resumeHeardAt, next: c.nextCountHeardAt, each: c.countSeconds * 1000 };
    const at = own[0].at, last = own.at(-1), stretched = c.count === c.of && last.tail ? 1 + last.tail / c.countSeconds : 1, f = Math.min(1, c.countPhase * stretched); return { G: at + c.count - 1 + (c.started ? f : 0), begun: c.started, still: stretched > 1 && f === 1, held: c.waiting, start: c.waitHeardAt, end: c.resumeHeardAt, next: c.nextCountHeardAt, each: c.countSeconds * 1000 };
  }
  tick(dt) { // where the music ends and the dance doesn't, the page goes on with the count
    if (this.cued && !this.silent && !this.full5 && !this.waiting && this.clock > this.moor.end - .06) { this.silent = 1; this.page = { t: 0, held: false, start: null, end: null, B: null }; this.w.after_(2.5, () => { if (this.w.sound.playing(this.cue5)) this.w.sound.cue('off'); }); } super.tick(dt);
  }
  update(dt) {
    const w = this.w, b = w.b; if (this.inner5) { this.inner5.update(dt); return; } if (!this.over && !this.came) this.came = !w.backs5 || w.backs5.there(dt) ? 1 : 0;
    if (this.state !== 'place' || this.over) { super.update(dt); return; } this.wait = (this.wait || 0) + dt; const dir = w.keys.left || w.keys.right; this.near = Math.abs(this.stand.x - b.x) < .55;
    if (!this.near || dir) this.walkIn = null; else if (step5(w, b, this.walkIn ||= { ...this.stand, v: 1.1 }, dt) && at5(b, this.stand)) this.state = 'ready'; this.others(); this.show();
  }
  get c() { return this.g - (this.moor?.at ?? 1e9) + 1; } set c(_) {} /* where she is in Mooring's own count */
  others() { const P = this.w.people?.Sunniva; if (P && !P.gone && !this.w.walks5?.Sunniva) P.b.look = { x: this.w.b.x, y: 1.2, z: this.w.b.z }; }
  show() { const b = this.w.b; if (this.inner5 || this.state === 'place' || this.over === 'done' && !b.clip5) return; const first = this.parts[1].at, lead = this.data.rests && this.g < first; if (lead && (this.state === 'ready' || this.g < first - 1.02)) { b.clip5 = null; b.face = this.stand.face; return; } /* at rest, until the last count before the first */ const p = this.part; this.f = this.frame(); const moving = this.running && !this.over && !this.hang; if (this.running) this.frames.push(this.f); b.clip5 = { f: this.f, place: p.place, own: this, loud: moving ? .4 : 0, join: 1, ...(lead ? { into: Math.max(.2, (first - this.g) * this.parts[0].beat) } : null), end: this.over ? this.last.frames[1] : 0 }; }
  // the last count of his half is over, and she is in the first shape of Ebb
  // The run ends a twentieth of a count early (Top.run), which is a frame or two of the dance, and Ebb has a clock of its own: so Ebb is told how far short of its first frame she is (seam), and makes it up within its first pulse. She isn't put there in one step
  finish() {
    if (this.over || this.inner5) return; const L = this.last, f = Math.min(FIRST5, L.frames[0] + (this.g - L.at) * L.per); if (this.w.b.clip5) this.w.b.clip5.f = f; const w = this.w, by = this.data.kind === 'heart' || this.data.heart, o = { ...this.o, finish: () => {} }; this.g = this.end; this.frames.push(FIRST5); if (this.cue5 === 'top-mooring-piet') w.after_(3, () => { if (w.sound.playing(this.cue5)) w.sound.cue('off'); });
    if (this.waiting && !this.silent) w.sound.score?.go({ by: 'pulse' });
    const P = this.last.place, I = this.inner5 = new Phrase5(w, this.id, { ...PHRASES5['ebb-six'], pace: SUNG5, cue: null, follow: this.cue5 === 'top-ebb' ? this.cue5 : null, off: {}, place: P, from: 1, seam: Math.max(0, Math.min(3, FIRST5 - f)), heart: by ? 1 : 0, kind: this.data.kind }, o); if (TUNE.pressMode) I.virtual = { space: by ? true : false }; I.outer = this;
    const end = I.finish.bind(I); I.finish = v => { if (I.over) return; end(v); this.over = 'done'; w.keys.left = w.keys.right = false; w.after_(1.6, () => { this.done = w.t; this.o.finish(null); }); };
  }
  mark() { if (this.over) return; const w = this.w, b = w.b; this.over = 'done'; if (this.inner5) this.inner5.over = 'done'; w.sound.cue('off'); b.rest5 = this.data.rests; b.clip5 = null; b.release(); w.after_(this.data.rests ? 1.4 : 1, () => this.o.finish(null)); } /* nearly two minutes of it with nothing to press would be watching, so it counts as done: she stands up out of it where she is */
  leave() { this.over = 'left'; this.o.finish(null); }
  take({ over }) { if (!over) return; this.over = 'done'; this.w.after_(.4, () => this.o.finish(null)); }
  view() { const w = this.w, z = this.z5; if (this.data.kind === 'heart') return super.view(); if (this.g < this.parts.find(p => p.stretch === 'herring').at - .5 && !this.inner5) return w.hold_([[{ x: this.stand.x - 1.7, z }, .3, 0], [{ x: this.stand.x + 2.2, z }, 0, .3]], .46); return w.hold_([[w.b, 1.25, 1.25]], .46); }
  // ---- the slip: chapter two's counts, then chapter three's own, then chapter four's, and then the line of the breath ----
  get mooring() { return this.running && this.c > .4 && this.g < this.moor.end + .5; }
  strip() { return null; }
  strip3() {
    if (this.inner5) return null; const S = super.strip(), [, names] = this.telling(), at = this.moor.at, lit = this.mooring ? Math.max(0, Math.min(25 /* past the last of them none is lit */, (names ?? this.lit()) - at + 1)) : 0, g = this.g - at + 1, to = this.moor.end, his = this.last.at, L = S.list.slice(his), lit4 = L.findIndex(q => q.lit) + 1;
    return { ...S, list: [...S.list.slice(0, at).map(q => ({ ...q, wide: 41 })), ...row3(KEYS3, 1, 24, lit, n => n < lit || g > 24.5 || lit > 0 && this.asks.some((a, i) => a.at === at + n - 1 && (i < this.k || a.hit)) && g > n - .5, k => this.held(k)), ...S.list.slice(to, his).map(q => ({ ...q, wide: 41 })), ...row3(KEYS4, 1, 16, lit4, n => L[n - 1].was, k => this.running && this.held(k)).map((q, i) => ({ ...q, gap: i % 4 === 0 })), ...row3(NEXT, 1, 5, 0, () => false, () => false).map((q, i) => ({ ...q, gap: i === 0 }))] };
  }
  telling() { const T = super.telling(); if (this.over) return T; if (this.state === 'ready' && !this.clear()) return ['They are going to the lifts.']; if (this.g > this.end - .6) return [TUNE.pressMode ? 'Press → to let go, and press ←.' : 'Let go of →, and hold ←.', T[1]]; const n = Math.floor(this.c + .5); if (!this.hang && this.running && n >= 9 && n <= 12 && !this.any()) return ['Stay up. Press nothing.', T[1]]; return T; }
}
const Heart = heart(Top5);
export class TopHeart5 extends Heart { strip() { return this.inner5 ? null : super.strip(); } key(k, on) { if (this.inner5) return this.inner5.key(k, on); super.key(k, on); } }
