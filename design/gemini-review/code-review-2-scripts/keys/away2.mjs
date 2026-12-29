// away2.mjs <port>: the walk-away choice at the kneeler, after the mend. She wanders off during the text and stands; then walks back towards it; then walks away from it.
import { open } from './lib.mjs'; const [port] = process.argv.slice(2); const g = await open('from=shop', port); let q;
await g.sleep(500); const X = await g.ev("MARKING.world.spot('green-kneeler').x"); await g.walk(X, .1); await g.tap('space'); await g.sleep(1200);
await g.press('left'); while ((q = await g.s()).x > X - 1.75) await g.sleep(20); await g.release('left'); await g.sleep(400);
const chosen = async () => /little air/.test((await g.s()).line || '') || /walk away/.test(await g.ev("[...document.querySelectorAll('.page p')].slice(-3).map(p=>p.textContent).join(' | ')"));
for (let i = 0; i < 700; i++) { q = await g.s(); if (q.ch.some(x => x.away)) break; if (q.line) await g.tap('space', 40); await g.sleep(10); }
q = await g.s(); g.log('1. stood', (X - q.x).toFixed(2), 'm off, tapped through, nothing held: choices offered', q.ch.length, '| chosen:', await chosen());
await g.sleep(1500); g.log('   1.5 s later, still standing: chosen:', await chosen());
await g.press('right'); while ((q = await g.s()).x < X - .6) await g.sleep(20); await g.release('right'); await g.sleep(300); q = await g.s();
g.log('2. walked back towards it to', (X - q.x).toFixed(2), 'm: chosen:', await chosen(), '| choices', q.ch.length);
await g.press('left'); let at = null; for (let i = 0; i < 300; i++) { q = await g.s(); if (await chosen()) { at = X - q.x; break; } await g.sleep(15); } await g.release('left'); await g.sleep(300);
g.log('3. walked away from it: chosen at', at == null ? 'never' : at.toFixed(2) + ' m', '| line:', ((await g.s()).line || '').slice(0, 60));
await g.close();
