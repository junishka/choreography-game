// Quick targeted capture driver (G1 look):
//   1. Captures strip geometry & stills at 1100x660 (smaller laptop viewport) from ?from=floor (mooring-down, mooring-noor, mooring-post).
//   2. Captures the post-rope @belt overlap (Berit walking into Noor at dist=0.11m) and mooring-out Noor teleport/clip frame at 1440x860.
//   node run.mjs tool play/tools/c3-strip1100.cjs /abs/path/out/c3-extra
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const D = path.resolve(__dirname, '../dist/index.html');
const [, , outPre = '/tmp/c3-extra'] = process.argv;

async function runSmall(b) {
  const p = await b.newPage({ viewport: { width: 1100, height: 660 } });
  const w = t => p.waitForTimeout(t);
  const ev = (f, a) => p.evaluate(f, a);
  const key = async (k, ms = 60) => { await p.keyboard.down(k); await w(ms); await p.keyboard.up(k); };
  const down = {};
  const press = async (k, on) => { if (!!down[k] === on) return; down[k] = on; await p.keyboard[on ? 'down' : 'up'](k); };
  const clear = async () => { for (const k in down) await press(k, false); };

  await p.goto('file://' + (process.env.DIST || D) + '?from=floor');
  await p.waitForFunction(() => window.MARKING?.world, { timeout: 30000 });
  if (await ev(() => !!document.getElementById('open'))) { await w(300); await key('Space'); await w(300); }

  const measureStrip = () => ev(() => {
    const rect = el => {
      if (!el || el.hidden) return null;
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) return null;
      return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), r: Math.round(r.right), b: Math.round(r.bottom) };
    };
    const how = document.getElementById('how'), steps3 = document.getElementById('steps3'), said = document.getElementById('said'), stage = document.getElementById('stage');
    const hR = rect(how), sR = rect(steps3), saR = rect(said), stR = rect(stage);
    const cells = steps3 ? [...steps3.children].map(c => ({ tag: c.tagName, cls: c.className, text: c.textContent, w: Math.round(c.getBoundingClientRect().width), sw: c.scrollWidth, cw: c.clientWidth })) : [];
    return {
      vp: [innerWidth, innerHeight], stage: stR, how: hR, steps3: sR, said: saR,
      clipX: !!(sR && hR && sR.w > hR.w + 2),
      howWiderThanStage: !!(hR && stR && hR.r > stR.r),
      overflowCells: cells.filter(c => c.sw > c.cw + 1),
    };
  });

  const S = () => ev(() => {
    const M = MARKING, ww = M.world, B = ww.bout, l = M.line;
    return {
      hold: !!ww.hold, x: ww.b.x, line: l && l.text, held: l && l.held,
      bout: B && { id: B.id, k: B.data.kind, state: B.state, over: B.over, place: B.startAt?.x ?? B.ps?.x ?? null, c: B.c, c0: B.c0, c1: B.c1, next: B.next?.(), wind: B.wind ?? 0, hang: B.hang && (typeof B.hang === 'object' ? { n: B.hang.n, what: B.hang.what, key: B.hang.key, t: B.hang.t } : true) },
      over: M.over,
    };
  });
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

  const K = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', space: 'Space' };
  const DO = {
    1: { do: 'tap', key: 'up' }, 2: { do: 'tap', key: 'space' }, 3: { do: 'tap', key: 'right' },
    4: { do: 'press', key: 'left' }, 5: { do: 'on', key: 'left' }, 6: { do: 'on', key: 'left' },
    7: { do: 'press', key: 'space' }, 8: { do: 'free', key: 'space' },
    9: { do: 'nothing' }, 10: { do: 'nothing' }, 11: { do: 'nothing' }, 12: { do: 'nothing' },
    13: { do: 'press', key: 'right' }, 14: { do: 'on', key: 'right' }, 15: { do: 'press', key: 'down' },
    16: { do: 'on', key: 'down', tap: 'space' }, 17: { do: 'on', key: 'down', tap: 'right' }, 18: { do: 'tap', key: 'up', free: 'down' },
    19: { do: 'press', key: 'right' }, 20: { do: 'press', key: 'down' },
    21: { do: 'on', key: 'down', tap: 'space' }, 22: { do: 'on', key: 'down', tap: 'right' },
    23: { do: 'on', key: 'down' }, 24: { do: 'tap', key: 'up', free: 'down' },
  };

  const metrics = {};
  const t0 = Date.now();
  while (Date.now() - t0 < 120000) {
    const s = await S();
    if (s.hold) { await w(100); continue; }
    if (s.bout) {
      const B = s.bout;
      if (B.id === 'mooring-down') {
        if (B.state === 'place') { await clear(); await goto(B.place); await w(250); continue; }
        if (B.state === 'wind') { if (B.wind < 1) await press('ArrowLeft', true); else await press('ArrowLeft', false); await w(40); continue; }
        if (B.state === 'ready') { await clear(); await w(250); await press('ArrowRight', true); await w(80); continue; }
        if (B.state === 'run') {
          if (!metrics['down-1100'] && B.c >= 15.8) {
            metrics['down-1100'] = await measureStrip();
            await p.screenshot({ path: `${outPre}-1100-down.jpg`, type: 'jpeg', quality: 86 });
            await clear();
            await key('m', 60);
            await w(200);
            continue;
          }
          const n = B.next, e = DO[n];
          if (e && B.c >= n - .12) {
            if (e.do === 'press' || e.do === 'on') await press(K[e.key], true);
          }
        }
        await w(30); continue;
      }
      if (B.id === 'mooring-again') { await key('m', 60); await w(400); continue; }
      if (B.id === 'mooring-noor') {
        if (B.state === 'place') { await clear(); await goto(B.place); await w(250); continue; }
        if (B.state === 'ready') {
          if (!metrics['noor-1100']) {
            await w(250);
            metrics['noor-1100'] = await measureStrip();
            await p.screenshot({ path: `${outPre}-1100-noor.jpg`, type: 'jpeg', quality: 86 });
          }
          await key('m', 60); await w(400); continue;
        }
        await w(150); continue;
      }
      if (B.id === 'mooring-post') {
        if (B.state === 'place') { await clear(); await goto(B.place); await w(250); continue; }
        if (B.state === 'ready') {
          await w(300);
          metrics['post-1100'] = await measureStrip();
          await p.screenshot({ path: `${outPre}-1100-post.jpg`, type: 'jpeg', quality: 86 });
          break;
        }
      }
      await w(100); continue;
    }
    if (s.line && !s.held) { await key('Space', 40); await w(80); continue; }
    await w(100);
  }
  await p.close();
  return metrics;
}

async function runOverlapAndJump(b) {
  const p = await b.newPage({ viewport: { width: 1440, height: 860 } });
  const w = t => p.waitForTimeout(t);
  const ev = (f, a) => p.evaluate(f, a);
  const key = async (k, ms = 60) => { await p.keyboard.down(k); await w(ms); await p.keyboard.up(k); };
  await p.goto('file://' + (process.env.DIST || D) + '?chapter=3');
  await p.waitForFunction(() => window.MARKING?.world, { timeout: 30000 });
  if (await ev(() => !!document.getElementById('open'))) { await w(300); await key('Space'); await w(300); }

  const goto = async x => {
    for (let i = 0; i < 8; i++) {
      const d = x - await ev(() => MARKING.world.b.x);
      if (Math.abs(d) < .22) return;
      const k = d > 0 ? 'ArrowRight' : 'ArrowLeft';
      await p.keyboard.down(k);
      await p.waitForFunction(([x, s]) => (MARKING.world.b.x - x) * s > -.14, [x, Math.sign(d)], { timeout: 15000, polling: 16 }).catch(() => {});
      await p.keyboard.up(k);
      await w(200);
    }
  };

  const notes = {};
  const t0 = Date.now();
  while (Date.now() - t0 < 90000) {
    const s = await ev(() => {
      const M = MARKING, ww = M.world, B = ww.bout, l = M.line, N = ww.people?.Noor;
      return {
        hold: !!ww.hold, x: ww.b.x, z: ww.b.z, nx: N?.b.x ?? null, nz: N?.b.z ?? null,
        line: l && l.text, held: l && l.held, gateTo: M.gate?.to ?? null,
        ch: M.choices.map(c => ({ t: c.text, at: c.at, sx: c.at && ww.spot(c.at) ? ww.apart().find(o => o[0] === c.at)?.[1] : undefined })),
        bout: B && { id: B.id, state: B.state, over: B.over },
        fin: ww.finale?.id || null,
      };
    });
    if (s.hold) { await w(100); continue; }
    if (s.held && s.gateTo != null) { await goto(s.gateTo); await w(200); continue; }
    if (s.bout?.id === 'mooring-rope') { await key('m', 60); await w(300); continue; }
    if (s.fin === 'mooring-short') { await key('m', 60); await w(300); continue; }
    if (s.bout?.id === 'mooring-out') {
      // Capture RIGHT after mooring-out starts (0.08 s into blend, when Noor jumped 3.44 m!)
      await w(80);
      notes.mooringOutJump = await ev(() => ({ b: [MARKING.world.b.x, MARKING.world.b.z], n: [MARKING.world.people.Noor.b.x, MARKING.world.people.Noor.b.z], fade: MARKING.world.people.Noor.b.clip3Fade?.t ?? null }));
      await p.screenshot({ path: `${outPre}-jump-mooring-out.jpg`, type: 'jpeg', quality: 86 });
      break;
    }
    if (s.line && !s.held) { await key('Space', 40); await w(80); continue; }
    if (s.ch.length) {
      const c = s.ch[0];
      if (c.at === 'belt' && /Watch Noor/.test(c.t)) {
        await goto(c.sx);
        await w(250);
        notes.beltOverlap = await ev(() => {
          const b = MARKING.world.b, n = MARKING.world.people.Noor.b;
          return { bx: +b.x.toFixed(2), bz: +b.z.toFixed(2), nx: +n.x.toFixed(2), nz: +n.z.toFixed(2), dist: +Math.hypot(b.x - n.x, b.z - n.z).toFixed(3) };
        });
        await p.screenshot({ path: `${outPre}-overlap-belt.jpg`, type: 'jpeg', quality: 86 });
        await key('Space', 50);
        await w(400);
        continue;
      }
      await key('1', 50); await w(300); continue;
    }
    await w(100);
  }
  await p.close();
  return notes;
}

(async () => {
  const b = process.env.BROWSER_WS
    ? await chromium.connect(process.env.BROWSER_WS)
    : await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const small = await runSmall(b);
  const extra = await runOverlapAndJump(b);
  fs.writeFileSync(outPre + '.json', JSON.stringify({ small, extra }, null, 2));
  console.log('EXTRA DONE', JSON.stringify({ small, extra }));
  await b.close();
})();
