// Berit and Noor as modelled figures: ?figure=modelled, for now in chapter three, in all of its places. Without that word in the address nothing here runs but the lines that say what is in it.
// joinModelled(w) puts itself over four things the world does: among() for Berit (what the painted figure is laid into a picture by), drawPerson() for Noor, stand(), the flat shape under somebody's feet, for both: they cast a shadow of their own; and peopleAt(), for Noor's hat when it is off her head (hat.js).
// Everything else is as it was: who stands where, in front of and behind what, the joints they have, and what they hold.
import { step } from './skeleton.js';
import { PLACES } from './light.js';
import { Modelled } from './people.js';
import { held as hatHeld, lying } from './hat.js';
import { rope, turns } from './rope.js';
import { figure } from '../which.js';
import { glasses, onHook, letter, PINCH, ROUND } from './things.js';
import { over as overArm, lying as coatLying } from './coat.js';
import { danced } from './repeat.js';
import { told } from './hands.js';
import { sill } from './sill.js';
import { SHUT } from '../body.js';
import { turnOver } from '../front.js';
import { joinFour } from './four.js';
import file from 'bodies:'; // their bodies, made and packed when the game was built (make.mjs): a file beside this one

// It is asked for at once, and only when the address says so: it is there before the world is
let bodies = null; if (figure === 'modelled') { const s = document.createElement('script'); s.src = file; bodies = new Promise((ok, no) => { s.onload = () => ok(window.MARKING_BODIES); s.onerror = () => no(new Error(file + ' did not arrive')); }); document.head.append(s); }

// Somebody has hold of somebody's wrist. The joints bring the hand to it within a hand's breadth, and the painted hands are big enough to make up for that; these are not. So the hand that is closed goes the rest of the way, until the wrist lies in the crook of its fingers in the picture; the elbow goes half as far, and the shoulder a little. pose: as it is to be drawn
const TAKE = [['Wrist', 1], ['Hand', 1], ['Index', 1], ['Pinky', 1], ['Elbow', .55], ['Shoulder', .2]], WAY = new Map(); // WAY: how far each hand has gone, in metres of picture
function hold(w, b, other, pose, fing) {
  const cut = (w.cuts || 0) + w.set.id; let H = WAY.get(b); if (!H || H.cut !== cut || w.t < H.t) WAY.set(b, H = { cut, t: w.t, l: [0, 0], r: [0, 0] }); const near = 1 - Math.exp(-(w.t - H.t) * 16), I = w.m.i, J = (q, n) => { const k = I[n] * 3; return [q[k] / 1000, q[k + 1] / 1000, q[k + 2] / 1000]; }, V = w.at(b.z), U = other && w.at(other.z); H.t = w.t; let out = pose;
  ['l', 'r'].forEach((c, i) => { const shut = other && fing ? step(.55, .85, fing[i][1]) : 0, to = [0, 0]; if (shut) { const a = J(pose, c + 'Wrist'), h = J(pose, c + 'Hand'), p = w.seen_(V, b, a.map((v, j) => v + (h[j] - v) * .85)); let best = null;
      for (const s of ['l', 'r']) { const e = J(other.pose, s + 'Elbow'), t = J(other.pose, s + 'Wrist'), q = w.seen_(U, other, t.map((v, j) => v + (e[j] - v) * .04)), d = [(q[0] - p[0]) / V.S, (p[1] - q[1]) / V.S], l = Math.hypot(...d); if (!best || l < best.l) best = { l, d }; } const k = shut * (1 - step(.13, .19, best.l)); to[0] = best.d[0] * k; to[1] = best.d[1] * k; }
    const go = H[c]; go[0] += (to[0] - go[0]) * near; go[1] += (to[1] - go[1]) * near; if (Math.hypot(...go) < .0005) return; if (out === pose) out = pose.slice(); for (const [n, f] of TAKE) { const j = I[c + n] * 3; out[j] += go[0] * 1000 * f; out[j + 1] += go[1] * 1000 * f; } }); return out; }

// Hands that have hold of the rope close over it, and the rope is drawn after both of the women: so the two hands of whoever is near its end are kept, and laid over it again (rope.js)
const roped = w => w.wound || w.watch3?.rope && !w.watch3.rope.gone || w.bout?.ropePoints, HANDS = new Map(), SPARE = [];
function hands(w, put, b, pose) { if (!roped(w)) { HANDS.clear(); return; } const V = w.at(b.z); HANDS.set(b, ['lHand', 'rHand'].map((n, i) => { const k = w.m.i[n] * 3, q = w.seen_(V, b, [pose[k] / 1000, pose[k + 1] / 1000, pose[k + 2] / 1000]); return put.piece(q[0], q[1], .085 * V.S, SPARE[(b === w.b ? 0 : 2) + i] ||= document.createElement('canvas')); })); }
const clutch = (w, b, fing) => { const P = fing && w.bout?.ropePoints?.(); return P ? ['l', 'r'].map((c, i) => { const h = b.joint(c + 'Hand'), k = 1 - step(.05, .12, Math.min(...P.map(p => Math.hypot(h[0] - p[0], h[1] - p[1], h[2] - p[2])))); return fing[i].map((x, n) => x + (SHUT[n] - x) * k); }) : fing; }; // the clips for leaning on it have their hands open
const pinch = (w, f) => { const t = w.envTimer?.t ?? 0, k = step(1.45, 1.7, t) * (1 - step(3.1, 3.3, t)); return k && f ? [f[0], f[1].map((x, n) => x + (PINCH[n] - x) * k)] : f; }; // her hand opens for the letter, and closes round it
const asks = (w, b) => ['l', 'r'].map(c => { const h = b.hands?.[c] || b.grip?.[c]; return Math.max(b !== w.b && (w.flatHand || w.palms) ? 1 : 0, h?.dir || h?.fing ? b.handW?.[c] || 0 : 0); }); // how much each hand is asked for something: see hands.js
const given = w => w.envTimer?.t >= 1.7 && w.envTimer.t < 3.2, near = (w, put, b, pose) => { const V = w.at(b.z); return ['lHand', 'rHand'].map((n, i) => { const k = w.m.i[n] * 3, q = w.seen_(V, b, [pose[k] / 1000, pose[k + 1] / 1000, pose[k + 2] / 1000]); return put.piece(q[0], q[1], .055 * V.S, SPARE[4 + i] ||= document.createElement('canvas')); }).concat(put.piece(...put.see(...put.things.glasses.o), .088 * V.S, SPARE[6] ||= document.createElement('canvas'))); }; // given: Noor's letter is in Berit's hand (chapter3.js). near: her two hands and what is in them, for what goes behind them
const calm = b => b.clip || b.clip3 || b.clip4 || b.kneel > .3 || b.lie > .3 ? 0 : 1; // standing and walking about, as against a dance: see move() in people.js

export function joinModelled(w) {
  let M, none = false; const no = e => { console.error('no modelled figure here:', e); none = true; }; try { M = new Modelled(w.m.names || window.MARKING_MOTION.joints); } catch (e) { no(e); return; } bodies.then(text => M.give(text)).catch(no); const over = (name, fn) => { w[name] = function (...a) { const was = (...b) => Object.getPrototypeOf(w)[name].apply(w, b); return fn(was, ...a); }; }, here = () => !!PLACES[w.set?.id] && !w.plainFigure && !none, noor = () => w.people?.Noor;
  over('among', (was, g, V, at, f, fig, under) => {
    if (fig !== w.figB || !here()) return was(g, V, at, f, fig, under); let o = null; fig.draw = (_, V_, pose, at_, o_) => { o = { ...o_, pose }; return true; }; try { f(null); } finally { delete fig.draw; } // what the painted one would have been asked for
    w.redraw_ = null; o.pose = hold(w, w.b, noor()?.gone ? null : noor()?.b, o.pose, o.fingers); const F = sill(w, o.pose); if (F) o.pose = F.pose; under?.(o.pose); const G = glasses(w, M), T = given(w) ? { letter: letter(w, w.b, 'r') } : overArm(w, w.b); const put = M.draw(w, V, M.people.berit, o.pose, at, { wear: o.outfit.coat ? 'coat' : 'tunic', shoes: o.outfit.shoes, fingers: G ? [0, 1].map(i => w.b.handW[i ? 'r' : 'l'] > .5 ? ROUND : o.fingers[i]) : pinch(w, clutch(w, w.b, o.fingers)), things: G ? { glasses: G.frame } : T || null, asked: asks(w, w.b), exact: F, told: told(danced(w, w.b)?.f), calm: calm(w.b), clip: danced(w, w.b) }); const strap = () => G.strap(g, put, put.things.glasses, () => near(w, put, w.b, o.pose)); if (G?.away) strap(); put(g); if (G && !G.away) strap(); hands(w, put, w.b, o.pose); w.redraw_ = put; return true; });
  over('drawPerson', (was, g, V, P) => {
    if (P !== noor() || !here()) return was(g, V, P); const b = P.b, X = w.shown || {}, held = P.hold, pose = hold(w, b, w.b, b.pose, b.fing); w.redraw_ = null; const T = held === 'noor-envelope' && { letter: letter(w, b, 'l') }; if (held && !T) w.heldThing(g, V, b, pose, held, 0);
    const put = M.draw(w, V, M.people.noor, pose, { x: b.x, y: b.gy, z: b.z }, { wear: 'jacket', shoes: !X.bare, hat: !X.helmetOff && !w.hat3?.held, held: hatHeld(w, b), fingers: T ? [PINCH, b.fing?.[1] || PINCH] : clutch(w, b, b.fing), things: T || null, asked: asks(w, b), told: told(danced(w, b)?.f), calm: calm(b) }); put(g); hands(w, put, b, pose); w.redraw_ = put; if (held && !T) w.heldThing(g, V, b, pose, held, 1); });
  // A game that is opened in one of these places: bare paper, as it is until the painting of a place is in, and no time passes, until the first picture with them in it is done. It is drawn under the paper, and seen when the card has come to the end of it. From the chapter's card they have long been ready when she gets here
  const wait = () => !M.prepared && here(); let held = 0;
  // The browser may take the card away (the machine has slept, or the card had to begin again), and give no other for a while. Then the last picture stands, and the music and the count with it, and it all goes on from there: nobody is missing, and nobody has gone on unseen. It stands for as long as that takes: the painted figure is not what is shipped, and nothing here chooses a lesser picture by itself (it turned painted after ten seconds, until 31 December)
  const gone = dt => { if (none || !here() || M.back()) { if (held && dt != null) { held = 0; w.sound.resume(); } return false; } if (dt != null) { if (M.prepared) w.sound.pause(); held += dt || .016; } return true; };
  over('update', (was, dt) => { const g = gone(dt); was(g || wait() ? 0 : dt); }); over('render', was => { if (gone() && M.prepared) return; if (!wait()) return was(); if (M.ready(w)) { if (!M.fence) { was(); M.mark(); } else if (M.passed()) return was(); } w.g.setTransform(1, 0, 0, 1, 0, 0); w.g.drawImage(w.paperC, 0, 0); });
  // The first page is taken away when there is a picture under it, and not before: the first time on a machine the card is busy for up to two seconds, and the page stood still half gone. No key gets through to the story that nobody sees yet
  let asked = false; turnOver.wait = () => asked = !none && !M.prepared; const look = () => { if (asked && !wait()) { turnOver.wait = null; asked = false; turnOver(); } else if (asked && !document.getElementById('wait')) { const p = document.createElement('p'); p.id = 'wait'; p.textContent = 'Loading.'; document.getElementById('front')?.append(p); } if (document.getElementById('front')) requestAnimationFrame(look); }; requestAnimationFrame(look); addEventListener('keydown', e => { if (asked) e.stopImmediatePropagation(); }, true);
  const later = () => { if (!none && !(M.back() && M.later(w, here()))) requestAnimationFrame(later); }; requestAnimationFrame(later);
  over('peopleAt', (was, front, g, V, B) => { const H = here(), A = H && w.set.at, hat = A?.hat, n = front.length; if (hat) A.hat = null; try { was(front, g, V, B); } finally { if (hat) A.hat = hat; } if (!H) return; if (given(w)) { const i = front.findIndex((q, i) => i >= n && q[0] === w.b.z + .1); if (i >= 0) front.splice(i, 1); } /* the flat letter: she has the modelled one in her hand */ if (hat) lying(M, w, front, g); coatLying(M, w, front, g); onHook(M, w, front, g); });
  over('blitThing', (was, g, T, V) => { if (T.id === 'binoculars' && !T.bare) { const art = T.art; T.bare = 1; T.art = function (g, p, s) { return art.call(this, g, p, here() ? { ...s, gone: 1 } : s); }; } was(g, T, V); }); // chapter3-hat.js draws none where a place has nowhere to put one
  over('heldThing', (was, g, V, b, pose, what, stage) => { if (what !== 'binoculars' || !here() || w.far3 && b !== w.b /* in Noor's hands under the crane they are the painted pair still */) was(g, V, b, pose, what, stage); }); // they are in the picture of her
  over('stand', (was, g, V, b, at) => { if (!here() || b !== w.b && b !== noor()?.b) was(g, V, b, at); });
  Object.defineProperty(w, 'laid', { configurable: true, get: () => here() ? { rope: (w, g, A, B, len) => rope(w, g, A, B, len, [...HANDS.values()].flat()), turns } : null }); // asked for in chapter3.js, where the rope is drawn
  joinFour(w, M, here, calm); // Piet, and chapter four's two places
  w.modelled = M; return M;
}
