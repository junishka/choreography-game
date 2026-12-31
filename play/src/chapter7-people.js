// Who is in chapter seven.
//   Emeric   39, keeper of the sea lock: very tall and broad, sloping heavy shoulders, a thick neck, a short fair beard, a dark wool hat, a long yellow oilskin coat too short in the arms, boots, and a radio on his chest. EmericIn is Emeric without the coat and the hat: a dark blue jumper, and bare feet on the stage
// Pell and six of the porters are chapter one's and two's. Everything here can be changed when his portrait is painted (art/portraits/emeric.webp: it is used as soon as it is there).
import { PEOPLE } from '../../src/figure.js';
import { PEOPLE2 } from './chapter2-people.js';
import { line, shape, INK } from './draw.js';

const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), pal = (...a) => a.map(hex);
const emeric = {
  ...PEOPLE.berit, girth: [1.42, 1.34], belly: .28, bun: 0, crop: 1, beard: true, neck: 1.3, fringe: [1, 0, .012, .022], temple: 1.25, line: 1.2, wear: [.74, .99, 1.04], tunic: null, open: null,
  hair: hex('#a5743f'), flesh: pal('#8f5b45', '#d3a083', '#f0cdb2'), cloth: pal('#1f2327', '#363c42', '#565e66'), shirt: pal('#7f5a18', '#c8992e', '#e9c767'), over: pal('#7f5a18', '#c8992e', '#e9c767'), shoe: pal('#17191b', '#2b2f31', '#4b5153'),
  face: { brow: [[.012, .0225, .087], [.031, .0265, .080], [.052, .0205, .059]], browW: .95, arch: .72, lid: .62, iris: .0046, pale: .28, under: .4, frown: .04 }, hem: .06, outfit: { coat: 1, apron: 0, shoes: 1 },
};
const jumper = { ...emeric, shirt: pal('#131c2e', '#24324c', '#435372'), over: pal('#131c2e', '#24324c', '#435372'), tunic: [0, -.06], outfit: { coat: 0, apron: 0, shoes: 0 } };
export const PORTERS7 = ['Wen', 'Mags', 'Oskar', 'Porter1', 'Porter2', 'Porter3'];
export const PEOPLE7 = { Emeric: { scale: 1.13, person: emeric }, EmericIn: { scale: 1.13, person: jumper }, ...Object.fromEntries(PORTERS7.map(n => [n, PEOPLE2[n]])) };

// ---- what is small and has to be right: the hat, and the radio ----
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
function frame(o, up, fwdRaw, K) { const u = norm(up), d = dot(fwdRaw, u), f = norm(fwdRaw.map((v, i) => v - u[i] * d)), l = norm(cross(u, f)); return { f, u, l, at: (x, y, z) => o.map((v, i) => v + (l[i] * x + u[i] * y + f[i] * z) * K) }; }
export const headOf = (b, q) => { const h = b.joint('head', q); return frame(h, sub(h, b.joint('neck', q)), sub(b.joint('nose', q), h), b.scale || 1); };
export const chestOf = (b, q) => { const c = b.joint('chest', q), n = b.joint('neck', q), l = norm(sub(b.joint('lShoulder', q), b.joint('rShoulder', q))), u = norm(sub(n, c)); return frame(c, u, cross(l, u), b.scale || 1); };

export function details7(w, g, V, P, q) {
  if (P.name !== 'Emeric') return; const b = P.b, s = V.S * (b.scale || 1), F = headOf(b, q), px = p => w.seen_(V, b, p), thin = Math.max(.7, .005 * s);
  if (P.hat) { // a wool hat, pulled down to the ears: a dome round the head, and its turned-up edge
    const dome = []; for (const y of [.03, .06, .09, .118, .132]) { const r = .092 * Math.sqrt(Math.max(0, 1 - Math.pow((y - .012) / .125, 2.6))); for (let i = 0; i < 12; i++) dome.push(px(F.at(Math.cos(i / 12 * 6.283) * r, y, Math.sin(i / 12 * 6.283) * r * 1.14 - .014))); }
    const H = hull(dome); shape(g, H, '#252a33', { straight: true }); line(g, [...H, H[0]], { w: thin * 1.5, seed: 91 }); const edge = []; for (const y of [.022, .05]) for (let i = 0; i < 16; i++) edge.push(px(F.at(Math.cos(i / 16 * 6.283) * .096, y, Math.sin(i / 16 * 6.283) * .11 - .014))); const E = hull(edge); shape(g, E, '#343b47', { straight: true }); line(g, [...E, E[0]], { w: thin * 1.2, seed: 92 });
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, d = F.l.map((v, k) => v * Math.cos(a) + F.f[k] * Math.sin(a)); if (d[2] < .15) continue; line(g, [px(F.at(Math.cos(a) * .096, .024, Math.sin(a) * .11 - .014)), px(F.at(Math.cos(a) * .096, .048, Math.sin(a) * .11 - .014))], { w: thin * .8, color: '#1a1e25', seed: 93 + i, a: .6 }); }
  }
  if (P.coat) { const C = chestOf(b, q); if (C.f[2] > -.05) { const R = [[-.03, .045], [.026, .045], [.026, -.045], [-.03, -.045]].map(([x, y]) => px(C.at(.085 + x, .02 + y, .15))); shape(g, R, '#23282b', { straight: true }); line(g, [...R, R[0]], { w: thin * 1.3, seed: 96, straight: true }); const A = px(C.at(.1, .065, .15)), B = px(C.at(.104, .135, .14)); line(g, [A, B], { w: thin * 2, color: INK, seed: 97, straight: true }); if (P.radio) { const L = px(C.at(.07, .05, .155)); g.fillStyle = '#ff5a3a'; g.beginPath(); g.arc(L[0], L[1], Math.max(1.6, .012 * s), 0, 7); g.fill(); } } }
}
function hull(P) { const S = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), half = L => { const h = []; for (const p of L) { while (h.length > 1 && (h.at(-1)[0] - h.at(-2)[0]) * (p[1] - h.at(-2)[1]) - (h.at(-1)[1] - h.at(-2)[1]) * (p[0] - h.at(-2)[0]) <= 0) h.pop(); h.push(p); } h.pop(); return h; }; return [...half(S), ...half(S.reverse())]; }
