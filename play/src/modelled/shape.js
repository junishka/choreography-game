// Her shape. Everything soft is a sum of a few rounded pieces (a bone with a radius at each end, flattened one way), melted into each other: so an elbow or an armpit has no pinch in it, whatever the arm does.
// The pieces are put on the frames of a pose (skeleton.js). In the pose a body is modelled in (restJoints) the sum is turned into a mesh once, in a thread of its own while the page loads (make.js), by surface nets;
// in every other pose the graphics card carries each corner of that mesh with its bones and then puts it back on the surface of the pieces as they lie now (ink.js, the same arithmetic as distance() here).
// Head, hair, hands and shoes keep their shape, and are modelled in the frame of their own bone.
import { add, sub, mul, dot, cross, len, unit, mixv, at, clamp, lerp, step } from './skeleton.js';

export const FLOATS = 12; // a.xyz ra | b.xyz rb | n.xyz 1/flat - 1. A radius below nothing says that the next piece of the same limb is joined on at that end
export class Pieces {
  constructor(n) { this.d = new Float32Array(n * FLOATS); this.n = 0; }
  put(a, b, ra, rb, n = [0, 0, 1], flat = 1) { const d = this.d, i = this.n++ * FLOATS, ab = sub(b, a), l = dot(ab, ab); if (l > 1e-8) { n = add(n, ab, -dot(n, ab) / l); } n = unit(n); d[i] = a[0]; d[i + 1] = a[1]; d[i + 2] = a[2]; d[i + 3] = ra; d[i + 4] = b[0]; d[i + 5] = b[1]; d[i + 6] = b[2]; d[i + 7] = rb; d[i + 8] = n[0]; d[i + 9] = n[1]; d[i + 10] = n[2]; d[i + 11] = 1 / flat - 1; }
  // a limb: through these points, as thick at each as is said, [point, radius, flat]
  limb(L, n) { for (let i = 1; i < L.length; i++) { const [a, ra, fa = 1] = L[i - 1], [b, rb, fb = 1] = L[i]; this.put(a, b, i > 1 ? -ra : ra, i < L.length - 1 ? -rb : rb, n, (fa + fb) / 2); } }
}
export function distance(d, s, e, k, x, y, z) { // the pieces s to e melted together; k metres is how far the melting reaches
  let sum = 0; for (let i = s * FLOATS, E = e * FLOATS; i < E; i += FLOATS) {
    let px = x - d[i], py = y - d[i + 1], pz = z - d[i + 2]; const bx = d[i + 4] - d[i], by = d[i + 5] - d[i + 1], bz = d[i + 6] - d[i + 2], q = (px * d[i + 8] + py * d[i + 9] + pz * d[i + 10]) * d[i + 11]; px += d[i + 8] * q; py += d[i + 9] * q; pz += d[i + 10] * q;
    const bb = bx * bx + by * by + bz * bz; let h = bb > 1e-9 ? (px * bx + py * by + pz * bz) / bb : 0; h = h < 0 ? 0 : h > 1 ? 1 : h; const ux = px - bx * h, uy = py - by * h, uz = pz - bz * h, A = d[i + 3], B = d[i + 7], ra = Math.abs(A), rb = Math.abs(B), r = ra + (rb - ra) * h;
    let w = 1; if (A < 0 || B < 0) { const l = Math.sqrt(bb); if (A < 0) w -= .5 * Math.exp((r - Math.hypot(r, h * l)) / k); if (B < 0) w -= .5 * Math.exp((r - Math.hypot(r, (1 - h) * l)) / k); } // two pieces that are one limb do not swell where they meet: where one begins to count the other stops
    sum += w * Math.exp(-(Math.sqrt(ux * ux + uy * uy + uz * uz) - r) / k); }
  return -k * Math.log(sum + 1e-30);
}
export const melt = (a, b, k) => -k * Math.log(Math.exp(-a / k) + Math.exp(-b / k) + 1e-30);

// ---------- the pieces that go with a pose ----------
export const G = {}; { let i = 0; for (const [n, c] of [['torso', 13], ['lArm', 4], ['rArm', 4], ['inner', 16], ['seat', 4], ['lLeg', 3], ['rLeg', 3], ['lShin', 6], ['rShin', 6], ['lBare', 5], ['rBare', 5]]) { G[n] = [i, i + c]; i += c; } G.count = i; }
export const K = { torso: .020, arm: .014, joinArm: .018, inner: .014, leg: .016, seat: .016, joinLeg: .026, shin: .010, bare: .010 };
export const NECKLINE = 1.452, WAIST = 1.095; // heights in the pose she is modelled in: the seam of the collar, and where the hanging part of the coat is sewn on
// What each of them has on. top: how much thicker the coat, the jacket or the tunic is than she is, piece by piece. Metres, on somebody as tall as Berit: Noor is made as tall and drawn smaller (.94)
export const WEAR = {
  coat: { hips: .092, low: .125, high: .134, back: .080, bust: .047, yoke: .040, arm: [.0490, .0525, .0505, .0485, .0440], under: [.104, .096, .112, .064, .038, .030], leg: [.073, .067, .0575, .0545], far: .47, wide: 1, seat: .086, top: .113, flat: .78, neck: .0635 },
  tunic: { hips: .0905, low: .134, high: .133, back: .070, bust: .042, yoke: .031, arm: [.0440, .0480, .0465, .0450, .0400], under: [.094, .088, .104, .058, .032, .027], leg: [.073, .067, .0575, .0540], far: .47, wide: 1, seat: .080, top: .100, flat: .67, neck: .0630 },
  jacket: { hips: .1120, low: .146, high: .147, back: .086, bust: .044, yoke: .043, arm: [.0520, .0550, .0530, .0505, .0450], under: [.112, .108, .120, .068, .036, .032], leg: [.079, .072, .0610, .0560], far: .93, wide: 1.05, seat: .094, top: .120, flat: .74, neck: .0670 },
};
export function pieces(R, P = new Pieces(G.count), wear = WEAR.coat) {
  P.n = 0; const p = R.pelvis, m = R.mid, c = R.chest, nb = at(c, 0, .040, -.018), W = wear, w1 = W.wide;
  const slope_ = (s, r, far) => { const T = S[s > 0 ? 'l' : 'r']; return [[at(R.neck, s * .024, .060, -.014), r - .012], [add(mixv(nb, T, .44), c.U, .029), r - .002], [add(mixv(nb, T, far), c.U, .002), r]]; }; // the muscle from a third of the way up the neck, down and out to the shoulder
  const S = { l: R.lUp.o, r: R.rUp.o };
  // what she has on above the waist, and the hips it hangs from
  P.put(at(p, .056, .012, -.008), at(p, -.056, .012, -.008), W.hips, W.hips, p.F, .96);
  P.put(at(p, 0, .080, 0), at(m, 0, -.020, .002), W.low, W.low - .009, m.F, W.flat);
  P.put(at(m, 0, .020, 0), at(c, 0, -.110, -.006), W.low - .009, W.high, c.F, W.flat + .02);
  P.put(at(c, .078 * w1, -.062, -.012), at(c, -.078 * w1, -.062, -.012), W.back, W.back, c.F, .98);
  for (const s of [1, -1]) P.put(at(c, s * .058, -.112, .044), at(c, s * .064, -.122, .046), W.bust, W.bust, c.F, 1);
  for (const s of [1, -1]) P.limb(slope_(s, W.yoke, .92), c.F);
  P.put(at(c, 0, .016, -.018), mixv(at(R.neck, 0, .058, 0), at(c, 0, .096, -.016), .55), W.neck, W.neck - .007, c.F, 1);
  for (const s of [1, -1]) P.put(at(p, s * .046, -.010, -.040), at(p, s * .050, -.050, -.034), W.hips - .034, W.hips - .038, p.F, 1);
  // the sleeves
  for (const s of ['l', 'r']) { const u = R[s + 'Up'], f = R[s + 'Fore'], a = u.o, e = f.o, w = R.wrist[s], r = W.arm, sag = (p, U, k) => add(p, [-U[0] * U[1], 1 - U[1] * U[1], -U[2] * U[1]], -k), eU = unit(add(u.U, f.U)); // one tube of cloth, a little narrower towards the wrist and nowhere else. On an arm that is held out it hangs
    P.limb([[add(mixv(a, nb, .10), c.U, -.012), r[0]], [sag(add(a, u.U, -.11), u.U, .003), r[1]], [sag(e, eU, .004), r[2]], [sag(add(e, f.U, -.12), f.U, .006), r[3]], [sag(add(w, f.U, .002), f.U, .005), r[4]]], u.F); }
  // what shows where it is open: her tunic or her jumper, her throat and neck
  { const r = W.under; P.put(at(p, 0, .080, 0), at(m, 0, -.020, 0), r[0], r[1], m.F, .76); P.put(at(m, 0, .020, 0), at(c, 0, -.110, -.006), r[1], r[2], c.F, .78); P.put(at(c, .070, -.062, -.012), at(c, -.070, -.062, -.012), r[3], r[3], c.F, .98);
    for (const s of [1, -1]) P.put(at(c, s * .058, -.112, .038), at(c, s * .064, -.122, .040), r[4], r[4], c.F, 1);
    for (const s of [1, -1]) P.limb(slope_(s, r[5], .86), c.F); }
  { const h = R.head, n = W === WEAR.jacket ? .003 : 0, top = at(h, 0, -.022, -.018), base = at(c, 0, .016, -.018); P.limb([[base, .0562 + n], [mixv(base, top, .45), .0476 + n], [top, .0436 + n]], R.neck.F); // wide where it stands on her, narrow under the jaw
    for (const s of [1, -1]) P.put(at(h, s * .040, -.034, -.010), at(c, s * .014, .006, .034), .0130, .0085, c.F, 1); // the two cords of the neck
    for (const s of [1, -1]) P.put(at(c, s * .018, .002, .032), at(c, s * .105, .014, .010), .0085, .0085, c.F, 1); // collarbones
    P.put(at(c, 0, -.034, .024), at(c, 0, .010, .006), .042, .034, c.F, .8); }
  // the trousers: the seat of them, and two legs that stop at the shin or at the foot. Then what is below them
  P.put(at(p, .050, .010, -.006), at(p, -.050, .010, -.006), W.seat, W.seat, p.F, .95); P.put(at(p, 0, .075, 0), at(p, 0, .120, 0), W.top, W.top - .004, p.F, .77); for (const s of [1, -1]) P.put(at(p, s * .046, -.012, -.038), at(p, s * .050, -.052, -.032), W.seat - .032, W.seat - .036, p.F, 1);
  for (const s of ['l', 'r']) { const t = R[s + 'Thigh'], h = R[s + 'Shin'], k = h.o, n = R.ankle[s], u = mul(h.U, -1), L = len(sub(n, k)), r = W.leg; P.limb([[add(t.o, t.U, -.02), r[0]], [at(t, 0, -.20, .008), r[1]], [k, r[2]], [add(k, u, L * W.far), r[3]]], t.F); }
  for (const [s, g] of [['l', 1], ['r', -1]]) { const h = R[s + 'Shin'], k = h.o, n = R.ankle[s], L = len(sub(n, k)), q = (t, x, z) => at(h, x, -L * t, z), f = R[s + 'Foot'];
    P.put(k, n, .036, .0250, h.F, 1); P.put(q(.12, -g * .010, -.018), q(.50, -g * .006, -.012), .034, .021, h.F, 1); P.put(q(.12, g * .012, -.014), q(.42, g * .008, -.010), .030, .020, h.F, 1); P.put(q(.55, 0, -.016), at(f, 0, .040, .002), .0125, .0120, h.F, 1); P.put(q(.985, -g * .021, .002), q(1.0, -g * .021, .002), .0105, .0105, h.F, 1); P.put(q(1, 0, .004), at(f, 0, .034, .055), .026, .020, h.F, 1); }
  // her arms where the sleeve is short: the shoulder's muscle, the upper arm, the thick of the forearm, and the flat of the wrist
  for (const s of ['l', 'r']) { const u = R[s + 'Up'], f = R[s + 'Fore'], a = u.o, e = f.o, w = R.wrist[s]; const g = s === 'l' ? 1 : -1; P.limb([[a, .0400], [add(add(a, u.U, -.09), u.L, g * .003), .0405], [e, .0320], [add(add(e, f.U, -.075), f.L, g * .003), .0350, .92], [add(e, f.U, -.17), .0265, .86], [w, .0225, .74]], u.F); }
  return P;
}

// ---------- a mesh out of a distance ----------
export function nets(f, lo, hi, h, steep = 1.7) {
  const n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / h) + 1), [nx, ny, nz] = n, V = new Float32Array(nx * ny * nz), id = new Int32Array(nx * ny * nz).fill(-1), B = 5, at_ = (i, j, k) => i + nx * (j + ny * k);
  for (let k0 = 0; k0 < nz; k0 += B) for (let j0 = 0; j0 < ny; j0 += B) for (let i0 = 0; i0 < nx; i0 += B) { // whole blocks that the surface cannot reach are not looked into
    const c = f(lo[0] + (i0 + B / 2 - .5) * h, lo[1] + (j0 + B / 2 - .5) * h, lo[2] + (k0 + B / 2 - .5) * h), far = Math.abs(c) > B * h * .87 * steep; for (let k = k0; k < Math.min(nz, k0 + B); k++) for (let j = j0; j < Math.min(ny, j0 + B); j++) for (let i = i0; i < Math.min(nx, i0 + B); i++) V[at_(i, j, k)] = far ? c : f(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h); }
  const P = [], T = [], c = new Float32Array(8);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let m = 0; for (let q = 0; q < 8; q++) { c[q] = V[at_(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; if (c[q] < 0) m |= 1 << q; } if (m === 0 || m === 255) continue;
    let x = 0, y = 0, z = 0, w = 0; for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) if (!(a & b)) { const u = c[a], v = c[a | b]; if (u < 0 !== v < 0) { const t = u / (u - v); x += (a & 1) + (b === 1 ? t : 0); y += (a >> 1 & 1) + (b === 2 ? t : 0); z += (a >> 2) + (b === 4 ? t : 0); w++; } }
    let q = [lo[0] + (i + x / w) * h, lo[1] + (j + y / w) * h, lo[2] + (k + z / w) * h]; q = settle(f, q, h); id[at_(i, j, k)] = P.length / 3; P.push(...q); }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const s = V[at_(i, j, k)] < 0;
    for (const [dx, dy, dz, a, b] of [[1, 0, 0, [0, 1, 0], [0, 0, 1]], [0, 1, 0, [0, 0, 1], [1, 0, 0]], [0, 0, 1, [1, 0, 0], [0, 1, 0]]]) { if (V[at_(i + dx, j + dy, k + dz)] < 0 === s) continue; const v = (p, q) => id[at_(i - a[0] * p - b[0] * q, j - a[1] * p - b[1] * q, k - a[2] * p - b[2] * q)], A = v(1, 1), Bq = v(0, 1), C = v(0, 0), D = v(1, 0); if (A < 0 || Bq < 0 || C < 0 || D < 0) continue; if (s) T.push(A, Bq, C, A, C, D); else T.push(A, C, Bq, A, D, C); } }
  return { P: new Float32Array(P), T: new Uint32Array(T) };
}
export const slope = (f, p, e = .0015) => { const a = f(p[0] + e, p[1] - e, p[2] - e), b = f(p[0] - e, p[1] - e, p[2] + e), c = f(p[0] - e, p[1] + e, p[2] - e), d = f(p[0] + e, p[1] + e, p[2] + e); return [(a - b - c + d) / (4 * e), (-a - b + c + d) / (4 * e), (-a + b - c + d) / (4 * e)]; };
const settle = (f, p, h) => { for (let i = 0; i < (h < .0035 ? 1 : 2); i++) { const g = slope(f, p), l = dot(g, g) || 1, d = clamp(f(p[0], p[1], p[2]) / l, -h * .7, h * .7); p = add(p, g, -d); } return p; };
export function normals(f, P, e) { const N = new Float32Array(P.length); for (let i = 0; i < P.length; i += 3) N.set(unit(slope(f, [P[i], P[i + 1], P[i + 2]], e)), i); return N; }
export function keep(M, ok) { const T = []; for (let i = 0; i < M.T.length; i += 3) { const v = j => { const k = M.T[i + j] * 3; return [M.P[k], M.P[k + 1], M.P[k + 2]]; }; if (ok(v(0), v(1), v(2))) T.push(M.T[i], M.T[i + 1], M.T[i + 2]); } // and only the corners that are left
  const to = new Int32Array(M.P.length / 3).fill(-1), P = [], U = T.map(i => { if (to[i] < 0) { to[i] = P.length / 3; P.push(M.P[i * 3], M.P[i * 3 + 1], M.P[i * 3 + 2]); } return to[i]; }); return { P: new Float32Array(P), T: new Uint32Array(U) }; }
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); }, wave = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u) * 2 - 1; };

// ---------- the parts that keep their shape, each in the frame of its bone ----------
const solid = (list, k) => { const P = new Pieces(list.length); for (const q of list) P.put(...q); const d = P.d, n = P.n; if (n < 14) return (x, y, z) => distance(d, 0, n, k, x, y, z); // many small ones, as in hair: a piece that is far beyond the nearest so far is not looked at
  const B = new Float64Array(n * 4); for (let i = 0; i < n; i++) { const o = i * FLOATS, h = [0, 1, 2].map(j => (d[o + 4 + j] - d[o + j]) / 2); for (let j = 0; j < 3; j++) B[i * 4 + j] = d[o + j] + h[j]; B[i * 4 + 3] = Math.hypot(...h) + Math.max(d[o + 3], d[o + 7]); } const L = new Float64Array(n);
  return (x, y, z) => { let m = 1e9; for (let i = 0, j = 0; i < n; i++, j += 4) { const u = x - B[j], v = y - B[j + 1], w = z - B[j + 2], l = Math.sqrt(u * u + v * v + w * w), a = L[i] = l - B[j + 3]; if (a + 2 * B[j + 3] < m) m = a + 2 * B[j + 3]; } if (m < 0) m = 0; m += 10 * k; let sum = 0; for (let i = 0; i < n; i++) if (L[i] < m) { const e = distance(d, i, i + 1, k, x, y, z); if (e + 10 * k < m) m = e + 10 * k; sum += Math.exp(-e / k); } return -k * Math.log(sum + 1e-30); }; };
const X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1];
const pair = (a, b, ...r) => [[a, b, ...r], [[-a[0], a[1], a[2]], [-b[0], b[1], b[2]], ...r]];
// The heads are measured off the portraits (play/art/portraits, which are who they are): from the chin to the top of the hair is .226, the eyes are half way, the brows .031 up, the nose ends at -.030 and the mouth is at -.053. x to her left, y up, z to the front
export function headShape(noor) {
  const base = solid([[[0, .032, -.022], [0, .036, .012], .0815, .0775, X, .91], [[0, .054, .046], [0, .064, .038], .0415, .0405], [[0, .004, .030], [0, -.050, .044], .0530, .0350, X, .98], // the skull, the forehead, the middle of the face
    ...pair([.0525, -.022, -.002], [noor ? .0455 : .0425, -.050, .010], .0170, noor ? .0160 : .0152), ...pair([noor ? .0445 : .0415, -.0515, .012], [.0125, -.0765, .0590], noor ? .0150 : .0144, .0145), [[noor ? -.0100 : -.0075, -.0785, .0655], [noor ? .0100 : .0075, -.0785, .0655], noor ? .0162 : .0148, noor ? .0162 : .0148], // the corner of the jaw, the jaw, and a chin as wide as a chin is
    ...pair([.0310, -.0085, .0600], [.0580, .0040, .0270], noor ? .0195 : .0185, .0150), ...pair([.0230, -.040, .0600], [.0330, -.036, .0480], .0190, .0190), ...pair([.0080, .0300, .0760], [.0440, .0315, .0560], .0135, .0125), [[-.0100, -.0535, .0760], [.0100, -.0535, .0760], .0150, .0150]], .009); // cheekbones, cheeks, the ridge of the brows, the teeth
  const fine = noor ? solid([[[0, .0200, .0868], [0, -.0195, .1075], .0068, .0094, X, 1.05], [[0, -.0215, .1070], [0, -.0245, .1055], .0104, .0104], ...pair([.0120, -.0255, .0930], [.0112, -.0262, .0950], .0082, .0082), ...pair([.0020, -.0485, .0900], [.0180, -.0515, .0815], .0056, .0040), ...pair([.0010, -.0590, .0890], [.0160, -.0575, .0820], .0070, .0044)], .0034)
    : solid([[[0, .0200, .0860], [0, -.0190, .1050], .0058, .0082, X, 1.05], [[0, -.0205, .1050], [0, -.0232, .1038], .0094, .0094], ...pair([.0106, -.0250, .0925], [.0098, -.0258, .0945], .0074, .0074), ...pair([.0020, -.0490, .0895], [.0165, -.0515, .0820], .0046, .0034), ...pair([.0010, -.0585, .0885], [.0150, -.0572, .0820], .0060, .0038)], .0034); // the nose, its wings, the lips
  const ears = solid([...pair([.0748, .0030, -.0160], [.0722, -.0240, -.0060], .0160, .0088, X, .36), ...pair([.0800, .0120, -.0270], [.0790, -.0080, -.0265], .0052, .0048), ...pair([.0795, .0170, -.0200], [.0775, .0175, -.0090], .0050, .0044)], .0032), eyes = solid(pair([.0312, .0112, .0665], [.0312, .0112, .0660], .0126, .0126), .002);
  return (x, y, z) => { let d = base(x, y, z); const s = Math.hypot((Math.abs(x) - .0300) / 1.45, y - .0130, z - .1000) - .0200; d = Math.max(d, -s) + .0035 * Math.exp(-((d + s) ** 2) / .00004) * .6; d = Math.min(d, eyes(x, y, z)); d = melt(d, fine(x, y, z), .0042); return melt(d, ears(x, y, z), .003); }; // the eyes lie deep under the brows
}
// Berit's crop: short at the sides with the whole ear showing, close at the nape, a little lift at the crown, and a fringe that comes from a whorl on her left and is swept over to her right, clear of the brows
const WHORL = [.024, .112, -.038];
// How far down it comes, by how far round the head (0 at the front, + to her left, in radians) and, because the points of it lie slanting, by the height as well. Each point: where, how low, how wide
const POINTS = [[-1.13, -.010, .075], [-.99, .018, .10], [-.86, .036, .07], [-.69, .031, .13], [-.50, .049, .07], [-.38, .043, .09], [-.20, .058, .08], [.02, .041, .15], [.20, .051, .07], [.33, .056, .07], [.50, .038, .14], [.67, .049, .07], [.80, .040, .08], [.96, .026, .12], [1.13, -.013, .080], ...[1, -1].flatMap(g => [[2.02, -.030, .10], [2.20, -.047, .11], [2.42, -.054, .11], [2.63, -.060, .12], [2.85, -.058, .12], [3.06, -.063, .12]].map(([a, y, w]) => [g * a, y, w]))];
export const hairline = (a, y) => {
  const b = Math.abs(a); let e = lerp(.0700, .0560, step(.35, .95, b)); e = lerp(e, .0215, step(1.02, 1.20, b)); e = lerp(e, -.014, step(1.84, 2.00, b)); e = lerp(e, -.043, step(2.04, 2.30, b)); const s = 5.5 * step(1.1, .9, b);
  for (const [c, t, w] of POINTS) { const q = Math.abs(a - s * clamp(y - t, 0, .03) - c) / w; if (q < 1.4) e = Math.min(e, t + .019 * Math.pow(q, 1.25)); } return e; };
export const LOCKS = []; { const put = (a, end, r, sweep, lift) => LOCKS.push({ a, end, r, sweep, lift });
  for (const [a, e, r, w, l] of [[-1.12, -.020, .0110, .50, .001], [-.98, .004, .0130, .62, .002], [-.79, .016, .0140, .74, .0035], [-.58, .024, .0140, .84, .003], [-.38, .034, .0140, .90, .0045], [-.17, .036, .0135, .90, .003], [.06, .026, .0150, .86, .0045], [.27, .034, .0130, .74, .003], [.45, .028, .0145, .60, .0045], [.63, .028, .0130, .46, .0035], [.80, .020, .0140, .32, .004], [.97, .010, .0130, .20, .003], [1.13, -.022, .0110, .08, .001]]) put(a, e, r, w, l); // the fringe
  for (const g of [1, -1]) for (const [a, e, r, w, l] of [[1.32, .004, .0120, .04, .001], [1.52, .008, .0130, .06, .0015], [1.74, .004, .0130, .08, .001], [1.95, -.034, .0120, .10, 0], [2.14, -.056, .0125, .08, 0], [2.38, -.070, .0130, .06, 0], [2.64, -.074, .0130, .04, 0], [2.90, -.076, .0130, .02, 0]]) put(g * (a + (g > 0 ? .03 : -.02)), e, r, g * w, l);
  for (const [a, e, r, w, l] of [[-1.35, .066, .0150, .55, .003], [-.92, .082, .0145, .80, .0035], [-.48, .080, .0150, .90, .004], [-.05, .083, .0150, .80, .004], [.38, .078, .0150, .50, .004], [.86, .070, .0150, .20, .0035], [1.36, .062, .0150, -.05, .003], [1.88, .050, .0155, -.05, .003], [2.42, .040, .0160, 0, .003], [2.95, .036, .0160, 0, .003], [-1.86, .052, .0155, .20, .003], [-2.40, .040, .0160, .12, .003]]) put(a, e, r, w, l); } // and shorter ones over it, that give the crown its lift
export function hairLocks() {
  const list = [[[0, .036, -.024], [0, .040, .008], .0835, .0790, X, .915], [[.002, .060, -.034], [.004, .062, .002], .0550, .0500, X, 1.02], [[0, .014, -.050], [0, -.046, -.034], .0570, .0440, X, 1.00], ...pair([.0650, .034, .0260], [.0672, -.014, .0200], .0125, .0100)], tops = [];
  const on = (a, y) => { const up = Math.sqrt(Math.max(0, 1 - Math.max(0, (y - .030) / .0900) ** 2)), d = step(.042, -.056, y), front = Math.max(0, Math.cos(a)), back = Math.max(0, -Math.cos(a)); return [Math.sin(a) * lerp(.0835, .0600, d) * up, y, -.014 + (front * .1105 - back * lerp(.1010, .0560, d)) * up]; }; // on the outside of her hair, at that angle and height
  for (const L of LOCKS) { const n = 6, P = [], at_ = t => L.a + L.sweep * (1 - t); for (let i = 0; i <= n; i++) { const t = i / n, a = at_(t), y = lerp(.1170, L.end, t * t * .45 + t * .55), q = on(a, y), out = unit([Math.sin(a), 0, Math.cos(a)]); P.push(add(i ? q : mixv(q, WHORL, .65), out, L.lift * step(.15, .7, t) - .0055 + .0035 * Math.sin(t * Math.PI) - .0030 * step(.8, 1, t))); }
    const R = [.0085, .0140, .0168, .0170, .0160, .0140, .0100].map(r => r * L.r / .0165); for (let i = 0; i < n; i++) { const m = at_((i + .5) / n); tops.push([P[i], P[i + 1], R[i], R[i + 1], unit([Math.sin(m), .35 * (1 - i / n), Math.cos(m)]), .66]); } }
  const cap = solid(list, .012), locks = solid(tops, .0015);
  return (x, y, z) => { const e = y - hairline(Math.atan2(x, z + .010), y), d = melt(cap(x, y, z), locks(x, y, z), .0018); return Math.max(d + .0050 * Math.exp(-Math.max(e, 0) / .009), -e * .55); }; } // cut to that line, and thin where it ends
// Noor's: wiry and nearly black, drawn back from her brow on all sides into a big grip at the back of her head, with the ends standing up out of it and a few that have got away. strands: how they run, for the pen
export const GRIP = [0, .052, -.112];
export function noorHair() {
  const cap = solid([[[0, .034, -.022], [0, .040, .012], .0885, .0830, X, .915], [[0, .056, -.034], [.002, .060, .010], .060, .055, X, 1.0], [[0, .016, -.060], [0, -.022, -.056], .0580, .0400, X, 1.12], ...pair([.062, .026, .004], [.066, .004, .000], .0150, .0090)], .012), tops = [];
  const edge = a => { const b = Math.abs(a); let y = lerp(.0800, .0540, step(.12, .85, b)); y = lerp(y, .002, step(.88, 1.14, b)); y = lerp(y, .024, step(1.22, 1.40, b)); y = lerp(y, -.018, step(1.80, 2.08, b)); return lerp(y, -.050, step(2.15, 2.80, b)); };
  const on = (a, y) => { const up = Math.sqrt(Math.max(0, 1 - Math.max(0, (y - .030) / .098) ** 2)), low = y < .03 ? 1 - .24 * step(.03, -.08, y) * (Math.abs(a) > 1.9 ? 1 : .35) : 1, front = Math.max(0, Math.cos(a)); return [Math.sin(a) * .0885 * up * low, y, -.014 + Math.cos(a) * (.0990 + .0125 * front) * up * low]; };
  for (let i = 0; i < 30; i++) { const a = (i + .5 - 15) / 15 * Math.PI, b = Math.abs(a), j = hash(i * 7.3), n = 6, y0 = edge(a) + .009, far = Math.sign(a) * lerp(b, Math.PI, 1), P = []; // from the hairline over her head to the grip, the front ones over the top and the side ones round
    for (let k = 0; k <= n; k++) { const t = k / n, over = step(1.35, .35, b), A = lerp(a, far, over > .5 ? step(.55, 1, t) * .96 : t * .94), h = lerp(y0, GRIP[1] + (j - .5) * .030, t) + Math.sin(t * Math.PI) * lerp(.010, .070, over) * (1 - .1 * j); let q = on(A, Math.min(h, .1200)); if (over > .5) { const x0 = Math.sin(a) * .0885, z = lerp(.092, GRIP[2] + .012, t), y = .034 + Math.sqrt(Math.max(0, 1 - ((z + .010) / .1135) ** 2)) * .0885 - Math.abs(x0) * .30; q = mixv([lerp(x0, (j - .5) * .03, t * t), Math.min(y, .1205 - x0 * x0 * 3), z], q, k ? 0 : 1); } P.push(q); }
    const R = [.0018, .0070, .0094, .0098, .0090, .0072, .0052].map(r => r * (.9 + .3 * j)); for (let k = 0; k < n; k++) tops.push([P[k], P[k + 1], R[k], R[k + 1], unit([P[k][0], P[k][1] - .02, P[k][2] + .014]), .80]); }
  const knot = solid([[[-.012, .040, -.112], [.012, .060, -.116], .0280, .0270], [[0, .070, -.110], [0, .078, -.108], .0220, .0180]], .010), ends = []; // the coil of it, and the ends that stick up out of the grip
  for (let i = 0; i < 9; i++) { const t = (i - 4) / 4, j = hash(i * 3.1 + 2), o = [t * .020, .072, -.112 - .006 * j], m = add(o, [t * .012, .024 + .010 * j, -.012 + .010 * (j - .5)]), e = add(m, [t * .012 + (j - .5) * .014, .006 - .012 * Math.abs(t), -.016]); ends.push([o, m, .0070, .0052], [m, e, .0052, .0018]); }
  for (const [a, y, l, sx] of [[1.10, .020, .044, .7], [-1.08, .022, .050, -.7], [2.75, -.040, .034, .4], [-2.9, -.040, .028, -.4]]) { const o = on(a, y).map((v, i) => i === 1 ? v : v * .97), m = add(o, [sx * .006, -l * .5, a > 2 || a < -2 ? -.004 : .004]), e = add(m, [sx * -.003, -l * .5, .003]); ends.push([o, m, .0034, .0020], [m, e, .0020, .0004]); }
  const locks = solid(tops, .0017), loose = solid(ends, .0016); return (x, y, z) => { const a = Math.atan2(x, z + .010), c = Math.max(cap(x, y, z), (edge(a) + .004 - y) * .82), l = locks(x, y, z), d = melt(c, l, .0022); return melt(melt(d, knot(x, y, z), .006), loose(x, y, z), .0018); }; }
export function gripShape() { // two bent plates that bite into each other, with teeth
  const L = []; for (const s of [1, -1]) { L.push([[s * .016, .088, -.128], [s * .024, .066, -.142], .0058, .0062, X, .7], [[s * .024, .066, -.142], [s * .024, .040, -.142], .0062, .0062, X, .7], [[s * .024, .040, -.142], [s * .016, .018, -.126], .0062, .0054, X, .7]); for (let i = 0; i < 5; i++) { const y = .026 + i * .0135; L.push([[s * .023, y, -.140], [s * .003, y + .002, -.1475], .0036, .0026]); } }
  L.push([[-.009, .060, -.150], [.009, .060, -.150], .0060, .0060], [[-.010, .046, -.150], [.010, .046, -.150], .0060, .0060]); return solid(L, .0022); }
// Her hard hat, white, sitting well above her brow: a dome with three ridges, a rim that goes all the way round, and a peak
export function hatShape() {
  const dome = (x, y, z) => { const q = Math.hypot(x / .1085, (y - .056) / .1080, (z + .012) / .1300); return (q - 1) * .100; }, ridge = (x, y, z) => { let d = 1; for (const [o, w] of [[0, .0100], [.036, .0065], [-.036, .0065]]) { const q = Math.hypot((x - o) * .0, (y - .056) / .1080, (z + .012) / .1300, x * .82 / .1085); d = Math.min(d, Math.max(Math.abs(x - o) - w, (q - 1) * .100 - (o ? .0032 : .0052))); } return d; };
  return (x, y, z) => { const a = Math.atan2(x, z + .012), r = Math.hypot(x / .1085, (z + .012) / .1300), front = step(1.15, .30, Math.abs(a)), out = 1.075 + .40 * front, lie = .0650 - .016 * front * step(1, 1.4, r); const shell = Math.max(Math.min(dome(x, y, z), melt(ridge(x, y, z), dome(x, y, z), .003)), .062 - y), brim = Math.max(Math.abs(y - lie) - lerp(.0050, .0036, step(1.25, 1.4, r)), (r - out) * .11, (.80 - r) * .11); return melt(shell, brim, .0035); }; }
// Her hand, open and not stretched: the fingers fall closed a little more towards the smallest. x along the hand, y to the thumb, z out of the palm
export const CURL = [.16, .24, .30, .36];
export function handShape(s) { // s: 1 her left, -1 her right. Given in the frame of the wrist: L is towards the thumb on the left hand and away from it on the right, U back up the arm, F out of the palm
  const p = (x, y, z) => [y * s, -x, z], L = [], chains = [], F = [[.082, .0262, .115, .041, .026, .022, 1], [.088, .0088, .030, .046, .030, .023, 1.02], [.084, -.0092, -.055, .043, .028, .022, .98], [.075, -.0262, -.150, .033, .021, .019, .86]];
  L.push([p(-.030, 0, 0), p(.012, 0, 0), .0195, .0190, Z, .82], [p(.012, .001, .000), p(.076, .003, .000), .0225, .0340, Z, .40], [p(.018, .014, .007), p(.050, .023, .007), .0140, .0115], [p(.020, -.015, .006), p(.060, -.023, .004), .0125, .0105]);
  F.forEach(([x, y, sp, a, b, c, q], i) => { let o = p(x, y, -.002), th = CURL[i] * .9 - .05; const C = [o]; chains.push(C); const dir = t => { const v = p(Math.cos(t), sp, Math.sin(t)); return unit(v); }; for (const [l, r0, r1, bend] of [[a, .0088, .0074, CURL[i] * 1.35 + .05], [b, .0075, .0064, CURL[i] * .8], [c, .0064, .0050, 0]]) { const e = add(o, dir(th), l); L.push([o, e, r0 * q, r1 * q]); C.push(e); o = e; th += bend; } });
  let o = p(.020, .020, .005); chains.push([o]); for (const [d, l, r0, r1] of [[[.70, .68, .30], .042, .0120, .0094], [[.86, .44, .22], .031, .0093, .0080], [[.95, .22, .16], .024, .0080, .0056]]) { const e = add(o, unit(p(...d)), l); L.push([o, e, r0, r1]); chains[4].push(e); o = e; }
  return Object.assign(solid(L, .0024), { chains }); // chains: the joints of each finger from the knuckle to the tip, the thumb last
}
// A plain dark shoe with a low heel. In the frame of the foot: the origin at the heel joint, x to her left, y up, z towards the toe
export const SOLE = -.0135;
export function shoeShape(s) {
  const up = solid([[[0, .024, -.006], [0, .030, .010], .0300, .0290], [[0, .040, .030], [s * .004, .020, .150], .0320, .0240, X, 1], [[s * .012, .010, .120], [s * .010, .008, .168], .0275, .0270, Y, .85], [[-s * .014, .008, .110], [-s * .016, .006, .165], .0250, .0225, Y, .85], [[s * .004, .006, .180], [s * .008, .004, .206], .0270, .0215, Y, .72], [[0, .050, -.004], [0, .064, .004], .0290, .0300, X, .95]], .010);
  const sole = (x, y, z) => { const c = s * .004 * step(.05, .2, z), w = z < .06 ? lerp(.029, .025, step(.0, .06, z)) : lerp(.025, .0405, step(.06, .15, z)) * Math.sqrt(Math.max(0, 1 - Math.max(0, (z - .165) / .068) ** 2.4)), end = z < 0 ? Math.sqrt(Math.max(0, 1 - (z / -.040) ** 2.6)) : 1; return Math.max(Math.abs(x - c) - w * end, Math.abs(y - (SOLE + .006)) - .0062, z - .232, -.0395 - z) * .8; };
  return (x, y, z) => { let d = Math.max(up(x, y, z), SOLE + .004 - y, y - .066 - z * .05); d = Math.min(d, sole(x, y, z)); const waist = Math.max(Math.abs(z - .083) - .024, y - (SOLE + .0045)); return Math.max(d, -waist); }; // the arch is hollow
}
// Her boots: the same foot, but heavy. A thick sole, a round toe with a cap, and a shaft that goes up into the leg of her trousers
export function bootShape(s) {
  const up = solid([[[0, .026, -.008], [0, .032, .012], .0365, .0350], [[0, .044, .030], [s * .003, .026, .140], .0370, .0300, X, 1], [[s * .010, .012, .120], [s * .009, .012, .172], .0330, .0325, Y, .95], [[-s * .013, .010, .110], [-s * .013, .009, .170], .0310, .0300, Y, .95], [[s * .002, .010, .184], [s * .005, .010, .204], .0320, .0280, Y, .92], [[0, .060, .012], [0, .112, .026], .0385, .0400, X, .97]], .010);
  const sole = (x, y, z) => { const c = s * .003 * step(.05, .2, z), w = z < .06 ? lerp(.036, .033, step(.0, .06, z)) : lerp(.033, .0475, step(.06, .15, z)) * Math.sqrt(Math.max(0, 1 - Math.max(0, (z - .168) / .074) ** 2.6)), end = z < 0 ? Math.sqrt(Math.max(0, 1 - (z / -.048) ** 2.6)) : 1; return Math.max(Math.abs(x - c) - w * end, Math.abs(y - (SOLE + .0095)) - .0095, z - .241, -.0475 - z) * .8; };
  return (x, y, z) => { let d = Math.max(up(x, y, z), SOLE + .008 - y, y - .128); d = Math.min(d, sole(x, y, z)); const waist = Math.max(Math.abs(z - .078) - .020, y - (SOLE + .0065)); return Math.max(d, -waist); }; }
// Her foot, bare. The big toe is on the inner side; the sole is a little hollow
export const BALL = [.143, -.006];
export function footShape(s) {
  const L = [[[0, .0140, -.0140], [0, .0170, .0080], .0285, .0280], [[0, .0480, .0060], [0, .0400, .0360], .0260, .0245], [[-s * .002, .0380, .0360], [-s * .006, .0110, .1180], .0250, .0165, Y, 1], [[s * .010, .0100, .0300], [s * .016, .0020, .1150], .0215, .0165, Y, .9], [[-s * .020, .0050, .1300], [s * .024, .0000, .1180], .0180, .0145, Y, .95]], T = [[-.0225, -.0015, .142, -.0185, -.0040, .188, .0118, .0112], [-.0040, -.0010, .142, -.0025, -.0058, .186, .0088, .0080], [.0085, -.0015, .138, .0095, -.0062, .178, .0082, .0074], [.0200, -.0025, .130, .0205, -.0066, .166, .0078, .0070], [.0300, -.0035, .120, .0300, -.0066, .150, .0076, .0068]];
  const foot = solid(L, .012), toes = solid(T.flatMap(([x, y, z, a, b, c, r, q]) => { const m = [s * lerp(x, a, .55), lerp(y, b, .55) + .0042, lerp(z, c, .55)]; return [[[s * x, y, z], m, r, r * .92], [m, [s * a, b, c], r * .92, q]]; }), .0016), arch = (x, y, z) => .024 - Math.hypot((x + s * .034) / 1.0, (y + .022) / 1.0, (z - .066) / 1.9);
  return (x, y, z) => { const d = Math.max(melt(foot(x, y, z), toes(x, y, z), .0045), arch(x, y, z) * .6); return Math.max(d, SOLE - .0028 - y); }; }
