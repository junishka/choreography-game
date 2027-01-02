// Chapter five's rounds. The breath is the count: space held is a breath in, space let go of is a breath out, and it never means anything else. The arrows only say where she goes meanwhile.
//   Phrase5   a round of the dance: some of the forty-five pulses of chapter5-clip.js, danced with whoever is beside her or for the six with their backs to her
//   Bed5, Held5 (chapter5-bed.js) are the same round with no dance in it: only the breath, and what it moves
// How it goes:
//   place     she walks to the cross. ready: she stands in the first shape. lead: the count-in, which is a breath too (a breath in of four before a breath out, a breath out of five before a breath in). run: she dances
//   p         where she is, in pulses. It goes on by itself while what is asked for is being done, and while the hands are late it stands still (hang) and the breath with it. Late costs a wait and never a restart
//   what may be asked: SEGS, a key kept down from one pulse to another, and TAPS, a key pressed on one. Each may be half a pulse early or late, and nobody sees it
//     full     space is still down when the breath out begins: she stays full, with her shoulders going up
//     empty    space is not down when the breath in begins: she stays empty for as long as they like
//     arrow    an arrow is missing, or was let go of; on: an arrow is still down where nothing is asked for; tap: the one that is only pressed has not been pressed
//   rough     space let go of too soon: she takes the rest of that breath by herself, a little hurried. Nothing stops. Space pressed too soon: nothing in her answers
// The strip is one line: it sinks for five and rises for four, with the arrow written once in the hollow. It is drawn by strip5(), from main.js
import { TUNE } from './tuning.js';
import { beside, unbeside } from './beside.js';
import { aimed } from './whereto.js';
import { clamp, lerp, smooth } from './draw.js';
import { HELD3 as HELD, NAME3 as NAME, COUNT_IN } from './chapter3-phrase.js';
import { frame5, begins5, lowArm, SUNG5, LEARN5, PULSES5, REST5 } from './chapter5-clip.js';
import { step5, at5, go5 } from './chapter5-move.js';
import { breathOf } from './chapter5-air.js';

const HALF = .5, ARROWS = ['left', 'right', 'up', 'down'];
// from the beginning of one pulse to the beginning of another
export const SEGS = [
  ['left', 1, 4, 'over'], ['right', 4, 6, 'back'], ['left', 10, 15, 'fold'], ['left', 19, 21, 'low'], ['down', 21, 24, 'sit'], ['right', 24, 31, 'bend', 28], ['left', 33, 37, 'run'],
].map(([key, a, b, word, at]) => ({ key, a, b, word, at: at || a }));
export const TAPS = [{ key: 'up', n: 12, word: 'arm' }, { key: 'up', n: 36, word: 'jump' }];
const NONE = [[31, 33, 'wide'], [37, 42, 'let go']]; /* where every key is to be let go of */

const way = p => (((p - 1) % 9) + 9) % 9; /* 0 to 9 within a breath */
export const breathAt = p => { const q = way(p); return q < 5 ? { way: 'out', u: q / 5, full: 1 - smooth(0, 1, q / 5) } : { way: 'in', u: (q - 5) / 4, full: smooth(0, 1, (q - 5) / 4) }; };
const nine = p => Math.floor((p - 1) / 9), outAt = b => b * 9 + 1, inAt = b => b * 9 + 6;

export const round5 = w => { const D = w.set.dance, z = w.set.z[1]; return w.hold_([[{ x: D.x - 3.35, z }, .2, 0], [{ x: D.x + 1.9, z }, 0, .3]], .46); }; /* all of it, with everybody who stands round her, and the picture stays where it is */
const both = { full: 'off1', on: 'off1', early: 'off2', soon: 'off2', empty: 'off3', arrow: 'off3', tap: 'off3' };
export const PHRASES5 = {
  'ebb-one': { pulses: [1, 9], pace: LEARN5, by: 1, off: both },
  'ebb-two': { pulses: [10, 18], pace: LEARN5, by: 1, off: { soon: 'off1', full: 'off1', early: 'off2', tap: 'off3', empty: 'off3', arrow: 'off3' } },
  'ebb-three': { pulses: [15, 27], pace: LEARN5, by: 1, off: { soon: 'off1', full: 'off2', on: 'off2', early: 'off2', empty: 'off3', arrow: 'off3', tap: 'off3' } },
  'ebb-four': { pulses: [24, 45], pace: LEARN5, by: 1, off: { full: 'off1', on: 'off1', soon: 'off2', early: 'off2', empty: 'off3', arrow: 'off3', tap: 'off3' } },
  ebb: { pulses: [1, 45], pace: SUNG5, by: 1, off: { soon: 'off1', full: 'off1', on: 'off1', early: 'off2', empty: 'off3', arrow: 'off3', tap: 'off3' } },
  'ebb-six': { pulses: [1, 45], pace: SUNG5, six: 1, off: { full: 'off1', on: 'off1', soon: 'off2', early: 'off2', empty: 'off3', arrow: 'off3', tap: 'off3' } },
};
PHRASES5['ebb-again'] = { ...PHRASES5['ebb-six'], off: { ...PHRASES5['ebb-six'].off, soon: 'off3' } };
for (const k in PHRASES5) { PHRASES5[k].cue = 'learn-ebb'; PHRASES5[k].wait = PHRASES5[k].six ? 'They are going to their places.' : 'Sunniva is coming to stand beside you.'; } PHRASES5['ebb-six'].cue = PHRASES5['ebb-again'].cue = 'ebb-certain';

// The score still has Ebb in four nines, and the dance is five. A cue is used once it says of itself `pulses: 45`; until then the round is danced to the breath alone. (ebb-hum is used as it is)
export const fits5 = (w, cue) => { try { return !!cue && w.sound.score?.listCues?.()[cue]?.pulses === PULSES5; } catch { return false; } };

export class Phrase5 {
  constructor(w, id, data, o) {
    Object.assign(this, { w, id, data, o, state: 'place', told: {}, hung: {}, tapped: {}, wrongs: 0, idle: 0, bad: null, auto: null, over: null, hang: null, clock: 0, speed: 0, roughs: {}, shrug: 0, virtual: {} });
    Object.assign(this, { started: true, holding: false, seq: [], prints: [], pairs: [], changes: [], offs: 0, stage: 0, taught: 0, memory: .55, paint: 0 }); /* what the rest of the game asks of any round */
    [this.p0, this.last] = data.pulses; this.p1 = this.last + 1; this.p = this.p0; this.pace = data.pace || LEARN5; this.heart = data.heart;
    this.segs = (data.segs || SEGS).filter(s => s.b > this.p0 && s.a < this.p1).map(s => ({ ...s, a: Math.max(s.a, this.p0), b: Math.min(s.b, this.p1) })); this.taps = data.taps || TAPS.filter(t => t.n >= this.p0 && t.n < this.p1); this.none = data.none || NONE;
    this.lead = this.p0 - (way(this.p0) < 5 ? 4 : 5); /* the count-in: the breath before the first one */
    w.b.release(); this.lay(); if (data.cue && !fits5(w, data.cue)) this.cue = null; else this.cue = data.cue; this.follow = data.follow || null; w.sound.memory(.55); this.breath = breathOf(w, 'berit'); this.hers = breathOf(w, 'sunniva');
    if (data.from) { this.state = 'run'; this.came = 1; this.speed = .8; } /* the last part of the run from the top: she is dancing already */
  }
  // where she dances, and where whoever is with her does
  lay() {
    const w = this.w, d = this.data, D = w.set.dance || { x: w.b.x, z: 2.6 }; this.place = d.place || { x: D.x + (D[this.id]?.dx || 0), z: D.z + (D[this.id]?.dz || 0), ref: 2562, turn: 0, scale: 1 };
    this.startAt = this.stand = begins5(w, frame5(this.p0), this.place); const P = this.sunniva = w.people?.Sunniva && !w.people.Sunniva.gone ? w.people.Sunniva : null;
    if (d.by && P) { P.path = null; const s = w.set.beside || { x: 1.6, z: -.7 }; this.by = { P, place: { x: this.place.x + s.x, z: this.place.z + s.z, ref: 2562, turn: 0, scale: P.b.scale, own: (w, q) => lowArm(w, q) } }; this.by.stand = begins5(w, frame5(this.p0), this.by.place); }
    if (d.six) this.six = w.six5?.(this) || null; else w.backs5 = null;
  }
  now() { return null; } down() {} up() {} floor() {}
  owns() { return this.state !== 'place'; }
  get running() { return this.state === 'run'; }
  held(k) { return TUNE.pressMode ? !!this.virtual[k] : !!HELD[k]; }
  any() { return [...ARROWS, 'space'].some(k => this.held(k)); }

  // ---- the hands ----
  key(k, on) {
    if (this.over || this.auto) return; if (on) this.idle = 0;
    if (this.state === 'ready' && on && (k === 'left' || k === 'right') && !this.data.walkKey) { this.state = 'place'; this.w.b.clip5 = null; this.last_ = null; this.w.keys[k] = true; return; } /* walking off is always allowed */
    if (this.state === 'ready' && on && k === 'space' && this.came) { if (TUNE.pressMode) this.virtual = { space: way(this.p0) < 5 }; this.begin(); return; }
    if (this.state !== 'run' && this.state !== 'lead') return; const p = this.p, V = this.virtual;
    if (on && k === 'up' || on && this.taps.some(t => t.key === k)) { const t = this.taps.find(t => t.key === k && !this.tapped[t.n] && (this.hang?.what === 'tap' ? this.hang.n === t.n : Math.abs(p - t.n) <= HALF + .1)); if (t) { this.tapped[t.n] = 1; this.bad = null; return; } if (!this.segs.some(s => s.key === k)) return this.wrong(k); }
    if (TUNE.pressMode && on && !this.heart) { if (k === 'space') V.space = !V.space; else { const was = V[k]; for (const a of ARROWS) V[a] = false; V[k] = !was; } } else if (TUNE.pressMode && on && k === 'space') V.space = !V.space;
    if (this.heart) return;
    if (k === 'space' && on && this.held('space') && this.state === 'run') { const b = nine(p), at = inAt(b); if (p > outAt(b) + HALF && p < at - HALF) { this.soonAt = at; this.wrongs++; this.bad = { t: 1.8, text: 'Not yet. Let go.', to: at - .4 }; /* and not a moment into the breath in, when it would be the wrong thing to do */ this.say('soon', p); } }
    if (k === 'space' && !this.held('space') && this.running && way(p) >= 5 && this.p > this.p0 + .05) { const end = outAt(nine(p) + 1); if (p < end - HALF && p > end - 4 + .15) { this.roughs[nine(p)] = this.rough = end; this.say('early', p); } } /* the rest of it she takes by herself */
    if (on && k !== 'space' && this.running && !this.segs.some(s => s.key === k && p > s.a - 1.2 && p < s.b + .2)) this.wrong(k);
  }
  wrong(k) { if (this.state !== 'run') return; this.wrongs++; const n = this.need(); this.bad = { t: 1.8, text: n ? `Wrong key. ${n}` : 'Nothing to press. Let go.' }; }
  need() { const p = this.p, s = this.segs.find(s => p >= s.a - 1 && p < s.b - HALF && !this.held(s.key)); return s ? `${this.Hold} ${NAME[s.key]}.` : ''; }
  get Hold() { return TUNE.pressMode ? 'Press' : 'Hold'; }

  begin() { this.state = 'lead'; this.p = this.lead; this.speed = 0; this.clock = 0; this.idle = 0; }

  // what stands in her way at p, if anything does: the first thing that has not been done and can't be waited for any longer
  asked(p) {
    if (this.auto) return null; if (this.heart) return this.held('space') ? null : { what: 'let' };
    const g = this.grace ?? HALF, b = nine(p), q = way(p), sp = this.held('space');
    if (this.state === 'lead') return q >= 5 && q < 8.6 && p < this.p0 - g && !sp ? { what: 'lead' } : q < 5 && sp && q > 1 ? null : null;
    if (q < 5 && q >= g && q < 2 && sp && !(this.soonAt > p) && p > this.p0 - .01) return { what: 'full', n: outAt(b) };
    if (q >= 5 + g && !sp && !(this.rough > p)) return q > 8.5 ? null : { what: 'empty', n: inAt(b), key: 'space' };
    for (const s of this.segs) { if (p < s.a + (s.a > this.p0 || this.data.from ? g : .15) || p >= s.b - g) continue; if (!this.held(s.key)) return { what: 'arrow', n: s.a, key: s.key, again: p > s.a + g + .3 }; }
    for (const t of this.taps) if (!this.tapped[t.n] && p >= t.n + g && p < t.n + 1) return { what: 'tap', n: t.n, key: t.key };
    for (const [a, z] of this.none) if (p >= a + g && p < z - g) { const k = ARROWS.find(k => this.held(k) && !this.segs.some(s => s.key === k && s.a > a && s.a - p < 1)); if (k) return { what: 'on', n: a, key: k }; }
    return null;
  }

  // ---- everybody is where they have to be, and until then nothing begins ----
  here(dt) {
    if (this.came) return true; const w = this.w; let ok = true; if (this.by) { const P = this.by.P, S = this.by.stand; if (!(at5(P.b, S) || P.b.clip5?.place === this.by.place)) { ok = false; if (!w.walks5?.Sunniva) w.goes5('Sunniva', { ...S, v: 1.2 }); } }
    if (this.six && !this.six.there(dt)) ok = false; if (ok) this.came = 1; this.waits = (this.waits || 0) + dt; if (this.waits > 14) this.came = 1; return !!this.came;
  }
  say(what, p) { const k = this.data.off?.[what]; if (k && !this.told[k]) { this.told[k] = 1; this.w.remark(this.id, k); } }

  music() { const s = this.w.sound; if (this.cue && !this.cued) { this.cued = 1; const span = this.last - this.p0 + 1; s.cue(this.cue, { from: (Math.max(0, this.p0 - 1)) % PULSES5, now: true, rate: SUNG5 / this.pace, ...(span === 9 && this.cue === 'learn-ebb' ? { loop: 9 } : {}), ...(this.cue === 'learn-ebb' || this.cue === 'ebb-held' ? { stopAfter: span } : {}) }); } }
  beat() { const id = this.cue || this.follow; if (!id || !this.w.sound.playing(id)) return 0; const sc = this.w.sound.score, ck = sc?.context?.state === 'running' ? sc.clock() : null; if (!ck) return 0; if (this.waitResume) { if (performance.now() < this.waitResume.until) return this.waitResume.at - (this.p - this.p0); this.waitResume = null; } if (ck.waiting) return 0; if (ck.stretch) return ck.stretch === 'ebb' ? (ck.count - 1 + ck.phase) - (this.p - this.p0) : 0; return (ck.sinceCue + ck.phase) - (this.p - this.p0); } /* how far the music's pulse is from hers; wait()/go({ at }) keeps them on the same pulse */

  update(dt) {
    const w = this.w, b = w.b; this.idle += dt; if (this.bad && ((this.bad.t -= dt) <= 0 || this.p >= this.bad.to)) this.bad = null; this.grace = this.pace > .45 ? HALF : HALF; if (this.over) { this.show(dt); return; }
    const here = this.here(dt);
    if (this.state === 'place') {
      const S = this.stand, dx = S.x - b.x, dir = w.keys.left || w.keys.right; this.near = Math.abs(dx) < .55; if (!this.auto && (!this.near || dir)) this.last_ = null;
      else if (step5(w, b, this.last_ ||= { ...S, v: 1.1 }, dt) && at5(b, S)) this.state = 'ready'; /* the last half metre on her own feet, and round to the way it begins */
      if (this.auto && !this.near) { if (step5(w, b, this.last_ ||= { ...S, v: 1.4 }, dt) && at5(b, S)) this.state = 'ready'; }
    }
    if (this.state === 'ready' && this.auto && here) this.begin();
    if (this.state === 'lead' || this.running) this.go(dt);
    if ((this.idle > 14 && this.state === 'ready' || this.hang?.t > 6 && this.hang.what !== 'let') && !this.told.help) { this.told.help = 1; w.remark(this.id, 'help'); }
    const done = clamp((this.p - this.p0) / (this.p1 - this.p0)); this.memory += ((this.hang ? .75 : .5 * (1 - done)) - this.memory) * (1 - Math.exp(-3 * dt)); if (this.cue || this.follow) w.sound.memory(this.memory); this.show(dt);
  }

  go(dt) {
    const H = this.asked(this.p), id = this.cue || this.follow, sc = id && this.w.sound.playing(id) ? this.w.sound.score : null;
    const q = way(this.p), g = this.grace ?? HALF, nextOut = q >= 8.7 ? outAt(nine(this.p) + 1) : q < g ? outAt(nine(this.p)) : 0;
    const preFull = this.running && !this.auto && !this.heart && this.held('space') && !(this.soonAt > this.p) && nextOut > this.p0 - .01 && nextOut < this.p1 - .1 ? nextOut : 0;
    if (H) {
      if (!this.hang || this.hang.what !== H.what || this.hang.n !== H.n) { this.hang = { ...H, t: 0 }; if (!/lead|let/.test(H.what)) { this.hung[H.what + H.n] = 1; this.say(H.what, this.p); } }
      if (this.running && sc && !this.musicHeld) { this.musicHeld = 1; this.waitResume = null; this.hangBreath = H.what === 'full' || H.what === 'empty' ? H.n : null; sc.wait(); }
      this.hang.t += dt; this.speed *= Math.exp(-9 * dt); if (this.speed < .02) this.speed = 0; /* she comes to rest and doesn't stop dead */
    } else if (preFull) {
      if (sc && !this.musicHeld) { this.musicHeld = 1; this.waitResume = null; this.hangBreath = preFull; sc.wait(); }
      this.hang = null; const hurry = this.rough > this.p ? 1.7 : 1; this.speed += (hurry - this.speed) * (1 - Math.exp(-(this.speed < hurry ? 11 : 5) * dt));
    } else { if (this.musicHeld) { this.musicHeld = 0; const at = this.hangBreath != null ? this.hangBreath - this.p0 : Math.ceil(this.p - this.p0), wasHang = !!this.hang; this.hangBreath = null; const res = sc?.go({ by: 'pulse', at }); if (res != null && (wasHang || this.p - this.p0 >= at)) this.waitResume = { until: res, at }; } this.hang = null; const hurry = this.rough > this.p ? 1.7 : 1; this.speed += (hurry - this.speed) * (1 - Math.exp(-(this.speed < hurry ? 11 : 5) * dt)); }
    const d = this.hang ? 0 : clamp(this.beat(), -.65 * dt / this.pace, .55 * dt / this.pace); let p = this.p + Math.max(0, dt / this.pace * this.speed + d);
    if (this.hang) p = Math.min(p, this.hang.stop ??= this.p + .3); if (this.rough && p >= this.rough) { this.rough = null; this.speed = 1; }
    if (this.state === 'lead' && p >= this.p0) { this.state = 'run'; this.music(); if (TUNE.pressMode && way(this.p0) >= 5) this.virtual.space = this.virtual.space || false; }
    if (TUNE.pressMode && this.running) for (const s of this.segs) if (this.p < s.b && p >= s.b && !this.segs.some(q => q.key === s.key && q.a === s.b)) this.virtual[s.key] = false; /* pressed once, an arrow lasts for as long as it is asked for */
    this.p = p; if (this.running && this.p >= this.p1 - .02) this.finish(1);
  }

  finish(v) {
    if (this.over) return; if (this.musicHeld) { this.musicHeld = 0; this.hangBreath = null; this.waitResume = null; this.w.sound.score?.go({ by: 'pulse' }); } this.p = this.p1; this.over = 'done'; const w = this.w; w.keys.left = w.keys.right = false; const all = this.segs.length + this.taps.length + 2 * Math.max(1, Math.round((this.p1 - this.p0) / 9)), wrong = Object.keys(this.hung).length + Object.keys(this.roughs).length * .5;
    this.value = v == null ? null : (this.auto ? 1 : clamp(1 - wrong / all, .1, 1)) * (this.o.most ?? .7); if (this.cue && this.data.last !== 0) w.after_(2.4, () => { if (w.sound.playing(this.cue)) w.sound.cue('off'); });
    w.after_(this.data.rest ?? REST5 + .25, () => { /* she has come to rest. rest: a round that nobody stands up out of */ this.done = w.t; this.o.finish(this.value); });
  }

  // ---- what is seen of it ----
  get full() { if (this.state === 'place') return .35; if (this.state === 'ready') return way(this.p0) < 5 ? .1 : .5; return breathAt(this.p).full; }
  show(dt) {
    const w = this.w, b = w.b, B = breathAt(this.p), live = this.state === 'lead' || this.running; this.shrug += ((this.hang?.what === 'full' ? 1 : 0) - this.shrug) * (1 - Math.exp(-(this.hang ? 2.2 : 7) * dt));
    if (live && !this.over) { const move = this.speed > .05 ? Math.min(1.2, this.speed) : 0; this.breath.at(B.way, B.u, move, this.pace > .45 ? 1 : 1.1); if (this.by) this.hers.at(B.way, B.u, move * .9, .8); }
    const after = this.over ? this.settle = (this.settle || 0) + dt : 0; b.air5 = { k: this.over ? .6 * Math.exp(-after) + .3 : this.full, shrug: this.shrug };
    this.dress(dt, B, live);
  }
  dress(dt, B, live) {
    const w = this.w, b = w.b, on = this.running && !this.over, still = !this.data.from && !this.over && (this.state === 'ready' || this.state === 'place' || this.state === 'lead' && this.p < this.p0 - 1.02), into = this.state === 'lead' ? { into: Math.max(.2, (this.p0 - this.p) * this.pace) } : null; /* she stands at rest while she is counted in, and goes into the first shape on the last count */
    if (still) { if (this.state !== 'place') { b.clip5 = null; b.face = this.stand.face; } } else b.clip5 = { f: frame5(Math.max(this.p, this.p0)) - (this.data.seam || 0) * (1 - smooth(0, 1, this.p - this.p0)) /* out of the run from the top: chapter5-top.js */, place: this.place, own: this, loud: on && !this.hang ? .45 : 0, join: this.data.from, end: this.over === 'done' ? frame5(this.p) : 0, ...into }; /* wherever the round leaves off, she comes to rest out of it (wear5) */
    const q = this.by; if (q && this.came) {
      const a = q.P.b, p = Math.max(this.p0, this.p + (on && !this.hang ? .25 * smooth(this.p0, this.p0 + .6, this.p) * (1 - smooth(this.p1 - .5, this.p1, this.p)) : 0)), c = q.p = Math.max(q.p || 0, p); /* a hair before her, so that she can be followed */
      if (c >= 37 && this.p1 > 38) { if (a.clip5) { a.clip5 = null; q.bent = 1; } a.face = q.stand.face > 1.2 ? 1.2 : .5; a.want.fold = c < 42 ? .62 : 0; a.air5 = { k: B.full, shrug: 0 }; } /* the hands she leaves out: she bends over her knees and waits there */
      else if (still) { a.clip5 = null; a.face = q.stand.face; } else { a.clip5 = { f: frame5(c), place: q.place, own: this, loud: on ? .16 : 0, end: this.over === 'done' ? frame5(c) : 0, ...into }; a.air5 = { k: this.full, shrug: 0 }; }
    }
    this.six?.breathe(this.over ? .45 : this.full, this.shrug, this.p, live, B, this);
  }

  mark() { if (this.over || this.auto) return; if (this.musicHeld) { this.musicHeld = 0; this.hangBreath = null; this.waitResume = null; this.w.sound.score?.go({ by: 'pulse' }); } this.auto = true; this.hang = null; this.pace = Math.min(this.pace, SUNG5); if (this.state === 'ready') this.begin(); }
  leave() { if (this.musicHeld) { this.musicHeld = 0; this.hangBreath = null; this.waitResume = null; this.w.sound.score?.go({ by: 'pulse' }); } this.over = 'left'; this.done = this.w.t; this.o.finish(null); }
  kept() { return { over: !!this.over || !!this.auto, value: this.auto ? this.o.most ?? .7 : this.value ?? null }; }
  take({ over, value }) { if (!over) return; this.over = 'done'; this.w.after_(.4, () => { this.done = this.w.t; this.o.finish(value); }); }
  view() {
    const w = this.w; if (this.heart) return w.hold_([[w.b, 1.05, 1.05]], .5); if (this.six && !this.data.from) return round5(w); if (this.six) return w.hold_([[w.b, 1.9, 1.9]], .43);
    const L = [[w.b, 1.2, 1.2]]; if (this.by) L.push([this.by.P.b, .9, .9]); return w.hold_(L, this.p > 40.5 ? .4 : .46); /* the tracking is weakest in the last four pulses, and we don't look at them closely */
  }

  // ---- what is said under the strip: one short thing at a time ----
  saying() {
    if (this.over || this.auto) return ''; const press = TUNE.pressMode, Hold = this.Hold, H = this.hang, p = this.p, off = press ? 'Press space to let go.' : 'Let go of space.';
    if (this.state === 'place') return this.near ? '' : aimed(this.data.walkTo || 'Walk to the cross on the floor.', this.w.where?.dir);
    if (this.heart) { if (this.state === 'ready') return this.came ? '' : this.data.wait || ''; return H ? `${Hold} space to go on.` : ''; }
    if (this.state === 'ready') return !this.came ? this.data.wait || '' : way(this.p0) < 5 ? `${Hold} space to breathe in.` : 'Press space to begin.';
    if (this.state === 'lead') { if (H?.what === 'lead') return `${press ? 'Press' : 'Keep holding'} space until you are full.`; const n = Math.floor(p - this.lead); return COUNT_IN[clamp(way(this.p0) < 5 ? n + 1 : n, 0, 4)]; }
    if (H && H.t > .12) switch (H.what) {
      case 'full': return `You're full. ${off}`; case 'empty': { const s = this.segs.find(s => p >= s.a && p < s.b - HALF && !this.held(s.key)); return s ? `${Hold} space and ${NAME[s.key]}.` : `${Hold} space when you want the air back.`; } case 'arrow': return `${Hold} ${NAME[H.key]}${H.again ? ' again' : ''}.`; case 'tap': return `Press ${NAME[H.key]}.`; case 'on': return `Let go of ${NAME[H.key]}.`;
    }
    if (this.bad) return this.bad.text; if (this.rough - .7 > p) return 'Too soon. She takes the rest by herself.';
    const q = way(p), next = p + .6, s = this.segs.find(s => next >= s.a && p < s.b - HALF && !this.held(s.key)), t = this.taps.find(t => !this.tapped[t.n] && p > t.n - .9 && p < t.n + 1), top = p >= 36.2 && p < 37.5 && this.p1 > 37, sp = this.held('space');
    if (top && (sp || ARROWS.some(k => this.held(k)))) return 'Let go of every key.'; if (t) return `Press ${NAME[t.key]}${this.held('left') ? ', and keep holding ←' : ''}.`.replace('Press ↑, and keep holding ←.', 'Press ↑ too.');
    if (q > 8.35 && p < this.p1 - .7) return s && s.key !== 'space' ? `Let go of space, and hold ${NAME[s.key]}.` : press ? 'Press space to let go.' : 'Let go of space.';
    if (q > 4.4 && q < 5.6 && !sp) return s ? `${Hold} space and ${NAME[s.key]}.` : `${Hold} space.`; if (s) return `${Hold} ${NAME[s.key]}.`;
    const none = this.none.some(([a, z]) => p >= a && p < z - .6); if (none) return 'Nothing to press.'; return q < 5 ? 'Out.' : 'In.';
  }
  strip5() { return { say: this.saying(), p: this.p, B: this, on: this.state === 'lead' || this.running }; }
  tall5() { return null; }
}

// ---- the line itself, on the slip under her feet: what has been breathed on the left, a whole nine to come on the right ----
const STEP = 33, HIGH = 120, PAST = 3.6, AHEAD = 12.4, TOP = 25, LOW = 60;
let box = null, mine = false, cv = null, wide = 0;
const lineY = p => { const B = breathAt(p); return lerp(LOW, TOP, B.full); };
export function strip5(B, counting) {
  const V = document.getElementById('verdict'), S = B?.strip5 && !B.over ? B.strip5() : null; if (B?.strip5 && B.over) document.getElementById('how').hidden = true;
  if (!S) { if (mine) { box.hidden = true; unbeside(); V.textContent = ''; mine = false; } return; } mine = true;
  if (!box) { box = document.createElement('div'); box.id = 'line5'; box.setAttribute('aria-hidden', 'true'); box.style.cssText = 'margin:2px auto 0;line-height:0;'; cv = document.createElement('canvas'); box.append(cv); document.getElementById('counts').after(box); }
  box.hidden = !counting || !(S.on || B.state === 'ready'); if (!box.hidden) draw(S); if (V.textContent !== S.say) V.textContent = S.say; document.getElementById('how').hidden = box.hidden && !S.say && !document.getElementById('words').textContent; beside(B);
}
function draw({ p, B }) {
  const room = document.getElementById('stage').clientWidth - 60, W = Math.min(STEP * (PAST + AHEAD), room), d = Math.min(2, devicePixelRatio || 1); if (wide !== W + '/' + d) { wide = W + '/' + d; cv.width = W * d; cv.height = HIGH * d; cv.style.width = W + 'px'; cv.style.height = HIGH + 'px'; }
  const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, HIGH); const here = B.state === 'ready' ? B.lead : p, X = q => (q - here + PAST) * STEP, a = Math.max(B.lead, here - PAST), z = Math.min(B.p1, here + W / STEP - PAST), ink = '#2a2320', red = '#8a1c18', pale = '#85755f', idle = B.state === 'ready' && !B.came /* somebody is still on the way: nothing is asked for yet, and nothing is red */, count = q => q < B.p0 ? ['and', 5, 6, 7, 8][q - B.lead + (B.p0 - B.lead < 5 ? 1 : 0)] : way(q) < 5 ? way(q) + 1 : way(q) - 4 /* she is counted in as dancers are, and as the words under it say */;
  g.lineCap = g.lineJoin = 'round'; const path = (from, to) => { g.beginPath(); for (let q = from, i = 0; ; q = Math.min(to, q + .1), i++) { g[i ? 'lineTo' : 'moveTo'](X(q), lineY(q)); if (q >= to) break; } g.stroke(); };
  for (let q = Math.ceil(a - .001); q < z; q++) { const w = way(q), first = w === 0 || w === 5, now = !idle && Math.floor(here + 1e-6) === q; g.globalAlpha = q < here - .5 ? .45 : 1; g.fillStyle = now ? red : first ? ink : pale; g.font = `${now ? 22 : 17}px 'Covered By Your Grace'`; g.textAlign = 'center'; g.fillText(count(q), X(q + .5), 15); } g.globalAlpha = 1;
  if (z > here) { g.strokeStyle = '#a8977a'; g.lineWidth = 3; path(Math.max(a, here), z); } if (here > a) { g.strokeStyle = ink; g.lineWidth = 4.5; path(a, Math.min(here, z)); }
  // the keys, on two rows: space under the line that rises, the arrow in the hollow
  const pill = (x0, x1, y, text, on, was, held) => { const l = Math.max(x0, -20), r = Math.min(x1, W + 20); if (r < l + 4) return; on = on && !idle; g.globalAlpha = was ? .4 : 1; g.beginPath(); g.roundRect(l + 1.5, y, r - l - 3, 19, 9.5); g.fillStyle = on ? held ? '#4a3b2a' : red : '#f2e8cc'; g.fill(); g.strokeStyle = on ? held ? ink : red : '#8d7a5c'; g.lineWidth = 1.5; g.stroke(); const mid = clamp((Math.max(l, 4) + Math.min(r, W - 4)) / 2, l + 14, r - 14); g.save(); g.clip(); g.fillStyle = on ? '#fff7e4' : ink; g.font = "13px 'Special Elite', monospace"; g.textAlign = 'center'; const seen = Math.min(r, W - 4) - Math.max(l, 4) - 8, says = [text, text.replace('hold ', '')].find(t => g.measureText(t).width <= seen); if (says) g.fillText(says, mid, y + 14); g.restore(); g.globalAlpha = 1; }; /* a word is written whole or not at all */
  if (!B.heart) {
    for (let b = nine(a) - 1; outAt(b) < z; b++) { const s = Math.max(inAt(b), B.lead), e = Math.min(outAt(b + 1), B.p1); if (e > a && s < z && e > s) pill(X(s), X(e), 64, e - s > 2 ? 'hold space' : 'space', here >= s - .02 && here < e, here >= e, B.held('space')); const o = outAt(b), oe = inAt(b); if (oe > a && o < z && oe <= B.p1 && o >= B.lead) { g.globalAlpha = here >= oe ? .4 : 1; g.fillStyle = !idle && here >= o && here < oe && B.held('space') ? red : pale; g.font = "13px 'Special Elite', monospace"; g.textAlign = 'center'; g.fillText('let go', X(o + 1.1), 78); g.globalAlpha = 1; } }
    for (const s of B.segs) if (s.b > a && s.a < z) pill(X(s.a), X(s.b), 84, (s.b - s.a > 1.6 ? 'hold ' : '') + NAME[s.key], here >= s.a && here < s.b, here >= s.b, B.held(s.key));
    g.font = "italic 15px 'IM Fell DW Pica', serif"; g.textAlign = 'left'; for (const [x, n, word] of [...B.segs.map(s => [s.at < a ? s.a : s.at, s.b, s.word]), ...B.none]) if (word && x > a - 1 && x < z) { g.globalAlpha = here >= n ? .4 : 1; g.fillStyle = ink; g.fillText(word, X(x) + 5, 115); } g.globalAlpha = 1;
    for (const t of B.taps) if (t.n > a - 1 && t.n < z) { const on = Math.abs(here - t.n) < .55 && !B.tapped[t.n], x = X(t.n); g.globalAlpha = B.tapped[t.n] ? .4 : 1; g.beginPath(); g.roundRect(x - 1, 63 - (way(t.n) >= 5 ? 24 : 0), 27, 19, 4); g.fillStyle = on ? red : '#f2e8cc'; g.fill(); g.strokeStyle = on ? red : ink; g.lineWidth = 1.6; g.stroke(); g.fillStyle = on ? '#fff7e4' : ink; g.font = "15px 'Special Elite', monospace"; g.textAlign = 'center'; g.fillText(NAME[t.key], x + 12.5, 78 - (way(t.n) >= 5 ? 24 : 0)); g.globalAlpha = 1; }
  }
  const N = !B.heart && B.data.then, xN = X(B.p1), after = N && xN < W - 40; if (after) { pill(xN, xN + 200, 64, 'hold space', false, false); g.font = "italic 15px 'IM Fell DW Pica', serif"; g.textAlign = 'left'; g.fillStyle = ink; g.fillText(N.word, xN + 6, 99); pill(xN + 74, xN + 200, 84, 'hold ' + NAME[N.key], false, false); } /* data.then: { key, word }, what comes straight after the last breath in, in the run from the top (chapter6-top.js) */
  g.fillStyle = B.hang ? red : ink; g.beginPath(); g.arc(X(here), lineY(here), B.hang ? 8.5 : 7, 0, 7); g.fill(); g.fillStyle = '#ece2c6'; g.beginPath(); g.arc(X(here), lineY(here), 3, 0, 7); g.fill(); const l = here - PAST > B.lead ? 26 : 0, r = after || z < B.p1 - .05 ? 30 : 0; box.style.maskImage = `linear-gradient(90deg, transparent, #000 ${l}px, #000 calc(100% - ${r}px), transparent)`;
}
