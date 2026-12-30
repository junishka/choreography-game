// Saved-game reload-in-the-middle test for chapter three (G1 look).
// Plays from ?chapter=3 into the middle of the floor scene, then reloads at the plain ?ch=3 address (no chapter=3, no from=)
// at THREE places:
//   1. Middle of floor between rounds (barefoot, coat off, after mooring-down)
//   2. Inside mooring-again (mid-round at count >= 20.5, helmet off, barefoot, coat off)
//   3. Inside mooring-noor (mid-round at count >= 9.5, Noor as post, barefoot, coat off)
// Then plays on to the closing card to confirm the resumed game finishes cleanly.
//   node run.mjs tool play/tools/c3-reload.cjs /abs/path/out/c3-reload
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const D = path.resolve(__dirname, '../dist/index.html');
const [, , outPre = '/tmp/c3-reload'] = process.argv;

(async () => {
  const b = process.env.BROWSER_WS
    ? await chromium.connect(process.env.BROWSER_WS)
    : await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 860 } });
  const errs = [];
  p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GL Driver Message|READ-usage/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', e => errs.push('ERR ' + e.stack.slice(0, 600)));

  const w = t => p.waitForTimeout(t);
  const ev = (f, a) => p.evaluate(f, a);
  const key = async (k, ms = 60) => { await p.keyboard.down(k); await w(ms); await p.keyboard.up(k); };
  const down = {};
  const press = async (k, on) => { if (!!down[k] === on) return; down[k] = on; await p.keyboard[on ? 'down' : 'up'](k); };
  const clear = async () => { for (const k in down) await press(k, false); };

  const baseUrl = 'file://' + (process.env.DIST || D);
  await p.goto(baseUrl + '?chapter=3');
  await p.waitForFunction(() => window.MARKING?.world, { timeout: 30000 });
  if (await ev(() => !!document.getElementById('open'))) { await w(350); await key('Space'); await w(350); }

  const snapshot = () => ev(() => {
    const M = MARKING, ww = M.world, B = ww.bout, N = ww.people?.Noor;
    const rawSave = (() => { try { return localStorage.getItem('marking-play-3-1'); } catch { return null; } })();
    const parsed = rawSave ? JSON.parse(rawSave) : null;
    return {
      url: location.search,
      set: ww.set.id,
      x: +ww.b.x.toFixed(3), z: +ww.b.z.toFixed(3), face: +ww.b.face.toFixed(3),
      nx: N ? +N.b.x.toFixed(3) : null, nz: N ? +N.b.z.toFixed(3) : null,
      nface: N ? +N.b.face.toFixed(3) : null, ngone: N ? !!N.gone : null,
      wearing: ww.wearing(),
      shown: { ...(ww.shown || {}) },
      line: M.line ? { text: M.line.text, held: !!M.line.held, tags: M.line.tags } : null,
      choices: M.choices.map(c => c.text),
      bout: B ? { id: B.id, k: B.data.kind, state: B.state, c: B.c ? +B.c.toFixed(2) : null, over: !!B.over } : null,
      music: ww.sound.now(),
      stage: M.tale.get('c03_stage'),
      sure: M.tale.get('sure_mooring_noor'),
      savedKey: rawSave ? { len: rawSave.length, set: parsed?.place?.set, shown: parsed?.place?.shown, people: parsed?.people, bout: parsed?.bout, me: parsed?.place?.me } : null,
      glFigs: Object.keys(ww.figs3 || {}),
      hasOpen: !!document.getElementById('open'),
      over: M.over,
    };
  });

  const report = { reloads: [], errs: [], final: null };

  const doReload = async label => {
    await clear();
    await w(800); // allow periodic 0.5 s save() to flush
    const before = await snapshot();
    await p.screenshot({ path: `${outPre}-${label}-before.jpg`, type: 'jpeg', quality: 84 });
    console.log('RELOAD BEFORE', label, JSON.stringify({ set: before.set, x: before.x, nx: before.nx, wearing: before.wearing, shown: before.shown, bout: before.bout, line: before.line?.text?.slice(0, 50) }));

    // Navigate to plain ?ch=3 address WITHOUT chapter=3 or from=
    await p.goto(baseUrl + '?ch=3');
    await p.waitForFunction(() => window.MARKING?.world, { timeout: 30000 });
    await w(400);
    const hadOpen = await ev(() => !!document.getElementById('open'));
    if (hadOpen) {
      await p.screenshot({ path: `${outPre}-${label}-open.jpg`, type: 'jpeg', quality: 84 });
      await key('Space');
      await w(500);
    }
    await w(500);
    const after = await snapshot();
    await p.screenshot({ path: `${outPre}-${label}-after.jpg`, type: 'jpeg', quality: 84 });
    console.log('RELOAD AFTER ', label, JSON.stringify({ hadOpen, set: after.set, x: after.x, nx: after.nx, wearing: after.wearing, shown: after.shown, bout: after.bout, line: after.line?.text?.slice(0, 50), errs: errs.length }));
    report.reloads.push({ label, hadOpen, before, after, errsSoFar: [...errs] });
  };

  const S = () => ev(() => {
    const M = MARKING, ww = M.world, B = ww.bout, l = M.line;
    return {
      hold: !!ww.hold, set: ww.set.id, x: ww.b.x, nx: ww.people?.Noor?.b.x ?? null,
      line: l && l.text, held: l && l.held, tags: l && l.tags, gateTo: M.gate?.to ?? null,
      ch: M.choices.map(c => ({ t: c.text, at: c.at, do: c.do, dec: !!c.decision, sx: c.at && ww.spot(c.at) ? ww.apart().find(o => o[0] === c.at)?.[1] : undefined })),
      bout: B && {
        id: B.id, k: B.data.kind, state: B.state, over: B.over, auto: !!B.auto,
        place: B.startAt?.x ?? B.ps?.x ?? null, c: B.c, c0: B.c0, c1: B.c1, next: B.next?.(),
        hang: B.hang && (typeof B.hang === 'object' ? { n: B.hang.n, what: B.hang.what, key: B.hang.key, t: B.hang.t } : true),
        wind: B.wind ?? 0, L: B.L ?? null, stopStage: !!B.stopStage,
      },
      fin: ww.finale && ww.finale.id, over: M.over,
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
      await w(240);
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

  const doneReloads = {};
  const playPhrase = async id => {
    for (let i = 0; i < 6000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (id === 'mooring-again' && !doneReloads.again && B.state === 'run' && B.c >= 20.6) {
        doneReloads.again = 1;
        await doReload('2-in-mooring-again');
        return; // re-enter outer loop to play the reloaded round cleanly
      }
      if (id === 'mooring-noor' && !doneReloads.noor && B.state === 'run' && B.c >= 9.6) {
        doneReloads.noor = 1;
        await doReload('3-in-mooring-noor');
        return;
      }
      if (B.auto) { await w(100); continue; }
      if (B.state === 'place') { await clear(); await goto(B.place); await w(300); continue; }
      if (B.state === 'wind') {
        if (B.wind < 1) await press('ArrowLeft', true); else await press('ArrowLeft', false);
        await w(40); continue;
      }
      if (B.state === 'ready') {
        await clear(); await w(250);
        const e = DO[B.c0];
        if (e.do === 'tap') { await key(K[e.key], 55); await w(120); }
        else { await press(K[e.key], true); await w(80); }
        continue;
      }
      if (B.state === 'run') {
        const n = B.next, e = DO[n];
        if (e && B.c >= n - .25) {
          for (const prevK of ['ArrowLeft', 'ArrowRight', 'ArrowDown', 'Space']) {
            if (!down[prevK]) continue;
            if (e.key && K[e.key] === prevK && (e.do === 'press' || e.do === 'on')) continue;
            if (e.do === 'free' && K[e.key] === prevK) continue;
            await press(prevK, false);
          }
        }
        if (B.hang && e && B.hang.t > .4) {
          if (e.tap) { await press(K[e.key], true); await w(70); await key(K[e.tap], 55); }
          else if (B.hang.what === 'early') await press(K[B.hang.key], true);
          else if (e.do === 'nothing' || e.do === 'free') await clear();
          else if (e.do === 'tap') { if (e.free) await press(K[e.free], false); await key(K[e.key], 55); }
          else await press(K[e.key], true);
        } else if (e && B.c >= n - .12) {
          if (e.tap) { await press(K[e.key], true); await w(35); await key(K[e.tap], 55); }
          else if (e.do === 'nothing') await clear();
          else if (e.do === 'free') await press(K[e.key], false);
          else if (e.do === 'tap') { if (e.free) await press(K[e.free], false); await key(K[e.key], 55); }
          else await press(K[e.key], true);
        } else if (n > B.c1 && B.c1 !== 6) await clear();
      }
      await w(25);
    }
    await clear();
  };

  const playRope = async id => {
    for (let i = 0; i < 4000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      const d = s.x - (s.nx ?? 6.5), target = (s.nx ?? 6.5) + B.L * .94;
      if (B.stopStage) {
        await press('Shift', false);
        if (d < B.L * .90) { await press('Space', false); await press('ArrowLeft', false); await press('ArrowRight', true); }
        else { await press('ArrowLeft', false); await press('ArrowRight', false); await press('Space', true); }
      } else {
        const diff = target - s.x;
        await press('Shift', B.L < 3.5);
        if (diff > .16) { await press('ArrowLeft', false); await press('ArrowRight', true); }
        else if (diff < -.16) { await press('ArrowRight', false); await press('ArrowLeft', true); }
        else { await press('ArrowLeft', false); await press('ArrowRight', false); }
      }
      await w(60);
    }
    await clear();
  };

  const playPost = async id => {
    for (let i = 0; i < 3000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.state === 'place') { await clear(); await goto(B.place); await w(250); continue; }
      if (B.state === 'ready') { await w(250); await key('Space', 60); await w(120); continue; }
      if (B.state === 'run') {
        if (B.c >= 6.5 && B.c <= 8.6) await press('Space', true);
        else if (B.c > 8.6) await press('Space', false);
      }
      await w(35);
    }
    await clear();
  };

  const P = [/door/, /egg cup/, /envelope/, /didn/, /Give it/, /Restore/];
  const t0 = Date.now();
  let last = '', asked = {};
  try {
    while (Date.now() - t0 < 540000) {
      if (errs.some(e => /^ERR/.test(e))) { console.log('PAGE ERROR'); break; }
      const s = await S();
      if (s.over) break;
      if (s.hold) { await w(120); continue; }
      if (s.held && s.gateTo != null) { await goto(s.gateTo); await w(250); continue; }
      if (s.fin) { await w(180); continue; }
      if (s.bout) {
        const B = s.bout;
        if (B.over || B.auto) { await w(180); continue; }
        if (B.k === 'phrase3') await playPhrase(B.id);
        else if (B.k === 'rope') await playRope(B.id);
        else if (B.k === 'post') await playPost(B.id);
        continue;
      }
      if (s.line && !s.held) {
        // Reload Point 1: middle of floor scene between mooring-down and mooring-again (after Boots off, then. and after helmet-off!)
        if (!doneReloads.floorMid && /what does Piet do, while I'm down there/i.test(s.line)) {
          doneReloads.floorMid = 1;
          await doReload('1-floor-between-rounds');
          continue;
        }
        await key('Space', 40); await w(110); continue;
      }
      if (s.ch.length) {
        const c = P.map(r => s.ch.find(c => r.test(c.t))).find(Boolean) || s.ch[0];
        const idx = s.ch.indexOf(c);
        if (last === c.t && (asked[c.t] = (asked[c.t] || 0) + 1) > 8) { console.log('STUCK', c.t); break; }
        last = c.t;
        await w(350);
        if (c.sx != null) {
          await goto(c.sx); await w(300);
          if (c.dec) { await key('Space', 50); await w(1000); await key('Space', 2200); }
          else if (c.do === 'hold') { await key('Space', 850); await w(250); }
          else await key('Space', 50);
        } else await key(String(idx + 1), 50);
        await w(500); continue;
      }
      await w(180);
    }
    await w(3200);
  } catch (e) {
    console.log('FAIL', e.message.slice(0, 400));
  }

  report.final = await snapshot();
  report.errs = [...new Set(errs)];
  fs.writeFileSync(outPre + '.json', JSON.stringify(report, null, 2));
  console.log('RELOAD TEST DONE. reloads:', report.reloads.length, 'over:', report.final.over, 'errs:', report.errs);
  await b.close();
})();
