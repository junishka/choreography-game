// Capture painted stills for Leave and Remake endings from ?from=herring-decision, logging every line and watch state.
// Usage:
//   node run.mjs tool play/tools/c2-endings-stills.cjs /abs/path/out/stills-endings
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const D = path.resolve(__dirname, '../dist/index.html');
const [, , outDir = '/tmp/c2-endings'] = process.argv;

async function runEnding(b, name, pref) {
  const dir = path.join(outDir, name);
  fs.mkdirSync(dir, { recursive: true });
  const p = await b.newPage({ viewport: { width: 1440, height: 860 } });
  const errs = [];
  p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GL Driver Message|READ-usage/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', e => errs.push('ERR ' + e.stack.slice(0, 600)));

  await p.goto('file://' + (process.env.DIST || D) + '?from=herring-decision');
  await p.waitForFunction(() => window.MARKING?.world, { timeout: 30000 });
  const w = t => p.waitForTimeout(t);
  const ev = (f, a) => p.evaluate(f, a);
  const key = async (k, ms = 60) => { await p.keyboard.down(k); await w(ms); await p.keyboard.up(k); };
  const t0 = Date.now();
  const T = () => ((Date.now() - t0) / 1000).toFixed(1) + 's';
  const taken = {};
  const shot = async label => {
    if (taken[label]) return;
    taken[label] = 1;
    await p.screenshot({ path: path.join(dir, label + '.jpg'), type: 'jpeg', quality: 86 });
    console.log(name, T(), 'shot', label);
  };

  const S = () => ev(() => {
    const M = MARKING, ww = M.world, l = M.line;
    return {
      hold: !!ww.hold,
      line: l && l.text,
      held: l && l.held,
      tags: l && l.tags,
      ch: M.choices.map(c => ({ t: c.text, at: c.at, do: c.do, dec: !!c.decision, sx: c.at && ww.spot(c.at) ? ww.apart().find(o => o[0] === c.at)?.[1] : undefined })),
      fin: ww.finale && { id: ww.finale.id, t: +ww.finale.t.toFixed(2), len: +ww.finale.len.toFixed(2), end: !!ww.finale.end },
      watch: ww.watch && { id: ww.watch.id, c: +ww.watch.c.toFixed(2), on: !!ww.watch.on, done: !!ww.watch.done, gone: !!ww.watch.gone, cast: ww.watch.cast?.length ?? null },
      over: M.over,
    };
  });

  const goto = async x => {
    for (let i = 0; i < 6; i++) {
      const d = x - await ev(() => MARKING.world.b.x);
      if (Math.abs(d) < .2) return;
      const k = d > 0 ? 'ArrowRight' : 'ArrowLeft';
      await p.keyboard.down(k);
      await p.waitForFunction(([x, s]) => (MARKING.world.b.x - x) * s > -.12, [x, Math.sign(d)], { timeout: 15000, polling: 16 }).catch(() => {});
      await p.keyboard.up(k);
      await w(300);
    }
  };

  let last = '';
  let lastFin = '';
  const re = new RegExp(pref);

  while (Date.now() - t0 < 120000) {
    const s = await S();
    if (s.over) break;
    if (s.hold) { await w(80); continue; }
    if (s.fin) {
      if (lastFin !== s.fin.id) {
        lastFin = s.fin.id;
        console.log(name, T(), 'FINALE', JSON.stringify(s.fin), JSON.stringify(s.watch));
      }
      if (s.fin.id === 'herring-left' && s.watch?.on) {
        if (s.watch.c >= 2.05) await shot('left-c3');
        if (s.watch.c >= 6.05) await shot('left-c7');
        if (s.watch.c >= 10.05) await shot('left-c11');
      }
      if (s.fin.id === 'herring-remade' && s.watch?.on) {
        if (s.watch.c >= 2.05) await shot('remade-c3');
        if (s.watch.c >= 6.05) await shot('remade-c7');
        if (s.watch.c >= 10.05) await shot('remade-c11');
        if (s.watch.c >= 13.5) await shot('remade-c13-hold');
      }
      if (s.fin.id === 'herring-last' && s.watch?.on) {
        if (s.watch.c >= .5) await shot('last');
      }
      await w(40);
      continue;
    }
    lastFin = '';
    if (s.line && !s.held) {
      if (s.line !== last) {
        last = s.line;
        console.log(name, T(), 'LINE', s.line.slice(0, 65), JSON.stringify(s.tags || {}));
      }
      await key('Space', 40);
      await w(150);
      continue;
    }
    if (s.ch.length) {
      const c = s.ch.find(x => re.test(x.t)) || s.ch[0];
      const i = s.ch.indexOf(c);
      console.log(name, T(), 'CHOICE', c.t.slice(0, 50));
      if (c.dec) await shot('decision');
      await w(400);
      if (c.sx != null) {
        await goto(c.sx);
        await w(400);
        if (c.dec) { await key('Space'); await w(2200); await key('Space', 2600); }
        else if (c.do === 'hold') { await key('Space', 950); await w(250); }
        else await key('Space');
      } else await key(String(i + 1));
      await w(700);
      continue;
    }
    await w(150);
  }
  await w(3500);
  await shot('closing');
  console.log(name, T(), 'DONE herring=', await ev(() => MARKING.tale.get('herring')), 'errs=', errs);
  await p.close();
}

(async () => {
  const b = process.env.BROWSER_WS
    ? await chromium.connect(process.env.BROWSER_WS)
    : await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  await runEnding(b, 'leave', 'Leave');
  await runEnding(b, 'remake', 'Remake');
  await b.close();
})();
