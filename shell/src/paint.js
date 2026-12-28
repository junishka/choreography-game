// Paints the ground behind the text: a dark canvas with one light in it, laid in with
// a few thousand strokes. Runs once per scene change and is then a still image.
import { SCENES, SCENE_SPARES } from './config.js';
import { hash } from './parse.js';

const W = 1120, H = 720, SHAPES = ['pool', 'window', 'overcast', 'strip', 'lamp'];
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export function sceneFor(id) {
  if (SCENES[id]) return SCENES[id];
  const h = hash(id || 'nowhere');
  return { ...SCENE_SPARES[h % SCENE_SPARES.length], shape: SHAPES[(h >>> 4) % SHAPES.length],
    x: .13 + ((h >>> 8) % 100) / 700, y: .28 + ((h >>> 15) % 100) / 380, angle: ((h >>> 20) % 150) - 75 };
}

function lightAt(s, x, y) {
  const dx = (x - s.x) * 1.55, dy = y - s.y;
  switch (s.shape) {
    case 'lamp': { const d = Math.hypot(dx, dy); return .8 * Math.exp(-d * d / .012) + .5 * Math.exp(-d * d / .09); }
    case 'window': { // two tall panes thrown across the wall, leaning
      const u = dx + dy * .42, pane = c => (1 - ss(.058, .076, Math.abs(u - c))) * (1 - ss(.17, .20, Math.abs(dy + (u - c) * .5)));
      return .62 * pane(-.09) + .5 * pane(.09) + .17 * Math.exp(-(dx * dx + dy * dy) / .11); }
    case 'overcast': return .62 * (1 - ss(-.05, .72, y)) * (1 - .55 * ss(.25, .9, x)) + .1;
    case 'strip': return .75 * (1 - ss(.02, .10, Math.abs(dx + dy * .08))) * (1 - .4 * ss(.4, 1, y)) + .14 * Math.exp(-dx * dx / .08);
    default: { const cone = Math.abs(dx) / (.05 + .34 * Math.max(0, y)); // a stage lamp from above, falling to a pool
      const pool = Math.exp(-((x - s.x) ** 2 / .022 + (y - .84) ** 2 / .0075));
      return .34 * Math.exp(-cone * cone * 1.6) * (.35 + .65 * y) + .72 * pool; }
  }
}

export function paint(canvas, id) {
  const s = sceneFor(id), g = canvas.getContext('2d');
  canvas.width = W; canvas.height = H;
  const base = rgb(s.base), light = rgb(s.light), floor = rgb(s.floor), horizon = .74;
  let r = hash('paint' + id) || 1; const rnd = () => ((r = (Math.imul(r, 1664525) + 1013904223) >>> 0) / 4294967296);
  const colour = (x, y) => {
    const f = ss(horizon - .03, horizon + .05, y), l = lightAt(s, x, y);
    const under = mix(mix(base, [6, 7, 8], .35), mix(base, floor, .55), f);
    return mix(under, f > .5 ? mix(light, floor, .45) : light, Math.min(1, l));
  };
  g.fillStyle = s.base; g.fillRect(0, 0, W, H); g.lineCap = 'butt';
  // Laid in the way a flat is painted: wide strokes first and all one way, then shorter ones only where the light is.
  const tilt = s.angle * Math.PI / 180;
  const dab = (x, y, L, w, al) => { const u = x / W, v = y / H, a = v > horizon ? 0 : tilt, c = Math.cos(a), sn = Math.sin(a), col = colour(u, v); g.strokeStyle = `rgba(${col.map(q => Math.max(0, Math.min(255, q)) | 0).join()},${al})`; g.lineWidth = w; g.beginPath(); g.moveTo(x - c * L / 2, y - sn * L / 2); g.lineTo(x + c * L / 2, y + sn * L / 2); g.stroke(); };
  g.lineCap = 'butt';
  for (let i = 0; i < 260; i++) dab(rnd() * W, rnd() * H, 260 + rnd() * 240, 46, .55);
  for (let i = 0; i < 2600; i++) { const x = rnd() * W, y = rnd() * H, l = lightAt(s, x / W, y / H); if (rnd() < .12 + l * 1.4) dab(x, y, 34 + 90 * (1 - l), 7 + 10 * (1 - l), .7); }
}
