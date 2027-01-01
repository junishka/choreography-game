// "From the top" in the school hall: everything Berit has got back so far in one run, frames 160 to 2561. It is chapter five's run (chapter5-top.js) without Ebb, and with his half danced with its keys, in the middle of a hall twelve metres long.
//   Top4        from the top. Plays `top-mooring-piet` all the way through his half on its stretch
//   TopHeart4   the same by heart
//   HisHeart4   his half alone, by heart, on `heart-mooring-piet` (starting at pulse 4, his count 1)
import { Top } from './top.js';
import { heart } from './heart.js';
import { Top5 } from './chapter5-top.js';
import { TOP } from './top.js';
import { KEYS3, row3 } from './chapter3-phrase.js';
import { COUNT3, COUNTS3, SUNG3, FROM3, TO3 } from './chapter3-clip.js';
import { KEYS4, HELD4, COUNT4, SUNG4 } from './chapter4-phrase.js';
import { begins5 } from './chapter5-clip.js';
import { walking4, lifted } from './chapter4-people.js';
import { TUNE } from './tuning.js';

const HIS = { stretch: 'mooring-piet', beat: SUNG4 }, his = { ...HIS, frames: [2183, 2560], per: COUNT4, counts: 16, way: 'steps', keys: { ...KEYS4, 1: { ...KEYS4[1] } } };
const PARTS4 = [...TOP.map(({ mark, with: _, ...p }) => p), { frames: [FROM3, TO3], per: COUNT3, counts: COUNTS3, way: 'steps', keys: KEYS3, stretch: 'mooring-noor', beat: SUNG3, mark: 'mooring' }, { ...HIS, frames: [TO3, TO3 + 1], per: .5, counts: 2, way: 'rest' } /* the film is cut here: she comes round into the next shape in two counts, and they are the two after Noor's foot */, his];
const FEET = [-1, 3, 7, 11, 15];
const ALONE = [{ ...HIS, frames: [2183, 2183], per: 24, counts: 2, way: 'rest' }, { ...his, mark: 'mooring' }];

export class Top4 extends Top5 {
  constructor(w, id, data, o) {
    super(w, id, { parts: PARTS4, ...data }, o); this.cue5 = data.cue5 || 'top-mooring-piet'; this.full5 = true; const dz = w.set.dance.z - this.stand.z, dx = data.shift || 0; for (const P of new Set(this.parts.map(p => p.place))) { P.z += dz; P.x += dx; } this.stand = this.startAt = begins5(w, this.parts[0].frames[0], this.parts[0].place); this.z5 = this.stand.z;
  }
  down1(k, swap) { return TUNE.pressMode ? !!this.virtual?.[k] : !!HELD4[k] && (!swap || this.order.filter(q => HELD4[q]).at(-1) === k); }
  held(k) { return TUNE.pressMode ? !!this.virtual?.[k] : !!HELD4[k]; }
  any() { return TUNE.pressMode ? Object.values(this.virtual || {}).some(Boolean) : Object.values(HELD4).some(Boolean); }
  show() { if (this.stands) { this.f = this.frame(); this.w.b.clip5 = null; return; } super.show(); } /* she stands through five, six and seven, and is in the first shape on eight */
  clear() { return !walking4(this.w) || (this.wait || 0) > 14; }
  others() { for (const P of Object.values(this.w.people || {})) if (!P.gone && !this.w.walks4?.[P.name]) P.b.look = { x: this.w.b.x, y: 1.2, z: this.w.b.z }; }
  // Noor's foot is in the music of this run, and it stops with her and comes back with her: so it is seen as well. lift is read by chapter4.js
  get lift() { const N = this.w.people?.Noor, b = N?.b; if (!b || N.gone || !this.running || this.over || this.w.walks4?.Noor || b.sit > .1 || b.chair > .1) return 0; return lifted(this.g - this.last.at + 1, this.fours ||= FEET.filter(f => f >= 1 || this.parts.length > 2)); } /* by heart and alone, the music begins on his first count, after her first foot */
  finish() { Top.prototype.finish.call(this, null); this.w.topped = null; }
  // his sixteen are written as in the round they were learned in: a hold says hold, and a key pressed while another is down has a box of its own under it. They stand in fours
  strip3() {
    const S = super.strip3(), at = this.last.at; if (!S) return S; const L = S.list.slice(at), lit = L.findIndex(q => q.lit) + 1;
    return { ...S, list: [...S.list.slice(0, at), ...row3(KEYS4, 1, 16, lit, n => L[n - 1].was, k => this.running && this.held(k)).map((q, i) => ({ ...q, gap: i % 4 === 0 }))] };
  }
  telling() { const T = Top.prototype.telling.call(this); if (this.over) return T; if (this.state === 'ready' && !this.clear()) return ['Piet is going to the bench.']; const n = Math.floor(this.c + .5); if (!this.hang && this.running && n >= 9 && n <= 12 && !this.any()) return ['Stay up. Press nothing.', T[1]]; return T; }
  view() { const w = this.w, z = this.z5; if (this.state === 'place' && Math.abs(w.b.x - this.stand.x) > 2.5) return w.hold_([[w.b, 1.6, 1.6]], .44); if (this.g < this.parts.find(p => p.stretch === 'herring').at - .5) return w.hold_([[{ x: this.stand.x - 1.7, z }, .3, 0], [{ x: this.stand.x + 2.2, z }, 0, .3]], .46); return w.hold_([[w.b, 1.25, 1.25]], .46); }
}
export const TopHeart4 = heart(Top4);
export class HisHeart4 extends TopHeart4 {
  constructor(w, id, data, o) { super(w, id, { ...data, parts: ALONE, shift: 0, cue5: 'heart-mooring-piet' }, o); }
  begin() { const s = this.w.sound; this.cued = 1; this.lost = 0; if (s.score?.context?.state === 'running') s.cue(this.cue5, { from: 4, now: true, memory: 'follow' }); else this.mute(); }
  view() { const w = this.w; return w.hold_([[w.b, 1.6, 1.7]], .5); }
}
