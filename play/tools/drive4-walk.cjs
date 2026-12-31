// Chapter four's two places walked through by keyboard alone, with a picture at every stop.
//   node drive4-walk.cjs [query] [picture prefix or -] [first choice at each fork, by the start of its text, comma separated] [most seconds]
//   e.g.  node drive4-walk.cjs '?chapter=4' /tmp/w- 'Look at the egg cup,Look at the clock' 200
//         node drive4-walk.cjs '?chapter=4&from=piet-decision' /tmp/d- 'Remake' 120
//   LOOKS=1   also walks to everything that can be looked at in passing, and looks at it
//   ROUND=0   stops when round two begins (it is played by drive4.cjs); otherwise M is pressed in it
// She is moved with the arrows only. Prints what was said where, the cards that were shown, how big she is in the picture at each stop, and anything that walked by itself.
const L = require('./lib.cjs');
const [, , q = '?chapter=4', pre = '-', want = '', most = '240'] = process.argv;
const wants = want.split(',').filter(Boolean);

(async () => {
  const h = await L(q), { p, w, ev, key } = h, t0 = Date.now();
  let n = 0;
  const shot = async name => { if (pre !== '-') await p.screenshot({ path: `${pre}${String(++n).padStart(2, '0')}-${name.replace(/[^a-z0-9]+/gi, '-').slice(0, 34)}.jpg`, type: 'jpeg', quality: 86 }); };
  if (await ev(() => !!document.getElementById('open'))) { await w(500); await shot('title'); await key('Space'); await w(400); }
  await ev(() => {
    const W = MARKING.world, up = W.update.bind(W), K = {};
    let x = W.b.x, z = W.b.z, set = '', run = 0, last = -9;
    W.strays = [];
    addEventListener('keydown', e => { K[e.key] = 1; last = W.t; }, true);
    addEventListener('keyup', e => { delete K[e.key]; last = W.t; }, true);
    W.update = dt => {
      const held = !!W.hold;
      up(dt);
      const d = Math.hypot(W.b.x - x, W.b.z - z);
      x = W.b.x; z = W.b.z;
      if (Object.keys(K).length || held || W.hold || W.set.id !== set || W.bout || d < 1e-4) { set = W.set.id; run = 0; return; }
      run += d;
      if (run > .5 && W.t - last > .8) { W.strays.push({ t: +W.t.toFixed(1), set, x: +x.toFixed(2) }); run = 0; }
    };
  });
  const S = () => ev(() => {
    const M = MARKING, W = M.world, l = M.line, A = W.at(W.b.z), V = W.view(), at = y => W.toScreen(V, A.x(W.b.x), A.y(y, W.b.z));
    const e = document.getElementById('how'), r = e && !e.hidden ? e.getBoundingClientRect() : null;
    return {
      set: W.set.id, x: W.b.x, z: W.b.z, near: W.nearest(), dir: W.where?.dir, over: M.over, bout: W.bout?.id, folded: !!W.shown?.folded,
      line: l && { text: l.text, who: l.who, held: l.held, tags: l.tags }, card: document.querySelector('#book canvas.card') ? 1 : 0,
      ch: M.choices.map((c, i) => ({ i, text: c.text, at: c.at && W.spot(c.at) ? c.at : null, x: c.at && W.spot(c.at) ? W.spot(c.at).x : null, decision: !!c.decision, hold: c.do === 'hold' })),
      how: (document.getElementById('words')?.textContent || '').trim(), tall: Math.round(at(0)[1] - at(1.68)[1]), foot: at(0).map(Math.round), slip: r && [r.left, r.top, r.right, r.bottom].map(Math.round),
      wears: W.wearing(), looks: Object.keys(W.set.spots).filter(id => W.on.bark?.(id, 'name')).map(id => [id, W.spot(id).x]), said: W.said?.text,
    };
  });
  // By the arrows, as far as x, or until `near` is what she is at
  const go = async (x, near) => {
    const s0 = await S(), k = x < s0.x ? 'ArrowLeft' : 'ArrowRight';
    if (Math.abs(x - s0.x) < .12 || near && s0.near === near) return;
    await p.keyboard.down(k);
    for (let i = 0; i < 900; i++) { const s = await S(); if (near ? s.near === near && Math.abs(s.x - x) < .25 : k === 'ArrowLeft' ? s.x <= x : s.x >= x) break; await w(16); }
    await p.keyboard.up(k);
    await w(350);
  };
  const looked = new Set(), done = new Set(), seen = [];
  const note = (what, s) => console.log(`${((Date.now() - t0) / 1000).toFixed(1).padStart(6)}s ${s.set.padEnd(15)} ${what} | x ${s.x.toFixed(2)} z ${s.z.toFixed(2)} tall ${s.tall}px foot ${s.foot} coat ${s.wears.coat} shoes ${s.wears.shoes}`);
  let set = '', lastText = '';
  while (Date.now() - t0 < +most * 1000) {
    if (h.errs.some(e => /^ERR/.test(e))) break;
    const s = await S();
    if (s.over) { await w(3200); await shot('end'); break; }
    if (s.set !== set) { set = s.set; await w(700); await shot('in-' + set); note('IN', await S()); }
    if (s.bout) {
      if (process.env.ROUND === '0') break;
      note('ROUND ' + s.bout, s);
      await w(4200); await key('m'); await w(400);
      for (let i = 0; i < 200 && (await S()).bout; i++) await w(100);
      await shot('after-round'); note('AFTER ' + s.bout, await S());
      continue;
    }
    if (s.line) {
      // A gate: she walks in
      if (s.line.held) {
        await w(4600); await shot('gate'); note('GATE "' + (await S()).how + '"', await S());
        const k = s.dir < 0 || s.dir == null ? 'ArrowLeft' : 'ArrowRight';
        await p.keyboard.down(k);
        for (let i = 0; i < 700; i++) { const q = await S(); if (i === 45) await shot('gate-walk'); if (!q.line?.held) break; await w(16); }
        await p.keyboard.up(k); await w(500); await shot('gate-done'); note('GATE DONE', await S());
        continue;
      }
      if (s.line.text !== lastText) {
        lastText = s.line.text;
        const o = s.line.tags.object;
        if (o) { await w(700); await shot('card-' + o); console.log('        object', o, s.card ? 'card shown' : 'NO CARD'); }
        if (s.line.tags.act || /^Of course|^Shoes off|^Getting down|^Don.t look/.test(s.line.text)) { await w(900); await shot('line-' + s.line.text); note(`"${s.line.text.slice(0, 40)}" ${s.line.tags.act || ''}`, await S()); }
      }
      await key('Space', 40); await w(130); continue;
    }
    if (s.ch.length) {
      if (process.env.LOOKS) {
        const o = s.looks.find(([id]) => !looked.has(set + id) && !s.ch.some(c => c.at === id));
        if (o && s.ch.some(c => c.at)) {
          looked.add(set + o[0]); await go(o[1]); await w(500); const a = await S();
          await key('l'); await w(700); await shot('look-' + o[0]); note('LOOK ' + o[0], a); console.log('        page:', JSON.stringify(await ev(() => [...document.querySelectorAll('#book .page p')].slice(-2).map(e => e.textContent.trim()))));
          continue;
        }
      }
      const c = s.ch.find(c => wants.some(t => c.text.startsWith(t) && !done.has(c.text))) || s.ch.find(c => !done.has(c.text)) || s.ch[0];
      done.add(c.text);
      if (c.at) {
        await go(c.x, c.at); await w(700); const a = await S(); await shot('at-' + c.at); note(`AT ${c.at} (near ${a.near})`, a); seen.push(c.at);
        if (c.decision) { await key('Space', 60); await w(1500); await shot('try-' + c.at); console.log('        try:', (await S()).said); }
        await key('Space', c.decision || c.hold ? 2300 : 60); await w(500);
        for (let i = 0; i < 30 && (await S()).ch.some(x => x.text === c.text); i++) await w(100);
      } else { if (!/^Go on/.test(c.text)) console.log('        said by number:', c.text); await key(String(c.i + 1)); await w(300); }
      continue;
    }
    await w(80);
  }
  const s = await S();
  await shot('last');
  console.log('stopped at', s.set, JSON.stringify(s.line?.text || s.ch.map(c => c.text)), 'over', s.over, 'spots used', seen.join(' '));
  console.log('walked by itself', JSON.stringify(await ev(() => MARKING.world.strays)));
  console.log('errors', [...new Set(h.errs)].slice(0, 8));
  await h.b.close();
})();
