// Chapter two out of doors, and the way in on Sunday.
//   vold-street          the street that Casimir's studio is in: play/art/chapter2/vold-street.jpg, the developer's picture, 1766 by 876. She gets off the tram on the right, and goes along to his door
//   weighhouse-lobby     chapter one's (rooms.js), with eight pairs of clogs in it that are drawn here
// The rest of the chapter is chapter2.js and does not know about these: neither place is in SETS2, so nobody is put in them.
//
// WHERE THE NUMBERS CAME FROM: read off the picture. The door's leaf is 198 pixels, 2.1 m, and stands on row 700, so 94 to the metre there. The wall's foot is row 710 and the kerb row 752; she walks on row 735, in front of the
//   doorstep (720) and the bicycle (718) and behind the street lamp (745), which is laid over her again. The near rail is row 838.
import { SETS } from './sets.js';
import { rooms } from './rooms.js';
import { ART } from './art.js';
import { line, shape, clamp, smooth, INK } from './draw.js';
import { street, lie, pixels, before, rainAt } from './walks.js';

export const voldStreet = street('vold-street', { k: 100, f: 710, horizon: 300, ref: 735, ends: [60, 1715], scale: .13 }, ({ X, Z, spot, walk }) => ({
  start: { x: X(1650), z: walk, heading: Math.PI }, way: [X(883), 1.2, .2], shade: .42, look: { ink: '#231f20', light: '#e0c9a2', much: .6 }, rail: 838, lamp: Z(745),
  air: { lamps: [{ x: X(1346), y: 3.4, z: Z(745), far: 2.6, hue: '#ffebc6', k: 1.2 }, { x: X(883), y: 2.4, z: 0, far: 1.2, hue: '#ffecc8', k: .35 }, { x: X(883), y: 5, z: 0, far: 2.8, hue: '#fff0d2', k: .5 }], dim: .54, rest: '#a4adc4', dark: '#14131a', side: .42, wet: .6 }, /* the street lamp, over the door, and his three windows */
  zones: [['street-door', X(883), .7]],
  spots: { bicycle: spot(1575, [1585, 640]), 'lit-window': spot(1160, [900, 220], { face: -2 }), 'brass-plate': spot(1012, [1003, 547]), 'street-door': spot(883, [883, 580]), bin: spot(410, [398, 640]) } }));
SETS['vold-street'] = rooms['vold-street'] = voldStreet;

export const fromStreet = alone => ({ 'vold-street': ['vold_street', 'blank', alone], lobby: ['weighhouse_lobby', 'tram-terminus', { ...alone, saw_shirt: true, letter: 'read', sure_herring: .7 }] });

// the street lamp, in outline
const LAMP = [[[1342, 432], [1354, 432], [1354, 611], [1359, 613], [1358, 620], [1357, 626], [1364, 643], [1363, 651], [1364, 717], [1370, 722], [1369, 742], [1349, 746], [1328, 742], [1329, 720], [1334, 716], [1334, 650], [1332, 643], [1339, 626], [1338, 613], [1342, 610]]];
// the panes of the three lit windows, and the man behind them
const PANES = [[626, 149, 649, 184], [652, 149, 676, 184], [679, 149, 704, 184], [626, 188, 649, 221], [652, 188, 676, 221], [679, 188, 704, 221], [626, 230, 649, 262], [652, 230, 676, 262], [679, 230, 704, 262], [626, 266, 649, 300], [652, 266, 676, 300], [679, 266, 704, 300],
  [770, 190, 826, 300], [834, 190, 931, 300], [940, 190, 996, 300],
  [1063, 149, 1086, 183], [1090, 149, 1114, 183], [1118, 149, 1141, 183], [1063, 188, 1086, 221], [1090, 188, 1114, 221], [1118, 188, 1141, 221], [1063, 230, 1086, 262], [1090, 230, 1114, 262], [1118, 230, 1141, 262], [1063, 266, 1086, 300], [1090, 266, 1114, 300], [1118, 266, 1141, 300]];
const ROUND = 19; // seconds: across, a stop at the wall, back, and a longer stop
function man(g, w, V) {
  const [P, u] = pixels(w, V), t = w.t % ROUND, go = 640 + 485 * (smooth(0, 6, t) - smooth(8, 14, t)), way = t < 7 ? 1 : t < 15 ? -1 : 1, side = way * clamp(Math.min(Math.abs(t - 7), Math.abs(t - 15)) * 2.4, .12, 1), pace = t < 6 || t > 8 && t < 14 ? Math.sin(t * 5.6) : 0, y = 214 + Math.abs(pace) * 1.4;
  g.save(); g.beginPath(); for (const [a, b, c, d] of PANES) { const [x, z] = P(a, b); g.rect(x, z, (c - a) * u, (d - b) * u); } g.clip();
  g.translate(...P(go, y)); g.scale(u * side, u); g.fillStyle = 'rgba(74,46,26,.62)'; g.beginPath(); /* he looks the way he goes, very upright, with his weight back. Rows are from the middle of his head */
  g.ellipse(0, 0, 8.2, 10.4, -.12, 0, Math.PI * 2); g.moveTo(7, -1); g.lineTo(10.6, 2.6); g.lineTo(7, 4); g.closePath();
  g.moveTo(-4.6, 7); g.lineTo(-5, 14); g.bezierCurveTo(-13, 17, -14, 26, -12, 40); g.bezierCurveTo(-10, 54, -9, 60, -11, 100); g.lineTo(9, 100); g.bezierCurveTo(10, 66, 8, 54, 10.5, 38); g.bezierCurveTo(12, 24, 9, 17, 3.6, 14); g.lineTo(3, 7); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(74,46,26,.62)'; g.lineCap = 'round'; g.lineWidth = 5.4; g.beginPath(); g.moveTo(-1, 22); g.lineTo(-3 + pace * 7, 46); g.lineTo(3 + pace * 13, 64); g.stroke(); g.restore();
}
// the tram that she got off. Its nose is to the left, and it stands with its last door before her until it goes
const TRAM = { len: 9.2, door: .865, still: 1.1 };
function tram(g, w, V) {
  const A = ART['tram-shut'], T = w.tramOff; if (!A?.ready || !T) return; const S = w.set, [P] = pixels(w, V), s = S.size((S.rail - S.f) / (S.k * .28)) * V.S, wide = TRAM.len * s, h = wide * A.img.height / A.img.width, [x, y] = P(S.start.x * S.k, S.rail), go = Math.max(0, T.t - TRAM.still), off = (.42 * go * go + .1 * go) * s; if (x - wide * TRAM.door - off < -wide - 40) { w.tramOff = null; return; }
  g.save(); g.fillStyle = 'rgba(16,16,20,.4)'; g.beginPath(); g.ellipse(x - wide * (TRAM.door - .5) - off, y + .01 * s, wide * .49, .1 * s, 0, 0, Math.PI * 2); g.fill(); g.imageSmoothingQuality = 'high'; g.drawImage(A.img, x - wide * TRAM.door - off, y - h, wide, h); g.restore();
}

// eight pairs of hospital clogs, in two rows along the wall by the radiator. The last pair is Oskar's
const CLOGS = [['#d8cfba'], ['#d8cfba'], ['#6f8f8c'], ['#d8cfba'], ['#c9b48f'], ['#3d4a5e'], ['#d8cfba'], ['#3b3833', 1.32]];
function clog(g, x, y, u, c, seed) {
  const p = [[-.13, -.085], [-.135, -.03], [-.12, 0], [.12, 0], [.142, -.022], [.13, -.055], [.07, -.092], [.02, -.118], [-.01, -.112], [-.03, -.082], [-.1, -.078]].map(([a, b]) => [x + a * u, y + b * u]);
  shape(g, p, c); line(g, [...p, p[0]], { w: 1.4, seed, color: INK }); line(g, [[x - .125 * u, y - .026 * u], [x + .138 * u, y - .024 * u]], { w: .9, seed: seed + 1, color: INK }); line(g, [[x - .012 * u, y - .108 * u], [x + .028 * u, y - .03 * u]], { w: .8, seed: seed + 2, color: INK });
}
function clogs(w, front, g) {
  const S = w.set; CLOGS.forEach(([c, k = 1], i) => { const z = S.clogs.z[i >> 2], x = S.clogs.x + (i % 4) * .3 + (i >> 2) * .07; front.push([z, () => { const V = w.at(z), u = V.S * k; g.save(); g.fillStyle = 'rgba(40,30,22,.26)'; g.beginPath(); g.ellipse(V.x(x), V.y(0, z), .19 * u, .034 * u, 0, 0, Math.PI * 2); g.fill(); g.restore(); clog(g, V.x(x - .035 * k), V.y(0, z) - .035 * u, u, c, 30 + i * 6); clog(g, V.x(x + .03 * k), V.y(0, z), u, c, 33 + i * 6); }]); });
}

export function joinStreet(W) { // from chapter2.js, when chapter two is open
  const over = (name, f) => { const was = W[name]; W[name] = function (...a) { return f.call(this, (...b) => was.apply(this, b), ...a); }; }, here = w => w.set.id === 'vold-street', lobby = w => w.set.id === 'weighhouse-lobby', L = rooms['weighhouse-lobby'], X = q => (q - 79) / 223, walk = L.start.z, Z = r => (r - 855) / (223 * .28) /* rooms.js: the lobby's k and f */;
  L.clogs = { x: X(1050), z: [Z(872), Z(902)] }; L.zones = [['pass-door', X(1770), .55]]; L.spots = { umbrella: { x: X(435), z: walk, face: -1.9, look: [X(395), .7, .1] }, clogs: { x: X(985), z: walk, face: -1.5, look: [X(1170), .1, .1] }, 'notice-board': { x: X(1300), z: walk, face: -1.9, look: [X(1170), 1.3, .1] }, 'pass-door': L.spots['pass-door'] }; /* what there is to see here on Sunday. Chapter one's are not wanted: they have been seen */
  over('size', function (was) { if (here(this)) lie('vold-street', this.set.k, this.set.f); was(); });
  over('update', function (was, dt) { was(dt); if (!here(this)) { this.tramOff = null; return; } const C = this.shown ||= {}; if (!C.tramGone) { C.tramGone = 1; this.tramOff = { t: 0 }; } const T = this.tramOff; if (T) { T.t += dt; if (T.t > TRAM.still && !T.said) { T.said = 1; this.sound.make('tram-leave', { level: .8 }); } } });
  over('peopleAt', function (was, front, g, V, B) { was(front, g, V, B); if (lobby(this)) return clogs(this, front, g); if (!here(this)) return; front.push([-9, () => man(g, this, V)]); before(this, front, g, V, this.set.lamp, LAMP); front.push([80, () => tram(g, this, V)]); rainAt(this, front, g, V, 720); });
}
