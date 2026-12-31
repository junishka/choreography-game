// The two places she is tried in, and the light of each: where the lamps are, and what the picture's own warm and cool are near her.
// The lamps are the `air` facts of the light branch (play/src/chapter2-sets.js and chapter3-sets.js there; what the words mean is written at the top of its light.js). They are copied here because main does not have them yet: in the game they come with the set.
import { SETS2 } from '../../../play/src/chapter2-sets.js';
import { SETS3 } from '../../../play/src/chapter3-sets.js';
import { unit, clamp, lerp, step } from './skeleton.js';

const S2 = SETS2['tram-terminus'], S3 = SETS3['crane-quay'], X3 = q => (q - 79) / 137, smooth = (a, b, x) => step(a, b, x);
export const PLACES = {
  square: { name: 'The square', set: S2, src: 'chapter2/tram-terminus.jpg', dance: { x: S2.dance.x, z: S2.box[3] }, ref: 905, foot: 1000, near: 1, lampRow: 540, floorRow: 790,
    air: { lamps: [...[162, 800, 1442].map(q => ({ x: S2.at_(q, 752), y: 3.9, z: 0, far: 4.2, hue: '#ffecca' })), { x: S2.at_(357, 830), y: 2, z: (822 - 750) / (126 * .28), far: 1.9, hue: '#fff0d0' }], dim: .64, rest: '#b2bed8', dark: '#10141c', side: .42, wet: () => .8 }, rain: () => 0, damp: () => .7 }, // it has rained: the square is wet, and nothing falls in the picture
  quay: { name: 'The quay at night', set: S3, src: 'chapter3/crane-quay.jpg', dance: { x: S3.belt.origin.x, z: S3.belt.origin.z }, ref: 830, foot: 1006, near: .92, lampRow: 270, floorRow: 560,
    air: { lamps: [{ x: X3(1000), y: 4.1, z: S3.box[3], far: 3.4, hue: '#ffeecc', k: 1.3 }], dim: .46, rest: '#93a0bd', dark: '#0d1017', side: .44, wet: x => .7 * (1 - smooth(X3(330), X3(450), x) + smooth(X3(1550), X3(1670), x)) }, rain: x => 1 - smooth(X3(300), X3(420), x) + smooth(X3(1580), X3(1700), x), damp: () => .8 } }; // dry under the crane: what is on her there she brought in from outside, and it only falls on her beyond the legs
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

// What the painter mixed near her: the warm that is left nearly bare under a lamp, the cool of stone that no lamp reaches, and the dark. Taken every 40 pixels along the picture, from two metres to either side
export function taste(P, image) {
  const c = document.createElement('canvas'), W = c.width = 500, H = c.height = 281, g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(image, 0, 0, W, H); const d = g.getImageData(0, 0, W, H).data, T = []; P.col = [];
  const mean = L => { const s = [0, 0, 0]; for (const p of L) for (let i = 0; i < 3; i++) s[i] += p[i]; return s.map(v => v / (L.length || 1) / 255); };
  for (let q = 0; q <= 2000; q += 40) { const warm = [], cool = []; for (let y = Math.floor(P.lampRow / 4); y < P.foot / 4 - 2; y++) for (let x = Math.max(24, (q - 260) / 4 | 0); x < Math.min(476, (q + 260) / 4); x++) { const i = (y * W + x) * 4, p = [d[i], d[i + 1], d[i + 2]]; if (p[1] > p[0] * .74) warm.push(p); if (y > P.floorRow / 4) cool.push(p); }
    if (warm.length < 50 || cool.length < 50) { T.push(T.at(-1) || null); continue; } const lum = p => .3 * p[0] + .6 * p[1] + .1 * p[2]; warm.sort((a, b) => lum(b) + 1.2 * (b[0] - b[2]) - lum(a) - 1.2 * (a[0] - a[2])); const w = mean(warm.slice(0, warm.length * .03)); cool.sort((a, b) => (a[0] - a[2]) - (b[0] - b[2])); const k = mean(cool.slice(0, cool.length * .3)); cool.sort((a, b) => lum(a) - lum(b)); T.push({ warm: w, cool: k, dark: mean(cool.slice(0, cool.length * .08)) }); }
  const first = T.find(Boolean); P.taste = T.map(t => t || first); return P; }

// the light on her where she stands. key: the way to the lamp, a little nearer overhead than it is: a painter does that too, or her shadow would be as long as the square. s: how much of the lamp reaches her
// Which side of her a lamp is on is what the picture says, and not the plan of the square: far things draw together towards the middle of a picture, and a lamp whose foot is to the left of her on the plan can stand to the right of her on the paper. There the edge has to be, and her shadow has to run on from the lamp's foot through hers
const seen = (S, L, at) => { const m = S.middle ?? at.x, size = S.size || (() => 1); return (L.x - m) - (at.x - m) * size(at.z) / size(L.z); };
export function lightAt(P, at) {
  const A = P.air; let sum = 0, sq = 0, v = [0, 0, 0], hue = [0, 0, 0], sides = [0, 0]; for (const L of A.lamps) { const f = (L.k ?? 1) / (1 + (Math.hypot(L.x - at.x, L.y - 1.1, L.z - at.z) / L.far) ** 2), d = [seen(P.set, L, at), L.y - 1.1, L.z - at.z], l = Math.hypot(...d) || .01, h = rgb(L.hue); sum += f; sq += f * f; for (let i = 0; i < 3; i++) { v[i] += d[i] / l * f * f; hue[i] += h[i] * f; } const e = d[0] / l, back = Math.max(0, -d[2] / l); sides[0] += f * Math.max(0, back * .55 - e); sides[1] += f * Math.max(0, back * .55 + e); }
  v = v.map(q => q / sq); hue = hue.map(q => q / sum); const s = 1 - Math.exp(-2.2 * sum), q = clamp((at.x * P.set.k + 79) / 40, 0, 50), i = Math.min(49, q | 0), t = q - i, a = P.taste[i], b = P.taste[i + 1], pick = k => mix(a[k], b[k], t);
  { const m = Math.max(...sides, 1e-3), k = Math.min(1, m * 3.2); sides = sides.map(q => k * Math.sqrt(q / m)); }
  return { sides, key: unit([clamp(v[0], -.62, .62), Math.max(.62, v[1]), clamp(v[2], -.42, .3)]), s, hue, warm: pick('warm'), cool: pick('cool'), dark: mix(pick('dark'), rgb(A.dark), .5), rest: rgb(A.rest), dim: A.dim, side: A.side, wet: A.wet(at.x) }; }

// Four washes of every stuff in that light. lamp: what the lamp touches, nearly the bare paper. open: what looks up at the sky or the lit stones. shade: most of her. deep: under things and in folds
const LIFT = .42; // how much of the dimness is taken off her, so that she is found at once
export function washes(L, stuffs) {
  const top = Math.max(...L.cool), cool = mix(L.rest.map(v => Math.pow(v / Math.max(...L.rest), 1.7)), L.cool.map(v => v / top), .22), b = lerp(Math.min(1, L.dim + .20 * L.s), 1, LIFT), warm = L.warm.map(v => Math.min(1, v * 1.12)), out = { lamp: [], open: [], shade: [], deep: [] };
  for (const q of stuffs) { if (!q) { for (const k in out) out[k].push(0, 0, 0); continue; } const [D, F, H] = q.map(h => typeof h === 'string' ? rgb(h) : h), m = (c, w, k) => c.map((v, i) => v * w[i] * k), bare = q.bare ?? .60;
    const open = mix(m(mix(F, H, .30), mix(cool, [1, .97, .92], .35), b * 1.10), m(F, L.hue, b), .30 * L.s), shade = mix(m(mix(F, D, q.deep ?? .22), cool, b * .95), L.cool, .13), deep = mix(m(mix(F, D, .86), cool, b * .80), L.dark, .24), lamp = mix(m(mix(F, H, .8), L.hue, 1.04), warm, bare);
    out.lamp.push(...mix(open, lamp, Math.min(1, .35 + .9 * L.s)).map(v => Math.min(1, v))); out.open.push(...open); out.shade.push(...shade); out.deep.push(...deep); }
  return out; }
