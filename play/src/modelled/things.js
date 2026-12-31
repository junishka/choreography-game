// What the two of them have in their hands in chapter three, modelled like themselves, so that a hand closes round it and the same light falls on both: Noor's binoculars, on their hook, in Berit's hands and at her eyes, and the letter that Noor gives to Berit. What is done with them, and when, is said elsewhere (chapter3-binoculars.js, chapter3.js); here is only how they lie in a hand.
//   glasses(w, M)         what they are doing now, or null: { frame(R), strap(g, put), away: the strap goes under her picture and not over it }. frame: how they are, in metres about the spot she stands on, from her frames
//   onHook(M, w, front, g)   the pair on the wall. It is the same modelled pair from the start, over the bare wall, so nothing changes when she takes it down
//   letter(R, s)          how the letter is in her hand s
// The strap is a line and not a body: it is drawn as the painted one was, from the lugs of the modelled pair
import { add, sub, mul, dot, cross, unit, lerp, mixv, step, at } from './skeleton.js';
import { UP, SHEET } from './props.js';

// ---------- the binoculars ----------
const ID = 'binoculars', HOOK = [1484, 391], MID = [1483, 479], DROP = (MID[1] - HOOK[1]) / 283, LUG = [.0590, .024, .004]; // the pixels of the picture that chapter3-binoculars.js has: where the strap goes round the hook, and the middle of the pair as it hangs
const wrap = (up, front) => { const U = unit(up), F = unit(add(front, U, -dot(front, U))); return { U, F, L: cross(U, F) }; }, smooth = (a, b, x) => step(a, b, x);
const wall = (w, q) => { const W = w.view(), [PX, PY] = w.set.pixel; return [W.x(PX(q[0])), W.y(PY(q[1]), 0)]; }, HANG = wrap([0, 1, 0], [0, 0, 1]);

export function glasses(w, M) {
  if (w.carry !== ID || w.set.id !== 'crane-cab' && !w.far3 /* under the crane, late: chapter3-farbank.js */) return null; const b = w.b, away = !!w.hooking && Math.sin(b.heading) < -.15, K = away && onWall(M, w); let hang = 0, hooked = null; // away: she is between us and them
  // put: what M.draw gives: put.see(X, Y, Z) is where a point is in the scene, and put.find([x, y], S) the point that is seen at x, y and as far off as things are S dots to a metre
  const frame = (R, k, put) => {
    const palm = s => { const h = R[s + 'Hand']; return add(add(h.o, h.U, -.088), h.F, .022); }, r = palm('r'), l = palm('l'), H = R.head, fwd = [Math.cos(b.heading), 0, Math.sin(b.heading)]; let m = mixv(r, l, .5), c = null; hang = 0;
    if (w.hooking) { const P = w.places(ID)[0], to = Math.atan2(-.36, w.set.pixel[0](HOOK[0]) - b.x), s = Math.cos(to) >= 0 ? 'r' : 'l', h = b.joint(s + 'Hand'); c = s === 'r' ? r : l; hang = 1 - smooth(.03, .42, Math.hypot(h[0] - P.x, h[1] - P.y, h[2] - P.z)); m = mixv(c, s === 'r' ? l : r, .5 * b.handW[s === 'r' ? 'l' : 'r']); } // they stay with the hand that has them, when the other lets go
    const up = smooth(1.28, 1.44, m[1]) * (1 - hang) * b.handW.l * b.handW.r, low = wrap(add([0, .86, 0], fwd, -.50), add([0, .50, 0], fwd, .86)), eyes = wrap(mul(H.F, -1), H.U), E = add(at(H, 0, .006, .088), H.F, .080);
    let o = mixv(add(m, low.F, .006), E, up), f = wrap(mixv(low.U, eyes.U, up), mixv(low.F, eyes.F, up)); if (hang) { hooked = put.find(wall(w, MID), w.view().S); const h = mixv(add(c, [0, -1, 0], DROP), hooked, smooth(.75, 1, hang)); o = mixv(o, h, hang); f = wrap(mixv(f.U, HANG.U, hang), mixv(f.F, HANG.F, hang)); }
    f.o = o; f.c = c; return f; };
  const strap = (g, put, f, hands) => { const [A, B] = [-1, 1].map(s => put.see(...at(f, s * LUG[0], LUG[1], LUG[2]))), S = put.S, H = f.c && mixv([...put.see(...f.c), 0], [...wall(w, HOOK), 0], smooth(.75, 1, hang)), N = 24, deep = .2 * S, pts = [], u = w.view().S / 283;
    for (let i = 0; i <= N; i++) { const t = i / N, o = 4 * t * (1 - t), loose = [lerp(A[0], B[0], t) - Math.sin(t * Math.PI * 2) * .034 * S, lerp(A[1], B[1], t) + Math.pow(o, .7) * deep], top = j => [H[0] + j * 5 * u * hang, H[1] + (1 - j * j) * -4 * u], mix = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)]; pts.push(H ? mix(loose, t < .45 ? mix(A, top(-1), t / .45) : t > .55 ? mix(top(1), B, (t - .55) / .45) : top((t - .5) * 20), smooth(0, .8, hang)) : loose); } // taut over her hand while they hang from it
    const near = A[1] > B[1] ? pts.slice(0, N * .6) : pts.slice(N * .4).reverse(); if (away) { const k = smooth(.8, 1, hang), [x, y] = put.see(...f.o); if (k && K) { g.save(); g.globalAlpha *= k; g.drawImage(K.s, x - K.r, y - K.r, 2 * K.r, 2 * K.r); g.restore(); } return line(g, pts, S); } line(g, pts, S); for (const h of hands()) h.put(g); if (hang < .5) line(g, near, S); }; // the far half of it goes behind her hands, and the near half in front
  return { frame, strap, away }; }
function line(g, pts, S) { const s = S * .17 / 99; g.save(); g.lineCap = g.lineJoin = 'round'; for (const [col, wd] of [['#1b160f', 9.0], ['#5c5248', 3.8]]) { g.strokeStyle = col; g.lineWidth = wd * s; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); } g.restore(); }

let kept = null; // the picture of them on the hook (c), and of the shadow they have on the wall (s): made once, and again when the size is another one
function onWall(M, w) { const p = M.people.berit; if (!p.R) return null; const V = w.view(), key = [V.S.toFixed(2), w.d, w.shown?.lightsOut ? 1 : 0].join(), r = .36 * V.S, e = Math.min(3, w.d * 1.6); if (kept?.key === key) return kept;
  const [x, y] = wall(w, MID), PX = w.set.pixel[0], canvas = () => { const c = document.createElement('canvas'); c.width = c.height = Math.ceil(2 * r * e); return c; }, lay = M.alone(w, V, p, 'glasses', put => ({ ...HANG, o: put.find([x, y], V.S) }), { x: PX(MID[0]), y: 0, z: 0 }, { x: PX(1395), y: 0, z: 0 }), T = canvas(), t = T.getContext('2d'), s = canvas(), q = s.getContext('2d'), c = canvas(), m = c.getContext('2d'), f = { ...HANG, o: lay.find([x, y], V.S) }, A = [-1, 1].map(s => lay.see(...at(f, s * LUG[0], LUG[1], LUG[2]))), H = wall(w, HOOK), u = V.S / 283, far = c.width * 2; // the light is that of the spot she hangs them up from
  t.setTransform(e, 0, 0, e, (r - x) * e, (r - y) * e); line(t, [A[0], [H[0] - 5 * u, H[1]], [H[0], H[1] - 4 * u], [H[0] + 5 * u, H[1]], A[1]], V.S); lay(t); q.shadowColor = 'rgba(46,32,16,.42)'; q.shadowBlur = 5 * u * e; q.shadowOffsetX = 7 * u * e + far; q.shadowOffsetY = 5 * u * e; q.drawImage(T, -far, 0); m.drawImage(s, 0, 0); m.drawImage(T, 0, 0); return kept = { key, c, s, r }; } // the lamp is to the left of it
export function onHook(M, w, front, g) { if (w.set.id === 'crane-cab' && !w.state(ID).gone) front.push([-20, () => { const K = onWall(M, w), [x, y] = wall(w, MID); if (K) g.drawImage(K.c, x - K.r, y - K.r, 2 * K.r, 2 * K.r); }]); }

// ---------- the letter: by the middle of its long edge, between her thumb and her fingers, and up out of the hand on the thumb's side. So it stands where it stood when the other one takes it ----------
export const ROUND = [.30, .34, .40, .46, 0, 0, .40, .10, 0]; // the fingers of a hand that has the binoculars: over the barrel, and not the four tips of them only
export const PINCH = [.0, .04, .16, .26, 0, 0, .52, .30, 0];
let last = null; // where it was in Noor's hand, in the place: Berit's has it from there
const AWAY = [2.75, 3.2], away = (w, R, s, f) => { const t = w.envTimer ? step(AWAY[0], AWAY[1], w.envTimer.t) : 0, hip = R[s + 'Thigh']?.o, knee = R.knee?.[s]; if (!t || !hip || !knee) return f; return { ...f, o: mixv(f.o, mixv(hip, knee, .22), t) }; }; /* and then it goes into her pocket: from her hand, by then at her side, up into her hip, where her own body hides it. Before, it was simply gone at 2.9 s (index.js has the times: given, pinch) */
export function letter(w, b, s) { return (R, k) => { const h = R[s + 'Hand'], up = mul(h.L, s === 'l' ? 1 : -1), own = wrap(up, add(h.F, h.U, .14)), at_ = [b.x, b.gy, b.z]; own.o = add(add(add(h.o, h.U, -.150), up, .050), h.F, .021);
  if (b !== w.b) { last = { t: w.t, o: at_.map((v, i) => v + own.o[i] * k), U: own.U, F: own.F }; return own; } const t = last && w.envTimer ? 1 - step(1.7, 2.0, w.envTimer.t) : 0; if (!t || w.t - last.t > .6) return away(w, R, s, own);
  const f = wrap(own.F, mixv(own.U, last.U, t)), o = mixv(own.o, last.o.map((v, i) => (v - at_[i]) / k), t), q = { F: own.F, U: f.F, L: cross(f.F, own.F) }; q.o = add(o, own.F, dot(sub(own.o, o), own.F)); return q; }; } // it turns and slides between her fingers and her thumb, and never through them

// ---------- what the people of chapter four have in their hands: the things of props.js ----------
// how: 'edge', a sheet by the middle of its lower edge, up out of the hand on the thumb's side, as the letter is (round -1: its other side to the front); 'pen', the pencil, between the thumb and the first finger; 'heels', a pair of shoes by their heels, toes down; 'arm', a mac over a forearm. half: half as high as the sheet is
export const GRASP = [.92, .95, .98, 1.0, 0, 0, .62, .30, 0], WRITE = [.42, .50, .72, .86, 0, 0, .58, .20, 0];
const DOWN = [0, -1, 0], by = (f, k) => ({ o: f.o, L: mul(f.L, k), U: mul(f.U, k), F: mul(f.F, k) });
export const edge = (s, name, round = 1) => R => { const h = R[s + 'Hand'], up = mul(h.L, s === 'l' ? 1 : -1), f = wrap(up, add(h.F, h.U, .14)); f.o = add(add(add(h.o, h.U, -.150), up, SHEET[name][1] - .008), h.F, .021); return round < 0 ? { ...f, L: mul(f.L, -1), F: mul(f.F, -1) } : f; };
export const pen = s => R => { const h = R[s + 'Hand'], up = mul(h.L, s === 'l' ? 1 : -1), f = wrap(add(add(mul(up, .52), h.U, .50), h.F, -.62), h.F); f.o = add(add(add(h.o, h.U, -.122), up, .034), h.F, .030); f.o = add(f.o, f.U, .010); return { ...f, U: mul(f.U, -1), L: mul(f.L, -1) }; }; // its point is down, and the rest of it goes out between the thumb and the first finger
export const heels = (s, k, turn) => R => { const h = R[s + 'Hand'], c = R.pelvis, g = add(add(h.o, h.U, -.092), h.F, .030), f = wrap(add(mul(c.F, .9), c.L, turn), DOWN); f.o = add(add(g, f.U, -.062 * k), f.F, .006 * k); return by(f, k); };
export const over = s => R => { const f = R[s + 'Fore'], a = unit([f.U[0], f.U[1] * .4, f.U[2]]), L = mul(a, -1), U = unit(add([0, 1, 0], L, -dot([0, 1, 0], L))); return { o: add(add(f.o, f.U, -.125), U, .012), L, U, F: cross(L, U) }; };
export const lifted = f => ({ ...f, o: add(f.o, f.U, -UP) }); // Noor's sheet: see props.js
