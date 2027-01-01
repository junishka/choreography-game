// Chapter five out of doors: the street along the hospital at night, from the left end of the pavement to the night entrance. The developer's picture without its paper and its frame, 1868 by 804 (play/art/chapter5/hospital-street.jpg, cut by tools/pictures5.py).
// It is made as chapter four's street is (chapter4-walk.js), and nobody else is there. It is not in SETS5: chapter5.js has people, lifts and beds to look after in the places that are. Her size, her coat and the way in are looked after here.
//
// WHERE THE NUMBERS CAME FROM: read off the picture, in its own pixels (add 66, 66 for the picture as it was made).
// THE METRE. The leaf of the night door is 86 pixels high where it meets the ground (row 702), 2.05 m: 42 to the metre there. By that the ambulance is 2.5 m high and 5.5 m long, and a lamp 4.6 m. The pavement is 44 rows deep, and by the game's own floor (.28) that is about 3.4 m.
//   The whole house is seen from across the road, so the size grows slowly down the picture: from nothing at row 383, 46 where she walks. She comes up to the ambulance's side window, and to four fifths of the door when she is in it.
// THE PAVEMENT. It goes from the wall's foot, row 702, to the kerb, row 746. The two lamps stand on row 709. She walks along row 734: in front of the lamps, and nothing is laid over her.
// THE DOOR. The leaf is from 1388.5 to 1432.7, its hinges on the left and its handle on the right, and its glass from 1393 to 1424. Its middle is 1410.6. It opens as she goes up to it, and she goes in there up the picture, and is gone by the time she is through.
import { SETS } from './sets.js';
import { rooms } from './rooms.js';
import { street, lie, pixels, rainAt } from './walks.js';
import { TUNE } from './tuning.js';
import { ART } from './art.js';
import { canvas, clamp, smooth, shape, line as inked } from './draw.js';

const DOOR = 'night-door', MID = 1410.6, LEAF = [1388.5, 616.5, 44.2, 85.5], GLASS = [1394.5, 624, 24, 70] /* as far as the handle */, LOOK = 'lit-windows';
const PANES = [70, 170, 271, 373, 473, 576, 679, 781, 885, 987, 1093, 1196, 1298, 1401, 1504, 1606, 1706, 1805]; /* the lit row: where the right half of each window begins. A half is 13 wide and the left one is 21 before it. Their rows: 382 to 397, and 404.5 to 438 */
export const hospitalStreet = street('hospital-street', { k: 46, f: 702, horizon: 383, ref: 734, ends: [40, 1530], wide: 1868, high: 804, scale: .084 }, ({ X, Z, spot, walk }) => ({
  start: { x: X(56), z: walk, heading: 0 }, way: [X(MID), 1.2, walk], look: { ink: '#14171f', light: '#d8c8a4', much: .6 }, shade: .42,
  middle: X(MID), /* so that going in at the door she goes straight up the picture. Where she walks the size is 1, and it moves nothing */
  inside: Z(698), gone: [Z(713), Z(701)], /* how far in she goes, and between which two depths she fades */
  spots: {
    [LOOK]: spot(430, [470, 410], { face: -1.2 }), ambulance: spot(1342, [1300, 650], { face: -2.2 }) /* beside its open doors, and not in front of them */, 'night-sign': spot(1492, [1491, 633]),
    [DOOR]: spot(MID, [MID, 650], { up: 1 }), /* up: it is gone in at with the up arrow kept down, and not touched (main.js) */
  } }));

// the door, by as much as it is open: behind it the light that is in its glass, and the leaf itself, swung in about its hinges
function drawDoor(w, g, V, o) {
  const A = ART['hospital-street-ground']; if (!A?.ready) return; const [P, u] = pixels(w, V), n = A.img.width / w.set.wide, [x, y, a, b] = LEAF, put = ([q, r, c, d], X, Y, W, H) => g.drawImage(A.img, q * n, r * n, c * n, d * n, ...P(X, Y), W * u, H * u), th = o * 1.35, wide = a * Math.cos(th), far = .07 * Math.sin(th);
  g.save(); g.imageSmoothingQuality = 'high'; g.beginPath(); g.rect(...P(x, y), a * u, b * u); g.clip(); put(GLASS, x, y, a, b);
  const N = 44, up = v => (y + b - 319) * far * v; /* its far edge is smaller, towards the row where everything is */ for (let i = 0; i < N; i++) { const v = i / N, k = up(v + .5 / N), t = y + k * .73, h = b - k; put([x + v * a, y, a / N, b], x + v * wide, t, wide / N + .6 / u, h); }
  const E = [[x, y], [x + wide, y + up(1) * .73], [x + wide, y + up(1) * .73 + b - up(1)], [x, y + b]].map(q => P(...q)); g.globalAlpha = .22 * Math.sin(th); shape(g, E, '#14120e', { straight: true }); g.globalAlpha = 1; inked(g, E, { w: 1.5, seed: 37, straight: true }); g.restore();
}
// somebody on that floor, going by behind the glass: only a shade, and only in the panes
function drawShade(w, g, V, q, dir) {
  const [P, u] = pixels(w, V), L = PANES.filter(x => Math.abs(x - 4 - q) < 40); if (!L.length) return; g.save(); g.beginPath(); for (const x of L) for (const d of [0, -21]) { g.rect(...P(x + d, 382.5), 13 * u, 14.5 * u); g.rect(...P(x + d, 405), 13 * u, 33 * u); } g.clip();
  const bob = Math.sin(q * .22) * .5, oval = (x, y, a, b) => { g.moveTo(...P(x + a, y)); g.ellipse(...P(x, y), a * u, b * u, 0, 0, 7); }; g.globalCompositeOperation = 'multiply'; g.filter = `blur(${(1.1 * u).toFixed(2)}px)`; g.fillStyle = 'rgba(66,46,36,.76)'; g.beginPath(); oval(q + dir * 1.2, 394 + bob, 4.3, 5.4); g.fill(); g.beginPath(); oval(q, 424 + bob, 9.2, 24); g.fill(); g.restore();
}

export function joinWalk5(W) { // from chapter5.js, when chapter five is open
  const S = hospitalStreet, G = S.spots[DOOR], over = (name, f) => { const was = W[name]; W[name] = function (...a) { return f.call(this, (...b) => was.apply(this, b), ...a); }; }, here = w => w.set === S, line = G.z, inn = w => line - w.b.z > .02; rooms[S.id] = SETS[S.id] = S;
  // She goes in while ↑ is kept down at the door (or space, or the mouse on its line), stops where she is when it is let go, and any other arrow brings her out again first, as at the school's gate. The chapter's own arrows do the walking: → is put in for ↑, and toward() turns it up the picture
  const asks = w => !!w.hot[DOOR] && !w.hold && (w.keys.up || w.pressed === DOOR) && (inn(w) || Math.abs(w.b.x - G.x) < TUNE.near);
  over('update', function (was, dt) {
    if (!here(this)) return was(dt); const K = this.keys; this.gateWay = asks(this) ? 1 : inn(this) && !this.hold && (K.left || K.right || K.down) ? -1 : 0; if (this.gateWay) this.keys = { right: true };
    try { was(dt); } finally { if (this.gateWay && this.keys !== K) this.keys = K; } if (this.gateWay > 0 && this.b.z <= S.inside + .03) this.on.inAt?.(DOOR);
  });
  over('toward', function (was, kx, v) { return here(this) && this.gateWay ? { x: clamp((G.x - this.b.x) * 3, -.6, .6), z: -this.gateWay * v } : was(kx, v); });
  over('touch', function (was, id, run) { if (!here(this) || id !== DOOR) was(id, run); }); /* a tap does nothing: it would walk her in by itself */
  // There is only the line she walks on, but for the door while it is being gone in at. A tap of an arrow up or down finds no other depth to go to
  let who = null; Object.defineProperty(S, 'z', { get: () => [who && here(who) ? who.gateWay > 0 && asks(who) ? S.inside : Math.min(line, who.b.z) : line, line] });
  over('go', function (was, ...a) { who = this; this.gateWay = 0; this.night5 = { open: 0, shade: null }; was(...a); });
  over('size', function (was) { if (here(this)) lie(S.id, S.k, S.f, S.wide); was(); });
  over('at', function (was, z) { if (!here(this)) return was(z); const V = this.view(), s = V.S * S.size(z), c = V.x(S.middle); return { S: s, x: x => c + (x - S.middle) * s, y: (y, w) => this.F - y * s + z * V.S * .28 + (w - z) * s * .28 }; });
  // Going in she fades: all of her is drawn by itself, as she always is, and laid on thinner
  over('drawBerit', function (was, g, ...a) {
    const k = here(this) ? smooth(S.gone[1], S.gone[0], this.b.z) : 1; if (k >= 1) return was(g, ...a); if (k <= 0) return; const c = this.fading ||= canvas(8, 8), W = g.canvas.width, H = g.canvas.height; if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
    const o = c.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.setTransform(g.getTransform()); was(o, ...a); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = k; g.drawImage(c, 0, 0); g.restore();
  });
  // The door opens while she is going in at it, and shuts if she comes away. The shade goes along every window and back, once, from when she looks up; it goes on by itself if she walks on
  over('dancing', function (was, dt) {
    was(dt); if (!here(this)) return; const N = this.night5; N.open = clamp(N.open + (this.gateWay > 0 || inn(this) ? dt : -dt) / .7); if (this.touching === LOOK && !N.shade) N.shade = { s: 0 };
    if (N.shade) N.shade.s += dt * 60; /* 1.4 metres a second, up there */
  });
  over('peopleAt', function (was, front, g, V, B) {
    was(front, g, V, B); if (!here(this)) return; const N = this.night5, s = N.shade?.s, END = 1900; if (s < END * 2) front.push([-9, () => drawShade(this, g, V, s < END ? s - 16 : END * 2 - s - 16, s < END ? 1 : -1)]);
    if (N.open > 0) front.push([-8, () => drawDoor(this, g, V, smooth(0, 1, N.open))]); rainAt(this, front, g, V, 708);
  });
}
