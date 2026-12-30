// The bench at the tram stop, after Herring. He walks to it by himself and sits down; she is walked to it by the player, and sits down beside him. No cut: all of it is seen.
//   # act: to-bench    sends Casimir there. Said twice it does nothing the second time
//   # at: bench        a choice with this place is taken by walking to the bench. While it is on offer and an arrow is held towards the bench, she goes to it across the square and not only along it
// Kept in a save: w.shown.bench, 1 from when he sets off and 2 from when she sits down, and want.chair on her. Whoever was on the way when the game was closed is on the bench when it is opened.
import { clamp, lerp, smooth } from './draw.js';

const FACE = .9; /* the way both of them sit: to us, and a little along the square */
const STEP = .237; /* metres: how far behind her heels the seat is. The feet of `berit-chair` are that much further forward than those of `berit-stand`, so with the hips going back by it the feet stay where they are */
const PAST = .8; /* metres in front of where he sits: whoever goes by there is clear of his feet */
const DOWN = 1.35, UP = .95, AFTER = .65, TURN = .9; /* seconds to sit down, to get up, that he stands in the end of the dance, and that he takes to turn round before he goes */
const turnTo = (b, a) => { let d = a - b.heading; d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.abs(d) > 2.4 && Math.sin(b.heading + d / 2) < 0) d += d > 0 ? -2 * Math.PI : 2 * Math.PI; b.face = b.heading + clamp(d, -.65, .65); return Math.abs(d); }; /* round by our side, and no faster than the feet can step */

const here = w => w.set.id === 'tram-terminus', body = (w, k) => k === 'me' ? w.b : w.people?.Casimir?.b, seat = (w, k) => w.set.at[k === 'me' ? 'bench' : 'sits'];
const before = (w, k) => { const s = seat(w, k), d = STEP * body(w, k).scale; return { x: s.x + d * Math.cos(FACE), z: s.z + d * Math.sin(FACE) }; }; /* where they stand with the seat behind them */
const down = w => here(w) && !!w.b.want.chair;

export function toBench(w) { const X = w.shown ||= {}; if (!here(w) || X.bench || !w.people?.Casimir) return; X.bench = 1; w.goes('Casimir', null); w.seats.him = { go: 0 }; w.pant = 0; }
// ?from=bench: he is on it already, and she stands where Herring leaves her
export function atBench(w) { const X = w.shown ||= {}; X.sq = 'gone'; X.bench = 1; w.b.place(4.99, 3.79, .55); w.b.face = .55; w.cam = w.camAt(); w.straight = .4; }

export function joinBench(W) {
  const over = (name, f) => { const was = W[name]; W[name] = function (...a) { return f.call(this, (...b) => was.apply(this, b), ...a); }; };
  over('enter_', function (was, id) { was(id); this.seats = {}; this.pant = null; if (this.shown) this.shown.bench = 0; });

  // ---- sitting down and getting up, set on each of them just before the body takes its step ----
  over('update', function (was, dt) {
    if (!here(this) || this.hold) return was(dt); const K = this.keys, b = this.b; if (down(this) && !this.seats.me && (K.left || K.right)) { this.seats.me = { to: 0, t: 0 }; this.touching = null; } /* an arrow gets her up, and goes on being held */
    his(this, dt); for (const k of ['me', 'him']) seated(this, k, dt); if (down(this) || this.seats.me) this.keys = {}; try { was(dt); } finally { if (this.keys !== K) this.keys = K; }
    for (const k in this.seats) if (this.seats[k]?.t >= 0) body(this, k).stir = true; /* drawn as often as somebody dancing */
  });
  function his(w, dt) { // on his way there, and out of breath
    const P = w.people?.Casimir, M = w.seats.him; if (!P || !w.shown?.bench) return; const b = P.b; if (!M && !b.want.chair) { b.chair = b.want.chair = 1; P.path = null; } /* a game taken up: he has got there */
    if (M?.go != null && (M.go += dt) > AFTER && !b.clip) { if (M.go < AFTER + TURN) { P.path = null; b.look = null; turnTo(b, Math.PI - .1); return; } const to = before(w, 'him'); if (Math.hypot(to.x - b.x, to.z - b.z) < .1) w.seats.him = { to: 1, t: -1, wait: 0 }; else { P.path ||= { ...to, face: FACE }; b.look = null; } }
    if (w.pant != null) { w.pant += dt; const a = smooth(AFTER, AFTER + 1, w.pant) * Math.exp(-w.pant / 30); lean(b, dt, a * (.1 + .035 * Math.sin(w.pant * 4.2))); }
    if (b.want.chair && !w.seats.him) b.look = Math.abs(w.b.x - b.x) < 3 ? { x: w.b.x, y: w.b.want.chair ? 1.2 : 1.5, z: w.b.z } : null;
  }
  const lean = (b, dt, a) => { b.lean = a / Math.exp(-5 * dt); }, chair = (b, dt, c) => { const k = 1 - Math.exp(-8 * dt); b.chair = (c - b.want.chair * k) / (1 - k); }; /* the body eases both by itself: so that after its step they are exactly this */
  function seated(w, k, dt) {
    const b = body(w, k), M = w.seats[k], s = seat(w, k); if (!b) return;
    if (!M) { if (b.want.chair) { b.x = s.x; b.z = s.z; b.vx = b.vz = 0; b.face = FACE; if (k === 'me' && !/^(letter|coat)$/.test(w.touching)) { const h = w.people.Casimir.b; b.look = { x: h.x, y: 1.2, z: h.z }; } } return; }
    if (M.go != null) return; const f = before(w, k); b.vx = b.vz = 0; b.want.chair = M.to;
    if (M.t < 0) { M.wait += dt; if (turnTo(b, FACE) < .12 || M.wait > 2.2) { M.t = 0; M.x = b.x - f.x; M.z = b.z - f.z; } else { chair(b, dt, 0); return; } } /* first the back to the bench */
    M.t += dt; b.face = FACE; const u = clamp(M.t / (M.to ? DOWN : UP)), e = smooth(0, 1, u), c = M.to ? e : 1 - e; b.x = lerp(f.x + (M.x || 0) * (1 - e), s.x, c); b.z = lerp(f.z + (M.z || 0) * (1 - e), s.z, c); chair(b, dt, c); lean(b, dt, Math.max(b.lean, (M.to ? .42 : .5) * Math.sin(Math.PI * u)));
    if (u >= 1) { b.chair = M.to; w.seats[k] = null; }
  }

  // ---- her way there: the player's arrow, and nothing else, takes her ----
  W.toward = function (kx, v) { if (!here(this)) return null; const b = this.b, to = before(this, 'me'), him = this.set.at.sits, go = q => { const dx = q.x - b.x, dz = q.z - b.z, d = Math.hypot(dx, dz); return Math.sign(dx) !== kx || Math.abs(dx) < .03 ? null : { x: dx / d * v, z: dz / d * v }; };
    if (this.shown?.bench === 2 && b.z < him.z + PAST - .05 && Math.abs(b.x - him.x) < 1) { const x = him.x - kx * .1; return Math.sign(x - b.x) === kx ? go({ x, z: him.z + PAST }) : null; } /* away from the bench, round his feet too */
    if (!this.hot.bench) return null; if (b.x > him.x - .1) { to.x += .4; to.z = him.z + PAST; } /* round in front of his feet, and then in */ return go(to); };
  over('bodySpot', function (was, id) { if (!here(this)) return was(id); if (id === 'bench') { const s = this.set.at.sits; return { ...before(this, 'me'), face: FACE, look: [s.x, 1.2, s.z] }; } const s = was(id); if (s && this.shown?.bench && /^(letter|coat|casimir)$/.test(id)) Object.assign(s, id === 'casimir' ? { z: this.set.at.sits.z + PAST, face: -1.35 } : { z: before(this, 'me').z }); /* got up, she stands before the bench and not in it, and before him and not on his feet */ return s; });
  over('arrive', function (was, id) { if (id === 'bench' && here(this)) { this.seats.me = { to: 1, t: -1, wait: 0 }; this.b.want.chair = 1; chair(this.b, this.dt2, 0); /* this very step is still a standing one */ this.shown.bench = 2; } was(id); });
  over('touch', function (was, id, run) { if (!down(this)) return was(id, run); const s = this.spot(id); if (!s || this.seats.me || id === 'bench') return; this.touching = id; this.touchT = 0; if (s.look) this.b.look = { x: s.look[0], y: s.look[1], z: s.look[2] }; this.on.touch?.(id); }); /* on the bench what is within reach is taken sitting down */
  over('walkTo', function (was, ...a) { if (!down(this) && !(here(this) && this.seats.me)) was(...a); });

  // ---- the picture: both of them in it from when he sets off until she sits, wider as he goes and nearer as she comes ----
  over('near', function (was) { const C = body(this, 'him'); return here(this) && this.shown?.bench === 1 && C ? this.hold_([[this.b, .8, .8], [C, .8, .8]], lerp(.56, .44, Math.max(smooth(1.5, 4, Math.abs(this.b.x - C.x)), smooth(3, 3.6, this.b.z)))) : was(); }); /* never so near that her feet are cut off by the picture's edge, nearest to us as she is after the dance */
  over('stand', function (was, g, V, b, at) { const c = b.chair, S = this.set, s = S.shade; if (!here(this) || !(c > 0 && c < 1)) return was(g, V, b, at); S.shade = s * (1 - c); was(g, V, { chair: 0, lie: 0 }, at); S.shade = s; }); /* what is under somebody goes as they sit, and is not gone at once */
  over('drawPerson', function (was, g, V, P) { const b = P.b; if (here(this) && b.chair > 0 && b.chair < 1) this.stand(g, V, b, { x: b.x, y: b.gy, z: b.z }); was(g, V, P); });
}
