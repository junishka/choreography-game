// "From the top", with all eight of them: frames 161 to 3904. It is chapter seven's run (chapter7-top.js) as far as the end of the Holding, and then Inward, one to five, which goes on out of the fold with space still down.
// Each part has the keys it was learned with. The strip and the line under it are not there to read from, once the count-in is over: they come when she has stood still for a while, or has been lost twice in the same part (strips() below)
import { TUNE } from './tuning.js';
import { heart } from './heart.js';
import { Top7 } from './chapter7-top.js';
import { Phrase7 } from './chapter7-phrase.js';
import { SUNG8 } from './chapter8-clip.js';
import { Add8 } from './chapter8-phrase.js';

const more = Run => class extends Run {
  update(dt) {
    super.update(dt); const H = this.inner5, w = this.w; if (!(H instanceof Phrase7) || H.goes8) return; H.goes8 = 1; const by = H.heart;
    H.finish = () => { if (H.over || this.inner5 !== H) return; H.over = 'done'; const A = this.inner5 = new Add8(w, this.id, { passes: [5], pace: SUNG8, place: this.last.place, heart: by ? 1 : 0, bare: 1, keys: 0, says: 'inward-again' }, { ...this.o, most: 1, finish: () => { this.over = 'done'; this.done = w.t; w.keys.left = w.keys.right = false; this.o.finish(null); } }); A.outer = this; if (TUNE.pressMode) A.virtual = { space: true }; };
  }
  view() { const A = this.inner5; if (A instanceof Add8) return this.w.hold_([[this.w.b, 1.1, 1.1]], .52); return super.view(); }
};
export const Top8 = more(Top7);
const Heart = heart(Top7);
export class TopHeart8 extends more(Heart) { strip() { return this.inner5 ? null : super.strip(); } key(k, on) { if (this.inner5) return this.inner5.key(k, on); super.key(k, on); } }

// hidden: which strips are seen in the run from the top. A class on the slip, and the rest is style
let styled = 0;
export function strips(B, dt = 1 / 60) {
  const e = document.getElementById('how'); if (!e) return; const on = B instanceof Top8 && !B.over && B.state !== 'place' && B.state !== 'ready'; if (!on) { e.classList.remove('known8'); return; }
  if (!styled) { styled = 1; const s = document.createElement('style'); s.textContent = '#how.known8 { visibility: hidden !important; }'; document.head.append(s); }
  const I = B.inner5 || B, part = B.inner5 ? I.constructor.name + (I.asks6 ? 'r' : '') : B.parts?.filter(p => p.at <= B.g + .01).at(-1)?.stretch || 'first', K = B.know8 ||= {}; if (K.part !== part) Object.assign(K, { part, n: 0, t: 0, was: 0, show: 0 }); const stuck = I instanceof Add8 ? !I.heart && I.wait > .5 : !!(I.hang && (I.hang.what || I.hang.said || I.hang.t != null)); /* Inward has no hang: there she waits */ if (stuck && !K.was) K.n++; K.was = stuck; K.t = stuck ? K.t + dt : 0; if (K.n >= 2 || K.t > 1.6) K.show = 1; e.classList.toggle('known8', !K.show && (!!B.inner5 || B.g > B.parts[0].counts + 1));
}
