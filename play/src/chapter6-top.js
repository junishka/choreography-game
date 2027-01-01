// "From the top", on the stage: everything Berit has got back so far in one run, frames 161 to 3247. It is chapter five's run (chapter5-top.js) with Reeds after it, and Reeds is a round of its own (Phrase6) that takes over in the middle of the movement as Ebb's does.
// The film is cut between them (2932/2933): the middle of her stays where Ebb left it, and the one body turns into the other in half a second, before the first wind gets to her. The last breath in of Ebb is space held down, and that is the foot on the floor.
// Chapter four's stretch (2183 to 2561) is danced through with one key held, as chapter five has it. When it has its own keys and they are put into chapter5-top.js, they are here too.
// The music: the cue `top-reeds` when the score has one. Until then chapter five's own way (`top-ebb`, or `top-mooring-noor` and then the page's count), and Reeds to its wind and two fingertips
import { TUNE } from './tuning.js';
import { Top5, TopHeart5 } from './chapter5-top.js';
import { begins5, frame5 } from './chapter5-clip.js';
import { Phrase6, PHRASES6 } from './chapter6-phrase.js';
import { FIRST6, SUNG6 } from './chapter6-clip.js';
import { afterRest } from './rest.js';

const WIDE = { left: -2.45, right: 6.15 }; /* how far the middle of her goes to each side of where she begins, over the whole of it. Reeds takes the left edge from -1.55 to here */
const more = Run => class extends Run {
  constructor(w, id, data, o) {
    super(w, id, data, o); const S = w.set, mid = S.stageMid ?? (S.width + (S.from || 0)) / 2, s = this.stand, dx = mid - (s.x + (WIDE.left + WIDE.right) / 2), dz = (S.dance?.z ?? 2.4) - s.z; for (const P of new Set(this.parts.map(p => p.place))) { P.x += dx; P.z += dz; } this.stand = this.startAt = begins5(w, this.parts[0].frames[0], this.parts[0].place); this.z5 = this.stand.z;
    if (w.sound.score?.listCues?.()['top-reeds']) { this.cue5 = 'top-reeds'; this.full5 = true; } this.six6 = w.row6?.() || null;
  }
  finish() { // Ebb is over, and she is standing open with her arms wide
    if (this.over || this.inner5) return; super.finish(); const E = this.inner5, w = this.w, kind = this.data.kind, by = kind === 'heart' || this.data.heart; if (!E) return; E.data.then = { key: 'left', word: 'the wind,' }; const over = w.after_;
    E.finish = () => { if (E.over) return; const at = begins5(w, frame5(45.999), E.place); E.over = 'done'; this.k6 = this.six6; const I = this.inner5 = new Phrase6(w, this.id, { ...PHRASES6.reeds, pulses: [1, 35], pace: SUNG6, cue: null, off: {}, by: 0, marks: 0, from: 1, heart: by ? 1 : 0, kind, place: { x: at.x, z: at.z, ref: FIRST6, turn: 0, scale: 1 } }, { ...this.o, finish: () => {} }); I.outer = this; if (TUNE.pressMode) I.virtual = { space: true };
      I.six = this.six6; const end = I.finish.bind(I); I.finish = v => { if (I.over) return; end(v); this.over = 'done'; w.keys.left = w.keys.right = false; afterRest(w, .5, () => { this.done = w.t; w.wind6 = null; this.o.finish(null); }); }; };
    void over;
  }
  show() { if (!this.inner5 && this.stands) { const b = this.w.b; this.f = this.frame(); b.clip5 = null; if (this.state !== 'place') b.face = this.stand.face; return; } super.show(); } /* she stands until the last count before the first */
  mark() { if (this.over) return; const w = this.w; this.over = 'done'; if (this.inner5) this.inner5.over = 'done'; w.sound.cue('off'); this.inner5 = null; w.b.clip5 = null; w.b.release(); w.wind6 = null; afterRest(w, .5, () => this.o.finish(null)); }
  view() { const w = this.w; if (this.inner5?.asks6 && !this.inner5.heart) return w.hold_([[{ x: this.inner5.place.x, z: w.b.z }, 2.3, 1.4]], .46); return super.view(); }
  telling() { const T = super.telling(); return T?.[0] === 'They are going to the lifts.' ? ['They are getting out of your way.', T[1]] : T; }
};
export class Top6 extends more(Top5) {}
export class TopHeart6 extends more(TopHeart5) {}
