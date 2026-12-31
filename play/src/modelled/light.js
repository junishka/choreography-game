// The light of a place on somebody who stands in it: where its lamps are, and what the picture's own warm, cool and dark are near them.
// The lamps are the `air` facts of the light branch (its play/src/chapter3-sets.js; what the words mean is written at the top of its light.js). Main does not have them in its sets yet. When it does, PLACES goes, and lightAt() reads w.set.air and w.set.airOut.
import { unit, clamp, lerp, step } from './skeleton.js';

const X3 = q => (q - 79) / 137, under = (x, k) => k * (1 - step(X3(330), X3(450), x) + step(X3(1550), X3(1670), x)); // the crane-quay's pixels in metres; and wet stone, outside the crane's legs only
export const PLACES = {
  'crane-quay': { picture: 'crane-quay-ground', lampRow: 270, floorRow: 560, foot: 1006,
    air: S => ({ lamps: [{ x: X3(1000), y: 4.1, z: S.box[3], far: 3.4, hue: '#ffeecc', k: 1.3 }], dim: .46, rest: '#93a0bd', dark: '#0d1017', wet: x => under(x, .7), lift: .42 }),
    out: () => ({ lamps: [], dim: .35, rest: '#8791ad', dark: '#080b11', wet: x => under(x, .5), lift: .24 }) }, // the lamp is out, and the ship has gone: what is left is the sky's
};
export const rgb = h => typeof h === 'string' ? [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255) : h, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

// What the painter mixed along the picture: the warm that is left nearly bare under a lamp, the cool of stone that no lamp reaches, and the dark. Taken every 40 pixels, from two metres to either side
export function taste(P, image) {
  const c = document.createElement('canvas'), W = c.width = 500, H = c.height = 281, g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(image, 0, 0, W, H); const d = g.getImageData(0, 0, W, H).data, T = [];
  // the mean of a share of the dots of a stretch, the first by some measure: counted into narrow drawers and not sorted, which took half a second for the whole picture
  const N = 2048, drawers = [0, 1, 2].map(() => new Float64Array(N * 4)), put = (D, at, i) => { const k = at * 4; D[k]++; D[k + 1] += d[i]; D[k + 2] += d[i + 1]; D[k + 3] += d[i + 2]; };
  const share = (D, most) => { const s = [0, 0, 0]; let n = 0; for (let k = 0; k < N * 4 && n < most; k += 4) { if (!D[k]) continue; const f = Math.min(1, (most - n) / D[k]); n += D[k] * f; for (let i = 0; i < 3; i++) s[i] += D[k + 1 + i] * f; } return s.map(v => v / (n || 1) / 255); };
  for (let q = 0; q <= 2000; q += 40) { const [A, B, C] = drawers; drawers.forEach(D => D.fill(0)); let warm = 0, cool = 0; for (let y = Math.floor(P.lampRow / 4); y < P.foot / 4 - 2; y++) for (let x = Math.max(24, (q - 260) / 4 | 0); x < Math.min(476, (q + 260) / 4); x++) { const i = (y * W + x) * 4, r = d[i], b = d[i + 2], lum = .3 * r + .6 * d[i + 1] + .1 * b; if (d[i + 1] > r * .74) { warm++; put(A, (562 - lum - 1.2 * (r - b)) * 2.3 | 0, i); } if (y > P.floorRow / 4) { cool++; put(B, (r - b + 256) * 4, i); put(C, lum * 8 | 0, i); } }
    T.push(warm < 50 || cool < 50 ? T.at(-1) || null : { warm: share(A, Math.floor(warm * .03)), cool: share(B, Math.floor(cool * .3)), dark: share(C, Math.floor(cool * .08)) }); }
  const first = T.find(Boolean); return T.map(t => t || first); }

// The light on somebody at `at`. key: the way to the lamp, a little nearer overhead than it is: a painter does that too, or the shadow would be as long as the quay. s: how much of the lamp reaches them. sides: the edge that a lamp behind them leaves, to the left and to the right
// Which side a lamp is on is what the picture says, and not the plan of the place: far things draw together towards the middle of a picture
const seen = (S, L, at) => { const m = S.middle ?? at.x, size = S.size || (() => 1); return (L.x - m) - (at.x - m) * size(at.z) / size(L.z); };
export function lightAt(S, A, T, at) {
  let sum = 0, sq = 0, v = [0, 0, 0], hue = [0, 0, 0], sides = [0, 0]; for (const L of A.lamps) { const f = (L.k ?? 1) / (1 + (Math.hypot(L.x - at.x, L.y - 1.1, L.z - at.z) / L.far) ** 2), d = [seen(S, L, at), L.y - 1.1, L.z - at.z], l = Math.hypot(...d) || .01, h = rgb(L.hue), e = d[0] / l, back = Math.max(0, -d[2] / l); sum += f; sq += f * f; for (let i = 0; i < 3; i++) { v[i] += d[i] / l * f * f; hue[i] += h[i] * f; } sides[0] += f * Math.max(0, back * .55 - e); sides[1] += f * Math.max(0, back * .55 + e); }
  if (sum) { v = v.map(q => q / sq); hue = hue.map(q => q / sum); } else { v = [.10, 1, .12]; hue = rgb(A.rest); } const s = 1 - Math.exp(-2.2 * sum), q = clamp((at.x * S.k + 79) / 40, 0, 50), i = Math.min(49, q | 0), t = q - i, a = T[i], b = T[i + 1], pick = k => mix(a[k], b[k], t);
  if (sum) { const m = Math.max(...sides, 1e-3), k = Math.min(1, m * 3.2); sides = sides.map(q => k * Math.sqrt(q / m)); } else sides = [0, 0];
  return { sides, key: unit([clamp(v[0], -.62, .62), Math.max(.62, v[1]), clamp(v[2], -.42, .3)]), s, hue, warm: pick('warm'), cool: pick('cool'), dark: mix(pick('dark'), rgb(A.dark), .5), rest: rgb(A.rest), dim: A.dim, lift: A.lift, wet: A.wet(at.x) }; }

// Four washes of every stuff in that light. lamp: what the lamp touches, nearly the bare paper. open: what looks up at the sky or the lit stones. shade: most of them. deep: under things and in folds. A stuff is its own dark, flat and light; bare: how much of the paper is left where the lamp touches it. grey: how little of the night's blue it takes, for what is blue already. up: how much lighter than the rest it is kept, for faces and hands. glow: how light the lamp makes it: a plum coat under a lamp is a pale plum, and not paper
export function washes(L, stuffs) {
  const top = Math.max(...L.cool), cool = mix(L.rest.map(v => Math.pow(v / Math.max(...L.rest), 1.7)), L.cool.map(v => v / top), .22), b = lerp(Math.min(1, L.dim + .20 * L.s), 1, L.lift), warm = L.warm.map(v => Math.min(1, v * 1.12)), out = { lamp: [], open: [], cool: [], deep: [] }, lit = Math.min(1, L.s * 6);
  const l0 = .3 * cool[0] + .6 * cool[1] + .1 * cool[2], cold = cool; for (const q of stuffs) { if (!q) { for (const k in out) out[k].push(0, 0, 0); continue; } const cool = mix(cold, [l0, l0, l0], q.grey || 0), [D, F, H] = q.c, up = q.up || 1, m = (c, w, k) => c.map((v, i) => v * w[i] * k * up), bare = q.bare ?? .60;
    const open = mix(m(mix(F, H, .30), mix(cool, [1, .97, .92], .35), b * 1.10), m(F, L.hue, b), .30 * L.s), shade = mix(m(mix(F, D, .22), cool, b * .95), L.cool, .13 * lit), deep = mix(m(mix(F, D, .86), cool, b * .80), L.dark, .24), lamp = mix(m(mix(F, H, .8), L.hue, (q.glow || 1.04) / up), warm, bare);
    out.lamp.push(...mix(open, lamp, Math.min(1, .35 * lit + .9 * L.s)).map(v => Math.min(1, v))); out.open.push(...open.map(v => Math.min(1, v))); out.cool.push(...shade); out.deep.push(...deep); }
  return out; }
