// The two places of chapter four, each one picture walked along, as in chapter3-sets.js. Every place is given in pixels of its picture: the classroom is 2000 by 1125, the hall 2000 by 750.
//   piet-classroom, school-hall                 the two places: the developer's pictures (play/art/chapter4/*.jpg, as they were made). The paper margin and the ruled frame are still on them and are not shown: see and cols say what is
//   piet-plank, piet-plank-floor, piet-brick    the plank on its brick, which tips: cut out of the classroom by tools/pictures4.py
//   late-chalk                                  Piet's two pairs of feet, small, on the blackboard of the classroom: the chalk of the close picture without its board
//   late-drawing-a, chalk-egg-cup-a, -b, fast-clock-a, show-report-a     the things looked at closely, 680 by 380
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
import { letter, clamp, shape, line } from './draw.js';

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
    marked: { x: at(1420, 900), z: Z(900), face: -1.35 }, /* in front of the desk, to put his pattern on it */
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
    far: { x: 9.9, z: 1.5, face: Math.PI - .3 }, bars: { x: 10.9, z: 1.7, face: Math.PI - .3 },
    ...Object.fromEntries([450, 1182, 1552].flatMap((q, i) => [['door' + i, { x: at(q, 573), z: Z(573), face: -1.5 }], ['in' + i, { x: at(q, 549) , z: -.55, face: -1.5 }]])),
  },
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
export const CARDS4 = {
  'late-drawing'(g) { pic(g, 'late-drawing-a'); numbers(g, 35.6, 17.6, 269); },
  'chalk-egg-cup'(g, back) { pic(g, back ? 'chalk-egg-cup-b' : 'chalk-egg-cup-a'); }, /* with its chalk in it, and tipped over to see the chip */
  'fast-clock'(g) { pic(g, 'fast-clock-a'); },
  'show-report'(g) { /* lettered here because the picture has no writing. The place under the wait is left as it is: something was rubbed out there */
    pic(g, 'show-report-a');
    letter(g, 'Eighth pair set, good.', 93, 71, 17, { ...pencil, tilt: -.015 });
    letter(g, 'Wait: 4:10.', 93, 132, 17, { ...pencil, tilt: -.01 });
  },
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

// ---- the desk, over whoever stands behind it, and Bruno's pattern once he has put it there ----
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
