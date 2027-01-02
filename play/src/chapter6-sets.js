// The four new places of chapter six, each one picture walked along, as in chapter5-sets.js. Every place is given in pixels of its picture, 2000 by 1125.
//   school-landing   the way in: the top corridor of the evening school, from the head of the stairs to the lit door. Nobody else is there
//   life-class       the drawing room. The easels and the people at them are the game's. It has two pictures: with Hedda painted on her box, and the same with the box empty (life-class-empty). She is the painted one for as long as she keeps still, and the figure from the moment she gets down
//   brill-hall       the hall of Hedda's and Ruth's flat. The strips of tape are the game's
//   brill-kitchen    their kitchen
// They are the developer's pictures (play/art/chapter6/*.jpg, as they were made), and tools/pictures6.py makes everything else from them: kitchen-table, kitchen-cups and kitchen-chair, which lie exactly over themselves in front of somebody, and the two cards.
//
// WHERE THE NUMBERS CAME FROM: read off the pictures. All of them are on chapter five's frame: the picture is from column 79 to 1921 and from row 110 to 1015, and the foot of the back wall is on row 855.
//   THE HORIZON, row 590: where the two lines between the floor and the side walls meet.
//   THE METRE, on row 930, k: 240. The doors in the side walls are then just under two metres, the kitchen table 77 cm high, the seats of its chairs 42. In the drawing room 257: by that the painted woman on her box is as tall as the figure that takes her place.
//   THE SIDE WALLS: the floor is narrower at the back. On row 930 it goes from column 254 to 1745, on row 905 from 309 to 1690.
//   THE KITCHEN TABLE stands on rows 905 to 950 and the floor in front of it is what is walked on there, row 968. Two sit behind it with their faces to us, one at its left end.
// Also what moves: the painted curtain, the tea, the wind itself (gusts, over a kitchen and over a stage), the tape, the easels, two chairs on the stage, and the five cards
import { ART, ok } from './art.js';
import { tremble } from './chapter6-people.js';
import { line, shape, letter, clamp, lerp, smooth, noise, INK } from './draw.js';

// horizon: the row where somebody would be no size at all. ref: the row where k pixels are a metre. row: the row people walk along. at(): the place on the floor that is seen at a pixel
const make = (id, { k = 240, f = 855, horizon = 590, see = [109, 1016], cols = [79, 1921], rows, ends, ref = 930, row = ref, middle = 1000, ...o }, more) => {
  const X = q => (q - 79) / k, Z = r => (r - f) / (k * .28), Y = r => (f - r) / k, walk = Z(row), size = z => (f + z * k * .28 - horizon) / (ref - horizon), at = (q, r, s = {}) => ({ x: X(middle) + (q - middle) / k / size(Z(r)), z: Z(r), ...s }), spot = (q, [a, b], s = {}) => ({ ...at(q, row), face: -1.5, look: [X(a), Y(b), .1], ...s });
  return { id, art: id, k, f, wide: 2000, paper: '#c2a27a', width: X(cols[1]), from: X(cols[0]), size, middle: X(middle), pixel: [X, Y], tall: [(f - see[0]) / k, (see[1] - f) / k], under: 240 / k, box: [X(middle), 1.5, Z(see[1]), walk], z: rows.map(Z), bounds: ends.map(q => at(q, row).x),
    ground: () => 0, wet: () => false, top: null, hang: [], things: [], zones: [], way: null, floorOf: 'boards', indoors: true, fade: .28, look: { ink: '#2a2622', light: '#e9dcc0', much: .5 }, shade: .34,
    ...o, ...more({ X, Z, spot, walk, at }) };
};
// a small pen that works in the picture's own pixels
export function pen(g, at, u) {
  let n = 0; const q = P => P.map(v => at(...v));
  const T = { g, at, u,
    ink: (P, w = 1.6, c = INK, a = .85) => line(g, q(P), { w: Math.max(.7, w * Math.sqrt(u) * 1.2), color: c, a, seed: ++n * 7, straight: true, step: 14 }),
    oval: (x, y, rx, ry, c, w = 1.4, a = 1) => { const P = Array.from({ length: 25 }, (_, i) => [x + Math.cos(i / 12 * Math.PI) * rx, y + Math.sin(i / 12 * Math.PI) * ry]); if (c) shape(g, q(P), c, { a }); if (w) line(g, q(P), { w: Math.max(.7, w * Math.sqrt(u) * 1.2), a: .85, seed: ++n * 5 }); } };
  return T;
}

export const landing = make('school-landing', { rows: [900, 990], ends: [352, 1690] }, ({ X, spot, walk, at }) => ({
  start: { ...at(364, 930), heading: 0 }, way: [X(1735), 1.2, walk], floorOf: 'lino', door: at(1640, 930).x,
  spots: { coats: spot(566, [566, 620]), drawings: spot(985, [985, 570]), mop: spot(1462, [1535, 740]) }, /* what she turns her head to on the way. What they are is in bark_school_landing in the ink */
}));
// The easels stand in front of whoever walks by: she goes behind them and Hedda too, as one does in such a room
export const life = make('life-class', { k: 257, rows: [900, 992], row: 918, ends: [330, 1664] }, ({ X, Z, spot, walk, at }) => ({
  start: { ...at(1640, 918), heading: Math.PI }, way: [X(1240), 1.2, walk], posing: 1, sleeve: [1031, 1050, 1058, 500, 580] /* from the seam to the edge of it, to bare wall, and its rows */, painted() { return !!this.posing && ok('life-class-ground'); },
  boxAt: { y: .4, x: [at(858, 890).x, at(1143, 890).x], z: [Z(906), Z(917)] }, /* y: how high, where she stands on it. z: where its front is, and she has come down */
  at: { box: at(996, 904, { face: Math.PI / 2 }), off: at(1030, 924, { face: Math.PI / 2 }), talk: at(1475, 918, { face: Math.PI - .4 }), door: at(1664, 926, { face: -.5 }) }, between: q => at(q, 916, { face: Math.PI / 2 + .3 }), jamb: 1789,
  // the seven stools, by the column of the easel in front of each. The one that is free is the nearest to her box on its right
  seats: [[310, 'Pupil1'], [500, 'Pupil2'], [690, 'Pupil3'], [1395, 'Mags'], [1235, ''], [1555, 'Pupil4'], [1708, 'Pupil5']].map(([q, n], i) => ({ n, q, x: at(q, 948).x - .1, z: Z(948 + i % 2 * 2) + .62, y: .46 })),
  zones: [['easels', at(1500, 918).x, .5]],
  spots: { 'empty-easel': spot(1235, [1235, 700], { face: -1.5 }), 'class-door': spot(1650, [1740, 680], { face: -.5 }), 'plaster-foot': spot(590, [590, 510]), 'school-board': spot(1405, [1405, 560]), heater: spot(1290, [1272, 820]), 'class-window': spot(345, [240, 500]) },
}));
Object.defineProperty(life, 'sheet', { get() { return this.posing ? 'life-class' : 'life-class-empty'; } }); /* which of its two pictures is up (world.js draws it once and keeps it: whoever changes posing throws away layers.back) */
export const hall = make('brill-hall', { rows: [888, 990], row: 945, ends: [300, 1700] }, ({ X, Z, spot, walk, at }) => { const one = .44, n = 7, gap = at(1085, 905).x; return {
  start: { ...at(325, 945), heading: 0 }, way: [X(1500), 1.2, walk], look: { ink: '#241f1e', light: '#dcc39a', much: .62 }, laid: 0, jamb: 1789,
  // every strip lies across the way they walk. x: where the first of the four that are missing lies. berit: how deep in the hall Berit steps, beside her and three strips behind
  tape: { one, first: gap - one * n + .2, n, x: gap - .12, z: Z(905), berit: Z(952), rows: [Z(882), Z(985)] },
  at: { hedda: at(560, 905, { face: 0 }), edge: { x: gap - .12, z: Z(905), face: 0 }, door: at(1672, 918, { face: 0 }), in: at(1880, 926) },
  zones: [['hall-tape', at(800, 945).x, .5]],
  spots: { 'tape-gap': spot(900, [1300, 940], { face: .3 }), 'hall-tape': spot(1000, [1200, 940]), 'kitchen-door': spot(1660, [1750, 680], { face: -.4 }), 'street-door': spot(330, [262, 640], { face: Math.PI }), 'coat-pegs': spot(560, [560, 630]), 'hall-mirror': spot(1376, [1376, 650]), mop: spot(1535, [1535, 740]) },
}; });
export const kitchen = make('brill-kitchen', { rows: [935, 1000], row: 968, ends: [250, 1720] }, ({ X, Z, spot, walk, at }) => ({
  start: { ...at(935, 968), heading: 0 }, way: [X(1100), 1.2, walk], floorOf: 'tiles', look: { ink: '#2b2220', light: '#f2d6a2', much: .58 }, windowAt: [1030, 540], curtain: [874, 366, 733] /* its left edge, and its rows */, cups: [[1389.5, 715.5], [1431, 729], [1573.5, 714.5], [1613, 722]], dance: { x: at(830, 945).x, z: Z(945) },
  // table: how high it is at its back and at its front edge (the picture has it a little lower there), how deep in the room the chair at its end is, and itself, and its front edge
  table: { y: .77, front: .71, chair: Z(905), z: Z(940), edge: Z(944),
    // the painted keys lie along the edge that is nearest to us, and Ruth sits at the far one. keys: where her left and her right hand come down on them, between the cups, and how much nearer to us than she is. lean: how far she leans over for it. beats: where Hedda's fingers beat time, on the wood before the first key. stoop: how far she leans for that
    keys: { l: [1656, 765], r: [1530, 765], deep: .6 }, lean: .3, beats: Object.assign([1370, 765], { deep: -.22 }), stoop: .2 },
  at: { middle: at(1130, 930, { face: 1.45 }), ruth: at(1572, 897, { face: Math.PI / 2, y: .5, feet: { l: [.12, .3, 1.15], r: [-.1, .34, 1.95] } }), hedda: at(1429, 897, { face: Math.PI / 2 - .15, y: .43, feet: { l: [.33, .26, 1.0], r: [.17, .3, 1.25] } }) /* feet: where each ankle is from the seat, and which way the shoe points. Hedda has hers to the right, and leaves the tiles on her left to Berit's foot */, sit: at(1298, 914, { face: 0, y: .42 }), come: at(1130, 930, { face: .3 }), lean: at(1428, 957, { face: Math.PI - .5 }), behind: at(1206, 880) /* the gap by which one gets behind the table */, chair6: at(1400, 886) },
  zones: [['kitchen-clock', at(1476, 968).x, .25], ['kitchen-window', at(1030, 968).x, .35]],
  spots: { 'two-handled-cup': spot(1228, [1299, 555]), 'cigarette-case': spot(1330, [1350, 563]) /* and not in front of Hedda, who talks from her chair */, 'solo-costume': spot(371, [371, 680]), 'kitchen-watch': spot(700, [1130, 640], { face: .3 }), 'kitchen-floor': spot(830, [830, 950], { face: .4 }), 'kitchen-chair': spot(1290, [1400, 740], { face: 0 }), 'gas-bill': spot(1290, [1420, 740], { face: 0 }), 'bill-pocket': spot(1336, [1340, 700], { face: Math.PI / 2 }), 'kitchen-out': spot(290, [255, 680], { face: Math.PI }), 'turned-piano': spot(655, [655, 740]), 'drawn-keyboard': spot(1550, [1550, 757]), 'kitchen-radio': spot(1140, [1213, 543]) },
}));
export const SETS6 = { 'school-landing': landing, 'life-class': life, 'brill-hall': hall, 'brill-kitchen': kitchen };

// ---- what the game adds to these places ----
export const hole = (w, V) => { const [X, Y] = w.set.pixel; return (q, r) => [V.x(X(q)), V.y(Y(r), 0)]; };
// a piece of the picture that stands in front of somebody, laid exactly over itself. Its left top corner in the picture
const OVER = { 'kitchen-table': [1290, 708], 'kitchen-cups': [1290, 708], 'kitchen-chair': [1224, 706] };
export function over(w, g, V, name) { if (!ok(name)) return; const u = V.S / w.set.k, I = ART[name].img; g.save(); g.imageSmoothingQuality = 'high'; g.drawImage(I, ...hole(w, V)(...OVER[name]), I.width * u, I.height * u); g.restore(); }

export function easel(w, g, s, i, mine) { // a board on three legs with a sheet clipped to it, turned to whoever sits at it. mine: how far Berit has got: { face, hands }
  const z = s.z - .62, A = w.at(z), u = A.S * .8 /* seven of them side by side, and Hedda is seen over them */, x = A.x(s.x + .1), y = A.y(0, z), q = P => P.map(([a, b]) => [x + a * u, y - b * u]), form = (P, c, wd = 1.5) => { shape(g, q(P), c, { straight: true }); line(g, q([...P, P[0]]), { w: wd, seed: 20 + i * 7, straight: true }); }, ink = (P, wd = 1.5, c = INK, a = .85) => line(g, q(P), { w: wd, seed: 31 + i * 5 + P.length, color: c, a });
  ink([[-.3, 0], [-.05, 1.62]], 3.2, '#7b5b3a'); ink([[.3, 0], [.05, 1.62]], 3.2, '#7b5b3a'); ink([[.02, .12], [0, 1.5]], 2.2, '#5f452c'); form([[-.38, .74], [.38, .74], [.38, .78], [-.38, .78]], '#8f6a45'); form([[-.36, .78], [.36, .78], [.34, 1.42], [-.34, 1.42]], '#a98a60'); form([[-.3, .81], [.3, .81], [.285, 1.38], [-.285, 1.38]], '#e6e0cf', 1.1);
  const P = '#4b4a50', k = [1, .86, 1.12, .95, 1.05, .9, 1][i]; if (mine) { if (mine.face) { ink([[-.06, 1.3], [-.05, 1.2], [.02, 1.12], [.07, 1.2], [.07, 1.3]], 1.4, P); ink([[-.01, 1.25], [.045, 1.2], [0, 1.185]], 1.7, P); } if (mine.hands) { ink([[-.16, .84], [-.17, 1.02], [-.08, 1.1], [.1, 1.1], [.17, 1.02], [.16, .84]], 1.6, P); ink([[-.17, 1.0], [.02, .93], [.15, .97]], 1.4, P); ink([[.17, 1.0], [0, .97], [-.15, .92]], 1.4, P); } return; }
  ink([[-.05 * k, 1.31], [-.055 * k, 1.2], [0, 1.14], [.055 * k, 1.2], [.05 * k, 1.31], [0, 1.345], [-.05 * k, 1.31]], 1.3, P); ink([[-.03, 1.14], [-.15 * k, 1.09], [-.18 * k, .95], [-.12 * k, .82]], 1.5, P); ink([[.03, 1.14], [.15 * k, 1.09], [.18 * k, .95], [.12 * k, .82]], 1.5, P); ink([[-.17 * k, .98], [.05, .93], [.14 * k, .98]], 1.3, P); ink([[.17 * k, .98], [0, .95], [-.14 * k, .93]], 1.3, P); if (s.n === 'Mags') for (const d of [.02, .042, .062]) ink([[.15 * k + d, 1.08], [.18 * k + d, .95], [.12 * k + d, .85]], 1.4, P);
}
export function strips(w, g, V, hold = 0) { // white cloth tape, one strip for every step. hold: the four that are being put down now, 0 to 4
  const T = w.set.tape, one = (x, i, grow = 1) => { const [a, b] = T.rows, z1 = lerp(a, b, grow), A = w.at(a), B = w.at(z1), h = .027, P = [[A.x(x - h), A.y(0, a)], [A.x(x + h), A.y(0, a)], [B.x(x + h), B.y(0, z1)], [B.x(x - h), B.y(0, z1)]]; shape(g, P, i % 3 ? '#ece7d8' : '#e2dcc9', { straight: true }); line(g, [...P, P[0]], { w: 1, seed: 40 + i, a: .6, straight: true }); };
  for (let i = 0; i < T.n; i++) one(T.first + i * T.one, i); const n = w.shown?.tape6 ? 4 : hold; for (let i = 0; i < 4; i++) if (n > i + .08) one(T.x + .1 + i * T.one, i + 20, clamp(n - i)); for (let i = 0; i < 2; i++) one(T.x + .1 + (4 + i) * T.one, i + 30);
}
export function seat6(w, g, x, z, turn, part, up = 0) { // a plain chair on the stage. part: 'under' is what is behind whoever sits in it, 'over' in front
  const C = Math.cos(turn), S = Math.sin(turn), pt = ([f, y, r]) => { const X = x + f * C - r * S, Z = z + f * S + r * C, V = w.at(Z); return [V.x(X), V.y(y + up, Z)]; }, P = [], leg = (f, r, y = .45) => P.push({ at: [[f, 0, r], [f, y, r]], open: 1, w: 3.4, color: '#6b4a30' }); leg(-.2, -.2, .92); leg(-.2, .2, .92); leg(.2, -.2); leg(.2, .2); P.push({ at: [[-.22, .45, -.22], [.22, .45, -.22], [.22, .45, .22], [-.22, .45, .22]], fill: '#a87a4c' }, { at: [[-.2, .7, -.2], [-.2, .9, -.2], [-.2, .9, .2], [-.2, .7, .2]], fill: '#a87a4c' });
  const near = p => { const c = p.at.reduce((v, q) => [v[0] + q[0], v[2] ? 0 : v[1] + q[2]], [0, 0]).map(v => v / p.at.length); return c[0] * S + c[1] * C > .1; }; let n = 4; P.filter(p => near(p) === (part === 'over')).forEach(p => { const q = p.at.map(pt); if (p.fill) shape(g, q, p.fill, { straight: true }); line(g, p.open ? q : [...q, q[0]], { w: p.w || 1.6, color: p.color || INK, seed: n += 5, straight: true }); });
}

// ---- the wind, as it is seen: always both seen and heard, two pulses before it gets to her. It never says which way she will go ----
const gust = (t, a, b) => smooth(a, (a + b) / 2, t) * (1 - smooth((a + b) / 2, b, t));
export function windBehind(w, g, V, G) { // what it touches first, at the back of the room: the painted curtain, let out to its right from the rail down, slice by slice. It is the picture's own curtain, and covers itself
  const S = w.set, A = ART[S.id + '-ground'], k = S.curtain ? gust(G.t, -2.1, .5) : 0; if (k < .01 || !A?.ready) return; const at = hole(w, V), n = A.img.width / S.wide, [x0, y0, y1] = S.curtain, H = 5; g.save(); g.imageSmoothingQuality = 'high';
  for (let y = y0; y < y1; y += H) { const h = Math.min(H, y1 - y), v = (y - y0) / (y1 - y0), x1 = lerp(957, 964.5, v), b = k * smooth(0, .6, v) * (34 + 15 * Math.sin(w.t * 9 - v * 5)), [a, t] = at(x0, y), [c, d] = at(x1 + b, y + h); g.drawImage(A.img, x0 * n, y * n, (x1 - x0) * n, h * n, a, t, c - a, d - t + .6); }
  g.restore();
}
// the painted Hedda's left sleeve (the one on our right), which has her bad hand under it: the picture's own pixels, let out and taken in by three of them at most between her lapel and the bare wall beside her, slice by slice, five times a second and never evenly. Nothing else of her moves
export function trembles6(w, g, V, k) {
  const S = w.set, A = ART[S.id + '-ground']; if (!A?.ready) return; const at = hole(w, V), n = A.img.width / S.wide, [x0, edge, x1, y0, y1] = S.sleeve, [a] = tremble(w.t, 0), H = 2; g.save(); g.imageSmoothingQuality = 'high';
  for (let y = y0; y < y1; y += H) { const v = (y - y0) / (y1 - y0), d = k * Math.sin(v * Math.PI) * (2.3 * a + .8 * Math.sin(w.t * 33 - v * 7)), put = (s0, s1, t0, t1) => { const [l, t] = at(t0, y), [r, b] = at(t1, y + H); g.drawImage(A.img, s0 * n, y * n, (s1 - s0) * n, H * n, l, t, r - l, b - t + .4); }; put(x0, edge, x0, edge + d); put(edge, x1, edge + d, x1); }
  g.restore();
}
export function tea(w, g, V, k) { // rings in four cups
  if (k < .02) return; const T = pen(g, hole(w, V), V.S / w.set.k); for (const [x, y] of w.set.cups || []) for (let i = 0; i < 2; i++) { const r = ((w.t * 2.6 + i / 2 + x * .01) % 1); T.oval(x + Math.sin(w.t * 60 + x) * .5 * k, y, 12 * r, 3.2 * r, null, 1.5, 1); T.ink([[x - 11 * r, y], [x, y - 3 * r], [x + 11 * r, y]], 1.6, '#f3d9a8', .9 * k * (1 - r)); }
}
const SEED = Array.from({ length: 64 }, (_, i) => [(i * .61803) % 1, (i * .41421 + .3) % 1, (i * .73205 + .1) % 1]);
export function windOver(w, g, V, G, b) { // and then it comes across the floor, and passes her
  const S = w.set, stage = S.id === 'weighhouse-stage', t = G.t, A = w.at(b.z), hx = A.x(b.x), hy = A.y(1.1, b.z), u = A.S, k = smooth(-2, -1.1, t) * (1 - smooth(.5, 1.4, t)); if (k < .01) return; g.save(); g.lineCap = 'round';
  // from: where it comes from on the picture. The window in the kitchen; on the stage it comes from the empty seats, which is where we are
  const from = stage ? (s => [hx + (s[0] - .5) * 7.4 * u, hy + (1.7 + s[1] * .7) * u]) : (s => { const p = hole(w, V)(...(w.set.windowAt || [911, 520])); return [p[0] + (s[0] - .5) * 1.3 * u, p[1] + (s[1] - .5) * 1.1 * u]; });
  if (stage) for (const [i, s] of SEED.entries()) { const e = (t + 2 + s[2] * .5) / 2.2, a = clamp(e), F = from(s), past = Math.max(0, e - 1), x = lerp(F[0], hx + (s[0] - .5) * 2.6 * u, a) + noise(w.t * .9 + i, 3) * .16 * u + past * (s[0] - .5) * 3 * u, y = lerp(F[1], hy + (s[1] - .55) * 1.9 * u, smooth(0, 1, a)) - Math.sin(a * 3) * .3 * u - past * .7 * u; g.globalAlpha = k * (.35 + .6 * s[2]); g.fillStyle = '#fff3cf'; g.beginPath(); g.arc(x, y, (.008 + .013 * s[1]) * u, 0, 7); g.fill(); }
  for (const [i, s] of SEED.slice(0, stage ? 7 : 11).entries()) { const F = from(s), to = [hx + (s[2] - .5) * 1.4 * u, hy + (s[1] - .6) * 1.7 * u], P = []; for (let j = 0; j <= 10; j++) { const e = (t + 2) / 2 - .06 - s[2] * .16 - j * .024 * (1 + s[0]); if (e < 0 || e > 1.6) continue; const a = Math.min(1, e), o = Math.max(0, e - 1); P.push([lerp(F[0], to[0], a) + Math.sin(e * 7 + i) * .11 * u + o * (s[2] - .5) * 3 * u, lerp(F[1], to[1], smooth(0, 1, a)) + Math.cos(e * 6 + i * 2) * .07 * u - o * .4 * u]); } if (P.length > 2) line(g, P, { w: 1.1 + s[1] * 1.3, color: stage ? '#fff0c9' : '#fff6df', a: k * (.4 + .4 * s[0]), seed: i }); }
  g.restore();
}
export function hairs(w, g, V, b, k, color, n = 7) { // a few loose hairs, lifted by it as it goes by
  if (k < .03) return; const J = p => w.seen_(V, b, b.joint(p)), h = J('head'), nk = J('neck'), s = V.S * (b.scale || 1), up = Math.atan2(h[1] - nk[1], h[0] - nk[0]); for (let i = 0; i < n; i++) { const a = up + (i / (n - 1) - .5) * 2.3, r = .088 * s, l = (.05 + .075 * k * (1 + .5 * Math.sin(w.t * 23 + i * 2))) * s, x = h[0] + Math.cos(a) * r, y = h[1] + Math.sin(a) * r, side = Math.sin(w.t * 13 + i) * .5 + .6; line(g, [[x, y], [x + Math.cos(a) * l * .6 + side * l * .3, y + Math.sin(a) * l * .7], [x + Math.cos(a) * l * .7 + side * l * .9, y + Math.sin(a) * l]], { w: 1.4, color, a: Math.min(1, k * 1.6), seed: i }); }
}
export function light6(w, g, V, x, z, k) { if (k < .01) return; const A = w.at(z), G = g.createRadialGradient(0, 0, 0, 0, 0, 1); G.addColorStop(0, `rgba(255,244,206,${.7 * k})`); G.addColorStop(.7, `rgba(255,238,190,${.42 * k})`); G.addColorStop(1, 'rgba(255,238,190,0)'); g.save(); g.translate(A.x(x), A.y(0, z)); g.scale(1.5 * A.S, .5 * A.S); g.fillStyle = G; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); }

// ---- the cards, 340 by 190 ----
const pic = (g, id, tall = 190) => { if (!ok(id)) return; g.imageSmoothingQuality = 'high'; g.drawImage(ART[id].img, 0, 0, 340, tall); };
const near = (g, set, [x0, y0, x1, y1]) => { const A = ART[set + '-ground']; g.save(); g.beginPath(); g.rect(0, 0, 340, 190); g.clip(); if (A?.ready) { const n = A.img.width / 2000; g.imageSmoothingQuality = 'high'; g.drawImage(A.img, x0 * n, y0 * n, (x1 - x0) * n, (y1 - y0) * n, 0, 0, 340, 340 * (y1 - y0) / (x1 - x0)); } g.restore(); };
const disc = (g, x, y, rx, ry, c) => { const P = Array.from({ length: 33 }, (_, i) => [x + Math.cos(i / 16 * Math.PI) * rx, y + Math.sin(i / 16 * Math.PI) * ry]); shape(g, P, c); line(g, P, { w: 1.8, seed: Math.round(rx) }); };
export const CARDS6 = {
  'mags-drawing'(g) { pic(g, 'mags-drawing-a', 208); }, 'cigarette-case'(g) { pic(g, 'cigarette-case-a'); },
  'two-handled-cup'(g) { near(g, 'brill-kitchen', [1246, 524, 1352, 583.2]); }, 'solo-costume'(g) { near(g, 'brill-kitchen', [92, 494, 690, 828]); },
  'gas-bill'(g) { // paper, and what Ruth wrote on it: one, then one two, up to twenty-five, and down again
    g.fillStyle = '#a57a4a'; g.fillRect(0, 0, 340, 190); for (let i = 0; i < 9; i++) line(g, [[-5, 170 + i * 4], [345, 160 + i * 4]], { w: .8, color: '#7f5a34', a: .4, seed: i }); g.save(); g.translate(170, 95); g.rotate(-.03); shape(g, [[-150, -84], [148, -88], [152, 82], [-148, 86]], '#ece6d3', { straight: true }); line(g, [[-150, -84], [148, -88], [152, 82], [-148, 86], [-150, -84]], { w: 1.5, seed: 5, straight: true }); for (let i = 0; i < 4; i++) line(g, [[-138, 66 + i * 4], [-60 + i * 12, 66 + i * 4]], { w: 1, color: '#9aa6b0', a: .5, seed: i }); const o = { font: 'La Belle Aurore', color: '#2b2a3a', align: 'center', tilt: 0 };
    letter(g, '1', 0, -66, 15, o); letter(g, '1 2', 0, -52, 15, o); letter(g, '1 2 3', 0, -38, 15, o); letter(g, '1 2 3 4', 0, -24, 15, o); for (const y of [-14, -9, -4]) disc(g, 0, y, .9, .9, '#2b2a3a'); letter(g, '1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25', 0, 12, 10.5, o); for (const y of [19, 24, 29]) disc(g, 0, y, .9, .9, '#2b2a3a'); letter(g, '1 2 3', 0, 45, 15, o); letter(g, '1 2', 0, 58, 15, o); letter(g, '1', 0, 71, 15, o); g.restore(); },
};
Object.assign(CARDS6['mags-drawing'], { fine: 3, tall: 208 }); /* as tall as its picture: book.js */
