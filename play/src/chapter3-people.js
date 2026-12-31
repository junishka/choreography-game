// Who is in chapter three: Noor Haddix, 48, crane driver.
// Matched to play/art/portraits/noor.webp:
//   - brown weathered skin, strong dark brows, nearly black wiry hair pulled back in a big dark-grey grip with one grey streak
//   - faded orange canvas work jacket over a dark charcoal jumper and dark trousers
//   - heavy boots until "Boots off, then." and back on from lights-out; white safety hard hat sitting above her brow until "helmet-off".
// Putting her jacket on `shirt` (long sleeves, waist-length) with `coat: 0` keeps kicks and floor work completely clean on the painted figure.
import { PEOPLE } from '../../src/figure.js';
import { line, shape, INK } from './draw.js';
import { lightOn, dye } from './light.js';

const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const pal = (...a) => a.map(hex);

const noorBase = {
  ...PEOPLE.berit,
  girth: [1.10, 1.06],
  belly: 0,
  bun: 1,
  crop: 0,
  fringe: [1, 0, .012, .030],
  temple: 1.35,
  line: 1.04,
  wear: [.92, .96, 1.02],
  tunic: [0, -.05],
  open: null,
  hair: hex('#211d1c'),
  flesh: pal('#6e442c', '#b47c54', '#d8a77f'),
  cloth: pal('#1d2228', '#2e363f', '#4f5a65'),
  shirt: pal('#632a17', '#9e4724', '#c2693e'),
  over: pal('#562313', '#8f3e1e', '#b35e35'),
  face: {
    brow: [[.012, .022, .087], [.031, .0255, .080], [.052, .0185, .059]],
    browW: .92,
    arch: .70,
    lid: .60,
    iris: .0048,
    gaze: [0, -.0005],
    mouth: [[-.020, -.0495, .076], [-.002, -.0485, .082], [.020, -.0495, .076]],
    under: .48,
    frown: .18,
  },
  outfit: { coat: 0, apron: 0, shoes: 1 },
};

export const PEOPLE3 = {
  Noor: { scale: .94, person: noorBase },
  NoorBare: { scale: .94, person: { ...noorBase, outfit: { coat: 0, apron: 0, shoes: 0 } } },
};

export const PAINTED3 = ['Noor'];

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = a => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

function headFrame(b, pose) {
  const hd = b.joint('head', pose);
  const nk = b.joint('neck', pose);
  const ns = b.joint('nose', pose);
  const up = norm(sub(hd, nk));
  const rawFwd = sub(ns, hd);
  const fDot = dot(rawFwd, up);
  const fwd = norm([rawFwd[0] - up[0] * fDot, rawFwd[1] - up[1] * fDot, rawFwd[2] - up[2] * fDot]);
  const left = norm(cross(up, fwd));
  const sc = b.scale || 1;
  const at = (x, y, z) => [
    hd[0] + (left[0] * x + up[0] * y + fwd[0] * z) * sc,
    hd[1] + (left[1] * x + up[1] * y + fwd[1] * z) * sc,
    hd[2] + (left[2] * x + up[2] * y + fwd[2] * z) * sc,
  ];
  return { hd, nk, up, fwd, left, sc, at };
}

// Dark charcoal jumper neckband and open collar peeking inside Noor's rust-orange jacket, visible in profile and in clips
function drawJumperCollar(w, g, V, b, pose, F) {
  const ch = b.joint('chest', pose);
  const nk = F.nk;
  const ls = b.joint('lShoulder', pose);
  const rs = b.joint('rShoulder', pose);
  const cUp = norm(sub(nk, ch));
  const rawLeft = sub(ls, rs);
  const lDot = dot(rawLeft, cUp);
  const cLeft = norm([rawLeft[0] - cUp[0] * lDot, rawLeft[1] - cUp[1] * lDot, rawLeft[2] - cUp[2] * lDot]);
  const cFwd = norm(cross(cLeft, cUp));
  const sc = F.sc;
  const pt = (x, y, z) => w.seen_(V, b, [
    nk[0] + (cLeft[0] * x + cUp[0] * y + cFwd[0] * z) * sc,
    nk[1] + (cLeft[1] * x + cUp[1] * y + cFwd[1] * z) * sc,
    nk[2] + (cLeft[2] * x + cUp[2] * y + cFwd[2] * z) * sc,
  ]);
  const ang0 = Math.atan2(cFwd[2], cLeft[2]);
  const top = [], bot = [];
  for (let i = 0; i <= 6; i++) {
    const a = ang0 - Math.PI * .48 + (i / 6) * Math.PI * .96;
    const nx = Math.cos(a) * .054, nz = Math.sin(a) * .054 + .004;
    const dip = Math.max(0, Math.sin(a)) * .014;
    top.push(pt(nx, -.034, nz));
    bot.push(pt(nx, -.066 - dip, nz));
  }
  const band = [...top, ...bot.reverse()];
  g.save();
  shape(g, band, '#2f3236', { straight: true });
  line(g, top, { w: Math.max(1.0, .006 * V.S * sc), color: INK, straight: true, seed: 50 });
  if (cFwd[2] > .28 && cUp[1] > .45) {
    const vPatch = [
      pt(-.034, -.060, .048),
      pt(.034, -.060, .048),
      pt(.020, -.126, .064),
      pt(0, -.144, .068),
      pt(-.020, -.126, .064),
    ];
    shape(g, vPatch, '#33363a', { straight: true });
    line(g, [vPatch[0], vPatch[4], vPatch[3], vPatch[2], vPatch[1]], { w: Math.max(.9, .0055 * V.S * sc), color: '#241b16', straight: true, seed: 51 });
  }
  g.restore();
}

// Big plain dark-grey hair claw grip at the back of her head + one quiet grey streak (noor.webp)
function drawHairGrip(w, g, V, b, F, showStreak) {
  const s = V.S * F.sc;
  const P = (x, y, z) => w.seen_(V, b, F.at(x, y, z));
  // Draw claw grip whenever the back/side of the head is visible (not hidden directly behind the face)
  if (F.fwd[2] < .72) {
    const body = [
      P(-.022, .088, -.104),
      P(.022, .088, -.104),
      P(.028, .054, -.138),
      P(.018, .026, -.124),
      P(-.018, .026, -.124),
      P(-.028, .054, -.138),
    ];
    g.save();
    shape(g, body, '#5a5b58', { straight: true });
    // Subtle handle tab sticking slightly back from the grip
    const tab = [P(-.012, .070, -.134), P(.012, .070, -.134), P(.010, .046, -.154), P(-.010, .046, -.154)];
    shape(g, tab, '#747570', { straight: true });
    line(g, [...body, body[0]], { w: Math.max(1.0, .0065 * s), color: INK, straight: true, seed: 64 });
    // Two faint claw tooth lines
    line(g, [P(-.018, .074, -.112), P(-.020, .042, -.126)], { w: Math.max(.8, .005 * s), color: '#2c2b29', straight: true, seed: 65 });
    line(g, [P(.018, .074, -.112), P(.020, .042, -.126)], { w: Math.max(.8, .005 * s), color: '#2c2b29', straight: true, seed: 66 });
    g.restore();
  }
  // One grey streak sweeping back above her brow/temple when the hard hat is off
  if (showStreak && F.up[1] > -.4) {
    const side = F.left[2] >= 0 ? 1 : -1;
    const pts = [
      P(side * .026, .068, .056),
      P(side * .050, .086, .016),
      P(side * .048, .088, -.044),
      P(side * .022, .074, -.096),
    ];
    g.save();
    line(g, pts, { w: Math.max(1.2, .0075 * s), color: '#cfc9be', a: .60, seed: 67 });
    g.restore();
  }
}

// White safety hard hat seated cleanly ABOVE her brow (y >= +0.056 m above head centre), leaving her full face and eyes uncovered
export function drawHelmet(w, g, V, b, pose = b.pose) {
  const F = headFrame(b, pose), L = lightOn(w, { x: b.x, y: b.gy, z: b.z }), in_ = c => dye(L, c); /* it is as bright as she is */
  const s = V.S * F.sc;
  const P = (x, y, z) => w.seen_(V, b, F.at(x, y, z));

  // Project the hard hat in the screen plane along the head's true 3D up axis, with peak pointing along projected forward
  const cRim = P(0, .064, 0);
  const cTop = P(0, .162, 0);
  const cFwd = P(0, .064, .112);
  const cBack = P(0, .046, -.108);
  const up2x = cTop[0] - cRim[0], up2y = cTop[1] - cRim[1];
  const upLen = Math.hypot(up2x, up2y) || 1;
  const ux = up2x / upLen, uy = up2y / upLen;
  // Screen-right perpendicular to head up
  const rx = -uy, ry = ux;
  // Signed horizontal projection of nose/forward direction onto screen-right
  const fwdProj = (cFwd[0] - cRim[0]) * rx + (cFwd[1] - cRim[1]) * ry;
  const faceDir = Math.abs(fwdProj) > .012 * s ? Math.sign(fwdProj) : (Math.cos(b.heading) >= 0 ? 1 : -1);
  // How side-on vs front-on the head is (0 = dead front/back, 1 = full profile)
  const sideAmt = Math.min(1, Math.abs(fwdProj) / (.10 * s));

  const halfW = (.096 + .012 * sideAmt) * s;
  const domeH = (.096) * s;
  const rimTilt = .010 * s;
  const peakLen = (.036 + .026 * sideAmt) * s;

  const pt = (a, b2) => [cRim[0] + rx * a + ux * b2, cRim[1] + ry * a + uy * b2];

  // Outer dome shell sitting cleanly ABOVE her forehead/brow
  const backX = -faceDir * halfW;
  const frontX = faceDir * halfW;
  const shell = [
    pt(backX, -rimTilt),
    pt(backX * .96, domeH * .44),
    pt(backX * .64, domeH * .84),
    pt(0, domeH * 1.02),
    pt(frontX * .66, domeH * .86),
    pt(frontX * .94, domeH * .42),
    pt(frontX, .004 * s),
    pt(frontX * .2, .006 * s),
    pt(backX * .55, -.004 * s),
  ];

  // Subtle underside shade along the lower back edge of the shell
  const shade = [
    pt(backX, -rimTilt),
    pt(backX * .97, domeH * .20),
    pt(0, domeH * .16),
    pt(frontX * .96, .018 * s),
    pt(frontX, .004 * s),
    pt(0, .004 * s),
  ];

  // Front visor peak extending forward ONLY in front of her brow (never across her eyes)
  const visor = [
    pt(frontX * .52, .008 * s),
    pt(frontX + faceDir * peakLen, -.004 * s),
    pt(frontX + faceDir * (peakLen * .88), -.014 * s),
    pt(frontX * .48, -.002 * s),
  ];

  // Raised centre hard-hat crown rib
  const rib = [
    pt(backX * .52, domeH * .76),
    pt(0, domeH * 1.06),
    pt(frontX * .54, domeH * .82),
  ];

  const lw = Math.max(1.15, .0075 * s);
  g.save();
  // Main off-white shell
  g.fillStyle = in_('#ece7d9');
  g.beginPath();
  g.moveTo(...shell[0]);
  for (let i = 1; i < shell.length; i++) g.lineTo(...shell[i]);
  g.closePath();
  g.fill();

  // Soft lower shading band
  g.fillStyle = in_('#d4cdbc');
  g.beginPath();
  g.moveTo(...shade[0]);
  for (let i = 1; i < shade.length; i++) g.lineTo(...shade[i]);
  g.closePath();
  g.fill();

  // Front peak (only when turned noticeably in profile or 3/4, or subtly forward in front view)
  if (sideAmt > .15 || F.fwd[2] > .2) {
    g.fillStyle = in_('#e2dccb');
    g.beginPath();
    g.moveTo(...visor[0]);
    for (let i = 1; i < visor.length; i++) g.lineTo(...visor[i]);
    g.closePath();
    g.fill();
    line(g, [visor[0], visor[1], visor[2], visor[3]], { w: lw * .95, color: INK, straight: true, seed: 61 });
  }

  // Soft crown highlight
  line(g, [pt(backX * .38, domeH * .76), pt(0, domeH * .94), pt(frontX * .40, domeH * .78)], { w: Math.max(1.8, .016 * s), color: in_('#f7f4eb'), a: .75, seed: 62 });
  // Crown rib line
  line(g, rib, { w: Math.max(.9, .006 * s), color: in_('#a8a090'), straight: true, seed: 63 });
  // Crisp thin ink shell outline (NO thick dark band across her face)
  line(g, [...shell, shell[0]], { w: lw, color: INK, straight: true, seed: 60 });
  g.restore();
}

export function drawNoorDetails(w, g, V, b, pose, helmetOn) {
  const F = headFrame(b, pose);
  drawJumperCollar(w, g, V, b, pose, F);
  drawHairGrip(w, g, V, b, F, !helmetOn);
  if (helmetOn) drawHelmet(w, g, V, b, pose);
}
