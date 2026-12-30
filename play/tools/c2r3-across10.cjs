// Ten starts of herring-across painted on the chip: measures largest step of ANY joint (all 18 joints)
// of Berit and Casimir in the first frames of place, ready, wait, and run, plus peak clipFade speed and
// Casimir's foot clearance vs the telephone at the end of run 1.
// Usage:
//   node run.mjs tool play/tools/c2r3-across10.cjs /abs/path/out/work/c2-across10 10
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const D = path.resolve(__dirname, '../dist/index.html');
const [, , outDir = '/tmp/c2r3-across10', countStr = '10'] = process.argv;
const RUNS = Math.max(1, parseInt(countStr, 10) || 10);

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const b = process.env.BROWSER_WS
    ? await chromium.connect(process.env.BROWSER_WS)
    : await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });

  const results = [];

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
      await w(200);
      await key('Space');
      await w(200);
    }

    await ev(() => {
      const W = MARKING.world;
      const ALL_JOINTS = ['pelvis', 'head', 'lShoulder', 'rShoulder', 'lElbow', 'rElbow', 'lWrist', 'rWrist', 'lHand', 'rHand', 'lKnee', 'rKnee', 'lAnkle', 'rAnkle', 'lHeel', 'rHeel', 'lToe', 'rToe'];
      const F = window.__ft = {};
      let ftPrev = performance.now();
      const tickFps = n => {
        const d = n - ftPrev; ftPrev = n;
        const k = W.set.id + (W.bout ? ':' + W.bout.id : '');
        const r = F[k] ||= { n: 0, late: 0, worst: 0, ms: 0 };
        r.n++; r.ms += d; if (d > 20) r.late++; if (d > r.worst) r.worst = d;
        requestAnimationFrame(tickFps);
      };
      requestAnimationFrame(tickFps);

      const log = window.__ac = {
        started: false,
        startDist: null,
        atReadyDist: null,
        atRunDist: null,
        atRunFade: false,
        reachedBeforeRun: false,
        peakPelvisSpd: 0,
        peakFadeSpd: 0,
        maxPelvisStepCm: 0,
        maxJointStepCm: 0,
        maxJointInfo: null,
        runFirst10MaxJointCm: 0,
        runFirst10Info: null,
        runFirst10MaxPelvisCm: 0,
        casMaxFootX: -99,
        phoneX: null,
      };
      const snap = body => {
        const I = W.m.i, o = {};
        for (const j of ALL_JOINTS) { const idx = I[j] * 3; o[j] = [body.pose[idx] / 1000, body.pose[idx + 1] / 1000, body.pose[idx + 2] / 1000]; }
        return o;
      };
      let prev = null;
      let sawReady = false, sawRun = false, runFrames = 0;
      const up = W.update.bind(W);
      W.update = dt => {
        up(dt);
        const B = W.bout;
        if (!B || B.id !== 'herring-across' || !W.people?.Casimir) {
          if (W.set.id === 'vold-studio' && W.people?.Casimir) {
            prev = { Berit: snap(W.b), Casimir: snap(W.people.Casimir.b) };
          }
          return;
        }
        const C = W.people.Casimir.b;
        const q = B.by?.place;
        if (!q) return;
        const cur = { Berit: snap(W.b), Casimir: snap(C) };
        const dist = Math.hypot(C.x - q.x, C.z - q.z);
        if (!log.started) {
          log.started = true;
          log.startDist = +dist.toFixed(3);
          log.watchAliveAtStart = !!(W.watch && !W.watch.gone);
        }
        if (B.state === 'ready' && !sawReady) { sawReady = true; log.atReadyDist = +dist.toFixed(3); }
        if (!sawRun && dist < .12) log.reachedBeforeRun = true;
        if (B.state === 'run' && !sawRun) { sawRun = true; log.atRunDist = +dist.toFixed(3); log.atRunFade = !!C.clipFade; }
        if (sawRun) runFrames++;

        if (prev && dt > 1e-4) {
          for (const who of ['Berit', 'Casimir']) {
            const c0 = prev[who], c1 = cur[who];
            const pelM = Math.hypot(c1.pelvis[0] - c0.pelvis[0], c1.pelvis[1] - c0.pelvis[1], c1.pelvis[2] - c0.pelvis[2]);
            const pelSpd = pelM / dt;
            if (who === 'Casimir') {
              if (pelSpd > log.peakPelvisSpd) log.peakPelvisSpd = +pelSpd.toFixed(2);
              if (C.clipFade && pelSpd > log.peakFadeSpd) log.peakFadeSpd = +pelSpd.toFixed(2);
              if (pelM * 100 > log.maxPelvisStepCm) log.maxPelvisStepCm = +(pelM * 100).toFixed(2);
            }
            if (sawRun && runFrames <= 10 && pelM * 100 > log.runFirst10MaxPelvisCm) {
              log.runFirst10MaxPelvisCm = +(pelM * 100).toFixed(2);
            }
            for (const j of ALL_JOINTS) {
              const jm = Math.hypot(c1[j][0] - c0[j][0], c1[j][1] - c0[j][1], c1[j][2] - c0[j][2]);
              const cm = +(jm * 100).toFixed(2);
              if (cm > log.maxJointStepCm) {
                log.maxJointStepCm = cm;
                log.maxJointInfo = { who, joint: j, cm, spd: +(jm / dt).toFixed(1), state: B.state, c: +B.c.toFixed(2), fade: !!(who === 'Casimir' ? C.clipFade : W.b.clipFade), runFrame: sawRun ? runFrames : 0 };
              }
              if (sawRun && runFrames <= 10 && cm > log.runFirst10MaxJointCm) {
                log.runFirst10MaxJointCm = cm;
                log.runFirst10Info = { who, joint: j, cm, spd: +(jm / dt).toFixed(1), c: +B.c.toFixed(2), runFrame: runFrames, fade: !!(who === 'Casimir' ? C.clipFade : W.b.clipFade) };
              }
            }
          }
        }
        if (W.set.at?.phone) {
          log.phoneX = W.set.at.phone.x;
          for (const fj of ['lToe', 'rToe', 'lHeel', 'rHeel']) {
            if (cur.Casimir[fj][0] > log.casMaxFootX) log.casMaxFootX = +cur.Casimir[fj][0].toFixed(3);
          }
        }
        prev = cur;
      };
    });

    const S = () => ev(() => {
      const M = MARKING, ww = M.world, B = ww.bout, l = M.line;
      return {
        hold: !!ww.hold, set: ww.set.id, x: ww.b.x,
        line: l && l.text, held: l && l.held, tags: l && l.tags,
        ch: M.choices.map(c => ({ t: c.text, at: c.at, do: c.do, sx: c.at && ww.spot(c.at) ? ww.apart().find(o => o[0] === c.at)?.[1] : undefined })),
        bout: B && { id: B.id, k: B.data.kind, state: B.state, over: B.over, c: B.c, part: B.i, hang: B.hang?.t, place: B.place?.x },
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

    while (Date.now() - t0 < 100000 && !doneAcross) {
      const s = await S();
      if (s.hold) { await w(100); continue; }
      if (s.fin) { await w(180); continue; }
      if (s.bout?.id === 'herring-rise') {
        const want = c => 'Arrow' + (c < 3 || c >= 4 && c < 5 ? 'Down' : 'Up');
        let k = null;
        while (true) {
          const rs = await ev(() => {
            const ww = MARKING.world, B = ww.bout;
            return B?.data.kind === 'rise' && !B.over && !ww.hold ? { state: B.state, c: B.c, part: B.i, hang: B.hang?.t } : null;
          });
          if (!rs) break;
          if (rs.state === 'sit') { await w(50); continue; }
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
        const targetC = runIdx === 1 ? 6.5 : 2.2;
        for (let i = 0; i < 800; i++) {
          const a = await S(), B = a.bout;
          if (!B || B.id !== 'herring-across' || B.over) break;
          if (B.state === 'place') { await clear(); await goto(B.place); await w(300); continue; }
          if (B.state === 'ready') {
            await w(500);
            await press('ArrowRight', true);
            await w(60);
            continue;
          }
          if (B.state === 'run') {
            if (B.c >= 5.9) await press('ArrowRight', false);
            if (B.c >= targetC) { doneAcross = true; break; }
          }
          await w(20);
        }
        await clear();
        break;
      }
      if (s.line && !s.held) {
        if (s.line !== last) {
          last = s.line;
          if (s.tags?.act || s.tags?.scene || s.tags?.object || s.tags?.hold || s.tags?.move) await w(1200);
        }
        await key('Space', 40);
        await w(100);
        continue;
      }
      if (s.ch.length) {
        const c = s.ch[0];
        last = c.t;
        await w(550);
        if (c.sx != null) { await goto(c.sx); await w(450); await key('Space'); }
        else await key('1');
        await w(800);
        continue;
      }
      await w(180);
    }

    const ac = await ev(() => ({
      ac: window.__ac,
      fps: Object.fromEntries(Object.entries(window.__ft).map(([k, r]) => [k, [Math.round(1000 * r.n / r.ms), r.late, Math.round(r.worst), Math.round(r.ms / 1000)]])),
    }));
    const row = { run: runIdx, ...ac.ac, fps: ac.fps['vold-studio:herring-across'] || null, errs };
    results.push(row);
    console.log(`run ${runIdx}/${RUNS}:`, JSON.stringify(row));
    await p.close();
  }

  const out = {
    runs: RUNS,
    maxJointAcrossAllCm: Math.max(...results.map(r => r.maxJointStepCm)),
    maxRunFirst10JointCm: Math.max(...results.map(r => r.runFirst10MaxJointCm)),
    maxRunFirst10PelvisCm: Math.max(...results.map(r => r.runFirst10MaxPelvisCm)),
    results,
  };
  fs.writeFileSync(path.join(outDir, 'across10.json'), JSON.stringify(out, null, 2));
  console.log('SUMMARY', JSON.stringify({ runs: out.runs, maxJointAcrossAllCm: out.maxJointAcrossAllCm, maxRunFirst10JointCm: out.maxRunFirst10JointCm, maxRunFirst10PelvisCm: out.maxRunFirst10PelvisCm }));
  await b.close();
})();
