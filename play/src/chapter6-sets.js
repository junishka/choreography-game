// The three new places of chapter six, each one picture walked along, as in chapter5-sets.js. Every place is given in pixels of its picture, 2000 by 1125, seen straight on, with the foot of the back wall on row 750.
//   life-class      the drawing room of an evening school. Its easels and the people at them are the game's, never the picture's
//   brill-hall      the hall of Hedda's and Ruth's flat, seen from the side. The strips of tape are the game's
//   brill-kitchen   their kitchen
// THE PICTURES ARE STAND-INS, drawn here by code. A painted one is used instead as soon as its file is in play/art/chapter6 and the game is built again:
//   life-class.jpg (with Hedda painted on her box), life-class-empty.jpg (the same without her), brill-hall.jpg, brill-kitchen.jpg, and the two cards mags-drawing.jpg and cigarette-case.jpg
//   With both pictures of the drawing room she is the painted one until she moves, and the figure from then on. With the first alone it is used in the same way, and what she leaves is the drawing done by code. With only the second she is the figure from the start
// If a door or a window stands somewhere else in the painting, its pixels are changed below.
// Also what moves: the curtain, the tea, the wind itself (gusts, over a kitchen and over a stage), the tape, the easels, two chairs on the stage, and the five cards
import { ART, ok, sheet } from './art.js';
import { line, shape, letter, clamp, lerp, smooth, noise, INK } from './draw.js';

const make = (id, { k, f = 750, horizon, see = [90, 1040], cols = [100, 1900], rows, ends, ref = 880, middle = 1000, ...o }, more) => {
  const X = q => (q - 79) / k, Z = r => (r - f) / (k * .28), Y = r => (f - r) / k, walk = Z(ref), size = z => (f + z * k * .28 - horizon) / (ref - horizon), spot = (q, [a, b], s = {}) => ({ x: X(q), z: walk, face: -1.5, look: [X(a), Y(b), .1], ...s });
  const wall = q => X(middle) + (q - middle) / k / size(0); /* where on the floor beside the wall the pixel q is */
  return { id, art: id, k, f, wide: 2000, paper: '#c2a27a', width: X(cols[1]), from: X(cols[0]), size, middle: X(middle), pixel: [X, Y], tall: [(f - see[0]) / k, (see[1] - f) / k], box: [X(middle), 1.5, Z(see[1]), walk], z: rows.map(Z), bounds: ends.map(X),
    ground: () => 0, wet: () => false, top: null, hang: [], things: [], zones: [], way: null, floorOf: 'boards', indoors: true, fade: .28, look: { ink: '#2a2622', light: '#e9dcc0', much: .5 }, shade: .34,
    back(g, p) { const n = this.picture?.() ?? id; if (ok(n + '-ground')) return sheet(g, n + '-ground', p, p(1, 0, 0)[0] - p(0, 0, 0)[0]); const u = (p(1, 0, 0)[0] - p(0, 0, 0)[0]) / k; DRAW[id](pen(g, (q, r) => p(X(q), Y(r), 0), u)); },
    ...o, ...more({ X, Z, Y, spot, walk, wall }) };
};
// a small pen that works in the picture's own pixels
export function pen(g, at, u) {
  let n = 0; const q = P => P.map(v => at(...v));
  const T = { g, at, u,
    fill: (P, c, a = 1) => shape(g, q(P), c, { straight: true, a }), ink: (P, w = 1.6, c = INK, a = .85) => line(g, q(P), { w: Math.max(.7, w * Math.sqrt(u) * 1.2), color: c, a, seed: ++n * 7, straight: true, step: 14 }),
    form: (P, c, w = 1.6, a = 1) => { T.fill(P, c, a); if (w) T.ink([...P, P[0]], w); },
    box: (x0, y0, x1, y1, c, w = 1.6, edge = INK) => { const P = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; if (c) T.fill(P, c); if (w) T.ink([...P, P[0]], w, edge); },
    oval: (x, y, rx, ry, c, w = 1.4, a = 1) => { const P = Array.from({ length: 25 }, (_, i) => [x + Math.cos(i / 12 * Math.PI) * rx, y + Math.sin(i / 12 * Math.PI) * ry]); if (c) shape(g, q(P), c, { a }); if (w) line(g, q(P), { w: Math.max(.7, w * Math.sqrt(u) * 1.2), a: .85, seed: ++n * 5 }); },
    glow: (x, y, rx, ry, c, a) => { const [X, Y] = at(x, y), G = g.createRadialGradient(0, 0, 0, 0, 0, 1), h = Math.round(a * 255).toString(16).padStart(2, '0'); G.addColorStop(0, c + h); G.addColorStop(1, c + '00'); g.save(); g.translate(X, Y); g.scale(rx * u, ry * u); g.fillStyle = G; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); } };
  return T;
}
const shell = (T, { wall, floor, deep, boards = 1, edge = '#7b6a4e' }) => { // the wall, the floor, and a thin ruled frame round both
  T.fill([[-400, -400], [2400, -400], [2400, 1600], [-400, 1600]], '#c2a27a'); T.fill([[70, 40], [1930, 40], [1930, 1090], [70, 1090]], floor); T.fill([[70, 60], [1930, 60], [1930, 750], [70, 750]], wall); T.fill([[70, 732], [1930, 732], [1930, 750], [70, 750]], deep); T.ink([[70, 732], [1930, 732]], 1); T.ink([[70, 750], [1930, 750]], 2.4);
  for (let i = 1; i < 7; i++) { const r = 750 + 340 * Math.pow(i / 7, 1.3); T.ink([[70, r], [1930, r]], .8, edge, boards ? .34 : .5); } for (let i = -11; i <= 11; i++) if (boards) { const r = Math.abs(i * 37) % 5; T.ink([[1000 + i * 92 + r * 9, 750 + r * 52], [1000 + i * 122 + r * 12, 800 + r * 58]], .8, edge, .4); } else T.ink([[1000 + i * 92, 750], [1000 + i * 158, 1090]], .8, edge, .5);
  T.ink([[70, 40], [1930, 40], [1930, 1090], [70, 1090], [70, 40]], 1.4, '#4b3a2b', .8);
};
const rain = (T, x0, y0, x1, y1, n = 34) => { for (let i = 0; i < n; i++) { const x = x0 + (i * 53.7) % (x1 - x0), y = y0 + (i * 97.3) % (y1 - y0 - 24); T.ink([[x, y], [x - 4, y + 20]], .9, '#a9b7bf', .55); } };
const CUPS = [1478, 1552, 1668, 1838], TABLE = { x: [1440, 1886], top: 578, front: 596 }, WINDOW = [812, 388, 1010, 640], BOX = { x: [862, 1138], top: 664 };

const DRAW = {
  'life-class'(T) {
    shell(T, { wall: '#cfc3a6', floor: '#b99a6d', deep: '#8c7a5a' }); for (let i = 0; i < 40; i++) T.oval(120 + (i * 461) % 1770, 780 + (i * 71) % 280, 4 + i % 5 * 2, 2 + i % 3, ['#8a5a4c', '#5f7480', '#d9cfae', '#6f7f5e', '#a88a3c'][i % 5], 0, .5);
    // the window, small panes, wet roofs far below
    T.box(150, 300, 470, 640, '#6d5b45', 2); T.box(164, 314, 456, 626, '#27323c', 1.2); T.fill([[164, 540], [230, 512], [300, 538], [360, 506], [456, 536], [456, 626], [164, 626]], '#1b242c'); T.fill([[210, 560], [330, 552], [360, 590], [190, 598]], '#33434d'); for (const [x, y] of [[196, 580], [262, 560], [402, 572], [430, 556], [330, 600]]) T.oval(x, y, 3.4, 2.6, '#eac274', 0); rain(T, 168, 318, 452, 600, 60); for (const x of [237, 310, 383]) T.ink([[x, 314], [x, 626]], 3, '#8d7a5c', 1); for (const y of [392, 470, 548]) T.ink([[164, y], [456, y]], 3, '#8d7a5c', 1); T.box(140, 640, 480, 654, '#a48b64', 1.6);
    // the shelf with the foot
    T.box(560, 560, 790, 574, '#8f6a45', 1.7); T.ink([[580, 574], [580, 596], [596, 574]], 1.5); T.ink([[770, 574], [770, 596], [754, 574]], 1.5); T.form([[602, 560], [600, 512], [606, 474], [640, 470], [652, 512], [700, 530], [752, 542], [764, 552], [762, 560]], '#efeadb', 1.9); for (let i = 0; i < 4; i++) T.ink([[722 + i * 11, 541 + i * 2], [726 + i * 10, 552]], 1.1); T.ink([[612, 480], [634, 478]], 1, '#b7ad95');
    // the box, the lamp on its stand, and her light on the wall
    T.glow(1010, 430, 330, 330, '#ffe6ad', .62); T.box(BOX.x[0], BOX.top, BOX.x[1], 752, '#9b7a52', 2); T.fill([[BOX.x[0], BOX.top], [BOX.x[1], BOX.top], [BOX.x[1] - 12, BOX.top - 14], [BOX.x[0] + 12, BOX.top - 14]], '#b8956a'); T.ink([[BOX.x[0], BOX.top], [BOX.x[0] + 12, BOX.top - 14], [BOX.x[1] - 12, BOX.top - 14], [BOX.x[1], BOX.top]], 1.6); for (const x of [954, 1046]) T.ink([[x, BOX.top], [x, 750]], 1.1); T.oval(1000, 712, 16, 7, '#4b3a2b', 1.1);
    T.ink([[1196, 752], [1196, 330]], 4, '#3c3936', 1); T.ink([[1168, 752], [1196, 722], [1226, 752]], 3, '#3c3936', 1); T.form([[1202, 322], [1150, 300], [1136, 344], [1194, 366]], '#565049', 1.8); T.fill([[1150, 300], [1136, 344], [1130, 340], [1144, 298]], '#fff2c4'); T.glow(1138, 322, 70, 60, '#fff0bf', .8);
    // the little fire, pointed at the box
    T.box(1262, 676, 1330, 746, '#6a5f55', 1.8); T.box(1270, 686, 1322, 730, '#3a2521', 1.2); for (const y of [698, 712]) T.ink([[1274, y], [1318, y]], 3.4, '#f0763c', 1); T.glow(1290, 705, 90, 60, '#ff8a4a', .45); T.ink([[1330, 730], [1376, 744], [1420, 742]], 1.6);
    // the pinboard, and the door
    T.box(1420, 380, 1620, 540, '#a98a5e', 2); for (const [x, y, a, b] of [[1438, 398, 40, 54], [1494, 404, 48, 38], [1560, 396, 42, 60], [1446, 468, 52, 52], [1516, 462, 34, 58], [1566, 474, 40, 48]]) T.box(x, y, x + a, y + b, '#ece4cd', 1.1);
    T.box(1702, 400, 1858, 750, '#7a6648', 2); T.box(1714, 412, 1846, 750, '#f0d9a0', 1); T.ink([[1726, 700], [1840, 700]], 1.2, '#b79a62'); T.ink([[1740, 664], [1840, 664]], 1.2, '#b79a62'); T.ink([[1756, 628], [1840, 628]], 1.2, '#b79a62'); T.form([[1846, 412], [1784, 424], [1784, 768], [1846, 750]], '#b7a37b', 1.7); T.ink([[1796, 590], [1796, 616]], 3.4, '#5b564c'); T.fill([[1714, 752], [1784, 752], [1720, 860], [1600, 860]], '#f6dfa6', .4); T.glow(1740, 640, 130, 190, '#ffe6ad', .3);
    T.fill([[70, 40], [860, 40], [600, 760], [70, 760]], '#3f4152', .2); T.fill([[70, 750], [1930, 750], [1930, 1090], [70, 1090]], '#3f3d48', .12); T.glow(1000, 850, 560, 130, '#ffe9b4', .4);
  },
  'brill-hall'(T) {
    shell(T, { wall: '#b59a72', floor: '#6b5040', deep: '#6a5236', edge: '#3f2e25' }); for (let i = 0; i < 16; i++) T.fill([[140 + i * 112, 790 + i * 53 % 220], [226 + i * 112, 788 + i * 53 % 220], [214 + i * 112, 796 + i * 53 % 220], [120 + i * 112, 799 + i * 53 % 220]], '#c7b295', .22); /* still wet */
    T.box(106, 372, 262, 750, '#4a3a2c', 2.2); T.box(120, 386, 248, 446, '#26323b', 1.4); T.glow(196, 412, 40, 34, '#f0bb63', .85); rain(T, 124, 390, 246, 446, 12); T.box(122, 460, 246, 748, '#5f4433', 1.8); T.box(138, 480, 230, 588, null, 1.2); T.box(138, 606, 230, 728, null, 1.2); T.oval(234, 612, 6, 6, '#b79a5a', 1.3);
    // the hooks: two coats, two sticks, and a roll of tape on its own nail
    T.box(318, 428, 560, 442, '#7c5c3d', 1.6); for (const x of [344, 420, 482, 512]) T.ink([[x, 442], [x, 452], [x + 6, 456]], 2.6, '#4b463c'); T.form([[330, 452], [358, 450], [384, 474], [392, 640], [306, 644], [306, 480]], '#46414e', 1.9); T.ink([[346, 460], [348, 640]], 1.1); T.form([[404, 452], [434, 450], [464, 480], [466, 610], [386, 612], [384, 478]], '#8d6a3c', 1.9); T.ink([[424, 460], [426, 608]], 1.1); for (const x of [482, 512]) { T.ink([[x - 8, 470], [x - 6, 456], [x + 4, 454], [x + 6, 466], [x + 4, 700]], 4, '#5b4028', 1); } T.oval(590, 478, 17, 17, '#f1ede0', 1.7); T.oval(590, 478, 7, 7, '#b59a72', 1.2); T.ink([[590, 458], [590, 464]], 2.6);
    T.ink([[560, 150], [560, 60]], 1.4); T.fill([[1010, 60], [1010, 150]], '#000'); T.ink([[1010, 60], [1010, 128]], 1.6); T.form([[978, 156], [1042, 156], [1026, 128], [994, 128]], '#d9b77a', 1.6); T.glow(1010, 170, 260, 220, '#ffe2a4', .4);
    // the low mirror
    T.box(1236, 470, 1330, 752, '#5d452f', 2); T.box(1246, 482, 1320, 746, '#a9aba0', 1.2); T.fill([[1246, 690], [1320, 690], [1320, 746], [1246, 746]], '#7b6350'); T.ink([[1258, 640], [1302, 520]], 1.4, '#d7dad0'); T.ink([[1272, 650], [1310, 548]], 1, '#d7dad0');
    // the bucket and the mop
    T.ink([[1506, 700], [1476, 430]], 4.4, '#a88c60', 1); T.form([[1470, 676], [1548, 676], [1536, 752], [1482, 752]], '#8b918c', 1.9); T.oval(1509, 676, 39, 9, '#5f6864', 1.5); T.ink([[1470, 680], [1476, 636], [1542, 636], [1548, 680]], 1.3); T.form([[1488, 668], [1500, 652], [1522, 654], [1532, 674], [1510, 682]], '#c9c2ac', 1.4);
    // the open kitchen door
    T.box(1694, 386, 1862, 750, '#4f3b2a', 2); T.box(1708, 400, 1848, 750, '#f3cf85', 1.2); T.fill([[1708, 690], [1848, 690], [1848, 750], [1708, 750]], '#9a4b3a'); T.box(1748, 610, 1848, 620, '#8f6a45', 1.2); T.ink([[1768, 620], [1768, 690]], 2); T.form([[1806, 400], [1806, 470], [1790, 494], [1824, 494], [1808, 470]], '#d08a4a', 1.2); T.fill([[1708, 750], [1848, 750], [1800, 960], [1520, 960]], '#f6cf86', .42); T.glow(1776, 640, 240, 240, '#ffd98f', .4);
    T.fill([[70, 40], [900, 40], [560, 760], [70, 760]], '#33303c', .26); T.fill([[70, 750], [1200, 750], [1000, 1090], [70, 1090]], '#1f1c26', .2);
  },
  'brill-kitchen'(T) {
    shell(T, { wall: '#d8bd8b', floor: '#8a4636', deep: '#7c5a3c', boards: 0, edge: '#5a2b22' });
    T.box(104, 384, 266, 750, '#6b4f36', 2); T.box(118, 398, 252, 750, '#594638', 1.2); T.fill([[118, 690], [252, 690], [252, 750], [118, 750]], '#45332a'); T.ink([[118, 690], [252, 690]], 1); for (const x of [148, 190, 232]) T.fill([[x - 3, 728], [x + 3, 728], [x + 5, 748], [x - 5, 748]], '#efeadb');
    // the grey dress, all of it
    T.ink([[352, 402], [352, 418], [312, 444], [392, 444], [352, 418]], 2, '#4b463c', 1); T.form([[322, 440], [340, 436], [352, 452], [364, 436], [382, 440], [376, 520], [410, 694], [296, 696], [328, 520]], '#a3a5a6', 2); T.ink([[328, 520], [376, 520]], 1.1); for (const [a, b] of [[338, 324], [352, 350], [364, 380]]) T.ink([[a, 528], [b, 688]], 1, '#6e7276'); T.oval(352, 398, 4, 4, '#4b463c', 0);
    // the piano, from behind
    T.box(466, 520, 748, 752, '#7b5636', 2.2); T.box(456, 508, 758, 522, '#8f6642', 1.7); for (const x of [522, 580, 636, 692]) T.box(x - 9, 526, x + 9, 748, '#94704a', 1.3); T.box(474, 630, 740, 646, '#94704a', 1.3); T.form([[590, 508], [586, 482], [622, 482], [618, 508]], '#b0603f', 1.6); T.form([[592, 482], [590, 446], [598, 434], [610, 434], [618, 448], [616, 482]], '#5d7a4f', 1.6); T.ink([[604, 436], [604, 480]], 1, '#b9c79a'); T.form([[616, 466], [628, 462], [630, 446], [636, 448], [634, 470], [616, 476]], '#5d7a4f', 1.2);
    // the window with a thin curtain
    const [a, t, b, d] = WINDOW; T.box(a - 14, t - 14, b + 14, d + 12, '#7c5c3d', 2); T.box(a, t, b, d, '#232f2f', 1.3); for (let i = 0; i < 9; i++) { const x = a + 12 + i * 21, y = t + 40 + (i * 67) % 160; T.form([[x, y], [x + 14, y - 10], [x + 24, y + 4], [x + 8, y + 12]], '#3f5a45', .9); } rain(T, a, t, b, d, 22); T.ink([[(a + b) / 2, t], [(a + b) / 2, d]], 3, '#8d7a5c', 1); T.ink([[a - 26, t - 8], [b + 26, t - 8]], 3.4, '#5b4028', 1); curtain(T, 0, 0, 1);
    // the shelf, with room between its three things, and the clock
    T.box(1066, 478, 1330, 490, '#8f6a45', 1.7); T.ink([[1086, 490], [1086, 510], [1100, 490]], 1.5); T.ink([[1312, 490], [1312, 510], [1298, 490]], 1.5); T.box(1078, 426, 1148, 478, '#93653f', 1.8); T.oval(1101, 451, 15, 15, '#ecdcb0', 1.4); for (let i = 0; i < 4; i++) T.ink([[1124, 438 + i * 8], [1142, 438 + i * 8]], 1, '#4b3a2b'); T.oval(1204, 458, 13, 3.4, '#cfc7b4', 1); T.form([[1190, 456], [1218, 456], [1214, 478], [1194, 478]], '#f4f0e4', 1.4); T.oval(1186, 465, 5, 6.4, null, 1.8); T.oval(1222, 465, 5, 6.4, null, 1.8); T.box(1270, 468, 1310, 478, '#c6cacb', 1.5); T.ink([[1274, 471], [1306, 471]], .9, '#f4f4ee', 1); T.oval(1384, 420, 31, 31, '#7c5c3d', 1.6); T.oval(1384, 420, 25, 25, '#f1ead4', 1.2); T.ink([[1384, 420], [1384, 402]], 2); T.ink([[1384, 420], [1370, 424]], 2.4);
    // the lamp over the table, the table, three chairs, four cups, and all the keys in pencil
    T.glow(1660, 520, 420, 330, '#ffdf96', .7); T.ink([[1660, 60], [1660, 370]], 1.8); T.form([[1610, 424], [1710, 424], [1682, 372], [1638, 372]], '#c9803f', 1.9); T.fill([[1614, 424], [1706, 424], [1700, 430], [1620, 430]], '#fff0bd');
    for (const x of [1520, 1700]) { T.ink([[x - 26, 500], [x - 26, 600]], 4.4, '#7c5436', 1); T.ink([[x + 26, 500], [x + 26, 600]], 4.4, '#7c5436', 1); T.box(x - 28, 500, x + 28, 516, '#94683f', 1.4); T.box(x - 28, 536, x + 28, 548, '#94683f', 1.3); } T.ink([[1372, 540], [1376, 750]], 4.6, '#7c5436', 1); T.box(1368, 540, 1380, 566, '#94683f', 1.2); T.form([[1372, 646], [1426, 646], [1428, 660], [1372, 660]], '#94683f', 1.4); T.ink([[1424, 660], [1426, 752]], 4, '#7c5436', 1);
    const [l, r] = TABLE.x; T.fill([[l + 20, 614], [r - 20, 614], [r - 20, 744], [l + 20, 744]], '#5e3226', .55); for (const x of [l + 22, r - 24]) T.box(x - 8, 612, x + 8, 756, '#94683f', 1.6); T.form([[l, TABLE.top], [r, TABLE.top], [r + 4, TABLE.front], [l - 6, TABLE.front]], '#c79a61', 1.6); T.box(l - 6, TABLE.front, r + 4, TABLE.front + 19, '#dcb57c', 1.8); for (let i = 1; i < 52; i++) { const x = l - 4 + i * (r - l + 6) / 52, soft = Math.abs(i - 26) < 7; T.ink([[x, TABLE.front + 1], [x, TABLE.front + 18]], .8, '#59524a', soft ? .4 : .75); if (![0, 3].includes(i % 7)) T.fill([[x - 2, TABLE.front + 1], [x + 2, TABLE.front + 1], [x + 2, TABLE.front + 11], [x - 2, TABLE.front + 11]], '#59524a', soft ? .35 : .7); }
    for (const x of CUPS) { T.form([[x - 13, 566], [x + 13, 566], [x + 10, 587], [x - 10, 587]], '#eee7d4', 1.4); T.oval(x, 566, 13, 3.6, '#a5693a', 1); T.oval(x + 16, 575, 4.6, 5.4, null, 1.6); }
    T.fill([[70, 40], [760, 40], [560, 760], [70, 760]], '#4a2f33', .16); T.fill([[70, 750], [1000, 750], [760, 1090], [70, 1090]], '#2f1a1e', .14); T.glow(1500, 880, 640, 150, '#ffdc9a', .3);
  },
};
function curtain(T, k, t, a = 1) { // k: how much of a wind is in it
  const [x0, y0, x1, y1] = WINDOW, half = (x1 - x0) / 2; for (const s of [0, 1]) { const o = s ? x1 + 12 : x0 - 12, dir = s ? -1 : 1, w = half * (.62 - .2 * k), n = 7, foot = i => { const u = i / (n - 1), b = k * (.5 + .5 * Math.sin(t * 9 + u * 5 + s)); return [o + dir * w * u + (s ? .4 : 1) * 46 * b * (.4 + .6 * u), y1 + 26 - 60 * b * (.3 + .7 * u)]; }, P = [[o, y0 - 6]]; for (let i = 1; i < n; i++) P.push([o + dir * w * i / (n - 1), y0 - 6 + (i % 2) * 3]); for (let i = n - 1; i >= 0; i--) P.push(foot(i)); T.fill(P, '#efe3c6', .78 * a); T.ink([...P.slice(n - 1), P[0]], 1.4, INK, .8 * a); for (let i = 1; i < n - 1; i++) T.ink([[o + dir * w * i / (n - 1), y0], foot(i)], .8, '#b9a57e', .8 * a); }
}

export const life = make('life-class', { k: 184, horizon: 300, rows: [772, 1000], ends: [330, 1840], middle: 1000 }, ({ X, Z, Y, spot, walk, wall }) => ({
  start: { x: X(1650), z: walk, heading: Math.PI }, way: [X(1240), 1.2, walk], posing: 1, picture() { return this.posing && ok('life-class-ground') ? 'life-class' : ok('life-class-empty-ground') ? 'life-class-empty' : 'life-class-drawn'; }, painted() { return this.posing && ok('life-class-ground'); },
  boxAt: { x: [wall(BOX.x[0]), wall(BOX.x[1])], y: (752 - BOX.top) / 184 / ((750 - 300) / 580), z: .5 },
  at: { box: { x: X(1000), z: .1, face: Math.PI / 2 }, off: { x: wall(1138) + .55, z: .75, face: Math.PI / 2 }, talk: { x: X(1410), z: Z(842), face: Math.PI - .4 }, door: { x: wall(1770) - .1, z: Z(790), face: -.6 }, out: { x: wall(1764), z: -.6 } },
  // the seven stools. The one that is free is the fifth
  seats: [[232, 'Pupil1'], [450, 'Pupil2'], [668, 'Pupil3'], [1330, 'Mags'], [1112, ''], [1548, 'Pupil4'], [1740, 'Pupil5']].map(([q, n], i) => ({ n, x: X(1000) + (q - 1000) / 184 * .93, z: Z(i === 4 ? 916 : 936 + i % 2 * 12), y: .46 })),
  zones: [['easels', X(1500), .5]],
  spots: { 'empty-easel': spot(1105, [1112, 700], { z: Z(916), face: -1.5 }), 'class-door': spot(1650, [1770, 600], { face: -.9 }), 'plaster-foot': spot(680, [680, 520]), 'school-board': spot(1520, [1520, 460]), heater: spot(1296, [1296, 700]), 'class-window': spot(350, [310, 470]) },
}));
export const hall = make('brill-hall', { k: 204, horizon: 260, rows: [776, 1000], ends: [170, 1850] }, ({ X, Z, spot, walk, wall }) => { const one = .44, gap = X(1318); return {
  start: { x: X(270), z: walk, heading: 0 }, way: [X(1500), 1.2, walk], look: { ink: '#241f1e', light: '#dcc39a', much: .62 }, laid: 0,
  // every strip lies across the way they walk. x: where the first of the four that are missing lies. berit: how deep in the hall Berit steps, beside her and three strips behind
  tape: { one, first: gap - one * 9 + .2, n: 9, x: gap - .12, z: Z(866), berit: Z(906), rows: [Z(836), Z(938)] },
  at: { hedda: { x: X(560), z: Z(866), face: 0 }, edge: { x: gap - .12, z: Z(866), face: 0 }, door: { x: X(1690), z: Z(840), face: -.5 }, in: { x: wall(1772), z: -.5 } },
  zones: [['hall-tape', X(900), .5]],
  spots: { 'tape-gap': spot(1100, [1400, 880], { face: .3, z: Z(906) }), 'hall-tape': spot(1200, [1300, 880], { z: Z(906) }), 'kitchen-door': spot(1776, [1776, 600]), 'street-door': spot(210, [184, 600], { face: Math.PI }), 'coat-pegs': spot(440, [440, 520]), 'hall-mirror': spot(1283, [1283, 640]), mop: spot(1508, [1508, 680]) },
}; });
export const kitchen = make('brill-kitchen', { k: 230, horizon: 210, rows: [778, 1000], ends: [200, 1840] }, ({ X, Z, Y, spot, walk, wall }) => ({
  start: { x: X(890), z: walk, heading: 0 }, way: [X(1100), 1.2, walk], floorOf: 'tiles', look: { ink: '#2b2220', light: '#f2d6a2', much: .58 }, window: WINDOW, cups: CUPS.map(q => [q, 566]), dance: { x: X(742), z: Z(890) },
  tableAt: { x: TABLE.x, top: TABLE.top, foot: 757 }, 
  at: { middle: { x: X(1010), z: Z(872), face: 1.45 }, ruth: { x: wall(1716), z: .06, face: Math.PI / 2, y: .64 }, hedda: { x: wall(1560), z: .06, face: Math.PI / 2 - .15, y: .64 }, sit: { x: wall(1402), z: .22, face: 0, y: .46 }, come: { x: X(1110), z: Z(846), face: .3 }, lean: { x: X(1330), z: Z(828), face: Math.PI / 2 + .3 }, door: { x: wall(186), z: -.5 } },
  zones: [['kitchen-clock', X(1384), .25], ['kitchen-window', X(911), .35]],
  spots: { 'two-handled-cup': spot(1204, [1204, 465]), 'cigarette-case': spot(1302, [1292, 472]), 'solo-costume': spot(352, [352, 560]), 'kitchen-watch': spot(620, [1010, 600], { face: .3 }), 'kitchen-floor': spot(742, [742, 880], { face: .4 }), 'kitchen-chair': spot(1392, [1450, 640], { face: 0, z: Z(790) }), 'gas-bill': spot(1402, [1450, 580], { face: 0, z: Z(790) }), 'bill-pocket': spot(1490, [1500, 580], { face: Math.PI / 2, z: Z(790) }), 'kitchen-out': spot(238, [186, 600], { face: Math.PI }), 'turned-piano': spot(560, [606, 600]), 'drawn-keyboard': spot(1500, [1640, 604]), 'kitchen-radio': spot(1100, [1112, 452]) },
}));
export const SETS6 = { 'life-class': life, 'brill-hall': hall, 'brill-kitchen': kitchen };

// ---- what the game adds to these places ----
export const hole = (w, V) => { const [X, Y] = w.set.pixel; return (q, r) => [V.x(X(q)), V.y(Y(r), 0)]; };
export function inHole(g, at, [a, b], top, draw) { g.save(); g.beginPath(); [at(a, top), at(b, top), at(b, 752), at(a, 752)].forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.closePath(); g.clip(); draw(); g.restore(); }
export function again(w, g, V, x0, y0, x1, y1) { const L = w.layers.back; if (!L) return; const at = hole(w, V), a = at(x0, y0), b = at(x1, y1); g.save(); g.beginPath(); g.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); g.clip(); g.drawImage(L, V.x(0) - 20, 0, w.set.width * w.S + 60, w.H + 40); g.restore(); } /* a piece of the room's own picture once more, in front of somebody who sits behind it */

export function easel(w, g, s, i, mine) { // a board on three legs with a sheet clipped to it, turned to whoever sits at it. mine: how far Berit has got: { face, hands }
  const z = s.z - .62, A = w.at(z), u = A.S, x = A.x(s.x + .1), y = A.y(0, z), q = P => P.map(([a, b]) => [x + a * u, y - b * u]), form = (P, c, wd = 1.5) => { shape(g, q(P), c, { straight: true }); line(g, q([...P, P[0]]), { w: wd, seed: 20 + i * 7, straight: true }); }, ink = (P, wd = 1.5, c = INK, a = .85) => line(g, q(P), { w: wd, seed: 31 + i * 5 + P.length, color: c, a });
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
export function windBehind(w, g, V, G) { // what it touches first, at the back of the room
  const S = w.set; if (S.id !== 'brill-kitchen') return; const T = pen(g, hole(w, V), V.S / S.k), k = gust(G.t, -2.1, .5); if (k > .01) { again(w, g, V, WINDOW[0] - 30, WINDOW[1] - 12, WINDOW[2] + 90, WINDOW[3] + 40); if (!ok('brill-kitchen-ground')) { T.box(WINDOW[0], WINDOW[1], WINDOW[2], WINDOW[3], '#232f2f', 1.3); rain(T, WINDOW[0], WINDOW[1], WINDOW[2], WINDOW[3], 22); T.ink([[911, WINDOW[1]], [911, WINDOW[3]]], 3, '#8d7a5c', 1); } curtain(T, k, w.t, 1); }
}
export function tea(w, g, V, k) { // rings in four cups
  if (k < .02) return; const T = pen(g, hole(w, V), V.S / w.set.k); for (const [x, y] of w.set.cups || []) for (let i = 0; i < 2; i++) { const r = ((w.t * 2.6 + i / 2 + x * .01) % 1); T.oval(x + Math.sin(w.t * 60 + x) * .5 * k, y, 12 * r, 3.2 * r, null, 1.5, 1); T.ink([[x - 11 * r, y], [x, y - 3 * r], [x + 11 * r, y]], 1.6, '#f3d9a8', .9 * k * (1 - r)); }
}
const SEED = Array.from({ length: 64 }, (_, i) => [(i * .61803) % 1, (i * .41421 + .3) % 1, (i * .73205 + .1) % 1]);
export function windOver(w, g, V, G, b) { // and then it comes across the floor, and passes her
  const S = w.set, stage = S.id === 'weighhouse-stage', t = G.t, A = w.at(b.z), hx = A.x(b.x), hy = A.y(1.1, b.z), u = A.S, k = smooth(-2, -1.1, t) * (1 - smooth(.5, 1.4, t)); if (k < .01) return; g.save(); g.lineCap = 'round';
  // from: where it comes from on the picture. The window in the kitchen; on the stage it comes from the empty seats, which is where we are
  const from = stage ? (s => [hx + (s[0] - .5) * 7.4 * u, hy + (1.7 + s[1] * .7) * u]) : (s => { const p = hole(w, V)(911, 520); return [p[0] + (s[0] - .5) * 1.3 * u, p[1] + (s[1] - .5) * 1.1 * u]; });
  if (stage) for (const [i, s] of SEED.entries()) { const e = (t + 2 + s[2] * .5) / 2.2, a = clamp(e), F = from(s), past = Math.max(0, e - 1), x = lerp(F[0], hx + (s[0] - .5) * 2.6 * u, a) + noise(w.t * .9 + i, 3) * .16 * u + past * (s[0] - .5) * 3 * u, y = lerp(F[1], hy + (s[1] - .55) * 1.9 * u, smooth(0, 1, a)) - Math.sin(a * 3) * .3 * u - past * .7 * u; g.globalAlpha = k * (.35 + .6 * s[2]); g.fillStyle = '#fff3cf'; g.beginPath(); g.arc(x, y, (.008 + .013 * s[1]) * u, 0, 7); g.fill(); }
  for (const [i, s] of SEED.slice(0, stage ? 7 : 11).entries()) { const F = from(s), to = [hx + (s[2] - .5) * 1.4 * u, hy + (s[1] - .6) * 1.7 * u], P = []; for (let j = 0; j <= 10; j++) { const e = (t + 2) / 2 - .06 - s[2] * .16 - j * .024 * (1 + s[0]); if (e < 0 || e > 1.6) continue; const a = Math.min(1, e), o = Math.max(0, e - 1); P.push([lerp(F[0], to[0], a) + Math.sin(e * 7 + i) * .11 * u + o * (s[2] - .5) * 3 * u, lerp(F[1], to[1], smooth(0, 1, a)) + Math.cos(e * 6 + i * 2) * .07 * u - o * .4 * u]); } if (P.length > 2) line(g, P, { w: 1.1 + s[1] * 1.3, color: stage ? '#fff0c9' : '#fff6df', a: k * (.4 + .4 * s[0]), seed: i }); }
  g.restore();
}
export function hairs(w, g, V, b, k, color, n = 7) { // a few loose hairs, lifted by it as it goes by
  if (k < .03) return; const J = p => w.seen_(V, b, b.joint(p)), h = J('head'), nk = J('neck'), s = V.S * (b.scale || 1), up = Math.atan2(h[1] - nk[1], h[0] - nk[0]); for (let i = 0; i < n; i++) { const a = up + (i / (n - 1) - .5) * 2.3, r = .088 * s, l = (.05 + .075 * k * (1 + .5 * Math.sin(w.t * 23 + i * 2))) * s, x = h[0] + Math.cos(a) * r, y = h[1] + Math.sin(a) * r, side = Math.sin(w.t * 13 + i) * .5 + .6; line(g, [[x, y], [x + Math.cos(a) * l * .6 + side * l * .3, y + Math.sin(a) * l * .7], [x + Math.cos(a) * l * .7 + side * l * .9, y + Math.sin(a) * l]], { w: 1.4, color, a: Math.min(1, k * 1.6), seed: i }); }
}
export function light6(w, g, V, x, z, k) { if (k < .01) return; const A = w.at(z), G = g.createRadialGradient(0, 0, 0, 0, 0, 1); G.addColorStop(0, `rgba(255,244,206,${.7 * k})`); G.addColorStop(.7, `rgba(255,238,190,${.42 * k})`); G.addColorStop(1, 'rgba(255,238,190,0)'); g.save(); g.translate(A.x(x), A.y(0, z)); g.scale(1.5 * A.S, .5 * A.S); g.fillStyle = G; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); }

// ---- the cards, 340 by 190 ----
const pic = (g, id) => { if (!ok(id)) return false; g.imageSmoothingQuality = 'high'; g.drawImage(ART[id].img, 0, 0, 340, 190); return true; };
const near = (g, set, [x0, y0, x1, y1]) => { const u = 340 / (x1 - x0), at = (q, r) => [(q - x0) * u, (r - y0) * u], A = ART[set + '-ground']; g.save(); g.beginPath(); g.rect(0, 0, 340, 190); g.clip(); if (A?.ready) { const n = A.img.width / 2000; g.imageSmoothingQuality = 'high'; g.drawImage(A.img, x0 * n, y0 * n, (x1 - x0) * n, (y1 - y0) * n, 0, 0, 340, 340 * (y1 - y0) / (x1 - x0)); } else DRAW[set](pen(g, at, u)); g.restore(); };
const disc = (g, x, y, rx, ry, c) => { const P = Array.from({ length: 33 }, (_, i) => [x + Math.cos(i / 16 * Math.PI) * rx, y + Math.sin(i / 16 * Math.PI) * ry]); shape(g, P, c); line(g, P, { w: 1.8, seed: Math.round(rx) }); };
export const CARDS6 = {
  'mags-drawing'(g) { // a thin woman in a big jacket. Four sleeves, and one of everything else
    if (pic(g, 'mags-drawing-a')) return; g.fillStyle = '#9c7d55'; g.fillRect(0, 0, 340, 190); shape(g, [[40, -8], [300, -4], [298, 198], [42, 198]], '#cdc9bc', { straight: true }); line(g, [[40, -8], [42, 198]], { w: 1.4, seed: 2 }); line(g, [[300, -4], [298, 198]], { w: 1.4, seed: 3 }); const p = '#3f3e44', L = (P, w = 2, a = .9) => line(g, P, { w, color: p, a, seed: P.length * 7 + P[0][0] | 0 });
    L([[152, 52], [156, 68], [168, 76], [182, 70], [187, 52]], 1.4, .7); L([[150, 44], [156, 26], [172, 20], [186, 27], [189, 44]], 1.8); L([[158, 24], [162, 34]], 1.2); L([[172, 21], [174, 32]], 1.2); L([[164, 75], [163, 88]], 1.4); L([[177, 73], [179, 87]], 1.4); L([[162, 88], [128, 96], [110, 112], [104, 146], [112, 192]], 3); L([[180, 87], [212, 95], [226, 108]], 3); L([[150, 98], [162, 122], [166, 192]], 2); L([[194, 96], [178, 122], [172, 192]], 2); L([[108, 130], [140, 146], [186, 138], [206, 126]], 2.6); L([[112, 150], [146, 160], [196, 152]], 2.4);
    for (const [i, d] of [0, 11, 21, 33].entries()) { L([[226 + d, 108], [234 + d, 128], [230 + d, 152], [210 + d, 164], [186 + d * .6, 160]], 2.7 - i * .2, .92); L([[216 + d, 118], [221 + d, 138], [208 + d, 151]], 1.3, .5); } g.save(); g.globalAlpha = .25; disc(g, 78, 150, 21, 20, '#cdc9bc'); g.restore(); },
  'cigarette-case'(g) {
    if (pic(g, 'cigarette-case-a')) return; g.fillStyle = '#7f4032'; g.fillRect(0, 0, 340, 190); for (const x of [96, 226]) line(g, [[x, -5], [x - 8, 195]], { w: 2, color: '#552820', seed: x, straight: true }); line(g, [[-5, 118], [345, 112]], { w: 2, color: '#552820', seed: 9, straight: true });
    const f = (P, c, w = 1.8) => { shape(g, P, c, { straight: true }); line(g, [...P, P[0]], { w, seed: P[0][0] | 0, straight: true }); }; f([[62, 24], [270, 16], [278, 84], [70, 94]], '#b9bfc0'); f([[72, 31], [262, 24], [268, 78], [79, 87]], '#dfe3df', 1.1); g.save(); g.globalAlpha = .5; disc(g, 178, 54, 30, 14, '#f8e6b0'); g.restore(); f([[70, 94], [278, 84], [290, 160], [76, 172]], '#a4aaac'); f([[80, 101], [270, 92], [280, 152], [86, 163]], '#c9cdc8', 1.1);
    f([[98, 116], [232, 109], [233, 122], [99, 130]], '#c9a878', 1.5); f([[204, 110], [232, 109], [233, 122], [205, 124]], '#a9784a', 1.2); for (let i = 0; i < 7; i++) disc(g, 112 + i * 15 + i % 2 * 5, 119 + i % 3 * 3, 1.6, 1.1, '#8a6238'); for (let i = 0; i < 6; i++) disc(g, 86 + i * 3, 138 + i % 3 * 3, 1.7, 1, '#5b3c22'); f([[150, 97], [160, 96], [166, 158], [156, 159]], '#8c8f7e', 1.1); },
  'two-handled-cup'(g) { near(g, 'brill-kitchen', [1144, 424, 1264, 491]); }, 'solo-costume'(g) { near(g, 'brill-kitchen', [140, 390, 564, 627]); },
  'gas-bill'(g) { // paper, and what Ruth wrote on it: one, then one two, up to twenty-five, and down again
    g.fillStyle = '#a57a4a'; g.fillRect(0, 0, 340, 190); for (let i = 0; i < 9; i++) line(g, [[-5, 170 + i * 4], [345, 160 + i * 4]], { w: .8, color: '#7f5a34', a: .4, seed: i }); g.save(); g.translate(170, 95); g.rotate(-.03); shape(g, [[-150, -84], [148, -88], [152, 82], [-148, 86]], '#ece6d3', { straight: true }); line(g, [[-150, -84], [148, -88], [152, 82], [-148, 86], [-150, -84]], { w: 1.5, seed: 5, straight: true }); for (let i = 0; i < 4; i++) line(g, [[-138, 66 + i * 4], [-60 + i * 12, 66 + i * 4]], { w: 1, color: '#9aa6b0', a: .5, seed: i }); const o = { font: 'La Belle Aurore', color: '#2b2a3a', align: 'center', tilt: 0 };
    letter(g, '1', 0, -66, 15, o); letter(g, '1 2', 0, -52, 15, o); letter(g, '1 2 3', 0, -38, 15, o); letter(g, '1 2 3 4', 0, -24, 15, o); for (const y of [-14, -9, -4]) disc(g, 0, y, .9, .9, '#2b2a3a'); letter(g, '1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25', 0, 12, 10.5, o); for (const y of [19, 24, 29]) disc(g, 0, y, .9, .9, '#2b2a3a'); letter(g, '1 2 3', 0, 45, 15, o); letter(g, '1 2', 0, 58, 15, o); letter(g, '1', 0, 71, 15, o); g.restore(); },
};
