// Noor's white hat comes off before she dances and goes on again when she goes to work, in sight and by her own hand.
//   hatOff(w)          she lifts it off, carries it to the crate or the bollard, whichever is nearer, and puts it down
//   hatOn(w, then)     she goes to where it is, picks it up, and puts it on as she goes on to what comes next
//   hatWait(l, w)      a round or a dance that comes while it is still in her hand: a gate that holds the line back until it is down (before3 in chapter3.js)
//   hatHand(w, N, dt)  every frame: what her right hand is doing, for arms3
//   drawHat(w, front, g)   the hat, when it is not on her head
// w.shown.helmetOff is where it lies: 'crate', 'bollard' (1 is the bollard too), or nothing when she has it on. It is kept in the saved game. w.hat3 is only the movement; its `lands` is where the hat will lie, and a game saved meanwhile has it there already (pack() in saved.js)
import { INK, line, lerp, smooth } from './draw.js';
import { headFrame } from './chapter3-people.js';

const LIFT = .5, OFF = .8, PUT = .6, UP = .65, WIDE = .118, BACK = .122, PEAK = .158, HIGH = .104; /* seconds; and metres: half its width, from its middle to the back of the brim and to the end of the peak, and how high it is */
const lies = w => w.shown.helmetOff === 'crate' ? 'crate' : 'bollard';
const spot = (w, where) => w.set.at.hat[where];
const add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); }, mix = (a, c, k) => a.map((v, i) => lerp(v, c[i], k)), Y = [0, 1, 0];
const reached = (w, b, P) => { const A = w.at(b.z), R = w.at(P.z), gy = b.gy || 0; return [b.x + (R.x(P.x) - A.x(b.x)) / A.S, gy + (A.y(gy, b.z) - R.y(P.y, P.z)) / A.S, b.z + .3]; }; /* where it lies, as her own body is drawn: a hand put there is seen on it. A body is drawn without the floor's slope, so the place on the floor would be seen half a metre off */
const facing = (w, P) => { const S = P.stand, q = reached(w, S, P); return Math.atan2(q[2] - S.z, q[0] - S.x); }, there = (w, P) => ({ ...P.stand, face: facing(w, P) }); /* where she stands for it, turned to it */
const carry = (w, H, step) => w.goes3('Noor', { ...there(w, spot(w, H.where)), v: 1.7, must: 1, then: () => step('put') });

export function hatOff(w) {
  const N = w.people?.Noor, S = w.shown; if (!N || N.gone || S.helmetOff || w.hat3) return;
  const far = k => Math.abs(spot(w, k).x - N.b.x), where = far('crate') < far('bollard') ? 'crate' : 'bollard'; w.goes3('Noor', null); w.hat3 = { do: 'lift', t: 0, where, lands: where };
}
export function hatOn(w, then) {
  const N = w.people?.Noor, S = w.shown; if (!N || N.gone || !S.helmetOff) return then(); const where = lies(w);
  w.hat3 = { do: 'go', t: 0, where, then }; w.goes3('Noor', { ...there(w, spot(w, where)), v: 2.1, must: 1, then: () => Object.assign(w.hat3, { do: 'take', t: 0 }) });
}
export const hatWait = (l, w) => w.hat3?.lands && (l.tags.learn || l.tags.dance) ? { quiet: 1, test: () => !w.hat3?.lands } : null;

// how her right arm is, from her own body: forward, right. p: the middle of the palm. d: the way the hand points. n: the way the palm looks. pole: the elbow
function arms(w, b, P) {
  const f = [Math.cos(b.heading), 0, Math.sin(b.heading)], r = [-f[2], 0, f[0]], K = b.scale || 1, F = headFrame(b), h = b.joint('rHand'), o = [b.x, 0, b.z], ahead = (h[0] - b.x) * f[0] + (h[2] - b.z) * f[2], at = reached(w, b, P), to = unit([at[0] - b.x, 0, at[2] - b.z]);
  const brim = add(add(F.at(0, .07, 0), f, PEAK * .9), r, .03), side = add(add(add(o, f, .02 + .6 * ahead), r, .27 * K), Y, Math.min(h[1], b.gy + .84 * K));
  return { f, r,
    brim: { p: brim, d: unit(add(add(Y, f, -.55), r, -.2)), n: f.map(v => -v), pole: add(add(r, Y, -.7), f, .5) },
    high: { p: add(add(brim, Y, .1), f, .07), d: unit(add(Y, f, -.35)), n: f.map(v => -v), pole: add(add(r, Y, -.7), f, .5) },
    side: { p: side, d: unit(add([0, -1, 0], f, .12)), n: r.map(v => -v), pole: add(f.map(v => -v), r, .5) },
    low: { p: add(add(at, to, -BACK), Y, .02), d: unit(add(to, Y, -.55)), n: [0, -1, 0], pole: add(r, Y, -.4) } };
}
const between = (a, c, k) => ({ target: mix(a.p, c.p, k), dir: unit(mix(a.d, c.d, k)), palm: unit(mix(a.n, c.n, k)), pole: unit(mix(a.pole, c.pole, k)) });

export function hatHand(w, N, dt) {
  const H = w.hat3, b = N?.b; if (!H || !b) return null; const P = spot(w, H.where), step = to => { H.do = to; H.t = 0; }; H.t += dt; b.want.fold = 0;
  if (H.do === 'go') return null; const A = arms(w, b, P); let g = null; /* turn: how the hat hangs in the hand. 0 level, held by the peak; 1 down at her side, held by the edge; 2 level again, held by the back of the brim */
  if (H.do === 'lift') { if (H.t > LIFT) H.held = 1; H.turn = 0; g = { ...between(A.brim, A.high, smooth(LIFT, OFF, H.t)), closed: H.t > LIFT * .8 }; if (H.t >= OFF) { step('carry'); carry(w, H, step); } return g; }
  if (H.do === 'carry') { if (!w.walks3?.Noor?.must) carry(w, H, step); /* whatever took her off her way, she goes on to where it is put down */ const k = smooth(0, .55, H.t); H.turn = k; return { ...between(A.high, A.side, k), closed: true }; }
  if (H.do === 'put') { b.want.fold = P.fold; const k = smooth(0, PUT, H.t); H.turn = 1 + k; if (H.t >= PUT + .2) { w.shown.helmetOff = H.where; w.hat3 = null; b.want.fold = 0; w.sound.foot('lino', .25); } return { ...between(A.side, A.low, k), closed: true }; }
  if (H.do === 'take') { b.want.fold = P.fold; H.turn = 2; if (H.t >= PUT) { H.held = 1; w.shown.helmetOff = 0; step('up'); H.then?.(); } /* it goes on as she walks */ return { ...between(A.low, A.low, 0), closed: H.t > PUT * .7 }; }
  if (H.do === 'up') { const k = smooth(0, UP, H.t); H.turn = 2 - 2 * k; if (H.t >= UP) w.hat3 = null; return { ...between(A.low, A.brim, k), closed: true }; }
  return null;
}

// the hat from any side. put: a point in metres to the picture. C: the middle of its brim. up, front: which way its crown and its peak point. s: a metre in the picture
function hat(g, put, C, up, front, s, dark) {
  const side = unit([up[1] * front[2] - up[2] * front[1], up[2] * front[0] - up[0] * front[2], up[0] * front[1] - up[1] * front[0]]), N = 28, W = Math.max(1.15, .0075 * s), tone = c => dark ? '#' + c.match(/../g).map((h, i) => Math.round(parseInt(h, 16) * [.46, .5, .6][i]).toString(16).padStart(2, '0')).join('') : '#' + c;
  const ring = (wide, back, peak, high) => Array.from({ length: N }, (_, i) => { const a = i / N * Math.PI * 2, c = Math.cos(a), q = Math.sin(a); return put(add(add(add(C, side, wide * c), front, (q > 0 ? back + (peak - back) * q ** 3 : back) * q), up, high)); });
  const fill = (q, c) => { g.fillStyle = c; g.beginPath(); q.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.closePath(); g.fill(); }, edge = (q, o = {}) => line(g, [...q, q[0]], { w: W, color: INK, straight: true, seed: 60, ...o });
  const brim = ring(WIDE, BACK, PEAK, 0), crown = hull([0, .3, .55, .78, .93, 1].flatMap(h => { const k = Math.sqrt(1 - h * h) * .85; return ring(WIDE * k, BACK * k, BACK * k, h * HIGH); }));
  let turn = 0; for (let i = 0; i < N; i++) { const [x, y] = brim[i], [u, v] = brim[(i + 1) % N]; turn += x * v - u * y; } const inside = turn < 0; /* its open side is towards us */
  const ridge = [-.75, -.4, 0, .4, .75].map(a => put(add(add(C, front, BACK * .85 * a), up, HIGH * Math.sqrt(1 - a * a) * 1.03)));
  g.save(); g.lineJoin = 'round';
  if (inside) { fill(crown, tone('e2dccb')); edge(crown); fill(brim, tone('ece7d9')); edge(brim); const hole = ring(WIDE * .82, BACK * .82, BACK * .82, 0); fill(hole, tone('6f695e')); edge(hole, { w: W * .7, seed: 61 }); const web = ring(WIDE * .78, BACK * .78, BACK * .78, HIGH * .35); for (const i of [2, 7, 12]) line(g, [web[i], web[i + N / 2]], { w: W * 1.1, color: tone('b9b09d'), straight: true, seed: 62 + i }); }
  else { fill(brim, tone('d4cdbc')); edge(brim); fill(crown, tone('ece7d9')); edge(crown); line(g, ridge, { w: Math.max(.9, .006 * s), color: tone('a8a090'), straight: true, seed: 63 }); }
  g.restore();
}
function hull(q) { const s = [...q].sort((a, b) => a[0] - b[0] || a[1] - b[1]), half = L => { const o = []; for (const p of L) { while (o.length > 1 && (o.at(-1)[0] - o.at(-2)[0]) * (p[1] - o.at(-2)[1]) - (o.at(-1)[1] - o.at(-2)[1]) * (p[0] - o.at(-2)[0]) <= 0) o.pop(); o.push(p); } o.pop(); return o; }; return [...half(s), ...half(s.reverse())]; }

export function drawHat(w, front, g) {
  const S = w.shown, H = w.hat3; if (!w.set.at?.hat || !S?.helmetOff && !H?.held) return;
  const where = H?.held ? H.where : lies(w), P = spot(w, where), R = w.at(P.z), rest = p => [R.x(p[0]), R.y(p[1], p[2])], O = [P.x, P.y, P.z], turned = facing(w, P), F0 = [Math.cos(turned), 0, Math.sin(turned)], over = w.set.things.find(T => T.id === 'quay-' + where).front + .01;
  if (!H?.held) { front.push([over, () => hat(g, rest, O, Y, F0, R.S, S.lightsOut)]); return; }
  const b = w.people.Noor.b, near = H.do === 'put' ? H.t > PUT * .4 : H.do === 'up' && H.t < UP * .4, z = near ? over : b.z + (H.do === 'carry' && Math.cos(b.heading) < -.2 ? -.02 : .02); /* her right side is the far one when she goes to the left */
  front.push([z, () => {
    const q = b.drawn3 || b.pose, f = [Math.cos(b.heading), 0, Math.sin(b.heading)], r = [-f[2], 0, f[0]], V = w.at(b.z), seen = p => w.seen_(V, b, p), h = b.joint('rHand', q), a = H.turn * Math.PI / 2, grip = lerp(H.turn < 1 ? PEAK : WIDE, H.turn < 1 ? WIDE : BACK, H.turn % 1) - .015;
    let C = add(add(h, f, -Math.cos(a) * grip), Y, -Math.sin(a) * grip), up = unit(add(mix([0, 0, 0], Y, Math.abs(Math.cos(a)) + .18), r, Math.sin(a))), fr = f; /* in her hand */
    const on = H.do === 'lift' ? 1 - smooth(LIFT, OFF, H.t) : H.do === 'up' ? smooth(UP - .25, UP, H.t) : 0; if (on) { const D = headFrame(b, q); C = mix(C, D.at(0, .064, 0), on); up = unit(mix(up, D.up, on)); fr = unit(mix(f, D.fwd, on)); }
    const k = H.do === 'put' ? smooth(PUT - .2, PUT + .15, H.t) : H.do === 'up' ? 1 - smooth(0, .22, H.t) : 0; fr = unit(mix(fr, F0, k)); fr = unit(add(fr, up, -(fr[0] * up[0] + fr[1] * up[1] + fr[2] * up[2])));
    const at = seen(C), to = rest(O), dx = lerp(0, to[0] - at[0], k), dy = lerp(0, to[1] - at[1], k); /* and the last of the way down, and the first of the way up, between the hand and where it lies */
    hat(g, p => { const s = seen(p), c = rest(add(O, add(p, C, -1))); return k ? mix([s[0] + dx, s[1] + dy], c, k) : s; }, C, unit(mix(up, Y, k)), fr, V.S, S.lightsOut);
  }]);
}
