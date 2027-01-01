// Chapter five with modelled figures: the hall with the lifts, the corridor and the midwives' room. Berit is drawn as in every other place (index.js), and the light of the three is in light.js. Here are the others: Sunniva, Odile, and the porters (five-people.js, five-cast.js, five-ink.js).
// The chapter says who is where, who holds what and when (chapter5.js, chapter5-watched.js). Here is only how a thing lies in a hand, and how a hand lies on what it rests on; whose lips move (says.js); and the watch on Sunniva's chest, whose hand goes round.
import { wheelchair, liftHall, ward, midwives } from '../chapter5-sets.js';
import { says } from './says.js';
import { broad, seat, lap, reach, LAID } from './four.js';
import { over } from './things.js';
import { WHO5 } from './five-cast.js';
import { FOB } from './five-people.js';
import { joinLies, lies, onBack, onBed } from './five-lies.js';
import { G, K, distance } from './shape.js';
import { add, cross, dot, flat, len, mixv, mul, step, sub, unit } from './skeleton.js';

const HERE = new Set([liftHall, ward, midwives].map(S => S.id)), POSE = {}, WIDER = { sunniva: 14, oskar: 20, mags: 10, odile: -6, wen: 0 }; /* WIDER: how much further apart their shoulders are than hers whose joints they have, in millimetres (four.js, broad) */
const joint = (w, q) => n => { const i = w.m.i[n] * 3; return [q[i], q[i + 1], q[i + 2]]; }, middle = (get, n) => mixv(get('l' + n), get('r' + n), .5), UP = [0, 1, 0];

// ---- the watch, pinned on upside down so that she can read it: the bar lies on the cloth, and the watch hangs from it by two links and lies against her, or hangs free when she bends over ----
const PIN = [.0860, -.0300], skin = (d, x, y, z) => distance(d, ...G.torso, K.torso, x, y, z);
function onto(d, c, x, y) { let p = add(add(add(c.o, c.L, x), c.U, y), c.F, .30); for (let i = 0; i < 24; i++) { const v = skin(d, ...p); if (v < .0004) break; p = add(p, c.F, -v * .9); } return p; } /* from in front of her straight back to the cloth */
export function watch(p, w) { return R => { const d = p.P.d, c = R.chest, o = onto(d, c, ...PIN), e = .012, a = sub(onto(d, c, PIN[0] + e, PIN[1]), onto(d, c, PIN[0] - e, PIN[1])), b = sub(onto(d, c, PIN[0], PIN[1] + e), onto(d, c, PIN[0], PIN[1] - e)), n = unit(cross(a, b)), U = unit(flat(c.U, n)), pin = { o: add(o, n, .0034), L: cross(U, n), U, F: n };
  const hang = add(pin.o, UP, -FOB.down), under = onto(d, c, dot(sub(hang, c.o), c.L), dot(sub(hang, c.o), c.U)), m = mixv(add(under, n, .0075), hang, step(.006, .030, dot(sub(hang, under), c.F))), V = unit(sub(pin.o, m)), F = unit(flat(n, V)), L = cross(V, F), f = { o: pin.o, L, U: V, F };
  const s = Math.floor(w.t), t = (s + step(0, .22, w.t - s)) / 60 * 2 * Math.PI, C = Math.cos(t), S = Math.sin(t), h = { o: add(add(pin.o, V, -FOB.down), F, .0060), U: add(mul(V, C), L, S), L: add(mul(L, C), V, -S), F }; return { fob: f, pin, hand: h }; }; }

// ---- what they hold ----
const CUP = [.44, .48, .52, .56, 0, 0, .50, .16, 0], RIM = [.22, .26, .30, .36, 0, 0, .34, .20, 0];
const cup = s => R => { const h = R[s + 'Hand'], U = unit(add(UP, h.U, .10)), o = add(add(h.o, h.U, -.086), h.F, .046), L = unit(flat(h.F, U)); return { o: add(o, U, .006), L, U, F: cross(L, U) }; };
// The tin is in her lap, between her hands and tilted to us, so that what is written on the tape is seen, or what is in it. m: how much a metre of hers is, for the joints (1000) and for the pieces (1)
function lid(get, m) { const h = middle(get, 'Hip'), k = middle(get, 'Knee'), v = sub(k, h), F0 = unit([v[0], 0, v[2]]), L0 = cross(UP, F0), U = unit(add(add(mul(UP, .74), F0, .30), [0, 0, 1], .52)), L = unit(flat(L0, U)), top = Math.max(h[1] + .13 * m, k[1] - .05 * m); return { o: add([h[0], top, h[2]], F0, .235 * m), L, U, F: cross(L, U) }; }
function tinned(w, q, m, k) { const b = lid(joint(w, q), m); for (const s of 'lr') { const g = s === 'l' ? 1 : -1, n = unit(add(mul(b.L, -g * .86), b.U, .44)), d = unit(flat(add(mul(b.F, .92), b.L, -g * .16), n)), x = g > 0 ? cross(n, d) : cross(d, n), T = add(add(add(b.o, b.L, g * .064 * m), d, -.098 * m), n, -.026 * m); reach(w, q, s, T, d, x, add(mul(UP, -.5), b.L, g * .8), k); } return b; }
// ---- Odile: the skirt of her coat over her lap, her hat on it, and her two hands on the arms of the chair ----
const lapOf = R => { const h = mixv(R.lThigh.o, R.rThigh.o, .5), k = mixv(R.knee.l, R.knee.r, .5), F = unit(sub(k, h)), L = unit(flat(sub(R.lThigh.o, R.rThigh.o), F)), U = cross(F, L), s = len(sub(k, h)) / .398; return { o: h, L, U, F: mul(F, s) }; };
const hatOn = R => { const f = lapOf(R), F = unit(f.F); return { o: add(add(f.o, f.U, .102), F, .205), L: f.L, U: f.U, F }; };
const chair = (w, g, C, part) => { const V0 = w.at(C.z), x0 = V0.x(C.x); wheelchair({ at: Z => { const V = w.at(Z); return { x: X => x0 + (X - C.x) * V.S, y: (y, z) => V.y(y, z) }; } }, g, C, part); }; /* the chapter's chair, seen from straight in front of it as she is: each piece of it had the slant of its own distance, and a rest for her feet went across her lap */
function onArms(w, q, C, k) { const f = [Math.cos(C.turn), 0, Math.sin(C.turn)], r = [-f[2], 0, f[0]], spot = (a, y, e) => [C.x + f[0] * a + r[0] * e, y, C.z + f[2] * a + r[2] * e].map(v => v * 1000), get = joint(w, q), L = unit(sub(get('lHip'), get('rHip'))), left = Math.sign(dot(L, r)) || 1;
  for (const s of 'lr') { const g = (s === 'l' ? 1 : -1) * left, out = mul(r, g); reach(w, q, s, spot(.090, .730, g * .285), unit(add(add(f, UP, -.16), out, -.05)), mul(out, -1), add(add([0, -.8, 0], out, .34), f, -.7), k); } }
// and her feet on its rests: they hung behind her knees, and her calves came out through the back of the coat
function onRests(w, q) { const get = joint(w, q), L = unit(flat(sub(get('lHip'), get('rHip')), UP)), f = cross(L, UP), put = (n, v) => { const i = w.m.i[n] * 3; for (let j = 0; j < 3; j++) q[i + j] = v[j]; };
  for (const s of 'lr') { const g = s === 'l' ? 1 : -1, H = get(s + 'Hip'), K = get(s + 'Knee'), A = get(s + 'Ankle'), a = len(sub(H, K)), b = len(sub(K, A)); if (!(a > 200 && b > 200)) return; /* in the first picture of a place she has no pose yet */ const k = add(add(add(H, UP, -50), L, g * 22), f, Math.sqrt(a * a - 2500 - 484)), n = add(add(add(k, f, 90), L, -g * 6), UP, -Math.sqrt(b * b - 8100 - 36)); put(s + 'Knee', k); put(s + 'Ankle', n); put(s + 'Heel', add(add(n, f, -32), UP, -58)); put(s + 'Toe', add(add(add(n, f, 134), L, g * 16), UP, -52)); } }
// ---- Sunniva with a hand flat on the wall, going down to prove it, with all her breath in her: her chest is turned to us, or nobody would see where the watch goes, so it is the hand on the wall's own side that lies on it; and her shoulders, and the watch with them, go up under her chin ----
const TURNS = { lKnee: .12, rKnee: .12, lHip: .30, rHip: .30, pelvis: .30, spine: .55 }, LOW = /Ankle|Heel|Toe/, LEGS = /Hip|Knee|pelvis/;
function palmed(w, q, b, m, k) { const get = joint(w, q), L = sub(get('lShoulder'), get('rShoulder')), F = cross(unit([L[0], 0, L[2]]), UP), to = 1.08, by = Math.atan2(Math.sin(to - Math.atan2(F[2], F[0])), Math.cos(to - Math.atan2(F[2], F[0]))) * k, c = middle(get, 'Hip'), t = w.palm5?.t ?? 9, full = k * step(.7, 2.4, t) * (1 - step(4.1, 5, t));
  for (const n in w.m.i) { if (LOW.test(n)) continue; const i = w.m.i[n] * 3, a = by * (TURNS[n] ?? 1), C = Math.cos(a), S = Math.sin(a), x = q[i] - c[0], z = q[i + 2] - c[2]; q[i] = c[0] + x * C - z * S; q[i + 2] = c[2] + x * S + z * C; if (!LEGS.test(n)) q[i + 1] += (/head|nose|Ear|neck/.test(n) ? .010 : n === 'spine' ? .008 : .026) * m * full; }
  const s = get('lShoulder'), e = get('rShoulder'), W = unit(sub(e, s)), f = cross(UP, W); reach(w, q, 'l', [s[0] + .19 * m, s[1] - .10 * m, .045 * 1000], unit([.22, .97, -.04]), [1, 0, 0], [.3, -1, .25], k); reach(w, q, 'r', add(add([e[0], e[1] - .50 * m, e[2]], W, .150 * m), f, .03 * m), unit([W[0] * .1, -1, W[2] * .1]), f, add(mul(W, .6), f, -.8), k); } /* f: where her chest looks now, W: to her right */
// ---- Sunniva with her coat over her arm: the arm is bent in front of her whether she stands or walks, or the coat would lie along it like a board ----
function carrying(w, q, m, k) { const get = joint(w, q), L = unit(flat(sub(get('lHip'), get('rHip')), UP)), F = cross(L, UP), h = middle(get, 'Hip'), s = get('lShoulder'), T = [h[0], Math.max(h[1] + .10 * m, s[1] - .36 * m), h[2]]; reach(w, q, 'l', add(add(T, F, .285 * m), L, .060 * m), unit(add(add(mul(F, .50), L, -.84), UP, .06)), F, add(add(mul(UP, -1), L, .55), F, -.10), k); }
// ---- Sunniva on the floor of the corridor, her back against the wall: her forearms lie on her knees and the hands hang over them ----
function overKnees(w, q, k) { const get = joint(w, q), wide = unit(sub(get('lHip'), get('rHip'))), v = sub(middle(get, 'Knee'), middle(get, 'Hip')), F = unit([v[0], 0, v[2]]); for (const s of 'lr') { const out = mul(wide, s === 'l' ? 1 : -1); reach(w, q, s, add(add(add(get(s + 'Knee'), F, -20), UP, 84), out, -12), unit(add(add(mul(F, .80), UP, -.50), out, -.22)), mul(out, -1), add(add([0, -.3, 0], out, .8), F, -.5), k); } }
const easing = (P, w, name, on) => { const at = name + 'At', d = Math.max(0, w.t - (P[at] ?? w.t)); P[at] = w.t; return P[name] = Math.min(1, Math.max(0, (P[name] ?? (on ? 1 : 0)) + (on ? d : -d) / .45)); };

// ---- Ines: her head on the pillow, with the plait over her shoulder, and her two hands on the blanket. The bed is the chapter's (drawBed in chapter5-sets.js), and this is asked for in place of inesHead, with the same four things. Each of the two is drawn once and kept until the bed has turned, has rolled a hand's breadth, or she blinks ----
const LYING = {};
function ines(w, M, g, B, o = {}) {
  const p = M.people.ines; p.dress ??= p.clothes.jacket[2]; const C = Math.cos(B.turn), S = Math.sin(B.turn), f = [C, 0, S], at = (a, y, e) => ({ x: B.x + a * C - e * S, y, z: B.z + a * S + e * C });
  const lay = (part, a, F, U, eyes) => { if (B.out && a.z < 0) return; const V = w.at(a.z), K = LYING[part] ||= { c: document.createElement('canvas') }, r = .36 * V.S, e = w.d * 1.25, x = V.x(a.x), y = V.y(a.y, a.z), key = [B.turn.toFixed(2), V.S.toFixed(1), w.d, Math.round(a.x * 10), !!o.shut].join();
    if (K.key !== key) { K.key = key; U = unit(flat(U, F)); const put = M.alone(w, V, p, part, { o: [0, 0, 0], L: cross(U, F), U, F }, a, { x: a.x, y: 0, z: Math.max(a.z, .3) }, { plain: 1, eyes }), q = K.c.getContext('2d'); K.c.width = K.c.height = Math.ceil(2 * r * e); q.setTransform(e, 0, 0, e, (r - x) * e, (r - y) * e); put(q); }
    g.drawImage(K.c, x - r, y - r, 2 * r, 2 * r); };
  lay('ines', at(-.60, 1.018, .06), unit(add(add(mul(f, .80), UP, .46), [0, 0, 1], .40)), add(UP, f, -.55), [.2, -.1, o.shut ? 1 : .15]); lay('folded', at(-.03, .992, .15), cross(f, UP), add(UP, f, -.38)); /* she lies with her face a little to us, and her hands are on the ridge of the blanket: nearer to us than that, they slid off it as the bed turned */
}
let PUSHES = []; const FLAT = [.04, .05, .06, .08, 0, 0, .30, .05, 0];
export function joinFive(w, M, here, calm) {
  const mine = () => here() && HERE.has(w.set.id), put = (name, fn) => { const was = w[name]; w[name] = function (...a) { return fn((...b) => was.apply(w, b), ...a); }; }, on = (P, id) => id === 'sunniva' ? !w.shown?.bare : true;
  put('drawPerson', (was, g, V, P) => {
    const id = mine() && WHO5[P.name], p = id && M.people[id]; if (!p) return was(g, V, P); const b = P.b; if (!w.inside5 && (P.in5 != null || b.z < .05 && w.holes5?.has(P.name))) return; /* in a lift or a doorway: that draws them */
    const C = id === 'odile' && w.chair5, pose = broad(w, b.pose, POSE[id] ||= new Float32Array(b.pose.length), WIDER[id] ?? 6), at = { x: b.x, y: b.gy, z: b.z }, f = b.fing ? b.fing.slice() : null, T = {}, m = says(w, P.name), free = !b.clip5 && f, k1 = 1000 * (b.scale || 1);
    if (id === 'sunniva') { let W = null; const all = watch(p, w), one = n => R => (n === 'pin' ? W = all(R) : W ||= all(R))[n]; T.pin = one('pin'); T.fob = one('fob'); T.hand = one('hand');
      if (P.hold === 'cups5') { T.cupL = cup('l'); T.cupR = cup('r'); if (f) f[0] = f[1] = CUP; } if (P.hold === 'coat5') { { const on = over('l'); T.coat = R => { const f = on(R); return { ...f, o: add(f.o, unit(flat(R.chest.F, UP)), .030) }; }; } if (!b.clip5) carrying(w, pose, k1, 1); } const tin = /^tin5/.test(P.hold || ''), kt = step(0, 1, easing(P, w, 'tinK', !!w.tin5)); if (kt > 0 && free) { tinned(w, pose, k1, kt); if (kt > .5) f[0] = f[1] = RIM; } if (tin) T[P.hold === 'tin5' ? 'tin' : 'tinOpen'] = R => lid(n => R[n[0] + n.slice(1)]?.o || (n.slice(1) === 'Hip' ? R[n[0] + 'Thigh'].o : R.knee[n[0]]), 1);
      const kp = step(0, 1, easing(P, w, 'palmK', !!w.palm5 && w.palm5.t < 5)); if (kp > 0 && free) { palmed(w, pose, b, k1, kp); if (kp > .5) f[0] = FLAT; }
      if (free && b.sit > .6 && !w.arm5 && !w.tin5) { const k = step(0, 1, easing(P, w, 'kneesK', b.sit > .9)); if (k > 0) { overKnees(w, pose, k); if (k > .5) f[0] = f[1] = LAID; } } }
    if (id === 'sunniva' && free && w.bed5) onBed(w, b, pose, 1); if (id === 'sunniva' && free) { const on = onBack(w, b, pose); if (on?.l > .5) f[0] = FLAT; if (on?.r > .5) f[1] = FLAT; }
    if (free && b.chair > .5 && !C && !P.hold && !b.hands?.l && !b.hands?.r) { lap(w, pose, step(.5, 1, b.chair)); f[0] = f[1] = LAID; }
    if (C) { onRests(w, pose); onArms(w, pose, C, 1); if (f) f[0] = f[1] = RIM; T.skirt = lapOf; T.felt = hatOn; chair(w, g, C, 'under'); } else seat(w, g, V, b);
    const go = () => M.draw(w, V, p, pose, at, { wear: 'jacket', shoes: on(P, id), fingers: f, things: T, mouth: m, calm: calm(b) }), still = b.chair > .9 && !P.hold && !b.clip5; w.redraw_ = null; const lay = still ? M.kept(w, V, p, pose, at, [on(P, id), Math.round(m * 8), id === 'sunniva' ? Math.floor(w.t) : 0, w.shown?.hall].join(), go) : go(); lay(g); w.redraw_ = lay; if (C) chair(w, g, C, 'over'); });
  joinLies(w); w.lower5 = q => { if (!mine()) return q; if (w.set.id === midwives.id) return lies(w, q) || q; if (!w.bed5) return q; const o = PUSHES.length === q.length ? PUSHES : PUSHES = new Float32Array(q.length); o.set(q); return onBed(w, w.b, o, -1) ? o : q; }; /* Berit on the bed there, and at the end of the one on wheels (index.js) */
  w.drawInes5 = (w, g, B, o) => ines(w, M, g, B, o); /* asked for in chapter5.js, in the two places where it says inesHead. Not w.ines5: that is where the chapter says where her head is, for her lettering */
  put('stand', (was, g, V, b, spot) => { if (!mine() || !Object.entries(w.people || {}).some(([n, P]) => WHO5[n] && P.b === b)) was(g, V, b, spot); }); /* they cast shadows of their own */
}
