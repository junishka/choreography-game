// Small drawings, all stand-ins for the made list. Each is a handful of strokes with a reason to be there.
import motion from './placeholder-motion.js';
import { stroke, loop, MADE } from './craft.js';

const q = new Int16Array(Uint8Array.from(atob(motion.data), c => c.charCodeAt(0)).buffer), J = Object.fromEntries(motion.joints.map((n, i) => [n, i])), N = motion.joints.length;
const p = (d, o = '') => `<path d="${d}" ${o}/>`;

// A body from the footage in nine strokes: the torso once, each limb once. f is a frame at 10 fps.
function body(f, x0, ground, k, flip = 1) {
  const cx = q[(f * N + J.pelvis) * 2], P = n => [x0 + (q[(f * N + J[n]) * 2] - cx) * k * flip, ground - q[(f * N + J[n]) * 2 + 1] * k];
  const mid = (a, b, t = .5) => [0, 1].map(i => P(a)[i] + (P(b)[i] - P(a)[i]) * t), out = [], line = (w, ...names) => out.push(p(stroke(names.map(n => Array.isArray(n) ? n : P(n)), w)));
  line(2, 'rHip', 'rKnee', 'rAnkle', 'rToe'); line(1.7, 'rShoulder', 'rElbow', 'rWrist', 'rHand');
  line(3.200, 'neck', 'chest', 'spine', 'pelvis'); line(2.200, 'lShoulder', mid('lShoulder', 'lHip', .5), 'lHip'); line(2.200, 'rShoulder', mid('rShoulder', 'rHip', .55), 'rHip');
  line(2.800, 'lHip', 'lKnee', 'lAnkle', 'lHeel', 'lToe'); line(2.500, 'lShoulder', 'lElbow', 'lWrist', 'lHand');
  const [hx, hy] = P('head'); out.push(p(stroke(loop(hx, hy, 105 * k, 130 * k, .06, .05), 2.300))); return { svg: out.join(''), P };
}
const pair = (x, y, s = 1) => [0, 15].map(d => p(stroke([[x + d * s, y - 3 * s], [x + (d + 7) * s, y - 8 * s], [x + (d + 12) * s, y - 2 * s], [x + (d + 5) * s, y], [x + d * s, y - 3 * s]], 1.900))).join('');
const floor = p(stroke([[8, 151], [90, 149.500], [212, 151]], 1.500));

// The same moment three ways: as made, the empty place, the new version. Same page, same floor, same size.
export function decisionDrawing(how, section) {
  const real = MADE.decisions?.[`${section}-${how}`]; if (real) return `<img src="${real}" alt="">`;
  let inner = '';
  if (how === 'restore') { const b = body(300, 96, 150, .098); inner = b.svg + pair(146, 150); }
  else if (how === 'leave') inner = pair(146, 150);
  else { const a = body(95, 74, 150, .078), b = body(112, 150, 150, .078, -1); inner = a.svg + b.svg + pair(101, 92, .8); }
  return `<svg viewBox="0 0 220 160" aria-hidden="true">${floor}${inner}</svg>`;
}

// The lamp: a stand, a head, and what it can light, in seven strokes.
export const lamp = () => MADE.lamp?.[0] ? `<img id="lamp" src="${MADE.lamp[0]}" alt="">` : `<svg id="lamp" viewBox="0 0 600 700" aria-hidden="true">
  <g fill="#d8c9a4">${[p(stroke([[232, 662], [233, 420], [231, 176]], 7)), p(stroke([[176, 676], [232, 655], [292, 678]], 7)), p(stroke([[206, 178], [230, 120], [292, 98]], 9)), p(stroke([[206, 180], [262, 190], [308, 146], [292, 96]], 8))].join('')}</g>
  <path fill="#e9dbb4" d="M224 171L262 178 298 146 287 112z"/><path fill="#5a4a30" d="M66 640L214 611 392 607 566 634 520 668 316 690 128 679z"/><path fill="#7a6540" d="M150 640L268 622 398 625 486 640 402 660 236 664z"/></svg>`;

// One hand holds the edge of something. The other marks: a movement, then that and one more, up to twenty-five
// and back. 625 pulses at 150 to the minute. Then it lets go, and stops.
export const PULSE = 400;
const FINGERS = [[0, 0, 0, 0], [9, 0, 0, 0], [0, 10, 0, 0], [9, 10, 0, 0], [0, 0, 11, 0], [0, 0, 11, 9], [9, 0, 0, 9], [-4, -5, -5, -3], [9, 10, 11, 9], [0, 10, 0, 9], [-4, 0, 11, 0], [9, 0, 11, 0], [0, -5, 0, 9]];
const TURN = [0, 0, 0, 3, 0, -4, 0, 9, -7, 0, 5, -3, 8];
export function hand(n) { // n: which movement of the string, 1..25; 0 at rest
  const real = MADE.idle?.[n < 0 ? 'open' : n]; if (real) return `<image href="${real}" width="180" height="90"/>`;
  const i = Math.max(0, n) % FINGERS.length, f = FINGERS[i], r = (n ? TURN[i] : 0) + (n > 13 ? 14 : 0);
  const right = [[0, 0, 26], [9, -2, 30], [18, 0, 28], [26, 5, 21]].map(([x, y, l], k) => p(stroke([[128 + x, 52 + y], [129 + x + f[k] * .3, 52 + y + l * .5], [128 + x + f[k] * .9, 52 + y + l - Math.abs(f[k]) * .8]], 2.300))).join('');
  const back = p(stroke([[120, 8], [122, 32], [128, 52]], 2.400)) + p(stroke([[158, 10], [158, 34], [155, 57]], 2.100)) + p(stroke([[122, 32], [113, 46], [115 + f[0] * .4, 60]], 2.300));
  const left = p(stroke([[36, 4], [36, 40], [33, 84]], 1.600, () => 1)) + p(stroke([[4, 20], [20, 26], [31, 32]], 2.400)) + p(stroke([[4, 48], [18, 50], [30, 50]], 2.100)) + [32, 38, 44, 50].map((y, k) => p(stroke([[28, y], [40, y - 1], [43 - k, y + 3], [34, y + 5]], 2.100))).join('');
  return `<g>${n < 0 ? p(stroke([[36, 4], [40, 40], [35, 84]], 1.600, () => 1)) : left}</g><g transform="rotate(${r} 138 10)">${right}${back}</g>`;
}
export function solo(n) { // pulse 0..624 -> place in its group
  const T = g => g * (g + 1) / 2, up = n < 325, m = up ? n : 624 - n; let g = 1; while (T(g) <= m) g++; const k = m - T(g - 1) + 1; return { group: g, place: up ? k : g + 1 - k };
}
// The one frame between two pages.
export const turning = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path fill="#b9ad90" d="M38 1L64 7 66 97 38 99z"/><path fill="#e2dac5" d="M38 1L61 9 62 94 38 99z"/><path fill="#463c2e" d="M61 9L61.500 9 62.500 94 62 94zM38 1h.3v98H38z"/></svg>';
