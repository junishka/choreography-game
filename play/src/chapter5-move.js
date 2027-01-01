// How people get about in chapter five: they walk, in sight, round one another, and a round or a watched dance waits until they are there.
//   w.goes5(name, { x, z, face, v, back, then })   somebody walks there. back: backwards, their face to whoever they are leaving
//   step5(w, b, o, dt)   one step of such a walk for any body, Berit's too. True when they are there, and have turned to face what they were to face
//   soft5: the last thing done to a body in a frame (chapter three's)
import { clamp, smooth } from './draw.js';
import { stride } from './clip.js';
import { back3, soft3 } from './chapter3-move.js';
export { soft3 as soft5 };
const APART = .85, turn = a => Math.atan2(Math.sin(a), Math.cos(a));
export const at5 = (b, to) => Math.hypot(b.x - to.x, b.z - to.z) < .09 && Math.abs(turn((to.face ?? b.heading) - b.heading)) < .6;

export function step5(w, b, o, dt) {
  o.t = (o.t || 0) + dt; o.vx ??= 0; o.vz ??= 0; const dx = o.x - b.x, dz = o.z - b.z, d = Math.hypot(dx, dz), slow = smooth(.15, .7, d), late = o.t > 9 ? 0 : 1; let ux = d > .01 ? dx / d : 0, uz = d > .01 ? dz / d : 0;
  if (d > .3 && !o.through) for (const c of [w.b, ...Object.values(w.people || {}).filter(P => !P.gone && !P.thing).map(P => P.b)]) { /* round the others, by the side they are on already */
    if (c === b) continue; const x = b.x - c.x, z = b.z - c.z, l = Math.hypot(x, z); if (l < APART && l > 1e-3 && x * ux + z * uz < .3 * l) { const p = (1 - l / APART) * 1.8 * slow * late, s = Math.sign(x * -uz + z * ux) || 1, a = ux, q = uz; ux += x / l * p * .7 - q * s * p; uz += z / l * p * .7 + a * s * p; }
  }
  const l = Math.hypot(ux, uz) || 1, v = Math.min(o.v || 1.3, Math.sqrt(2.6 * d), 3 * d + .03), ax = ux / l * v - o.vx, az = uz / l * v - o.vz, a = Math.hypot(ax, az), most = 3.6 * dt, k = a > most ? most / a : 1; o.vx += ax * k; o.vz += az * k; const s = Math.hypot(o.vx, o.vz);
  if (d < .03) { b.going = 0; b.look = null; b.vx = b.vz = 0; b.lock = { l: null, r: null }; b.off = { l: [0, 0], r: [0, 0] }; if (o.face != null) b.face = o.face; return true; }
  stride(w, b, dt, Math.min(s, d / Math.max(dt, 1e-3)), false, s > .05 ? Math.atan2(o.vz, o.vx) : b.heading); b.going = s; b.lock = { l: null, r: null }; b.off = { l: [0, 0], r: [0, 0] }; return false;
}
export function go5(w, n, to) { w.walks5 ||= {}; const A = w.set.at, b = w.people?.[n]?.b, near = p => Math.hypot(p.x - A.chair.x, p.z - A.chair.z) < .3; if (to && A?.front && b && !to.round && near(b) !== near(to)) return go5(w, n, { ...A.front, v: to.v, through: 1, round: 1, then: () => go5(w, n, { ...to, round: 1 }) }); /* round the arm of the armchair, not through it */ if (!to) delete w.walks5[n]; else w.walks5[n] = { ...to }; }
export function walk5(w, dt) {
  for (const n in w.walks5) { const o = w.walks5[n], P = w.people?.[n]; if (!P || P.gone) { delete w.walks5[n]; continue; } P.path = null; P.b.clip5 = null; for (const k of ['sit', 'chair', 'kneel', 'fold']) P.b.want[k] = 0; if ((o.back ? back3 : step5)(w, P.b, o, dt)) { if (w.walks5[n] === o) delete w.walks5[n]; o.then?.(); } }
}
