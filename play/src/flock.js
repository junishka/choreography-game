// kind=flock: running in a crowd. The crowd is not in the way and it is not a score: it is a place to be in.
//   Everybody in it has a lane, a pace, and keeps off the back of whoever is in front. She has a lane too, and Up and Down change it.
//   In: two people or more within 1.7 m, and one on each side of her. Then she is painted and the clarinet is sure. Out: both thin.
//   While the arrow is held she goes at the pace of the people round her, by herself: nothing has to be pressed to keep up.
//   herring-over  over to the other stop, forwards, holding right.
//   herring-back  back again, holding left, with her face to the right. On eleven and twelve the count is called; on thirteen they all stop, and she with them if she lets go.
// Nothing can be failed. At LONGEST seconds either ends where it is.
// The numbers worth arguing about:
import { TUNE } from './tuning.js';
import { Body } from './body.js';
import { clamp, lerp, smooth, rng } from './draw.js';
import { stride, SUNG } from './clip.js';
import { passer, OLD_MAN } from './chapter2-people.js';
import { HELD, KEYS, row } from './phrase.js';

export const MANY = 26, LONGEST = 35, GAP = .62, NEAR = 1.7, PACE = [1.05, 1.5];
const LANES = [0, 3, 1, 4, 2, 5, 0, 1, 3, 6, 2, 0, 4, 1, 3, 2, 5, 0, 1, 2, 3, 0, 1, 2, 4, 6]; /* who is in which, 0 by the shops. Few are in front of her, or nobody would see her */
export const FLOCKS = { 'herring-over': { way: 1 }, 'herring-back': { way: -1 } };
const DEEP = .6; /* a metre of depth in the square is drawn deeper than it is */

export function crowd(w, where) { // forty people at the end of the line; twenty-six of them are in the picture. where: 'left' off the tram, 'right' at the other stop, 'home' back again
  const r = rng(31), L = w.set.lanes, C = w.crowd = { list: [], where, t: 0 };
  for (let i = 0; i < MANY; i++) {
    const lane = LANES[i], b = new Body(w.m, { scale: .93 + r() * .16, seed: i + 5 }), n = LANES.slice(0, i).filter(l => l === lane).length, z = L[lane] + (r() - .5) * .12; b.ground = w.b.ground;
    const x = where === 'left' ? 1.6 + n * 1.25 + r() * .7 : where === 'right' ? 10.6 + n * .95 + r() * .5 : 1.9 + n * 1.05 + r() * .6;
    b.place(x, z, where === 'home' ? .2 : 0); b.face = b.heading; b.t = r() * 9; b.phase = r(); C.list.push({ i, b, lane, z, v: lerp(...PACE, r()), back: i % 3 === 1, look: passer(i), wait: r() * .5, stuck: 0, off: (r() - .5) * .12 });
  } return C;
}
export function oldMan(w, x) { const b = new Body(w.m, { scale: .97, seed: 77 }); b.ground = w.b.ground; b.place(x, w.set.lanes[3], Math.PI); b.face = Math.PI; b.fold = b.want.fold = .12; return w.crowd.last = { i: 99, b, lane: 3, z: w.set.lanes[3], v: .62, look: OLD_MAN, old: 1 }; }

// everybody one step on. way: 1 to the right, -1 to the left, 0 standing. More: who else they have to keep off, as { b, lane }
export function flockOn(w, dt, way, others = []) {
  const C = w.crowd, L = w.set.lanes, all = [...C.list, ...others]; C.t += dt; let sum = 0; for (const p of C.list) sum += p.b.x; const mid = sum / C.list.length;
  for (const p of C.list) {
    const b = p.b, go = p.go ?? way; let v = 0; b.z += (L[p.lane] + p.off - b.z) * (1 - Math.exp(-2.5 * dt));
    if (go) {
      let gap = 9; for (const o of all) if (o !== p && o.lane === p.lane) { const d = (o.b.x - b.x) * go; if (d > 0 && d < gap) gap = d; } const end = go > 0 ? 7.31 + w.set.edge_(L[p.lane]) - .5 - (p.i % 5) * .5 : 7.31 - w.set.edge_(L[p.lane]) + .6 + (p.i % 5) * .5, left = (end - b.x) * go;
      v = Math.max(0, Math.min(p.v * clamp(1 + (mid - b.x) * go * .07, .75, 1.3), (gap - GAP) * 2.2, left * 2)); p.stuck = v < p.v * .5 && left > .8 ? p.stuck + dt : 0;
      if (p.stuck > 1.1) aside(w, p, all);
    }
    p.s = (p.s || 0) + clamp(v * go - (p.s || 0), -4 * dt, 4 * dt); if (Math.abs(p.s) < .03 && !go) p.s = 0; b.going = p.s; if (!p.s && p.turn != null) b.face = p.turn; stride(w, b, dt, p.s, p.back && go < 0 || p.old && 0);
    p.up = (p.up || 0) + ((p.toes ? .5 + .5 * Math.sin(w.t * 1.7 + p.i) : 0) - (p.up || 0)) * (1 - Math.exp(-5 * dt)); if (p.up > .02) rise(w, b, p.up * 70);
    if (w.t - (p.stepT || 0) > .55 && Math.abs(p.s) > .5) { p.stepT = w.t + p.i * .013 % .2; const d = Math.hypot(b.x - w.b.x, (b.z - w.b.z) * DEEP); if (d < 3 && w.t - (w.crowd.stepT || 0) > .085) { w.crowd.stepT = w.t; w.sound.foot('stone', .16 * (1 - d / 3)); } }
  }
}
function aside(w, p, all) { const L = w.set.lanes, free = l => l >= 0 && l < L.length && !all.some(o => o !== p && o.lane === l && Math.abs(o.b.x - p.b.x) < .8), o = p.i % 2 ? [1, -1] : [-1, 1], l = o.map(d => p.lane + d).find(free); if (l != null) p.lane = l; p.stuck = l != null ? 0 : .5; }
function rise(w, b, mm) { const I = w.m.i, low = [I.lToe * 3 + 1, I.rToe * 3 + 1], h = [I.lHeel * 3 + 1, I.rHeel * 3 + 1]; for (let i = 1; i < b.pose.length; i += 3) if (!low.includes(i)) b.pose[i] += h.includes(i) ? mm * 1.15 : mm; }

// the square empties, and it is seen to. They go in at the two doors of the tram at the left-hand stop, the nearest first and the old man last; the doors shut; both trams go; and for a moment there is nobody there.
//   doors: where they are, in metres, for the lane by the rails: asked every time, because the picture may be moving. done: once, when it is over or skipped
const BOARD = 3.5, STEP = .4; /* seconds until the last of them is at a door, and to step up and be in */
export class Leaving {
  constructor(w, doors, done) {
    Object.assign(this, { w, doors, done, t: 0, shut: 0, z: w.set.lanes[0] - .12 }); const C = w.crowd, D = doors(), all = [...C.list, ...(C.last ? [C.last] : [])], line = D.map(() => 0); this.all = all; this.left = all.length; this.look = { x: D[1], y: 1.4, z: this.z };
    const far = (p, d) => Math.hypot(D[d] - p.b.x, this.z - p.b.z); for (const p of all) p.door = !p.old && far(p, 0) < far(p, 1) ? 0 : 1;
    for (const p of all.slice().sort((a, z) => (a.old || 0) - (z.old || 0) || far(a, a.door) - far(z, z.door))) { const d = far(p, p.door), n = line[p.door]++, many = all.filter(q => q.door === p.door).length, at = p.old ? BOARD : Math.max(d / 2.1, .35 + n * (BOARD - .6) / many), v = clamp(d / at, 1.25, 2.1); p.beside = p.old ? 0 : (n % 3 - 1) * .2; p.v2 = p.old ? d / at : v; p.from = p.old ? 0 : Math.max(0, at - d / v); }
    w.b.look = this.look; if (w.people?.Casimir) w.people.Casimir.b.look = this.look;
  }
  update(dt) {
    const w = this.w, D = this.doors(); this.t += dt; let out = 0;
    for (const p of this.all) {
      const b = p.b; if (p.in >= STEP) continue; out++; const x = D[p.door] + p.beside, dx = x - b.x, dz = this.z - b.z, d = Math.hypot(dx, dz);
      if (p.in == null && this.t < p.from) { p.s = 0; stride(w, b, dt, 0, false); continue; }
      if (p.in == null && d > .07) { p.s = (p.s || 0) + clamp(p.v2 - Math.abs(p.s || 0), -5 * dt, 5 * dt); stride(w, b, dt, Math.min(Math.abs(p.s), d / dt), false, Math.atan2(dz, dx)); if (w.t - (p.stepT || 0) > .5 && w.t - (w.crowd.stepT || 0) > .085) { p.stepT = w.crowd.stepT = w.t; w.sound.foot('stone', .1); } continue; }
      p.in = (p.in || 0) + dt; const u = clamp(p.in / STEP); stride(w, b, dt, .5 * (1 - u), false, -Math.PI / 2); for (let i = 1; i < b.pose.length; i += 3) b.pose[i] += 330 * smooth(0, .7, u); p.fade = 1 - smooth(.25, 1, u); /* up the step, and in */
    }
    if (!out && !this.shut) { this.shut = this.t; w.crowd.list = []; w.crowd.last = null; w.sound.make('tram-door', { level: 1 }); }
    if (this.shut && !this.gone && this.t - this.shut > .3) { this.gone = this.t; w.trams.left.go = -1; w.trams.right.go = 1; w.sound.make('tram-leave', { level: 1 }); }
    if (this.gone && this.t - this.gone > 2.1) this.end();
  }
  end() { const w = this.w; if (w.leaving !== this) return; w.leaving = null; w.crowd = null; w.b.look = null; if (w.people?.Casimir) w.people.Casimir.b.look = null; this.done(); }
}

export class Flock {
  constructor(w, id, data, o) {
    Object.assign(this, { w, id, data, o, t: 0, inn: 0, inT: 0, outT: 0, frontT: 0, still: 0, told: {}, way: data.way, call: 0, over: null, auto: null });
    Object.assign(this, { started: true, holding: false, seq: [], prints: [], pairs: [], changes: [], offs: 0, stage: 0, taught: 0, memory: .4, paint: 0 });
    if (!w.crowd) crowd(w, data.way > 0 ? 'left' : 'right'); w.crowd.where = 'going'; const L = w.set.lanes, b = w.b; this.lane = L.reduce((a, z, i) => Math.abs(z - b.z) < Math.abs(L[a] - b.z) ? i : a, 0);
    for (const p of w.crowd.list) { p.toes = 0; p.turn = null; p.stuck = 0; }
    this.cas = w.people?.Casimir; if (this.cas) { this.cas.path = null; this.c = { b: this.cas.b, lane: Math.max(0, this.lane - 1), v: 1.7, s: 0, past: 0 }; }
    if (data.way < 0) { b.release(); const order = w.crowd.list.slice().sort((a, z) => a.b.x - z.b.x); order.forEach((p, i) => { p.go = 0; p.wait = .15 + i / order.length * .8; }); } else for (const p of w.crowd.list) { p.go = 0; p.wait *= 1.4; }
    w.said = null; w.sound.memory(.5);
  }
  now() { return null; } down() {} up() {} floor() {}
  owns() { return true; } // the arrows are for the crowd
  key(k, on) { if (!on || this.over || this.auto) return; if (k === 'up') this.lane = Math.max(0, this.lane - 1); if (k === 'down') this.lane = Math.min(this.w.set.lanes.length - 1, this.lane + 1); if (TUNE.pressMode && (k === 'left' || k === 'right')) this.on = this.on === k ? null : k; }
  held(k) { return TUNE.pressMode ? this.on === k : !!HELD[k]; }
  say(k) { if (!this.told[k]) { this.told[k] = 1; this.w.remark(this.id, k); } }
  update(dt) {
    const w = this.w, b = w.b, C = w.crowd, L = w.set.lanes, me = { b, lane: this.lane }; this.t += dt; if (this.over) { flockOn(w, dt, 0, [me]); stride(w, b, dt, this.vx = Math.abs(this.vx || 0) < .05 ? 0 : this.vx * Math.exp(-5 * dt), this.data.way < 0); if (this.c) stride(w, this.cas.b, dt, this.c.s *= Math.exp(-5 * dt), false); return; }
    for (const p of C.list) if (p.wait > 0 && (p.wait -= dt) <= 0) p.go = undefined;
    const z = L[this.lane]; b.z += clamp(z - b.z, -1.3 * dt, 1.3 * dt);
    // ---- where she is among them ----
    let near = 0, ahead = 0, l = 0, r = 0; for (const p of C.list) { const dx = p.b.x - b.x, d = Math.hypot(dx, (p.b.z - b.z) * DEEP); if (dx * this.way > .1) ahead++; if (d < NEAR) { near++; if (dx < 0) l++; else r++; } if (d < .35) { if ((p.near = (p.near || 0) + dt) > .5) { p.near = 0; p.stuck = 0; aside(w, p, [...C.list, me]); } } else p.near = 0; }
    const is = near > 1 && l && r; this.inn += ((is ? 1 : 0) - this.inn) * (1 - Math.exp(-3 * dt)); this.memory = .75 - .65 * this.inn; w.sound.memory(this.memory); if (is) { this.inT += dt; this.outT = 0; } else if ((this.outT += dt) > 3) this.say('off2');
    this.frontT = ahead ? 0 : this.frontT + dt; if (this.frontT > 2) { if (this.data.way > 0) this.say('off1'); const s = this.vx || 0; if (Math.abs(s) > .5 && !this.call && this.data.way > 0) this.way = Math.sign(s); } else if (this.way !== this.data.way && this.t > 12) this.way = this.data.way; /* in front of them all, she is the one they follow, for as long as she is */
    const moving = Math.abs(this.vx || 0) > .3; this.still = moving ? 0 : this.still + dt; if (this.still > 9) this.say('help'); if (this.data.way > 0 && this.still > 2.5 && this.t > 4 && near > 1) this.say('off3');
    this.go(dt, C); if (this.data.way < 0) this.back(C);
    flockOn(w, dt, this.stopped ? 0 : this.way, this.c ? [me, this.c] : [me]); if (this.c) this.casimir(dt);
    if (this.data.way > 0) { const there = C.list.filter(p => p.b.x > w.set.over - 1.2).length; if (b.x > w.set.over && there > C.list.length * .6 || this.t > LONGEST) this.end(); }
  }
  pace(C) { // as fast as the six nearest her are going, and a little more or less until she is level with them
    const b = this.w.b, N = C.list.map(p => [Math.abs(p.b.x - b.x), p]).sort((a, z) => a[0] - z[0]).slice(0, 6).map(q => q[1]); let v = 0, x = 0; for (const p of N) { v += Math.abs(p.s || 0) / N.length; x += p.b.x / N.length; } return clamp(v + (x - b.x) * this.data.way * .6, .9, 1.9);
  }
  go(dt, C) { // held, or M: it is done for her
    const w = this.w, b = w.b, way = this.data.way, k = this.auto ? this.stopped ? 0 : way : (this.held('right') ? 1 : 0) - (this.held('left') ? 1 : 0), v = this.blocked ? 0 : k * (k === way ? this.pace(C) : 1.2); this.k = k;
    this.vx = (this.vx || 0) + clamp(v - (this.vx || 0), -6 * dt, 6 * dt); if (!k && Math.abs(this.vx) < .05) this.vx = 0; const e = w.set.edge_(b.z) - .5, x = b.x + this.vx * dt; if (x < w.set.middle - e && this.vx < 0 || x > w.set.middle + e && this.vx > 0) this.vx = 0;
    if (way < 0) b.face = .15; stride(w, b, dt, this.vx, way < 0 && this.vx < 0); w.prints.length = 0; if (Math.abs(this.vx) > .4 && w.t - (this.stepT || 0) > .5) { this.stepT = w.t; w.sound.foot('stone', .4); }
  }
  back(C) {
    const w = this.w, b = w.b, k = this.k;
    let sum = 0; for (const p of C.list) sum += p.b.x; const mid = sum / C.list.length, home = w.set.home;
    if (!this.call && (mid < home + 2.6 || this.t > LONGEST - 6)) { this.call = this.t; w.sound.make('knuckle', { level: .4 }); } const c = this.c13 = this.call ? 11 + (this.t - this.call) / SUNG : 0; if (c >= 12 && !this.twelve) { this.twelve = 1; w.sound.make('knuckle', { level: .4 }); }
    if (c >= 13 && !this.stopped) { this.stopped = this.t; for (const p of C.list) { p.go = null; p.turn = .1 + (p.i % 4) * .07; } this.way = 0; }
    if (this.stopped) { const s = this.t - this.stopped; if (!k && !this.looked) { this.looked = this.t; b.look = { x: b.x + 4, y: 1.5, z: b.z }; } if (k && !this.looked) { if (s > .5) this.say('off2'); if (s > 1.2 && !this.blocked) { this.blocked = 1; this.say('off3'); } if (s > 5) this.looked = this.t; } if (this.looked && this.t - this.looked > 1.7) this.end(); }
  }
  casimir(dt) { // ahead of them all on the way over, except at the shop window. On the way back he comes past twice, in the next lane, and gives it up if she stays beside him
    const w = this.w, c = this.c, b = this.cas.b, me = w.b, L = w.set.lanes, d = (me.x - b.x) * this.data.way; let v = 0;
    if (this.data.way > 0) { const shop = Math.abs(b.x - 8.7) < .5 && this.t < 14; c.lane = b.x > 6.5 && b.x < 9.4 ? 0 : 2; v = shop && (c.shop = (c.shop || 0) + dt) < 2.6 ? .12 : b.x > w.set.over + 1.6 ? 0 : d > 1.5 ? 2 : 1.55; b.look = shop ? { x: 8.9, y: 1.5, z: 0 } : null; }
    else if (!this.stopped && this.t > .6) { c.lane = clamp(this.lane + (this.lane > 2 ? -1 : 1), 0, L.length - 1); const beside = Math.abs(me.x - b.x) < .6; if (beside && Math.abs(this.vx || 0) > .8) c.with = (c.with || 0) + dt; if (c.with > 2.2) c.gave = 1; if (c.gave) v = clamp(1.5 + d * 1.6, 0, 2.4); else { if (!c.fast && d > 1.2 && c.past < 2) c.fast = 1; if (c.fast && d < -1.3) { c.fast = 0; c.past++; this.say('off1'); } v = c.fast ? 2.35 : d > .4 || c.past > 1 ? 1.3 : .75; } }
    if (this.stopped) b.face = .2; c.s += clamp(v * this.data.way - c.s, -5 * dt, 5 * dt); b.z += (L[c.lane] - .1 - b.z) * (1 - Math.exp(-2.2 * dt)); b.x = clamp(b.x, .5, 14); b.going = c.s; stride(w, b, dt, Math.abs(c.s) < .04 ? 0 : c.s, this.data.way < 0 && !c.fast);
  }
  end() { // the crowd has got there. Whoever is left behind is with them when the picture comes back
    if (this.over) return; const w = this.w; this.over = 'done'; w.keys.left = w.keys.right = false; const left = this.data.way > 0 ? w.b.x < w.set.over - 1 : w.b.x > w.set.home + 3.6, go = () => { if (this.data.way > 0) for (const p of w.crowd.list) p.toes = p.i % 3 ? 1 : 0; w.after_(1.3, () => { this.done = w.t; w.crowd.where = this.data.way > 0 ? 'right' : 'home'; w.flockSure = clamp(this.inT / Math.max(8, this.t)); w.b.release(); this.o.finish(null); }); };
    if (left) w.cut(() => { w.b.place(this.data.way > 0 ? w.set.over + .3 : w.set.home + 1.2, w.b.z, .15); w.b.face = .15; go(); }, .6); else go(); }
  mark() { if (!this.over && !this.auto) this.auto = 1; }
  leave() { this.over = 'left'; this.done = this.w.t; this.o.finish(null); }
  kept() { return { over: !!this.over || !!this.auto }; }
  take({ over }) { if (!over) return; this.over = 'done'; const w = this.w; crowd(w, this.data.way > 0 ? 'right' : 'home'); w.b.place(this.data.way > 0 ? w.set.over + .3 : w.set.home + 1.2, w.set.lanes[4], .15); w.after_(.4, () => { this.done = w.t; this.o.finish(null); }); }
  view() { return null; }
  strip() {
    const c = this.c13 || 0, n = Math.min(13, Math.floor(c)), press = TUNE.pressMode, A = this.data.way < 0 ? '←' : '→', off = press ? `Press ${A} again to let go.` : 'Let go.';
    return { list: c ? row(KEYS, 11, 13, n, i => i < n) : [], say: this.over || this.auto || this.looked ? '' : c >= 13 ? off : c && this.k ? press ? '' : `Keep holding ${A}.` : this.still > 1.5 ? `${press ? 'Press' : 'Hold'} ${A} and go with them.` : '' };
  }
}
