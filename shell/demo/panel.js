// A placeholder world, only to try the panel layouts and the API. Arrow keys or A/D walk, E or space handles.
import { createShell } from '../src/shell.js';
import { paint } from '../src/paint.js';
const q = new URLSearchParams(location.search);
const shell = window.shell = createShell({ mount: document.body, story: window.MARKING_STORY, score: window.MarkingScore, scoreVoices: window.MarkingScoreVoices, layout: q.get('layout') || 'beside', world: true, saveKey: 'marking-panel-demo' });
const host = shell.worldElement, c = document.createElement('canvas'), g = c.getContext('2d'), back = document.createElement('canvas'); c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; host.append(c);
const things = { window: .16, bench: .40, door: .58 }, keys = new Set(); let x = .28, face = 1, step = 0, last = 0;
const log = window.events = []; shell.on('*', (type, d) => log.push([type, d]));
shell.on('scene', e => paint(back, e.id)); shell.on('restored', e => { if (e.world) x = e.world.x; });
const near = () => shell.choices().find(ch => ch.at && Math.abs(things[ch.at] - x) < .06);
addEventListener('keydown', e => { if (shell.state().wantsInput) return; const k = e.key.toLowerCase(); keys.add(k); if ((k === 'e' || k === ' ') && near()) { e.preventDefault(); shell.setWorldState({ x }); shell.choose({ at: near().at }); } });
addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
function tick(t) {
  requestAnimationFrame(tick); const dt = Math.min(.05, (t - last) / 1000); last = t; const W = c.width = host.clientWidth, H = c.height = host.clientHeight; if (!W) return;
  const dir = shell.state().wantsInput ? 0 : (keys.has('arrowright') || keys.has('d')) - (keys.has('arrowleft') || keys.has('a')); if (dir) { face = dir; step += dt * 7; x = Math.min(.62, Math.max(.05, x + dir * dt * .11)); }
  const below = shell.element.dataset.layout === 'below', fy = below ? H * .55 : H * .84, k = H / 760 * (below ? .8 : 1); g.drawImage(back, 0, below ? -H * .2 : 0, W, H); const px = v => (below ? .1 + v * 1.25 : v) * W;
  g.fillStyle = '#120b07'; for (const [n, v] of Object.entries(things)) { const X = px(v); g.globalAlpha = .75; if (n === 'bench') { g.fillRect(X - 80 * k, fy - 80 * k, 160 * k, 14 * k); g.fillRect(X - 70 * k, fy - 70 * k, 12 * k, 70 * k); g.fillRect(X + 56 * k, fy - 70 * k, 12 * k, 70 * k); } else if (n === 'door') g.fillRect(X - 45 * k, fy - 250 * k, 90 * k, 250 * k); else { g.fillStyle = '#8f7a4c'; g.fillRect(X - 55 * k, fy - 250 * k, 110 * k, 120 * k); g.fillStyle = '#120b07'; g.fillRect(X - 30 * k, fy - 145 * k, 22 * k, 10 * k); g.fillRect(X + 2 * k, fy - 145 * k, 22 * k, 10 * k); } g.globalAlpha = 1; }
  const X = px(x), s = Math.sin(step) * 22 * k; g.lineCap = 'round'; const L = (w, col, ...p) => { g.strokeStyle = col; g.lineWidth = w * k; g.beginPath(); p.forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](a, b)); g.stroke(); };
  L(17, '#5b3b30', [X, fy - 100 * k], [X - s * .4, fy - 52 * k], [X - s, fy - 4 * k]); L(18, '#8f5d4a', [X, fy - 100 * k], [X + s * .5 + 5 * face * k, fy - 52 * k], [X + s, fy - 4 * k]); L(44, '#6d2420', [X, fy - 165 * k], [X, fy - 105 * k]); L(11, '#a87058', [X, fy - 172 * k], [X - s * .5, fy - 130 * k], [X - s * .6 + 8 * face * k, fy - 100 * k]);
  g.fillStyle = '#a87058'; g.beginPath(); g.ellipse(X + 4 * face * k, fy - 208 * k, 14 * k, 18 * k, 0, 0, 7); g.fill(); g.fillStyle = '#2b1712'; g.beginPath(); g.ellipse(X - 3 * face * k, fy - 214 * k, 16 * k, 14 * k, 0, 0, 7); g.fill();
  const n = near(); if (n && !shell.state().wantsInput) { g.strokeStyle = '#d8c9a6'; g.lineWidth = 2; g.beginPath(); g.moveTo(px(things[n.at]) - 24, fy + 14); g.quadraticCurveTo(px(things[n.at]), fy + 9, px(things[n.at]) + 26, fy + 15); g.stroke(); }
}
requestAnimationFrame(tick);
