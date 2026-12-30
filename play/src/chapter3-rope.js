// kind=rope (mooring-rope): running left and right with Noor holding the other end of a pale rope, keeping it off the ground without pulling, then leaning back on it in the pose of frame 1747.
// Nothing can be failed. Berit moves only while the player holds left or right (with Shift to run).
import { TUNE } from './tuning.js';
import { clamp, smooth } from './draw.js';
import { stride } from './clip.js';
import { armTo } from './body.js';
import { HELD3 } from './chapter3-phrase.js';
import { holds3, tilt3 } from './chapter3-move.js';

const LEN_FULL = 4.6, LEN_HALF = 2.5; /* how far they may run, and where they begin, is the set's: rope in chapter3-sets.js */

// What Noor does, once the rope is up: walks towards her, walks away, takes the rope in half, runs at her, runs away, and stops for the lean
const SCRIPT = [
  { t: 3.4, v: 1.05, run: 0, fold: 0 },
  { t: 3.4, v: -1.05, run: 0, fold: 0 },
  { t: 1.6, v: 0, run: 0, fold: 1 },
  { t: 2.2, v: 1.75, run: 1, fold: 1, warn: .45 },
  { t: 2.4, v: -1.75, run: 1, fold: 1, warn: .45 },
];

export class Rope {
  constructor(w, id, data, o) {
    Object.assign(this, {
      w, id, data, o, t: 0, phase: 0, pT: 0, L: LEN_FULL, vx: 0, nv: 0,
      leanT: 0, slackT: 0, pullT: 0, slackWarn: 0, stopStage: false, told: {},
      over: null, auto: null, on: null,
      started: true, holding: false, seq: [], prints: [], pairs: [], changes: [], offs: 0, stage: 0, taught: 0, memory: .4, paint: 0,
    });
    const b = w.b, N = w.people?.Noor;
    this.noor = N;
    b.release(); w.goes3('Noor', null); if (N) { N.path = null; N.b.clip3 = null; }
    this.room = w.set.rope; this.lift = 0; this.taking = N ? 1 : 0; this.fall = 0; this.lean = 0; this.endN = this.endB = null; /* each picks up her end where she is standing, and Noor walks off with hers until the rope is off the ground */
    w.said = null;
  }

  now() { return null; }
  down() {}
  up() {}
  floor() {}
  owns() { return true; }

  key(k, on) {
    if (!on || this.over || this.auto) return;
    if (TUNE.pressMode) {
      if (k === 'left' || k === 'right') this.on = this.on === k ? null : k;
      if (k === 'space' && this.stopStage) this.onSpace = !this.onSpace;
    }
  }

  held(k) {
    if (TUNE.pressMode) return k === 'space' ? !!this.onSpace : this.on === k;
    return !!HELD3[k];
  }

  say(k) { if (!this.told[k]) { this.told[k] = 1; this.w.remark(this.id, k); } }

  ropePoints() { return this.endN && this.endB ? [this.endN, this.endB] : null; }

  // after the walk has made the two of them: their hands go on the rope, and when it is taut they both lean on it
  pose() {
    const w = this.w, b = w.b, nb = this.noor?.b; if (!nb) return; const u = smooth(0, .8, this.lift), low = (1 - u) * .62, dt = w.dt3 || .016, give = 1 - smooth(0, .35, this.fall);
    this.lean += ((this.tautLean && !this.over ? .3 : 0) - this.lean) * (1 - Math.exp(-5 * dt)); tilt3(w, nb, -this.lean);
    const ground = (h, q) => [h[0] + q * (1 - give), Math.max(.03, h[1] * give), h[2]];
    if (this.over && give <= .01) { const N = nb.joint('pelvis'), k = smooth(.35, 1.9, this.fall), B0 = this.dropped ||= this.endB; this.endN = holds3(w, nb, 1, 1.02, .3); this.endB = [B0[0] + (N[0] + .45 - B0[0]) * k, .03, B0[2] + (N[2] + .1 - B0[2]) * k]; this.L = Math.max(1.1, Math.hypot(this.endB[0] - this.endN[0], .9) + .15); return; } /* it is let go of, and Noor hauls it in */
    this.endN = holds3(w, nb, 1, 1.06 - low, .34);
    if (b.clip3?.own === this || this.leanT > 0 && !this.over) { const h = b.joint('rHand'); this.endB = [h[0], h[1], h[2]]; } else if (!this.over) this.endB = holds3(w, b, -1, 1.06 - low, .34); else this.endB = ground(this.held1 ||= this.endB, .1);
    const f = this.finger, F = this.fingerW || 0; if (F > .02) { const q = nb.pose, I = w.m.i, was = q.slice(), h = I.lShoulder * 3; armTo(q, I, 'l', -1, [q[h] + 200, q[h + 1] + 330, q[h + 2] - 30], [.2, -1, -.6], [.1, 1, 0], [1, 0, 0], nb.scale); q.set(w.passage.mix(was, q, F, this.mix_ ||= new Float32Array(q.length))); } /* one finger up: she is about to turn */ this.fingerW = (this.fingerW || 0) + ((f ? 1 : 0) - (this.fingerW || 0)) * (1 - Math.exp(-12 * dt));
  }

  update(dt) {
    const w = this.w, b = w.b, nb = this.noor?.b;
    if (!nb) return;
    this.t += dt;
    this.lift += dt;
    if (this.over) {
      this.fall += dt; this.nv *= Math.exp(-6 * dt); this.vx *= Math.exp(-6 * dt);
      stride(w, nb, dt, this.nv, this.nv < 0); stride(w, b, dt, this.vx, this.vx > 0);
      return;
    }
    if (this.taking) { // the ends are picked up, and Noor goes off with hers. Berit may walk too: it is the same thing from the first
      this.t = 0; const d = b.x - nb.x, far = nb.x <= this.room.lo; if (d >= this.L * .95 || far && this.lift > 6) this.taking = 0;
    }

    // Advance Noor's fixed script
    let wantN = 0, fingerUp = false;
    if (this.taking) wantN = this.lift > .7 ? -1.35 : 0;
    else if (!this.stopStage) {
      const seg = SCRIPT[this.phase];
      if (!seg) {
        this.stopStage = true;
      } else {
        this.pT += dt;
        const folding = seg.fold && this.L > LEN_HALF; if (folding) { this.L = Math.max(LEN_HALF, Math.min(this.L, Math.max(this.L - 2.2 * dt, b.x - nb.x + .1))); if (this.pT > seg.t - .1) this.pT = seg.t - .1; } /* she comes up the rope hand over hand, and it gets shorter as she comes */
        if (seg.warn && this.pT < seg.warn) {
          fingerUp = true;
          wantN = 0;
        } else {
          wantN = folding ? 1.5 : seg.v;
        }
        if (this.pT >= seg.t) { this.phase++; this.pT = 0; }
      }
    }

    // Safety valve: after 36 s, bring Noor within taut reach and stop for the lean
    if (this.t > 34 && !this.stopStage) this.stopStage = true;
    if (this.stopStage && this.t > 36 && Math.abs((b.x - nb.x) - this.L * .94) > .25) {
      wantN = clamp(((b.x - this.L * .94) - nb.x) * 1.5, -1.2, 1.2);
    }

    // Keep Noor inside bounds and always to Berit's left
    if (nb.x <= this.room.lo && wantN < 0) wantN = 0;
    if (nb.x >= Math.min(this.room.hi - 2.2, b.x - 1.1) && wantN > 0) wantN = 0;
    this.nv += clamp(wantN - this.nv, -6 * dt, 6 * dt);
    if (Math.abs(this.nv) < .03) this.nv = 0;
    nb.face = 0;
    stride(w, nb, dt, this.nv, this.nv < 0);

    // Player movement: Berit moves ONLY while a key is held (or M auto mode)
    const d = b.x - nb.x;
    const leaning = this.stopStage && (this.auto || this.held('space'));
    if (leaning && d >= this.L * .86) {
      // Both lean back on the taut rope in frame 1747!
      this.vx = 0;
      this.slackWarn = 0;
      this.leanT += dt;
      this.tautLean = true;
      this.leanPlace ||= { x: b.x, z: b.z, ref: 1747, turn: 180, scale: 1 };
      b.clip3 = { f: 1747, place: this.leanPlace, own: this, loud: 0 };
      if (this.leanT >= 1.8) this.end();
      return;
    }

    this.tautLean = false;
    this.leanPlace = null;
    if (b.clip3?.own === this) b.clip3 = null;

    if (leaning && d < this.L * .86) {
      // Slack lean attempt: remind them to lift the rope first
      this.slackWarn = 1.6;
    } else if (this.slackWarn > 0) {
      this.slackWarn -= dt;
    }

    let kx = 0, run = false;
    if (this.auto) {
      const target = nb.x + this.L * .95;
      kx = Math.abs(target - b.x) > .14 ? Math.sign(target - b.x) : 0;
      run = Math.abs(target - b.x) > .5;
    } else {
      kx = (this.held('right') ? 1 : 0) - (this.held('left') ? 1 : 0);
      run = this.held('shift') || this.L < 3.4;
    }

    const sp = run ? 2.15 : 1.38;
    let wantB = kx * sp;
    // Past full length: rope resists pulling further away and Noor tells her once
    if (d >= this.L && wantB > 0) {
      wantB = 0;
      this.pullT += dt;
      if (this.pullT > .35) this.say('off2');
    } else {
      this.pullT = 0;
    }
    if (b.x <= Math.max(this.room.lo + 1.1, nb.x + .9) && wantB < 0) wantB = 0;
    if (b.x >= this.room.hi && wantB > 0) wantB = 0;

    this.vx += clamp(wantB - this.vx, -7 * dt, 7 * dt);
    if (!kx && Math.abs(this.vx) < .04) this.vx = 0;
    b.face = Math.PI;
    stride(w, b, dt, this.vx, this.vx > 0);

    this.finger = fingerUp;

    // Slack feedback
    if (d < this.L * .88) {
      this.slackT += dt;
      if (this.slackT > 2.2) this.say('off1');
    } else {
      this.slackT = 0;
    }
    if (this.t > 12 && Math.abs(this.vx) < .05 && !this.stopStage) this.say('help');

    // Footsteps while moving
    if (Math.abs(this.vx) > .35 && w.t - (this.stepT || 0) > .45) {
      this.stepT = w.t;
      w.sound.foot('stone', .36);
    }
  }

  end() {
    if (this.over) return;
    this.over = 'done';
    this.w.keys.left = this.w.keys.right = false;
    if (this.w.b.clip3?.own === this) this.w.b.clip3 = null;
    this.w.b.hands = { l: null, r: null };
    this.w.after_(1.9, () => { this.done = this.w.t; this.o.finish(null); });
  }

  mark() { if (!this.over && !this.auto) this.auto = 1; }
  leave() { this.over = 'left'; this.done = this.w.t; this.o.finish(null); }
  kept() { return { over: !!this.over || !!this.auto }; }
  take({ over }) { if (!over) return; this.over = 'done'; this.w.after_(.4, () => { this.done = this.w.t; this.o.finish(null); }); }

  view() {
    const L = [[this.w.b, 1.1, 1.1]];
    if (this.noor) L.push([this.noor.b, 1.1, 1.1]);
    return this.w.hold_(L, .42);
  }

  strip3() {
    const press = TUNE.pressMode;
    const d = this.noor ? this.w.b.x - this.noor.b.x : this.L;
    let say = '';
    if (this.over || this.auto) say = '';
    else if (this.stopStage) {
      if (this.leanT > .05) say = press ? 'Leaning back on the rope.' : 'Keep holding space to lean.';
      else if (this.slackWarn > 0 || d < this.L * .86) say = press ? 'The rope is slack. Move right to lift it, then press space.' : 'The rope is slack. Move right to lift it, then hold space.';
      else say = press ? 'Press space to lean back on the rope.' : 'Hold space to lean back on the rope.';
    } else if (this.taking) say = 'Pick up your end. Noor is taking hers along the belt.';
    else if (d < this.L * .88) say = 'The rope is on the ground. Move right (← →) to lift it.';
    else if (d >= this.L) say = 'Too tight. Move left (← →) a step.';
    else say = this.L < 3.4 ? 'Half the rope. Follow Noor (← →, Shift to run).' : 'Keep the rope off the ground (← →).';
    return { list: [], say };
  }
}
