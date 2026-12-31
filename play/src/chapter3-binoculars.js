// Noor's binoculars on their hook in the cab. Berit takes them down to look through, and they are in her hands and not on the wall until she has put them back.
//   waitGlasses(w, l)   the line that shows what is seen in them, and its card, wait until they are at her eyes, however fast space is pressed: a gate for before3() in chapter3.js
//   tellGlasses(w, l)   before every line: what she is doing with them. The line that shows what is seen in them: looking. What is said after it: they are down. Anything else: she has finished
//   glasses3(w, dt)     every frame: takes, raises, lowers, puts back, with lift(), drop() and Body.do() as everything else is handled (handling.js)
//   drawGlasses(...)    them in her hands: the pair cut out of the picture (cab-binoculars), and its strap
// w.carry is 'binoculars' while she has them, and w.state('binoculars').gone takes them off the wall (chapter3-sets.js). w.shown.glasses is 'take' while the line waits, 'look', 'hold' or 'back'. All three are in the saved game
// She has them only at the hook. While the line waits she finishes taking and raising them, a little faster if an arrow is held. If one is held after that, she puts them back first, a little faster, and then goes, as with anything her hands are full of
import { ART, ok } from './art.js';
import { HOLD } from './handling.js';
import { TUNE } from './tuning.js';
import { lerp, smooth } from './draw.js';

const ID = 'binoculars', HOOK = [1484, 391], MID = [1483, 479], CUT = [-55, -57, 110, 114]; /* in pixels of the picture: where the strap goes round the hook, and the middle of the pair as it hangs. CUT: the pair's own box round its middle, in the pixels it was painted in */
const SIZE = .17 / 99; /* metres to one of those: 17 cm across, on the hook as in her hands */
const LUGS = [[-25, -33], [40, -31]], OUT = Math.PI + .28, NOOR = Math.PI - .45; /* to the window, and to Noor */
const cab = w => w.set.id === 'crane-cab' && w.shown;
const toHook = w => Math.atan2(-.36, w.set.pixel[0](HOOK[0]) - w.b.x), turned = (b, a) => Math.abs(Math.atan2(Math.sin(a - b.heading), Math.cos(a - b.heading)));

export function waitGlasses(w, l) {
  const S = cab(w); if (!S || l.tags.object !== ID) return null;
  S.glasses = 'take'; return { test: () => w.carry === ID ? !!w.eyes && !w.b.task : !w.taking && Math.abs(w.b.x - w.set.spots[ID].x) >= TUNE.near };
}
export function tellGlasses(w, l) {
  const S = cab(w); if (!S) return;
  if (l.tags.object === ID) S.glasses = 'look'; else if (S.glasses && S.glasses !== 'back') S.glasses = l.who ? 'hold' : 'back';
}

export function glasses3(w) {
  const S = cab(w), b = w.b, K = w.keys; if (!S) return;
  const held = w.carry === ID, go = !!K.left !== !!K.right || !!w.path, near = Math.abs(b.x - w.set.spots[ID].x) < TUNE.near;
  const face = (a, y = 1.5) => { b.face = a; b.look = { x: b.x + Math.cos(a) * 4, y, z: b.z + Math.sin(a) * 4 }; };
  const wait = S.glasses === 'take', stay = len => ({ len, at: [[len, () => {}]] }); /* a task with something in it is finished before she walks */
  if (w.hooking) { if (b.task) { b.face = toHook(w); return; } w.hooking = 0; }
  if (!held) {
    w.eyes = w.inHand3 = 0; if (S.glasses === 'back') { S.glasses = null; b.face = null; }
    if (!wait || !near || b.task) return;
    b.face = toHook(w); w.hooking = 1; if (turned(b, b.face) > .4 || b.speed > .1) { b.do(stay(.1)); return; }
    w.inHand3 = 1; w.lift(ID, w.places(ID), () => { w.state(ID).gone = 1; }); return;
  }
  if (!wait && (Object.keys(w.hot).length || go || !S.glasses)) S.glasses = 'back';
  const up = wait || S.glasses === 'look' ? 1 : 0, a = up ? OUT : NOOR;
  if (!w.inHand3) { /* a game opened again while she has them: they are in her hands from the first frame */
    w.inHand3 = 1; w.eyes = up; b.heading = a; const H = HOLD[up ? 'eyes' : 'glasses']; b.hands = H; for (const c of 'lr') { b.handW[c] = 1; b.grip[c] = { ...H[c], w: 1, p: b.toLocal(H[c]) }; } b.update(1 / 60, null);
  }
  if (S.glasses === 'back') { if (near && !(b.task && b.task.at)) { w.eyes = 0; w.hooking = 1; w.drop(); } return; }
  face(a, up ? 1.5 : 1.25); if (b.task || up === (w.eyes || 0)) return;
  w.eyes = up; const H = HOLD[up ? 'eyes' : 'glasses'], len = up ? .8 : .7; b.do({ ...(up ? stay(len) : { len }), r: [[len, H.r]], l: [[len, H.l]] });
}

export function drawGlasses(w, g, V, b, pose, stage) {
  if (!ok('cab-binoculars') || (Math.sin(b.heading) > -.45 ? 1 : 0) !== stage) return; /* turned to the wall, she is between us and them */
  const img = ART['cab-binoculars'].img, k = b.scale || 1, dir = Math.cos(b.heading) >= 0 ? 1 : -1, r = w.palm(b, 'r', pose), l = w.palm(b, 'l', pose), see = q => w.seen_(V, b, q), mix = (p, q, t) => p.map((v, i) => lerp(v, q[i], t));
  let hang = 0, H = null, m = mix(r, l, .5); const W = w.view(), [PX, PY] = w.set.pixel, wall = q => [W.x(PX(q[0])), W.y(PY(q[1]), 0)], s0 = W.S / w.set.k, own = SIZE * w.set.k;
  if (w.hooking) { const c = Math.cos(toHook(w)) >= 0 ? r : l, P = w.places(ID)[0]; hang = 1 - smooth(.03, .42, Math.hypot(c[0] - P.x, c[1] - P.y, c[2] - P.z)); H = mix(see(c), wall(HOOK), smooth(.75, 1, hang)); m = mix(c, c === r ? l : r, .5 * b.handW[c === r ? 'l' : 'r']); /* they stay with the hand that has them, when the other lets go */ }
  const up = smooth(1.28, 1.47, m[1] - b.gy) * (1 - hang) * b.handW.l * b.handW.r, low = see(m), J = n => b.joint(n, pose), ears = mix(J('lEar'), J('rEar'), .5), eye = mix(ears, J('nose'), .86), E = see([eye[0], eye[1] + .018 * k, eye[2]]);
  const s = lerp(SIZE * V.S * k, own * s0, hang), turn = -dir * lerp(.45, Math.PI / 2, up) * (1 - hang), near = lerp(1, .3, up); /* near: how far apart the two barrels are seen */
  let c = mix(low, [E[0] + dir * 50 * s, E[1]], up); if (H) c = mix(c, [H[0] + (MID[0] - HOOK[0]) * s0, H[1] + (MID[1] - HOOK[1]) * s0], hang);
  const C = Math.cos(turn), Q = Math.sin(turn), at = ([x, y]) => { x *= near; return [c[0] + (x * C - y * Q) * s, c[1] + (x * Q + y * C) * s]; };
  const [A, B] = LUGS.map(at), N = 20, deep = .2 * V.S * k, pts = [];
  for (let i = 0; i <= N; i++) { const t = i / N, o = 4 * t * (1 - t), loose = [lerp(A[0], B[0], t) + Math.sin(t * Math.PI * 2) * .035 * V.S * -1, lerp(A[1], B[1], t) + Math.pow(o, .7) * deep]; const top = j => [H[0] + j * 7 * s0 * hang, H[1]]; pts.push(H ? mix(loose, t < .45 ? mix(A, top(-1), t / .45) : t > .55 ? mix(top(1), B, (t - .55) / .45) : mix(top(-1), top(1), (t - .45) * 10), smooth(0, .8, hang)) : loose); } /* taut over her hand while they hang from it */
  g.save(); g.lineCap = g.lineJoin = 'round'; for (const [col, wd] of [['#1b160f', 11.8], ['#5c5248', 4.4]]) { g.strokeStyle = col; g.lineWidth = wd * s; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); }
  g.imageSmoothingQuality = 'high'; g.translate(...c); g.rotate(turn); g.scale(s, s);
  const [ox, oy, w1, h1] = CUT, half = 63, n = img.width / w1, put = (x, wide, to) => g.drawImage(img, x * n, 0, wide * n, img.height, to, oy, wide, h1); /* cut in two between the barrels: the far one, and the near one over it */
  if (near > .985) put(0, w1, ox); else { const gap = (1 - near) * 25; put(0, half, ox + gap); put(half - 12, w1 - half + 12, ox + half - 12 - gap); }
  g.restore(); if (stage) for (const o of hang > .5 ? 'rl' : dir < 0 ? 'l' : 'r') w.over(g, V, b, o, pose); /* the fingers of the hand on our side go round it */
}
