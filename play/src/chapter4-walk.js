// Chapter four out of doors: the street outside Piet's school, from the left end of the pavement to the open gate. The developer's picture without its paper and its frame, 1868 by 870 (play/art/chapter4/school-street.jpg, cut by tools/pictures4.py).
// It is in SETS4, so chapter4.js looks after her coat and her size in it; nobody else is there. Things on the way are looked at with L, as on the walks of chapter three.
//
// WHERE THE NUMBERS CAME FROM: read off the picture, in its own pixels (add 66, 65 for the picture as it was made).
// THE METRE. The children's bicycles stand on row 761 and are 70 pixels high at the handlebars, the scooter 78: 85 to the metre there makes 82 and 91 cm of them. The gate posts, 136 on row 739, are 1.8 m at 75, and the railing with its low wall 1.6 m. The stripes of
//   the crossing come every 24.5 rows, a metre, which is what the game's own floor (.28) makes of it. The school's door is about 45 to the metre on row 662. So the size grows evenly down the picture from nothing at row 555, .414 for every row: 92 where she walks.
// THE PAVEMENT. It goes from the wall's foot, row 737, to the kerb, row 789. The lamp stands on row 743, the bicycles' front wheels on 761 and the scooter's on 763, and the sign, past the gate, on 782. She walks along row 777: in front of the lamp and the bicycles, over the chalk, and nothing is laid over her.
// THE GATE. Between the posts from 1139 to 1345, and between the ends of its two leaves, on row 717, from 1181 to 1294: 1.7 m. Its middle is 1239. She goes in there up the picture, as far as row 715, and is gone by then.
import { SETS4 } from './chapter4-sets.js';
import { street, lie, pixels, rainAt } from './walks.js';
import { TUNE } from './tuning.js';
import { ART, ok } from './art.js';
import { canvas, clamp, smooth } from './draw.js';

const GATE = 'school-gate', MID = 1239, CHALK = 'hopscotch', LIT = [390, 709, 362, 144]; /* where hopscotch-lit lies: left, top, and its size */
export const schoolStreet = street('school-street', { k: 92, f: 680, horizon: 555, ref: 777, ends: [50, MID + 14], wide: 1868, high: 870, scale: .125 }, ({ X, Z, spot, walk }) => ({
  start: { x: X(64), z: walk, heading: 0 }, way: [X(MID), 1.2, walk], look: { ink: '#1f232a', light: '#d3d0c8', much: .5 }, shade: .42,
  middle: X(MID), /* so that going in at the gate she goes straight up the picture. Where she walks the size is 1, and it moves nothing */
  inside: Z(715), gone: [Z(752), Z(717)], /* how far in she goes, and between which two depths she fades */
  spots: {
    hopscotch: spot(560, [575, 762]), glove: spot(692, [742, 625], { face: -1.2 }), bikes: spot(902, [990, 720], { face: -.9 }) /* beside them: she would stand in front of what she looks at */, 'lit-window': spot(1125, [1213, 348], { face: -1.2 }),
    [GATE]: spot(MID, [MID, 640], { up: 1 }), /* up: it is gone in at with the up arrow kept down, and not touched (main.js) */
  } }));
SETS4['school-street'] = schoolStreet;

export function joinWalk4(W) { // from chapter4.js, when chapter four is open
  const S = schoolStreet, G = S.spots[GATE], over = (name, f) => { const was = W[name]; W[name] = function (...a) { return f.call(this, (...b) => was.apply(this, b), ...a); }; }, here = w => w.set === S, line = G.z, inn = w => line - w.b.z > .02;
  // She goes in while ↑ is kept down at the gate (or space, or the mouse on its line), stops where she is when it is let go, and any other arrow brings her out again first. The chapter's own arrows do the walking: → is put in for ↑, and toward() turns it up the picture
  const asks = w => !!w.hot[GATE] && !w.hold && (w.keys.up || w.pressed === GATE) && (inn(w) || Math.abs(w.b.x - G.x) < TUNE.near);
  over('update', function (was, dt) {
    if (!here(this)) return was(dt); const K = this.keys; this.gateWay = asks(this) ? 1 : inn(this) && !this.hold && (K.left || K.right || K.down) ? -1 : 0; if (this.gateWay) this.keys = { right: true };
    try { was(dt); } finally { if (this.gateWay && this.keys !== K) this.keys = K; } if (this.gateWay > 0 && this.b.z <= S.inside + .03) this.on.inAt?.(GATE);
  });
  over('toward', function (was, kx, v) { return here(this) && this.gateWay ? { x: clamp((G.x - this.b.x) * 3, -.6, .6), z: -this.gateWay * v } : was(kx, v); });
  over('touch', function (was, id, run) { if (!here(this) || id !== GATE) was(id, run); }); /* a tap does nothing: it would walk her in by itself */
  // There is only the line she walks on, but for the gate while it is being gone in at. A tap of an arrow up or down finds no other depth to go to
  let who = null; Object.defineProperty(S, 'z', { get: () => [who && here(who) ? who.gateWay > 0 && asks(who) ? S.inside : Math.min(line, who.b.z) : line, line] });
  over('go', function (was, ...a) { who = this; this.gateWay = 0; was(...a); });
  over('size', function (was) { if (here(this)) lie(S.id, S.k, S.f, S.wide); was(); });
  // Going in she fades: all of her is drawn by itself, as she always is, and laid on thinner
  over('drawBerit', function (was, g, ...a) {
    const k = here(this) ? smooth(S.gone[1], S.gone[0], this.b.z) : 1; if (k >= 1) return was(g, ...a); if (k <= 0) return; const c = this.fading ||= canvas(8, 8), W = g.canvas.width, H = g.canvas.height; if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
    const o = c.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.setTransform(g.getTransform()); was(o, ...a); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = k; g.drawImage(c, 0, 0); g.restore();
  });
  // The hopscotch lights up while the page offers it to be looked at, and for as long as she is looking at it: the developer's own second drawing of it, faded in over the first
  over('dancing', function (was, dt) { was(dt); if (!here(this)) { this.chalk4 = 0; return; } const k = this.chalk4 || 0, on = this.offers === CHALK || this.touching === CHALK || k > 0 && !!this.path; this.chalk4 = clamp(k + (on ? dt : -dt) / .6); });
  over('peopleAt', function (was, front, g, V, B) {
    was(front, g, V, B); if (!here(this)) return; if (this.chalk4 && ok('hopscotch-lit')) front.push([-9, () => { const [P, u] = pixels(this, V), [x, y, a, b] = LIT; g.save(); g.globalAlpha = smooth(0, 1, this.chalk4); g.imageSmoothingQuality = 'high'; g.drawImage(ART['hopscotch-lit'].img, ...P(x, y), a * u, b * u); g.restore(); }]);
    rainAt(this, front, g, V, 740);
  });
}
