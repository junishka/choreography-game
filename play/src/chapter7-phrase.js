// Chapter seven's rounds: a relay. There is one rule: something is always held. The next key goes down, and then the last one comes up, as with a patient, or the wheel of the lock.
//   Phrase7   a round of the dance: some of the thirty pulses of chapter7-clip.js, with whoever is beside her or for the six she teaches. Wheel7 (chapter7-wheel.js) is the same round with a wheel in it and no dance
// Two rows. MAIN is the relay itself: its keys take over from one another and there must never be a gap. OVER are the arrows that lie on top of the long hold on space (6 to 14): under them space does the holding, and between them there may be a small gap.
// NEVER MORE THAN TWO KEYS ARE NEEDED AT ONCE, and never space with two arrows: some keyboards do not report that. With space held an arrow may be let go of half a pulse before the next goes down (the plan's way out, taken from the beginning), and nothing here asks whether a third key is down. The pairs that are down together: ← and →, → and ↑, ↑ and space, space and ↓, space and ←, space and →.
// How it goes: place (she walks there), ready (she stands there, at rest), lead (five, six, seven, eight, and on the last of it she goes into the first shape), run. At the end she comes to rest, and what is said next waits for that (rest.js). data.down: who stays down until the page lets them up. data.keeps: she stays in the last shape herself, because that is what they talk about (w.keep7). p is where she is, in pulses. Late costs a wait and never a restart. What can stand in her way:
//   first    the first key is not down on one: nothing has begun
//   gap      nothing is held: she stops where she is and the hold goes out of her (sink7). Either key takes it up again, the one she had or the next
//   late     the last key is still down and the next has not come. She stays, held, for as long as the player likes. Nobody says anything for a long time
//   stale    the next key has been down since before it was last let go of on the strip (space, at 16): it has to come up and go down again
//   over     space is down and the arrow over it is missing
// In the stay any other key is a twitch. Nothing stops for it.
import { TUNE } from './tuning.js';
import { beside, unbeside } from './beside.js';
import { aimed } from './whereto.js';
import { clamp, lerp, smooth } from './draw.js';
import { HELD3 as HELD, NAME3 as NAME, COUNT_IN } from './chapter3-phrase.js';
import { frame7, begins7, SUNG7, LEARN7, CHEEKS7, cheekOf7 } from './chapter7-clip.js';
import { step5, at5 } from './chapter5-move.js';
import { sound7 } from './chapter7-air.js';
import { START, afterRest } from './rest.js';

export const WIN = .5; /* how much of a pulse a key may be early or late: .3 s while it is learned, .2 s at the dance's own speed */
const ARROWS = ['left', 'right', 'up', 'down'], KEYS = [...ARROWS, 'space'];
// from the beginning of one pulse to the beginning of another
export const MAIN7 = [['left', 1, 2, 'leg'], ['right', 2, 5, 'run'], ['up', 5, 6, 'turn'], ['space', 6, 15, 'stop'], ['down', 15, 16, 'sit'], ['space', 16, 21, 'fold'], ['down', 21, 26, 'stay'], ['space', 26, 31, 'stay']].map(([key, a, b, word]) => ({ key, a, b, word }));
export const OVER7 = [['down', 7, 11, 'bow'], ['left', 11, 13, 'round'], ['right', 13, 14, 'step'], ['up', 14, 15, 'tall']].map(([key, a, b, word]) => ({ key, a, b, word }));
const STAY = 16.9; /* from here nothing moves */

export const PHRASES7 = {
  'holding-go': { pulses: [1, 5], pace: LEARN7, by: 1 },
  'holding-stop': { pulses: [4, 10], pace: LEARN7, by: 1, keeps: 1 },
  'holding-round': { pulses: [9, 15], pace: LEARN7, by: 1 },
  'holding-stay': { pulses: [14, 30], pace: LEARN7, by: 1, gates: 1 },
  holding: { pulses: [1, 30], pace: SUNG7, by: 1, down: 'Emeric' },
  'holding-six': { pulses: [1, 30], pace: SUNG7, six: 1, down: 'six' },
  'holding-again': { pulses: [1, 30], pace: SUNG7, six: 1 },
};
for (const k in PHRASES7) PHRASES7[k].cue = /six|again/.test(k) ? 'holding-certain' : 'learn-holding';

// A cue is used once the score says of it that it has the dance's own pulses. Until then the round is danced to water
const LONG = { 'learn-holding': [30], 'holding-certain': [30, 40, 45], 'holding-remade': [35], 'the-five': [5] };
export const fits7 = (w, cue) => { try { return !!cue && !!LONG[cue]?.includes(w.sound.score?.listCues?.()[cue]?.pulses); } catch { return false; } };

export class Phrase7 {
  constructor(w, id, data, o) {
    Object.assign(this, { w, id, data, o, state: 'place', told: {}, faults: {}, idle: 0, bad: null, auto: null, over: null, hang: null, speed: 0, sunk: 0, both: 0, itches: 0, virtual: {}, pressed: {}, loose: 0, tock: 0, last: null, lastN: null });
    Object.assign(this, { started: true, holding: false, seq: [], prints: [], pairs: [], changes: [], offs: 0, stage: 0, taught: 0, memory: .55, paint: 0 }); /* what the rest of the game asks of any round */
    [this.p0, this.end0] = data.pulses; this.p1 = this.end0 + 1; this.p = this.p0; this.pace = data.pace || LEARN7; this.heart = data.heart; this.frame = data.frame || frame7; this.ref = data.ref || 3248;
    const own = L => (L || []).filter(s => s.b > this.p0 && s.a < this.p1).map((s, i, A) => ({ ...s, a: Math.max(s.a, this.p0), b: Math.min(s.b, this.p1), since: A.slice(0, i).filter(q => q.key === s.key).at(-1)?.b }));
    this.main = own(data.main || MAIN7); this.upper = own(data.over || (data.main ? [] : OVER7)); for (const s of [...this.main, ...this.upper]) if (s.since == null) s.since = [...(data.main || MAIN7), ...(data.over || OVER7)].filter(q => q.key === s.key && q.b <= s.a).at(-1)?.b; this.shows = data.shows || []; /* what lies before or after it from the top, only to be seen on the strip */
    this.lead = this.p0 - 4; w.b.release(); this.lay(); this.cue = fits7(w, data.cue) ? data.cue : null; w.sound.memory(.55);
    if (data.from) { this.state = 'run'; this.came = 1; this.speed = .8; this.prev = data.from; } /* from: the key that is still down from what came before it. She is dancing already */
  }
  // where she dances, and where whoever is with her does
  lay() {
    const w = this.w, d = this.data, D = w.set.dance || { x: w.b.x, z: 2.4 }; this.place = { ...(d.place || { x: D.x, z: D.z, ref: this.ref, turn: 0, scale: 1 }), cheek: CHEEKS7.Berit }; this.startAt = this.stand = begins7(w, this.frame(this.p0), this.place);
    const P = w.people?.Emeric && !w.people.Emeric.gone ? w.people.Emeric : null; if (d.by && P) { P.path = null; const s = w.set.beside; this.by = { P, place: { x: this.place.x + s.x, z: this.place.z + s.z, ref: this.ref, turn: 0, scale: P.b.scale, cheek: cheekOf7(w, 'Emeric') } }; this.by.stand = begins7(w, this.frame(this.p0), this.by.place); }
    if (d.six) this.six = w.six7?.(this) || null;
  }
  // late: whoever goes a little after her stands a little longer, and comes to rest a little after her. other: it is one of the six, or whoever is beside her
  get rise() { return clamp(START / this.pace, 1, 2); } /* pulses */
  stands(late = 0) { return !this.data.from && !this.over && (this.state === 'ready' || this.state === 'lead' && this.p - late < this.p0 - this.rise); }
  rests(late = 0, other) { return this.let7 != null && this.let7 / this.pace >= late && !(other && this.data.down); }
  worn(late = 0, other = 0) { return { own: this, stands: this.stands(late), into: this.data.from ? START : this.rise * this.pace, rest: this.rests(late, other) }; }
  now() { return null; } down() {} up() {} floor() {}
  owns() { return this.state !== 'place'; }
  get running() { return this.state === 'run'; }
  held(k) { return TUNE.pressMode ? !!this.virtual[k] : !!HELD[k]; }
  any() { return KEYS.some(k => this.held(k)); }
  get Hold() { return TUNE.pressMode ? 'Press' : 'Hold'; }

  // ---- the hands ----
  at_(p = this.p) { const i = this.main.findIndex(s => p < s.b); const k = i < 0 ? this.main.length - 1 : i; return { M: this.main[k], N: this.main[k + 1] || this.data.next, L: this.main[k - 1] || (this.prev && this.p < this.main[0].b ? { key: this.prev, a: -9, b: this.main[0].a } : null) }; }
  arrow(p = this.p) { const i = this.upper.findIndex(s => p >= s.a && p < s.b); return { U: this.upper[i], V: this.upper.find(s => s.a > p), B: i > 0 ? this.upper[i - 1] : null }; }
  fresh(s) { return s.since == null || (this.pressed[s.key] ?? -99) >= s.since - WIN - .01; } /* has it gone down since the strip last let it go? */
  layered(M) { return this.upper.some(u => u.a >= M.a && u.b <= M.b); } /* the long hold, with arrows over it: only in its last pulse can what comes after it take its place */
  holds(M, N, L, p = this.p) { return this.held(M.key) && (this.fresh(M) || p < M.a + 1) || L && this.held(L.key) && p < M.a + (M.hit ? 1 : WIN + .3) || N && this.held(N.key) && this.fresh(N) && (!this.layered(M) || p > N.a - 1); }
  hits() { for (const s of [...this.main, ...this.upper]) if (!s.hit && this.p >= s.a - WIN && this.p < s.b + 1 && this.held(s.key) && this.fresh(s)) { s.hit = 1; this.bad = null; if (this.running && this.main.indexOf(s) > 0) this.passed?.(s); } }
  key(k, on) {
    if (this.over || this.auto) return; if (on) this.idle = 0;
    if (this.state === 'ready' && on && (k === 'left' || k === 'right')) { this.state = 'place'; this.w.b.clip5 = null; this.last_ = null; this.w.keys[k] = true; return; } /* walking off is always allowed */
    if (this.state === 'ready' && on && k === 'space' && this.came) { if (!TUNE.pressMode) this.pressed.space = this.p0; else if (this.heart || this.main[0].key === 'space') this.virtual.space = true; this.begin(); return; }
    if (this.state !== 'run' && this.state !== 'lead') return; const V = this.virtual;
    if (TUNE.pressMode) { if (!on) return; if (this.heart) { if (k === 'space') V.space = !V.space; return; } V[k] = true; } if (this.heart || !on) return; this.pressed[k] = Math.max(this.p, this.state === 'lead' ? this.p0 - 1 : this.p); this.hits();
    if (this.running) { const { M, N, L } = this.at_(), { U, V: Q, B } = this.arrow(), p = this.p, wanted = [M, U, B, L].some(s => s?.key === k) || N?.key === k && p > N.a - 1.5 || Q?.key === k && p > Q.a - 1.5; if (!wanted) { if (TUNE.pressMode) V[k] = false; if (p >= STAY && !this.data.main) this.itch(k); else if (N?.key !== k) { this.faults['wrong' + Math.floor(p)] = .5; this.bad = { t: 1.6, text: `Not ${NAME[k]}. ${this.next()}` }; } } }
  }
  itch(k) { this.itches++; this.faults['itch' + this.itches] = .5; this.twitch = { t: 0, side: k === 'left' || k === 'up' ? 'l' : 'r' }; sound7(this.w, 'cloth', { soft: .7 }); this.bad = { t: 1.4, text: 'Nothing moves. Touch no other key.' }; this.say(this.itches > 1 ? 'off2' : 'off1'); }
  next() { const { M, N } = this.at_(); return !this.held(M.key) ? `${this.Hold} ${NAME[M.key]}.` : N && N.a - this.p < 1.5 ? `${NAME[N.key]} is next.` : `Keep ${NAME[M.key]}.`; }

  begin() { this.state = 'lead'; this.p = this.lead; this.speed = 0; this.idle = 0; this.lastN = null; }

  // what stands in her way at p, if anything does
  asked(p) {
    if (this.auto) return null; if (this.heart) return this.held('space') ? null : { what: 'let', n: 0 }; if (this.state === 'lead') return null; const { M, N, L } = this.at_(p), here = this.held(M.key) && this.fresh(M), old = L && this.held(L.key);
    if (!M.hit) { if (!L) return { what: 'first', n: M.a }; if (p < M.a + WIN && old) return null; if (this.held(M.key) && !this.fresh(M)) return { what: 'stale', n: M.a, key: M.key, was: L.key }; return p < M.a + WIN && this.loose < .07 ? null : { what: old ? 'late' : 'gap', n: M.a, key: M.key, was: L.key }; }
    if (!here && !(p < M.a + 1 && old)) { if (!this.holds(M, N, L, p) && this.loose >= .07) return { what: 'gap', n: Math.floor(p), key: M.key, or: N && (!this.layered(M) || p > N.a - 1) ? N.key : null }; }
    const { U, B } = this.arrow(p); if (U && !U.hit && p >= U.a + WIN) return { what: 'over', n: U.a, key: U.key, was: B?.key }; if (U && U.hit && p < U.b - WIN && !this.held(U.key) && !(B && p < U.a + 1 && this.held(B.key))) { if (this.gone > .16) return { what: 'over', n: U.a, key: U.key, again: 1 }; } return null;
  }

  // ---- everybody is where they have to be, and until then nothing begins ----
  here(dt) {
    if (this.came) return true; const w = this.w; let ok = true; if (this.by) { const P = this.by.P, S = this.by.stand; if (!(at5(P.b, S) || P.b.clip5?.place === this.by.place)) { ok = false; if (!w.walks5?.Emeric && !w.risen7?.(P)) w.goes5('Emeric', { ...S, v: 1.2 }); } }
    if (this.six && !this.six.there(dt)) ok = false; if (ok) this.came = 1; this.waits = (this.waits || 0) + dt; if (this.waits > 16) this.came = 1; return !!this.came;
  }
  say(k) { if (k && !this.told[k]) { this.told[k] = 1; this.w.remark(this.id, k); } }

  music() { const s = this.w.sound; if (this.cue && !this.cued) { this.cued = 1; s.cue(this.cue, { from: this.p0 - 1, now: true, rate: SUNG7 / this.pace }); } }
  beat() { if (!this.cue || !this.w.sound.playing(this.cue)) return 0; const c = this.w.sound.counts(); if (c == null) return 0; const d = c * 2 - (this.p - this.p0); return d - Math.round(d); } /* how far the music's pulse is from hers. A wait moves her by whole pulses against it */
  drops(dt) { // water, on every pulse. When she waits it goes round on that pulse
    const n = Math.floor(this.p + 1e-6), first = (((n - 1) % 5) + 5) % 5 === 0, soft = this.id === 'holding-stay' ? .7 : 1; if (n !== this.lastN) { this.lastN = n; this.tock = 0; if (!this.cue) sound7(this.w, 'drop', { first, soft }); } else if (this.hang) { this.tock += dt; if (this.tock > this.pace) { this.tock -= this.pace; if (!this.cue) sound7(this.w, 'drop', { first, soft: soft * (this.hang.what === 'gap' ? .35 : .8) }); } }
  }

  update(dt) {
    const w = this.w, b = w.b; this.idle += dt; if (this.bad && (this.bad.t -= dt) <= 0) this.bad = null; if (this.twitch && (this.twitch.t += dt) > .7) this.twitch = null; if (this.let7 != null) this.let7 += dt; if (this.over) { this.hang = null; this.show(dt); return; }
    const here = this.here(dt);
    if (this.state === 'place') {
      const S = this.stand, dx = S.x - b.x, dir = w.keys.left || w.keys.right; this.near = Math.abs(dx) < .6; if (b.up7) this.last_ = null; else if (!this.auto && (!this.near || dir)) this.last_ = null;
      else if (step5(w, b, this.last_ ||= { ...S, v: this.auto && !this.near ? 1.4 : 1.1 }, dt) && at5(b, S)) this.state = 'ready'; /* the last half metre on her own feet, and round to the way it begins */
    }
    if (this.state === 'ready' && this.auto && here) this.begin();
    if (this.state === 'lead' || this.running) this.go(dt);
    if ((this.idle > 14 && this.state === 'ready' || this.hang?.t > 6 && this.hang.what !== 'let') && !this.told.help) this.say('help');
    const done = clamp((this.p - this.p0) / (this.p1 - this.p0)); this.memory += ((this.hang?.what === 'gap' ? .8 : .5 * (1 - done)) - this.memory) * (1 - Math.exp(-3 * dt)); if (this.cue) w.sound.memory(this.memory); this.show(dt);
  }

  go(dt) {
    this.hits(); { const { M, N, L } = this.at_(), any = this.holds(M, N, L); this.loose = any ? 0 : this.loose + dt; const { U, B } = this.arrow(); this.gone = !U || this.held(U.key) || B && this.held(B.key) ? 0 : (this.gone || 0) + dt; this.both = !!L && this.held(M.key) && this.held(L.key) || !!N && this.held(M.key) && this.held(N.key) && this.p > N.a - WIN || !!U && !!B && this.held(U.key) && this.held(B.key) ? 1 : 0; }
    const H = this.asked(this.p);
    if (H) {
      if (!this.hang || this.hang.what !== H.what || this.hang.n !== H.n) { this.hang = { ...H, t: 0, stop: this.p + (H.what === 'first' ? 0 : .22) }; if (!/first|let/.test(H.what)) { if (H.what !== 'late') this.faults[H.what + H.n] = 1; if (H.what === 'gap' && this.id !== 'holding-stay') this.say(this.id === 'holding-go' && H.n >= 4 ? 'off2' : this.told.off1 ? 'off2' : 'off1'); } } else Object.assign(this.hang, H);
      const h = this.hang; h.t += dt; if (h.t > 3.5 && /late|over|stale/.test(h.what)) { this.say(h.what === 'over' ? 'off2' : 'off3'); this.faults[h.what + h.n] = 1; } this.speed *= Math.exp(-(H.what === 'gap' ? 14 : 9) * dt); if (this.speed < .02) this.speed = 0; /* she comes to rest and doesn't stop dead */
    } else {
      const { M, N, L } = this.at_(), { U, B } = this.arrow(), heavy = L && this.running && this.p > M.a + 1 && this.held(L.key) && L.key !== M.key && !(N?.key === L.key && this.fresh(N)) && !this.upper.some(u => u.key === L.key && this.p < u.b + 1 && this.p > u.a - 1) || B && U && this.p > U.a + 1 && this.held(B.key); if (heavy && !this.heart && !this.auto) this.faults['old' + (U || M).a] = .5; this.heavy = heavy;
      this.hang = null; const want = heavy ? .84 : 1; this.speed += (want - this.speed) * (1 - Math.exp(-(this.speed < want ? 11 : 5) * dt));
    }
    this.sunk += ((this.hang?.what === 'gap' ? 1 : 0) - this.sunk) * (1 - Math.exp(-(this.hang ? 4 : 7) * dt));
    const d = this.hang ? 0 : clamp(this.beat(), -.35 * dt / this.pace, .35 * dt / this.pace); let p = this.p + dt / this.pace * (this.state === 'lead' ? 1 : this.speed) + d; if (this.hang) p = Math.min(p, Math.max(this.p, this.hang.stop));
    if (this.state === 'lead' && p >= this.p0) { p = this.p0; this.p = p; this.state = 'run'; this.speed = .6; this.hits(); this.music(); }
    if (TUNE.pressMode && this.running && !this.heart) for (const s of [...this.main, ...this.upper]) if (this.p < s.b + .3 && p >= s.b + .3 && !(this.at_(p).M.key === s.key || this.arrow(p).U?.key === s.key)) this.virtual[s.key] = false; /* pressed once, a key lasts until the next has taken over */
    this.p = p; this.drops(dt); if (this.running && this.p >= this.p1 - .02) this.finish(1);
  }

  finish(v) {
    if (this.over) return; this.p = this.p1; this.over = 'done'; const w = this.w; w.keys.left = w.keys.right = false; const all = this.main.length + this.upper.length, wrong = Object.values(this.faults).reduce((a, b) => a + b, 0);
    this.value = v == null ? null : (this.auto ? 1 : clamp(1 - wrong / (all + 2), .1, 1)) * (this.o.most ?? .7); if (this.cue) w.after_(2.4, () => { if (w.sound.playing(this.cue)) w.sound.cue('off'); });
    if (this.data.down) w.down7 = { who: this.data.down, by: this }; const go = () => { this.done = w.t; this.o.finish(this.value); }; if (this.data.keeps) { w.keep7 = { by: this, who: [w.b, this.by?.P.b] }; return w.after_(.6, go); } this.let7 = this.heart ? -.8 : 0; /* watched, and seen from near: she is folded up for a moment before she lets go of it */ afterRest(w, this.heart ? 1 : .5, go);
  }

  // ---- what is seen of it ----
  show(dt) {
    const w = this.w, b = w.b, on = this.running && !this.over, loud = on && !this.hang ? .45 : 0; if (this.over) this.sunk *= Math.exp(-6 * dt); if (this.state === 'place') return; const p = Math.max(this.p, this.p0); b.clip5 = { f: this.frame(p), place: this.place, loud, join: this.data.from ? 1 : 0, ...this.worn() }; if (b.clip5.stands) b.face = this.stand.face; b.sunk7 = this.sunk; b.twitch7 = this.twitch; b.five7 = on && p > 21 ? 1 : 0;
    const q = this.by; if (q && this.came) { const ahead = on && !this.hang ? .12 * smooth(this.p0, this.p0 + .6, p) * (1 - smooth(this.p1 - .5, this.p1, p)) : 0, c = q.p = Math.max(q.p || 0, p + ahead); q.P.b.clip5 = { f: this.frame(Math.min(c, this.p1)), place: q.place, loud: loud * .4, ...this.worn(0, 1) }; if (q.P.b.clip5.stands) q.P.b.face = q.stand.face; } /* a hair before her, so that he can be followed */
    this.six?.dance(this, p, dt);
  }

  mark() { if (this.over || this.auto) return; this.auto = true; this.hang = null; this.pace = Math.min(this.pace, SUNG7); if (this.state === 'ready' && this.came) this.begin(); }
  leave() { this.over = 'left'; this.done = this.w.t; this.o.finish(null); }
  kept() { return { over: !!this.over || !!this.auto, value: this.auto ? this.o.most ?? .7 : this.value ?? null }; }
  take({ over, value }) { if (!over) return; this.over = 'done'; if (this.data.down) this.w.down7 = null; this.w.after_(.4, () => { this.done = this.w.t; this.o.finish(value); }); }
  view() {
    const w = this.w; if (this.state === 'place' && Math.abs(w.b.x - this.stand.x) > 1.5) return null; /* still walking to the cross: the picture goes with her */
    if (this.heart) { const k = smooth(17, 23, this.p); return w.hold_([[w.b, lerp(1.05, .55, k), lerp(1.05, .75, k)]], lerp(.52, .72, k)); } /* at the end the picture comes in to her folded back, and stays there */
    const S = this.stand, to = begins7(w, this.frame(this.p1), this.place), x0 = Math.min(S.x, to.x), x1 = Math.max(S.x, to.x); if (this.data.from) return w.hold_([[w.b, 1.35, 1.35]], .46); if (this.six) return w.hold_([[w.b, 2.0, 2.3]], .54); /* it goes with her, as chapter five's six do: from far enough off for all of the way there is no floor left under them for the strip */
    return w.hold_([[{ x: x0, z: S.z }, this.p0 < 3 ? 1.25 : 1.05, 0], [{ x: x1 + (this.by ? w.set.beside.x + .2 : 0), z: S.z }, 0, 1.15]], .5); /* all of the way they go, and the picture stands still */
  }

  // ---- what is said under the strip: one short thing at a time ----
  saying() {
    if (this.auto) return ''; if (this.over) return this.heart || this.p1 < 30 || this.data.next ? '' : 'Let go when you like.'; const Hold = this.Hold, H = this.hang, p = this.p, press = TUNE.pressMode, N_ = k => NAME[k], then = (k, u) => press ? '.' : `, and then let go of ${N_(k)}${u ? ` and ${N_(u)}` : ''}.`;
    if (this.state === 'place') return this.near ? '' : aimed(this.data.walkTo || 'Walk to the cross on the floor.', this.w.where?.dir);
    if (this.heart) { if (this.state === 'ready') return ''; return H ? `${Hold} space to go on.` : ''; }
    const A = this.main[0], A2 = this.upper.find(s => s.a <= this.p0); if (this.state === 'ready') return !this.came ? this.data.wait || (this.by ? 'Wait for Emeric.' : 'Wait for them.') : A.key === 'space' && !press ? 'Hold space to begin.' : 'Press space to begin.';
    if (this.state === 'lead') { const n = clamp(Math.floor(p - this.lead), 0, 3), both = A2 ? ` and ${N_(A2.key)}` : '', at1 = ['', 'one', 'two', 'three', 'four', 'five'][((this.p0 - 1) % 5) + 1]; return `${COUNT_IN[n + 1]} ${this.held(A.key) ? A2 && !this.held(A2.key) ? `${Hold} ${N_(A2.key)} too.` : '' : `${Hold} ${N_(A.key)}${both} on ${at1}.`}`.trim(); }
    const { M, N, L } = this.at_(), { U, V, B } = this.arrow();
    if (H) { const U0 = H.what === 'late' && this.upper.find(u => Math.abs(u.b - H.n) < .01 && this.held(u.key)); switch (H.what) {
      case 'first': return `${Hold} ${N_(M.key)}.`; case 'gap': return H.or ? `${Hold} ${N_(H.key)} again, or go on with ${N_(H.or)}.` : `${Hold} ${N_(H.key)}${H.was ? '' : ' again'}.`; case 'late': return `${Hold} ${N_(H.key)}${then(H.was, U0?.key)}`; case 'stale': return `Let go of ${N_(H.key)}, and hold it again.`; case 'over': return `Keep space, and hold ${N_(H.key)}${H.again ? ' again' : ''}.`;
    } }
    if (N && p > N.a - 1.35 && !(this.held(N.key) && this.fresh(N))) return `Now ${N_(N.key)}${then(M.key, U && Math.abs(U.b - N.a) < .01 && this.held(U.key) ? U.key : null)}`; if (V && p > V.a - 1.2 && !this.held(V.key)) return `Keep space. Now ${N_(V.key)}.`; if (this.bad) return this.bad.text;
    if (L && !press && p > M.a + .3 && this.held(M.key) && this.held(L.key) && L.key !== U?.key && !(N && L.key === N.key && p > N.a - 1.35)) return `Let go of ${N_(L.key)}.`; if (B && U && !press && p > U.a + .3 && this.held(U.key) && this.held(B.key)) return `Let go of ${N_(B.key)}.`; if (p >= STAY && !this.data.main) return 'Stay.'; return `Keep ${N_(M.key)}${U ? ` and ${N_(U.key)}` : ''}.`;
  }
  strip7() { return { say: this.saying(), p: this.p, B: this, on: this.state === 'lead' || this.running }; }
}

// ---- the strip, on the slip under her feet: bars that overlap like roof tiles. The arrows above, space below. What has been held on the left, fifteen pulses to come on the right ----
const STEP = 35, PAST = 2.6, AHEAD = 15.4;
let box = null, mine = false, cv = null, wide = 0;
export function strip7(B, counting) {
  const V = document.getElementById('verdict'), S = B?.strip7 && (!B.over || B.over === 'done' && !B.done) ? B.strip7() : null;
  if (!S) { if (mine) { box.hidden = true; unbeside(); V.textContent = ''; mine = false; } return; } mine = true;
  if (!box) { box = document.createElement('div'); box.id = 'line7'; box.setAttribute('aria-hidden', 'true'); box.style.cssText = 'margin:2px auto 4px;line-height:0;'; cv = document.createElement('canvas'); box.append(cv); document.getElementById('counts').after(box); }
  box.hidden = !counting || !(S.on || B.state === 'ready' || B.over) || !!B.auto && !!B.over; if (!box.hidden) draw(S); if (V.textContent !== S.say) V.textContent = S.say; document.getElementById('how').hidden = box.hidden && !S.say && !document.getElementById('words').textContent; under(B);
}
// Folded over on the floor she reaches a good way in front of where she stands, and the strip goes under all of her: it is told that the floor is lower by that much. It only ever goes down in a round
const REACH = { lToe: .06, rToe: .06, lHand: .06, rHand: .06, head: .1, lKnee: .1, rKnee: .1 };
function under(B) {
  const w = B.w, b = w.b, g = b.gy, V = w.view(), A = w.at(b.z), u = A.S * w.zoom, y0 = w.toScreen(V, A.x(b.x), A.y(g || 0, b.z))[1]; if (B.running || B.state === 'run') { let y = y0; for (const n in REACH) { const j = b.joint(n), Z = w.at(j[2]); y = Math.max(y, w.toScreen(V, Z.x(j[0]), Z.y(j[1] - REACH[n], j[2]))[1]); } B.low7 = Math.max(B.low7 || 0, (y - y0) / u - .13); }
  b.gy = (g || 0) - (B.low7 || 0); try { beside(B); } finally { b.gy = g; }
}
function draw({ p, B }) {
  const rows = B.main.some(s => s.key === 'space'), hasWords = B.main.some(s => s.word) || B.upper.some(s => s.word), H = B.heart ? 52 : rows ? 114 : hasWords ? 82 : 62;
  const room = document.getElementById('stage').clientWidth - 60, full = PAST + AHEAD, W = Math.min(STEP * full, room), step = W / full, d = Math.min(2, devicePixelRatio || 1); if (wide !== W + '/' + H + '/' + d) { wide = W + '/' + H + '/' + d; cv.width = W * d; cv.height = H * d; cv.style.width = W + 'px'; cv.style.height = H + 'px'; } /* in a narrow window it is drawn smaller, and as much is seen of what is to come */
  const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H); const here = B.state === 'ready' ? B.lead : p, X = q => (q - here + PAST) * step, ink = '#2a2320', red = '#8a1c18', pale = '#85755f', a = here - PAST, z = here + AHEAD, lit = Math.floor(here + 1e-6), ROW = k => k === 'space' ? 59 : 27, T = 25;
  g.textAlign = 'center'; const N = B.data.numbers, p1 = B.data.next ? z : B.p1, q0 = B.data.from ? B.p0 : B.lead; for (let q = Math.ceil(Math.max(a - 1, q0)); q < Math.min(z, p1); q++) { const n = (((q - 1) % 5) + 5) % 5 + 1, own = q >= B.p0; if (N && !N(q)) continue; g.globalAlpha = q < here - .5 ? .4 : 1; g.fillStyle = q === lit ? red : own && n === 1 ? ink : pale; g.font = `${q === lit ? 23 : own && n === 1 ? 20 : 17}px 'Covered By Your Grace'`; g.fillText(N ? N(q) : own ? n : q - B.lead + 5, X(q + .5), 17); } g.globalAlpha = 1;
  if (B.heart) { g.fillStyle = B.hang ? red : ink; g.beginPath(); g.arc(X(here), 34, 6, 0, 7); g.fill(); mask(); return; }
  if (B.both) { g.fillStyle = 'rgba(226,170,64,.42)'; g.fillRect(X(here) - step * .55, 22, step * 1.1, rows ? 66 : 34); }
  const all = [...B.shows, ...B.main.map(s => ({ ...s, me: s, main: 1 })), ...B.upper.map(s => ({ ...s, me: s }))].filter(s => s.b + WIN > a && s.a < z).sort((s, t) => s.a - t.a), { M, N: Nx } = B.at_(), { U, V } = B.arrow(), after = s => all.find(t => t !== s && Math.abs(t.a - s.b) < .01 && (!!t.main === !!s.main || !t.me || !s.me));
  for (const s of all) {
    const y = ROW(s.key), now = s.me && (s.me === M || s.me === U) && B.state === 'run', held = (now || s.me && s.a <= B.p0 && B.state === 'lead') && B.held(s.key), was = here >= s.b, nx = s.me && (s.me === Nx || s.me === V) || s.me && B.state !== 'run' && s.a <= B.p0, due = now && !s.me.hit && here > s.a, last = s.b >= B.p1 - .01 && !B.data.next && s.me, swell = nx ? smooth(s.a - 1.1, s.a, here) * 3 : 0, on = after(s), x0 = X(s.a) + 1.5, x1 = last ? W + 30 : X(s.b + (on && ROW(on.key) !== y ? WIN : 0)) - 1.5; g.globalAlpha = was ? .36 : 1;
    g.beginPath(); g.roundRect(x0 - swell, y - swell, x1 - x0 + swell * (last ? 1 : 2), T + swell * 2, 7); g.fillStyle = held ? '#4a3b2a' : due || now && B.hang ? red : '#f2e8cc'; if (last && !held) { const G = g.createLinearGradient(X(s.b) - 60, 0, X(s.b) + 60, 0); G.addColorStop(0, due ? red : '#f2e8cc'); G.addColorStop(1, 'rgba(242,232,204,0)'); g.fillStyle = G; } g.fill(); g.strokeStyle = nx || held ? ink : now ? red : '#8d7a5c'; g.lineWidth = nx ? 2.4 : 1.5; g.stroke();
    g.save(); g.clip(); const bw = x1 - x0, kx = clamp(x0 + Math.min(step * .5, bw / 2), 12, Math.max(12, Math.min(W, x1) - 14)); g.fillStyle = held || due || now && B.hang ? '#fff7e4' : ink; const long = s.key === 'space' && x1 - kx > 60, sz = s.key === 'space' ? Math.min(13, Math.max(9.5, (bw - 4) * .28)) : 19; g.font = `${sz}px 'Special Elite', monospace`; const left = long || s.key === 'space' && s.b - s.a > 1.5, tx = left ? Math.max(x0 + 9, 26) : kx; g.textAlign = left ? 'left' : 'center'; if (!(was && s.key === 'space' && x1 - tx < 44)) g.fillText(NAME[s.key], tx, y + (s.key === 'space' ? 17 : 20)); g.restore(); g.globalAlpha = 1;
  }
  /* Where two keys are down together a bar on another row simply runs on under the next one for as long as the new key may be late; in the same row the bars meet and the words say it. There was a brown tab here: the developer found it confusing */
  g.font = "italic 15px 'IM Fell DW Pica', serif"; g.textAlign = 'left'; const wy = rows ? 102 : 70, said = all.filter(s => s.word && s.a > a - 2 && X(s.b) > 26).map(s => { const ww = g.measureText(s.word).width, x = X(s.a) + 4; return [s, x >= 24 ? x : X(s.b) - 4 >= 24 + ww ? 24 : -99, ww]; }).filter(([, x]) => x >= 24); for (const [i, [s, x, ww]] of said.entries()) { if (said[i + 1] && said[i + 1][1] < x + ww + 3) continue; g.globalAlpha = here >= s.b ? .4 : 1; g.fillStyle = ink; g.fillText(s.word, x, wy); } g.globalAlpha = 1;
  g.strokeStyle = B.hang ? red : ink; g.lineWidth = B.hang ? 3 : 2.2; g.beginPath(); g.moveTo(X(here), 21); g.lineTo(X(here), rows ? 87 : 55); g.stroke(); g.fillStyle = B.hang ? red : ink; g.beginPath(); g.moveTo(X(here) - 5, 18); g.lineTo(X(here) + 5, 18); g.lineTo(X(here), 25); g.fill(); mask();
}
function mask() { box.style.maskImage = `linear-gradient(90deg, transparent, #000 26px, #000 calc(100% - 34px), transparent)`; }
