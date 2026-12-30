// The places of chapter two, each one picture walked along, as in rooms.js. Every place is given in pixels of its picture, 2000 by 1125, or any larger size of the same shape.
// The pictures are play/art/chapter2/<name>.jpg (or .png, .webp), and build.mjs takes whatever is there. TO CHANGE A PICTURE: give the new one the same name, take the old one away, and move the numbers here if things are elsewhere in it.
//   vold-studio, vold-store, tram-terminus        the three places: the developer's pictures
//   tram-shut, tram-open                          one tram from the side, its nose to the left, 9.2 m long by its doors, cut out by tools/trams.py: the developer's pictures. The one at the right-hand stop is the same one turned round
//   thirteen-shirts-a, -b   letter-a, -b, -open   shoal-poster      the things looked at closely; the game letters them  the developer's (tools/pictures2.py)
// Where the numbers came from: read off the pictures. f is the foot of the back wall. k is from the doors: in the studio a door and its frame are 373 pixels at the wall, 2.1 m, so 178 to the metre there; the floor's two
// edges widen by 1.58 from the wall to the front, and where people walk (row 950) that makes 250, which is also the training room's number, whose walls stand in the same places. The store has the same walls.
// In the square the shelter is 222 pixels at row 832, 2.4 m, so 92 to the metre there, and a house door 103 pixels at row 750, so 49: the size grows evenly down the picture from nothing at row 656, and at row 905 is 126.
import { ART, ok, sheet } from './art.js';
import { letter } from './draw.js';

const make = (id, { k, f, see = [111, 1013], rows, ends, deep = 1.58, ref, ...o }, more) => {
  const X = q => (q - 79) / k, Z = r => (r - f) / (k * .28), Y = r => (f - r) / k, walk = Z(ref);
  const spot = (q, [a, b], s = {}) => ({ x: X(q), z: walk, face: -1.5, look: [X(a), Y(b), .1], ...s });
  return { id, art: id, k, f, wide: 2000, paper: '#c2a27a', width: X(1921), from: 0, tall: [(f - see[0]) / k, (see[1] - f) / k], box: [X(1000), deep, Z(see[1]), walk], z: rows.map(Z), bounds: ends.map(X), ground: () => 0, wet: () => false, top: null, hang: [], things: [], zones: [], way: null,
    fade: .3, look: { ink: '#352d28', light: '#ece2cf', much: .6 }, shade: .36, back(g, p) { sheet(g, id + '-ground', p, p(1, 0, 0)[0] - p(0, 0, 0)[0]); }, ...o, ...more({ X, Z, Y, spot, walk }) };
};
export const fit = S => { const A = S?.wide && ART[S.id + '-ground']; if (A?.ready && A.x0 == null) Object.assign(A, { px: A.img.width / S.wide * S.k, x0: -79 / S.k, top: S.f / S.k }); }; /* where the picture lies: from its size and the numbers below */

// glass: the mirror's four panels are one rectangle. Whoever is in the room is drawn a second time in it (chapter2.js)
export const studio = make('vold-studio', { k: 250, f: 853, rows: [930, 968], ends: [285, 1575], ref: 950 }, ({ X, Y, Z, spot, walk }) => ({
  floorOf: 'boards', start: { x: X(470), z: walk, heading: 0 }, way: [X(1000), 1.4, 0], glass: [X(653), X(1347), Y(853), Y(393)],
  air: { lamps: [612, 1000, 1387].map(q => ({ x: X(q), y: 2.7, z: 1, far: 3, hue: '#fffaf0' })), dim: .8, rest: '#cfd0d6', dark: '#46362a', side: .24 },
  at: { casimir: { x: X(1080), z: Z(935), face: Math.PI - .5 }, door: { x: X(500), z: Z(900) }, phone: { x: X(1650), y: Y(905), z: .1 }, hook: { x: X(627), y: Y(575) } },
  zones: [['window', X(330), .25], ['mirror', X(1000), .9], ['roller', X(1290), .2], ['telephone', X(1550), .2]],
  spots: { window: spot(330, [265, 500], { face: -2.6 }), 'studio-door': spot(520, [520, 640]), mirror: spot(800, [900, 560]), roller: spot(1290, [1285, 850]), 'store-door': spot(1465, [1445, 640], { face: -1.4 }) } }));

// The same glass from behind, with its sill above the floor. pane: what is seen through it; there: where he stands in it, in the picture, and his size beside somebody's in this room (the floor in the window is at rows 660 to 718)
export const storeRoom = make('vold-store', { k: 250, f: 853, rows: [935, 968], ends: [330, 1665], ref: 955 }, ({ X, Y, spot, walk }) => ({
  at: {}, floorOf: 'boards', start: { x: X(1610), z: walk, heading: Math.PI }, way: [X(545), .8, 0], look: { ink: '#2d2826', light: '#d9cdb6', much: .7 }, pane: [X(537), X(1127), Y(717), Y(462)], there: { x: X(965), y: Y(706), k: .45 },
  air: { lamps: [{ x: X(832), y: 1.4, z: -.4, far: 2, hue: '#fff6df' }], dim: .64, rest: '#d2bfa2', dark: '#2a1d14', side: .36 }, /* all the light there is comes through the glass */
  zones: [['costumes', X(350), .3], ['glass', X(900), .5]],
  spots: { 'thirteen-shirts': spot(545, [545, 700]), glass: spot(1225, [840, 590], { face: Math.PI + .5 }) /* where she watches from, a step to the side of what is seen in it */, 'shoal-poster': spot(1262, [1262, 580]), letter: spot(1500, [1516, 630]), awards: spot(1640, [1780, 880], { face: .3 }), 'store-door': spot(1660, [1695, 640], { face: -.7 }) } }));

// Left is the stop they all end at; right is the other one, and its post is drawn by the game. The trams are separate, on the rails at row 875. size: how large somebody is at a depth, beside where she walks. lanes: the crowd's, back to front
const HORIZON = 656;
export const square = make('tram-terminus', { k: 126, f: 750, rows: [822, 1000], ends: [-140, 2140], ref: 905 }, ({ X, Y, Z, spot, walk }) => {
  const size = z => (750 + z * 126 * .28 - HORIZON) / (905 - HORIZON), at = (q, r) => X(1000) + (q - 1000) / 126 / size(Z(r)); /* the place on the floor that is seen at a pixel */
  return { size, at_: at, floorOf: 'stone', start: { x: X(560), z: Z(960), heading: 0 }, way: [X(1700), 1.4, 1], look: { ink: '#23262b', light: '#c9ccd4', much: .6 }, shade: .5, rail: 875, lanes: [892, 908, 925, 942, 960, 978, 997].map(Z),
    edge_: z => 860 / 126 / size(z), middle: X(1000), at: { casimir: { x: X(700), z: Z(890), face: 0 }, bench: { x: at(322, 830), z: Z(830), y: .47 }, sits: { x: at(388, 830), z: Z(830), y: .47 }, post: [1700, 846] }, over: X(1440), home: X(760), tram: { left: 740, right: 1470 }, dance: { x: X(720), z: Z(935) },
    air: { lamps: [...[162, 800, 1442].map(q => ({ x: at(q, 752), y: 3.9, z: 0, far: 4.2, hue: '#ffecca' })), { x: at(357, 830), y: 2, z: Z(822), far: 1.9, hue: '#fff0d0' }, /* the shelter's */
      ...['left', 'right'].map(n => w => { const t = w.trams?.[n], L = n === 'left', x = X((L ? 740 : 1470) + (t?.x || 0)) + (L ? -4 : 4); return t && Math.abs(t.x) < 1400 ? { x, y: 1.6, z: Z(875), far: 1.8, hue: '#fff3da', k: .8 } : null; })], /* and a tram's windows, where there is one */
      dim: .64, rest: '#b2bed8', dark: '#10141c', side: .42, wet: .8 },
    zones: [['window', X(1170), 1.2]],
    spots: { 'square-edge': spot(1500, [1700, 700], { face: 0 }), square: spot(900, [1000, 900], { face: .5 }) } }; });

export const SETS2 = { 'vold-studio': studio, 'vold-store': storeRoom, 'tram-terminus': square };

// ---- looked at closely: the picture, and what is written on it. 340 by 190, and the poster taller. The pictures are the developer's (tools/pictures2.py) ----
const pic = (g, id, x = 0, w = 340, h = 190) => { if (ok(id)) { g.imageSmoothingQuality = 'high'; g.drawImage(ART[id].img, x, 0, w, h); } }, ink = { color: '#2b231d', font: 'IM Fell DW Pica', tilt: 0, align: 'center' }, hand = { ...ink, font: 'La Belle Aurore' };
export const CARDS2 = {
  'thirteen-shirts'(g, b) { pic(g, b ? 'thirteen-shirts-b' : 'thirteen-shirts-a'); },
  letter(g, b, s) {
    pic(g, s.open ? 'letter-open' : b ? 'letter-b' : 'letter-a'); /* once it is open there is no shut back to turn to */
    if (!s.open) { if (!b) letter(g, 'Berit Lome', 170, 101, 31, { ...hand, tilt: -.02 }); return; }
    g.save(); g.translate(97.7, 26.4); g.rotate(-.13); /* the sheet lies crooked: from its top left corner, along its own edge. One thought to each third, between the folds */
    for (const [t, y] of [['Dear Miss Lome,', 32], ['I did not see you', 74], ['dance last night.', 91], ['I would still', 127], ['like to.', 144]]) letter(g, t, 11, y, 13, { ...hand, align: 'left' });
    g.restore(); },
  'shoal-poster'(g) { pic(g, 'shoal-poster', 60, 220, 330); letter(g, 'SHOAL', 170, 296, 34, { ...ink, color: '#1d3033' }); letter(g, 'Casimir Vold', 170, 313, 14, { ...ink, color: '#1d3033' }); }, /* on the pale band under the dancers */
};
Object.assign(CARDS2['thirteen-shirts'], { fine: 3 }); Object.assign(CARDS2.letter, { fine: 3 }); Object.assign(CARDS2['shoal-poster'], { fine: 3, tall: 330 }); /* how many dots to a unit, and how tall: book.js */
