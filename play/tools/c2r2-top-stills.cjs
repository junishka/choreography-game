// Round-2 painted stills and porters / nobody-vanishes geometry telemetry driver.
// Captures stills of the lost-count strip (when started from ?from=porters), Pell's question,
// herring-again count-in, and from-the-top (wall clearance, balance frames, joins, porters walking,
// Herring 10/13, and porters walking back), plus per-frame jump/disappearance audit.
// Usage:
//   node run.mjs tool TOP=1 play/tools/c2r2-top-stills.cjs '?from=porters' /abs/path/out2/stills-top
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const D = path.resolve(__dirname, '../dist/index.html');
const [, , q = '?from=porters', outDir = '/tmp/c2r2-stills'] = process.argv;
const { LATE, TOP } = process.env;

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const b = process.env.BROWSER_WS
    ? await chromium.connect(process.env.BROWSER_WS)
    : await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 860 } });
  const errs = [];
  p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GL Driver Message|READ-usage/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', e => errs.push('ERR ' + e.stack.slice(0, 600)));

  await p.goto('file://' + (process.env.DIST || D) + q);
  await p.waitForFunction(() => window.MARKING?.world, { timeout: 30000 });
  const w = t => p.waitForTimeout(t);
  const ev = (f, a) => p.evaluate(f, a);
  const key = async (k, ms = 60) => { await p.keyboard.down(k); await w(ms); await p.keyboard.up(k); };
  const t0 = Date.now();
  const T = () => ((Date.now() - t0) / 1000).toFixed(0) + 's';

  if (await ev(() => !!document.getElementById('open'))) await key('Space');

  await ev(() => {
    const W = MARKING.world;
    const names = ['Berit', 'Casimir', 'Wen', 'Mags', 'Oskar', 'Porter1', 'Porter2', 'Porter3', 'Porter4', 'Porter5'];
    const tel = window.__tel = {
      jumps: [],
      vanishes: [],
      layClearance: { maxBeritJointX: -1e9, minPorterJointX: 1e9, minGapM: 1e9, worstAt: null },
      porterWalk: {},
      balanceFrames: [],
      topSnapshots: [],
      oddLate: {},
    };
    const prev = {};
    let prevSet = W.set.id;
    let prevHold = !!W.hold;
    const up = W.update.bind(W);

    const jointRangeX = body => {
      const q = body.pose;
      let mn = 1e9, mx = -1e9;
      if (q && q.length >= 3) {
        for (let i = 0; i < q.length; i += 3) {
          const xv = q[i] / 1000;
          if (xv < mn) mn = xv;
          if (xv > mx) mx = xv;
        }
      }
      return [mn, mx];
    };

    W.update = dt => {
      up(dt);
      const cut = W.set.id !== prevSet || !!W.hold || prevHold;
      prevSet = W.set.id;
      prevHold = !!W.hold;
      const B = W.bout;
      const inTop = B && B.id === 'from-the-top';
      const g = inTop ? +B.g.toFixed(3) : null;
      const ctx = B ? `${B.id}:${B.state}:${g != null ? 'g' + g : 'c' + (B.c != null ? B.c.toFixed(2) : '-')}` : (W.watch ? 'watch:' + W.watch.id : 'free');

      for (const n of names) {
        const P = n === 'Berit' ? { b: W.b, gone: false } : W.people?.[n];
        const exists = !!(P && !P.gone);
        const old = prev[n];
        if (!cut && old && old.exists !== exists) {
          tel.vanishes.push({ t: +W.t.toFixed(3), who: n, became: exists ? 'appeared' : 'vanished', ctx });
        }
        if (exists) {
          const bx = P.b.pose?.[0] != null ? P.b.pose[0] / 1000 : P.b.x;
          const bz = P.b.pose?.[2] != null ? P.b.pose[2] / 1000 : P.b.z;
          if (!cut && old && old.exists) {
            const d = Math.hypot(bx - old.x, bz - old.z);
            if (d > .15) {
              tel.jumps.push({
                t: +W.t.toFixed(3),
                who: n,
                distCm: +(d * 100).toFixed(1),
                from: [+old.x.toFixed(3), +old.z.toFixed(3)],
                to: [+bx.toFixed(3), +bz.toFixed(3)],
                ctx,
                clipF: P.b.clip?.f != null ? +P.b.clip.f.toFixed(1) : null,
                fadeT: P.b.clipFade ? +P.b.clipFade.t.toFixed(3) : null,
              });
            }
          }
          prev[n] = { exists: true, x: bx, z: bz };
        } else {
          prev[n] = { exists: false, x: 0, z: 0 };
        }
      }

      if (inTop && B.running && !B.over) {
        if (B.g >= 2 && B.g < 36) {
          const [, bMax] = jointRangeX(W.b);
          let pMin = 1e9;
          let whoMin = null;
          for (const n of names.slice(2)) {
            const P = W.people?.[n];
            if (!P || P.gone) continue;
            const [mn] = jointRangeX(P.b);
            if (mn < pMin) { pMin = mn; whoMin = n; }
          }
          const gap = pMin - bMax;
          if (bMax > tel.layClearance.maxBeritJointX) tel.layClearance.maxBeritJointX = +bMax.toFixed(3);
          if (pMin < tel.layClearance.minPorterJointX) tel.layClearance.minPorterJointX = +pMin.toFixed(3);
          if (gap < tel.layClearance.minGapM) {
            tel.layClearance.minGapM = +gap.toFixed(3);
            tel.layClearance.worstAt = { g, f: +B.f.toFixed(1), beritMaxX: +bMax.toFixed(3), porter: whoMin, porterMinX: +pMin.toFixed(3), wall: +B.wall.toFixed(3) };
          }
        }
        if (B.g >= 25.9 && B.g <= 27.1) {
          tel.balanceFrames.push({ t: +W.t.toFixed(3), g, f: +B.f.toFixed(1) });
        }
        if (B.g >= 35.5 && B.g <= 43) {
          for (const n of names.slice(2)) {
            const walkingNow = !!W.walks?.[n];
            const rec = tel.porterWalk[n] ||= { startG: null, endG: null, startX: null, endX: null, clipStartG: null };
            const P = W.people?.[n];
            if (walkingNow && rec.startG == null) { rec.startG = g; rec.startX = P ? +P.b.x.toFixed(2) : null; }
            if (!walkingNow && rec.startG != null && rec.endG == null) { rec.endG = g; rec.endX = P ? +P.b.x.toFixed(2) : null; }
            if (P?.b.clip && rec.clipStartG == null) { rec.clipStartG = g; }
          }
        }
      }
    };
  });

  const shot = async name => {
    const outPath = path.join(outDir, `${name}.jpg`);
    await p.screenshot({ path: outPath, type: 'jpeg', quality: 84 });
    console.log(T(), 'shot', name);
  };

  const down = {};
  const press = async (k, on) => { if (!!down[k] === on) return; down[k] = on; await p.keyboard[on ? 'down' : 'up'](k); };
  const clear = async () => { for (const k in down) await press(k, false); };
  const tops = TOP ? ['Herring once more', 'From the top'] : [];

  const S = () => ev(() => {
    const M = MARKING, ww = M.world, B = ww.bout, l = M.line;
    return {
      hold: !!ww.hold,
      set: ww.set.id,
      x: ww.b.x,
      line: l && l.text,
      held: l && l.held,
      tags: l && l.tags,
      ch: M.choices.map(c => ({ t: c.text, at: c.at, do: c.do, dec: !!c.decision, sx: c.at && ww.spot(c.at) ? ww.apart().find(o => o[0] === c.at)?.[1] : undefined })),
      bout: B && {
        id: B.id,
        k: B.data.kind,
        state: B.state,
        over: B.over,
        place: B.place?.x,
        c: B.c,
        next: B.next?.(),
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
      await w(350);
    }
  };

  const K = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', space: 'Space' };
  const DO = { 1: ['press', 'right'], 2: ['on', 'right'], 3: ['on', 'right'], 4: ['on', 'right'], 5: ['on', 'right'], 6: ['free', 'right'], 7: ['tap', 'up'], 8: ['tap', 'down'], 9: ['press', 'left'], 10: ['on', 'left'], 11: ['on', 'left'], 12: ['on', 'left'], 13: ['nothing'] };

  const phrase = async id => {
    const first = await ev(() => MARKING.world.bout?.c0);
    let shotLost1 = false;
    let shotLost2 = false;
    let shotAgainIn = false;
    let shotAgainMid = false;
    for (let i = 0; i < 4000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.state === 'place') { await clear(); await goto(B.place); await w(300); continue; }
      if (B.state === 'ready') {
        await w(500);
        const [d, k] = DO[first];
        await press(K[k], true);
        if (d === 'tap') { await w(60); await press(K[k], false); }
        if (id === 'herring-again' && !shotAgainIn) {
          shotAgainIn = true;
          await w(1500);
          await shot('04-again-countin');
        }
        await w(100);
        continue;
      }
      if (B.state === 'run' && !B.lost) {
        if (id === 'herring-again' && !shotAgainMid && B.c >= 7.0) {
          shotAgainMid = true;
          await shot('05-again-c7');
        }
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
      if (B.lost && !shotLost1 && B.lost > .4) { shotLost1 = true; await clear(); await shot('01-lost-strip-early'); }
      if (B.lost && !shotLost2 && B.lost > 3.2) { shotLost2 = true; await shot('02-lost-strip-3s'); }
      await w(25);
    }
    await clear();
  };

  const fromTop = async () => {
    const late = {};
    let k = null;
    let shotWallWait = false;
    let shotReady = false;
    const marks = LATE
      ? []
      : [
          [1.2, '08-top-knocks-8'],
          [4.2, '09-top-lay-first5'],
          [9.5, '10-top-lay-arm'],
          [26.05, '11-top-balance-start'],
          [26.45, '12-top-balance-mid'],
          [26.85, '13-top-balance-end'],
          [36.15, '14-top-join-rise'],
          [38.4, '15-top-rise-porters-walk'],
          [41.15, '16-top-join-herring'],
          [47.1, '17-top-herring-c7'],
          [50.15, '18-top-herring-c10-kick'],
          [53.35, '19-top-herring-c13-end'],
        ];
    let mIdx = 0;

    for (;;) {
      const s = await ev(() => {
        const ww = MARKING.world, B = ww.bout;
        if (B?.id !== 'from-the-top' || B.over) return null;
        return {
          state: B.state,
          clear: B.clear(),
          x: B.place.x,
          g: B.g,
          slip: B.strip(),
          hang: B.hang && { what: B.hang.what, said: B.hang.said, key: B.hang.key },
          way: B.part.way,
          asks: B.asks.map(({ do: d, key, at, to }) => ({ d, key, at, to })),
          hit: B.asks.map(a => !!a.hit),
          grip: B.grip && { key: B.grip.key, to: B.grip.to, swap: B.grip.W.swap },
        };
      });
      if (!s) break;
      if (s.state === 'place') { await goto(s.x); await w(300); continue; }
      if (s.state === 'ready') {
        if (!s.clear && !shotWallWait) {
          shotWallWait = true;
          await shot('06-top-wall-wait');
        }
        if (s.clear && !shotReady) {
          shotReady = true;
          await w(250);
          await shot('07-top-ready');
          await key('Space');
          await w(60);
          continue;
        }
        await w(150);
        continue;
      }
      const g = s.g;
      while (mIdx < marks.length && g >= marks[mIdx][0]) {
        await shot(marks[mIdx][1]);
        mIdx++;
      }
      const G = s.asks.find(a => a.d === 'press' && g >= a.at - .06 && g < a.to - .15);
      const H = s.grip && g < s.grip.to - (s.grip.swap ? .03 : .15) ? s.grip : null;
      const Ti = s.asks.findIndex((a, i) => a.d === 'tap' && !s.hit[i] && g >= a.at - .08 && g < a.at + .9);
      const slip = LATE && G && g > G.at + 1.2 && g < G.to - 1.6 && !late[s.way + 'go'];
      const slow = LATE && G && !slip && !late[s.way + 'in'] && g < G.at + .6 && G.at > 3;
      const want = /long|bow/.test(s.hang?.what) ? null : (H || G)?.key || (Ti < 0 && /early|late/.test(s.hang?.what) ? s.hang.key : null);
      if (slip) {
        late[s.way + 'go'] = 1;
        await set(null);
        await w(900);
        await shot('late-slip-' + s.way);
        continue;
      }
      if (slow) {
        late[s.way + 'in'] = 1;
        await set(null);
        await w(1000);
        await shot('late-slow-' + s.way);
      }
      if (LATE && Ti >= 0 && !late.tap) {
        late.tap = 1;
        await w(1100);
        await shot('late-tap-herring');
      }
      if (Ti >= 0) await key(K[s.asks[Ti].key], 40);
      await set(want);
      await w(12);
      async function set(qKey) {
        if (k === qKey) return;
        if (k) await press(K[k], false);
        if (qKey) await press(K[qKey], true);
        k = qKey;
      }
    }
    await clear();
    await w(1500);
    if (!LATE) await shot('20-top-porters-return');
  };

  let last = '';
  let shotPell = false;
  let doneAfterTop = false;
  const asked = {};

  while (Date.now() - t0 < 300000 && !doneAfterTop) {
    if (errs.some(e => /^ERR/.test(e))) { console.log('PAGE ERROR'); break; }
    const s = await S();
    if (s.over) break;
    if (s.hold) { await w(120); continue; }
    if (s.fin) { await w(200); continue; }
    if (s.bout) {
      const B = s.bout;
      if (last !== B.id) { last = B.id; console.log(T(), 'round', B.id); }
      if (B.over) { await w(200); continue; }
      if (B.k === 'top') { await fromTop(); doneAfterTop = true; }
      else if (B.k === 'phrase' || B.k === 'again') await phrase(B.id);
      else { await goto(B.want); await w(400); await key('Space'); await w(600); }
      continue;
    }
    if (s.line && !s.held) {
      if (s.line !== last) {
        last = s.line;
        if (s.tags?.act || s.tags?.scene || s.tags?.hold) await w(1200);
      }
      await key('Space', 40);
      await w(110);
      continue;
    }
    if (s.ch.some(c => /^That will do/.test(c.t))) {
      if (!shotPell) { shotPell = true; await w(400); await shot('03-pell-asks'); }
      const go = tops.shift() || 'That will do';
      const i = s.ch.findIndex(c => c.t.startsWith(go));
      await w(400);
      console.log(T(), 'Pell asks >', s.ch[i].t);
      last = s.ch[i].t;
      await key(String(i + 1));
      await w(800);
      continue;
    }
    if (s.ch.length) {
      const c = s.ch[0];
      if (last !== c.t) console.log(T(), '>', c.t, '@' + c.at);
      else if ((asked[c.t] = (asked[c.t] || 0) + 1) > 6) { console.log('STUCK'); break; }
      last = c.t;
      await w(500);
      if (c.sx != null) { await goto(c.sx); await w(400); await key('Space'); }
      else await key('1');
      await w(800);
      continue;
    }
    await w(200);
  }

  const tel = await ev(() => window.__tel);
  tel.errs = [...new Set(errs)].slice(0, 10);
  fs.writeFileSync(path.join(outDir, 'telemetry.json'), JSON.stringify(tel, null, 2));
  console.log('SUMMARY', JSON.stringify({
    jumps: tel.jumps.length,
    vanishes: tel.vanishes.length,
    layClearance: tel.layClearance,
    balanceFrameCount: tel.balanceFrames.length,
    porterWalk: tel.porterWalk,
    errs: tel.errs,
  }));
  await b.close();
})();
