// Berit and Noor as modelled figures: ?figure=modelled, for now in chapter three, in all of its places. Without that word in the address nothing here runs but the lines that say what is in it.
// joinModelled(w) puts itself over four things the world does: among() for Berit (what the painted figure is laid into a picture by), drawPerson() for Noor, stand(), the flat shape under somebody's feet, for both: they cast a shadow of their own; and peopleAt(), for Noor's hat when it is off her head (hat.js).
// Everything else is as it was: who stands where, in front of and behind what, the joints they have, and what they hold.
import { step } from './skeleton.js';
import { PLACES } from './light.js';
import { Modelled } from './people.js';
import { held as hatHeld, lying } from './hat.js';
import text from 'thread:./make.thread.js';

const url = () => URL.createObjectURL(new Blob([text], { type: 'text/javascript' })); // a page that is opened from the disk may not start a thread from a file

// Somebody has hold of somebody's wrist. The joints bring the hand to it within a hand's breadth, and the painted hands are big enough to make up for that; these are not. So the hand that is closed goes the rest of the way, until the wrist lies in the crook of its fingers in the picture; the elbow goes half as far, and the shoulder a little. pose: as it is to be drawn
const TAKE = [['Wrist', 1], ['Hand', 1], ['Index', 1], ['Pinky', 1], ['Elbow', .55], ['Shoulder', .2]], WAY = new Map(); // WAY: how far each hand has gone, in metres of picture
function hold(w, b, other, pose, fing) {
  const cut = (w.cuts || 0) + w.set.id; let H = WAY.get(b); if (!H || H.cut !== cut || w.t < H.t) WAY.set(b, H = { cut, t: w.t, l: [0, 0], r: [0, 0] }); const near = 1 - Math.exp(-(w.t - H.t) * 16), I = w.m.i, J = (q, n) => { const k = I[n] * 3; return [q[k] / 1000, q[k + 1] / 1000, q[k + 2] / 1000]; }, V = w.at(b.z), U = other && w.at(other.z); H.t = w.t; let out = pose;
  ['l', 'r'].forEach((c, i) => { const shut = other && fing ? step(.55, .85, fing[i][1]) : 0, to = [0, 0]; if (shut) { const a = J(pose, c + 'Wrist'), h = J(pose, c + 'Hand'), p = w.seen_(V, b, a.map((v, j) => v + (h[j] - v) * .85)); let best = null;
      for (const s of ['l', 'r']) { const e = J(other.pose, s + 'Elbow'), t = J(other.pose, s + 'Wrist'), q = w.seen_(U, other, t.map((v, j) => v + (e[j] - v) * .04)), d = [(q[0] - p[0]) / V.S, (p[1] - q[1]) / V.S], l = Math.hypot(...d); if (!best || l < best.l) best = { l, d }; } const k = shut * (1 - step(.13, .19, best.l)); to[0] = best.d[0] * k; to[1] = best.d[1] * k; }
    const go = H[c]; go[0] += (to[0] - go[0]) * near; go[1] += (to[1] - go[1]) * near; if (Math.hypot(...go) < .0005) return; if (out === pose) out = pose.slice(); for (const [n, f] of TAKE) { const j = I[c + n] * 3; out[j] += go[0] * 1000 * f; out[j + 1] += go[1] * 1000 * f; } }); return out; }

const calm = b => b.clip || b.clip3 || b.kneel > .3 || b.lie > .3 ? 0 : 1; // standing and walking about, as against a dance: see move() in people.js

export function joinModelled(w) {
  let M; try { const src = url(); M = new Modelled(w.m.names || window.MARKING_MOTION.joints, () => new Worker(src)); } catch (e) { console.error('no modelled figure here:', e); return; } const over = (name, fn) => { w[name] = function (...a) { const was = (...b) => Object.getPrototypeOf(w)[name].apply(w, b); return fn(was, ...a); }; }, here = () => !!PLACES[w.set?.id] && !w.plainFigure, noor = () => w.people?.Noor;
  over('among', (was, g, V, at, f, fig, under) => {
    if (fig !== w.figB || !here()) return was(g, V, at, f, fig, under); let o = null; fig.draw = (_, V_, pose, at_, o_) => { o = { ...o_, pose }; return true; }; try { f(null); } finally { delete fig.draw; } // what the painted one would have been asked for
    w.redraw_ = null; o.pose = hold(w, w.b, noor()?.gone ? null : noor()?.b, o.pose, o.fingers); under?.(o.pose); const put = M.draw(w, V, M.people.berit, o.pose, at, { wear: o.outfit.coat ? 'coat' : 'tunic', shoes: o.outfit.shoes, fingers: o.fingers, calm: calm(w.b) }); put(g); w.redraw_ = put; return true; });
  over('drawPerson', (was, g, V, P) => {
    if (P !== noor() || !here()) return was(g, V, P); const b = P.b, X = w.shown || {}, held = P.hold, pose = hold(w, b, w.b, b.pose, b.fing); w.redraw_ = null; if (held) w.heldThing(g, V, b, pose, held, 0);
    const put = M.draw(w, V, M.people.noor, pose, { x: b.x, y: b.gy, z: b.z }, { wear: 'jacket', shoes: !X.bare, hat: !X.helmetOff && !w.hat3?.held, held: hatHeld(w, b), fingers: b.fing, calm: calm(b) }); put(g); w.redraw_ = put; if (held) w.heldThing(g, V, b, pose, held, 1); });
  const wait = () => !M.prepared && here(); over('update', (was, dt) => was(wait() ? 0 : dt)); over('render', was => { if (!wait()) return was(); w.g.setTransform(1, 0, 0, 1, 0, 0); w.g.drawImage(w.paperC, 0, 0); }); // only for a game that is opened on the quay itself, for about a second: bare paper, as it is until the picture of a place is in, and no time passes. From the chapter's card, or from any other place, they have long been made when she gets here
  const get = () => { if (!M.prepare(w)) requestAnimationFrame(get); }; requestAnimationFrame(get);
  over('peopleAt', (was, front, g, V, B) => { const A = here() && w.set.at, hat = A?.hat; if (!hat) return was(front, g, V, B); A.hat = null; try { was(front, g, V, B); } finally { A.hat = hat; } lying(M, w, front, g); }); // chapter3-hat.js draws none where a place has nowhere to put one
  over('stand', (was, g, V, b, at) => { if (!here() || b !== w.b && b !== noor()?.b) was(g, V, b, at); });
  w.modelled = M; return M;
}
