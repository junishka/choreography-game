// Finding what comes next (chapter six). Hedda shows nothing, so before each of the three rounds in the kitchen Berit looks for the next move herself, in front of the one person who knows it.
// Ruth taps how long it is on the table. Berit stands at the cross, and as the tapping begins she goes into the pose the last move ended in, and stays in it: that is what the looking is about. When it is found she comes to rest, and then they talk. AN ARROW HELD: she marks one thing that could follow, half size. Let go of, she comes back to the pose. She moves for nothing else.
//   FINDS     n: how many pulses Ruth taps. p0: the pulse of Reeds she stands at the beginning of. quiet: from this tap on Ruth hardly touches the table. tries: what can be tried
//     key     the arrow. The right one has the arrow the dance has there, where the dance has one
//     frames  of motion.json, danced evenly over so many pulses (n). The right one has none: it is Reeds itself, from p0 on. turn: which way round it is put down, in degrees
//     kill    the pulse at which Hedda has seen enough of it. pic: the frame that is its picture on the slip. who: whose it is, written under it once she has said so
//   what is said is in the story: bark_brill_kitchen(id, how), with how one of <try>1 (the first time), <try>2 (again), right, hint, hint2. Two lines of it are said one after the other, by whoever says them
//   a wrong one costs nothing but the line. Lost for a while, she is helped: hint, and later hint2. Nothing can fail
//   step: how much of the way across the floor is left out while it is only marked. Half-size steps go half as far, and the kitchen is small
// For whoever draws her: she is in b.pose as always, already half size. While she only marks, w.b.marks6 is { k } (0 to 1: how much of the marking there is); when it is null she is dancing or standing
import { TUNE } from './tuning.js';
import { aimed } from './whereto.js';
import { clamp, lerp, smooth } from './draw.js';
import { HELD3 as HELD, NAME3 as NAME } from './chapter3-phrase.js';
import { begins5 } from './chapter5-clip.js';
import { step5, at5 } from './chapter5-move.js';
import { frame6, place6, bend6, LEARN6 } from './chapter6-clip.js';
import { tap6 } from './chapter6-air.js';
import { afterRest } from './rest.js';
import { sheet, arrow, text, rows, fell, INK6, RED6, PALE6, SLIP6 } from './chapter6-phrase.js';

const MARK = .34, REST = 3, ARROWS = ['left', 'right', 'up', 'down'], NUM = { 4: 'four', 7: 'seven' };
export const FINDS = {
  'find-one': { kind: 'find6', as: 'find', p0: 1, n: 4, tries: [
    { id: 'reeds', key: 'left', right: 1, n: 4, pic: 2952, word: 'over, round' },
    { id: 'leg', key: 'right', n: 4, frames: [613, 668], kill: 2.7, pic: 668, who: "Ambrose's" } /* Laying Out: the leg goes out behind, and she is on the other */ ] },
  'find-two': { kind: 'find6', as: 'find', p0: 9, n: 7, quiet: 4, tries: [
    { id: 'leap', key: 'left', n: 3, frames: [2396, 2426], turn: 180, step: .25, kill: 2.4, pic: 2412, who: "Piet's" } /* his half of Mooring: low, and the jump */,
    { id: 'reeds', key: 'down', right: 1, n: 7, pic: 3030, word: 'both hands, out long' },
    { id: 'lean', key: 'right', n: 7, frames: [1720, 1780], kill: 3.4, pic: 1756, who: "Noor's" } /* her half of Mooring: the long lean */ ] },
  'find-three': { kind: 'find6', as: 'find', p0: 23, n: 4, lean: 1, back: .22, right: .6, tries: [
    { id: 'walk', key: 'left', n: 6, frames: [1230, 1286], turn: 180, step: .5, kill: 5.2, pic: 1252, who: "Casimir's" } /* Herring: the walk across. It begins as the right one does */,
    { id: 'reeds', key: 'up', right: 1, n: 4, pic: 3150, word: 'foot, foot' },
    { id: 'shut', key: 'right', n: 4, frames: [2664, 2696], kill: 2.7, pic: 2690, who: "Sunniva's" } /* Ebb: out long, and shut */ ] },
};

export class Find6 {
  constructor(w, id, data, o) {
    Object.assign(this, { w, id, data, o, find6: 1, asks6: 1, state: 'place', tried: {}, cur: null, on: null, idle: 0, beat: -2.3, hinted: 0, queue: [], back: 0, note: '', over: null, auto: null, waits: 0, fly: 0 });
    Object.assign(this, { started: true, holding: false, seq: [], prints: [], pairs: [], changes: [], offs: 0, stage: 0, taught: 0, memory: .55, paint: 0 }); /* what the rest of the game asks of any round */
    w.b.release(); if (w.sound.playing?.('table-keys')) w.sound.cue('off'); /* her tapping has to be heard by itself */ w.wind6 = null; w.play6 = 1;
    this.f0 = frame6(data.p0); this.place = { ...place6(w, 'find'), own: (w_, q) => this.stir(w_, q) }; this.place.z -= data.back || 0; /* it is all in the feet, and the slip would lie over them */ this.place.x += data.right || 0; /* or Casimir's walk takes her out of the picture */ this.startAt = this.stand = begins5(w, this.f0, this.place);
    this.tries = data.tries.map(t => ({ ...t, place: t.right ? this.place : { x: this.stand.x, z: this.stand.z, ref: t.frames[0], turn: t.turn || 0, scale: 1, own: t.step ? (w_, q) => shorter(w_, q, t) : null } })); const P = w.people?.Hedda; this.hed = P && !P.gone ? P : null; this.ruth = w.people?.Ruth || null; this.n = data.n;
  }
  stir(w, q) { if (!this.cur) bend6(w, q, Math.sin(w.t * 1.9) * .012); }
  now() { return null; } down() {} up() {} floor() {}
  owns() { return this.state !== 'place'; }
  get running() { return this.state === 'try' || this.state === 'found'; }
  get virtual() { return this.on ? { [this.on]: true } : {}; }
  get right() { return this.tries.find(t => t.right); }

  // ---- the hands: one arrow at a time, the last that went down ----
  key(k, on) {
    if (this.over || this.auto || this.state !== 'try' || !ARROWS.includes(k)) return; this.idle = 0; const t = this.tries.find(q => q.key === k);
    if (TUNE.pressMode) { if (on) this.on = this.on === k || !t ? null : k; return; } if (on) { if (t) this.on = k; } else if (this.on === k) this.on = ARROWS.find(a => HELD[a] && this.tries.some(q => q.key === a)) || null;
  }
  held() { if (this.auto) return this.right; if (!this.on) return null; if (!TUNE.pressMode && !HELD[this.on]) { this.on = null; return null; } return this.tries.find(t => t.key === this.on); }

  // ---- what is said: lettered beside whoever says it, and kept on the page. Two at most, one after the other ----
  tell(how) { const L = String(this.w.on.bark?.(this.id, how) || '').split(/\n+/).map(x => x.trim()).filter(Boolean); this.queue = L.map((s, i) => ({ s, t: i ? .7 + L[i - 1].split(/\s+/).length * .26 : 0 })); }
  speak(dt) { const q = this.queue[0]; if (!q || (q.t -= dt) > 0) return; this.queue.shift(); const m = q.s.match(/^([A-Z][A-Za-z]*):\s+(.*)$/), who = m ? m[1] : ''; this.w.says6 = who || this.w.says6; this.w.on.aloud?.(who, m ? m[2] : q.s); }
  look(at, up = 1.2) { const P = this.hed; if (P) P.b.look = at ? { x: at.x, y: up, z: at.z } : null; }

  here(dt) {
    if (this.came) return true; const w = this.w, P = this.hed, to = this.data.lean ? w.set.at.lean : w.set.at.middle; this.waits += dt; let ok = true;
    if (P && Math.hypot(P.b.x - to.x, P.b.z - to.z) > .15) { ok = false; P.path = null; if (!w.walks5?.Hedda) w.goes5('Hedda', { ...to, v: .8 }); } if (ok || this.waits > 14) this.came = 1; return !!this.came;
  }
  update(dt) {
    const w = this.w, b = w.b; this.speak(dt); if (this.over) { if (!this.done && this.state !== 'place') this.show(); return; } const here = this.here(dt);
    if (this.state === 'place') {
      const S = this.stand, dir = w.keys.left || w.keys.right; this.near = Math.abs(S.x - b.x) < .55; if (!this.auto && (!this.near || dir)) this.last_ = null; else if (step5(w, b, this.last_ ||= { ...S, v: 1.1 }, dt) && at5(b, S) && here) { this.state = 'try'; this.idle = 0; } return;
    }
    if (this.state === 'found') { this.fly = Math.min(1, this.fly + dt / .7); this.t += dt; if (this.cur && (this.t > 1.3 || !this.held() || this.auto)) { this.cur = null; this.rests = 1; } if (this.t > 2.6 && !this.cur) this.finish(); this.show(); return; }
    const c = this.held(); if (c && this.cur?.c !== c) { if (this.cur) this.home(); this.cur = { c, p: 0, v: 0 }; this.beat = 0; this.tap(0); this.note = ''; this.idle = 0; } else if (!c && this.cur) { const q = this.cur; if (!q.seen && q.p > .4) this.note = 'short'; this.home(); this.beat = -1.6; this.idle = 0; }
    this.tick(dt); const q = this.cur;
    if (q) {
      this.idle = 0; q.v += (1 - q.v) * (1 - Math.exp(-9 * dt)); q.p = Math.min(q.c.n, q.p + dt / this.pace * q.v); this.look(w.b, .9);
      if (q.c.right) { if (q.p >= q.c.n - .01) this.found(); } else if (!q.seen && q.p >= q.c.kill) { q.seen = 1; const n = this.tried[q.c.id] = (this.tried[q.c.id] || 0) + 1; this.tell(q.c.id + (n > 1 ? 2 : 1)); }
    } else { this.idle += dt; const wait = this.hinted ? 10 : Object.keys(this.tried).length ? 7 : 11; if (this.idle > wait && this.hinted < 2 && !this.queue.length) { this.hinted++; this.idle = 0; this.tell(this.hinted > 1 ? 'hint2' : 'hint'); this.look({ x: w.b.x - .3, z: w.b.z + .3 }, 0); } }
    this.show();
  }
  get pace() { return this.auto ? LEARN6 * .7 : LEARN6; }
  tick(dt) { // Ruth's fingers. By herself she goes round and round it, with a rest between. When Berit begins, she begins again with her
    const was = Math.floor(this.beat); this.beat += dt / this.pace * (this.cur ? this.cur.v : 1); const k = Math.floor(this.beat); if (k !== was && k >= 0 && k < this.n) this.tap(k); if (!this.cur && this.beat >= this.n + REST) { this.beat = 0; this.tap(0); }
  }
  tap(k) { const w = this.w, soft = this.data.quiet != null && k >= this.data.quiet; if (this.state !== 'try') return; w.tapped6 = w.t; tap6(w, k + 1, soft ? .06 : .26); }
  home() { this.cur = null; const b = this.w.b; this.place.small = 0; b.again6 = 1; } /* back to the pose, in half a second, wherever she had got to */
  found() { this.state = 'found'; this.t = 0; this.tell('right'); this.look(this.w.b, 2.3); /* the chin */ this.at6 = this.at6 || null; }
  finish(v = null) { if (this.over) return; const w = this.w; this.over = 'done'; w.keys.left = w.keys.right = false; w.b.marks6 = null; this.rests = 1; afterRest(w, .5, () => { this.done = w.t; this.look(null); this.o.finish(v); }); }

  show() {
    const b = this.w.b, q = this.cur, c = q?.c, k = q ? smooth(0, .5, q.p) : 0; if (c) c.place.small = MARK * k; b.marks6 = q ? { k } : null;
    if (q) this.began = 1; b.clip5 = { stands: !this.began && !this.taken && this.state === 'try' && this.beat < -1.7, rest: !!this.rests, f: !c ? this.f0 : c.right ? frame6(this.data.p0 + Math.min(q.p, c.n - .001)) : lerp(...c.frames, q.p / c.n), place: c ? c.place : this.place, own: this, loud: 0 };
  }
  mark() { if (this.over || this.auto) return; this.auto = true; if (this.state === 'place') { this.came = 1; this.near = 1; } }
  leave() { this.over = 'left'; this.done = this.w.t; this.w.b.marks6 = null; this.o.finish(null); }
  // a saved game: what has been tried stays crossed out, and she stands in the pose again
  kept() { return { over: !!this.over || !!this.auto || this.state === 'found', at: this.state !== 'place', tried: { ...this.tried }, hinted: this.hinted }; }
  take({ over, at, tried, hinted }) { const w = this.w; if (over) { this.over = 'done'; w.after_(.4, () => { this.done = w.t; this.o.finish(null); }); return; } this.tried = { ...tried }; this.hinted = Math.min(1, hinted || 0); if (at) { const S = this.stand; w.b.place(S.x, S.z, S.face); w.b.face = S.face; w.b.clip5Cut = true; this.state = 'try'; this.came = this.taken = 1; } }
  view() { const w = this.w, S = this.stand, L = [[{ x: S.x, z: S.z }, this.tries.some(t => t.turn) ? 1.45 : 1.15, .95]]; if (this.hed) L.push([this.hed.b, .5, .5]); return w.hold_(L, .46); }

  // ---- the slip ----
  saying() {
    if (this.over || this.auto) return ''; if (this.state === 'place') return this.near ? '' : aimed('Walk to the cross on the floor.', this.w.where?.dir); if (this.state === 'found') return 'That is what comes next.'; const press = TUNE.pressMode, Hold = press ? 'Press' : 'Hold', q = this.cur;
    if (q) return q.seen ? press ? `Press ${NAME[q.c.key]} again to go back.` : `Let go of ${NAME[q.c.key]}.` : press ? '' : `Keep holding ${NAME[q.c.key]}, to the end of it.`; const L = this.tries.filter(t => !this.tried[t.id]).map(t => NAME[t.key]), which = L.length > 1 ? L.slice(0, -1).join(', ') + ' or ' + L.at(-1) : L[0];
    if (this.note === 'short') return `You let go before the end of it. ${Hold} ${which}.`; return Object.keys(this.tried).length ? `Not that one. ${Hold} ${which}.` : `${Hold} ${which}, to try what comes next.`;
  }
  strip6() { return { say: this.saying(), B: this, on: this.state !== 'place' }; }
  paint6() { // from the left: how she stands now; the gap, as long as Ruth taps; and what could go into it, each under its arrow
    const H = 112, U = 25, X = 76, over = Math.max(this.n, ...this.tries.map(t => t.n)), C0 = X + over * U + 20, CW = 90, want = C0 + this.tries.length * CW + 2, [g, W] = sheet(want, H), w = this.w, q = this.cur, F = this.state === 'found', R = this.right, end = X + this.n * U; if (W < want) g.scale(W / want, W / want); /* a narrow window: all of it, smaller */
    text(g, 'now', 33, 14, `italic 14px ${fell}`, PALE6); mini(g, w, this.f0, 33, 88, .034, 0, INK6); text(g, 'like this', 33, 102, `12px ${rows}`, INK6);
    text(g, `Ruth: ${NUM[this.n]}`, X + 2, 14, `italic 14px ${fell}`, PALE6, 'left'); g.beginPath(); g.roundRect(X, 34, this.n * U, 70, 7); g.fillStyle = F ? SLIP6 : 'rgba(242,232,204,.35)'; g.fill(); g.setLineDash(F ? [] : [5, 4]); g.lineWidth = F ? 2.2 : 1.6; g.strokeStyle = F ? INK6 : '#8d7a5c'; g.stroke(); g.setLineDash([]);
    const beat = this.beat; for (let i = 0; i < this.n; i++) { const e = beat - i, lit = !F && e >= 0 && e < .55, s = this.data.quiet != null && i >= this.data.quiet; g.beginPath(); g.arc(X + (i + .5) * U, 25, lit ? 7 : s ? 3.4 : 5, 0, 7); g.fillStyle = lit ? RED6 : e >= 0 && beat < this.n + .4 && !F ? '#6f5f4b' : '#b7a684'; g.fill(); }
    if (!F) { if (q) { const to = X + q.p * U, bar = (a, b, c) => { g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); g.moveTo(a, 98); g.lineTo(b, 98); g.stroke(); }; bar(X + 4, Math.max(X + 4, Math.min(to, end - 3)), INK6); if (to > end) bar(end + 3, to, RED6); mini(g, w, w.b.clip5?.f ?? this.f0, X + this.n * U / 2, 92, .034, q.c.turn, '#5d5042'); } else text(g, '?', X + this.n * U / 2, 80, `32px ${rows}`, PALE6); }
    this.tries.forEach((t, i) => {
      const x = C0 + i * CW, on = q?.c === t, no = this.tried[t.id], gone = F && t.right, tip = this.hinted > 1 && t.right && !F; if (gone) return; g.globalAlpha = F ? .3 : no && !on ? .5 : 1; g.beginPath(); g.roundRect(x, 3, CW - 8, 101, 7); g.fillStyle = on ? '#4a3b2a' : SLIP6; g.fill(); g.lineWidth = tip ? 2.8 : 1.5; g.strokeStyle = tip ? RED6 : on ? INK6 : '#8d7a5c'; g.stroke(); const c = on ? '#fff7e4' : INK6;
      arrow(g, t.key, x + 18, 18, 23, c); mini(g, w, t.pic, x + CW / 2 + 7, 84, .035, t.turn, c); text(g, no ? t.who : TUNE.pressMode ? 'press' : 'hold', x + CW / 2 - 4, 98, `${no && t.who.length > 9 ? 12 : 13}px ${rows}`, c); if (no) { g.strokeStyle = RED6; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x + 16, 82); g.lineTo(x + CW - 22, 28); g.stroke(); } g.globalAlpha = 1;
    });
    if (F) { const i = this.tries.indexOf(R), k = smooth(0, 1, this.fly), x = lerp(C0 + i * CW + CW / 2, X + this.n * U / 2, k); mini(g, w, R.pic, x, lerp(84, 87, k), lerp(.035, .032, k), 0, INK6); if (k > .95) text(g, R.word, X + this.n * U / 2, 100, `${this.n > 5 ? 13 : 12}px ${rows}`, INK6); }
  }
}
function shorter(w, q, t) { const p = w.m.i.pelvis * 3, d = (q[p] - w.m.data[t.frames[0] * w.m.n * 3 + p]) * t.step; for (let i = 0; i < q.length; i += 3) q[i] -= d; }
// a small person out of one frame of the dance: enough to know the move by
const LIMBS = ['Shoulder Elbow Wrist Hand', 'Hip Knee Ankle Toe'].map(s => s.split(' '));
function mini(g, w, f, x, y, s, turn, c) {
  const m = w.m, I = m.i, D = m.data, o = Math.round(clamp(f, 0, m.frames - 1)) * m.n * 3, m0 = D[o + I.pelvis * 3], d = turn ? -1 : 1, P = n => [x + (D[o + I[n] * 3] - m0) * s * d, y - D[o + I[n] * 3 + 1] * s], path = (L, wd) => { g.lineWidth = wd; g.beginPath(); L.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.stroke(); };
  g.save(); g.strokeStyle = g.fillStyle = c; g.lineCap = g.lineJoin = 'round'; for (const a of 'lr') { path(LIMBS[0].map(n => P(a + n)), 2.7); path(LIMBS[1].map(n => P(a + n)), 3.8); } path([P('pelvis'), P('spine'), P('chest'), P('neck')], 7); path([P('lShoulder'), P('rShoulder')], 4); const h = P('head'); g.beginPath(); g.arc(h[0], h[1] - 1, 4.6, 0, 7); g.fill(); g.restore();
}
