// Deep audit driver for chapter three (G1 look):
//   AUDIT=hitch  pure timing run (ZERO screenshots) capturing every frame > 20 ms with exact WebGL context count,
//                shown.bare, figs3 keys, bout, watch3, cuts, and line text to pinpoint the 333 ms hitch on the quay.
//   AUDIT=deep   full painted play capturing:
//                - every abrupt position jump on Berit or Noor (single-frame step > 0.20 m without w.cut)
//                - every w.cut with before/after coordinates of Berit and Noor
//                - every person overlap (distance < 0.48 m between Berit and Noor)
//                - strip layout & readability metrics (#how, #steps3, #verdict, #words, #said) in every round
//                - targeted stills of Noor far/near (jacket vs skin), two-key strip, overlaps, jumps
//   node run.mjs tool play/tools/c3-audit.cjs hitch /abs/path/out/c3-hitch
//   node run.mjs tool play/tools/c3-audit.cjs deep /abs/path/out/c3-deep [1100x660]
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const D = path.resolve(__dirname, '../dist/index.html');
const [, , mode = 'hitch', outPre = '/tmp/c3-audit', vpArg = '1440x860'] = process.argv;
const [vw, vh] = vpArg.split('x').map(Number);

(async () => {
  const b = process.env.BROWSER_WS
    ? await chromium.connect(process.env.BROWSER_WS)
    : await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: vw || 1440, height: vh || 860 } });
  const errs = [];
  p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GL Driver Message|READ-usage/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', e => errs.push('ERR ' + e.stack.slice(0, 600)));

  // Count WebGL2 context creations with timestamps!
  await p.addInitScript(() => {
    const orig = HTMLCanvasElement.prototype.getContext;
    window.__glEvents = [];
    window.__glCount = 0;
    HTMLCanvasElement.prototype.getContext = function (type, ...a) {
      const t0 = performance.now();
      const ctx = orig.call(this, type, ...a);
      if (type === 'webgl2' || type === 'webgl') {
        window.__glCount++;
        const dt = +(performance.now() - t0).toFixed(2);
        const W = window.MARKING?.world;
        window.__glEvents.push({
          n: window.__glCount, type, dt,
          wt: W ? +W.t.toFixed(2) : null,
          set: W?.set?.id || null,
          bout: W?.bout?.id || null,
          bare: !!W?.shown?.bare,
          line: window.MARKING?.line?.text?.slice(0, 50) || null,
          stack: new Error().stack.split('\n').slice(1, 5).map(s => s.trim()),
        });
      }
      return ctx;
    };
  });

  await p.goto('file://' + (process.env.DIST || D) + '?chapter=3');
  await p.waitForFunction(() => window.MARKING?.world, { timeout: 30000 });
  const w = t => p.waitForTimeout(t);
  const ev = (f, a) => p.evaluate(f, a);
  const key = async (k, ms = 60) => { await p.keyboard.down(k); await w(ms); await p.keyboard.up(k); };
  const down = {};
  const press = async (k, on) => { if (!!down[k] === on) return; down[k] = on; await p.keyboard[on ? 'down' : 'up'](k); };
  const clear = async () => { for (const k in down) await press(k, false); };

  if (await ev(() => !!document.getElementById('open'))) { await w(350); await key('Space'); await w(350); }

  // Install frame-time & motion/jump/cut/overlap monitor
  await ev((mode) => {
    const W = MARKING.world;
    const F = window.__ft = {};
    const spikes = window.__spikes = [];
    const jumps = window.__jumps = [];
    const cuts = window.__cuts = [];
    const overlaps = window.__overlaps = [];
    let lastT = performance.now();
    let prev = {
      set: W.set.id, cuts: W.cuts, bx: W.b.x, bz: W.b.z,
      nx: W.people?.Noor?.b.x ?? null, nz: W.people?.Noor?.b.z ?? null, ngone: !!W.people?.Noor?.gone,
      gl: window.__glCount, bare: !!W.shown?.bare, figs: Object.keys(W.figs3 || {}).join(','),
      bout: W.bout?.id || null, watch: W.watch3?.id || null,
    };
    let lastOv = -9;

    const raf = now => {
      const d = now - lastT;
      lastT = now;
      const B = W.bout, k = W.set.id + (B ? ':' + B.id : '');
      const r = F[k] ||= { n: 0, late: 0, worst: 0, ms: 0 };
      r.n++; r.ms += d;
      if (d > 20) r.late++;
      if (d > r.worst) r.worst = d;

      const N = W.people?.Noor;
      const nx = N ? N.b.x : null, nz = N ? N.b.z : null, ngone = N ? !!N.gone : true;
      const figs = Object.keys(W.figs3 || {}).join(',');
      if (d > 20) {
        spikes.push({
          ms: +d.toFixed(1), wt: +W.t.toFixed(2), set: W.set.id,
          bout: B ? `${B.id}:${B.state}:${B.c ? B.c.toFixed(1) : ''}` : null,
          watch: W.watch3 ? `${W.watch3.id}:${W.watch3.t.toFixed(1)}` : null,
          hold: !!W.hold, bare: !!W.shown?.bare, bareChanged: !!W.shown?.bare !== prev.bare,
          glDelta: window.__glCount - prev.gl, glTotal: window.__glCount,
          figsChanged: figs !== prev.figs ? `${prev.figs}->${figs}` : null,
          cutDelta: W.cuts - prev.cuts,
          line: MARKING.line?.text?.slice(0, 60) || '',
        });
      }

      if (W.set.id === prev.set) {
        const bStep = Math.hypot(W.b.x - prev.bx, W.b.z - prev.bz);
        const nStep = (nx != null && prev.nx != null && !ngone && !prev.ngone) ? Math.hypot(nx - prev.nx, nz - prev.nz) : 0;
        if (W.cuts !== prev.cuts) {
          cuts.push({
            wt: +W.t.toFixed(2), set: W.set.id, bout: B?.id || null, watch: W.watch3?.id || null,
            line: MARKING.line?.text?.slice(0, 55) || '',
            b: [+prev.bx.toFixed(2), +prev.bz.toFixed(2), '->', +W.b.x.toFixed(2), +W.b.z.toFixed(2)],
            n: nx != null && prev.nx != null ? [+prev.nx.toFixed(2), +prev.nz.toFixed(2), '->', +nx.toFixed(2), +nz.toFixed(2)] : null,
          });
        } else {
          if (bStep > .20) {
            jumps.push({
              who: 'Berit', wt: +W.t.toFixed(2), step: +bStep.toFixed(3), set: W.set.id,
              bout: B ? `${B.id}:${B.state}:${B.c ? B.c.toFixed(2) : ''}` : null,
              watch: W.watch3?.id || null, hold: !!W.hold,
              from: [+prev.bx.toFixed(2), +prev.bz.toFixed(2)], to: [+W.b.x.toFixed(2), +W.b.z.toFixed(2)],
              line: MARKING.line?.text?.slice(0, 55) || '',
            });
          }
          if (nStep > .20) {
            jumps.push({
              who: 'Noor', wt: +W.t.toFixed(2), step: +nStep.toFixed(3), set: W.set.id,
              bout: B ? `${B.id}:${B.state}:${B.c ? B.c.toFixed(2) : ''}` : null,
              watch: W.watch3?.id || null, hold: !!W.hold,
              from: [+prev.nx.toFixed(2), +prev.nz.toFixed(2)], to: [+nx.toFixed(2), +nz.toFixed(2)],
              line: MARKING.line?.text?.slice(0, 55) || '',
            });
          }
        }
        if (nx != null && !ngone) {
          const dist = Math.hypot(W.b.x - nx, W.b.z - nz);
          if (dist < .48 && W.t - lastOv > 1.0) {
            lastOv = W.t;
            overlaps.push({
              wt: +W.t.toFixed(2), dist: +dist.toFixed(3), set: W.set.id,
              bout: B ? `${B.id}:${B.state}:${B.c ? B.c.toFixed(2) : ''}` : null,
              watch: W.watch3 ? `${W.watch3.id}:${W.watch3.t.toFixed(2)}` : null,
              b: [+W.b.x.toFixed(2), +W.b.z.toFixed(2)], n: [+nx.toFixed(2), +nz.toFixed(2)],
              line: MARKING.line?.text?.slice(0, 55) || '',
            });
          }
        }
      }
      prev = {
        set: W.set.id, cuts: W.cuts, bx: W.b.x, bz: W.b.z, nx, nz, ngone,
        gl: window.__glCount, bare: !!W.shown?.bare, figs,
        bout: B?.id || null, watch: W.watch3?.id || null,
      };
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }, mode);

  const measureStrip = () => ev(() => {
    const rect = el => {
      if (!el || el.hidden) return null;
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) return null;
      const cs = getComputedStyle(el);
      return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), r: Math.round(r.right), b: Math.round(r.bottom), font: cs.fontSize };
    };
    const how = document.getElementById('how');
    const words = document.getElementById('words');
    const steps3 = document.getElementById('steps3');
    const verdict = document.getElementById('verdict');
    const said = document.getElementById('said');
    const stage = document.getElementById('stage');
    const cells = steps3 ? [...steps3.children].map(c => {
      const r = c.getBoundingClientRect();
      return { tag: c.tagName, cls: c.className, text: c.textContent, w: Math.round(r.width), h: Math.round(r.height), overflowX: c.scrollWidth > c.clientWidth + 1 };
    }) : [];
    const hR = rect(how), sR = rect(steps3), saR = rect(said), stR = rect(stage);
    const clipX = sR && hR ? sR.w > hR.w + 2 : false;
    const saidOverHow = !!(saR && hR && !(saR.b < hR.y || saR.y > hR.b || saR.r < hR.x || saR.x > hR.r));
    return {
      vp: [innerWidth, innerHeight],
      stage: stR, how: hR, words: rect(words), steps3: sR, verdict: rect(verdict), said: saR,
      wordsText: words?.textContent || '', verdictText: verdict?.textContent || '',
      clipX, saidOverHow,
      cellOverflows: cells.filter(c => c.overflowX),
      cellCount: cells.length,
      sampleBars: cells.filter(c => c.tag === 'I').slice(0, 8),
    };
  });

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
      fin: ww.finale && ww.finale.id, ft: ww.finale?.t ?? 0, over: M.over,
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

  const strips = {};
  const shot = async name => {
    if (mode === 'deep') await p.screenshot({ path: `${outPre}-${name}.jpg`, type: 'jpeg', quality: 86 });
  };

  const playPhrase = async id => {
    let measured = false;
    for (let i = 0; i < 6000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.state === 'place') { await clear(); await goto(B.place); await w(300); continue; }
      if (B.state === 'wind') {
        if (B.wind < 1) await press('ArrowLeft', true); else await press('ArrowLeft', false);
        await w(40); continue;
      }
      if (B.state === 'ready') {
        await clear(); await w(250);
        if (mode === 'deep' && !strips[id + ':ready']) strips[id + ':ready'] = await measureStrip();
        const e = DO[B.c0];
        if (e.do === 'tap') { await key(K[e.key], 55); await w(120); }
        else { await press(K[e.key], true); await w(80); }
        continue;
      }
      if (B.state === 'run') {
        const n = B.next, e = DO[n];
        if (mode === 'deep' && !measured && ((id === 'mooring-out' && B.c >= 4) || (id === 'mooring-lean' && B.c >= 7.2) || (id === 'mooring-down' && B.c >= 15.8) || (id === 'mooring-again' && B.c >= 20.8) || (id === 'mooring-noor' && B.c >= 15.8))) {
          measured = true;
          strips[id + ':run'] = await measureStrip();
          await shot(`strip-${id}`);
        }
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
    let measured = false;
    for (let i = 0; i < 4000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (mode === 'deep' && !measured && i > 15) { measured = true; strips[id] = await measureStrip(); await shot('strip-mooring-rope'); }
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
    let measured = false;
    for (let i = 0; i < 3000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.state === 'place') { await clear(); await goto(B.place); await w(250); continue; }
      if (B.state === 'ready') { await w(250); await key('Space', 60); await w(120); continue; }
      if (B.state === 'run') {
        if (mode === 'deep' && !measured && B.c >= 7.1) { measured = true; strips[id] = await measureStrip(); await shot('strip-mooring-post'); }
        if (B.c >= 6.5 && B.c <= 8.6) await press('Space', true);
        else if (B.c > 8.6) await press('Space', false);
      }
      await w(35);
    }
    await clear();
  };

  const P = [/door/, /egg cup/, /envelope/, /Hold her wrist/, /Give it/, /Restore/];
  const t0 = Date.now();
  let last = '', asked = {}, farShot = false;
  try {
    while (Date.now() - t0 < 500000) {
      if (errs.some(e => /^ERR/.test(e))) { console.log('PAGE ERROR'); break; }
      const s = await S();
      if (s.over) break;
      if (s.hold) { await w(120); continue; }
      if (s.held && s.gateTo != null) {
        if (mode === 'deep' && !farShot) { farShot = true; await w(300); await shot('noor-far-arrive'); }
        await goto(s.gateTo); await w(250); continue;
      }
      if (s.fin) { await w(180); continue; }
      if (s.bout) {
        const B = s.bout;
        if (B.over || B.auto) { await w(180); continue; }
        if (B.k === 'phrase3') await playPhrase(B.id);
        else if (B.k === 'rope') await playRope(B.id);
        else if (B.k === 'post') await playPost(B.id);
        continue;
      }
      if (s.line && !s.held) { await key('Space', 40); await w(95); continue; }
      if (s.ch.length) {
        const c = P.map(r => s.ch.find(c => r.test(c.t))).find(Boolean) || s.ch[0];
        const idx = s.ch.indexOf(c);
        if (last === c.t && (asked[c.t] = (asked[c.t] || 0) + 1) > 8) { console.log('STUCK'); break; }
        last = c.t;
        await w(350);
        if (c.sx != null) {
          await goto(c.sx); await w(300);
          if (c.dec) { await key('Space', 50); await w(1000); await key('Space', 2200); }
          else if (c.do === 'hold') { await key('Space', 850); await w(250); }
          else await key('Space', 50);
        } else await key(String(idx + 1), 50);
        await w(450); continue;
      }
      await w(180);
    }
    await w(3200);
  } catch (e) {
    console.log('FAIL', e.message.slice(0, 400));
  }

  const out = await ev(() => ({
    fps: Object.fromEntries(Object.entries(window.__ft).map(([k, r]) => [k, [Math.round(1000 * r.n / r.ms), r.late, Math.round(r.worst), Math.round(r.ms / 1000)]])),
    spikes: window.__spikes,
    glCount: window.__glCount,
    glEvents: window.__glEvents,
    jumps: window.__jumps,
    cuts: window.__cuts,
    overlaps: window.__overlaps,
    over: MARKING.over,
  }));
  out.strips = strips;
  out.errs = [...new Set(errs)];
  fs.writeFileSync(outPre + '.json', JSON.stringify(out, null, 2));
  console.log('AUDIT', mode, 'DONE. FPS:', JSON.stringify(out.fps));
  console.log('glCount:', out.glCount, 'spikes>20ms:', out.spikes.length, 'worstSpikes:', JSON.stringify(out.spikes.slice().sort((a, b) => b.ms - a.ms).slice(0, 8)));
  console.log('jumps:', out.jumps.length, 'cuts:', out.cuts.length, 'overlaps:', out.overlaps.length, 'errs:', out.errs);
  await b.close();
})();
