// kind=post (mooring-post): the turn of chapter three.
// Berit stands still as the post with her right arm out. Noor dances counts 1 to 12 (frames 1590 to 1885) at full speed.
// On count 7 the player holds space to close Berit's hand on Noor's wrist.
// At frame 1760 (0.1 s before count 8), Noor pulls her own wrist out of Berit's closed hand, whatever is pressed:
// Berit's arm springs up slightly and her fingers stay shut. The player meant to let go on 8 and never could.
import { TUNE } from './tuning.js';
import { clamp } from './draw.js';
import { afterRest } from './rest.js';
import { FROM3, frame3, postSpot, SUNG3, WRIST_GO } from './chapter3-clip.js';
import { HELD3, row3, COUNT_IN, Phrase3 } from './chapter3-phrase.js';
import { come3, step3, at3 } from './chapter3-move.js';

const POST_KEYS = {
  1: { do: 'nothing', word: '' }, 2: { do: 'nothing', word: '' }, 3: { do: 'nothing', word: '' },
  4: { do: 'nothing', word: '' }, 5: { do: 'nothing', word: '' }, 6: { do: 'nothing', word: 'coming' },
  7: { do: 'press', key: 'space', word: 'wrist' },
  8: { do: 'free', key: 'space', word: 'let go' },
  9: { do: 'nothing', word: 'stand' }, 10: { do: 'nothing', word: 'stand' }, 11: { do: 'nothing', word: 'stand' }, 12: { do: 'nothing', word: 'stand' },
};

export class Post {
  constructor(w, id, data, o) {
    Object.assign(this, {
      w, id, data, o, state: 'place', c: 1, clock: 0, idle: 0,
      gripped: false, slipped: false, recoil: 0, closed: false, hang: false,
      told: {}, over: null, auto: null, onSpace: false,
      started: true, holding: false, seq: [], prints: [], pairs: [], changes: [], offs: 0, stage: 0, taught: 0, memory: .35, paint: 0,
    });
    const O = w.set.belt?.origin || { x: 10.1, z: 2.15 };
    this.noor = w.people?.Noor || null;
    const ns = this.noor?.b.scale || .94;
    this.noorPlace = { x: O.x, z: O.z, ref: FROM3, turn: 0, scale: ns };
    this.ps = postSpot(this.noorPlace, ns);
    w.b.release();
    w.b.clip3 = null;
    if (this.noor) {
      this.noor.gone = 0;
      this.noor.path = null;
      if (!w.walks3?.Noor?.must) w.goes3?.('Noor', null);
    }
    this.pace = SUNG3; this.stand = { x: this.ps.x, z: this.ps.z, face: this.ps.face };
    this.c0 = 1; if (!w.sound.playing(data.cue)) this.cue(0);
    w.sound.memory(.35);
  }

  cue(lead) { Phrase3.prototype.cue.call(this, lead); }
  now() { return null; }
  down() {}
  up() {}
  floor() {}
  owns() { return this.state !== 'place'; }

  held(k) {
    if (TUNE.pressMode && k === 'space') return !!this.onSpace;
    return !!HELD3[k];
  }

  say(k) { if (!this.told[k]) { this.told[k] = 1; this.w.remark(this.id, k); } }

  key(k, on) {
    if (this.over || this.auto) return;
    if (on) this.idle = 0;
    if (TUNE.pressMode && on && k === 'space') this.onSpace = !this.onSpace;
    if (!on) return;
    if (this.state === 'ready' && k === 'space' && this.came) {
      Phrase3.prototype.count_in.call(this);
      this.c = 1;
      if (TUNE.pressMode) this.onSpace = false;
      this.w.sound.make('breath', { level: .35 });
      return;
    }
    if (this.state === 'run' && this.c >= 8.4 && (k === 'left' || k === 'right')) {
      // Posts do not step after her
      this.say('off2');
    }
  }

  update(dt) {
    const w = this.w, b = w.b, nb = this.noor?.b;
    this.idle += dt; Phrase3.prototype.tick.call(this, dt);
    if (this.over) { this.show(); return; }
    this.came ||= !nb || come3(w, FROM3, this.noorPlace);

    if (this.state === 'place') {
      const dx = this.ps.x - b.x, dir = w.keys.left || w.keys.right;
      this.near = Math.abs(dx) < .55; if (!this.near || dir) this.last = null; else if (step3(w, b, this.last ||= { ...this.stand, v: 1.1 }, dt) && at3(b, this.stand)) this.state = 'ready';
      this.show();
      return;
    }

    if (this.state === 'ready') {
      b.face = this.ps.face;
      if (this.auto && this.came) this.state = 'run';
      if (this.idle > 10) this.say('help');
      this.show();
      return;
    }

    if (this.state === 'wait') { if (this.clock >= this.at) this.state = 'run'; this.show(); return; } /* five, six, seven, eight */

    // Running counts 1..12 at full speed (0.8 s/count)
    const cf = frame3(this.c);
    const space = this.auto ? (this.c >= 6.8 && this.c <= 8.2) : this.held('space');

    // Count 7: Noor's hand arrives in Berit's
    if (!this.slipped && cf >= 1736 && cf < WRIST_GO) {
      if (space) {
        if (!this.gripped || this.hang) {
          this.gripped = true;
          this.closed = true;
          this.hang = false;
          w.sound.make('knuckle', { level: .28 });
        }
      } else if (this.gripped) {
        // Let go too early on 7: Noor pauses in the lean and calls her out
        this.hang = true;
        this.closed = false;
        this.say('off1');
        this.show();
        return;
      }
    }

    if (!this.hang) { const e = this.clock - this.c, off = Math.round(e) - e; this.c += dt / SUNG3 * (1 - clamp(off * 1.5, -.3, .3)); } /* on the music, and after a wait drawn on to it again */

    // THE TURN: at frame 1760 (0.1 s before count 8), Noor's hand slips out of Berit's closed fist, whatever is pressed!
    if (!this.slipped && frame3(this.c) >= WRIST_GO) {
      this.slipped = true;
      this.recoil = 1;
      // Hand stays closed if Berit was holding (or closed on sleeve), proving Berit never let go
      this.closed = true;
      w.sound.make('fingertip', { level: .35 });
    }

    if (this.recoil > 0) this.recoil = Math.max(0, this.recoil - dt * 2.2);

    if (this.c >= 12.85) this.finish();
    this.show();
  }

  show() {
    const w = this.w, b = w.b, nb = this.noor?.b;
    if (!nb) return;
    if (this.state !== 'place') b.face = this.ps.face;
    const cf = frame3(clamp(this.c, 1, 13));
    if (this.over === 'done') this.overT = (this.overT || 0) + (w.dt3 || .016); const rest = this.overT > .6 || !!this.taken; /* she stops there on the one leg for a moment, and that is what the next line says; then she puts her foot down, and Berit's arm comes in, with the hand still shut */
    if (this.came && !this.taken) {
      nb.clip3 = { f: cf, place: this.noorPlace, own: this, loud: this.state === 'run' && !this.over ? .45 : 0, stands: this.state === 'run' || this.over ? 0 : this.state === 'wait' ? this.clock < this.at - 1 : 1, rest };
    }
    // Berit's outstretched right arm as the post
    const waitPt = [b.x - .52, 1.18, b.z - .10];
    const save = p => { this.lastWrist = p.slice(); };
    if (rest) { this.beritPost = null; return; }
    if (this.state === 'run' && cf >= 1730 && !this.slipped) {
      const k = clamp((cf - 1730) / 10);
      if (k >= 1) {
        this.beritPost = cf <= 1756 || !this.lastWrist
          ? { live: nb, save, closed: this.closed, recoil: 0 }
          : { target: this.lastWrist, closed: this.closed, recoil: 0 };
      } else {
        this.beritPost = { target: waitPt, aimLive: nb, k, save, closed: this.closed, recoil: 0 };
      }
    } else if (this.slipped && this.lastWrist) {
      // Hand springs up 4 cm from the steady hold height and fingers stay shut on empty air
      const spring = Math.sin((1 - this.recoil) * Math.PI) * .040 + .024;
      this.beritPost = { target: this.lastWrist, closed: true, recoil: spring };
    } else if (this.state !== 'place') {
      this.beritPost = { target: waitPt, closed: false, recoil: 0 };
    } else {
      this.beritPost = null;
    }
  }

  finish() {
    if (this.over) return;
    this.over = 'done';
    const val = this.o.most ?? .9;
    this.value = val;
    afterRest(this.w, .9, () => { this.done = this.w.t; this.o.finish(val); });
  }

  mark() {
    if (this.over || this.auto) return;
    this.auto = 1;
    this.hang = false;
    if (this.state !== 'run') { this.over = 'done'; this.taken = 1; this.value = this.o.most ?? .9; this.w.after_(.4, () => { this.done = this.w.t; this.o.finish(this.value); }); } /* not begun: it is over where they stand, and nobody is put anywhere */
  }
  leave() { this.over = 'left'; this.done = this.w.t; this.o.finish(null); }
  kept() { return { over: !!this.over || !!this.auto, value: this.o.most ?? .9 }; }
  take({ over, value }) { if (!over) return; this.over = 'done'; this.taken = 1; this.w.after_(.4, () => { this.done = this.w.t; this.o.finish(value); }); }

  view() {
    const L = [[this.w.b, 1.1, 1.1]];
    if (this.noor) L.push([this.noor.b, 1.1, 1.1]);
    return this.w.hold_(L, .48);
  }

  strip3() {
    const now = this.state !== 'run' || this.over ? 0 : Math.min(12, Math.round(this.c));
    const list = row3(POST_KEYS, 6, 12, now, n => this.state === 'run' && n < now, k => this.held(k));
    let say = '';
    if (this.over || this.auto) say = '';
    else if (this.state === 'place') say = this.near ? '' : 'Walk to the post mark on the belt.';
    else if (this.state === 'ready') say = this.came ? 'Press space to put your arm out.' : '';
    else if (this.state === 'wait') say = COUNT_IN[clamp(Math.floor(5 - this.at + this.clock), 0, 4)];
    else if (this.hang) say = TUNE.pressMode ? 'Not yet. Press space again.' : 'Not yet. Hold space again.';
    else if (this.slipped && this.c < 9.5) say = 'Your hand is still shut. Nothing is in it.';
    else if (this.c >= 9.5) say = 'Stay still. Posts do not step after her.';
    else if (this.c >= 6.4 && !this.gripped) say = TUNE.pressMode ? 'Press space: your hand closes.' : 'Hold space: your hand closes.';
    else if (this.gripped) say = TUNE.pressMode ? 'You have her wrist. Press space on 8 to let go.' : 'Holding her wrist. Let go on 8.';
    else say = 'Hold your arm out. Wait for count 7.';
    return { list, say };
  }
}
