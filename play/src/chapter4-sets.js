// The two places of chapter four, each one picture walked along, as in chapter3-sets.js. Every place is given in pixels of its picture: the classroom is 2000 by 1125, the hall 2000 by 750.
//   piet-classroom, school-hall                 the two places: the developer's pictures (play/art/chapter4/*.jpg, as they were made). The paper margin and the ruled frame are still on them and are not shown: see and cols say what is
//   piet-plank, piet-plank-floor, piet-brick    the plank on its brick, which tips: cut out of the classroom by tools/pictures4.py
//   late-chalk                                  Piet's two pairs of feet, small, on the blackboard of the classroom: the chalk of the close picture without its board
//   late-drawing-a, chalk-egg-cup-a, -b, fast-clock-a, show-report-a, bruno-pattern-a     the things looked at closely, 680 by 380
//   piet-desk                                   the desk with its books and its egg cup, without the chair, for Piet to stand behind: cut out by tools/pictures4.py. Drawn over him only (DESK_AT)
// People walk behind nothing else in either place. The three doors of the hall are painted shut: drawDoor4 opens one, with the picture's own door for the leaf.
// WHERE PEOPLE STAND is `at` in each place, in the same pixels: the name is what the acts of the story and a saved game use (chapter4-people.js).
//
// WHERE THE NUMBERS CAME FROM: read off the pictures.
// THE CLASSROOM. The horizon: the rug's two side edges, from 625, 825 to 415, 967 and from 1083, 825 to 1140, 967, meet at 985, 581. The metre: a brick course is 13 pixels at the foot of the back wall (row 780), and a course is
//   7.5 cm, so 174 to the metre there; the seat of the chair under the clock is 92 pixels above its feet (row 814), and a seat is 45 cm, so 204. A straight line through those two is at nothing on row 582, the same row again. So a metre is
//   0.88 pixels for every row under 582: 174 at the wall, 246 where she dances (row 862), 284 where she walks (row 905), 311 at the plank's near end.
//   By that measure the desk is 68 cm high (feet on row 884, top on row 702), the cupboard with the handprints 1.80 m, the room 3.3 m, and she, at 1.68, reaches to row 448 when she dances. The rug is 2.1 m wide and 1.8 m deep and not
//   five by two: it was asked for at five, and looks like three and a half until one sees how fast the floor grows.
//   The depth that the game uses for its floor, .28 of a metre's pixels, is 79 rows to the metre here; the picture's own is 78 at row 890.
//   There is no door in the picture. She comes in from its right edge, beyond the cupboard, where the wall stops: Piet's "That's as far as the cupboard. There's more floor over here" is said to somebody at that side.
//   She walks along row 905: in front of the desk (its feet are on row 884) and the cupboard (850), across the middle of the rug, and as far left as the plank, whose near end is on row 940 and would be walked into.
//   Round two is danced further back on the rug, on row 862. From the frames: folded she takes from 50 cm left to 28 cm right of her middle and 76 cm towards us; the arms go out 95 cm to the left; the run takes her middle
//   58 cm to the right, her front foot 1.20 m and her hand 1.34 m. On row 862 the left side of the desk is straight in front of her. She sits at 892, so that her foot stops at the desk's near leg and her two hands on its edge, and the
//   cupboard is what lies beyond it.
// THE HALL. The horizon: the seams of the floorboards, taken at 26 rows between 600 and 675, run to 1000, 370. The metre: the leaf of each door is 197 pixels high and stands on row 549, and a door is 2 m, so 98.5, which makes 0.55 for every
//   row under 370: 99 at the wall, 112 at the foot of the stage, 153 where she walks (row 648). By that measure the bench is 43 cm high, the stage 31 cm, the wall bars 2.5 m, and the hall 12 m from edge to edge where she walks.
//   She walks along row 648: in front of the stage (its foot is on row 573), the bench (559), and the rope and its water (620).
//   Three like doors. By the brief the left one is a cupboard and the right one the kitchen, so the middle one is the way in and out, and hall-door is there.
import { ART, ok, sheet, piece } from './art.js';
import { letter, clamp, shape, line, rng, canvas, grain, lerp } from './draw.js';

// horizon: the row where somebody would be no size at all. ref: the row people walk along, where k pixels are a metre. see, cols: the rows and columns of the picture that are shown. at, spot: as in chapter3-sets.js
const make = (id, { k, f, horizon, see, cols, rows, ends, ref, middle, under = 0, ...o }, more) => {
  const X = q => (q - 79) / k, Z = r => (r - f) / (k * .28), Y = r => (f - r) / k, walk = Z(ref);
  const size = z => (f + z * k * .28 - horizon) / (ref - horizon);
  const at = (q, r) => X(middle) + (q - middle) / k / size(Z(r));
  const spot = (q, [a, b], s = {}) => ({ x: X(q), z: walk, face: -1.5, look: [X(a), Y(b), .1], ...s });
  // what somebody whose middle is at depth z has to reach for: the pixel q, r, which stands over row. In metres, as she is drawn there
  const reach = (q, r, row, z) => { const s = k * size(z), foot = f + z * k * .28; return [X(middle) + (q - middle) / s, (row - r) / s, z + (row - foot) / (s * .28)]; };
  return {
    id, art: id, k, f, wide: 2000, paper: '#c2a27a', width: X(cols[1]), from: X(cols[0]), size, reach, middle: X(middle), pixel: [X, Y],
    tall: [(f - see[0]) / k, (see[1] - f) / k], under: under / k,
    box: [X(middle), 1.5, Z(see[1]), walk],
    z: rows.map(Z), bounds: ends.map(X),
    ground: () => 0, wet: () => false, top: null, hang: [], things: [], zones: [], way: null,
    floorOf: 'boards', indoors: true, fade: .28,
    back(g, p) { sheet(g, id + '-ground', p, p(1, 0, 0)[0] - p(0, 0, 0)[0]); },
    ...o, ...more({ X, Y, Z, at, spot, walk }),
  };
};

export const fit4 = S => {
  const A = S?.wide && ART[S.id + '-ground'];
  if (A?.ready && A.x0 == null) Object.assign(A, { px: A.img.width / S.wide * S.k, x0: -79 / S.k, top: S.f / S.k });
};

const DESK_AT = 846; /* the row that the desk is drawn at: behind it somebody is behind the desk. Its feet are on 884, but Berit leans on its side from row 862 and has to be in front of it */
export const pietClassroom = make('piet-classroom', { k: 284, f: 780, horizon: 582, see: [122, 1006], cols: [115, 1885], rows: [850, 912], ends: [492, 1822], ref: 905, middle: 985 }, ({ X, Y, Z, at, spot, walk }) => ({
  start: { x: X(1822), z: walk, heading: Math.PI },
  way: [X(1180), 1.2, walk],
  gate: X(1200), /* clear of the desk, and on the edge of the rug: Piet speaks to her there */
  look: { ink: '#2a2420', light: '#ece2cf', much: .5 },
  shade: .34,
  rug: { x0: at(625, 825), x1: at(1083, 825), z0: Z(825), z1: Z(967) },
  dance: { x: at(892, 862), z: Z(862) }, /* where she sits down for both fours */
  desk: { side: X(1205), front: Z(884), corner: at(1244, 884), hands: [[1193, 680, 846], [1210, 691, 866]] }, /* hands: on its left edge, the far one and the near one, and the row of the floor that each is over */
  plank: { ends: [287, 500], up: 89, down: 37, z: Z(866), near: [286, 941], left: at(262, 938), leftZ: Z(938) },
  // what Piet has drawn on the board: from 578, 443, and 300 wide, so that it is over the chair, which stands in front of the lower edge
  things: [{ id: 'chalk', box: [X(570), Y(436), X(886), Y(604)], art(g, p) { chalkOn(g, ...p(X(578), Y(443), 0), (p(1, 0, 0)[0] - p(0, 0, 0)[0]) * 300 / 284); return true; }, draw() {} }],
  cut: { id: 'piet-desk', box: [1180, 620, 1600, 900], z: Z(DESK_AT) },
  at: {
    desk: { x: at(1292, 826), z: Z(826), face: 2.1 },
    board: { x: at(914, 836), z: Z(836), face: Math.PI - .5 }, /* beside his drawing, with her on the other side of him: he points at it, and she isn't in between */
    rug: { x: at(622, 840), z: Z(840), face: .4, sit: 1 }, /* where he sits for both fours, and she in the middle, on `dance`: she needs the whole of the rug to run over in the second, and nobody is moved between them. At a metre and a half straight to her left he would be on the plank */
    chair: { x: at(729, 822), z: Z(822), face: 1.25, chair: .45 }, /* the only chair on the floor that isn't behind the desk */
    pattern: { x: at(392, 874), z: Z(874), face: .7, sit: 1, up: .13 }, /* on the plank, over its brick: the tables have their chairs on them */
    marked: { x: at(1420, 900), z: Z(900), face: -1.35 }, /* in front of the desk, where he folds his pattern up on his way out */
    out: { x: at(1980, 900), z: Z(900), face: 0 }, /* past the right edge of the picture, where she came in */
  },
  paperAt: [1432, 694],
  zones: [
    ['see-saw', X(560), .3],
    ['small-chairs', X(492), .2],
    ['paint-cupboard', X(1700), .4],
  ],
  spots: {
    'coat-hook': spot(512, [215, 556], { face: Math.PI + .5 }),
    blackboard: spot(1052, [728, 520], { face: Math.PI + .5 }), /* to the right of it: she would be in front of the drawing anywhere else */
    'fast-clock': spot(729, [729, 336]),
    'reading-rug': spot(892, [892, 862], { face: 0 }),
    'exercise-books': spot(1152, [1258, 676], { face: -.6 }),
    'chalk-egg-cup': spot(1405, [1320, 678], { face: Math.PI + .7 }), /* it stays in sight beside her */
    'big-chair': spot(1555, [1348, 438], { face: Math.PI + .7 }), /* what the chair looks at: the crane's light */
    'classroom-door': spot(1812, [1885, 480], { face: 0 }),
    window: spot(1655, [1400, 440], { face: Math.PI + .7, again: 1 }), /* between the desk and the cupboard: in front of the desk she would be in the way of it. again: it can be looked out of as often as she likes (chapter4-window.js) */
  },
}));

export const schoolHall = make('school-hall', { k: 153, f: 549, horizon: 370, see: [70, 681], cols: [70, 1930], rows: [630, 668] /* the last four of his half begin on 637, and all of it on 656 */, ends: [150, 1862], under: 160, ref: 648, middle: 1000 }, ({ X, Z, at, spot, walk }) => ({
  start: { x: X(1182), z: walk, heading: Math.PI }, /* in front of the door that she has just come in by */
  way: [X(1000), 1.2, walk],
  look: { ink: '#251f1c', light: '#ead9c0', much: .52 },
  shade: .36,
  doors: [[405, 491], [1139, 1225], [1509, 1595]].map(q => ({ px: q, rows: [350, 549] })), /* a cupboard, the way out, the kitchen: the leaf of each */
  dance: { x: 2.7, z: Z(650) }, /* where she sits down in his half. From side to side it takes 5.4 m, and with him beside her 6.7 of the hall's 12 */
  at: {
    west: { x: 4.1, z: 1.35, face: .25 }, east: { x: 8.6, z: 1.35, face: Math.PI - .25 }, /* as far apart as the picture holds: it shows about five of the hall's twelve metres at that depth */
    byNoor: { x: 7.7, z: 1.3, face: .2 }, byPiet: { x: 5.05, z: 1.3, face: Math.PI - .2 },
    bench1: { x: 4.75, z: .3, face: 1.35, chair: .43 }, bench2: { x: 5.7, z: .3, face: 1.45, chair: .43 }, bench3: { x: 6.55, z: .3, face: 1.7, chair: .43 },
    leap: { x: 8.2, z: 1.25, face: Math.PI - .2 },
    foot: { x: 6.95, z: 1.25, face: Math.PI - .2 }, /* Noor, for the leap: past where it ends, so that her foot is seen all the time */
    first: { x: 5.55, z: .85, face: 1.9 }, /* for all of it she begins here, in sight of where he sits, and goes on to post2 before he runs */
    post: { x: 5.4, z: .75, face: 1.5 }, /* and for the way back: behind where Berit stops */
    aside: { x: 7.95, z: .5, face: Math.PI - 1 }, /* Piet, while Berit is being him: on the bench he would be behind Noor */
    post2: { x: 7.35, z: .4, face: 1.4 }, /* for all of it: past the end of the bench, and clear of his leg when he turns */
    way1: { x: 6.93, z: .98, face: .35 }, way2: { x: 8.42, z: .98, face: Math.PI - .35 }, /* on either side of the way out, for two who won't go first */
    shoes: { x: 8.6, z: .98, face: -1.9 }, /* Bruno, before the shoes that stand there (modelled/hall.js, stood) */
    atBag: { x: 6.72, z: .62, face: .25 }, /* Pell, up from the bench, to get at the bag */
    far: { x: 9.9, z: 1.5, face: Math.PI - .3 }, bars: { x: 10.9, z: 1.7, face: Math.PI - .3 },
    ...Object.fromEntries([450, 1182, 1552].flatMap((q, i) => [['door' + i, { x: at(q, 573), z: Z(573), face: -1.5 }], ['in' + i, { x: at(q, 549) , z: -.55, face: -1.5 }]])),
  },
  bag: { x: 7.0, z: .5 }, /* Pell's, on the floor at the end of the bench */
  zones: [
    ['tug-rope', X(270), .8],
    ['bench', X(960), .5],
  ],
  spots: {
    'hall-floor': spot(1000, [1000, 612], { face: .4 }),
    'wall-bars': spot(1772, [1830, 420], { face: -.6 }),
    'tug-rope': spot(400, [262, 575], { face: Math.PI + .5 }),
    'hall-stage': spot(655, [668, 490]),
    'hall-door': spot(1182, [1182, 450]),
  },
}));

export const SETS4 = { 'piet-classroom': pietClassroom, 'school-hall': schoolHall };

// ---- the chalk drawing: two pairs of feet and an arrow, and what is written in the two circles. x, y: its top left corner. w: how wide. The same on the board and close to ----
const chalk = { color: '#e9e6d9', tilt: 0, align: 'center', a: .9 };
function chalkOn(g, x, y, w) {
  if (!ok('late-chalk')) return;
  g.save();
  g.globalAlpha = .82;
  g.imageSmoothingQuality = 'high';
  g.drawImage(ART['late-chalk'].img, x, y, w, w * 725 / 1422);
  g.restore();
  numbers(g, x, y, w);
}
function numbers(g, x, y, w) {
  for (const [n, q] of [['9', .1744], ['11', .8249]]) letter(g, n, x + q * w, y + .4697 * w + w * .0165, w * .05, chalk);
}

// ---- close-up cards, 340 by 190 logical ----
const pic = (g, id) => { if (ok(id)) { g.imageSmoothingQuality = 'high'; g.drawImage(ART[id].img, 0, 0, 340, 190); } };
const pencil = { color: '#4a4744', font: 'La Belle Aurore', a: .92 };
// ---- Bruno's pattern: every third red, every fourth blue, from one. Sixteen squares in two rows of eight, each of them two by two of the page's own. In the pixels of the picture as it was made (2000 by 1125), and the lines are where they are printed ----
const PAGE = { from: [752, 440], wide: 804, x: [824, 849.5, 876, 900, 925, 950, 975, 999, 1025, 1050.5, 1075, 1104.5, 1131, 1157, 1183, 1208.5, 1234.5], rows: [[588.5, 615.5, 643.5], [724.5, 752.5, 779.5]], red: '#b5352a', blue: '#2f659a', lead: '#3d3a38' };
// A coloured pencil rubbed to and fro over a three- or four-cornered piece: strokes side by side, none of them straight, that stop a little short or run a little over the line. over: how far at most
function rub(g, poly, color, { angle, gap = 3.1, w = 3.6, a = .5, over = 4, seed }) {
  const R = rng(seed), c = Math.cos(angle), s = Math.sin(angle), Q = poly.map(([x, y]) => [x * c + y * s, y * c - x * s]), back = (x, y) => [x * c - y * s, x * s + y * c], ys = Q.map(q => q[1]), y1 = Math.max(...ys);
  for (let y = Math.min(...ys) + gap * .4; y < y1; y += gap * (.7 + R() * .6)) {
    const xs = []; Q.forEach((p, i) => { const q = Q[(i + 1) % Q.length]; if ((p[1] <= y) !== (q[1] <= y)) xs.push(p[0] + (y - p[1]) / (q[1] - p[1]) * (q[0] - p[0])); });
    if (xs.length < 2) continue; const x0 = Math.min(...xs) - over * (R() * 1.5 - .5), x1 = Math.max(...xs) + over * (R() * 1.5 - .5), lean = (R() - .5) * gap * 1.5; if (x1 - x0 < 2) continue;
    line(g, [back(x0, y - lean), back(lerp(x0, x1, .5), y + (R() - .5) * 2), back(x1, y + lean)], { w: w * (.75 + R() * .5), color, a: a * (.7 + R() * .5), seed: seed * 31 + Math.round(y), bow: .8 });
  }
}
function colouredIn(g) {
  const S = g.getTransform().a * 340 / PAGE.wide, [X0, Y0] = PAGE.from, C = canvas(g.canvas.width, g.canvas.height), q = C.getContext('2d'), cell = n => { const i = (n - 1) % 8 * 2, r = PAGE.rows[n > 8 ? 1 : 0]; return [PAGE.x[i], r[0], PAGE.x[i + 2], r[2]]; }, lay = f => { q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, C.width, C.height); q.setTransform(S, 0, 0, S, -X0 * S, -Y0 * S); f(); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.drawImage(C, 0, 0); g.restore(); };
  // the colour: twice over each, the second time the other way, and the tooth of the paper in it. Where the two meet the square is halved from corner to corner
  const fill = (poly, color, n, half) => { rub(q, poly, color, { angle: -.95 + n % 5 * .07, seed: n * 7 + 3, over: half ? 2.2 : 4, a: .62 }); rub(q, poly, color, { angle: -.45 - n % 3 * .12, seed: n * 11 + 5, gap: 4.4, w: 3.2, over: half ? 1.5 : 3, a: .42 }); };
  for (const [step, color, side] of [[3, PAGE.red, 0], [4, PAGE.blue, 1]]) lay(() => { for (let n = 1; n <= 16; n += step) { const [a, b, c, d] = cell(n), both = n % 12 === 1; fill(!both ? [[a, b], [c, b], [c, d], [a, d]] : side ? [[c, b], [c, d], [a, d]] : [[a, b], [c, b], [a, d]], color, n + side * 20, both); } grain(q, .34, side * 90, 40); });
  // the pencil: the squares gone over by hand, their numbers, and a ring round thirteen, twice and hard
  lay(() => {
    const R = rng(29), j = k => (R() - .5) * k;
    for (const r of PAGE.rows) { const x0 = PAGE.x[0], x1 = PAGE.x[16]; for (const y of [r[0], r[2]]) line(q, [x0 - 3 + j(5), ...[.14, .3, .46, .6, .78, .9].map(k => lerp(x0, x1, k)), x1 + 3 + j(7)].map(x => [x, y + j(4.4)]), { w: 2.2, color: PAGE.lead, a: .7, seed: Math.round(y), bow: .5 }); for (let i = 0; i <= 16; i += 2) line(q, [[PAGE.x[i] + j(4.6), r[0] - 2 + j(6)], [PAGE.x[i] + j(3.6), r[1]], [PAGE.x[i] + j(4.6), r[2] + 2 + j(7)]], { w: 2, color: PAGE.lead, a: .68, seed: i + r[0], bow: .6 }); }
    for (let n = 1; n <= 16; n++) { const [a, b, c] = cell(n); letter(q, String(n), (a + c) / 2 + j(5) + (n === 12 ? -6 : n === 14 ? 7 : 0) /* clear of the ring */, b - 6 + j(3), n === 13 ? 34 : 29, { color: PAGE.lead, align: 'center', a: .88, tilt: j(.16) }); }
    const [a, b, c, d] = cell(13), x = (a + c) / 2, y = (b - 30 + d) / 2; for (const [k, w, o] of [[0, 4.4, .88], [1, 3.4, .74]]) line(q, Array.from({ length: 15 }, (_, i) => { const t = -2.2 + k * .5 + i / 14 * 6.75, s = 1.02 + (i / 14 - .5) * .1 + .035 * Math.sin(t * 2 + .8 + k * 2.2); return [x + k * 2.5 + Math.cos(t) * 42 * s + j(2.6), y - k * 3.5 + Math.sin(t) * 57 * s + j(2.6)]; }), { w, color: '#2c2a2a', a: o, seed: 41 + k, bow: .4 });
    grain(q, .2, 10, 70);
  });
}
export const CARDS4 = {
  'late-drawing'(g) { pic(g, 'late-drawing-a'); numbers(g, 35.6, 17.6, 269); },
  'chalk-egg-cup'(g, back) { pic(g, back ? 'chalk-egg-cup-b' : 'chalk-egg-cup-a'); }, /* with its chalk in it, and tipped over to see the chip */
  'fast-clock'(g) { pic(g, 'fast-clock-a'); },
  'show-report'(g) { /* lettered here because the picture has no writing. The place under the wait is left as it is: something was rubbed out there */
    pic(g, 'show-report-a');
    letter(g, 'Eighth pair set, good.', 93, 71, 17, { ...pencil, tilt: -.015 });
    letter(g, 'Wait: 4:10.', 93, 132, 17, { ...pencil, tilt: -.01 });
  },
  'bruno-pattern'(g) { pic(g, 'bruno-pattern-a'); if (ok('bruno-pattern-a')) colouredIn(g); }, /* the page is empty in the picture: he has coloured it in */
};

// ---- the plank on its brick, tipped ----
// tilt: -1 as it is painted, the near end down on the floor; 1 with that end up and the far one down. Bruno is heard and not painted: only the plank moves. impact: 1 to 0 after the near end has hit the floor.
// It turns over the brick. The brick is 10 cm high and stands .65 of the way along, which puts the raised end 29 cm up: 89 pixels at the near end, and 37 the other way at the far one. Lying as it is painted, it is the painting, and nothing is drawn
export function drawPlank(w, g, V, { tilt = -1, impact = 0, wobble = 0 } = {}) {
  const S = w.set, P = S.plank;
  if (!P || !ok('piet-plank') || !ok('piet-plank-floor') || !ok('piet-brick')) return;
  const u = V.S / S.k, [PX, PY] = S.pixel, at = (q, r) => [V.x(PX(q)), V.y(PY(r), 0)];
  const up = (clamp(tilt + wobble, -1, 1.05) + 1) / 2;
  const lay = (id, q, r, wide, high) => g.drawImage(ART[id].img, ...at(q, r), wide * u, high * u);
  g.save();
  g.imageSmoothingQuality = 'high';
  if (up > .002) {
    lay('piet-plank-floor', 240, 790, 300, 170);
    lay('piet-brick', 380, 840, 110, 60);
    // Every upright line of it stays upright, and it slides up or down by as much as that part of the plank does
    const [x, y] = at(P.ends[0], 0), slope = (P.up + P.down) / (P.ends[1] - P.ends[0]) * up;
    g.save();
    g.translate(x, y - P.up * up * u);
    g.transform(1, slope, 0, 1, 0, 0);
    g.drawImage(ART['piet-plank'].img, (240 - P.ends[0]) * u, 790 * u, 300 * u, 170 * u);
    g.restore();
  }
  if (impact > .01) {
    const [x, y] = at(...P.near), r0 = 30 * u, r1 = (56 + (1 - impact) * 34) * u;
    g.globalAlpha = impact * .5;
    g.fillStyle = '#e8dec5';
    g.beginPath();
    g.ellipse(x, y + 3 * u, (58 + (1 - impact) * 50) * u, 11 * u, .12, 0, Math.PI * 2);
    g.fill();
    g.globalAlpha = impact * .85;
    g.strokeStyle = '#2b201a';
    g.lineWidth = 2.4 * u;
    g.lineCap = 'round';
    for (const a of [-3.35, -2.8, -2.25]) {
      g.beginPath();
      g.moveTo(x + Math.cos(a) * r0, y - 6 * u + Math.sin(a) * r0);
      g.lineTo(x + Math.cos(a) * r1, y - 6 * u + Math.sin(a) * r1);
      g.stroke();
    }
  }
  g.restore();
}

// Soft darkening over the classroom while she is folded inside her arms (section 6: "The screen goes darker while she is folded")
export function drawFoldShade(w, g, V, amount) {
  if (amount <= .005) return;
  const W0 = w.W, H0 = w.H, A = w.at(w.b.z);
  const [bx, by] = w.toScreen(V, A.x(w.b.x), A.y(.55, w.b.z));
  const rad = Math.max(W0, H0) * .72;
  const grad = g.createRadialGradient(bx, by, Math.min(W0, H0) * .14, bx, by, rad);
  grad.addColorStop(0, `rgba(22, 17, 14, ${(amount * .14).toFixed(3)})`);
  grad.addColorStop(.55, `rgba(22, 17, 14, ${(amount * .28).toFixed(3)})`);
  grad.addColorStop(1, `rgba(18, 14, 12, ${(amount * .46).toFixed(3)})`);
  g.save();
  g.fillStyle = grad;
  g.fillRect(0, 0, W0, H0);
  g.restore();
}

// ---- the hall's own paper, under its frame: while a strip is under her feet the picture goes up until some of it is seen, and the strip lies on it (`under`, as in chapter five). As much of it as there is, and then the same paper again, turned over ----
export function below4(w, g, V) {
  const S = w.set, A = ART[S.id + '-ground'], u = V.S / S.k, [PX, PY] = S.pixel; if (!A?.ready || !w.stripUp) return;
  const n = A.img.width / S.wide, [r0, r1, r2] = [680, 698, 749.5], x = V.x(PX(0)), W = S.wide * u, Y = r => V.y(PY(r), 0), h = (r2 - r1) * u; g.drawImage(A.img, 0, r0 * n, A.img.width, (r2 - r0) * n, x, Y(r0), W, (r2 - r0) * u);
  for (let i = 0; i < 4; i++) { g.save(); g.translate(0, Y(r2) + h * i - .5); if (i % 2 === 0) { g.translate(0, h); g.scale(1, -1); } g.drawImage(A.img, 0, r1 * n, A.img.width, (r2 - r1) * n, x, 0, W, h + .7); g.restore(); }
}

// ---- the desk, over whoever stands behind it, and Bruno's pattern on it: only in a game saved when he still left it there (shown.paper) ----
export function drawDesk(w, g, V) {
  const S = w.set, C = S.cut; if (!C || !ok(C.id)) return;
  const u = V.S / S.k, [PX, PY] = S.pixel, [x0, y0, x1, y1] = C.box;
  g.save(); g.imageSmoothingQuality = 'high'; g.drawImage(ART[C.id].img, V.x(PX(x0)), V.y(PY(y0), 0), (x1 - x0) * u, (y1 - y0) * u); g.restore();
}
export function drawPaperOnDesk(w, g, V) {
  const S = w.set, u = V.S / S.k, [PX, PY] = S.pixel, [q, r] = S.paperAt, p = (a, b) => [V.x(PX(q + a)), V.y(PY(r + b), 0)], c = [p(-34, -9), p(22, -9), p(34, 6), p(-26, 6)];
  shape(g, c, '#efe6cf', { straight: true }); for (let i = 0; i < 6; i++) { const a = -26 + i * 9.5; shape(g, [p(a, -6), p(a + 6, -6), p(a + 8, 2), p(a + 2, 2)], i % 3 === 2 ? '#a83a2c' : i % 4 === 3 ? '#3e5f92' : '#d9cfb4', { straight: true }); }
  line(g, [...c, c[0]], { w: Math.max(1, 1.4 * u), seed: 4, straight: true });
}
// One of the hall's doors, o of the way open (0 to 1): the dark behind it, whoever is going through, and the painted door for its leaf, swung to the side of its hinges
export function drawDoor4(w, g, V, i, o, inner) {
  if (o < .01) return; const S = w.set, D = S.doors[i], u = V.S / S.k, [PX, PY] = S.pixel, [a, b] = D.px, [r0, r1] = D.rows, x = V.x(PX(a)), y = V.y(PY(r0), 0), W = (b - a) * u, H = (r1 - r0) * u, A = ART[S.id + '-ground'];
  g.save(); g.beginPath(); g.rect(x, y, W, H); g.clip(); g.fillStyle = ['#1d1713', '#54544c', '#8a7350'][i]; g.fillRect(x, y, W, H); g.fillStyle = 'rgba(20,14,10,.35)'; g.fillRect(x, y + H * .93, W, H * .07); inner?.(); g.restore();
  if (!A?.ready) return; const k = A.img.width / S.wide, leaf = W * (1 - .8 * o); g.save(); g.drawImage(A.img, a * k, r0 * k, (b - a) * k, (r1 - r0) * k, i === 0 ? x : x + W - leaf, y, leaf, H); g.fillStyle = `rgba(20,14,10,${.3 * o})`; g.fillRect(i === 0 ? x : x + W - leaf, y, leaf, H); g.restore();
}

// ---- what a foot of hers leaves on the floor: damp, drawn with a wet brush and no two alike. p: where the front of it was put (x, z), which way it went (h), which foot (left), bare or shod ----
// In metres, from the heel (0) to the front of it (.25), and out from the middle of her: the outside is + for either foot
const BARE = [[.006, .004], [.026, .030], [.072, .031], [.120, .029], [.168, .043], [.196, .040], [.204, .008], [.192, -.034], [.158, -.036], [.122, -.010], [.078, -.004], [.034, -.026], [.010, -.018]], TOES = [[.232, -.030, .0150], [.235, -.006, .0098], [.229, .012, .0090], [.219, .028, .0084], [.206, .042, .0078]], SHOD = [[[.092, .030], [.140, .043], [.198, .042], [.240, .020], [.250, -.008], [.232, -.034], [.180, -.040], [.120, -.030], [.090, -.022]], [[.002, .006], [.016, .030], [.052, .032], [.058, .002], [.050, -.027], [.014, -.026]]];
export function drawPrint4(w, g, p, color, a) {
  const S = w.set, n = Math.abs(Math.round(p.x * 977 + p.z * 131)), r = k => (Math.sin(n * 12.9898 + k * 78.233) * 43758.5453 % 1 + 1) % 1, turn = p.h + (p.left ? -1 : 1) * (.10 + .10 * r(1)), C = Math.cos(turn), N = Math.sin(turn), out = p.left ? -1 : 1, load = .75 + .5 * r(2);
  const at = ([u, v]) => { const d = u - .225, q = v * out, x = p.x + d * C - q * N, z = p.z + d * N + q * C, A = w.at(z); return [A.x(x), A.y(S.ground(x), z)]; }, loose = (L, m) => L.map(([u, v], i) => [u + (r(i + m) - .5) * .007, v + (r(i + m + 30) - .5) * .007]);
  const wash = (L, m, k) => { const q = loose(L, m).map(at); shape(g, q, color, { a: Math.min(1, a * 1.15 * load * k) }); line(g, [...q, q[0]], { w: 1.1, color, a: Math.min(1, a * 1.5 * load * k), seed: n % 97 + m }); }; /* it dries from the middle: the edge is darker */
  if (!p.bare) { SHOD.forEach((L, i) => wash(L, 7 * i, i ? 1.1 : .9)); return; }
  wash(BARE, 3, 1); TOES.forEach(([u, v, s], i) => { if (i && r(50 + i) < .16) return; /* not every toe comes down every time */ const k = s * (.85 + .35 * r(60 + i)); wash([0, 1, 2, 3, 4, 5, 6].map(j => [u + Math.cos(j * .9) * k * 1.15, v + Math.sin(j * .9) * k]), 70 + 9 * i, .9); });
}

// ---- Pell's bag: old canvas with a leather flap, and its strap. On the floor at the end of the bench; or in his right hand, when he goes (b), and then, in the doorway (i), no more of it than the doorway shows ----
export function drawBag4(w, g, V, b = null, i = -1) {
  const S = w.set; const x = S.bag.x, z = S.bag.z; let A = w.at(z), X = A.x(x), Y = A.y(0, z);
  if (b) { const h = b.joint('rHand'); A = w.at(b.z); X = A.x(h[0]); Y = A.y(h[1] - .50, h[2]); }
  const s = A.S, p = (u, v) => [X + u * s, Y - v * s], ink = '#1d1410', edge = (L, seed, k = 1) => line(g, L, { w: Math.max(1, .0085 * s * k), color: ink, seed });
  g.save(); if (i >= 0) { const D = S.doors[i], u = V.S / S.k, [PX, PY] = S.pixel; if (w.doorO4[i] < .3) { g.restore(); return; } g.beginPath(); g.rect(V.x(PX(D.px[0])), V.y(PY(D.rows[0]), 0), (D.px[1] - D.px[0]) * u, (D.rows[1] - D.rows[0]) * u); g.clip(); }
  if (!b) for (const [k, a] of [[.22, .16], [.185, .2]]) { g.globalAlpha = a; g.fillStyle = '#1a0f08'; g.beginPath(); g.ellipse(...p(.012, .004), k * s, k * .17 * s, .02, 0, 7); g.fill(); } g.globalAlpha = 1;
  const strap = b ? [p(-.13, .27), p(-.075, .40), p(-.005, .495), p(.07, .41), p(.135, .265)] : [p(-.135, .27), p(-.20, .20), p(-.235, .09), p(-.215, .018), p(-.15, .012)]; line(g, strap, { w: Math.max(2, .030 * s), color: ink, seed: 21 }); line(g, strap, { w: Math.max(1.2, .018 * s), color: '#7a5536', seed: 21 });
  const body = [p(-.158, .008), p(-.172, .11), p(-.150, .262), p(-.02, .282), p(.142, .258), p(.168, .12), p(.152, .004), p(.01, -.004)], flap = [p(-.158, .262), p(-.02, .292), p(.150, .260), p(.161, .165), p(.118, .118), p(-.01, .104), p(-.125, .122), p(-.168, .172)];
  shape(g, body, '#5f6147'); shape(g, [p(-.158, .008), p(-.168, .10), p(-.08, .085), p(.04, .055), p(.165, .07), p(.152, .004), p(.01, -.004)], '#45472f', { a: .75 }); edge([...body, body[0]], 31); /* washes that don't quite fill their outline */
  shape(g, flap.map(([a, c], k) => [a + (k % 3 - 1) * .005 * s, c + .004 * s]), '#7d5a3a'); shape(g, [p(-.135, .255), p(-.02, .280), p(.10, .262), p(.02, .215), p(-.11, .215)], '#9a7450', { a: .7 }); edge([...flap, flap[0]], 32);
  for (const u of [-.085, .078]) { shape(g, [p(u - .013, .135), p(u + .012, .138), p(u + .014, .070), p(u - .011, .066)], '#4d3320'); edge([p(u - .013, .135), p(u - .011, .066), p(u + .014, .070), p(u + .012, .138)], 40 + u * 50, .8); line(g, [p(u - .017, .100), p(u + .018, .102)], { w: Math.max(1, .010 * s), color: '#c2a262', seed: 5 }); }
  for (const [u, v, a] of [[-.10, .045, -.2], [-.02, .03, .1], [.09, .05, .2]]) line(g, [p(u - .03, v), p(u + .03, v + a * .05)], { w: Math.max(.8, .005 * s), color: '#2c2d1c', a: .5, seed: u * 90 | 0 });
  g.restore();
}
