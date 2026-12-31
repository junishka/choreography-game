// The hanging part of her coat, the second time (the looks pass): the sheet of coat.js with four things put right.
//   which side of a leg a strand belongs on goes with the leg and not with her hips, so that a knee that comes up through a deep bend carries the cloth and does not come out of it
//   the cloth does not go through itself: two points that are not neighbours keep THICK apart
//   it bends more easily over a long fold, so that it falls from her seat in a bend and does not stand out behind her
//   on a raised leg it either slides off to the two sides (over: false) or stays lying on the leg (over: true)
import { sub, mul, dot, unit, at, clamp, lerp, step as ease } from './skeleton.js';
import { distance, slope, G, K } from './shape.js';
import { Coat, N, M, SHUT, ACROSS as COLS, DOWN as ROWS, POINTS as NP } from './coat.js';

const DROP = .0304, HZ = 60, SUB = 6, ITER = 2, id = (i, j) => i * COLS + j;
export const TRY = { long: 40, short: 6, wide: 60, side: -.05, cap: .010, hold: 2.4, air: .55, slip: .06, stay: .30, again: 2, thick: .026, fit: 9, shut: 10 };
export class Wool extends Coat {
  constructor(rest, o = {}) {
    super(rest); this.over = !!o.over; this.o = { ...TRY, ...o }; const { CA, CL } = this;
    for (let k = 0; k < CL.length / 2; k++) { const a = CA[k * 2], b = CA[k * 2 + 1], di = Math.abs((b / COLS | 0) - (a / COLS | 0)), dj = Math.abs(b % COLS - a % COLS); if (di === 4) CL[k * 2 + 1] = this.o.long; if (di === 2) CL[k * 2 + 1] = this.o.short; if (dj === 4 && !di) CL[k * 2 + 1] = this.o.wide; if (dj >= N - 2 && (a / COLS | 0) > this.o.shut) CL[k * 2 + 1] = 1e9; }
    // where each strand hangs beside each leg, in the frame of that bone: across and to the front
    this.begin(rest); this.beside = {}; for (const s of ['l', 'r']) for (const [n, row] of [['Thigh', 9], ['Shin', 17]]) { const f = rest[s + n], L = this.beside[s + n] = new Float32Array(COLS * 2); for (let j = 0; j < COLS; j++) { const k = id(row, j) * 3, v = sub([this.x[k], this.x[k + 1], this.x[k + 2]], f.o), a = dot(v, f.L), b = dot(v, f.F), l = Math.hypot(a, b) || 1; L[j * 2] = a / l; L[j * 2 + 1] = b / l; } }
    this.head = new Int32Array(8192); this.next = new Int32Array(NP); this.cell = new Int32Array(NP * 3); this.pairs = new Int32Array(60000); this.many = 0; this.was = this.now = null;
  }
  body(R) {
    const B = super.body(R), side = B.side = []; if (!this.beside) return B; // a strand's way out for each of the bones, in the scene
    for (const s of ['l', 'r']) for (const n of ['Thigh', 'Shin', 'Foot']) { const b = R[s + (n === 'Foot' ? 'Shin' : n)], L = this.beside[s + (n === 'Foot' ? 'Shin' : n)], o = new Float32Array(COLS * 3), up = this.over ? 0 : ease(.30, .80, 1 - dot(R[s + 'Thigh'].U, R.pelvis.U)) * ease(-.2, .3, -dot(R[s + 'Thigh'].U, R.pelvis.F)); for (let j = 0; j < COLS; j++) { const a = L[j * 2] + Math.sign(L[j * 2] || 1) * up * .5, c = L[j * 2 + 1] * (1 - up * .9), l = Math.hypot(a, c) || 1; for (let d = 0; d < 3; d++) o[j * 3 + d] = (b.L[d] * a + b.F[d] * c) / l; } side.push(o); }
    return B;
  }
  step(R, dt = 1 / HZ) {
    this.was = this.now; const B = this.now = this.body(R), A = this.was, h = dt / SUB, { x, p, w, CA, CL, o } = this, top = new Float32Array(COLS * 3), caps = new Float32Array(B.caps.length), old = A.caps.slice(), P = new Float32Array(B.P.length), hold = Math.exp(-o.hold * h), nc = CL.length / 2, FAST = 2.6 * h, UP = 1.15 * h;
    for (let s = 1; s <= SUB; s++) {
      const t = s / SUB; for (let i = 0; i < top.length; i++) top[i] = lerp(A.top[i], B.top[i], t); for (let i = 0; i < caps.length; i++) caps[i] = lerp(A.caps[i], B.caps[i], t); for (let i = 0; i < P.length; i++) P[i] = lerp(A.P[i], B.P[i], t);
      for (let i = COLS; i < NP; i++) {
        const k = i * 3, j = (i % COLS) * 3, bx = (B.top[j] - A.top[j]) / SUB, by = (B.top[j + 1] - A.top[j + 1]) / SUB, bz = (B.top[j + 2] - A.top[j + 2]) / SUB; let vx = (x[k] - p[k] - bx) * hold, vy = (x[k + 1] - p[k + 1] - by) * hold, vz = (x[k + 2] - p[k + 2] - bz) * hold; const l = Math.sqrt(vx * vx + vy * vy + vz * vz); if (l > FAST) { const q = (FAST + (l - FAST) * o.air) / l; vx *= q; vy *= q; vz *= q; } if (vy > UP) vy = UP + (vy - UP) * .5; if (vy < -.06) vy = -.06;
        p[k] = x[k]; p[k + 1] = x[k + 1]; p[k + 2] = x[k + 2]; x[k] += vx + bx; x[k + 1] += vy + by - 9.8 * h * h; x[k + 2] += vz + bz; }
      for (let k = 0; k < COLS * 3; k++) { p[k] = x[k]; x[k] = top[k]; }
      if (s % 2) this.near();
      for (let it = 0; it < ITER; it++) {
        for (let c = 0; c < nc; c++) { const a = CA[c * 2], b = CA[c * 2 + 1], wa = w[a], wb = w[b]; if (wa + wb === 0) continue; const i = a * 3, j = b * 3, dx = x[j] - x[i], dy = x[j + 1] - x[i + 1], dz = x[j + 2] - x[i + 2], l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6, q = (l - CL[c * 2]) / l / (wa + wb + CL[c * 2 + 1]); x[i] += dx * q * wa; x[i + 1] += dy * q * wa; x[i + 2] += dz * q * wa; x[j] -= dx * q * wb; x[j + 1] -= dy * q * wb; x[j + 2] -= dz * q * wb; }
        this.push2(caps, old, P, B, it); for (let q = 0; q < o.again; q++) this.apart(); }
      old.set(caps); }
  }
  // no point nearer to another than the cloth is thick. near(): who could come so close before it is asked again; apart(): puts them right
  near() {
    const { x, head, next, cell, o } = this, r = o.thick + .022, inv = 1 / r, hash = (a, b, c) => ((a * 73856093) ^ (b * 19349663) ^ (c * 83492791)) & 8191, L = this.pairs; let n = 0; head.fill(-1);
    for (let i = COLS; i < NP; i++) { const k = i * 3, a = Math.floor(x[k] * inv), b = Math.floor(x[k + 1] * inv), c = Math.floor(x[k + 2] * inv), ri = i / COLS | 0, ci = i % COLS, h = hash(a, b, c); cell[k] = a; cell[k + 1] = b; cell[k + 2] = c;
      for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) for (let q = -1; q <= 1; q++) for (let j = head[hash(a + u, b + v, c + q)]; j >= 0; j = next[j]) { const m = j * 3; if (cell[m] !== a + u || cell[m + 1] !== b + v || cell[m + 2] !== c + q) continue; const rj = j / COLS | 0, cj = j % COLS; let dc = Math.abs(ci - cj); if (Math.min(ri, rj) <= this.o.shut + 1) dc = Math.min(dc, N - dc); if (Math.abs(ri - rj) <= 2 && dc <= 2) continue;
        const dx = x[m] - x[k], dy = x[m + 1] - x[k + 1], dz = x[m + 2] - x[k + 2]; if (dx * dx + dy * dy + dz * dz < r * r && n < L.length - 1) { L[n++] = k; L[n++] = m; } }
      next[i] = head[h]; head[h] = i; }
    this.many = n;
  }
  apart() {
    const { x, p, pairs: L, many } = this, r = this.o.thick; for (let q = 0; q < many; q += 2) { const k = L[q], m = L[q + 1], dx = x[m] - x[k], dy = x[m + 1] - x[k + 1], dz = x[m + 2] - x[k + 2], l2 = dx * dx + dy * dy + dz * dz; if (l2 >= r * r || l2 < 1e-12) continue; const l = Math.sqrt(l2), g = (r - l) / l * .5; x[k] -= dx * g; x[k + 1] -= dy * g; x[k + 2] -= dz * g; x[m] += dx * g; x[m + 1] += dy * g; x[m + 2] += dz * g;
      for (let d = 0; d < 3; d++) { const va = x[k + d] - p[k + d], vb = x[m + d] - p[m + d], e = (va - vb) * .15; p[k + d] += e; p[m + d] -= e; } } // and where they touch they go along with each other
  }
  push2(caps, old, P, B, it) {
    const { x, p, o } = this, f = (a, b, c) => distance(P, 0, G.torso[1], K.torso, a, b, c), faces = B.faces;
    for (let i = 1; i < ROWS; i++) for (let j = 0; j < COLS; j++) {
      const k = id(i, j) * 3; let X = x[k], Y = x[k + 1], Z = x[k + 2];
      let off = 1; if (it === 0 && i < 14) { const d = f(X, Y, Z) - .004; off = d; if (d < 0) { const g = slope(f, [X, Y, Z]), l = dot(g, g) || 1; X -= g[0] * d / l; Y -= g[1] * d / l; Z -= g[2] * d / l; for (let e = 0, q = [X, Y, Z]; e < 3; e++) p[k + e] += (q[e] - p[k + e]) * .25; } }
      for (let c = 0, n = 0; c < caps.length; c += 9, n++) {
        const ax = caps[c], ay = caps[c + 1], az = caps[c + 2], bx = caps[c + 4] - ax, by = caps[c + 5] - ay, bz = caps[c + 6] - az, bb = bx * bx + by * by + bz * bz, h = clamp(((X - ax) * bx + (Y - ay) * by + (Z - az) * bz) / bb), r = caps[c + 3] + (caps[c + 7] - caps[c + 3]) * h; let ux = X - ax - bx * h, uy = Y - ay - by * h, uz = Z - az - bz * h; const l2 = ux * ux + uy * uy + uz * uz; if (off < 1 && !caps[c + 8]) off = Math.min(off, Math.sqrt(l2) - r); if (l2 >= r * r) continue;
        const hand = caps[c + 8], S = hand ? faces : B.side[n], s = hand ? -1 : 1; let l = Math.sqrt(l2) || 1e-6, ox = S[j * 3] * s, oy = S[j * 3 + 1] * s, oz = S[j * 3 + 2] * s; { const q = (ox * bx + oy * by + oz * bz) / bb; ox -= bx * q; oy -= by * q; oz -= bz * q; const m = Math.hypot(ox, oy, oz) || 1; ox /= m; oy /= m; oz /= m; }
        const c0 = (ux * ox + uy * oy + uz * oz) / l; let nx = ux / l, ny = uy / l, nz = uz / l, go = r - l; if (c0 < o.side) { nx = ox; ny = oy; nz = oz; const b = ux * ox + uy * oy + uz * oz; go = Math.min(-b + Math.sqrt(Math.max(0, b * b - l2 + r * r)), o.cap); }
        if (hand) go *= .35; X += nx * go; Y += ny * go; Z += nz * go; if (hand) continue; const drag = this.over ? o.stay : o.slip;
        const mx = lerp(caps[c] - old[c], caps[c + 4] - old[c + 4], h), my = lerp(caps[c + 1] - old[c + 1], caps[c + 5] - old[c + 5], h), mz = lerp(caps[c + 2] - old[c + 2], caps[c + 6] - old[c + 6], h); let tx = X - p[k] - mx, ty = Y - p[k + 1] - my, tz = Z - p[k + 2] - mz; const tn = tx * nx + ty * ny + tz * nz; p[k] += (tx - nx * tn) * drag + nx * tn * .6; p[k + 1] += (ty - ny * tn) * drag + ny * tn * .6; p[k + 2] += (tz - nz * tn) * drag + nz * tn * .6; }
      if (it === 0 && i <= o.fit) { const far = off - .006 - .0035 * i; if (far > 0) { const g = slope(f, [X, Y, Z]), l = Math.hypot(...g) || 1, q = far * .6 / l; X -= g[0] * q; Y -= g[1] * q; Z -= g[2] * q; for (let e = 0; e < 3; e++) p[k + e] -= g[e] * q * .9; } } // over the hips it is cut to fit: it does not roll up round her waist when a leg goes up
      if (Y < .012) { Y = .012; p[k] += (X - p[k]) * .5; p[k + 2] += (Z - p[k + 2]) * .5; } x[k] = X; x[k + 1] = Y; x[k + 2] = Z; }
  }
}
