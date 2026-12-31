// The four other places of the first chapter, each one illustrated picture that fills the frame from top to bottom and is walked along.
// Pictures and cut pieces: tools/sets/gen.py. All places below are in pixels of a picture 2000 wide, so that they can be read off it.
//   k     pixels to a metre where people walk, from the doors        f     the row where the back wall meets the floor
//   see   the rows that fill the frame, top and bottom               rows  how near and how far she walks
// X(q) is a column in metres, Z(r) the depth of a row of the floor.
// at    where the others are: { x, z, face } and, for somebody who sits, y: how high the seat is
import { piece } from './art.js';
const room = (id, { k, f, see, rows, ends, from = 79, to = 1921, ...o }, more) => { const X = q => (q - 79) / k, Z = r => (r - f) / (k * .28), walk = Z(rows[1]);
  // a piece in front of somebody lies exactly over itself in the picture. cut: only when somebody is behind it. row: where it meets the floor
  const over = (piece_, [x0, y0, x1, y1], row) => ({ id: piece_, cut: true, front: Z(row), box: [X(x0), (f - y0) / k, X(x1), (f - y1) / k], art(g, p) { const S = p(1, 0, 0)[0] - p(0, 0, 0)[0]; piece(g, piece_, ...p(0, f / k, 0), S, { on: true }); return true; }, draw() {} });
  const spot = (q, look, row, s = {}) => ({ x: X(q), z: Z(row || rows[1]), face: -1.5, look: [X(look[0]), (f - look[1]) / k, .1], ...s });
  return { id, art: id, sheet: id, paper: '#c2a27a', width: X(to), from: X(from), tall: [(f - see[0]) / k, (see[1] - f) / k], z: rows.map(Z), bounds: ends.map(X), ground: () => 0, wet: () => false, top: null, hang: [], things: [], zones: [], way: null, look: { ink: '#352d28', light: '#ece2cf', much: .6 }, shade: .36, ...o, ...more({ X, Z, spot, over, walk }) }; };

// Training room. The bed stands nearer than she walks, so she goes behind it to the door
export const training = room('training-room', { k: 250, f: 853, see: [109, 1016], rows: [936, 950], ends: [325, 1800] }, ({ X, Z, spot, over, walk }) => ({
  box: [X(1000), 1.59, Z(1016), walk], floorOf: 'boards', start: { x: X(850), z: walk, heading: 0 }, way: [X(335), 1.2, .5],
  air: { lamps: [600, 1000, 1400].map(q => ({ x: X(q), y: 2.7, z: 1, far: 3, hue: '#fffaee' })), dim: .8, rest: '#dfe6e6', dark: '#45494c', side: .24 },
  at: { pell: { x: X(1200), z: Z(935), lies: true }, board: { x: X(1245), z: Z(930), face: 2.6 }, out: { x: X(330), z: Z(930) } },
  zones: [['training-door', X(390), .3], ['bed', X(540), .3], ['hoist', X(740), .35], ['whiteboard', X(960), .3], ['lino', X(1130), .25], ['smocks', X(1265), .25], ['chairs', X(1410), .2], ['poster', X(1475), .15], ['wheelchair', X(1545), .2], ['cabinet', X(1670), .3], ['basin', X(1795), .2]],
  spots: { 'training-door': spot(385, [335, 600], 0, { face: -2.2 }), 'wall-switches': spot(330, [247, 627], 0, { face: -2.6 }), bed: spot(560, [480, 760], 0, { face: 1.9 }), hoist: spot(745, [790, 640], 0, { face: -1.1 }), whiteboard: spot(905, [980, 560]), lino: spot(1010, [1080, 930], 0, { face: .4 }), pell: spot(1060, [1200, 900], 0, { face: .3 }), 'index-card': spot(1070, [1200, 650], 0, { face: .1 }),
    smocks: spot(1265, [1265, 640]), poster: spot(1470, [1457, 550]), chairs: spot(1385, [1415, 750]), wheelchair: spot(1545, [1525, 780]), cabinet: spot(1660, [1650, 700]), basin: spot(1770, [1810, 740], 0, { face: -.7 }) },
  things: [over('bed', [120, 695, 685, 995], 985)] }));

// Tram nine, cut open lengthways. The one place where two seats face each other is by the driver's door: the child has the first pair, she the second. rows starts at the seats, so that she can be on one
export const tram = room('tram-nine', { k: 205, f: 800, see: [262, 940], rows: [818, 844], ends: [450, 1880], from: 112 }, ({ X, Z, spot, over, walk }) => { const seat = { x: X(688), z: Z(818), y: .39, face: Math.PI }, part = (d, y) => ({ x: seat.x + d, z: seat.z, face: Math.PI, look: [seat.x - .2, y, seat.z], part: true }); return {
  floorOf: 'boards', start: { ...seat, heading: Math.PI }, way: [X(1790), 1.2, 0], at: { seat, child: { x: X(512), z: Z(812), y: .38, face: 0 }, stand: { x: X(690), z: walk } },
  air: { lamps: [860, 1240, 1600].map(q => ({ x: X(q), y: 2.2, z: .3, far: 1.8, hue: '#fff4df' })), dim: .76, rest: '#cdcfe0', dark: '#2f343c', side: .28 },
  zones: [['child', X(560), .25], ['driver-door', X(470), .15], ['window', X(1120), .4], ['tram-door', X(1790), .3]],
  spots: { knee: part(-.03, .5), back: part(.03, 1.0), chest: part(.01, 1.1), hands: part(-.01, .7), window: spot(1120, [1120, 560]), 'driver-door': spot(480, [412, 600], 0, { face: -2.6 }), strap: spot(923, [923, 440]), 'tram-door': spot(1785, [1785, 620]) },
  things: [over('tram-pole-1', [575, 310, 630, 870], 858), over('tram-pole-2', [1405, 390, 1460, 870], 858)] }; });

// The Weighhouse, front of house. The way in is over the plate of the scale
export const lobby = room('weighhouse-lobby', { k: 223, f: 855, see: [180, 1016], rows: [940, 956], ends: [310, 1835] }, ({ X, Z, spot, walk }) => ({
  box: [X(1000), 1.54, Z(1016), walk], start: { x: X(330), z: walk, heading: 0 }, way: [X(1800), 1.2, .5], look: { ink: '#33291f', light: '#f0d9b4', much: .6 },
  air: { lamps: [...[587, 1167, 1445].map(q => ({ x: X(q), y: 2.3, z: .4, far: 1.7, hue: '#ffedc8' })), { x: X(230), y: 1.6, z: .3, far: 1.5, hue: '#e6edf4', k: .7 }], dim: .68, rest: '#cdbfae', dark: '#2b1f16', side: .34 },
  zones: [['street-door', X(300), .3], ['scale', X(700), .8], ['box-office', X(850), .3], ['notice', X(1165), .35], ['bar', X(1420), .4], ['rope', X(1575), .25]],
  spots: { 'street-door': spot(320, [230, 650], 0, { face: -2.5 }), scale: spot(610, [540, 640], 0, { face: -2 }), 'box-office': spot(800, [790, 610]), notice: spot(1165, [1165, 570]), bar: spot(1420, [1420, 700]), rope: spot(1575, [1575, 800]), 'pass-door': spot(1790, [1815, 690], 0, { face: -.6 }) } }));

// The stage, from the seats. She dances on the boards that are drawn: they stay (fade), her shadow is nearly black, and she is in the light clothes. The left drapes are stage right; Pell's desk is stage left
export const stage = room('weighhouse-stage', { k: 165, f: 828, see: [195, 1016], rows: [893, 946], ends: [330, 1640] }, ({ X, Z, spot, over, walk }) => ({
  box: [X(1000), 1.34, Z(1016), walk], floorOf: 'boards', dress: 'rehearsal', fade: .3, shade: .6, look: { ink: '#2a211b', light: '#f6dcb4', much: .6 }, start: { x: X(1500), z: walk, heading: Math.PI }, way: [X(440), .1, Z(970)], bout: { x: X(640), z: walk, step: .58 },
  air: { lamps: [{ x: X(1177), y: 2.6, z: .8, far: 2.5, hue: '#fff0d4', k: 1.2 }, { x: X(1770), y: .95, z: 1.8, far: .9, hue: '#fff2d8', k: .5 }], dim: .56, rest: '#aea4a6', dark: '#120c0a', side: .42, lift: .25 }, /* the one working light, and the lamp on Pell's desk */
  cross: { x: X(440), z: Z(976) }, at: { pell: { x: X(1858), z: Z(925), face: 2.6 }, ambrose: { x: X(1180), z: Z(932), face: 2.9 }, desk: { x: X(1610), z: Z(934), face: 2.9 }, off: { x: X(1760), z: Z(905) }, wing: { x: X(370), z: Z(893) } },
  zones: [['stage-right-wing', X(385), .3], ['tape-cross', X(500), .3], ['radiator', X(700), .3], ['stage', X(930), .7], ['work-light', X(1160), .2], ['bricked-door', X(1300), .3], ['prompt-desk', X(1610), .3]],
  spots: { 'bare-stage': spot(860, [860, 900], 0, { face: .6 }), ambrose: spot(1060, [1180, 660], 0, { face: 0 }), 'tape-cross-home': spot(385, [440, 976], 0, { face: 0 }), 'tape-cross-wing': spot(500, [440, 976], 0, { face: Math.PI }), 'tape-cross': spot(440, [440, 976], 0, { face: 1.4 }), 'stage-right-wing': spot(370, [900, 700], 893, { face: .25 }), radiator: spot(760, [760, 755]), 'work-light': spot(1165, [1180, 370], 0, { face: -1.2 }), 'bricked-door': spot(1290, [1260, 680]), 'prompt-desk': spot(1625, [1800, 760], 0, { face: 0 }) },
  things: [over('drape-left', [79, 109, 365, 935], 922), over('drape-right', [1640, 109, 1921, 935], 922), over('desk', [1675, 670, 1921, 992], 986)] }));
export const rooms = { 'training-room': training, 'tram-nine': tram, 'weighhouse-lobby': lobby, 'weighhouse-stage': stage };
