// Saved-game reload check in the middle of stage rounds (G2 second look).
// Starts at ?from=porters, plays painted by keyboard, and reopens the saved game at ?ch=2 in the middle of:
//   1. herring-places (after placing Wen and Mags, while leading Oskar)
//   2. herring-middle (at count >= 3.5, while porters are dancing)
//   3. herring-elbow (at count >= 11.8, while Oskar holds her elbow)
// Then finishes the chapter to the closing card (Restore) and checks positions, scroll, strays, and errors.
// Usage:
//   node run.mjs tool play/tools/c2-reload.cjs /abs/path/out/c2-reload
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const D = path.resolve(__dirname, '../dist/index.html');
const [, , outPre = '/tmp/c2-reload'] = process.argv;

(async () => {
  fs.mkdirSync(path.dirname(outPre), { recursive: true });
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
  await p.goto(baseUrl + '?from=porters');
  await p.waitForFunction(() => window.MARKING?.world, { timeout: 30000 });
  if (await ev(() => !!document.getElementById('open'))) { await w(300); await key('Space'); await w(300); }

  const snapshot = () => ev(() => {
    const M = MARKING, ww = M.world, B = ww.bout;
    const rawSave = (() => { try { return localStorage.getItem('marking-play-2-1'); } catch { return null; } })();
    const parsed = rawSave ? JSON.parse(rawSave) : null;
    const people = {};
    for (const [k, P] of Object.entries(ww.people || {})) {
      people[k] = { x: +P.b.x.toFixed(2), z: +P.b.z.toFixed(2), gone: !!P.gone };
    }
    const sc = document.querySelector('#book .scroll');
    const scrollGap = sc ? Math.round(sc.scrollHeight - sc.scrollTop - sc.clientHeight) : null;
    return {
      url: location.search,
      set: ww.set.id,
      me: { x: +ww.b.x.toFixed(2), z: +ww.b.z.toFixed(2) },
      people,
      shown: { ...(ww.shown || {}) },
      line: M.line ? { text: M.line.text.slice(0, 80), held: !!M.line.held } : null,
      choices: M.choices.map(c => c.text),
      bout: B ? { id: B.id, kind: B.data.kind, state: B.state, i: B.i ?? null, c: B.c ? +B.c.toFixed(2) : null, over: !!B.over } : null,
      music: ww.sound.now(),
      scrollGap,
      savedBout: parsed?.bout || null,
      over: M.over,
    };
  });

  const report = { reloads: [], errs: [], final: null };

  const doReload = async label => {
    await clear();
    await w(800);
    const before = await snapshot();
    await p.screenshot({ path: `${outPre}-${label}-before.jpg`, type: 'jpeg', quality: 84 });
    console.log('RELOAD BEFORE', label, JSON.stringify({ me: before.me, bout: before.bout, savedBout: before.savedBout, scrollGap: before.scrollGap }));

    await p.goto(baseUrl + '?ch=2');
    await p.waitForFunction(() => window.MARKING?.world, { timeout: 30000 });
    await w(500);
    const hadOpen = await ev(() => !!document.getElementById('open'));
    if (hadOpen) {
      await key('Space');
      await w(500);
    }
    await w(600);
    const after = await snapshot();
    await p.screenshot({ path: `${outPre}-${label}-after.jpg`, type: 'jpeg', quality: 84 });
    console.log('RELOAD AFTER ', label, JSON.stringify({ hadOpen, me: after.me, bout: after.bout, scrollGap: after.scrollGap, music: after.music, errs: errs.length }));
    report.reloads.push({ label, hadOpen, before, after, errsSoFar: [...errs] });
  };

  const S = () => ev(() => {
    const M = MARKING, ww = M.world, B = ww.bout, l = M.line;
    return {
      hold: !!ww.hold, set: ww.set.id, x: ww.b.x,
      line: l && l.text, held: l && l.held, tags: l && l.tags,
      ch: M.choices.map(c => ({ t: c.text, at: c.at, do: c.do, dec: !!c.decision, sx: c.at && ww.spot(c.at) ? ww.apart().find(o => o[0] === c.at)?.[1] : undefined })),
      bout: B && {
        id: B.id, k: B.data.kind, state: B.state, i: B.i, over: B.over, auto: !!B.auto,
        place: B.place?.x, c: B.c, next: B.next?.(),
        hang: B.hang && { n: B.hang.n, what: B.hang.what, key: B.hang.key, t: B.hang.t },
        lost: B.lost,
        want: B.now_ && ww.set.marks[B.now_.mark].x,
      },
      fin: ww.finale && ww.finale.id,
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

  const K = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', space: 'Space' };
  const DO = {
    1: ['press', 'right'], 2: ['on', 'right'], 3: ['on', 'right'], 4: ['on', 'right'], 5: ['on', 'right'], 6: ['free', 'right'],
    7: ['tap', 'up'], 8: ['tap', 'down'],
    9: ['press', 'left'], 10: ['on', 'left'], 11: ['on', 'left'], 12: ['on', 'left'], 13: ['nothing'],
  };

  const doneReloads = {};

  const phrase = async id => {
    const first = await ev(() => MARKING.world.bout?.c0);
    for (let i = 0; i < 4000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (id === 'herring-middle' && !doneReloads.middle && B.state === 'run' && B.c >= 3.5) {
        doneReloads.middle = 1;
        await doReload('2-mid-herring-middle');
        return;
      }
      if (id === 'herring-elbow' && !doneReloads.elbow && B.state === 'run' && B.c >= 11.8) {
        doneReloads.elbow = 1;
        await doReload('3-mid-herring-elbow');
        return;
      }
      if (B.auto) { await w(100); continue; }
      if (B.state === 'place') { await clear(); await goto(B.place); await w(300); continue; }
      if (B.state === 'ready') {
        await w(400);
        const [d, k] = DO[first];
        await press(K[k], true);
        if (d === 'tap') { await w(60); await press(K[k], false); }
        await w(100);
        continue;
      }
      if (B.state === 'run' && !B.lost) {
        const n = B.next, e = DO[n];
        if (e && B.hang) {
          if (B.hang.what === 'early') await press(K[B.hang.key], true);
          else if (B.hang.t > .5) {
            if (e[0] === 'nothing') await clear();
            else if (e[0] === 'tap') await key(K[e[1]], 40);
            else await press(K[e[1]], e[0] !== 'free');
          }
        } else if (e && B.c >= n - .1) {
          if (e[0] === 'tap') await key(K[e[1]], 40);
          else if (e[0] === 'nothing') await clear();
          else if (e[0] === 'free') await press(K[e[1]], false);
          else await press(K[e[1]], true);
        }
      }
      if (B.lost) await clear();
      await w(25);
    }
    await clear();
  };

  const t0 = Date.now();
  let last = '';
  const asked = {};

  try {
    while (Date.now() - t0 < 240000) {
      if (errs.some(e => /^ERR/.test(e))) { console.log('PAGE ERROR'); break; }
      const s = await S();
      if (s.over) break;
      if (s.hold) { await w(120); continue; }
      if (s.fin) { await w(200); continue; }
      if (s.bout) {
        const B = s.bout;
        if (last !== B.id) { last = B.id; console.log('round', B.id); }
        if (B.over || B.auto) { await w(180); continue; }
        if (B.k === 'phrase') await phrase(B.id);
        else {
          if (B.id === 'herring-places' && B.i === 2 && !doneReloads.places) {
            doneReloads.places = 1;
            await doReload('1-mid-herring-places');
            continue;
          }
          await goto(B.want);
          await w(350);
          await key('Space');
          await w(500);
        }
        continue;
      }
      if (s.line && !s.held) {
        last = s.line;
        await key('Space', 40);
        await w(120);
        continue;
      }
      if (s.ch.length) {
        const c = s.ch.find(x => /Restore/.test(x.t)) || s.ch[0];
        const i = s.ch.indexOf(c);
        if ((asked[c.t] = (asked[c.t] || 0) + 1) > 6) { console.log('STUCK'); break; }
        last = c.t;
        await w(450);
        if (c.sx != null) {
          await goto(c.sx);
          await w(400);
          if (c.dec) { await key('Space'); await w(2200); await key('Space', 2600); }
          else if (c.do === 'hold') { await key('Space', 950); await w(250); }
          else await key('Space');
        } else await key(String(i + 1));
        await w(750);
        continue;
      }
      await w(200);
    }
    await w(3500);
    report.final = await snapshot();
    await p.screenshot({ path: `${outPre}-final.jpg`, type: 'jpeg', quality: 84 });
  } catch (e) {
    console.log('FAIL', e.message.slice(0, 400));
  }

  report.errs = [...new Set(errs)];
  fs.writeFileSync(outPre + '.json', JSON.stringify(report, null, 2));
  console.log('DONE reloads:', report.reloads.length, 'over:', report.final?.over, 'herring:', await ev(() => MARKING.tale.get('herring')), 'errors:', report.errs);
  await b.close();
})();
