import { open, sleep } from './lib.mjs'; const g = await open(9740, '');
try { await g.load('?figure=plain&from=stage&as=restore'); let s = await g.play(s => s.bout?.kind === 'place', { pick: cs => cs.find(c => c.at === 'ambrose') }); console.log('placing', s.x, s.slip);
  await g.tap('m'); await sleep(1500); const q = await g.save(); await g.load('?figure=plain'); console.log('save', JSON.stringify({ i: q.bout.i, filled: q.bout.filled, on: q.bout.on, pairs: q.bout.pairs.length }));
  await sleep(1500); console.log('reopened', JSON.stringify(await g.S())); const X = await g.ev(`Object.fromEntries(Object.entries(MARKING.world.company).map(([n,c])=>[n,[+c.x.toFixed(2),c.on]]))`); console.log(JSON.stringify(X));
  for (const n of ['hedda', 'casimir', 'noor', 'emeric', 'sunniva']) { await g.walk(X[n][0], .06); await g.press('space'); await sleep(4500); const r = await g.ev(`(()=>{const B=MARKING.world.bout;return{x:+MARKING.world.b.x.toFixed(2),here:B&&B.here,i:B&&B.i,q:B&&+B.q.toFixed(2),held:B&&B.held,over:B&&B.over}})()`); await g.release('space'); await sleep(400); console.log('held at', n, JSON.stringify(r)); }
  await g.shot('f2-stuck'); await g.tap('m'); await sleep(5500); console.log('after M again', JSON.stringify(await g.S())); console.log(g.errors);
} finally { await g.end(); }
