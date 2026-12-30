// Point 5 probe: run the start of herring-across ten times painted on the chip, using drive2's exact
// keyboard pacing, and count how many times Casimir slides fast into place.
// Usage:
//   node run.mjs tool play/tools/c2-across10.cjs /abs/path/out/across10 10
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const D = path.resolve(__dirname, '../dist/index.html');
const [, , outDir = '/tmp/c2-across10', countStr = '10'] = process.argv;
const RUNS = Math.max(1, parseInt(countStr, 10) || 10);

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const b = process.env.BROWSER_WS
    ? await chromium.connect(process.env.BROWSER_WS)
    : await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });

  const results = [];
  let savedSlideShot = false;
  let savedCleanShot = false;

  for (let runIdx = 1; runIdx <= RUNS; runIdx++) {
    const p = await b.newPage({ viewport: { width: 1440, height: 860 } });
    const errs = [];
    p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GL Driver Message|READ-usage/.test(m.text())) errs.push(m.text()); });
    p.on('pageerror', e => errs.push('ERR ' + e.stack.slice(0, 600)));

    await p.goto('file://' + (process.env.DIST || D) + '?chapter=2');
    await p.waitForFunction(() => window.MARKING?.world, { timeout: 30000 });
    const w = t => p.waitForTimeout(t);
    const ev = (f, a) => p.evaluate(f, a);
    const key = async (k, ms = 60) => { await p.keyboard.down(k); await w(ms); await p.keyboard.up(k); };
    const down = {};
    const press = async (k, on) => { if (!!down[k] === on) return; down[k] = on; await p.keyboard[on ? 'down' : 'up'](k); };
    const clear = async () => { for (const k in down) await press(k, false); };

    if (await ev(() => !!document.getElementById('open'))) {
      await w(250);
      await key('Space');
      await w(250);
    }

    // Instrument herring-across Casimir movement every frame.
    await ev(() => {
      const W = MARKING.world;
      const log = window.__ac = {
        started: false,
        startDist: null,
        atReadyDist: null,
        atWaitDist: null,
        atRunDist: null,
        atRunFade: false,
        reachedBeforeRun: false,
        peakSpeed: 0,
        peakFadeSpeed: 0,
        maxStepCm: 0,
        fadeStartPos: null,
        fadeTargetPos: null,
        fadeDist: 0,
        samples: [],
      };
      const up = W.update.bind(W);
      let prevX = null;
      let prevZ = null;
      let prevT = null;
      let sawReady = false;
      let sawWait = false;
      let sawRun = false;

      W.update = dt => {
        up(dt);
        const B = W.bout;
        if (!B || B.id !== 'herring-across' || !W.people?.Casimir) return;
        const C = W.people.Casimir.b;
        const q = B.by?.place;
        if (!q) return;
        const dist = Math.hypot(C.x - q.x, C.z - q.z);
        if (!log.started) {
          log.started = true;
          log.startDist = +dist.toFixed(3);
          log.startCas = [+C.x.toFixed(3), +C.z.toFixed(3)];
          log.targetCas = [+q.x.toFixed(3), +q.z.toFixed(3)];
          log.beritAtStart = [+W.b.x.toFixed(3), +W.b.z.toFixed(3)];
          log.watchAliveAtStart = !!(W.watch && !W.watch.gone);
        }
        if (B.state === 'ready' && !sawReady) { sawReady = true; log.atReadyDist = +dist.toFixed(3); }
        if (B.state === 'wait' && !sawWait) { sawWait = true; log.atWaitDist = +dist.toFixed(3); }
        if (!sawRun && dist < .12) log.reachedBeforeRun = true;
        if (B.state === 'run' && !sawRun) {
          sawRun = true;
          log.atRunDist = +dist.toFixed(3);
          log.atRunFade = !!C.clipFade;
          if (C.clipFade) {
            const fx = C.clipFade.from[0] / 1000;
            const fz = C.clipFade.from[2] / 1000;
            log.fadeStartPos = [+fx.toFixed(3), +fz.toFixed(3)];
            log.fadeTargetPos = [+q.x.toFixed(3), +q.z.toFixed(3)];
            log.fadeDist = +Math.hypot(fx - q.x, fz - q.z).toFixed(3);
          }
        }
        const px = C.pose[0] / 1000;
        const pz = C.pose[2] / 1000;
        if (prevX != null && dt > 1e-4) {
          const step = Math.hypot(px - prevX, pz - prevZ);
          const spd = step / dt;
          if (spd > log.peakSpeed) log.peakSpeed = +spd.toFixed(2);
          if (C.clipFade && spd > log.peakFadeSpeed) log.peakFadeSpeed = +spd.toFixed(2);
          if (step * 100 > log.maxStepCm) log.maxStepCm = +(step * 100).toFixed(2);
        }
        prevX = px;
        prevZ = pz;
        prevT = W.t;
        if (log.samples.length < 300) {
          log.samples.push({
            t: +W.t.toFixed(3),
            st: B.state,
            c: +B.c.toFixed(2),
            x: +px.toFixed(3),
            z: +pz.toFixed(3),
            dist: +dist.toFixed(3),
            hasPath: !!W.people.Casimir.path,
            hasClip: !!C.clip,
            fadeT: C.clipFade ? +C.clipFade.t.toFixed(3) : null,
          });
        }
      };
    });

    const S = () => ev(() => {
      const M = MARKING, ww = M.world, B = ww.bout, l = M.line;
      return {
        hold: !!ww.hold, set: ww.set.id, x: ww.b.x,
        line: l && l.text, held: l && l.held, tags: l && l.tags,
        ch: M.choices.map(c => ({ t: c.text, at: c.at, do: c.do, sx: c.at && ww.spot(c.at) ? ww.apart().find(o => o[0] === c.at)?.[1] : undefined })),
        bout: B && { id: B.id, k: B.data.kind, state: B.state, over: B.over, c: B.c, part: B.i, hang: B.hang?.t, place: B.place?.x, fadeT: ww.people?.Casimir?.b.clipFade?.t ?? null },
        fin: ww.finale && ww.finale.id,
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
        await w(350);
      }
    };

    let last = '';
    const t0 = Date.now();
    let doneAcross = false;

    while (Date.now() - t0 < 90000 && !doneAcross) {
      const s = await S();
      if (s.hold) { await w(120); continue; }
      if (s.fin) { await w(200); continue; }
      if (s.bout?.id === 'herring-rise') {
        const want = c => 'Arrow' + (c < 3 || c >= 4 && c < 5 ? 'Down' : 'Up');
        let k = null;
        while (true) {
          const rs = await ev(() => {
            const ww = MARKING.world, B = ww.bout;
            return B?.data.kind === 'rise' && !B.over && !ww.hold ? { state: B.state, c: B.c, part: B.i, hang: B.hang?.t } : null;
          });
          if (!rs) break;
          const c = rs.state === 'run' ? rs.c : 1;
          const n = rs.hang > .5 ? want([1, 3, 4, 5][rs.part]) : want(Math.max(1, c - .05));
          if (n !== k || rs.state === 'ready') {
            if (k && k !== n) await press(k, false);
            await press(n, true);
            k = n;
          }
          await w(20);
        }
        await w(150);
        await clear();
        continue;
      }
      if (s.bout?.id === 'herring-across') {
        let shotPre = false;
        let shotMid = false;
        let shotPost = false;
        for (let i = 0; i < 600; i++) {
          const a = await S();
          const B = a.bout;
          if (!B || B.id !== 'herring-across' || B.over) break;
          if (B.state === 'place') { await clear(); await goto(B.place); await w(300); continue; }
          if (B.state === 'ready') {
            if (!savedSlideShot && !shotPre) {
              shotPre = true;
              await p.screenshot({ path: path.join(outDir, `run${runIdx}-ready.jpg`), type: 'jpeg', quality: 84 });
            }
            // Match drive2.cjs exactly: wait 500 ms in ready then press right.
            await w(500);
            await press('ArrowRight', true);
            await w(60);
            continue;
          }
          if (B.state === 'run') {
            if (B.fadeT != null && B.fadeT > .12 && B.fadeT < .42 && !savedSlideShot && !shotMid) {
              shotMid = true;
              await p.screenshot({ path: path.join(outDir, `run${runIdx}-slide-mid.jpg`), type: 'jpeg', quality: 84 });
            }
            if (B.c >= 2.2) {
              if (!savedSlideShot && shotMid && !shotPost) {
                shotPost = true;
                savedSlideShot = true;
                await p.screenshot({ path: path.join(outDir, `run${runIdx}-settled.jpg`), type: 'jpeg', quality: 84 });
              } else if (!savedCleanShot && !shotMid && !shotPost) {
                shotPost = true;
                savedCleanShot = true;
                await p.screenshot({ path: path.join(outDir, `run${runIdx}-clean-c2.jpg`), type: 'jpeg', quality: 84 });
              }
              doneAcross = true;
              break;
            }
          }
          await w(20);
        }
        await clear();
        break;
      }
      if (s.line && !s.held) {
        if (s.line !== last) {
          last = s.line;
          if (s.tags?.act || s.tags?.scene || s.tags?.object || s.tags?.hold || s.tags?.move) await w(1300);
        }
        await key('Space', 40);
        await w(110);
        continue;
      }
      if (s.ch.length) {
        const c = s.ch[0];
        last = c.t;
        await w(600);
        if (c.sx != null) { await goto(c.sx); await w(500); await key('Space'); }
        else await key('1');
        await w(900);
        continue;
      }
      await w(200);
    }

    const ac = await ev(() => window.__ac);
    const slid = ac.fadeDist > .25 || ac.peakFadeSpeed > 2.2;
    const row = {
      run: runIdx,
      slid,
      startDist: ac.startDist,
      atReadyDist: ac.atReadyDist,
      atWaitDist: ac.atWaitDist,
      atRunDist: ac.atRunDist,
      reachedBeforeRun: ac.reachedBeforeRun,
      atRunFade: ac.atRunFade,
      fadeDist: ac.fadeDist,
      peakSpeed: ac.peakSpeed,
      peakFadeSpeed: ac.peakFadeSpeed,
      maxStepCm: ac.maxStepCm,
      startCas: ac.startCas,
      targetCas: ac.targetCas,
      beritAtStart: ac.beritAtStart,
      errs,
    };
    results.push(row);
    console.log(`run ${runIdx}/${RUNS}:`, JSON.stringify(row));
    await p.close();
  }

  const slidCount = results.filter(r => r.slid).length;
  const out = { runs: RUNS, slidCount, results };
  fs.writeFileSync(path.join(outDir, 'across10.json'), JSON.stringify(out, null, 2));
  console.log('SUMMARY', `slid ${slidCount} of ${RUNS}`);
  await b.close();
})();
