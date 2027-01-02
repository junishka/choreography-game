// Chapter six's rounds. Something arrives, and the player answers it. SPACE IS A FOOT ON THE FLOOR: down, it stays; up, it is in the air. THE ARROW IS WHERE THE WIND TAKES HER, and Up is coming up again.
//   place     she walks to the cross. ready: she stands there, at rest. lead: five, six, seven, eight, and on the last of it she goes into the first shape (stands(), rest.js). run: she dances. At the end she comes to rest (rests()), and what is said next waits for that
//   data.keeps   the page says that the hand may come down: it stays up till then (w.hand6, chapter6.js)
//   p         where she is, in pulses. It goes on by itself while what is asked for is being done, and otherwise it stands still (hang). Late costs a wait and never a restart
//   gust      the wind that is on its way or here: { n, t }, t in pulses, 0 when it gets to her. From -2 it is heard and seen
//     answered   its arrow is pressed between half a pulse before it and a whole pulse after it, with a foot on the floor: she is taken
//     early      before that: she leans a little and comes back, and nothing is counted. The key has to be let go of and pressed again
//     missed     a pulse after it, it has gone by. Only her hair moves, and two pulses later there is another, as often as needed
//   what else may be late, each by half a pulse and nobody sees it: arrow (a key that is held), lift and set (the feet), foot (space let go of where it should stay: she wobbles), hand (the last one, taken down before Hedda has said so: it sinks to the shoulder, and her time goes on when it is up again)
// The strip: the next arrow large, with its word, and a line of what comes. In the first three rounds the place where the wind arrives is a leaning mark that rolls towards her. After that it isn't on the strip, and the strip says so in words. Drawn by strip6(), from main.js through chapter6.js
// data.next: { key, word }, when something comes straight after it and nobody is there to say that it's over (chapter seven's run from the top). The last hand is then kept up for four pulses, comes down in the last two with the foot still on the floor, and the next key may go down before space is let go of: never three keys at once
//   Tape6 (at the end) is the first round: four steps over tape, space alone, and no time to be kept
import { TUNE } from './tuning.js';
import { beside, unbeside } from './beside.js';
import { aimed } from './whereto.js';
import { clamp, smooth } from './draw.js';
import { HELD3 as HELD, NAME3 as NAME, COUNT_IN } from './chapter3-phrase.js';
import { begins5 } from './chapter5-clip.js';
import { step5, at5 } from './chapter5-move.js';
import { frame6, place6, bend6, sink6, lands6, lets6, SUNG6, LEARN6, PULSES6 } from './chapter6-clip.js';
import { START, afterRest } from './rest.js';
import { windOf, tap6 } from './chapter6-air.js';

const HALF = .5, ARROWS = ['left', 'right', 'up', 'down'], SWAY = { left: [-.2, 0], right: [.2, 0], up: [0, -.12], down: [0, .2] };
// from the beginning of one pulse to the beginning of another. wind: it begins when the wind gets to her. up: the foot is in the air for its first `up` pulses
export const MOVES = [
  { a: 1, b: 3, key: 'left', word: 'over', wind: 1 }, { a: 3, b: 5, key: 'up', word: 'round', up: 2 }, { a: 5, b: 7, key: 'right', word: 'over', wind: 1 }, { a: 7, b: 9, key: 'up', word: 'up' },
  { a: 9, b: 11, key: 'down', word: 'both hands', wind: 1 }, { a: 11, b: 13, key: 'up', word: 'out long' }, { a: 13, b: 16, word: 'wait' }, { a: 16, b: 19, key: 'right', word: 'slow', wind: 1 }, { a: 19, b: 21, key: 'up', word: 'tall' }, { a: 21, b: 23, word: 'wait' },
  { a: 23, b: 25, word: 'foot', up: 1 }, { a: 25, b: 27, word: 'foot', up: 1 }, { a: 27, b: 28, key: 'down', word: 'down', wind: 1 }, { a: 28, b: 30, key: 'up', word: 'up' }, { a: 30, b: 36, key: 'up', word: 'hold it', last: 1 },
];
const cue = 'learn-reeds';
export const PHRASES6 = {
  'reeds-one': { pulses: [1, 8], pace: LEARN6, by: 1, still: 1, marks: 1, cue, off: { early: 'off1', missed: 'off2', again: 'off3' } },
  'reeds-two': { pulses: [5, 22], pace: LEARN6, by: 1, still: 1, marks: 1, cue, off: { early: 'off1', foot: 'off2', missed: 'off3', arrow: 'off3', lift: 'off3' } },
  'reeds-three': { pulses: [19, 35], more: 4, keeps: 1, pace: LEARN6, by: 1, still: 1, marks: 1, cue, off: { lift: 'off1', set: 'off1', foot: 'off1', hand: 'off2', again: 'off3', missed: 'help', early: 'help' } },
  reeds: { pulses: [1, 35], pace: SUNG6, by: 1, still: 1, cue, off: { early: 'off1', foot: 'off2', arrow: 'off2', missed: 'off3' } },
  'reeds-six': { pulses: [1, 35], more: 4, keeps: 1, pace: SUNG6, six: 1, cue: 'reeds-certain', off: { early: 'off1', missed: 'off2', foot: 'off3', arrow: 'off3', lift: 'off3' } },
  'reeds-again': { pulses: [1, 35], pace: SUNG6, six: 1, cue: 'reeds-certain', off: { early: 'off1', again: 'off2', missed: 'off3', foot: 'off3', arrow: 'off3' } },
};
// The score still has Reeds in four elevens. A cue is used once it says of itself `pulses: 35`; until then the round is danced to the wind and two fingertips
export const fits6 = (w, id, of = [PULSES6]) => { try { return !!id && of.includes(w.sound.score?.listCues?.()[id]?.pulses); } catch { return false; } };

export class Phrase6 {
  constructor(w, id, data, o) {
    Object.assign(this, { w, id, data, o, state: 'place', told: {}, hung: {}, done_: {}, lifted: {}, wrongs: 0, idle: 0, bad: null, auto: null, over: null, hang: null, speed: 0, virtual: {}, sway: null, sink: 0, hair: 0, gust: null, fresh: null, tick: 0, asks6: 1 });
    Object.assign(this, { started: true, holding: false, seq: [], prints: [], pairs: [], changes: [], offs: 0, stage: 0, taught: 0, memory: .55, paint: 0 }); /* what the rest of the game asks of any round */
    [this.p0, this.last] = data.pulses; this.more = data.more || 0; this.p1 = this.last + 1 + this.more; this.p = this.q = this.p0; this.pace = data.pace || LEARN6; this.heart = data.heart; this.marks = data.marks && !data.heart; this.lead = this.p0 - 4;
    this.moves = MOVES.filter(m => m.a >= this.p0 && m.a <= this.last).flatMap(m => !m.last ? [m] : data.next ? [{ ...m, b: this.p1 - 2 }, { a: this.p1 - 2, b: this.p1, word: 'wait' }] : [{ ...m, b: this.p1 }]); this.shown = data.next ? [...this.moves, { ...data.next, up: 2, a: this.p1, b: this.p1 + 2 }] : this.moves; /* what is on the strip */ this.winds = this.moves.filter(m => m.wind).map(m => m.a);
    w.b.release(); this.cue = data.cue && fits6(w, data.cue) ? data.cue : null; w.sound.memory(.55); this.lay(); w.wind6 = null;
    if (data.from) { this.state = 'run'; this.came = 1; this.speed = 1; this.gust = { n: this.p0, t: -2.4 }; } /* the last part of the run from the top: she is dancing already, and stands open until the first one gets to her */
  }
  // where she dances, and where whoever is with her stands
  lay() {
    const w = this.w, d = this.data; const mine = d.place || place6(w, this.id), was = mine.own; this.place = { ...mine, own: (w_, q, f) => { was?.(w_, q, f); this.shape(w_, q); } }; this.startAt = this.stand = begins5(w, frame6(this.p0, this.more), this.place);
    const P = w.people?.Hedda; this.hedda = d.by && P && !P.gone ? P : null; this.six = d.six ? w.six6?.(this) || null : null;
  }
  shape(w, q) { const S = this.sway, wait = this.hang?.what === 'wind' || this.now_?.word === 'wait' ? Math.sin(w.t * 1.9) * .012 : 0, wob = this.hang?.what === 'foot' ? Math.sin(this.hang.t * 9) * .1 * Math.exp(-this.hang.t * 1.1) + Math.sin(w.t * 5) * .012 : 0, k = S ? Math.sin(Math.min(1, S.t / S.len) * Math.PI) * (1 - .35 * S.t / S.len) * S.k : 0; bend6(w, q, wait + wob + (S ? S.d[0] * k : 0), S ? S.d[1] * k : 0); if (this.sink > .004) sink6(w, q, this.sink); }
  // late: whoever goes a little after her stands a little longer, and comes to rest a little after her
  get rise() { return clamp(START / this.pace, 1, 2); } /* pulses. START seconds before the first one, and not more than two of them: the count is a quick one */
  stands(late = 0) { return !this.data.from && !this.over && (this.state === 'ready' || this.state === 'lead' && this.p - late < this.p0 - this.rise); }
  rests(late = 0) { return this.let6 != null && this.let6 / this.pace >= late; }
  worn(late = 0) { return { own: this, stands: this.stands(late), into: this.data.from ? START : this.rise * this.pace, rest: this.rests(late) }; }
  now() { return null; } down() {} up() {} floor() {}
  owns() { return this.state !== 'place'; }
  get running() { return this.state === 'run'; }
  held(k) { return TUNE.pressMode ? !!this.virtual[k] : !!HELD[k]; }
  any() { return [...ARROWS, 'space'].some(k => this.held(k)); }
  after(p = this.p) { const N = this.data.next; return N && p > this.p1 - 1.6 && this.held(N.key); } /* what comes after it has been taken up already */
  get now_() { return this.moves.find(m => this.p >= m.a - 1e-6 && this.p < m.b - 1e-6); }
  since() { const n = this.next(); return n == null ? -9 : this.hang?.what === 'wind' ? this.gust.t : this.p - n; } /* pulses since the next wind got to her: below 0 it's still coming */
  took6(n) { this.done_[n] = 1; this.took = this.w.t; if (this.gust?.n === n) this.gust.done = 1; this.bad = null; }
  next(p = this.p) { return this.winds.find(n => !this.done_[n] && n >= p - .01); }
  say(what) { const k = this.data.off?.[what]; if (k && !this.told[k]) { this.told[k] = 1; this.w.remark(this.id, k); } }
  lean(k, much = 1, len = 1) { const d = SWAY[k]; if (d) this.sway = { d, t: 0, len, k: much }; }

  // ---- the hands ----
  key(k, on) {
    if (this.over || this.auto || this.said6) return; if (on) this.idle = 0; const w = this.w;
    if (this.state === 'ready' && on && (k === 'left' || k === 'right') && !this.held('space')) { this.state = 'place'; w.b.clip5 = null; this.last_ = null; w.keys[k] = true; return; } /* walking off is always allowed */
    if (this.state === 'ready' && on && k === 'space' && this.came) { if (TUNE.pressMode) this.virtual = { space: true }; this.begin(); return; }
    if (this.state !== 'run' && this.state !== 'lead') return; const V = this.virtual, press = TUNE.pressMode; let let_ = k === 'space' && !on && !press;
    if (press && on) { if (k === 'space') { V.space = !V.space; let_ = !V.space; } else { const was = V[k]; for (const a of ARROWS) V[a] = false; V[k] = !was; } }
    if (this.heart) return; const p = this.p, m = this.hang?.what === 'wind' ? null : this.now_, n = this.next(), M = n && this.moves.find(q => q.a === n);
    if (let_) for (const q of this.moves) if (q.up) { if (p > q.a - .6 && p < q.a + q.up) this.lifted[q.a] = 1; }
    if (!on || k === 'space' || press && !V[k] && !(M?.key === k && this.hang?.what === 'wind')) return; if (press) V[k] = true;
    if (k === this.data.next?.key && p > this.p1 - 2) return; /* what comes after this */
    // an arrow has gone down. What is it for?
    const t = n == null ? -9 : this.hang?.what === 'wind' ? this.gust.t : p - n;
    if (M && t >= -HALF - .02) { if (k === M.key) { this.fresh = n; this.bad = null; return; } if (k === m?.key && this.hang?.what !== 'wind') return; this.wrong(k, M.key); return; }
    if (M && k === M.key && k !== m?.key && t > -2.6) { this.wrongs++; this.fresh = null; this.lean(k, .8); this.bad = { t: 1.7, until: 1, text: 'Too soon. Let go, and wait for it.' }; this.six?.lean?.(k); this.say('early'); if (press) V[k] = false; return; }
    const soon = this.moves.find(q => q.key === k && !q.wind && p > q.a - .8 && p < q.b); if (soon || k === m?.key) return; this.wrong(k, m?.key);
  }
  wrong(k, right) { if (this.state !== 'run') return; this.wrongs++; this.lean(k, .9); this.bad = { t: 1.7, until: !right, text: right ? `Not that way. ${this.Hold} ${NAME[right]}.` : 'Nothing to press. Let go.' }; if (TUNE.pressMode) this.virtual[k] = false; }
  stuck(n, key) { return !TUNE.pressMode && this.held(key) && this.fresh !== n ? `Let go of ${NAME[key]}, and hold it again.` : ''; } /* it went down too soon and is still down. It has to be pressed again, and that is said */
  get Hold() { return TUNE.pressMode ? 'Press' : 'Hold'; }
  begin() { this.state = 'lead'; this.p = this.lead; this.speed = 1; this.idle = 0; this.w.sound.unlock?.(); }

  // what stands in her way at p, if anything does
  asked(p) {
    if (this.auto) return null; if (this.heart) return this.held('space') ? null : { what: 'let' }; const sp = this.held('space');
    if (this.state === 'lead') return sp || p > this.p0 - .3 ? null : { what: 'lead' };
    const n = this.next(); if (n != null && p >= n - 1e-6) { if (this.fresh === n && this.held(this.moves.find(m => m.a === n).key) && sp) { this.took6(n); return null; } return { what: 'wind', n, key: this.moves.find(m => m.a === n).key }; }
    const m = this.now_; if (!m) return null; const r = p - m.a, first = m.a === this.p0 && !this.data.from;
    if (m.up) { const e = m.a + m.up; if (p < e && r >= HALF && !this.lifted[m.a]) return { what: 'lift', n: m.a }; if (p >= e + .45 && !sp) return { what: 'set', n: m.a }; if (m.up === 2 && p > m.b - .5) return null; }
    else if (!sp && r > .25 && !this.after(p) && !(m.b - p < HALF && this.moves.find(q => q.a === m.b)?.up)) return { what: 'foot', n: m.a };
    if (m.last) return this.held('up') ? null : { what: 'hand', n: m.a, key: 'up' };
    if (m.key && r >= (first ? .15 : m.wind ? .1 : HALF) && p < m.b - HALF && !this.held(m.key)) return { what: 'arrow', n: m.a, key: m.key, again: r > HALF + .3 };
    return null;
  }

  here(dt) {
    if (this.came) return true; let ok = true; const w = this.w, H = this.hedda; if (H) { const A = w.set.at.middle, b = H.b; if (Math.hypot(b.x - A.x, b.z - A.z) > .12) { ok = false; H.path = null; if (!w.walks5?.Hedda) w.goes5('Hedda', { ...A, v: .8 }); } }
    if (this.six && !this.six.there(dt)) ok = false; this.waits = (this.waits || 0) + dt; if (ok || this.waits > 14) this.came = 1; return !!this.came;
  }
  music() { const s = this.w.sound; if (this.cue && !this.cued) { this.cued = 1; s.cue(this.cue, { from: Math.max(0, this.p0 - 1) % PULSES6, now: true, rate: SUNG6 / this.pace }); } }
  beat() { if (!this.cue || !this.w.sound.playing(this.cue)) return 0; const c = this.w.sound.counts(); if (c == null) return 0; const d = c * 2 - (this.p - this.p0); return d - Math.round(d); } /* a wait moves her by whole pulses against the music */

  update(dt) {
    const w = this.w, b = w.b; this.idle += dt; if (this.bad && (this.bad.t -= dt) <= 0) this.bad = null; if (this.sway && (this.sway.t += dt) >= this.sway.len) this.sway = null; if (this.let6 != null) this.let6 += dt; if (this.over) { this.show(dt); return; } const here = this.here(dt);
    if (this.state === 'place') {
      const S = this.stand, dir = w.keys.left || w.keys.right; this.near = Math.abs(S.x - b.x) < .55; if (!this.auto && (!this.near || dir)) this.last_ = null; else if (step5(w, b, this.last_ ||= { ...S, v: 1.1 }, dt) && at5(b, S)) this.state = 'ready'; /* the last half metre on her own feet, and round to the way it begins */
    }
    if (this.state === 'ready' && this.auto && here) this.begin(); if (this.state === 'lead' || this.running) this.go(dt);
    if ((this.idle > 14 && this.state === 'ready' || this.hang?.t > 7 && this.hang.what !== 'let') && !this.told.help) { this.told.help = 1; w.remark(this.id, 'help'); }
    this.memory += ((this.hang ? .75 : .5 * (1 - clamp((this.p - this.p0) / (this.p1 - this.p0)))) - this.memory) * (1 - Math.exp(-3 * dt)); if (this.cue) w.sound.memory(this.memory); this.show(dt);
  }

  go(dt) {
    const w = this.w; if (this.said6) { this.said6 -= dt; if (this.said6 < 1.1 && !this.data.keeps) this.let6 ??= 0; /* she has heard it, and the hand comes down */ if (this.said6 <= 0) this.finish(1); return; } if (this.bad?.until && this.since() >= -HALF) this.bad = null; /* what was said about a key that came too soon goes when the wind can be answered: it told her to wait while she had to press */ const H = this.asked(this.p), step = dt / this.pace; let p = this.p;
    if (H) {
      if (!this.hang || this.hang.what !== H.what || this.hang.n !== H.n) { this.hang = { ...H, t: 0 }; this.tick = 0; if (H.what === 'wind') { if (!this.gust || this.gust.n !== H.n) this.gust = { n: H.n, t: 0 }; } else if (!/lead|let/.test(H.what)) this.hung[H.what + H.n] = 1; }
      const h = this.hang; h.t += dt; if (h.t > .2 && !h.said && !/wind|lead|let/.test(h.what)) { h.said = 1; if (h.what === 'hand' && this.told[this.data.off?.hand]) this.say('again'); this.say(h.what); }
      if (H.what === 'wind') { p = H.n; const G = this.gust, t0 = Math.floor(G.t); G.t += step; if (G.t >= 1) { G.t = -2; G.missed = (G.missed || 0) + 1; this.fresh = null; this.hung['wind' + H.n] = 1; this.lean('left', .12, .8); if (G.missed > 1) this.say('again'); this.say('missed'); } if (Math.floor(G.t) !== t0) this.tap(Math.floor(G.t) + H.n); }
      else { if (H.what !== 'lead' && H.what !== 'let') p = Math.min(p + step * Math.exp(-h.t * 9), h.stop ??= this.p + .14); this.tick += step; if (this.tick >= 1) { this.tick -= 1; if (H.what !== 'let') this.tap(this.k6 = (this.k6 || 0) + 1); } }
      this.speed = 0;
    } else {
      const late = this.hang?.what === 'wind' ? this.gust.t : 0; this.hang = null; this.speed += (1 - this.speed) * (1 - Math.exp(-12 * dt)); const d = clamp(this.beat(), -.35 * step, .35 * step), hurry = this.lag > 0 ? .16 : 0; if (late > .1) this.lag = Math.min(late, .6); if (this.lag > 0) this.lag -= step * hurry; /* taken a little late, she makes some of it up */
      const was = Math.floor(p); p += step * (Math.max(this.speed, .3) + hurry) + d; const n = this.next(); if (n != null && p > n && !this.auto && !this.heart && !(this.fresh === n && this.held(this.moves.find(m => m.a === n).key) && this.held('space'))) p = n; else if (n != null && p > n && !this.auto && !this.heart) this.took6(n); /* answered in the half pulse before it: it's taken as she goes through it */ if (Math.floor(p) !== was) this.tap(Math.floor(p));
      if (n != null && p > n - 2.05 && (!this.gust || this.gust.n !== n)) this.gust = { n, t: p - n }; if (this.gust) this.gust.t = this.gust.done || this.auto || this.heart ? this.gust.t + step : p - this.gust.n; if (this.auto || this.heart) { if (n != null && p >= n) { this.done_[n] = 1; } }
    }
    if (this.state === 'lead' && p >= this.p0) { this.state = 'run'; this.music(); }
    if (TUNE.pressMode && this.running) for (const m of this.moves) if (m.key && this.p < m.b && p >= m.b && !this.moves.some(q => q.key === m.key && q.a === m.b)) this.virtual[m.key] = false; /* pressed once, an arrow lasts for as long as it is asked for */
    this.p = p; if (this.running && p >= this.p1 - .02) { this.p = this.p1 - .001; if (this.last === 35 && !this.heart && !this.auto && !this.data.next) { this.said6 = 1.7; this.hang = null; } else this.finish(1); }
  }
  tap(n) { this.w.tapped6 = this.w.t; if (!this.cue) tap6(this.w, n, this.state === 'lead' ? .2 : .13, this.data.six); }

  finish(v) {
    if (this.over) return; this.over = 'done'; const w = this.w; w.keys.left = w.keys.right = false; const all = this.moves.length + this.winds.length; this.value = v == null ? null : (this.auto ? 1 : clamp(1 - Object.keys(this.hung).length / all, .1, 1)) * (this.o.most ?? .7);
    if (this.cue && this.data.last !== 0) w.after_(1.2, () => { if (w.sound.playing(this.cue)) w.sound.cue('off'); }); const go = () => { this.done = w.t; w.wind6 = null; this.o.finish(this.value); }; if (this.data.keeps) { w.hand6 = { B: this }; w.after_(.3, go); } else { if (!this.data.next) this.let6 ??= 0; afterRest(w, .5, go); }
  }

  // ---- what is seen of it ----
  show(dt) {
    const w = this.w, b = w.b, on = this.running && !this.over; this.q += (this.p - this.q) * (1 - Math.exp(-15 * dt)); if (this.q < this.p0) this.q = this.p0; const G = this.gust, live = (on || this.state === 'lead') && G && G.t > -2.1 && G.t < 1.6; this.sink += ((this.hang?.what === 'hand' && this.hang.t > .12 ? 1 : 0) - this.sink) * (1 - Math.exp(-4 * dt));
    w.wind6 = live ? { t: G.t, n: G.n, missed: !G.done && G.t > .2 } : null; if (live) windOf(w).at(G.t, this.data.six ? .8 : .9, G.n + (G.missed || 0)); if (this.state !== 'place') { b.clip5 = { f: frame6(this.q, this.more, !this.data.next), place: this.place, loud: 0, join: this.data.from && this.joined, ...this.worn() }; this.joined = 1; if (b.clip5.stands) b.face = this.stand.face; if (on) lands6(w, b, .4); }
    if (this.hedda && this.came && !this.over && !this.data.still) this.teach(dt, on); this.six?.dance(this, on, dt);
  }
  // Hedda beside her. still: she stands there with her hands put away and shows none of it, as in the three rounds that are found and the whole one after them (chapter6-find.js). Without it her head goes, and her feet don't
  teach(dt, on) {
    const P = this.hedda, H = P.reed6 ||= { x: 0, z: 0, d: 0 }, G = this.gust, q = this.p + (this.hang ? 0 : .3), m = this.moves.find(m => q >= m.a && q < m.b); let to = [0, 0, 0]; const at = m?.wind && (on || this.state === 'lead') && !(this.hang?.what === 'wind' && this.hang.n === m.a && G.t > 1) ? m : null;
    if (at) { const k = this.hang?.what === 'wind' ? smooth(-.35, .3, G.t) * (1 - smooth(.5, 1, G.t)) : smooth(0, .8, q - m.a); to = { left: [-.42, .05, .05], right: [.42, .05, .05], down: [0, .34, .2], up: [0, 0, 0] }[m.key].map(v => v * k); }
    const e = 1 - Math.exp(-(at ? 6 : 3.4) * dt); H.x += (to[0] - H.x) * e; H.z += (to[1] - H.z) * e; H.d += (to[2] - H.d) * e; P.b.want.drop = H.d * .35; P.b.look = null;
  }
  mark() { if (this.over || this.auto) return; this.auto = true; this.hang = null; this.said6 = 0; this.pace = Math.min(this.pace, SUNG6); if (this.state === 'ready') this.begin(); }
  leave() { this.over = 'left'; this.done = this.w.t; this.o.finish(null); }
  kept() { return { over: !!this.over || !!this.auto, value: this.auto ? this.o.most ?? .7 : this.value ?? null }; }
  take({ over, value }) { if (!over) return; this.over = 'done'; this.w.after_(.4, () => { this.done = this.w.t; this.o.finish(value); }); }
  view() {
    const w = this.w, x = this.place.x, z = w.b.z; if (this.heart) return w.hold_([[w.b, 1.05, 1.05]], .5); if (this.six) return w.hold_([[{ x, z }, 3.1, 2.4]], .42); const L = [[{ x, z }, this.p1 < 10 ? 1.15 : 1.9, .95]]; if (this.hedda) L.push([this.hedda.b, .6, .6]); return w.hold_(L, .47); /* all that it needs, so that the picture stays where it is */
  }

  // ---- what is said under the strip: one short thing at a time ----
  saying() {
    if (this.said6) return this.data.keeps ? 'Keep the hand up. Hedda will say when.' : 'Hedda says that you can stop.'; /* where she says it herself, the strip waits for her */ if (this.over || this.auto) return ''; const Hold = this.Hold, press = TUNE.pressMode, H = this.hang, p = this.p, off = press ? 'Press space to let go.' : 'Let go of space.';
    if (this.state === 'place') return this.near ? '' : aimed(this.data.walkTo || 'Walk to the cross on the floor.', this.w.where?.dir); if (this.heart) return H && this.state !== 'ready' ? `${Hold} space to go on.` : '';
    if (this.state === 'ready') return this.came ? `${Hold} space, to put a foot on the floor.` : ''; if (this.state === 'lead') return H ? `${press ? 'Press' : 'Keep holding'} space.` : COUNT_IN[clamp(Math.floor(p - this.lead) + 1, 1, 4)];
    if (this.bad) return this.bad.text;
    if (H) switch (H.what) {
      case 'wind': { const t = this.gust.t, stuck = this.stuck(H.n, H.key); if (!this.held('space')) return `Foot on the floor first. ${Hold} space.`; if (stuck) return t < -HALF ? `It went by. Let go of ${NAME[H.key]}, and wait.` : stuck; if (t > .2) return `${Hold} ${NAME[H.key]}.`; return this.gust.missed ? `It went by. Wait for the next one, then ${NAME[H.key]}.` : this.data.next && H.n === this.p0 ? `Wait for the wind, then ${NAME[H.key]}.` : ''; }
      case 'arrow': return `${Hold} ${NAME[H.key]}${H.again ? ' again' : ''}.`; case 'lift': return H.n === 3 ? `${off} The floor lets go of you.` : `${off} The foot comes up.`; case 'set': return `${Hold} space. The foot goes down.`; case 'foot': return `Keep the foot on the floor. ${Hold} space.`; case 'hand': return `${this.data.next ? 'Keep the hand up.' : "She hasn't said so yet."} ${Hold} ↑.`;
    }
    const m = this.now_, n = this.next(); if (!m) return ''; const q = this.moves[this.moves.indexOf(m) + 1]; if (m.last) return this.data.next ? 'Keep the hand up.' : 'Until Hedda says.'; if (m.up && p < m.a + HALF && !this.lifted[m.a]) return off + (m.key ? ` ${Hold} ${NAME[m.key]}.` : ''); if (m.up && p >= m.a + m.up - .3 && !this.held('space')) return `${Hold} space.`;
    if (m.key && !this.held(m.key) && p < m.b - HALF) return `${Hold} ${NAME[m.key]}.`; if (n != null && n - p <= HALF && q?.wind && this.held('space') && this.stuck(n, q.key)) return this.stuck(n, q.key); if (n != null && n - p < 3.2 && q?.wind) return `Wait for the wind, then ${NAME[q.key]}.`; { const N = this.data.next; if (N && p > this.p1 - 1.3 && !this.held('up')) return this.held(N.key) ? press ? '' : 'Let go of space.' : `Now ${NAME[N.key]}${press ? '.' : ', and then let go of space.'}`; } if (m.word === 'wait') return ARROWS.some(k => this.held(k)) ? 'Let go of the arrow.' : 'Nothing to press. Keep the foot down.'; if (q?.up && p > m.b - .9) return off; return '';
  }
  strip6() { return { say: this.saying(), B: this, on: this.state === 'lead' || this.running }; }
}

// ---- the line on the slip under her feet ----
const HIGH = 100, LEFT = 128, ONE = 35, PAST = 1.6, ink = '#2a2320', red = '#8a1c18', pale = '#85755f', slip = '#f2e8cc', SAYS = ['Not shown.', "You'll hear it,", 'and see it coming.'];
let box = null, mine = false, cv = null, wide = '';
export function strip6(B, counting) {
  const V = document.getElementById('verdict'), S = B?.strip6 && !B.over ? B.strip6() : null; if (B?.strip6 && B.over) document.getElementById('how').hidden = true;
  if (!S) { if (mine) { box.hidden = true; unbeside(); V.textContent = ''; mine = false; } return; } mine = true;
  if (!box) { box = document.createElement('div'); box.id = 'line6'; box.setAttribute('aria-hidden', 'true'); box.style.cssText = 'margin:2px auto 0;line-height:0;'; cv = document.createElement('canvas'); box.append(cv); document.getElementById('counts').after(box); }
  box.hidden = !counting || B.heart || !(S.on || B.state === 'ready'); if (!box.hidden) B.paint6 ? B.paint6() : (B.tape ? drawTape : draw)(B); if (V.textContent !== S.say) V.textContent = S.say; document.getElementById('how').hidden = box.hidden && !S.say && !document.getElementById('words').textContent; beside(B.outer || B);
}
export const sheet = (want, HIGH = 100) => { const W = Math.min(want, document.getElementById('stage').clientWidth - 60), d = Math.min(2, devicePixelRatio || 1), k = W + '/' + HIGH + '/' + d; if (wide !== k) { wide = k; cv.width = W * d; cv.height = HIGH * d; cv.style.width = W + 'px'; cv.style.height = HIGH + 'px'; } const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, HIGH); g.lineCap = g.lineJoin = 'round'; return [g, W]; };
export const rows = "'Special Elite', monospace", hand = "'Covered By Your Grace', cursive", fell = "'IM Fell DW Pica', serif", INK6 = ink, RED6 = red, PALE6 = pale, SLIP6 = slip, text = (g, s, x, y, font, c, align = 'center') => { g.font = font; g.fillStyle = c; g.textAlign = align; g.fillText(s, x, y); };
function sole(g, x, y, s, down, c = ink) { // the print of a foot. Black: it is on the floor. Only its outline, and higher: it is in the air
  g.save(); g.translate(x, y - (down ? 0 : 7 * s)); g.scale(s, s); g.beginPath(); g.ellipse(-4, 0, 7.5, 4.6, 0, 0, 7); g.moveTo(18, 0); g.ellipse(9, -.4, 9.5, 5.6, -.08, 0, 7); if (down) { g.fillStyle = c; g.fill(); } else { g.strokeStyle = c; g.lineWidth = 1.5 / Math.sqrt(s); g.setLineDash([3, 2.4]); g.stroke(); } g.restore();
}
export function arrow(g, k, x, y, s, c) { const a = { left: Math.PI, right: 0, up: -Math.PI / 2, down: Math.PI / 2 }[k]; g.save(); g.translate(x, y); g.rotate(a); g.strokeStyle = c; g.lineWidth = Math.max(2, s * .13); g.beginPath(); g.moveTo(-s * .5, 0); g.lineTo(s * .46, 0); g.moveTo(s * .1, -s * .34); g.lineTo(s * .5, 0); g.lineTo(s * .1, s * .34); g.stroke(); g.restore(); }
function big(g, B) { // the one thing to know: what is asked now if it hasn't been done, and otherwise what is next. Beside the arrow is the foot that goes with it, as it is asked for and never as it is: black, and space is held; an outline, and space is let go of
  const p = B.p, H = B.hang, run = B.running, M = B.shown; let m = B.now_, i = m ? M.indexOf(m) : 0; if (!run) { m = M[0]; i = 0; } const done = q => q.key ? (!q.wind || p > q.a + .02) && B.held(q.key) || p > q.b - .5 : q.up ? B.lifted[q.a] && B.held('space') : true, urgent = run && (H && H.what !== 'wind' || H?.what === 'wind' && B.gust.t > (B.marks ? -.1 : .25)); if (run && m && !m.last && !/wind|foot|set|lift/.test(H?.what) && done(m)) { m = M[i + 1] || m; if (m.word === 'wait' && M[i + 2]) m = M[i + 2]; }
  g.fillStyle = slip; g.strokeStyle = urgent ? red : '#8d7a5c'; g.lineWidth = 1.6; g.beginPath(); g.roundRect(3, 3, LEFT - 16, HIGH - 8, 7); g.fill(); g.stroke(); const c = urgent ? red : ink, now = m === B.now_ && run, up = H?.what === 'lift' || !!m?.up && H?.what !== 'set' && !(now && p >= m.a + m.up - .3); if (B.said6 && !B.data.keeps) { text(g, 'done', LEFT / 2 - 5, 54, `17px ${rows}`, ink); return; } text(g, now ? 'now' : 'next', 12, 18, `italic 14px ${fell}`, pale, 'left');
  if (m?.key) arrow(g, m.key, 38, 46, 40, c); sole(g, m?.key ? 84 : 50, 47, m?.key ? 1.3 : 1.6, !up, c); text(g, up ? 'let go' : 'space', m?.key ? 86 : 57, 69, `12px ${rows}`, c); text(g, m?.word || '', LEFT / 2 - 5, 88, `17px ${rows}`, c);
}
const spread = (B, W) => B.place6 ||= (() => { let u = 0; const L = []; for (const m of B.shown) { if (m.word === 'wait' && B.shown[B.shown.indexOf(m) + 1]?.wind) continue; if (m.wind && m.a !== B.p0) { L.push({ gap: 1, a: m.a, u, w: 3.4 }); u += 3.5; } const w = m.last && !B.data.next ? 6.7 : Math.max(2, Math.min(2.6, m.b - m.a)); L.push({ m, u, w }); u += w + .1; } return L; })();
function draw(B) {
  const [g, W] = sheet(LEFT + ONE * 12.8), p = B.state === 'ready' ? B.lead : B.p; big(g, B); g.save(); g.beginPath(); g.rect(LEFT - 6, 0, W - LEFT + 6, HIGH); g.clip(); const X0 = LEFT + PAST * ONE; let X, L, here;
  if (B.marks) { here = p; X = q => X0 + (q - here) * ONE; L = B.moves.map(m => ({ m, x: X(m.a), r: m.last && !B.data.next ? Math.max(X(m.a) + 260, W + 40) : X(m.b) })); } /* the last one goes on past the edge for as long as it lasts: nothing here may tell when she will say so */
  else { // which it is on, and not how much of it has gone: where the wind comes isn't shown, and nothing here may tell
    const A = spread(B, W), m = B.now_, wait = B.hang?.what === 'wind' || m?.word === 'wait' && A.every(c => c.m !== m), n = B.next(), c = A.find(c => wait ? c.gap && c.a === n : c.m === m) || A[0], to = p < B.p0 ? -(B.p0 - p) * .9 : c.u + (c.gap ? 1.2 : c.w * .35), now = performance.now(), dt = Math.min(.1, (now - (B.drawn6 || now)) / 1000); B.drawn6 = now; B.at6 = B.at6 == null ? to : B.at6 + (to - B.at6) * (1 - Math.exp(-9 * dt)); here = B.at6; X = q => X0 + (q - here) * ONE; L = A.map(c => ({ ...c, x: X(c.u), r: c.m?.last && !B.data.next ? Math.max(X(c.u + c.w), W + 40) : X(c.u + c.w) }));
  }
  for (let q = B.lead, i = 5; q < B.p0; q++, i++) { const x = B.marks ? X(q + .5) : X((q - B.p0 + .5) * .9); if (x > LEFT - 10 && x < W + 10) text(g, String(i), x, 38, `24px ${hand}`, Math.floor(p + 1e-6) === q && B.state === 'lead' ? red : ink); }
  L.forEach((c, i) => { const N = L[i + 1]; if (c.m?.key && N?.m?.key === c.m.key && N.m.a === c.m.b) { c.on = N; N.of = c; } }); /* one key that stays down from one word to the next is one bar: two of them looked like letting go in between */
  for (const c of L) {
    if ((c.on || c).r < LEFT - 20 || c.x > W + 10) continue; if (c.gap) { g.fillStyle = '#d9caa6'; g.beginPath(); g.moveTo(c.x + 4, 6); for (let i = 0; i <= 8; i++) g.lineTo(c.x + 4 + (c.r - c.x - 8) * i / 8, 6 + (i % 2) * 3); for (let i = 8; i >= 0; i--) g.lineTo(c.x + 4 + (c.r - c.x - 8) * i / 8, 62 - (i % 2) * 3); g.closePath(); g.fill(); SAYS.forEach((s, i) => text(g, s, (c.x + c.r) / 2, 22 + i * 17, `italic 15px ${fell}`, ink)); continue; }
    const m = c.m, on = B.running && !(B.said6 && !B.data.keeps) && (B.now_ === m || c.on && B.now_ === c.on.m || c.of && B.now_ === c.of.m) && !(B.hang?.what === 'wind'), was = p >= m.b, l = c.x + 1.5, w = c.r - c.x - 3, W1 = (c.on || c).r - c.x - 3, held = m.key && (B.held(m.key) || B.said6); g.globalAlpha = was ? .38 : 1; const open = m.last && !B.data.next, mid = open ? Math.max(l + 48, LEFT + 40) : clamp((Math.max(l, LEFT) + Math.min(l + w, m.last ? l + 96 : 1e9)) / 2, l + 15, l + w - 12);
    if (c.of) { /* its bar is there already */ } else if (m.key) { g.globalAlpha = p >= (c.on?.m || m).b ? .38 : 1; g.beginPath(); g.roundRect(l, 6, W1, 34, 8); g.fillStyle = on ? held ? '#4a3b2a' : red : slip; g.fill(); g.strokeStyle = on ? held ? ink : red : '#8d7a5c'; g.lineWidth = 1.5; g.stroke(); arrow(g, m.key, c.on ? clamp(Math.max(l, LEFT) + 24, l + 24, l + W1 - 24) : mid, 23, 22, on ? '#fff7e4' : ink); g.globalAlpha = was ? .38 : 1; } else if (m.word === 'wait') { g.setLineDash([2, 5]); g.strokeStyle = pale; g.lineWidth = 2; g.beginPath(); g.moveTo(l + 5, 23); g.lineTo(l + w - 5, 23); g.stroke(); g.setLineDash([]); }
    { const s = m.last ? 'hold it' : m.word; g.font = `15px ${rows}`; text(g, s, mid, 57, `${Math.min(15, 15 * (w + 2) / g.measureText(s).width)}px ${rows}`, ink); } /* a long word is lettered smaller, or it runs into the next one */ if (open && w > 180) text(g, 'Until Hedda says.', Math.max(l + 165, LEFT + 157), 28, `italic 16px ${fell}`, on ? '#fff7e4' : ink); g.globalAlpha = 1;
    const n = m.up ? 2 : B.marks ? Math.min(12, Math.round(m.b - m.a)) : 2; for (let i = 0; i < (open ? 30 : n); i++) { const d = (i + .5) / n, x = open ? c.x + (i + .5) * ONE : c.x + (c.r - c.x) * d, down = !m.up || (m.up === 2 ? false : i > 0); if (x > LEFT - 12 && x < W + 12) { g.globalAlpha = was ? .35 : 1; sole(g, x - 5, 82, .92, down); g.globalAlpha = 1; } }
  }
  if (B.marks) for (const n of B.winds) { const G = B.gust, live = B.hang?.what === 'wind' && G?.n === n, x = X(live ? n - (G.t > 1 ? 1 : G.t) : n), gone = B.done_[n]; if (x < LEFT - 6 || x > W + 8 || gone && p > n + .8) continue; g.strokeStyle = gone ? pale : red; for (const [d, w] of [[0, 3.6], [7, 2.2], [13, 1.3]]) { g.globalAlpha = gone ? .4 : 1 - d * .04; g.lineWidth = w; g.beginPath(); g.moveTo(x + d + 11, 2); g.quadraticCurveTo(x + d + 5, 34, x + d - 7, 68); g.stroke(); } g.globalAlpha = 1; } /* the leaning mark */
  if (B.marks || p < B.p0) { g.strokeStyle = red; g.lineWidth = 1.4; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(X0, 2); g.lineTo(X0, HIGH - 4); g.stroke(); g.setLineDash([]); } g.globalCompositeOperation = 'destination-out'; for (const [x, a, z] of [[LEFT - 6, 1, 0], [W - 26, 0, 1]]) { const F = g.createLinearGradient(x, 0, x + 26, 0); F.addColorStop(0, `rgba(0,0,0,${a})`); F.addColorStop(1, `rgba(0,0,0,${z})`); g.fillStyle = F; g.fillRect(x, 0, 27, HIGH); } /* at both ends the line fades: half a word cut off there was read as a word */ g.restore();
}

// ---- the first round: four steps over tape, next to Hedda ----
// Space let go of: a foot comes up. Held: it goes over and down. Each step is good whenever it comes. The knocking in the kitchen is even, and is drawn out a little to meet a step that is late. Hedda does it half a beat behind: her foot goes when Berit's goes
export const TAPE6 = { 'reeds-tape': { kind: 'tape6', as: 'phrase', off: { set: 'off1', lift: 'off3', early: 'off2' } } };
export class Tape6 {
  constructor(w, id, data, o) {
    Object.assign(this, { w, id, data, o, tape: 1, state: 'place', told: {}, idle: 0, over: null, auto: null, virtual: {}, i: 0, air: 0, lift: 0, clock: 0, knock: 0, waits: 0, h: { i: 0, up: 0, lift: 0, wait: 0 } }); Object.assign(this, { started: true, holding: false, seq: [], prints: [], pairs: [], changes: [], offs: 0, stage: 0, taught: 0, memory: .55, paint: 0 });
    const S = w.set.tape; this.S = S; this.p0 = 0; this.startAt = this.stand = { x: S.x - .1 - 3 * S.one, z: S.berit, face: 0 }; w.b.release();
  }
  now() { return null; } down() {} up() {} floor() {}
  owns() { return this.state !== 'place'; } get running() { return this.state === 'run'; } held(k) { return TUNE.pressMode ? !!this.virtual[k] : !!HELD[k]; }
  say(k) { const q = this.data.off[k]; if (q && !this.told[q]) { this.told[q] = 1; this.w.remark(this.id, q); } }
  key(k, on) {
    if (this.over || this.auto) return; if (on) this.idle = 0; if (this.state === 'ready' && on && (k === 'left' || k === 'right')) { this.state = 'place'; this.w.b.step6 = null; this.last_ = null; this.w.keys[k] = true; return; } if (k !== 'space') return;
    if (this.state === 'ready' && on) { this.virtual.space = true; this.state = 'run'; this.w.b.gone6 = 1; return; } if (this.state !== 'run') return; if (TUNE.pressMode && on) this.virtual.space = !this.virtual.space; const down = this.held('space');
    if (!down && !this.air && this.i < 4) { if (this.clock < .25 && this.i) this.say('early'); this.air = 1; this.clock = 0; } else if (down && this.air) this.sets = 1;
  }
  update(dt) {
    const w = this.w, b = w.b, S = this.S; this.idle += dt; if (this.over) return;
    if (this.state === 'place') { const T = this.stand, dir = w.keys.left || w.keys.right; this.near = Math.abs(T.x - b.x) < .55; if (!this.auto && (!this.near || dir)) this.last_ = null; else if (step5(w, b, this.last_ ||= { ...T, v: 1.1 }, dt) && at5(b, T)) this.state = 'ready'; }
    if (this.state === 'ready' && this.auto) { this.state = 'run'; } this.beat(dt); if (this.state === 'run') {
      this.clock += dt; if (this.auto) { if (!this.air && this.clock > .45 && this.i < 4) { this.air = 1; this.clock = 0; } else if (this.air && this.clock > .5) this.sets = 1; } if (this.air) { this.lift = Math.min(1, this.lift + dt / .32); if (this.sets && this.lift > .8) { this.air = 0; this.sets = 0; this.clock = 0; this.landing = 1; } }
      if (this.landing) { this.go = Math.min(1, (this.go || 0) + dt / .34); if (this.go >= 1) { this.landing = 0; this.go = this.lift = 0; this.i++; w.sound.foot('boards', .4); } } const H = this.h; /* half a beat behind */
      if (H.i < this.i || this.air || this.landing) { H.wait += dt; } if (!H.up && !H.land && H.i <= this.i && (H.i < this.i || this.air) && H.wait > .27) { H.up = 1; H.wait = 0; } if (H.up) { H.lift = Math.min(1, H.lift + dt / .4); if (H.lift >= 1 && (H.i < this.i || this.landing) && H.wait > .3) { H.up = 0; H.land = 1; } } if (H.land) { H.go = Math.min(1, (H.go || 0) + dt / .42); if (H.go >= 1) { H.land = 0; H.go = H.lift = 0; H.i++; H.wait = 0; w.sound.foot('boards', .22); } }
      if (!this.auto && this.clock > 5) this.say(this.air ? 'set' : 'lift'); if (this.idle > 12 && !this.told.help) { this.told.help = 1; w.remark(this.id, 'help'); } if (this.i >= 4 && H.i >= 4 && !this.over) this.finish(1);
    }
    if (this.state !== 'place') { const f = (i, lift, go, up, s, z, off) => ({ x: S.x + off, z, i, lift, go: go || 0, up, one: S.one, s }); b.step6 = f(this.i, this.lift, this.go, this.air, 1, S.berit, -3 * S.one); } const P = w.people?.Hedda; if (P && this.state === 'run') { const H = this.h; P.b.step6 = { x: S.x, z: S.z, i: H.i, lift: H.lift, go: H.go || 0, up: H.up, one: S.one, s: P.b.scale }; }
  }
  beat(dt) { this.knock += dt; const need = this.state === 'run' && !this.auto && this.i < 4 && this.clock > .55 && !this.landing ? .8 : .62; if (this.knock > need) { this.knock = 0; this.n = (this.n || 0) + 1; this.w.knock6?.(this.n); } }
  finish(v) { if (this.over) return; const w = this.w; this.over = 'done'; this.value = v; w.keys.left = w.keys.right = false; w.after_(.15, () => { for (const b of [w.b, w.people?.Hedda?.b]) if (b?.step6) { const s = b.step6, from = b.trod6 || b.pose; b.step6 = null; b.place(s.x + .3 + 2.5 * s.one, s.z, 0); b.face = 0; lets6(w, b, from); } /* the last foot is down, and the other one comes up to it */ afterRest(w, .55, () => { this.done = w.t; this.o.finish(v); }); }); }
  mark() { if (!this.over) this.auto = true; } leave() { this.over = 'left'; this.o.finish(null); } kept() { return { over: !!this.over || !!this.auto, value: null }; } take({ over }) { if (!over) return; this.over = 'done'; this.done = this.w.t; this.w.after_(.4, () => this.o.finish(1)); }
  view() { const w = this.w, S = this.S; return w.hold_([[{ x: S.x + .7, z: S.z }, 2.4, 1.7]], .47); }
  saying() { if (this.over || this.auto) return ''; const press = TUNE.pressMode; if (this.state === 'place') return this.near ? '' : aimed('Walk to the edge of the tape, next to Hedda.', this.w.where?.dir); if (this.state === 'ready') return `${press ? 'Press' : 'Hold'} space. Both feet are on the floor.`; if (this.i >= 4) return ''; return this.air ? `${press ? 'Press' : 'Hold'} space. The foot goes over, and down.` : `${press ? 'Press space' : 'Let go of space'}. The foot comes up.`; }
  strip6() { return { say: this.saying(), B: this, on: this.running }; }
}
function drawTape(B) {
  const [g, W] = sheet(420), w = (W - 16) / 8; for (let i = 0; i < 8; i++) { const n = i >> 1, down = i % 2, at = B.i * 2 + (B.air ? 1 : 0), was = i < at, on = i === at && B.running, x = 8 + i * w; g.globalAlpha = was ? .4 : 1; g.beginPath(); g.roundRect(x + 2, 6, w - 4, 62, 7); g.fillStyle = slip; g.fill(); g.lineWidth = on ? 2.6 : 1.4; g.strokeStyle = on ? red : '#8d7a5c'; g.stroke(); sole(g, x + w / 2 - 6, 44, 1.25, !!down, on ? red : ink); void n; text(g, down ? 'down' : 'up', x + w / 2, 88, `15px ${rows}`, on ? red : ink); g.globalAlpha = 1; }
}
