// Noor's hat when it is not on her head: in her hand, on the way down to where it lies, and there. chapter3-hat.js says what she does with it and when, and draws it as a flat thing; here it is the same modelled hat that she wears, so that nothing changes as she lifts it.
//   held(w, b)         what goes into the picture of her while it is in her hand: how the hat is, from how her hand is
//   lying(M, w, front, g)   the hat by itself: on the crate or the bollard, and for the moment between that and her hand, when it is nearer to us than she is
import { sub, mul, unit, cross, dot, lerp, mixv, step } from './skeleton.js';

const LIFT = .5, OFF = .8, PUT = .6, UP = .65; // the seconds of chapter3-hat.js
const RIM = [0, .0650, -.012], HALF = .090, BACK = .115, PEAK = .160; // the middle of its brim in the frame of her head, and from there to where a hand takes it: at the side, behind and at the peak
const wrap = (up, front) => { const F = unit(sub(front, mul(up, dot(front, up)))); return { U: up, F, L: cross(up, F) }; };
const put = ({ L, U, F }, C) => ({ L, U, F, o: C.map((v, i) => v - U[i] * RIM[1] - F[i] * RIM[2]) }), middle = f => f.o.map((v, i) => v + f.U[i] * RIM[1] + f.F[i] * RIM[2]);
const lies = w => w.shown.helmetOff === 'crate' ? 'crate' : 'bollard';
const near = H => H.do === 'put' ? H.t > PUT * .4 : H.do === 'up' && H.t < UP * .4;

// in her hand. turn: 0 held by the peak and level, 1 down at her side with its open side to her, 2 level again and held by the back of the brim
function hand(w, b, R) {
  const H = w.hat3, a = H.turn * Math.PI / 2, f = [Math.cos(b.heading), 0, Math.sin(b.heading)], r = [-f[2], 0, f[0]], h = R.rHand, palm = h.o.map((v, i) => v - h.U[i] * .118 + h.F[i] * .012), grip = H.turn < 1 ? lerp(PEAK, HALF, H.turn) : lerp(HALF, BACK, Math.min(1, H.turn - 1));
  let C = palm.map((v, i) => v - (f[i] * Math.cos(a) + (i === 1 ? Math.sin(a) : 0)) * grip), up = unit([r[0] * Math.sin(a), Math.abs(Math.cos(a)) + .18, r[2] * Math.sin(a)]), fr = f; const on = H.do === 'lift' ? 1 - step(LIFT, OFF, H.t) : H.do === 'up' ? step(UP - .25, UP, H.t) : 0;
  if (on) { const D = R.head; C = mixv(C, middle(D), on); up = unit(mixv(up, D.U, on)); fr = unit(mixv(fr, D.F, on)); } return { C, up, fr }; }

export const held = (w, b) => { const H = w.hat3; if (!H?.held || near(H)) return null; return R => { const { C, up, fr } = hand(w, b, R); return put(wrap(up, fr), C); }; };

let kept = null; // the picture of it where it lies, and of what: it is made once, and again when the light or the size is another one
export function lying(M, w, front, g) {
  const S = w.shown, H = w.hat3, A = w.set.at?.hat, N = w.people?.Noor; if (!A || !N || H?.held && !near(H) || !H?.held && !S?.helmetOff) return; const where = H?.held ? H.where : lies(w), P = A[where], V = w.at(P.z), p = M.people.noor, k = p.scale, over = w.set.things.find(T => T.id === 'quay-' + where).front + .01;
  const q = P.stand, W = w.at(q.z), x = q.x + (V.x(P.x) - W.x(q.x)) / W.S, turned = Math.atan2(.3, x - q.x), F0 = [Math.cos(turned), 0, Math.sin(turned)], spot = { x: P.x, y: 0, z: P.z }, there = C => put(wrap([0, 1, 0], F0), C), rest = [V.x(P.x), V.y(P.y, P.z)];
  const under = (g, k) => { g.save(); g.globalAlpha *= .34 * k; g.fillStyle = '#0b0a0c'; g.beginPath(); g.ellipse(rest[0] + .01 * V.S, rest[1] + .012 * V.S, .125 * V.S, .030 * V.S, 0, 0, 7); g.fill(); g.restore(); };
  if (!H?.held) { front.push([over, () => { if (!p.R) return; const key = [w.set.id, where, S.lightsOut ? 1 : 0, V.S.toFixed(2), w.d].join(), r = .3 * V.S, e = Math.min(3, w.d * 1.6); if (kept?.key !== key) { const c = kept?.c || document.createElement('canvas'), lay = M.alone(w, V, p, 'hat', there([0, P.y / k, 0]), spot, { x: P.stand.x, y: 0, z: P.stand.z }); c.width = c.height = Math.ceil(2 * r * e); const q = c.getContext('2d'); q.setTransform(e, 0, 0, e, (r - rest[0]) * e, (r - rest[1]) * e); lay(q); kept = { key, c, x: rest[0] }; } under(g, 1); g.drawImage(kept.c, rest[0] - r, rest[1] - r, 2 * r, 2 * r); }]); return; }
  front.push([over, () => { if (!p.R) return; const b = N.b, B = w.at(b.z), h = hand(w, b, p.R), t = H.do === 'put' ? step(PUT - .2, PUT + .15, H.t) : 1 - step(0, .22, H.t), C = h.C, fr = unit(mixv(h.fr, F0, t)), up = unit(mixv(h.up, [0, 1, 0], t)), at = { x: b.x, y: b.gy, z: b.z }, now = w.seen_(B, b, [b.x + C[0] * k, b.gy + C[1] * k, b.z + C[2] * k]), z = lerp(1, V.S / B.S, t), lay = M.alone(w, B, p, 'hat', put(wrap(up, fr), C), at);
    under(g, t * t); g.save(); g.translate(lerp(now[0], rest[0], t), lerp(now[1], rest[1], t)); g.scale(z, z); g.translate(-now[0], -now[1]); lay(g); g.restore(); }]); }
