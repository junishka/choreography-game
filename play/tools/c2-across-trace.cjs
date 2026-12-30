// Detailed frame-by-frame trace of Casimir at the start of herring-across under four player paths:
//   1. choice1-fast: drive2 pacing, Choice 1 ("It was thirteen."), watch still alive at start
//   2. choice1-slow: slow reader (6.5 s after herring-warped), Choice 1, watch already ended
//   3. choice2-fast: drive2 pacing, Choice 2 ("Count it again on your fingers", @casimir)
//   4. walk-left-first: Berit walks left to x ~ 2.1 before herring-across starts, so ready fires immediately
// Usage:
//   node run.mjs tool play/tools/c2-across-trace.cjs /abs/path/out/across-trace
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const D = path.resolve(__dirname, '../dist/index.html');
const [, , outDir = '/tmp/c2-across-trace'] = process.argv;

async function runCase(b, mode) {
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

  await ev(() => {
    const W = MARKING.world;
    const tr = window.__tr = { frames: [], startInfo: null };
    const up = W.update.bind(W);
    let prevPx = null;
    let prevPz = null;
    W.update = dt => {
      up(dt);
      const B = W.bout;
      if (!B || B.id !== 'herring-across' || !W.people?.Casimir) return;
      const C = W.people.Casimir.b;
      const q = B.by?.place;
      if (!q) return;
      const px = C.pose[0] / 1000;
      const pz = C.pose[2] / 1000;
      const dist = Math.hypot(C.x - q.x, C.z - q.z);
      const poseDist = Math.hypot(px - q.x, pz - q.z);
      let spd = 0;
      let stepCm = 0;
      if (prevPx != null && dt > 1e-4) {
        const s = Math.hypot(px - prevPx, pz - prevPz);
        spd = s / dt;
        stepCm = s * 100;
      }
      prevPx = px;
      prevPz = pz;
      if (!tr.startInfo) {
        tr.startInfo = {
          berit: [+W.b.x.toFixed(3), +W.b.z.toFixed(3)],
          place: [+B.place.x.toFixed(3), +B.place.z.toFixed(3)],
          cas: [+C.x.toFixed(3), +C.z.toFixed(3)],
          casPose: [+px.toFixed(3), +pz.toFixed(3)],
          target: [+q.x.toFixed(3), +q.z.toFixed(3)],
          dist: +dist.toFixed(3),
          fadeAtStart: C.clipFade ? +C.clipFade.t.toFixed(3) : null,
        };
      }
      if (tr.frames.length < 400) {
        tr.frames.push({
          t: +W.t.toFixed(3),
          dt: +dt.toFixed(4),
          st: B.state,
          c: +B.c.toFixed(2),
          bx: +C.x.toFixed(3),
          bz: +C.z.toFixed(3),
          px: +px.toFixed(3),
          pz: +pz.toFixed(3),
          dist: +dist.toFixed(3),
          poseDist: +poseDist.toFixed(3),
          spd: +spd.toFixed(2),
          stepCm: +stepCm.toFixed(2),
          path: !!W.people.Casimir.path,
          clipF: C.clip ? +C.clip.f.toFixed(1) : null,
          fadeT: C.clipFade ? +C.clipFade.t.toFixed(3) : null,
        });
      }
    };
  });

  const S = () => ev(() => {
    const M = MARKING, ww = M.world, B = ww.bout, l = M.line;
    return {
      hold: !!ww.hold, x: ww.b.x,
      line: l && l.text, held: l && l.held, tags: l && l.tags,
      ch: M.choices.map(c => ({ t: c.text, at: c.at, do: c.do, sx: c.at && ww.spot(c.at) ? ww.apart().find(o => o[0] === c.at)?.[1] : undefined })),
      bout: B && { id: B.id, state: B.state, over: B.over, c: B.c, place: B.place?.x, fadeT: ww.people?.Casimir?.b.clipFade?.t ?? null },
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
      await w(300);
    }
  };

  let last = '';
  let waitedSlow = false;
  let walkedLeft = false;
  const t0 = Date.now();

  while (Date.now() - t0 < 90000) {
    const s = await S();
    if (s.hold) { await w(100); continue; }
    if (s.fin) { await w(150); continue; }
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
      let shotPlace = false;
      let shotRun = false;
      for (let i = 0; i < 600; i++) {
        const a = await S();
        const B = a.bout;
        if (!B || B.id !== 'herring-across' || B.over) break;
        if (B.state === 'place') {
          if (!shotPlace) {
            shotPlace = true;
            await w(250);
            await p.screenshot({ path: path.join(outDir, `${mode}-place.jpg`), type: 'jpeg', quality: 84 });
          }
          await clear();
          await goto(B.place);
          await w(200);
          continue;
        }
        if (B.state === 'ready') {
          if (mode === 'walk-left-first') {
            await w(80);
          } else {
            await w(450);
          }
          await press('ArrowRight', true);
          await w(60);
          continue;
        }
        if (B.state === 'run') {
          if (!shotRun && B.c >= 1.1) {
            shotRun = true;
            await p.screenshot({ path: path.join(outDir, `${mode}-run-start.jpg`), type: 'jpeg', quality: 84 });
          }
          if (B.c >= 2.2) break;
        }
        await w(20);
      }
      await clear();
      break;
    }
    if (s.line && !s.held) {
      if (s.line !== last) {
        last = s.line;
        if (mode === 'choice1-slow' && !waitedSlow && /It ends in a bow/.test(s.line)) {
          waitedSlow = true;
          await w(6500);
        }
        if (mode === 'walk-left-first' && !walkedLeft && /Turn in for two/.test(s.line)) {
          walkedLeft = true;
          await goto(2.0);
        }
        if (s.tags?.act || s.tags?.scene || s.tags?.object) await w(1000);
      }
      await key('Space', 40);
      await w(110);
      continue;
    }
    if (s.ch.length) {
      const wantC2 = mode === 'choice2-fast' && s.ch.length > 1;
      const c = wantC2 ? s.ch[1] : s.ch[0];
      const i = s.ch.indexOf(c);
      last = c.t;
      await w(450);
      if (c.sx != null) {
        await goto(c.sx);
        await w(350);
        if (c.do === 'hold') { await key('Space', 950); await w(250); }
        else await key('Space');
      } else await key(String(i + 1));
      await w(700);
      continue;
    }
    await w(150);
  }

  const tr = await ev(() => window.__tr);
  await p.close();
  const maxStep = tr.frames.reduce((a, f) => f.stepCm > a.stepCm ? f : a, { stepCm: 0 });
  const maxFadeSpd = tr.frames.filter(f => f.fadeT != null).reduce((a, f) => f.spd > a.spd ? f : a, { spd: 0 });
  const runFirst = tr.frames.find(f => f.st === 'run');
  console.log(mode, JSON.stringify({ startInfo: tr.startInfo, runFirst, maxFadeSpd, maxStep, errs }));
  fs.writeFileSync(path.join(outDir, `${mode}.json`), JSON.stringify(tr, null, 2));
  return { mode, startInfo: tr.startInfo, runFirst, maxFadeSpd, maxStep, errs };
}

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const b = process.env.BROWSER_WS
    ? await chromium.connect(process.env.BROWSER_WS)
    : await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const all = [];
  for (const mode of ['choice1-fast', 'choice1-slow', 'choice2-fast', 'walk-left-first']) {
    all.push(await runCase(b, mode));
  }
  fs.writeFileSync(path.join(outDir, 'summary.json'), JSON.stringify(all, null, 2));
  await b.close();
})();
