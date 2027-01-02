// The three places of chapter five, each one picture walked along, as in chapter3-sets.js. Every place is given in pixels of its picture, 2000 by 1125.
//   lift-hall            the hall with the two lifts. At ten to one at night, and at six in the morning (the same picture, lighter and colder: morning())
//   maternity-corridor   at one at night, and at ten past three
//   midwives-room        once
// They are the developer's pictures (play/art/chapter5/*.jpg, as they were made), and tools/pictures5.py makes everything else from them:
//   room-chair, room-chair-arm, room-lamp, room-cupboard, room-bed, room-blanket, ward-slippers-left, -right     what stands in front of somebody, laid exactly over itself
//   room-door, hall-door     the leaves of the two doors that people go through beside
//   lift-car, ward-dark, ward-lit     what is seen behind a lift or a door that opens
// The doors that open are the painted ones: their leaves are taken out of the picture while the game runs, and slid or swung (leaf(), swing()). The lamps that come on are the painted lamps.
//
// WHERE THE NUMBERS CAME FROM: read off the pictures. All three were drawn on one frame: the picture is from column 79 to 1921 and from row 110 to 1015, inside a ruled line and a margin of tan paper, and the foot of the back wall is on row 855.
//   THE HORIZON, row 600: where the lines of the ceiling meet. The foot of the wall is 255 rows under it, so our eyes are as high up as a tall person's.
//   THE METRE: every door opens from row 539 to 852, and a door is about two metres: 154 pixels to the metre at the wall. (In the midwives' room 164: the door is a little low, and the chair, the bed and the shelf a little less large.) It grows evenly from nothing at row 600, so it is
//   200 and 213 on row 930, where people walk, and 235 on row 990. By the same measure the wheelchairs are 93 cm high, the drinks machine 1.80, the armchair 1.15, and the bed 2.20 m long and 53 cm high.
//   THE FLOOR: from row 855 to 1015 it is 2.85 m deep and, at the depth where she dances, about 9 m from side to side in the hall and the corridor. All of the dance needs 1.65 by 7.3 m.
//   UNDER THE PICTURE there is its own paper: while a strip is under her feet the picture may go up until some of that is seen (`under`, below()), and the strip lies on it.
import { ART, ok, sheet, piece } from './art.js';
import { line, shape, letter, clamp, lerp, smooth, INK } from './draw.js';

// horizon: the row where somebody would be no size at all. ref: the row people walk along, where k pixels are a metre
const make = (id, { k, f = 855, horizon = 600, see = [109, 1016], cols = [79, 1921], rows, ends, ref = 930, middle = 1000, ...o }, more) => {
  const X = q => (q - 79) / k, Z = r => (r - f) / (k * .28), Y = r => (f - r) / k, walk = Z(ref), size = z => (f + z * k * .28 - horizon) / (ref - horizon), spot = (q, [a, b], s = {}) => ({ x: X(q), z: walk, face: -1.5, look: [X(a), Y(b), .1], ...s });
  const at = (q, r, s = {}) => ({ x: X(middle) + (q - middle) / k / size(Z(r)), z: Z(r), ...s }); /* the place on the floor that is seen at a pixel */
  // a piece in front of somebody lies exactly over itself in the picture, and is only drawn when somebody is behind it. row: where it meets the floor
  const over = (name, [x0, y0, x1, y1], row) => ({ id: name, cut: true, front: Z(row), origin: [(79 - x0) / k, -y0 / k], box: [X(x0), Y(y0), X(x1), Y(y1)], art(g, p) { piece(g, name, ...p(0, f / k, 0), p(1, 0, 0)[0] - p(0, 0, 0)[0]); return true; }, draw() {} });
  return { id, art: id, k, f, wide: 2000, paper: '#c2a27a', width: X(cols[1]), from: X(cols[0]), size, middle: X(middle), pixel: [X, Y], tall: [(f - see[0]) / k, (see[1] - f) / k], under: 240 / k, box: [X(middle), 1.5, Z(see[1]), walk], z: rows.map(Z), bounds: ends.map(X),
    ground: () => 0, wet: () => false, top: null, hang: [], things: [], zones: [], way: null, floorOf: 'lino', indoors: true, fade: .28, look: { ink: '#2a2622', light: '#e6dfc9', much: .5 }, shade: .34,
    back(g, p) { sheet(g, id + '-ground', p, p(1, 0, 0)[0] - p(0, 0, 0)[0]); },
    ...o, ...more({ X, Z, spot, walk, at, over }) };
};
export const fit5 = S => { // the picture and its pieces are told how large they are, once they are there
  const A = ART[S.id + '-ground']; if (A?.ready && A.x0 == null) Object.assign(A, { px: A.img.width / S.wide * S.k, x0: -79 / S.k, top: S.f / S.k });
  for (const T of S.things) if (T.origin && ART[T.id]) Object.assign(ART[T.id], { px: S.k, x: T.origin[0], y: T.origin[1], shade: false });
};

// The hall. The whole dance so far is danced here, 7.3 m from side to side: 0.9 m of floor is left at each end
// lifts: where each opens, and where its two doors meet. plate: the little screen over it. Both on the picture
export const liftHall = make('lift-hall', { k: 200, rows: [885, 990], ends: [150, 1860] }, ({ X, Z, spot, walk, at }) => ({
  start: { x: X(660), z: walk, heading: 0 } /* half way along the hall: from here she and the lifts are in one picture */, way: [X(1500), 1.2, walk], lamp: [X(1000), Z(930)],
  lifts: [{ x: [1233.4, 1347.4], m: 1290.6, plate: [1282.6, 493.4, 1306, 505.4] }, { x: [1411, 1522], m: 1466, plate: [1457.6, 493.4, 1481, 505.4] }], liftRows: [538.6, 848],
  stairs: { x: [1692.6, 1828], rows: [538.6, 860], leaf: ['hall-door', 1726, 532] },
  dance: { x: X(1050), z: 1.75 }, top5: 1.7, /* top5: how deep in the floor the run from the top begins */
  at: { sunniva: at(1284, 824, { face: Math.PI / 2 }), odile: at(1466, 893, { face: -1.35 }), oskar: at(1470, 928, { face: -1.4 }), inLift: at(1462, 830), stairs: at(1712, 880), up: at(1711, 826), desk: at(345, 886, { face: .5 }), asks: { x: X(1050) - 2.1, z: 1, face: .35 }, talk: { x: 5.08, z: 1.55, face: .3 } /* where Sunniva stands for the last talk, when Berit is at watch: in the gap between two porters, and not before one, with room for the coat over her arm. They stand round Berit 1.16 m apart there, and room5() in chapter5.js moves them when they stand along the lifts */, rail: at(600, 887, { face: .25 }), watch: { x: 8.25, z: 1.2, face: Math.PI - .3 } /* beside Odile, on the far side of her: what is said after the dance is said to her */, door: at(398, 885, { face: .35 }) },
  // before anybody asks anything of them, they stand in front of the lifts
  line: [945, 1030, 1118, 1205, 1290, 1375].map((q, i) => at(q, i % 2 ? 893 : 886, { face: -Math.PI / 2 + (i % 3 - 1) * .1 })),
  zones: [['hall-rail', X(790), .9], ['lift-one', X(1290), .5]],
  spots: { 'lift-one': spot(1290, [1290, 690]), 'lift-two': spot(1466, [1466, 690]), 'floor-board': spot(1138, [1138, 600]), 'drinks-machine': spot(994, [980, 680]), 'night-desk': spot(560, [525, 680]), wheelchairs: spot(778, [778, 790]), 'front-door': spot(268, [268, 650], { face: Math.PI }), 'hall-floor': spot(1050, [1050, 950], { face: .3 }), 'hall-rail': spot(1613, [1613, 713], { face: -1.2 }), 'rail-end': spot(421, [421, 713], { face: Math.PI, go: -1 }), sunniva: spot(640, [545, 700], { face: Math.PI }) },
}));
// The corridor. The bed comes out of the second door and goes in at the last one; the lift is at the other end. They sit on the floor under the plain piece of wall, one each side of the night lamp
export const ward = make('maternity-corridor', { k: 200, rows: [885, 990], ends: [150, 1860] }, ({ X, Z, spot, walk, at, over }) => ({
  start: { x: X(240), z: walk, heading: 0 }, way: [X(1412), 1.2, walk], look: { ink: '#23242a', light: '#d8cfb4', much: .62 },
  last: { x: [1599, 1823.4], m: 1711.6, rows: [538.6, 850.6] }, out: { x: [630.6, 750.4], rows: [538.6, 850.6] },
  dance: { x: X(1180), z: 1.85, 'ebb-three': { dx: .5 }, 'ebb-four': { dx: .1 } }, beside: { x: 1.15, z: -1.15 },
  at: { out: at(690, 816), from: at(690, 855).x, bed: { x: at(690, 855).x + .55, z: walk }, last: { x: X(1460), z: walk }, away: at(1711, 805), gone: at(1711, 855).x, sunniva: at(1290, 908, { face: Math.PI }), sit: at(1236, 874), beside: at(1104, 874) },
  things: [over('ward-slippers-left', [514, 840, 590, 880], 875), over('ward-slippers-right', [758, 840, 828, 880], 876)],
  zones: [['corridor-rail', X(1170), .5], ['night-lamp', X(568), .4]],
  spots: { 'ward-door': spot(400, [690, 700]), 'midwives-door': spot(1400, [1375, 700]), 'corridor-floor': spot(1180, [1180, 950], { face: .3 }), 'corridor-wall': spot(1104, [1170, 740], { ...at(1104, 874), face: 1.4 }), 'tin-lid': spot(1104, [1236, 790], { ...at(1104, 874), face: null }), 'corridor-end': spot(222, [218, 690], { face: Math.PI }), 'tea-cups': spot(975, [959, 708]), 'harbour-window': spot(885, [905, 640]), slippers: spot(560, [552, 862]) },
}));
export const midwives = make('midwives-room', { k: 213, rows: [885, 990], ends: [170, 1850] }, ({ X, Z, spot, walk, at, over }) => ({
  start: { x: X(345), z: walk, heading: 0 }, way: [X(1100), 1.2, walk], look: { ink: '#2e2820', light: '#efdfb6', much: .5 }, dance: { x: X(1030), z: 1.7, 'ebb-two': { dx: .4 } }, beside: { x: -.55, z: -.85 },
  bell: [280.4, 487.6, 14.6], door: { x: [204.4, 368], rows: [538.6, 860], leaf: ['room-door', 198, 532] },
  at: { chair: at(556, 880, { face: .8, y: .36 }), front: at(600, 920), door: at(327, 816), inside: at(338, 902) /* in front of the row where the armchair's arm meets the floor (896): from here she goes to the right before it, and not behind it */, round: at(400, 932), sunniva: at(840, 914, { face: .4 }), bed: at(1668, 869, { y: .53 }), sit: at(1648, 884, { face: -.5, y: .52 }), palm: at(1172, 868, { face: -.15 }) },
  things: [over('room-chair', [415, 665, 672, 914], 868), over('room-chair-arm', [415, 760, 560, 914], 896), over('room-lamp', [630, 558, 736, 880], 870), over('room-cupboard', [1246, 672, 1430, 880], 872), over('room-bed', [1456, 726, 1884, 896], 862), over('room-blanket', [1484, 740, 1626, 834], 876)],
  zones: [['night-kettle', X(1365), .35], ['exam-bed', X(1690), .5]],
  spots: { lino: spot(1030, [1030, 950], { face: .3 }), 'watch-ebb': spot(1430, [1030, 700], { face: Math.PI }), 'exam-bed': spot(1682, [1682, 770], { x: at(1668, 869).x, z: Z(905) }), 'peppermint-tin': spot(1377, [1377, 540]), 'baby-wall': spot(1010, [1018, 555]), 'shift-menu': spot(1556, [1544, 596]), 'pell-stopwatch': spot(1282, [1316, 640]), 'midwives-out': spot(300, [328, 700], { face: Math.PI }), 'sideways-chair': spot(560, [548, 780]), 'knitted-uterus': spot(1462, [1434, 520]), 'night-kettle': spot(1330, [1368, 712]) },
}));
export const SETS5 = { 'lift-hall': liftHall, 'maternity-corridor': ward, 'midwives-room': midwives };

// ---- a pixel of the picture on the canvas, and pieces of the picture itself ----
export const hole = (w, V) => { const S = w.set, [X, Y] = S.pixel; return (q, r) => [V.x(X(q)), V.y(Y(r), 0)]; };
const quad = (g, P) => { g.beginPath(); P.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.closePath(); };
const paint = (g, at, A, n, [sx, sy, sw, sh], x0, y0, x1, y1) => { const [a, b] = at(x0, y0), [c, d] = at(x1, y1); g.drawImage(A.img, sx * n, sy * n, sw * n, sh * n, a, b, c - a, d - b); };
const from = (g, w, at, src, x0, y0, x1, y1) => { const A = ART[w.set.id + '-ground']; if (A?.ready) paint(g, at, A, A.img.width / w.set.wide, src, x0, y0, x1, y1); };
const room = (g, at, name, [a, b], [t, d]) => { const A = ART[name]; if (A?.ready) paint(g, at, A, 1, [0, 0, A.img.width, A.img.height], a, t, b, d); };
const glow = (g, at, u, x, y, rx, ry, c, a) => { const [X, Y] = at(x, y), G = g.createRadialGradient(0, 0, 0, 0, 0, 1); G.addColorStop(0, `rgba(${c},${a})`); G.addColorStop(.35, `rgba(${c},${a * .42})`); G.addColorStop(1, `rgba(${c},0)`); g.save(); g.globalCompositeOperation = 'screen'; g.translate(X, Y); g.scale(rx * u, ry * u); g.fillStyle = G; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); };
const spill = (g, at, [a, b], y, k, wide = 60) => { const p = [at(a, y), at(b, y), at(b + wide, 985), at(a - wide, 985)], G = g.createLinearGradient(0, p[0][1], 0, p[2][1]); G.addColorStop(0, `rgba(255,214,140,${.42 * k})`); G.addColorStop(1, 'rgba(255,214,140,0)'); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = G; quad(g, p); g.fill(); g.restore(); }; /* what comes out of it on to the floor */

// ---- six in the morning in the hall: the same picture, lighter and colder. Its paper stays as it was ----
export function morning(w, g, V) {
  const at = hole(w, V), [a, y0] = at(80, 111), [b, y1] = at(1920, 1014), flat = (how, c) => { g.globalCompositeOperation = how; g.fillStyle = c; g.fillRect(a, y0, b - a, y1 - y0); }; g.save(); flat('soft-light', 'rgba(190,214,238,.62)'); flat('color', 'rgba(150,172,190,.3)');
  const G = g.createLinearGradient(at(150, 0)[0], 0, at(1250, 0)[0], 0); G.addColorStop(0, 'rgba(126,152,180,.36)'); G.addColorStop(1, 'rgba(84,104,126,.1)'); flat('screen', G); g.restore();
}

// ---- the holes in the back wall that people come and go by. draw: whoever is in it. Where the leaf of an open door stands in it, it is between us and whoever has gone past it ----
export function doorway(w, g, V, D, who) {
  const at = hole(w, V), u = V.S / w.set.k, [a, b] = D.x, [t, d] = D.rows; g.save(); quad(g, [at(a, t), at(b, t), at(b, d), at(a, d)]); g.clip(); const near = who.filter(P => P.b.z > -.22), put = P => P.draw(); who.filter(P => !near.includes(P)).forEach(put);
  if (D.leaf && who.length && ok(D.leaf[0])) { const [n, x, y] = D.leaf, I = ART[n].img; g.drawImage(I, ...at(x, y), I.width * u, I.height * u); } near.forEach(put); g.restore();
}
const clipped = (g, at, [a, b], [t, d], f) => { g.save(); quad(g, [at(a, t), at(b, t), at(b, d), at(a, d)]); g.clip(); f(); g.restore(); };
// a lift. open: 0 to 1. inside: whoever is in it, drawn between the back of it and its doors. The two halves of the painted door go back into the wall
export function drawLift(w, g, V, i, open, inside) {
  if (open < .004) return; const S = w.set, at = hole(w, V), u = V.S / S.k, { x, m, plate: [p, q, r, s] } = S.lifts[i], [a, b] = x, [t, d] = S.liftRows, o = open * .985;
  clipped(g, at, x, [t, d], () => room(g, at, 'lift-car', x, [t, d])); clipped(g, at, x, [t, 860], () => inside?.());
  clipped(g, at, x, [t, d], () => { for (const [x0, x1, by] of [[a, m, (a - m) * o], [m, b, (b - m) * o]]) { from(g, w, at, [x0, t, x1 - x0, d - t], x0 + by, t, x1 + by, d); const e = by < 0 ? x1 + by : x0 + by; if (open > .02) line(g, [at(e, t), at(e, d)], { w: Math.max(1, 1.9 * u), seed: 31 + i, straight: true }); } });
  spill(g, at, [a, b], 850, open); const [px, py] = at(p, q), [rx, ry] = at(r, s); g.save(); g.globalAlpha = open; g.fillStyle = '#ffd98a'; g.fillRect(px, py, rx - px, ry - py); g.restore(); glow(g, at, u, (p + r) / 2, (q + s) / 2, 46, 30, '255,196,104', .75 * open);
}
// one leaf of a painted door, swung away from us about its hinge, as the world has its depths: a metre behind the wall everything is .22 smaller, towards the middle of the picture. a: 0 shut, to 1, a little past square, so that a bed can go by it
function swing(g, w, at, [x0, x1], [t, d], hinge, a) {
  const th = a * 1.92, C = Math.cos(th), S = Math.sin(th), far = Math.abs(x1 - x0) / 154 * S, wide = x1 - x0, N = Math.max(8, Math.ceil(wide * Math.abs(C) / 5)), dir = hinge === x0 ? 1 : -1, k = v => 1 - .22 * v * far, sx = v => 1000 + ((dir > 0 ? x0 : x1) + dir * v * wide * C - 1000) * k(v), top = v => 600 + (t - 600) * k(v), low = v => 600 + (d - 600) * k(v), A = ART[w.set.id + '-ground']; if (!A?.ready) return; const n = A.img.width / w.set.wide;
  for (let i = 0; i < N; i++) { const v0 = i / N, v1 = (i + 1) / N, m = (v0 + v1) / 2, s0 = dir > 0 ? x0 + v0 * wide : x1 - v1 * wide, a0 = Math.min(sx(v0), sx(v1)), a1 = Math.max(sx(v0), sx(v1)), [X0, Y0] = at(a0, top(m)), [X1, Y1] = at(a1, low(m)); g.drawImage(A.img, s0 * n, t * n, wide / N * n, (d - t) * n, X0 - .4, Y0, X1 - X0 + .8, Y1 - Y0); }
  const P = [at(sx(0), top(0)), at(sx(1), top(1)), at(sx(1), low(1)), at(sx(0), low(0))]; g.save(); g.globalAlpha = .3 * S; g.fillStyle = '#1a1410'; quad(g, P); g.fill(); g.restore(); line(g, P, { w: 1.9, seed: 37, straight: true });
}
export function drawDoor(w, g, V, open, inside) { // the double door at the far end of the ward
  if (open < .004) return; const { x, m, rows } = w.set.last, [a, b] = x, at = hole(w, V); clipped(g, at, x, rows, () => room(g, at, 'ward-lit', x, rows)); const back = open > .75, right = () => clipped(g, at, x, rows, () => swing(g, w, at, [m, b], rows, b, open)); if (back) right(); clipped(g, at, x, [rows[0], 860], () => inside?.()); clipped(g, at, x, rows, () => swing(g, w, at, [a, m], rows, a, open)); if (!back) right(); /* we see in from the left: the right leaf, once it stands back, is behind whoever goes by it, and behind the bed */ spill(g, at, x, 852, open, 110);
}
export function wardOut(w, g, V, open, inside) { // the ward door that the bed comes out of
  if (open < .004) return; const { x, rows } = w.set.out, at = hole(w, V); clipped(g, at, x, rows, () => room(g, at, 'ward-dark', x, rows)); clipped(g, at, x, [rows[0], 860], () => inside?.()); clipped(g, at, x, rows, () => swing(g, w, at, x, rows, x[0], open));
}
export function redLamp(w, g, V, k) { // the painted lamp over the door, lit red
  const L = w.set.bell; if (k < .01 || !L) return; const at = hole(w, V), u = V.S / w.set.k, [q, r, R] = L, [x, y] = at(q, r); g.save(); g.globalAlpha = k; g.beginPath(); g.arc(x, y, (R - .8) * u, 0, 7); g.clip(); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#ff4a34'; g.fillRect(x - R * u, y - R * u, 2 * R * u, 2 * R * u); const G = g.createRadialGradient(x - 2 * u, y - 3 * u, 0, x, y, R * u); G.addColorStop(0, 'rgba(255,170,120,.85)'); G.addColorStop(1, 'rgba(255,40,20,0)'); g.globalCompositeOperation = 'screen'; g.fillStyle = G; g.fillRect(x - R * u, y - R * u, 2 * R * u, 2 * R * u); g.restore();
  glow(g, at, u, q, r, 150, 130, '255,70,44', .62 * k);
}
// the picture's own paper, under its frame: as much of it as there is, and then the same paper again, turned over
export function below(w, g, V) {
  const A = ART[w.set.id + '-ground']; if (!A?.ready || !w.stripUp) return; const at = hole(w, V), n = A.img.width / w.set.wide, [a, y0] = at(0, 1032), [b, y1] = at(2000, 1124.5), h = y1 - y0; g.drawImage(A.img, 0, 1032 * n, A.img.width, 92.5 * n, a, y0, b - a, h);
  const s = 58 * n, e = h / 92.5 * 58; for (let i = 0; i < 3; i++) { g.save(); g.translate(0, y1 + e * i - .5); if (i % 2 === 0) { g.translate(0, e); g.scale(1, -1); } g.drawImage(A.img, 0, 1066 * n, A.img.width, s, a, 0, b - a, e + .7); g.restore(); }
}
export function pool(w, g, V, x, z, k, hall) { if (k < .01) return; if (hall) { const at = hole(w, V), [a, y0] = at(80, 111), [b, y1] = at(1920, 1014); g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = .62 * k; g.fillStyle = '#5d6884'; g.fillRect(a, y0, b - a, y1 - y0); g.restore(); } /* the rest of the hall goes darker, or nobody would see that there is a light. Only in chapter five's own hall (hall): chapters four, seven and eight draw their light with this too, in other places, and eight's has no picture to measure in */ const A = w.at(z), X = A.x(x), Y = A.y(0, z), G = g.createRadialGradient(0, 0, 0, 0, 0, 1); G.addColorStop(0, `rgba(255,244,206,${.72 * k})`); G.addColorStop(.7, `rgba(255,238,190,${.46 * k})`); G.addColorStop(1, 'rgba(255,238,190,0)'); g.save(); g.translate(X, Y); g.scale(1.75 * A.S, .58 * A.S); g.fillStyle = G; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); }

// ---- things with a size of their own that can be turned: a list of flat pieces in metres, seen from where we sit ----
const clip0 = (q, open) => { const r = [], n = q.length; q.forEach((a, i) => { const b = q[(i + 1) % n], end = open && i === n - 1, k = a[2] / (a[2] - b[2]), c = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, 0]; if (a[2] >= 0) { r.push(a); if (b[2] < 0 && !end) r.push([...c, 1]); } else if (b[2] >= 0 && !end) r.push(c); }); return r; }; /* a corner with a fourth number has no line after it */
function solid(w, g, { x, z, turn: a, s = 1, out }, pieces) { /* out: only what of it has come out of the wall into the room, z over 0. Where it is cut there is no line */
  const C = Math.cos(a), S = Math.sin(a), pt = ([f, y, r]) => { const X = x + (f * C - r * S) * s, Z = z + (f * S + r * C) * s, V = w.at(Z); return [V.x(X), V.y(y * s, Z), Z]; }; let n = 3;
  pieces.map(P => { let q = P.at.map(pt); const mid = q.reduce((v, c) => v + c[2], 0) / q.length; /* of all of it: what has been cut off by the wall does not bring the rest nearer */ if (out) { q = clip0(q, P.open); if (q.length < 2) return null; } return { P, q, z: mid + (P.up || 0) }; }).filter(Boolean).sort((a, b) => a.z - b.z).forEach(({ P, q }) => { if (P.fill) shape(g, q.map(v => [v[0], v[1]]), P.fill, { straight: !P.round }); const open = q.findIndex(v => v[3]), run = open < 0 ? P.open ? q : [...q, q[0]] : [...q.slice(open + 1), ...q.slice(0, open + 1)]; if (P.ink !== 0 && run.length > 1) line(g, run.map(v => [v[0], v[1]]), { w: P.w || 1.5, seed: n += 4, straight: !P.round, color: P.color || INK }); });
}
const ring = (f, y, r, R, n = 18) => Array.from({ length: n }, (_, i) => [f + Math.cos(i / n * 6.283) * R, y + Math.sin(i / n * 6.283) * R, r]);
// the hospital bed: 2 m long, its head at -1. The end that is pushed is the head's. Ines lies in it, propped up
export const BED = { half: 1.02, wide: .36, top: .68 }; /* no wider than the painted door that it comes out of, which is 78 cm */
export function drawBed(w, g, B) {
  const { half: L, wide: W, top: H } = BED, pieces = []; for (const f of [-L + .12, L - .12]) for (const r of [-W + .05, W - .05]) { pieces.push({ at: ring(f, .07, r, .07, 10), fill: '#3b3a37', round: 1 }, { at: [[f, .12, r], [f, .42, r]], open: 1, w: 3, color: '#6e726c' }); }
  for (const r of [-W, W]) pieces.push({ at: [[-L, .42, r], [L, .42, r], [L, .54, r], [-L, .54, r]], fill: '#b6bab3' }, { at: [[-L + .05, .54, r], [L - .05, .54, r], [L - .05, H, r], [-L + .05, H, r]], fill: '#e4dfcd', up: .001 });
  pieces.push({ at: [[-L, .54, -W], [L, .54, -W], [L, H, -W], [L, H, W], [L, .54, W], [-L, .54, W], [-L, H, W], [-L, H, -W]], fill: '#e4dfcd', ink: 0, up: -.3 }, { at: [[-L, H, -W], [L, H, -W], [L, H, W], [-L, H, W]], fill: '#ece7d6' });
  for (const [f, y] of [[-L, 1.06], [L, .92]]) pieces.push({ at: [[f, .42, -W], [f, y, -W + .05], [f, y, W - .05], [f, .42, W]], fill: '#9a7a54', w: 1.8 });
  const b = B.breath || 0; pieces.push({ at: [[-L + .08, H, -.26], [-.52, H + .3, -.26], [-.52, H + .3, .26], [-L + .08, H, .26]], fill: '#f4f0e2', up: .02 } /* pillows */, { at: [[-.5, H + .02, W], [-.42, H + .26 + b * .02, W - .16], [-.1, H + .34 + b * .03, .12], [.22, H + .24, .1], [.6, H + .2, .06], [.9, H + .1, W - .1], [.95, H - .12, W + .01], [-.4, H - .14, W + .01]], fill: '#8fa7ad', round: 1, up: .3 } /* the blanket, over what she is having */);
  solid(w, g, B, pieces);
}
export function inesHead(w, g, B, o = {}) { // a head, a plait and two hands on the blanket: all that is seen of her
  const C = Math.cos(B.turn), S = Math.sin(B.turn), at = (f, y, r) => { const X = B.x + f * C - r * S, Z = B.z + f * S + r * C, V = w.at(Z); return [V.x(X), V.y(y, Z), V.S, Z]; }, [x, y, s, Zh] = at(-.6, BED.top + .37, .06), f = C >= 0 ? 1 : -1, el = (a, b, rx, ry, c) => { const P = Array.from({ length: 17 }, (_, i) => [a + Math.cos(i / 8 * Math.PI) * rx * s, b + Math.sin(i / 8 * Math.PI) * ry * s]); shape(g, P, c); line(g, P, { w: 1.2, seed: Math.round(rx * 900) }); };
  if (!B.out || Zh > 0) { el(x - f * .03 * s, y - .03 * s, .115, .115, '#2c1d18'); el(x + f * .018 * s, y, .082, .1, '#a86f4c'); const e = o.shut ? [[.03, 0], [.055, .004]] : [[.036, -.006], [.05, -.006]]; for (const dx of [0, .034]) line(g, [[x + f * (e[0][0] - .022 + dx) * s, y + e[0][1] * s], [x + f * (e[1][0] - .022 + dx) * s, y + e[1][1] * s]], { w: 2, seed: 4 }); line(g, [[x + f * .022 * s, y + .045 * s], [x + f * .06 * s, y + .042 * s]], { w: 1.5, seed: 9 }); }
  const [hx, hy, , Z2] = at(-.06, BED.top + .36, .3); if (B.out && Z2 < .16) return; /* with the blanket, which has gone in by then */ el(hx, hy, .06, .034, '#a86f4c'); const [kx, ky] = at(.06, BED.top + .34, .34); el(kx, ky, .058, .032, '#a86f4c');
}
// the wheelchair. part: 'under' is what is behind whoever sits in it, 'over' what is in front of them, from where we sit
export function wheelchair(w, g, C, part) {
  const P = []; for (const r of [-.29, .29]) { P.push({ at: ring(-.05, .31, r, .31), w: 2.6, color: '#2e2d2b', round: 1 }, { at: ring(-.05, .31, r * 1.05, .25), w: 1.2, color: '#8b8d88', round: 1 }, { at: ring(.38, .09, r * .85, .09, 10), w: 2, fill: '#4b4a46', round: 1 }, { at: [[-.22, .5, r], [-.24, .96, r], [-.36, .97, r]], open: 1, w: 3.2, color: '#6e726c' }, { at: [[-.2, .68, r], [.22, .68, r], [.24, .48, r]], open: 1, w: 3.4, color: '#4f4a44' }, { at: [[.24, .48, r * .85], [.4, .2, r * .8], [.52, .1, r * .7]], open: 1, w: 2.6, color: '#6e726c' }); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 6 + (C.roll || 0); P.push({ at: [[-.05 + Math.cos(a) * .29, .31 + Math.sin(a) * .29, r], [-.05 - Math.cos(a) * .29, .31 - Math.sin(a) * .29, r]], open: 1, w: .7, color: '#8b8d88' }); } }
  P.push({ at: [[-.22, .5, -.27], [-.24, .93, -.27], [-.24, .93, .27], [-.22, .5, .27]], fill: '#3f4d55', up: .02 }, { at: [[-.2, .49, -.27], [.24, .49, -.27], [.24, .49, .27], [-.2, .49, .27]], fill: '#34424a' });
  const a = C.turn, front = p => { const c = p.at.reduce((v, q) => [v[0] + q[0], v[1] + q[2]], [0, 0]).map(v => v / p.at.length); return c[0] * Math.sin(a) + c[1] * Math.cos(a) > .04; }; solid(w, g, C, P.filter(p => front(p) === (part === 'over')));
}

// ---- the cards, 340 by 190 ----
const pic = (g, id) => { if (!ok(id)) return false; g.imageSmoothingQuality = 'high'; g.drawImage(ART[id].img, 0, 0, 340, 190); return true; }, hand = { font: 'La Belle Aurore', color: '#2b2a3a', tilt: -.03 };
const near = (g, set, [x0, y0, x1, y1], draw) => { const u = 340 / (x1 - x0), at = (q, r) => [(q - x0) * u, (r - y0) * u], A = ART[set + '-ground']; g.save(); g.beginPath(); g.rect(0, 0, 340, 190); g.clip(); if (A?.ready) { const n = A.img.width / 2000; g.imageSmoothingQuality = 'high'; g.drawImage(A.img, x0 * n, y0 * n, (x1 - x0) * n, (y1 - y0) * n, 0, 0, 340, 340 * (y1 - y0) / (x1 - x0)); } draw?.(at, u); g.restore(); }; /* a piece of the room's own picture, seen near */
const cloth = g => { g.fillStyle = '#4f6b57'; g.fillRect(0, 0, 340, 190); for (let i = 0; i < 5; i++) line(g, [[-10, 24 + i * 40], [120, 14 + i * 44], [350, 34 + i * 38]], { w: 6, color: '#41594a', a: .5, seed: i }); };
const disc = (g, x, y, rx, ry, c) => { const P = Array.from({ length: 33 }, (_, i) => [x + Math.cos(i / 16 * Math.PI) * rx, y + Math.sin(i / 16 * Math.PI) * ry]); shape(g, P, c); line(g, P, { w: 1.8, seed: Math.round(rx) }); }, no = g => letter(g, 'NO', 171, 107, 34, { font: 'Over the Rainbow', color: '#2b2a3a', align: 'center', tilt: -.06 });
export const CARDS5 = {
  'peppermint-tin'(g) { if (!pic(g, 'peppermint-tin-a')) { cloth(g); disc(g, 172, 104, 92, 66, '#87a58c'); disc(g, 170, 95, 92, 64, '#a9c5a6'); disc(g, 170, 95, 82, 56, '#b4cdaf'); for (const s of [-1, 1]) line(g, [[170 + s * 14, 62], [170 + s * 38, 52], [170 + s * 24, 70]], { w: 1.8, color: '#4d7050', seed: 7 + s }); shape(g, [[66, 82], [276, 76], [280, 112], [70, 119]], '#e4ddc9'); line(g, [[66, 82], [276, 76], [280, 112], [70, 119], [66, 82]], { w: 1.3, seed: 12, color: '#8b8473' }); no(g); } else letter(g, 'NO', 174, 77, 23, { font: 'Over the Rainbow', color: '#2b2a3a', align: 'center', base: 'middle', tilt: -.5 }); }, /* on the painted tin the tape runs up across the lid */
  'tin-open'(g) { if (pic(g, 'tin-open-a')) return; cloth(g); disc(g, 124, 102, 86, 62, '#87a58c'); disc(g, 124, 96, 78, 54, '#f3efe2'); [[92, 78], [120, 72], [150, 80], [80, 100], [108, 96], [136, 98], [164, 102], [96, 118], [124, 120], [150, 122], [110, 136]].forEach(([x, y], i) => { disc(g, x, y + 3, 15, 10, '#cfc4a0'); disc(g, x, y, 15, 10 + i % 2, '#efe5c4'); }); disc(g, 268, 128, 62, 42, '#a9c5a6'); shape(g, [[214, 120], [246, 116], [250, 134], [216, 140]], '#e4ddc9'); shape(g, [[292, 112], [332, 100], [338, 120], [296, 131]], '#e4ddc9'); letter(g, 'N', 228, 136, 22, { font: 'Over the Rainbow', color: '#2b2a3a' }); letter(g, 'O', 306, 124, 22, { font: 'Over the Rainbow', color: '#2b2a3a' }); },
  'baby-wall'(g) { near(g, 'midwives-room', [889, 486, 1147, 630.2]); }, /* the gap and its pin, with two rows and three photographs round it */
  'shift-menu'(g) { near(g, 'midwives-room', [1484, 551, 1604, 618.1], at => { ['2', '5', '6', '9', '12', '13', '16', '19', '20', '23', '24'].forEach((n, i) => { const [x, y] = at(1526 + (i % 3) * 18, 576 + Math.floor(i / 3) * 12.4); letter(g, n + '.' + (i > 9 ? '1' : '12'), x, y, 23, { ...hand, align: 'center' }); if (i < 8) line(g, [[x - 21, y - 4], [x + 21, y - 12]], { w: 2.1, color: '#8a1c18', seed: 20 + i }); }); }); }, /* written on the painted sheet itself */
  'pell-stopwatch'(g) { near(g, 'midwives-room', [1352, 610, 1472, 677.1]); g.fillStyle = 'rgba(60,44,28,.28)'; g.fillRect(0, 0, 340, 190); g.save(); g.globalAlpha = .35; disc(g, 178, 116, 80, 76, '#2a2018'); g.restore(); /* the wall that it hangs on, and the watch itself turned over in her hand */ line(g, [[158, -6], [164, 22]], { w: 5, color: '#6b5a44', seed: 3 }); line(g, [[186, -6], [177, 22]], { w: 5, color: '#6b5a44', seed: 4 }); disc(g, 170, 30, 10, 10, '#a9a89c'); disc(g, 170, 112, 78, 75, '#a3a296'); disc(g, 170, 112, 70, 67, '#bdbbae'); const o = { font: 'Special Elite', color: '#4a4a44', align: 'center', tilt: -.02 }; letter(g, 'SIT DOWN', 170, 94, 19, o); letter(g, 'SOMETIMES.', 170, 117, 19, o); letter(g, 'PELL', 170, 143, 17, o); },
};
