// Inside one place nobody vanishes, appears or jumps: they walk, in sight (the developer, of the bench and of the stage). Here is how somebody walks across a deep floor among others, and who goes where on the stage before each of the three showings and at the end.
//   w.goes(name, { x, z, face, v, free: 1, wait })     free: straight there, into the picture or out of it as well, round whoever is in the way, facing the way they go. wait: seconds before they set off
//   # act: places      on the stage, after the decision: everybody goes to where its showing begins. Said again after a reopening they go on from where they were
import { clamp, smooth } from './draw.js';
import { stride } from './clip.js';
import { PORTERS } from './chapter2-people.js';
import { PHRASES } from './phrase.js';
import { castOf } from './watched.js';

export const SIDE = { x: 9.15 }; /* where Berit watches from, to the right of all of it */
const ROOM = .62, HERS = .85; /* metres they keep from one another, and from her */

export function roam(w, n, o, dt) { // one step of it, from walkOn() in chapter2.js
  const P = w.people[n], b = P.b; P.path = null; o.t = (o.t || 0) + dt; if (o.t < (o.wait || 0)) return; o.vx ??= 0; o.vz ??= 0;
  const dx = o.x - b.x, dz = o.z - b.z, d = Math.hypot(dx, dz), near = smooth(.15, .7, d), late = o.t > 7 ? 0 : 1; let ux = d > .01 ? dx / d : 0, uz = d > .01 ? dz / d : 0;
  const keep = (q, r, k) => { const x = b.x - q.x, z = b.z - q.z, l = Math.hypot(x, z); if (l > r || l < 1e-3 || x * ux + z * uz > .3 * l) return; /* it is behind already */ const p = (1 - l / r) * k * near * late, s = Math.sign(x * -uz + z * ux) || 1; ux += x / l * p * .6 - uz * s * p; uz += z / l * p * .6 + ux * s * p; };
  keep(w.b, HERS, 1.7); for (const m in w.people) { const q = w.people[m]; if (m !== n && !q.gone) keep(q.b, ROOM, 1.2); }
  const l = Math.hypot(ux, uz) || 1, v = Math.min(o.v, Math.sqrt(2.6 * d), 3 * d + .03) /* so slow at the end that the last step is no jump into standing */, ax = ux / l * v - o.vx, az = uz / l * v - o.vz, a = Math.hypot(ax, az), most = 3.4 * dt, k = a > most ? most / a : 1; o.vx += ax * k; o.vz += az * k; const s = Math.hypot(o.vx, o.vz);
  if (d < .025) { delete w.walks[n]; b.going = 0; b.look = null; b.vx = b.vz = 0; b.lock = { l: null, r: null }; b.off = { l: [0, 0], r: [0, 0] }; if (o.face != null) b.face = o.face; o.then?.(); return; }
  stride(w, b, dt, Math.min(s, d / Math.max(dt, 1e-3)), false, s > .05 ? Math.atan2(o.vz, o.vx) : b.heading); b.going = s; const [lo, hi] = w.set.z; b.z = clamp(b.z, Math.min(.4, lo), hi + .1); b.lock = { l: null, r: null }; b.off = { l: [0, 0], r: [0, 0] };
}

const send = (w, n, to, i = 0) => { const P = w.people?.[n]; if (!P || P.gone) return; const b = P.b, o = w.walks?.[n]; if (o?.free && Math.abs(o.x - to.x) < .02 && Math.abs(o.z - to.z) < .02) return; /* on the way there already */ P.path = null; b.clip = null; b.hands = { l: null, r: null }; w.goes(n, null); if (Math.hypot(b.x - to.x, b.z - to.z) < .06) { if (to.face != null) b.face = to.face; to.then?.(); return; } w.goes(n, { v: 1.2, ...to, free: 1, wait: i * .13 }); };
const turns = w => { if (w.watch && !w.watch.gone && w.b.x > SIDE.x - 1.2) w.b.face = Math.PI - .35; }; /* from the side she turns round to them */
export const start = (w, cast) => { turns(w); cast.forEach((o, i) => o.who && o.who !== 'Berit' && send(w, o.who, { x: o.x, z: o.z, face: .3 }, i)); }; /* each to where they stand on the first count */

export function row(w, x0 = 2.2, dx = .78, z = .42) { turns(w); PORTERS.filter(n => w.people?.[n] && !w.people[n].gone).sort((a, b) => (w.walks[a]?.x ?? w.people[a].b.x) - (w.walks[b]?.x ?? w.people[b].b.x)).forEach((n, i) => send(w, n, { x: x0 + i * dx, z: z + i % 2 * .26, face: 1.2, v: 1.15 }, i)); } /* along the back, nobody across anybody */
export const beside = w => send(w, 'Casimir', { x: 8.4, z: w.set.z[0], face: Math.PI - .4, v: 1.15 });
export function places(w, way) { if (w.set.id !== 'weighhouse-stage' || !w.people?.Casimir) return; const id = { restore: 'herring-restored', remake: 'herring-remade' }[way]; w.canon = null; if (id) start(w, castOf(w, id)); else { row(w); beside(w); } }

// to find their shoes: each by the nearer side, not all at once and not in step, and whoever has further to go is quicker
export function shoes(w) { const S = w.set, mid = S.width / 2 - .3, all = PORTERS.filter(n => w.people?.[n] && !w.people[n].gone), out = n => { const x = w.people[n].b.x; return x < mid ? x : S.width - x; }; all.sort((a, b) => out(a) - out(b)).forEach((n, i) => { const P = w.people[n], left = P.b.x < mid; send(w, n, { x: left ? -.8 : S.width + .8, z: clamp(P.b.z, .45, 1.2), v: clamp(.85 + out(n) * .09, 1.05, 1.4) + [.02, .1, -.03, .06, 0, .08, -.05, .04][PORTERS.indexOf(n)], then: () => { P.gone = 1; } }, i * 2.6); }); }
export function teach(w) { const b = w.b, q = PHRASES['herring-far-side'].by; send(w, 'Casimir', { x: b.x + q.x, z: w.set.box[3] + q.z, face: .3, v: 1.35 }); } /* on the square: round behind her to where he will teach her from, which is the middle, before the round begins */
export const off = w => { const P = w.people.Casimir, L = w.people.Pell; if (L && !L.gone && !w.b.clip) w.b.face = L.b.x > w.b.x ? .35 : Math.PI - .35; /* and Pell is speaking to her */ send(w, 'Casimir', { x: w.set.width + .8, z: w.set.z[0], v: 1.3, then: () => { P.gone = 1; } }, 3); };
