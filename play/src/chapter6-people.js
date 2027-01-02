// Who is in chapter six.
//   Hedda   79, model at an evening school: thin, very upright, a white boy's crop, a man's near-black velvet jacket with darned elbows over a grey jumper, dark red lipstick. She has her hands under her arms, the right one under the left
//   Ruth    77, who wrote the music and lives with her: broad, soft and low, short round grey-white curls, big glasses pushed up into them, a mustard cardigan over a faded blue shirt, a pencil behind one ear. Mostly sitting
//   Pupil1 to Pupil5   the others at the easels, seen from behind. Mags is the sixth
// and Casimir, Pell, Ambrose and the porters as they are in chapter two. Hedda and Ruth are made from the words of their portrait briefs (design/chapter6/pictures.md); when the portraits are painted (art/portraits/hedda.webp, ruth.webp) they are used for the page at once, and these two can be brought closer to them here
import { PEOPLE } from '../../src/figure.js';
import { PEOPLE2 } from './chapter2-people.js';
import { armTo } from './body.js';
import { line, shape, INK } from './draw.js';

const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), pal = (...a) => a.map(hex);
const hedda = {
  ...PEOPLE.berit, girth: [1.02, .84], belly: 0, bun: 0, crop: 1, flat: 1, carriage: 1, line: .98, fringe: [1, 0, .01, .02], temple: 1.1, wear: [.36, .98, 1.1], tunic: [-.10, -.10], open: [.05, .2],
  hair: hex('#eeebe2'), flesh: pal('#8f6a58', '#d9b49c', '#f3e0cd'), cloth: pal('#1e2024', '#33363b', '#54585e'), shirt: pal('#17141a', '#2b2630', '#514a58'), over: pal('#17141a', '#2b2630', '#514a58'), shoe: pal('#1c1a19', '#38332f', '#5d564e'),
  face: { brow: [[.0095, .0215, .089], [.030, .0225, .082], [.052, .0205, .060]], browW: 1.25, arch: .3, pale: .9, lid: .8, iris: .0045, under: .74, frown: .2, lines: .95 }, outfit: { coat: 0, apron: 0, shoes: 1 },
};
const ruth = {
  ...PEOPLE.berit, girth: [1.42, 1.3], belly: .7, bun: 0, crop: 1, line: 1.05, fringe: [1, 0, .03, .03], temple: 1.45, wear: [.5, .98, 1.08], tunic: [-.10, -.12], open: [.08, .26],
  hair: hex('#c9c6bf'), flesh: pal('#3b241b', '#6e4735', '#9c705a'), cloth: pal('#2b3038', '#454c56', '#6b737d'), shirt: pal('#6b4d17', '#b0822f', '#d6ad5c'), over: pal('#6b4d17', '#b0822f', '#d6ad5c'), shoe: pal('#33261f', '#5b463a', '#84695a'),
  face: { browW: .8, arch: 1.1, pale: .75, lid: .72, iris: .0048, under: .6, lines: .6 }, outfit: { coat: 0, apron: 0, shoes: 1 },
};
const pupil = (top, hair, o = {}) => ({ scale: o.scale || 1, look: { flesh: o.flesh || '#cfa184', tone: top, under: o.under || '#3a404a', top, hairTone: hair, shoe: '#2c2826', sock: 0, cuff: 1, coat: 0, bulk: o.bulk || 1.05, hair: o.grip ? 'grip' : 0, ...o.more } });
export const PUPILS = ['Pupil1', 'Pupil2', 'Pupil3', 'Pupil4', 'Pupil5'], PORTERS6 = ['Wen', 'Mags', 'Oskar', 'Porter1', 'Porter2', 'Porter3'];
export const PEOPLE6 = {
  Hedda: { scale: 1.0, person: hedda }, Ruth: { scale: .93, person: ruth }, Casimir: PEOPLE2.Casimir, CasimirOut: PEOPLE2.CasimirOut,
  Pupil1: pupil('#6f7f6a', '#3c2c22', { bulk: 1.2 }), Pupil2: pupil('#8a5a4c', '#b9b1a2', { grip: 1, flesh: '#e0bfa6' }), Pupil3: pupil('#4d5f78', '#26201d', { flesh: '#7f5946', scale: 1.04 }), Pupil4: pupil('#a58d5e', '#7a4a2c', { grip: 1 }), Pupil5: pupil('#5d5566', '#8f8a82', { bulk: 1.25, scale: 1.03 }),
  ...Object.fromEntries(PORTERS6.map(n => [n, PEOPLE2[n]])),
};

// ---- hands under her arms: how she stands, and how she sits. Made on the finished pose, from the shoulders down: the right hand goes under the left arm, the left one lies outside, under the right ----
// free: { l, r } from 0 (put away) to 1 (left to whatever the pose does with it). shake: { l, r } from 0 to 1
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
const g3 = (q, I, n) => { const i = I[n] * 3; return [q[i], q[i + 1], q[i + 2]]; };
export function folds6(w, b, free = {}, t = w.t) {
  const q = b.pose, I = w.m.i, K = b.scale || 1, c = g3(q, I, 'chest'), n = g3(q, I, 'neck'), u = norm(sub(n, c)), l = norm(sub(g3(q, I, 'lShoulder'), g3(q, I, 'rShoulder'))), f = norm(cross(l, u)), at = (x, y, z) => c.map((v, i) => v + (l[i] * x + u[i] * y + f[i] * z) * K), dir = (x, y, z) => l.map((v, i) => v * x + u[i] * y + f[i] * z);
  for (const [s, sg] of [['r', 1], ['l', -1]]) { // sg: which way across her chest it goes
    const k = 1 - (free[s] || 0); if (k < .01) continue; const to = s === 'r' ? at(118, -62, 118) : at(-122, -92, 138), was = g3(q, I, s + 'Wrist'), p = to.map((v, i) => was[i] + (v - was[i]) * k); if (k < 1) { const out = Math.sin(k * Math.PI) * 90; for (let i = 0; i < 3; i++) p[i] += f[i] * out; }
    armTo(q, I, s, s === 'l' ? -1 : 1, p, dir(s === 'r' ? -.55 : .55, -1, .55), dir(sg * (s === 'r' ? 1 : -1) > 0 ? 1 : -1, .12, k > .7 ? -.55 : .1), dir(0, -.2, -1), K);
  } b.stir = true;
}
// what she has had for eight years: four to six a second, uneven, small. The hand, and a little of the forearm. It comes and goes a little by itself
export const tremble = (t, seed = 0) => { const e = .62 + .38 * Math.sin(t * .83 + seed) * Math.sin(t * 1.37 + seed * 2.1); return [Math.sin(t * 29.6 + 1.1 * Math.sin(t * 2.3 + seed)) * e, Math.cos(t * 31.3 + seed + .9 * Math.sin(t * 3.1)) * e * .7]; };
export function shakes6(w, b, k, t = w.t) {
  const q = b.pose, I = w.m.i; for (const s of 'lr') { const m = k[s] || 0; if (m < .01) continue; const [a, c] = tremble(t, s === 'l' ? 2.4 : 0), mv = (n, x) => { const i = I[s + n] * 3; if (i >= 0) { q[i] += a * x * m; q[i + 1] += c * x * m; q[i + 2] += a * x * .5 * m; } }; mv('Elbow', 1.6); mv('Wrist', 6); for (const n of ['Hand', 'Index', 'Pinky', 'Thumb']) mv(n, 12); } b.stir = true;
}

// with both hands put away it is the left sleeve that moves, because the hand that shakes worst is under it. Bigger than in a hand: it is a loose sleeve
export function sleeve6(w, b, k, side = 'l', t = w.t) { if (k < .01) return; const q = b.pose, I = w.m.i, [a, c] = tremble(t, side === 'l' ? 0 : 1.7); for (const [n, x] of [['Elbow', 15], ['Wrist', 7]]) { const i = I[side + n] * 3; q[i] += a * x * k; q[i + 1] += c * x * .6 * k; } b.stir = true; }

// ---- what is small and has to be right ----
function frame(o, up, fwdRaw, K) { const u = norm(up), d = dot(fwdRaw, u), f = norm(fwdRaw.map((v, i) => v - u[i] * d)), l = norm(cross(u, f)); return { f, u, l, at: (x, y, z) => o.map((v, i) => v + (l[i] * x + u[i] * y + f[i] * z) * K) }; }
const headOf = (b, q) => { const h = b.joint('head', q); return frame(h, sub(h, b.joint('neck', q)), sub(b.joint('nose', q), h), b.scale || 1); };
const levelOf = (b, q) => { const h = b.joint('head', q), l = norm(sub(b.joint('lEar', q), b.joint('rEar', q))), f = norm(sub(b.joint('nose', q), h)); return frame(h, cross(f, l), f, b.scale || 1); }; /* the same by the face and not by the neck, for somebody who leans forward and keeps her face up */
const chestOf = (b, q) => { const c = b.joint('chest', q), n = b.joint('neck', q), l = norm(sub(b.joint('lShoulder', q), b.joint('rShoulder', q))), u = norm(sub(n, c)); return frame(c, u, cross(l, u), b.scale || 1); };
const ring = (at, rx, ry, n = 14) => Array.from({ length: n }, (_, i) => at(Math.cos(i / n * 6.283) * rx, Math.sin(i / n * 6.283) * ry));
export function details6(w, g, V, P, q) {
  const b = P.b, s = V.S * (b.scale || 1), F = P.name === 'Ruth' && P.over6 > .01 ? levelOf(b, q) : headOf(b, q), px = p => w.seen_(V, b, p), away = Math.max(.7, .0045 * s);
  if (P.name === 'Hedda' && !w.watch6?.dancing && !w.fall6) {
    const out = w.hands6?.free || { l: 0, r: 0 }, J = n => px(b.joint(n, q)), turned = chestOf(b, q).f[2] < -.35, sleeve = (A, B, wa, wb) => { const d = Math.atan2(B[1] - A[1], B[0] - A[0]), n = [-Math.sin(d), Math.cos(d)], u = [Math.cos(d), Math.sin(d)], c = (o, r, a, t) => [o[0] + (u[0] * a + n[0] * t) * r * s, o[1] + (u[1] * a + n[1] * t) * r * s], S = [c(A, wa, 0, 1), c(B, wb, 0, 1), c(B, wb, .7, .7), c(B, wb, 1, 0), c(B, wb, .7, -.7), c(B, wb, 0, -1), c(A, wa, 0, -1), c(A, wa, -.7, -.7), c(A, wa, -1, 0), c(A, wa, -.7, .7)]; shape(g, S, '#2b2630'); line(g, [...S, S[0]], { w: away * 1.5, seed: 81 + Math.round(wa * 900) }); };
    if (!turned) { const away6 = c => (out[c] || 0) < .35; for (const [c, o] of [['r', 'l'], ['l', 'r']]) if (away6(c)) { { const w1 = J(c + 'Wrist'), w2 = J(c + 'Hand'), w3 = J(c + 'Thumb'), w4 = J(c + 'Pinky'), end = J(c + 'Index').map((v, i) => (v + w2[i] + w3[i] + w4[i]) / 4); sleeve(J(c + 'Elbow'), w1, .05, .046); sleeve(w1.map((v, i) => v + (J(c + 'Elbow')[i] - v) * .4), end, .047, .06); }; if (away6(o) || c === 'l') sleeve(J(o + 'Shoulder').map((v, i) => v + (J(o + 'Elbow')[i] - v) * .25), J(o + 'Elbow'), .052, .05); } } /* not a finger of them is to be seen: each hand goes in under the other arm, inside its sleeve */
    if (F.f[2] > -.15) { const L = [[-.018, -.0495, .079], [-.006, -.047, .0855], [.006, -.047, .0855], [.018, -.0495, .079], [.004, -.0545, .0845], [-.006, -.0545, .0845]].filter(p => F.f[2] > .45 || p[0] * F.l[2] > -.006).map(p => px(F.at(...p))); if (L.length > 2) shape(g, L, '#8f1f27'); } /* dark red, and put on without a mirror for sixty years */
    for (const c of 'lr') { const e = b.joint(c + 'Elbow', q), [x, y] = px(e), r = .034 * s; g.save(); g.globalAlpha *= .8; shape(g, ring((a, d) => [x + a, y + d], r * .8, r), '#4d4552'); for (let i = -2; i <= 2; i++) line(g, [[x - r * .6, y + i * r * .3], [x + r * .6, y + i * r * .3 + r * .08]], { w: away * .8, color: '#8d8393', seed: 60 + i }); g.restore(); } /* darned */
  }
  if (P.name === 'Ruth') {
    const back = F.f[2] < -.3; if (!back) { for (const x of [-.036, .036]) { const o = (a, d) => px(F.at(x + a, .092 + d * .75, .052 - d * .6)); shape(g, ring(o, .031, .027), '#dfe4df'); line(g, [...ring(o, .031, .027), o(.031, 0)], { w: away * 1.7, color: '#3a2a22', seed: 71 + x * 100 }); } line(g, [px(F.at(-.006, .095, .056)), px(F.at(.006, .095, .056))], { w: away * 1.5, color: '#3a2a22', seed: 73 }); } /* pushed up into her hair */
    const side = F.l[2] > 0 ? 1 : -1; line(g, [px(F.at(side * .074, .03, .055)), px(F.at(side * .082, .022, -.06))], { w: Math.max(1.4, .011 * s), color: '#c69a36', seed: 75, straight: true }); /* the pencil */
    const C = chestOf(b, q); if (C.f[2] > .2) { const v = [[-.05, .1, .13], [.05, .1, .13], [.034, -.12, .165], [-.034, -.12, .165]].map(p => px(C.at(...p))); shape(g, v, '#7d94a8'); line(g, [v[0], v[3]], { w: away, seed: 76 }); line(g, [v[1], v[2]], { w: away, seed: 77 }); }
  }
}
