// Chapter six's tracked passage: frames 2933 to 3247 of motion/motion.json, Hedda's Reeds.
// Thirty-five pulses, and the wind comes on 1, 5, 9, 16 and 27 (design/chapter6/plan.md, section 1). The table says which frame each pulse begins on.
//   frame6(p, more)   the frame at pulse p. 1 is the first instant of the first pulse, 36 the end of the last. more: pulses that the hand is kept up longer (between 3222 and 3237, where she is nearly still). stays: nothing comes after it, so it ends at 3236 with both feet on the floor
//   place6(...)       where she stands for a round. The film is cut at 2933: a round of Reeds is put down from its own first frame, and the run from the top (chapter6-top.js) puts it down where Ebb left her
//   bend6(...)        a body bending over like a reed, more the higher up. It is for what is not in the film: leaning early, swaying the wrong way, being passed
//   wears(...)        puts on a body what it is dancing (b.clip5 = { f, place, own, ... }) and takes it off again, by the way of rest.js. Chapters seven and eight have it from here, each with its own pose
//   wear6(...)        the same with chapter five's pose: what this chapter uses
import { armTo } from './body.js';
import { clamp, lerp, smooth } from './draw.js';
import { pose5 } from './chapter5-clip.js';
import { settle, rises, ease, START } from './rest.js';

export const FIRST6 = 2933, LAST6 = 3247, PULSES6 = 35, WINDS6 = [1, 5, 9, 16, 27];
export const SUNG6 = .4, LEARN6 = SUNG6 / .75; /* seconds to a pulse */
const AT = [2933, 2943, 2953, 2963, 2973, 2982, 2991, 3000, 3009, 3019, 3029, 3041, 3053, 3058, 3063, 3068, 3076, 3085, 3093, 3105, 3117, 3127, 3137, 3149, 3161, 3169, 3177, 3189, 3199, 3209, 3216, 3222, 3227, 3232, 3238, 3247];
// how fast it goes at each of them, so that the speed never jumps from one pulse to the next (the slopes of Fritsch and Carlson: it never runs backwards)
const D = AT.map((v, i) => { const a = i ? v - AT[i - 1] : 0, b = i < AT.length - 1 ? AT[i + 1] - v : 0; return !a ? b : !b ? a : 2 * a * b / (a + b); });
const curve = q => { const i = Math.min(Math.floor(q), PULSES6) - 1, t = q - 1 - i, a = AT[i], b = AT[i + 1], m = D[i], n = D[i + 1], t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * a + (t3 - 2 * t2 + t) * m + (3 * t2 - 2 * t3) * b + (t3 - t2) * n; };
export function frame6(p, more = 0, stays = false) {
  if (stays && p > 32) return curve(32 + Math.min(1, (p - 32) / (4 + more)) * 2.7); /* the end of a round: at 3238 the right foot leaves the floor for what comes after Reeds, and here nothing comes */
  if (more && p > 32) { const end = 35 + more; p = p < end ? 32 + (p - 32) * 3 / (end - 32) : p - more; } return curve(clamp(p, 1, PULSES6 + .9999));
}
export const place6 = (w, id, o = {}) => { const S = w.set.dance, s = S[id] || {}; return { x: S.x + (s.dx || 0), z: S.z + (s.dz || 0), ref: FIRST6, turn: 0, scale: 1, ...o }; };

// ---- bending. to: metres at the height of the head, along the picture; deep: the same towards us ----
export function bend6(w, q, to, deep = 0) {
  if (Math.abs(to) + Math.abs(deep) < .001) return; const n = q.length; let low = 1e9; for (let i = 1; i < n; i += 3) low = Math.min(low, q[i]);
  for (let i = 0; i < n; i += 3) { const h = Math.max(0, q[i + 1] - low - 90) / 1500, k = h * h * 1000; q[i] += to * k; q[i + 2] += deep * k; q[i + 1] -= Math.abs(to) * k * .22 * h; }
}
// the hand at the end, taken down before it was allowed: 0 where it is, 1 at the shoulder
export function sink6(w, q, k) {
  if (k < .004) return; const I = w.m.i, g = n => { const i = I[n] * 3; return [q[i], q[i + 1], q[i + 2]]; }, s = g('lShoulder'), h = g('lWrist'), to = [s[0] + (h[0] - s[0]) * .7, s[1] - 60, s[2] + 190], u = smooth(0, 1, k);
  armTo(q, I, 'l', -1, h.map((v, i) => lerp(v, to[i], u)), [-.3, -1, .2], [.3, 1 - u * .7, .4 * u], [0, -.2, 1], 1);
}

// ---- on a body ----
// Every dance begins at rest and ends at rest (rest.js, and "Inward is the tracked dance" in HANDOFF.md). On b.clip5, besides f, place and own:
//   stands   true while somebody is counted in, or waits: they stand where the dance begins. into: how long they then have to be in its first shape (START if it isn't said)
//   rest     it is over: from this frame they come to rest. end: the same, from this frame of the dance on (chapter five's rounds say it so)
//   join     another place, and still the same movement: nothing is softened there
// The clip taken away means the same as rest. Somebody at rest who is given one without a word about it goes into it in START seconds. b.clip5Cut: nothing of all this, they are simply there. b.again6: from wherever they are back into it, in half a second
// b.worn: what it keeps between two frames. Gives back where they are, while they dance
export function wears(w, b, dt, { pose = pose5, jump = 16, onto = .55 } = {}) {
  const C = b.worn ||= {}, W = b.clip5, over = W && (W.rest || W.end && W.f >= W.end - .01), N = W && !over && !W.stands ? W : null, was = C.was, cut = b.clip5Cut, again = b.again6; b.clip5Cut = false; b.again6 = 0; if (cut) C.fade = null; if (!N && !was && !C.fade) return null; b.stir = true;
  const n = w.m.n * 3, p = w.m.i.pelvis * 3, M = C.made ||= new Float32Array(n); let at = null, to = b.pose; if (N) { at = pose(w, N.f, N.place, M); to = M; }
  if (!cut && (N ? !was || again || Math.abs(N.f - was.f) > jump || N.place !== was.place && !N.join : was)) { const on = was || C.fade, from = (on && (b === w.b && b.soft3?.shown || C.shown) || b.pose).slice(); C.fade = N ? on ? { t: 0, len: onto, from } : rises(from, N.into || START) : settle(w, b, from, { sits: !!b.restSeat }); }
  else if (!N && was) { b.place(b.x, b.z, b.heading); b.face = Math.cos(b.heading) < 0 ? Math.PI : 0; }
  C.was = N ? { f: N.f, place: N.place } : null;
  const F = C.fade; if (F) { if (F.rest || F.starts) { const q = ease(w, F, b, to, dt); if (q) to = q; else C.fade = null; } else if ((F.t += dt) >= F.len) C.fade = null; else to = w.passage.mix(F.from, to, smooth(0, F.len, F.t), C.mix ||= new Float32Array(n)); }
  if (to !== b.pose) b.pose.set(to);
  if (at) { b.x = F ? b.pose[p] / 1000 : at.x; b.z = F ? b.pose[p + 2] / 1000 : at.z; b.vx = b.vz = 0; b.heading = b.face = w.passage.heading(b.pose); b.walkW = b.runW = 0; }
  if (b !== w.b) { if (!N && C.fade) { if (!b.going) b.going = 1e-4; } else if (b.going === 1e-4) b.going = 0; } /* somebody standing is painted again only every two seconds: on the way to rest they count as moving */
  (C.shown ||= new Float32Array(n)).set(b.pose); return at;
}
export const wear6 = (w, b, dt) => wears(w, b, dt);
// out of something that was no clip, and is over (the steps over the tape). from: how they were last seen
export function lets6(w, b, from) { const C = b.worn ||= {}; C.was = null; C.fade = settle(w, b, from); }
export function bare6(b) { b.clip5 = null; b.worn = null; b.clip5Cut = true; if (b.soft3) b.soft3.cut = null; } /* behind a held picture: nothing is left of what they danced */

// what is heard of a foot when it lands
export function lands6(w, b, level) {
  const i = w.m.i, S = b.down6 ||= {}; for (const c of 'lr') { const y = Math.min(b.pose[i[c + 'Toe'] * 3 + 1], b.pose[i[c + 'Heel'] * 3 + 1]) - (b.gy || 0) * 1000, F = S[c] ||= { on: true, t: 0 }; if (F.on ? y > 55 : y < 28) { F.on = !F.on; if (F.on && w.t - F.t > .2) { F.t = w.t; if (level > .02) w.sound.foot(w.set.floorOf || 'boards', level); } } }
}
