// Chapter three out of doors: the way to the crane, and some of the way home. Two of the developer's pictures, 1766 by 876 (play/art/chapter3/dock-road.jpg and long-quay.jpg).
//   dock-road     from the gate hut along the stacks. She goes to the right
//   long-quay     past the ship at the next berth to the crane's near leg. To the right on the way in; at eleven, when the lamp is out (shown.lightsOut), she comes into it at the right and goes to the left
// They are in SETS3, so chapter3.js looks after her coat and her size in them; nobody else is there.
//
// WHERE THE NUMBERS CAME FROM: read off the pictures.
// THE ROAD. The hut is 227 pixels high where it meets the ground (row 652), 2.5 m, so 90 to the metre there; the size grows evenly down the picture from nothing at row 425. She walks on the wet road just out from the kerb, row 692, 105 to the metre: in front of the hut, and of the lamp on the pavement (row 650).
// THE QUAY. The ladder's rungs are 47 pixels apart, 30 cm, so 157 to the metre at row 770, and nothing at row 435: 120 on row 690, where she walks. That is in front of the back leg (row 632) and behind the front leg and its ladder (row 780), which are laid over her again.
import { SETS3 } from './chapter3-sets.js';
import { WIDE, HIGH, street, lie, pixels, before, rainAt, waits } from './walks.js';

export const dockRoad = street('dock-road', { k: 105, f: 672, horizon: 425, ref: 692, ends: [405, 1735], scale: .125 }, ({ X, spot, walk }) => ({
  start: { x: X(420), z: walk, heading: 0 }, way: [X(1700), 1.2, walk], look: { ink: '#1b1f27', light: '#d8c8a4', much: .6 },
  air: { lamps: [{ x: 5.2, y: 4.6, z: 4.9, far: 3.8, hue: '#ffedca' }, { x: 10.9, y: 4.6, z: 2, far: 3.6, hue: '#ffedca' }, { x: 4.4, y: 1.5, z: -.7, far: 1.3, hue: '#ffefcc', k: .7 }], dim: .5, rest: '#93a2c0', dark: '#0d1118', side: .44, wet: .8 }, /* two lamp posts, and the hut's window */
  zones: [['road', X(1150), .5]],
  spots: { 'gate-hut': spot(530, [500, 520]), stacks: spot(850, [810, 520]), cranes: spot(1470, [1660, 300], { face: -.6 }), 'road-end': spot(1700, [1760, 560], { face: 0 }) } }));

export const longQuay = street('long-quay', { k: 120, f: 600, horizon: 435, ref: 690, ends: [60, 1720], scale: .14 }, ({ X, Z, spot, walk }) => ({
  start: { x: X(80), z: walk, heading: 0 }, way: [X(1690), 1.2, walk], home: { x: X(1690), heading: Math.PI }, leg: Z(780), look: { ink: '#191d25', light: '#e6d4ac', much: .6 },
  air: { lamps: [{ x: X(1000), y: 5, z: 1.5, far: 4, hue: '#ffeecc' }, { x: X(560), y: 4.6, z: -1.5, far: 3, hue: '#ffeac4', k: .6 }], dim: .5, rest: '#93a2c0', dark: '#0e1219', side: .42, wet: .22 }, /* the crane's lamp on the stone, and the ship's */
  airOut: { lamps: [{ x: X(560), y: 4.6, z: -1.5, far: 3.4, hue: '#ffeac4' }], dim: .62, rest: '#a3b0cc', dark: '#0b0f15', side: .4, wet: .22 },
  zones: [['coil', X(1090), .5]],
  spots: { ship: spot(770, [770, 290]), 'far-bank': spot(1040, [1020, 410]), 'red-ladder': spot(1390, [1560, 300], { face: -.7 }), 'under-crane': spot(1690, [1760, 520], { face: 0 }), halfway: spot(900, [820, 520], { face: Math.PI, go: -1 }) } }));
Object.assign(SETS3, { 'dock-road': dockRoad, 'long-quay': longQuay });

const fromCrane = { c03_stage: 'end', c03_objects: 2, saw_eggcup: true, c03_saw_envelope: true, sure_mooring_noor: .9, envelope: 'taken', mooring_noor: 'remake' };
export const fromWalks = (alone, world) => ({ 'dock-road': ['dock_road', 'blank', alone], 'long-quay': ['long_quay', 'dock-road', alone], 'quay-home': ['quay_home', 'crane-quay', { ...alone, ...fromCrane }, () => { Object.assign(world().shown ||= {}, { visit2: 1, helmetOff: 1, lightsOut: 1 }); }] });
export const before3walks = (l, w) => l.tags.by ? waits(l, w) : null;

// the crane's near leg and its ladder, in outline: the leg, the ladder's far rail, and the ends of its rungs between them
const LEG = [[[1432, 0], [1500, 0], [1552, 0], [1567, 395], [1575, 700], [1580, 735], [1597, 726], [1612, 757], [1639, 765], [1639, 782], [1502, 785], [1450, 744], [1452, 738], [1470, 738], [1482, 696], [1480, 688], [1470, 560], [1456, 330]], [[1577, 370], [1586, 370], [1591, 560], [1597, 742], [1588, 742], [1582, 560]], ...[424.5, 471, 518.5, 565.5, 612.5, 659.5, 706.5].map(r => [[1560, r - 4], [1588, r - 4], [1588, r + 4], [1560, r + 4]])];

// at eleven the lamp under the crane is out: the end of the quay by the crane is dark, and she walks out of that to where the ship's lights are
function dark(w, g, V) { const [P, u] = pixels(w, V), [x0, y] = P(880, 0), [x1] = P(1560, 0), G = g.createLinearGradient(x0, 0, x1, 0); G.addColorStop(0, '#ffffff'); G.addColorStop(1, '#6f7993'); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = G; g.fillRect(x0, y, (WIDE - 880) * u + 4, HIGH * u + 4); g.restore(); }

export function joinWalks(W) { // from chapter3.js, when chapter three is open
  const over = (name, f) => { const was = W[name]; W[name] = function (...a) { return f.call(this, (...b) => was.apply(this, b), ...a); }; }, here = w => w.set === dockRoad || w.set === longQuay;
  over('size', function (was) { if (here(this)) lie(this.set.id, this.set.k, this.set.f); was(); });
  over('enter_', function (was, id) { was(id); if (id !== 'long-quay' || !this.shown?.lightsOut) return; const H = longQuay.home; this.b.place(H.x, this.b.z, H.heading); this.b.face = H.heading; this.cam = this.camAt(); });
  over('peopleAt', function (was, front, g, V, B) { was(front, g, V, B); if (!here(this)) return; if (this.set === longQuay) { before(this, front, g, V, longQuay.leg, LEG); if (this.shown?.lightsOut) front.push([70, () => dark(this, g, V)]); } rainAt(this, front, g, V, this.set.f + 20); });
}
