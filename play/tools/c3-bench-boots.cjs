// Benchmark the longest frame at "Boots off, then." (Mend E), three fresh runs cleanly without screenshots.
// Usage: node run.mjs tool out2/bench-boots.cjs <tag> [runs=3]
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const tag = process.argv[2] || 'before';
const runs = +(process.argv[3] || 3);
const PAGE = 'http://127.0.0.1:8042/gemini/r30-c3-look/repo/play/dist/index.html?from=floor';

async function oneRun(idx) {
  const b = await chromium.connect(process.env.BROWSER_WS);
  const ctx = await b.newContext({ viewport: { width: 1440, height: 860 } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push('pageerror: ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });

  await p.addInitScript(() => {
    window.__BOOTS = { gl: 0, glEvents: [], frames: [], onBootsAt: null };
    const orig = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      const t0 = performance.now();
      const r = orig.call(this, type, ...args);
      const dt = performance.now() - t0;
      if (type === 'webgl2' || type === 'webgl') {
        window.__BOOTS.gl++;
        const M = window.MARKING;
        window.__BOOTS.glEvents.push({
          n: window.__BOOTS.gl,
          t: +t0.toFixed(1),
          dt: +dt.toFixed(2),
          bare: !!M?.world?.shown?.bare,
          line: (M?.line?.text || '').slice(0, 45),
        });
      }
      return r;
    };
    let last = 0;
    function loop(ts) {
      if (last) {
        const ms = ts - last;
        const M = window.MARKING;
        const line = M?.line?.text || '';
        const bare = !!M?.world?.shown?.bare;
        if (/Boots off, then/.test(line) && window.__BOOTS.onBootsAt == null) {
          window.__BOOTS.onBootsAt = ts;
        }
        window.__BOOTS.frames.push({ t: +ts.toFixed(1), ms: +ms.toFixed(2), bare, gl: window.__BOOTS.gl, isBoots: /Boots off, then/.test(line) });
      }
      last = ts;
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  });

  await p.goto(PAGE, { waitUntil: 'load' });
  await p.waitForFunction(() => !!window.MARKING?.world?.set?.id, { timeout: 20000 });
  await p.waitForTimeout(1200);

  // Step through floor dialogue up to and past "Boots off, then."
  for (let i = 0; i < 12; i++) {
    const info = await p.evaluate(() => ({
      line: window.MARKING?.line?.text || '',
      bare: !!window.MARKING?.world?.shown?.bare,
      gl: window.__BOOTS.gl,
    }));
    if (/Boots off, then/.test(info.line)) break;
    await p.keyboard.press('Space');
    await p.waitForTimeout(650);
  }
  // Let "Boots off, then." render cleanly for 1.5 s so any deferred frame settles
  await p.waitForTimeout(1500);

  const res = await p.evaluate(() => {
    const B = window.__BOOTS;
    // Window around "Boots off, then.": from 100 ms before onBootsAt to 1200 ms after
    const t0 = B.onBootsAt ?? 0;
    const win = B.frames.filter(f => f.t >= t0 - 100 && f.t <= t0 + 1200);
    const bootsOnly = B.frames.filter(f => f.isBoots || (f.t >= t0 - 30 && f.t <= t0 + 800));
    const sorted = [...bootsOnly].sort((a, b) => b.ms - a.ms);
    const pre = B.frames.filter(f => f.t < t0 - 100);
    const glBefore = pre.length ? pre[pre.length - 1].gl : 0;
    const glAfter = B.gl;
    return {
      glBefore,
      glAfter,
      glAddedOnBoots: glAfter - glBefore,
      glEvents: B.glEvents,
      bootsFrameCount: bootsOnly.length,
      worstMs: sorted[0]?.ms ?? 0,
      top5: sorted.slice(0, 5),
      over20: bootsOnly.filter(f => f.ms > 20).length,
      figs3Keys: Object.keys(window.MARKING?.world?.figs3 || {}),
      noorBareShown: !!window.MARKING?.world?.shown?.bare,
      line: window.MARKING?.line?.text || '',
    };
  });

  await ctx.close();
  await b.close();
  return { run: idx + 1, ...res, errs };
}

(async () => {
  const out = [];
  for (let i = 0; i < runs; i++) {
    const r = await oneRun(i);
    console.log(`${tag} run ${r.run}: gl ${r.glBefore}->${r.glAfter} (+${r.glAddedOnBoots}) worstMs=${r.worstMs} over20=${r.over20} top3=${JSON.stringify(r.top5.slice(0, 3).map(x => x.ms))} figs3=${JSON.stringify(r.figs3Keys)} errs=${JSON.stringify(r.errs)}`);
    out.push(r);
  }
  const fp = path.join(__dirname, `bench-boots-${tag}.json`);
  fs.writeFileSync(fp, JSON.stringify(out, null, 2));
  console.log('SAVED', fp);
})().catch(e => { console.error(e); process.exit(1); });
