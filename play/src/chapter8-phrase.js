// Chapter eight's rounds: "One more each time." Nobody counts her in. It begins when the player does, and each change of the keys makes the next thing happen (STEPS8 in chapter8-clip.js).
//   Add8   a round made of passes. A pass goes from the fold as far as its five, and every new pass begins again from the fold: space folds her up, on the music's own pulse, with the film run backwards
// She sits down and folds up when she is there, because it begins so; standing, she stands until the first key. At the end she comes to rest where it left her, sitting, and then the next thing is said (rest.js). keeps: she stays in the last shape first, because that is what they talk about (HELD8 in chapter8.js)
// How it goes: place (she walks there), ready, run. p is where she is in the pass, in pulses; n, which pass. She moves only while the keys of the moment are down; the last move of all is to let go of everything, and it is the only one.
// The next key may come early (EARLY), and then she goes straight on. Comes it later, she stays in the shape she is in and breathes, for as long as the player likes. Nothing is ever late and nothing begins again that the player didn't begin.
//   wrong key     she begins that move, and comes back out of it in a pulse. A second one in the round: the key that is wanted stays drawn for the rest of the round
//   waiting       after two seconds the hand that comes next stirs, and its key is drawn. After four, space does that one move too: her hands know it. She still goes only while something is held
// The speed is the player's: from .85 to 1.15 of the dance's own, by how soon the changes come, evened out over the last five pulses
import { TUNE } from './tuning.js';
import { beside, unbeside } from './beside.js';
import { aimed } from './whereto.js';
import { clamp, lerp, smooth } from './draw.js';
import { HELD3 as HELD, NAME3 as NAME } from './chapter3-phrase.js';
import { begins7, sample7, CHEEKS7 } from './chapter7-clip.js';
import { frame8, STEPS8, SUNG8, LEARN8, FIRST8, standing8 } from './chapter8-clip.js';
import { step5, at5 } from './chapter5-move.js';
import { note8 } from './chapter8-air.js';
import { START, afterRest } from './rest.js';

const KEYS = ['left', 'right', 'up', 'down', 'space'], EARLY = .9, GAP = .16, UP = [1, 2, 3, 4, 5, 4, 3, 2, 1];
// passes: how many fives each of them has. small: on her feet, by herself. keys: up to which pass the newest key is drawn. ring: everybody else does it round her
export const PHRASES8 = {
  'inward-stairs': { passes: [1, 2], small: 1, pace: LEARN8, shut: 1, from: 1 },
  'inward-floor': { passes: [1, 2, 3], pace: LEARN8 },
  'inward-open': { passes: [4, 5], /* on from the three of inward-floor, in the same place: the first time that it goes from one to five in one round is inward */ pace: LEARN8, keeps: 1 },
  inward: { passes: UP, pace: SUNG8, keys: 2 },
  'inward-all': { passes: [1, 2, 3, 4, 5], pace: SUNG8, keys: 0, ring: 1, keeps: 1 }, /* it ends at the top (3904), with everybody pointing and looking to the front. The way down is hers alone */
  'inward-again': { passes: UP, pace: SUNG8, keys: 0 },
  'inward-night': { passes: UP, pace: SUNG8, keys: 0, night: 1, keeps: 1 },
};
export const lap8 = (w, b) => ({ face: b.heading, hands: w.lapHands() }); /* how somebody sits on the floor when it is over */

export class Add8 {
  constructor(w, id, data, o) {
    Object.assign(this, { w, id, data, o, state: 'place', told: {}, idle: 0, auto: null, over: null, n: 0, p: 1, faults: 0, wrongs: 0, drawn: {}, virtual: {}, wait: 0, loose: 0, rate: 1, speed: 0, bad: null, back: null, lent: 0, due: {}, lastN: null, done5: 0 });
    Object.assign(this, { started: true, holding: false, seq: [], prints: [], pairs: [], changes: [], offs: 0, stage: 0, taught: 0, memory: .4, paint: 0 }); /* what the rest of the game asks of any round */
    this.passes = data.passes; this.total = this.passes.reduce((a, b) => a + b, 0); this.pace = data.pace || SUNG8; this.heart = data.heart; this.top8 = this.passes.indexOf(Math.max(...this.passes)); this.night = data.night ? w.shown?.night8 || 'inward-restored' : null;
    w.b.release(); this.lay(); w.sound.memory(.4); if (w.rest8 && !data.place && !this.small && Math.hypot(w.rest8.place.x - this.place.x, w.rest8.place.z - this.place.z) < .05) { this.state = 'ready'; this.near = 1; this.came = 1; } if (data.place) { this.state = 'run'; this.came = 1; this.fresh = 1; this.last_ = 1; }
  }
  get to() { return this.passes[this.n] * 5 + 1; }
  get steps() { return STEPS8.filter(s => s.five <= this.passes[this.n]); }
  lay() {
    const w = this.w, d = this.data, S = w.set, at = d.place || d.place8 || this.night && S.solo8?.[this.night] || S.dance8 || { x: w.b.x, z: w.b.z }; this.small = !d.place && (d.small || this.night === 'inward-remade');
    this.place = d.place || (this.small ? standing8(w, at.x, at.z, { much: .62, face: at.face ?? .9 }) : { x: at.x, z: at.z, ref: FIRST8, turn: at.turn || 0, scale: 1 }); const s = begins7(w, frame8(1), this.place); this.startAt = this.stand = { x: s.x, z: s.z, face: s.face };
    if (d.ring) this.ring = w.ring8?.(this) || null;
  }
  get sits() { return !this.small && !this.data.place && !this.w.again; } /* and not standing up again at once */
  get keeps() { return !!this.data.keeps && !this.w.again && !(this.night && this.night !== 'inward-restored'); }
  now() { return null; } down() {} up() {} floor() {}
  owns() { return this.state !== 'place'; }
  get running() { return this.state === 'run'; }
  held(k) { return TUNE.pressMode ? !!this.virtual[k] : !!HELD[k]; }
  any() { return KEYS.some(k => this.held(k)); }
  get Hold() { return TUNE.pressMode ? 'Press' : 'Hold'; }
  get moving() { return this.speed > .05; }

  // ---- the hands ----
  at_() { const S = this.steps, i = S.findIndex(s => this.p < s.b - 1e-4); return { i: i < 0 ? S.length - 1 : i, M: S[i < 0 ? S.length - 1 : i], N: S[(i < 0 ? S.length - 1 : i) + 1], L: S[i - 1], end: i < 0 }; }
  down_() { return KEYS.filter(k => this.held(k)); }
  key(k, on) {
    if (this.over || this.auto) return; if (on) this.idle = 0;
    if (this.state === 'ready' && on && (k === 'left' || k === 'right')) { this.state = 'place'; this.w.b.clip5 = null; this.last_ = null; this.w.keys[k] = true; return; } /* walking off is always allowed */
    const V = this.virtual, press = TUNE.pressMode;
    if (this.state === 'ready') { if (on && k === 'space') { if (press) V.space = true; this.fresh = 1; this.state = 'run'; } return; } if (this.state !== 'run' || !on) return;
    if (k === 'space') { this.fresh = 1; this.freshAt = this.p; } if (this.heart) { if (press && k === 'space') V.space = !V.space; return; }
    const { M, N, end } = this.at_(), want = end ? this.more() ? ['space'] : [] : M.keys, next = !end && N?.keys || [];
    if (press) { if (end) this.virtual = k === 'space' ? { space: true } : {}; else if (next.includes(k) && !M.keys.includes(k) && this.p > M.b - EARLY) this.virtual = Object.fromEntries(next.filter(q => q === k || V[q]).map(q => [q, true])); else if (!M.keys.length) this.virtual = {}; else V[k] = !V[k]; }
    if (end && k === 'space') return; const soon = this.p > M.b - 1.6 || this.wait > 0; if (want.includes(k) || next.includes(k) && soon || k === 'space' && this.wait > 4) return; this.wrong(k);
  }
  wrong(k) {
    const { M, N, end } = this.at_(), S = STEPS8.find(s => s.keys.includes(k) && s !== M); if (this.slip?.t < .5) return; this.slip = { t: 0, f: frame8(S ? (S.a + S.b) / 2 : 3), from: this.frame() }; if (TUNE.pressMode && !M.keys.includes(k)) this.virtual[k] = false;
    this.wrongs++; this.faults++; this.drawn[this.key_(end ? null : M)] = 1; if (this.wrongs > 1) this.always = 1; this.say(this.told.off1 ? 'off2' : 'off1'); this.bad = { t: 1.8, text: this.asks(end ? null : this.p > M.b - .6 && N ? N : M) }; 
  }
  key_(s) { return s ? 's' + STEPS8.indexOf(s) : 'new'; }
  more() { return this.n < this.passes.length - 1; }
  say(k) { if (k && !this.told[k]) { this.told[k] = 1; this.w.remark(this.data.says || this.id, k); } }

  // may she go on? what: 'go', 'stay' (at the end of a move, until the next is there), 'loose' (nothing is held)
  may() {
    if (this.auto) return 'go'; if (this.heart) return this.held('space') ? 'go' : 'loose'; const { i, M, N, L } = this.at_(), H = this.down_(), p = this.p, has = M.keys.every(k => H.includes(k)), extra = H.filter(k => !M.keys.includes(k)), old = L ? L.keys : p < 2 && this.n ? KEYS : []; void i;
    const lent = this.lent && H.includes('space'); if (lent) return 'go'; if (!M.keys.length) return H.length ? p < M.a + .7 && H.every(k => old.includes(k)) ? 'go' : 'let' : 'go';
    if (has && !extra.length) return 'go'; if (has && extra.every(k => old.includes(k))) return p < M.a + .8 ? 'go' : M.keys.length < (L?.keys.length || 0) ? 'let' : 'go'; if (has && N && extra.every(k => N.keys.includes(k)) && p > M.b - EARLY) return 'go'; if (has) return 'go';
    if (p < M.a + .5 && L && L.keys.some(k => H.includes(k)) && p > M.a + .001) return 'go'; if (N && p > M.b - EARLY && (N.keys.length ? N.keys.every(k => H.includes(k)) : !H.length)) return 'go'; return 'loose';
  }
  // at the end of a move: is the next one being done already?
  ready_(N) { const H = this.down_(); if (this.auto || this.heart && H.includes('space')) return true; if (!N) return false; if (this.lent === 1 && H.includes('space')) return true; if (!N.keys.length) return !H.length; return N.keys.every(k => H.includes(k)) && (N.keys.length > 1 || !STEPS8[STEPS8.indexOf(N) - 1]?.keys.some(k => H.includes(k) && !N.keys.includes(k) && N.keys.length < STEPS8[STEPS8.indexOf(N) - 1].keys.length)); }

  update(dt) {
    const w = this.w, b = w.b; this.idle += dt; if (this.bad && (this.bad.t -= dt) <= 0) this.bad = null; if (this.slip && (this.slip.t += dt / this.pace) > 1) this.slip = null; if (this.over) { this.speed *= Math.exp(-8 * dt); this.show(dt); return; }
    if (this.ring && !this.came && this.ring.there(dt)) this.came = 1; else if (!this.ring) this.came = 1;
    if (this.state === 'place') { const S = this.stand, dx = S.x - b.x, dir = w.keys.left || w.keys.right; this.near = Math.abs(dx) < .6; if (b.up7) this.last_ = null; else if (!this.auto && (!this.near || dir)) this.last_ = null; else if (step5(w, b, this.last_ ||= { ...S, v: this.auto && !this.near ? 1.4 : 1.1 }, dt) && at5(b, S) && this.came) this.state = 'ready'; }
    if (this.state === 'ready' && this.auto) this.state = 'run'; if (this.running) this.go(dt);
    if (this.idle > 12 && (this.state === 'ready' || this.wait > 7)) this.say('help'); this.show(dt);
  }
  go(dt) {
    const { M, N, end } = this.at_(); let go = false;
    if (end) { // the pass is over. The next one is begun by the player, from the fold
      if (!this.more()) { this.finish(1); return; } if (!this.ended) { this.ended = 1; this.fresh = this.fresh && this.p - (this.freshAt ?? -9) < 1.5 ? 1 : 0; } if (!this.fresh && this.wait > .8 && this.held('space')) this.fresh = 1; /* a press that came a little early counts, and so does a key that is simply kept down: it says hold space, and space is held */ if (this.auto || this.held('space') && (this.fresh || this.heart)) { if (this.still > .05 || this.auto || this.heart) { this.n++; this.back = { f: this.frame(), len: 1 + .09 * this.passes[this.n - 1] }; this.p = 1; this.ended = 0; this.freshAt = -9; this.tempo(this.wait); this.wait = 0; this.lent = 0; this.lastN = null; this.w.pass8?.(this); } this.still = (this.still || 0) + dt; } else { this.still = 0; this.wait += dt; }
    } else {
      const m = this.may(); if (m === 'go') { this.loose = 0; go = true; } else { this.loose += dt; go = m === 'loose' && this.loose < GAP && this.moving; if (!go) this.wait += dt; } this.why = go ? '' : m;
    }
    const want = go ? this.rate : 0; this.speed += (want - this.speed) * (1 - Math.exp(-(go ? 12 : 14) * dt)); if (this.speed < .02) this.speed = 0;
    if (go) { let p = this.p + dt / this.pace * this.speed; if (p >= M.b - 1e-4) { const last = !N; if (last || !this.ready_(N)) { p = M.b - (last ? 0 : 2e-4); this.wait += dt; this.speed = Math.min(this.speed, .3); } else { this.tempo(this.wait); this.wait = 0; this.lent = this.lent === 1 ? 2 : 0; p = Math.max(p, M.b); } } else if (this.p < M.b - .01) this.wait = 0; this.p = p; this.sing(); }
    if (this.wait > 2 && !this.auto) this.drawn[this.key_(end ? null : this.p > M.b - .01 ? N : M)] = 1; if (this.wait > 4 && !this.lent && !this.auto && !end) { this.lent = this.p > M.b - .01 ? 1 : 2; this.say('off3'); }
    if (this.auto && (this.hurry = (this.hurry || 0) + dt) > 3.5) { this.p = this.to; this.n = this.passes.length - 1; this.p = this.to; this.finish(1); }
  }
  tempo(late) { if (this.auto || this.heart) return; const to = late > .6 ? .85 : late > .12 ? .95 : 1.1; this.rate = clamp(this.rate + (to - this.rate) * .35, .85, 1.15); }
  sing() { const n = Math.floor(this.p + 1e-3); if (n === this.lastN || n >= this.to) return; this.lastN = n; note8(this.w, n, { soft: this.small ? .8 : 1, back: this.back && this.p < 1 + this.back.len }); this.total5 = (this.total5 || 0) + 1; }
  finish(v) {
    if (this.over) return; this.over = 'done'; const w = this.w; w.keys.left = w.keys.right = false; this.value = v == null ? null : (this.auto ? 1 : clamp(1 - this.faults / 14, .2, 1)) * (this.o.most ?? .7); const go = () => { this.done = w.t; this.o.finish(this.value); }; if (this.keeps) return w.after_(this.night ? 2.2 : 1.3, go); const stay = this.data.place ? .7 : 0; /* the end of the whole piece: it is seen for a moment */ w.after_(stay, () => { this.let8 = 1; }); afterRest(w, stay + .5, go);
  }

  // ---- what is seen of it ----
  frame() { const B = this.back, f = frame8(this.p); if (!B) return f; const k = (this.p - 1) / B.len; if (k >= 1) return this.p >= 6 ? f : frame8(1 + (this.p - 1 - B.len) * 5 / (5 - B.len)); return lerp(B.f, FIRST8, smooth(0, 1, k)); } /* down quickly, and then the first five in what is left of it */
  show(dt) {
    const w = this.w, b = w.b; if (this.state === 'place') return; const f = this.f = this.frame(), P = this.place; if (!this.data.place && !this.small) P.cheek = this.n ? null : CHEEKS7.Berit; /* it starts where the Holding stops: one cheek on the boards, and her head comes up out of that (cheek7, frames 3612 to 3666). In the passes after it the fold is only gone through */ if (!P.was8) { P.was8 = 1; const own = P.own; P.own = (w, q, g) => { this.sway(q, g); own?.(w, q, g); }; } this.breath = (this.breath || 0) + dt;
    b.clip5 = { f, place: P, own: this, loud: 0, join: this.data.place ? 1 : 0, stands: !!this.small && this.state === 'ready', rest: !!this.let8 }; if (b.clip5.stands) b.face = this.stand.face; if (this.let8 && this.sits && b.worn?.was) b.restSeat = lap8(w, b); this.ring?.dance(this, f, dt);
  }
  // held still, she breathes; a wrong key begins another move and lets go of it; and what comes next stirs when nobody has come for it
  sway(q, f) {
    const w = this.w, I = w.m.i, t = this.slip?.t; if (t != null && !this.small) { const k = Math.sin(clamp(t) * Math.PI) * .22, T = this.T ||= new Float32Array(q.length), R = this.R ||= new Float32Array(q.length), p = I.pelvis * 3; sample7(w, this.slip.f, T); const d = [0, 1, 2].map(c => q[p + c] - T[p + c]); for (let i = 0; i < q.length; i++) T[i] += d[i % 3]; w.passage.mix(q, T, k, R); q.set(R); } else if (t != null) { const k = Math.sin(clamp(t) * Math.PI) * 60; for (const n of ['Elbow', 'Wrist', 'Hand', 'Thumb', 'Index', 'Pinky']) q[I['r' + n] * 3 + 1] += k * (n === 'Elbow' ? .4 : 1); }
    const still = 1 - clamp(this.speed * 3), a = Math.sin(this.breath * 1.5) * 5 * still; for (const n of w.m.names) if (!/Hip|Knee|Ankle|Heel|Toe|pelvis/.test(n)) q[I[n] * 3 + 1] += n === 'spine' ? a * .4 : a;
    if (this.wait > 2 && this.running && !this.over) { const { N, M, end } = this.at_(), s = end ? null : this.p > M.b - .01 ? N : M, c = s?.keys.includes('left') ? 'l' : 'r', k = Math.max(0, Math.sin((this.wait - 2) * 2.2)) * 34; for (const n of ['Wrist', 'Hand', 'Thumb', 'Index', 'Pinky']) q[I[c + n] * 3 + 1] += k; } void f;
  }
  mark() { if (this.over || this.auto) return; this.auto = true; this.pace = .2; this.hurry = 0; }
  leave() { this.over = 'left'; this.done = this.w.t; this.o.finish(null); }
  kept() { return { over: !!this.over || !!this.auto, at: this.state !== 'place', n: this.n, p: Math.round(this.p * 100) / 100, wrongs: this.wrongs, drawn: this.drawn, faults: this.faults, value: this.auto ? this.o.most ?? .7 : this.value ?? null }; }
  // opened again: in the same pass and in the shape she was in, and she waits there for the key that comes next, which is drawn
  take({ over, at, n, p, wrongs, drawn, faults, value }) {
    const b = this.w.b, P = this.stand; if (!over) { Object.assign(this, { n: Math.min(n || 0, this.passes.length - 1), wrongs: wrongs || 0, drawn: drawn || {}, faults: faults || 0, always: wrongs > 1 ? 1 : 0 }); if (!at) return; b.place(P.x, P.z, P.face); b.face = P.face; b.clip5Cut = true; this.near = this.came = 1; this.ring?.settle(); this.state = 'ready'; if (this.n || p > 1.01) { this.state = 'run'; this.p = clamp(p || 1, 1, this.to); this.lastN = Math.floor(this.p); this.wait = 2.1; } return; }
    this.over = 'done'; this.w.after_(.4, () => { this.done = this.w.t; this.o.finish(value); });
  }
  view() {
    const w = this.w; if (this.state === 'place' && Math.abs(w.b.x - this.stand.x) > 1.5) return null; if (this.data.view) return this.data.view(w, this); const A = w.set.view8?.(w, this); if (A) return A; const S = this.stand; if (this.ring) return w.hold_([[S, 2.5, 2.9]], .5); return w.hold_([[S, 1.1, 1.3]], this.small ? .62 : .52);
  }

  // ---- what is said under the strip ----
  asks(s) { return !s ? `From the beginning. ${this.Hold} space.` : s.keys.length ? `${this.Hold} ${s.keys.map(k => NAME[k]).join(' and ')}.` : TUNE.pressMode ? 'Press any key to let go.' : 'Let go.'; }
  saying() {
    if (this.auto || this.over) return ''; if (this.state === 'place') return this.near ? '' : aimed(this.data.walkTo || 'Walk to the place on the floor.', this.w.where?.dir); if (this.heart) return this.state === 'ready' || this.why === 'loose' || this.at_().end ? `${this.Hold} space.` : ''; if (this.state === 'ready') return this.came ? `${this.Hold} space when you like.` : 'Wait for them.';
    const { M, N, end } = this.at_(), at = this.p > M.b - .01, s = end ? null : at ? N : M, shown = this.shows(s); if (this.bad && shown) return this.bad.text; if (end) return this.more() ? this.wait > 1.2 || this.n < this.top8 && !this.data.ring ? this.n < this.top8 ? `From the beginning, and one more. ${this.Hold} space.` : `From the beginning, and one less. ${this.Hold} space.` : '' : '';
    if (this.lent && !s.keys.includes('space')) return `${this.asks(s)} Or hold space, and your hands do it.`; if (this.why === 'let' && !at) return M.keys.length ? `Let go of ${this.down_().filter(k => !M.keys.includes(k)).map(k => NAME[k]).join(' and ')}.` : this.asks(M); if (at && s?.keys.length && s.keys.every(k => this.held(k))) return `Let go of ${this.down_().filter(k => !s.keys.includes(k)).map(k => NAME[k]).join(' and ')}.`; if (at || this.why) return shown ? this.asks(s) : ''; if (N && this.p > M.b - 1.1 && this.shows(N)) return N.keys.length ? `Now ${N.keys.map(k => NAME[k]).join(' and ')}.` : 'Now let go.'; return '';
  }
  shows(s) { if (this.always) return true; if (!s) return true; if (this.drawn[this.key_(s)]) return true; const K = this.data.keys ?? 9; return this.n < K && this.n <= this.top8 && s.five === this.passes[this.n]; }
  strip8() { return { say: this.saying(), on: this.state !== 'place' }; }
}

// ---- the strip: one short bar for each five of this pass, filling as it is danced. Only the newest has its keys on it. On the way down again one bar goes dark each time ----
const WIDE = 92, H = 40; let box = null, mine = false, cv = null, wide = '';
export function strip8(B, counting) {
  const V = document.getElementById('verdict'), S = B?.strip8 && (!B.over || B.over === 'done' && !B.done) ? B.strip8() : null; if (!S) { if (mine) { box.hidden = true; unbeside(); document.getElementById('how').style.marginTop = ''; V.textContent = ''; mine = false; } return; } mine = true;
  if (!box) { box = document.createElement('div'); box.id = 'line8'; box.setAttribute('aria-hidden', 'true'); box.style.cssText = 'margin:3px auto 4px;line-height:0;'; cv = document.createElement('canvas'); box.append(cv); document.getElementById('counts').after(box); }
  box.hidden = !counting || !S.on || !!B.heart || !!B.auto || !!B.data.bare; if (!box.hidden) draw(B); if (V.textContent !== S.say) V.textContent = S.say; document.getElementById('how').hidden = box.hidden && !S.say && (!B.passes || !!B.heart || B.data.bare || B.running || !document.getElementById('words').textContent.trim()); beside(B); document.getElementById('how').style.marginTop = B.place && !B.small && B.state !== 'place' && B.passes ? '16px' : '';
}
function draw(B) {
  const most = Math.max(...B.passes), have = B.passes[B.n], W = most * WIDE + 8, d = Math.min(2, devicePixelRatio || 1), key = W + '/' + d; if (wide !== key) { wide = key; cv.width = W * d; cv.height = H * d; cv.style.width = W + 'px'; cv.style.height = H + 'px'; } const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H); const { M, end } = B.at_(), ink = '#2a2320', red = '#8a1c18';
  for (let i = 1; i <= most; i++) {
    const x = 4 + (i - 1) * WIDE, w = WIDE - 7, dark = B.n > B.top8 && i > have, here = i <= have, k = clamp((B.p - 1 - (i - 1) * 5) / 5); if (!here && !dark) continue; g.globalAlpha = dark ? .5 : 1; g.beginPath(); g.roundRect(x, 6, w, 27, 7); g.fillStyle = dark ? '#3b2f26' : '#f2e8cc'; g.fill(); g.save(); g.clip(); if (here && k > 0) { g.fillStyle = 'rgba(74,59,42,.34)'; g.fillRect(x, 6, w * k, 27); }
    if (here) for (const s of STEPS8.filter(s => s.five === i)) { const a = x + (s.a - 1 - (i - 1) * 5) / 5 * w, b = x + (s.b - 1 - (i - 1) * 5) / 5 * w; if (s.a > (i - 1) * 5 + 1) { g.strokeStyle = 'rgba(59,47,38,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(a, 10); g.lineTo(a, 29); g.stroke(); } if (!B.shows(s)) continue; const now = s === M && !end, text = s.keys.length ? s.keys.map(q => NAME[q]).join('') : 'let go'; g.fillStyle = now ? red : ink; g.font = text.length > 2 ? "13px 'Special Elite', monospace" : "18px 'Special Elite', monospace"; g.textAlign = 'center'; g.fillText(text, (a + b) / 2, 25); } g.restore();
    g.beginPath(); g.roundRect(x, 6, w, 27, 7); g.strokeStyle = here && i === have ? ink : '#8d7a5c'; g.lineWidth = here && i === have ? 2.2 : 1.3; g.stroke(); g.globalAlpha = 1;
  }
}
