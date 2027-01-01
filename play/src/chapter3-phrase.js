// Chapter three's phrase engine (kind=phrase3, as='phrase'): extends chapter two's phrase discipline to rung three of the ladder.
//   - Two-pulse grid (0.8 s at full speed, 1.067 s while learning), grouped in threes.
//   - Rung three: two keys at once (`do: 'on', key: 'down', tap: 'space' | 'right'`): keep one key held while pressing another.
//   - Opening round (mooring-out, counts 1..6) stays single-key plain like chapter two; two keys at once enters on the floor falls (mooring-down, mooring-again) and culminates at full speed in mooring-noor (counts 1..24).
//   - Wind-in backwards (frames 1917 -> 1866 while holding left) before mooring-down.
//   - Noor as partner beside her (mooring-out), as the post holding her wrist on 7..8 (mooring-lean, mooring-noor), or as pupil 0.8 counts behind her (mooring-again).
//   - Being late or pressing wrong slows the clip to a tenth and waits (never restarts).
import { TUNE } from './tuning.js';
import { roll, unroll } from './roll.js';
import { beside, unbeside } from './beside.js';
import { clamp, lerp, smooth } from './draw.js';
import { afterRest } from './rest.js';
import { come3, at3, begins3, step3 } from './chapter3-move.js';
import { FROM3, frame3, postSpot, SUNG3, LEARN3, WRIST_GO } from './chapter3-clip.js';

export const KEYS3 = {
  // Three 1: Out (plain single taps, as plain as chapter two)
  1: { do: 'tap', key: 'up', word: 'reach' },
  2: { do: 'tap', key: 'space', word: 'kick' },
  3: { do: 'tap', key: 'right', word: 'turn' },
  // Three 2: Travel left into the lunge (plain 3-count hold)
  4: { do: 'press', key: 'left', word: 'step' },
  5: { do: 'on', key: 'left', word: 'spring' },
  6: { do: 'on', key: 'left', word: 'long' },
  // Three 3: The lean on Noor's wrist
  7: { do: 'press', key: 'space', word: 'lean' },
  8: { do: 'free', key: 'space', word: 'let go' },
  9: { do: 'nothing', word: 'stay' },
  // Three 4: Balance on one leg (hands off; any key puts the foot down early)
  10: { do: 'nothing', word: 'leg up' },
  11: { do: 'nothing', word: 'stay' },
  12: { do: 'nothing', word: 'foot down' },
  // Three 5: First fall (spin right, then drop down and hold down)
  13: { do: 'press', key: 'right', word: 'spin' },
  14: { do: 'on', key: 'right', word: 'spin' },
  15: { do: 'press', key: 'down', word: 'down' },
  // Three 6: On the floor (TWO KEYS AT ONCE: hold down while tapping space, then tapping right), then up
  16: { do: 'on', key: 'down', tap: 'space', word: 'leg' },
  17: { do: 'on', key: 'down', tap: 'right', word: 'over' },
  18: { do: 'tap', key: 'up', free: 'down', word: 'up' },
  // Three 7: Second fall (tighter spin into deep crouch + leg while holding down)
  19: { do: 'press', key: 'right', word: 'spin' },
  20: { do: 'press', key: 'down', word: 'down' },
  21: { do: 'on', key: 'down', tap: 'space', word: 'leg' },
  // Three 8: Over the arm while holding down, stay on knee, then rise
  22: { do: 'on', key: 'down', tap: 'right', word: 'over' },
  23: { do: 'on', key: 'down', word: 'knee' },
  24: { do: 'tap', key: 'up', free: 'down', word: 'up' },
};

export const NAME3 = { up: '↑', down: '↓', left: '←', right: '→', space: 'space' };

export const PHRASES3 = {
  'mooring-out': {
    counts: [1, 6], pace: LEARN3, cue: 'learn-mooring-noor',
    by: { kind: 'beside', dx: 1.55, dz: -.48, ahead: .2 },
    off: (what, n) => what === 'wrong' && n === 1 ? 'off1' : n <= 3 ? 'off3' : 'off2',
  },
  'mooring-lean': {
    counts: [7, 12], pace: LEARN3, cue: 'learn-mooring-noor',
    post: true,
    off: (what, n) => n >= 9 ? 'off1' : n === 7 ? 'off3' : 'off2',
  },
  'mooring-down': {
    counts: [13, 18], pace: LEARN3, cue: 'learn-mooring-noor',
    wind: true, post: true, postBack: true,
    off: (what, n) => n === 15 ? 'off1' : n === 16 ? 'off2' : 'off3',
  },
  'mooring-again': {
    counts: [19, 24], pace: LEARN3, cue: 'learn-mooring-noor',
    shiftX: -.5,
    pupil: { dx: 1.65, dz: -.55, behind: 1.1, small: .3, leg: .5 },
    off: (what, n) => n >= 24 ? 'off3' : n === 23 ? 'off2' : 'off1',
  },
  'mooring-noor': {
    counts: [1, 24], pace: SUNG3, cue: 'learn-mooring-noor',
    post: true,
    off: (what, n) => n === 16 || n === 21 ? 'off1' : n > 12 ? 'off3' : 'off2',
  },
};

export const COUNT_IN = ['And.', 'Five.', 'Six.', 'Seven.', 'Eight.'];
export const HELD3 = {};
const MAP3 = { arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right', arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down', ' ': 'space', enter: 'space', shift: 'shift' };
export function listen3(w) {
  const stopped = () => !document.getElementById('pause')?.hidden;
  addEventListener('keydown', e => {
    const k = MAP3[e.key.toLowerCase()];
    if (!k || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    HELD3[k] = true;
    if (!stopped() && !w.hold?.text) w.bout?.key?.(k, true);
  });
  addEventListener('keyup', e => {
    const k = MAP3[e.key.toLowerCase()];
    if (!k) return;
    HELD3[k] = false;
    if (!stopped()) w.bout?.key?.(k, false);
  });
  addEventListener('blur', () => { for (const k in HELD3) HELD3[k] = false; });
}

export class Phrase3 {
  constructor(w, id, data, o) {
    Object.assign(this, { w, id, data, o, state: 'place', got: {}, hung: {}, told: {}, wrongs: 0, clock: 0, idle: 0, wind: 0, bad: null, auto: null, over: null, hang: null, go: null });
    Object.assign(this, { started: true, holding: false, seq: [], prints: [], pairs: [], changes: [], offs: 0, stage: 0, taught: 0, memory: .55, paint: 0 });
    [this.c0, this.c1] = data.counts;
    this.c = this.c0;
    this.pace = data.pace || LEARN3;
    this.keys = {};
    for (let n = this.c0; n <= this.c1; n++) this.keys[n] = { ...KEYS3[n] };
    if (this.keys[this.c0].do === 'on') this.keys[this.c0].do = 'press';
    w.b.release();

    const O = w.set.belt?.origin || { x: 10.1, z: 2.15 };
    this.place = { x: O.x + (data.shiftX || 0), z: O.z, ref: FROM3, turn: 0, scale: 1 };
    this.noor = w.people?.Noor || null;
    this.startAt = this.stand = begins3(w, data.wind ? 1917 : frame3(this.c0), this.place);
    if (this.noor) {
      this.noor.gone = 0;
      this.noor.path = null;
      if (!w.walks3?.Noor?.must) w.goes3?.('Noor', null);
      if (data.by) {
        this.by = {
          P: this.noor, ahead: data.by.ahead || 0,
          place: { x: this.place.x + data.by.dx, z: this.place.z + data.by.dz, ref: FROM3, turn: 0, scale: this.noor.b.scale },
        };
      } else if (data.pupil) {
        this.pupil = {
          P: this.noor, behind: data.pupil.behind || .8,
          place: { x: this.place.x + data.pupil.dx, z: this.place.z + data.pupil.dz, ref: FROM3, turn: 0, scale: this.noor.b.scale, small: data.pupil.small, leg: data.pupil.leg }, /* she only marks it: it is her first time in twenty years */
        };
      } else if (data.post) {
        const ps = postSpot(this.place, 1);
        this.postPos = ps;
        const far = data.postBack || this.c0 < 4, tx = far ? ps.backX : ps.x, tz = far ? ps.backZ : ps.z; /* when Berit comes all the way from the first count, Noor stands clear of it and walks in for the hand */
        this.standAt = { x: tx, z: tz, face: ps.face }; /* she walks there: here() */
      }
    }
    if (data.cue && !(w.sound.playing(data.cue))) this.cue(0); /* what is playing goes on, until she is counted in */
    w.sound.memory(.55);
  }

  now() { return null; }
  down() {}
  up() {}
  floor() {}
  owns() { return this.state !== 'place'; }
  held(k) { return TUNE.pressMode ? !!this.virtual?.[k] : !!HELD3[k]; }
  any() {
    return TUNE.pressMode
      ? Object.values(this.virtual || {}).some(Boolean)
      : ['left', 'right', 'up', 'down', 'space'].some(k => HELD3[k]);
  }
  get running() { return this.state === 'run'; }
  get stands() { return this.running || this.over || this.state === 'wind' && this.wind > 0 && this.wind < 1 ? 0 : this.state === 'wait' ? this.clock < this.at - 1 : 1; } /* she is counted in standing, and is in the first shape on the last of the four (rest.js). Wound into the rope, she stands in it until then */

  key(k, on) {
    if (this.over || this.auto) return;
    if (on) this.idle = 0;

    if (TUNE.pressMode) {
      if (!on) return;
      const V = this.virtual ||= {};
      if (this.state === 'wind') {
        if (k === 'left') V.left = !V.left;
        return;
      }
      if (this.state === 'ready') {
        const f = this.keys[this.c0];
        if (k === f.key) {
          if (!this.came) return;
          if (f.do === 'press') V[k] = true;
          this.count_in();
        } else if (k === 'left' || k === 'right') {
          this.state = 'place';
          this.w.b.clip3 = null;
          this.w.keys[k] = true;
        }
        return;
      }
      if (this.running) {
        const n = this.hang ? this.hang.n : this.next();
        const e = this.keys[n];
        // Press-once toggle for holds, while letting simultaneous taps fire without dropping the hold
        if (e?.tap && k === e.tap) {
          // handled below as tap
        } else if (e?.free && k === e.key) {
          V[e.free] = false;
          // handled below as tap
        } else if (e?.do === 'free' && k === e.key) {
          for (const x in V) V[x] = false;
          return;
        } else if (e && (e.do === 'press' || e.do === 'on') && k === e.key) {
          for (const x in V) V[x] = false;
          V[k] = true;
          return;
        } else if (V[k]) {
          V[k] = false;
          return;
        }
      }
    }

    if (!on) return;

    if (this.state === 'wind') return;

    if (this.state === 'ready') {
      const f = this.keys[this.c0];
      if (k === f.key) {
        if (!this.came) return;
        this.count_in();
      } else if (k === 'left' || k === 'right') {
        this.state = 'place';
        this.w.b.clip3 = null;
        this.w.keys[k] = true;
      }
      return;
    }

    if (!this.running) return;

    // Check simultaneous hold+tap counts FIRST, then plain tap counts
    for (let n = this.c0; n <= this.c1; n++) {
      if (this.got[n]) continue;
      const e = this.keys[n];
      const near = this.hang?.n === n || Math.abs(this.c - n) <= .55;
      if (!near) continue;
      if (e.tap && k === e.tap) {
        if (this.held(e.key)) {
          this.got[n] = 1;
          this.bad = null;
          if (this.hang?.n === n) this.resume();
          return;
        }
        this.wrongs++;
        this.bad = { t: 2.0, text: TUNE.pressMode ? `Press ${NAME3[e.key]}, then press ${NAME3[e.tap]}.` : `Hold ${NAME3[e.key]} while you press ${NAME3[e.tap]}.` };
        this.say('wrong', n);
        return;
      }
      if (e.do === 'tap' && k === e.key) {
        this.got[n] = 1;
        this.bad = null;
        if (this.hang?.n === n) this.resume();
        return;
      }
    }

    // Wrong key pressed during an active count: warn and wait, never restart
    const n = this.hang ? this.hang.n : this.next();
    const want = this.keys[n];
    if (!want || n > this.c1) return;
    const prev = this.keys[n - 1];
    const okKeys = new Set([want.key, want.tap, prev?.key].filter(Boolean));
    if (want.do === 'nothing') {
      this.wrongs++;
      this.bad = { t: 1.8, text: 'Hands off the keys. Stay up on one leg.' };
      this.say('wrong', n);
    } else if (!okKeys.has(k) && (this.hang?.n === n || this.c > n - .55)) {
      this.wrongs++;
      const need = TUNE.pressMode ? want.tap ? this.held(want.key) ? `Press ${NAME3[want.tap]}.` : `Press ${NAME3[want.key]}, then press ${NAME3[want.tap]}.` : want.do === 'free' ? `Press ${NAME3[want.key]} again to let go.` : `Press ${NAME3[want.key]}.` : want.tap ? `Hold ${NAME3[want.key]}, and press ${NAME3[want.tap]}.` : want.do === 'press' || want.do === 'on' ? `Hold ${NAME3[want.key]}.` : want.do === 'free' ? `Let go of ${NAME3[want.key]}.` : `Press ${NAME3[want.key]}.`;
      this.bad = { t: 1.8, text: `Wrong key. ${need}` };
      this.say('wrong', n);
    }
  }

  // Noor is where she has to be for it, and until she is nothing begins: she walks there, in sight
  // the music of the counts that are taught, and not its first two bars every time. lead: how many counts before the round's own first one
  cue(lead) { const d = this.data; this.w.sound.cue(d.cue, { from: (2 * ((this.c0 || 1) - 1 - lead) + 48) % 48, now: true, rate: SUNG3 / this.pace }); }
  count_in() { this.state = 'wait'; if (this.data.cue) { this.cue(4); this.clock = -.08; } this.at = Math.ceil(this.clock + .06) + 4; } /* five, six, seven, eight, as in chapter two, over the four counts of music before hers */
  here() {
    const w = this.w, q = this.by || this.pupil; if (!this.noor) return true; if (this.came) return true;
    const there = q ? come3(w, frame3(this.c0), q.place) : come3(w, 0, this.standAt);
    if (there) this.came = 1; return there;
  }
  next() { for (let n = this.c0; n <= this.c1; n++) if (!this.got[n]) return n; return this.c1 + 1; }
  say(what, n) { const k = this.data.off?.(what, n); if (k && !this.told[k]) { this.told[k] = 1; this.w.remark(this.id, k); } }

  stop(n, what, key) {
    if (this.hang) return;
    this.hang = { n, what, key: key || this.keys[n]?.key, crept: 0, t: 0 };
    this.hung[n] = 1;
    this.go = null;
    this.say(what, n);
  }

  resume() {
    const m = Math.ceil(this.c + .25);
    let T = Math.ceil(this.clock + .35);
    if ((m - this.c) / (T - this.clock) > 1.6) T++;
    this.hang = null;
    this.go = { from: this.c, t: this.clock, m, T };
  }

  tick(dt) {
    this.clock += dt / this.pace;
    const s = this.w.sound, c = this.data.cue && s.playing(this.data.cue) ? s.counts() : null;
    if (c == null) return;
    const d = c - this.clock, off = d - Math.round(d);
    this.clock += clamp(off, -dt * .35, dt * .35);
  }

  update(dt) {
    const w = this.w, b = w.b;
    this.tick(dt);
    this.idle += dt;
    if (this.bad && (this.bad.t -= dt) <= 0) this.bad = null;
    if (this.over) { this.show(); return; }

    const here = this.here();
    if (this.state === 'place') {
      const S = this.stand, dx = S.x - b.x, dir = w.keys.left || w.keys.right;
      this.near = Math.abs(dx) < .55;
      if (this.near && !dir && step3(w, b, this.last ||= { ...S, v: 1.1 }, dt) && at3(b, S)) this.state = this.data.wind ? 'wind' : 'ready'; /* the last half metre on her own feet, and round to face the way it begins */
      if (!this.near || dir) this.last = null;
    }

    if (this.state === 'wind') {
      if (this.auto) {
        this.wind = Math.min(1, this.wind + dt / .8);
        if (this.wind >= 1 && here) this.count_in();
      } else {
        if (this.held('left') && this.wind < 1 && here) {
          this.wind = Math.min(1, this.wind + dt / 2.4);
          this.idle = 0;
        }
        if (this.wind >= 1) {
          if (TUNE.pressMode && this.virtual) this.virtual.left = false;
          if (!this.held('left')) this.state = 'ready';
        }
      }
    }

    if (this.state === 'wait') {
      const f = this.keys[this.c0];
      if (this.clock >= this.at && here) { /* let go of while they were counted in: it is late, and not too soon */
        this.state = 'run';
        this.off = this.at - this.c0;
        if (f.do !== 'press' || this.auto || this.held(f.key)) this.got[this.c0] = 1;
        w.sound.make('breath', { level: .4 });
      }
    }

    if (this.running) this.run(dt);

    if ((this.idle > 14 && !this.told.help && this.state !== 'run') || (this.hang?.t > 6 && !this.told.help)) {
      this.told.help = 1;
      w.remark(this.id, 'help');
    }

    const done = Object.keys(this.got).length / (this.c1 - this.c0 + 1);
    this.memory += ((this.hang ? .78 : .52 * (1 - done)) - this.memory) * (1 - Math.exp(-3 * dt));
    w.sound.memory(this.memory);
    this.show();
  }

  run(dt) {
    if (this.hang) {
      const H = this.hang, e = this.keys[H.n];
      H.t += dt;
      const d = Math.min(dt / this.pace * .1, Math.max(0, .3 - H.crept));
      if (H.what !== 'early-foot') { H.crept += d; this.c += d; }
      let ok = false;
      if (H.what === 'early') ok = this.held(H.key);
      else if (e.tap) ok = false;
      else if (e.do === 'nothing') ok = !this.any();
      else if (e.do === 'free') ok = !this.held(e.key);
      else if (e.do !== 'tap') ok = this.held(e.key);
      if (ok) {
        if (H.what !== 'early') this.got[H.n] = 1;
        this.resume();
        if (e.tap && this.go.m > H.n && this.c < H.n) { this.go.m = H.n; if (this.go.T - this.clock < .35) this.go.T++; } /* she let go before a count with two keys: holding it again is what was asked for, and it goes on to that count */
      }
      return;
    }

    if (this.go) {
      const G = this.go;
      this.c = lerp(G.from, G.m, clamp((this.clock - G.t) / (G.T - G.t)));
      if (this.clock >= G.T) { this.off = G.T - G.m; this.go = null; }
    } else {
      this.c = this.clock - this.off;
    }

    if (this.auto) {
      for (let n = this.c0; n <= this.c; n++) this.got[n] = 1;
    } else {
      for (let n = this.c0; n <= this.c1; n++) {
        if (this.got[n]) continue;
        const e = this.keys[n], d = this.c - n;
        if (d < -.55) break;

        if (e.tap) {
          // Two keys at once: must keep e.key held while waiting for e.tap
          if (!this.held(e.key)) { this.stop(n, 'early', e.key); break; }
          if (d >= .55) this.stop(n, 'late', e.tap);
          break;
        }
        if (e.do === 'nothing') {
          if (this.any()) { this.stop(n, 'early-foot'); break; }
          if (d >= -.35) { this.got[n] = 1; continue; }
          break;
        }
        if (e.do === 'free') {
          if (!this.held(e.key)) { this.got[n] = 1; continue; }
          if (d >= .55) this.stop(n, 'long', e.key);
          break;
        }
        if (e.do === 'on') {
          if (this.held(e.key)) { this.got[n] = 1; continue; }
          this.stop(n, 'early', e.key);
          break;
        }
        if (e.do === 'press') {
          if (this.held(e.key)) { this.got[n] = 1; continue; }
          if (d >= .55) this.stop(n, 'late', e.key);
          break;
        }
        if (e.do === 'tap') {
          if (d >= .55) this.stop(n, 'late', e.key);
          break;
        }
      }
    }

    // Mid-hold check: a key that must stay down across consecutive counts
    if (!this.auto && !this.hang) {
      const n = this.next(), e = this.keys[n], p = this.keys[n - 1];
      if (n <= this.c1 && e.do === 'on' && this.got[n - 1] && p?.key === e.key && this.c < n - .55 && !this.held(e.key)) {
        this.stop(n, 'early', e.key);
      }
    }

    const end = this.c1 === 24 ? 24.95 : this.c1 + .9;
    if (this.c >= end && this.next() > this.c1) this.finish(1);
  }

  finish(v) {
    if (this.over) return;
    this.over = 'done';
    this.w.keys.left = this.w.keys.right = false;
    const all = this.c1 - this.c0 + 1;
    const share = 1 - Object.keys(this.hung).length / all;
    this.value = v == null ? null : (this.auto ? 1 : share) * (this.o.most ?? .7);
    afterRest(this.w, .7, () => { this.done = this.w.t; this.o.finish(this.value); }, () => !this.pupil || this.pupil.ended > 1);
  }

  show() {
    const w = this.w, b = w.b, rest = this.over === 'done', stands = this.stands; if (this.taken) { if (this.postPos && this.noor) this.post(); return; } /* a game opened again when it was over: they are at rest */
    if (this.state === 'wind') {
      const wf = lerp(1917, 1866, this.wind);
      b.clip3 = { f: wf, place: this.place, own: this, loud: 0, stands };
    } else if (this.state !== 'place') {
      const cf = frame3(Math.min(this.c, 25));
      b.clip3 = { f: cf, place: this.place, own: this, loud: this.running && !this.over ? .45 : 0, stands, rest };
    }

    // Partner beside (mooring-out)
    if (this.by) {
      const q = this.by, a = q.P.b;
      const c = this.running ? Math.min(this.c + (this.hang ? 0 : q.ahead * smooth(this.c0, this.c0 + .8, this.c)), this.c1 + .95) : this.c0;
      q.c = q.c == null ? c : Math.max(q.c, c);
      if (this.came) a.clip3 = { f: frame3(q.c), place: q.place, own: this, loud: this.running ? .18 : 0, stands, rest };
    }

    // Pupil behind her (mooring-again): Noor dances 0.8 counts behind Berit
    if (this.pupil) {
      const q = this.pupil, a = q.P.b;
      if (rest) q.on = (q.on || 0) + (this.w.dt3 || .016) / this.pace; /* Berit is done, and she dances her last count to its end */ const c = this.running ? clamp(this.c - q.behind + (q.on || 0), this.c0, this.c1 + .95) : this.c0;
      if (this.came) a.clip3 = { f: frame3(c), place: q.place, own: this, loud: this.running && !q.ended ? .18 : 0, stands, rest: rest && c >= this.c1 + .94 }; if (rest && c >= this.c1 + .94) q.ended = (q.ended || 0) + 1;
    }

    if (this.postPos && this.noor) this.post();
  }

  // Noor as the post (mooring-lean, mooring-down, mooring-noor, and the last part of the run from the top)
  post() {
    const w = this.w, b = w.b; {
      const nb = this.noor.b, ps = this.postPos;
      nb.clip3 = null;
      const back = this.data.postBack || (this.running ? this.c >= 9 || this.c < 3.4 : this.c0 < 4);
      const tx = back ? ps.backX : ps.x, tz = back ? ps.backZ : ps.z;
      if (this.came && Math.hypot(tx - nb.x, tz - nb.z) > .06 && !w.walks3?.Noor) w.goes3?.('Noor', { x: tx, z: tz, face: ps.face, v: this.running ? .95 : 1.3, back: this.running && tx > nb.x }); /* she backs away from it, watching */
      else if (this.came && !w.walks3?.Noor) nb.face = ps.face;
      // On counts 6.5..8 (until frame 1760), Noor's right hand meets Berit's right wrist cleanly and opens on 8
      const cf = frame3(Math.min(this.c, 25));
      const waitPt = [nb.x - .48, 1.22, nb.z - .10];
      if (!this.data.postBack && this.state !== 'place' && cf >= 1720 && cf <= 1785) {
        const save = p => { this.lastWrist = p.slice(); };
        if (cf < WRIST_GO) {
          const k = smooth(1730, 1742, cf);
          const closed = cf >= 1736;
          if (k >= .99) {
            this.postGrip = cf <= 1756 || !this.lastWrist
              ? { live: b, save, closed, recoil: 0, lean: this.hang ? .02 : .13 }
              : { target: this.lastWrist, closed, recoil: 0, lean: this.hang ? .02 : .13 };
          } else {
            this.postGrip = { target: waitPt, aimLive: b, k, save, closed, recoil: 0 };
          }
        } else if (this.lastWrist) {
          this.postGrip = { target: this.lastWrist, closed: false, recoil: .022 };
        } else {
          this.postGrip = { target: waitPt, closed: false, recoil: 0 };
        }
      } else {
        this.postGrip = null;
      }
    }
  }

  mark() {
    if (this.over || this.auto) return;
    this.auto = true;
    this.hang = null;
    if (this.running) this.resume();
    else if (this.state === 'wind') this.wind = 1;
    else this.count_in();
  }

  leave() { this.over = 'left'; this.done = this.w.t; this.o.finish(null); }
  kept() { return { over: !!this.over || !!this.auto, value: this.auto ? this.o.most ?? .7 : this.value ?? null }; }
  take({ over, value }) {
    if (!over) return;
    this.over = 'done'; this.taken = 1;
    this.w.after_(.4, () => { this.done = this.w.t; this.o.finish(value); });
  }

  view() {
    const L = [[this.w.b, 1.25, 1.25]];
    if (this.noor) L.push([this.noor.b, .9, .9]);
    return this.w.hold_(L, .46);
  }

  // ---- the strip: grouped in threes, with a second track for simultaneous keys (rung three) ----
  strip3() {
    if (this.state === 'wind') return { list: [{ n: '', word: '', wide: 483, bar: { kind: 'hold', span: 1, text: TUNE.pressMode ? '← to wind in' : 'hold ← to wind in', on: 0, fill: Math.round(this.wind * 100) } }], say: this.saying() }; /* it fills as the rope goes round her */
    const now = !this.running || this.over ? 0 : this.hang ? this.hang.n : Math.round(this.c);
    return { list: row3(this.keys, this.c0, this.c1, now, n => !!this.got[n], k => this.held(k)), say: this.saying(), at: Math.max(0, now - this.c0) }; /* all of the round: roll.js shows as much of it as there is room for */
  }

  saying() {
    const press = TUNE.pressMode;
    if (this.over || this.auto) return '';
    if (this.state === 'place') return this.near ? '' : 'Walk to the cross on the belt.';
    if (this.state === 'wind') {
      if (!this.came) return '';
      if (this.wind >= 1) return press ? 'Press → to spin out.' : 'Let go of ←, then hold → to spin out.';
      return this.held('left') ? press ? 'Winding in.' : 'Winding in. Keep holding ←.' : press ? 'Press ← to wind yourself in.' : 'Hold ← to wind yourself in.';
    }
    const f = this.keys[this.c0];
    if (this.state === 'ready' && !this.came) return '';
    if (this.state === 'ready') return `${f.do === 'press' && !press ? 'Hold' : 'Press'} ${NAME3[f.key]} to begin.`;
    if (this.state === 'wait') return COUNT_IN[clamp(Math.floor(5 - this.at + this.clock), 0, 4)];
    if (this.bad) return this.bad.text;

    const n = this.hang ? this.hang.n : this.next(), e = this.keys[n];
    if (!e || n > this.c1) return '';
    if (this.hang?.what === 'early') return `Too soon. ${press ? 'Press' : 'Hold'} ${NAME3[this.hang.key]} again.`;
    if (this.hang?.what === 'late' && this.hang.t > .3) { const one = `${e.tap ? `${press ? 'With' : 'Hold'} ${NAME3[e.key]}${press ? ',' : ' and'} press ${NAME3[e.tap]}` : !press && e.free && this.held(e.free) ? `Let go of ${NAME3[e.free]}, and press ${NAME3[e.key]}` : `${e.do !== 'tap' && !press ? 'Hold' : 'Press'} ${NAME3[e.key]}`}`; return `You are late, and Noor is waiting. ${one}.`; }
    if (this.hang?.what === 'early-foot') return 'Take your hands off the keys. Stay up on one leg.';
    const p = this.keys[n - 1], down = p && (p.do === 'press' || p.do === 'on') && this.held(p.key);
    if (!this.hang && this.c < n - .5) {
      if (down) return press ? '' : `Keep holding ${NAME3[p.key]}.`;
      if (p?.do === 'nothing') return this.any() ? 'Hands off the keys.' : 'Stay up. Press nothing.';
      return '';
    }
    if (e.tap) {
      return this.held(e.key)
        ? `${press ? 'With' : 'Keep holding'} ${NAME3[e.key]}, press ${NAME3[e.tap]}.`
        : `${press ? 'Press' : 'Hold'} ${NAME3[e.key]} and press ${NAME3[e.tap]}.`;
    }
    if (e.do === 'nothing') return this.any() ? 'Hands off the keys.' : 'Stay up. Press nothing.';
    if (e.do === 'free') return press ? (this.held(e.key) ? `Press ${NAME3[e.key]} again to let go.` : '') : `Let go of ${NAME3[e.key]}.`;
    if (e.do === 'on') return press ? '' : `Keep holding ${NAME3[e.key]}.`;
    if (!press && e.free && this.held(e.free)) return `Let go of ${NAME3[e.free]}, and press ${NAME3[e.key]}.`;
    return `${e.do === 'press' && !press ? 'Hold' : 'Press'} ${NAME3[e.key]}.`;
  }
}

export function row3(keys, from, to, now, got, held) {
  const list = [];
  for (let n = from; n <= to; n++) {
    const e = keys[n];
    if (!e) continue;
    const lit = now === n;
    const gap = n > from && (n - 1) % 3 === 0;
    const q = { n: String(n), word: e.word || '', lit, was: got(n) && !lit, gap, bar: null, plus: null };
    // Second-track simultaneous tap ("+ space", "+ →") under an active hold bar
    if (e.tap) {
      q.plus = { text: '+ ' + NAME3[e.tap], lit, was: got(n) && !lit };
    }
    list.push(q);
    // Avoid duplicating hold bar cells that are continuations of the same held key
    if (e.do === 'on' && n > from && keys[n - 1]?.key === e.key && (keys[n - 1].do === 'press' || keys[n - 1].do === 'on')) continue;
    let end = n;
    const long = e.do === 'press' || e.do === 'on';
    if (long) {
      while (end < to && keys[end + 1]?.do === 'on' && keys[end + 1]?.key === e.key) end++;
    }
    const on = now >= n && now <= end;
    const isHeld = long && held(e.key);
    q.bar = {
      kind: long ? 'hold' : e.do === 'tap' ? 'tap' : e.do === 'free' ? 'free' : 'rest',
      span: end - n + 1,
      text: long ? (TUNE.pressMode ? NAME3[e.key] : `hold ${NAME3[e.key]}`) : e.do === 'tap' ? NAME3[e.key] : e.do === 'free' ? 'let go' : '·',
      on,
      held: on && isHeld,
      was: got(end) && !on,
    };
  }
  return list;
}

// ---- rendered on the slip at the top of the picture: grouped in threes, with a dedicated second track for simultaneous keys ----
let box3 = null, drawn3 = '', mine3 = false;
export function strip3(B, counting) {
  const V = document.getElementById('verdict');
  const S = B?.strip3 && !B.over ? B.strip3() : null;
  if (B?.strip3 && B.over) document.getElementById('how').hidden = true;
  if (!S) {
    if (mine3) { unroll(box3); unbeside(); V.textContent = drawn3 = ''; mine3 = false; }
    return;
  }
  mine3 = true;
  if (!box3) {
    const s = document.createElement('style');
    s.textContent = `#steps3 { padding-top: 6px; }
#steps3 > div { row-gap: 2px; }
#steps3:empty { display: none; }
#steps3 > div > * { text-align: center; color: #85755f; white-space: nowrap; }
#steps3 .narrow.free { font-size: 12px; }
#steps3 .gap { margin-left: 6px; }
#steps3 b { grid-row: 1; font: 400 27px/30px 'Covered By Your Grace'; }
#steps3 i.bar { grid-row: 2; box-sizing: border-box; height: 25px; margin-top: 3px; padding: 0 3px; border: 1.5px solid transparent; font: normal 13px/22px 'Special Elite', monospace; }
#steps3 i.bar.wide { font-size: 12px; padding: 0 1px; margin-left: 2px; }
#steps3 i.plus { grid-row: 3; box-sizing: border-box; height: 23px; margin-top: 2px; border: 1.5px solid #8d7a5c; border-radius: 4px; margin-inline: 3px; color: #2a2320; background: #f2e8cc; font: normal 12.5px/20px 'Special Elite', monospace; }
#steps3 em { grid-row: 4; font: normal 15px/18px 'IM Fell DW Pica', serif; min-height: 18px; }
#steps3 i.bar.hold, #steps3 i.bar.tap { border-color: #8d7a5c; color: #2a2320; }
#steps3 i.bar.hold { border-radius: 13px; }
#steps3 i.bar.tap { border-radius: 4px; margin-inline: 5px; }
#steps3 i.bar.free, #steps3 i.bar.rest { font-size: 12.5px; }
#steps3 .was { color: #2a2320; }
#steps3 i.bar.hold.was, #steps3 i.bar.tap.was, #steps3 i.plus.was { background: #cdbb8c; }
#steps3 i.bar.hold.held { background: #4a3b2a; border-color: #2a2320; color: #fff7e4; }
#steps3 .lit, #steps3 i.bar.tap.lit, #steps3 i.bar.hold.lit, #steps3 i.plus.lit { color: #fff7e4; background: #8a1c18; border-color: #8a1c18; }
#steps3 b.lit { font-size: 36px; }
#steps3 i.bar.hold.lit, #steps3 i.bar.tap.lit, #steps3 i.bar.held { font-size: 15px; }
#steps3 i.bar.wide.lit, #steps3 i.bar.wide.held { font-size: 12px; }
#steps3 i.bar.tap.lit { margin-inline: 1px; }
#steps3 i.plus.lit { font-size: 14px; margin-inline: 0; }`;
    document.head.append(s);
    box3 = document.createElement('div');
    box3.id = 'steps3';
    box3.setAttribute('aria-hidden', 'true');
    document.getElementById('counts').after(box3);
  }
  const list = counting ? S.list : [];
  const key = JSON.stringify(list);
  let nodes = null;
  if (key !== drawn3 || !box3.firstChild) {
    drawn3 = key;
    const put = (tag, text, cls, col, span = 1) => {
      const e = document.createElement(tag);
      e.textContent = text;
      e.className = cls;
      e.style.gridColumn = `${col} / span ${span}`;
      return e;
    };
    const how = q => (q.lit || q.on ? (q.held ? 'held' : 'lit') : q.was ? 'was' : '');
    nodes = [];
    list.forEach((q, i) => {
      const col = i + 1;
      const g = q.gap ? ' gap' : '';
      nodes.push(put('b', q.n, how(q) + g, col));
      if (q.bar) {
        const wide = !q.wide && q.bar.span === 1 && q.bar.text.length > 7 ? ' wide' : '';
        const many = q.bar.span > 1, B = put('i', many ? '' : q.bar.text, `bar ${q.bar.kind} ${how(q.bar)}${g}${wide}${q.wide ? ' narrow' : ''}`, col, q.bar.span);
        if (many) B.append(Object.assign(document.createElement('span'), { className: 'ride', textContent: q.bar.text }));
        if (q.bar.fill != null) B.style.background = `linear-gradient(90deg, #cdbb8c ${q.bar.fill}%, transparent ${q.bar.fill}%)`;
        nodes.push(B);
      }
      if (q.plus) nodes.push(put('i', q.plus.text, `plus ${how(q.plus)}${g}`, col));
      if (q.word) nodes.push(put('em', q.word, (q.was || q.lit ? 'was' : '') + g, col));
    });
  }
  if (list.length || S.say) document.getElementById('how').hidden = false; /* before it is rolled, as in phrase.js: what is hidden can't be */
  roll(box3, nodes, list.map(q => q.wide || 78), S.at ?? list.findIndex(q => q.lit), B);
  if (V.textContent !== S.say) V.textContent = S.say;
  beside(B);
}
