// The drawn figure (../../src/figure.js) standing in our places. One of these per person: a small transparent picture she is
// always in the middle of, laid into the scene where she stands. paint 0 is the woman who walks, paint 1 the same woman dancing.
import { createRenderer, place, prepareClip } from '../../src/figure.js';
import { TUNE } from './tuning.js';
import { clamp, smooth } from './draw.js';
const WIDE = 2.9, HIGH = 2.45, FOOT = .86; // metres of picture around her, and how far down it her feet are
// what comes clear, in order, as she gets surer: one leg, the other, then the feet, then the hands. Below the hip it is not there at all
const ORDER = [['lLeg', 'absent', .98, .74], ['rLeg', 'absent', .8, .56], ['lFoot', 'absent', .62, .4], ['rFoot', 'absent', .5, .3], ['lHand', 'overworked', .42, .2], ['rHand', 'overworked', .34, .12]];
export const doubtOf = m => { const d = {}; for (const [p, kind, hi, lo] of ORDER) { const level = Math.round(smooth(lo, hi, m) * 20) / 20; if (level > 0) d[p] = { level, kind }; } return d; };
let ready = false; export const prepare = m => { if (!ready) { prepareClip(m); ready = true; } };
export class Drawn {
  constructor(id, person) { this.id = id; this.person = person; const c = this.c = document.createElement('canvas'); c.width = c.height = 8; try { this.R = createRenderer(c, { transparent: true }); } catch (e) { console.info('no drawn figure here:', e.message); } }
  inDrawing(at) { const { q, at: a } = this.is, o = q.slice(), d = [at.x - a.x, at.y - a.y, at.z - a.z]; for (let i = 0; i < o.length; i++) o[i] += d[i % 3] * 1000; return o; }
  ground(hex) { if (this.hex !== hex) { this.hex = hex; this.R?.setStage({ transparent: true, ground: hex, lines: [], shadow: false }); } }
  // pose: joints in millimetres in the scene. at: { x, y, z } her spot. o: { time, paint, memory, doubt, alpha, line, outfit, nib, quick } (nib: how heavy her line is, 1 as designed; quick: feet are crossing, take the pose twice as often, with the same hand)
  draw(g, V, pose, at, o) {
    if (!this.R) return false; const n = pose.length, q = this.q?.length === n ? this.q : (this.q = new Float32Array(n)); for (let i = 0; i < n; i += 3) { q[i] = pose[i] / 1000 - at.x; q[i + 1] = pose[i + 1] / 1000 - at.y; q[i + 2] = pose[i + 2] / 1000 - at.z; }
    const S = V.S, px = Math.min(1500, Math.round(S * TUNE.zoom * HIGH * Math.max(1.6, Math.min(2, devicePixelRatio || 1)) / 16) * 16), w = Math.round(px * WIDE / HIGH / 16) * 16; this.R.resize(w, px);
    if (this.was && !o.exact || this.cut !== o.take) this.fresh = (this.fresh || 0) + 1; this.was = o.exact; this.cut = o.take; /* an exact drawing keeps no cloth, so what the renderer remembers of her coat is from before she turned: a new id, and it hangs afresh. After a cut too, or the last drawing would be stretched into the new place */ const f = { id: this.id + '.' + (this.fresh || 0), pose: { q: q.slice(), ...(o.fingers && { fingers: o.fingers }) }, person: this.person, look: TUNE.look, memory: o.memory || 0, paint: clamp(o.paint ?? 0), alpha: o.alpha ?? 1, take: o.take, outfit: o.outfit, nib: o.nib }; if (o.doubt) f.doubt = o.doubt; if (o.line) Object.assign(f, { style: 'line', bare: true, weight: o.line });
    const of = { q: pose.slice(), at: { ...at } }; let reads = 0, now = true; Object.defineProperty(f, 'look', { get: () => { if (!now || ++reads > 1) this.of = of; return TUNE.look; } }); /* the renderer finishes a drawing a frame or two after it was asked for, and asks for its look when it does: that is how we know which body the picture is of */ try { const hz = 25; this.R.render({ time: o.exact ? Math.floor(o.time * hz) / hz : o.time, camera: { ...place({ x: .5, y: FOOT, height: 1.68 / HIGH }, [0, 0, 0], w / px), aspect: w / px }, stepped: TUNE.stepped, ...(o.quick && { cadence: 25, marks: 12.5 }), ...(o.exact && { stepped: true, sync: true }), figures: [f] }); now = false; } catch (e) { console.warn('figure:', e.message); this.R = null; return false; }
    this.is = o.exact && this.of?.q.length === n ? this.of : of; /* what she holds has to be in the hands of the body in the picture */ o.under?.(this.inDrawing(at)); g?.drawImage(this.c, ...this.box(V, at)); return true; // without g the picture is only made: whoever asked lays it in themselves (among() in world.js)
  }
  box(V, at) { const S = V.S; return [V.x(at.x) - WIDE * S / 2, V.y(at.y, at.z) - HIGH * S * FOOT, WIDE * S, HIGH * S]; } // where the picture lies in the scene
}
