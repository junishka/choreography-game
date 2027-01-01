// The end of the chapter. She stands in the wing and her hands do the dance small, at her sides; on the stage in front of her the six who aren't here do it full size.
// It is the one place in the game where the tracked dancing (motion.json) is shown as dancing. Everything about it is here: what, who, where, when, and how near.
//   remember(w, dt)            every frame, from World.update(). It begins by itself wherever her hands are marking on the stage, so a game opened again in it begins it again
//   rememberedView(w)          the near view, from World.near()
//   rememberedAt(w, front, g)  the drawing, from World.render()
// The page: while the last line of the chapter is on it, w.finale is set, and the page then does what it does for the last dance (watching(), skip() and the slip in main.js): it waits, says so, and M ends it.
import { REMEMBERED } from './company.js';
import { Figure } from './rest.js';
import { canvas, clamp, smooth } from './draw.js';

// ---- to change ----
const FROM = 81, TO = 980; // frames of motion.json, first and last. This is Laying Out (design/dance-score/mapping.md) from where the dancer first moves: frames 0 to 80 are her standing and waiting, and six of them standing so for three to five seconds under "Watch" read as a page that had stopped. They still stand at 81 while they come up (UP) and while the second three wait (LATE). Then the walk on, the quiet bow and arm fold, the balance, the turn, and down to sitting. They end sitting, and their arms come in. Getting up again, 981 to 1164, begins chapter two (rise.js)
const TURN = -60; // degrees the whole dance is turned on the floor
const LATE = 1.6; // seconds between the first three and the other three: two counts
const UP = 1, REST = 2, OVER = 2; // they come up, come to rest after the last shape, sitting with their hands in their lap (rest.js), and go over
// where the middle of each one's travel is, in metres (x from the left of the picture, z towards us), how tall they are, and whether they begin with the first three or the second
const PLACES = {
  emeric: { x: 6.16, z: 1.81, scale: 1.08, late: 0 }, sunniva: { x: 4.15, z: 2.18, scale: .96, late: 1 }, hedda: { x: 5.49, z: 2.35, scale: .98, late: 0 },
  noor: { x: 3.35, z: 1.48, scale: .94, late: 1 }, piet: { x: 4.65, z: 1.49, scale: 1.1, late: 1 }, casimir: { x: 6.95, z: 1.48, scale: 1.04, late: 0 },
};
// -------------------

const WHO = Object.keys(PLACES), WIDE = 2.1, HIGH = 2.62, SOLE = .87, NOBODY = { chair: 0, lie: 0 }, TOUCH = ['lToe', 'lHeel', 'rToe', 'rHeel', 'lHand', 'rHand']; // WIDE, HIGH: metres of paper each is drawn on, enough for these frames turned this way (1.04 to either side of the pelvis, 2.17 up). Another passage may need more. SOLE is Pastel's: how far down it the floor is

// one of them, u seconds into the dance: the tracked skeleton turned, scaled and put down where they are. The travel is the tracked travel
function put(w, D, n, u, out) {
  const m = w.m, q = m.at((FROM + clamp(u * m.fps, 0, TO - FROM)) / m.fps, D.raw), p = m.i.pelvis * 3, { x, z, scale } = PLACES[n], c = Math.cos(D.turn), s = Math.sin(D.turn), X = q[p], Z = q[p + 2], tx = X - D.mx, tz = Z - D.mz, at = { x: x + (tx * c - tz * s) / 1000, y: 0, z: z + (tx * s + tz * c) / 1000 };
  for (let i = 0; i < q.length; i += 3) { const a = q[i] - X, b = q[i + 2] - Z; out[i] = at.x * 1000 + (a * c - b * s) * scale; out[i + 1] = q[i + 1] * scale; out[i + 2] = at.z * 1000 + (a * s + b * c) * scale; } return at;
}
function begin(w) {
  const m = w.m, p = m.i.pelvis * 3, D = { t: 0, gone: 0, len: UP + (TO - FROM) / m.fps + LATE + REST, turn: TURN * Math.PI / 180, raw: new Float32Array(m.n * 3), mx: 0, mz: 0, them: {}, ends: [] };
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let f = FROM; f <= TO; f++) { const q = m.at(f / m.fps, D.raw); x0 = Math.min(x0, q[p]); x1 = Math.max(x1, q[p]); z0 = Math.min(z0, q[p + 2]); z1 = Math.max(z1, q[p + 2]); } D.mx = (x0 + x1) / 2; D.mz = (z0 + z1) / 2; // the middle of the travel
  for (const n of WHO) { const o = D.them[n] = { who: new Figure(w, PLACES[n].scale), to: new Float32Array(m.n * 3), c: canvas(8, 8), at: null }; o.pose = o.who.pose; let a = null, b = null; // how far to either side each of them ever reaches: the view holds all of it from the start, and stays still
    for (let u = 0; u <= (TO - FROM) / m.fps; u += .1) { const at = put(w, D, n, u, o.to), V = w.at(at.z); for (let i = 0; i < o.to.length; i += 3) { const x = o.to[i] / 1000, X = V.x(x); if (!a || X < a.X) a = { X, x, z: at.z }; if (!b || X > b.X) b = { X, x, z: at.z }; } } D.ends.push([a, .06, 0], [b, 0, .06]); }
  return D;
}
// the same again, from the closing card (again.js): it begins by itself, as it did the first time, once her hands are marking and there is none on
export const AGAIN = { id: 'inward-marked', memory: .9,
  dress(w) { w.recall = null; },
  stands(w) { w.sound.cue('short-count'); remember(w, 0); return []; } /* begun here and now, because again.js takes a page with no dance on it for a dance that is over. Nobody has to be anywhere: she is in the wing, and the six come up where they dance */,
  end(w) { w.recall = { done: 1 }; w.pinned = false; } };

export function remember(w, dt) {
  const m = w.m;
  if (!w.marking || w.set.id !== 'weighhouse-stage') { if (w.recall) { w.recall = null; w.pinned = false; } return; }
  if (!w.recall) { w.recall = document.getElementById('close') && !w.again ? { done: 1 } : begin(w); /* a finished chapter opened again has only the card */ } const D = w.recall; if (D.done) return;
  let F = w.finale; if (F?.t >= D.len || D.t >= D.len) D.gone = Math.max(D.gone, 1e-6); // at its end, or M was pressed
  if (D.gone) { D.gone += dt; if (F) w.finale = null; if (D.gone > OVER) { D.done = 1; w.pinned = false; } } // they are at rest, or come to it if it was skipped, and go over. The page may go on from here
  else { D.t = Math.min(D.len, D.t + dt); w.pinned = true; /* she is watching: the arrows wait, as in the last dance */ if (!F && (!w.busy || w.again)) F = w.finale = { id: 'remembered', kind: 'remembered', len: D.len, paint: 0, set: {}, prints: [] }; /* not busy: this is the last line, see show() in main.js */ if (F) { F.t = D.t; F.c = D.t / .8; } }
  for (const n of WHO) { const o = D.them[n], u = D.t - UP - (PLACES[n].late ? LATE : 0), p = m.i.pelvis * 3; if (D.gone || u >= (TO - FROM) / m.fps) o.who.rest(dt, o.sits ??= o.pose[p + 1] < 600); else { put(w, D, n, u, o.to); o.who.dance(o.to, dt); } o.at = { x: o.pose[p] / 1000, y: 0, z: o.pose[p + 2] / 1000 }; }
  D.a = D.gone ? 1 - smooth(0, OVER, D.gone) : 1; if (D.t < UP) D.a = Math.min(D.a, smooth(0, UP, D.t));
}
export function rememberedView(w) { const D = w.recall; if (!D || D.done) return null; const s = w.set.at.wing; return w.hold_([[s, .42, .4], ...D.ends], .5); } // her in the wing, and everything they will need
const under = (m, q) => { let s = 0, x = 0, z = 0; for (const n of TOUCH) { const i = m.i[n] * 3, k = Math.exp(-q[i + 1] / 50); s += k; x += q[i] * k; z += q[i + 2] * k; } return { x: x / s / 1000, y: 0, z: z / s / 1000 }; }; // the middle of whatever has the floor: feet, or hands and feet. Their shadow goes there
export function rememberedAt(w, front, g) {
  const D = w.recall; if (!D || D.done || !(D.a > .01)) return; const res = w.d * rememberedView(w).z; /* as fine as the view they are seen in, and the same all through */
  WHO.forEach((n, i) => { const o = D.them[n], at = o.at; if (!at) return; front.push([at.z - .01, () => {
    const V = w.at(at.z), S = V.S * res, W = Math.ceil(WIDE * S), H = Math.ceil(HIGH * S), t = w.t + i * .0067, k = Math.floor(t * 25) + '.' + D.a.toFixed(2); if (D.a > .5) { const f = under(w.m, o.pose); w.stand(g, w.at(f.z), NOBODY, f); }
    if (o.k !== k || o.c.width !== W || o.c.height !== H) { o.k = k; if (o.c.width !== W || o.c.height !== H) { o.c.width = W; o.c.height = H; } o.was = at; w.pastel.make(o.c, o.pose, at, V, S, REMEMBERED[n], D.a, Math.floor(t * 6) % 3); } // drawn 25 times a second, not all six in the same frame
    g.drawImage(o.c, V.x(o.was.x) - WIDE * V.S / 2, V.y(0, o.was.z) - HIGH * V.S * SOLE, WIDE * V.S, HIGH * V.S); }]); });
}
