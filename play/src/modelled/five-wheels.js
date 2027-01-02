// Odile's wheelchair (five-chair.js) in a picture, and the hands of whoever pushes it.
// She sits in it, so it is what she has with her: the two are drawn in one picture, and each of the large wheels turns as far as it has rolled. Its handles are for whoever has hold of them: a hand that closes on a handle has to be in one picture with it (five-rolls.js), so while Oskar pushes they are in the picture of him, put where the rest of the chair is seen.
import { GRIP_AT, WHEEL } from './five-chair.js';
import { GRIP, corners, short, there } from './five-rolls.js';
import { reach } from './four.js';
import { add, cross, flat, lerp, mixv, mul, step, sub, unit } from './skeleton.js';

const UP = [0, 1, 0], ways = C => { const c = Math.cos(C.turn), s = Math.sin(C.turn); return [[c, 0, s], UP, [-s, 0, c]]; }, at = (C, [x, y, z]) => { const [L, , F] = ways(C); return [C.x + L[0] * x + F[0] * z, y, C.z + L[2] * x + F[2] * z]; }; /* ways: the way it looks, up, and across it to its right. at: a place on it, in the hall */
const MID = mixv([...GRIP_AT.from, 0], [...GRIP_AT.to, 0], .5), BOX = corners(-.32, .58, 0, .99, .29), ROUND = corners(-.315, .315, -.315, .315, .05), ENDS = corners(-.07, .07, -.03, .04, .27);

// who pushes it, and how much their hands hold
export function pusher(w) { const C = w.chair5, b = C && w.people?.Oskar && !w.people.Oskar.gone ? w.people.Oskar.b : null, k = b ? Math.min(b.handW?.l || 0, b.handW?.r || 0) : 0; if (!(k > .02)) return null; const [x, , z] = at(C, MID); return Math.hypot(x - b.x, z - b.z) < .8 ? { b, k } : null; }

// Whoever is as far back as the wall is drawn in the opening they are beside (chapter5.js). On his way round with the chair he is beside none for a third of a second, and was not to be seen at all
export const passing = (w, b) => b.z > -.06 && pusher(w)?.b === b && !(Math.abs(b.x - w.set.at.inLift.x) < .7);

// all of it in the picture of her who sits in it. k: how large she is beside Berit, by whose measure everything is drawn (people.js). When it turns on the spot one wheel goes forward and the other back
export function wheeled(w, b) { const C = w.chair5, held = pusher(w), frame = (p, box, roll = 0) => (R, k) => { const [L, U, F] = ways(C), c = Math.cos(roll), s = Math.sin(roll), q = at(C, p); return { o: [(q[0] - b.x) / k, (q[1] - (b.gy || 0)) / k, (q[2] - b.z) / k], L: mul(add(mul(L, c), U, -s), 1 / k), U: mul(add(mul(U, c), L, s), 1 / k), F: mul(F, 1 / k), box }; }, rolled = g => (C.roll || 0) - g * WHEEL.z * C.turn / WHEEL.R;
  return { chair: frame([0, 0, 0], BOX), wheelA: frame([WHEEL.x, WHEEL.y, WHEEL.z], ROUND, rolled(1)), wheelB: frame([WHEEL.x, WHEEL.y, -WHEEL.z], ROUND, rolled(-1)), ...(!held && { grips: frame([0, 0, 0], corners(-.42, -.28, .93, 1, .27)) }) }; }
// where it stands on the floor, for the dark under it
export const stands = (w, b, k) => [-1, 1].flatMap(g => [[WHEEL.x, 0, g * WHEEL.z], [.362, 0, g * .2465]]).flatMap(p => { const q = at(w.chair5, p); return [(q[0] - b.x) / k, -(b.gy || 0) / k, (q[2] - b.z) / k]; });

// Hands closed on the two handles, from outside and from above, with the heel of the hand behind. A handle points straight at whoever pushes, so it lies aslant in the hand.
// The chair is seen from straight in front of where it stands, as everybody is, and the hall is not: whoever walks behind it was seen half a pace to one side of it, with one arm round her. So he is drawn where the spot he walks on is seen from there, straight behind her (aside), and as much nearer as his arms have to be bent. If the chapter has him to one side of her (in the lift, by .4, for the flat figure), that is left out (off).
// What is given back is that, and what he has in his hands, and his fingers; q, the body, is changed
export function onHandles(w, b, q, fing) {
  const H = pusher(w); if (H?.b !== b) return null; const { k } = H, C = w.chair5, O = w.people.Odile.b, m = b.scale || 1, seen = there(w, b, O), put = p => seen(at(C, p)), [go, , right] = ways(C), off = (b.x - C.x) * right[0] + (b.z - C.z) * right[2], aside = (seen([b.x - right[0] * off, 0, b.z - right[2] * off])[0] - b.x) * k, x0 = b.x + aside; for (let i = 0; i < q.length; i += 3) q[i] += aside * 1000;
  const G = [['l', -1], ['r', 1]].map(([c, g]) => { const out = mul(right, g), palm = unit(add(mul(out, -.80), UP, -.60)), d = unit(flat(add(mul(go, .74), UP, -.66), palm)); return { c, out, d, thumb: mul(cross(d, palm), g), T: add(add(mul(put([MID[0], MID[1], g * GRIP_AT.z]), 1000), d, -78 * m), palm, -32 * m) }; }), near = short(w, q, G, go) * k; if (near > 0) for (let i = 0; i < q.length; i += 3) { q[i] += go[0] * near; q[i + 2] += go[2] * near; }
  for (const { c, out, d, thumb, T } of G) reach(w, q, c, T, d, thumb, add(add([0, -.8, 0], out, .5), go, -.5), k);
  const s = 1 / m, axis = (a, e, l) => mul(sub(put(a), put(e)), s / l), [x, y] = MID, L = axis([x + .1, y, 0], [x - .1, y, 0], .2), U = axis([x, y + .1, 0], [x, y - .1, 0], .2), F = axis([x, y, .2], [x, y, -.2], .4), e = mul(sub(put(MID), [x0, b.gy || 0, b.z]), s);
  return { aside, things: { grips: () => ({ o: add(add(e, L, -x), U, -y), L, U, F, box: ENDS.map(([a, h, z]) => [a + x, h + y, z]) }) }, fingers: fing ? [0, 1].map(i => fing[i].map((v, n) => lerp(v, GRIP[n], step(.3, 1, k)))) : null }; }
