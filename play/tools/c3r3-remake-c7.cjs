// Quick painted check of mooring-noor-remade rope anchor across counts 3, 5, 6.5, 7.0, 7.5, 8.2
const fs = require('node:fs'), path = require('node:path');
const { chromium } = require('playwright');

const D = path.resolve(__dirname, '../dist/index.html');
const outDir = process.argv[2] || '/tmp/c3-remake-c7';

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const b = process.env.BROWSER_WS
    ? await chromium.connect(process.env.BROWSER_WS)
    : await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  try {
    const p = await b.newPage({ viewport: { width: 1440, height: 860 } });
    const errs = [];
    p.on('pageerror', e => errs.push('ERR ' + e.stack.slice(0, 600)));
    await p.goto('file://' + D + '?chapter=3&from=mooring-decision');
    await p.waitForFunction(() => window.MARKING?.world, { timeout: 30000 });
    const w = t => p.waitForTimeout(t);
    const ev = (f, a) => p.evaluate(f, a);
    const key = async (k, ms = 60) => { await p.keyboard.down(k); await w(ms); await p.keyboard.up(k); };
    if (await ev(() => !!document.getElementById('open'))) { await w(300); await key('Space'); await w(250); }
    const goto = async x => {
      for (let i = 0; i < 8; i++) {
        const d = x - await ev(() => MARKING.world.b.x);
        if (Math.abs(d) < .22) return;
        const k = d > 0 ? 'ArrowRight' : 'ArrowLeft';
        await p.keyboard.down(k);
        await p.waitForFunction(([x, s]) => (MARKING.world.b.x - x) * s > -.14, [x, Math.sign(d)], { timeout: 15000, polling: 16 }).catch(() => {});
        await p.keyboard.up(k);
        await w(280);
      }
    };
    const S = () => ev(() => {
      const M = MARKING, ww = M.world, l = M.line;
      return {
        hold: !!ww.hold, line: l && l.text, held: l && l.held,
        ch: M.choices.map(c => ({ t: c.text, at: c.at, dec: !!c.decision, sx: c.at && ww.spot(c.at) ? ww.apart().find(o => o[0] === c.at)?.[1] : undefined })),
        fin: ww.finale && ww.finale.id, fc: ww.watch3?.c ?? null, ready: !!ww.watch3?.ready,
      };
    });
    const shots = [];
    const shot = async (name) => {
      const st = await ev(() => {
        const W = MARKING.world, S = W?.watch3, N = W?.people?.Noor;
        return {
          c: S ? +S.c.toFixed(2) : null,
          t: S ? +S.t.toFixed(2) : null,
          f: S?.rope?.f ? +S.rope.f.toFixed(1) : null,
          gone: S?.rope?.gone ? +S.rope.gone.toFixed(3) : 0,
          rh: N ? N.b.joint('rHand').map(v => +v.toFixed(3)) : null,
          lh: N ? N.b.joint('lHand').map(v => +v.toFixed(3)) : null,
          pel: N ? N.b.joint('pelvis').map(v => +v.toFixed(3)) : null,
          ropeH: S?.rope?.h ? S.rope.h.map(v => +v.toFixed(3)) : null,
        };
      });
      await p.screenshot({ path: path.join(outDir, name + '.jpg'), type: 'jpeg', quality: 88 });
      shots.push({ name, ...st });
      console.log('shot:', name, JSON.stringify(st));
    };

    const t0 = Date.now(), took = {};
    while (Date.now() - t0 < 50000) {
      const s = await S();
      if (s.fin === 'mooring-noor-remade') {
        if (s.ready) {
          if (!took.c3 && s.fc >= 3.0) { took.c3 = 1; await shot('remake-c3'); }
          if (!took.c6 && s.fc >= 6.0) { took.c6 = 1; await shot('remake-c6'); }
          if (!took.c7 && s.fc >= 7.0) { took.c7 = 1; await shot('remake-c7-lean'); }
          if (!took.c76 && s.fc >= 7.6) { took.c76 = 1; await shot('remake-c7_6'); }
          if (!took.c83 && s.fc >= 8.3) { took.c83 = 1; await shot('remake-c8_3-drop'); break; }
        }
        await w(35); continue;
      }
      if (s.hold) { await w(80); continue; }
      if (s.ch.length) {
        const c = s.ch.find(x => /Remake/i.test(x.t)) || s.ch[0];
        if (c.sx != null) {
          await goto(c.sx); await w(300);
          if (c.dec) { await key('Space', 50); await w(1200); await key('Space', 2200); }
          else await key('Space', 50);
        } else await key(String(s.ch.indexOf(c) + 1), 50);
        await w(400); continue;
      }
      if (s.line && !s.held) { await key('Space', 45); await w(160); continue; }
      await w(100);
    }
    fs.writeFileSync(path.join(outDir, 'remake-c7.json'), JSON.stringify({ shots, errs }, null, 2));
    await p.close();
  } finally {
    await b.close();
  }
})();
