// The two places of chapter three, sized from design/chapter3/pictures.md.
//   crane-quay  3000 by 1125 stand-in (18 m wide, 14 m clear under the crane legs, 6 m coal belt in the middle)
//   crane-cab   2000 by 1125 stand-in (glass floor at left, driver's seat facing left, egg cup, envelope, binoculars, hatch at right)
// Close-up cards: egg-cup (two sides), noor-envelope (two sides, addressed in script), binoculars (one side).
// Also draws the moving pieces that belong to these places: rain outside the crane legs, the passing ship, the hanging box under the cab glass, the pale rope, the lights that go out at eleven, and the finger-walk on the cab sill.
import { ART, ok, sheet } from './art.js';
import { letter, line, shape, clamp, smooth, INK } from './draw.js';

const make = (id, { k, f, wide = 2000, see = [111, 1013], rows, ends, deep = 1.32, ref, ...o }, more) => {
  const X = q => (q - 79) / k, Z = r => (r - f) / (k * .28), Y = r => (f - r) / k, walk = Z(ref);
  const spot = (q, [a, b], s = {}) => ({ x: X(q), z: walk, face: -1.5, look: [X(a), Y(b), .1], ...s });
  return {
    id, art: id, k, f, wide, paper: '#c2a27a', width: X(wide - 79), from: 0,
    tall: [(f - see[0]) / k, (see[1] - f) / k],
    box: [X(wide / 2), deep, Z(see[1]), walk],
    z: rows.map(Z), bounds: ends.map(X),
    ground: () => 0, wet: () => false, top: null, hang: [], things: [], zones: [], way: null,
    fade: .28, look: { ink: '#1d222a', light: '#e8dec6', much: .55 }, shade: .46,
    back(g, p) { sheet(g, id + '-ground', p, p(1, 0, 0)[0] - p(0, 0, 0)[0]); },
    ...o, ...more({ X, Z, Y, spot, walk }),
  };
};

export const fit3 = S => {
  const A = S?.wide && ART[S.id + '-ground'];
  if (A?.ready && A.x0 == null) Object.assign(A, { px: A.img.width / S.wide * S.k, x0: -79 / S.k, top: S.f / S.k });
};

// Crane quay: 3000 x 1125, k = 160 px/m (17.76 m inside frame), quay edge at row 780.
// Left crane leg at q=400 (x=2.0 m), right crane leg at q=2510 (x=15.2 m).
// Coal belt lies flat in the middle: x 5.8..11.8 m, z 1.7..3.4 m.
export const craneQuay = make('crane-quay', { k: 160, f: 780, wide: 3000, rows: [842, 945], ends: [190, 2780], deep: 1.3, ref: 900 }, ({ X, Y, Z, spot, walk }) => ({
  floorOf: 'stone',
  start: { x: X(2700), z: walk, heading: Math.PI },
  way: [X(1500), 1.3, walk],
  belt: { x0: X(1007), x1: X(1967), z0: Z(856), z1: Z(938), origin: { x: 10.1, z: 2.15 } },
  legs: [X(400), X(2510)],
  lampAt: [X(1495), Y(240)],
  farWindow: [X(1925), Y(502)],
  at: {
    noor: { x: X(1740), z: Z(892), face: 0 },
    ladder: { x: X(485), z: Z(860), face: -1.5 },
    crate: { x: X(580), y: Y(795), z: Z(855) },
    bollard: { x: X(2239), y: .42, z: Z(882) },
    rope: { x: X(2095), z: Z(892) },
    gate: X(2320),
    fromCab: { x: X(610), z: walk, face: 0 },
  },
  zones: [
    ['water', X(220), .6],
    ['belt', X(1487), 2.8],
    ['bollard', X(2239), .55],
  ],
  spots: {
    'crane-ladder': spot(510, [485, 620], { face: -1.8 }),
    belt: spot(1487, [1487, 895], { face: .2 }),
    'long-rope': spot(2095, [2095, 892], { face: .4 }),
    bollard: spot(2239, [2239, 845], { face: -.2 }),
    'score-board': spot(2430, [2510, 710], { face: -.4 }),
    'quay-end': spot(2720, [2860, 700], { face: 0 }),
  },
}));

// Crane cab: 2000 x 1125, k = 300 px/m (6.14 m inside frame), floor at row 870.
export const craneCab = make('crane-cab', { k: 300, f: 870, wide: 2000, rows: [915, 955], ends: [340, 1700], deep: 1.38, ref: 942 }, ({ X, Y, Z, spot, walk }) => ({
  floorOf: 'boards',
  indoors: true,
  start: { x: X(1590), z: walk, heading: Math.PI },
  way: [X(710), 1.2, walk],
  look: { ink: '#21262e', light: '#dfd5c0', much: .55 },
  shade: .34,
  glassBox: [X(300), X(660), Z(895), Z(965)],
  at: {
    noor: { x: X(695), z: Z(922), y: .46, face: Math.PI },
    sill: { x: X(934), y: Y(665), z: Z(915) },
    window: [X(1288), Y(495)],
  },
  zones: [
    ['glass-floor', X(454), .55],
    ['levers', X(605), .25],
    ['radio', X(1535), .3],
  ],
  spots: {
    'egg-cup': spot(454, [454, 620], { face: -1.6 }),
    'seat-cushion': spot(815, [710, 745], { face: Math.PI }),
    'cab-sill': spot(934, [934, 650], { face: -1.5 }),
    'noor-envelope': spot(1144, [1144, 520], { face: -1.5 }),
    flask: spot(1309, [1309, 620], { face: -1.5 }),
    binoculars: spot(1414, [1414, 540], { face: -1.5 }),
    'cab-hatch': spot(1640, [1640, 915], { face: .2 }),
  },
}));

export const SETS3 = { 'crane-quay': craneQuay, 'crane-cab': craneCab };

// ---- close-up cards, 340 by 190 logical ----
const pic = (g, id) => { if (ok(id)) { g.imageSmoothingQuality = 'high'; g.drawImage(ART[id].img, 0, 0, 340, 190); } };
const ink = { color: '#2b231d', font: 'La Belle Aurore', tilt: -.02, align: 'center' };
export const CARDS3 = {
  'egg-cup'(g, b) { pic(g, b ? 'egg-cup-b' : 'egg-cup-a'); },
  'noor-envelope'(g, b) {
    pic(g, b ? 'noor-envelope-b' : 'noor-envelope-a');
    if (!b) letter(g, 'Piet Sorley', 165, 106, 25, ink);
  },
  binoculars(g) { pic(g, 'binoculars-a'); },
};

// ---- dynamic quay pieces: ship, rain outside legs, warm lamp glow, far window, helmet on crate ----
export function drawQuaySky(w, g, V) {
  const S = w.set, X = w.shown || {}, t = w.t;
  // Distant lit container ship on the river (visit 1 only: before visit2)
  if (!X.visit2) {
    const sx = X.shipNear ? 10.6 - smooth(0, 12, t - (X.shipAt || 0)) * 2.2 : 12.2 + Math.sin(t * .12) * .3;
    const x = V.x(sx), y = V.y(.12, 0), u = V.S;
    g.save();
    g.fillStyle = '#1b232e';
    g.beginPath();
    g.moveTo(x - 3.6 * u, y);
    g.lineTo(x + 3.4 * u, y);
    g.lineTo(x + 3.9 * u, y - .65 * u);
    g.lineTo(x - 3.2 * u, y - .65 * u);
    g.closePath();
    g.fill();
    // Stacked containers on deck
    const cols = ['#7a3a2e', '#324b5c', '#5e6b4c', '#8a6b3e'];
    for (let i = 0; i < 6; i++) {
      g.fillStyle = cols[i % cols.length];
      g.fillRect(x - 2.6 * u + i * .72 * u, y - 1.05 * u, .66 * u, .38 * u);
      if (i % 2 === 0) g.fillRect(x - 2.5 * u + i * .72 * u, y - 1.42 * u, .62 * u, .35 * u);
    }
    // Lit bridge cabins
    g.fillStyle = '#242c36';
    g.fillRect(x + 2.1 * u, y - 1.65 * u, .95 * u, 1.0 * u);
    g.fillStyle = '#f2d894';
    for (let i = 0; i < 4; i++) g.fillRect(x + 2.24 * u + i * .19 * u, y - 1.48 * u, .11 * u, .14 * u);
    for (let i = 0; i < 5; i++) {
      g.fillStyle = 'rgba(242,216,148,.65)';
      g.beginPath();
      g.arc(x - 2.4 * u + i * 1.15 * u, y - .48 * u, .035 * u, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }
  // Single small yellow window lit across the river (goes out on act: lights-out)
  if (!X.lightsOut && S.farWindow) {
    const [wx, wy] = S.farWindow, x = V.x(wx), y = V.y(wy, 0), u = V.S;
    g.save();
    g.fillStyle = '#f4d67c';
    g.fillRect(x - .055 * u, y - .055 * u, .11 * u, .11 * u);
    const rg = g.createRadialGradient(x, y, .02 * u, x, y, .36 * u);
    rg.addColorStop(0, 'rgba(244,214,124,.35)');
    rg.addColorStop(1, 'rgba(244,214,124,0)');
    g.fillStyle = rg;
    g.beginPath();
    g.arc(x, y, .36 * u, 0, Math.PI * 2);
    g.fill();
    // Long faint reflection on black river
    g.fillStyle = 'rgba(244,214,124,.18)';
    g.fillRect(x - .03 * u, V.y(.15, 0) - .95 * u, .06 * u, .9 * u);
    g.restore();
  }
  // Fine rain falling outside the two crane legs (dry underneath)
  if (S.legs) {
    const [l0, l1] = S.legs, u = V.S, top = V.y(4.3, 0), bot = V.y(-.4, 3.8);
    g.save();
    g.strokeStyle = 'rgba(180,196,216,.24)';
    g.lineWidth = 1.2;
    for (let i = 0; i < 34; i++) {
      const left = i < 17, rx = left ? (i / 17) * l0 : l1 + ((i - 17) / 17) * (S.width - l1);
      const phase = (t * 2.2 + i * .37) % 1, y0 = top + phase * (bot - top);
      const x = V.x(rx);
      g.beginPath();
      g.moveTo(x, y0);
      g.lineTo(x - .08 * u, y0 + .34 * u);
      g.stroke();
    }
    g.restore();
  }
  // Warm lamp beam under the crane (goes out on act: lights-out, darkening the quay)
  if (S.lampAt) {
    const [lx, ly] = S.lampAt, x = V.x(lx), top = V.y(ly, 0), bot = V.y(0, 2.7), u = V.S;
    g.save();
    if (!X.lightsOut) {
      g.globalCompositeOperation = 'lighter';
      const gr = g.createLinearGradient(0, top, 0, bot);
      gr.addColorStop(0, 'rgba(255,220,145,.26)');
      gr.addColorStop(1, 'rgba(255,212,135,.04)');
      g.fillStyle = gr;
      g.beginPath();
      g.moveTo(x - .45 * u, top);
      g.lineTo(x + .45 * u, top);
      g.lineTo(x + 4.8 * u, bot);
      g.lineTo(x - 4.8 * u, bot);
      g.closePath();
      g.fill();
      g.fillStyle = '#fff0be';
      g.fillRect(x - .22 * u, top - .03 * u, .44 * u, .06 * u);
    } else {
      g.fillStyle = 'rgba(10,14,22,.46)';
      g.fillRect(V.x(-.2), -200, (S.width + .4) * u, w.H + 400);
    }
    g.restore();
  }
  // White helmet resting on the crate once Noor has taken it off
  if (X.helmetOff && S.at?.crate) {
    const c = S.at.crate, A = w.at(c.z), x = A.x(c.x - .18), y = A.y(c.y, c.z), u = A.S;
    g.save();
    g.fillStyle = '#ece8dc';
    g.strokeStyle = INK;
    g.lineWidth = 1.6;
    g.beginPath();
    g.arc(x, y - .03 * u, .115 * u, Math.PI, 0);
    g.closePath();
    g.fill();
    g.stroke();
    line(g, [[x - .145 * u, y - .025 * u], [x + .145 * u, y - .025 * u]], { w: 2.2, color: INK, straight: true, seed: 44 });
    g.restore();
  }
}

// ---- hanging red container box visible under the cab's glass floor ----
export function drawCabBox(w, g, V) {
  const S = w.set; if (!S.glassBox) return;
  const [x0, x1, z0, z1] = S.glassBox, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  const sw = w.cabSwing ? Math.sin(w.cabSwing.t * 2.1) * .28 * Math.exp(-w.cabSwing.t / 5.5) : Math.sin(w.t * .7) * .025;
  const p0 = V.x(cx + sw), py = V.y(0, cz), u = V.S;
  g.save();
  g.beginPath();
  g.rect(V.x(x0 - .15), V.y(0, z0 - .15), (x1 - x0 + .3) * u, (z1 - z0 + .3) * u * .28);
  g.clip();
  // Four hoist ropes going down from above the glass to the red box
  for (const [dx, dy] of [[-.22, -.03], [.22, -.03], [-.22, .05], [.22, .05]]) {
    line(g, [[V.x(cx) + dx * .6 * u, py - .28 * u], [p0 + dx * u, py + dy * u]], { w: 1.2, color: '#8f98a3', straight: true, seed: 11 });
  }
  const q = [[p0 - .26 * u, py - .04 * u], [p0 + .26 * u, py - .04 * u], [p0 + .24 * u, py + .08 * u], [p0 - .24 * u, py + .08 * u]];
  shape(g, q, '#a1382d', { straight: true });
  line(g, [...q, q[0]], { w: 1.6, color: '#2b1815', straight: true, seed: 12 });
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
    const sh = pts.map(([x], i) => {
      const t = i / N, wz = A[2] + (B[2] - A[2]) * t, Vt = w.at(wz);
      return [x, Vt.y(0, wz) + 2];
    });
    line(g, sh, { w: 4, color: 'rgba(20,16,14,.28)', seed: 91 });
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
  const W = 250, H = 136, x0 = w.W * .5 - W / 2, y0 = w.H * .44;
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
