/* Chapter four: the join at 2280 looked at frame by frame, in the game's own picture, with the round slowed after the entry. */
const L = require('./lib.cjs');
(async () => {
  const h = await L('?chapter=4&from=wait'); const { p, ev, key } = h; const w = ms => p.waitForTimeout(ms);
  const out = process.argv[2];
  await ev(() => { const W = MARKING.world, up = W.update.bind(W); W.slow4 = 1; W.update = dt => up(dt * W.slow4); });
  const S = () => ev(() => { const W = MARKING.world, B = W.bout, l = MARKING.line; return { line: l && l.text, held: l && l.held, id: B && B.id, run: B && B.running, over: B && B.over, b: B && B.sinceBang, f: W.b.clip4 ? W.b.clip4.f : null }; });
  for (let i = 0; i < 80; i++) { const s = await S(); if (s.id === 'mooring-wait') break; if (s.line && !s.held) { await key('Space', 40); await w(110); } else await w(80); }
  for (let i = 0; i < 400; i++) { const s = await S(); if (s.b != null && s.b >= 1.93) break; await w(15); }
  await p.keyboard.down('ArrowDown');
  for (let i = 0; i < 100; i++) { const s = await S(); if (s.run) break; await w(10); }
  await ev(() => { MARKING.world.slow4 = .04; });
  let last = -1, n = 0;
  for (let i = 0; i < 900 && n < 22; i++) {
    const s = await S(); const f = Math.floor(s.f);
    if (f !== last) { last = f; n++; await p.screenshot({ path: `${out}${f}.jpg`, quality: 80, type: 'jpeg', clip: { x: 430, y: 470, width: 450, height: 290 } }); }
    else await w(10);
  }
  await p.keyboard.up('ArrowDown');
  console.log('done', last); process.exit(0);
})();
