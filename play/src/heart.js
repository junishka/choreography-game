// By heart: what she has danced with its keys, once more with one key held and nothing to read, so that whoever plays can look at the dance.
//   heart(Run)   a round made from a run of top.js (Top, or a chapter's own kind of it). Its parts, its places, its people and its music are that run's. What is different:
//     the key      space, held from the first count to the last. She goes while it is down. Let go of, she stands in the shape she is in and the music waits at the end of its count; held again, both go on
//     the slip     the counts, a few at a time, with the one she is on lit. The one line over them is in how.js (HOW[id])
//     the picture  near, with her whole in it, and whoever is with her (this.noor, or this.beside)
// To use it in a chapter: KINDS.heart = heart(Top), BOUTS[id] = { kind: 'heart', parts, ... } and HOW[id] = BY_HEART. In the story: # learn: id kind=heart
import { TUNE } from './tuning.js';

export const BY_HEART = { hold: 'Hold space, and watch.', press: 'Press space, and watch. Press again to stop.' };
const GOES = { firm: 1, late: .12, let: .5, over: .5, lit: 0 }, PAGE = 6;

export const heart = Run => class extends Run {
  constructor(w, id, data, o) {
    super(w, id, data, o); for (const p of this.parts) p.W = GOES; const at = this.parts[0].counts;
    this.asks = [{ do: 'press', key: 'space', at, to: this.end, W: GOES, late: GOES.late, early: .5, grace: .4 }];
    this.sheets = []; for (const p of this.parts) { const n = Math.ceil(p.counts / Math.max(1, Math.round(p.counts / PAGE))); for (let k = 0; k < p.counts; k += n) { const a = p.at + k, b = Math.min(p.end, a + n), S = this.sheets.at(-1); if (S && a > at && b - S[0] <= PAGE) S[1] = b; else this.sheets.push([a, b]); } }
  }
  set() { super.set(); if (TUNE.pressMode) this.virtual = { space: true }; } /* the press that begins it is the hold */
  view() { const P = this.noor || this.beside; return this.w.hold_([[this.w.b, .8, .8], ...(P ? [[P.b, .45, .45]] : [])], .54); }
  strip() {
    const g = Math.min(Math.floor(this.g + 1e-6), this.end - 1), [a, b] = this.sheets.find(([, b]) => g < b), run = this.running && !this.over, list = [];
    for (let c = a; c < b; c++) { const { p, n } = this.cells[c]; list.push({ n: c < this.parts[0].counts ? String(9 - this.parts[0].counts + c) : p.keys ? n : '\u00b7', word: '', lit: run && c === g, was: run && c < g, bar: null }); }
    return { list, say: this.telling()[0] };
  }
  strip3() { return null; }
  telling() { if (this.over) return ['']; if (this.state === 'place') return super.telling(); return [this.hang?.said ? `${TUNE.pressMode ? 'Press' : 'Hold'} space to go on.` : '']; }
};
