// Marks and paper. Two rules from art-direction.md: an irregularity is kept only if it has a cause, and
// anything real replaces its stand-in here. So a line starts where the pencil is pressed and thins as the
// hand travels; it bows because a wrist turns; and the same mark made several times running gets quicker
// (that is `nth`). Nothing is jittered. Scans in made/ (see README) take over mark by mark.
export const MADE = globalThis.MARKING_MADE || {};
export const hashOf = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

// ---- one stroke: a centre line and how hard it is pressed ----
export function stroke(pts, width, press = t => 1.15 - .6 * t) {
  const n = 26, P = []; // resample a quadratic chain through the points
  const at = t => { const s = t * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(s)), u = s - i, a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)]; return [0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)); };
  for (let i = 0; i <= n; i++) P.push(at(i / n));
  const L = [], R = []; P.forEach((p, i) => { const q = P[Math.min(n, i + 1)], o = P[Math.max(0, i - 1)], dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1, w = width * press(i / n) / 2; L.push([p[0] - dy / l * w, p[1] + dx / l * w]); R.unshift([p[0] + dy / l * w, p[1] - dx / l * w]); });
  return 'M' + [...L, ...R].map(p => p.map(v => v.toFixed(2)).join(' ')).join('L') + 'Z';
}
export const loop = (cx, cy, rx, ry, over, open) => Array.from({ length: 15 }, (_, i) => { const t = i / 14, a = -2.3 + t * (6.2832 * (1 + over)), g = 1 + open * (t - .5); return [cx + Math.cos(a) * rx * g, cy + Math.sin(a) * ry * g]; });
// name: (nth, 0..1 hurry) => [paths, viewBox, stretch]
const SHAPES = {
  underline: h => [[stroke([[0, 3 + h], [70, 4.300], [140, 4 - h], [200 - h * 14, 2.200 - h]], 2.300)], '0 0 200 7', 1],
  rule: () => [[stroke([[0, 3], [100, 3], [200, 3]], 1.300, t => t < .04 || t > .97 ? 1.700 : 1)], '0 0 200 6', 1], // against a ruler: ink pools where the pen stops
  strike: h => [[stroke([[0, 7], [60, 5.500 - h], [130, 5], [200, 3 - h]], 2.600)], '0 0 200 10', 1],
  ring: h => [[stroke(loop(16, 16, 12.500 - h, 12 - h * 2, .1 - h * .13, .12 + h * .08), 2.100)], '0 0 32 32'],
  tick: h => [[stroke([[5, 17 + h * 2], [8.500, 21], [12, 26], [17, 17], [29, 4 + h * 3]], 3.400, t => t < .42 ? 1.150 : 1.050 - t * .8)], '0 0 32 32'],
  arrow: () => [[stroke([[10, 1], [10.400, 12], [10, 24]], 1.900), stroke([[3.500, 16], [7, 20], [10, 24.500]], 1.700), stroke([[17, 15.500], [13, 19.500], [10, 24.500]], 1.500)], '0 0 20 26'],
  hold: () => [[stroke([[3, 16], [8, 6], [19, 3], [29, 7], [33, 16]], 2.300), stroke([[18, 12.500], [18.600, 13.200], [18.200, 14]], 2.600, () => 1)], '0 0 36 18'],
  bracket: () => [[stroke([[13, 1.500], [3, 2], [3, 20], [3, 38], [13, 38.500]], 1.700, () => 1)], '0 0 16 40'],
};
export function pen(name, nth = 0, cls = '') {
  const scans = MADE[name]; if (scans?.length) return `<span class="pen ${name} scan ${cls}" style="--scan:url(${scans[nth % scans.length]})" aria-hidden="true"></span>`;
  const [paths, box, stretch] = SHAPES[name](Math.min(1, (nth % 9) / 8));
  return `<svg class="pen ${name} ${cls}" viewBox="${box}"${stretch ? ' preserveAspectRatio="none"' : ''} aria-hidden="true">${paths.map(d => `<path d="${d}"/>`).join('')}</svg>`;
}

// ---- paper: flat stock with the few things real stock has in it ----
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), cache = new Map();
export function paper(tint, stock = 'typing') {
  const real = MADE[`paper-${stock}`]?.[0]; if (real) return `url(${real})`;
  const key = tint + stock; if (cache.has(key)) return cache.get(key);
  const S = 640, c = document.createElement('canvas'), g = c.getContext('2d'), t = rgb(tint); c.width = c.height = S; let r = hashOf(key) || 1; const rnd = () => ((r = (Math.imul(r, 1664525) + 1013904223) >>> 0) / 4294967296);
  const shade = (k, a) => `rgba(${t.map(v => Math.max(0, Math.min(255, v + k)) | 0)},${a})`; g.fillStyle = tint; g.fillRect(0, 0, S, S);
  if (stock === 'brown') for (let y = 0; y < S; y += 4) { g.fillStyle = shade(-14, .1 + .22 * rnd()); g.fillRect(0, y, S, 1 + rnd() * 1.600); } // rolled, so its lines run one way
  else if (stock === 'exercise') for (let y = 0; y < S; y += 32) { g.fillStyle = 'rgba(70,95,125,.2)'; g.fillRect(0, y, S, 1); }
  else { // pulp settles in clumps, not evenly
    for (let k = 0; k < (stock === 'sugar' ? 46 : 20); k++) { const x = rnd() * S, y = rnd() * S; for (let i = 0; i < 24; i++) { const px = x + (rnd() + rnd() - 1) * 60, py = y + (rnd() + rnd() - 1) * 60, L = 4 + rnd() * 13, a = rnd() * 6.283; g.strokeStyle = shade(rnd() < .5 ? 14 : -26, .3); g.lineWidth = .8; for (const [ox, oy] of [[0, 0], [S, 0], [-S, 0], [0, S], [0, -S]]) { g.beginPath(); g.moveTo(px + ox, py + oy); g.lineTo(px + ox + Math.cos(a) * L, py + oy + Math.sin(a) * L); g.stroke(); } } } }
  const u = `url(${c.toDataURL('image/png')})`; cache.set(key, u); return u;
}

// Cloth tape, torn at one end and cut at the other. Pink tape means a body goes here; the title's strip is the exception.
export const tape = () => MADE.tape?.[0] ? `<img class="tape" src="${MADE.tape[0]}" alt="">` : '<svg class="tape" viewBox="0 0 400 64" preserveAspectRatio="none" aria-hidden="true"><path fill="#c9868a" d="M0 2L386 0 392 9 384 17 396 27 387 38 398 47 390 63 0 62z"/><path fill="#b67277" d="M0 12h388v2H0zM0 31h391v2H0zM0 49h395v2H0z"/></svg>';
export function inkGrain(root) { // a ribbon prints unevenly where the weave of the cloth misses
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 120; for (let y = 0; y < 120; y += 2) for (let x = y % 4 ? 1 : 0; x < 120; x += 2) { const a = ((hashOf(x + ',' + y) >>> 9) % 100) / 100; if (a > .55) { g.fillStyle = `rgba(214,205,182,${((a - .5) * .55).toFixed(2)})`; g.fillRect(x, y, 1, 1); } } root.style.setProperty('--ribbon', `url(${c.toDataURL('image/png')})`);
}
