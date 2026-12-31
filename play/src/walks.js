// Out of doors, between one room and the next: what the streets of chapters two and three have in common. Each is one of the developer's pictures, 1766 by 876 with no paper round it, walked along as in rooms.js.
// Every place is given in pixels of its picture. Used by chapter2-street.js, chapter3-walks.js and chapter4-walk.js (whose picture is another size: wide and high). TO CHANGE A PICTURE: see those two; nothing here is about one picture.
import { ART, sheet } from './art.js';

export const WIDE = 1766, HIGH = 876;
// k: pixels to the metre where she walks. f: the foot of the wall or the edge, where the depth is nothing. horizon: the row where somebody would be no size at all. ref: the row that she walks along. ends: how far she can go. scale: a metre as a share of the page's height, small enough that what is high up in the picture is seen
export const street = (id, { k, f, horizon, ref, ends, wide = WIDE, high = HIGH, ...o }, more) => {
  const X = q => q / k, Z = r => (r - f) / (k * .28), Y = r => (f - r) / k, walk = Z(ref), spot = (q, [a, b], s = {}) => ({ x: X(q), z: walk, face: -1.5, look: [X(a), Y(b), .1], ...s });
  return { id, art: id, k, f, wide, high, paper: '#2a2c31', width: X(wide), from: 0, tall: [f / k, (high - f) / k], size: z => (f + z * k * .28 - horizon) / (ref - horizon), middle: X(wide / 2), pixel: [X, Y], box: [X(wide / 2), 1.5, Z(high), walk], z: [walk, walk], bounds: ends.map(X),
    floorOf: 'stone', ground: () => 0, wet: () => false, top: null, hang: [], things: [], zones: [], way: null, fade: .28, look: { ink: '#1d222a', light: '#e2d6bd', much: .6 }, shade: .5, back(g, p) { lie(id, k, f, wide); sheet(g, id + '-ground', p, p(1, 0, 0)[0] - p(0, 0, 0)[0]); }, ...o, ...more({ X, Y, Z, spot, walk }) };
};
// where the picture lies. It is asked for before the first drawing of a place, from size() in the two chapters' files
export const lie = (id, k, f, wide = WIDE) => { const A = ART[id + '-ground']; if (A?.ready && !A.lies) Object.assign(A, { lies: 1, px: A.img.width / wide * k, x0: 0, top: f / k }); };
// a pixel of the picture to the canvas, and the size of one
export const pixels = (w, V) => { const S = w.set, u = V.S / S.k; return [(q, r) => [V.x(q / S.k), w.F - (S.f - r) * u], u]; };

// a piece of the picture that stands in front of whoever is behind it: the picture itself, laid over itself inside these outlines
export function before(w, front, g, V, z, shapes) {
  if (w.b.z >= z) return; const A = ART[w.set.id + '-ground']; if (!A?.ready) return;
  front.push([z, () => { const [P, u] = pixels(w, V), n = A.img.width / w.set.wide; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; g.save(); g.beginPath();
    for (const s of shapes) { s.forEach(([q, r], i) => { x0 = Math.min(x0, q); y0 = Math.min(y0, r); x1 = Math.max(x1, q); y1 = Math.max(y1, r); g[i ? 'lineTo' : 'moveTo'](...P(q, r)); }); g.closePath(); }
    g.clip(); g.imageSmoothingQuality = 'high'; g.drawImage(A.img, x0 * n, y0 * n, (x1 - x0) * n, (y1 - y0) * n, ...P(x0, y0), (x1 - x0) * u, (y1 - y0) * u); g.restore(); }]);
}

// The rain in front of her: the painted rain's own slant and colour, near drops longer and quicker than far ones, and where the ground is, the small crowns they make. floor: the first row of open ground
const some = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
export function rainAt(w, front, g, V, floor) {
  front.push([90, () => { const [P, u] = pixels(w, V), t = w.t, { wide: WIDE, high: HIGH } = w.set; g.save(); g.lineCap = 'round';
    for (let d = 0; d < 3; d++) { const n = [34, 26, 14][d], len = [30, 46, 70][d], v = [1.15, 1.5, 2][d]; g.strokeStyle = `rgba(196,208,222,${[.2, .24, .2][d]})`; g.lineWidth = [.9, 1.2, 1.7][d]; g.beginPath();
      for (let i = 0; i < n; i++) { const a = t * v + some(i, d), turn = Math.floor(a), r = -90 + (a - turn) * (HIGH + 90), q = some(i + turn * 7, d + 5) * (WIDE + 240) - r * .22; if (q < -20 || q > WIDE + 20) continue; g.moveTo(...P(q, r)); g.lineTo(...P(q - len * .22, r + len)); } g.stroke(); }
    g.strokeStyle = 'rgba(214,222,230,.42)'; g.lineWidth = 1; g.beginPath();
    for (let i = 0; i < 16; i++) { const a = t * 1.7 + some(i, 9), turn = Math.floor(a), k = a - turn; if (k > .34) continue; const q = some(i + turn * 3, 11) * WIDE, r = floor + some(i + turn * 5, 12) * (HIGH - floor), s = (4 + (r - floor) * .035) * (.5 + k * 2); for (const [b, c] of [[-1, -.55], [-.35, -1], [.4, -.95], [1, -.5]]) { g.moveTo(...P(q + b * s * .5, r + c * s * .4)); g.lineTo(...P(q + b * s, r + c * s)); } }
    g.stroke(); g.restore(); }]);
}

// a line with `# by: <spot>` waits until she has got as far as that, the way she is going (go: 1 to the right, -1 to the left), and says itself there. If she is past it already it is said at once
export function waits(l, w) {
  const s = w.set.spots[l.tags.by]; if (!s) return null; const there = () => (w.b.x - s.x) * s.go >= 0; return there() ? null : { test: there, to: s.x + s.go * .3, way: s.look };
}
