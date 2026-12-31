// What moves on somebody besides the joints: the hair, which comes after the head on small springs, the eyes and lids, the fingers, and the ball of the foot. All of it as they go.
import { sub, add, mul, dot, cross, unit, clamp, lerp, step } from './skeleton.js';
import { CURL, handShape } from './shape.js';
import { Hands } from './hands.js';
const into = (F, v) => [dot(v, F.L), dot(v, F.U), dot(v, F.F)], hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
// four bunches of hair: the fringe, the left side, the back, the right side. how fast each swings (a second), how soon it is still, how much it gives. And from where on the head
const BUNCH = [[2.5, .26, 1.0], [2.1, .22, .9], [1.75, .24, .8], [2.25, .20, .9]], WAY = [[0, 0, .11], [.10, 0, 0], [0, 0, -.12], [-.10, 0, 0]];
const CHAINS = [handShape(1).chains, handShape(-1).chains];
export class Alive {
  constructor(o) { this.o = o; this.x = WAY.map(() => [0, 0, 0]); this.v = WAY.map(() => [0, 0, 0]); this.lag = new Float32Array(12); this.eyes = [0, 0, 0]; this.look = [0, 0]; this.since = 1.2; this.lid = 9; this.n = o.seed; this.was = null; } // o: loose, how much of the hair is free to swing; seed
  // f: the frame of the head. shift: how far the spot has gone since. jump: they have been put somewhere else
  step(f, shift, dt, jump) { this.d = dt; this.jump = jump;
    if (dt <= 0) return; const W = this.was, at = WAY.map(w => add(add(add(f.o, f.L, w[0]), f.U, .01), f.F, w[2])); if (!W || jump) { this.was = { at, v: WAY.map(() => [0, 0, 0]), a: WAY.map(() => [0, 0, 0]), F: f.F }; if (jump) this.v.forEach(v => v.fill(0)); return; }
    const k = 1 - Math.exp(-dt / .022); WAY.forEach((w, i) => { const v = mul(add(sub(at[i], W.at[i]), shift), 1 / dt), a = mul(sub(v, W.v[i]), 1 / dt); W.v[i] = v; W.a[i] = add(mul(W.a[i], 1 - k), a, k); W.at[i] = at[i];
      const [hz, z, give] = BUNCH[i], O = hz * 6.283, push = into(f, sub([0, -9.8, 0], mul(W.a[i], .8))), goal = [push[0], push[1] + 9.8, push[2]].map(c => clamp(c / (O * O) * .22 * give, -.06, .06)), x = this.x[i], u = this.v[i], n = Math.max(1, Math.ceil(dt * 240)), h = dt / n; for (let s = 0; s < n; s++) for (let d = 0; d < 3; d++) { u[d] += ((goal[d] - x[d]) * O * O - 2 * z * O * u[d]) * h; x[d] += u[d] * h; }
      const l = Math.hypot(...x), m = .024, c = (l > 1e-6 ? m * Math.tanh(l / m) / l : 1) * this.o.loose; for (let d = 0; d < 3; d++) this.lag[i * 3 + d] = x[d] * c; });
    // the eyes go ahead of the head: to where it will be in a fifth of a second. On a quick turn there is a blink, and otherwise every three seconds or so
    const t = into(f, mul(sub(f.F, W.F), 1 / dt)), q = 1 - Math.exp(-dt / .07); W.F = f.F; this.look[0] += (clamp(t[0] * .19, -1, 1) - this.look[0]) * q; this.look[1] += (clamp(t[1] * .17, -1, 1) - this.look[1]) * q; this.since += dt; this.lid += dt * 60; if (this.since > 2.6 + 2.6 * hash(this.n) || this.since > 1.4 && Math.hypot(t[0], t[1]) > 5.2) { this.since = 0; this.lid = -4.5; this.n++; }
    const d = this.lid; this.eyes = [this.look[0], this.look[1], d < 0 ? step(-4.5, -.5, d) : 1 - step(1, 9.5, d)]; }
  // the joints of both hands as they stand: three rows of four for the palm and for fifteen joints, twice. o: { two, asked, told, exact }, see hands.js, which says how they are held
  fingers(R, o) { const out = this.out ||= new Float32Array(32 * 12), X = (this.hands ||= new Hands()).step(R, this.d || 0, { ...o, fresh: this.jump }); X.forEach((T, i) => joints(T, i, out)); return out; }
}
// T: the numbers of one hand (hands.js), and after them how far each finger is swung from the knuckle by itself. si: 0 the left, 1 the right
function joints(T, si, out) {
  const C = CHAINS[si], g = si ? -1 : 1, one = clamp(T[8]); put(out, si * 16, ID4);
  C.forEach((c, i) => { let M; if (i < 4) { const q = clamp(lerp(T[i], [.02, .80, .87, .86][i], one), -.12, 1.4) - CURL[i], wide = [.16, .05, -.07, -.20][i] * T[7] + clamp(T[4], -.3, .3) * .35; M = turn(c[0], [0, 0, 1], wide * g); M = times(M, turn(c[0], [-1, 0, 0], q * 1.25 + (T[9 + i] || 0))); put(out, si * 16 + 1 + i * 3, M); M = times(M, turn(c[1], [-1, 0, 0], Math.max(q * 1.6, -CURL[i]))); put(out, si * 16 + 2 + i * 3, M); M = times(M, turn(c[2], [-1, 0, 0], Math.max(q, -.1))); put(out, si * 16 + 3 + i * 3, M); }
    else { const q = clamp(T[6], -.1, 1) - .30, ax = [0, -1, 0]; M = times(turn(c[0], ax, q * .7 * g), turn(c[0], [0, 0, 1], (-.10 - q * .25 + .50 * Math.min(0, T[7] + .12)) * g)); put(out, si * 16 + 13, M); const b = unit(cross(unit(sub(c[1], c[0])), [0, 0, 1])); M = times(M, turn(c[1], b, -q * .5 * g)); put(out, si * 16 + 14, M); M = times(M, turn(c[2], b, -q * .6 * g)); put(out, si * 16 + 15, M); } }); }
// where the knuckle and the three joints of every finger are then, in the frame of the wrist, the thumb last
const some = new Float32Array(32 * 12); export function fingersAt(T, si) { joints(T, si, some); return CHAINS[si].map((c, i) => c.map((p, n) => { if (!n) return p; const o = (si * 16 + i * 3 + n) * 12; return [0, 1, 2].map(r => some[o + r * 4] * p[0] + some[o + r * 4 + 1] * p[1] + some[o + r * 4 + 2] * p[2] + some[o + r * 4 + 3]); })); }
const ID4 = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0], put = (o, i, m) => o.set(m, i * 12);
const turn = (p, a, t) => { const c = Math.cos(t), s = Math.sin(t), k = 1 - c, [x, y, z] = a, r = [c + x * x * k, x * y * k - z * s, x * z * k + y * s, y * x * k + z * s, c + y * y * k, y * z * k - x * s, z * x * k - y * s, z * y * k + x * s, c + z * z * k]; const m = []; for (let i = 0; i < 3; i++) m.push(r[i * 3], r[i * 3 + 1], r[i * 3 + 2], p[i] - r[i * 3] * p[0] - r[i * 3 + 1] * p[1] - r[i * 3 + 2] * p[2]); return m; }; // round an axis through p
const times = (a, b) => { const m = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) m.push(a[i * 4] * b[j] + a[i * 4 + 1] * b[4 + j] + a[i * 4 + 2] * b[8 + j] + (j === 3 ? a[i * 4 + 3] : 0)); return m; };
// The foot on the floor. The joints give the heel and the tip of the toes. The ball goes down to the floor, the toes stay flat on it, and the heel is where it was. Gives how far the front of each foot is bent up
export function tread(R) { return ['l', 'r'].map(s => { const F = R[s + 'Foot'], toe = R.toe[s], A = R.ankle[s], heel = F.o, l = Math.hypot(toe[0] - heel[0], toe[2] - heel[2]) || .01, w = (1 - step(.028, .110, toe[1])) * step(.010, .070, heel[1] - toe[1]) * step(.03, .11, l) /* and not where the foot hangs straight down */; if (w < .002) return 0;
  const h = [(toe[0] - heel[0]) / l, 0, (toe[2] - heel[2]) / l], was = Math.asin(clamp(-F.F[1], -1, 1)), t = lerp(was, Math.asin(clamp((A[1] - (.012 + Math.max(0, toe[1] - .030))) / .1309, 0, .985)) - .529, w), f = [h[0] * Math.cos(t), -Math.sin(t), h[2] * Math.cos(t)], u = unit(add(F.U, f, -dot(F.U, f))), N = { F: f, U: u, L: cross(u, f) }; N.o = add(heel, sub(sub(A, add(mul(u, .066), f, .032)), heel), w); // turned about the ankle until the ball is down
  R[s + 'Foot'] = N; return Math.max(0, t) * w * .94; }); }
