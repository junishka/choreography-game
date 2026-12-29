import { open, sleep } from './lib.mjs'; const g = await open(9746, '');
try { await g.load('?figure=plain&from=training'); let s = await g.play(s => s.choices.length > 0); await g.tap('left', 60); await g.tap('right', 60); const c = s.choices.find(c => c.at === 'lino'); await g.walk(c.x, .1); await g.tap('left', 40); await sleep(600);
 await g.ev(`window.__old=1;(()=>{const f=()=>{if(!MARKING.choices.length)setTimeout(()=>{location.href='?figure=plain'},100);else requestAnimationFrame(f)};f()})()`); await g.tap('space'); await sleep(4000); console.log(await g.ev(`JSON.stringify({old:window.__old,lying:MARKING.world.lying,lie:MARKING.world.b.lie,line:MARKING.line.text})`));
} finally { await g.end(); }
