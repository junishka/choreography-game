// A dance begins at rest and ends at rest (the developer, 31 December: "dance supposed to finish at the neutral position than mid action, in everywhere", and "when dance starts, sometime they start in awkward position because previous ending was like that").
// At rest is standing with the weight on both feet and the arms down, or sitting or lying where the scene has somebody so. This is the one way in and out, for every chapter:
//   on a clip (b.clip, b.clip3, b.clip4, b.clip5)
//     rest: 1      the last count is over, and this is the last frame of it: the body is let go of wherever that is, and comes to rest from there (settle)
//     stands       true while she is being counted in: the body stands where the dance begins. False from the last count on: it goes into the first shape (START seconds). Left out: it stands for as long as the frame has not moved
//   held(b, slot, N)        for a wear function: is this body still standing before its dance? It gives true for as long as it is
//   settle(w, b, from)      for a wear function, as it lets go: puts the body where it will stand, and gives back the fade. `from` is how it was last seen
//   ease(w, F, to, dt)      moves such a fade on. null when it is over. The feet go first, one after the other: the one in the air comes down, the other takes a small step and doesn't slide. The middle goes with them, and the arms come last
//   b.restSeat = { face, hands }   for who ends sitting on the floor: which way they sit there, and where their hands are (KNEES)
//   afterRest(w, sec, fn)   fn once everybody who danced is at rest, and not before sec. What is said next waits for this, and for nothing else. till(): whoever is still dancing has come to their last count too
//   atRest(w)               is everybody?
//   new Figure(w, scale)    somebody who is only drawn, from a pose of their own, and is no body in w: stand(x, z, face, dt), dance(pose, dt), rest(dt, sits), one of them every frame, and its .pose is what to draw
import { Body, ik } from './body.js';
import { TREE } from './passage.js';
import { clamp, lerp, smooth } from './draw.js';

export const START = .85;
export const KNEES = { l: { p: [.34, .4, -.2], dir: [1, -.2, .2], palm: [0, -1, 0], curl: .3 }, r: { p: [.34, .4, .2], dir: [1, -.2, -.2], palm: [0, -1, 0], curl: .3 } }; /* somebody sits on the floor with their hands on their knees */
let ARM, LEG; /* made when they are first wanted: passage.js, where TREE is, asks for this file */

export function held(b, slot, N) {
  const H = b.began ||= {}, was = H[slot]; if (!N) { H[slot] = null; return false; }
  const h = !was || was.own !== N.own ? H[slot] = { own: N.own, f: N.f, go: 0 } : was; if (N.rest) { h.go = 1; return false; }
  if (N.stands != null) { h.go = N.stands ? 0 : 1; return !!N.stands; } if (Math.abs(N.f - h.f) > .3) h.go = 1; return !h.go;
}

// how long it takes to be at rest from there: a breath from standing, longer with the arms up, a leg in the air or the feet far apart, and longest from the floor
function long(w, q, gy, K) {
  const I = w.m.i, y = n => q[I[n] * 3 + 1] - gy, air = Math.max(...['l', 'r'].map(c => Math.min(y(c + 'Toe'), y(c + 'Heel')))) / K, wide = Math.hypot(q[I.lAnkle * 3] - q[I.rAnkle * 3], q[I.lAnkle * 3 + 2] - q[I.rAnkle * 3 + 2]) / K, low = y('pelvis') / K;
  const high = Math.max(y('lHand'), y('rHand')) / K; return clamp(.75 + .3 * smooth(1350, 1750, high) + .45 * smooth(90, 650, air) + .4 * smooth(380, 1000, wide) + .65 * smooth(760, 250, low), .75, 1.8);
}

export function settle(w, b, from, { sits = 0, len } = {}) {
  const I = w.m.i, K = b.scale || 1, seat = b.restSeat, a = sits && seat?.face != null ? seat.face : Math.cos(b.heading) < 0 ? Math.PI : 0 /* the way she will face. She comes round to it with the same two steps */, gy = (b.gy || 0) * 1000, g = (n, d) => from[I[n] * 3 + d], off = c => Math.min(g(c + 'Toe', 1), g(c + 'Heel', 1)) - gy; let x = b.x, z = b.z; if (Math.hypot(from[0] / 1000 - x, from[2] / 1000 - z) > .7) { const s = b.want.sit; b.place(x, z, b.heading); if (s) b.sit = b.want.sit = 1; return null; } /* somebody has put them somewhere else meanwhile, behind a held picture: they simply are there */
  if (!sits) { // on one leg, she comes down over the foot that she is standing on, and it stays where it is
    const l = off('l'), r = off('r'), c = l < r ? 'l' : 'r', k = smooth(70, 200, Math.abs(l - r)), s = (c === 'l' ? -95 : 95) * K, dx = (g(c + 'Ankle', 0) + Math.sin(a) * s) / 1000 - x, dz = (g(c + 'Ankle', 2) - Math.cos(a) * s) / 1000 - z, d = Math.hypot(dx, dz) || 1, m = Math.min(d, .32) / d * k; x += dx * m; z += dz * m; }
  b.place(x, z, a); if (sits) { b.sit = b.want.sit = 1; if (seat?.hands) { b.hands = { ...seat.hands }; b.handW = { l: 1, r: 1 }; } } b.restSeat = null; b.face = a; const F = { t: 0, len: len || long(w, from, gy, K), from: from.slice(), rest: 1, at: w.t }; b.comes = F; return F;
}
export const rises = (from, len = START) => ({ t: 0, len, from: from.slice(), starts: 1 });

export function ease(w, F, b, to, dt) {
  if (F.rest && Math.hypot(b.vx, b.vz) > .1) dt *= 2; /* she walks off out of it */ F.t += dt; F.at = w.t; if (F.t >= F.len) return null;
  const out = F.out ||= new Float32Array(to.length), A = F.from; if (!F.seen) { F.seen = 1; out.set(A); return out; } /* the body it goes into has only now been put in its place, and is made again before the next frame */
  const I = w.m.i, gy = (b.gy || 0) * 1000, K = b.scale || 1, u = F.t / F.len, P = (q, n) => { const i = I[n] * 3; return [q[i], q[i + 1], q[i + 2]]; }, far = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]), mixed = (p, q, k) => p.map((v, d) => lerp(v, q[d], k)), less = (p, q) => p.map((v, d) => v - q[d]);
  const S = F.feet ||= (() => { const up = (q, c) => Math.max(0, Math.min(P(q, c + 'Toe')[1], P(q, c + 'Heel')[1]) - gy), L = {}; for (const c of 'lr') L[c] = { from: up(A, c), to: up(to, c), out: Math.hypot(P(A, c + 'Ankle')[0] - A[0], P(A, c + 'Ankle')[2] - A[2]) };
    const first = Math.abs(L.l.from - L.r.from) > 60 ? L.l.from > L.r.from ? 'l' : 'r' : Math.abs(L.l.to - L.r.to) > 60 ? L.l.to < L.r.to ? 'l' : 'r' : L.l.out > L.r.out ? 'l' : 'r'; for (const c of 'lr') L[c].w = c === first ? [0, .58] : [.38, .96]; return L; })();
  ARM ||= TREE.map(([n]) => /Elbow|Wrist|Hand|Thumb|Index|Pinky/.test(n)); LEG ||= TREE.map(([n]) => /Knee|Ankle|Heel|Toe/.test(n));
  const mid = smooth(.02, .92, u), trunk = smooth(0, .92, u), arms = smooth(.06, 1, u); w.passage.into_(F, to, mid, out, n => ARM[n] ? arms : LEG[n] ? mid : trunk);
  const foot = {}; let y = lerp(A[1], to[1], mid); for (const c of 'lr') { // where each foot is by now
    const T = S[c], [a, z] = T.w, k = smooth(a, z, u), p = P(A, c + 'Ankle'), q = P(to, c + 'Ankle'), at = mixed(p, q, k), d = Math.hypot(p[0] - q[0], p[2] - q[2]), arc = (smooth(25, 70, d) * 32 + clamp((d - 70) * .2, 0, 55)) * K * (1 - smooth(30, 110, Math.max(T.from, T.to))) * Math.sin(clamp((u - a) / (z - a)) * Math.PI); at[1] += arc;
    const L1 = lerp(far(P(A, c + 'Hip'), P(A, c + 'Knee')), far(P(to, c + 'Hip'), P(to, c + 'Knee')), mid), L2 = lerp(far(P(A, c + 'Knee'), p), far(P(to, c + 'Knee'), q), mid), hip = P(out, c + 'Hip'), air = lerp(T.from, T.to, k) + arc, reach = (L1 + L2) * .998, e = Math.min(reach * .97, Math.hypot(hip[0] - at[0], hip[2] - at[2])); y = Math.min(y, at[1] + Math.sqrt(reach * reach - e * e) - (hip[1] - out[1]) + smooth(30, 160, air) * 700); foot[c] = { k, at, L1, L2 }; }
  y -= 16 * K * Math.sin(Math.PI * smooth(.3, 1, u)) * (F.rest && to[1] - gy > 600 * K ? 1 : 0); /* the knees give a little as the weight comes on to both feet */ const d = y - out[1]; for (let i = 1; i < out.length; i += 3) out[i] += d;
  const H = w.passage.heading(out), fx = Math.cos(H) * 30, fz = Math.sin(H) * 30; for (const c of 'lr') { const { k, at, L1, L2 } = foot[c], hip = P(out, c + 'Hip'), bend = q => less(P(q, c + 'Knee'), mixed(P(q, c + 'Hip'), P(q, c + 'Ankle'), .5)), [kn, an] = ik(hip, at, L1, L2, mixed(bend(A), bend(to), mid).map((v, i) => v + [fx, 0, fz][i])); out.set(kn, I[c + 'Knee'] * 3); out.set(an, I[c + 'Ankle'] * 3);
    for (const n of ['Heel', 'Toe']) { const a = less(P(A, c + n), P(A, c + 'Ankle')), z = less(P(to, c + n), P(to, c + 'Ankle')), v = mixed(a, z, k), l = lerp(Math.hypot(...a), Math.hypot(...z), k) / (Math.hypot(...v) || 1); out.set(v.map((q, i) => an[i] + q * l), I[c + n] * 3); } }
  const e = smooth(.84, 1, u); if (e > 0) for (let i = 0; i < out.length; i++) out[i] = lerp(out[i], to[i], e); return out;
}

export class Figure {
  constructor(w, scale = 1) { this.w = w; this.b = new Body(w.m, { scale, seed: scale * 50 }); this.b.ground = w.b.ground; this.pose = new Float32Array(w.m.n * 3); this.at = 'new'; }
  stand(x, z, face, dt) { const b = this.b; if (this.at !== 'stands') { this.at = 'stands'; b.place(x, z, face); b.face = face; } b.update(dt, null); this.pose.set(b.pose); }
  dance(pose, dt) { if (this.at === 'stands') this.F = rises(this.pose); this.at = 'dances'; this.fade(pose, dt); }
  rest(dt, sits) { const b = this.b, w = this.w; if (this.at === 'new') return true; if (this.at !== 'rests') { const was = this.at; this.at = 'rests'; if (was === 'dances') { const h = w.passage.heading(this.pose); b.place(this.pose[0] / 1000, this.pose[2] / 1000, h); b.restSeat = sits ? { face: h, hands: w.lapHands() } : null; this.F = settle(w, b, this.pose, { sits }); } } b.update(dt, null); this.fade(b.pose, dt); return !this.F; }
  fade(to, dt) { const q = this.F && ease(this.w, this.F, this.b, to, dt); if (!q) this.F = null; this.pose.set(q || to); }
}

const all = w => [w.b, w.amb, w.behind, ...Object.values(w.people || {}).map(P => P.b), ...Object.values(w.company || {}).map(c => c.b)].filter(Boolean);
export const atRest = w => !all(w).some(b => b.comes && b.comes.t < b.comes.len && w.t - b.comes.at < .3 || b === w.b && !b.going && b.speed < .05 && (b.step.l > 0 || b.step.r > 0) /* and no foot of hers still in the air */);
export function afterRest(w, sec, fn, till = () => true, most = 4) { w.after_(sec, function wait() { if ((most -= .04) > 0 && !(till() && atRest(w))) w.after_(.04, wait); else fn(); }); }
