// Who is in chapter five.
//   Sunniva   55, midwife: short and round, a pale plait pinned up, a green uniform with her watch pinned on upside down, white clogs. SunnivaBare is Sunniva with the clogs off, from ten past three at night
//   Odile     83, who made the dance: small and upright in a wheelchair, a dark blue coat, white hair under a grey hat
//   Marit     the other midwife, seen for a moment in a doorway
//   Ines      a head, two hands and a blanket: inesHead() in chapter5-sets.js
// and six of chapter two's porters. Everything here can be changed when the two portraits are painted (art/portraits/sunniva.webp, odile.webp: they are used as soon as they are there).
import { PEOPLE } from '../../src/figure.js';
import { PEOPLE2 } from './chapter2-people.js';
import { line, shape, INK } from './draw.js';

const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), pal = (...a) => a.map(hex);
const sunniva = {
  ...PEOPLE.berit, girth: [1.34, 1.3], belly: .55, bun: 0, crop: 1, fringe: [1, 0, .02, .02], temple: 1.2, line: 1.02, wear: [.42, .98, 1.08], tunic: [-.05, -.06], open: [.07, .26],
  hair: hex('#c9b383'), flesh: pal('#94604c', '#dcab8c', '#f3d8bd'), cloth: pal('#2f4a43', '#4f7568', '#7f9f90'), shirt: pal('#36554b', '#5b8473', '#90b09c'), over: pal('#36554b', '#5b8473', '#90b09c'), shoe: pal('#b9b3a2', '#e6e0cf', '#fbf7ea'),
  face: { browW: .82, arch: 1.02, lid: .6, iris: .0046, pale: .3, under: .5, frown: .06 }, outfit: { coat: 0, apron: 0, shoes: 1 },
};
const odile = {
  ...PEOPLE.berit, girth: [.88, .86], belly: 0, bun: 1, crop: 0, line: .95, fringe: [1, 0, .012, .03], temple: 1.3, wear: [.95, .98, 1.02], hair: hex('#e6e2d8'), flesh: pal('#8d6657', '#d6ae97', '#f1dccb'), cloth: pal('#1c2434', '#2c3850', '#4c5a75'), shirt: pal('#1c2434', '#2c3850', '#4c5a75'), over: pal('#18233a', '#27365a', '#475983'),
  face: { browW: .7, arch: .8, lid: .95, iris: .0042, pale: .7, under: .7, lines: .8 }, outfit: { coat: 1, apron: 0, shoes: 1 },
};
export const PORTERS5 = ['Wen', 'Mags', 'Oskar', 'Porter1', 'Porter2', 'Porter3'];
export const PEOPLE5 = {
  Sunniva: { scale: .93, person: sunniva }, SunnivaBare: { scale: .93, person: { ...sunniva, outfit: { ...sunniva.outfit, shoes: 0 } } }, Odile: { scale: .92, person: odile },
  Marit: { scale: .99, person: sunniva, look: { flesh: '#a8775a', tone: '#5b8473', under: '#4f7568', top: '#5b8473', hairTone: '#2a2220', shoe: '#e6e0cf', sock: 1, cuff: 1, coat: 0, bulk: 1.05, hair: 'grip' } },
  ...Object.fromEntries(PORTERS5.map(n => [n, PEOPLE2[n]])),
};

// ---- what is small and has to be right: the watch, the plait, the hat ----
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
function frame(o, up, fwdRaw, K) { const u = norm(up), d = dot(fwdRaw, u), f = norm(fwdRaw.map((v, i) => v - u[i] * d)), l = norm(cross(u, f)); return { f, u, l, at: (x, y, z) => o.map((v, i) => v + (l[i] * x + u[i] * y + f[i] * z) * K) }; }
const headOf = (b, q) => { const h = b.joint('head', q); return frame(h, sub(h, b.joint('neck', q)), sub(b.joint('nose', q), h), b.scale || 1); };
const chestOf = (b, q) => { const c = b.joint('chest', q), n = b.joint('neck', q), l = norm(sub(b.joint('lShoulder', q), b.joint('rShoulder', q))), u = norm(sub(n, c)); return frame(c, u, cross(l, u), b.scale || 1); };
const ring = (at, rx, ry, n = 14) => Array.from({ length: n }, (_, i) => at(Math.cos(i / n * 6.283) * rx, Math.sin(i / n * 6.283) * ry));

export function details5(w, g, V, P, q) {
  const b = P.b, s = V.S * (b.scale || 1), F = headOf(b, q), px = p => w.seen_(V, b, p), away = Math.max(.7, .005 * s);
  if (P.name === 'Sunniva') {
    if (F.f[2] < .8) { const A = (x, y) => px(F.at(x, .062 + y, -.088)); shape(g, ring(A, .062, .036), '#d3bf90'); line(g, [...ring(A, .062, .036), A(.062, 0)], { w: away * 1.2, color: INK, seed: 71 }); for (const x of [-.036, -.012, .012, .036]) line(g, [A(x - .01, .026), A(x + .01, -.026)], { w: away, color: '#8f7a4c', seed: 72 + x * 100 }); } /* the plait, across the back of her head */
    const C = chestOf(b, q); if (C.f[2] > .12) { const T = px(C.at(.085, .03, .125)), W = px(C.at(.085, -.022, .13)); line(g, [T, W], { w: away * 1.6, color: '#7f8a86', seed: 80, straight: true }); const o = (x, y) => [W[0] + x * s, W[1] + y * s]; shape(g, ring(o, .017, .017), '#f2ecd8'); line(g, [...ring(o, .017, .017), o(.017, 0)], { w: away * 1.2, seed: 81 }); line(g, [o(0, 0), o(.003, .011)], { w: away, seed: 82, straight: true }); } /* pinned on upside down, for her to read */
  }
  if (P.name === 'Odile') {
    const top = [-.082, -.07, -.03, .03, .07, .082].map((x, i) => px(F.at(x, [.066, .105, .124, .124, .105, .066][i], -.012))), brim = ring((x, z) => px(F.at(x, .062, z - .008)), .112, .118); shape(g, brim, '#73757a'); line(g, [...brim, brim[0]], { w: away * 1.2, seed: 91 }); shape(g, top, '#8a8c90'); line(g, top, { w: away * 1.3, seed: 92 }); line(g, [px(F.at(-.082, .072, -.012)), px(F.at(.082, .072, -.012))], { w: .012 * s, color: '#4a4d57', seed: 93, straight: true });
  }
}
