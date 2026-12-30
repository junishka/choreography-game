// Who is in chapter three: Noor Haddix, 48, crane driver.
// Made from PEOPLE.berit the same plain way Casimir is in chapter2-people.js:
// small and square, brown skin, black hair in a grip, faded orange work jacket over dark trousers, heavy boots until "Boots off, then.", and a white safety helmet until "helmet-off".
// Putting her orange work jacket on `shirt` (long sleeves, waist-length) with `coat: 0` keeps her raised knees, kicks and floor work completely clean on the painted figure.
import { PEOPLE } from '../../src/figure.js';
import { line, INK } from './draw.js';

const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const pal = (...a) => a.map(hex);

const noorBase = {
  ...PEOPLE.berit,
  girth: [1.14, 1.08],
  belly: 0,
  bun: 1,
  crop: 0,
  line: 1.05,
  wear: [.92, .96, 1],
  tunic: [.18, -.08],
  hair: hex('#231d1c'),
  flesh: pal('#6c4534', '#b47d5e', '#d6a988'),
  cloth: pal('#1d2329', '#2f3840', '#505b64'),
  shirt: pal('#853d1e', '#c6612e', '#df8d56'),
  over: pal('#743419', '#b85728', '#d67f4a'),
  outfit: { coat: 0, apron: 0, shoes: 1 },
};

export const PEOPLE3 = {
  Noor: { scale: .94, person: noorBase },
  NoorBare: { scale: .94, person: { ...noorBase, outfit: { coat: 0, apron: 0, shoes: 0 } } },
};

export const PAINTED3 = ['Noor'];

// White safety helmet drawn over Noor's painted head until act: helmet-off
export function drawHelmet(w, g, V, b) {
  const hd = b.joint('head'), nk = b.joint('neck');
  const [hx, hy] = w.seen_(V, b, hd), [nx, ny] = w.seen_(V, b, nk);
  const s = V.S * (b.scale || 1), r = .102 * s;
  const ang = Math.atan2(hx - nx, -(hy - ny));
  g.save();
  g.translate(hx, hy - .025 * s);
  g.rotate(Math.max(-.8, Math.min(.8, ang * .7)));
  g.fillStyle = '#ece8dc';
  g.strokeStyle = INK;
  g.lineWidth = Math.max(1.2, .009 * s);
  g.beginPath();
  g.arc(0, .01 * s, r, Math.PI * 1.06, -Math.PI * .06);
  g.closePath();
  g.fill();
  g.stroke();
  // Peak and lower brim
  const brim = [[-r * 1.28, .015 * s], [r * 1.28, .015 * s]];
  line(g, brim, { w: Math.max(1.6, .014 * s), color: INK, straight: true, seed: 61 });
  // Crown ridge
  line(g, [[0, -r * .92], [0, -r * .25]], { w: Math.max(1.1, .008 * s), color: '#b8b2a4', straight: true, seed: 62 });
  g.restore();
}
