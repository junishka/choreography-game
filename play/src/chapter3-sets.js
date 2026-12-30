// The two places of chapter three, each one picture walked along, as in rooms.js and chapter2-sets.js. Every place is given in pixels of its picture, 2000 by 1125.
//   crane-quay, crane-cab                         the two places: the developer's pictures (play/art/chapter3/*.jpg, as they were made)
//   quay-leg-left, quay-leg-right, quay-crate, quay-bollard, cab-seat, cab-seat-arm     what stands in front of somebody, cut out of those two by tools/pictures3.py and laid exactly over itself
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
import { letter, line, shape, clamp, smooth, INK } from './draw.js';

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
  for (const T of S.things) if (T.origin && ART[T.id]) Object.assign(ART[T.id], { px: S.k, x: T.origin[0], y: T.origin[1], shade: false });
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
    watch: { x: X(545), z: Z(836) }, /* where she stands to see Noor dance: clear of the way out, which goes as far as 640 */
    audience: { x: at(1190, 925), z: Z(925) }, /* between us and the belt, at the edge of the light */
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
    bollard: spot(1490, [1497, 830], { face: 1.2 }),
    'score-board': spot(1560, [1660, 640], { face: 0 }),
    'quay-end': spot(1800, [1880, 600], { face: 0 }),
  },
}));

// The cab. The seat's middle is on row 866; the glass begins at 915 there and at 912 where she walks
export const craneCab = make('crane-cab', { k: 283, f: 790, horizon: 442, see: [112, 1062], cols: [195, 1805], rows: [806, 818], ends: [958, 1545], ref: 812 }, ({ X, Y, Z, at, up, spot, over, walk }) => ({
  floorOf: 'boards',
  indoors: true,
  start: { x: X(1500), z: walk, heading: Math.PI },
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
    'noor-envelope': spot(1238, [1378, 485], { face: -.5 }),
    binoculars: spot(1395, [1482, 565], { face: -.6 }),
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

// ---- dynamic quay pieces: ship, rain outside legs, far window and lamp out ----
export function drawQuaySky(w, g, V) {
  const S = w.set, X = w.shown || {}, t = w.t, [PX, PY] = S.pixel, P = (q, r) => [V.x(PX(q)), V.y(PY(r), 0)], k = V.S / S.k;
  // A container ship on the river, seen between the legs (first visit only). When its horn has gone it comes in from the right
  if (!X.visit2) {
    const near = X.shipNear ? smooth(0, 14, t - (X.shipAt || 0)) : 0, q = 1240 - near * 190, u = (32 + near * 10) * k, [x, y] = P(q, 618 + near * 20);
    g.save();
    g.beginPath();
    for (const R of S.river) R.forEach((c, i) => g[i ? 'lineTo' : 'moveTo'](...P(...c)));
    g.clip();
    g.fillStyle = '#10151c';
    g.beginPath();
    g.moveTo(x - 3.6 * u, y); g.lineTo(x + 3.4 * u, y); g.lineTo(x + 3.9 * u, y - .65 * u); g.lineTo(x - 3.9 * u, y - .65 * u);
    g.closePath();
    g.fill();
    // Stacked containers on deck, nearly without colour in the dark
    const cols = ['#4a2a25', '#26333e', '#3a4236', '#4d4029'];
    for (let i = 0; i < 6; i++) {
      g.fillStyle = cols[i % cols.length];
      g.fillRect(x - 2.6 * u + i * .72 * u, y - 1.05 * u, .66 * u, .38 * u);
      if (i % 2 === 0) g.fillRect(x - 2.5 * u + i * .72 * u, y - 1.42 * u, .62 * u, .35 * u);
    }
    // Lit bridge
    g.fillStyle = '#1a2028';
    g.fillRect(x + 2.1 * u, y - 1.65 * u, .95 * u, 1.0 * u);
    g.fillStyle = '#e6cd8c';
    for (let i = 0; i < 4; i++) g.fillRect(x + 2.24 * u + i * .19 * u, y - 1.48 * u, .11 * u, .14 * u);
    for (let i = 0; i < 5; i++) {
      const lx = x - 2.4 * u + i * 1.15 * u;
      g.fillStyle = 'rgba(242,216,148,.75)';
      g.beginPath(); g.arc(lx, y - .48 * u, .045 * u, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(214,190,130,.22)';
      for (let j = 0; j < 4; j++) g.fillRect(lx - (.10 - j * .015) * u, y + (.12 + j * .2) * u, (.20 - j * .03) * u, .07 * u);
    }
    g.restore();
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
  if (X.lightsOut) {
    // The far window and its light on the water are covered with the picture's own wall and its own water from just beside them
    const A = ART[S.id + '-ground'];
    if (A?.ready) {
      const n = A.img.width / S.wide, lay = (q, r, wd, h, from) => { const [x, y] = P(q, r); for (let i = 0; i < 6; i++) { g.globalAlpha = i < 5 ? .3 : 1; g.drawImage(A.img, (from + i) * n, (r + i) * n, (wd - i * 2) * n, (h - i * 2) * n, x + i * k, y + i * k, (wd - i * 2) * k, (h - i * 2) * k); } g.globalAlpha = 1; }; /* no hard edge */
      lay(726, 499, 40, 40, 684);
      lay(708, 560, 62, 116, 645);
    }
    // The lamp: no light in the shade
    const [x, y] = P(1000, 271.5);
    g.fillStyle = '#4a4640'; g.beginPath(); g.ellipse(x, y, 47 * k, 9.5 * k, 0, 0, Math.PI * 2); g.fill();
    const [bx, by] = P(1000, 263);
    g.fillStyle = '#6d6a63'; g.beginPath(); g.arc(bx, by, 14 * k, 0, Math.PI); g.fill();
    g.save(); g.beginPath(); g.rect(...P(S.wide * .04, 60), 1840 * k, 1005 * k); g.clip(); dark(g, P, k); g.restore();
  }
}

// ---- Noor's white helmet, on the crate beside the flask once she has taken it off. It lies on top of the cut-out crate ----
export function helmetOnCrate(w, front, g) {
  const c = w.set.at?.crate;
  if (!c || !w.shown?.helmetOff) return;
  front.push([w.set.things.find(T => T.id === 'quay-crate').front + .01, () => {
    const A = w.at(c.z), x = A.x(c.x), y = A.y(c.y, c.z), u = A.S, out = w.shown.lightsOut;
    g.save();
    g.fillStyle = out ? '#6c7384' : '#ece8dc';
    g.strokeStyle = INK;
    g.lineWidth = 1.6;
    g.beginPath();
    g.arc(x, y - .03 * u, .115 * u, Math.PI, 0);
    g.closePath();
    g.fill();
    g.stroke();
    line(g, [[x - .145 * u, y - .025 * u], [x + .145 * u, y - .025 * u]], { w: 2.2, color: INK, straight: true, seed: 44 });
    g.restore();
  }]);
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
  face(side, '#7c2a22'); face(end, '#672019'); face(top, '#ab4133');
  for (let i = 1; i < 8; i++) { const t = i / 8, a = [top[0][0] + (top[1][0] - top[0][0]) * t, top[0][1] + (top[1][1] - top[0][1]) * t], b = [top[3][0] + (top[2][0] - top[3][0]) * t, top[3][1] + (top[2][1] - top[3][1]) * t]; line(g, [P(...a), P(...b)], { w: .8, color: 'rgba(60,18,14,.55)', straight: true, seed: 20 + i }); }
  // Four ropes, from its corners up to the arm of the crane, which is over our heads
  for (const c of top) line(g, [P(...c), P(q0 + 20 + (c[0] - q) * .25, 700)], { w: 1.2, color: '#a9b1b8', straight: true, seed: 11 });
  // It is under the glass: the glass's own colour goes over it
  g.fillStyle = 'rgba(126,160,160,.22)';
  g.fillRect(...P(280, 795), 630 * k, 140 * k);
  g.restore();
}

// ---- thick pale rope drawn as a hanging curve between two 3D points (x, y, z) ----
export function drawRope(w, g, A, B, len, slackOnFloor = false) {
  const va = w.at(A[2]), vb = w.at(B[2]);
  const [x0, y0] = [va.x(A[0]), va.y(A[1], A[2])];
  const [x1, y1] = [vb.x(B[0]), vb.y(B[1], B[2])];
  const d = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]);
  const slack = Math.max(0, len - d);
  const sag = slackOnFloor ? 1.0 : Math.min(1.15, Math.sqrt(Math.max(0, len * len - d * d)) * .48);
  const pts = [];
  const N = 14;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const wx = A[0] + (B[0] - A[0]) * t;
    const wz = A[2] + (B[2] - A[2]) * t;
    const floorY = 0.03;
    const linY = A[1] + (B[1] - A[1]) * t;
    const drop = Math.sin(t * Math.PI) * sag;
    const wy = slackOnFloor ? Math.max(floorY, linY - drop * 1.4) : Math.max(floorY, linY - drop);
    const Vt = w.at(wz);
    pts.push([Vt.x(wx), Vt.y(wy, wz)]);
  }
  const taut = d >= len * .98 && !slackOnFloor;
  // Soft shadow on concrete when slack is low
  if (slack > .15 || slackOnFloor) {
    g.save();
    g.strokeStyle = 'rgba(12,12,16,.26)'; g.lineWidth = 5; g.lineCap = g.lineJoin = 'round';
    g.beginPath();
    pts.forEach(([x], i) => { const wz = A[2] + (B[2] - A[2]) * i / N; g[i ? 'lineTo' : 'moveTo'](x, w.at(wz).y(0, wz) + 2); });
    g.stroke();
    g.restore();
  }
  line(g, pts, { w: taut ? 5.2 : 6.0, color: '#2b231d', seed: 92 });
  line(g, pts, { w: taut ? 3.2 : 3.8, color: taut ? '#e6d8b5' : '#cfc09b', seed: 93 });
  return { x0, y0, x1, y1, d, taut };
}

// ---- finger-walk vignette on the cab window sill (act: fingers-fall) ----
export function drawFingersFall(w, g) {
  const F = w.fingersFall; if (!F) return;
  const u = clamp(F.t / 7.5), a = smooth(0, .5, F.t) * (1 - smooth(6.8, 7.6, F.t));
  if (a <= .01) return;
  const W = 220, H = 136, V = w.view(), [PX, PY] = w.set.pixel, x0 = Math.max(12, V.x(PX(745)) - W / 2), y0 = V.y(PY(572), 0) - H; /* it stands on the sill, beside the egg cup */
  g.save();
  g.globalAlpha = a;
  // Torn parchment inset over the sill
  shape(g, [[x0, y0 + 2], [x0 + W, y0], [x0 + W - 2, y0 + H], [x0 + 2, y0 + H - 1]], '#e8dcb8', { straight: true });
  line(g, [[x0, y0 + 2], [x0 + W, y0], [x0 + W - 2, y0 + H], [x0 + 2, y0 + H - 1], [x0, y0 + 2]], { w: 1.4, color: INK, straight: true, seed: 31 });
  // Metal sill line
  const sy = y0 + H - 30;
  line(g, [[x0 + 18, sy], [x0 + W - 18, sy]], { w: 2.2, color: '#4c555f', straight: true, seed: 32 });
  // Two fingers acting out the two falls: lean -> spin -> down -> leg up -> over -> up (twice)
  const cyc = (F.t % 3.4) / 3.4;
  const bx = x0 + 62 + cyc * 126;
  let tilt = 0, down = 0, legUp = 0;
  if (cyc < .18) tilt = -.45;
  else if (cyc < .34) tilt = Math.sin((cyc - .18) / .16 * Math.PI * 2) * .35;
  else if (cyc < .62) { down = 1; tilt = .75; legUp = smooth(.38, .54, cyc); }
  else if (cyc < .80) { down = 1 - smooth(.62, .80, cyc); tilt = .3 * down; }
  const py = sy - 34 + down * 24;
  // Palm + wrist coming from upper right
  line(g, [[bx + 54, py - 32], [bx + 12, py - 10]], { w: 9, color: '#dcb89a', seed: 33 });
  line(g, [[bx + 54, py - 32], [bx + 12, py - 10]], { w: 1.5, color: INK, seed: 34 });
  // Index and middle fingers as two legs
  const f1 = [bx - Math.sin(tilt) * 28, sy - (down ? 3 : 0)];
  const f2 = [bx + 12 - Math.sin(tilt) * 24 + legUp * 20, sy - legUp * 36];
  for (const tip of [f1, f2]) {
    line(g, [[bx + 6, py - 8], tip], { w: 6, color: '#e2bfa2', seed: 35 });
    line(g, [[bx + 6, py - 8], tip], { w: 1.3, color: INK, seed: 36 });
  }
  letter(g, 'lean, spin, down, leg, up', x0 + W / 2, y0 + H - 10, 14, { align: 'center', color: '#5c4e3e', tilt: 0 });
  g.restore();
}
