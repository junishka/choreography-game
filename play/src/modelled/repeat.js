// Her coat in a dance hangs in the same way every time the dance is danced. Worked out as she goes, a coat remembers everything: two rounds of the same six counts, with pictures that came a few milliseconds sooner or later, ended with its hem ten centimetres apart, and at the worst moment twenty-three, and a save opened again had another coat than the evening it was saved in.
// In a dance it need not be so, because there it is known where she will be next: b.clip3 says which frame of the recording she shows and where on the floor, and pose3() (chapter3-clip.js) gives her joints at any frame. So beside the coat that follows her there is a second one, that goes along the recording by itself: from a fixed frame before the first count, every half frame, always with the same steps. What she wears is drawn between two of those steps.
// It takes over from the other in the first half second of a round, and gives her back to it when she stops: while she waits for a key, and when the dance is over, the coat goes on by itself from how it hung.
import { Skeleton, clamp, step as ease } from './skeleton.js';
import { Cloth } from './cloth.js';
import { tread } from './alive.js';
import { poseAt, COUNT } from '../clip.js';
import { pose3, COUNT3 } from '../chapter3-clip.js';

const EVERY = .5, GRID = 6, INTO = .6, STOPS = .1; // frames between two steps; it begins at a frame that is a multiple of six, before the one she waits at; seconds until it is the one that is seen; and she has stopped when for so long no frame has gone by
// what somebody dances at this moment. A chapter with a recording of its own has its line here
export const danced = (w, b) => { const [c, pose, count] = b.clip3 ? [b.clip3, pose3, COUNT3] : b.clip ? [b.clip, poseAt, COUNT] : []; return c ? { w, f: c.f, place: c.place, pose, half: c.own?.pace ? c.own.pace / count * EVERY : EVERY / 30 } : null; }; // half: seconds to a step. A round that is danced slowly has a slower coat

export class Repeat {
  constructor(names, rest, kind, wear) { const E = this.E = new Cloth(rest, kind, wear), N = names.length * 3; this.bones = new Skeleton(names); this.pi = names.indexOf('pelvis') * 3; this.raw = new Float32Array(N); this.q = new Float32Array(N); this.was = new Float64Array(E.NP * 3); this.view = Object.create(E, { out: { value: new Float64Array(E.NP * 3) } }); this.n = this.f = this.place = this.work = null; this.k = 0; this.idle = 9; }
  // her frames at a step of it
  frames(c, n, dt) { const s = c.pose(c.w, n * EVERY, c.place, this.raw), o = [s.x, s.y, s.z], q = this.q; for (let i = 0; i < q.length; i++) q[i] = this.raw[i] / 1000 - o[i % 3]; const R = this.bones.frames(q, dt); tread(R); this.go = this.at ? o.map((v, i) => v - this.at[i]) : [0, 0, 0]; this.at = o; return R; }
  // C: the coat that follows her; go(): lets it do so. c: what she dances. fresh: she has been put somewhere else. Gives the one to be drawn
  step(C, go, c, d, fresh) {
    const { E, view } = this, same = c && c.place === this.place && !fresh, on = same && c.f > this.f + 1e-4 && c.f < this.f + 9; this.idle = on ? 0 : this.idle + d;
    if (this.n != null && (!same || c.f < (this.n - 3) * EVERY || c.f > this.n * EVERY + 9)) { if (this.k && !fresh) this.give(C); this.n = null; this.k = 0; } this.f = c?.f ?? null; this.place = c?.place ?? null; if (!c) { go(); return C; }
    let left = this.k ? 6 : 2; if (this.n == null) { this.n = Math.floor(c.f / GRID) * GRID / EVERY; this.at = null; this.bones.forget(); this.work = E.hanging(this.frames(c, this.n, 0)); } while (this.work && left-- > 0) if (this.work.next().done) { this.work = null; this.was.set(E.out); } // it is made ready while she waits for the first count, a little of it to a picture
    while (!this.work && this.n * EVERY < c.f && left-- > 0) { this.was.set(E.out); const R = this.frames(c, ++this.n, c.half); E.step(R, this.go, c.half); }
    const here = !this.work && this.n * EVERY >= c.f; if (this.idle >= STOPS) { if (this.k) { this.give(C); this.k = 0; } } else if (here) this.k = Math.min(1, this.k + d / INTO); if (this.k < 1) go(); if (!this.k) return C;
    const t = clamp(c.f / EVERY - this.n + 1), k = ease(0, 1, this.k), o = view.out, a = this.was, b = E.out, l = C.out; for (let i = 0; i < o.length; i++) { const e = a[i] + (b[i] - a[i]) * t; o[i] = k < 1 ? l[i] + (e - l[i]) * k : e; } return view; }
  // the coat that follows her goes on from what was last seen, as fast as it was
  give(C) { const { E, view: { out } } = this; for (let i = 0; i < out.length; i++) { const v = E.x[i] - E.p[i]; C.x[i] = out[i] + E.x[i] - E.out[i]; C.p[i] = C.x[i] - v; } C.out.set(out); C.ov.set(E.ov); C.top.set(E.top); C.was.set(E.was); C.r.set(E.r); C.caps = null; C.h = E.h; C.dt = E.dt; C.shown = 1; C.last = E.last; }
}
