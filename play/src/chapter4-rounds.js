// Chapter four's other rounds (kind=round4): one, three, four and five. Round two, off Bruno's plank, is Phrase4 in chapter4-phrase.js. They keep chapter three's discipline (Phrase3: half a count either way, late costs a wait, nothing begins again), and add the call.
//   mooring-sit     counts 1 to 4 in the classroom, Piet beside her and a fifth of a count ahead. She is counted in. No call: one key at a time
//   mooring-leap    7 to 12 in the hall. "Five, six" and she is running. A key pressed while another is held: up on 10, down on 11, and 11 is where Noor's foot comes down
//   mooring-back    13 to 16. Nobody counts her in: Noor's foot, two, and she goes. After 16, nothing: Noor has her by the wrist
//   mooring-piet    all sixteen at the dance's own speed, off Noor's foot, with Piet exactly beside her and Bruno counting from the foot
// q is where the two of them are, in his count: it runs before she goes too, so that the foot two counts before hers has a place in it. Everybody else follows q, and so they slow down with her and wait
import { TUNE } from './tuning.js';
import { clamp, lerp, smooth } from './draw.js';
import { Phrase3, COUNT_IN } from './chapter3-phrase.js';
import { KEYS4, HELD4, NAME4, FOLD_FRAME, frame4, FROM4, TO4, SUNG4, LEARN4 } from './chapter4-phrase.js';
import { begins4 } from './chapter4-clip.js';
import { step5, at5 } from './chapter5-move.js';
import { go4, stay4, walking4, lifted, noise4 } from './chapter4-people.js';

const LEAD = 2, MISS = 4;
const AHEAD = { ahead: .2 };
export const ROUNDS4 = {
  'mooring-sit': { counts: [1, 4], pace: LEARN4, cue: 'learn-mooring-piet', from: 'beside', by: { spot: 'middle', ...AHEAD }, who: 'Piet', cols: 4,
    off: (what, n) => n === 3 ? 'off1' : what === 'late' ? 'off3' : 'off2' },
  'mooring-leap': { counts: [7, 12], pace: LEARN4, cue: 'learn-mooring-piet', at: 3.4, by: { dx: -1.55, dz: -.85, ...AHEAD } /* clear of the slip over her head */, who: 'Piet', feet: [7, 11], noor: 'leap', cols: 6,
    off: (what, n) => n === 10 ? 'off1' : n === 11 ? 'off2' : 'off3' },
  'mooring-back': { counts: [13, 16], pace: LEARN4, cue: 'learn-mooring-piet', call: 1, who: 'Noor', feet: [11, 15], noor: 'post', stay: 1, grip: 'Berit', cols: 7,
    off: (what) => what === 'early-entry' ? 'off1' : what === 'missed-entry' ? 'off2' : 'off3' },
  'mooring-piet': { counts: [1, 16], pace: SUNG4, cue: 'learn-mooring-piet', call: 1, at: 3.1, by: { dx: 1.5, dz: -.8, ahead: 0 }, who: 'Piet', feet: [-1, 3, 7, 11, 15], noor: 'first', grip: 'Piet', bruno: 1, most: .9, cols: 8,
    off: (what) => what === 'early-entry' ? 'off1' : what === 'missed-entry' ? 'off2' : 'off3' },
};

export const sitView = (w, D) => w.hold_([[{ x: D.x - 2, z: D.z }, .1, 0], [{ x: D.x + .8, z: D.z }, 0, .2]], .6);

export class Round4 extends Phrase3 {
  constructor(w, id, data, o) {
    const { cue, by, noor, ...rest } = data; super(w, id, { ...rest, cue: null }, o); this.data = data; this.memory = .55;
    for (let n = this.c0; n <= this.c1; n++) this.keys[n] = { ...KEYS4[n] }; if (this.keys[this.c0].do === 'on') this.keys[this.c0].do = 'press';
    const D = { ...w.set.dance, x: data.from ? w.set.at[data.from].x : data.at ?? w.set.dance.x }; this.place = { x: D.x, z: D.z, ref: FOLD_FRAME, turn: 0, scale: 1 }; this.startAt = this.stand = begins4(w, frame4(this.c0), this.place);
    this.by = null; const P = w.people?.Piet; if (by && P) { const K = P.b.scale, A = by.spot && w.set.at[by.spot]; this.by = { P, ahead: by.ahead, place: { x: A ? A.x : D.x + by.dx, z: A ? A.z : D.z + by.dz, ref: FOLD_FRAME, turn: 0, scale: K } }; this.by.start = begins4(w, frame4(this.c0), this.by.place); go4(w, 'Piet', this.by.start); }
    if (w.set.doors) this.tall = () => 2.3; /* the slip is over her head in the hall: it is danced on the front edge of the picture, and there is no floor under her for it (beside.js) */
    this.N = noor && w.people?.Noor || null; if (this.N) go4(w, 'Noor', noor); for (const n of data.clear || []) if (w.people?.[n[0]]) go4(w, ...n);
    this.q = this.c0 - 9; this.callStep = 0; this.wait4 = 0; this.stay = null; this.shake = 0; this.window = this.c0; if (cue && !data.call && !w.sound.playing(cue)) this.cue(0); if (data.call) w.sound.cue('off');
  }
  held(k) { return TUNE.pressMode ? !!this.virtual?.[k] : !!HELD4[k]; }
  any() { return TUNE.pressMode ? Object.values(this.virtual || {}).some(Boolean) : Object.values(HELD4).some(Boolean); }
  get b() { return this.clock - this.callAt; } /* counts since the foot that calls her */
  here() { if (this.came) return true; this.wait4 += .016; if (!walking4(this.w) || this.wait4 > 14) this.came = 1; return !!this.came; }
  count_in() { this.state = 'wait'; if (this.data.cue) { this.cue(4); this.clock = -.08; } this.at = Math.ceil(this.clock + .06) + 4; }

  key(k, on) {
    if (this.over || this.auto) return;
    if (this.state === 'call' || this.state === 'next') {
      if (!on) return; this.idle = 0; const f = this.keys[this.c0];
      if (this.state === 'next') return;
      if (this.data.stay && this.callStep === 0 && !this.fallen && (k === 'left' || k === 'right') && this.b < -2.5) { this.state = 'place'; this.w.b.clip4 = null; this.w.keys[k] = true; return; } /* walking off is always allowed, until somebody's foot is in the air */
      if (this.callStep < 3) { this.shake = 1; this.bad = { t: 1.6, text: this.fallen ? 'Too soon. Count two after her foot.' : 'Too soon. Wait for Noor\u2019s foot.' }; this.say('early-entry', this.c0); return; }
      if (k !== f.key) { this.wrongs++; this.bad = { t: 1.6, text: `Wrong key. ${f.do === 'press' && !TUNE.pressMode ? 'Hold' : 'Press'} ${NAME4[f.key]}.` }; return; }
      if (TUNE.pressMode && f.do === 'press') this.virtual = { [k]: true }; this.enter(); return;
    }
    if (this.stay) { if (on) this.idle = 0; if (TUNE.pressMode) { if (on) this.virtual = this.any() ? {} : { [k]: true }; } if (on && this.stay.t > 0) { this.shake = 1; this.stay.t = 0; this.stay.fell = 1; } return; }
    if (this.running && on && this.data.call) { const n = this.hang ? this.hang.n : this.next(), e = this.keys[n]; if (e?.entry && n > this.c0 && !this.hang && k === e.key && e.do !== 'on' && this.c < n - .55) { this.bad = { t: 1.2, text: 'Too soon. Two after her foot.' }; this.say('early-entry', n); return; } }
    super.key(k, on); this.w.b.clip3 = null;
  }
  enter() { // the two are over, and she goes: at once, within half a count of it; or on the next count
    const b = this.b; this.bad = null; this.w.sound.make('breath', { level: .4 });
    if (b <= LEAD + .5) { this.state = 'run'; this.c = this.c0; this.got[this.c0] = 1; if (Math.abs(b - LEAD) < .04) this.off = this.callAt + LEAD - this.c0; else { const m = this.c0 + (b <= LEAD + .3 ? 1 : 2); this.go = { from: this.c0, t: this.clock, m, T: this.callAt + LEAD + m - this.c0 }; } }
    else { this.state = 'next'; this.goAt = Math.ceil(this.clock + .12); this.hung[this.c0] = 1; this.lateIn = 1; }
  }
  call(dt) { // Noor's foot, and two
    void dt; const b = this.b; if (!this.fallen && b >= 0) { this.fallen = 1; this.stomp(); if (this.data.cue) this.cue(LEAD); this.callStep = 1; } /* the music begins with her foot, two counts before the first of hers */
    if (this.fallen) this.callStep = b >= LEAD - .5 ? 3 : b >= 1 ? 2 : 1;
    if (this.state === 'next') { const f = this.keys[this.c0]; if (f.do === 'press' && !this.auto && !this.held(f.key)) this.state = 'call'; else if (this.clock >= this.goAt) { this.state = 'run'; this.c = this.c0; this.off = this.goAt - this.c0; this.got[this.c0] = 1; } }
    else if (this.auto && this.callStep === 3 && b >= LEAD - .04) this.enter();
    else if (this.fallen && b >= LEAD + MISS && !this.auto) { this.say('missed-entry', this.c0); this.fallen = 0; this.callStep = 0; this.callAt = Math.ceil(this.clock) + 4; }
    this.q = this.c0 - LEAD + Math.min(b, LEAD);
  }
  stomp() { noise4(this.w.sound, 'foot', 1) || this.w.sound.make('thump', { level: .7 }); }

  update(dt) {
    const w = this.w, b = w.b; this.tick(dt); this.idle += dt; if (this.bad && (this.bad.t -= dt) <= 0) this.bad = null; this.shake = Math.max(0, this.shake - dt / .7);
    if (this.over) { if (this.over === 'done' && this.running) this.c = Math.min(this.c1 + 1, this.c + dt / this.pace); this.show(); return; }
    const here = this.here();
    if (this.state === 'place') { const S = this.stand, dir = w.keys.left || w.keys.right; this.near = Math.abs(S.x - b.x) < .6; if (!this.near || dir) this.last = null; else if (step5(w, b, this.last ||= { ...S, v: 1.1 }, dt) && at5(b, S)) this.state = this.data.call ? 'stand' : 'ready'; if (this.auto) this.state = this.data.call ? 'stand' : 'ready'; }
    if (this.state === 'stand' && here) { this.state = 'call'; this.fallen = 0; this.callStep = 0; this.callAt = Math.ceil(this.clock) + (this.auto ? 1 : 3); this.idle = 0; }
    if (this.auto && this.state === 'ready' && here) this.count_in();
    if (this.state === 'wait') { const f = this.keys[this.c0]; this.q = this.c0 + this.clock - this.at; if (this.clock >= this.at && here) { this.state = 'run'; this.off = this.at - this.c0; if (f.do !== 'press' || this.auto || this.held(f.key)) this.got[this.c0] = 1; w.sound.make('breath', { level: .4 }); } }
    if (this.state === 'call' || this.state === 'next') this.call(dt);
    const was = this.q; if (this.stay) this.staying(dt); else if (this.running) { this.run(dt); this.q = Math.max(this.q, this.c); this.goesOn(); }
    if (this.running) for (const f of this.data.feet || []) if (was < f && this.q >= f) this.stomp();
    if (this.idle > 14 && !this.told.help && this.state !== 'run' || this.hang?.t > 6 && !this.told.help) { this.told.help = 1; w.remark(this.id, 'help'); }
    const done = Object.keys(this.got).length / (this.c1 - this.c0 + 1); this.memory += ((this.hang ? .78 : .52 * (1 - done)) - this.memory) * (1 - Math.exp(-3 * dt)); w.sound.memory(this.memory); this.show();
  }
  run(dt) { const H = this.hang; if (H?.what === 'early' && this.keys[H.n].tap && this.held(H.key)) { this.resume(); if (this.go.m > H.n && this.c < H.n) { this.go.m = H.n; if (this.go.T - this.clock < .35) this.go.T++; } } /* she let go before a count with two keys: holding it again is what was asked for, and it goes on to that count */ super.run(dt); }
  goesOn() { if (this.data.noor === 'first' && !this.moved && this.running && this.c > 3.3) { this.moved = 1; go4(this.w, 'Noor', 'post2', { v: .95 }); } }
  finish(v) { // after sixteen, nothing: her hands are off the keys, and Noor has her
    if (this.data.stay && !this.stay && v != null && !this.auto) { this.stay = { t: 0 }; this.idle = 0; return; } if (this.over) return; const most = this.o.most ?? this.data.most; if (most != null) this.o = { ...this.o, most }; super.finish(v); this.leaves();
  }
  leaves() { const w = this.w; w.shown ||= {}; if (this.id === 'mooring-sit') { w.shown.folded = 1; w.shown.beside = 1; w.shown.atDesk = 0; } if (this.id === 'mooring-back') w.keep4 = { f: this.f, place: this.place, t: w.t }; if (this.id === 'mooring-leap') { w.focus4 = 'both'; go4(w, 'Piet', { x: w.b.x - 1.7, z: 1.3, face: -.1 }); } else if (this.by) stay4(w, 'Piet', this.id === 'mooring-sit' ? { x: w.set.at.middle.x, z: w.set.at.middle.z, face: .4, sit: 1 } : {}); if (this.N) stay4(w, 'Noor'); }
  staying(dt) { const S = this.stay; this.c = Math.min(this.c1 + 1, this.c + dt / this.pace); if (this.any()) { S.t = 0; return; } S.t += dt; if (S.t > 1.1 && this.c >= this.c1 + .99) this.finish(1); }
  mark() { if (this.over || this.auto) return; this.auto = true; this.hang = null; if (this.stay) this.finish(1); else if (this.running) this.resume(); else if (this.state === 'call' && this.callStep === 3) this.enter(); }
  kept() { return { over: !!this.over || !!this.auto, value: this.auto ? this.o.most ?? this.data.most ?? .8 : this.value ?? null }; }
  take({ over, value }) { if (!over) return; this.over = 'done'; this.leaves(); this.w.after_(.4, () => { this.done = this.w.t; this.o.finish(value); }); }

  show() {
    const w = this.w, b = w.b; if (this.state === 'place') return; const c = this.running || this.over ? this.c : this.c0, sway = this.shake > 0 ? Math.sin(this.shake * Math.PI) : 0;
    this.f = frame4(c, FROM4, TO4 - 1); b.clip4 = { f: this.f, place: this.place, own: this, loud: this.running && !this.over ? .42 : 0, sway: sway * .035 }; b.look = null;
    if (this.by && (this.came || this.running)) { const Q = this.by, a = Q.P.b, k = this.running ? Math.min(this.c + (this.hang ? 0 : Q.ahead * smooth(this.c0, this.c0 + .8, this.c)), this.c1 + 1) : this.c0; Q.c = Q.c == null ? k : Math.max(Q.c, k); a.clip4 = { f: frame4(Q.c, FROM4, TO4 - 1), place: Q.place, own: this, loud: this.running && !this.over ? .3 : 0 }; }
  }
  // her foot in the air, and her hand: for chapter4.js, once every body has been made
  get lift() { return this.N && this.data.feet && (this.running || this.state === 'call' || this.state === 'next') ? lifted(this.q, this.data.feet) : 0; }
  get grip() { if (!this.data.grip || !this.running || this.c < 15.35) return null; const P = this.data.grip === 'Piet' ? this.by?.P.b : this.w.b; return P && { of: P, step: 1, closed: this.c > 16.25 }; }
  get number() { return this.data.bruno && (this.running || this.fallen) && !this.over ? Math.floor(this.q + 2 + 1e-6) : 0; } /* Bruno counts from Noor's foot */

  view() { const w = this.w, D = this.place; if (this.id === 'mooring-sit') return sitView(w, D); const b = w.b; /* the picture holds a little over four metres where she dances, and goes along with her */ const [l, r] = { 'mooring-leap': [2.1, 1.9], 'mooring-back': [1.7, 1.1] }[this.id] || [1.2, 2.5]; return w.hold_([[b, l, r]], .5); }

  // ---- the strip: what Noor does over what she does. Of all sixteen a four at a time, with the first two of the next one pale after it ----
  strip3() { return null; }
  strip4() {
    const run = this.running && !this.over, now = !run ? this.callStep === 3 ? this.c0 : 0 : this.stay ? this.c1 + 1 : this.hang ? this.hang.n : Math.round(this.c), feet = this.data.feet, lead = this.data.call ? LEAD : 0; let from = this.c0, to = this.c1, pale = 99;
    if (to - from > 7) { const at = Math.max(this.c0, Math.min(this.hang ? this.hang.n : Math.floor(this.c + .5), this.c1)), four = Math.floor((at - this.c0) / 4) * 4 + this.c0; if (four > this.window) this.window = four; from = this.window; pale = from + 4; to = Math.min(this.c1, from + 5); }
    const cell = n => n - from + lead, hers = [], got = n => !!this.got[n], K = this.keys, press = TUNE.pressMode, cols = this.data.cols;
    for (let n = from; n <= to; n++) {
      const e = K[n], lit = now === n, first = n === this.c0 && this.data.call && !run, fill = first ? this.callStep : 3, q = { n: String(n), col: cell(n), word: e.word, lit, was: got(n) && !lit, entryFill: fill, pale: n >= pale, plus: e.tap ? `+ ${NAME4[e.tap]}` : null, bar: null }; hers.push(q);
      const same = m => K[m]?.do === 'on' && K[m - 1] && K[m - 1].key === e.key && K[m - 1].do !== 'tap'; if (e.do === 'on' && n > from && n !== pale && same(n)) continue; let end = n; const long = e.do !== 'tap'; if (long) while (end < to && end + 1 !== pale && same(end + 1)) end++;
      const on = now >= n && now <= end; q.bar = { kind: long ? 'hold' : 'tap', span: end - n + 1, text: long ? press ? NAME4[e.key] : `hold ${NAME4[e.key]}` : NAME4[e.key], on, held: on && long && this.held(e.key), was: got(end) && !on, entryFill: fill };
    }
    if (this.data.stay) hers.push({ n: '', col: cell(this.c1 + 1), word: 'stay', lit: false, was: false, entryFill: 3, bar: { kind: 'tap', span: 1, text: 'let go', on: now === this.c1 + 1, held: false, was: false, entryFill: 3 } });
    let partner = null; if (feet) { const items = [], q = this.state === 'call' && !this.fallen || this.state === 'place' || this.state === 'ready' || this.state === 'stand' ? -99 : this.q; for (let i = 0; i < cols; i++) { const n = from - lead + i, d = Math.floor(q + 1e-6); if (n > this.c1 + (this.data.stay ? 1 : 0)) continue; items.push({ i, mark: feet.includes(n), lit: d === n, wait: false, was: d > n }); } partner = { items, label: 'Noor', word: 'foot' }; }
    return { partner, hers, cols, say: this.saying() };
  }
  saying() {
    if (this.over || this.auto) return ''; const press = TUNE.pressMode, f = this.keys[this.c0], Hold = f.do === 'press' && !press ? 'Hold' : 'Press';
    if (this.state === 'place') return this.near ? '' : 'Walk to the cross on the floor.'; if ((this.state === 'ready' || this.state === 'stand') && !this.came) return ''; if (this.state === 'stand') return ''; if (this.bad && this.state !== 'run') return this.bad.text;
    if (this.state === 'wait' && this.c0 === 7) return ['And.', 'And.', 'And.', 'Five.', 'Six.'][clamp(Math.floor(5 - this.at + this.clock), 0, 4)]; /* the run is seven and eight of the same count */
    if (this.state === 'wait') return COUNT_IN[clamp(Math.floor(5 - this.at + this.clock), 0, 4)];
    if (this.state === 'call') return !this.fallen ? 'Wait for Noor\u2019s foot.' : this.callStep === 1 ? 'Foot.' : this.callStep === 2 ? 'Two.' : this.b <= LEAD + .5 ? `Now. ${Hold} ${NAME4[f.key]}.` : `Late. ${Hold} ${NAME4[f.key]} to go on the next count.`;
    if (this.state === 'next') return 'On the next count.'; if (this.stay) return this.any() ? press ? 'Press it again to let go.' : 'Let go. She has got you.' : 'Stay. Press nothing.';
    const n = this.hang ? this.hang.n : this.next(), e = this.keys[n]; if (this.running && !this.hang && !this.bad && this.c < n - .5 && e?.entry && n > this.c0 && e.do !== 'on') return this.q >= n - 2 ? this.q >= n - 1 ? 'Two.' : 'Foot.' : this.keys[n - 1].do !== 'tap' && this.held(this.keys[n - 1].key) && !press ? `Keep holding ${NAME4[this.keys[n - 1].key]}.` : 'Listen for her foot.';
    return super.saying().replace('and Noor is waiting', `and ${this.data.who} ${this.data.by && this.N ? 'and Noor are' : 'is'} waiting`);
  }
}
void lerp;
