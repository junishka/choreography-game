// From the tracked joints to frames: where every bone is and which way it is turned. Metres, +x audience right, +y up, +z to the audience.
// A frame is { o, L, U, F }: an origin and three unit axes. L is to her own left, U is up (along a limb it points back towards the body), F is forward.
// Two points say where a bone goes and not how it is rolled, so each limb takes its roll from the best evidence there is (the bend of the elbow and the knee, the foot, the palm),
// smoothed over the whole dance once, when the page loads. The tracker gives no twist of the forearm or the thigh, and nothing here pretends that it does.
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len = a => Math.hypot(a[0], a[1], a[2]);
export const unit = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, mixv = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], flat = (v, ax) => add(v, ax, -dot(v, ax));
export const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lerp = (a, b, t) => a + (b - a) * t, step = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const turnTo = (a, b, v) => { const c = cross(a, b), d = dot(a, b), k = 1 / (1 + d + 1e-6), x = cross(c, v); return add(add(v, x), cross(c, x), k); }; // v carried by the shortest turn that takes a to b
export const at = (f, x, y, z) => [f.o[0] + f.L[0] * x + f.U[0] * y + f.F[0] * z, f.o[1] + f.L[1] * x + f.U[1] * y + f.F[1] * z, f.o[2] + f.L[2] * x + f.U[2] * y + f.F[2] * z];
const frame = (o, U, F) => { const f = unit(flat(F, U)); return { o, U, F: f, L: cross(U, f) }; };

export const NAMES = ['pelvis', 'mid', 'chest', 'neck', 'head', 'lUp', 'lFore', 'lHand', 'rUp', 'rFore', 'rHand', 'lThigh', 'lShin', 'lFoot', 'rThigh', 'rShin', 'rFoot'];
export const ID = Object.fromEntries(NAMES.map((n, i) => [n, i]));
const ROLL = ['pelvis', 'chest', 'head', 'lUp', 'lFore', 'lHand', 'rUp', 'rFore', 'rHand', 'lThigh', 'lShin', 'lFoot', 'rThigh', 'rShin', 'rFoot'];

// which way each bone's front faces, as well as one pose can say it
function evidence(g) {
  const E = {}, pU = unit(sub(g('spine'), g('pelvis'))), cU = unit(sub(g('neck'), g('spine'))), pL = unit(flat(sub(g('lHip'), g('rHip')), pU)), cL = unit(flat(sub(g('lShoulder'), g('rShoulder')), cU));
  const pF = E.pelvis = cross(pL, pU), cF = E.chest = cross(cL, cU), into = v => [dot(v, cL), dot(v, cU), dot(v, cF)], out = v => add(add(mul(cL, v[0]), cU, v[1]), cF, v[2]);
  { const F = unit(sub(g('nose'), g('head'))), e = unit(flat(sub(g('lEar'), g('rEar')), F)); E.head = F; E.crown = cross(F, e); }
  for (const [S, s] of [['l', 1], ['r', -1]]) {
    const a = g(S + 'Shoulder'), e = g(S + 'Elbow'), w = g(S + 'Wrist'), u = unit(sub(e, a)), f = unit(sub(w, e)), rest = [s * .82, -.57, 0], prior = out(turnTo(unit(rest), into(u), [0, 0, 1])), v = flat(f, u), b = len(v), up = unit(add(mul(unit(v), step(.12, .5, b)), flat(prior, u), .25 + .75 * (1 - step(.12, .5, b)))); E[S + 'Up'] = up;
    const along = unit(add(unit(sub(g(S + 'Hand'), w)), f, .25)), i = sub(g(S + 'Index'), w), p = sub(g(S + 'Pinky'), w), palm = unit(mul(cross(unit(p), unit(i)), s)); /* the way the inside of the hand faces */ E[S + 'Hand'] = palm; E[S + 'Along'] = along;
    E[S + 'Fore'] = unit(add(flat(mul(cross(u, unit(v)), 0), f), turnTo(u, f, up)));
    const h = g(S + 'Hip'), k = g(S + 'Knee'), n = g(S + 'Ankle'), t = unit(sub(k, h)), c = unit(sub(n, k)), fd = unit(sub(g(S + 'Toe'), g(S + 'Heel'))), front = turnTo(mul(pU, -1), t, pF), kn = flat(c, t), kb = len(kn), W = step(.1, .5, kb) * step(-.1, .5, -dot(unit(kn), front)); /* a knee the tracker has bent backwards says nothing */
    const T = E[S + 'Thigh'] = unit(add(add(mul(unit(kn), -W), front, .6), flat(fd, t), .25 * (1 - W))); E[S + 'Shin'] = unit(add(flat(fd, c), turnTo(t, c, T), .7));
    E[S + 'Foot'] = unit(flat(sub(n, mixv(g(S + 'Heel'), g(S + 'Toe'), .25)), fd)); // up off the instep
  }
  return E;
}
const KEYS = [...ROLL, 'crown', 'lAlong', 'rAlong'];
export class Skeleton {
  // frames(i, out): the joints of frame i, i from 0 to n - 1, in metres about the spot she stands on
  constructor(names, n, joints) {
    this.J = Object.fromEntries(names.map((k, i) => [k, i * 3])); this.n = n; const K = KEYS.length * 3, raw = new Float32Array(n * K), q = new Float32Array(names.length * 3); this.K = K;
    for (let i = 0; i < n; i++) { joints(i, q); const E = evidence(this.get(q)); KEYS.forEach((k, j) => raw.set(E[k], i * K + j * 3)); }
    const S = this.roll = new Float32Array(n * K), G = [1, .84, .5, .21, .06]; // the tracker's own shake is in the roll more than anywhere: two frames either way
    for (let i = 0; i < n; i++) for (let j = 0; j < K; j++) { let s = 0, w = 0; for (let d = -4; d <= 4; d++) { const k = clamp(i + d, 0, n - 1), g = G[Math.abs(d)]; s += raw[k * K + j] * g; w += g; } S[i * K + j] = s / w; }
  }
  get(q) { return n => { const i = this.J[n]; return [q[i], q[i + 1], q[i + 2]]; }; }
  // all the frames of a pose. f: which frame of the dance it is, with its fraction; without one the pose speaks for itself (the pose the body was made in)
  frames(q, f) {
    const g = this.get(q); let E; if (f == null) E = evidence(g); else { const i = clamp(Math.floor(f), 0, this.n - 1), j = Math.min(i + 1, this.n - 1), t = f - i, K = this.K; E = {}; KEYS.forEach((k, n) => { E[k] = [0, 1, 2].map(d => lerp(this.roll[i * K + n * 3 + d], this.roll[j * K + n * 3 + d], t)); }); }
    const P = g('pelvis'), C = g('chest'), N = g('neck'), H = g('head'), S = mixv(g('spine'), mixv(P, C, .5), .35), pU = unit(sub(S, P)), cU = unit(sub(C, S)), R = {}; // one point for the whole back overstates the bend: it is shared out
    R.pelvis = frame(P, pU, E.pelvis); R.chest = frame(C, unit(add(cU, unit(sub(N, C)), .35)), E.chest); R.mid = frame(S, unit(add(pU, cU)), add(R.pelvis.F, R.chest.F));
    { const F = unit(E.head), U = unit(flat(E.crown, F)); R.head = { o: H, F, U, L: cross(U, F) }; const nb = at(R.chest, 0, .045, -.018), nU = unit(sub(at(R.head, 0, -.02, -.012), nb)); R.neck = frame(nb, nU, add(R.chest.F, R.head.F)); }
    for (const s of ['l', 'r']) {
      const a = g(s + 'Shoulder'), e = g(s + 'Elbow'), w = g(s + 'Wrist'), h = g(s + 'Hip'), k = g(s + 'Knee'), n = g(s + 'Ankle'), he = g(s + 'Heel'), to = g(s + 'Toe');
      R[s + 'Up'] = frame(a, unit(sub(a, e)), E[s + 'Up']); R[s + 'Fore'] = frame(e, unit(sub(e, w)), E[s + 'Fore']); R[s + 'Hand'] = frame(w, unit(mul(E[s + 'Along'], -1)), E[s + 'Hand']);
      R[s + 'Thigh'] = frame(h, unit(sub(h, k)), E[s + 'Thigh']); R[s + 'Shin'] = frame(k, unit(sub(k, n)), E[s + 'Shin']); const F = unit(sub(to, he)), U = unit(flat(E[s + 'Foot'], F)); R[s + 'Foot'] = { o: he, F, U, L: cross(U, F) };
    }
    R.wrist = { l: g('lWrist'), r: g('rWrist') }; R.elbow = { l: g('lElbow'), r: g('rElbow') }; R.knee = { l: g('lKnee'), r: g('rKnee') }; R.ankle = { l: g('lAnkle'), r: g('rAnkle') }; R.toe = { l: g('lToe'), r: g('rToe') }; return R;
  }
}
// the pose the body is modelled in: upright, the arms well out from the sides so that the armpits are open, the feet a little apart
export function restJoints(names) {
  const q = new Float32Array(names.length * 3), J = Object.fromEntries(names.map((k, i) => [k, i * 3])), set = (n, x, y, z) => q.set([x, y, z], J[n]); set('pelvis', 0, .93, 0); set('spine', 0, 1.16, 0); set('chest', 0, 1.39, 0); set('neck', 0, 1.526, -.012); set('head', 0, 1.614, .004); set('nose', 0, 1.600, .118); set('lEar', .074, 1.614, .004); set('rEar', -.074, 1.614, .004);
  for (const [S, s] of [['l', 1], ['r', -1]]) {
    const u = [s * .80, -.60, 0], f = [s * .79, -.60, .10], a = [s * .15, 1.39, 0], e = add(a, unit(u), .265), w = add(e, unit(f), .245), h = unit(f); set(S + 'Shoulder', ...a); set(S + 'Elbow', ...e); set(S + 'Wrist', ...w); set(S + 'Hand', ...add(w, h, .075));
    const side = [0, 0, 1], palm = unit(cross(side, h)); /* thumbs to the front, the palms down */ void palm; const i = add(add(w, h, .08), side, .03), p = add(add(w, h, .074), side, -.03), t = add(add(w, h, .04), side, .042); set(S + 'Index', ...i); set(S + 'Pinky', ...p); set(S + 'Thumb', ...t);
    set(S + 'Hip', s * .092, .93, 0); set(S + 'Knee', s * .096, .529, .012); set(S + 'Ankle', s * .098, .138 - .055, -.004); set(S + 'Heel', s * .098, .018, -.036); set(S + 'Toe', s * .112, .016, .163);
  }
  return q;
}
