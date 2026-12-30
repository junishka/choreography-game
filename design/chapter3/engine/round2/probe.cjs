// Comprehensive painted probe for chapter three second round:
//   - Burst stills 0.1 s apart across count 3, counts 13..18, counts 19..24, and counts 7..8.4 (mooring-lean + mooring-post)
//   - Full-size strip screenshot + exact DOM computed font-size & pixel bounding boxes in mooring-noor and mooring-post
//   - Stills for helmet/portrait, Move over, fall clearance in mooring-down/mooring-noor/mooring-noor-restored, lights-out & walk home (boots + coat back on)
//   - Clean screenshot-free rAF frame-time measurements in mooring-rope, mooring-noor, and mooring-noor-restored
const fs = require('node:fs');
const path = require('node:path');
const L = require('../repo/play/tools/lib.cjs');

const OUT = path.resolve(__dirname);
const BURST = path.join(OUT, 'burst');
fs.mkdirSync(BURST, { recursive: true });

(async () => {
  const h = await L('?chapter=3');
  const { p, w, ev, key } = h;
  const t0 = Date.now();
  const T = () => ((Date.now() - t0) / 1000).toFixed(1) + 's';
  const down = {};
  const press = async (k, on) => {
    if (!!down[k] === on) return;
    down[k] = on;
    await p.keyboard[on ? 'down' : 'up'](k);
  };
  const clear = async () => { for (const k in down) await press(k, false); };
  const shot = async (name, opts = {}) => {
    await ev(() => { window.__shotBusy = true; });
    await p.screenshot({ path: path.join(OUT, name), type: 'jpeg', quality: 90, ...opts });
    await ev(() => { window.__shotBusy = false; window.__shotEnd = performance.now(); });
  };
  const burstShot = async name => {
    await ev(() => { window.__shotBusy = true; });
    await p.screenshot({ path: path.join(BURST, name), type: 'jpeg', quality: 86 });
    await ev(() => { window.__shotBusy = false; window.__shotEnd = performance.now(); });
  };

  if (await ev(() => !!document.getElementById('open'))) {
    await w(400);
    await key('Space');
    await w(300);
  }

  // Install stray-walk watch, frame-span tracker, and clean rAF frame-time monitor
  await ev(() => {
    const W = MARKING.world, up = W.update.bind(W);
    let run = 0, x = W.b.x, set = '', lastKey = -9;
    W.strays = [];
    W.rounds3 = [];
    const KEYS = {};
    addEventListener('keydown', e => { KEYS[e.key] = 1; lastKey = W.t; }, true);
    addEventListener('keyup', e => { delete KEYS[e.key]; lastKey = W.t; }, true);
    W.update = dt => {
      const held = !!W.hold;
      up(dt);
      const d = Math.abs(W.b.x - x), B = W.bout, k = Object.keys(KEYS).length;
      x = W.b.x;
      if (B) {
        let rec = W.rounds3.find(r => r.B === B);
        if (!rec) W.rounds3.push(rec = { B, id: B.id, fMin: 1e9, fMax: -1 });
        const cf = W.b.clip3?.f ?? W.people?.Noor?.b.clip3?.f;
        if (cf != null && (B.running || B.state === 'run' || B.leanT > 0)) {
          rec.fMin = Math.min(rec.fMin, Math.round(cf));
          rec.fMax = Math.max(rec.fMax, Math.round(cf));
        }
      }
      const phrase = B?.data.kind === 'phrase3' && W.t - lastKey < 1.3;
      if (k || held || W.hold || W.finale || W.watch3 || W.set.id !== set || phrase || B?.auto || d < 1e-4) {
        set = W.set.id; run = 0; return;
      }
      run += d;
      if (run > .85 && !W.strays.some(s => Math.abs(s.t - W.t) < 2)) {
        W.strays.push({ t: +W.t.toFixed(1), set, x: +x.toFixed(2), bout: B?.id });
      }
    };
    window.__perf = {};
    let lastT = performance.now();
    const tick = now => {
      const dt = now - lastT;
      lastT = now;
      const tag = window.__perfTag;
      if (tag && !window.__shotBusy && (now - (window.__shotEnd || 0)) > 120 && dt > 0 && dt < 500) {
        (window.__perf[tag] ||= []).push(dt);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  const S = () => ev(() => {
    const M = MARKING, w = M.world, B = w.bout, l = M.line;
    return {
      hold: !!w.hold,
      set: w.set.id,
      x: w.b.x,
      nx: w.people?.Noor?.b.x ?? null,
      nz: w.people?.Noor?.b.z ?? null,
      bz: w.b.z,
      line: l && l.text,
      held: l && l.held,
      tags: l && l.tags,
      gateTo: M.gate?.to ?? null,
      ch: M.choices.map(c => ({
        t: c.text, at: c.at, do: c.do, dec: !!c.decision,
        sx: c.at && w.spot(c.at) ? w.apart().find(o => o[0] === c.at)?.[1] : undefined,
      })),
      bout: B && {
        id: B.id, k: B.data.kind, state: B.state, over: B.over, auto: !!B.auto,
        place: B.startAt?.x ?? B.ps?.x ?? null,
        c: B.c, c0: B.c0, c1: B.c1,
        f: w.b.clip3?.f ?? w.people?.Noor?.b.clip3?.f ?? null,
        next: B.next?.(),
        hang: !!B.hang,
        wind: B.wind ?? 0,
        L: B.L ?? null,
        stopStage: !!B.stopStage,
        gripped: !!B.gripped,
        slipped: !!B.slipped,
      },
      fin: w.finale && w.finale.id,
      ft: w.finale?.t ?? 0,
      over: M.over,
      wear: w.wearing(),
      noorBare: !!w.shown?.bare,
      helmetOff: !!w.shown?.helmetOff,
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
      await w(260);
    }
  };

  const measureStrip = async label => {
    return await ev(lbl => {
      const how = document.getElementById('how');
      const box = document.getElementById('steps3');
      if (!how || !box) return null;
      const hr = how.getBoundingClientRect();
      const items = [...box.children].map(el => {
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return {
          tag: el.tagName,
          cls: el.className,
          text: el.textContent,
          fontSize: parseFloat(cs.fontSize),
          fontFamily: cs.fontFamily,
          w: +r.width.toFixed(1),
          h: +r.height.toFixed(1),
          scrollW: el.scrollWidth,
          clientW: el.clientWidth,
          overflow: el.scrollWidth > el.clientWidth + 1,
          opacity: parseFloat(cs.opacity),
        };
      });
      const v = document.getElementById('verdict');
      const vr = v ? v.getBoundingClientRect() : null;
      return {
        label: lbl,
        howBox: { x: +hr.x.toFixed(1), y: +hr.y.toFixed(1), w: +hr.width.toFixed(1), h: +hr.height.toFixed(1) },
        verdict: v ? { text: v.textContent, fontSize: parseFloat(getComputedStyle(v).fontSize), h: vr ? +vr.height.toFixed(1) : 0 } : null,
        minFontPx: Math.min(...items.map(i => i.fontSize)),
        anyOverflow: items.some(i => i.overflow),
        items,
      };
    }, label);
  };

  const stripReports = [];
  const K = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', space: 'Space' };
  const DO = {
    1: { do: 'tap', key: 'up' }, 2: { do: 'tap', key: 'space' }, 3: { do: 'tap', key: 'right' },
    4: { do: 'press', key: 'left' }, 5: { do: 'on', key: 'left' }, 6: { do: 'on', key: 'left' },
    7: { do: 'press', key: 'space' }, 8: { do: 'free', key: 'space' },
    9: { do: 'nothing' }, 10: { do: 'nothing' }, 11: { do: 'nothing' }, 12: { do: 'nothing' },
    13: { do: 'press', key: 'right' }, 14: { do: 'on', key: 'right' }, 15: { do: 'press', key: 'down' },
    16: { do: 'on', key: 'down', tap: 'space' }, 17: { do: 'on', key: 'down', tap: 'right' }, 18: { do: 'tap', key: 'up', free: 'down' },
    19: { do: 'press', key: 'right' }, 20: { do: 'press', key: 'down' }, 21: { do: 'on', key: 'down', tap: 'space' },
    22: { do: 'on', key: 'down', tap: 'right' }, 23: { do: 'on', key: 'down' }, 24: { do: 'tap', key: 'up', free: 'down' },
  };

  const playPhrase = async id => {
    let lastBurst = 0, bIdx = 0, stripDone = false, fall1Shot = false, fall2Shot = false;
    if (id === 'mooring-noor') await ev(() => { window.__perfTag = 'mooring-noor'; });
    for (let i = 0; i < 6000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.state === 'place') { await clear(); await goto(B.place); await w(300); continue; }
      if (B.state === 'wind') {
        if (B.wind < 1) await press('ArrowLeft', true);
        else await press('ArrowLeft', false);
        await w(35);
        continue;
      }
      if (B.state === 'ready') {
        await clear();
        await w(250);
        const e = DO[B.c0];
        if (e.do === 'tap') await key(K[e.key], 55);
        else await press(K[e.key], true);
        await w(70);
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
        // Burst captures every 0.1 s for the requested stretches
        const nowMs = Date.now();
        if (nowMs - lastBurst >= 100) {
          if (id === 'mooring-out' && B.c >= 2.55 && B.c <= 3.75) {
            lastBurst = nowMs;
            await burstShot(`c3-${String(bIdx++).padStart(2, '0')}-c${B.c.toFixed(2)}-f${Math.round(B.f || 0)}.jpg`);
          } else if (id === 'mooring-lean' && B.c >= 6.85 && B.c <= 8.50) {
            lastBurst = nowMs;
            await burstShot(`lean-${String(bIdx++).padStart(2, '0')}-c${B.c.toFixed(2)}-f${Math.round(B.f || 0)}.jpg`);
          } else if (id === 'mooring-down' && B.c >= 13.0 && B.c <= 18.6) {
            lastBurst = nowMs;
            await burstShot(`down-${String(bIdx++).padStart(2, '0')}-c${B.c.toFixed(2)}-f${Math.round(B.f || 0)}.jpg`);
          } else if (id === 'mooring-again' && B.c >= 19.0 && B.c <= 24.6) {
            lastBurst = nowMs;
            await burstShot(`again-${String(bIdx++).padStart(2, '0')}-c${B.c.toFixed(2)}-f${Math.round(B.f || 0)}.jpg`);
          }
        }
        // In mooring-noor: capture full-size strip + fall 1 + fall 2 stills (minimal shots to keep rAF perf clean)
        if (id === 'mooring-noor' && !stripDone && B.c >= 15.85 && B.c <= 16.35) {
          stripDone = true;
          stripReports.push(await measureStrip('mooring-noor-c16'));
          await shot('p05-strip-noor-full.jpg');
          const box = await p.locator('#how').boundingBox();
          if (box) await shot('p04-strip-noor-crop.jpg', { clip: { x: Math.max(0, box.x - 6), y: Math.max(0, box.y - 6), width: box.width + 12, height: box.height + 12 } });
        }
        if (id === 'mooring-noor' && !fall1Shot && B.c >= 16.6) {
          fall1Shot = true;
          await shot('p06-noor-fall1-c16.jpg');
        }
        if (id === 'mooring-noor' && !fall2Shot && B.c >= 21.5) {
          fall2Shot = true;
          await shot('p07-noor-fall2-c21.jpg');
        }

        if (e && B.c >= n - .12) {
          if (e.tap) {
            await press(K[e.key], true);
            await w(30);
            await key(K[e.tap], 50);
          } else if (e.do === 'nothing') {
            await clear();
          } else if (e.do === 'free') {
            await press(K[e.key], false);
          } else if (e.do === 'tap') {
            if (e.free) await press(K[e.free], false);
            await key(K[e.key], 50);
          } else {
            await press(K[e.key], true);
          }
        } else if (n > B.c1 && B.c1 !== 6) {
          await clear();
        }
      }
      await w(20);
    }
    if (id === 'mooring-noor') await ev(() => { window.__perfTag = null; });
    await clear();
  };

  const playRope = async id => {
    let helmetShot = false, leanShot = false;
    await ev(() => { window.__perfTag = 'mooring-rope'; });
    for (let i = 0; i < 4000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      const d = s.x - (s.nx ?? 6.5), target = (s.nx ?? 6.5) + B.L * .94;
      if (B.stopStage) {
        await press('Shift', false);
        if (d < B.L * .90) {
          await press('Space', false); await press('ArrowLeft', false); await press('ArrowRight', true);
        } else {
          await press('ArrowLeft', false); await press('ArrowRight', false); await press('Space', true);
          if (!leanShot) { leanShot = true; await w(850); await shot('p02-rope-lean.jpg'); }
        }
      } else {
        const diff = target - s.x;
        await press('Shift', B.L < 3.5);
        if (diff > .16) { await press('ArrowLeft', false); await press('ArrowRight', true); }
        else if (diff < -.16) { await press('ArrowRight', false); await press('ArrowLeft', true); }
        else { await press('ArrowLeft', false); await press('ArrowRight', false); }
        if (!helmetShot && i === 22) { helmetShot = true; await shot('p01-rope-helmet.jpg'); }
      }
      await w(50);
    }
    await ev(() => { window.__perfTag = null; });
    await clear();
  };

  const playPost = async id => {
    let lastBurst = 0, bIdx = 0, stripDone = false;
    for (let i = 0; i < 3000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.state === 'place') { await clear(); await goto(B.place); await w(250); continue; }
      if (B.state === 'ready') { await w(200); await key('Space', 55); await w(100); continue; }
      if (B.state === 'run') {
        if (B.c >= 6.5 && B.c <= 8.6) await press('Space', true);
        else if (B.c > 8.6) await press('Space', false);
        if (!stripDone && B.c >= 7.02 && B.c <= 7.20) {
          stripDone = true;
          stripReports.push(await measureStrip('mooring-post-c7'));
          const box = await p.locator('#how').boundingBox();
          if (box) await shot('p08-strip-post-crop.jpg', { clip: { x: Math.max(0, box.x - 6), y: Math.max(0, box.y - 6), width: box.width + 12, height: box.height + 12 } });
        }
        const nowMs = Date.now();
        if (B.c >= 6.85 && B.c <= 8.55 && nowMs - lastBurst >= 95) {
          lastBurst = nowMs;
          await burstShot(`post-${String(bIdx++).padStart(2, '0')}-c${B.c.toFixed(2)}-f${Math.round(B.f || 0)}${B.slipped ? '-slip' : ''}.jpg`);
        }
      }
      await w(20);
    }
    await clear();
  };

  const P = [/think about/, /egg cup/, /envelope/, /Hold her wrist/, /Give it/, /Restore/];
  let last = '', dance = '', restoredShots = 0, walkHomeShot = false;
  try {
    while (Date.now() - t0 < 520 * 1000) {
      if (h.errs.some(e => /^ERR/.test(e))) { console.log('PAGE ERROR'); break; }
      const s = await S();
      if (s.over) break;
      if (s.hold) { await w(100); continue; }
      if (s.held && s.gateTo != null) {
        await goto(s.gateTo);
        await w(200);
        continue;
      }
      if (s.fin) {
        if (dance !== s.fin) {
          dance = s.fin;
          console.log(T(), 'dance', s.fin);
          if (s.fin === 'mooring-noor-restored') await ev(() => { window.__perfTag = 'mooring-noor-restored'; });
        }
        if (s.fin === 'mooring-noor-restored') {
          if (restoredShots === 0 && s.ft >= 12.2) { restoredShots = 1; await shot('p09-restored-fall1.jpg'); }
          if (restoredShots === 1 && s.ft >= 16.5) { restoredShots = 2; await shot('p10-restored-fall2.jpg'); }
        }
        await w(120);
        continue;
      }
      if (dance === 'mooring-noor-restored') await ev(() => { window.__perfTag = null; });
      dance = '';

      if (s.bout) {
        const B = s.bout;
        if (last !== B.id) { last = B.id; console.log(T(), 'round', B.id); }
        if (B.over || B.auto) { await w(140); continue; }
        if (B.k === 'phrase3') await playPhrase(B.id);
        else if (B.k === 'rope') await playRope(B.id);
        else if (B.k === 'post') await playPost(B.id);
        continue;
      }
      if (s.line && !s.held) {
        if (s.line !== last) {
          last = s.line;
          if (s.tags?.act === 'helmet-off') {
            await w(1400);
            const cur = await S();
            console.log(T(), 'Move over positions: Berit=(', cur.x.toFixed(2), cur.bz.toFixed(2), ') Noor=(', cur.nx?.toFixed(2), cur.nz?.toFixed(2), ')');
            await shot('p03-move-over.jpg');
          }
          if (s.tags?.act === 'lights-out') {
            await w(900);
            const cur = await S();
            console.log(T(), 'lights-out wear:', JSON.stringify(cur.wear), 'noorBare:', cur.noorBare);
            await shot('p11-lights-out-boots-coat.jpg');
          }
          if (s.tags?.act === 'hum' && !walkHomeShot) {
            walkHomeShot = true;
            await w(600);
            const cur = await S();
            console.log(T(), 'walk-home wear:', JSON.stringify(cur.wear), 'noorBare:', cur.noorBare);
            await shot('p12-walk-home-coat-shoes.jpg');
          }
        }
        await key('Space', 40);
        await w(85);
        continue;
      }
      if (s.ch.length) {
        const c = P.map(r => s.ch.find(c => r.test(c.t))).find(Boolean) || s.ch[0];
        const idx = s.ch.indexOf(c);
        await w(350);
        if (c.sx != null) {
          await goto(c.sx);
          await w(300);
          if (c.dec) { await key('Space', 50); await w(900); await key('Space', 2200); }
          else if (c.do === 'hold') { await key('Space', 850); await w(200); }
          else await key('Space', 50);
        } else {
          await key(String(idx + 1), 50);
        }
        await w(500);
        continue;
      }
      await w(150);
    }
    await w(2800);
    await shot('p13-end.jpg');
  } catch (e) {
    console.log('FAIL', e.message);
  }

  const perfRaw = await ev(() => window.__perf);
  const summarize = arr => {
    if (!arr?.length) return null;
    const s = [...arr].sort((a, b) => a - b);
    const sum = s.reduce((a, b) => a + b, 0);
    const pct = q => s[Math.min(s.length - 1, Math.floor(q * s.length))];
    return {
      frames: s.length,
      seconds: +(sum / 1000).toFixed(1),
      fps: +(s.length / (sum / 1000)).toFixed(1),
      medianMs: +pct(.5).toFixed(2),
      p95Ms: +pct(.95).toFixed(2),
      worstMs: +s[s.length - 1].toFixed(2),
      over20ms: s.filter(x => x > 20).length,
      over34ms: s.filter(x => x > 34).length,
    };
  };
  const perf = Object.fromEntries(Object.entries(perfRaw).map(([k, v]) => [k, summarize(v)]));
  const outJson = {
    perf,
    stripReports,
    rounds: await ev(() => MARKING.world.rounds3.map(r => [r.id, r.fMax >= 0 ? `${r.fMin}-${r.fMax}` : '-', r.B.value ?? null])),
    strays: await ev(() => MARKING.world.strays),
    errors: [...new Set(h.errs)],
  };
  fs.writeFileSync(path.join(OUT, 'probe-results.json'), JSON.stringify(outJson, null, 2));
  console.log('PERF:', JSON.stringify(perf));
  console.log('STRIP:', JSON.stringify(stripReports.map(r => ({ label: r.label, howW: r.howBox.w, minFontPx: r.minFontPx, anyOverflow: r.anyOverflow, verdict: r.verdict }))));
  console.log('rounds', JSON.stringify(outJson.rounds));
  console.log('walked by itself', JSON.stringify(outJson.strays));
  console.log('errors', outJson.errors);
  await h.b.close();
})();
