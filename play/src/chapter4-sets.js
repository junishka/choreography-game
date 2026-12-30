// Chapter four stand-in set: piet-classroom, sized from design/chapter4/plan.md section 9 and pictures.md section 3.
// Flat shapes and ink lines, drawn directly onto the cached background layer; the plank on its brick is drawn live each frame.
//   Room width: 9.09 m (about 9 m across). Back wall meets the floor two thirds down the picture.
//   Reading rug: 5.0 m by 2.2 m, from 7 to 62 in 100 of the width (x 0.64 to 5.64 m, z 1.20 to 3.40 m).
//   Plank on a brick: at the left end of the rug (x 0.70 to 2.60 m, brick at x 1.65 m, z 2.25 m).
//   Berit: sits folded at x 4.36 m (48 in 100), runs to 4.94 m (54 in 100), 0.70 m short of the paint cupboard door at x 5.64 m (62 in 100).
import { line, shape, box, rect, letter, clamp, smooth, INK, PENCIL } from './draw.js';

const W = 9.09;
const RUG = { x0: .64, x1: 5.64, z0: 1.20, z1: 3.40 };
const PLANK = { x: 1.65, z: 2.25, half: .95, lift: .30 };
const CUPBOARD = { x0: 5.64, x1: 6.48, z0: 1.22, z1: 2.48, h: 1.96 };
const DANCE = { x: 4.36, z: 2.30 };

const run = (g, p, pts, o) => line(g, pts.map(q => p(...q)), o);
const shut = q => [...q, q[0]];

function drawHandprint(g, cx, cy, s, color) {
  g.save();
  g.fillStyle = color;
  g.globalAlpha = .78;
  g.beginPath();
  g.ellipse(cx, cy, s * .42, s * .48, 0, 0, Math.PI * 2);
  g.fill();
  const fingers = [[-.44, -.26, -.52], [-.25, -.58, -.16], [0, -.66, 0], [.24, -.58, .15], [.42, -.38, .36]];
  for (const [fx, fy, rot] of fingers) {
    g.save();
    g.translate(cx + fx * s, cy + fy * s);
    g.rotate(rot);
    g.beginPath();
    g.ellipse(0, 0, s * .11, s * .30, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }
  g.restore();
}

export const pietClassroom = {
  id: 'piet-classroom',
  art: 'piet-classroom',
  paper: '#c2a27a',
  width: W,
  from: 0,
  tall: [3.40, 1.55],
  z: [1.30, 3.20],
  bounds: [.45, 8.55],
  ground: () => 0,
  wet: () => false,
  floorOf: 'boards',
  indoors: true,
  top: null,
  hang: [],
  things: [],
  zones: [
    ['small-chairs', 7.35, .45],
    ['paint-cupboard', 5.55, .45],
  ],
  start: { x: DANCE.x, z: DANCE.z, heading: 0 },
  way: [3.6, 1.1, 2.3],
  fade: .28,
  look: { ink: '#322a24', light: '#ece2cf', much: .52 },
  shade: .34,
  rug: RUG,
  plank: PLANK,
  cupboard: CUPBOARD,
  dance: DANCE,
  spots: {
    'coat-hook': { x: .55, z: 1.55, face: -1.8, look: [.35, .95, 0] },
    blackboard: { x: 2.35, z: 1.55, face: -1.5, look: [2.35, 1.55, 0] },
    'fast-clock': { x: 2.40, z: 1.55, face: -1.5, look: [2.40, 2.55, 0] },
    'see-saw': { x: 1.65, z: 2.25, face: Math.PI, look: [1.65, .25, 2.25] },
    'reading-rug': { x: DANCE.x, z: DANCE.z, face: 0, look: [4.36, .6, 2.3] },
    'paint-cupboard': { x: 5.30, z: 2.10, face: 0, look: [5.68, 1.15, 2.0] },
    'chalk-egg-cup': { x: 6.95, z: 1.70, face: -1.2, look: [7.05, .82, .70] },
    'exercise-books': { x: 7.35, z: 1.70, face: -1.4, look: [7.45, .82, .65] },
    'big-chair': { x: 7.75, z: 1.70, face: -1.5, look: [7.75, 1.15, .35] },
    'confiscated-jar': { x: 6.55, z: 1.50, face: -1.4, look: [6.55, 1.55, 0] },
    'classroom-door': { x: 8.40, z: 1.80, face: 0, look: [8.85, 1.20, .2] },
  },
  back(g, p) {
    // Back wall: warm dull plaster, quiet in the upper left for speech and the strip
    const wall = [p(0, 3.6, 0), p(W, 3.6, 0), p(W, 0, 0), p(0, 0, 0)];
    shape(g, wall, '#d6ccb8', { straight: true });
    // Lower painted wainscot along the back wall
    shape(g, [p(0, 1.02, 0), p(W, 1.02, 0), p(W, 0, 0), p(0, 0, 0)], '#c2b69d', { straight: true });
    run(g, p, [[0, 1.02, 0], [W, 1.02, 0]], { w: 1.5, color: '#6b5e4e', seed: 11, straight: true });

    // Wooden floorboards
    const fl = [p(0, 0, 0), p(W, 0, 0), p(W, 0, 5.6), p(0, 0, 5.6)];
    shape(g, fl, '#be9f74', { straight: true });
    run(g, p, [[0, 0, 0], [W, 0, 0]], { w: 2.0, seed: 12, straight: true });
    for (let i = 1; i <= 11; i++) {
      const z = i * .46;
      run(g, p, [[0, 0, z], [W, 0, z]], { w: 1, a: .26, color: '#6e5234', seed: 20 + i, straight: true });
    }

    // Row of child-height coat hooks on the far left wall, with one P
    run(g, p, [[.12, .94, 0], [1.18, .94, 0]], { w: 4, color: '#8f6b47', seed: 30, straight: true });
    for (let i = 0; i < 5; i++) {
      const hx = .24 + i * .21;
      const hp = p(hx, .92, 0);
      line(g, [[hp[0], hp[1]], [hp[0], hp[1] + 7]], { w: 2, color: '#3b332c', seed: 31 + i, straight: true });
      if (i === 2) letter(g, 'P', hp[0], hp[1] - 6, 13, { align: 'center', color: '#473c31', tilt: 0 });
    }

    // Wide blackboard on the left-middle back wall (wiped dark green-grey, with Piet's chalk feet 9 -> 11)
    const bb = [p(1.45, 2.22, 0), p(3.85, 2.22, 0), p(3.85, 1.04, 0), p(1.45, 1.04, 0)];
    shape(g, bb, '#334039', { straight: true });
    line(g, shut(bb), { w: 2.4, color: '#6e5238', seed: 40, straight: true });
    run(g, p, [[1.40, 1.02, .05], [3.90, 1.02, .05]], { w: 4, color: '#7a5c3f', seed: 41, straight: true });
    // Faint chalk drawing of two pairs of footprints and an arrow (9 -> 11)
    const c9 = p(2.22, 1.62, 0), c11 = p(3.04, 1.62, 0);
    g.save();
    g.strokeStyle = 'rgba(232,226,208,.55)';
    g.lineWidth = 1.6;
    g.setLineDash([4, 4]);
    for (const dx of [-10, 10]) { g.beginPath(); g.ellipse(c9[0] + dx, c9[1], 5, 12, 0, 0, Math.PI * 2); g.stroke(); }
    g.setLineDash([]);
    for (const dx of [-10, 10]) { g.beginPath(); g.ellipse(c11[0] + dx, c11[1], 5, 12, 0, 0, Math.PI * 2); g.stroke(); }
    g.beginPath(); g.moveTo(c9[0] + 20, c9[1] - 8); g.quadraticCurveTo((c9[0] + c11[0]) / 2, c9[1] - 28, c11[0] - 20, c11[1] - 8); g.stroke();
    g.restore();
    letter(g, '9', c9[0], c9[1] + 28, 17, { align: 'center', color: 'rgba(232,226,208,.7)', tilt: 0 });
    letter(g, '11', c11[0], c11[1] + 28, 17, { align: 'center', color: 'rgba(232,226,208,.7)', tilt: 0 });

    // Round wall clock above the blackboard (ten past four, no figures)
    const cl = p(2.65, 2.66, 0), cr = 24;
    g.save();
    g.fillStyle = '#efe9d8';
    g.strokeStyle = '#3b332c';
    g.lineWidth = 2.2;
    g.beginPath(); g.arc(cl[0], cl[1], cr, 0, Math.PI * 2); g.fill(); g.stroke();
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      g.beginPath();
      g.moveTo(cl[0] + Math.cos(a) * (cr - 5), cl[1] + Math.sin(a) * (cr - 5));
      g.lineTo(cl[0] + Math.cos(a) * (cr - 1.5), cl[1] + Math.sin(a) * (cr - 1.5));
      g.stroke();
    }
    g.lineWidth = 2.2;
    g.beginPath(); g.moveTo(cl[0], cl[1]); g.lineTo(cl[0] + 10, cl[1] + 7); g.stroke();
    g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(cl[0], cl[1]); g.lineTo(cl[0] + 14, cl[1] - 9); g.stroke();
    g.restore();

    // Ordinary wooden chair standing under the clock
    const ch = [p(2.45, .46, .22), p(2.86, .46, .22), p(2.86, .40, .22), p(2.45, .40, .22)];
    shape(g, ch, '#9e7a50', { straight: true });
    line(g, shut(ch), { w: 1.5, seed: 44, straight: true });
    run(g, p, [[2.48, .46, .22], [2.48, .92, .18], [2.83, .92, .18], [2.83, .46, .22]], { w: 1.6, seed: 45, straight: true });
    run(g, p, [[2.48, .40, .22], [2.48, 0, .22]], { w: 1.7, seed: 46, straight: true });
    run(g, p, [[2.83, .40, .22], [2.83, 0, .22]], { w: 1.7, seed: 47, straight: true });

    // Children's pattern squares on wall between blackboard and window
    const sq0 = [4.25, 1.92];
    for (let i = 0; i < 13; i++) {
      const x = sq0[0] + (i % 7) * .12, y = sq0[1] - Math.floor(i / 7) * .14;
      const q = [p(x, y, 0), p(x + .10, y, 0), p(x + .10, y - .10, 0), p(x, y - .10, 0)];
      const col = (i + 1) === 13 ? '#6b476b' : i % 3 === 0 ? '#a84738' : i % 4 === 0 ? '#3f5f82' : '#e6dcc4';
      shape(g, q, col, { straight: true });
      line(g, shut(q), { w: .9, color: '#5c5244', seed: 50 + i, straight: true });
    }

    // Big window on right-middle: wet grey winter afternoon, dark river, distant harbour crane with yellow light
    const win = [p(6.40, 2.72, 0), p(8.22, 2.72, 0), p(8.22, 1.04, 0), p(6.40, 1.04, 0)];
    shape(g, win, '#87939c', { straight: true });
    shape(g, [p(6.40, 1.54, 0), p(8.22, 1.54, 0), p(8.22, 1.04, 0), p(6.40, 1.04, 0)], '#4b5864', { straight: true });
    shape(g, [p(6.40, 1.66, 0), p(8.22, 1.66, 0), p(8.22, 1.52, 0), p(6.40, 1.52, 0)], '#5d666e', { straight: true });
    // Distant crane across the river and its single small yellow light
    run(g, p, [[7.52, 1.56, 0], [7.54, 2.06, 0], [7.62, 1.56, 0]], { w: 1.8, color: '#3b4249', seed: 60, straight: true });
    run(g, p, [[7.34, 2.02, 0], [7.78, 2.10, 0]], { w: 1.6, color: '#3b4249', seed: 61, straight: true });
    const lt = p(7.57, 2.04, 0);
    g.save(); g.fillStyle = '#f2d374'; g.beginPath(); g.arc(lt[0], lt[1], 3.2, 0, Math.PI * 2); g.fill(); g.restore();
    // Window frame and mullions
    line(g, shut(win), { w: 2.5, color: '#4c4338', seed: 62, straight: true });
    run(g, p, [[7.31, 2.72, 0], [7.31, 1.04, 0]], { w: 2.0, color: '#4c4338', seed: 63, straight: true });
    run(g, p, [[6.40, 1.88, 0], [8.22, 1.88, 0]], { w: 2.0, color: '#4c4338', seed: 64, straight: true });

    // Teacher's desk in front of the window, with books, egg cup, and big armchair turned to the window
    const desk = [p(6.85, .74, .65), p(8.05, .74, .65), p(8.05, 0, .65), p(6.85, 0, .65)];
    shape(g, desk, '#8f6c47', { straight: true });
    line(g, shut(desk), { w: 1.8, seed: 70, straight: true });
    shape(g, [p(7.36, .88, .65), p(7.72, .88, .65), p(7.72, .74, .65), p(7.36, .74, .65)], '#68798a', { straight: true });
    const egg = p(7.02, .78, .72);
    g.save(); g.fillStyle = '#f2ead8'; g.strokeStyle = INK; g.lineWidth = 1.2; g.beginPath(); g.rect(egg[0] - 5, egg[1] - 7, 10, 11); g.fill(); g.stroke(); g.restore();
    // Big armchair turned with its back to the room
    const chair = [p(7.60, 1.02, .32), p(8.14, 1.02, .32), p(8.12, .12, .32), p(7.62, .12, .32)];
    shape(g, chair, '#6b4e34', { straight: true });
    line(g, shut(chair), { w: 1.8, seed: 72, straight: true });

    // Classroom door at far right
    const door = [p(8.48, 2.15, 0), p(8.98, 2.15, 0), p(8.98, 0, 0), p(8.48, 0, 0)];
    shape(g, door, '#a68c69', { straight: true });
    line(g, shut(door), { w: 2.0, seed: 75, straight: true });

    // Low table with two small upside-down chairs at the back (middle-right, well behind the rug)
    const tbl = [p(4.40, .54, .35), p(5.35, .54, .35), p(5.35, .48, .35), p(4.40, .48, .35)];
    shape(g, tbl, '#a68052', { straight: true });
    line(g, shut(tbl), { w: 1.4, seed: 76, straight: true });
    run(g, p, [[4.46, .48, .35], [4.46, 0, .35]], { w: 1.5, seed: 77, straight: true });
    run(g, p, [[5.29, .48, .35], [5.29, 0, .35]], { w: 1.5, seed: 78, straight: true });
    for (const cx of [4.66, 5.08]) {
      shape(g, [p(cx - .14, .72, .35), p(cx + .14, .72, .35), p(cx + .14, .55, .35), p(cx - .14, .55, .35)], '#b58d5c', { straight: true });
      run(g, p, [[cx - .11, .72, .35], [cx - .11, .92, .35]], { w: 1.4, seed: 80, straight: true });
      run(g, p, [[cx + .11, .72, .35], [cx + .11, .92, .35]], { w: 1.4, seed: 81, straight: true });
    }

    // Two warm hanging classroom lamps high up
    for (const lx of [2.9, 6.2]) {
      run(g, p, [[lx, 3.6, 0], [lx, 2.98, 0]], { w: 1.4, color: '#453b31', seed: 84, straight: true });
      const lp = p(lx, 2.92, 0);
      g.save();
      g.fillStyle = '#efe0a8';
      g.strokeStyle = '#4c4031';
      g.lineWidth = 1.6;
      g.beginPath(); g.arc(lp[0], lp[1], 14, 0, Math.PI * 2); g.fill(); g.stroke();
      g.restore();
    }

    // Big flat dull-blue reading rug in front: 5.0 m by 2.2 m (x 0.64..5.64, z 1.20..3.40), worn paler along the middle
    const rug = [p(RUG.x0, 0, RUG.z0), p(RUG.x1, 0, RUG.z0), p(RUG.x1, 0, RUG.z1), p(RUG.x0, 0, RUG.z1)];
    shape(g, rug, '#5a6d7e', { straight: true });
    const worn = [p(RUG.x0 + .35, 0, RUG.z0 + .32), p(RUG.x1 - .35, 0, RUG.z0 + .32), p(RUG.x1 - .35, 0, RUG.z1 - .32), p(RUG.x0 + .35, 0, RUG.z1 - .32)];
    shape(g, worn, '#6d8091', { straight: true, a: .65 });
    line(g, shut(rug), { w: 2.0, color: '#37424d', seed: 90, straight: true });

    // Paint cupboard at the right end of the rug (x 5.64..6.48 m, standing along z 1.22..2.48 m, 1.96 m tall)
    // Left face (x 5.64) is the door side Berit stops against with both hands on count 8
    const C = CUPBOARD;
    const frontFace = [p(C.x0, C.h, C.z1), p(C.x1, C.h, C.z1), p(C.x1, 0, C.z1), p(C.x0, 0, C.z1)];
    const leftSide = [p(C.x0, C.h, C.z0), p(C.x0, C.h, C.z1), p(C.x0, 0, C.z1), p(C.x0, 0, C.z0)];
    const topFace = [p(C.x0, C.h, C.z0), p(C.x1, C.h, C.z0), p(C.x1, C.h, C.z1), p(C.x0, C.h, C.z1)];
    shape(g, topFace, '#b79e79', { straight: true });
    shape(g, leftSide, '#a68c67', { straight: true });
    shape(g, frontFace, '#c6ae87', { straight: true });
    line(g, shut(topFace), { w: 1.6, color: '#473a2b', seed: 94, straight: true });
    line(g, shut(leftSide), { w: 2.0, color: '#3c3124', seed: 95, straight: true });
    line(g, shut(frontFace), { w: 2.0, color: '#3c3124', seed: 96, straight: true });
    // Two cupboard doors on the front face + brass handles
    const midX = (C.x0 + C.x1) / 2;
    run(g, p, [[midX, C.h - .05, C.z1], [midX, .05, C.z1]], { w: 1.5, color: '#544535', seed: 97, straight: true });
    for (const hx of [midX - .06, midX + .06]) {
      run(g, p, [[hx, 1.05, C.z1], [hx, .90, C.z1]], { w: 3.0, color: '#4d4134', seed: 98, straight: true });
    }
    // Coloured child handprints of two sizes on the cupboard doors and side edge
    const S = p(1, 0, 0)[0] - p(0, 0, 0)[0];
    const prints = [
      [C.x0 + .22, 1.48, C.z1, .062, '#a84232'],
      [C.x0 + .56, 1.40, C.z1, .056, '#39648a'],
      [C.x0 + .28, .88, C.z1, .042, '#c78c2e'],
      [C.x0 + .62, .78, C.z1, .045, '#4c7a49'],
      [C.x0 + .46, 1.18, C.z1, .040, '#8a4a6b'],
      [C.x0, 1.28, 1.85, .044, '#39648a'],
      [C.x0, .96, 2.05, .038, '#a84232'],
    ];
    for (const [hx, hy, hz, sz, col] of prints) {
      const pt = p(hx, hy, hz);
      drawHandprint(g, pt[0], pt[1], sz * S, col);
    }

    // Subtle ruled border along top/bottom frame of the classroom
    run(g, p, [[.02, 3.38, 0], [W - .02, 3.38, 0]], { w: 1.5, color: '#4a3d30', a: .4, seed: 99, straight: true });
  },
};

export const SETS4 = { 'piet-classroom': pietClassroom };

// Draw the seesaw plank on its brick at the left end of the rug.
// Bruno is heard and not painted: only the plank moves (tilt: +1 left end raised before the bang, -1 left end slammed flat on the rug).
// impact: 0..1 flash/dust puff right as the plank hits the floorboards.
export function drawPlank(w, g, V, { tilt = 1, impact = 0, wobble = 0 } = {}) {
  const P = w.set.plank;
  if (!P) return;
  const cx = P.x, z = P.z, half = P.half;
  const S = V.S;
  const pt = (x, y, dz = 0) => [V.x(x), V.y(y, z + dz)];

  // Soft shadow on the rug under the brick and plank
  g.save();
  g.fillStyle = 'rgba(22, 18, 15, .24)';
  g.beginPath();
  g.ellipse(V.x(cx), V.y(0, z) + 3, half * S * .94, .09 * S, 0, 0, Math.PI * 2);
  g.fill();
  g.restore();

  // Red clay brick under the middle of the plank
  const bw = .11, bh = .105;
  const brickFront = [pt(cx - bw, bh, .04), pt(cx + bw, bh, .04), pt(cx + bw, 0, .04), pt(cx - bw, 0, .04)];
  const brickTop = [pt(cx - bw, bh, -.04), pt(cx + bw, bh, -.04), pt(cx + bw, bh, .04), pt(cx - bw, bh, .04)];
  shape(g, brickTop, '#9c4b37', { straight: true });
  shape(g, brickFront, '#7f3a2a', { straight: true });
  line(g, shut(brickFront), { w: 1.5, color: '#381c16', seed: 120, straight: true });

  // Plank endpoints: pivots over the brick at (cx, bh).
  // tilt = +1: left end raised up (y = 2*bh = 0.21 + extra lift), right end resting on rug (y = 0.02).
  // tilt = -1: left end slammed flat onto rug (y = 0.015), right end lifted up!
  const k = clamp(tilt + wobble, -1, 1);
  const yL = Math.max(.018, bh + k * (bh + .09));
  const yR = Math.max(.018, bh - k * (bh + .09));
  const thick = .044;
  const xL = cx - half, xR = cx + half;

  const topFace = [pt(xL, yL + thick, -.08), pt(xR, yR + thick, -.08), pt(xR, yR + thick, .08), pt(xL, yL + thick, .08)];
  const sideFace = [pt(xL, yL + thick, .08), pt(xR, yR + thick, .08), pt(xR, yR, .08), pt(xL, yL, .08)];
  shape(g, topFace, '#cfb07d', { straight: true });
  shape(g, sideFace, '#a6824e', { straight: true });
  line(g, shut(topFace), { w: 1.7, color: '#3b2b1d', seed: 121, straight: true });
  line(g, shut(sideFace), { w: 1.8, color: '#3b2b1d', seed: 122, straight: true });
  // Wood grain stroke along the plank
  line(g, [pt(xL + .15, yL + thick * .5, .08), pt(xR - .15, yR + thick * .5, .08)], { w: 1.0, a: .42, color: '#5c4429', seed: 123, straight: true });

  // Crisp visual impact mark & tiny dust puff when the left end slams down on the rug
  if (impact > .01) {
    const [ix, iy] = pt(xL + .08, .02, .05);
    g.save();
    g.globalAlpha = impact * .85;
    // Soft pale dust ring on the rug
    g.fillStyle = '#e8dec5';
    g.beginPath();
    g.ellipse(ix, iy + 2, (1 - impact * .5) * .36 * S + .12 * S, .055 * S, 0, 0, Math.PI * 2);
    g.fill();
    // Three sharp hand-inked impact strokes radiating up-left from the slammed end
    g.strokeStyle = '#3b261b';
    g.lineWidth = 2.2;
    g.lineCap = 'round';
    const r0 = .12 * S, r1 = (.24 + (1 - impact) * .16) * S;
    for (const ang of [-2.45, -1.85, -1.25]) {
      g.beginPath();
      g.moveTo(ix + Math.cos(ang) * r0, iy + Math.sin(ang) * r0);
      g.lineTo(ix + Math.cos(ang) * r1, iy + Math.sin(ang) * r1);
      g.stroke();
    }
    g.restore();
  }
}

// Soft darkening over the classroom while she is folded inside her arms (section 6: "The screen goes darker while she is folded")
export function drawFoldShade(w, g, V, amount) {
  if (amount <= .005) return;
  const W0 = w.W, H0 = w.H;
  const [bx, by] = w.toScreen(V, V.x(w.b.x), V.y(.55, w.b.z));
  const rad = Math.max(W0, H0) * .72;
  const grad = g.createRadialGradient(bx, by, Math.min(W0, H0) * .14, bx, by, rad);
  grad.addColorStop(0, `rgba(22, 17, 14, ${(amount * .14).toFixed(3)})`);
  grad.addColorStop(.55, `rgba(22, 17, 14, ${(amount * .28).toFixed(3)})`);
  grad.addColorStop(1, `rgba(18, 14, 12, ${(amount * .46).toFixed(3)})`);
  g.save();
  g.fillStyle = grad;
  g.fillRect(0, 0, W0, H0);
  g.restore();
}
