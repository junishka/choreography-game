// "From the top", on the quay: everything Berit has got back so far in one run, frames 161 to 2182, each part with the keys it was learned with. Noor asks for it after `mooring-noor` (the knot noor_asks in story/chapter3.ink).
// It is chapter two's run (top.js) with Mooring added at its end. What is different here:
//   the place    the run's first frame of Mooring stands where every round on the belt has it, and all that comes before is measured back from there. From one side to the other it is 6.5 m, and there are 8.1 between the crane's front legs
//   Noor         she watches from the stone behind the belt, with the water at her back, where nothing of the first three parts comes within half a metre of her. When Berit comes back from the far end of Herring she walks to where she waits in `mooring-noor`,
//                and from there it is that round: in for the hand on seven, gone again before the two falls
//   the keys     this chapter's listener (HELD3)
//   the music    the cue `top-mooring-noor`: top-herring with Mooring's twenty-four counts after it, in one tempo map
import { TUNE } from './tuning.js';
import { afterRest } from './rest.js';
import { Top, TOP } from './top.js';
import { KEYS3, HELD3, Phrase3, row3 } from './chapter3-phrase.js';
import { COUNT3, COUNTS3, SUNG3, FROM3, TO3, postSpot } from './chapter3-clip.js';
import { step3, at3, begins3, come3 } from './chapter3-move.js';

const PARTS = [
  ...TOP.map(({ mark, with: _, ...p }) => p),
  { frames: [FROM3, TO3], per: COUNT3, counts: COUNTS3, way: 'steps', keys: KEYS3, stretch: 'mooring-noor', beat: SUNG3, mark: 'mooring' },
];
/* Noor's half alone, as a run of this kind: two for nothing, and then the last part. It is danced by heart (heart.js) */
export const HALF = [{ per: 24, beat: SUNG3, frames: [FROM3, FROM3], counts: 2, way: 'rest' }, PARTS.at(-1)];

export class Top3 extends Top {
  constructor(w, id, data, o) {
    w.goes ||= () => {}; w.set.marks = { mooring: w.set.belt.origin }; /* what top.js looks for: nobody of chapter two's is here, and its chalk mark is this chapter's place on the belt */
    super(w, id, { parts: PARTS, ...data }, o); delete w.set.marks; w.topped = null; this.cue3 = data.music || 'top-mooring-noor';
    const O = w.set.belt.origin; for (const P of new Set(this.parts.map(p => p.place))) { const own = P.own; P.own = (w, q, f) => { if (f < FROM3) own(w, q); }; } /* the frames that the tracker lost her in, mended as on the steps */
    this.last = this.parts.at(-1); this.postPos = postSpot(this.last.place, 1); this.noor = w.people?.Noor || null;
    this.stand = this.startAt = begins3(w, this.parts[0].frames[0], this.parts[0].place);
    this.aside = data.parts ? { x: this.postPos.backX, z: this.postPos.backZ, face: this.postPos.face } /* she is the post from the first count, as in `mooring-noor` */ : { x: O.x + 1.15, z: 1.3, face: Math.PI - .7 }; if (this.noor) { this.noor.gone = 0; this.noor.path = null; if (!w.walks3?.Noor?.must) w.goes3('Noor', null); }
    this.box = [O.x - 2.4, O.x + .5];
  }
  // ---- the hands ----
  down1(k, swap) { return TUNE.pressMode ? !!this.virtual?.[k] : !!HELD3[k] && (!swap || this.order.filter(q => HELD3[q]).at(-1) === k); }
  held(k) { return TUNE.pressMode ? !!this.virtual?.[k] : !!HELD3[k]; }
  any() { return TUNE.pressMode ? Object.values(this.virtual || {}).some(Boolean) : ['left', 'right', 'up', 'down', 'space'].some(k => HELD3[k]); }
  key(k, on) { super.key(k, on); if (this.state === 'place') { this.w.b.clip3 = null; this.walkIn = null; } }
  clear() { return !!this.came || (this.wait || 0) > 14; } /* Noor is out of the way */
  // ---- the music: as in top.js, by this chapter's cue ----
  begin() { const s = this.w.sound; this.cued = 1; this.lost = 0; if (s.score?.context?.state === 'running') s.cue(this.cue3, { from: 0, now: true, memory: 'follow' }); else this.mute(); }
  read() {
    if (this.silent) return super.read();
    const s = this.w.sound, c = s.playing(this.cue3) && s.score?.context?.state === 'running' ? s.score.clock() : null; if (!c?.stretch) return null;
    const own = this.parts.filter(p => p.stretch === c.stretch), at = own[0].at, last = own.at(-1), stretched = c.count === c.of && last.tail ? 1 + last.tail / c.countSeconds : 1, f = Math.min(1, c.countPhase * stretched);
    return { G: at + c.count - 1 + (c.started ? f : 0), begun: c.started, still: stretched > 1 && f === 1, held: c.waiting, start: c.waitHeardAt, end: c.resumeHeardAt, next: c.nextCountHeardAt, each: c.countSeconds * 1000 };
  }
  // ---- every frame ----
  update(dt) {
    const w = this.w, b = w.b; if (!this.over && !this.came) this.came = !this.noor || come3(w, 0, this.aside) ? 1 : 0;
    if (this.state !== 'place' || this.over) { super.update(dt); return; }
    this.wait = (this.wait || 0) + dt; const dir = w.keys.left || w.keys.right; this.near = Math.abs(this.stand.x - b.x) < .55; /* the last half metre on her own feet, as in the rounds */
    /* not `step`: world.js writes a length of its own there */ if (!this.near || dir) this.walkIn = null; else if (step3(w, b, this.walkIn ||= { ...this.stand, v: 1.1 }, dt) && at3(b, this.stand)) this.state = 'ready';
    this.others(); this.show();
  }
  get c() { return this.g - (this.last?.at ?? 1e9) + 1; } set c(_) {} /* where she is in Mooring's own count, as the round has it */
  others() {
    const w = this.w, N = this.noor; if (!N) return; const c = this.c, b = w.b;
    if (c < -2 || c < 1 && b.x > this.postPos.backX - .8) { this.postGrip = null; if (!w.walks3?.Noor) N.b.look = { x: b.x, y: b.gy + 1.2, z: b.z }; return; } /* she watches, until Berit has come back past her */
    N.b.look = null; if (c >= 1 || w.walks3?.Noor || Math.hypot(N.b.x - this.postPos.backX, N.b.z - this.postPos.backZ) > .06) Phrase3.prototype.post.call(this);
  }
  show() {
    const b = this.w.b; if (this.state === 'place' || this.over === 'done' && !b.clip3) return; const p = this.part; this.f = this.frame(); const moving = this.running && !this.over && !this.hang; if (this.running) this.frames.push(this.f); if (this.stands) { b.clip3 = null; return; }
    b.clip3 = { f: this.f, place: p.place, own: this, loud: moving ? .4 : 0, stands: 0 };
  }
  finish(v) { if (this.over) return; const w = this.w; this.g = this.end; this.over = 'done'; w.keys.left = w.keys.right = false; afterRest(w, 1.6, () => { this.done = w.t; this.o.finish(v); }); } /* the last chord is heard before anybody speaks */
  mark() { if (this.over) return; const w = this.w, b = w.b; this.over = 'done'; w.sound.cue('off'); b.clip3 = null; b.release(); w.after_(1, () => this.o.finish(null)); } /* over a minute of it with nothing to press would be watching, so it counts as done: she stands up out of it where she is */
  take({ over }) { if (!over) return; this.over = 'done'; this.w.after_(.4, () => this.o.finish(null)); }
  view() {
    const w = this.w, z = this.stand.z; if (this.state === 'place' && Math.abs(w.b.x - this.stand.x) > 1.2) return w.hold_([[w.b, 1.05, 1.05]], .46); /* she isn't there yet: the picture goes with her */
    if (this.g < this.parts.find(p => p.stretch === 'herring').at - .5) return w.hold_([[{ x: this.box[0], z }, .3, 0], [{ x: this.aside.x, z }, 0, .6]], .46); /* one still picture for as long as she is on the floor in front of Noor */
    const L = [[w.b, 1.15, 1.15]]; if (this.noor && this.c > -1.6) L.push([this.noor.b, .8, .8]); return w.hold_(L, .46);
  }
  // ---- the slip: one long band, chapter two's counts until Mooring and then this chapter's own, wider because two keys may be asked at once ----
  get mooring() { return this.running && this.c > .4; } /* with its first number */
  strip() { return null; }
  strip3() {
    const S = super.strip(), [, names] = this.telling(), at = this.last.at, lit = this.mooring ? Math.max(0, Math.min(24, (names ?? this.lit()) - at + 1)) : 0, g = this.g - at + 1;
    return { ...S, list: [...S.list.slice(0, at).map(q => ({ ...q, wide: 41 })), ...row3(KEYS3, 1, 24, lit, n => n < lit || lit > 0 && this.asks.some((a, i) => a.at === at + n - 1 && (i < this.k || a.hit)) && g > n - .5, k => this.held(k))] };
  }
  telling() { const T = super.telling(); if (this.over) return T; if (this.state === 'place') return [this.near ? '' : 'Walk to the cross on the belt.']; if (this.state === 'ready' && !this.clear()) return ['']; const H = this.hang; if (H?.said && H.what === 'late' && this.c > .5) return [`You are late, and Noor is waiting. ${T[0]}`, T[1]]; const n = Math.floor(this.c + .5); if (!H && this.running && n >= 9 && n <= 12 && !this.any()) return ['Stay up. Press nothing.', T[1]]; return T; }
}
