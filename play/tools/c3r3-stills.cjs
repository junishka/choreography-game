// Chapter three painted stills driver: captures key moments across the whole chapter (with TOP=1 to Restore)
// plus Remake and Leave endings from ?from=mooring-decision, covering every rule in point 5 & point 8:
//   - people walking to their places (mooring-rope, mooring-short, mooring-out, return from cab, helmet-off)
//   - hands on the rope (mooring-rope walk + lean, mooring-down wind-in, mooring-noor-remade held & dropped)
//   - the cab in the picture (egg-cup, box-swings, knuckles, fingers-fall on sill)
//   - the count-in (Five. Six. Seven. Eight.)
//   - Noor smaller in mooring-again (marked second fall)
//   - Noor's question, her half once more, and the run from the top (including Mooring strip transition & Noor stepping in)
//   - Restore, Remake (one picture + lights-out), Leave endings
//
// Usage:
//   node run.mjs tool play/tools/c3r3-stills.cjs /abs/path/out/work/c3-stills
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const D = path.resolve(__dirname, '../dist/index.html');
const [, , outDir = '/tmp/c3r3-stills'] = process.argv;

const K = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', space: 'Space' };
const DO = {
  1: { do: 'tap', key: 'up' }, 2: { do: 'tap', key: 'space' }, 3: { do: 'tap', key: 'right' },
  4: { do: 'press', key: 'left' }, 5: { do: 'on', key: 'left' }, 6: { do: 'on', key: 'left' },
  7: { do: 'press', key: 'space' }, 8: { do: 'free', key: 'space' }, 9: { do: 'nothing' },
  10: { do: 'nothing' }, 11: { do: 'nothing' }, 12: { do: 'nothing' },
  13: { do: 'press', key: 'right' }, 14: { do: 'on', key: 'right' }, 15: { do: 'press', key: 'down' },
  16: { do: 'on', key: 'down', tap: 'space' }, 17: { do: 'on', key: 'down', tap: 'right' }, 18: { do: 'tap', key: 'up', free: 'down' },
  19: { do: 'press', key: 'right' }, 20: { do: 'press', key: 'down' }, 21: { do: 'on', key: 'down', tap: 'space' },
  22: { do: 'on', key: 'down', tap: 'right' }, 23: { do: 'on', key: 'down' }, 24: { do: 'tap', key: 'up', free: 'down' },
};

async function openCh3(b, q) {
  const p = await b.newPage({ viewport: { width: 1440, height: 860 } });
  const errs = [];
  p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GL Driver Message|READ-usage/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', e => errs.push('ERR ' + e.stack.slice(0, 600)));
  await p.goto('file://' + (process.env.DIST || D) + q);
  await p.waitForFunction(() => window.MARKING?.world, { timeout: 30000 });
  const w = t => p.waitForTimeout(t);
  const ev = (f, a) => p.evaluate(f, a);
  const key = async (k, ms = 60) => { await p.keyboard.down(k); await w(ms); await p.keyboard.up(k); };
  const down = {};
  const press = async (k, on) => { if (!!down[k] === on) return; down[k] = on; await p.keyboard[on ? 'down' : 'up'](k); };
  const clear = async () => { for (const k in down) await press(k, false); };
  const shot = async name => {
    await p.screenshot({ path: path.join(outDir, `${name}.jpg`), type: 'jpeg', quality: 86 });
    console.log('  shot:', name);
  };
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
    const M = MARKING, ww = M.world, B = ww.bout, l = M.line;
    return {
      hold: !!ww.hold, set: ww.set.id, x: ww.b.x, nx: ww.people?.Noor?.b.x ?? null,
      line: l && l.text, held: l && l.held, tags: l && l.tags, gateTo: M.gate?.to ?? null,
      ch: M.choices.map(c => ({ t: c.text, at: c.at, do: c.do, dec: !!c.decision, sx: c.at && ww.spot(c.at) ? ww.apart().find(o => o[0] === c.at)?.[1] : undefined })),
      bout: B && {
        id: B.id, k: B.data.kind, state: B.state, came: B.came ?? true, over: B.over, auto: !!B.auto,
        place: B.startAt?.x ?? B.ps?.x ?? null, c: B.c, c0: B.c0, c1: B.c1, next: B.next?.(),
        hang: B.hang && (typeof B.hang === 'object' ? { n: B.hang.n, what: B.hang.what, key: B.hang.key, t: B.hang.t } : true),
        wind: B.wind ?? 0, L: B.L ?? null, stopStage: !!B.stopStage, slipped: !!B.slipped, closed: !!B.closed, gripped: !!B.gripped,
        verdict: document.getElementById('verdict')?.textContent || '',
      },
      fin: ww.finale && ww.finale.id, ft: ww.finale?.t ?? 0, fc: ww.watch3?.c ?? null, over: M.over,
    };
  });
  return { p, w, ev, key, down, press, clear, goto, S, shot, errs };
}

async function runMainStills(b) {
  const h = await openCh3(b, '?chapter=3');
  const { w, ev, key, down, press, clear, goto, S, shot } = h;
  const P = [/door/, /Hold her wrist/, /Give it/, /Restore/];
  const tops = [/yours again|once more/, /From the top/];
  const took = {};
  let last = '', dance = '';
  const t0 = Date.now();

  while (Date.now() - t0 < 600000) {
    const s = await S();
    if (s.over) break;
    if (s.hold) { await w(100); continue; }
    if (s.held && s.gateTo != null) { await goto(s.gateTo); await w(250); continue; }
    if (s.fin) {
      if (dance !== s.fin) { dance = s.fin; console.log('dance', s.fin); }
      if (s.fin === 'mooring-noor-restored' && !took.restored && s.ft > 13.0) { took.restored = 1; await shot('18-c3-restore-fall'); }
      await w(150); continue;
    }
    dance = '';
    if (s.bout) {
      const B = s.bout;
      if (last !== B.id) { last = B.id; console.log('round', B.id); }
      if (B.over || B.auto) { await w(150); continue; }
      if (B.k === 'rope') {
        let walkShot = false, leanShot = false;
        for (let i = 0; i < 4000; i++) {
          const st = await S(), rb = st.bout;
          if (!rb || rb.id !== B.id || rb.over) break;
          const d = st.x - (st.nx ?? 6.5), target = (st.nx ?? 6.5) + rb.L * .94;
          if (rb.stopStage) {
            await press('Shift', false);
            if (d < rb.L * .90) { await press('Space', false); await press('ArrowLeft', false); await press('ArrowRight', true); }
            else {
              await press('ArrowLeft', false); await press('ArrowRight', false); await press('Space', true);
              if (!leanShot) { leanShot = true; await w(800); await shot('02-c3-rope-lean'); }
            }
          } else {
            const diff = target - st.x;
            await press('Shift', rb.L < 3.5);
            if (diff > .16) { await press('ArrowLeft', false); await press('ArrowRight', true); }
            else if (diff < -.16) { await press('ArrowRight', false); await press('ArrowLeft', true); }
            else { await press('ArrowLeft', false); await press('ArrowRight', false); }
            if (!walkShot && i > 45 && d >= rb.L * .88) { walkShot = true; await shot('01-c3-rope-hands-walk'); }
          }
          await w(60);
        }
        await clear();
      } else if (B.k === 'phrase3') {
        let countInShot = false, windShot = false, againShot = false, noorWalkShot = false;
        for (let i = 0; i < 6000; i++) {
          const st = await S(), pb = st.bout;
          if (!pb || pb.id !== B.id || pb.over) break;
          if (pb.state === 'place') {
            if (B.id === 'mooring-out' && !noorWalkShot && !pb.came) { noorWalkShot = true; await shot('03-c3-noor-walks-to-out'); }
            await clear(); await goto(pb.place); await w(300); continue;
          }
          if (pb.state === 'wind') {
            if (pb.wind < 1) {
              await press('ArrowLeft', true);
              if (!windShot && pb.wind > .45) { windShot = true; await shot('09-c3-down-wind-rope'); }
            } else await press('ArrowLeft', false);
            await w(40); continue;
          }
          if (pb.state === 'ready' && !pb.came) { await w(60); continue; }
          if (pb.state === 'ready') {
            await clear(); await w(350);
            const e = DO[pb.c0];
            if (e.do === 'tap') { await key(K[e.key], 55); await w(120); }
            else { await press(K[e.key], true); await w(80); }
            continue;
          }
          if (pb.state === 'wait' && !countInShot && (B.id === 'mooring-out' || B.id === 'mooring-down')) {
            await w(950);
            if (!countInShot) { countInShot = true; await shot(`04-c3-countin-${B.id}`); }
            await w(60); continue;
          }
          if (pb.state === 'run') {
            const n = pb.next, e = DO[n];
            if (B.id === 'mooring-again' && !againShot && pb.c >= 22.1) { againShot = true; await shot('10-c3-again-noor-smaller'); }
            if (e && pb.c >= n - .25) {
              for (const prevK of ['ArrowLeft', 'ArrowRight', 'ArrowDown', 'Space']) {
                if (!down[prevK]) continue;
                if (e.key && K[e.key] === prevK && (e.do === 'press' || e.do === 'on')) continue;
                if (e.do === 'free' && K[e.key] === prevK) continue;
                await press(prevK, false);
              }
            }
            if (pb.hang && e) {
              if (pb.hang.t > .45) {
                if (e.tap) { await press(K[e.key], true); await w(70); await key(K[e.tap], 55); }
                else if (pb.hang.what === 'early') await press(K[pb.hang.key], true);
                else if (e.do === 'nothing' || e.do === 'free') await clear();
                else if (e.do === 'tap') { if (e.free) await press(K[e.free], false); await key(K[e.key], 55); }
                else await press(K[e.key], true);
              }
            } else if (e && pb.c >= n - .12) {
              if (e.tap) { await press(K[e.key], true); await w(35); await key(K[e.tap], 55); }
              else if (e.do === 'nothing') await clear();
              else if (e.do === 'free') await press(K[e.key], false);
              else if (e.do === 'tap') { if (e.free) await press(K[e.free], false); await key(K[e.key], 55); }
              else await press(K[e.key], true);
            } else if (n > pb.c1) {
              if (pb.c1 !== 6) await clear();
            }
          }
          await w(25);
        }
        await clear();
      } else if (B.k === 'top') {
        let k = null, s1 = false, s2 = false, s3 = false, s4 = false;
        for (;;) {
          const ts = await ev(() => {
            const ww = MARKING.world, bb = ww.bout;
            if (bb?.id !== 'mooring-top' || bb.over) return null;
            return {
              state: bb.state, x: bb.startAt.x, g: bb.g, c: bb.c,
              hang: bb.hang && { what: bb.hang.what, key: bb.hang.key },
              asks: bb.asks.map(({ do: d, key, at, to }) => ({ d, key, at, to })),
              hit: bb.asks.map(a => !!a.hit),
              grip: bb.grip && { key: bb.grip.key, to: bb.grip.to, swap: bb.grip.W.swap },
            };
          });
          if (!ts) break;
          if (ts.state === 'place') { await goto(ts.x); await w(300); continue; }
          if (ts.state === 'ready') { await w(500); await shot('13-c3-top-ready'); await key('Space'); await w(60); continue; }
          if (!s1 && ts.g >= 46) { s1 = true; await shot('14-c3-top-herring-noor-aside'); }
          if (!s2 && ts.c >= 2.2) { s2 = true; await shot('15-c3-top-mooring-strip'); }
          if (!s3 && ts.c >= 7.1) { s3 = true; await shot('16-c3-top-mooring-wrist'); }
          if (!s4 && ts.c >= 16.2) { s4 = true; await shot('17-c3-top-mooring-fall'); }
          const g = ts.g;
          const G = ts.asks.find(a => a.d === 'press' && g >= a.at - .06 && g < a.to - .15);
          const H = ts.grip && g < ts.grip.to - (ts.grip.swap ? .03 : .15) ? ts.grip : null;
          const Tidx = ts.asks.findIndex((a, i) => a.d === 'tap' && !ts.hit[i] && g >= a.at - .08 && g < a.at + .9);
          const want = /long|bow/.test(ts.hang?.what) ? null : (H || G)?.key || (Tidx < 0 && /early|late/.test(ts.hang?.what) ? ts.hang.key : null);
          if (Tidx >= 0) await key(K[ts.asks[Tidx].key], 40);
          if (k !== want) { if (k) await press(K[k], false); if (want) await press(K[want], true); k = want; }
          await w(12);
        }
        await clear();
      } else if (B.k === 'post') {
        for (let i = 0; i < 3000; i++) {
          const st = await S(), pb = st.bout;
          if (!pb || pb.id !== B.id || pb.over) break;
          if (pb.state === 'place') { await clear(); await goto(pb.place); await w(300); continue; }
          if (pb.state === 'ready' && !pb.came) { await w(60); continue; }
          if (pb.state === 'ready') { await w(350); await key('Space', 60); await w(120); continue; }
          if (pb.state === 'run') {
            if (pb.c >= 6.5 && pb.c <= 8.6) await press('Space', true);
            else if (pb.c > 8.6) await press('Space', false);
          }
          await w(35);
        }
        await clear();
      }
      continue;
    }
    if (s.line && !s.held) {
      if (s.line !== last) {
        last = s.line;
        if (s.tags?.act === 'box-swings' && !took.cabBox) { took.cabBox = 1; await w(1400); await shot('05-c3-cab-box-swings'); }
        if (s.tags?.act === 'knuckles' && !took.cabKnuck) { took.cabKnuck = 1; await w(1000); await shot('06-c3-cab-knuckles'); }
        if (s.tags?.act === 'fingers-fall' && !took.cabFing) { took.cabFing = 1; await w(2200); await shot('07-c3-cab-fingers-sill'); }
        if (s.tags?.act === 'palms' && !took.returnCab) { took.returnCab = 1; await w(800); await shot('08-c3-return-from-cab-palms'); }
        if (s.tags?.act === 'helmet-off' && !took.helmetWalk) { took.helmetWalk = 1; await w(900); await shot('10a-c3-noor-helmet-walk'); }
        if (s.tags?.act || s.tags?.scene || s.tags?.object) await w(700);
      }
      await key('Space', 40); await w(100); continue;
    }
    if (s.ch.length) {
      const asks = s.ch.find(c => /Another night|That'll do/.test(c.t));
      if (asks && !took.noorAsks) { took.noorAsks = 1; await w(500); await shot('12-c3-noor-asks'); }
      const c = asks ? (tops.length ? s.ch.find(x => tops[0].test(x.t)) : asks) : P.map(r => s.ch.find(x => r.test(x.t))).find(Boolean) || s.ch[0];
      const idx = s.ch.indexOf(c);
      last = c.t;
      if (asks && tops.length) tops.shift();
      await w(450);
      if (c.sx != null) {
        await goto(c.sx); await w(400);
        if (c.dec) { await key('Space', 50); await w(1200); await key('Space', 2200); }
        else if (c.do === 'hold') { await key('Space', 850); await w(250); }
        else await key('Space', 50);
      } else await key(String(idx + 1), 50);
      await w(650); continue;
    }
    await w(180);
  }
  console.log('main stills done, errs:', h.errs);
  await h.p.close();
}

async function runEndingsStills(b) {
  for (const choice of ['Remake', 'Leave']) {
    const h = await openCh3(b, '?from=mooring-decision');
    const { w, key, goto, S, shot } = h;
    const P = [new RegExp(choice)];
    const took = {};
    let last = '';
    const t0 = Date.now();
    while (Date.now() - t0 < 180000) {
      const s = await S();
      if (s.over) break;
      if (s.hold) { await w(100); continue; }
      if (s.fin) {
        if (s.fin === 'mooring-noor-remade') {
          if (!took.rem1 && s.fc != null && s.fc >= 6.5) { took.rem1 = 1; await shot('19-c3-remake-rope-held'); }
          if (!took.rem2 && s.fc != null && s.fc >= 15.5) { took.rem2 = 1; await shot('20-c3-remake-rope-dropped-slow'); }
        }
        if (s.fin === 'mooring-noor-left' && !took.left1 && s.ft >= 9.0) { took.left1 = 1; await shot('22-c3-leave-arm-counts'); }
        await w(150); continue;
      }
      if (s.line && !s.held) {
        if (s.line !== last) {
          last = s.line;
          if (choice === 'Remake' && s.tags?.act === 'lights-out' && !took.remLights) { took.remLights = 1; await w(900); await shot('21-c3-remake-lights-out'); }
          if (s.tags?.act) await w(700);
        }
        await key('Space', 40); await w(100); continue;
      }
      if (s.ch.length) {
        const c = P.map(r => s.ch.find(x => r.test(x.t))).find(Boolean) || s.ch[0];
        last = c.t; await w(450);
        if (c.sx != null) {
          await goto(c.sx); await w(400);
          if (c.dec) { await key('Space', 50); await w(1200); await key('Space', 2200); }
          else await key('Space', 50);
        } else await key(String(s.ch.indexOf(c) + 1), 50);
        await w(650); continue;
      }
      await w(180);
    }
    await w(1200);
    await shot(`23-c3-endcard-${choice.toLowerCase()}`);
    console.log(choice, 'stills done, errs:', h.errs);
    await h.p.close();
  }
}

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const b = process.env.BROWSER_WS
    ? await chromium.connect(process.env.BROWSER_WS)
    : await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  try {
    await runMainStills(b);
    await runEndingsStills(b);
  } finally {
    await b.close();
  }
})();
