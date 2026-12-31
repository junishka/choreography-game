// How somebody sits in the picture they stand in: the light of the place on them, the shadow under whatever of them is on the ground, and wet ground giving a little of them back.
// Everything here is read off the place. A set says it with one fact, `air`, and everybody in it is lit by that, whoever draws them:
//   lamps  what gives light: { x, y, z, far, hue, k }. x, z: metres on the floor, y: metres up. far: how many metres off it is half as strong. hue: the colour of a white shirt under it. k: how strong beside the others (1).
//          A lamp that comes and goes is a function of the world that gives one of these, or nothing
//   dim    0 to 1, how much light is left where no lamp reaches, and rest: the colour of that light
//   dark   the picture's own dark: what its painted shadows are mixed from
//   side   how strong the shade side of somebody is (.34). One bare lamp: more. A room full of tubes: less
//   wet    0 to 1, how much the ground gives back. Or a function of x, where only some of it is wet
//   lift   0 to 1, how much of the dimness is taken off Berit, so that she is found at once (.2)
// A place without `air` keeps the light it had (`look`), and has the shadows.
// Hand-made: a shade side is a second wash with an edge that a brush left, and a shadow is a blot, laid down three times. There is no gradient in any of it.
import { canvas, clamp, smooth, rng } from './draw.js';

const rgb = hex => { const n = parseInt(hex.slice(1), 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; }, css = (c, a = 1) => `rgba(${c.map(v => Math.round(clamp(v) * 255)).join()},${a})`;
const HUES = new Map(), hue = h => { let c = HUES.get(h); if (!c) HUES.set(h, c = rgb(h)); return c; };
const airOf = w => { const S = w.set, A = w.shown?.lightsOut && S.airOut || S.air; return A || null; };
export const liftOf = w => airOf(w)?.lift ?? .2;
export const darkOf = w => airOf(w)?.dark || w.set.look?.ink || '#2a201a';
export const wetAt = (w, x) => { const v = airOf(w)?.wet; return typeof v === 'function' ? v(x) : v || 0; };

const CHEST = 1.1;
// the light on somebody who stands at `at`. tone: the colour a white shirt has there. toward: which way the light is, in the picture, y up, shorter the more it comes from in front or from all round. away: which way shadows lie on the floor, and slant: how long they are
export function lightOn(w, at, lift = 0) {
  const A = airOf(w); if (!A) return null; let sum = 0, sq = 0, c = [0, 0, 0], v = [0, 0, 0];
  for (const l of A.lamps || []) { const L = typeof l === 'function' ? l(w) : l; if (!L) continue; const dx = L.x - at.x, dy = L.y - (at.y || 0) - CHEST, dz = (L.z || 0) - at.z, d = Math.hypot(dx, dy, dz) || .01, f = (L.k ?? 1) / (1 + (d / L.far) ** 2), h = hue(L.hue); sum += f; sq += f * f; for (let i = 0; i < 3; i++) c[i] += h[i] * f; v[0] += dx / d * f * f; v[1] += dy / d * f * f; v[2] += dz / d * f * f; }
  const s = 1 - Math.exp(-2.2 * sum), r = hue(A.rest || '#ffffff'), dim = A.dim ?? 1, tone = [0, 1, 2].map(i => { const t = r[i] * dim * (1 - s) + (sum ? c[i] / sum : 0) * s; return t + (1 - t) * lift; });
  if (sq) v = v.map(q => q / sq); const flat = Math.hypot(v[0], v[2]), up = Math.max(.25, v[1] + CHEST / 3);
  return { tone, dark: hue(A.dark || '#2a201a'), lamp: sum ? c.map(q => q / sum) : [1, 1, 1], toward: [v[0], v[1]], away: flat > .01 ? [-v[0] / flat, -v[2] / flat] : [0, 0], slant: clamp(flat / up, 0, 1.6), side: (A.side ?? .34) * (sum ? .45 + .55 * s : .5), wet: wetAt(w, at.x) };
}
// a colour of something that is worn or held, in that light
export const dye = (L, hex) => L ? '#' + rgb(hex).map((v, i) => Math.round(clamp(v * L.tone[i]) * 255).toString(16).padStart(2, '0')).join('') : hex;

// ---- on the ground ----
const BLOTS = new Map(), BW = 160, BH = 72;
function blot(color, kind) { // one touch of a loaded brush: three washes of the picture's dark, each smaller than the one before and none the same shape, the outer one dry at its far end
  const key = color + kind, had = BLOTS.get(key); if (had) return had; const c = canvas(BW, BH), g = c.getContext('2d'), r = rng(41 + kind * 13), col = rgb(color).map(v => v * .72); g.translate(BW / 2, BH / 2);
  for (const [k, a] of [[.94, .34], [.76, .4], [.54, .5]]) { g.fillStyle = css(col, a); g.beginPath(); const n = 26, p = []; for (let i = 0; i < n; i++) { const t = i / n * 6.283, q = k * (1 - r() * .16); p.push([Math.cos(t) * BW / 2 * q, Math.sin(t) * BH / 2 * q]); } p.forEach(([x, y], i) => { const [u, v] = p[(i + 1) % n]; g[i ? 'quadraticCurveTo' : 'moveTo'](...(i ? [x, y, (x + u) / 2, (y + v) / 2] : [(x + u) / 2, (y + v) / 2])); }); g.closePath(); g.fill(); }
  g.globalCompositeOperation = 'destination-out'; g.lineCap = 'round'; for (let i = 0; i < 26; i++) { const y = (r() - .5) * BH, x = BW * (.18 + r() * .22); g.strokeStyle = `rgba(0,0,0,${.2 + r() * .5})`; g.lineWidth = .8 + r() * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + BW * (.1 + r() * .3), y + (r() - .5) * 5); g.stroke(); }
  BLOTS.set(key, c); return c;
}
const touch = (g, V, x, y, z, [ux, uz], long, thick, a, c) => { // laid along [ux, uz] on the floor, long and thick in metres
  if (a < .02) return; const X = V.x(x), Y = V.y(y, z), dx = ux * V.S, dy = uz * V.S * .28, l = Math.hypot(dx, dy) / V.S; g.save(); g.globalAlpha *= Math.min(1, a); g.translate(X, Y); g.rotate(Math.atan2(dy, dx)); const w = Math.max(.12, long * l) * V.S, h = thick * V.S; g.drawImage(c, -w / 2, -h / 2, w, h); g.restore(); };
const FEET = [['lHeel', 'lToe'], ['rHeel', 'rToe']], SOLE = 45, LIE = [['pelvis', 150, .34], ['chest', 150, .34], ['head', 130, .2], ['lKnee', 70, .2], ['rKnee', 70, .2], ['lHand', 40, .16], ['rHand', 40, .16], ['lElbow', 60, .16], ['rElbow', 60, .16]]; /* a joint is that many millimetres off the ground when what is round it lies on it; and how long its shadow is then */
// q: their joints in millimetres, where they are drawn. Without it (somebody seen from too far to have feet) there is one touch under them
export function shadows(w, g, V, q, at, b = {}) {
  const S = w.set, I = w.m.i, L = lightOn(w, at) || { away: [0, 0], slant: 0 }, much = Math.min(1.05, (S.shade || 0) / .42), dark = darkOf(w), k = b.scale || 1, [ax, az] = L.away; let s = L.slant; if (!much) return;
  if (!q) { touch(g, V, at.x + ax * .1, at.y, at.z, [1, 0], .62, .12, .55 * much, blot(dark, 0)); return; }
  const floor = x => S.top != null ? S.ground(x) : at.y || 0, J = n => { const i = I[n] * 3; return [q[i] / 1000, q[i + 1] / 1000, q[i + 2] / 1000]; }; let near = 0, mx = 0, mz = 0, high = 9; const P0 = J('pelvis'), low = 1 - smooth(.2, .55, P0[1] - floor(P0[0])); s *= 1 - .85 * low; /* whoever lies down has no height to throw a shadow with: it is close under them */
  for (let i = 0; i < 2; i++) { const [h, t] = FEET[i].map(J), x = (h[0] + t[0]) / 2, z = (h[2] + t[2]) / 2, y = floor(x), up = Math.max(0, Math.min(h[1], t[1]) - y - SOLE / 1000 * k), on = (1 - smooth(.01, .34, up)) * (1 - .75 * low), flat = 1 - smooth(.05, .22, Math.abs(h[1] - t[1])), d = [t[0] - h[0], t[2] - h[2]], l = Math.hypot(...d) || .01; near = Math.max(near, on); high = Math.min(high, up); mx += x / 2; mz += z / 2; if (on < .02) continue;
    const u = l > .05 ? [d[0] / l, d[1] / l] : [1, 0], X = flat < .5 && h[1] > t[1] ? (x + t[0]) / 2 : x, Z = flat < .5 && h[1] > t[1] ? (z + t[2]) / 2 : z, off = .04 + up * (.3 + s); /* on her toes it is under them. Off the ground it slides away from her and pales */
    touch(g, V, X + ax * (off + .1 * s), y, Z + az * off, s > .35 ? [ax * .75 + u[0] * .25 * Math.sign(u[0] * ax || 1), az * .75 + u[1] * .25] : u, .34 + .26 * s + up * .5, .085 + up * .16, .62 * on * much, blot(dark, 1 + i));
    touch(g, V, X + ax * .015, y, Z + .01, u, .33 * k * (.62 + .38 * flat), .055, (1 - smooth(0, .1, up)) * (1 - .75 * low) * much, blot(dark, 3)); }
  touch(g, V, mx + ax * (.12 + .16 * s), floor(mx), mz + az * .1, [1, 0], .66 + .2 * s, .15, .34 * Math.max(near, 1.1 * (1 - near) * (1 - smooth(.5, 1.6, high))) * much * (1 - low), blot(dark, 0)); /* thin and wide while she is off the ground, so that it is seen that she is */ /* and what the whole of her keeps the light from */
  for (const [n, rest, long] of LIE) { const p = J(n), y = floor(p[0]), on = 1 - smooth(.01, .2, p[1] - y - rest / 1000 * k); if (on > .02) touch(g, V, p[0] + ax * .05, y, p[2] + .02, [1, 0], long * 1.5, .1 + long * .12, .55 * on * much, blot(dark, long > .3 ? 0 : 2)); }
}

// ---- on somebody who is a picture on a 2D canvas (the crowd, the porters by hand, the remembered, the flat figure). tint.js does the same on the graphics card for whoever is painted there ----
let T = null, WATER = null, DRY = null;
const spare = (W, H) => { T ||= canvas(8, 8); if (T.width < W || T.height < H) { T.width = Math.max(T.width, W); T.height = Math.max(T.height, H); } const t = T.getContext('2d'); t.setTransform(1, 0, 0, 1, 0, 0); t.globalAlpha = 1; t.globalCompositeOperation = 'source-over'; t.clearRect(0, 0, W, H); return t; };
const water = () => { if (WATER) return WATER; const c = WATER = canvas(128, 64), g = c.getContext('2d'), r = rng(12); for (let i = 0; i < 64; i++) { const y = Math.pow(r(), 1.15) * 62, a = (1 - y / 72) * (.5 + r() * .5), l = 14 + r() * 60; g.fillStyle = `rgba(0,0,0,${a})`; g.beginPath(); g.ellipse(r() * 128, y, l / 2, .9 + r() * 1.3, 0, 0, 7); g.fill(); } return c; }; /* where the ground is wet enough to give anything back: flat patches, fewer further down */
const dry = () => { if (DRY) return DRY; const c = DRY = canvas(96, 96), g = c.getContext('2d'), r = rng(8); g.lineCap = 'round'; for (let i = 0; i < 90; i++) { const x = r() * 96, y = r() * 96; g.strokeStyle = `rgba(0,0,0,${.25 + r() * .5})`; g.lineWidth = .8 + r() * 1.8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 3 + r() * 9, y - 4 - r() * 11); g.stroke(); } return c; };
// how much of a picture somebody takes up: [x0, y0, x1, y1] in the view v, from their joints, with room for their clothes. Most of a canvas is empty paper, and there is no need to light that
export function boxOf(q, v, W, H) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let i = 0; i < q.length; i += 3) { const x = v.x(q[i] / 1000, q[i + 2] / 1000), y = v.y(q[i + 1] / 1000, q[i + 2] / 1000); if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > d) d = y; } const m = .26 * v.S; return [Math.max(0, Math.floor(a - m)), Math.max(0, Math.floor(b - m)), Math.min(W, Math.ceil(c + m)), Math.min(H, Math.ceil(d + m * .5))]; }
// what somebody wears, in that light: so that they are drawn in it and it needn't be laid on after
export const dyed = (L, look) => { if (!L) return look; const o = {}; for (const k in look) o[k] = typeof look[k] === 'string' && look[k][0] === '#' && look[k].length === 7 ? dye(L, look[k]) : look[k]; return o; };
// q: the canvas's own context. S: pixels to a metre on it. foot: the row of their feet. small: somebody too small for a lit edge. box: boxOf(). dyed: they were drawn in the light already
export function wash(q, W, H, S, foot, L, { small = false, t: time = 0, box = [0, 0, W, H], dyed: had = false } = {}) {
  if (!L) return; const c = q.canvas, [x0, y0, x1, y1] = box, bw = x1 - x0, bh = y1 - y0; if (bw < 2 || bh < 2) return;
  const r = .5, w = Math.ceil(bw * r), h = Math.ceil(bh * r), [vx, vy] = L.toward, far = .058 * S, dx = vx * far, dy = -vy * far; /* a wash has no fine edge: half as fine as the drawing is enough, and it only ever goes on what is there */
  const all = (g, how, x = 0, y = 0) => { g.globalCompositeOperation = how; g.drawImage(c, x0, y0, bw, bh, x * r, y * r, w, h); }, flood = (t, how, colour) => { t.globalCompositeOperation = how; t.fillStyle = colour; t.fillRect(0, 0, w, h); }, on = a => { q.globalCompositeOperation = 'source-atop'; q.globalAlpha = a; q.drawImage(T, 0, 0, w, h, x0, y0, bw, bh); };
  q.save(); q.setTransform(1, 0, 0, 1, 0, 0); let t;
  if (!had) { t = spare(bw, bh); t.drawImage(c, x0, y0, bw, bh, 0, 0, bw, bh); t.globalCompositeOperation = 'source-in'; t.fillStyle = css(L.tone); t.fillRect(0, 0, bw, bh); q.globalCompositeOperation = 'multiply'; q.drawImage(T, 0, 0, bw, bh, x0, y0, bw, bh); } /* as bright as it is where they stand */
  if (Math.hypot(dx, dy) > .6) {
    t = spare(w, h); all(t, 'source-over'); all(t, 'destination-out', dx, dy); if (!small) { t.globalAlpha = .4; flood(t, 'destination-out', t.createPattern(dry(), 'repeat')); t.globalAlpha = 1; } flood(t, 'source-in', css(L.dark)); on(Math.min(1, L.side * .8)); /* what is left of them, moved a hand's breadth towards the light and taken away, is the side the light doesn't reach */
    if (!small) { t = spare(w, h); all(t, 'source-over'); all(t, 'destination-out', -dx * .4, -dy * .4); flood(t, 'source-in', css(L.lamp)); on(L.side * .42); }
  }
  if (L.wet > .02) { const long = Math.min(H - foot, .4 * S), top = Math.max(0, foot - long * 2.3), sway = Math.sin(time * 1.7) * .012 * S, l = Math.ceil(long * r); t = spare(w, l); t.setTransform(1, 0, 0, -1, sway * r, l); t.drawImage(c, x0, top, bw, foot - top, 0, 0, w, l); t.setTransform(1, 0, 0, 1, 0, 0); t.globalCompositeOperation = 'destination-in'; t.drawImage(water(), 0, 0, W * r, l); q.globalCompositeOperation = 'destination-over'; q.globalAlpha = L.wet; q.drawImage(T, 0, 0, w, l, x0, foot, bw, long); }
  q.restore();
}
// the flat figure: drawn on a canvas of its own first, so that it can be lit. pose: their joints. draw(g, in_): draws them where they stand, in_ being what puts the light into what they wear. If it gives back false they were drawn as they are, and the light is laid on
let P = null;
export function lit(w, g, V, at, pose, draw, lift) {
  const L = lightOn(w, at, lift); if (!L) return draw(g, x => x); const M = g.getTransform(), k = M.a, S = V.S, [a, b, c, d] = boxOf(pose, V, 1e9, 1e9), foot = V.y(at.y, at.z), X = Math.max(a, -M.e / k - S), Y = b, W = Math.ceil((c - X) * k), H = Math.ceil((Math.max(d, foot + (L.wet > .02 ? .42 * S : 0)) - Y) * k); if (W < 2 || H < 2) return; P ||= canvas(8, 8); if (P.width < W || P.height < H) { P.width = Math.max(W, P.width); P.height = Math.max(H, P.height); }
  const q = P.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.globalAlpha = 1; q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, W, H); q.lineJoin = 'round'; q.save(); q.setTransform(k, 0, 0, k, -X * k, -Y * k); const had = draw(q, x => dyed(L, x)) !== false; q.restore(); wash(q, W, H, S * k, (foot - Y) * k, L, { t: w.t, dyed: had, box: [0, 0, W, Math.min(H, Math.ceil((d - Y) * k))] }); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(P, 0, 0, W, H, X * k + M.e, Y * k + M.f, W, H); g.restore();
}
// what tint.js wants to know: the same light, in its pixels. m: pixels to a metre. foot: the row of their feet
export const cast = (w, at, m, foot, lift) => { const L = lightOn(w, at, lift); return L && { ...L, m, foot, beat: Math.floor(w.t * 5) }; };
