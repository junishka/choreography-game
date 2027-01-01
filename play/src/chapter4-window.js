// Out of Piet's classroom window: an optional look (L at the window, or space where nothing else is to be done), the little sister of the far bank in chapter3-farbank.js. The whole stage is what Berit sees through the glass: the street on the left, the quay and the crane across the water on the right.
// The arrows move the view, left and right and up and down, only while they are held. When it rests on a thing for a moment there is a line about it, once (story/chapter4.ink, bark_piet_classroom, window-...). Space comes away, or L, at any time.
// Nothing waits on it and the story knows nothing of it. It is not a round: there is no bout, nobody is moved, and the keys are kept from everything else for as long as she is looking.
//   joinWindow4(W)   from chapter4.js, when chapter four is open
//   sameStory4(a, b, s) from main.js: a game saved before these lines were in the story is still taken up, and so is one from before Bruno's pattern in the hall
// w.outside is there while she looks (main.js: the foot of the page and the slip at the top), and w.window4 until the room is back. Neither is in the saved game, so a page closed in the middle of it opens in the room. What has been said already is in w.shown.window4, and that is
import { ART } from './art.js';
import { HOW } from './how.js';
import { TUNE } from './tuning.js';
import { canvas, clamp, smooth, noise, rng, line } from './draw.js';

// ---- where everything is, in the pixels of the picture (1912 by 770: play/art/chapter4/window-view.jpg; add 44, 44 for the picture as it was made). For another picture, only this ----
const PIC = 'window-view', WIDE = 1912, TALL = 770, ZOOM = 1.6, MOST = 900; /* ZOOM: how many times as tall as the stage the picture is. MOST: never more of it at once than this, side to side, on however wide a stage: the street's middle and the crane are 1144 apart */
const START = [1246, 436]; /* where she first looks: between the two, over the roofs */
const THINGS = { /* x, y, and how near to it the middle of the view must rest, across and down */
  crane: [1724, 274, 120, 190],
  street: [580, 560, 95, 110],
  studio: [231, 276, 100, 110], /* the lit row */
  theatre: [514, 356, 85, 90],
};
const CAB = { box: [1660, 200, 130, 200], wall: [1732, 249, 12, 7], grain: [1767, 204, 20], lit: [[1757, 259, 46, 46, 1], [1725, 290, 12, 14, .5], [1751, 318, 11, 74, .9]] }; /* the light on the crane. box: the patch that is painted over. wall: unlit paint next to it, which is what it is painted with. grain: a bare piece of the sky, for the tooth of the paper in it. lit: what the light falls on, middle, half width and height, and how light that is without it: the lamp, the little window under the beam, and the edge of the leg */

const ID = 'window', REST = .55, GAP = 2.4, NEXT = 1.9, BLINK = 1.9, OUT = .5, AFTER = 1.2; /* seconds: resting on a thing before it is seen. Between two things. Between the lines about one. From the line about the crane until its light goes; how long it is out; and from its going until something is said about it */
const SWALLOW = { arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right', arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down' }, $ = id => document.getElementById(id), running = () => !!$('pause')?.hidden;

// The story as it was before, in the forms that are about. The first two are from before this view of the window: they differ in nothing but what bark_piet_classroom says, which is no place that a saved game can be in. The third is from before Bruno unfolded his pattern in the hall. That is one line more, in the last talk of the hall, and a saved game keeps its place as a number in the row of what is said there: whatever came after the new line has moved on by as many as the line takes (`more`), and a game saved there is moved with it. One that was saved with Bruno's "That's where the red and the blue meet" on the page opens on the new line, and his follows.
// Only for this very story: whoever changes chapter4.ink again and wants old games kept has to look again, and write its number here
const STORY4 = { now: '50528.1644430334', before: ['47767.4071951045', '48003.4057819807', '50390.450448202'], more: { in: 'hall.0.g-5', at: 11, by: 5 } };
export function sameStory4(saved, now, s) { // s: the saved game itself
  if (saved === now) return true; if (now !== STORY4.now || !STORY4.before.includes(saved)) return false;
  const { in: row, at, by } = STORY4.more, on = (_, a, n) => a + (+n > at ? +n + by : n), name = row.replace(/\./g, '\\.'); if (typeof s?.ink === 'string') s.ink = s.ink.replace(new RegExp(`("cPath":"${name}","idx":)(\\d+)`, 'g'), on).replace(new RegExp(`("previousContentObject":"${name}\\.)(\\d+)`, 'g'), on);
  return true;
}

// ---- looking ----
const frame = w => { const s = Math.max(ZOOM * w.H / TALL, w.W / MOST), hx = w.W / 2 / s, hy = w.H / 2 / s; return { s, x: [hx, WIDE - hx], y: [hy, TALL - hy] }; }; /* the picture ends where her view of it does */
const from = (F, q, n) => { const [x, y, a, b] = THINGS[n]; return Math.hypot((clamp(x, ...q.x) - F.x) / a, (clamp(y, ...q.y) - F.y) / b); }; /* under 1: the view is on it. What is at the very end of the picture is seen without being in the middle */
const bark = (w, what, how = 'look') => (w.on.bark?.(ID + '-' + what, how) || '').split(/\n+/).map(x => x.trim()).filter(Boolean);

function look(w) { const q = frame(w), was = w.window4; w.keys = {}; w.outside = w.window4 = { t: 0, v: was?.v || 0, x: clamp(START[0], ...q.x), y: clamp(START[1], ...q.y), vx: 0, vy: 0, held: {}, latch: {}, gone: 0, still: 0, rest: 0, on: null, lines: [], at: -9, dark: 0, blink: null }; } /* gone: how far she has moved the view, in the picture's pixels; still: for how long she has not */
function away(w) { // at any time. What was still to be said is put on the page
  const F = w.outside; if (!F) return; w.outside = null; F.held = {}; F.latch = {}; if (F.blink != null && !said(w).light) tell(w, F, 'light'); while (F.lines.length) say(w, F.lines.shift());
  w.after_(.9, () => { const P = w.people?.Piet, M = window.MARKING; if (w.outside || said(w).away || w.set.id !== 'piet-classroom' || !P || P.gone || w.bout || w.hold || w.walks4?.Piet || w.acts4?.some(A => A.who === 'Piet') || M?.line || !M?.choices.length) return; said(w).away = 1; for (const r of bark(w, 'away')) say(w, r); }); /* only if he is there, and in the middle of nothing */
}
const said = w => (w.shown ||= {}).window4 ||= {};
function say(w, row) { const m = row.match(/^(\w+):\s*(.*)$/); w.on.aloud?.(m ? m[1] : '', m ? m[2] : row); if (m && /^[A-Z]+$/.test(m[1])) w.say(row); } /* on the page, and somebody in the room beside them, as the other looks are; one of her voices is lettered over the view too */
function tell(w, F, what, how) { said(w)[what] = 1; F.lines.push(...(what === 'light' ? bark(w, 'crane', 'light') : bark(w, what, how))); F.at = -9; }

function step(w, dt) {
  const F = w.window4; if (!F) return; const open = w.outside === F, M = window.MARKING; F.t += dt;
  if (open && (w.set.id !== 'piet-classroom' || w.bout || M?.line && !M.line.held)) { away(w); F.v = 0; } /* nothing of the story comes while she looks. If ever it does, she is in the room for it */
  F.v = clamp(F.v + (w.outside !== F ? -dt / .45 : w.path && F.t < 1 ? 0 : dt / .6)); /* the half step to the window first */
  { const e = $('said'); if (e) e.style.visibility = F.v > .25 ? 'hidden' : ''; } /* there is no head in the picture for it to stand beside */
  if (w.outside !== F) { if (F.v <= 0) w.window4 = null; return; }
  const q = frame(w), key = k => +!!(TUNE.pressMode ? Object.values(F.latch).includes(k) : F.held[k]), ax = key('right') - key('left'), ay = key('down') - key('up'), ease = 1 - Math.exp(-(ax || ay ? 3.6 : 7) * dt), n = (ax && ay ? .74 : 1) * (F.held.shift ? 1.7 : 1);
  F.vx += (ax * 270 * n - F.vx) * ease; F.vy += (ay * 200 * n - F.vy) * ease; if (!ax && Math.abs(F.vx) < 2) F.vx = 0; if (!ay && Math.abs(F.vy) < 2) F.vy = 0;
  const x = clamp(F.x + F.vx * dt, ...q.x), y = clamp(F.y + F.vy * dt, ...q.y), d = Math.hypot(x - F.x, y - F.y); if (x !== F.x + F.vx * dt) F.vx = 0; if (y !== F.y + F.vy * dt) F.vy = 0; F.x = x; F.y = y; if (dt) { F.gone += d; F.still = d > .01 ? 0 : F.still + dt; }
  if (F.lines.length) { if (w.t - F.at > NEXT) { say(w, F.lines.shift()); F.at = w.t; } }
  // what she is looking at
  const on = Object.keys(THINGS).filter(k => from(F, q, k) < 1).sort((a, b) => from(F, q, a) - from(F, q, b))[0] || null, S = said(w); if (on !== F.on) { F.on = on; F.rest = 0; } if (on && Math.hypot(F.vx, F.vy) < 60) F.rest += dt;
  const quiet = !F.lines.length && F.blink == null; if (F.v >= 1 && on && !S[on] && F.rest > REST && quiet && w.t - F.at > GAP) { tell(w, F, on); say(w, F.lines.shift()); F.at = w.t; }
  // the light in the crane: out, and on again. Once, and only while she has it before her
  if (on === 'crane' && S.crane && !S.light && quiet && F.rest > REST && w.t - F.at > BLINK) F.blink = 0;
  if (F.blink != null) { F.blink += dt; if (F.blink > AFTER) { F.blink = null; tell(w, F, 'light'); } } F.dark = clamp(F.dark + (F.blink != null && F.blink < OUT ? dt : -dt) / .06);
}
export const coversWindow = w => w.window4?.v >= 1;

// ---- the view ----
let unlit = null, pane = null;
function out(img) { // the patch of the picture with the light out: what was warm in it is painted with the unlit wall beside it, and the ink stays as it was drawn
  if (unlit) return unlit; const [bx, by, bw, bh] = CAB.box, c = canvas(bw, bh), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, bx, by, bw, bh, 0, 0, bw, bh); const D = g.getImageData(0, 0, bw, bh), p = D.data, [wx, wy, ww, wh] = CAB.wall, wall = [0, 0, 0]; let n = 0;
  for (let y = wy - by; y < wy - by + wh; y++) for (let x = wx - bx; x < wx - bx + ww; x++, n++) for (let i = 0; i < 3; i++) wall[i] += p[(y * bw + x) * 4 + i]; const own = wall.map(v => v / n), [gx, gy, gs] = CAB.grain, bright = (x, y) => { const j = ((gy - by + y % gs) * bw + gx - bx + x % gs) * 4; return p[j] + p[j + 1] + p[j + 2]; }, tooth = []; let mean = 0; for (let i = 0; i < gs * gs; i++) mean += tooth[i] = bright(i % gs, Math.floor(i / gs));
  for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) { let m = 0, dim = 1; for (const [cx, cy, rx, ry, k] of CAB.lit) { const a = 1 - smooth(.72, 1, Math.hypot((x + bx - cx) / rx, (y + by - cy) / ry)); if (a > m) { m = a; dim = k; } } const j = (y * bw + x) * 4, warm = m && m * smooth(-16, 8, p[j] - p[j + 2]); if (!warm) continue; const ink = clamp(p[j + 2] / own[2]) * dim * tooth[y % gs * gs + x % gs] * gs * gs / mean; for (let i = 0; i < 3; i++) p[j + i] += (Math.min(p[j + i], own[i] * ink) - p[j + i]) * warm; }
  g.putImageData(D, 0, 0); return unlit = c;
}
const LIGHT = [[.84, .5, .3, .2], [.1, .62, .22, .13]]; /* the room's two lamps in the glass, without an edge to them (with one it was a moon): across, down, how big, and how much */
function glass(w) { // what stays where it is on the screen while the view moves behind it: wet beads and the room's light on the glass, and the bars in front of both
  const key = [w.W, w.H, w.d].join(); if (pane?.key === key) return pane; const { W, H, d } = w, make = f => { const c = canvas(W * d, H * d), g = c.getContext('2d'); g.scale(d, d); f(g); return c; }, R = rng(417);
  const beads = make(g => { for (let i = 0; i < 130; i++) { const x = R() * W, y = R() * H, r = .8 + R() * R() * 2.6; g.fillStyle = 'rgba(196,210,222,.2)'; g.beginPath(); g.ellipse(x, y, r, r * (1 + R() * .4), (R() - .5) * .6, 0, 7); g.fill(); if (r < 1.3) continue; g.strokeStyle = 'rgba(8,11,16,.5)'; g.lineWidth = .8; g.beginPath(); g.arc(x, y, r, 2.6, 6); g.stroke(); g.fillStyle = 'rgba(236,240,240,.45)'; g.fillRect(x - r * .2, y + r * .3, .9, .9); } });
  const warm = make(g => { for (const [a, b, r, k] of LIGHT) { g.save(); g.translate(a * W, b * H); g.rotate(-.1); g.scale(1, 1.9); const G = g.createRadialGradient(0, 0, 0, 0, 0, r * H); G.addColorStop(0, `rgba(226,142,66,${k})`); G.addColorStop(.35, `rgba(214,132,62,${k * .5})`); G.addColorStop(1, 'rgba(206,126,60,0)'); g.fillStyle = G; g.fillRect(-r * H, -r * H, 2 * r * H, 2 * r * H); g.restore(); }
    const L = g.createLinearGradient(0, H, 0, H * .45); L.addColorStop(0, 'rgba(206,140,76,.15)'); L.addColorStop(1, 'rgba(206,140,76,0)'); g.fillStyle = L; g.fillRect(0, 0, W, H); });
  const bars = make(g => { const thin = clamp(W * .0105, 8, 13), edge = thin * 1.7; let seed = 11;
    const bar = (x0, y0, x1, y1, wide) => { const tall = x0 === x1, long = tall ? y1 - y0 : x1 - x0, n = Math.ceil(long / 26), s = seed += 7, side = o => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, k = o * wide / 2 + noise(t * long / 70, s + o) * 1.5 + noise(t * 1.7, s) * 2.2; return tall ? [x0 + k, y0 + t * long] : [x0 + t * long, y0 + k]; }), A = side(-1), B = side(1);
      g.fillStyle = '#261d17'; g.beginPath(); for (const p of [...A, ...B.slice().reverse()]) g.lineTo(...p); g.fill(); const shift = (L, q) => L.map(([x, y]) => tall ? [x + q, y] : [x, y + q]); line(g, shift(B, -wide * .3), { w: wide * .24, color: '#8a6540', a: .5, seed: s + 2, bow: .4 }); line(g, A, { w: 1.5, color: '#0f0b09', a: .9, seed: s + 3, bow: .5 }); line(g, B, { w: 1.3, color: '#0f0b09', a: .85, seed: s + 4, bow: .5 }); }; /* the side towards the lamp has a little of its light */
    for (const y of [.285, .725]) bar(0, H * y, W, H * y, thin); for (const x of [.325, .672]) bar(W * x, 0, W * x, H, thin); bar(edge * .3, 0, edge * .3, H, edge); bar(W - edge * .3, 0, W - edge * .3, H, edge); bar(0, edge * .25, W, edge * .25, edge); bar(0, H - edge * .45, W, H - edge * .45, edge * 1.4); });
  return pane = { key, beads, warm, bars };
}
function drops(g, W, H, t) { // a few, and slow: each hangs, and runs on, and leaves its way down the glass behind it
  g.lineCap = g.lineJoin = 'round'; for (let i = 0; i < 9; i++) { const a = t / (11 + i * 1.7 % 8) + i * .37, turn = Math.floor(a), k = a - turn, x0 = (noise(i * 3.1 + turn * 5.7, 21) * .5 + .5) * W, at = u => [x0 + noise(u * 7, i + turn * 9) * 9, -40 + u * (H + 260)], u = k + .021 * Math.sin(k * 44 + i), back = .08 + .1 * (i * .37 % 1), L = []; for (let n = 0; n <= 14; n++) L.push(at(u - back * (1 - n / 14)));
    for (let n = 1; n < L.length; n++) { const f = n / 14; g.strokeStyle = `rgba(9,13,19,${.3 * f})`; g.lineWidth = 1 + 2.6 * f; g.beginPath(); g.moveTo(L[n - 1][0] + 1.2, L[n - 1][1]); g.lineTo(L[n][0] + 1.2, L[n][1]); g.stroke(); g.strokeStyle = `rgba(198,212,224,${.34 * f})`; g.lineWidth = .7 + 1.9 * f; g.beginPath(); g.moveTo(...L[n - 1]); g.lineTo(...L[n]); g.stroke(); }
    const [x, y] = L[14], r = 3.1 + i % 3 * .7; g.beginPath(); g.moveTo(x, y - r * 2.1); g.quadraticCurveTo(x + r * 1.25, y - r * .2, x + r * .8, y + r * .7); g.quadraticCurveTo(x, y + r * 1.5, x - r * .85, y + r * .6); g.quadraticCurveTo(x - r * 1.15, y - r * .3, x, y - r * 2.1); g.fillStyle = 'rgba(178,196,210,.5)'; g.fill(); g.strokeStyle = 'rgba(8,11,16,.6)'; g.lineWidth = 1; g.stroke(); g.fillStyle = 'rgba(244,244,236,.75)'; g.fillRect(x - r * .35, y + r * .2, 1.6, 1.6); }
}
const HAND = { KNEE: ['Covered By Your Grace', 27], SPINE: ['La Belle Aurore', 27], EAR: ['Special Elite', 18] }; /* her voices, in their own hands (VO in world.js), and light: it is night behind them */
function draw(w, g) {
  const F = w.window4, { W, H, t } = w, A = ART[PIC], q = frame(w), s = q.s, a = smooth(0, 1, F.v), P = glass(w); if (!A?.ready) return; g.save(); g.globalAlpha = a; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  const x0 = F.x - W / 2 / s, y0 = F.y - H / 2 / s; g.drawImage(A.img, x0, y0, W / s, H / s, 0, 0, W, H);
  if (F.dark > 0) { const [x, y, wd, h] = CAB.box; g.globalAlpha = a * F.dark; g.drawImage(out(A.img), (x - x0) * s, (y - y0) * s, wd * s, h * s); g.globalAlpha = a; }
  g.drawImage(P.beads, 0, 0, W, H); drops(g, W, H, t); g.globalCompositeOperation = 'screen'; g.drawImage(P.warm, 0, 0, W, H); g.globalCompositeOperation = 'source-over'; g.drawImage(P.bars, 0, 0, W, H);
  /* That the view can be moved, and where there is more of it: as in the far bank, where the first player had not seen it. A mark at every side that goes on, and a line under them, from the first moment until she has moved it; the marks again when it has lain still for a while and there is something she hasn't seen */
  const S = w.shown?.window4 || {}, cue = w.outside === F ? Math.max(1 - smooth(130, 280, F.gone), Object.keys(THINGS).some(n => !S[n]) ? .65 * smooth(5, 6.5, F.still) : 0) : 0;
  g.fillStyle = '#f3e7c8'; g.textAlign = 'center'; g.shadowColor = 'rgba(0,0,0,.9)';
  if (cue > 0) { const push = (Math.sin(t * 3.2) * .5 + .5) * 7, k = 12, e = 46; g.globalAlpha = a * cue; g.strokeStyle = '#f3e7c8'; g.lineWidth = 3.4; g.lineCap = g.lineJoin = 'round'; g.shadowBlur = 7;
    for (const [more, ux, uy] of [[F.x > q.x[0] + 4, -1, 0], [F.x < q.x[1] - 4, 1, 0], [F.y > q.y[0] + 4, 0, -1], [F.y < q.y[1] - 4, 0, 1]]) { if (!more) continue; const x = W / 2 + ux * (W / 2 - e + push), y = H / 2 + uy * (H / 2 - e + push) + (uy > 0 ? -30 : uy < 0 ? 42 : 0); /* clear of the line, and of the slip at the top */ g.beginPath(); g.moveTo(x - ux * k + uy * k, y - uy * k + ux * k); g.lineTo(x, y); g.lineTo(x - ux * k - uy * k, y - uy * k - ux * k); g.stroke(); }
    if (!w.said && F.gone < 280) { g.font = "17px 'Special Elite'"; g.fillText(TUNE.pressMode ? 'Press an arrow key to look round.' : 'Hold an arrow key to look round.', W / 2, H - 38); } }
  const v = w.said; if (v && F.v > .5) { const [font, size] = HAND[v.who] || HAND.KNEE, n = H - 42; g.globalAlpha = a * clamp(Math.min(v.t * 5, (v.life - v.t) * 3)); g.shadowBlur = 9; g.fillStyle = '#e2d4b2'; g.font = "13px 'Special Elite'"; g.fillText(v.who, W / 2, n - size - 4); g.fillStyle = '#f6ebcf'; g.font = `${size}px '${font}'`; for (let i = 0; i < 2; i++) g.fillText(v.text, W / 2, n); } /* one of her voices: there is no body to letter it beside. Twice, for the dark round it */
  g.restore();
}

export function joinWindow4(W) {
  const over = (name, f) => { const was = W[name]; W[name] = function (...a) { return f.call(this, (...b) => was.apply(this, b), ...a); }; }; let w = null;
  HOW.window = { hold: 'Hold the arrows to look round. Space to come away.', press: 'Press an arrow to look round, and again to stop. Space to come away.' }; /* from the first moment, and for as long as she is there */
  over('go', function (was, ...a) { w = this; if (this.window4) { this.window4 = this.outside = null; const e = $('said'); if (e) e.style.visibility = ''; } was(...a); });
  over('touch', function (was, id, run) { was(id, run); if (id === ID && this.set.id === 'piet-classroom' && !this.bout) look(this); }); /* only a look asks for it: nothing in the story is at this place */
  over('update', function (was, dt) { was(dt); step(this, dt); });
  over('zones', function (was, dt) { if (!this.window4) was(dt); }); /* she isn't looking at what she is standing beside */
  over('render', function (was) { const all = coversWindow(this) && ART[PIC]?.ready && !(this.modelled && !this.modelled.prepared), g = this.g; if (all) this.draws++; else was(); if (this.window4?.v > 0) { g.setTransform(this.d, 0, 0, this.d, 0, 0); draw(this, g); } }); /* as through the binoculars: nobody is drawn behind it */
  // While she looks, the keys are the view's. Esc still stops the game, Tab and a button on the page are as they were, and a key that went down here comes up here
  const mine = new Set(), eat = e => { e.preventDefault(); e.stopImmediatePropagation(); };
  addEventListener('keydown', e => {
    const F = w?.outside, K = e.key.toLowerCase(), k = SWALLOW[K] || K === 'shift' && 'shift'; if (!F) { if (mine.has(K)) { if (e.repeat) eat(e); else mine.delete(K); } return; } if (!running() || e.metaKey || e.ctrlKey || e.altKey || K === 'escape' || K === 'tab' || K === 'enter' && e.target.closest?.('button')) return; eat(e); if (e.repeat) return; mine.add(K);
    if (k) { F.held[k] = true; if (TUNE.pressMode && k !== 'shift') { const a = /left|right/.test(k) ? 'x' : 'y'; F.latch[a] = F.latch[a] === k ? null : k; } } else if (K === ' ' || K === 'enter' || K === 'l') away(w);
  }, true);
  addEventListener('keyup', e => { const K = e.key.toLowerCase(), k = SWALLOW[K] || K; if (w?.window4) w.window4.held[k] = false; if (mine.delete(K)) eat(e); }, true);
  const drop = () => { mine.clear(); if (w?.window4) { w.window4.held = {}; w.window4.latch = {}; } }; addEventListener('blur', drop); addEventListener('keydown', e => { if (e.key === 'Escape') drop(); }, true);
  addEventListener('pointerdown', e => { if (w?.outside && running() && e.target === w.cv) eat(e); }, true); /* nothing in the room can be pressed through the glass */
  W.comeAway = function () { away(this); }; /* the line at the foot of the page */
}
