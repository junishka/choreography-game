// Where what somebody says is put over the picture: near whoever says it, inside the picture, and over nobody's face, their own included. Every chapter uses it: for the box beside a person (placeStrip() in main.js) and for the strips of the parts of herself (lettering() in world.js).
//   heed(w, dt)          every frame: how fast everybody's head goes, so that a box is not put where somebody is about to be
//   follow(w, s, o, dt)  every frame that a box is up. s: what is said, and s.box is kept on it. o: { b: whose, joint, w, h: how big the box is, side: beside the part and not over it }. It gives back { x, y } of the box's corner, and the two ends of what ties it to them: from (on the box), to (short of them)
// It is chosen once, when the line appears, and then belongs to the scene: it goes with the picture when that moves or comes nearer, and not with a head that nods or a weight that shifts. It goes along when they walk. It is chosen again only when a head, or the slip, has got under it or is about to (SOON), and stays there (STAY), and then it slides to its new place, and rather to one close by
// How a place is chosen: every place in the picture is given a cost (cost() below) and the cheapest is taken. A face or the slip under it costs so much that it is only ever taken when there is no place without; the dancer in a round nearly as much. Then: how far from them; not over somebody else's body or raised hands; not nearer to somebody else than to whoever says it; nobody's face between the two
import { clamp } from './draw.js';

// ---- to change ----
const EDGE = 8, GAP = 20, STEP = 14, STAY = .1, REST = .3, SOON = .3, LATER = [.6, .9, 1.3], WALKS = .32, SITS = .45; /* EDGE: from the edge of the picture. GAP: how far from the head it likes to be. STEP: how finely places are looked at, all of these in pixels. STAY: seconds that a head is under it before it goes. REST: seconds before it may go again. SOON: a head that will be under it in so many seconds counts as under it. LATER: and better not under it then, either. WALKS: metres that they are from where they were before it goes along. SITS: the same up and down, when they sit down or get up */
const HEAD = .155, UP = .05; /* metres: how big a head is with its hair, and how far its middle is over the joint */
const NEVER = 5000, DANCER = 1500, REACH = .25; /* what a face under it costs, and what the dancer in a round costs; and metres round her that are kept free for where she moves next */

// the picture as it is now, once for all that is asked of it in a frame
const eye = w => { const V = w.view(), A = w.aim(V); return { z: A ? A.z : 1, at: (x, y) => A ? [A.x + (x - A.zx) * A.z, A.y + (y - A.zy) * A.z] : [x, y] }; };
const spot = (w, E, p) => { const V = w.at(p[2]); return [...E.at(V.x(p[0]), V.y(p[1], p[2])), V.S * E.z]; };
function headOf(w, E, b, pose) { const h = b.joint('head', pose), n = b.joint('neck', pose), K = b.scale || 1, dx = h[0] - n[0], dy = h[1] - n[1], dz = h[2] - n[2], d = (Math.hypot(dx, dy, dz) || 1) / (UP * K), [x, y, u] = spot(w, E, [h[0] + dx / d, h[1] + dy / d, h[2]]); return { b, pose, x, y, r: HEAD * K * u, u: u * K, m: u }; }
function everyone(w) { // [body, pose]
  const L = [[w.b]]; if (w.ambHere) L.push([w.amb]); for (const n in w.people || {}) if (!w.people[n].gone) L.push([w.people[n].b]); for (const p of [...w.crowd?.list || [], ...(w.crowd?.last ? [w.crowd.last] : [])]) if ((p.fade ?? 1) > .3) L.push([p.b]);
  for (const n in w.company || {}) { const c = w.company[n]; if (c.b && (c.s ?? 0) > .3) L.push([c.b]); } for (const T of [w.dance?.six, w.recall?.done ? null : w.recall?.them]) for (const n in T || {}) if (T[n].at && T[n].pose && (T[n].a ?? 1) > .3) L.push([w.b, T[n].pose]); return L;
}
const heads_ = (w, E) => everyone(w).map(([b, p]) => headOf(w, E, b, p)).filter(h => Number.isFinite(h.x) && h.x > -h.r * .5 && h.x < w.W + h.r * .5 && h.y > -h.r * .5 && h.y < w.H + h.r * .5);
// the slip with what to press, wherever it is just now
function slip(w) { const e = document.getElementById('how'); if (!e || e.hidden) return null; const r = e.getBoundingClientRect(), c = w.cv.getBoundingClientRect(); return r.width ? [r.left - c.left, r.top - c.top, r.right - c.left, r.bottom - c.top] : null; }

// how fast every head goes, in metres a second: asked for every frame, box or no box, so that it is known when a line begins
const GOES = new WeakMap();
export function heed(w, dt) { if (!(dt > 0)) return; for (const [b, pose] of everyone(w)) { if (pose) continue; const h = b.joint('head'), g = GOES.get(b), k = 1 - Math.exp(-10 * dt); if (!g || g.t === w.t) { if (!g) GOES.set(b, { h, t: w.t, x: 0, y: 0 }); continue; } const dx = h[0] - g.h[0], dy = h[1] - g.h[1], put = Math.hypot(dx, dy) > .5; g.x = put ? 0 : g.x + (dx / dt - g.x) * k; g.y = put ? 0 : g.y + (dy / dt - g.y) * k; g.h = h; g.t = w.t; } }
// a head t seconds from now, as a box that goes along with whoever says it will find it
function ahead(h, me, t) { const g = !h.pose && GOES.get(h.b), q = GOES.get(me), along = q && Math.abs(q.x) > .3 ? q.x : 0; return { ...h, x: h.x + ((g ? g.x : 0) - along) * h.m * t, y: h.y - (g ? g.y : 0) * h.m * t }; }

// ---- measures ----
const away = (x, y, R) => Math.hypot(Math.max(R[0] - x, 0, x - R[2]), Math.max(R[1] - y, 0, y - R[3])); // from a point to a box
const shared = (a, b) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
const meets = (a, b, m) => a[0] < b[2] + m && a[2] > b[0] - m && a[1] < b[3] + m && a[3] > b[1] - m;
const between = (x, y, x0, y0, x1, y1) => { const dx = x1 - x0, dy = y1 - y0, k = clamp(((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy || 1)); return Math.hypot(x - x0 - dx * k, y - y0 - dy * k); }; // from a point to a line
const edgeOf = (x, y, R) => { const m = Math.min(16, (R[2] - R[0]) / 2), n = Math.min(14, (R[3] - R[1]) / 2); return y > R[3] ? [clamp(x, R[0] + m, R[2] - m), R[3], 0, 1] : y < R[1] ? [clamp(x, R[0] + m, R[2] - m), R[1], 0, -1] : x > R[2] ? [R[2], clamp(y, R[1] + n, R[3] - n), 1, 0] : [R[0], clamp(y, R[1] + n, R[3] - n), -1, 0]; }; // where on its edge it is tied to them, and which way that edge looks

// what else is better not covered: bodies, and hands held up
function rest(w, E, H, me) { const L = []; for (const h of H) { if (h.b.lap && !h.pose) { const q = h.b.joint('pelvis'), [x, y, u] = spot(w, E, [q[0], h.b.gy || 0, q[2]]); L.push({ box: [x - h.b.lap * u, h.y + h.r, x + h.b.lap * u, y], cost: NEVER }); } /* lap: metres to each side of somebody who sits facing us in a narrow place (Odile in the lift), where a box from under the chin down to the floor would lie over their lap */ const p = h.b.joint('pelvis', h.pose), s = h.b.joint('chest', h.pose), [px, py] = spot(w, E, p), [sx] = spot(w, E, s), u = h.u; L.push({ box: [Math.min(px, sx) - .2 * u, Math.min(h.y, py) + h.r, Math.max(px, sx) + .2 * u, Math.max(h.y, py) + .1 * u], cost: h.b === me ? 80 : 140 }); for (const n of ['lHand', 'rHand']) { const q = h.b.joint(n, h.pose); if (q[1] < s[1]) continue; const [x, y] = spot(w, E, q), a = .1 * u; L.push({ box: [x - a, y - a, x + a, y + a], cost: 60 }); } } return L; }

// all of the dancer, hands and feet, while a round is on: she is not to be behind a box either. m: metres kept free round her
const LIMBS = ['head', 'pelvis', 'lHand', 'rHand', 'lToe', 'rToe'];
function dancer(w, E, m) { if (!w.bout) return null; const Q = LIMBS.map(n => spot(w, E, w.b.joint(n))), a = (m + .06) * Q[1][2], x = Q.map(q => q[0]), y = Q.map(q => q[1]); return [Math.min(...x) - a, Math.min(...y) - a, Math.max(...x) + a, Math.max(...y) + a]; }

function choose(w, E, o, A, was) {
  const H = heads_(w, E), soon = H.map(h => ahead(h, o.b, SOON)), later = LATER.flatMap(t => H.map(h => ahead(h, o.b, t))), others = H.filter(h => h.b !== o.b || h.pose), S = slip(w), D = dancer(w, E, 0), D1 = dancer(w, E, REACH), B = rest(w, E, H, o.b), x1 = Math.max(EDGE, w.W - o.w - EDGE), y1 = Math.max(EDGE, w.H - o.h - EDGE), ax = clamp(A.x, 0, w.W), ay = clamp(A.y, 0, w.H); let best = null, least = Infinity;
  const cost = (X, Y) => {
    const R = [X, Y, X + o.w, Y + o.h], cx = X + o.w / 2, cy = Y + o.h / 2, d = away(ax, ay, R) - A.r; let c = d > o.gap ? d - o.gap : (o.gap - d) * 2; if (o.side) c += Math.max(0, Math.min(ax - R[0], R[2] - ax) + 24) * .5 + Math.abs(cy - ay) * .1; else { c += Math.abs(cx - ax) * .14; if (cy > ay - A.r) c += 120 + (cy - ay + A.r) * .4; } if (was) c += Math.hypot(X - was.x, Y - was.y) * .3; if (c >= least) return c;
    if (S && meets(R, S, 5)) c += NEVER + shared(R, S) / 20; if (D && meets(R, D, 0)) c += DANCER; if (D1) c += DANCER * shared(R, D1) / (o.w * o.h); const [ex, ey] = edgeOf(ax, ay, R); for (const L of [H, soon]) for (const h of L) { const e = away(h.x, h.y, R) - h.r; if (e < 6) c += NEVER + (6 - e) * 40; } if (c >= least) return c; for (const h of later) if (away(h.x, h.y, R) < h.r) c += 400;
    for (const h of others) { if (away(h.x, h.y, R) - h.r < d) c += 50; const t = between(h.x, h.y, ex, ey, ax, ay), m = h.r + 4; if (t < h.r) c += 500; if (o.b.lap && t < m) c += (m - t) * 25; /* somebody stands close behind whoever says it: the tail goes by their face, and not over it */ } for (const b of B) c += b.cost * Math.min(1, 1.4 * shared(R, b.box) / ((b.box[2] - b.box[0]) * (b.box[3] - b.box[1]) || 1)); return c;
  };
  const xs = [], ys = [], line = (L, from, to, through) => { for (let v = through - Math.ceil((through - from) / STEP) * STEP; v < to + STEP; v += STEP) { const q = clamp(v, from, to); if (L.at(-1) !== q) L.push(q); } }; line(xs, EDGE, x1, clamp(ax - o.w / 2, EDGE, x1)); line(ys, EDGE, y1, clamp(ay - A.r - o.gap - o.h, EDGE, y1)); if (was) { xs.push(clamp(was.x, EDGE, x1)); ys.push(clamp(was.y, EDGE, y1)); }
  xs.sort((a, b) => Math.abs(a + o.w / 2 - ax) - Math.abs(b + o.w / 2 - ax)); for (const y of ys) for (const x of xs) { const c = cost(x, y); if (c < least) { least = c; best = { x, y }; } } return { ...best, least };
}
const bad = (w, E, me, R) => { const S = slip(w); const D = dancer(w, E, 0); return S && meets(R, S, 0) || D && meets(R, D, 0) || heads_(w, E).some(h => { const q = ahead(h, me, SOON); return away(h.x, h.y, R) < h.r || away(q.x, q.y, R) < q.r; }); };

export function follow(w, s, o, dt) {
  const E = eye(w), part = o.joint || 'head', J = part !== 'head', head = headOf(w, E, o.b), here = o.b.joint(part), foot = o.b.joint('pelvis'); o.gap ??= GAP; let K = s.box;
  const anchor = at => { const [x, y] = spot(w, E, at); return J ? { x, y, r: 0 } : { x: x + head.x - spot(w, E, here)[0], y: y + head.y - spot(w, E, here)[1], r: head.r }; };
  const tie = (P, A) => { const R = [P.x, P.y, P.x + o.w, P.y + o.h], x = clamp(A.x, R[0], R[2]), y = clamp(A.y, R[1], R[3]), d = Math.hypot(x - A.x, y - A.y) || 1, u = [(x - A.x) / d, (y - A.y) / d]; K.u = u; K.off = [P.x - A.x - u[0] * A.r, P.y - A.y - u[1] * A.r]; }; /* measured from the side of the head that it is on, so that it is no closer when the picture comes nearer and the head is bigger */
  const take = was => { K.at = [...here]; K.base = foot; K.along = K.up = 0; const A = anchor(K.at), P = choose(w, E, o, A, was); K.full = P.least >= DANCER; tie(P, A); K.rest = K.full ? 2 : REST; K.under = 0; return P; };
  const jumped = K && Math.hypot(foot[0] - K.last[0], foot[2] - K.last[2]) > .6; if (!K || K.set !== w.set || jumped || K.w !== o.w || K.h !== o.h) { K = s.box = { set: w.set, last: foot, slide: [0, 0], w: o.w, h: o.h, age: 0 }; take(); } /* put somewhere else behind a held picture, and not walked */ K.last = foot; K.age += dt; K.rest -= dt;
  { const dx = foot[0] - K.base[0], dz = foot[2] - K.base[2], d = Math.hypot(dx, dz), dy = here[1] - K.at[1], k = 1 - Math.exp(-5 * dt); if (d > WALKS) K.along = 1; if (K.along) { K.at[0] += dx * k; K.at[2] += dz * k; K.base = [K.base[0] + dx * k, 0, K.base[2] + dz * k]; if (d < .06) K.along = 0; } if (Math.abs(dy) > SITS) K.up = 1; if (K.up) { K.at[1] += dy * k; if (Math.abs(dy) < .06) K.up = 0; } } /* it is where they stand that it goes along with: a bow, a nod or an arm moves nothing */
  const where = () => { const A = anchor(K.at); return { x: clamp(A.x + K.u[0] * A.r + K.off[0], EDGE, Math.max(EDGE, w.W - o.w - EDGE)), y: clamp(A.y + K.u[1] * A.r + K.off[1], EDGE, Math.max(EDGE, w.H - o.h - EDGE)) }; }; let P = where();
  K.under = bad(w, E, o.b, [P.x, P.y, P.x + o.w, P.y + o.h]) ? K.under + dt : 0; if (K.under && (K.age < .1 || K.under > STAY && K.rest <= 0)) { const was = { x: P.x + K.slide[0], y: P.y + K.slide[1] }; if (K.age >= .1) { take(was); P = where(); K.slide = [was.x - P.x, was.y - P.y]; } else { take(); P = where(); } }
  const k = Math.exp(-14 * dt); K.slide = K.slide.map(v => Math.abs(v * k) < .5 ? 0 : v * k); const x = P.x + K.slide[0], y = P.y + K.slide[1], A = J ? anchor(here) : head, R = [x, y, x + o.w, y + o.h], tx = clamp(A.x, 2, w.W - 2), ty = clamp(A.y, 2, w.H - 2), [ex, ey, nx, ny] = edgeOf(tx, ty, R), D = Math.hypot(tx - ex, ty - ey) || 1, far = away(tx, ty, R) < A.r ? 0 : Math.max(0, D - A.r - 5);
  return { x, y, from: [ex, ey], out: [nx, ny], to: [ex + (tx - ex) / D * far, ey + (ty - ey) / D * far], far };
}

// ---- the tail of a person's box: a point of the same paper, drawn round with the same line, out of the edge that looks at them ----
const NS = 'http://www.w3.org/2000/svg', LONG = 170, WIDE = 7;
export function tail(e) { const s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path'); s.setAttribute('class', 'tail'); s.append(p); e.append(s); return s; }
export function tailTo(s, P) {
  s.style.display = P.far < 5 ? 'none' : ''; if (P.far < 5) return; const k = Math.min(1, LONG / P.far), [fx, fy] = P.from, dx = (P.to[0] - fx) * k, dy = (P.to[1] - fy) * k, [nx, ny] = P.out, f = v => v.toFixed(1), a = [-nx * 1.6 - ny * WIDE, -ny * 1.6 + nx * WIDE], b = [-nx * 1.6 + ny * WIDE, -ny * 1.6 - nx * WIDE];
  s.style.left = `${fx - P.x - 1}px`; s.style.top = `${fy - P.y - 1}px`; s.firstChild.setAttribute('d', `M${f(a[0])} ${f(a[1])}L${f(dx)} ${f(dy)}L${f(b[0])} ${f(b[1])}`);
}
