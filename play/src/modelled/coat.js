// Berit's coat when it is off her: over her forearm, and folded on the stones behind the belt, with the boots of both of them beside it. chapter3-coat.js says what she does with it and when. Two shapes (shape.js): one hangs, one lies; and for the last of the way down the one that hangs is gathered up between her arm and the ground, until it is as low as the one that lies.
//   over(w, b)               what goes into the picture of her while she has it: how it is, from how her arm is
//   lying(M, w, front, g)     the coat and the boots by themselves. In the school hall she has no coat on from the first picture (chapter4.js), and it lies on the bench until she goes for it
import { add, sub, mul, unit, cross } from './skeleton.js';
import { OVER } from './shape.js';
import { BIG } from './model.js';
import { coatLies, seenAt } from '../chapter3-coat.js';

const Y = [0, 1, 0], big = (L, U, F, o, k = 1) => ({ L: mul(L, BIG), U: mul(U, BIG * k), F: mul(F, BIG), o });
export function over(w, b) {
  const C = w.coat3; if (!C?.held || b !== w.b) return null; const s = Math.cos(b.heading) >= 0 ? 'r' : 'l', ground = seenAt(w, C.x)[1] - (b.gy || 0);
  return { draped: (R, k) => { const e = R.elbow[s], p = R.wrist[s], way = unit(sub(p, e)), flat = unit([way[0], way[1] * .6, way[2]]), L = s === 'r' ? flat : mul(flat, -1), F = unit(cross(L, Y)), U = cross(F, L), o = add(e, way, .165), room = Math.max(.09, o[1] - ground / k), g = Math.min(1, room / .43); // g: how much of its length there is room for
    return big(L, U, F, add(o, U, -OVER * g), g); } };
}

const kept = {}, there = (x, z, y = 0) => ({ x, y, z });
const onBench = w => w.set.id === 'school-hall' && w.shown?.coatOff && !w.coat3?.held ? { x: 5.21, y: .43, z: .30, turn: 1, coat: 1 } : null; // between Bruno and where Piet sits down
export function lying(M, w, front, g) {
  const A = coatLies(w) || onBench(w); if (!A) return; const V = w.at(A.z), S = w.shown, by = A.y ? there(A.x, A.z) : there(A.x - .4 * A.turn, w.b.z), turned = a => { const c = Math.cos(a), s = Math.sin(a); return [[c, 0, s], Y, [-s, 0, c]]; }; // by: the light of the place where she stood
  const put = (g, id, x, r, under, draw) => { const X = V.x(x), y = V.y(A.y || 0, A.z), key = [w.set.id, x.toFixed(3), S.lightsOut ? 1 : 0, V.S.toFixed(2), w.d].join(), e = Math.min(3, w.d * 1.6), K = kept[id] ||= { c: document.createElement('canvas') }; r *= V.S;
    if (K.key !== key) { const q = K.c.getContext('2d'); K.c.width = K.c.height = Math.ceil(2 * r * e); q.setTransform(e, 0, 0, e, (r - X) * e, (r - y) * e); q.save(); q.fillStyle = '#0b0a0c'; for (const [u, v, a, b, o] of under) { q.globalAlpha = o; q.beginPath(); q.ellipse(X + u * V.S, y + v * V.S, a * V.S, b * V.S, 0, 0, 7); q.fill(); } q.restore(); K.X = X; draw(q); K.key = key; } g.drawImage(K.c, X - r, y - r, 2 * r, 2 * r); };
  front.push([A.z, () => { if (!M.people.berit.R || A.boots && !M.people.noor.R) return;
    if (A.boots) for (const n of ['noor', 'berit']) put(g, n, A.boots[n], .34, [[.02, .010, .13, .030, .30]], q => { for (const [part, dx, a] of [['lShoe', .055, .5], ['rShoe', -.055, .32]]) { const x = A.boots[n] + dx, [L, U, F] = turned((A.turn > 0 ? -1 : 1) * a); M.alone(w, V, M.people[n], part, { L, U, F, o: [0, .016, 0] }, there(x, A.z), by)(q); } });
    if (A.coat) put(g, 'coat', A.x, .40, [[.01, .012, .235, .042, .34]], q => { const [L, U, F] = turned(.16 * A.turn); M.alone(w, V, M.people.berit, 'laid', big(L, U, F, [0, 0, 0]), there(A.x, A.z, A.y), by)(q); }); }]);
}
