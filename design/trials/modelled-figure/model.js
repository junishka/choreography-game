// The parts of her as meshes, made once when the page loads: which bones carry each corner, and what each part is of. ink.js draws them.
import { add, sub, mul, dot, cross, len, unit, mixv, at, clamp, lerp, step, ID, NAMES } from './skeleton.js';
import { pieces, distance, melt, nets, normals, keep, slope, G, K, NECKLINE, WAIST, headShape, hairShape, hairLocks, handShape, shoeShape } from './shape.js';
import { N as ROUND, M as LONG } from './coat.js';

export const OF = { coat: 1, lining: 2, tunic: 3, skin: 4, hair: 5, trousers: 6, shoes: 7 };
// the parts that get a line round them where one lies in front of another. The coat above and below the waist is one part
const PART = { coat: 1, collar: 2, inner: 3, head: 4, hair: 5, lHand: 6, rHand: 7, lLeg: 8, rLeg: 9, lShin: 10, rShin: 11, lShoe: 12, rShoe: 13 };
export const V_LOW = 1.215, V_TOP = 1.445, V_WIDE = .066; // the opening of the coat: where it ends below, where it meets the collar, and how far it is from the middle there

export function build(R) { // R: frames of the pose she is modelled in
  const d = pieces(R).d, f = (g, k) => (x, y, z) => distance(d, ...G[g], k, x, y, z), torso = f('torso', K.torso), arm = { l: f('lArm', K.arm), r: f('rArm', K.arm) }, coat = (x, y, z) => melt(torso(x, y, z), (x > 0 ? arm.l : arm.r)(x, y, z), K.joinArm), parts = [];
  const local = (F, p) => { const v = sub(p, F.o); return [dot(v, F.L), dot(v, F.U), dot(v, F.F)]; };
  // how much of each bone. The back is shared between hips, waist and chest by height; an arm by how far along it is
  const trunk = y => { const a = step(.98, 1.14, y), b = step(1.16, 1.33, y); return [[ID.pelvis, (1 - a)], [ID.mid, a * (1 - b)], [ID.chest, a * b]]; };
  const armOf = p => { const s = p[0] > 0 ? 'l' : 'r', x = Math.abs(p[0]) > .04 ? torso(...p) - arm[s](...p) : -1, w = step(-.028, .050, x), q = local(R[s + 'Fore'], p), t = -q[1], e = step(-.035, .035, t); return { s, w, e, t, q, x }; };
  const joinedBy = p => { const a = torso(...p), b = arm[p[0] > 0 ? 'l' : 'r'](...p); return [1 - step(.030, .085, Math.abs(a - b)), b < a ? 1 : 0]; };
  const four = L => { L = L.filter(q => q[1] > .001).sort((a, b) => b[1] - a[1]).slice(0, 4); const s = L.reduce((a, q) => a + q[1], 0); while (L.length < 4) L.push([0, 0]); return L.map(q => [q[0], q[1] / s]); };
  const soft = (name, M, Nm, o) => { // o.bones(p), o.join(p) -> [s, own], o.iso(i), o.hold(i)
    const n = M.P.length / 3, I = new Uint8Array(n * 4), W = new Float32Array(n * 4), S = new Float32Array(n * 4), A = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const p = [M.P[i * 3], M.P[i * 3 + 1], M.P[i * 3 + 2]], B = four(o.bones(p, i)); B.forEach(([b, w], j) => { I[i * 4 + j] = b; W[i * 4 + j] = w; }); const [s, own] = o.join ? o.join(p) : [0, 0]; S.set([s, own, o.iso ? o.iso(i) : 0, o.hold ? o.hold(i) : 1], i * 4); if (o.along) A.set(o.along(p), i * 3); }
    parts.push({ name, kind: 1, P: M.P, T: M.T, N: Nm, I, W, S, A, of: OF[o.of], back: o.back ? OF[o.back] : OF[o.of], part: PART[o.part || name], groups: o.groups, two: !!o.two }); };
  const rigid = (name, bone, shape, lo, hi, h, o) => { const M = nets(shape, lo, hi, h, o.steep), n = M.P.length / 3; parts.push({ name, kind: 0, bone: ID[bone], P: M.P, T: M.T, N: normals(shape, M.P, o.e || h * .8), of: OF[o.of], back: OF[o.of], part: PART[o.part || name], n, when: o.when }); };

  // which joint of which finger carries each corner of a hand: the palm is 0, then three to a finger, the thumb last
  const fingers = (q, chains, from) => { const n = q.n, I = q.I = new Uint8Array(n * 4), W = q.W = new Float32Array(n * 4), off = (p, a, b) => { const d = sub(b, a), t = clamp(dot(sub(p, a), d) / dot(d, d)); return len(sub(p, add(a, d, t))); }; for (let i = 0; i < n; i++) { const p = [q.P[i * 3], q.P[i * 3 + 1], q.P[i * 3 + 2]]; let best = 0, D = 1e9; chains.forEach((C, c) => { for (let k = 0; k < 3; k++) { const e = off(p, C[k], C[k + 1]); if (e < D) { D = e; best = c; } } });
      const C = chains[best], u = k => { const a = sub(C[k + 1], C[k]), b = k ? sub(C[k], C[k - 1]) : a; return dot(sub(p, C[k]), unit(add(unit(a), unit(b)))); }, e = [.0065, .0045, .0040].map((r, k) => step(-r, r, u(k))), B = [[from, 1 - e[0]], [from + 1 + best * 3, e[0] * (1 - e[1])], [from + 2 + best * 3, e[0] * e[1] * (1 - e[2])], [from + 3 + best * 3, e[0] * e[1] * e[2]]]; B.forEach(([b, w], k) => { I[i * 4 + k] = b; W[i * 4 + k] = w; }); } };

  // the coat above the waist, with its sleeves
  const bonesOf = p => { const a = armOf(p), s = a.s; return [...trunk(p[1]).map(([b, w]) => [b, w * (1 - a.w)]), [ID[s + 'Up'], a.w * (1 - a.e)], [ID[s + 'Fore'], a.w * a.e]]; }, coatGroups = { a: G.torso, l: G.lArm, r: G.rArm, ka: K.torso, kb: K.arm, kj: K.joinArm };
  const along = p => { const a = armOf(p); return [a.t, Math.atan2(a.q[0] * (a.s === 'l' ? 1 : -1), a.q[2]), a.w]; };
  { let M = nets(coat, [-.62, 1.05, -.2], [.62, 1.53, .2], .0085); const cuff = p => { const a = armOf(p); return a.t > .232 && a.w > .5; }; M = keep(M, (a, b, c) => Math.max(a[1], b[1], c[1]) > WAIST - .004 && !(cuff(a) && cuff(b) && cuff(c)) && !([a, b, c].every(p => p[1] > NECKLINE + .002 && Math.hypot(p[0] / 1.1, p[2] + .012) < .085)));
    soft('coat', M, normals(coat, M.P, .003), { bones: bonesOf, join: joinedBy, along, of: 'coat', back: 'lining', part: 'coat', groups: coatGroups, two: true }); }

  // the collar, stood up at the back of the neck and folded over, and the two fronts folded back
  { const P = [], T = [], iso = [], hold = [], nu = 64, nv = 12, put = (p, i, h) => { P.push(...p); iso.push(i); hold.push(h); }, snap = (p, i, n = 5) => { for (let k = 0; k < n; k++) { const g = slope(coat, p), l = dot(g, g) || 1; p = add(p, g, -clamp((coat(...p) - i) / l, -.02, .02)); } return p; }, grid = (o, a, b) => { for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const k = o + i * (b + 1) + j; T.push(k, k + b + 1, k + 1, k + 1, k + b + 1, k + b + 2); } };
    for (let i = 0; i <= nu; i++) { const u = i / nu * 2 - 1, a = u * 2.42, b = Math.abs(u), n = [Math.sin(a), 0, -Math.cos(a)], base = [n[0] * lerp(.060, .067, step(.4, 1, b)), lerp(1.470, V_TOP - .006, step(.35, 1, b)), -.016 + n[2] * .056 + step(.6, 1, b) * .012], wide = lerp(.062, .070, step(.45, .95, b)) * (1 - .10 * step(.90, 1, b)), out = unit([n[0], 0, n[2]]);
      for (let j = 0; j <= nv; j++) { const v = j / nv, up = lerp(.030, .016, step(.5, 1, b)); if (v <= .42) { const q = v / .42; put(add(add(base, out, -.001 + .010 * q * q), [0, 1, 0], up * Math.sin(q * Math.PI * .52)), 0, 0); } else { const q = (v - .42) / .58; let p = add(add(base, out, .009 + wide * q + .004 * Math.sin(q * Math.PI)), [0, 1, 0], lerp(up, -.020, q)); p = mixv(p, snap(p, .0085 + .010 * (1 - q)), step(.10, .55, q)); put(p, .0085 + .010 * (1 - q), step(.35, .85, q)); } } }
    grid(0, nu, nv);
    for (const s of [1, -1]) { const o = P.length / 3, nt = 26, nw = 9; for (let i = 0; i <= nt; i++) { const t = i / nt, y = lerp(V_LOW - .012, V_TOP - .010, t), in_ = V_WIDE * Math.pow(t, .92) * .97 + (1 - t) * .016 * (s > 0 ? 1 : -.4), w = .006 + .074 * Math.pow(step(0, .92, t), .85); for (let j = 0; j <= nw; j++) { const q = j / nw, y2 = y + q * (.012 * t - .020 * step(.86, 1, t)) + Math.sin(q * Math.PI) * .004 * step(.8, 1, t); let p = [s * (in_ + w * q), y2, .16]; for (let k = 0; k < 14; k++) p = add(p, [0, 0, 1], -(coat(...p) - .0085) * .8); put(p, .0085 + .003 * Math.sin(q * Math.PI), 1); } } const from = T.length; grid(o, nt, nw); if (s > 0) for (let k = from; k < T.length; k += 3) { const x = T[k]; T[k] = T[k + 1]; T[k + 1] = x; } }
    const M = { P: new Float32Array(P), T: new Uint32Array(T) }, Nm = new Float32Array(P.length), acc = (i, v) => { for (let d = 0; d < 3; d++) Nm[i * 3 + d] += v[d]; }, g = i => P.slice(i * 3, i * 3 + 3); for (let i = 0; i < T.length; i += 3) { const [a, b, c] = [T[i], T[i + 1], T[i + 2]], n = cross(sub(g(b), g(a)), sub(g(c), g(a))); acc(a, n); acc(b, n); acc(c, n); } for (let i = 0; i < Nm.length; i += 3) { let n = unit([Nm[i], Nm[i + 1], Nm[i + 2]]); const o = slope(coat, g(i / 3)); if (dot(n, o) < 0 && hold[i / 3] > .5) n = mul(n, -1); Nm.set(n, i); }
    soft('collar', M, Nm, { bones: p => p[1] > 1.455 ? [[ID.chest, .72], [ID.neck, .28]] : [[ID.chest, 1]].concat([]), join: joinedBy, of: 'coat', back: 'coat', part: 'collar', groups: coatGroups, iso: i => iso[i], hold: i => hold[i], two: true }); }

  // her tunic where the coat is open, her throat and her neck
  { const g = f('inner', K.inner); let M = nets(g, [-.2, 1.10, -.15], [.2, 1.625, .16], .0065); M = keep(M, (a, b, c) => { const y = Math.max(a[1], b[1], c[1]); return y > 1.12 && (y > 1.40 || a[2] > .0) && !(y < 1.44 && Math.min(Math.abs(a[0]), Math.abs(b[0]), Math.abs(c[0])) > .115); });
    soft('inner', M, normals(g, M.P, .003), { bones: p => { const t = step(1.445, 1.60, p[1]); return [...trunk(p[1]).map(([b, w]) => [b, w * (1 - t)]), [ID.neck, t * (1 - step(.55, 1, t))], [ID.head, t * step(.55, 1, t)]]; }, of: 'tunic', groups: { a: G.inner, ka: K.inner } }); }

  // legs: the trousers, and the shin below them
  for (const s of ['l', 'r']) { const sg = s === 'l' ? 1 : -1, x = sg > 0 ? [0, .2] : [-.2, 0], h = R[s + 'Shin'], L = R.ankle[s][1], cut = lerp(h.o[1], L, .44), g = f(s + 'Leg', K.leg), c = f(s + 'Shin', K.shin), bones = p => { const t = step(h.o[1] + .045, h.o[1] - .045, p[1]); return [[ID[s + 'Thigh'], 1 - t], [ID[s + 'Shin'], t]]; };
    let M = nets(g, [x[0] - .02, cut - .04, -.12], [x[1] + .02, .93, .14], .009); M = keep(M, (a, b, c) => Math.max(a[1], b[1], c[1]) > cut && Math.min(a[1], b[1], c[1]) < .90); soft(s + 'Leg', M, normals(g, M.P, .003), { bones, of: 'trousers', back: 'trousers', groups: { a: G[s + 'Leg'], ka: K.leg }, two: true });
    let Q = nets(c, [x[0] - .02, .02, -.11], [x[1] + .02, h.o[1] - .05, .12], .0055); Q = keep(Q, (a, b, c) => Math.min(a[1], b[1], c[1]) < cut + .05); soft(s + 'Shin', Q, normals(c, Q.P, .0025), { bones: p => { const t = step(L + .02, L - .03, p[1]); return [[ID[s + 'Shin'], 1 - t], [ID[s + 'Foot'], t]]; }, of: 'skin', groups: { a: G[s + 'Shin'], ka: K.shin } }); }

  rigid('head', 'head', headShape(), [-.1, -.115, -.12], [.1, .135, .125], .0028, { of: 'skin', e: .0018 });
  rigid('hair', 'head', hairShape(), [-.115, -.09, -.14], [.115, .16, .115], .0028, { of: 'hair', e: .0022, when: 'first' });
  rigid('locks', 'head', hairLocks(), [-.125, -.10, -.15], [.125, .165, .125], .0026, { of: 'hair', e: .0014, part: 'hair', when: 'alive' });
  for (const [s, g] of [['l', 1], ['r', -1]]) { const w = g > 0 ? [-.055, .075] : [-.075, .055]; { const hand = handShape(g), at = parts.length; rigid(s + 'Hand', s + 'Hand', hand, [w[0], -.215, -.045], [w[1], .055, .080], .0028, { of: 'skin', e: .0016 }); fingers(parts[at], hand.chains, g > 0 ? 0 : 16); } rigid(s + 'Shoe', s + 'Foot', shoeShape(g), [-.06, -.025, -.05], [.06, .09, .245], .0036, { of: 'shoes', e: .003 }); }

  // the hanging part: a net of lines, put on the sheet of points by the card
  { const u = ROUND * 3, v = LONG * 3, P = new Float32Array((u + 1) * (v + 1) * 3), T = []; for (let i = 0; i <= v; i++) for (let j = 0; j <= u; j++) P.set([j / 3, i / 3, 0], (i * (u + 1) + j) * 3); for (let i = 0; i < v; i++) for (let j = 0; j < u; j++) { const k = i * (u + 1) + j; T.push(k, k + u + 1, k + 1, k + 1, k + u + 1, k + u + 2); } parts.push({ name: 'skirt', kind: 2, P, T: new Uint32Array(T), of: OF.coat, back: OF.lining, part: PART.coat, two: true, when: 'first' }); }
  // and the same as cloth with a thickness: the outside, the lining a little further in, and the edge between them down the two fronts and along the hem. The third number is how far in: 0 or 1
  { const u = ROUND * 3, v = LONG * 3, P = [], T = [], at_ = (i, j, k) => k * (u + 1) * (v + 1) + i * (u + 1) + j; for (let k = 0; k < 2; k++) for (let i = 0; i <= v; i++) for (let j = 0; j <= u; j++) P.push(j / 3, i / 3, k); for (let i = 0; i < v; i++) for (let j = 0; j < u; j++) { let [a, b, c, d] = [at_(i, j, 0), at_(i + 1, j, 0), at_(i, j + 1, 0), at_(i + 1, j + 1, 0)]; T.push(a, b, c, c, b, d); [a, b, c, d] = [at_(i, j, 1), at_(i + 1, j, 1), at_(i, j + 1, 1), at_(i + 1, j + 1, 1)]; T.push(a, c, b, c, d, b); }
    const band = (p, q, turn) => { const o = P.length / 3; for (const [i, j] of [p, q]) for (const k of [.001, .999]) P.push(j / 3, i / 3, k); if (turn) T.push(o, o + 1, o + 2, o + 2, o + 1, o + 3); else T.push(o, o + 2, o + 1, o + 2, o + 3, o + 1); }; for (let j = 0; j < u; j++) band([v, j], [v, j + 1], true); for (let i = 0; i < v; i++) { band([i, 0], [i + 1, 0], true); band([i, u], [i + 1, u], false); }
    parts.push({ name: 'cloth', kind: 2, shell: true, P: new Float32Array(P), T: new Uint32Array(T), of: OF.coat, back: OF.lining, part: PART.coat, two: true, when: 'coat' }); }

  const inverse = NAMES.map(n => R[n]);
  return { parts, inverse, corners: parts.reduce((s, p) => s + p.P.length / 3, 0), faces: parts.reduce((s, p) => s + p.T.length / 3, 0) };
}
// how each bone carries what was modelled round it: three rows of four
export function carry(rest, R, out) {
  NAMES.forEach((n, b) => { const A = rest[b], B = R[n], o = b * 12; for (let i = 0; i < 3; i++) { let t = B.o[i]; for (let j = 0; j < 3; j++) { const m = B.L[i] * A.L[j] + B.U[i] * A.U[j] + B.F[i] * A.F[j]; out[o + i * 4 + j] = m; t -= m * A.o[j]; } out[o + i * 4 + 3] = t; } }); return out;
}
