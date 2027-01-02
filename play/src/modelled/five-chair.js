// Odile's wheelchair in chapter five, as a thing with depth: a frame of steel tubes, a seat and a back of cloth slung between them, two pads for her arms, two large wheels with their tyres, a few spokes and a rim to push them by, two small wheels in front, and two plates for her feet.
// Here is what it is made of, as nets, drawn by the hand that drew the bed (five-bed.js). How it gets into a picture, and how hands hold it, is in five-wheels.js.
// Everything is in metres of the hall: x the way she looks, y up from the floor, z across, about the spot on the floor that it turns on.
import { net, round, wave, ways } from './five-bed.js';
import { add, lerp, unit } from './skeleton.js';

export const WHEEL = { x: -.05, y: .310, z: .300, R: .310 }, GRIP_AT = { from: [-.292, .967], to: [-.400, .972], z: .238, r: .0165 }, PAD = { y: .703, z: .262 }, PLATE = { x: [.385, .545], y: .098, z: [.030, .196] }; /* WHEEL: the middle of a large one. GRIP_AT: what is held of the two handles. PAD: the top of what her arms lie on. PLATE: where her feet are */
// a tube that is shut to a ring and stands upright along x: R how large, r how thick
function ring(L, [x, y, z], R, r, n, m, k = .0010) { const { P, N, A, T } = L, o = P.length / 3; for (let i = 0; i <= n; i++) { const t = i / n * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t), w = R + k * wave(t * .9549 * 2 / 6, 2) * Math.sin(t / 2); for (let j = 0; j < m; j++) { const a = j / m * 2 * Math.PI, u = Math.cos(a), v = Math.sin(a); P.push(x + c * (w + r * u), y + s * (w + r * u), z + r * v); N.push(c * u, s * u, v); A.push(t, a, 0); } } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = o + i * m + j, b = o + i * m + (j + 1) % m, c = a + m, d = b + m; T.push(a, c, b, b, c, d); } }
const disc = (L, [x, y, z], r, half, n = 14) => L.along([[-1], [1]].map(([s]) => ({ o: [x, y, z + s * half], a: [1, 0, 0], b: [0, 1, 0] })), Array.from({ length: n }, (_, j) => { const t = j / n * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t); return [c * r, s * r, c, s]; }), { k: 0 });
const soft = (pts, n = 3) => { let L = pts; for (let i = 0; i < n; i++) L = L.flatMap((p, j) => j ? j === L.length - 1 ? [add(add(p, L[j - 1], .25), p, -.25), p] : [add(add([0, 0, 0], L[j - 1], .25), p, .75), add(add([0, 0, 0], p, .75), L[j + 1], .25)] : [p]); return L; }; /* a way with its corners rounded off, as a tube is bent */

// of: numbers that the washes know things by (model.js): steel, rubber (glass: it is as black), and the cloth it is slung with (paper). Two parts that touch have two numbers, or there is no line between them
export function chair(OF) {
  const steel = OF.steel, rubber = OF.glass, cloth = OF.paper, L = [], f = net(), tube = (pts, r = .0112, n = 10) => f.tube(pts, r, n, { k: .0014 });
  for (const g of [1, -1]) { const at = (x, y, z = .238) => [x, y, g * z];
    tube(soft([at(-.215, .205), at(-.215, .46), at(-.221, .70), at(-.236, .962), at(-.300, .968)])); /* up the back, and over into the handle */
    tube(soft([at(-.215, .462), at(.10, .462), at(.262, .462), at(.330, .400, .225), at(.398, .190, .205), at(.420, .112, .200)])); /* along the seat, and down to her feet */
    tube(ways(at(-.215, .215), at(.345, .215), 4)); tube(ways(at(.262, .455), at(.285, .222), 3)); tube(ways(at(WHEEL.x, .220), at(WHEEL.x, .456), 3)); disc(f, at(WHEEL.x, WHEEL.y, .262), .0140, .024); /* what the axle sits in */
    tube(soft([at(-.222, .600, .242), at(-.190, .676, .262), at(.120, .676, .262), at(.212, .676, .262), at(.214, .470, .240)]), .0095); /* and under her arm */
    tube(ways(at(.345, .165, .2465), at(.345, .262, .2465), 2), .0150, 12); for (const e of [-.027, .027]) tube(ways(at(.345, .178, .2465 + e), at(.362, .090, .2465 + e), 2), .0062, 6); tube(ways(at(.345, .180, .2165), at(.345, .180, .2765), 2), .0068, 6); /* the fork of a small wheel */ }
  for (const g of [1, -1]) tube(ways([.010 + g * .016, .225, -.226 * g], [.010 + g * .016, .452, .226 * g], 6), .0100, 8); /* crossed under the seat: there it folds */
  L.push(f.done('frame', 'chair', steel, 9));
  const small = net(), hubs = net(); for (const g of [1, -1]) { ring(small, [.362, .090, g * .2465], .0725, .0175, 26, 9); disc(hubs, [.362, .090, g * .2465], .0560, .0080, 18); } L.push(small.done('small', 'chair', rubber, 13), hubs.done('hubs', 'chair', steel, 8));
  // the cloth: hung between the tubes, so that it gives in the middle, and sewn round them at both sides. c: how far across it a place is, for the seams
  const slung = (way, half, sag, part, name) => { const s = net(), n = 12, line = [], thick = t => lerp(.0050, .0158, Math.max(0, (Math.abs(t) - .86) / .14) ** .6); for (const g of [1, -1]) for (let i = 0; i <= n; i++) { const t = g * (i / n * 2 - 1); line.push([g * thick(t) - sag * (1 - t * t), t * half, g, -g * 2 * sag * t / half, t]); } s.along(way, line, { k: .0030 }); L.push(s.done(name, 'chair', cloth, part)); };
  slung(ways([-.205, .466, 0], [.238, .466, 0], 10).map(o => ({ o, a: [0, 1, 0], b: [0, 0, 1] })), .247, .020, 11, 'seat');
  slung(ways([-.216, .505, 0], [-.233, .928, 0], 12).map(([x, y]) => ({ o: [x, y, 0], a: unit([1, .04, 0]), b: [0, 0, 1] })), .2500, .026, 12, 'back');
  const pads = net(); for (const g of [1, -1]) pads.along(ways([-.168, .690, g * PAD.z], [.186, .690, g * PAD.z], 8).map((o, i) => ({ o, a: [0, 1, 0], b: [0, 0, 1], s: i % 8 ? 1 : .90 })), round(.0125, .0260, .0090), { k: .0018 }); L.push(pads.done('pads', 'chair', rubber, 10));
  const plates = net(); for (const g of [1, -1]) { const z = g * (PLATE.z[0] + PLATE.z[1]) / 2, h = (PLATE.z[1] - PLATE.z[0]) / 2; plates.along(ways([PLATE.x[0], PLATE.y - .009, z], [PLATE.x[1], PLATE.y - .003, z], 4).map(o => ({ o, a: [0, 1, 0], b: [0, 0, 1] })), round(.0060, h, .0055), { k: .0016 }); } L.push(plates.done('plates', 'chair', rubber, 10));
  // the two handles, which whoever pushes has in the picture of them
  const grips = net(); for (const g of [1, -1]) { const { from: [x0, y0], to: [x1, y1], z, r } = GRIP_AT; grips.along(ways([x0, y0, g * z], [x1, y1, g * z], 8).map((o, i) => ({ o, a: [0, 1, 0], b: [0, 0, 1], s: i === 0 ? 1.10 : i === 8 ? .80 : i === 7 ? 1.12 : 1 })), Array.from({ length: 12 }, (_, j) => { const t = j / 12 * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t); return [c * r, s * r, c, s]; }), { k: .0008 }); } L.push(grips.done('grips', 'grips', rubber, 10));
  // and a large wheel, about its own axle, the side with the rim to push it by turned to +z. They turn, each by itself
  for (const [when, g] of [['wheelA', 1], ['wheelB', -1]]) { const tyre = net(), rim = net(), push = net(); ring(tyre, [0, 0, 0], WHEEL.R - .0145, .0145, 60, 9); ring(rim, [0, 0, 0], .2745, .0085, 56, 8); disc(rim, [0, 0, g * .004], .0210, .0240, 16);
    for (let i = 0; i < 12; i++) { const t = i / 12 * 2 * Math.PI, e = i % 2 ? 1 : -1, b = t + e * .16; rim.tube([[Math.cos(b) * .018, Math.sin(b) * .018, e * .018], [Math.cos(t) * .272, Math.sin(t) * .272, 0]], .0021, 5, { k: 0, ends: false }); }
    ring(push, [0, 0, g * .0350], .2470, .0085, 52, 8); for (let i = 0; i < 4; i++) { const t = (i + .5) / 4 * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t); push.tube([[c * .247, s * .247, g * .035], [c * .272, s * .272, g * .004]], .0042, 6, { k: 0 }); } L.push(tyre.done(when + 'Tyre', when, rubber, 13), rim.done(when + 'Rim', when, steel, 8), push.done(when + 'Push', when, steel, 12)); }
  return L; }
