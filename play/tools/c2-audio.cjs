// Audio-recording and FPS-timing keyboard driver for chapter two (G2 second look).
// Captures everything sent to Web Audio destination from before page load, logs exact cue, dance, round,
// leaving, and elbow timestamps relative to the recording start, and times every frame with zero screenshots.
// Usage:
//   node run.mjs tool play/tools/c2-audio.cjs '?chapter=2' /abs/path/out/c2-restore 'Open it,Restore' 700
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const D = path.resolve(__dirname, '../dist/index.html');
const [, , q = '?chapter=2', outPre = '/tmp/c2-audio', prefs = 'Open it,Restore', most = '700'] = process.argv;
const P = prefs.split(',').filter(Boolean).map(x => new RegExp(x));

(async () => {
  const b = process.env.BROWSER_WS
    ? await chromium.connect(process.env.BROWSER_WS)
    : await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 860 } });
  const errs = [];
  p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GL Driver Message|READ-usage/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', e => errs.push('ERR ' + e.stack.slice(0, 600)));
  p.on('request', r => { if (/^http/.test(r.url())) errs.push('NET ' + r.url()); });

  await p.addInitScript(() => {
    const join = AudioNode.prototype.connect;
    const R = window.__rec = { chunks: [], rec: null, t0: null, rate: null, err: null, contexts: 0 };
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
            R.contexts++;
          }
          if (this.context === R.tap.context) join.call(this, R.tap);
        }
      } catch (e) { R.err = String(e); }
      return r;
    };
    const origGetCtx = HTMLCanvasElement.prototype.getContext;
    window.__glCount = 0;
    HTMLCanvasElement.prototype.getContext = function (type, ...a) {
      const ctx = origGetCtx.call(this, type, ...a);
      if (ctx && (type === 'webgl2' || type === 'webgl')) window.__glCount++;
      return ctx;
    };
  });

  await p.goto('file://' + (process.env.DIST || D) + q);
  await p.waitForFunction(() => window.MARKING?.world, { timeout: 30000 });
  const w = t => p.waitForTimeout(t);
  const ev = (f, a) => p.evaluate(f, a);
  const key = async (k, ms = 60) => { await p.keyboard.down(k); await w(ms); await p.keyboard.up(k); };
  const t0 = Date.now();
  const T = () => ((Date.now() - t0) / 1000).toFixed(0) + 's';

  // Instrument FPS, strays, sound cues, and every bout/watch/leaving/elbow transition with audio clock timestamps.
  await ev(() => {
    const W = MARKING.world;
    const F = window.__ft = {};
    let ftPrev = performance.now();
    const tickFps = n => {
      const d = n - ftPrev;
      ftPrev = n;
      const B = W.bout;
      const k = W.set.id + (B ? ':' + B.id : W.finale ? ':' + (W.finale.id || W.finale.kind) : '');
      const r = F[k] ||= { n: 0, late: 0, worst: 0, ms: 0 };
      r.n++;
      r.ms += d;
      if (d > 20) r.late++;
      if (d > r.worst) r.worst = d;
      requestAnimationFrame(tickFps);
    };
    requestAnimationFrame(tickFps);

    const L = window.__alog = [];
    const wall0 = performance.now();
    const at = () => {
      const now = performance.now();
      return {
        a: window.__rec?.t0 != null ? +((now - window.__rec.t0) / 1000).toFixed(3) : null,
        w: +((now - wall0) / 1000).toFixed(3),
      };
    };
    const push = (kind, data) => L.push({ ...at(), kind, ...data });

    const s = W.sound;
    const origCue = s.cue.bind(s);
    s.cue = (id, o) => {
      push('cue', { id, o: o || null });
      return origCue(id, o);
    };
    const origMake = s.make.bind(s);
    s.make = (kind, o) => {
      if (kind !== 'foot') push('make', { what: kind, level: o?.level ?? null, stop: !!o?.stop });
      return origMake(kind, o);
    };
    if (s.score) {
      const origSil = s.score.silence.bind(s.score);
      s.score.silence = fade => {
        push('silence', { fade: fade ?? 3 });
        return origSil(fade);
      };
    }

    const up = W.update.bind(W);
    let run = 0;
    let x = W.b.x;
    let set = '';
    let keyAt = -9;
    W.strays = [];
    W.rounds2 = [];
    const KEYS = {};
    addEventListener('keydown', e => { KEYS[e.key] = 1; keyAt = W.t; }, true);
    addEventListener('keyup', e => { delete KEYS[e.key]; keyAt = W.t; }, true);

    let lastSet = '';
    let lastLine = '';
    let lastBout = null;
    let lastBState = '';
    let lastBLost = false;
    let lastBOver = false;
    let lastWatch = null;
    let lastWOn = false;
    let lastWZero = false;
    let lastWEnd = false;
    let lastWDone = false;
    let lastWGone = false;
    let lastLeave = null;
    let lastLShut = false;
    let lastLGone = false;
    let lastElbow = null;
    let lastEShown = false;
    let lastClkFin = false;
    let lastCueId = null;

    W.update = dt => {
      const held = !!W.hold;
      up(dt);
      const d = Math.abs(W.b.x - x);
      const B = W.bout;
      const k = Object.keys(KEYS).length;
      x = W.b.x;
      const phrase = B?.data.kind === 'phrase' && W.t - keyAt < 1.3;
      if (B && !W.rounds2.some(r => r.B === B)) W.rounds2.push({ B, id: B.id });
      if (k || held || W.hold || W.finale || W.set.id !== set || phrase || B?.auto || MARKING.tune.pressMode && B?.owns?.() || d < 1e-4) {
        set = W.set.id;
        run = 0;
      } else {
        run += d;
        if (run > .85 && !W.strays.some(z => Math.abs(z.t - W.t) < 2)) {
          W.strays.push({ t: +W.t.toFixed(1), set, x: +x.toFixed(2), bout: B?.id });
        }
      }

      if (W.set.id !== lastSet) {
        lastSet = W.set.id;
        push('scene', { id: lastSet });
      }
      const ln = MARKING.line;
      if (ln && !ln.held && ln.text !== lastLine) {
        lastLine = ln.text;
        push('line', { who: ln.who || '', text: ln.text.slice(0, 90), tags: ln.tags || {} });
      }

      if (B !== lastBout) {
        if (lastBout) push('bout_removed', { id: lastBout.id });
        lastBout = B;
        lastBState = '';
        lastBLost = false;
        lastBOver = false;
        if (B) push('bout_start', { id: B.id, kind: B.data.kind });
      }
      if (B) {
        const st = B.state || (B.data.kind === 'flock' ? 'flock' : B.data.kind === 'lead' ? 'lead' : '');
        if (st !== lastBState) {
          lastBState = st;
          push('bout_state', { id: B.id, state: st, c: B.c ?? null });
        }
        if (B.lost && !lastBLost) {
          lastBLost = true;
          push('bout_lost', { id: B.id, c: B.c ?? null });
        }
        if (B.over && !lastBOver) {
          lastBOver = true;
          push('bout_over', { id: B.id, over: B.over, value: B.value ?? null });
        }
      }

      const S = W.watch;
      if (S !== lastWatch) {
        if (lastWatch) push('watch_cleared', { id: lastWatch.id });
        lastWatch = S;
        lastWOn = false;
        lastWZero = false;
        lastWEnd = false;
        lastWDone = false;
        lastWGone = false;
        if (S) push('watch_begin', { id: S.id, lead: S.D.lead || 0, pace: S.D.pace, more: S.D.more });
      }
      if (S) {
        if (S.on && !lastWOn) {
          lastWOn = true;
          push('watch_on', { id: S.id, c: +S.c.toFixed(3), cue: W.sound.now().id });
        }
        if (S.on && S.c >= 0 && !lastWZero) {
          lastWZero = true;
          push('watch_dance_start', { id: S.id, c: +S.c.toFixed(3) });
        }
        if (S.end != null && S.c >= S.end && !lastWEnd) {
          lastWEnd = true;
          push('watch_dance_end', { id: S.id, c: +S.c.toFixed(3), end: +S.end.toFixed(3) });
        }
        if (S.done && !lastWDone) {
          lastWDone = true;
          push('watch_page_free', { id: S.id, c: +S.c.toFixed(3) });
        }
        if (S.gone && !lastWGone) {
          lastWGone = true;
          push('watch_gone', { id: S.id, c: +S.c.toFixed(3) });
        }
      }

      if (W.leaving !== lastLeave) {
        if (lastLeave) push('leaving_end', {});
        lastLeave = W.leaving;
        lastLShut = false;
        lastLGone = false;
        if (lastLeave) push('leaving_start', {});
      }
      if (W.leaving) {
        if (W.leaving.shut && !lastLShut) { lastLShut = true; push('leaving_shut', { lt: +W.leaving.t.toFixed(2) }); }
        if (W.leaving.gone && !lastLGone) { lastLGone = true; push('leaving_trams_go', { lt: +W.leaving.t.toFixed(2) }); }
      }

      if (W.elbow !== lastElbow) {
        if (lastElbow) push('elbow_done', {});
        lastElbow = W.elbow;
        lastEShown = false;
        if (lastElbow) push('elbow_start', {});
      }
      if (W.elbow && W.elbow.shown && !lastEShown) {
        lastEShown = true;
        push('elbow_shown', { et: +W.elbow.t.toFixed(2) });
      }

      const clk = s.score?.clock?.();
      const cid = clk?.cue || null;
      if (cid !== lastCueId) {
        lastCueId = cid;
        lastClkFin = false;
      }
      if (clk && clk.finished && !lastClkFin) {
        lastClkFin = true;
        push('score_finished', { cue: clk.cue, sinceCue: clk.sinceCue });
      }
    };
  });

  const down = {};
  const press = async (k, on) => { if (!!down[k] === on) return; down[k] = on; await p.keyboard[on ? 'down' : 'up'](k); };
  const clear = async () => { for (const k in down) await press(k, false); };

  if (await ev(() => !!document.getElementById('open'))) {
    await w(350);
    await key('Space');
    await w(350);
  }

  const S = () => ev(() => {
    const M = MARKING, ww = M.world, B = ww.bout, l = M.line;
    return {
      hold: !!ww.hold, set: ww.set.id, x: ww.b.x,
      line: l && l.text, held: l && l.held, tags: l && l.tags,
      ch: M.choices.map(c => ({ t: c.text, at: c.at, do: c.do, dec: !!c.decision, l: c.learned, sx: c.at && ww.spot(c.at) ? ww.apart().find(o => o[0] === c.at)?.[1] : undefined })),
      bout: B && {
        id: B.id, k: B.data.kind, state: B.state, over: B.over, auto: !!B.auto,
        place: B.place?.x, c: B.c, next: B.next?.(),
        hang: B.hang && { n: B.hang.n, what: B.hang.what, key: B.hang.key, t: B.hang.t },
        on: B.virtual || {}, onF: B.on, lost: B.lost, stopped: B.stopped,
        want: B.now_ && ww.set.marks[B.now_.mark].x,
      },
      go: ww.leaving && ww.leaving.t,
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

  const rise = async () => {
    const see = () => ev(() => {
      const ww = MARKING.world, B = ww.bout;
      return B?.data.kind === 'rise' && !B.over && !B.auto && !ww.hold
        ? { state: B.state, c: B.c, part: B.i, hang: B.hang?.t }
        : null;
    });
    const want = c => 'Arrow' + (c < 3 || c >= 4 && c < 5 ? 'Down' : 'Up');
    let s = await see();
    let k = null;
    if (!s) return false;
    console.log(T(), 'round herring-rise');
    while (s = await see()) {
      const c = s.state === 'run' ? s.c : 1;
      const n = s.hang > .5 ? want([1, 3, 4, 5][s.part]) : want(Math.max(1, c - .05));
      if (n !== k || s.state === 'ready') {
        if (k && k !== n) await press(k, false);
        await press(n, true);
        k = n;
      }
      await w(20);
    }
    await w(150);
    await clear();
    return true;
  };

  const K = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', space: 'Space' };
  const DO = {
    1: ['press', 'right'], 2: ['on', 'right'], 3: ['on', 'right'], 4: ['on', 'right'], 5: ['on', 'right'], 6: ['free', 'right'],
    7: ['tap', 'up'], 8: ['tap', 'down'],
    9: ['press', 'left'], 10: ['on', 'left'], 11: ['on', 'left'], 12: ['on', 'left'], 13: ['nothing'],
  };

  const phrase = async id => {
    const first = await ev(() => MARKING.world.bout?.c0);
    for (let i = 0; i < 4000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.auto) { await w(100); continue; }
      if (B.state === 'place') { await clear(); await goto(B.place); await w(300); continue; }
      if (B.state === 'ready') {
        await w(350);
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

  const flock = async id => {
    const over = id === 'herring-over';
    for (let i = 0; i < 4000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.stopped) await clear();
      else await press(over ? 'ArrowRight' : 'ArrowLeft', true);
      if (over && i === 20) await key('ArrowUp');
      await w(100);
    }
    await clear();
  };

  let last = '';
  let dance = '';
  const asked = {};

  try {
    while (Date.now() - t0 < +most * 1000) {
      if (await rise()) continue;
      if (errs.some(e => /^ERR/.test(e))) { console.log('PAGE ERROR'); break; }
      const s = await S();
      if (s.over) break;
      if (s.hold) { await w(120); continue; }
      if (s.go != null) {
        if (!asked.leaving) { asked.leaving = 1; console.log(T(), 'the square empties'); }
        await w(80);
        continue;
      }
      if (s.fin) {
        if (dance !== s.fin) { dance = s.fin; console.log(T(), 'dance', s.fin); }
        await w(150);
        continue;
      }
      dance = '';
      if (s.bout) {
        const B = s.bout;
        if (last !== B.id) { last = B.id; console.log(T(), 'round', B.id); }
        if (B.over || B.auto) { await w(180); continue; }
        if (B.k === 'phrase') await phrase(B.id);
        else if (B.k === 'flock') await flock(B.id);
        else {
          await goto(B.want);
          await w(350);
          await key('Space');
          await w(500);
        }
        continue;
      }
      if (s.line && !s.held) {
        // Give ringing phone lines and music: off transitions realistic breathing room so audio can be heard clearly.
        if (s.line !== last) {
          last = s.line;
          if (s.tags?.act === 'phone-ring') await w(3600);
          else if (s.tags?.music === 'off') await w(3200);
          else if (s.tags?.act || s.tags?.scene || s.tags?.object) await w(1100);
          else await w(550);
        }
        await key('Space', 40);
        await w(120);
        continue;
      }
      if (s.ch.length) {
        const c = P.map(r => s.ch.find(x => r.test(x.t))).find(Boolean) || s.ch[0];
        const i = s.ch.indexOf(c);
        if (last !== c.t) console.log(T(), '>', c.t, '@' + c.at);
        else if ((asked[c.t] = (asked[c.t] || 0) + 1) > 6) { console.log('STUCK'); break; }
        last = c.t;
        await w(500);
        if (c.sx != null) {
          await goto(c.sx);
          await w(450);
          if (c.dec) { await key('Space'); await w(2200); await key('Space', 2600); }
          else if (c.do === 'hold') { await key('Space', 950); await w(250); }
          else await key('Space');
        } else await key(String(i + 1));
        await w(750);
        continue;
      }
      await w(200);
    }
    await w(4500);
    console.log(T(), 'end');
  } catch (e) {
    console.log('FAIL', e.message.slice(0, 400));
  }

  // Stop MediaRecorder and extract base64 audio bytes.
  const recOut = await ev(() => new Promise(resolve => {
    const R = window.__rec;
    if (!R?.rec) return resolve({ b64: '', rate: R?.rate, err: R?.err || 'no recorder', contexts: R?.contexts || 0 });
    const done = async () => {
      const blob = new Blob(R.chunks, { type: R.rec.mimeType || 'audio/webm' });
      const buf = await blob.arrayBuffer();
      const u = new Uint8Array(buf);
      let s = '';
      for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000));
      resolve({ b64: btoa(s), rate: R.rate, err: R.err, contexts: R.contexts, mime: R.rec.mimeType });
    };
    if (R.rec.state === 'inactive') return done();
    R.rec.onstop = done;
    R.rec.stop();
  }));

  fs.mkdirSync(path.dirname(outPre), { recursive: true });
  let audioBytes = 0;
  if (recOut.b64) {
    const bin = Buffer.from(recOut.b64, 'base64');
    fs.writeFileSync(outPre + '.webm', bin);
    audioBytes = bin.length;
  }

  const meta = await ev(() => ({
    rounds: MARKING.world.rounds2.map(r => [r.id, r.B.hung && Object.keys(r.B.hung).join('.'), r.B.value ?? null]),
    sure_herring: MARKING.tale.get('sure_herring'),
    herring: MARKING.tale.get('herring'),
    letter: MARKING.tale.get('letter'),
    strays: MARKING.world.strays,
    glCount: window.__glCount,
    fps: Object.fromEntries(Object.entries(window.__ft).map(([k, r]) => [k, [Math.round(1000 * r.n / r.ms), r.late, Math.round(r.worst), Math.round(r.ms / 1000)]])),
    log: window.__alog,
  }));

  const summary = {
    query: q,
    prefs,
    audioBytes,
    audioRate: recOut.rate,
    audioContexts: recOut.contexts,
    audioErr: recOut.err,
    glCount: meta.glCount,
    rounds: meta.rounds,
    sure_herring: meta.sure_herring,
    herring: meta.herring,
    letter: meta.letter,
    strays: meta.strays,
    fps: meta.fps,
    errors: [...new Set(errs)].slice(0, 10),
    log: meta.log,
  };
  fs.writeFileSync(outPre + '.json', JSON.stringify(summary, null, 2));

  console.log('rounds', JSON.stringify(meta.rounds));
  console.log('sure_herring', meta.sure_herring, 'herring', meta.herring, 'letter', meta.letter);
  console.log('walked by itself', JSON.stringify(meta.strays));
  console.log('FPS', JSON.stringify(meta.fps));
  console.log('glCount', meta.glCount, 'audioBytes', audioBytes, 'rate', recOut.rate);
  console.log('errors', summary.errors);
  await b.close();
})();
