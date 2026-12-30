// Verifies the "Go on to the third chapter" button on chapter two's closing card:
// starts at ?from=herring-decision (chapter 2), decides Restore, skips watched dances with M to reach chapter 2's closing card,
// clicks "Go on to the third chapter", verifies chapter 3 opens cleanly with carryover variables and zero errors.
const path = require('node:path');
const L = require('../repo/play/tools/lib.cjs');
const OUT = path.resolve(__dirname);

(async () => {
  const h = await L('?from=herring-decision');
  const { p, w, ev, key } = h;
  const t0 = Date.now();
  const T = () => ((Date.now() - t0) / 1000).toFixed(1) + 's';

  const goto = async x => {
    for (let i = 0; i < 8; i++) {
      const d = x - await ev(() => MARKING.world.b.x);
      if (Math.abs(d) < .22) return;
      const k = d > 0 ? 'ArrowRight' : 'ArrowLeft';
      await p.keyboard.down(k);
      await p.waitForFunction(([x, s]) => (MARKING.world.b.x - x) * s > -.14, [x, Math.sign(d)], { timeout: 15000, polling: 16 }).catch(() => {});
      await p.keyboard.up(k);
      await w(220);
    }
  };

  let skipped = '';
  while (Date.now() - t0 < 120000) {
    const s = await ev(() => {
      const M = MARKING, w = M.world, l = M.line;
      return {
        over: M.over,
        hold: !!w.hold,
        fin: w.finale?.id || null,
        line: l && !l.held ? l.text : null,
        ch: M.choices.map(c => ({
          t: c.text, at: c.at, do: c.do, dec: !!c.decision,
          sx: c.at && w.spot(c.at) ? w.apart().find(o => o[0] === c.at)?.[1] : undefined,
        })),
      };
    });
    if (s.over) break;
    if (s.hold) { await w(100); continue; }
    if (s.fin) {
      if (skipped !== s.fin) { skipped = s.fin; console.log(T(), 'skipping', s.fin); await w(500); await key('m'); }
      await w(200);
      continue;
    }
    skipped = '';
    if (s.line) { await key('Space', 40); await w(90); continue; }
    if (s.ch.length) {
      const c = s.ch.find(x => /Restore|Where was Noor|last count/.test(x.t)) || s.ch[0];
      console.log(T(), '>', c.t);
      if (c.sx != null) {
        await goto(c.sx);
        await w(300);
        if (c.dec) { await key('Space', 50); await w(800); await key('Space', 2200); }
        else if (c.do === 'hold') { await key('Space', 950); await w(250); }
        else await key('Space', 50);
      } else {
        await key(String(s.ch.indexOf(c) + 1), 50);
      }
      await w(400);
      continue;
    }
    await w(150);
  }

  // Wait for chapter two's closing card with "Go on to the third chapter" button
  await p.waitForSelector('#close button', { timeout: 10000 });
  await w(600);
  const buttons = await ev(() => [...document.querySelectorAll('#close button')].map(b => b.textContent));
  console.log(T(), 'chapter 2 closing card buttons:', JSON.stringify(buttons));
  await p.screenshot({ path: path.join(OUT, 'ch2-closing-btn.jpg'), type: 'jpeg', quality: 88 });

  // Click "Go on to the third chapter" and wait for reload into chapter 3
  const btn = p.locator('#close button', { hasText: 'Go on to the third chapter' });
  await Promise.all([
    p.waitForNavigation({ waitUntil: 'load', timeout: 15000 }),
    btn.click(),
  ]);
  await p.waitForSelector('#open', { timeout: 15000 });
  await w(600);
  const openInfo = await ev(() => ({
    url: location.search,
    chapter: document.querySelector('#open .chapter')?.textContent,
    other: document.querySelector('#open .other')?.textContent,
  }));
  console.log(T(), 'opened chapter 3 title:', JSON.stringify(openInfo));
  await p.screenshot({ path: path.join(OUT, 'ch3-from-ch2-title.jpg'), type: 'jpeg', quality: 88 });

  // Begin chapter 3 and verify carryover variables & first crane-quay gate
  await key('Space', 50);
  await w(800);
  const ch3State = await ev(() => ({
    set: MARKING.world.set.id,
    herring: MARKING.tale.get('herring'),
    sure_herring: MARKING.tale.get('sure_herring'),
    letter: MARKING.tale.get('letter'),
    theory: MARKING.tale.get('theory'),
    laying_out: MARKING.tale.get('laying_out'),
  }));
  console.log(T(), 'chapter 3 carryover state:', JSON.stringify(ch3State));
  console.log('errors', [...new Set(h.errs)]);
  await h.b.close();
})();
