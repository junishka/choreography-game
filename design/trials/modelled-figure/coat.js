// The hanging part of her coat: a sheet sewn on at the waist, buttoned down the front as far as the middle of the thigh and open below, that falls, swings and is pushed about by her legs.
// Position-based cloth: every point is moved on by its own speed and by gravity, then the lengths between points are put right, then nothing is inside a leg, her hips or the floor.
// The dance is a recording, so the coat's whole fall is worked out once when the page loads (60 poses a second) and read back: the bar can then be dragged anywhere and the coat is the same every time.
// step() is what it would cost to do it as she goes, for somebody the player moves: the page measures it.
import { add, sub, mul, dot, unit, at, clamp, lerp, step as ease } from './skeleton.js';
import { pieces, distance, slope, G, K, WAIST } from './shape.js';

export const N = 56, M = 22; // steps round, steps down
const COLS = N + 1, ROWS = M + 1, NP = COLS * ROWS, DROP = .0304, SHUT = 10, HZ = 60, SUB = 6, ITER = 2; // SHUT: the last row that is buttoned
export const SLIT = .20; // the front edge lies a little to her left of the middle, right over left
const round_ = s => s < .16 ? lerp(.775, 1.00, s / .16) : lerp(1.00, 1.46, (s - .16) / .50); // metres round at s metres below the waist
const id = (i, j) => i * COLS + j;

export class Coat {
  constructor(rest) { // rest: frames of the pose she was modelled in
    this.x = new Float32Array(NP * 3); this.p = new Float32Array(NP * 3); this.w = new Float32Array(NP).fill(1); this.out = new Float32Array(NP * 3); this.n = new Float32Array(NP * 3);
    const P = pieces(rest).d, f = (x, y, z) => distance(P, ...G.torso, K.torso, x, y, z), ring = a => this.reach(f, rest, a), A = [], L = [0]; const many = 720; for (let i = 0; i <= many; i++) A.push(ring(SLIT + i / many * Math.PI * 2)); for (let i = 1; i <= many; i++) L.push(L[i - 1] + Math.hypot(...sub(A[i], A[i - 1]))); this.angles = []; for (let j = 0, i = 0; j <= N; j++) { while (i < many && L[i] < j / N * L[many]) i++; this.angles.push(SLIT + i / many * Math.PI * 2); }
    this.waist = L[many]; const C = this.C = [], put = (a, b, l, soft) => C.push(a, b, l, soft), wide = i => (i ? round_(i * DROP) : this.waist) / N;
    for (let i = 0; i < ROWS; i++) for (let j = 0; j < COLS; j++) {
      if (i < M) put(id(i, j), id(i + 1, j), DROP, 0); if (j < N) put(id(i, j), id(i, j + 1), wide(i), .15);
      if (i < M && j < N) { const d = Math.hypot(DROP, wide(i + .5)); put(id(i, j), id(i + 1, j + 1), d, 2.2); put(id(i, j + 1), id(i + 1, j), d, 2.2); }
      if (i < M - 1) put(id(i, j), id(i + 2, j), DROP * 2, 3); if (j < N - 1) put(id(i, j), id(i, j + 2), wide(i) * 2, 9); if (j < N - 3) put(id(i, j), id(i, j + 4), wide(i) * 3.94, 26); if (i < M - 3) put(id(i, j), id(i + 4, j), DROP * 4, 12); /* wool: it bends in wide folds and not in small ones */ }
    for (let i = 1; i <= SHUT; i++) put(id(i, 0), id(i, N), 0, 0); for (let i = 1; i <= SHUT; i++) { put(id(i, 1), id(i, N - 1), wide(i) * 2, 6); }
    this.CA = new Int32Array(C.length / 4 * 2); this.CL = new Float32Array(C.length / 4 * 2); for (let k = 0; k < C.length / 4; k++) { this.CA[k * 2] = C[k * 4]; this.CA[k * 2 + 1] = C[k * 4 + 1]; this.CL[k * 2] = C[k * 4 + 2]; this.CL[k * 2 + 1] = C[k * 4 + 3]; }
    for (let j = 0; j < COLS; j++) this.w[j] = 0; this.now = this.was = null;
  }
  // from the middle of her waist outwards, until the surface of the coat above it
  reach(f, R, a) { const m = R.mid, p = R.pelvis, o = add(at(p, 0, WAIST - .93, 0), at(m, 0, WAIST - 1.16, 0)).map(v => v / 2), F = unit(add(p.F, m.F)), U = unit(add(p.U, m.U)), Lf = unit(sub(add(p.L, m.L), mul(U, dot(add(p.L, m.L), U)))), d = add(mul(Lf, Math.sin(a)), F, Math.cos(a)); let r = .26; for (let i = 0; i < 24; i++) { const q = add(o, d, r), v = f(...q); if (Math.abs(v) < 5e-4) break; r = Math.max(.03, r - v * .85); } return add(o, d, r); }
  // everything that pushes, for one pose
  body(R) {
    const P = pieces(R).d.slice(0, G.torso[1] * 12), f = (x, y, z) => distance(P, 0, G.torso[1], K.torso, x, y, z), top = new Float32Array(COLS * 3); this.angles.forEach((a, j) => top.set(this.reach(f, R, a), j * 3));
    const caps = [], cap = (a, b, ra, rb, hand) => caps.push(...a, ra, ...b, rb, hand ? 1 : 0); for (const s of ['l', 'r']) { const f = R[s + 'Foot']; cap(R[s + 'Thigh'].o, R.knee[s], .090, .0730); cap(R.knee[s], R.ankle[s], .0730, .0520); cap(at(f, 0, .02, 0), R.toe[s], .042, .036); }
    for (const s of ['l', 'r']) { const h = R[s + 'Hand']; cap(R.elbow[s], R.wrist[s], .046, .040, 1); cap(R.wrist[s], at(h, 0, -.13, .006), .030, .024, 1); }
    const o = R.pelvis, faces = new Float32Array(COLS * 3); this.angles.forEach((a, j) => { faces.set(add(mul(o.L, Math.sin(a)), o.F, Math.cos(a)), j * 3); }); return { P, top, caps: new Float32Array(caps), faces, down: mul(o.U, -1) };
  }
  begin(R) { const B = this.was = this.now = this.body(R); for (let i = 0; i < ROWS; i++) for (let j = 0; j < COLS; j++) { const k = id(i, j) * 3, r = i ? round_(i * DROP) / this.waist - 1 : 0; for (let d = 0; d < 3; d++) this.x[k + d] = this.p[k + d] = B.top[j * 3 + d] + B.faces[j * 3 + d] * r * .115 + (d === 1 ? -i * DROP * .97 : 0); } }
  step(R, dt = 1 / HZ) {
    this.was = this.now; const B = this.now = this.body(R), A = this.was, h = dt / SUB, { x, p, w, CA, CL } = this, top = new Float32Array(COLS * 3), caps = new Float32Array(B.caps.length), old = A.caps.slice(), P = new Float32Array(B.P.length), hold = Math.exp(-2.4 * h), nc = CL.length / 2, FAST = 2.6 * h, UP = 1.15 * h;
    for (let s = 1; s <= SUB; s++) {
      const t = s / SUB; for (let i = 0; i < top.length; i++) top[i] = lerp(A.top[i], B.top[i], t); for (let i = 0; i < caps.length; i++) caps[i] = lerp(A.caps[i], B.caps[i], t); for (let i = 0; i < P.length; i++) P[i] = lerp(A.P[i], B.P[i], t);
      for (let i = COLS; i < NP; i++) { // it is heavy wool and there is air in the way: beside her own movement it does not go faster than a coat does, and least of all upwards
        const k = i * 3, j = (i % COLS) * 3, bx = (B.top[j] - A.top[j]) / SUB, by = (B.top[j + 1] - A.top[j + 1]) / SUB, bz = (B.top[j + 2] - A.top[j + 2]) / SUB; let vx = (x[k] - p[k] - bx) * hold, vy = (x[k + 1] - p[k + 1] - by) * hold, vz = (x[k + 2] - p[k + 2] - bz) * hold; const l = Math.sqrt(vx * vx + vy * vy + vz * vz); if (l > FAST) { const q = (FAST + (l - FAST) * .55) / l; vx *= q; vy *= q; vz *= q; } if (vy > UP) vy = UP + (vy - UP) * .5; if (vy < -.06) vy = -.06;
        p[k] = x[k]; p[k + 1] = x[k + 1]; p[k + 2] = x[k + 2]; x[k] += vx + bx; x[k + 1] += vy + by - 9.8 * h * h; x[k + 2] += vz + bz; }
      for (let k = 0; k < COLS * 3; k++) { p[k] = x[k]; x[k] = top[k]; }
      for (let it = 0; it < ITER; it++) { for (let c = 0; c < nc; c++) { const a = CA[c * 2], b = CA[c * 2 + 1], wa = w[a], wb = w[b]; if (wa + wb === 0) continue; const i = a * 3, j = b * 3, dx = x[j] - x[i], dy = x[j + 1] - x[i + 1], dz = x[j + 2] - x[i + 2], l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6, q = (l - CL[c * 2]) / l / (wa + wb + CL[c * 2 + 1]); x[i] += dx * q * wa; x[i + 1] += dy * q * wa; x[i + 2] += dz * q * wa; x[j] -= dx * q * wb; x[j + 1] -= dy * q * wb; x[j + 2] -= dz * q * wb; }
        this.push(caps, old, P, B.faces, it); }
      old.set(caps);
    }
  }
  push(caps, old, P, faces, it) {
    const { x, p } = this, f = (a, b, c) => distance(P, 0, G.torso[1], K.torso, a, b, c);
    for (let i = 1; i < ROWS; i++) for (let j = 0; j < COLS; j++) {
      const k = id(i, j) * 3; let X = x[k], Y = x[k + 1], Z = x[k + 2]; const fx = faces[j * 3], fy = faces[j * 3 + 1], fz = faces[j * 3 + 2];
      if (it === 0 && i < 12) { const d = f(X, Y, Z) - .003; if (d < 0) { const g = slope(f, [X, Y, Z]), l = dot(g, g) || 1; X -= g[0] * d / l; Y -= g[1] * d / l; Z -= g[2] * d / l; for (let e = 0, q = [X, Y, Z]; e < 3; e++) p[k + e] += (q[e] - p[k + e]) * .25; } }
      for (let c = 0; c < caps.length; c += 9) {
        const ax = caps[c], ay = caps[c + 1], az = caps[c + 2], bx = caps[c + 4] - ax, by = caps[c + 5] - ay, bz = caps[c + 6] - az, bb = bx * bx + by * by + bz * bz, h = clamp(((X - ax) * bx + (Y - ay) * by + (Z - az) * bz) / bb), r = caps[c + 3] + (caps[c + 7] - caps[c + 3]) * h; let ux = X - ax - bx * h, uy = Y - ay - by * h, uz = Z - az - bz * h; const l2 = ux * ux + uy * uy + uz * uz; if (l2 >= r * r) continue;
        const hand = caps[c + 8], s = hand ? -1 : 1; let l = Math.sqrt(l2) || 1e-6, ox = fx * s, oy = fy * s, oz = fz * s; { const q = (ox * bx + oy * by + oz * bz) / bb; ox -= bx * q; oy -= by * q; oz -= bz * q; const m = Math.hypot(ox, oy, oz) || 1; ox /= m; oy /= m; oz /= m; } /* out the way that strand faces, across the bone: for a hand, in */
        const c0 = (ux * ox + uy * oy + uz * oz) / l; let nx = ux / l, ny = uy / l, nz = uz / l; const turn = c0 < .15 ? 1 : 0; let go = r - l; if (turn) { /* it has got through to the other side: straight out again */ nx = ox; ny = oy; nz = oz; const b = ux * ox + uy * oy + uz * oz; go = -b + Math.sqrt(Math.max(0, b * b - l2 + r * r)); go = Math.min(go, .006); }
        if (hand) go *= .35; X += nx * go; Y += ny * go; Z += nz * go; if (hand) continue;
        const mx = lerp(caps[c] - old[c], caps[c + 4] - old[c + 4], h), my = lerp(caps[c + 1] - old[c + 1], caps[c + 5] - old[c + 5], h), mz = lerp(caps[c + 2] - old[c + 2], caps[c + 6] - old[c + 6], h); let tx = X - p[k] - mx, ty = Y - p[k + 1] - my, tz = Z - p[k + 2] - mz; const tn = tx * nx + ty * ny + tz * nz; p[k] += (tx - nx * tn) * .10 + nx * tn * .6; p[k + 1] += (ty - ny * tn) * .10 + ny * tn * .6; p[k + 2] += (tz - nz * tn) * .10 + nz * tn * .6; }
      if (Y < .012) { Y = .012; p[k] += (X - p[k]) * .5; p[k + 2] += (Z - p[k + 2]) * .5; } x[k] = X; x[k + 1] = Y; x[k + 2] = Z; }
  }
  // the whole dance. poses(t): the frames at t, in thirtieths of a second. Gives back 60 a second, each of NP points
  static async whole(rest, count, poses, told, o) {
    const C = new this(rest, o), n = (count - 1) * 2 + 1, A = new Float32Array(n * NP * 3); let spent = 0; const now = () => performance.now(); C.begin(poses(0)); for (let i = 0; i < 90; i++) C.step(poses(0));
    for (let i = 0; i < n; i++) { const R = poses(i / 2), t = now(); C.step(R); spent += now() - t; A.set(C.x, i * NP * 3); if (i % 60 === 59) { told?.(i / n); await new Promise(r => setTimeout(r)); } }
    { const L = NP * 3, B = A.slice(), g = [1, 4, 6, 4, 1]; for (let i = 0; i < n; i++) for (let k = 0; k < L; k++) { let v = 0; for (let d = -2; d <= 2; d++) v += g[d + 2] * B[clamp(i + d, 0, n - 1) * L + k]; A[i * L + k] = v / 16; } } // a corner that was caught under a leg comes free in one step: over five it is a flick of the cloth and not a jump. It looks two sixtieths ahead, which only a recording allows
    return { A, n, hz: 60, cost: spent / n, coat: C };
  }
}
export { SHUT }; export const POINTS = NP, ACROSS = COLS, DOWN = ROWS;
