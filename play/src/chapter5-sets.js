// The three places of chapter five, each one picture walked along, as in chapter3-sets.js. Every place is given in pixels of its picture, 2000 by 1125, seen straight on, with the foot of the back wall on row 750.
//   lift-hall            the hall with the two lifts. At ten to one at night, and at six in the morning (the same picture, lighter and colder: MORNING)
//   maternity-corridor   at one at night, and at ten past three
//   midwives-room        once
// THE PICTURES ARE STAND-INS, drawn here by code in ink and flat colour, with everything where the briefs put it (design/chapter5/pictures.md). When a painted picture is there it is used instead and nothing else changes:
//   play/art/chapter5/lift-hall.jpg, maternity-corridor.jpg, midwives-room.jpg, and the tin's two cards, peppermint-tin-a.jpg and tin-open-a.jpg
// If a door or a lift stands somewhere else in the painting, its pixels are changed below (DOORS in each place), and the game opens it there.
// Also what moves in these places: the two lifts, the wide door at the end of the ward, the red lamp, the bed on its wheels with Ines in it, and the wheelchair.
import { ART, ok, sheet } from './art.js';
import { line, shape, letter, clamp, lerp, smooth, INK } from './draw.js';

// horizon: the row where somebody would be no size at all. ref: the row people walk along, where k pixels are a metre
const make = (id, { k, f = 750, horizon, see = [90, 1040], cols = [100, 1900], rows, ends, ref = 880, middle = 1000, ...o }, more) => {
  const X = q => (q - 79) / k, Z = r => (r - f) / (k * .28), Y = r => (f - r) / k, walk = Z(ref), size = z => (f + z * k * .28 - horizon) / (ref - horizon), spot = (q, [a, b], s = {}) => ({ x: X(q), z: walk, face: -1.5, look: [X(a), Y(b), .1], ...s });
  const wall = q => X(middle) + (q - middle) / k / size(0); /* where on the floor beside the wall the pixel q is */
  return { id, art: id, k, f, wide: 2000, paper: '#c2a27a', width: X(cols[1]), from: X(cols[0]), size, middle: X(middle), pixel: [X, Y], tall: [(f - see[0]) / k, (see[1] - f) / k], box: [X(middle), 1.5, Z(see[1]), walk], z: rows.map(Z), bounds: ends.map(X),
    ground: () => 0, wet: () => false, top: null, hang: [], things: [], zones: [], way: null, floorOf: 'lino', indoors: true, fade: .28, look: { ink: '#2a2622', light: '#e6dfc9', much: .5 }, shade: .34,
    back(g, p) { if (ok(id + '-ground')) return sheet(g, id + '-ground', p, p(1, 0, 0)[0] - p(0, 0, 0)[0]); const u = (p(1, 0, 0)[0] - p(0, 0, 0)[0]) / k; DRAW[id](pen(g, (q, r) => p(X(q), Y(r), 0), u)); },
    ...o, ...more({ X, Z, Y, spot, walk, wall }) };
};
// a small pen that works in the picture's own pixels
function pen(g, at, u) {
  let n = 0; const q = P => P.map(v => at(...v));
  const T = { g, at, u,
    fill: (P, c, a = 1) => shape(g, q(P), c, { straight: true, a }), ink: (P, w = 1.6, c = INK, a = .85) => line(g, q(P), { w: Math.max(.7, w * Math.sqrt(u) * 1.2), color: c, a, seed: ++n * 7, straight: true, step: 14 }),
    box: (x0, y0, x1, y1, c, w = 1.6, edge = INK) => { const P = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; if (c) T.fill(P, c); if (w) T.ink([...P, P[0]], w, edge); },
    oval: (x, y, rx, ry, c, w = 1.4, a = 1) => { const P = Array.from({ length: 25 }, (_, i) => [x + Math.cos(i / 12 * Math.PI) * rx, y + Math.sin(i / 12 * Math.PI) * ry]); if (c) shape(g, q(P), c, { a }); if (w) line(g, q(P), { w: Math.max(.7, w * Math.sqrt(u) * 1.2), a: .85, seed: ++n * 5 }); },
    glow: (x, y, rx, ry, c, a) => { const [X, Y] = at(x, y), G = g.createRadialGradient(0, 0, 0, 0, 0, 1), h = Math.round(a * 255).toString(16).padStart(2, '0'); G.addColorStop(0, c + h); G.addColorStop(1, c + '00'); g.save(); g.translate(X, Y); g.scale(rx * u, ry * u); g.fillStyle = G; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); } };
  return T;
}
const shell = (T, { cream, green, floor, deep, band = 600, top = 60 }) => { // the wall, its painted band and the floor, inside a thin ruled frame
  T.fill([[-400, -400], [2400, -400], [2400, 1600], [-400, 1600]], '#c2a27a'); T.fill([[70, 40], [1930, 40], [1930, 1090], [70, 1090]], floor); T.fill([[70, top], [1930, top], [1930, 750], [70, 750]], cream); T.fill([[70, band], [1930, band], [1930, 750], [70, 750]], green); T.ink([[70, band], [1930, band]], 1.2, '#5d6a5b', .7); T.fill([[70, 738], [1930, 738], [1930, 750], [70, 750]], deep); T.ink([[70, 750], [1930, 750]], 2.4);
  for (let i = 1; i < 6; i++) { const r = 750 + 340 * Math.pow(i / 6, 1.35); T.ink([[70, r], [1930, r]], .8, '#8b8468', .22); } for (let i = -9; i <= 9; i++) T.ink([[1000 + i * 118, 750], [1000 + i * 205, 1090]], .8, '#8b8468', .16); T.ink([[70, 40], [1930, 40], [1930, 1090], [70, 1090], [70, 40]], 1.4, '#4b3a2b', .8);
};
const rail = (T, pieces, y = 640) => { for (const [a, b] of pieces) { T.fill([[a, y - 6], [b, y - 6], [b, y + 6], [a, y + 6]], '#9b6a40'); T.ink([[a, y - 6], [b, y - 6]], 1.3); T.ink([[a, y + 6], [b, y + 6]], 1.6); for (let x = a + 24; x < b - 10; x += 110) T.ink([[x, y + 6], [x, y + 17], [x + 7, y + 20]], 2, '#4b463c'); } };
const slippers = (T, x) => { for (const d of [0, 21]) { T.oval(x + d, 757 + d * .3, 15, 6, '#b08d86', 1.3); T.oval(x + d + 6, 754 + d * .3, 8, 4.4, '#8b6460', 1); } };
const wardDoor = (T, a, b, y = 460) => { T.box(a - 10, y - 10, b + 10, 750, '#8d8064', 1.4); T.box(a, y, b, 750, '#d9caa3'); T.box(a + 28, y + 30, a + 62, y + 130, '#5f6b70', 1.2); T.ink([[b - 26, 620], [b - 26, 655]], 4, '#5b564c'); T.oval((a + b) / 2, y - 34, 15, 11, '#8e6f60', 1.3); };

const DRAW = {
  'lift-hall'(T) {
    shell(T, { cream: '#d9cdae', green: '#93a08a', floor: '#cfc6a8', deep: '#6f7a68' }); rail(T, [[345, 385], [610, 868], [990, 1196], [1604, 1690], [1822, 1905]]);
    // the glass front doors, with rain and a street lamp outside
    T.box(118, 432, 342, 750, '#5c5344', 1.8); T.box(130, 444, 228, 746, '#38434c'); T.box(232, 444, 330, 746, '#38434c'); T.glow(178, 530, 70, 100, '#e8b765', .75); T.ink([[178, 530], [178, 746]], 2.2, '#1f262b'); for (let i = 0; i < 26; i++) { const x = 136 + (i * 53) % 186, y = 450 + (i * 97) % 270; T.ink([[x, y], [x - 4, y + 20]], .9, '#a9b7bf', .6); } T.ink([[218, 590], [218, 650]], 4, '#a58b5a'); T.ink([[242, 590], [242, 650]], 4, '#a58b5a');
    // the desk, with its small lamp on
    T.box(462, 560, 516, 640, '#6a4c3a', 1.4); T.glow(430, 575, 130, 90, '#f3cf85', .6); T.box(392, 612, 604, 750, '#a77f58', 1.8); T.box(384, 602, 612, 616, '#bd976b', 1.6); T.ink([[430, 602], [430, 575]], 2.4); T.fill([[410, 578], [450, 578], [441, 556], [419, 556]], '#e9c06c'); T.ink([[410, 578], [450, 578], [441, 556], [419, 556], [410, 578]], 1.4); T.box(540, 584, 574, 602, '#efe7d0', 1.1);
    for (let i = 0; i < 5; i++) { const x = 650 + i * 40; T.oval(x + 16, 712, 21, 36, null, 2); T.oval(x + 16, 712, 14, 27, null, .8); T.fill([[x + 7, 620], [x + 25, 620], [x + 25, 704], [x + 7, 704]], '#55656b'); T.ink([[x + 7, 620], [x + 25, 620], [x + 25, 704], [x + 7, 704], [x + 7, 620]], 1.4); T.ink([[x + 4, 606], [x + 7, 620]], 2.6); T.ink([[x + 28, 606], [x + 25, 620]], 2.6); }
    // the drinks machine, and the blank board
    T.glow(928, 600, 130, 170, '#dff0d8', .42); T.box(876, 478, 980, 750, '#7d3f37', 1.9); T.box(888, 494, 968, 610, '#e7edd3', 1.4); for (let i = 0; i < 6; i++) T.box(894 + (i % 3) * 25, 504 + (i > 2 ? 52 : 0), 912 + (i % 3) * 25, 544 + (i > 2 ? 52 : 0), ['#b5804c', '#d6c195', '#7f4c33'][i % 3], 1); T.box(900, 664, 956, 716, '#2d2623', 1.2);
    T.box(1008, 420, 1166, 566, '#3c4a4c', 2); for (let i = 0; i < 5; i++) T.ink([[1026, 446 + i * 24], [1148, 446 + i * 24]], 1, '#76868a', .6);
    for (const [a, b] of HALL.lifts) { T.box(a - 14, HALL.top - 14, b + 14, 750, '#6f7370', 1.8); T.box(a, HALL.top, b, 750, '#b9bdb6', 1.8); T.ink([[(a + b) / 2, HALL.top], [(a + b) / 2, 750]], 1.8); for (let i = 1; i < 4; i++) for (const s of [0, 1]) T.ink([[a + (b - a) / 2 * s + i * (b - a) / 8, HALL.top + 14], [a + (b - a) / 2 * s + i * (b - a) / 8, 738]], .8, '#7c827d', .35); T.oval((a + b) / 2, HALL.top - 34, 12, 12, '#8a8066', 1.4); } T.box(1392, 596, 1410, 632, '#d8d3bf', 1.2);
    T.box(1692, 452, 1820, 750, '#6d6048', 1.6); T.box(1704, 462, 1810, 750, '#2f2b27', 0); for (let i = 0; i < 5; i++) T.ink([[1714 + i * 16, 744 - i * 26], [1780 + i * 5, 744 - i * 26]], 1.4, '#8c826d', .8); T.fill([[1810, 462], [1760, 474], [1760, 764], [1810, 750]], '#c3ab7c'); T.ink([[1810, 462], [1760, 474], [1760, 764], [1810, 750]], 1.7);
    T.fill([[930, 62], [1070, 62], [1056, 78], [944, 78]], '#f2ddaa'); T.fill([[1330, 62], [1450, 62], [1438, 76], [1342, 76]], '#f2ddaa'); T.glow(1000, 900, 620, 170, '#fff0c4', .5); T.glow(1395, 640, 300, 280, '#ffe9b8', .34); T.glow(1000, 200, 520, 300, '#fff0c8', .2);
    T.fill([[70, 40], [860, 40], [560, 600], [70, 600]], '#4b4a55', .13); T.fill([[1600, 40], [1930, 40], [1930, 750], [1640, 750]], '#4b4a55', .16);
  },
  'maternity-corridor'(T) {
    shell(T, { cream: '#bfb9a5', green: '#84917f', floor: '#bdb494', deep: '#5e695b' }); rail(T, [[246, 286], [464, 506], [684, 726], [944, 1376], [1504, 1576], [1814, 1905]]);
    T.box(106, 446, 244, 750, '#6f7370', 1.8); T.box(118, 460, 232, 750, '#a3a8a3', 1.7); T.ink([[175, 460], [175, 750]], 1.7); wardDoor(T, 300, 450); wardDoor(T, 520, 670); slippers(T, 262); slippers(T, 480);
    T.box(738, 456, 932, 626, '#8d8064', 1.8); T.box(748, 466, 922, 614, '#26343f', 1.4); T.fill([[748, 566], [922, 566], [922, 614], [748, 614]], '#1c2932'); for (const [x, h] of [[776, 46], [810, 58], [880, 50]]) { T.ink([[x, 566], [x, 566 - h]], 2, '#54646c'); T.ink([[x - 12, 566 - h + 8], [x + 30, 566 - h]], 1.8, '#54646c'); if (x !== 810) T.oval(x + 30, 566 - h, 2.6, 2.6, '#d4573f', 0); } for (let i = 0; i < 12; i++) T.oval(756 + i * 14.4, 568 + (i * 7) % 6, 1.7, 1.7, '#eac274', 0); T.ink([[835, 466], [835, 614]], 2.4, '#8d8064'); T.box(730, 614, 940, 626, '#c9bb93', 1.4); for (const x of [858, 884]) { T.fill([[x - 9, 590], [x + 9, 590], [x + 7, 614], [x - 7, 614]], '#e9e2cd'); T.ink([[x - 9, 590], [x + 9, 590], [x + 7, 614], [x - 7, 614], [x - 9, 590]], 1.3); T.ink([[x - 4, 582], [x - 1, 572], [x - 5, 562]], .9, '#d8d4c6', .5); }
    T.box(1384, 452, 1500, 750, '#8d7a50', 1.8); T.box(1396, 464, 1488, 750, '#f1c878', 1.2); T.fill([[1488, 464], [1512, 476], [1512, 766], [1488, 750]], '#c3ab7c'); T.ink([[1488, 464], [1512, 476], [1512, 766], [1488, 750]], 1.5); T.fill([[1396, 750], [1488, 750], [1560, 900], [1360, 900]], '#f4d48b', .42); T.glow(1440, 640, 200, 220, '#f7cf7c', .4);
    T.box(1580, 436, 1812, 750, '#6f6a55', 1.8); T.box(1592, 448, 1696, 746, '#cdbf9b', 1.7); T.box(1696, 448, 1800, 746, '#cdbf9b', 1.7); T.box(1650, 490, 1680, 590, '#56636a', 1.1); T.box(1712, 490, 1742, 590, '#56636a', 1.1); T.ink([[1592, 748], [1800, 748]], 3, '#f6d68c', 1);
    T.fill([[70, 40], [1930, 40], [1930, 600], [70, 600]], '#46526b', .26); T.fill([[70, 600], [1930, 600], [1930, 1090], [70, 1090]], '#46526b', .1); for (const x of [270, 700, 1010, 1330, 1860]) { T.box(x - 14, 712, x + 14, 728, '#fbe3a4', 1.2); T.glow(x, 748, 190, 80, '#ffdf9a', .5); }
  },
  'midwives-room'(T) {
    shell(T, { cream: '#dcc79d', green: '#a3a37f', floor: '#cdb98e', deep: '#7a7a5c', band: 610 });
    T.box(112, 356, 268, 750, '#8d7a50', 1.8); T.box(124, 370, 256, 750, '#3f4a50', 1.2); T.box(124, 640, 256, 646, '#6b5540', 0); T.glow(190, 740, 80, 40, '#ffdf9a', .5); T.oval(190, 330, 17, 13, '#8b5a50', 1.4);
    T.fill([[70, 750], [330, 750], [330, 640], [300, 600], [330, 560], [420, 556], [470, 575], [480, 640], [520, 640], [530, 750]], '#cdb98e', 0);
    // the armchair, one arm worn flat, and the lamp beside it
    T.fill([[318, 752], [306, 560], [330, 528], [430, 524], [452, 556], [456, 650], [508, 640], [518, 756]], '#7c5a49'); T.ink([[318, 752], [306, 560], [330, 528], [430, 524], [452, 556], [456, 650], [508, 640], [518, 756], [318, 756]], 2); T.fill([[330, 690], [456, 672], [470, 704], [336, 722]], '#94705a'); T.ink([[330, 690], [456, 672], [470, 704], [336, 722], [330, 690]], 1.5); T.fill([[446, 650], [514, 636], [518, 652], [452, 668]], '#c9ad86'); T.ink([[446, 650], [514, 636], [518, 652], [452, 668], [446, 650]], 1.4);
    T.glow(545, 470, 330, 330, '#ffe3a0', .62); T.ink([[545, 750], [545, 470]], 3, '#574534'); T.oval(545, 752, 26, 7, '#574534', 1.3); T.fill([[500, 474], [590, 474], [570, 402], [520, 402]], '#efcc86'); T.ink([[500, 474], [590, 474], [570, 402], [520, 402], [500, 474]], 1.7);
    // the photographs: five rows, and one gap in the third
    for (let r = 0; r < 5; r++) for (let c = 0; c < 10; c++) { const x = 628 + c * 31.5, y = 330 + r * 45; if (r === 2 && c === 5) { T.oval(x + 13, y + 5, 2.6, 2.6, '#a8322a', .8); continue; } T.box(x, y, x + 26, y + 36, '#efe4c9', 1); T.fill([[x + 4, y + 4], [x + 22, y + 4], [x + 22, y + 27], [x + 4, y + 27]], ['#b7a79a', '#a8a596', '#c0a894', '#9fa3a0'][(r * 3 + c * 7) % 4]); T.oval(x + 13, y + 15, 5.4, 6.4, '#dcb79b', .7); }
    // the shelf with its four things, the kettle under it, and the one sheet
    T.box(992, 474, 1226, 486, '#9b6a40', 1.7); T.ink([[1012, 486], [1012, 502], [1024, 486]], 1.5); T.ink([[1206, 486], [1206, 502], [1194, 486]], 1.5); T.box(1008, 436, 1060, 474, '#a4493f', 1.6); T.box(1005, 429, 1063, 440, '#b9665a', 1.4); T.box(1086, 458, 1114, 474, '#a8c0a2', 1.5); T.box(1093, 454, 1107, 474, '#e5dfcf', 1);
    T.ink([[1144, 486], [1144, 508]], 1.4); T.oval(1144, 522, 14, 14, '#c9c7ba', 1.6); T.oval(1144, 522, 9.5, 9.5, '#f1ecdb', .9); T.ink([[1144, 522], [1149, 516]], 1.2); T.fill([[1172, 474], [1168, 444], [1178, 430], [1206, 430], [1216, 446], [1212, 474]], '#d993a0'); T.ink([[1172, 474], [1168, 444], [1178, 430], [1206, 430], [1216, 446], [1212, 474]], 1.5); T.ink([[1176, 438], [1208, 438], [1218, 450]], 1.2, '#f4ddd9', 1);
    T.box(1020, 640, 1140, 750, '#a08056', 1.8); T.ink([[1080, 640], [1080, 750]], 1.2); T.fill([[1056, 640], [1060, 598], [1098, 598], [1104, 640]], '#c9cdc6'); T.ink([[1056, 640], [1060, 598], [1098, 598], [1104, 640], [1056, 640]], 1.6); T.ink([[1060, 602], [1046, 606], [1050, 622]], 2.6); T.ink([[1098, 604], [1114, 598]], 3); T.box(1262, 402, 1318, 478, '#f0e8d2', 1.4); T.oval(1290, 407, 3, 3, '#6b7a8a', .8);
    // the narrow bed along the wall
    const [a, b] = ROOM.bed; T.fill([[a + 20, 770], [b, 770], [b, 790], [a + 20, 790]], '#6b5a40', .25); for (const x of [a + 22, b - 22]) T.ink([[x, 610], [x, 782]], 5, '#6e726c'); T.ink([[a + 22, 730], [b - 22, 730]], 3.4, '#6e726c'); T.fill([[a, 560], [b, 560], [b, 588], [a, 588]], '#d9d6c4'); T.fill([[a, 588], [b, 588], [b, 622], [a, 622]], '#8fa39b'); T.ink([[a, 560], [b, 560], [b, 622], [a, 622], [a, 560]], 2); T.ink([[a, 588], [b, 588]], 1.4); T.fill([[a + 14, 556], [a + 24, 534], [a + 116, 536], [a + 124, 560]], '#ece7d6'); T.ink([[a + 14, 556], [a + 24, 534], [a + 116, 536], [a + 124, 560]], 1.5); T.box(b - 96, 532, b - 12, 560, '#b7705f', 1.5); T.ink([[b - 96, 546], [b - 12, 546]], 1.1);
    T.fill([[70, 40], [1930, 40], [1930, 200], [70, 200]], '#5a4632', .1);
  },
};

const HALL = { lifts: [[1212, 1376], [1426, 1590]], top: 456 }, WARD = { door: [1592, 1800], top: 448, out: [520, 670] }, ROOM = { bed: [1360, 1874] };
// The hall. The whole dance so far is danced here, 7.7 m from side to side
export const liftHall = make('lift-hall', { k: 172, horizon: 300, rows: [772, 1000], ends: [150, 1870] }, ({ X, Z, spot, walk, wall }) => ({
  start: { x: X(215), z: walk, heading: 0 }, way: [X(1500), 1.2, walk], lifts: HALL.lifts, liftTop: HALL.top, dance: { x: X(1190), z: Z(890) }, lamp: [X(1000), Z(900)],
  at: { sunniva: { x: wall(1296), z: -.55, face: Math.PI / 2 }, odile: { x: wall(1480) + .1, z: Z(812), face: -1.35 }, oskar: { x: wall(1480) + .1, z: Z(840), face: -1.4 }, stairs: { x: wall(1752), z: -.4 }, desk: { x: X(560), z: Z(812), face: .5 }, rail: { x: X(620), z: Z(800), face: .25 }, door: { x: X(330), z: Z(830), face: .35 } },
  // before anybody asks anything of them, they stand in front of the lifts
  line: [1010, 1090, 1168, 1262, 1352, 1656].map((q, i) => ({ x: wall(q), z: Z(i % 2 ? 806 : 794), face: -Math.PI / 2 + (i % 3 - 1) * .1 })),
  zones: [['hall-rail', X(760), 1.2], ['lift-one', X(1300), .6]],
  spots: { 'lift-one': spot(1294, [1294, 600]), 'lift-two': spot(1508, [1508, 600]), 'floor-board': spot(1087, [1087, 490]), 'drinks-machine': spot(928, [928, 560]), 'night-desk': spot(498, [430, 590]), wheelchairs: spot(740, [740, 660]), 'front-door': spot(235, [230, 600], { face: Math.PI }), 'hall-floor': spot(1000, [1000, 880], { face: .3 }), 'hall-rail': spot(700, [700, 640], { face: -1.2 }), 'rail-end': spot(420, [300, 640], { face: Math.PI, go: -1 }), sunniva: spot(560, [560, 600], { face: Math.PI }) },
}));
export const ward = make('maternity-corridor', { k: 172, horizon: 300, rows: [772, 1000], ends: [180, 1850] }, ({ X, Z, spot, walk, wall }) => ({
  start: { x: X(200), z: walk, heading: 0 }, way: [X(1450), 1.2, walk], look: { ink: '#23242a', light: '#d8cfb4', much: .62 }, door: WARD.door, doorTop: WARD.top, dance: { x: X(1240), z: Z(885), 'ebb-three': { dx: .5 }, 'ebb-four': { dx: .1 } }, beside: { x: 1.15, z: -1.3 },
  at: { out: { x: wall(595), z: -.7 }, bed: { x: X(700), z: walk }, last: { x: X(1500), z: walk }, away: { x: wall(1696), z: -.9 }, sunniva: { x: X(1210), z: Z(850), face: Math.PI }, sit: { x: X(1190), z: Z(774) }, beside: { x: X(1085), z: Z(774) } },
  zones: [['corridor-rail', X(1150), .5], ['night-lamp', X(1010), .4]],
  spots: { 'ward-door': spot(452, [595, 600]), 'midwives-door': spot(1442, [1442, 600]), 'corridor-floor': spot(1130, [1130, 850], { face: .3 }), 'corridor-wall': spot(1085, [1130, 640], { face: 1.4, z: Z(774) }), 'tin-lid': spot(1085, [1190, 700], { face: null, z: Z(774) }), 'corridor-end': spot(1660, [1696, 600], { face: -1.2 }), 'tea-cups': spot(880, [872, 600]), 'harbour-window': spot(800, [800, 540]), slippers: spot(490, [490, 755]) },
}));
export const midwives = make('midwives-room', { k: 292, horizon: 100, rows: [806, 990], ends: [170, 1850], see: [150, 1052] }, ({ X, Z, Y, spot, walk, wall }) => ({
  start: { x: X(210), z: walk, heading: 0 }, way: [X(1100), 1.2, walk], dance: { x: X(1040), z: Z(868), 'ebb-two': { dx: .55 } }, beside: { x: -.55, z: -.85 }, bell: [190, 330], look: { ink: '#2e2820', light: '#efdfb6', much: .5 },
  at: { chair: { x: wall(400), z: Z(770), face: .55, y: .43 }, door: { x: wall(190), z: -.7 }, show: { x: X(960), z: Z(872) }, sunniva: { x: X(700), z: Z(850), face: .4 }, bed: { x: X(1560) + .42, z: Z(806), y: .8, back: -.52 }, sit: { x: X(1560) + .55, z: Z(816), face: Math.PI + .5, y: .8 }, palm: { x: wall(1330) - .3, z: Z(768), face: -.15 } },
  zones: [['night-kettle', X(1080), .35], ['exam-bed', X(1683), .5]],
  spots: { lino: spot(1000, [1000, 870], { face: .3 }), 'watch-ebb': spot(1420, [1000, 600], { face: Math.PI }), 'exam-bed': spot(1683, [1683, 560], { z: Z(806) }), 'peppermint-tin': spot(1098, [1100, 464]), 'baby-wall': spot(780, [784, 440]), 'shift-menu': spot(1330, [1290, 440]), 'pell-stopwatch': spot(1200, [1144, 522]), 'midwives-out': spot(230, [190, 600], { face: Math.PI }), 'sideways-chair': spot(430, [410, 640]), 'knitted-uterus': spot(1225, [1192, 452]), 'night-kettle': spot(1010, [1080, 620]) },
}));
export const SETS5 = { 'lift-hall': liftHall, 'maternity-corridor': ward, 'midwives-room': midwives };

// ---- six in the morning in the hall: the same picture, lighter and colder ----
export function morning(w, g, V) { const S = w.set, [X, Y] = S.pixel, a = V.x(X(0)), b = V.x(X(2000)), y0 = V.y(Y(0), 0), y1 = V.y(Y(1125), 0); g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(196,214,232,.55)'; g.fillRect(a, y0, b - a, y1 - y0); g.globalCompositeOperation = 'screen'; const G = g.createLinearGradient(V.x(X(130)), 0, V.x(X(1100)), 0); G.addColorStop(0, 'rgba(120,146,172,.34)'); G.addColorStop(1, 'rgba(90,110,130,.08)'); g.fillStyle = G; g.fillRect(a, y0, b - a, y1 - y0); g.restore(); }

// ---- the holes in the back wall that people come and go by. at: a pixel of the picture on the canvas ----
export const hole = (w, V) => { const S = w.set, [X, Y] = S.pixel; return (q, r) => [V.x(X(q)), V.y(Y(r), 0)]; };
const quad = (g, P) => { g.beginPath(); P.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.closePath(); };
export function inHole(g, at, [a, b], top, draw) { g.save(); quad(g, [at(a, top), at(b, top), at(b, 752), at(a, 752)]); g.clip(); draw(); g.restore(); }
// a lift. open: 0 to 1. inside: what is in it, drawn between the back of it and its doors
export function drawLift(w, g, V, i, open, inside) {
  if (open < .004) return; const S = w.set, at = hole(w, V), L = S.lifts[i], [a, b] = L, m = (a + b) / 2, half = (b - a) / 2, u = V.S / S.k, T = pen(g, at, u);
  inHole(g, at, L, S.liftTop, () => { T.fill([[a, S.liftTop], [b, S.liftTop], [b, 752], [a, 752]], '#d8c794'); T.fill([[a, S.liftTop], [a + 22, S.liftTop + 12], [a + 22, 734], [a, 752]], '#a99b73'); T.fill([[b, S.liftTop], [b - 22, S.liftTop + 12], [b - 22, 734], [b, 752]], '#a99b73'); T.fill([[a, 752], [a + 22, 734], [b - 22, 734], [b, 752]], '#7d7560'); T.ink([[a + 22, S.liftTop], [a + 22, 734], [b - 22, 734], [b - 22, S.liftTop]], 1.2); T.fill([[a + 22, 632], [b - 22, 632], [b - 22, 640], [a + 22, 640]], '#8a8468'); T.glow(m, S.liftTop + 10, 90, 80, '#fff3c8', .6); inside?.();
    for (const s of [-1, 1]) { const x0 = s < 0 ? a - half * open : m + half * open, x1 = x0 + half; T.box(x0, S.liftTop, x1, 752, '#b9bdb6', 1.8); for (let k = 1; k < 4; k++) T.ink([[x0 + k * half / 4, S.liftTop + 14], [x0 + k * half / 4, 738]], .8, '#7c827d', .35); } });
  T.oval(m, S.liftTop - 34, 12, 12, '#ffd27a', 1.4); T.glow(m, S.liftTop - 34, 44, 44, '#ffd27a', .5 * open);
}
export function drawDoor(w, g, V, open, inside) { // the double door at the far end of the ward
  if (open < .004) return; const S = w.set, at = hole(w, V), [a, b] = S.door, m = (a + b) / 2, half = (b - a) / 2, T = pen(g, at, V.S / S.k), top = S.doorTop;
  inHole(g, at, S.door, top, () => { T.fill([[a, top], [b, top], [b, 752], [a, 752]], '#f1cf8a'); T.fill([[a, 752], [a + 40, 716], [b - 40, 716], [b, 752]], '#c7b27f'); T.ink([[a + 40, top], [a + 40, 716], [b - 40, 716], [b - 40, top]], 1.2, '#8d7a50'); inside?.(); }); for (const s of [-1, 1]) { const h = s < 0 ? a : b, x = h - s * half * (1 - .86 * open); T.fill([[h, top], [x, top - 0], [x, 750], [h, 750]], '#c4b48c'); T.ink([[h, top], [x, top], [x, 750], [h, 750]], 1.6); }
}
export function wardOut(w, g, V, open, inside) { // the ward door that the bed comes out of
  if (open < .004) return; const at = hole(w, V), [a, b] = WARD.out, T = pen(g, at, V.S / w.set.k); inHole(g, at, WARD.out, 460, () => { T.fill([[a, 460], [b, 460], [b, 752], [a, 752]], '#4a4a48'); T.glow((a + b) / 2, 640, 90, 120, '#f0cb83', .5); inside?.(); const x = a + (b - a) * (1 - .88 * open); T.fill([[a, 460], [x, 460], [x, 750], [a, 750]], '#cfbf97'); T.ink([[a, 460], [x, 460], [x, 750], [a, 750]], 1.6); });
}
export function redLamp(w, g, V, k) { if (k < .01) return; const at = hole(w, V), [q, r] = w.set.bell || [1442, 420], T = pen(g, at, V.S / w.set.k); T.oval(q, r, 17, 13, '#e2402c', 1.4, k); T.glow(q, r, 130, 110, '#ff5a3c', .6 * k); }
export function pool(w, g, V, x, z, k) { if (k < .01) return; const A = w.at(z), X = A.x(x), Y = A.y(0, z), G = g.createRadialGradient(0, 0, 0, 0, 0, 1); G.addColorStop(0, `rgba(255,244,206,${.72 * k})`); G.addColorStop(.7, `rgba(255,238,190,${.46 * k})`); G.addColorStop(1, 'rgba(255,238,190,0)'); g.save(); g.translate(X, Y); g.scale(1.75 * A.S, .58 * A.S); g.fillStyle = G; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); }

// ---- things with a size of their own that can be turned: a list of flat pieces in metres, seen from where we sit ----
function solid(w, g, { x, z, turn: a, s = 1 }, pieces) {
  const C = Math.cos(a), S = Math.sin(a), pt = ([f, y, r]) => { const X = x + (f * C - r * S) * s, Z = z + (f * S + r * C) * s, V = w.at(Z); return [V.x(X), V.y(y * s, Z), Z]; }; let n = 3;
  pieces.map(P => { const q = P.at.map(pt); return { P, q, z: q.reduce((v, c) => v + c[2], 0) / q.length + (P.up || 0) }; }).sort((a, b) => a.z - b.z).forEach(({ P, q }) => { if (P.fill) shape(g, q.map(v => [v[0], v[1]]), P.fill, { straight: !P.round }); if (P.ink !== 0) line(g, (P.open ? q : [...q, q[0]]).map(v => [v[0], v[1]]), { w: P.w || 1.5, seed: n += 4, straight: !P.round, color: P.color || INK }); });
}
const ring = (f, y, r, R, n = 18) => Array.from({ length: n }, (_, i) => [f + Math.cos(i / n * 6.283) * R, y + Math.sin(i / n * 6.283) * R, r]);
// the hospital bed: 2 m long, its head at -1. The end that is pushed is the head's. Ines lies in it, propped up
export const BED = { half: 1.02, wide: .44, top: .68 };
export function drawBed(w, g, B) {
  const { half: L, wide: W, top: H } = BED, pieces = []; for (const f of [-L + .12, L - .12]) for (const r of [-W + .05, W - .05]) { pieces.push({ at: ring(f, .07, r, .07, 10), fill: '#3b3a37', round: 1 }, { at: [[f, .12, r], [f, .42, r]], open: 1, w: 3, color: '#6e726c' }); }
  for (const r of [-W, W]) pieces.push({ at: [[-L, .42, r], [L, .42, r], [L, .54, r], [-L, .54, r]], fill: '#b6bab3' }, { at: [[-L + .05, .54, r], [L - .05, .54, r], [L - .05, H, r], [-L + .05, H, r]], fill: '#e4dfcd', up: .001 });
  pieces.push({ at: [[-L, .54, -W], [L, .54, -W], [L, H, -W], [L, H, W], [L, .54, W], [-L, .54, W], [-L, H, W], [-L, H, -W]], fill: '#e4dfcd', ink: 0, up: -.3 }, { at: [[-L, H, -W], [L, H, -W], [L, H, W], [-L, H, W]], fill: '#ece7d6' });
  for (const [f, y] of [[-L, 1.06], [L, .92]]) pieces.push({ at: [[f, .42, -W], [f, y, -W + .05], [f, y, W - .05], [f, .42, W]], fill: '#9a7a54', w: 1.8 });
  const b = B.breath || 0; pieces.push({ at: [[-L + .08, H, -.26], [-.52, H + .3, -.26], [-.52, H + .3, .26], [-L + .08, H, .26]], fill: '#f4f0e2', up: .02 } /* pillows */, { at: [[-.5, H + .02, W], [-.42, H + .26 + b * .02, W - .16], [-.1, H + .34 + b * .03, .12], [.22, H + .24, .1], [.6, H + .2, .06], [.9, H + .1, W - .1], [.95, H - .12, W + .01], [-.4, H - .14, W + .01]], fill: '#8fa7ad', round: 1, up: .3 } /* the blanket, over what she is having */);
  solid(w, g, B, pieces);
}
export function inesHead(w, g, B, o = {}) { // a head, a plait and two hands on the blanket: all that is seen of her
  const C = Math.cos(B.turn), S = Math.sin(B.turn), at = (f, y, r) => { const X = B.x + f * C - r * S, Z = B.z + f * S + r * C, V = w.at(Z); return [V.x(X), V.y(y, Z), V.S]; }, [x, y, s] = at(-.6, BED.top + .37, .06), f = C >= 0 ? 1 : -1, el = (a, b, rx, ry, c) => { const P = Array.from({ length: 17 }, (_, i) => [a + Math.cos(i / 8 * Math.PI) * rx * s, b + Math.sin(i / 8 * Math.PI) * ry * s]); shape(g, P, c); line(g, P, { w: 1.2, seed: Math.round(rx * 900) }); };
  el(x - f * .03 * s, y - .03 * s, .115, .115, '#2c1d18'); el(x + f * .018 * s, y, .082, .1, '#a86f4c'); const e = o.shut ? [[.03, 0], [.055, .004]] : [[.036, -.006], [.05, -.006]]; for (const dx of [0, .034]) line(g, [[x + f * (e[0][0] - .022 + dx) * s, y + e[0][1] * s], [x + f * (e[1][0] - .022 + dx) * s, y + e[1][1] * s]], { w: 2, seed: 4 }); line(g, [[x + f * .022 * s, y + .045 * s], [x + f * .06 * s, y + .042 * s]], { w: 1.5, seed: 9 });
  const [hx, hy] = at(-.06, BED.top + .36, .3); el(hx, hy, .06, .034, '#a86f4c'); const [kx, ky] = at(.06, BED.top + .34, .34); el(kx, ky, .058, .032, '#a86f4c');
}
// the wheelchair. part: 'under' is what is behind whoever sits in it, 'over' what is in front of them, from where we sit
export function wheelchair(w, g, C, part) {
  const P = []; for (const r of [-.29, .29]) { P.push({ at: ring(-.05, .31, r, .31), w: 2.6, color: '#2e2d2b', round: 1 }, { at: ring(-.05, .31, r * 1.05, .25), w: 1.2, color: '#8b8d88', round: 1 }, { at: ring(.38, .09, r * .85, .09, 10), w: 2, fill: '#4b4a46', round: 1 }, { at: [[-.22, .5, r], [-.24, .96, r], [-.36, .97, r]], open: 1, w: 3.2, color: '#6e726c' }, { at: [[-.2, .68, r], [.22, .68, r], [.24, .48, r]], open: 1, w: 3.4, color: '#4f4a44' }, { at: [[.24, .48, r * .85], [.4, .2, r * .8], [.52, .1, r * .7]], open: 1, w: 2.6, color: '#6e726c' }); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 6 + (C.roll || 0); P.push({ at: [[-.05 + Math.cos(a) * .29, .31 + Math.sin(a) * .29, r], [-.05 - Math.cos(a) * .29, .31 - Math.sin(a) * .29, r]], open: 1, w: .7, color: '#8b8d88' }); } }
  P.push({ at: [[-.22, .5, -.27], [-.24, .93, -.27], [-.24, .93, .27], [-.22, .5, .27]], fill: '#3f4d55', up: .02 }, { at: [[-.2, .49, -.27], [.24, .49, -.27], [.24, .49, .27], [-.2, .49, .27]], fill: '#34424a' });
  const a = C.turn, front = p => { const c = p.at.reduce((v, q) => [v[0] + q[0], v[2] + q[2]], [0, 0]).map(v => v / p.at.length); return c[0] * Math.sin(a) + c[1] * Math.cos(a) > .04; }; solid(w, g, C, P.filter(p => front(p) === (part === 'over')));
}

// ---- the cards, 340 by 190 ----
const pic = (g, id) => { if (!ok(id)) return false; g.imageSmoothingQuality = 'high'; g.drawImage(ART[id].img, 0, 0, 340, 190); return true; }, hand = { font: 'La Belle Aurore', color: '#2b2a3a', tilt: -.03 };
const near = (g, set, [x0, y0, x1, y1], draw) => { const u = 340 / (x1 - x0), at = (q, r) => [(q - x0) * u, (r - y0) * u], A = ART[set + '-ground']; g.save(); g.beginPath(); g.rect(0, 0, 340, 190); g.clip(); if (A?.ready) { const n = A.img.width / 2000; g.imageSmoothingQuality = 'high'; g.drawImage(A.img, x0 * n, y0 * n, (x1 - x0) * n, (y1 - y0) * n, 0, 0, 340, 340 * (y1 - y0) / (x1 - x0)); } else DRAW[set](pen(g, at, u)); draw?.(at, u); g.restore(); }; /* a piece of the room's own picture, seen near */
const cloth = g => { g.fillStyle = '#4f6b57'; g.fillRect(0, 0, 340, 190); for (let i = 0; i < 5; i++) line(g, [[-10, 24 + i * 40], [120, 14 + i * 44], [350, 34 + i * 38]], { w: 6, color: '#41594a', a: .5, seed: i }); };
const disc = (g, x, y, rx, ry, c) => { const P = Array.from({ length: 33 }, (_, i) => [x + Math.cos(i / 16 * Math.PI) * rx, y + Math.sin(i / 16 * Math.PI) * ry]); shape(g, P, c); line(g, P, { w: 1.8, seed: Math.round(rx) }); }, no = g => letter(g, 'NO', 171, 107, 34, { font: 'Over the Rainbow', color: '#2b2a3a', align: 'center', tilt: -.06 });
export const CARDS5 = {
  'peppermint-tin'(g) { if (!pic(g, 'peppermint-tin-a')) { cloth(g); disc(g, 172, 104, 92, 66, '#87a58c'); disc(g, 170, 95, 92, 64, '#a9c5a6'); disc(g, 170, 95, 82, 56, '#b4cdaf'); for (const s of [-1, 1]) line(g, [[170 + s * 14, 62], [170 + s * 38, 52], [170 + s * 24, 70]], { w: 1.8, color: '#4d7050', seed: 7 + s }); shape(g, [[66, 82], [276, 76], [280, 112], [70, 119]], '#e4ddc9'); line(g, [[66, 82], [276, 76], [280, 112], [70, 119], [66, 82]], { w: 1.3, seed: 12, color: '#8b8473' }); no(g); } else letter(g, 'NO', 174, 77, 23, { font: 'Over the Rainbow', color: '#2b2a3a', align: 'center', base: 'middle', tilt: -.5 }); }, /* on the painted tin the tape runs up across the lid */
  'tin-open'(g) { if (pic(g, 'tin-open-a')) return; cloth(g); disc(g, 124, 102, 86, 62, '#87a58c'); disc(g, 124, 96, 78, 54, '#f3efe2'); [[92, 78], [120, 72], [150, 80], [80, 100], [108, 96], [136, 98], [164, 102], [96, 118], [124, 120], [150, 122], [110, 136]].forEach(([x, y], i) => { disc(g, x, y + 3, 15, 10, '#cfc4a0'); disc(g, x, y, 15, 10 + i % 2, '#efe5c4'); }); disc(g, 268, 128, 62, 42, '#a9c5a6'); shape(g, [[214, 120], [246, 116], [250, 134], [216, 140]], '#e4ddc9'); shape(g, [[292, 112], [332, 100], [338, 120], [296, 131]], '#e4ddc9'); letter(g, 'N', 228, 136, 22, { font: 'Over the Rainbow', color: '#2b2a3a' }); letter(g, 'O', 306, 124, 22, { font: 'Over the Rainbow', color: '#2b2a3a' }); },
  'baby-wall'(g) { near(g, 'midwives-room', [632, 372, 936, 542]); },
  'shift-menu'(g) { near(g, 'midwives-room', [1240, 392, 1341, 448.4], () => { g.fillStyle = '#f0e8d2'; g.fillRect(52, 12, 236, 178); line(g, [[52, 190], [52, 12], [288, 12], [288, 190]], { w: 1.6, seed: 3, straight: true }); ['2', '5', '6', '9', '12', '13', '16', '19', '20', '23', '24'].forEach((n, i) => { const x = 92 + (i % 3) * 76, y = 52 + Math.floor(i / 3) * 38; letter(g, n + '.' + (i > 9 ? '1' : '12'), x, y, 25, { ...hand, align: 'center' }); if (i < 8) line(g, [[x - 25, y - 5], [x + 25, y - 13]], { w: 2.3, color: '#8a1c18', seed: 20 + i }); }); }); },
  'pell-stopwatch'(g) { g.fillStyle = '#b99a6d'; g.fillRect(0, 0, 340, 190); disc(g, 170, 28, 12, 12, '#a9a89c'); disc(g, 170, 112, 86, 84, '#a3a296'); disc(g, 170, 112, 77, 75, '#bdbbae'); const o = { font: 'Special Elite', color: '#4a4a44', align: 'center', tilt: -.02 }; letter(g, 'SIT DOWN', 170, 92, 21, o); letter(g, 'SOMETIMES.', 170, 117, 21, o); letter(g, 'PELL', 170, 146, 18, o); },
};
