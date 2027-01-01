// Chapter four's other rounds (kind=round4): one, three, four and five. Round two, off Bruno's plank, is Phrase4 in chapter4-phrase.js. They keep chapter three's discipline (Phrase3: half a count either way, late costs a wait, nothing begins again), and add the call.
//   mooring-sit     counts 1 to 4 in the classroom, Piet beside her and a fifth of a count ahead. She is counted in. No call: one key at a time
//   mooring-leap    7 to 12 in the hall. Counted in, and she is running. A key pressed while another is held: up on 10, down on 11, and 11 is where Noor's foot comes down
//   mooring-back    13 to 16. Nobody counts her in: Noor's foot, two, and she goes. After 16, nothing: Noor has her by the wrist
//   mooring-piet    all sixteen at the dance's own speed, off Noor's foot, with Piet exactly beside her and Bruno counting from the foot
// What is heard goes with what is seen. The cue is asked for without the foot (post: 'none'), and the foot is a sound of its own, heard when Noor's foot comes down in the picture: feet(). While she hangs in a round, score.wait() holds the music in silence on the next pulse and score.go({ by: 'pulse', at }) takes it up again on the pulse she is on (resume()); before she comes in, hush() and again() keep it quiet until her entry.
// q is where the two of them are, in his count: it runs before she goes too, so that the foot two counts before hers has a place in it. Everybody else follows q, and so they slow down with her and wait
import { TUNE } from './tuning.js';
import { clamp, lerp, smooth } from './draw.js';
import { Phrase3, COUNT_IN } from './chapter3-phrase.js';
import { KEYS4, HELD4, NAME4, FOLD_FRAME, frame4, FROM4, TO4, SUNG4, LEARN4 } from './chapter4-phrase.js';
import { begins4 } from './chapter4-clip.js';
import { afterRest, KNEES } from './rest.js';
import { step5, at5 } from './chapter5-move.js';
import { aimed } from './whereto.js';
import { go4, stay4, walking4, lifted } from './chapter4-people.js';

const LEAD = 2, MISS = 4;
const AHEAD = { ahead: .2 };
export const ROUNDS4 = {
  'mooring-sit': { counts: [1, 4], pace: LEARN4, cue: 'learn-mooring-piet', by: { spot: 'rug', ...AHEAD }, who: 'Piet', cols: 4,
    off: (what, n) => n === 3 ? 'off1' : what === 'late' ? 'off3' : 'off2' },
  'mooring-leap': { counts: [7, 12], pace: LEARN4, cue: 'learn-mooring-piet', at: 3.4, by: { dx: -1.55, dz: -.85, ...AHEAD }, who: 'Piet', feet: [7, 11], noor: 'leap', cols: 6,
    off: (what, n) => n === 10 ? 'off1' : n === 11 ? 'off2' : 'off3' },
  'mooring-back': { counts: [13, 16], pace: LEARN4, cue: 'learn-mooring-piet', call: 1, who: 'Noor', feet: [11, 15], noor: 'post', stay: 1, grip: 'Berit', cols: 7,
    off: (what) => what === 'early-entry' ? 'off1' : what === 'missed-entry' ? 'off2' : 'off3' },
  'mooring-piet': { counts: [1, 16], pace: SUNG4, cue: 'learn-mooring-piet', call: 1, at: 3.1, by: { dx: 1.5, dz: -.8, ahead: 0 }, who: 'Piet', feet: [-1, 3, 7, 11, 15], noor: 'first', grip: 'Piet', bruno: 1, most: .9, cols: 8,
    off: (what) => what === 'early-entry' ? 'off1' : what === 'missed-entry' ? 'off2' : 'off3' },
};

export const sitView = (w, D) => w.hold_([[{ x: D.x - 2.3, z: D.z }, .1, 0], [{ x: D.x + .6, z: D.z }, 0, .2]], .6);

export class Round4 extends Phrase3 {
  constructor(w, id, data, o) {
    const { cue, by, noor, ...rest } = data; super(w, id, { ...rest, cue: null }, o); this.data = data; this.memory = .55;
    for (let n = this.c0; n <= this.c1; n++) this.keys[n] = { ...KEYS4[n] }; if (this.keys[this.c0].do === 'on') this.keys[this.c0].do = 'press';
    const D = { ...w.set.dance, x: data.at ?? w.set.dance.x }; this.place = { x: D.x, z: D.z, ref: FOLD_FRAME, turn: 0, scale: 1 }; this.startAt = this.stand = begins4(w, frame4(this.c0), this.place);
    this.by = null; const P = w.people?.Piet; if (by && P) { const K = P.b.scale, A = by.spot && w.set.at[by.spot]; this.by = { P, ahead: by.ahead, place: { x: A ? A.x : D.x + by.dx, z: A ? A.z : D.z + by.dz, ref: FOLD_FRAME, turn: 0, scale: K } }; this.by.start = begins4(w, frame4(this.c0), this.by.place); go4(w, 'Piet', this.by.start); }
    this.N = noor && w.people?.Noor || null; if (this.N) go4(w, 'Noor', noor); for (const n of data.clear || []) if (w.people?.[n[0]]) go4(w, ...n);
    this.q = this.c0 - 9; this.callStep = 0; this.wait4 = 0; this.stay = null; this.shake = 0; if (cue && !data.call && !w.sound.playing(cue)) this.cue(0); if (data.call) w.sound.cue('off'); this.down4 = {}; if (this.N) w.sound.make('bare-foot', { ready: true });
  }
  held(k) { return TUNE.pressMode ? !!this.virtual?.[k] : !!HELD4[k]; }
  any() { return TUNE.pressMode ? Object.values(this.virtual || {}).some(Boolean) : Object.values(HELD4).some(Boolean); }
  get b() { return this.clock - this.callAt; } /* counts since the foot that calls her */
  here() { if (this.came) return true; this.wait4 += .016; if (!walking4(this.w) || this.wait4 > 14) this.came = 1; return !!this.came; }
  cue(lead) { this.strike(this.c0 - lead); }

  // ---- the music and the foot ----
  get late4() { return this.w.sound.score?.latency?.() || 0; } /* seconds between asking for a sound and hearing it */
  strike(n) { this.quiet = 0; this.held4 = 0; this.from0 = n; this.tune = null; this.deaf = performance.now() + (this.late4 + .1) * 1000; this.w.sound.cue(this.data.cue, { from: (Math.round(2 * (n + 1)) + 36) % 36, now: true, rate: SUNG4 / this.pace, post: 'none' }); } /* the music from his count n */
  hush() { this.tune = null; this.held4 = 0; if (this.quiet || !this.data.cue) return; this.quiet = 1; if (this.w.sound.playing(this.data.cue)) this.w.sound.cue('off'); }
  unhold() { if (!this.held4) return; this.held4 = 0; this.w.sound.score?.go?.({ by: 'pulse' }); }
  tick(dt) { // as in Phrase3, but the music may have begun between two counts (half), and until it is heard it has no place to be followed
    this.clock += dt / this.pace; const s = this.w.sound, c = performance.now() < this.deaf || this.held4 || !this.data.cue || !s.playing(this.data.cue) ? null : s.counts(); if (c == null) return; const d = c + (this.half || 0) - this.clock; this.clock += clamp(d - Math.round(d), -dt * .35, dt * .35);
  }
  again(dt) { // the cue is heard .055 and the delay after it is asked for, and so it is asked for that much before its place
    const soon = this.late4 + .055;
    if (this.quiet && !this.tune && !this.hang && (this.running || this.over === 'done')) { // she is dancing again: on the first pulse that it can be there for, with her on it
      const G = this.go; if (!G) { const n = Math.ceil(this.clock - this.off + soon / this.pace); this.tune = { n, at: n + this.off }; }
      else { const fast = (G.m - G.from) / (G.T - G.t) - 1; let n = Math.ceil(2 * this.c) / 2; while (n < G.m && (G.T - G.m + n - this.clock < soon / this.pace || Math.abs((G.m - n) * fast) > .08)) n += .5; this.tune = { n, at: G.T - G.m + n }; }
    }
    const T = this.tune; if (T && (T.at - this.clock) * this.pace <= soon + dt / 2) { this.half = T.at - Math.floor(T.at); this.strike(T.n); }
  }
  // seconds until q is at count f, or null where there is no telling
  until(f) {
    if (this.state === 'call') return this.fallen || f !== this.c0 - LEAD ? null : (this.callAt - this.clock) * this.pace; if (this.state === 'wait') return f > this.c0 ? null : (this.at + f - this.c0 - this.clock) * this.pace;
    if (!this.running || this.stay || this.over) return null; const H = this.hang; if (H) return H.crept + f - this.c < .3 && f >= this.c ? (f - this.c) * 10 * this.pace : null; /* she sinks at a tenth of the speed, three tenths of a count at most */ const G = this.go; return ((!G ? f + this.off : f > G.m ? G.T + f - G.m : G.t + (f - G.from) / (G.m - G.from) * (G.T - G.t)) - this.clock) * this.pace;
  }
  feet(dt, was) { // her foot is asked for a moment before it comes down; and at once, if it has come down and nobody could tell when it would
    for (const f of this.data.feet || []) { if (this.down4[f]) continue; const t = this.until(f), ask = t != null && t <= this.late4 + .04 + dt / 2 && t > -.1; if (ask || was < f && this.q >= f) { this.down4[f] = 1; this.stomp(f, ask ? t : 0); } }
  }
  count_in() { this.state = 'wait'; if (this.data.cue) { this.cue(4); this.clock = -.08; } this.at = Math.ceil(this.clock + .06) + 4; }

  key(k, on) {
    if (this.over || this.auto) return;
    if (this.state === 'call' || this.state === 'next') {
      if (!on) return; this.idle = 0; const f = this.keys[this.c0];
      if (this.state === 'next') return;
      if (this.data.stay && this.callStep === 0 && !this.fallen && (k === 'left' || k === 'right') && this.b < -2.5) { this.state = 'place'; this.tune = null; this.w.b.clip4 = null; this.w.keys[k] = true; return; } /* walking off is always allowed, until somebody's foot is in the air */
      if (this.callStep < 3) { this.shake = 1; this.bad = { t: 1.6, soon: 1, text: this.fallen ? 'Too soon. Count two after her foot.' : 'Too soon. Wait for Noor\u2019s foot.' }; this.say('early-entry', this.c0); return; }
      if (k !== f.key) { this.wrongs++; this.bad = { t: 1.6, text: `Wrong key. ${f.do === 'press' && !TUNE.pressMode ? 'Hold' : 'Press'} ${NAME4[f.key]}.` }; return; }
      if (TUNE.pressMode && f.do === 'press') this.virtual = { [k]: true }; this.enter(); return;
    }
    if (this.stay) { if (on) this.idle = 0; if (TUNE.pressMode) { if (on) this.virtual = this.any() ? {} : { [k]: true }; } if (on && this.stay.t > 0) { this.shake = 1; this.stay.t = 0; this.stay.fell = 1; } return; }
    if (this.running && on && this.data.call) { const n = this.hang ? this.hang.n : this.next(), e = this.keys[n]; if (e?.entry && n > this.c0 && !this.hang && k === e.key && e.do !== 'on' && this.c < n - .55) { this.bad = { t: 1.2, soon: 1, text: 'Too soon. Two after her foot.' }; this.say('early-entry', n); return; } }
    super.key(k, on); this.w.b.clip3 = null;
  }
  enter() { // the two are over, and she goes: at once, within half a count of it; or on the next count
    const b = this.b; this.bad = null; this.w.sound.make('breath', { level: .4 });
    if (b <= LEAD + .5) { this.state = 'run'; this.c = this.c0; this.got[this.c0] = 1; if (Math.abs(b - LEAD) < .04) this.off = this.callAt + LEAD - this.c0; else { const m = this.c0 + (b <= LEAD + .3 ? 1 : 2); this.go = { from: this.c0, t: this.clock, m, T: this.callAt + LEAD + m - this.c0 }; } }
    else { this.state = 'next'; this.goAt = Math.ceil(this.clock + Math.max(.12, (this.late4 + .075) / this.pace)); this.hush(); if (this.data.cue) this.tune = { n: this.c0, at: this.goAt }; this.hung[this.c0] = 1; this.lateIn = 1; }
  }
  calls() { this.down4 = {}; if (this.data.cue) { this.quiet = 1; this.tune = { n: this.c0 - LEAD, at: this.callAt }; } } /* the music begins with her foot, two counts before the first of hers */
  call(dt) { // Noor's foot, and two
    void dt; const b = this.b, was = this.callStep; if (!this.fallen && b >= 0) { this.fallen = 1; this.callStep = 1; }
    if (this.fallen) this.callStep = b >= LEAD - .5 ? 3 : b >= 1 ? 2 : 1; if (this.bad?.soon && this.callStep !== was && this.callStep !== 2) this.bad = null; /* once her foot has fallen, or it is time, `Too soon` is no longer true, and what to do now has to be read */
    if (this.state === 'next') { const f = this.keys[this.c0]; if (f.do === 'press' && !this.auto && !this.held(f.key)) { this.state = 'call'; this.tune = null; } else if (this.clock >= this.goAt) { this.state = 'run'; this.c = this.c0; this.off = this.goAt - this.c0; this.got[this.c0] = 1; } }
    else if (this.auto && this.callStep === 3 && b >= LEAD - .04) this.enter();
    else if (this.fallen && b >= LEAD + MISS && !this.auto) { this.say('missed-entry', this.c0); this.fallen = 0; this.callStep = 0; this.callAt = Math.ceil(this.clock) + 4; this.calls(); }
    if (this.state === 'call' && this.fallen && b >= LEAD + .5 && !this.auto) this.hush(); /* she has not come, and nobody goes on without her */
    this.q = this.c0 - LEAD + Math.min(b, LEAD);
  }
  stomp(f, t = 0) { this.w.sound.make('bare-foot', { level: f === 11 ? .7 : .6, ...(t > 0 ? { heardAt: performance.now() + t * 1000 } : {}) }); } /* as loud as the cue itself has it, and the landing a little more */

  stop(n, what, key) { const was = this.hang; super.stop(n, what, key); if (was) return; const s = this.w.sound; if (this.running && this.data.cue && !this.quiet && s.playing(this.data.cue) && s.score?.wait?.() != null) this.held4 = 1; else this.hush(); }
  resume() {
    const H = this.hang; if (!this.held4) { super.resume(); return; } this.held4 = 0; this.hang = null;
    const sc = this.w.sound.score, f0 = this.from0 ?? this.c0, at = Math.max(0, Math.ceil(2 * (this.c - f0) - 1e-6)), res = sc?.go?.({ by: 'pulse', at }), ck = sc?.clock?.();
    if (res == null || !ck) { super.resume(); return; }
    const real = ck.resumeSince != null, nRes = f0 + (real ? ck.resumeSince : ck.sinceCue + ck.phase) / 2, dtGo = real ? Math.max(0, (res - performance.now()) / 1000) / this.pace : 0;
    let m = H?.what === 'early' && this.keys[H.n]?.tap && this.c < H.n ? H.n : Math.max(Math.ceil(2 * (this.c + .25)) / 2, Math.ceil(2 * nRes) / 2), T = this.clock + dtGo + (m - nRes);
    while (T - this.clock < .25 || (m - this.c) / (T - this.clock) > 1.6) { m += .5; T += .5; }
    this.go = { from: this.c, t: this.clock, m, T }; this.half = ((f0 + T - m) % 1 + 1) % 1; this.deaf = (real ? res : performance.now()) + 60;
  }
  update(dt) {
    const w = this.w, b = w.b; this.tick(dt); this.again(dt); this.idle += dt; if (this.bad && (this.bad.t -= dt) <= 0) this.bad = null; this.shake = Math.max(0, this.shake - dt / .7);
    if (this.over) { if (this.over === 'done' && this.running) this.c = Math.min(this.c1 + 1, this.c + dt / this.pace); this.show(); return; }
    const here = this.here();
    if (this.state === 'place') { const S = this.stand, dir = w.keys.left || w.keys.right; this.near = Math.abs(S.x - b.x) < .6; if (!this.near || dir) this.last = null; else if (step5(w, b, this.last ||= { ...S, v: 1.1 }, dt) && at5(b, S)) this.state = this.data.call ? 'stand' : 'ready'; if (this.auto) this.state = this.data.call ? 'stand' : 'ready'; }
    if (this.state === 'stand' && here) { this.state = 'call'; this.fallen = 0; this.callStep = 0; this.callAt = Math.ceil(this.clock) + (this.auto ? 1 : 3); this.calls(); this.idle = 0; }
    if (this.auto && this.state === 'ready' && here) this.count_in();
    if (this.state === 'wait') { const f = this.keys[this.c0]; this.q = this.c0 + this.clock - this.at; if (this.clock >= this.at && here) { this.state = 'run'; this.off = this.at - this.c0; if (f.do !== 'press' || this.auto || this.held(f.key)) this.got[this.c0] = 1; w.sound.make('breath', { level: .4 }); } }
    if (this.state === 'call' || this.state === 'next') this.call(dt);
    const was = this.q; if (this.stay) this.staying(dt); else if (this.running) { this.run(dt); this.q = Math.max(this.q, this.c); this.goesOn(); }
    this.feet(dt, was);
    if (this.idle > 14 && !this.told.help && this.state !== 'run' || this.hang?.t > 6 && !this.told.help) { this.told.help = 1; w.remark(this.id, 'help'); }
    const done = Object.keys(this.got).length / (this.c1 - this.c0 + 1); this.memory += ((this.quiet || this.held4 ? 0 /* it comes back whole, and is forgotten again as she goes on */ : .52 * (1 - done)) - this.memory) * (1 - Math.exp(-3 * dt)); w.sound.memory(this.memory); this.show();
  }
  run(dt) { super.run(dt); if (this.bad?.soon && !this.hang && this.c >= this.next() - .5) this.bad = null; }
  goesOn() { if (this.data.noor === 'first' && !this.moved && this.running && this.c > 7.1) { this.moved = 1; go4(this.w, 'Noor', 'post2', { v: 1.35 }); } /* her first three feet are put down where they can be seen, and she is at the other end before the landing */ }
  finish(v) { // after sixteen, nothing: her hands are off the keys, and Noor has her
    this.unhold(); if (this.data.stay && !this.stay && v != null && !this.auto) { this.stay = { t: 0 }; this.idle = 0; return; } if (this.over) return; const most = this.o.most ?? this.data.most; if (most != null) this.o = { ...this.o, most }; super.finish(v); this.leaves();
  }
  leaves() { const w = this.w; w.shown ||= {}; if (this.id === 'mooring-sit') { w.shown.folded = 1; w.shown.beside = 1; w.shown.atDesk = 0; } if (this.id === 'mooring-back') w.keep4 = w.shown.keep4 = { on: 1 }; /* Noor keeps her wrist; the rest of her has come down on to her feet by then */ if (this.id === 'mooring-leap') { w.focus4 = 'both'; go4(w, 'Piet', { x: w.b.x - 1.7, z: 1.3, face: -.1 }); } else if (this.by) { if (this.id === 'mooring-sit' && this.by.P.b.clip4) { this.by.P.b.want.sit = 1; this.by.P.b.restSeat = { face: .4, hands: KNEES }; } stay4(w, 'Piet', this.id === 'mooring-sit' ? { x: w.set.at.rug.x, z: w.set.at.rug.z, face: .4, sit: 1 } : {}); } if (this.N) stay4(w, 'Noor'); }
  staying(dt) { const S = this.stay; this.c = Math.min(this.c1 + 1, this.c + dt / this.pace); if (this.any()) { S.t = 0; return; } S.t += dt; if (S.t > 1.1 && this.c >= this.c1 + .99) this.finish(1); }
  mark() { if (this.over || this.auto) return; this.auto = true; this.hang = null; if (this.stay) this.finish(1); else if (this.running) this.resume(); else { this.unhold(); if (this.state === 'call' && this.callStep === 3) this.enter(); } }
  leave() { this.unhold(); super.leave(); }
  kept() { return { over: !!this.over || !!this.auto, value: this.auto ? this.o.most ?? this.data.most ?? .8 : this.value ?? null }; }
  take({ over, value }) { if (!over) return; this.over = 'done'; this.taken = 1; /* a game opened again when it was over: they are at rest, and not in the last frame of it */ this.c = this.c1 + 1; if (this.id === 'mooring-sit') this.w.b.clip4Cut = true; this.leaves(); this.w.after_(.4, () => { this.done = this.w.t; this.o.finish(value); }); }

  show() {
    const w = this.w, b = w.b; if (this.state === 'place' || this.taken && this.id !== 'mooring-sit') return; const c = this.running || this.over ? this.c : this.c0, sway = this.shake > 0 ? Math.sin(this.shake * Math.PI) : 0;
    this.f = frame4(c, FROM4, TO4 - 1); b.clip4 = { f: this.f, place: this.place, own: this, stands: this.stands, loud: this.running && !this.over ? .42 : 0, sway: sway * .035, rest: this.id !== 'mooring-sit' && !!this.over && c >= this.c1 + .999 /* down on the floor she stays folded, because that is what they talk about, and the next round begins there */ }; b.look = null;
    if (this.by && !this.taken && (this.came || this.running)) { const Q = this.by, a = Q.P.b, k = this.running ? Math.min(this.c + (this.hang ? 0 : Q.ahead * smooth(this.c0, this.c0 + .8, this.c)), this.c1 + 1) : this.c0; Q.c = Q.c == null ? k : Math.max(Q.c, k); a.clip4 = { f: frame4(Q.c, FROM4, TO4 - 1), place: Q.place, own: this, stands: this.stands, loud: this.running && !this.over ? .3 : 0, rest: !!this.over && c >= this.c1 + .999 }; }
  }
  // Nobody holds the first shape of a dance while five, six, seven, eight are counted or while a foot is waited for: they stand, and are in the shape as the count comes. Too late for it they stand again
  get stands() { if (this.running || this.over) return 0; if (this.state === 'wait') return this.clock < this.at - 1; if (this.state === 'next') return 0; if (this.state === 'call') return this.callStep < 2 || this.b > LEAD + 1.2; return 1; }
  // her foot in the air, and her hand: for chapter4.js, once every body has been made
  get lift() { return this.N && this.data.feet && (this.running || this.state === 'call' || this.state === 'next' || this.state === 'wait') ? lifted(this.q, this.data.feet) : 0; }
  get grip() { if (!this.data.grip || !this.running || this.c < 15.35) return null; const P = this.data.grip === 'Piet' ? this.by?.P.b : this.w.b; return P && { of: P, step: this.over ? 0 : 1 /* when it is over she stays where she is, and only her hand goes down with that wrist */, closed: this.c > 16.25 }; }
  get number() { return this.data.bruno && (this.running || this.fallen) && !this.over ? Math.floor(this.q + 2 + 1e-6) : 0; } /* Bruno counts from Noor's foot */

  view() { const w = this.w, D = this.place; if (this.id === 'mooring-sit') return sitView(w, D); const b = w.b; /* the picture holds a little over four metres where she dances, and goes along with her */ const run = this.running ? this.c : 0, [l, r] = { 'mooring-leap': [2.1, 1.9 + 1.3 * smooth(8, 9.5, run)] /* and looks ahead of her to Noor, whose foot she is to land on */, 'mooring-back': [1.7, 1.1] }[this.id] || [1.2, lerp(3, 2.5, smooth(3, 6, run))] /* wide enough for Noor's foot until she is off */; return w.hold_([[b, l, r]], .5); }

  // ---- the strip: what Noor does over what she does. All of the round is on it: the sixteen are one long band that goes along with her (roll.js), so a hold is never cut in two ----
  strip3() { return null; }
  strip4() {
    const run = this.running && !this.over, now = !run ? this.callStep === 3 ? this.c0 : 0 : this.stay ? this.c1 + 1 : this.hang ? this.hang.n : Math.round(this.c), feet = this.data.feet, lead = this.data.call ? LEAD : 0; const from = this.c0, to = this.c1;
    const cell = n => n - from + lead, hers = [], got = n => !!this.got[n], K = this.keys, press = TUNE.pressMode, cols = to - from > 7 ? to - from + 1 + lead : this.data.cols;
    for (let n = from; n <= to; n++) {
      const e = K[n], lit = now === n, first = n === this.c0 && this.data.call && !run, fill = first ? this.callStep : 3, q = { n: String(n), col: cell(n), word: e.word, lit, was: got(n) && !lit, entryFill: fill, gap: to - from > 7 && n > from && (n - from) % 4 === 0, plus: e.tap ? `+ ${NAME4[e.tap]}` : null, bar: null }; hers.push(q);
      const same = m => K[m]?.do === 'on' && K[m - 1] && K[m - 1].key === e.key && K[m - 1].do !== 'tap'; if (e.do === 'on' && n > from && same(n)) continue; let end = n; const long = e.do !== 'tap'; if (long) while (end < to && same(end + 1)) end++;
      const on = now >= n && now <= end; q.bar = { kind: long ? 'hold' : 'tap', span: end - n + 1, text: long ? press ? NAME4[e.key] : `hold ${NAME4[e.key]}` : NAME4[e.key], on, held: on && long && this.held(e.key), was: got(end) && !on, entryFill: fill };
    }
    if (this.data.stay) hers.push({ n: '', col: cell(this.c1 + 1), word: 'stay', lit: false, was: false, entryFill: 3, bar: { kind: 'tap', span: 1, text: press ? `${NAME4[K[to].key]} again` : 'let go', on: now === this.c1 + 1, held: false, was: false, entryFill: 3 } });
    let partner = null; if (feet) { const items = [], q = this.state === 'call' && !this.fallen || this.state === 'place' || this.state === 'ready' || this.state === 'stand' ? -99 : this.q; for (let i = 0; i < cols; i++) { const n = from - lead + i, d = Math.floor(q + 1e-6); if (n > this.c1 + (this.data.stay ? 1 : 0)) continue; items.push({ i, mark: feet.includes(n), lit: d === n, wait: false, was: d > n }); } partner = { items, label: 'Noor', word: 'foot' }; }
    return { partner, hers, cols, rolls: to - from > 7 ? this.data.cols : 0, at: clamp(Math.floor((this.running || this.over ? this.c : this.c0 - (lead && this.fallen ? Math.max(0, LEAD - this.b) : lead)) + .5) - from + lead, 0, cols - 1), say: this.saying() };
  }
  saying() {
    if (this.over || this.auto) return ''; const press = TUNE.pressMode, f = this.keys[this.c0], Hold = f.do === 'press' && !press ? 'Hold' : 'Press';
    if (this.state === 'place') return this.near ? '' : aimed('Walk to the cross on the floor.', this.w.where?.dir); if ((this.state === 'ready' || this.state === 'stand') && !this.came) return ''; if (this.state === 'stand') return ''; if (this.bad && this.state !== 'run') return this.bad.text;
    if (this.state === 'wait') return COUNT_IN[clamp(Math.floor(5 - this.at + this.clock), 0, 4)];
    if (this.state === 'call') return !this.fallen ? 'Wait for Noor\u2019s foot.' : this.callStep === 1 ? 'Foot.' : this.callStep === 2 ? 'Two.' : this.b <= LEAD + .5 ? `Now. ${Hold} ${NAME4[f.key]}.` : `Late. ${Hold} ${NAME4[f.key]} to go on the next count.`;
    if (this.state === 'next') return 'On the next count.'; if (this.stay) return this.any() ? press ? 'Press it again to let go.' : 'Let go. She has got you.' : 'Stay. Press nothing.';
    const n = this.hang ? this.hang.n : this.next(), e = this.keys[n]; if (this.running && !this.hang && !this.bad && this.c < n - .5 && e?.entry && n > this.c0 && e.do !== 'on') { const down = this.keys[n - 1].do !== 'tap' && this.held(this.keys[n - 1].key) && !press ? `Keep holding ${NAME4[this.keys[n - 1].key]}.` : '', foot = this.q >= n - 1 ? 'Two.' : this.q >= n - 2 ? 'Her foot.' : ''; return `${foot} ${down}`.trim() || 'Listen for her foot.'; } /* her foot is told together with the key that has to stay down, and is no key of its own */
    return super.saying().replace('and Noor is waiting', `and ${this.data.who} ${this.data.by && this.N ? 'and Noor are' : 'is'} waiting`);
  }
}
