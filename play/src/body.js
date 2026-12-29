// A person as joint positions, in the same skeleton as motion.json (millimetres, +x audience right, +y up, +z toward the audience).
// Each state has the id its filmed clip will have in story/dance-list.md. To replace one, give CLIPS[id] a function that
// returns a pose facing +x with the pelvis over the origin; the rest (feet, ground, head, hands) goes on working.
import { lerp, clamp, smooth, noise } from './draw.js';
import { TUNE } from './tuning.js';

export class Motion {
  constructor(d) { this.names = d.joints; this.n = d.joints.length; this.fps = d.fps; this.frames = d.frameCount; this.i = Object.fromEntries(d.joints.map((j, k) => [j, k]));
    const b = atob(d.data), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); this.data = new Int16Array(u.buffer); }
  at(sec, out = new Float32Array(this.n * 3)) { const f = clamp(sec * this.fps, 0, this.frames - 1.001), i = f | 0, t = f - i, k = this.n * 3; for (let q = 0; q < k; q++) out[q] = lerp(this.data[i * k + q], this.data[(i + 1) * k + q], t); return out; }
}
const LOOP = { start: 1260, n: 36, blend: 6 };           // frames of the captured walking cycle, 42.0 s in. It has to end before the camera cut at frame 1302: run past it and every cycle jolts
const SLOW = { start: 103, n: 35, blend: 6 };            // her slow walk, for when she carries something: the entrance, 3.4 s in. Half-metre steps at 0.85 m/s, so it is no use at walking pace
const B = { thigh: 401, shin: 392, upper: 265, fore: 244, hip: 92, shoulder: 150, ankle: 85 };
export const speeds = () => ({ walk: TUNE.walkSteps / 60 * TUNE.walkStep, run: TUNE.runSteps / 60 * TUNE.runStep, carry: TUNE.carrySteps / 60 * TUNE.carryStep });
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = a => Math.hypot(a[0], a[1], a[2]) || 1e-6, unit = a => { const l = len(a); return [a[0] / l, a[1] / l, a[2] / l]; };
const mixv = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)], LOW = /Knee|Ankle|Heel|Toe/;
function ik(a, target, l1, l2, pole) { // two bones; pole is the way the joint should point
  let d = sub(target, a), l = len(d); const m = (l1 + l2) * .998; if (l > m) { d = add([0, 0, 0], d, m / l); l = m; } l = Math.max(l, Math.abs(l1 - l2) + 5);
  const u = unit(d), k = (l1 * l1 - l2 * l2 + l * l) / (2 * l), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), p = unit(add(pole, u, -dot(pole, u))); return [add(add(a, u, k), p, h), add(a, u, l)];
}
const SIDES = [['l', -1], ['r', 1]];
// a hand that has hold of something: which way it points, which way the palm faces, how far the fingers are closed (0 open, 1 a fist)
export const OPEN = [.20, .29, .35, .33, 0, 0, .3, .35, 0], SHUT = [.80, .86, .90, .92, 0, 0, .75, .05, 0], crossv = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const PALM = 75; // mm from the wrist to the middle of the palm: where a thing is held
export function knuckles(P, c, s, dir, palm) { const w = P[c + 'Wrist'], d = unit(dir), n = unit(add(palm, d, -dot(palm, d))), side = add([0, 0, 0], crossv(d, n), s); P[c + 'Hand'] = add(w, d, 75); P[c + 'Index'] = add(add(w, d, 80), side, 24); P[c + 'Pinky'] = add(add(w, d, 74), side, -24); P[c + 'Thumb'] = add(add(add(w, d, 42), side, 42), n, 14); }
// an arm of a finished pose (millimetres, in the scene), taken somewhere else from the shoulder down
export function armTo(q, I, c, s, wrist, pole, dir, palm, k = 1) { const g = n => { const i = I[n] * 3; return [q[i], q[i + 1], q[i + 2]]; }, [e, w] = ik(g(c + 'Shoulder'), wrist, B.upper * k, B.fore * k, pole), P = { [c + 'Elbow']: e, [c + 'Wrist']: w }; knuckles(P, c, s, dir, palm); for (const n in P) if (n in I) q.set(P[n], I[n] * 3); }
// how she goes down to a thing, 0 upright to 1 as far as the floor: hips back, knees, then the spine
const folded = f => ({ drop: 400 * Math.pow(f, 1.4), back: 150 * f, a: 1.2 * f });
export const slow = u => { const v = Math.pow(clamp(u), .72); return v * v * (3 - 2 * v); }, even = u => { const v = clamp(u); return v * v * v * (v * (v * 6 - 15) + 10); }; // into a grip: most of the way at once, and then carefully. Away from it: evenly
function fingers(P, c, s) { const f = unit(sub(P[c + 'Wrist'], P[c + 'Elbow'])); let side = unit([-f[1], f[0], .001]); if (side[0] < 0) side = add([0, 0, 0], side, -1); const w = P[c + 'Wrist']; P[c + 'Hand'] = add(w, f, 75); P[c + 'Index'] = add(add(w, f, 80), side, 24); P[c + 'Pinky'] = add(add(w, f, 74), side, -24); P[c + 'Thumb'] = add(add(add(w, f, 42), side, 42), [0, 0, -s * 14]); }
function build(b, p, o) { // pelvis, spine and head first, then limbs to targets
  const P = {}, le = o.lean || 0, tw = o.twist || 0, sd = o.side || 0, dir = a => unit([Math.sin(a), Math.cos(a), sd]); P.pelvis = p; P.spine = add(p, dir(le * .55 - .06), 230); P.chest = add(P.spine, dir(le * 1.1), 230); P.neck = add(P.chest, dir(le * 1.2 + .14), 140); P.head = add(P.neck, dir(le * .8 + .3), 90);
  const hp = o.pitch ?? -.2; P.nose = add(P.head, [Math.cos(hp) * 115, Math.sin(hp) * 115, 0]); P.lEar = add(P.head, [-6, 0, -73]); P.rEar = add(P.head, [-6, 0, 73]);
  for (const [c, s] of SIDES) { P[c + 'Hip'] = add(p, [-tw * s * 40, 0, s * B.hip]); P[c + 'Shoulder'] = add(P.chest, [tw * s * 150, 4, s * B.shoulder]); const L = o[c], [kn, an] = ik(P[c + 'Hip'], L.ankle, B.thigh, B.shin, L.pole || [1, .15, s * .12]), fp = L.pitch || 0, cf = Math.cos(fp), sf = Math.sin(fp); P[c + 'Knee'] = kn; P[c + 'Ankle'] = an; P[c + 'Heel'] = add(an, [-cf * 34 - sf * 62, -62 * cf + 34 * sf, 0]); P[c + 'Toe'] = add(an, [cf * 145 - sf * 66, -66 * cf - sf * 145, s * 24]);
    const w = L.wrist || [30 + (s > 0 ? 14 : 0), -492, s * 62], [el, wr] = ik(P[c + 'Shoulder'], add(P[c + 'Shoulder'], w), B.upper, B.fore, [-1, -.1, s * .35]); P[c + 'Elbow'] = el; P[c + 'Wrist'] = wr; fingers(P, c, s); }
  const out = new Float32Array(b.m.n * 3); b.m.names.forEach((n, i) => { const q = P[n] || P.pelvis; out[i * 3] = q[0]; out[i * 3 + 1] = q[1]; out[i * 3 + 2] = q[2]; }); return out;
}
function cycle(b, s, ph) { // a captured cycle: her travel taken out, turned to face +x (she does not always cross square to the camera), and the last frames faded into the ones before the first
  const m = b.m, k = m.n * 3, D = m.data, f = ph * s.n, a0 = s.start * k, a1 = a0 + s.n * k, X0 = D[a0], Z0 = D[a0 + 2], dX = D[a1] - X0, dZ = D[a1 + 2] - Z0, L = Math.hypot(dX, dZ) || 1, c = dX / L, sn = dZ / L, out = new Float32Array(k);
  const get = (fr, q) => { const i = Math.floor(fr), a = (s.start + i) * k + q; let v = lerp(D[a], D[a + k], fr - i); if (q % 3 === 0) v -= X0 + dX * fr / s.n; if (q % 3 === 2) v -= Z0 + dZ * fr / s.n; return v; };
  const w = smooth(s.n - s.blend, s.n, f); for (let q = 0; q < k; q++) out[q] = w ? lerp(get(f, q), get(f - s.n, q), w) : get(f, q);
  for (let q = 0; q < k; q += 3) { const x = out[q], z = out[q + 2]; out[q] = x * c + z * sn; out[q + 2] = z * c - x * sn; } return out; }
function footfalls(motion, s) { // which frames of a cycle each foot is down in, where in the cycle the left foot lands, and how long her step was (metres)
  const k = motion.n * 3, D = motion.data, contact = { l: [], r: [] }; for (const c of 'lr') { const j = motion.i[c + 'Toe'] * 3; for (let f = 0; f < s.n; f++) { const q = (s.start + f) * k + j, v = Math.hypot(D[q + k] - D[q - k], D[q + k + 2] - D[q - k + 2]) / 2 * motion.fps; contact[c].push(v < 520 && D[q + 1] < 75); } }
  const L = contact.l, a = s.start * k, e = a + s.n * k; return { contact, landing: L.findIndex((v, i) => v && !L[(i + s.n - 1) % s.n]) / s.n, step: Math.hypot(D[e] - D[a], D[e + 2] - D[a + 2]) / 2000 }; }
export const CLIPS = {
  'berit-stand'(b) { const t = b.t, sway = 9 + Math.sin(t * .37 + b.seed) * 15, br = Math.sin(t * 1.35) * 4; return build(b, [noise(t * .3, 8) * 8, 852 + br * .4 - Math.abs(sway) * .3, sway], { lean: .03 + br * .002, side: -sway / 1500, pitch: -.12, l: { ankle: [30, B.ankle, -105], pole: [1, .1, -.15] }, r: { ankle: [-45, B.ankle, 105], pole: [1, .1, .15] } }); },
  'berit-walk'(b) { return cycle(b, LOOP, b.phase); }, // captured
  'berit-carry'(b) { return cycle(b, SLOW, b.slowPhase); }, // captured: the slow walk, kept in step with the other so one can turn into the other mid-stride
  'berit-run'(b) { const ph = b.phase, legs = {}; for (const [c, off, s] of [['l', 0, -1], ['r', .5, 1]]) { const p = (ph + off) % 1, st = .37; let x, y, fp; if (p < st) { const q = p / st; x = lerp(340, -385, q); y = B.ankle + Math.max(0, q - .6) * 170; fp = Math.max(0, q - .6) * 1.7 - Math.max(0, .15 - q) * 1.5; } else { const q = (p - st) / (1 - st), e = q * q * (3 - 2 * q); x = lerp(-385, 340, e) - Math.sin(q * Math.PI) * 60; y = B.ankle + 68 * (1 - q) + Math.sin(Math.PI * Math.pow(q, .75)) * 290 * (1 - q * .35); fp = lerp(.75, -.2, q); } const arm = Math.sin((ph + off) * 2 * Math.PI - .4); legs[c] = { ankle: [x, y, s * 78], pitch: fp, pole: [1, .3, 0], wrist: [90 - arm * 185, -285 - arm * 70, -s * 18] }; }
    return build(b, [0, 806 - 32 * Math.cos(4 * Math.PI * (ph - .18)), 0], { lean: .19, twist: Math.sin(ph * 2 * Math.PI - .4) * .28, pitch: -.05, ...legs }); },
  'berit-kneel'(b) { const br = Math.sin(b.t * 1.3); return build(b, [0, 462, 0], { lean: .22 + br * .005, pitch: -.45, l: { ankle: [300, B.ankle, -95], pole: [1, .5, -.1], wrist: [190, -330, -10] }, r: { ankle: [-335, 150, 75], pole: [.35, -1, .1], pitch: 1.3, wrist: [150, -400, 30] } }); }, // on the right knee
  'berit-sit'(b) { const q = b.m.at(127 + (1 + Math.sin(b.t * .22 + b.seed)) * .8), out = new Float32Array(q.length), px = q[0], pz = q[2]; for (let i = 0; i < q.length; i += 3) { out[i] = q[i + 2] - pz; out[i + 1] = q[i + 1] - 40; out[i + 2] = -(q[i] - px); } return out; }, // captured, seated on the floor
};
const LEV = { kneel: 4.6, sit: 2.6, lean: 5, drop: 5, fold: 5 };
const blendHand = (a, b, u) => { const A = a.p ? a : b, D = b.p ? b : a; if (!A.p) return { w: 0 }; return { w: lerp(a.w, b.w, u), p: mixv(A.p, D.p, u), dir: mixv(A.dir || [1, -.4, 0], D.dir || [1, -.4, 0], u), palm: mixv(A.palm || [0, -1, 0], D.palm || [0, -1, 0], u), curl: lerp(A.curl ?? .3, D.curl ?? .3, u), pole: D.pole || A.pole }; };
export class Body {
  constructor(motion, o = {}) {
    this.m = motion; this.scale = o.scale || 1; this.x = o.x || 0; this.z = o.z ?? 1; this.heading = o.heading ?? 0; this.face = null; this.ground = () => 0; this.vx = 0; this.vz = 0; this.phase = 0; this.seed = o.seed || 0; this.t = this.seed * 13.7; this.gait = 1; this.slip = false; this.slow = false; this.slowW = 0; // slow: she is carrying something that slows her (the world says so)
    this.runW = 0; this.walkW = 0; this.want = {}; for (const k in LEV) this[k] = this.want[k] = 0; this.hands = { l: null, r: null }; this.handW = { l: 0, r: 0 }; this.grip = { l: null, r: null }; this.fing = [OPEN, OPEN]; this.task = null; this.look = null; this.lookYaw = 0; this.lookPitch = 0;
    this.lock = { l: null, r: null }; this.off = { l: [0, 0], r: [0, 0] }; this.fy = { l: 0, r: 0 }; this.gy = 0; this.step = { l: 0, r: 0 }; this.onFoot = null; this.bob = 0; this.pose = new Float32Array(motion.n * 3);
    const s = LOOP, k = motion.n * 3, D = motion.data; this.stride = D[(s.start + s.n) * k] - D[s.start * k];
    const F = footfalls(motion, LOOP), G = footfalls(motion, SLOW); this.contact = F.contact; this.landing = F.landing; this.slowContact = G.contact; this.slowLanding = G.landing; this.slowStep = G.step;
  }
  get speed() { return Math.hypot(this.vx, this.vz); }
  get slowPhase() { return (this.phase - this.landing + this.slowLanding + 1) % 1; } // the left foot lands at the same moment in both cycles
  get state() { return this.sit > .5 ? 'berit-sit' : this.kneel > .5 ? 'berit-kneel' : this.runW > .5 ? 'berit-run' : this.walkW > .4 ? 'berit-walk' : this.hands.l || this.hands.r ? 'berit-handle' : 'berit-stand'; }
  place(x, z, heading) { this.x = x; this.z = z; this.heading = heading; this.vx = this.vz = 0; this.gy = this.fy.l = this.fy.r = this.ground(x, z); this.lock = { l: null, r: null }; this.off = { l: [0, 0], r: [0, 0] }; this.step = { l: 0, r: 0 }; for (const k in LEV) this[k] = this.want[k] = 0; this.walkW = this.runW = 0; this.hands = { l: null, r: null }; this.task = null; this.handW = { l: 0, r: 0 }; }
  release() { this.hands = { l: null, r: null }; if (this.task && !this.task.at) this.task = null; for (const k in LEV) this.want[k] = 0; }
  // --- something done with the hands, from beginning to end ---
  // task: { len, fold: [[t, f], ...], l: [[t, hand | null], ...], r: ..., at: [[t, fn], ...], clip }. A hand is { p: [forward, up, right] } or { x, y, z } for the middle of the palm, with dir, palm (both [forward, up, right]) and curl.
  do(task) { this.task = { t: 0, rate: 1, done: 0, ...task, was: { fold: this.fold, l: this.gripNow('l'), r: this.gripNow('r') } }; }
  gripNow(c) { const w = this.handW[c]; return w > .02 && this.grip[c] ? { ...this.grip[c], w } : { w: 0 }; }
  hurry() { if (this.task) this.task.rate = 1.8; }
  toLocal(h) { if (h.p) return h.p.map(v => v * 1000); const C = Math.cos(this.heading), S = Math.sin(this.heading), K = this.scale, x = (h.x - this.x) * 1000 / K, z = (h.z - this.z) * 1000 / K; return [x * C + z * S, (h.y - this.gy) * 1000 / K, -x * S + z * C]; }
  foldFor(h, side = 0) { const was = this.heading; if (this.face != null) this.heading = this.face; const p = this.toLocal(h); this.heading = was; let best = 0, bd = 1e9; for (let f = 0; f <= 1; f += .02) { const { drop, back, a } = folded(f), x = -back + 230 * (Math.sin(.7 * a) + Math.sin(1.1 * a)), y = 852 - drop + 230 * (Math.cos(.7 * a) + Math.cos(1.1 * a)); const cost = Math.max(0, Math.hypot(p[0] - x, p[1] - y, p[2] - side * B.shoulder) - 545) + f * 60; if (cost < bd) { bd = cost; best = f; } } return best; } // no further than the arm needs
  run(dt) { // the task, moved on
    const T = this.task; if (!T) return; T.t += dt * T.rate; while (T.at && T.done < T.at.length && T.t >= T.at[T.done][0]) T.at[T.done++][1](); if (this.task !== T) return;
    let f = T.was.fold, t0 = 0; for (const [t, v] of T.fold || []) { if (T.t >= t) { f = v; t0 = t; continue; } f = lerp(f, v, even((T.t - t0) / (t - t0))); break; } this.fold = f; if (T.t >= T.len) { this.task = null; this.want.fold = this.fold; this.hands = { l: T.l?.at(-1)[1] || null, r: T.r?.at(-1)[1] || null }; T.then?.(); } }
  track(c) { const T = this.task, K = T[c]; let a = T.was[c], t0 = 0; for (const [t, v] of K || [[.4, null]]) { const b = v ? { ...v, w: 1, p: this.toLocal(v) } : { w: 0 }; if (T.t >= t) { a = b; t0 = t; continue; } const u = (v && v.curl < .5 ? slow : even)((T.t - t0) / (t - t0)); return blendHand(a, b, u); } return a; }
  joint(n, p = this.pose) { const k = this.m.i[n] * 3; return [p[k] / 1000, p[k + 1] / 1000, p[k + 2] / 1000]; }
  update(dt, want) { // want: wished-for velocity {x, z}; null = stand
    const { walk, run, carry } = speeds(), wx = want ? want.x : 0, wz = want ? want.z : 0, wv = Math.hypot(wx, wz); this.t += dt; const rate = (wv > this.speed ? TUNE.accel : this.slip && this.speed > walk * .9 ? TUNE.wetBrake : TUNE.brake) * dt; let dx = wx - this.vx, dz = wz - this.vz; const dl = Math.hypot(dx, dz); if (dl > rate) { dx *= rate / dl; dz *= rate / dl; } this.vx += dx; this.vz += dz; const v = this.speed;
    this.x += this.vx * dt; this.z += this.vz * dt; const moving = v > .12, skid = this.slip && !want && this.runW > .3 && v > .5, aim = moving ? (want ? Math.atan2(this.vz, this.vx) : null) : this.face;
    if (aim != null) { let d = aim - this.heading; d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.abs(d) > 2.4 && Math.sin(this.heading + d / 2) < 0) d += d > 0 ? -2 * Math.PI : 2 * Math.PI; const h0 = this.heading; this.heading += clamp(d * (1 - Math.exp(-TUNE.turn * (moving ? 1 : .55) * dt)), -9 * dt, 9 * dt); this.spin = Math.abs(this.heading - h0) / dt; } else this.spin = 0; // half turns go round by the audience side
    if (moving && wv > .1) for (const k in LEV) this.want[k] = 0; for (const k in LEV) if (k !== 'fold' || !this.task) this[k] += (this.want[k] - this[k]) * (1 - Math.exp(-LEV[k] * dt)); this.run(dt);
    this.lean += ((skid ? -.3 : wv > walk * 1.2 && v < run * .8 ? .12 : 0)) * dt * 3; // leans before a run, sits back in a skid
    this.runW += (smooth(walk * 1.06, walk + (run - walk) * .6, v) - this.runW) * (1 - Math.exp(-9 * dt)); this.walkW += (smooth(0, .6 * this.gait, v) * this.gait - this.walkW) * (1 - Math.exp(-14 * dt)); const W = this.walkW, R = this.runW;
    this.slowW += ((this.slow ? 1 - smooth(carry * 1.3, walk * .95, v) : 0) - this.slowW) * (1 - Math.exp(-6 * dt)); const Sl = this.slowW; // only at carrying pace: at walking pace the short steps would have to stretch. She takes the steps she took when filmed (slowStep, about .49 m): at carryStep her feet drag and she dips
    if (!skid) this.phase = (this.phase + v * dt / (lerp(this.stride * Math.max(.4, W) * (lerp(TUNE.walkStep, this.slowStep, Sl) * 2000 / this.stride), TUNE.runStep * 2000, R) / 1000 * this.scale)) % 1;
    const P = CLIPS['berit-stand'](this), blend = (id, w) => { if (w < .001) return; const Q = CLIPS[id](this); for (let i = 0; i < P.length; i++) P[i] = lerp(P[i], Q[i], w); };
    blend('berit-walk', W * (1 - Sl) / Math.max(1e-6, 1 - W * Sl)); blend('berit-carry', W * Sl); blend('berit-run', R * W); blend('berit-kneel', this.kneel); blend('berit-sit', this.sit); if (this.task?.clip) { const T = this.task, Q = T.clip(this, T.t), w = Math.min(smooth(0, .18, T.t), smooth(T.len, T.len - .18, T.t)); for (let i = 0; i < P.length; i++) P[i] = lerp(P[i], Q[i], w); } this.finish(P, dt, W, R, skid); return this.pose;
  }
  finish(P, dt, W, R, skid) {
    const I = this.m.i, names = this.m.names, get = n => { const k = I[n] * 3; return [P[k], P[k + 1], P[k + 2]]; }, set = (n, v) => { const k = I[n] * 3; P[k] = v[0]; P[k + 1] = v[1]; P[k + 2] = v[2]; }, low = Math.max(this.kneel, this.sit, this.task?.clip ? 1 : 0), ez = r => 1 - Math.exp(-r * dt);
    if (this.drop > .002) names.forEach((n, i) => { if (!LOW.test(n)) P[i * 3 + 1] -= this.drop * 1000 * (1 - low); });
    if (this.fold > .002 && !this.task?.clip) { const { drop, back, a } = folded(this.fold), deep = 1 - Math.min(1, Math.max(this.kneel, this.sit)), p = get('pelvis'), s0 = get('spine'), rot = (v, k) => { const c = Math.cos(a * k), n = -Math.sin(a * k); return [v[0] * c - v[1] * n, v[0] * n + v[1] * c, v[2]]; }, s1 = add(p, rot(sub(s0, p), .7)); const sh = { l: get('lShoulder'), r: get('rShoulder') }; names.forEach((n, i) => { if (LOW.test(n)) return; const arm = /Elbow|Wrist|Hand|Thumb|Index|Pinky/.test(n) && sh[n[0]], v = get(n), q = arm ? add(add(s1, rot(sub(arm, s0), 1.1)), sub(v, arm)) : n === 'spine' ? s1 : /Hip|pelvis/.test(n) ? v : add(s1, rot(sub(v, s0), /head|nose|Ear/.test(n) ? 1 : 1.1)); set(n, [q[0] - back * deep, q[1] - drop * deep, q[2]]); }); }
    if (Math.abs(this.lean) > .002) { const p = get('pelvis'), c = Math.cos(this.lean), s = -Math.sin(this.lean); names.forEach((n, i) => { if (LOW.test(n) || /Hip|pelvis/.test(n)) return; const k = i * 3, x = P[k] - p[0], y = P[k + 1] - p[1]; P[k] = p[0] + x * c - y * s; P[k + 1] = p[1] + x * s + y * c; }); }
    const H = get('head'), C = Math.cos(this.heading), S = Math.sin(this.heading), K = this.scale, toW = v => [this.x * 1000 + (v[0] * C - v[2] * S) * K, v[1] * K, this.z * 1000 + (v[0] * S + v[2] * C) * K], toL = v => { const x = (v[0] - this.x * 1000) / K, z = (v[2] - this.z * 1000) / K; return [x * C + z * S, v[1] / K, -x * S + z * C]; };
    let ty = 0, tp = 0; if (this.look) { const l = sub(toL([this.look.x * 1000, (this.look.y - this.gy) * 1000, this.look.z * 1000]), H), a = Math.atan2(l[2], l[0]); if (Math.abs(a) < 2.3) { ty = clamp(a, -1.1, 1.1); tp = clamp(Math.atan2(l[1], Math.hypot(l[0], l[2])) * .7, -.6, .5); } }
    this.lookYaw += (ty - this.lookYaw) * ez(5); this.lookPitch += (tp - this.lookPitch) * ez(5);
    for (const n of ['nose', 'lEar', 'rEar']) { let q = sub(get(n), H); const cp = Math.cos(this.lookPitch), sp = Math.sin(this.lookPitch), cy = Math.cos(this.lookYaw), sy = Math.sin(this.lookYaw); q = [q[0] * cp - q[1] * sp, q[0] * sp + q[1] * cp, q[2]]; set(n, add(H, [q[0] * cy - q[2] * sy, q[1], q[0] * sy + q[2] * cy])); }
    // the ground, and feet that stay where they were put
    const gd = (this.ground(this.x - .22, this.z) + this.ground(this.x, this.z) * 2 + this.ground(this.x + .22, this.z)) / 4; this.gy += (gd - this.gy) * ez(10); let dip = 0; const legs = {};
    for (const [c] of SIDES) {
      const toe = toW(get(c + 'Toe')), ank = get(c + 'Ankle'), other = c === 'l' ? 'r' : 'l', st = R > .5 ? (this.phase + (c === 'l' ? 0 : .5)) % 1 < .33 : (this.slowW > .5 ? this.slowContact[c][Math.floor(this.slowPhase * SLOW.n) % SLOW.n] : this.contact[c][Math.floor(this.phase * LOOP.n) % LOOP.n]), still = W < .25, planted = !skid && low < .3 && (still || st), off = this.off[c]; let lift = 0;
      if (this.step[c] > 0) { this.step[c] -= dt / .26; lift = Math.sin(clamp(1 - this.step[c]) * Math.PI) * 55; off[0] -= off[0] * ez(13); off[1] -= off[1] * ez(13); if (this.step[c] <= 0) { this.lock[c] = null; this.onFoot?.(c, toe[0] / 1000, toe[2] / 1000, .35); } }
      else if (planted) { if (!this.lock[c]) { this.lock[c] = [toe[0] + off[0], toe[2] + off[1]]; if (!still) this.onFoot?.(c, this.lock[c][0] / 1000, this.lock[c][1] / 1000, R > .5 ? 1.25 : .8); }
        off[0] = this.lock[c][0] - toe[0]; off[1] = this.lock[c][1] - toe[2]; const d = Math.hypot(off[0], off[1]), lim = still ? 95 : 230; if (d > lim) { if (still && this.step[other] <= 0) { this.step[c] = 1; this.lock[c] = null; } else if (!still || d > 300) { const m = still ? 300 : lim; off[0] *= m / d; off[1] *= m / d; this.lock[c] = [toe[0] + off[0], toe[2] + off[1]]; } } }
      else { this.lock[c] = null; off[0] -= off[0] * ez(11); off[1] -= off[1] * ez(11); }
      const gt = this.ground((toe[0] + off[0]) / 1000 + (planted ? 0 : clamp(this.vx * .16, -.3, .3)), this.z); this.fy[c] += (gt - this.fy[c]) * ez(gt > this.fy[c] ? 26 : 12);
      const o = [(off[0] * C + off[1] * S) / K, lift + (this.fy[c] - this.gy) * 1000 / K, (-off[0] * S + off[1] * C) / K]; legs[c] = { ank: add(ank, o), heel: sub(get(c + 'Heel'), ank), toe: sub(get(c + 'Toe'), ank), knee: add(get(c + 'Knee'), o, .5) };
      if (planted || this.step[c] > 0) dip = Math.max(dip, len(sub(legs[c].ank, get(c + 'Hip'))) - (B.thigh + B.shin) * .997);
    }
    this.bob += (Math.min(130, dip) - this.bob) * ez(22); if (this.bob > .5) names.forEach((n, i) => { if (!LOW.test(n)) P[i * 3 + 1] -= this.bob; });
    if (this.sit < .5) for (const c of 'lr') { const L = legs[c], h = get(c + 'Hip'), pole = sub(L.knee, mixv(h, L.ank, .5)); if (this.kneel < .3) pole[0] += 25; const [k, a] = ik(h, L.ank, B.thigh, B.shin, pole); set(c + 'Knee', k); set(c + 'Ankle', a); set(c + 'Heel', add(a, L.heel)); set(c + 'Toe', add(a, L.toe)); }
    // hands go where they are asked, as far as the arm allows. With dir, palm and curl the hand itself is posed and p is the middle of the palm; { local } and bare { x, y, z } are for the wrist
    this.stir = false; for (const [c, s] of SIDES) { let h; if (this.task) { h = this.track(c); this.handW[c] = h.w; } else { const t = this.hands[c]; this.handW[c] += ((t ? 1 : 0) - this.handW[c]) * ez(6); if (this.handW[c] < .004) this.handW[c] = 0; if (t) { const b = { ...t, w: 1, p: t.local ? t.local.map(q => q * 1000) : this.toLocal(t) }; h = this.grip[c] && this.handW[c] > .1 ? blendHand(this.grip[c], b, ez(11)) : b; if (Math.abs(1 - this.handW[c]) > .04 || h !== b && len(sub(h.p, b.p)) > 25) this.stir = true; h.bare = !t.dir; } else { h = this.grip[c]; if (this.handW[c] > .04) this.stir = true; } }
      let w = this.handW[c]; const F = this.fing[s > 0 ? 1 : 0] = OPEN.slice(); if (h?.p) this.grip[c] = h; if (this.task?.clip) { const k = h?.p ? (h.curl ?? 0) * w : 0; for (let i = 0; i < 9; i++) F[i] = lerp(OPEN[i], SHUT[i], k); const T = this.task, n = T.led; if (n == null) continue; w *= smooth(n - .45, n, T.t) * (1 - smooth(n + .1, n + .6, T.t)); /* a filmed take: its own arms, led to the thing only as the hand closes */ } if (w < .01 || !h?.p) continue;
      const posed = h.dir && !h.bare, d = posed && unit(h.dir), at = posed ? add(h.p, d, -PALM) : h.p, g = mixv(get(c + 'Wrist'), at, w), [e, wr] = ik(get(c + 'Shoulder'), g, B.upper, B.fore, h.pole ? [h.pole[0], h.pole[1], h.pole[2] * s] : [-.5, -1, s * .5]), Q = { [c + 'Wrist']: wr, [c + 'Elbow']: e }; const f0 = unit(sub(get(c + 'Hand'), get(c + 'Wrist'))); set(c + 'Elbow', e); set(c + 'Wrist', wr);
      if (posed) { const dd = mixv(f0, d, w); knuckles(Q, c, s, dd, mixv([0, 0, -s], h.palm, w)); if (!this.task?.clip) for (let i = 0; i < 9; i++) F[i] = lerp(OPEN[i], SHUT[i], w * h.curl); } else fingers(Q, c, s);
      for (const f of ['Hand', 'Index', 'Pinky', 'Thumb']) if (c + f in I) set(c + f, Q[c + f]); }
    for (let i = 0; i < this.m.n; i++) { const w = toW([P[i * 3], P[i * 3 + 1], P[i * 3 + 2]]); this.pose[i * 3] = w[0]; this.pose[i * 3 + 1] = w[1] + this.gy * 1000; this.pose[i * 3 + 2] = w[2]; }
  }
}
