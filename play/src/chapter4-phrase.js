// Chapter four's call-and-response phrase engine (kind=phrase4, as='phrase'): rung four of the ladder.
//   - Wraps the phrase discipline (half-count windows, wait-never-restart, hold/tap keys) with a partner's row and an entry that lights off a call, not off the clock alone.
//   - Round 2 (mooring-wait): frames 2278 to 2371, his counts 5 to 8 (pace 1.067 s while learning).
//   - Entry 5 stays hollow until the plank bangs, fills in two steps (bang, two), and only then lights.
//   - Early at the entry (before the bang, or between the bang and its two): nothing moves, she lifts her head a little and folds again, remark off1 once.
//   - Late at the entry: she goes on the next count; partner's row moves on and waits at its next mark.
//   - No key for four counts after the entry: remark off2 once, plank lifts and bangs again. Late costs a wait; nothing starts again.
import { TUNE } from './tuning.js';
import { clamp, lerp, smooth } from './draw.js';
import { beside, unbeside } from './beside.js';
import { roll } from './roll.js';
import { afterRest } from './rest.js';

export const FROM4 = 2183;
export const TO4 = 2561;
export const COUNTS4 = 16;
export const COUNT4 = (TO4 + 1 - FROM4) / COUNTS4;
export const FPS4 = 30;
export const SUNG4 = .8;
export const LEARN4 = SUNG4 / .75;
export const FOLD_FRAME = 2279;
export const LAST4 = 2371;

// The cut at 2280 in motion.json: move everything from 2280 on by (+1.82, 0, -0.17) m and blend over 8 frames (2279..2287).
export const CUT4 = 2280;
export const CUT4_OFF = [1820, 0, -170];
export const CUT4_END = 2287;

export const frame4 = (c, lo = FROM4, hi = TO4) => clamp(FROM4 + (c - 1) * COUNT4, lo, hi);

// His sixteen counts, and what each asks of the hands. entry: where he comes in off Noor's foot, two counts before it. A tap while another key is held is `tap`, as in chapter three
export const KEYS4 = {
  1: { do: 'press', key: 'down', word: 'sit', entry: true },
  2: { do: 'on', key: 'down', word: 'bow' },
  3: { do: 'tap', key: 'up', free: 'down', word: 'arm' },
  4: { do: 'press', key: 'space', word: 'fold' },
  5: { do: 'press', key: 'down', word: 'hands', entry: true },
  6: { do: 'tap', key: 'up', free: 'down', word: 'up' },
  7: { do: 'press', key: 'right', word: 'run' },
  8: { do: 'on', key: 'right', word: 'run' },
  9: { do: 'on', key: 'right', word: 'low', entry: true },
  10: { do: 'on', key: 'right', tap: 'up', word: 'jump' },
  11: { do: 'on', key: 'right', tap: 'down', word: 'land' },
  12: { do: 'on', key: 'right', word: 'on' },
  13: { do: 'tap', key: 'up', free: 'right', word: 'arms', entry: true },
  14: { do: 'tap', key: 'space', word: 'leg' },
  15: { do: 'press', key: 'right', word: 'spin' },
  16: { do: 'on', key: 'right', word: 'spin' },
};

export const NAME4 = { up: '↑', down: '↓', left: '←', right: '→', space: 'space' };

export const PHRASES4 = {
  'mooring-wait': {
    counts: [5, 8],
    frames: [2278, 2371],
    pace: LEARN4,
    fold: FOLD_FRAME,
    callLead: 2,
    missCounts: 4,
    cue: null,
    off: (what, n) => {
      if (what === 'early-entry') return 'off1';
      if (what === 'missed-entry') return 'off2';
      if (n === 6 || what === 'late' || what === 'early') return 'off3';
      return null;
    },
  },
};

export const HELD4 = {};
const MAP4 = { arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right', arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down', ' ': 'space', enter: 'space' };

export function listen4(w) {
  const stopped = () => !document.getElementById('pause')?.hidden;
  addEventListener('keydown', e => {
    const k = MAP4[e.key.toLowerCase()];
    if (!k || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    HELD4[k] = true;
    if (!stopped() && !w.hold?.text) w.bout?.key?.(k, true);
  });
  addEventListener('keyup', e => {
    const k = MAP4[e.key.toLowerCase()];
    if (!k) return;
    HELD4[k] = false;
    if (!stopped()) w.bout?.key?.(k, false);
  });
  addEventListener('blur', () => { for (const k in HELD4) HELD4[k] = false; });
}

// ---- Sound for Bruno's plank slamming flat onto wooden classroom floorboards ----
// Built directly with the existing WebAudio context (nothing in score/ changed), unmistakable against footsteps, knuckles and pattens.
let bangNoise = null;
function isMuted() {
  const b = document.querySelector('.hush[aria-pressed]');
  return b && b.getAttribute('aria-pressed') === 'false';
}

export function playPlankBang(sound, level = 1, inSec = 0) { /* inSec: in how many seconds it is to be heard. What the machine takes to sound it is taken off */
  const ctx = sound?.score?.context;
  if (!ctx || ctx.state !== 'running' || isMuted()) return false;
  const vol = (TUNE.volume ?? .8) * level;
  if (vol <= .001) return false;
  try {
    const now = ctx.currentTime + Math.max(.004, inSec - (sound.score.latency?.() || 0));
    if (!bangNoise || bangNoise.sampleRate !== ctx.sampleRate) {
      const len = Math.floor(ctx.sampleRate * .14);
      bangNoise = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = bangNoise.getChannelData(0);
      let s = 1337;
      for (let i = 0; i < len; i++) {
        s = (s * 16807) % 2147483647;
        ch[i] = (s / 1073741823.5 - 1);
      }
    }
    const master = ctx.createGain();
    master.gain.value = Math.min(.9, .62 * vol);
    master.connect(ctx.destination);

    // 1. Broad wooden slap (2 m plank hitting boards flat)
    const slap = ctx.createBufferSource();
    slap.buffer = bangNoise;
    const slapBp = ctx.createBiquadFilter();
    slapBp.type = 'bandpass';
    slapBp.frequency.setValueAtTime(760, now);
    slapBp.Q.value = 1.15;
    const slapG = ctx.createGain();
    slapG.gain.setValueAtTime(.0001, now);
    slapG.gain.linearRampToValueAtTime(.85, now + .003);
    slapG.gain.exponentialRampToValueAtTime(.0001, now + .068);
    slap.connect(slapBp); slapBp.connect(slapG); slapG.connect(master);
    slap.start(now); slap.stop(now + .085);

    // 2. Sharp wood-edge crack
    const crack = ctx.createBufferSource();
    crack.buffer = bangNoise;
    const crackBp = ctx.createBiquadFilter();
    crackBp.type = 'bandpass';
    crackBp.frequency.setValueAtTime(1920, now);
    crackBp.Q.value = 2.0;
    const crackG = ctx.createGain();
    crackG.gain.setValueAtTime(.0001, now);
    crackG.gain.linearRampToValueAtTime(.46, now + .002);
    crackG.gain.exponentialRampToValueAtTime(.0001, now + .028);
    crack.connect(crackBp); crackBp.connect(crackG); crackG.connect(master);
    crack.start(now); crack.stop(now + .04);

    // 3. Hollow floorboard thud (rapid pitch drop into resonant wooden floor mode)
    const thud = ctx.createOscillator();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(176, now);
    thud.frequency.exponentialRampToValueAtTime(62, now + .055);
    const thudG = ctx.createGain();
    thudG.gain.setValueAtTime(.0001, now);
    thudG.gain.linearRampToValueAtTime(.78, now + .004);
    thudG.gain.exponentialRampToValueAtTime(.0001, now + .21);
    thud.connect(thudG); thudG.connect(master);
    thud.start(now); thud.stop(now + .23);

    // 4. Mid-wood plank resonance
    const wood = ctx.createOscillator();
    wood.type = 'triangle';
    wood.frequency.setValueAtTime(124, now);
    wood.frequency.exponentialRampToValueAtTime(84, now + .08);
    const woodLp = ctx.createBiquadFilter();
    woodLp.type = 'lowpass';
    woodLp.frequency.value = 340;
    const woodG = ctx.createGain();
    woodG.gain.setValueAtTime(.0001, now);
    woodG.gain.linearRampToValueAtTime(.42, now + .004);
    woodG.gain.exponentialRampToValueAtTime(.0001, now + .14);
    wood.connect(woodLp); woodLp.connect(woodG); woodG.connect(master);
    wood.start(now); wood.stop(now + .16);

    // 5. Small secondary settle/bounce 62 ms later as the lever settles on its brick
    const t2 = now + .062;
    const bSrc = ctx.createBufferSource();
    bSrc.buffer = bangNoise;
    const bBp = ctx.createBiquadFilter();
    bBp.type = 'bandpass';
    bBp.frequency.value = 590;
    bBp.Q.value = 1.6;
    const bG = ctx.createGain();
    bG.gain.setValueAtTime(.0001, t2);
    bG.gain.linearRampToValueAtTime(.22, t2 + .003);
    bG.gain.exponentialRampToValueAtTime(.0001, t2 + .032);
    bSrc.connect(bBp); bBp.connect(bG); bG.connect(master);
    bSrc.start(t2); bSrc.stop(t2 + .045);
    return true;
  } catch {
    return false;
  }
}

// Who is in the near view: the plank that she listens for, she, and the desk that stops her. The same before, during and after the round, so the picture is still
export function view4(w) {
  const { plank: P, desk: D } = w.set;
  return w.hold_([[{ x: P.left, z: P.leftZ }, .05, 0], [w.b, .5, .5], [{ x: D.corner, z: D.front }, 0, .1]], .64);
}

export class Phrase4 {
  constructor(w, id, data, o) {
    Object.assign(this, {
      w, id, data, o,
      state: 'folded',
      got: {},
      hung: {},
      told: {},
      wrongs: 0,
      clock: 0,
      t: 0,
      bornAt: performance.now(),
      idle: 0,
      bad: null,
      auto: null,
      over: null,
      hang: null,
      go: null,
      peek: null,
      callAt: 2.0,
      bangCount: 0,
      bangFallen: false,
      callStep: 0,
      creakFor: -1,
      entryKind: null,
      lateBy: 0,
      waitedSec: 0,
      earlyTries: [],
      partnerWaitCol: -1,
      midBangDone: false,
      midLiftDone: false,
      deskTap: false,
      foldDark: 1,
      plank: { tilt: 1, target: 1, wobble: 0, impact: 0, bounce: 0 },
    });
    // Standard bout fields read by world.js and main.js
    Object.assign(this, { started: true, holding: false, seq: [], prints: [], pairs: [], changes: [], offs: 0, stage: 0, taught: 0, memory: .55, paint: 0 });
    [this.c0, this.c1] = data.counts;
    [this.f0, this.f1] = data.frames || [FROM4, TO4];
    this.c = this.c0;
    this.pace = data.pace || LEARN4;
    this.keys = {};
    for (let n = this.c0; n <= this.c1; n++) this.keys[n] = { ...KEYS4[n] };
    w.b.release();

    const D = w.set.dance;
    this.plank.tilt = w.plankState?.tilt ?? 1;
    this.place = { x: D.x, z: D.z, ref: FOLD_FRAME, turn: 0, scale: 1 };
    w.plankState = this.plank;
    this.show();
  }

  now() { return null; }
  down() {}
  up() {}
  floor() {}
  owns() { return true; }
  held(k) { return TUNE.pressMode ? !!this.virtual?.[k] : !!HELD4[k]; }
  any() {
    return TUNE.pressMode
      ? Object.values(this.virtual || {}).some(Boolean)
      : ['left', 'right', 'up', 'down', 'space'].some(k => HELD4[k]);
  }
  get running() { return this.state === 'run'; }
  get sinceBang() { return this.clock - this.callAt; }

  key(k, on) {
    if (this.over || this.auto) return;
    if (on && performance.now() - this.bornAt < 120) return;
    if (on) this.idle = 0;

    if (TUNE.pressMode) {
      if (!on) return;
      const V = this.virtual ||= {};
      if (this.state === 'folded') {
        if (this.callStep < 3) {
          this.earlyEntry(k);
          return;
        }
        const f = this.keys[this.c0];
        if (k === f.key) {
          V[k] = true;
          this.enterFromFold();
        } else {
          this.wrongs++;
          this.bad = { t: 1.6, text: `Wrong key. Press ${NAME4[f.key]}.` };
        }
        return;
      }
      if (this.state === 'wait-next') return;
      if (this.running) {
        const n = this.hang ? this.hang.n : this.next();
        const e = this.keys[n];
        if (e?.free && k === e.key) {
          V[e.free] = false;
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

    if (this.state === 'folded') {
      // Entry is NOT lit yet (before the bang, or between the bang and its two): early non-event + head lift + off1 once
      if (this.callStep < 3) {
        this.earlyEntry(k);
        return;
      }
      const f = this.keys[this.c0];
      if (k === f.key) {
        this.enterFromFold();
      } else {
        this.wrongs++;
        this.bad = { t: 1.6, text: `Wrong key. Hold ${NAME4[f.key]}.` };
      }
      return;
    }

    if (this.state === 'wait-next') return;
    if (!this.running) return;

    // Check tap counts first (count 6: Up)
    for (let n = this.c0; n <= this.c1; n++) {
      if (this.got[n]) continue;
      const e = this.keys[n];
      const near = this.hang?.n === n || Math.abs(this.c - n) <= .55;
      if (!near) continue;
      if (e.do === 'tap' && k === e.key) {
        this.got[n] = 1;
        this.bad = null;
        if (this.hang?.n === n) this.resume();
        return;
      }
    }

    // Wrong key warning during an active count
    const n = this.hang ? this.hang.n : this.next();
    const want = this.keys[n];
    if (!want || n > this.c1) return;
    const prev = this.keys[n - 1];
    const okKeys = new Set([want.key, prev?.key].filter(Boolean));
    if (!okKeys.has(k) && (this.hang?.n === n || this.c > n - .55)) {
      this.wrongs++;
      const need = want.do === 'press' || want.do === 'on' ? `Hold ${NAME4[want.key]}.` : `Press ${NAME4[want.key]}.`;
      this.bad = { t: 1.6, text: `Wrong key. ${need}` };
    }
  }

  earlyEntry(k) {
    // Nothing moves: she lifts her head a little and folds again, and off1 fires once
    this.peek = { t: 0, dur: .85 };
    this.earlyTries.push({ b: +this.sinceBang.toFixed(2), step: this.callStep, key: k });
    this.bad = {
      t: 1.6, soon: 1,
      text: !this.bangFallen ? 'Too soon. Wait for the bang.' : 'Too soon. Count two after the bang.',
    };
    this.say('early-entry', this.c0);
  }

  enterFromFold() {
    const b = this.sinceBang;
    const lead = this.data.callLead ?? 2;
    this.bad = null;
    this.peek = null;
    if (b <= lead + .5) {
      // Within half a count of her entry: she goes at once, and it is a good one
      this.state = 'run';
      this.c = this.c0;
      this.got[this.c0] = 1;
      this.entryKind = 'good';
      this.lateBy = +(b - lead).toFixed(2);
      this.waitedSec = +this.t.toFixed(2);
      if (Math.abs(b - lead) < .04) {
        this.off = this.callAt + lead - this.c0;
      } else {
        const m = b <= lead + .35 ? this.c0 + 1 : this.c0 + 2;
        const T = this.callAt + lead + (m - this.c0);
        this.go = { from: this.c0, t: this.clock, m, T };
      }
      this.w.sound.make('breath', { level: .35 });
    } else {
      // Late at the entry: she goes on the next count; partner's row has moved on and waits at its next mark
      this.state = 'wait-next';
      this.goAt = Math.ceil(this.clock + .12);
      this.entryKind = 'late';
      this.lateBy = +(b - lead).toFixed(2);
      this.hung[this.c0] = 1;
      this.partnerWaitCol = Math.min(4, Math.max(3, Math.floor(b)));
    }
  }

  next() {
    for (let n = this.c0; n <= this.c1; n++) if (!this.got[n]) return n;
    return this.c1 + 1;
  }

  say(what, n) {
    const k = this.data.off?.(what, n);
    if (k && !this.told[k]) {
      this.told[k] = 1;
      this.w.remark(this.id, k);
    }
  }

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

  fireBang(level = 1, isEntry = true) {
    if (isEntry) {
      this.bangCount++;
      this.bangFallen = true;
      this.callStep = 1;
    }
    this.plank.target = -1;
    this.plank.tilt = -1;
    this.plank.wobble = 0;
    this.plank.impact = 1;
    this.plank.bounce = 1;
    if (!this.bangAsked) playPlankBang(this.w.sound, level);
    this.bangAsked = false;
  }

  // the bang is asked for a moment before the plank is down, so that it is heard as it lands. t: seconds until it does
  askBang(t, level) {
    if (this.bangAsked || this.over || !(t > 0) || t > (this.w.sound.score?.latency?.() || 0) + .04) return;
    this.bangAsked = playPlankBang(this.w.sound, level, t);
  }

  updatePlank(dt) {
    const P = this.plank;
    // Animate plank tilting cleanly toward target (fast slam down, gentle lift back up)
    const speed = P.target < P.tilt ? 18 : 3.4;
    P.tilt += clamp(P.target - P.tilt, -speed * dt, speed * dt);
    if (P.impact > 0) P.impact = Math.max(0, P.impact - dt / .36);
    if (P.bounce > 0) {
      P.bounce = Math.max(0, P.bounce - dt / .16);
      P.wobble = Math.sin(P.bounce * Math.PI * 2) * .08 * P.bounce;
    } else if (!this.bangFallen && this.state === 'folded') {
      const rem = this.callAt - this.clock;
      P.wobble = rem > 0 && rem < .45 ? Math.sin(this.t * 24) * .045 * (1 - rem / .45) : 0;
    } else {
      P.wobble = 0;
    }
  }

  update(dt) {
    const w = this.w;
    this.t += dt;
    this.clock += dt / this.pace;
    this.idle += dt;
    if (this.bad && (this.bad.t -= dt) <= 0) this.bad = null;
    if (this.peek) {
      this.peek.t += dt;
      if (this.peek.t >= this.peek.dur) this.peek = null;
    }
    this.updatePlank(dt);

    if (this.over) {
      this.foldDark = Math.max(0, this.foldDark - dt * 2.5);
      this.show();
      return;
    }

    const lead = this.data.callLead ?? 2;
    const missAfter = this.data.missCounts ?? 4;

    if (this.state === 'folded') {
      const b = this.sinceBang, step = this.callStep;
      // Quiet pre-bang room sound: Bruno's breath and the plank taking his weight just before the bang
      if (!this.bangFallen && b >= -.45 && this.creakFor !== this.bangCount) {
        this.creakFor = this.bangCount;
        w.sound.make('chair', { level: .24 });
        w.sound.make('breath', { level: .18 });
      }
      if (!this.bangFallen) this.askBang(-b * this.pace, 1);
      // Bang falls!
      if (!this.bangFallen && b >= 0) {
        this.fireBang(1, true);
      }
      // Entry fills in two steps ONLY after the bang has fallen: bang -> step 1, two -> step 2, go window -> step 3 (lit)
      if (this.bangFallen) {
        if (b >= lead - .5) this.callStep = 3;
        else if (b >= 1.0) this.callStep = 2;
        else this.callStep = 1;
        if (this.bad?.soon && this.callStep !== step && this.callStep !== 2) this.bad = null; /* once it has banged, or it is time, `Too soon` is no longer true, and what to do now has to be read */
      }
      // Partner's row moves on when she is late, up to its next mark (col 5 = index 4)
      if (this.bangFallen && b >= lead + .5) {
        this.partnerWaitCol = Math.min(4, Math.floor(b));
      }
      // Auto-mark (M key): enter right on time at the lit entry
      if (this.auto && this.callStep === 3 && b >= lead - .05) {
        this.enterFromFold();
      }
      // No key for four counts after the entry: Bruno steps back up and bangs again
      if (!this.auto && this.bangFallen && b >= lead + missAfter) {
        this.say('missed-entry', this.c0);
        this.bangFallen = false;
        this.callStep = 0;
        this.partnerWaitCol = -1;
        this.plank.target = 1;
        this.callAt += 8.0;
        w.sound.make('chair', { level: .2 });
      }
    } else if (this.state === 'wait-next') {
      if (!this.held(this.keys[this.c0].key) && !this.auto) {
        this.state = 'folded';
      } else if (this.clock >= this.goAt) {
        this.state = 'run';
        this.c = this.c0;
        this.off = this.goAt - this.c0;
        this.got[this.c0] = 1;
        this.waitedSec = +this.t.toFixed(2);
        this.peek = null;
        this.bad = null;
        w.sound.make('breath', { level: .35 });
      }
    }

    if (this.running) this.run(dt);

    // Screen darkening while folded, clearing smoothly as she rises on count 5
    const wantDark = this.running ? clamp(1 - smooth(this.c0, this.c0 + .85, this.c)) : 1;
    this.foldDark += (wantDark - this.foldDark) * (1 - Math.exp(-5 * dt));

    // Help remark if stalled
    if ((this.idle > 14 && !this.told.help && !this.running) || (this.hang?.t > 6 && !this.told.help)) {
      this.told.help = 1;
      w.remark(this.id, 'help');
    }

    this.show();
  }

  run(dt) {
    if (this.hang) {
      const H = this.hang, e = this.keys[H.n];
      H.t += dt;
      const d = Math.min(dt / this.pace * .1, Math.max(0, .3 - H.crept));
      H.crept += d;
      this.c += d;
      let ok = false;
      if (H.what === 'early') ok = this.held(H.key);
      else if (e.do !== 'tap') ok = this.held(e.key);
      if (ok) {
        if (H.what !== 'early') this.got[H.n] = 1;
        this.resume();
      }
      return;
    }

    let nextC;
    if (this.go) {
      const G = this.go;
      nextC = lerp(G.from, G.m, clamp((this.clock - G.t) / Math.max(.001, G.T - G.t)));
      if (this.clock >= G.T) {
        this.off = G.T - G.m;
        this.go = null;
      }
    } else {
      nextC = this.clock - this.off;
    }
    // Never step backwards
    this.c = Math.max(this.c, nextC);

    // Prepare the plank on count 6 and sound the partner's next mark (col 5) on count 7
    if (!this.midLiftDone && this.c >= 6.15) {
      this.midLiftDone = true;
      this.plank.target = 1;
    }
    if (!this.midBangDone && !this.hang) { const G = this.go, at = G ? 7 > G.m ? G.T + 7 - G.m : G.t + (7 - G.from) / (G.m - G.from) * (G.T - G.t) : 7 + this.off; this.askBang((at - this.clock) * this.pace, .82); }
    if (!this.midBangDone && this.c >= 7.0) {
      this.midBangDone = true;
      this.fireBang(.82, false);
    }

    if (this.auto) {
      for (let n = this.c0; n <= this.c; n++) this.got[n] = 1;
    } else {
      // Mid-hold check on count 5 (1-count hold Down): letting go in the first half pauses her
      if (this.got[5] && !this.got[6] && this.c < 5.45 && !this.held('down')) {
        this.stop(5, 'early', 'down');
        return;
      }
      for (let n = this.c0; n <= this.c1; n++) {
        if (this.got[n]) continue;
        const e = this.keys[n], d = this.c - n;
        if (d < -.55) break;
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

    // Mid-hold check across 7 -> 8 (hold right for two)
    if (!this.auto && !this.hang) {
      const n = this.next(), e = this.keys[n], p = this.keys[n - 1];
      if (n <= this.c1 && e.do === 'on' && this.got[n - 1] && p?.key === e.key && this.c < n - .55 && !this.held(e.key)) {
        this.stop(n, 'early', e.key);
      }
    }

    // Her hands come down on the edge of the desk at the end of count 8
    const cf = frame4(this.c, this.f0, this.f1);
    if (!this.deskTap && cf >= this.f1 - .8) {
      this.deskTap = true;
      this.w.sound.make('patten', { level: .28 });
    }

    if (this.c >= this.c1 + .95 && this.next() > this.c1) this.finish(1);
  }

  finish(v) {
    if (this.over) return;
    this.over = 'done';
    this.w.keys.left = this.w.keys.right = false;
    const all = this.c1 - this.c0 + 1;
    const share = 1 - Object.keys(this.hung).length / all;
    this.value = v == null ? null : (this.auto ? 1 : share) * (this.o.most ?? .8);
    // Her hands are on the desk for a moment, and then she stands up from it (show)
    this.overAt = this.w.t;
    this.w.shown ||= {};
    this.w.shown.atDesk = 1;
    this.w.shown.folded = 0;
    afterRest(this.w, .8, () => { this.done = this.w.t; this.o.finish(this.value); });
  }

  show() {
    const w = this.w, b = w.b; if (this.taken) return;
    const cf = this.running || this.over ? frame4(this.c, this.f0, this.f1) : FOLD_FRAME;
    let peekAmt = 0;
    if (this.peek) {
      const t = this.peek.t, d = this.peek.dur;
      peekAmt = smooth(0, .20, t) * (1 - smooth(.42, d, t));
    }
    const deskAmt = this.running || this.over ? smooth(this.f1 - 6, this.f1, cf) : 0;
    b.clip4 = {
      f: cf,
      place: this.place,
      own: this,
      loud: this.running && !this.over ? .38 : 0,
      peek: peekAmt,
      desk: deskAmt,
      stands: 0, /* she is down there already, and begins from that */
      rest: this.over === 'done' && w.t - this.overAt > .5,
    };
  }

  mark() {
    if (this.over || this.auto) return;
    this.auto = true;
    this.hang = null;
    if (this.running) this.resume();
    else if (this.state === 'folded' && this.callStep >= 3) this.enterFromFold();
  }

  leave() { this.over = 'left'; this.done = this.w.t; this.o.finish(null); }
  kept() { return { over: !!this.over || !!this.auto, value: this.auto ? this.o.most ?? .8 : this.value ?? null }; }
  take({ over, value }) {
    if (!over) return;
    this.over = 'done'; this.taken = 1;
    this.w.after_(.4, () => { this.done = this.w.t; this.o.finish(value); });
  }

  view() { return view4(this.w); }

  // ---- Two-row strip state: upper row is the partner's (bang marks + dots), lower row is hers (shifted 2 right) ----
  partnerState() {
    const cols = 6;
    let active = -1, waiting = false;
    if (this.state === 'folded' || this.state === 'wait-next') {
      if (this.bangFallen) {
        const b = this.sinceBang;
        if (b < 1.0) active = 0;
        else if (b < 1.5) active = 1;
        else if (b < 2.5) active = 2;
        else if (b < 3.5) active = 3;
        else { active = 4; waiting = true; }
      }
    } else if (this.running) {
      const cur = clamp(Math.round(this.c) - 3, 2, 5);
      if (this.entryKind === 'late' && this.partnerWaitCol >= 4 && this.c < 6.5) {
        active = 4;
        waiting = true;
      } else {
        active = cur;
      }
    }
    const items = [];
    for (let i = 0; i < cols; i++) {
      const mark = i === 0 || i === 4;
      const lit = active === i && !waiting;
      const wait = active === i && waiting;
      const was = active > i;
      items.push({ i, mark, lit, wait, was });
    }
    return { items, active, waiting };
  }

  strip4() {
    const lead = this.data.callLead ?? 2;
    const now = this.over ? 0 : this.running ? (this.hang ? this.hang.n : Math.round(this.c)) : (this.callStep === 3 ? this.c0 : 0);
    const partner = this.partnerState();
    const hers = [];
    for (let n = this.c0; n <= this.c1; n++) {
      const e = this.keys[n];
      const col = (n - this.c0) + lead;
      const isEntry = !!e.entry;
      const lit = now === n;
      const was = !!this.got[n] && !lit;
      // Entry fill state before running: 0 = hollow (before bang), 1 = step 1 (bang), 2 = step 2 (two), 3 = lit
      const entryFill = isEntry && !this.running ? this.callStep : 3;
      const q = { n: String(n), col, word: e.word || '', lit, was, isEntry, entryFill, bar: null };
      hers.push(q);
      if (e.do === 'on' && n > this.c0 && this.keys[n - 1]?.key === e.key) continue;
      let end = n;
      const long = e.do === 'press' || e.do === 'on';
      if (long) while (end < this.c1 && this.keys[end + 1]?.do === 'on' && this.keys[end + 1]?.key === e.key) end++;
      const on = now >= n && now <= end;
      const isHeld = long && this.held(e.key) && (this.running || this.state === 'wait-next');
      q.bar = {
        kind: long ? 'hold' : 'tap',
        span: end - n + 1,
        text: long ? (TUNE.pressMode ? NAME4[e.key] : `hold ${NAME4[e.key]}`) : NAME4[e.key],
        on,
        held: on && isHeld,
        was: !!this.got[end] && !on,
        entryFill,
      };
    }
    return { partner, hers, lead, say: this.saying() };
  }

  saying() {
    const press = TUNE.pressMode;
    if (this.over || this.auto) return '';
    if (this.bad) return this.bad.text;
    const f = this.keys[this.c0];
    if (this.state === 'folded') {
      if (!this.bangFallen) return WAIT4;
      if (this.callStep === 1) return 'Bang.';
      if (this.callStep === 2) return 'Two.';
      if (this.sinceBang <= (this.data.callLead ?? 2) + .5) return `Now. ${press ? 'Press' : 'Hold'} ${NAME4[f.key]}.`;
      return `Late. ${press ? 'Press' : 'Hold'} ${NAME4[f.key]} to go on the next count.`;
    }
    if (this.state === 'wait-next') return 'On the next count.';
    const n = this.hang ? this.hang.n : this.next(), e = this.keys[n];
    if (!e || n > this.c1) return '';
    if (this.hang?.what === 'early') return `Too soon. ${press ? 'Press' : 'Hold'} ${NAME4[this.hang.key]} again.`;
    if (this.hang?.what === 'late' && this.hang.t > .3) return `You are late, and Bruno is waiting. ${e.do === 'tap' || press ? 'Press' : 'Hold'} ${NAME4[e.key]}.`; /* as the other rounds say it */
    const p = this.keys[n - 1], down = p && (p.do === 'press' || p.do === 'on') && this.held(p.key);
    if (!this.hang && this.c < n - .5) return down ? (press ? '' : `Keep holding ${NAME4[p.key]}.`) : '';
    if (e.do === 'on') return press ? '' : `Keep holding ${NAME4[e.key]}.`;
    return `${e.do === 'press' && !press ? 'Hold' : 'Press'} ${NAME4[e.key]}.`;
  }
}

// ---- Two-row strip on the slip, under her feet as in the other chapters (beside.js) ----
const WAIT4 = 'Wait for the bang.';
let box4 = null, band4 = null /* the part of a long strip that goes along with her */, drawn4 = '', mine4 = false;
export function strip4(B, counting) {
  const V = document.getElementById('verdict');
  const S = B?.strip4 && !B.over ? B.strip4() : null;
  // Danced: what to press isn't said again
  if (B?.strip4 && B.over) document.getElementById('how').hidden = true;
  if (!S) {
    if (mine4) { box4.replaceChildren(); band4 = null; document.getElementById('how').classList.remove('plain4', 'now4'); unbeside(); V.textContent = drawn4 = ''; mine4 = false; }
    return;
  }
  mine4 = true;
  if (!box4) {
    const s = document.createElement('style');
    s.textContent = `#how.beside.walking #steps4 { display: none; }
#steps4.band { display: flex; align-items: flex-start; } #steps4.band .names { display: grid; flex: none; width: 48px; row-gap: 3px; } #steps4.band .names .lbl { grid-column: 1; } #steps4 .rolls { margin: 0; } #steps4 .rolls > div { row-gap: 3px; align-items: center; }
#steps4 .four { margin-left: 7px; } #steps4 i.bar.wide { font-size: 12px; padding: 0 1px; }
#steps4 i.plus { grid-row: 4; box-sizing: border-box; height: 22px; margin: 1px 8px 0; border: 1.5px solid #8d7a5c; border-radius: 4px; color: #2a2320; background: #f2e8cc; font: normal 12.5px/19px 'Special Elite', monospace; }
#steps4 i.plus.was { background: #cdbb8c; }
#steps4 i.plus.lit { color: #fff7e4; background: #8a1c18; border-color: #8a1c18; }
#steps4 { display: grid; grid-template-columns: 48px repeat(6, 78px); justify-content: center; align-items: center; gap: 3px 4px; padding-top: 6px; }
#steps4:empty { display: none; }
#steps4 > *, #steps4 .rolls > div > * { text-align: center; color: #85755f; white-space: nowrap; }
#steps4 .lbl { grid-column: 1; text-align: right; padding-right: 6px; font: italic 13px/18px 'IM Fell DW Pica', serif; color: #6c5d49; }
#steps4 .lbl.p { grid-row: 1; }
#steps4 .lbl.u { grid-row: 2; }
#steps4 span.p { grid-row: 1; display: flex; align-items: center; justify-content: center; height: 26px; }
#steps4 span.p.mark { border: 1.5px solid #8d7a5c; border-radius: 4px; margin-inline: 7px; font: normal 12px/22px 'Special Elite', monospace; color: #6f5f4b; background: transparent; }
#steps4 span.p.mark.was { background: #d4c49c; border-color: #6b5944; color: #2a2320; }
#steps4 span.p.mark.lit { background: #3b2f26; border-color: #2a2320; color: #fff7e4; font-weight: 700; }
#steps4 span.p.mark.wait { background: #e1d0a4; border: 2px dashed #5c4632; color: #3b2f26; }
#steps4 span.p.dot::after { content: ''; width: 9px; height: 9px; border-radius: 50%; background: #a8987e; transition: transform .08s; }
#steps4 span.p.dot.was::after { width: 10px; height: 10px; background: #64533f; }
#steps4 span.p.dot.lit::after { width: 14px; height: 14px; background: #2a2320; box-shadow: 0 0 0 3px rgba(59, 47, 38, .22); }
#steps4 b { grid-row: 2; font: 400 27px/30px 'Covered By Your Grace'; }
#steps4 b.fill0 { opacity: .42; color: #8d7d66; }
#steps4 b.fill1 { color: #6a5640; }
#steps4 b.fill2 { color: #2a2320; }
#steps4 i.bar { grid-row: 3; box-sizing: border-box; height: 26px; margin-top: 2px; padding: 0 4px; border: 1.5px solid #8d7a5c; color: #2a2320; font: normal 13px/23px 'Special Elite', monospace; }
#steps4 i.bar.hold { border-radius: 13px; }
#steps4 i.bar.tap { border-radius: 4px; margin-inline: 6px; }
#steps4 i.bar.fill0 { border-style: dashed; border-color: #9a886b; background: transparent; color: #85755f; }
#steps4 i.bar.fill1 { border-style: solid; border-color: #6b5842; background: linear-gradient(90deg, #d7bc82 0 50%, transparent 50% 100%); color: #2a2320; }
#steps4 i.bar.fill2 { border-style: solid; border-width: 2px; border-color: #4a3b2a; background: #d7bc82; color: #2a2320; }
#steps4 em { grid-row: 5; font: normal 15px/18px 'IM Fell DW Pica', serif; min-height: 18px; }
#steps4 .was { color: #2a2320; }
#steps4 i.bar.was { background: #cdbb8c; border-color: #7d6b52; }
#steps4 i.bar.held { background: #4a3b2a; border-color: #2a2320; color: #fff7e4; }
#steps4 b.lit, #steps4 i.bar.lit { color: #fff7e4; background: #8a1c18; border-color: #8a1c18; border-style: solid; }
#how.beside #steps4 { padding-top: 2px; gap: 1px 4px; }
#how.beside #steps4 .names, #how.beside #steps4 .rolls > div { row-gap: 1px; } #how.beside #steps4 .names .lbl.p { line-height: 21px; } #how.beside #steps4 .names .lbl.u { line-height: 25px; }
#how.beside #steps4 span.p { height: 21px; }
#how.beside #steps4 span.p.mark { line-height: 18px; box-sizing: border-box; }
#how.beside #steps4 b { line-height: 25px; }
#how.beside #steps4 i.bar { height: 23px; line-height: 20px; margin-top: 0; }
#how.beside #steps4 em { line-height: 16px; min-height: 16px; }
#how.beside.plain4 #verdict, #how.beside.now4 #words { display: none; }`;
    document.head.append(s);
    box4 = document.createElement('div');
    box4.id = 'steps4';
    box4.setAttribute('aria-hidden', 'true');
    document.getElementById('counts').after(box4);
  }
  const key = counting ? JSON.stringify({ p: S.partner?.items, h: S.hers, c: S.cols }) : '', band = !!(counting && S.rolls), wide = 78;
  let cells = null;
  if (key !== drawn4) {
    drawn4 = key;
    if (!counting) {
      box4.replaceChildren(); band4 = null;
    } else {
      const put = (tag, text, cls, col, span = 1) => {
        const e = document.createElement(tag);
        e.textContent = text;
        e.className = cls;
        e.style.gridColumn = `${col} / span ${span}`;
        return e;
      };
      const cols = S.cols || 6, two = !!S.partner, first = two && !band ? 2 : 1; /* the column that its first cell is in: the names stand beside a band and are not on it */
      box4.classList.toggle('band', band);
      if (!band) box4.style.gridTemplateColumns = `${two ? '48px ' : ''}repeat(${cols}, ${wide}px)`;
      const names = two ? [
        put('span', S.partner.label || 'plank', 'lbl p', 1),
        put('span', 'you', 'lbl u', 1),
      ] : [], nodes = [];
      for (const p of S.partner?.items || []) {
        const cls = 'p ' + (p.mark ? 'mark' : 'dot') + (p.lit ? ' lit' : p.wait ? ' wait' : p.was ? ' was' : '');
        nodes.push(put('span', p.mark ? S.partner.word || 'bang' : '', cls, p.i + first));
      }
      const how = q => {
        if (q.lit || q.on) return q.held ? 'held' : 'lit';
        if (q.was) return 'was';
        if (q.entryFill != null && q.entryFill < 3) return 'fill' + q.entryFill;
        return '';
      };
      for (const q of S.hers) {
        const col = q.col + first, four = q.gap ? ' four' : '', small = q.bar?.span === 1 && q.bar.text.length > 7 ? ' wide' : '';
        nodes.push(put('b', q.n, how(q) + four, col));
        if (q.bar) {
          const long = q.bar.span > 1, e = put('i', long ? '' : q.bar.text, `bar ${q.bar.kind} ${how(q.bar)}${four}${small}`, col, q.bar.span);
          if (long) e.append(Object.assign(document.createElement('span'), { className: 'ride', textContent: q.bar.text }));
          nodes.push(e);
        }
        if (q.plus) nodes.push(put('i', q.plus, `plus ${how(q)}${four}`, col));
        if (q.word) nodes.push(put('em', q.word, (q.was || q.lit ? 'was' : '') + four, col));
      }
      if (band) {
        if (!band4) {
          const n = Object.assign(document.createElement('div'), { className: 'names' });
          n.append(...names);
          box4.replaceChildren(n, band4 = document.createElement('div'));
        }
        cells = nodes;
      } else { band4 = null; box4.replaceChildren(...names, ...nodes); }
    }
  }
  if (V.textContent !== S.say) V.textContent = S.say;
  if (counting || S.say) document.getElementById('how').hidden = false;
  if (band && band4) roll(band4, cells, Array(S.cols).fill(wide), S.at, B, S.rolls * (wide + 3) - 3); /* all of the round on one band, as in the other chapters: once it is showing, because what is hidden can't be rolled */
  // One sentence at a time under the strip, because two rows leave room for no more: what the round asks for until the bang, and from then on what to do now
  const E = document.getElementById('how'), plain = S.say === WAIT4 && !!document.getElementById('words').textContent;
  E.classList.toggle('plain4', plain);
  E.classList.toggle('now4', !!S.say && !plain && B.state !== 'place');
  beside(B);
}
