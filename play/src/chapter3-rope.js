// kind=rope (mooring-rope): running left and right with Noor holding the other end of a pale rope, keeping it off the ground without pulling, then leaning back on it in the pose of frame 1747.
// Nothing can be failed. Berit moves only while the player holds left or right (with Shift to run).
import { TUNE } from './tuning.js';
import { clamp, smooth } from './draw.js';
import { stride } from './clip.js';
import { HELD3 } from './chapter3-phrase.js';

const LEN_FULL = 4.6, LEN_HALF = 2.5; /* how far they may run, and where they begin, is the set's: rope in chapter3-sets.js */

// Noor's fixed choreography: walk towards, walk away, stop + fold in half, run towards, run away, run towards, stop for lean
const SCRIPT = [
  { t: 3.4, v: 1.05, run: 0, fold: 0 },
  { t: 3.4, v: -1.05, run: 0, fold: 0 },
  { t: 1.6, v: 0, run: 0, fold: 1 },
  { t: 2.2, v: 1.75, run: 1, fold: 1, warn: .45 },
  { t: 2.4, v: -1.75, run: 1, fold: 1, warn: .45 },
  { t: 2.1, v: 1.55, run: 1, fold: 1, warn: .45 },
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
    b.release();
    // Place them between the crane's front legs with the rope hanging clear
    const R = this.room = w.set.rope, z = R.z;
    w.cut(() => {
      b.place(R.berit, z, Math.PI);
      b.face = Math.PI;
      if (N) {
        N.gone = 0;
        N.path = null;
        w.goes3?.('Noor', null);
        N.b.clip3 = null;
        N.b.place(R.noor, z, 0);
        N.b.face = 0;
      }
    }, .4);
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

  ropePoints() {
    const b = this.w.b, nb = this.noor?.b;
    if (!nb) return null;
    const hN = nb.joint('rHand');
    const hB = this.leanT > 0 ? b.joint('rHand') : b.joint('lHand');
    return [hN, hB];
  }

  update(dt) {
    const w = this.w, b = w.b, nb = this.noor?.b;
    if (!nb) return;
    this.t += dt;
    if (this.over) {
      stride(w, b, dt, this.vx *= Math.exp(-6 * dt), false);
      stride(w, nb, dt, this.nv *= Math.exp(-6 * dt), false);
      return;
    }

    // Advance Noor's fixed script
    let wantN = 0, fingerUp = false;
    if (!this.stopStage) {
      const seg = SCRIPT[this.phase];
      if (!seg) {
        this.stopStage = true;
      } else {
        this.pT += dt;
        if (seg.fold && this.L > LEN_HALF) {
          this.L = LEN_HALF;
          // While folding, Noor steps in to bring the rope clear if Berit is far
          if (b.x - nb.x > this.L + .3) wantN = 1.4;
        }
        if (seg.warn && this.pT < seg.warn) {
          fingerUp = true;
          wantN = 0;
        } else {
          wantN = seg.v;
        }
        if (this.pT >= seg.t) { this.phase++; this.pT = 0; }
      }
    }

    // Safety valve: after 36 s, bring Noor within taut reach and stop for the lean
    if (this.t > 36 && !this.stopStage) this.stopStage = true;
    if (this.stopStage && this.t > 38 && Math.abs((b.x - nb.x) - this.L * .94) > .25) {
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
      nb.want.lean = -.24;
      nb.hands = { r: { p: [.44, 1.14, .12], dir: [1, .08, 0], palm: [0, -.3, -1], curl: .95 }, l: null };
      if (this.leanT >= 1.8) this.end();
      return;
    }

    this.tautLean = false;
    this.leanPlace = null;
    if (b.clip3?.own === this) b.clip3 = null;
    nb.want.lean = 0;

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
      run = this.held('shift') || this.L === LEN_HALF;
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

    // Hands hold the rope ends in front; Noor raises one finger before a turn
    b.hands = { l: { p: [.36, 1.02, -.12], dir: [1, -.08, 0], palm: [0, -.2, 1], curl: .92 }, r: null };
    nb.hands = {
      r: { p: [.36, 1.02, .12], dir: [1, -.08, 0], palm: [0, -.2, -1], curl: .92 },
      l: fingerUp ? { p: [.22, 1.62, -.16], dir: [.1, 1, 0], palm: [1, 0, 0], curl: .2 } : null,
    };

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
    if (this.noor) { this.noor.b.want.lean = 0; this.noor.b.hands = { l: null, r: null }; }
    this.w.b.hands = { l: null, r: null };
    this.w.after_(.7, () => { this.done = this.w.t; this.o.finish(null); });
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
    } else if (d < this.L * .88) say = 'The rope is on the ground. Move right (← →) to lift it.';
    else if (d >= this.L) say = 'Too tight. Move left (← →) a step.';
    else say = this.L === LEN_HALF ? 'Half rope. Follow Noor (← →, Shift to run).' : 'Keep the rope off the ground (← →).';
    return { list: [], say };
  }
}
