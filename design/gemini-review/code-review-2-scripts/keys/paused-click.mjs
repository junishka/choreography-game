// paused-click.mjs <port>: while the page is paused with Esc, click a held line and a "Look at" line in the text column. Does anything happen in the game?
import { open } from './lib.mjs'; const [port] = process.argv.slice(2); const g = await open('from=decision', port); let q;
await g.read(q => q.ch.some(x => x.dec)); await g.sleep(900); q = await g.s(); const X = q.ch.find(o => o.at === 'stove').x; await g.walk(X - .5, .06); await g.sleep(300);
const foot = () => g.ev(`[...document.querySelectorAll('.foot > *')].map(b => [b.tagName, b.className, b.textContent.slice(0, 40), Math.round(b.getBoundingClientRect().x + 30), Math.round(b.getBoundingClientRect().y + b.getBoundingClientRect().height / 2)])`);
const pageN = () => g.ev(`document.querySelectorAll('.page p').length`), st = async () => { const s = await g.s(); return { x: +s.x.toFixed(2), path: !!s.path, touching: s.touching, paused: await g.ev(`!document.getElementById('pause').hidden`), lines: await pageN(), story: await g.ev('MARKING.tale.get("laying_out")||""') }; };
g.log('before', JSON.stringify(await st())); const F = await foot(); g.log('foot', JSON.stringify(F));
await g.tap('esc'); await g.sleep(400); g.log('paused', JSON.stringify(await st()));
for (const b of F.filter(b => b[0] === 'BUTTON')) { await g.mouse('mouseMoved', b[3], b[4], { buttons: 0 }); await g.mouse('mousePressed', b[3], b[4]); await g.sleep(80); await g.mouse('mouseReleased', b[3], b[4]); await g.sleep(300); g.log('clicked "' + b[2] + '" while paused ->', JSON.stringify(await st())); }
await g.sleep(1500); g.log('still paused, 1.5 s later', JSON.stringify(await st()));
await g.tap('esc'); await g.sleep(1500); g.log('1.5 s after going on, nothing pressed', JSON.stringify(await st()));
await g.close();
