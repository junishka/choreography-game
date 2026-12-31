// Her shape. Everything soft is a sum of a few rounded pieces (a bone with a radius at each end, flattened one way), melted into each other: so an elbow or an armpit has no pinch in it, whatever the arm does.
// The pieces are put on the frames of a pose (skeleton.js). In the pose she is modelled in (restJoints) the sum is turned into a mesh once, at load, by surface nets; in every other pose the graphics card
// carries each corner of that mesh with its bones and then puts it back on the surface of the pieces as they lie now (deform in ink.js, the same arithmetic as distance() here).
// Head, hair, hands and shoes keep their shape, and are modelled in the frame of their own bone.
import { add, sub, mul, dot, cross, len, unit, mixv, at, clamp, lerp, step } from './skeleton.js';

export const FLOATS = 12; // a.xyz ra | b.xyz rb | n.xyz 1/flat - 1
export class Pieces {
  constructor(n) { this.d = new Float32Array(n * FLOATS); this.n = 0; }
  put(a, b, ra, rb, n = [0, 0, 1], flat = 1) { const d = this.d, i = this.n++ * FLOATS, ab = sub(b, a), l = dot(ab, ab); if (l > 1e-8) { n = add(n, ab, -dot(n, ab) / l); } n = unit(n); d[i] = a[0]; d[i + 1] = a[1]; d[i + 2] = a[2]; d[i + 3] = ra; d[i + 4] = b[0]; d[i + 5] = b[1]; d[i + 6] = b[2]; d[i + 7] = rb; d[i + 8] = n[0]; d[i + 9] = n[1]; d[i + 10] = n[2]; d[i + 11] = 1 / flat - 1; }
}
export function distance(d, s, e, k, x, y, z) { // the pieces s to e melted together; k metres is how far the melting reaches
  let sum = 0; for (let i = s * FLOATS, E = e * FLOATS; i < E; i += FLOATS) {
    let px = x - d[i], py = y - d[i + 1], pz = z - d[i + 2]; const bx = d[i + 4] - d[i], by = d[i + 5] - d[i + 1], bz = d[i + 6] - d[i + 2], q = (px * d[i + 8] + py * d[i + 9] + pz * d[i + 10]) * d[i + 11]; px += d[i + 8] * q; py += d[i + 9] * q; pz += d[i + 10] * q;
    const bb = bx * bx + by * by + bz * bz; let h = bb > 1e-9 ? (px * bx + py * by + pz * bz) / bb : 0; h = h < 0 ? 0 : h > 1 ? 1 : h; const ux = px - bx * h, uy = py - by * h, uz = pz - bz * h; sum += Math.exp(-(Math.sqrt(ux * ux + uy * uy + uz * uz) - d[i + 3] - (d[i + 7] - d[i + 3]) * h) / k); }
  return -k * Math.log(sum + 1e-30);
}
export const melt = (a, b, k) => -k * Math.log(Math.exp(-a / k) + Math.exp(-b / k) + 1e-30);

// ---------- the pieces that go with a pose ----------
export const G = {}; { let i = 0; for (const [n, c] of [['torso', 11], ['lArm', 4], ['rArm', 4], ['inner', 14], ['lLeg', 3], ['rLeg', 3], ['lShin', 6], ['rShin', 6]]) { G[n] = [i, i + c]; i += c; } G.count = i; }
export const K = { torso: .020, arm: .016, joinArm: .030, inner: .014, leg: .016, shin: .010 };
export const NECKLINE = 1.452, WAIST = 1.095; // heights in the pose she is modelled in: the seam of the collar, and where the hanging part of the coat is sewn on
export function pieces(R, P = new Pieces(G.count)) {
  P.n = 0; const p = R.pelvis, m = R.mid, c = R.chest, nb = at(c, 0, .040, -.018);
  const S = { l: R.lUp.o, r: R.rUp.o };
  // the coat above the waist, and the hips it hangs from
  P.put(at(p, .056, .012, -.008), at(p, -.056, .012, -.008), .092, .092, p.F, .96);
  P.put(at(p, 0, .080, 0), at(m, 0, -.020, .002), .125, .116, m.F, .78);
  P.put(at(m, 0, .020, 0), at(c, 0, -.110, -.006), .116, .134, c.F, .80);
  P.put(at(c, .078, -.062, -.012), at(c, -.078, -.062, -.012), .080, .080, c.F, .98);
  for (const s of [1, -1]) P.put(at(c, s * .058, -.112, .044), at(c, s * .064, -.122, .046), .047, .047, c.F, 1);
  for (const s of [1, -1]) { const tip = mixv(nb, S[s > 0 ? 'l' : 'r'], .86); P.put(add(nb, c.U, .020), add(tip, c.U, .000), .036, .040, c.F, 1); }
  P.put(at(c, 0, .030, -.016), at(c, 0, .052, -.016), .056, .054, c.F, .95);
  for (const s of [1, -1]) P.put(at(p, s * .046, -.010, -.040), at(p, s * .050, -.050, -.034), .058, .054, p.F, 1);
  // the sleeves
  for (const s of ['l', 'r']) { const u = R[s + 'Up'], f = R[s + 'Fore'], a = u.o, e = f.o, w = R.wrist[s], d = mul(u.U, -1); P.put(add(a, c.U, -.008), add(a, d, .105), .049, .045, u.F, 1); P.put(add(a, d, .05), e, .044, .0405, u.F, 1); P.put(add(e, u.F, -.004), add(e, f.U, -.05), .040, .040, f.F, 1); P.put(e, add(w, f.U, .002), .0405, .0335, f.F, .96); }
  // what shows in the open coat: her tunic, her throat and neck
  P.put(at(p, 0, .080, 0), at(m, 0, -.020, 0), .104, .096, m.F, .76); P.put(at(m, 0, .020, 0), at(c, 0, -.110, -.006), .096, .112, c.F, .78); P.put(at(c, .070, -.062, -.012), at(c, -.070, -.062, -.012), .064, .064, c.F, .98);
  for (const s of [1, -1]) P.put(at(c, s * .058, -.112, .038), at(c, s * .064, -.122, .040), .038, .038, c.F, 1);
  for (const s of [1, -1]) P.put(add(nb, c.U, .012), add(mixv(nb, S[s > 0 ? 'l' : 'r'], .80), c.U, -.004), .028, .026, c.F, 1);
  { const h = R.head, top = at(h, 0, -.018, -.018), base = at(c, 0, .030, -.016); P.put(base, top, .045, .0435, R.neck.F, 1); P.put(at(R.neck, 0, .030, .010), at(R.neck, 0, .075, .016), .036, .034, R.neck.F, 1);
    for (const s of [1, -1]) P.put(at(h, s * .050, -.034, -.010), at(c, s * .013, .008, .044), .0095, .0070, c.F, 1); // the two cords of the neck
    for (const s of [1, -1]) P.put(at(c, s * .018, .002, .046), at(c, s * .105, .014, .016), .0085, .0085, c.F, 1); // collarbones
    P.put(at(c, 0, -.030, .030), at(c, 0, .010, .020), .050, .036, c.F, .8); }
  // the trousers, straight and stopping at the shin, and what is below them
  for (const s of ['l', 'r']) { const t = R[s + 'Thigh'], h = R[s + 'Shin'], k = h.o, n = R.ankle[s], u = mul(h.U, -1), L = len(sub(n, k)); P.put(add(t.o, t.U, -.02), k, .070, .050, t.F, 1); P.put(at(t, 0, -.10, .012), at(t, 0, -.33, .010), .056, .040, t.F, 1); P.put(k, add(k, u, L * .47), .053, .0500, h.F, 1); }
  for (const [s, g] of [['l', 1], ['r', -1]]) { const h = R[s + 'Shin'], k = h.o, n = R.ankle[s], L = len(sub(n, k)), q = (t, x, z) => at(h, x, -L * t, z), f = R[s + 'Foot'];
    P.put(k, n, .036, .0250, h.F, 1); P.put(q(.12, -g * .010, -.018), q(.50, -g * .006, -.012), .034, .021, h.F, 1); P.put(q(.12, g * .012, -.014), q(.42, g * .008, -.010), .030, .020, h.F, 1); P.put(q(.55, 0, -.016), at(f, 0, .040, .002), .0125, .0120, h.F, 1); P.put(q(.985, -g * .021, .002), q(1.0, -g * .021, .002), .0105, .0105, h.F, 1); P.put(q(1, 0, .004), at(f, 0, .034, .055), .026, .020, h.F, 1); }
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
const settle = (f, p, h) => { for (let i = 0; i < 2; i++) { const g = slope(f, p), l = dot(g, g) || 1, d = clamp(f(p[0], p[1], p[2]) / l, -h * .7, h * .7); p = add(p, g, -d); } return p; };
export function normals(f, P, e) { const N = new Float32Array(P.length); for (let i = 0; i < P.length; i += 3) N.set(unit(slope(f, [P[i], P[i + 1], P[i + 2]], e)), i); return N; }
export function keep(M, ok) { const T = []; for (let i = 0; i < M.T.length; i += 3) { const v = j => { const k = M.T[i + j] * 3; return [M.P[k], M.P[k + 1], M.P[k + 2]]; }; if (ok(v(0), v(1), v(2))) T.push(M.T[i], M.T[i + 1], M.T[i + 2]); } // and only the corners that are left
  const to = new Int32Array(M.P.length / 3).fill(-1), P = [], U = T.map(i => { if (to[i] < 0) { to[i] = P.length / 3; P.push(M.P[i * 3], M.P[i * 3 + 1], M.P[i * 3 + 2]); } return to[i]; }); return { P: new Float32Array(P), T: new Uint32Array(U) }; }
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); }, wave = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u) * 2 - 1; };

// ---------- the parts that keep their shape, each in the frame of its bone ----------
const solid = (list, k) => { const P = new Pieces(list.length); for (const q of list) P.put(...q); return (x, y, z) => distance(P.d, 0, P.n, k, x, y, z); };
const X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1];
const pair = (a, b, ...r) => [[a, b, ...r], [[-a[0], a[1], a[2]], [-b[0], b[1], b[2]], ...r]];
export function headShape() {
  const base = solid([[[0, .032, -.020], [0, .036, .014], .082, .078, X, .90], [[0, .012, .032], [0, -.066, .055], .055, .024, X, .95], ...pair([.021, -.046, .016], [.018, -.050, .020], .031, .031), ...pair([.037, -.012, .050], [.034, -.018, .054], .022, .021), ...pair([.012, .030, .070], [.034, .029, .058], .017, .015), [[0, .052, .052], [0, .060, .044], .040, .040], [[-.006, -.080, .066], [.006, -.080, .066], .0145, .0145]], .010);
  const fine = solid([[[0, .020, .0855], [0, -.016, .1030], .0050, .0075, X, .95], [[0, -.018, .1035], [0, -.0195, .1025], .0088, .0088], ...pair([.0095, -.0215, .0915], [.0085, -.022, .0930], .0066, .0066), ...pair([.002, -.0425, .0865], [.0150, -.0465, .0785], .0052, .0034), ...pair([.002, -.0530, .0850], [.0130, -.0520, .0785], .0060, .0036)], .0035);
  const ears = solid([...pair([.0745, .010, -.012], [.0715, -.018, -.002], .0165, .0090, X, .42), ...pair([.079, .016, -.018], [.077, -.004, -.022], .0062, .0058)], .004), eyes = solid(pair([.0305, .0055, .0665], [.0305, .0055, .0660], .0128, .0128), .002);
  return (x, y, z) => { let d = base(x, y, z); const s = Math.hypot((Math.abs(x) - .0305) / 1.35, y - .0065, z - .098) - .0172; d = Math.max(d, -s) + .0035 * Math.exp(-((d + s) ** 2) / .00004) * .6; d = Math.min(d, eyes(x, y, z)); d = melt(d, fine(x, y, z), .0042); return melt(d, ears(x, y, z), .003); };
}
// A short crop with a heavy fringe pushed over to her right, the tops of the ears covered, the nape clear
const WHORL = [.022, .118, -.040];
export const hairline = a => { // how far down the hair comes, by how far round the head it is (0 at the front, + to her left, in radians)
  const b = Math.abs(a), left = a > 0 ? 1 : 0; const front = .046 + .016 * left * step(.15, .8, b) - .010 * (1 - left) * step(.1, .75, b), temple = -.020 + .004 * left, ear = .012, nape = -.050;
  let y = lerp(front, temple, step(.72, 1.06, b)); y = lerp(y, ear, step(1.28, 1.50, b)); y = lerp(y, -.024, step(1.86, 2.10, b)); y = lerp(y, nape, step(2.15, 2.75, b)); return y; };
export function hairShape() {
  const cap = solid([[[0, .040, -.024], [0, .046, .010], .0945, .0880, X, .915], [[0, .072, -.030], [.004, .076, .010], .060, .056, X, 1.0], [[0, .020, -.062], [0, -.010, -.058], .0600, .0430, X, 1.12], [[-.026, .074, .046], [.020, .078, .046], .044, .038], ...pair([.062, .020, .004], [.066, -.004, .010], .0170, .0110)], .012);
  return (x, y, z) => {
    const a = Math.atan2(x, z + .010), up = Math.atan2(x - WHORL[0], z - WHORL[2]), r = Math.hypot(x - WHORL[0], z - WHORL[2], (y - WHORL[1]) * .8), fan = up * 9 + r * 14, lock = wave(fan) * .6 + wave(fan * 2.3 + 7) * .4, low = step(.10, -.01, y);
    let d = cap(x, y, z) + .0030 * lock * step(.02, .07, r) + .0009 * wave(fan * 6.1 + 3);
    const b = Math.abs(a), s = a * 5.2 - y * 9 + wave(a * 2.6 + 11) * .55, tip = Math.abs((s - Math.floor(s)) * 2 - 1), jag = (b < 1.1 ? .024 : b < 1.9 ? .009 : .017) * (tip - .42) * (1 + .8 * wave(Math.floor(s) * 3.7)), cut = hairline(a) + jag - y; // the ends are in points
    d += .0060 * step(.028, 0, -cut) * (Math.abs(a) < 2.2 ? .5 : 1) * low; const q = (d + cut) * .5, w = Math.max(.0035 - Math.abs(d - cut), 0); void q; return Math.max(d, cut * .82) + w * w * .25 / .0035; };
}
// The same crop as a painter would block it in: some twenty locks laid from the whorl to the ends over a smaller cap, five of them the fringe, and each with an end of its own
export const LOCKS = []; { const put = (a, end, r, sweep, lift) => LOCKS.push({ a, end, r, sweep, lift });
  for (const [a, e, r, w, l] of [[-.98, .000, .0150, -.30, .004], [-.66, .012, .0165, -.34, .0065], [-.30, .024, .0175, -.36, .008], [.06, .034, .0170, -.34, .0085], [.40, .041, .0160, -.28, .0075], [.74, .030, .0150, -.14, .006], [1.04, .000, .0140, .02, .004]]) put(a, e, r, w, l); // the fringe, pushed over to her right
  for (const g of [1, -1]) for (const [a, e, r, w, l] of [[1.30, -.016, .0150, .06, .003], [1.58, .000, .0165, .10, .0035], [1.86, -.018, .0170, .10, .003], [2.14, -.042, .0170, .08, .003], [2.44, -.058, .0175, .06, .003], [2.76, -.064, .0175, .03, .0025]]) put(g * (a + (g > 0 ? .05 : -.02)), e + (g > 0 ? .004 : -.003), r, g * w, l); put(3.10, -.068, .0180, 0, .0025); }
export function hairLocks() {
  const list = [[[0, .036, -.024], [0, .040, .006], .0850, .0790, X, .915], [[0, .064, -.030], [.004, .066, .006], .057, .052, X, 1.0], [[0, .018, -.060], [0, -.012, -.056], .0560, .0410, X, 1.12], ...pair([.060, .020, .002], [.063, .000, .006], .0150, .0100)], tops = [];
  const on = (a, y) => { const t = clamp((.128 - y) / .20), up = Math.sqrt(Math.max(0, 1 - Math.max(0, (y - .030) / .102) ** 2)), low = y < .03 ? 1 - .24 * step(.03, -.08, y) * (Math.abs(a) > 1.9 ? 1 : .35) : 1; void t; const front = Math.max(0, Math.cos(a)); return [Math.sin(a) * .0905 * up * low, y, -.014 + Math.cos(a) * (.1000 + .0125 * front) * up * low]; }; // on the outside of her hair, at that angle and height
  for (const L of LOCKS) { const n = 5, P = []; for (let i = 0; i <= n; i++) { const t = i / n, a = L.a - L.sweep * (1 - t) * (1 - t), y = lerp(.122, L.end, t * t * .45 + t * .55), q = on(a, y), out = unit([Math.sin(a), 0, Math.cos(a)]); P.push([...add(i ? q : mixv(q, WHORL, .65), out, L.lift * step(.25, .85, t) - .006 + .004 * Math.sin(t * Math.PI) - .004 * step(.85, 1, t)), Math.sin(a)]); }
    const R = [.0090, .0150, .0172, .0165, .0120, .0032].map(r => r * L.r / .0165); for (let i = 0; i < n; i++) { const m = (L.a - L.sweep * (1 - (i + .5) / n) ** 2); tops.push([P[i].slice(0, 3), P[i + 1].slice(0, 3), R[i], R[i + 1], unit([Math.sin(m), .35 * (1 - i / n), Math.cos(m)]), .74]); } }
  const cap = solid(list, .012), locks = solid(tops, .0017);
  return (x, y, z) => { const a = Math.atan2(x, z + .010), c = Math.max(cap(x, y, z), (hairline(a) + .006 - y) * .82), l = locks(x, y, z); return melt(c, l, .0020); }; }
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
