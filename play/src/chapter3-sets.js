// The two places of chapter three, each one picture walked along, as in rooms.js and chapter2-sets.js. Every place is given in pixels of its picture, 2000 by 1125.
//   crane-quay, crane-cab                         the two places: the developer's pictures (play/art/chapter3/*.jpg, as they were made)
//   quay-leg-left, quay-leg-right, quay-crate, quay-bollard, cab-seat, cab-seat-arm     what stands in front of somebody, cut out of those two by tools/pictures3.py and laid exactly over itself
//   cab-binoculars, -hung, -wall                  Noor's binoculars: cut out, for Berit's hands; on their hook at their true size; and the wall and the hook without them. By the same program
//   cab-envelopes                                 the envelopes in the clip under the lamp, at their true size, and the wall and the pipe behind them. By the same program
//   binoculars-a, egg-cup-a, noor-envelope-a, -b  the things looked at closely, cut to 680 by 380 by the same program. The egg cup has one side: no picture of its other side was made
// Also draws the moving pieces that belong to these places: rain outside the crane legs, the passing ship, the hanging box under the cab glass, the pale rope, the lights that go out at eleven, and the finger-walk on the cab sill.
//
// WHERE THE NUMBERS CAME FROM: read off the pictures.
// THE QUAY. The horizon: the foot plates of the front legs are 190 pixels wide at row 910, those of the back legs 113 at row 760, and the front pair stand 1.63 times as far apart as the back pair. Both say that the size
//   grows evenly down the picture from nothing at row 530, which is also the far bank. The metre: the ladder's rungs are 47 pixels apart, and rungs are 30 cm, so 157 to the metre where the ladder stands (its feet end at row 866
//   and the leg's plate at 911: row 875). That makes 0.455 for every row under 530, so 137 on the belt (row 830), 171 at the front legs, 190 at the bollard. A person of 1.70 is 5.7 rungs. By the same measure the ladder is 40 cm wide,
//   the bollard 75 cm high, and the crate 85 by 60 cm; the flask comes out at 45 cm, half as big again as a real one, and it is the only thing that does.
//   The belt lies from row 783 to its front edge at 852, the whole width of the picture: 1.8 m deep. The dance needs 1.3 m for the feet and 1.55 with the hands down, so the first frame is danced at 2.4 (row 804), her nearest foot is then
//   at row 849 and her farthest at 798. f, where the depth is nothing, is the foot of the quay's stone edge, row 712.
//   She walks along the belt. It passes behind the two front legs, the crate and the bollard, and in front of the two back legs: so everybody goes behind the front legs to the outside, where it rains.
// THE CAB. The floor's and the ceiling's side edges meet at row 442. The room is 775 pixels high at its front edge; 2.03 m there gives a seat 50 cm high and makes 0.765 for every row under 442: 283 to the metre where she walks.
//   That is the strip of floor behind the seat and behind the hatch, rows 806 to 818: the seat's foot is at 893, the hatch's back edge at 815, the heater's feet at 807. From x 955 leftwards is glass, and nobody goes on to it.
import { ART, ok, sheet, piece } from './art.js';
import { canvas, letter, line, shape, clamp, smooth, INK } from './draw.js';

// horizon: the row where somebody would be no size at all. ref: the row people walk along, where k pixels are a metre. see, cols: the rows and columns of the picture that are shown
const make = (id, { k, f, horizon, see, cols, rows, ends, ref, middle = 1000, ...o }, more) => {
  const X = q => (q - 79) / k, Z = r => (r - f) / (k * .28), Y = r => (f - r) / k, walk = Z(ref);
  const size = z => (f + z * k * .28 - horizon) / (ref - horizon); /* how big somebody is at a depth, beside where she walks: chapter3.js, at() */
  const at = (q, r) => X(middle) + (q - middle) / k / size(Z(r)); /* the place on the floor that is seen at a pixel */
  const up = (r, foot) => (foot - r) / k / size(Z(foot)); /* how high something is that stands on row foot and reaches row r */
  const spot = (q, [a, b], s = {}) => ({ x: X(q), z: walk, face: -1.5, look: [X(a), Y(b), .1], ...s });
  // a piece in front of somebody lies exactly over itself in the picture, and is only drawn when somebody is behind it. row: where it meets the floor. on: the lamp is out
  const over = (name, [x0, y0, x1, y1], row) => ({ id: name, cut: true, front: Z(row), origin: [(79 - x0) / k, -y0 / k], box: [X(x0), Y(y0), X(x1), Y(y1)], art(g, p, s) { const S = p(1, 0, 0)[0] - p(0, 0, 0)[0], put = () => piece(g, name, ...p(0, f / k, 0), S); put(); if (s.on) { dark(g, (q, r) => p(X(q), Y(r), 0), S / k); g.globalCompositeOperation = 'destination-in'; put(); g.globalCompositeOperation = 'source-over'; } return true; }, draw() {} });
  return {
    id, art: id, k, f, wide: 2000, paper: '#c2a27a', width: X(cols[1]), from: X(cols[0]), size, middle: X(middle), pixel: [X, Y],
    tall: [(f - see[0]) / k, (see[1] - f) / k],
    box: [X(middle), 1.5, Z(see[1]), walk],
    z: rows.map(Z), bounds: ends.map(X),
    ground: () => 0, wet: () => false, top: null, hang: [], things: [], zones: [], way: null,
    fade: .28, look: { ink: '#1d222a', light: '#e8dec6', much: .55 }, shade: .46,
    back(g, p) { sheet(g, id + '-ground', p, p(1, 0, 0)[0] - p(0, 0, 0)[0]); },
    ...o, ...more({ X, Z, Y, at, up, spot, over, walk }),
  };
};

export const fit3 = S => {
  if (!S?.wide) return;
  const A = ART[S.id + '-ground'];
  if (A?.ready && A.x0 == null) Object.assign(A, { px: A.img.width / S.wide * S.k, x0: -79 / S.k, top: S.f / S.k });
  for (const T of S.things) if (T.origin) for (const n of T.pieces || [T.id]) if (ART[n]) Object.assign(ART[n], { px: S.k, x: T.origin[0], y: T.origin[1], shade: false });
};

// The quay. Under the crane is from 435 to 1567 between the front legs, 8.3 m; the back legs stand at 540 to 650 and 1351 to 1463, behind the belt
export const craneQuay = make('crane-quay', { k: 137, f: 712, horizon: 530, see: [122, 1006], cols: [115, 1885], rows: [792, 848], ends: [205, 1825], ref: 830 }, ({ X, Y, Z, at, up, spot, over, walk }) => ({
  floorOf: 'stone',
  start: { x: X(1810), z: walk, heading: Math.PI },
  way: [X(1000), 1.3, walk],
  belt: { x0: X(115), x1: X(1885), z0: Z(783), z1: Z(852), origin: { x: X(985), z: Z(804) } },
  rain: [[118, 230], [1702, 1884]], /* the columns outside the front legs, as far as the ladder's cage */
  river: [[[632, 312], [1372, 312], [1370, 682], [632, 682]], [[1445, 420], [1573, 420], [1589, 682], [1439, 682]]], /* where the water is seen between the legs */
  farWindow: [745, 518], /* on the far bank; its light on the water runs down to row 668 */
  lampAt: [1000, 271],
  lit: { ink: '#1d222a', light: '#e8dec6', much: .55 }, unlit: { ink: '#10141c', light: '#76809a', much: .85 },
  rope: { lo: X(500), hi: X(1545), noor: X(510), berit: X(1090), z: walk }, /* all of the running is done between the front legs */
  at: {
    noor: { x: X(1130), z: walk, face: 0 },
    ladder: { x: X(348), z: Z(806), face: -1.5 }, /* behind the leg it goes up: whoever goes to it is out of sight there */
    crate: { x: at(474, 932), y: up(845, 932), z: Z(932) },
    bollard: { x: at(1460, 928), y: up(900, 928), z: Z(928) }, /* the left side of the rope that is round it */
    gate: X(1500),
    fromCab: { x: X(545), z: walk, face: 0, noor: X(850) },
    audience: { x: at(800, 900), z: Z(900) }, /* between us and the belt, at the edge of the light, and clear of the rope */
    ropeEnd: { x: at(1242, 955), z: Z(955) }, /* the loose end of the painted coil: the rope that is danced on goes on from it */
    /* where her hat lies when she dances, and where she stands to put it there. reach: how high her hand is then; fold: how far she bends for it */
    hat: {
      crate: { x: at(481, 932), y: up(841, 932), z: Z(932), stand: { x: at(562, 905), z: Z(905), face: Math.PI }, reach: .5, fold: .6 },
      bollard: { x: at(1497, 949), y: up(806, 949), z: Z(949), stand: { x: at(1415, 890), z: Z(890), face: 0 }, reach: .62, fold: .45 },
    },
  },
  things: [
    over('quay-leg-left', [225, 500, 450, 920], 911),
    over('quay-leg-right', [1560, 500, 1765, 920], 911),
    over('quay-bollard', [1230, 795, 1585, 1010], 949),
    over('quay-crate', [335, 750, 515, 965], 956),
  ],
  zones: [
    ['water', X(690), .5],
    ['belt', X(1000), 2.2],
    ['bollard', X(1497), .5],
  ],
  spots: {
    'crane-ladder': spot(226, [312, 640], { face: -.3 }),
    flask: spot(455, [437, 800], { face: 1.9 }),
    belt: spot(1000, [1000, 830], { face: .2 }),
    'long-rope': spot(1355, [1375, 935], { face: 1.4 }),
    watch: spot(1345, [1000, 640], { face: Math.PI }), /* from where the rope left her, on Noor's right: she needn't walk through her */
    'empty-belt': spot(1180, [1180, 830], { face: Math.PI - .3 }),
    bollard: spot(1490, [1497, 830], { face: 1.2 }),
    'score-board': spot(1560, [1660, 640], { face: 0 }),
    'quay-end': spot(1800, [1880, 600], { face: 0 }),
  },
}));

// The cab. The seat's middle is on row 866; the glass begins at 915 there and at 912 where she walks
export const craneCab = make('crane-cab', { k: 283, f: 790, horizon: 442, see: [112, 1062], cols: [195, 1805], rows: [806, 818], ends: [958, 1545], ref: 812 }, ({ X, Y, Z, at, up, spot, over, walk }) => ({
  floorOf: 'boards',
  indoors: true,
  start: { x: X(1545), z: walk, heading: Math.PI }, /* a step nearer the hatch she has come up through: at 1500 the binoculars' strap and hook stood just behind her head */
  way: [X(1078), 1.2, walk],
  look: { ink: '#21262e', light: '#dfd5c0', much: .55 },
  shade: .34,
  // the six panes, and where the box hangs under them when it is still
  panes: [[[446, 799], [588, 799], [540, 848], [386, 848]], [[602, 799], [750, 799], [722, 849], [560, 849]], [[764, 799], [902, 800], [893, 849], [738, 849]], [[374, 858], [532, 859], [470, 931], [286, 931]], [[550, 859], [716, 859], [674, 931], [486, 931]], [[735, 859], [889, 859], [872, 931], [694, 931]]],
  load: [640, 884],
  at: {
    noor: { x: at(1078, 866), z: Z(866), y: up(722, 866), face: Math.PI },
  },
  things: [
    { id: 'binoculars', pieces: ['cab-binoculars-hung', 'cab-binoculars-wall'], origin: [(79 - 1420) / 283, -380 / 283], box: [X(1420), Y(380), X(1556), Y(645)], art(g, p, s) { piece(g, s.gone ? 'cab-binoculars-wall' : 'cab-binoculars-hung', ...p(0, 790 / 283, 0), p(1, 0, 0)[0] - p(0, 0, 0)[0]); return true; }, draw() {} }, /* always over the painted pair, which is twice too large: the same pair at its true size, and while she has it the bare wall and the hook. chapter3-binoculars.js */
    { id: 'envelopes', pieces: ['cab-envelopes'], origin: [(79 - 1322) / 283, -432 / 283], box: [X(1322), Y(432), X(1440), Y(544)], art(g, p) { piece(g, 'cab-envelopes', ...p(0, 790 / 283, 0), p(1, 0, 0)[0] - p(0, 0, 0)[0]); return true; }, draw() {} }, /* always over the painted bundle, which is nearly twice too large: the same envelopes, 17 cm long, as the one Noor hands over is */
    over('cab-seat', [895, 450, 1250, 900], 850), /* in front of whoever stands behind it, and behind whoever sits in it */
    over('cab-seat-arm', [1010, 655, 1210, 830], 880),
  ],
  zones: [
    ['glass-floor', X(965), .25],
    ['levers', X(1080), .2],
    ['radio', X(1290), .2],
  ],
  spots: {
    'egg-cup': spot(965, [522, 545], { face: Math.PI }),
    'cab-sill': spot(965, [900, 578], { face: -2.2 }),
    'seat-cushion': spot(1110, [1060, 720], { face: 1.4 }),
    'noor-envelope': spot(1238, [1378, 469], { face: -.5 }),
    binoculars: spot(1395, [1484, 478], { face: -.6, hook: 1 }),
    'cab-hatch': spot(1535, [1500, 870], { face: 1.4 }),
  },
}));

export const SETS3 = { 'crane-quay': craneQuay, 'crane-cab': craneCab };

// ---- close-up cards, 340 by 190 logical ----
const pic = (g, id) => { if (ok(id)) { g.imageSmoothingQuality = 'high'; g.drawImage(ART[id].img, 0, 0, 340, 190); } };
const ink = { color: '#2b231d', font: 'La Belle Aurore', tilt: -.12, align: 'center' }; /* the envelope lies at that slant */
export const CARDS3 = {
  'egg-cup'(g) { pic(g, 'egg-cup-a'); }, /* one side only, like the binoculars */
  'noor-envelope'(g, b) {
    pic(g, b ? 'noor-envelope-b' : 'noor-envelope-a');
    if (!b) letter(g, 'Piet Sorley', 168, 122, 27, ink);
  },
  binoculars(g) { pic(g, 'binoculars-a'); },
};

// ---- eleven o'clock on the quay: the lamp is out. at: a pixel of the picture to the canvas, u: the size of one ----
function dark(g, at, u) {
  const flat = (c, x0, y0, x1, y1) => { const [x, y] = at(x0, y0); g.fillStyle = c; g.fillRect(x, y, (x1 - x0) * u, (y1 - y0) * u); };
  const soft = (q, r, rx, ry, c) => { /* what the lamp lit, taken back: strongest in the middle */
    const [x, y] = at(q, r), G = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    G.addColorStop(0, c); G.addColorStop(.45, c); G.addColorStop(1, '#ffffff');
    g.save(); g.translate(x, y); g.scale(rx * u, ry * u); g.fillStyle = G; g.beginPath(); g.arc(0, 0, 1, 0, Math.PI * 2); g.fill(); g.restore();
  };
  g.save();
  g.globalCompositeOperation = 'multiply';
  flat('#6a7590', 60, 60, 1940, 1065);
  soft(1000, 880, 760, 210, '#7c86a6'); /* the pool on the ground */
  soft(1000, 400, 330, 330, '#8c93a8'); /* the beam in the air */
  soft(1000, 280, 200, 60, '#5d6272'); /* and on the girder behind it */
  g.restore();
}

// ---- the container ship, a picture of the developer's (art/chapter3/ship.webp), made dark for the night ----
// Everything here is in the picture's own pixels: 1817 by 448, bow to the left, the water at its lower edge
const SHIP = { w: 1817, h: 448, deck: [[505, 178], [1171, 178]], stern: [1676, 296], windows: [[1554, 127, 12, 11], [1512, 197, 8, 10], [1576, 197, 7, 10], [1589, 197, 7, 10], [1592, 230, 7, 10], [1524, 264, 6, 8]] };
let night = null;
function shipAtNight() {
  if (night || !ok('ship')) return night; const { w, h } = SHIP, c = canvas(w, h), g = c.getContext('2d'), over = (how, colour) => { g.globalCompositeOperation = how; g.fillStyle = colour; g.fillRect(0, 0, w, h); }, img = ART.ship.img;
  g.drawImage(img, 0, 0, w, h); over('multiply', 'rgb(87,102,133)'); g.globalCompositeOperation = 'destination-in'; g.drawImage(img, 0, 0, w, h); /* the multiplying has filled the paper round it */
  const haze = g.createLinearGradient(0, 0, 0, h); haze.addColorStop(0, 'rgba(48,58,70,.2)'); haze.addColorStop(1, 'rgba(40,50,62,.38)'); over('source-atop', haze);
  g.globalCompositeOperation = 'source-over'; for (const [x, y, a, b] of SHIP.windows) { g.fillStyle = '#f0c878'; g.fillRect(x - 1, y - 1, a + 2, b + 2); }
  const half = canvas(w / 2, h / 2), q = half.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(c, 0, 0, w / 2, h / 2); return night = half; /* it is never drawn larger than this, and small lines stay whole */
}
function drawShip(g, x, y, wide, t) { // x, y: the middle of it on the water
  const c = shipAtNight(); if (!c) return; const u = wide / SHIP.w, x0 = x - wide / 2, y0 = y - SHIP.h * u, at = (a, b) => [x0 + a * u, y0 + b * u]; g.imageSmoothingQuality = 'high';
  const n = 15, deep = SHIP.h * u * .62; for (let i = 0; i < n; i++) { /* on the water: upside down, pressed flat, and in strips that the water moves apart */
    const v = i / n, src = c.height * (1 - (i + 1) / n), sway = Math.sin(t * 1.1 + i * 1.9) * (1 + v * 5) * wide / 460; g.globalAlpha = .34 * (1 - v) * (i % 3 === 2 ? .45 : 1); g.save(); g.translate(x0 + sway, y + v * deep + deep / n); g.scale(1, -1); g.drawImage(c, 0, src, c.width, c.height / n, 0, 0, wide, deep / n * .8); g.restore(); }
  g.globalAlpha = 1; g.drawImage(c, x0, y0, wide, SHIP.h * u);
  g.globalCompositeOperation = 'lighter'; const glow = (a, b, r, k) => { const [X, Y] = at(a, b), R = r * u, G = g.createRadialGradient(X, Y, 0, X, Y, R); G.addColorStop(0, `rgba(255,214,140,${k})`); G.addColorStop(.18, `rgba(240,186,104,${k * .42})`); G.addColorStop(1, 'rgba(220,160,80,0)'); g.fillStyle = G; g.fillRect(X - R, Y - R, 2 * R, 2 * R); };
  for (const [a, b] of SHIP.deck) glow(a, b, 120, .8); glow(...SHIP.stern, 60, .5); for (const [a, b, c, d] of SHIP.windows) glow(a + c / 2, b + d / 2, 34, .34);
  for (const [a, k] of [[SHIP.deck[0][0], .26], [SHIP.deck[1][0], .26], [1560, .2]]) for (let i = 0; i < 6; i++) { const w = (46 - i * 4) * u, X = at(a, 0)[0] + Math.sin(t * 1.3 + i * 2.1 + a) * (2 + i) * 6 * u; g.fillStyle = `rgba(232,190,112,${k * (1 - i / 7)})`; g.fillRect(X - w / 2, y + (22 + i * 34) * u, w, 9 * u); } /* the lamps in it */
  g.globalCompositeOperation = 'source-over';
}

// ---- dynamic quay pieces: ship, rain outside legs, far window and lamp out ----
export function drawQuaySky(w, g, V) {
  const S = w.set, X = w.shown || {}, t = w.t, [PX, PY] = S.pixel, P = (q, r) => [V.x(PX(q)), V.y(PY(r), 0)], k = V.S / S.k;
  // The container ship on the river, seen between the legs (first visit only). When its horn has gone it comes in from the right
  if (!X.visit2) {
    const near = X.shipNear ? smooth(0, 14, t - (X.shipAt || 0)) : 0;
    g.save(); g.beginPath(); for (const R of S.river) R.forEach((c, i) => g[i ? 'lineTo' : 'moveTo'](...P(...c))); g.clip();
    drawShip(g, ...P(1250 - near * 215, 618 + near * 20), (330 + near * 130) * k, t); g.restore();
  }
  // Fine rain, outside the two front legs only: under the crane it is dry
  if (S.rain) {
    g.save();
    g.strokeStyle = 'rgba(180,196,216,.24)';
    g.lineWidth = 1.2;
    S.rain.forEach(([a, b], s) => {
      for (let i = 0; i < 11; i++) {
        const q = a + (i + .5) / 11 * (b - a), phase = (t * 1.5 + i * .37 + s * .19) % 1, r = 124 + phase * (((i * 53) % 11) / 11 * 190 + 690 - 124);
        const [x, y] = P(q, r);
        g.beginPath(); g.moveTo(x, y); g.lineTo(x - 9 * k, y + 44 * k); g.stroke();
      }
    });
    g.restore();
  }
  if (X.lightsOut || X.farDark) { /* farDark: it has gone off in the binoculars, a minute before the lamp (chapter3-farbank.js) */
    // The far window and its light on the water are covered with the picture's own wall and its own water from just beside them
    const A = ART[S.id + '-ground'];
    if (A?.ready) {
      const n = A.img.width / S.wide, lay = (q, r, wd, h, from) => { const [x, y] = P(q, r); for (let i = 0; i < 6; i++) { g.globalAlpha = i < 5 ? .3 : 1; g.drawImage(A.img, (from + i) * n, (r + i) * n, (wd - i * 2) * n, (h - i * 2) * n, x + i * k, y + i * k, (wd - i * 2) * k, (h - i * 2) * k); } g.globalAlpha = 1; }; /* no hard edge */
      lay(726, 499, 40, 40, 684);
      lay(708, 560, 62, 116, 645);
    }
  }
  if (X.lightsOut) {
    // The lamp: no light in the shade
    const [x, y] = P(1000, 271.5);
    g.fillStyle = '#4a4640'; g.beginPath(); g.ellipse(x, y, 47 * k, 9.5 * k, 0, 0, Math.PI * 2); g.fill();
    const [bx, by] = P(1000, 263);
    g.fillStyle = '#6d6a63'; g.beginPath(); g.arc(bx, by, 14 * k, 0, Math.PI); g.fill();
    g.save(); g.beginPath(); g.rect(...P(S.wide * .04, 60), 1840 * k, 1005 * k); g.clip(); dark(g, P, k); g.restore();
  }
}

// ---- the red box that hangs far down under the cab's glass floor: seen from above, through the panes only ----
export function drawCabBox(w, g, V) {
  const S = w.set; if (!S.panes) return;
  const [PX, PY] = S.pixel, P = (q, r) => [V.x(PX(q)), V.y(PY(r), 0)], k = V.S / S.k, [q0, r0] = S.load;
  const sw = w.cabSwing ? Math.sin(w.cabSwing.t * 2.1) * 78 * Math.exp(-w.cabSwing.t / 5.5) : Math.sin(w.t * .7) * 7;
  const q = q0 + sw, r = r0 - Math.abs(sw) * .05, tilt = sw * .05;
  const top = [[-62, -24 - tilt], [70, -24 + tilt], [56, 18 + tilt], [-84, 18 - tilt]].map(([a, b]) => [q + a, r + b]);
  g.save();
  g.beginPath();
  for (const R of S.panes) { R.forEach((c, i) => g[i ? 'lineTo' : 'moveTo'](...P(...c))); g.closePath(); }
  g.clip();
  const side = [top[3], top[2], [top[2][0] - 4, top[2][1] + 17], [top[3][0] + 2, top[3][1] + 17]], end = [top[2], top[1], [top[1][0] - 5, top[1][1] + 14], [top[2][0] - 4, top[2][1] + 17]];
  const face = (R, c) => { const pts = R.map(c2 => P(...c2)); shape(g, pts, c, { straight: true }); line(g, [...pts, pts[0]], { w: 1.4, color: '#241513', straight: true, seed: 12 }); };
  face(side, '#55221f'); face(end, '#451a18'); face(top, '#7d3a31'); /* far down in the dark and the rain: it was the brightest red in the cab, flat under Noor's boots */
  for (let i = 1; i < 8; i++) { const t = i / 8, a = [top[0][0] + (top[1][0] - top[0][0]) * t, top[0][1] + (top[1][1] - top[0][1]) * t], b = [top[3][0] + (top[2][0] - top[3][0]) * t, top[3][1] + (top[2][1] - top[3][1]) * t]; line(g, [P(...a), P(...b)], { w: .8, color: 'rgba(60,18,14,.55)', straight: true, seed: 20 + i }); }
  // Four ropes, from its corners up to the arm of the crane, which is over our heads
  for (const c of top) line(g, [P(...c), P(q0 + 20 + (c[0] - q) * .25, 700)], { w: 1.2, color: '#a9b1b8', straight: true, seed: 11 });
  // It is under the glass: the glass's own colour goes over it
  g.fillStyle = 'rgba(30,48,62,.34)'; g.fillRect(...P(280, 795), 630 * k, 140 * k); /* the night between it and the glass */
  g.fillStyle = 'rgba(126,160,160,.22)';
  g.fillRect(...P(280, 795), 630 * k, 140 * k);
  g.restore();
}

// ---- the thick pale rope between two places (x, y, z). It hangs as low as its length lets it, and what is too much for that lies on the ground in a loose curve ----
export function drawRope(w, g, A, B, len) {
  const d = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]), sag = Math.sqrt(Math.max(0, len * len - d * d)) * .4, N = 26, pts = [], low = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, y = A[1] + (B[1] - A[1]) * t - 4 * t * (1 - t) * sag, over = Math.max(0, .03 - y), wave = Math.min(.2, over * .45) * Math.sin(t * 15 + 1) * Math.min(1, t * 5, (1 - t) * 5), z = A[2] + (B[2] - A[2]) * t + wave, V = w.at(z), x = V.x(A[0] + (B[0] - A[0]) * t);
    pts.push([x, V.y(Math.max(.03, y), z)]); low.push([x, V.y(0, z) + 2, Math.max(.03, y)]);
  }
  g.save(); g.lineCap = g.lineJoin = 'round'; /* its shadow, darkest where it touches */
  for (let i = 0; i < N; i++) { const h = (low[i][2] + low[i + 1][2]) / 2; g.strokeStyle = `rgba(12,12,16,${(.34 - Math.min(.22, h * .3)).toFixed(2)})`; g.lineWidth = 5 + Math.min(4, h * 5); g.beginPath(); g.moveTo(low[i][0], low[i][1]); g.lineTo(low[i + 1][0], low[i + 1][1]); g.stroke(); }
  g.restore();
  const taut = d >= len * .98, c = w.shown?.lightsOut ? ['#14161c', '#6d6f78'] : ['#2b231d', taut ? '#e6d8b5' : '#d8caa5'];
  line(g, pts, { w: taut ? 5.2 : 6, color: c[0], seed: 92 }); line(g, pts, { w: taut ? 3.2 : 3.8, color: c[1], seed: 93 });
}

// the turns of it round somebody's waist. turns: how many, in parts of one as well
export function drawTurns(w, g, b, turns) {
  const p = b.joint('pelvis'), V = w.at(p[2]), x = V.x(p[0]), y = V.y(p[1] + .07, p[2]), rx = V.S * .155, ry = V.S * .035;
  for (let i = 0; i < Math.ceil(turns); i++) {
    const part = Math.min(1, turns - i), n = 12, pts = []; if (part < .06) break;
    for (let j = 0; j <= n; j++) { const a = Math.PI * (1 - part * j / n); pts.push([x + Math.cos(a) * rx, y - i * V.S * .034 + Math.sin(a) * ry]); }
    line(g, pts, { w: 6, color: '#2b231d', seed: 80 + i, bow: 0 }); line(g, pts, { w: 3.8, color: '#e6d8b5', seed: 84 + i, bow: 0 });
  }
}

// ---- two of her fingers dance it on the cab's window sill (act: fingers-fall). t: seconds. Gives where the hand is and how the two fingers stand, for arms3() ----
export const SILL = { x: (872 - 79) / 283, y: .80, z: .02, len: 7.4 };
export function sillFingers(t) {
  const c = t % 3.7, e = (a, b) => smooth(a, b, c), down = e(1.35, 1.75) - e(2.75, 3.35), lean = e(.2, .6) - e(.75, .95), spin = e(.9, 1.5) - e(3.2, 3.7), leg = e(1.8, 2.1) - e(2.35, 2.7), step = Math.max(0, Math.sin(t * 9)) * (1 - smooth(.1, .5, c) + smooth(3.3, 3.5, c));
  return { at: [SILL.x - .10 * e(0, .8) + .1 * e(2.7, 3.7), SILL.y + .125 - down * .062, SILL.z], dir: [-.25 - lean * .75 + down * .9, -1 + down * .72, .15], palm: [-.5 + spin * .9, -.25 - down * .6, .8 - spin * .5], fing: [.05 + .45 * step + leg * -.35, .05 + .4 * (1 - step) * (step > 0 ? 1 : 0) + down * .2, .9, .92, 0, 0, .65, .05, 0] };
}
