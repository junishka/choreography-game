// The drawing hand. Irregularities have causes: the pencil lands hard and leaves light, a long line bows, corners overrun, the brush runs dry.
export function rng(seed) { let s = Math.imul(seed | 0, 0x9e3779b1) >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const hash = n => { let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16; return (x >>> 0) / 4294967296; };
export const noise = (x, seed = 0) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return (hash(i + seed * 7919) * (1 - u) + hash(i + 1 + seed * 7919) * u) * 2 - 1; };
export const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const rgba = (hex, a = 1) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };
export const mix = (h1, h2, t) => { const a = parseInt(h1.slice(1), 16), b = parseInt(h2.slice(1), 16), c = s => Math.round(lerp(a >> s & 255, b >> s & 255, t)); return '#' + ((1 << 24) + (c(16) << 16) + (c(8) << 8) + c(0)).toString(16).slice(1); };
export const INK = '#2b231d', PENCIL = '#3a332d';
export const count = { strokes: 0 };
export function along(pts, step = 7, straight = false, closed = false) {
  const out = [], n = pts.length, at = i => closed ? pts[(i + n) % n] : pts[clamp(i, 0, n - 1)];
  for (let i = 0; i < (closed ? n : n - 1); i++) { const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2), k = Math.max(1, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / step));
    for (let j = 0; j < k; j++) { const t = j / k; if (straight) { out.push([lerp(b[0], c[0], t), lerp(b[1], c[1], t)]); continue; }
      const t2 = t * t, t3 = t2 * t, f = q => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3); out.push([f(0), f(1)]); } }
  out.push(closed ? out[0] : pts[n - 1]); return out;
}
// one line, one gesture: seed decides which way it bows and how hard the pencil landed
export function line(g, pts, o = {}) {
  const { w = 1.7, color = INK, a = .9, seed = 1, bow = 1, step = 6, straight = false, over = 0 } = o; let p = along(pts, step, straight); if (p.length < 2) return; count.strokes++;
  if (over) { const e = p[p.length - 1], q = p[p.length - 2], l = Math.hypot(e[0] - q[0], e[1] - q[1]) || 1; p.push([e[0] + (e[0] - q[0]) / l * over, e[1] + (e[1] - q[1]) / l * over]); }
  const n = p.length, L = [], R = [], b1 = noise(seed * 3.7, 1) * bow, b2 = noise(seed * 5.3, 2) * bow * .5, press = 1.1 + .3 * noise(seed * 2.1, 3);
  for (let i = 0; i < n; i++) { const q = p[Math.max(0, i - 1)], r = p[Math.min(n - 1, i + 1)], dx = r[0] - q[0], dy = r[1] - q[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, t = i / (n - 1), long = Math.min(1, n * step / 160);
    const d = (Math.sin(t * Math.PI) * b1 * 2 + Math.sin(t * Math.PI * 3) * b2) * long, h = w * .5 * lerp(press, .5, Math.pow(t, 1.4)) * (i === 0 ? .7 : 1);
    L.push([p[i][0] + nx * (d + h), p[i][1] + ny * (d + h)]); R.push([p[i][0] + nx * (d - h), p[i][1] + ny * (d - h)]); }
  g.fillStyle = rgba(color, a); g.beginPath(); L.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); for (let i = n - 1; i >= 0; i--) g.lineTo(R[i][0], R[i][1]); g.closePath(); g.fill();
}
export function shape(g, pts, color, o = {}) { const p = along(pts, 8, o.straight, true); g.fillStyle = rgba(color, o.a ?? 1); g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fill(); }
export function box(g, x0, y0, x1, y1, o = {}) { const s = o.seed || 1, k = o.over ?? 4; line(g, [[x0, y0], [x1, y0]], { straight: true, ...o, seed: s, over: k }); line(g, [[x1, y0], [x1, y1]], { straight: true, ...o, seed: s + 1, over: k }); line(g, [[x1, y1], [x0, y1]], { straight: true, ...o, seed: s + 2, over: k }); line(g, [[x0, y1], [x0, y0]], { straight: true, ...o, seed: s + 3, over: k }); }
export const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const spans = (poly, angle, each) => { const ca = Math.cos(angle), sa = Math.sin(angle), rot = poly.map(([x, y]) => [x * ca + y * sa, -x * sa + y * ca]); let y0 = Infinity, y1 = -Infinity; rot.forEach(q => { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
  each(y0, y1, y => { const xs = []; for (let i = 0; i < rot.length; i++) { const p = rot[i], q = rot[(i + 1) % rot.length]; if ((p[1] <= y) !== (q[1] <= y)) xs.push(p[0] + (y - p[1]) / (q[1] - p[1]) * (q[0] - p[0])); } return xs.sort((m, n) => m - n); }, (x, y) => [x * ca - y * sa, x * sa + y * ca]); };
// flat colour put on with a flat brush: each stroke loaded at one end and dry at the other
export function brush(g, poly, color, o = {}) {
  const { a = .85, angle = 0, size = 16, seed = 1, dry = .3, spill = 3 } = o, r = rng(seed + 11); g.lineCap = 'butt';
  spans(poly, angle, (y0, y1, cut, back) => { let flip = false; for (let y = y0 + size * .4; y < y1 + size * .2; y += size * (.72 + r() * .16)) { const xs = cut(Math.min(y, y1 - .5)); flip = !flip;
    for (let k = 0; k + 1 < xs.length; k += 2) { const s0 = xs[k] - r() * spill, e0 = xs[k + 1] + r() * spill, n = Math.max(4, Math.round(size / 2.2)), load = .82 + r() * .18;
      for (let b = 0; b < n; b++) { const o2 = (b / (n - 1) - .5) * size, runs = r() < dry ? .55 + r() * .4 : 1, s = flip ? e0 : s0, e = lerp(s, flip ? s0 : e0, runs), l = s + (e - s) * .5; g.strokeStyle = rgba(color, a * load * (.72 + r() * .28)); g.lineWidth = size / n * 1.5; g.beginPath(); g.moveTo(...back(s, y + o2)); g.lineTo(...back(l, y + o2 + noise(y, seed) * 2)); g.lineTo(...back(e, y + o2)); g.stroke(); } } } });
}
export function hatch(g, poly, color, o = {}) { const { a = .5, angle = .9, gap = 6, w = 1.1, seed = 1 } = o, r = rng(seed + 77);
  spans(poly, angle, (y0, y1, cut, back) => { let i = 0; const all = (y1 - y0) / gap; for (let y = y0 + gap * .5; y < y1; y += gap * (1 + i / all * .5)) { i++; const xs = cut(y); for (let k = 0; k + 1 < xs.length; k += 2) { const s = xs[k], e = xs[k + 1] - r() * 4; if (e > s + 3) line(g, [back(s, y), back(e, y)], { color, a, w, seed: seed + i, step: 14, straight: true }); } } }); } // the hatching opens out as the hand gets bored
export function canvas(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
let tooth; export function grain(g, amount = 1, ox = 0, oy = 0) { // the paper shows through whatever was drawn, always in the same places
  if (!tooth) { const n = 384; tooth = canvas(n, n); const t = tooth.getContext('2d'), d = t.createImageData(n, n), r = rng(5), f = new Float32Array(n * n); for (let i = 0; i < f.length; i++) f[i] = r();
    const at = (x, y) => f[((y + n) % n) * n + (x + n) % n]; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = (at(x, y) * 2 + at(x + 1, y) + at(x, y + 1) + at(x - 1, y) + at(x, y - 1)) / 6; d.data[(y * n + x) * 4 + 3] = clamp((v - .6) * 6) * 225; } t.putImageData(d, 0, 0); }
  const w = g.canvas.width, h = g.canvas.height; g.save(); g.setTransform(1, 0, 0, 1, -ox, -oy); g.globalCompositeOperation = 'destination-out'; g.globalAlpha = amount; g.fillStyle = g.createPattern(tooth, 'repeat'); g.fillRect(ox, oy, w, h); g.restore();
}
export function paper(c, color, seed = 3, many = 1) { // sugar paper: one colour, with its fibres
  const g = c.getContext('2d'), w = c.width, h = c.height, r = rng(seed); g.fillStyle = color; g.fillRect(0, 0, w, h); g.lineCap = 'round';
  for (let i = 0; i < Math.min(12000, w * h / 700) * many; i++) { const x = r() * w, y = r() * h, l = 3 + r() * 15, t = r() * 6.3; g.strokeStyle = r() < .6 ? `rgba(50,30,12,${.04 + r() * .1})` : `rgba(255,248,228,${.04 + r() * .12})`; g.lineWidth = .6 + r(); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(t) * l * .5 + r() * 4, y + Math.sin(t) * l * .5, x + Math.cos(t) * l, y + Math.sin(t) * l); g.stroke(); }
}
export function letter(g, text, x, y, size, o = {}) { g.save(); g.translate(x, y); g.rotate(o.tilt ?? -.02); g.font = `${size}px '${o.font || 'Covered By Your Grace'}'`; g.textAlign = o.align || 'left'; g.textBaseline = o.base || 'alphabetic'; g.fillStyle = rgba(o.color || PENCIL, o.a ?? .9); g.fillText(text, 0, 0); g.restore(); }
