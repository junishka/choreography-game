// The hands of somebody who has nothing in them. The game says of a hand how far it is shut and no more: open, in a dance and in the cab alike, so that every arm that was straight had the same flat star at its end.
// A hand is soft. It gets longer as the arm reaches, and the fingers close again as the elbow gives; it comes after the palm on small springs, the first finger soonest and the smallest last; at the end of an arm that hangs it is half shut, the thumb in; and it lies flat where somebody leans on it.
// In a dance there is more: the recording says how far the dancer's own fingers were shut, how far apart they were, and whether she pointed. It is known of two frames in three, and shakes, so it is smoothed, and believed as far as the tracker saw the hand (told). The painted figure has the same (../../../src/figure.js).
// What a hand is asked to do, to hold, to stop somebody, to walk on two fingers, it does as it is asked.
//   told(f)                       both hands at frame f of the recording, or null
//   new Hands().step(R, d, o)     nine numbers for each hand: how far the four fingers are shut, how far they drift to a side, whether it is leaned on, the thumb, how far the fingers are apart (-1 is together), whether it points
import { sub, dot, clamp, lerp, step } from './skeleton.js';
import { OPEN } from '../body.js';

const gauss = (v, s) => { const r = Math.ceil(s * 3), k = Array.from({ length: r + 1 }, (_, i) => Math.exp(-i * i / (2 * s * s))), n = v.length, o = new Float32Array(n); for (let i = 0; i < n; i++) { let a = 0, w = 0; for (let j = -r; j <= r; j++) { const q = i + j; if (q < 0 || q >= n) continue; const e = k[Math.abs(j)]; a += v[q] * e; w += e; } o[i] = a / w; } return o; };
let said; // of every frame, of each hand: shut, and how far that is believed; apart; pointing
function read(M) {
  if (!M?.fingers || !M.handConfidence) return null; const bytes = b => Uint8Array.from(atob(b), c => c.charCodeAt(0)), F = bytes(M.fingers), P = M.point ? bytes(M.point) : null, H = bytes(M.handConfidence), o = new Float32Array(M.frameCount * 12);
  for (const s of M.segments) { const n = s.end - s.start, at = s.start, known = (d, w, k) => { const v = new Float32Array(n), ok = new Float32Array(n), near = new Float32Array(n).fill(1e6); if (d) for (const back of [0, 1]) { let q = 0, a = 1e6; for (let j = 0; j < n; j++) { const i = back ? n - 1 - j : j, x = d[(at + i) * w + k]; if (x < 255) { q = x / 254; a = 0; ok[i] = 1; } else a++; if (a < near[i]) { near[i] = a; v[i] = q; } } } return [gauss(v, 2.4), gauss(ok, 3.5)]; }; // the nearest frame it is known of
    for (let h = 0; h < 2; h++) { const t = gauss(Float32Array.from({ length: n }, (_, i) => step(40, 130, H[(at + i) * 2 + h])), 3), [c, cw] = known(F, 4, h * 2), [a, aw] = known(F, 4, h * 2 + 1), [p, pw] = known(P, 2, h); for (let i = 0; i < n; i++) o.set([c[i], cw[i] * t[i], a[i], aw[i] * t[i], p[i], pw[i] * t[i]], ((at + i) * 2 + h) * 6); } }
  return o; }
export function told(f) { if (said === undefined) said = read(globalThis.MARKING_MOTION); if (!said || f == null) return null; const n = said.length / 12, a = clamp(Math.floor(f), 0, n - 1), b = Math.min(a + 1, n - 1), t = clamp(f - a); return [0, 1].map(h => Array.from({ length: 6 }, (_, k) => lerp(said[(a * 2 + h) * 6 + k], said[(b * 2 + h) * 6 + k], t))); }

// the three shapes it goes between. Long: the middle fingers a little lower than the first and the last, as a dancer has them
const LONG = [.06, .20, .23, .15], SOFT = [.26, .36, .42, .43], HANGS = [.36, .45, .52, .58], SPEED = [17, 15, 13.2, 11.6, 13, 14, 14, 12, 14];
export class Hands {
  constructor() { this.x = null; this.v = [0, 1].map(() => new Float64Array(13)); this.was = [null, null]; this.go = [[0, 0, 0], [0, 0, 0]]; }
  // two: what the game says of them (OPEN and SHUT in body.js). asked: how much each is asked for something, 0 to 1. told: the recording. fresh: somebody has been put somewhere else
  step(R, d, { two, asked, told, fresh, exact }) { // exact: numbers for the left hand that are taken as they are, and how much (sill.js)
    const goal = ['l', 'r'].map((s, i) => this.goal(R, s, i, d, two?.[i] || OPEN, asked?.[i] || 0, told?.[i], fresh)); for (const g of goal) g[0].push(0, 0, 0, 0); if (!this.x || fresh) { this.x = goal.map(g => Float64Array.from(g[0])); for (const v of this.v) v.fill(0); return this.x; }
    const n = Math.max(1, Math.ceil(d * 240)), h = d / n; goal.forEach(([g, quick], i) => { const x = this.x[i], v = this.v[i]; for (let j = 0; j < n; j++) for (let k = 0; k < 13; k++) { const w = (SPEED[k] || 14) * (1 + quick); v[k] += ((g[k] - x[k]) * w * w - 1.7 * w * v[k]) * h; x[k] += v[k] * h; } }); if (exact) for (let k = 0; k < 13; k++) { this.x[0][k] = lerp(this.x[0][k], exact.hand[k], exact.k); this.v[0][k] *= 1 - exact.k; } return this.x; }
  goal(R, s, i, d, two, asked, T, fresh) {
    const H = R[s + 'Hand'], F = R[s + 'Fore'], g = i ? -1 : 1, at = sub(H.o, R.chest.o), go = this.go[i], was = this.was[i]; if (d > 0) { const q = 1 - Math.exp(-d / .045); for (let k = 0; k < 3; k++) go[k] += ((was && !fresh ? clamp((at[k] - was[k]) / d, -6, 6) : 0) - go[k]) * q; this.was[i] = at; }
    const ext = step(1.45, 1.96, 1 + dot(R[s + 'Up'].U, F.U)), low = (1 - step(.09, .19, H.o[1])) * step(-.1, .4, -H.F[1]), hang = step(.72, .94, F.U[1]) * (1 - low), reach = clamp(ext * .7 + step(.2, 1.6, -dot(go, H.U)) * .45) * (1 - hang), drag = clamp(dot(go, H.F), -3, 3) * .07, side = clamp(dot(go, H.L) * g, -3, 3);
    const o = [0, 1, 2, 3].map(k => lerp(lerp(SOFT[k], LONG[k], reach), HANGS[k], hang) - drag * (1 + k * .14)); let thumb = lerp(lerp(.52, .40, reach), .66, hang) - drag * .4, apart = lerp(lerp(-.52, -.40, reach), -.66, hang), point = 0;
    if (T) { const [c, cw, a, aw, p, pw] = T, k = cw * .62 * (1 - hang * .5); for (let q = 0; q < 4; q++) o[q] = lerp(o[q], Math.min(.74, c * .85 + (o[q] - SOFT[1]) * .45), k); thumb += (c * .5 - .22) * k; apart += (a - .35) * .45 * aw; point = p * pw * .22 * (1 - low); } /* it takes a hand that is held up for one that points: so the first finger is only a little longer than the rest */
    for (let q = 0; q < 4; q++) o[q] = lerp(o[q], .05 + q * .025, low); thumb = lerp(thumb, .30, low); apart = lerp(apart, -.46, low); // on the floor they lie side by side: spread, they were the teeth of a comb from where we stand
    const off = Math.max(...two.slice(0, 4).map((v, q) => Math.abs(v - OPEN[q])), Math.abs(two[6] - OPEN[6]) * .5), w = Math.max(step(.02, .16, off), asked * (1 - hang)), P = [two[0] + .05, two[1] + .05, two[2] + .05, two[3] + .05, two[4], 0, two[6], (two[7] - .38) * 1.1 - .12, two[8]];
    return [[...o, side * -.03, low, thumb, apart, point].map((v, q) => lerp(v, P[q], w)), w]; } // and what it is asked it does at twice the speed
}
