// Round-2 Point 5 check driver (painted, on the chip):
// Part A (?chapter=2): Casimir's studio middle-of-floor getting up, warped showing, across end, C2 cards, ringing phone.
// Part B (?from=square): far-side ready and count-10 kick stills + Web Audio capture of rain / silence around far-side.
// Part C (?from=herring-decision Leave): Leave ending lights and porters still.
// Usage:
//   node run.mjs tool play/tools/c2r2-check5.cjs /abs/path/out2/check5
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const D = path.resolve(__dirname, '../dist/index.html');
const [, , outDir = '/tmp/c2r2-check5'] = process.argv;

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const b = process.env.BROWSER_WS
    ? await chromium.connect(process.env.BROWSER_WS)
    : await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });

  const openPage = async (q, withAudio = false) => {
    const p = await b.newPage({ viewport: { width: 1440, height: 860 } });
    const errs = [];
    p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GL Driver Message|READ-usage/.test(m.text())) errs.push(m.text()); });
    p.on('pageerror', e => errs.push('ERR ' + e.stack.slice(0, 600)));
    if (withAudio) {
      await p.addInitScript(() => {
        const join = AudioNode.prototype.connect;
        const R = window.__rec = { chunks: [], rec: null, t0: null, rate: null, err: null };
        AudioNode.prototype.connect = function (to, ...a) {
          const r = join.call(this, to, ...a);
          try {
            if (to instanceof AudioDestinationNode && !(this.context instanceof OfflineAudioContext)) {
              if (!R.rec) {
                const c = this.context;
                R.rate = c.sampleRate;
                R.tap = c.createMediaStreamDestination();
                const mime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : 'audio/webm';
                R.rec = new MediaRecorder(R.tap.stream, { mimeType: mime, audioBitsPerSecond: 192000 });
                R.rec.ondataavailable = e => { if (e.data.size) R.chunks.push(e.data); };
                R.rec.start(1000);
                R.t0 = performance.now();
              }
              if (this.context === R.tap.context) join.call(this, R.tap);
            }
          } catch (e) { R.err = String(e); }
          return r;
        };
      });
    }
    await p.goto('file://' + (process.env.DIST || D) + q);
    await p.waitForFunction(() => window.MARKING?.world, { timeout: 30000 });
    const w = t => p.waitForTimeout(t);
    const ev = (f, a) => p.evaluate(f, a);
    const key = async (k, ms = 60) => { await p.keyboard.down(k); await w(ms); await p.keyboard.up(k); };
    const down = {};
    const press = async (k, on) => { if (!!down[k] === on) return; down[k] = on; await p.keyboard[on ? 'down' : 'up'](k); };
    const clear = async () => { for (const k in down) await press(k, false); };
    const shot = async name => {
      await p.screenshot({ path: path.join(outDir, `${name}.jpg`), type: 'jpeg', quality: 84 });
      console.log('shot', name);
    };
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
    if (await ev(() => !!document.getElementById('open'))) { await w(250); await key('Space'); await w(250); }
    return { p, errs, w, ev, key, press, clear, shot, goto };
  };

  const K = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', space: 'Space' };
  const DO = { 1: ['press', 'right'], 2: ['on', 'right'], 3: ['on', 'right'], 4: ['on', 'right'], 5: ['on', 'right'], 6: ['free', 'right'], 7: ['tap', 'up'], 8: ['tap', 'down'], 9: ['press', 'left'], 10: ['on', 'left'], 11: ['on', 'left'], 12: ['on', 'left'], 13: ['nothing'] };

  const getS = ev => ev(() => {
    const M = MARKING, ww = M.world, B = ww.bout, l = M.line;
    return {
      hold: !!ww.hold,
      set: ww.set.id,
      x: ww.b.x,
      line: l && l.text,
      held: l && l.held,
      tags: l && l.tags,
      ch: M.choices.map(c => ({ t: c.text, at: c.at, do: c.do, dec: !!c.decision, sx: c.at && ww.spot(c.at) ? ww.apart().find(o => o[0] === c.at)?.[1] : undefined })),
      bout: B && { id: B.id, k: B.data.kind, state: B.state, over: B.over, place: B.place?.x, c: B.c, next: B.next?.(), hang: B.hang && { n: B.hang.n, what: B.hang.what, key: B.hang.key, t: B.hang.t }, stopped: B.stopped },
      go: ww.leaving && ww.leaving.t,
      fin: ww.finale && ww.finale.id,
      wc: ww.watch ? ww.watch.c : null,
      over: M.over,
    };
  });

  const summary = {};

  // ---- Part A: Studio -> Store -> Ringing Telephone ----
  {
    console.log('=== PART A: Studio & Phone ===');
    const h = await openPage('?chapter=2', false);
    const { w, ev, key, press, clear, shot, goto } = h;
    let last = '';
    const got = {};
    const t0 = Date.now();
    while (Date.now() - t0 < 150000) {
      const s = await getS(ev);
      if (s.hold) { await w(120); continue; }
      if (s.fin === 'herring-warped') {
        if (s.wc >= -0.2 && !got.w8) { got.w8 = 1; await shot('03-warped-start'); }
        if (s.wc >= 2.2 && !got.w10) { got.w10 = 1; await shot('04-warped-c10'); }
        if (s.wc >= 4.2 && !got.w12) { got.w12 = 1; await shot('05-warped-c12'); }
        await w(80);
        continue;
      }
      if (s.fin) { await w(200); continue; }
      if (s.bout?.id === 'herring-rise' && !s.bout.over) {
        const want = c => 'Arrow' + (c < 3 || (c >= 4 && c < 5) ? 'Down' : 'Up');
        let k = null;
        while (true) {
          const rs = await ev(() => { const ww = MARKING.world, B = ww.bout; return B?.data.kind === 'rise' && !B.over && !ww.hold ? { state: B.state, c: B.c, part: B.i, hang: B.hang?.t } : null; });
          if (!rs) break;
          if (rs.state === 'ready' && !got.r0) { got.r0 = 1; await w(300); await shot('01-studio-rise-ready'); }
          if (rs.state === 'run' && rs.c >= 3.0 && !got.r3) { got.r3 = 1; await shot('02-studio-rise-c3'); }
          const c = rs.state === 'run' ? rs.c : 1;
          const n = rs.hang > .5 ? want([1, 3, 4, 5][rs.part]) : want(Math.max(1, c - .05));
          if (n !== k || rs.state === 'ready') { if (k && k !== n) await press(k, false); await press(n, true); k = n; }
          await w(20);
        }
        await clear();
        await w(150);
        continue;
      }
      if (s.bout?.id === 'herring-across' && !s.bout.over) {
        const first = await ev(() => MARKING.world.bout?.c0);
        for (let i = 0; i < 4000; i++) {
          const a = await getS(ev), B = a.bout;
          if (!B || B.id !== 'herring-across' || B.over) break;
          if (B.state === 'place') { await clear(); await goto(B.place); await w(300); continue; }
          if (B.state === 'ready') {
            if (!got.ar) { got.ar = 1; await w(450); await shot('06-across-ready'); }
            const [d, k] = DO[first];
            await press(K[k], true);
            if (d === 'tap') { await w(60); await press(K[k], false); }
            await w(100);
            continue;
          }
          if (B.state === 'run') {
            if (B.c >= 5.2 && !got.a5) { got.a5 = 1; await shot('07-across-c5'); }
            if (B.c >= 6.6 && !got.a6) {
              got.a6 = 1;
              await shot('08-across-end');
              summary.acrossEndCas = await ev(() => {
                const ww = MARKING.world, C = ww.people.Casimir.b, q = C.pose, ph = ww.set.at.phone;
                let maxX = -1e9;
                for (let j = 0; j < q.length; j += 3) if (q[j] / 1000 > maxX) maxX = q[j] / 1000;
                return { casX: +C.x.toFixed(3), maxJointX: +maxX.toFixed(3), phoneX: +ph.x.toFixed(3), beritX: +ww.b.x.toFixed(3) };
              });
            }
            const n = B.next, e = DO[n];
            if (e && B.c >= n - .1) {
              if (e[0] === 'tap') await key(K[e[1]], 40);
              else if (e[0] === 'nothing') await clear();
              else if (e[0] === 'free') await press(K[e[1]], false);
              else await press(K[e[1]], true);
            }
          }
          await w(25);
        }
        await clear();
        continue;
      }
      if (s.line && !s.held) {
        if (s.line !== last) {
          last = s.line;
          if (/Thirteen grey shirts/.test(s.line) && !got.sh) { got.sh = 1; await w(800); await shot('09-store-shirts-card'); }
          if (/All twelve people/.test(s.line) && !got.po) { got.po = 1; await w(800); await shot('10-store-poster-card'); }
          if (/telephone is ringing/i.test(s.line)) {
            await w(900);
            await shot('11-argue-phone-ring');
            summary.phoneCheck = await ev(() => {
              const ww = MARKING.world, ph = ww.set.at.phone, V = ww.at(ph.z), px = V.x(ph.x);
              return { phoneX: +ph.x.toFixed(3), phoneScreenX: Math.round(px), canvasW: ww.W, visible: px >= 0 && px <= ww.W };
            });
            break;
          }
          if (s.tags?.act || s.tags?.scene || s.tags?.object || s.tags?.hold) await w(1000);
        }
        await key('Space', 40);
        await w(100);
        continue;
      }
      if (s.ch.length) {
        const c = s.ch[0];
        last = c.t;
        await w(500);
        if (c.sx != null) { await goto(c.sx); await w(400); await key('Space'); }
        else await key('1');
        await w(800);
        continue;
      }
      await w(200);
    }
    summary.partAErrs = h.errs;
    await h.p.close();
  }

  // ---- Part B: Square far-side overlap + rain/silence audio ----
  {
    console.log('=== PART B: Square Far-Side & Rain Audio ===');
    const h = await openPage('?from=square', true);
    const { w, ev, key, press, clear, shot, goto } = h;
    await ev(() => {
      const W = MARKING.world;
      const L = window.__sqlog = [];
      const toA = ts => (window.__rec?.t0 != null && ts != null ? +((ts - window.__rec.t0) / 1000).toFixed(3) : null);
      const push = (kind, data) => L.push({ a: toA(performance.now()), kind, ...data });
      const origCue = W.sound.cue.bind(W.sound);
      W.sound.cue = (id, o) => { push('cue', { id, o: o || null }); return origCue(id, o); };
      if (W.sound.score) {
        const origSil = W.sound.score.silence.bind(W.sound.score);
        W.sound.score.silence = fade => { push('silence', { fade: fade ?? 3 }); return origSil(fade); };
      }
      const up = W.update.bind(W);
      let prevB = null;
      W.update = dt => {
        up(dt);
        if (W.bout !== prevB) {
          if (prevB) push('bout_end', { id: prevB.id });
          if (W.bout) push('bout_start', { id: W.bout.id });
          prevB = W.bout;
        }
      };
    });

    let last = '';
    const got = {};
    const t0 = Date.now();
    let doneWhole = false;
    while (Date.now() - t0 < 150000 && !doneWhole) {
      const s = await getS(ev);
      if (s.hold) { await w(120); continue; }
      if (s.go != null) { await w(80); continue; }
      if (s.bout && !s.bout.over) {
        const B = s.bout;
        if (B.k === 'flock') {
          const over = B.id === 'herring-over';
          for (let i = 0; i < 4000; i++) {
            const a = await getS(ev), bb = a.bout;
            if (!bb || bb.id !== B.id || bb.over) break;
            if (bb.stopped) await clear();
            else await press(over ? 'ArrowRight' : 'ArrowLeft', true);
            if (over && i === 20) await key('ArrowUp');
            await w(120);
          }
          await clear();
          continue;
        }
        if (B.k === 'phrase') {
          const first = await ev(() => MARKING.world.bout?.c0);
          for (let i = 0; i < 4000; i++) {
            const a = await getS(ev), bb = a.bout;
            if (!bb || bb.id !== B.id || bb.over) break;
            if (bb.state === 'place') { await clear(); await goto(bb.place); await w(300); continue; }
            if (bb.state === 'ready') {
              await w(450);
              if (B.id === 'herring-far-side' && !got.fsr) {
                got.fsr = 1;
                await shot('12-farside-ready');
                summary.farsideReady = await ev(() => {
                  const ww = MARKING.world, C = ww.people.Casimir.b;
                  return { berit: [+ww.b.x.toFixed(3), +ww.b.z.toFixed(3)], cas: [+C.x.toFixed(3), +C.z.toFixed(3)], target: [+(ww.bout.by?.place?.x || 0).toFixed(3), +(ww.bout.by?.place?.z || 0).toFixed(3)] };
                });
              }
              const [d, k] = DO[first];
              await press(K[k], true);
              if (d === 'tap') { await w(60); await press(K[k], false); }
              await w(100);
              continue;
            }
            if (bb.state === 'run') {
              if (B.id === 'herring-far-side' && bb.c >= 7.1 && !got.fs7) { got.fs7 = 1; await shot('13-farside-c7'); }
              if (B.id === 'herring-far-side' && bb.c >= 10.1 && !got.fs10) { got.fs10 = 1; await shot('14-farside-c10-kick'); }
              const n = bb.next, e = DO[n];
              if (e && bb.c >= n - .1) {
                if (e[0] === 'tap') await key(K[e[1]], 40);
                else if (e[0] === 'nothing') await clear();
                else if (e[0] === 'free') await press(K[e[1]], false);
                else await press(K[e[1]], true);
              }
            }
            await w(25);
          }
          await clear();
          if (B.id === 'herring') {
            await w(3500);
            doneWhole = true;
          }
          continue;
        }
      }
      if (s.line && !s.held) {
        if (s.line !== last) {
          last = s.line;
          if (/timesheet/i.test(s.line)) await w(1200);
          else if (/seven backs/i.test(s.line)) { await w(2500); doneWhole = true; break; }
          else if (s.tags?.act || s.tags?.scene) await w(1000);
        }
        await key('Space', 40);
        await w(110);
        continue;
      }
      if (s.ch.length) {
        const c = s.ch[0];
        last = c.t;
        await w(400);
        if (c.sx != null) { await goto(c.sx); await w(350); await key('Space'); }
        else await key('1');
        await w(700);
        continue;
      }
      await w(200);
    }

    // Advance two lines past herring so rain-square resumes in the recording.
    for (let j = 0; j < 4; j++) {
      await key('Space', 40);
      await w(1200);
    }

    const audio = await ev(() => new Promise(resolve => {
      const R = window.__rec;
      if (!R || !R.rec) return resolve({ b64: '', rate: 0 });
      const done = () => {
        const blob = new Blob(R.chunks, { type: R.rec.mimeType || 'audio/webm' });
        const fr = new FileReader();
        fr.onload = () => { const s = String(fr.result || ''); resolve({ b64: s.slice(s.indexOf(',') + 1), rate: R.rate }); };
        fr.readAsDataURL(blob);
      };
      if (R.rec.state === 'inactive') return done();
      R.rec.addEventListener('stop', done, { once: true });
      R.rec.stop();
    }));
    const bytes = audio.b64 ? Buffer.from(audio.b64, 'base64') : Buffer.alloc(0);
    fs.writeFileSync(path.join(outDir, 'square-rain.webm'), bytes);
    summary.squareLog = await ev(() => window.__sqlog);
    summary.squareAudioBytes = bytes.length;
    summary.partBErrs = h.errs;
    await h.p.close();
  }

  // ---- Part C: Leave ending lights over porters ----
  {
    console.log('=== PART C: Leave Ending ===');
    const h = await openPage('?from=herring-decision', false);
    const { w, ev, key, shot, goto } = h;
    let shotLeave = false;
    const t0 = Date.now();
    while (Date.now() - t0 < 60000 && !shotLeave) {
      const s = await getS(ev);
      if (s.hold) { await w(100); continue; }
      if (s.fin === 'herring-left') {
        if (s.wc >= 6.5) {
          shotLeave = true;
          await shot('15-leave-c7-lights');
          summary.leavePositions = await ev(() => {
            const ww = MARKING.world;
            return {
              porters: ['Wen', 'Mags', 'Oskar', 'Porter1', 'Porter2', 'Porter3', 'Porter4', 'Porter5'].map(n => {
                const b = ww.people?.[n]?.b;
                return b ? [n, +b.x.toFixed(2), +b.z.toFixed(2)] : [n, null, null];
              }),
              lamps: (ww.watch?.cast || []).map(o => [+o.x.toFixed(2), +o.z.toFixed(2)]),
            };
          });
        }
        await w(80);
        continue;
      }
      if (s.line && !s.held) { await key('Space', 40); await w(110); continue; }
      if (s.ch.length) {
        const c = s.ch.find(x => /Leave/.test(x.t)) || s.ch[0];
        await w(400);
        if (c.sx != null) { await goto(c.sx); await w(400); await key('Space'); await w(2300); await key('Space', 2700); }
        else await key(String(s.ch.indexOf(c) + 1));
        await w(700);
        continue;
      }
      await w(150);
    }
    summary.partCErrs = h.errs;
    await h.p.close();
  }

  fs.writeFileSync(path.join(outDir, 'summary.json'), JSON.stringify(summary, null, 2));
  console.log('CHECK5 SUMMARY', JSON.stringify({
    acrossEndCas: summary.acrossEndCas,
    phoneCheck: summary.phoneCheck,
    farsideReady: summary.farsideReady,
    squareAudioBytes: summary.squareAudioBytes,
    leavePorters: summary.leavePositions?.porters?.length,
    errs: [summary.partAErrs, summary.partBErrs, summary.partCErrs],
  }));
  await b.close();
})();
