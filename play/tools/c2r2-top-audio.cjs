// Round-2 audio and frame-time keyboard driver for chapter two (from-the-top, Pell's question, Herring once more).
// Records Web Audio from before page load with zero screenshots, logs every cue, knock, onCount, wait(), go(),
// part transition, hang, and dance end timestamp against the audio clock, and times every frame by place:round.
// Usage:
//   node run.mjs tool TOP=1 play/tools/c2r2-top-audio.cjs '?from=pell-asks' /abs/path/out2/top-ok-1 'Restore' 360
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const D = path.resolve(__dirname, '../dist/index.html');
const [, , q = '?from=pell-asks', outPre = '/tmp/c2r2-top', prefs = 'Restore', most = '360'] = process.argv;
const P = prefs.split(',').filter(Boolean).map(x => new RegExp(x));
const { LATE, MARK, PRESS, TOP } = process.env;

(async () => {
  fs.mkdirSync(path.dirname(outPre), { recursive: true });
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

  if (await ev(() => !!document.getElementById('open'))) {
    await key('Space');
  }
  if (PRESS) {
    await ev(() => { MARKING.world.press2 = 1; MARKING.tune.pressMode = true; });
  }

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
    const toA = ts => (window.__rec?.t0 != null && ts != null ? +((ts - window.__rec.t0) / 1000).toFixed(3) : null);
    const at = () => {
      const now = performance.now();
      return {
        a: toA(now),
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
      if (kind !== 'foot') {
        const B = W.bout;
        push('make', {
          what: kind,
          level: o?.level ?? null,
          stop: !!o?.stop,
          bout: B?.id ?? null,
          g: B?.g != null ? +B.g.toFixed(3) : null,
          clock: B?.clock != null ? +B.clock.toFixed(3) : null,
        });
      }
      return origMake(kind, o);
    };

    if (s.score) {
      const sc = s.score;
      const origSil = sc.silence.bind(sc);
      sc.silence = fade => {
        push('silence', { fade: fade ?? 3 });
        return origSil(fade);
      };
      const origWait = sc.wait.bind(sc);
      sc.wait = () => {
        const ret = origWait();
        const cl = sc.clock();
        const B = W.bout;
        push('score_wait', {
          retA: toA(ret),
          g: B?.g != null ? +B.g.toFixed(3) : null,
          f: B?.f != null ? +B.f.toFixed(1) : null,
          way: B?.part?.way ?? null,
          stretch: cl?.stretch ?? null,
          count: cl?.count ?? null,
          phase: cl?.countPhase != null ? +cl.countPhase.toFixed(3) : null,
          waiting: !!cl?.waiting,
          hang: B?.hang ? { what: B.hang.what, key: B.hang.key, at: B.hang.at } : null,
        });
        return ret;
      };
      const origGo = sc.go.bind(sc);
      sc.go = opts => {
        const ret = origGo(opts);
        const cl = sc.clock();
        const B = W.bout;
        push('score_go', {
          opts: opts || null,
          retA: toA(ret),
          g: B?.g != null ? +B.g.toFixed(3) : null,
          f: B?.f != null ? +B.f.toFixed(1) : null,
          way: B?.part?.way ?? null,
          stretch: cl?.stretch ?? null,
          count: cl?.count ?? null,
          phase: cl?.countPhase != null ? +cl.countPhase.toFixed(3) : null,
          waiting: !!cl?.waiting,
        });
        return ret;
      };
      if (typeof sc.onCount === 'function') {
        sc.onCount('top-herring', c => {
          const B = W.bout;
          push('onCount', {
            stretch: c.stretch,
            count: c.count,
            of: c.of,
            countSeconds: +c.countSeconds.toFixed(4),
            heardA: toA(c.heardAt),
            endHeardA: toA(c.endHeardAt),
            waiting: !!c.waiting,
            g: B?.g != null ? +B.g.toFixed(3) : null,
            f: B?.f != null ? +B.f.toFixed(1) : null,
            way: B?.part?.way ?? null,
            hang: B?.hang?.what ?? null,
          });
        });
      }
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

    let prevBout = null;
    let prevWatch = null;
    let prevWatchDone = false;
    let prevSet = null;
    let prevLine = null;
    let prevScoreFin = false;
    let prevTopState = null;
    let prevTopPartIdx = -1;
    let prevTopCued = 0;
    let prevTopHang = false;
    let prevTopWaiting = false;
    let prevTopOver = false;

    W.update = dt => {
      const held = !!W.hold;
      up(dt);
      const d = Math.abs(W.b.x - x);
      const B = W.bout;
      const k = Object.keys(KEYS).length;
      x = W.b.x;
      const phrase = /phrase|again|top/.test(B?.data.kind) && W.t - keyAt < 1.3;
      if (B && !W.rounds2.some(r => r.B === B)) W.rounds2.push({ B, id: B.id });

      if (W.set.id !== prevSet) {
        prevSet = W.set.id;
        push('scene', { set: W.set.id });
      }
      const lineTxt = MARKING.line?.text || null;
      if (lineTxt !== prevLine) {
        prevLine = lineTxt;
        if (lineTxt) push('line', { text: lineTxt.slice(0, 100), who: MARKING.line?.who || null });
      }
      if (B !== prevBout) {
        if (prevBout) push('bout_end', { id: prevBout.id, over: prevBout.over || null, value: prevBout.value ?? null });
        if (B) push('bout_start', { id: B.id, kind: B.data.kind });
        prevBout = B;
        prevTopState = null;
        prevTopPartIdx = -1;
        prevTopCued = 0;
        prevTopHang = false;
        prevTopWaiting = false;
        prevTopOver = false;
      }
      if (B && B.id === 'from-the-top') {
        const cl = s.score?.clock?.() || null;
        if (B.state !== prevTopState) {
          prevTopState = B.state;
          push('top_state', { state: B.state, g: +B.g.toFixed(3), clear: B.clear() });
        }
        if (B.cued !== prevTopCued) {
          prevTopCued = B.cued;
          push('top_cued', { g: +B.g.toFixed(3), clock: +B.clock.toFixed(3), silent: !!B.silent });
        }
        const pIdx = B.parts.indexOf(B.part);
        if (pIdx !== prevTopPartIdx && B.running) {
          prevTopPartIdx = pIdx;
          push('top_part', {
            idx: pIdx,
            way: B.part.way,
            frames: B.part.frames,
            stretch: B.part.stretch || null,
            counts: B.part.counts,
            g: +B.g.toFixed(3),
            f: B.f != null ? +B.f.toFixed(1) : null,
            clock: +B.clock.toFixed(3),
            scStretch: cl?.stretch ?? null,
            scCount: cl?.count ?? null,
            scPhase: cl?.countPhase != null ? +cl.countPhase.toFixed(3) : null,
          });
        }
        const inHang = !!B.hang;
        if (inHang !== prevTopHang) {
          prevTopHang = inHang;
          push(inHang ? 'top_hang_start' : 'top_hang_end', {
            g: +B.g.toFixed(3),
            f: B.f != null ? +B.f.toFixed(1) : null,
            clock: +B.clock.toFixed(3),
            what: B.hang?.what ?? null,
            key: B.hang?.key ?? null,
            at: B.hang?.at ?? null,
            way: B.part?.way ?? null,
          });
        }
        const inWait = !!B.waiting;
        if (inWait !== prevTopWaiting) {
          prevTopWaiting = inWait;
          push(inWait ? 'top_waiting_start' : 'top_waiting_end', {
            g: +B.g.toFixed(3),
            f: B.f != null ? +B.f.toFixed(1) : null,
            clock: +B.clock.toFixed(3),
            B_target: B.waiting?.B ?? null,
            scWaiting: !!cl?.waiting,
          });
        }
        const isOver = !!B.over;
        if (isOver !== prevTopOver) {
          prevTopOver = isOver;
          push('top_over', {
            over: B.over,
            g: +B.g.toFixed(3),
            f: B.f != null ? +B.f.toFixed(1) : null,
            waits: B.waits,
            scFinished: !!cl?.finished,
            scStretch: cl?.stretch ?? null,
            scCount: cl?.count ?? null,
          });
        }
      }

      if (W.watch !== prevWatch) {
        if (prevWatch) push('watch_gone', { id: prevWatch.id, c: +prevWatch.c.toFixed(2) });
        if (W.watch) push('watch_start', { id: W.watch.id });
        prevWatch = W.watch;
        prevWatchDone = false;
      }
      if (W.watch && W.watch.done && !prevWatchDone) {
        prevWatchDone = true;
        push('watch_page_free', { id: W.watch.id, c: +W.watch.c.toFixed(2) });
      }
      const scFin = !!s.score?.clock?.()?.finished;
      if (scFin && !prevScoreFin) {
        const cl = s.score.clock();
        push('score_finished', {
          cue: W.sound.now().id,
          stretch: cl?.stretch ?? null,
          count: cl?.count ?? null,
          g: B?.g != null ? +B.g.toFixed(3) : null,
          f: B?.f != null ? +B.f.toFixed(1) : null,
        });
      }
      prevScoreFin = scFin;

      if (k || held || W.hold || W.finale || W.set.id !== set || phrase || B?.auto || (MARKING.tune.pressMode && B?.owns?.()) || d < 1e-4) {
        set = W.set.id;
        run = 0;
        return;
      }
      run += d;
      if (run > .85 && !W.strays.some(z => Math.abs(z.t - W.t) < 2)) {
        W.strays.push({ t: +W.t.toFixed(1), set, x: +x.toFixed(2), bout: B?.id });
      }
    };
  });

  const down = {};
  const press = async (k, on) => { if (!!down[k] === on) return; down[k] = on; await p.keyboard[on ? 'down' : 'up'](k); };
  const clear = async () => { for (const k in down) await press(k, false); };
  const tops = TOP ? ['Herring once more', 'From the top'] : [];
  const topSummaries = [];

  const S = () => ev(() => {
    const M = MARKING, ww = M.world, B = ww.bout, l = M.line;
    return {
      hold: !!ww.hold,
      set: ww.set.id,
      x: ww.b.x,
      line: l && l.text,
      held: l && l.held,
      tags: l && l.tags,
      ch: M.choices.map(c => ({ t: c.text, at: c.at, do: c.do, dec: !!c.decision, l: c.learned, sx: c.at && ww.spot(c.at) ? ww.apart().find(o => o[0] === c.at)?.[1] : undefined })),
      bout: B && {
        id: B.id,
        k: B.data.kind,
        state: B.state,
        over: B.over,
        auto: !!B.auto,
        place: B.place?.x,
        c: B.c,
        next: B.next?.(),
        hang: B.hang && { n: B.hang.n, what: B.hang.what, key: B.hang.key, t: B.hang.t },
        on: B.virtual || {},
        onF: B.on,
        lost: B.lost,
        stopped: B.stopped,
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
      await w(350);
    }
  };

  const K = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', space: 'Space' };
  const DO = { 1: ['press', 'right'], 2: ['on', 'right'], 3: ['on', 'right'], 4: ['on', 'right'], 5: ['on', 'right'], 6: ['free', 'right'], 7: ['tap', 'up'], 8: ['tap', 'down'], 9: ['press', 'left'], 10: ['on', 'left'], 11: ['on', 'left'], 12: ['on', 'left'], 13: ['nothing'] };

  const rise = async () => {
    const see = () => ev(() => { const ww = MARKING.world, B = ww.bout; return B?.data.kind === 'rise' && !B.over && !B.auto && !ww.hold ? { state: B.state, c: B.c, part: B.i, hang: B.hang?.t } : null; });
    const want = c => 'Arrow' + (c < 3 || (c >= 4 && c < 5) ? 'Down' : 'Up');
    const late = LATE ? .8 : .05;
    let s = await see(), k = null, letGo = 0;
    if (!s) return false;
    console.log(T(), 'round herring-rise');
    while ((s = await see())) {
      if (s.state === 'ready') await w(400);
      const c = s.state === 'run' ? s.c : 1;
      const n = s.hang > .5 ? want([1, 3, 4, 5][s.part]) : want(Math.max(1, c - late));
      if (n !== k || (s.state === 'ready' && !PRESS)) {
        if (PRESS) await key(n, 40);
        else { if (k && k !== n) await press(k, false); await press(n, true); }
        k = n;
      }
      if (LATE && !letGo && c > 1.5) { letGo = 1; await clear(); k = null; await w(900); continue; }
      await w(20);
    }
    await w(150);
    await clear();
    return true;
  };

  const phrase = async id => {
    let slipped = false;
    const first = await ev(() => MARKING.world.bout?.c0);
    const late = LATE ? .8 : 0;
    for (let i = 0; i < 4000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.auto) { await w(100); continue; }
      if (B.state === 'place') { await clear(); await goto(B.place); await w(300); continue; }
      if (B.state === 'ready') {
        await w(500);
        const [d, k] = DO[first];
        if (PRESS) { if (!B.on[k]) await key(K[k], 40); await w(100); continue; }
        await press(K[k], true);
        if (d === 'tap') { await w(60); await press(K[k], false); }
        await w(100);
        continue;
      }
      if (B.state === 'run' && !B.lost) {
        const n = B.next, e = DO[n];
        if (PRESS) {
          if ((e && B.c >= n - .1) || B.hang) {
            const [d, k] = e || [];
            const any = Object.keys(B.on).find(x => B.on[x]);
            if (d === 'tap') await key(K[k], 40);
            else if (d === 'nothing') { if (any) await key(K[any], 40); }
            else if (d && !!B.on[k] !== (d !== 'free')) await key(K[k], 40);
          }
        } else if (LATE && !slipped && !B.hang && (B.next === 4 || B.next === 12) && B.c > B.next - .8) {
          slipped = true;
          await clear();
        } else if (e && B.hang) {
          if (B.hang.what === 'early') await press(K[B.hang.key], true);
          else if (B.hang.t > .5) {
            if (e[0] === 'nothing') await clear();
            else if (e[0] === 'tap') await key(K[e[1]], 40);
            else await press(K[e[1]], e[0] !== 'free');
          }
        } else if (e && B.c >= n - .1 + late) {
          if (e[0] === 'tap') await key(K[e[1]], 40);
          else if (e[0] === 'nothing') await clear();
          else if (e[0] === 'free') await press(K[e[1]], false);
          else await press(K[e[1]], true);
        }
      }
      if (B.lost && B.lost > 3) await clear();
      await w(25);
    }
    await clear();
  };

  const fromTop = async () => {
    await ev(() => { const B = MARKING.world.bout; MARKING.world.topRun = B; });
    const late = {};
    let k = null;
    const odd = {};
    for (;;) {
      const s = await ev(() => {
        const ww = MARKING.world, B = ww.bout;
        if (B?.id !== 'from-the-top' || B.over) return null;
        return {
          state: B.state,
          x: B.place.x,
          g: B.g,
          slip: B.strip(),
          aim: B.running ? B.clock : 0,
          hang: B.hang && { what: B.hang.what, said: B.hang.said, key: B.hang.key },
          way: B.part.way,
          asks: B.asks.map(({ do: d, key, at, to }) => ({ d, key, at, to })),
          hit: B.asks.map(a => !!a.hit),
          grip: B.grip && { key: B.grip.key, to: B.grip.to, swap: B.grip.W.swap },
          end: B.end,
          on: Object.keys(B.virtual || {}).find(q => B.virtual[q]),
        };
      });
      if (!s) break;
      if (s.state === 'place') { await goto(s.x); await w(300); continue; }
      if (s.state === 'ready') { await w(500); await key('Space'); await w(60); continue; }
      {
        const L = s.slip.list, at = L.findIndex(q => q.lit), lit = L[at];
        const hold = L.slice(0, at + 1).reverse().find(q => q.bar);
        const t = s.slip.say, mk = t.match(/[↑↓←→]|space/)?.[0];
        const line = `${t} | ${lit ? lit.n + ' ' + (hold?.bar.text || '-') : 'none lit'}`;
        if (mk && lit && !(hold?.bar.text || '').includes(mk) && !/^Eight/.test(t) && !/Press/.test(PRESS ? t : '')) {
          odd[line] = (odd[line] || 0) + 1;
        }
        if (/Too soon/.test(t) && !LATE) odd['TOLD ' + line] = 1;
      }
      const g = s.g;
      const G = s.asks.find(a => a.d === 'press' && g >= a.at - .06 && g < a.to - .15);
      const H = s.grip && g < s.grip.to - (s.grip.swap ? .03 : .15) ? s.grip : null;
      const Ti = s.asks.findIndex((a, i) => a.d === 'tap' && !s.hit[i] && g >= a.at - .08 && g < a.at + .9);
      const slip = LATE && G && g > G.at + 1.2 && g < G.to - 1.6 && !late[s.way + 'go'];
      const slow = LATE && G && !slip && !late[s.way + 'in'] && g < G.at + .6 && G.at > 3;
      const want = /long|bow/.test(s.hang?.what) ? null : (H || G)?.key || (Ti < 0 && /early|late/.test(s.hang?.what) ? s.hang.key : null);
      if (slip) { late[s.way + 'go'] = 1; await set(null); await w(900); continue; }
      if (slow) { late[s.way + 'in'] = 1; await set(null); await w(1000); }
      if (LATE && Ti >= 0 && !late.tap) { late.tap = 1; await w(1100); }
      if (Ti >= 0) await key(K[s.asks[Ti].key], 40);
      await set(want);
      await w(12);
      async function set(qKey) {
        if (PRESS) {
          if ((s.on || null) !== qKey) {
            await key(K[qKey || s.on], 30);
            if (qKey && s.on === qKey) await key(K[qKey], 30);
          }
          return;
        }
        if (k === qKey) return;
        if (k) await press(K[k], false);
        if (qKey) await press(K[qKey], true);
        k = qKey;
      }
    }
    await clear();
    await w(100);
    const info = await ev(() => {
      const B = MARKING.world.topRun, F = B.frames, d = F.slice(1).map((f, i) => f - F[i]);
      return {
        first: F[0],
        last: F.at(-1),
        longestStep: d.length ? +Math.max(...d).toFixed(2) : 0,
        stepsBack: d.filter(x => x < -1e-6).length,
        waits: B.waits,
        silent: !!B.silent,
        met: B.met.map(([f, n, dd]) => [f, +n.toFixed(2), +dd.toFixed(4)]),
        parts: B.parts.map(pp => {
          const pf = F.filter(x => x >= pp.frames[0] - 1e-3 && x <= pp.frames[1] + 1e-3);
          return { way: pp.way, frames: pp.frames, first: pf[0] != null ? +pf[0].toFixed(1) : null, last: pf.at(-1) != null ? +pf.at(-1).toFixed(1) : null };
        }),
      };
    });
    info.odd = odd;
    topSummaries.push(info);
    console.log('  odd:', JSON.stringify(odd));
    console.log('  from the top:', `frames ${info.first?.toFixed(0)} to ${info.last?.toFixed(0)}, longest step ${info.longestStep}, steps back ${info.stepsBack}, waits ${info.waits}, silent ${info.silent}`);
    console.log('  met:', info.met.map(([f, n, d]) => `${f} on ${n}: ${d}`).join(', '));
  };

  const flock = async id => {
    const over = id === 'herring-over';
    for (let i = 0; i < 4000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.stopped) { if (!LATE || i % 9 === 8) await clear(); }
      else await press(over ? 'ArrowRight' : 'ArrowLeft', true);
      if (over && i === 20) await key('ArrowUp');
      await w(120);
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
        await w(200);
        continue;
      }
      dance = '';
      if (s.bout) {
        const B = s.bout;
        asked[B.id] = 1;
        if (last !== B.id) { last = B.id; console.log(T(), 'round', B.id); }
        if (B.over || B.auto) { await w(200); continue; }
        if (B.k === 'top') await fromTop();
        else if (B.k === 'phrase' || B.k === 'again') await phrase(B.id);
        else if (B.k === 'flock') await flock(B.id);
        else {
          await goto(B.want);
          await w(400);
          await key('Space');
          await w(600);
        }
        continue;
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
      if (s.ch.some(c => /^That will do/.test(c.t))) {
        const go = tops.shift() || 'That will do';
        const i = s.ch.findIndex(c => c.t.startsWith(go));
        await w(600);
        console.log(T(), 'Pell asks >', s.ch[i].t);
        last = s.ch[i].t;
        await key(String(i + 1));
        await w(900);
        continue;
      }
      if (s.ch.length) {
        const c = P.map(r => s.ch.find(x => r.test(x.t))).find(Boolean) || s.ch[0];
        const i = s.ch.indexOf(c);
        if (last !== c.t) console.log(T(), '>', c.t, '@' + c.at);
        else if ((asked[c.t] = (asked[c.t] || 0) + 1) > 6) { console.log('STUCK'); break; }
        last = c.t;
        await w(600);
        if (c.sx != null) {
          await goto(c.sx);
          await w(500);
          if (c.dec) { await key('Space'); await w(2300); await key('Space', 2700); }
          else if (c.do === 'hold') { await key('Space', 950); await w(300); }
          else await key('Space');
        } else {
          await key(String(i + 1));
        }
        await w(900);
        continue;
      }
      await w(250);
    }
    await w(4200);
    console.log(T(), 'end');
  } catch (e) {
    console.log('FAIL', e.message.slice(0, 400));
  }

  const audio = await ev(() => new Promise(resolve => {
    const R = window.__rec;
    if (!R || !R.rec) return resolve({ b64: '', rate: 0, err: R?.err || 'no-recorder', contexts: R?.contexts || 0 });
    const done = () => {
      const blob = new Blob(R.chunks, { type: R.rec.mimeType || 'audio/webm' });
      const fr = new FileReader();
      fr.onload = () => {
        const s = String(fr.result || '');
        resolve({ b64: s.slice(s.indexOf(',') + 1), rate: R.rate, err: R.err, contexts: R.contexts, size: blob.size });
      };
      fr.readAsDataURL(blob);
    };
    if (R.rec.state === 'inactive') return done();
    R.rec.addEventListener('stop', done, { once: true });
    R.rec.stop();
  }));

  const bytes = audio.b64 ? Buffer.from(audio.b64, 'base64') : Buffer.alloc(0);
  fs.writeFileSync(outPre + '.webm', bytes);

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

  meta.topSummaries = topSummaries;
  meta.audio = { bytes: bytes.length, rate: audio.rate, err: audio.err, contexts: audio.contexts };
  meta.errs = [...new Set(errs)].slice(0, 10);
  fs.writeFileSync(outPre + '.json', JSON.stringify(meta, null, 2));

  console.log('rounds', JSON.stringify(meta.rounds));
  console.log('sure_herring', meta.sure_herring, 'herring', meta.herring, 'letter', meta.letter);
  console.log('walked by itself', JSON.stringify(meta.strays));
  console.log('FPS', JSON.stringify(meta.fps));
  console.log('glCount', meta.glCount, 'audioBytes', bytes.length, 'rate', audio.rate);
  console.log('errors', meta.errs);
  await b.close();
})();
