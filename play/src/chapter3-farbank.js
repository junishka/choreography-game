// kind=far (far-bank): the second look through Noor's binoculars, under the crane, at nearly eleven. The whole stage is what Berit sees: the far bank at night, through the two barrels.
// The arrows move the view, left and right and up and down, only while they are held. When it rests on a thing for a moment there is a line about it (story/chapter3.ink, bark_crane_quay, far-...). Space puts them down, and picks them up again.
// It ends when she has found the lit window and stays on it, or comes back to it: at eleven it goes dark.
//   tellFar(w, l)       before every line: act glasses-out, glasses-take, glasses-back
//   waitFar(w, l)       the line after they are given back waits until Noor has them: a gate for before3() in chapter3.js
//   farbank3(w, dt)     every frame: what the two of them do with the binoculars, and how far the night is open
//   farNoor(w, N)       Noor's hands while she has them. True: nobody else sets her hands
//   farCovers(w), drawFar(w, g)   the look itself, drawn in the place of the stage
// w.shown.far is where the binoculars are: 'offer' (Noor holds them out), 'take', 'hold' (Berit has them), 'back', or null. It, w.carry and what Noor holds are in the saved game, and the round keeps the rest
import { ART, ok } from './art.js';
import { HOLD } from './handling.js';
import { TUNE } from './tuning.js';
import { HELD3 } from './chapter3-phrase.js';
import { canvas, clamp, lerp, smooth, noise } from './draw.js';

// ---- where everything is, in the pixels of the picture (2000 wide: play/art/chapter3/far-bank.jpg). For another picture, only this ----
const PIC = 'far-bank', WIDE = 2000, ZOOM = 2.35; /* ZOOM: how many times as tall as the stage the picture is */
const START = [1010, 430]; /* where she first looks: between things */
const THINGS = { /* x, y, and how near to it the middle of the view must rest */
  bridge: [197, 335, 62], /* far off, with its two leaves up */
  tram: [255, 528, 82],
  ferry: [642, 706, 88],
  fox: [1080, 575, 66],
  hospital: [1880, 490, 105],
  window: [1373, 455, 58],
};
const GLASS = { box: [1363, 449, 20, 34], from: [26.4, .6], glow: [1373, 463, 40] }; /* the lit window with its frame; how far off the dark window is that it is made to match; and the light it throws on the bricks */

const CLEAR = [720, 1160]; /* columns of the quay's picture: she stands there to hand them over, clear of the crane's legs */
const ID = 'binoculars', REST = .55, STAY = 3.4, BACK = 1.1, SOONEST = 11, HINT = 8.5, GAP = 2.4, DARK = 1.1; /* seconds: resting on a thing before it is seen. Staying on the window until eleven, or coming back to it. No eleven before this. Finding nothing, with the view at rest, before there is a hint. Between two lines. In the dark before they can be put down: the line about it comes first */
const both = (x, y, z, curl = .7) => ({ l: { p: [x, y, -z], dir: [.75, .45, .35], palm: [-.1, .2, 1], curl }, r: { p: [x, y, z], dir: [.75, .45, -.35], palm: [-.1, .2, -1], curl } });
const JACKET = both(.17, 1.16, .05), GIVE = both(.40, 1.10, .07);
const quay = w => w.set.id === 'crane-quay' && w.shown?.far, noor = w => { const N = w.people?.Noor; return N && !N.gone ? N : null; };
const state = w => w.far3 ||= { t: 0, v: 0, open: 0, x: START[0], y: START[1], dark: 0, fade: 0, hint: 0, shot: 0 };
const between = (a, b) => b.x >= a.x ? 0 : Math.PI, side = w => { const N = noor(w); return N && N.b.x > w.b.x ? -1 : 1; }; /* she looks out over the river on the side where Noor isn't */

export function tellFar(w, l) {
  const S = w.shown ||= {}, act = l.tags.act; if (w.set.id !== 'crane-quay') return;
  if (act === 'glasses-out') { S.far = 'offer'; w.far3 = null; }
  if (act === 'glasses-take') S.far = w.carry === ID ? 'hold' : 'take';
  if (act === 'glasses-back') S.far = w.carry === ID ? 'back' : null;
  if (act === 'lights-out' && S.far) { S.far = null; w.eyes = 0; w.far3 = null; if (w.carry === ID) w.carry = null; }
}
export function waitFar(w, l) { return quay(w) === 'back' && l.tags.act !== 'glasses-back' ? { quiet: 1, test: () => !w.shown.far } : null; }

function inHands(w, up) { const b = w.b, H = HOLD[up ? 'eyes' : 'glasses']; b.task = null; b.hands = H; w.eyes = up; for (const c of 'lr') { b.handW[c] = 1; b.grip[c] = { ...H[c], w: 1, p: b.toLocal(H[c]) }; } } /* a game opened again: they are there from the first frame */

export function farbank3(w, dt) {
  const at = quay(w); if (!at) { if (w.far3) { w.far3 = null; const e = document.getElementById('said'); if (e) e.style.visibility = ''; } return; }
  const S = w.shown, F = state(w), b = w.b, N = noor(w), nb = N?.b, B = w.bout instanceof Far ? w.bout : null; F.t += dt;
  if (!nb) return;
  if (at === 'offer' || at === 'take') {
    if (!F.came) { if (N.hold === ID) { F.came = 1; F.out = 9; } else { F.came = 1; F.out = 0; const PX = w.set.pixel[0], x = clamp(b.x + (Math.sign(nb.x - b.x) || -1) * 1.05, PX(CLEAR[0]), PX(CLEAR[1])); if (Math.abs(nb.x - x) > .35 || Math.abs(nb.z - b.z) > .5) w.goes3('Noor', { x, z: b.z, v: 1.2 }); } }
    if (w.walks3?.Noor) return;
    F.out += dt; nb.face = between(nb, b); if (F.out > .55 && !F.given) N.hold = ID; /* out of her jacket */
    if (at === 'offer') { F.side ||= Math.sign(b.x - nb.x) || 1; if ((b.x - nb.x) * F.side < .6) { b.x = nb.x + .6 * F.side; b.vx = 0; } } /* she is in the way, and stays there: she is holding something out */
  }
  if (at === 'take' && !b.task && !w.path && F.out > 1.3 && !F.given) {
    b.face = between(b, nb); b.look = { x: nb.x, y: 1.3, z: nb.z }; if (Math.abs(Math.atan2(Math.sin(b.face - b.heading), Math.cos(b.face - b.heading))) > .3) return;
    F.given = 1; pass(w, b, nb, 1, () => { N.hold = null; w.carry = ID; w.sound.make('knuckle', { level: .3 }); }, () => { S.far = 'hold'; });
  }
  if (at === 'back' && !b.task && F.v <= 0 && !F.given2) {
    if (w.eyes) { w.eyes = 0; lower(b); return; }
    b.face = between(b, nb); b.look = { x: nb.x, y: 1.3, z: nb.z }; nb.face = between(nb, b); if (Math.abs(Math.atan2(Math.sin(b.face - b.heading), Math.cos(b.face - b.heading))) > .3) return;
    F.given2 = 1; F.away = 0; pass(w, b, nb, 0, () => { w.carry = null; N.hold = ID; F.away = .01; w.sound.make('knuckle', { level: .3 }); }, () => {});
  }
  if (F.away) { F.away += dt; if (F.away > .75) N.hold = null; if (F.away > 1.15 && !b.task) { S.far = null; b.face = b.look = null; b.hands = { l: null, r: null }; } }
  // up to her eyes, and down again
  if (at === 'hold') {
    const up = B && !B.down_ && B.over !== 'done' ? 1 : 0;
    if (up) { b.face = side(w) > 0 ? -.36 : Math.PI + .36; b.look = { x: b.x + Math.cos(b.face) * 5, y: 1.6, z: b.z + Math.sin(b.face) * 5 }; } else if (F.v <= .3) { b.face = side(w) > 0 ? .3 : Math.PI - .3; b.look = { x: nb.x, y: 1.5, z: nb.z }; }
    if (!b.task && up && !w.eyes) { w.eyes = 1; const H = HOLD.eyes; b.do({ len: .8, at: [[.8, () => {}]], r: [[.8, H.r]], l: [[.8, H.l]] }); }
    if (!b.task && !up && w.eyes && F.v < .45) { w.eyes = 0; lower(b); }
  }
  const open = at === 'hold' && w.eyes && !(b.task && b.task.t < .62) && B && !B.down_ && B.over !== 'done'; F.v = clamp(F.v + (open ? dt / .95 : -dt / .7)); /* the dark first, and then the night in it */
  { const e = document.getElementById('said'); if (e) e.style.visibility = F.v > .25 ? 'hidden' : ''; } /* there is no head in the picture for it to stand beside */
  if (F.dark) S.farDark = 1; /* and on the river behind them, too */
  F.fade = clamp(F.fade + (F.dark ? dt / .09 : -1)); /* a switch, and not a sunset */
}
const lower = b => { const H = HOLD.glasses; b.do({ len: .7, r: [[.7, H.r]], l: [[.7, H.l]] }); };
function pass(w, b, nb, take, swap, then) { // from hands to hands. They meet between the two of them, a barrel in each hand
  const d = clamp(Math.hypot(nb.x - b.x, nb.z - b.z) - .42, .34, .56), G = both(d, 1.10, .085), H = HOLD.glasses, t = {}; for (const c of 'lr') t[c] = take ? [[.55, { ...G[c], curl: .25 }], [.78, G[c]], [1.4, H[c]]] : [[.55, G[c]], [.72, { ...G[c], curl: .2 }], [1.2, null]];
  b.do({ len: take ? 1.4 : 1.2, ...t, at: [[take ? .72 : .66, swap]], then });
}

export function farNoor(w, N) {
  const at = quay(w), F = w.far3; if (!at || !F) return false; const nb = N.b;
  if (at === 'offer' || at === 'take') nb.hands = F.out > .7 && N.hold === ID ? GIVE : F.out > 0 ? JACKET : { l: null, r: null };
  else if (at === 'back') nb.hands = F.away > .25 ? F.away > .9 ? { l: null, r: null } : JACKET : F.given2 ? GIVE : { l: null, r: null };
  else nb.hands = { l: null, r: null };
  if (at === 'hold') nb.face = side(w) > 0 ? .25 : Math.PI - .25; return true;
}

export class Far {
  constructor(w, id, data, o) {
    Object.assign(this, { w, id, data, o, t: 0, over: null, auto: null, down_: 0, found: {}, clock: 0, idle: 0, rest: 0, on: null, stay: 0, left: 0, said: -9, vx: 0, vy: 0, latch: {}, after: 0, gone: 0, still: 0 }); /* gone: how far she has moved the view, in the picture's pixels; still: for how long she has not */
    Object.assign(this, { started: true, holding: false, seq: [], prints: [], pairs: [], changes: [], offs: 0, stage: 0, taught: 0, memory: .4, paint: 0 });
    this.F = state(w); w.path = null; w.b.release();
  }
  now() { return null; }
  owns() { return true; }
  floor() {}
  up() {}
  down() { // the one button
    if (this.over || this.auto || this.F.v < 1 && !this.down_ || this.w.b.task) return;
    if (this.down_) { this.down_ = 0; return; }
    if (this.F.dark) { this.enough = 1; return; } /* not lost if it is early: update() does it when the time comes */
    this.down_ = 1; this.vx = this.vy = 0; this.latch = {}; this.w.after_(.8, () => { if (this.down_) this.w.remark('far-bank', 'early'); });
  }
  key(k, on) { if (on && TUNE.pressMode && /left|right|up|down/.test(k)) { const a = /left|right/.test(k) ? 'x' : 'y'; this.latch[a] = this.latch[a] === k ? null : k; } }
  held(k) { return TUNE.pressMode ? this.latch.x === k || this.latch.y === k : !!HELD3[k]; }

  room() { const w = this.w, q = frame(w), [hx, hy] = [(q.off + q.R) / q.s, q.R / q.s]; return { x: [hx, WIDE - hx], y: [hy, q.tall - hy] }; } /* the picture ends where her view of it does */
  goal(n) { const T = THINGS[n], R = this.room(); return [clamp(T[0], ...R.x), clamp(T[1], ...R.y)]; } /* what is at the very end of it is seen without being in the middle */
  far(n) { const [x, y] = this.goal(n); return Math.hypot(x - this.F.x, y - this.F.y); }

  update(dt) {
    const w = this.w, F = this.F = state(w); this.t += dt; if (this.over) return;
    if (this.auto) { this.auto += dt; F.dark = 1; if (this.auto > 1.2) this.end(); return; }
    if (F.v < 1) return; this.clock += dt;
    const R = this.room(), ax = +this.held('right') - +this.held('left'), ay = +this.held('down') - +this.held('up'), fast = HELD3.shift ? 1.7 : 1, ease = 1 - Math.exp(-(ax || ay ? 3.6 : 7) * dt), n = ax && ay ? .74 : 1;
    this.vx += (ax * 250 * fast * n - this.vx) * ease; this.vy += (ay * 190 * fast * n - this.vy) * ease; if (!ax && Math.abs(this.vx) < 2) this.vx = 0; if (!ay && Math.abs(this.vy) < 2) this.vy = 0;
    const x = clamp(F.x + this.vx * dt, ...R.x), y = clamp(F.y + this.vy * dt, ...R.y); if (x !== F.x + this.vx * dt) this.vx = 0; if (y !== F.y + this.vy * dt) this.vy = 0; { const d = Math.hypot(x - F.x, y - F.y); this.gone += d; this.still = d > .01 ? 0 : this.still + dt; } F.x = x; F.y = y;
    if (this.later && w.t - this.said > 2.1) { w.say(this.later); this.later = ''; }
    if (F.dark) { this.after += dt; this.F.hint = Math.max(0, F.hint - dt); if (this.after > (this.enough ? DARK : 7)) this.end(); return; }

    // what she is looking at
    const near = Object.keys(THINGS).filter(n => this.far(n) < THINGS[n][2]).sort((a, b) => this.far(a) - this.far(b))[0] || null, calm = Math.hypot(this.vx, this.vy) < 60;
    if (near !== this.on) { if (this.on === 'window' && this.found.window) this.left = 1; this.on = near; this.rest = 0; }
    if (near && calm) this.rest += dt; else if (!near) this.rest = 0;
    if (this.still) this.idle += dt; /* not while she is moving the view. What it had got to is kept, so a hint that is there stays while she goes after it */
    if (near && !this.found[near] && this.rest > REST && w.t - this.said > GAP) { this.found[near] = 1; this.idle = 0; this.stay = 0; this.speak('far-' + near, 'look'); }
    if (near === 'window' && this.found.window) { this.stay += dt; const wait = this.left ? BACK : STAY; if (this.stay > wait && this.rest > .4 && this.clock > SOONEST && w.t - this.said > 3.2) { F.dark = 1; this.after = 0; w.after_(.7, () => this.speak('far-window', 'eleven')); } } else this.stay = 0;
    F.hint = clamp(F.hint + (this.idle > HINT && !(near === 'window') ? dt / 1.6 : -dt / .5)); if (near === 'window' && this.stay > STAY && this.clock < SOONEST - 3 && !this.told) { this.told = 1; w.remark('far-bank', 'early'); this.said = w.t; } /* she went straight to it and there is a long time to wait: Noor says that it isn't eleven yet */
    if (F.hint <= 0 || !F.to) F.to = this.next();
  }
  next() { // where the hint is: the nearest thing she has not seen, and when she has seen them all, the window
    const left = Object.keys(THINGS).filter(n => !this.found[n]), n = left.sort((a, b) => this.far(a) - this.far(b))[0] || 'window'; return n;
  }
  speak(what, how) { const w = this.w; w.next = ''; w.remark(what, how); this.later = w.next; w.next = ''; this.said = w.t; }
  end() { if (this.over) return; this.over = 'done'; this.w.after_(.62, () => { this.done = this.w.t; this.o.finish(null); }); } /* they come down as Noor says it */
  mark() { if (this.over || this.auto) return; this.auto = .01; this.down_ = 0; this.later = ''; this.w.next = ''; this.found.window = 1; this.speak('far-window', 'eleven'); }
  leave() { this.over = 'left'; this.done = this.w.t; this.o.finish(null); }
  kept() { const F = this.F; return { over: !!this.over || !!this.auto, x: F.x, y: F.y, dark: F.dark, found: Object.keys(this.found), down: this.down_, left: this.left, clock: this.clock }; }
  take({ over, x, y, dark, found, down, left, clock }) { // a game opened again in the middle of it: they are at her eyes, and she sees what she saw
    const w = this.w, F = Object.assign(state(w), { x: x ?? START[0], y: y ?? START[1], dark: dark || 0, fade: dark ? 1 : 0, came: 1, given: 1 }), N = noor(w); this.F = F;
    if (w.carry !== ID && !(found?.length || clock)) { F.came = F.given = 0; return; } /* she had not got them yet */
    w.carry = ID; w.shown.far = 'hold'; if (N) N.hold = null; for (const n of found || []) this.found[n] = 1; Object.assign(this, { down_: down || 0, left: left || 0, clock: clock || 0, after: dark ? 2 : 0, gone: found?.length ? 999 : 0 });
    w.b.heading = side(w) > 0 ? -.36 : Math.PI + .36; inHands(w, down || over ? 0 : 1); F.v = down || over ? 0 : 1; if (over) { this.over = 'done'; F.dark = 1; w.after_(.4, () => { this.done = w.t; this.o.finish(null); }); }
  }
  view() { const N = noor(this.w); return this.w.hold_([[this.w.b, .9, .9], ...(N ? [[N.b, .9, .9]] : [])], .42); }
}

// the slip at the top. What it says goes with what space does just then
const slip3 = (w, hold) => { const B = w().bout; return !(B instanceof Far) ? '' : B.down_ ? 'Press space to look again.' : B.F.dark ? (B.after > DARK ? 'Press space to put them down.' : '') /* not before space does it */ : B.F.v < 1 ? '' /* they aren't at her eyes yet, and no key does anything */ : !Object.keys(B.found).length ? (hold ? 'Hold ← → ↑ ↓ to look along the bank. Let go on a thing to see what it is.' : 'Press ← → ↑ ↓ to look along the bank, and again to stop on a thing and see what it is.') : hold ? 'Hold ← → ↑ ↓ to look along the bank. Press space to put them down.' : 'Press ← → ↑ ↓ to look along the bank, and again to stop. Press space to put them down.'; };
export const howFar = w => ({ get hold() { return slip3(w, 1); }, get press() { return slip3(w, 0); } });

// ---- the look ----
function frame(w) { const H = w.H, W = w.W, A = ART[PIC], tall = A?.ready ? A.img.height / A.img.width * WIDE : 857, s = ZOOM * H / tall, R = Math.min(H * .5, W * .345); return { s, tall, R, off: Math.min(R * .62, W / 2 - R - 4) }; }
export const farCovers = w => !!w.far3 && w.far3.v >= 1;

let mask = null, night = null;
function barrels(w, q) { // black, with the two round holes in it, soft at the edge
  const key = [w.W, w.H, w.d].join(); if (mask?.key === key) return mask.c; const c = canvas(w.W * w.d, w.H * w.d), g = c.getContext('2d'); g.scale(w.d, w.d); g.fillStyle = '#080807'; g.fillRect(0, 0, w.W, w.H); g.globalCompositeOperation = 'destination-out';
  for (const o of [-1, 1]) { const x = w.W / 2 + o * q.off, y = w.H / 2, G = g.createRadialGradient(x, y, q.R * .74, x, y, q.R); G.addColorStop(0, 'rgba(0,0,0,1)'); G.addColorStop(.45, 'rgba(0,0,0,.86)'); G.addColorStop(.8, 'rgba(0,0,0,.3)'); G.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = G; g.beginPath(); g.arc(x, y, q.R, 0, 7); g.fill(); }
  mask = { key, c }; return c;
}
function unlit(img) { // the window with its light out: the glass of the dark one beside it, in its own frame, and no light on the bricks round it
  if (night) return night; const n = img.width / WIDE, [gx, gy, r] = GLASS.glow, [x, y, wd, h] = GLASS.box, x0 = gx - r, y0 = gy - r, m = 4, c = canvas(2 * r * n * m, 2 * r * n * m), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.scale(n * m, n * m); g.translate(-x0, -y0);
  const put = (q, dx, dy) => q.drawImage(img, x0 * n, y0 * n, 2 * r * n, 2 * r * n, x0 - dx, y0 - dy, 2 * r, 2 * r); put(g, 0, 0);
  const p = canvas(c.width, c.height), q = p.getContext('2d'); q.imageSmoothingQuality = 'high'; q.scale(n * m, n * m); q.translate(-x0, -y0); q.filter = `blur(${1.1 * n * m}px)`; q.fillRect(x + 1, y + 1, wd - 2, h - 2); q.filter = 'none'; q.globalCompositeOperation = 'source-in';
  q.drawImage(img, (x - 4 + GLASS.from[0]) * n, (y - 4 + GLASS.from[1]) * n, (wd + 8) * n, (h + 8) * n, x - 4, y - 4, wd + 8, h + 8); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(10,12,22,.26)'; q.fillRect(x - 4, y - 4, wd + 8, h + 8);
  const L = g.createRadialGradient(gx, gy, 4, gx, gy, r); L.addColorStop(0, '#8b93a6'); L.addColorStop(.55, '#a9afbd'); L.addColorStop(1, '#ffffff'); g.globalCompositeOperation = 'multiply'; g.fillStyle = L; g.fillRect(x0, y0, 2 * r, 2 * r); g.globalCompositeOperation = 'source-over'; g.drawImage(p, x0, y0, 2 * r, 2 * r);
  g.globalCompositeOperation = 'destination-in'; const E = g.createRadialGradient(gx, gy, r * .8, gx, gy, r); E.addColorStop(0, '#000'); E.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = E; g.fillRect(x0, y0, 2 * r, 2 * r); return night = { c, x: x0, y: y0, w: 2 * r };
}

export function drawFar(w, g) {
  const F = w.far3; if (!F || F.v <= 0) return; const { W, H, t } = w, A = ART[PIC], q = frame(w), s = q.s, a = smooth(.38, 1, F.v), B = w.bout instanceof Far ? w.bout : null;
  g.save(); g.globalAlpha = smooth(0, .4, F.v); g.fillStyle = '#080807'; g.fillRect(0, 0, W, H);
  if (a > 0 && A?.ready) {
    g.globalAlpha = a; g.save(); g.beginPath(); for (const o of [-1, 1]) { g.moveTo(W / 2 + o * q.off + q.R, H / 2); g.arc(W / 2 + o * q.off, H / 2, q.R, 0, 7); } g.clip();
    const sway = 1 - .35 * clamp(Math.hypot(B?.vx || 0, B?.vy || 0) / 200), sx = (noise(t * .42, 5) * 5.5 + noise(t * 1.9, 6) * 1.3) * sway, sy = (noise(t * .37, 7) * 4.5 + noise(t * 2.1, 8) * 1.2 + Math.sin(t * 1.35) * 1.8) * sway; /* her breath, and hands that have held things all evening */
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.translate(W / 2 + sx, H / 2 + sy); g.scale(s, s); g.translate(-F.x, -F.y);
    const n = A.img.width / WIDE, m = 8, hx = W / 2 / s + m, hy = H / 2 / s + m, x0 = Math.max(0, F.x - hx), y0 = Math.max(0, F.y - hy), x1 = Math.min(WIDE, F.x + hx), y1 = Math.min(q.tall, F.y + hy); g.drawImage(A.img, x0 * n, y0 * n, (x1 - x0) * n, (y1 - y0) * n, x0, y0, x1 - x0, y1 - y0);
    if (F.fade > 0) { const U = unlit(A.img); g.globalAlpha = a * F.fade; g.drawImage(U.c, U.x, U.y, U.w, U.w); g.globalAlpha = a; }
    g.restore();
    if (F.hint > 0 && B && F.to) { // where something is: a little light at the edge of the round on that side, and round the thing itself when it is in view
      const [tx, ty] = B.goal(F.to), dx = (tx - F.x) * s, dy = (ty - F.y) * s, d = Math.hypot(dx, dy) || 1, T = THINGS[F.to], inside = Math.hypot(Math.max(0, Math.abs(dx) - q.off), dy) < q.R * .66, ux = dx / d, uy = dy / d;
      const x = W / 2 + (inside ? (T[0] - F.x) * s : Math.sign(dx) * q.off * Math.min(1, Math.abs(ux) * 1.6) + ux * q.R * .76), y = H / 2 + (inside ? (T[1] - F.y) * s : uy * q.R * .76), r = inside ? 46 * s * .8 : q.R * .42, G = g.createRadialGradient(x, y, 0, x, y, r), k = smooth(0, 1, F.hint) * (.8 + .2 * Math.sin(t * 2.2)); G.addColorStop(0, `rgba(255,214,146,${(inside ? .3 : .62) * k})`); G.addColorStop(1, 'rgba(255,214,146,0)'); g.globalCompositeOperation = 'lighter'; g.fillStyle = G; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.globalCompositeOperation = 'source-over';
    }
    g.globalAlpha = 1; g.drawImage(barrels(w, q), 0, 0, W, H);
    /* That the view can be moved, and that the bank goes on past the round (the developer, 31 December: the friend did not see "that she had to move aroud to see the whole view"). Four small marks at the edge of the round, on the sides where there is more, and a line under it: until she has moved it a little way, and again when she has let it lie for a while */
    const cue = B && !F.dark && !B.down_ && F.v >= 1 ? Math.max(1 - smooth(120, 260, B.gone), Object.keys(B.found).length < Object.keys(THINGS).length ? .65 * smooth(5, 6.5, B.still) : 0) : 0;
    if (cue > 0) { const R = B.room(), push = (Math.sin(t * 3.2) * .5 + .5) * 7, e = q.R * .8, at = [[F.x > R.x[0] + 4, -1, 0, q.off + e], [F.x < R.x[1] - 4, 1, 0, q.off + e], [F.y > R.y[0] + 4, 0, -1, e], [F.y < R.y[1] - 4, 0, 1, e]];
      g.save(); g.globalAlpha = cue * a; g.strokeStyle = '#f3e7c8'; g.lineWidth = 3.2; g.lineCap = g.lineJoin = 'round'; g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowBlur = 6;
      for (const [more, ux, uy, far] of at) { if (!more) continue; const x = W / 2 + ux * (far + push), y = H / 2 + uy * (far + push), k = 11; g.beginPath(); g.moveTo(x - ux * k + uy * k, y - uy * k + ux * k); g.lineTo(x, y); g.lineTo(x - ux * k - uy * k, y - uy * k - ux * k); g.stroke(); }
      if (!w.said && B.gone < 260) { g.textAlign = 'center'; g.fillStyle = '#f3e7c8'; g.font = "15px 'Special Elite'"; g.fillText(TUNE.pressMode ? 'Press an arrow key to look along the bank.' : 'Hold an arrow key to look along the bank.', W / 2, H - 30); }
      g.restore(); }
  }
  g.restore();
  const v = w.said; if (v && a > .5) { const k = Math.min(1, v.t * 5, (v.life - v.t) * 3); g.save(); g.globalAlpha = Math.max(0, k); g.textAlign = 'center'; g.fillStyle = '#b9a988'; g.font = "12px 'Special Elite'"; g.fillText(v.who, W / 2, H - 58); g.fillStyle = '#f0e4c4'; g.shadowColor = '#000'; g.shadowBlur = 8; g.font = "26px 'Covered By Your Grace'"; g.fillText(v.text, W / 2, H - 28); g.restore(); } /* one of her voices: there is no body to letter it beside */
}
