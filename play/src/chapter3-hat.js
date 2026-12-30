// Noor's white hat comes off before she dances and goes on again when she goes to work, in sight and by her own hand.
//   hatOff(w)          she lifts it off, carries it to the crate or the bollard, whichever is nearer, and puts it down
//   hatOn(w, then)     she goes to where it is, picks it up, and puts it on as she goes on to what comes next
//   hatHand(w, N, dt)  every frame: what her right hand is doing, for arms3
//   drawHat(w, front, g)   the hat, when it is not on her head
// w.shown.helmetOff is where it lies: 'crate', 'bollard' (1 is the bollard too), or nothing when she has it on. It is kept in the saved game. w.hat3 is only the movement
import { INK, line, lerp, smooth } from './draw.js';

const LIFT = .55, OFF = .85, PUT = .6, UP = .65;
const lies = w => w.shown.helmetOff === 'crate' ? 'crate' : 'bollard';
const spot = (w, where) => w.set.at.hat[where];

export function hatOff(w) {
  const N = w.people?.Noor, S = w.shown; if (!N || N.gone || S.helmetOff || w.hat3) return;
  const far = k => Math.abs(spot(w, k).x - N.b.x); w.goes3('Noor', null); w.hat3 = { do: 'lift', t: 0, where: far('crate') < far('bollard') ? 'crate' : 'bollard' };
}
export function hatOn(w, then) {
  const N = w.people?.Noor, S = w.shown; if (!N || N.gone || !S.helmetOff) return then(); const where = lies(w);
  w.hat3 = { do: 'go', t: 0, where, then }; w.goes3('Noor', { ...spot(w, where).stand, v: 2.1, must: 1, then: () => Object.assign(w.hat3, { do: 'take', t: 0 }) });
}

export function hatHand(w, N, dt) {
  const H = w.hat3, b = N?.b; if (!H || !b) return null; const P = spot(w, H.where), step = to => { H.do = to; H.t = 0; }; H.t += dt; b.want.fold = 0;
  const dir = Math.cos(b.heading) < 0 ? -1 : 1, head = b.joint('head'), brim = [head[0] + dir * .07, head[1] + .12, head[2] + .1], side = [b.x + dir * .3, b.gy + 1.02, b.z + .16], low = [P.stand.x + (P.x - P.stand.x) * .8, P.reach, b.z + .2], mix = (a, c, k) => a.map((v, i) => lerp(v, c[i], k));
  if (H.do === 'lift') { if (H.t > LIFT) H.held = 1; if (H.t >= OFF) { step('carry'); w.goes3('Noor', { ...P.stand, v: 1.7, must: 1, then: () => step('put') }); } return { target: brim, closed: H.t > LIFT * .8 }; }
  if (H.do === 'carry') return { target: mix(brim, side, smooth(0, .5, H.t)), closed: true };
  if (H.do === 'put') { b.want.fold = P.fold; if (H.t >= PUT + .2) { H.held = 0; w.shown.helmetOff = H.where; w.hat3 = null; b.want.fold = 0; w.sound.foot('lino', .25); } return { target: mix(side, low, smooth(0, PUT, H.t)), closed: true }; }
  if (H.do === 'go') return null;
  if (H.do === 'take') { b.want.fold = P.fold; if (H.t >= PUT) { H.held = 1; w.shown.helmetOff = 0; step('up'); H.then?.(); } /* it goes on as she walks */ return { target: low, closed: H.t > PUT * .7 }; }
  if (H.do === 'up') { if (H.t >= UP) w.hat3 = null; return { target: mix(low, brim, smooth(0, UP, H.t)), closed: true }; }
  return null;
}

export function drawHat(w, front, g) {
  const S = w.shown, H = w.hat3; if (!w.set.at?.hat || !S?.helmetOff && !H?.held) return;
  const P = spot(w, H?.held ? H.where : lies(w)), R = w.at(P.z), rest = [R.x(P.x), R.y(P.y, P.z), R.S]; let at = rest, z = w.set.things.find(T => T.id === 'quay-' + (H?.held ? H.where : lies(w))).front + .01;
  if (H?.held) { /* in her hand; and the last of the way down, and the first of the way up, between the hand and where it lies */
    const b = w.people.Noor.b, h = b.joint('rHand'), A = w.at(h[2]), hd = b.joint('head'), D = w.at(hd[2]), hand = [A.x(h[0]), A.y(h[1] - .01, h[2]), A.S], on = [D.x(hd[0]), D.y(hd[1] + .08, hd[2]), D.S];
    const [to, k] = H.do === 'put' ? [rest, smooth(PUT - .15, PUT + .2, H.t)] : H.do === 'lift' ? [on, 1 - smooth(LIFT, OFF, H.t)] : H.do === 'up' ? H.t < .25 ? [rest, 1 - smooth(0, .25, H.t)] : [on, smooth(UP - .25, UP, H.t)] : [rest, 0];
    at = hand.map((v, i) => lerp(v, to[i], k)); z = Math.max(z, b.z + .12);
  }
  front.push([z, () => {
    const [x, y, u] = at; g.save(); g.fillStyle = S.lightsOut ? '#6c7384' : '#ece8dc'; g.strokeStyle = INK; g.lineWidth = 1.6;
    g.beginPath(); g.arc(x, y - .02 * u, .115 * u, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
    line(g, [[x - .15 * u, y - .012 * u], [x + .15 * u, y - .012 * u]], { w: 2.2, color: INK, straight: true, seed: 44 }); g.restore();
  }]);
}
