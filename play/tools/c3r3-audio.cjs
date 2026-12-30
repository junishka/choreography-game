// Chapter three full clean audio + JUMPS + sync + FPS driver (0 screenshots).
// Records Web Audio from before page load, logs every cue (with `from` & `rate`), sound/foot/lino/ship-horn,
// score.wait(), score.go(), onCount('top-mooring-noor'), top part transitions, Remake single-picture camera &
// sync, Noor smaller measurements in mooring-again, JUMPS (move/put/over/slide/top), stray walks, and FPS.
//
// Usage:
//   node run.mjs tool TOP=1 play/tools/c3r3-audio.cjs '?chapter=3' /abs/path/out/work/c3-full 'door,Hold her wrist,Give it,Restore' 700
//   node run.mjs tool play/tools/c3r3-audio.cjs '?from=floor' /abs/path/out/work/c3-remake 'Hold her wrist,Give it,Remake' 400
//   node run.mjs tool play/tools/c3r3-audio.cjs '?from=floor' /abs/path/out/work/c3-leave 'Hold her wrist,Give it,Leave' 400
//   node run.mjs tool TOP=1 LATE=1 play/tools/c3r3-audio.cjs '?from=noor-asks' /abs/path/out/work/c3-top-late 'Hold her wrist,Give it,Restore' 400
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const D = path.resolve(__dirname, '../dist/index.html');
const [, , q = '?chapter=3', outPre = '/tmp/c3r3-audio', prefs = 'door,Hold her wrist,Give it,Restore', most = '700'] = process.argv;
const P = prefs.split(',').filter(Boolean).map(x => new RegExp(x));
const { LATE, WRONG, MARK, PRESS, TOP, TOP_ONLY } = process.env;
const tops = TOP_ONLY ? [/From the top/] : TOP ? [/yours again|once more/, /From the top/] : [];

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
    await w(300);
    await key('Space');
    await w(250);
  }
  if (PRESS) await ev(() => { MARKING.tune.pressMode = true; });

  await ev(() => {
    const W = MARKING.world;
    const F = window.__ft = {};
    let ftPrev = performance.now();
    const tickFps = n => {
      const d = n - ftPrev; ftPrev = n;
      const B = W.bout;
      const k = W.set.id + (B ? ':' + B.id : W.watch3 ? ':' + W.watch3.id : '');
      const r = F[k] ||= { n: 0, late: 0, worst: 0, ms: 0 };
      r.n++; r.ms += d; if (d > 20) r.late++; if (d > r.worst) r.worst = d;
      requestAnimationFrame(tickFps);
    };
    requestAnimationFrame(tickFps);

    const L = window.__alog = [];
    const wall0 = performance.now();
    const toA = ts => (window.__rec?.t0 != null && ts != null ? +((ts - window.__rec.t0) / 1000).toFixed(3) : null);
    const at = () => {
      const now = performance.now();
      return { a: toA(now), w: +((now - wall0) / 1000).toFixed(3), wt: +W.t.toFixed(3) };
    };
    const push = (kind, data) => L.push({ ...at(), kind, ...data });

    const s = W.sound;
    const origCue = s.cue.bind(s);
    s.cue = (id, o) => {
      push('cue', { id, o: o || null, bout: W.bout?.id ?? null, watch: W.watch3?.id ?? null });
      return origCue(id, o);
    };
    const origMake = s.make.bind(s);
    s.make = (kind, o) => {
      const B = W.bout, Wt = W.watch3;
      const logFoot = kind === 'foot' && o?.surface === 'lino' && ((B && /mooring-(down|again|noor|top)/.test(B.id)) || (Wt && /mooring-noor-(restored|remade)/.test(Wt.id)));
      if (kind !== 'foot' || logFoot) {
        push(kind === 'foot' ? 'lino' : 'make', {
          what: kind,
          surface: o?.surface ?? null,
          level: o?.level != null ? +o.level.toFixed(3) : null,
          bout: B?.id ?? null,
          watch: Wt?.id ?? null,
          c: B?.c != null ? +B.c.toFixed(2) : Wt?.c != null ? +Wt.c.toFixed(2) : Wt ? +(1 + Wt.t / .8).toFixed(2) : null,
          g: B?.g != null ? +B.g.toFixed(2) : null,
        });
      }
      return origMake(kind, o);
    };
    if (s.score) {
      const sc = s.score;
      const origSil = sc.silence.bind(sc);
      sc.silence = fade => { push('silence', { fade: fade ?? 3 }); return origSil(fade); };
      const origWait = sc.wait.bind(sc);
      sc.wait = () => {
        const ret = origWait();
        const cl = sc.clock();
        const B = W.bout;
        push('score_wait', {
          retA: toA(ret),
          g: B?.g != null ? +B.g.toFixed(3) : null,
          f: B?.f != null ? +B.f.toFixed(1) : null,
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
          stretch: cl?.stretch ?? null,
          count: cl?.count ?? null,
          phase: cl?.countPhase != null ? +cl.countPhase.toFixed(3) : null,
          waiting: !!cl?.waiting,
        });
        return ret;
      };
      if (typeof sc.onCount === 'function') {
        sc.onCount('top-mooring-noor', c => {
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
            cMooring: B?.c != null ? +B.c.toFixed(3) : null,
            hang: B?.hang?.what ?? null,
          });
        });
      }
    }

    // JUMPS + strays + chapter-3 specific measurements
    const I = W.m.i, PARTS = ['pelvis', 'lHand', 'rHand', 'lToe', 'rToe'];
    const J = W.jumps3 = { move: [], put: [], over: [], slide: [], top: {} };
    const M = window.__meas3 = {
      noorSmaller: { beritMaxFootY: 0, noorMaxFootY: 0, beritMaxHandY: 0, noorMaxHandY: 0, beritMinPelvisY: 9, noorMinPelvisY: 9, samples: [] },
      remakeSync: [],
      remakeFrame: [],
      restoreSync: [],
      countIns: [],
      cabCheck: [],
    };
    const take = b => PARTS.map(n => [b.pose[I[n] * 3] / 1000, b.pose[I[n] * 3 + 1] / 1000, b.pose[I[n] * 3 + 2] / 1000]);
    const where = () => ({ t: +W.t.toFixed(2), at: W.bout ? W.bout.id + ' ' + W.bout.state + ' ' + (W.bout.c || 0).toFixed(1) : W.watch3 ? W.watch3.id + ' ' + W.watch3.t.toFixed(1) : (MARKING.line?.text || MARKING.choices[0]?.text || '').slice(0, 40) });

    let old = {}, cuts = W.cuts || 0, setJ = W.set.id;
    let run = 0, x = W.b.x, setS = '', lastKey = -9;
    W.strays = [];
    W.rounds3 = [];
    const KEYS = {};
    addEventListener('keydown', e => { KEYS[e.key] = 1; lastKey = W.t; }, true);
    addEventListener('keyup', e => { delete KEYS[e.key]; lastKey = W.t; }, true);

    let prevSet = null, prevLine = null, prevBout = null, prevBoutState = null;
    let prevWatch = null, prevWatchReady = false, prevWatchDone = false, prevScoreFin = false;
    let prevTopState = null, prevTopPartIdx = -1, prevTopCued = 0, prevTopHang = false, prevTopWaiting = false, prevTopOver = false;
    let lastWatchSample = -9;

    const up = W.update.bind(W);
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

      if (W.set.id !== prevSet) { prevSet = W.set.id; push('scene', { set: W.set.id, bx: +W.b.x.toFixed(2), nx: W.people?.Noor ? +W.people.Noor.b.x.toFixed(2) : null }); }
      const lineTxt = MARKING.line?.text || null;
      if (lineTxt !== prevLine) {
        prevLine = lineTxt;
        if (lineTxt) push('line', { text: lineTxt.slice(0, 100), who: MARKING.line?.who || null });
      }
      if (B !== prevBout) {
        if (prevBout) push('bout_end', { id: prevBout.id, over: prevBout.over || null, value: prevBout.value ?? null });
        if (B) push('bout_start', { id: B.id, kind: B.data.kind });
        prevBout = B; prevBoutState = B?.state ?? null;
        prevTopState = null; prevTopPartIdx = -1; prevTopCued = 0; prevTopHang = false; prevTopWaiting = false; prevTopOver = false;
      } else if (B && B.state !== prevBoutState) {
        push('bout_state', { id: B.id, from: prevBoutState, to: B.state });
        if (B.state === 'wait') M.countIns.push({ ...at(), id: B.id, c0: B.c0, pace: B.pace, at: B.at, clock: +B.clock.toFixed(3), say: B.strip3?.()?.say || '' });
        prevBoutState = B.state;
      }

      if (B && B.id === 'mooring-top') {
        const cl = s.score?.clock?.() || null;
        if (B.state !== prevTopState) { prevTopState = B.state; push('top_state', { state: B.state, g: +B.g.toFixed(3), clear: B.clear() }); }
        if (B.cued !== prevTopCued) { prevTopCued = B.cued; push('top_cued', { g: +B.g.toFixed(3), clock: +B.clock.toFixed(3), silent: !!B.silent }); }
        const pIdx = B.parts.indexOf(B.part);
        if (pIdx !== prevTopPartIdx && B.running) {
          prevTopPartIdx = pIdx;
          push('top_part', {
            idx: pIdx, way: B.part.way, frames: B.part.frames, stretch: B.part.stretch || null,
            counts: B.part.counts, g: +B.g.toFixed(3), f: B.f != null ? +B.f.toFixed(1) : null,
            clock: +B.clock.toFixed(3), scStretch: cl?.stretch ?? null, scCount: cl?.count ?? null,
            scPhase: cl?.countPhase != null ? +cl.countPhase.toFixed(3) : null,
          });
        }
        const inHang = !!B.hang;
        if (inHang !== prevTopHang) {
          prevTopHang = inHang;
          push(inHang ? 'top_hang_start' : 'top_hang_end', {
            g: +B.g.toFixed(3), f: B.f != null ? +B.f.toFixed(1) : null, clock: +B.clock.toFixed(3),
            what: B.hang?.what ?? null, key: B.hang?.key ?? null, at: B.hang?.at ?? null, stretch: B.part?.stretch ?? null,
          });
        }
        const inWait = !!B.waiting;
        if (inWait !== prevTopWaiting) {
          prevTopWaiting = inWait;
          push(inWait ? 'top_waiting_start' : 'top_waiting_end', {
            g: +B.g.toFixed(3), f: B.f != null ? +B.f.toFixed(1) : null, clock: +B.clock.toFixed(3),
            B_target: B.waiting?.B ?? null, scWaiting: !!cl?.waiting,
          });
        }
        const isOver = !!B.over;
        if (isOver !== prevTopOver) {
          prevTopOver = isOver;
          push('top_over', { over: B.over, g: +B.g.toFixed(3), f: B.f != null ? +B.f.toFixed(1) : null, waits: B.waits, scFinished: !!cl?.finished, scStretch: cl?.stretch ?? null, scCount: cl?.count ?? null });
        }
      }

      if (W.watch3 !== prevWatch) {
        if (prevWatch) push('watch3_gone', { id: prevWatch.id, t: +prevWatch.t.toFixed(2) });
        if (W.watch3) push('watch3_start', { id: W.watch3.id, music: W.watch3.music || null });
        prevWatch = W.watch3; prevWatchReady = !!W.watch3?.ready; prevWatchDone = !!W.watch3?.done;
        lastWatchSample = -9;
      } else if (W.watch3) {
        if (W.watch3.ready && !prevWatchReady) { prevWatchReady = true; push('watch3_ready', { id: W.watch3.id, wait: +(W.watch3.wait || 0).toFixed(2) }); }
        if (W.watch3.done && !prevWatchDone) { prevWatchDone = true; push('watch3_done', { id: W.watch3.id, t: +W.watch3.t.toFixed(2), c: W.watch3.c != null ? +W.watch3.c.toFixed(2) : +(1 + W.watch3.t / .8).toFixed(2) }); }
      }

      const scFin = !!s.score?.clock?.()?.finished;
      if (scFin !== prevScoreFin) { prevScoreFin = scFin; if (scFin) push('score_finished', { cue: s.now().id }); }

      // Mooring-again: compare Noor (smaller) vs Berit
      if (B?.id === 'mooring-again' && B.state === 'run' && W.people?.Noor) {
        const bp = W.b.pose, np = W.people.Noor.b.pose;
        const bFootY = Math.max(bp[I.lToe * 3 + 1], bp[I.rToe * 3 + 1], bp[I.lAnkle * 3 + 1], bp[I.rAnkle * 3 + 1]) / 1000;
        const nFootY = Math.max(np[I.lToe * 3 + 1], np[I.rToe * 3 + 1], np[I.lAnkle * 3 + 1], np[I.rAnkle * 3 + 1]) / 1000;
        const bHandY = Math.max(bp[I.lHand * 3 + 1], bp[I.rHand * 3 + 1]) / 1000;
        const nHandY = Math.max(np[I.lHand * 3 + 1], np[I.rHand * 3 + 1]) / 1000;
        const bPelY = bp[I.pelvis * 3 + 1] / 1000;
        const nPelY = np[I.pelvis * 3 + 1] / 1000;
        const NS = M.noorSmaller;
        if (bFootY > NS.beritMaxFootY) NS.beritMaxFootY = +bFootY.toFixed(3);
        if (nFootY > NS.noorMaxFootY) NS.noorMaxFootY = +nFootY.toFixed(3);
        if (bHandY > NS.beritMaxHandY) NS.beritMaxHandY = +bHandY.toFixed(3);
        if (nHandY > NS.noorMaxHandY) NS.noorMaxHandY = +nHandY.toFixed(3);
        if (bPelY < NS.beritMinPelvisY) NS.beritMinPelvisY = +bPelY.toFixed(3);
        if (nPelY < NS.noorMinPelvisY) NS.noorMinPelvisY = +nPelY.toFixed(3);
        if (NS.samples.length < 30 && (!NS.samples.length || W.t - NS.samples.at(-1).t > 0.35)) {
          NS.samples.push({ t: +W.t.toFixed(2), c: +B.c.toFixed(2), bFootY: +bFootY.toFixed(3), nFootY: +nFootY.toFixed(3), bPelY: +bPelY.toFixed(3), nPelY: +nPelY.toFixed(3), small: B.pupil?.place?.small, leg: B.pupil?.place?.leg });
        }
      }

      // Watch3 Remake & Restore sync + single-picture framing check
      if (W.watch3 && W.watch3.ready && !W.watch3.done && W.t - lastWatchSample >= 0.25) {
        lastWatchSample = W.t;
        const Wt = W.watch3;
        const mc = s.playing(Wt.music) ? s.counts() : null;
        const sc = s.score?.clock?.();
        if (Wt.id === 'mooring-noor-remade') {
          const V = W.view();
          const N = W.people?.Noor?.b;
          const bol = W.set.at?.bollard;
          M.remakeSync.push({ ...at(), t: +Wt.t.toFixed(3), c: +Wt.c.toFixed(3), mCount: mc != null ? +(mc + 1).toFixed(3) : null, finished: !!sc?.finished, ropeGone: +(Wt.rope?.gone || 0).toFixed(2) });
          M.remakeFrame.push({
            t: +Wt.t.toFixed(2), cam: +(W.cam ?? 0).toFixed(3), z: +(W.zk ?? 1).toFixed(3),
            beritSX: +V.x(W.b.x).toFixed(0), noorSX: N ? +V.x(N.x).toFixed(0) : null,
            bollardSX: bol ? +V.x(bol.x).toFixed(0) : null, W: W.W,
            allIn: V.x(W.b.x) > 0 && V.x(W.b.x) < W.W && (!N || (V.x(N.x) > 0 && V.x(N.x) < W.W)) && (!bol || (V.x(bol.x) > 0 && V.x(bol.x) < W.W)),
          });
        } else if (Wt.id === 'mooring-noor-restored') {
          M.restoreSync.push({ ...at(), t: +Wt.t.toFixed(3), c: +(1 + Wt.t / .8).toFixed(3), mCount: mc != null ? +(mc + 1).toFixed(3) : null, finished: !!sc?.finished });
        }
      }

      // Cab check: box-swings / knuckles / fingers-fall visibility
      if (W.set.id === 'crane-cab' && (W.cabSwing || W.shown?.knocking || W.fingersFall)) {
        const lastC = M.cabCheck.at(-1);
        if (!lastC || W.t - lastC.t > 0.6) {
          const V = W.view(), N = W.people?.Noor?.b;
          M.cabCheck.push({
            t: +W.t.toFixed(2),
            what: W.fingersFall ? 'fingers-fall' : W.shown?.knocking ? 'knuckles' : 'box-swings',
            beritSX: +V.x(W.b.x).toFixed(0),
            noorSX: N ? +V.x(N.x).toFixed(0) : null,
            W: W.W,
            noorIn: N ? (V.x(N.x) > 0 && V.x(N.x) < W.W) : false,
            beritIn: V.x(W.b.x) > 0 && V.x(W.b.x) < W.W,
          });
        }
      }

      // JUMPS telemetry (identical to drive3.cjs JUMPS=1)
      const now = { Berit: [W.b, take(W.b)] };
      for (const n in W.people || {}) if (!W.people[n].gone) now[n] = [W.people[n].b, take(W.people[n].b)];
      const cut = (W.cuts || 0) !== cuts || W.set.id !== setJ;
      for (const n in now) {
        const q = now[n][1], o = old[n]; if (!o || W.set.id !== setJ) continue;
        const dd = q.map((v, i) => Math.hypot(v[0] - o.q[i][0], v[1] - o.q[i][1], v[2] - o.q[i][2])), mostD = Math.max(...dd), idx = dd.indexOf(mostD);
        if (cut) { if (dd[0] > .15) J.put.push({ who: n, m: +dd[0].toFixed(2), ...where() }); continue; }
        const v = mostD / Math.max(dt, .001), TopRec = J.top[n + ' ' + PARTS[idx]] ||= { m: 0 };
        if (mostD > TopRec.m) J.top[n + ' ' + PARTS[idx]] = { m: +mostD.toFixed(2), v: +v.toFixed(1), ...where() };
        if (dd[0] > .2 || (v > 13 && mostD > .3)) J.move.push({ who: n, part: PARTS[idx], m: +mostD.toFixed(2), pelvis: +dd[0].toFixed(2), v: +v.toFixed(1), ...where() });
        const rel = [3, 4].map(k2 => Math.hypot(q[k2][0] - q[0][0] - o.q[k2][0] + o.q[0][0], q[k2][2] - q[0][2] - o.q[k2][2] + o.q[0][2]));
        const go = Math.hypot(q[0][0] - o.q[0][0], q[0][2] - o.q[0][2]);
        const Sl = J.slide.find(s2 => s2.who === n && W.t - s2.end < .25);
        if (go / dt > .25 && Math.max(...rel) < go * .12) { if (Sl) { Sl.end = W.t; Sl.m += go; } else J.slide.push({ who: n, end: W.t, m: go, ...where() }); }
      }
      const Nb = now.Noor;
      if (Nb && now.Berit) {
        const od = Math.hypot(Nb[1][0][0] - now.Berit[1][0][0], Nb[1][0][2] - now.Berit[1][0][2]);
        const Ov = J.over.at(-1);
        if (od < .48) { if (Ov && W.t - Ov.end < .3) { Ov.end = W.t; Ov.d = Math.min(Ov.d, +od.toFixed(2)); Ov.s = +(Ov.end - Ov.t).toFixed(1); } else J.over.push({ end: W.t, d: +od.toFixed(2), s: 0, ...where() }); }
      }
      old = Object.fromEntries(Object.entries(now).map(([n, [, q]]) => [n, { q }]));
      cuts = W.cuts || 0; setJ = W.set.id;

      // Stray-walk check
      const phrase = (B?.data.kind === 'phrase3' || B?.data.kind === 'top') && W.t - lastKey < 1.3;
      if (k || held || W.hold || W.finale || W.watch3 || W.set.id !== setS || phrase || B?.auto || (MARKING.tune.pressMode && B?.owns?.()) || d < 1e-4) {
        setS = W.set.id; run = 0; return;
      }
      run += d;
      if (run > .85 && !W.strays.some(s2 => Math.abs(s2.t - W.t) < 2)) {
        W.strays.push({ t: +W.t.toFixed(1), set: setS, x: +x.toFixed(2), bout: B?.id });
      }
    };
  });

  const down = {};
  const press = async (k, on) => { if (!!down[k] === on) return; down[k] = on; await p.keyboard[on ? 'down' : 'up'](k); };
  const clear = async () => { for (const k in down) await press(k, false); };

  const S = () => ev(() => {
    const M = MARKING, w = M.world, B = w.bout, l = M.line;
    return {
      hold: !!w.hold, set: w.set.id, x: w.b.x, nx: w.people?.Noor?.b.x ?? null,
      line: l && l.text, held: l && l.held, tags: l && l.tags, gateTo: M.gate?.to ?? null,
      ch: M.choices.map(c => ({ t: c.text, at: c.at, do: c.do, dec: !!c.decision, sx: c.at && w.spot(c.at) ? w.apart().find(o => o[0] === c.at)?.[1] : undefined })),
      bout: B && {
        id: B.id, k: B.data.kind, state: B.state, came: B.came ?? true, over: B.over, auto: !!B.auto,
        place: B.startAt?.x ?? B.ps?.x ?? null, c: B.c, c0: B.c0, c1: B.c1, next: B.next?.(),
        hang: B.hang && (typeof B.hang === 'object' ? { n: B.hang.n, what: B.hang.what, key: B.hang.key, t: B.hang.t } : true),
        wind: B.wind ?? 0, L: B.L ?? null, stopStage: !!B.stopStage, slipped: !!B.slipped, closed: !!B.closed, gripped: !!B.gripped,
        wrongs: B.wrongs ?? 0, verdict: document.getElementById('verdict')?.textContent || '',
      },
      fin: w.finale && w.finale.id, ft: w.finale?.t ?? 0, over: M.over,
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
      await w(280);
    }
  };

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

  const playPhrase = async id => {
    const late = LATE ? .75 : 0;
    let slipped = false;
    for (let i = 0; i < 6000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.auto) { await w(100); continue; }
      if (B.state === 'place') { await clear(); await goto(B.place); await w(350); continue; }
      if (B.state === 'wind') {
        if (B.wind < 1) await press('ArrowLeft', true); else await press('ArrowLeft', false);
        await w(40); continue;
      }
      if (B.state === 'ready' && !B.came) { await w(60); continue; }
      if (B.state === 'ready') {
        await clear(); await w(350);
        const e = DO[B.c0];
        if (e.do === 'tap') { await key(K[e.key], 55); await w(120); }
        else { await press(K[e.key], true); await w(80); }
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
        if (LATE && !slipped && !B.hang && (n === 5 || n === 16 || n === 21) && B.c >= n - .3) {
          slipped = true; await clear(); await w(250);
        }
        if (B.hang && e) {
          if (B.hang.t > .45) {
            if (e.tap) { await press(K[e.key], true); await w(70); await key(K[e.tap], 55); }
            else if (B.hang.what === 'early') await press(K[B.hang.key], true);
            else if (e.do === 'nothing' || e.do === 'free') await clear();
            else if (e.do === 'tap') { if (e.free) await press(K[e.free], false); await key(K[e.key], 55); }
            else await press(K[e.key], true);
          }
        } else if (e && B.c >= n - .12 + late) {
          if (e.tap) { await press(K[e.key], true); await w(35); await key(K[e.tap], 55); }
          else if (e.do === 'nothing') await clear();
          else if (e.do === 'free') await press(K[e.key], false);
          else if (e.do === 'tap') { if (e.free) await press(K[e.free], false); await key(K[e.key], 55); }
          else await press(K[e.key], true);
        } else if (n > B.c1) {
          if (B.c1 !== 6) await clear();
        }
      }
      await w(25);
    }
    await clear();
  };

  const topSummaries = [];
  const fromTop = async () => {
    await ev(() => { const B = MARKING.world.bout; MARKING.world.topRun = B; });
    let late = {}, k = null;
    const odd = {};
    for (;;) {
      const s = await ev(() => {
        const ww = MARKING.world, B = ww.bout;
        if (B?.id !== 'mooring-top' || B.over) return null;
        return {
          state: B.state, x: B.startAt.x, g: B.g, slip: B.strip() || B.strip3(),
          hang: B.hang && { what: B.hang.what, said: B.hang.said, key: B.hang.key },
          way: B.part.way, stretch: B.part.stretch || 'intro',
          asks: B.asks.map(({ do: d, key, at, to }) => ({ d, key, at, to })),
          hit: B.asks.map(a => !!a.hit),
          grip: B.grip && { key: B.grip.key, to: B.grip.to, swap: B.grip.W.swap },
        };
      });
      if (!s) break;
      if (s.state === 'place') { await goto(s.x); await w(300); continue; }
      if (s.state === 'ready') { await w(500); await key('Space'); await w(60); continue; }
      {
        const L = s.slip.list, at = L.findIndex(q => q.lit), lit = L[at]?.plus ? null : L[at];
        const hold = L.slice(0, at + 1).reverse().find(q => q.bar);
        const t = s.slip.say, mk = t.match(/[↑↓←→]|space/)?.[0];
        const line = `${t} | ${lit ? lit.n + ' ' + (hold?.bar.text || '-') : 'none lit'}`;
        if (mk && lit && !(hold?.bar.text || '').includes(mk) && !/^Eight/.test(t)) odd[line] = (odd[line] || 0) + 1;
        if (/Too soon/.test(t) && !LATE) odd['TOLD ' + line] = 1;
      }
      const g = s.g;
      const G = s.asks.find(a => a.d === 'press' && g >= a.at - .06 && g < a.to - .15);
      const H = s.grip && g < s.grip.to - (s.grip.swap ? .03 : .15) ? s.grip : null;
      const Tidx = s.asks.findIndex((a, i) => a.d === 'tap' && !s.hit[i] && g >= a.at - .08 && g < a.at + .9);
      // Key late flags by s.stretch so Mooring ALSO gets late/slip/tap waits in LATE=1!
      const slip = LATE && G && g > G.at + 1.2 && g < G.to - 1.6 && !late[s.stretch + 'go'];
      const slow = LATE && G && !slip && !late[s.stretch + 'in'] && g < G.at + .6 && G.at > 3;
      const lateTap = LATE && Tidx >= 0 && !late[s.stretch + 'tap'];
      const want = /long|bow/.test(s.hang?.what) ? null : (H || G)?.key || (Tidx < 0 && /early|late/.test(s.hang?.what) ? s.hang.key : null);

      const set = async q2 => {
        if (k === q2) return;
        if (k) await press(K[k], false);
        if (q2) await press(K[q2], true);
        k = q2;
      };
      if (slip) { late[s.stretch + 'go'] = 1; await set(null); await w(1000); continue; }
      if (slow) { late[s.stretch + 'in'] = 1; await set(null); await w(1100); }
      if (lateTap) { late[s.stretch + 'tap'] = 1; await w(1100); }
      if (Tidx >= 0) await key(K[s.asks[Tidx].key], 40);
      await set(want);
      await w(12);
    }
    await clear();
    await w(100);
    const rep = await ev(() => {
      const B = MARKING.world.topRun, F = B.frames, dd = F.slice(1).map((f, i) => f - F[i]);
      return {
        f0: F[0] ?? null, f1: F.at(-1) ?? null, longestStep: dd.length ? +Math.max(...dd).toFixed(2) : 0,
        stepsBack: dd.filter(x => x < -1e-6).length, waits: B.waits, silent: !!B.silent,
        met: B.met.map(([f, n, d]) => ({ f, n: +n.toFixed(2), d: +d.toFixed(4) })),
      };
    });
    topSummaries.push({ odd, ...rep });
    console.log(T(), 'from-the-top summary:', JSON.stringify({ odd, ...rep }));
  };

  const playRope = async id => {
    for (let i = 0; i < 4000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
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
    for (let i = 0; i < 3000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.state === 'place') { await clear(); await goto(B.place); await w(300); continue; }
      if (B.state === 'ready' && !B.came) { await w(60); continue; }
      if (B.state === 'ready') { await w(350); await key('Space', 60); await w(120); continue; }
      if (B.state === 'run') {
        if (B.c >= 6.5 && B.c <= 8.6) await press('Space', true);
        else if (B.c > 8.6) await press('Space', false);
      }
      await w(35);
    }
    await clear();
  };

  let last = '', dance = '', asked = {};
  try {
    while (Date.now() - t0 < +most * 1000) {
      if (errs.some(e => /^ERR/.test(e))) { console.log('PAGE ERROR'); break; }
      const s = await S();
      if (s.over) break;
      if (s.hold) { await w(120); continue; }
      if (s.held && s.gateTo != null) {
        if (last !== 'gate-' + s.set) { last = 'gate-' + s.set; console.log(T(), 'walk to gate', s.gateTo.toFixed(1)); }
        await goto(s.gateTo); await w(250); continue;
      }
      if (s.fin) {
        if (dance !== s.fin) { dance = s.fin; console.log(T(), 'dance', s.fin); }
        await w(180); continue;
      }
      dance = '';
      if (s.bout) {
        const B = s.bout;
        if (last !== B.id) { last = B.id; console.log(T(), 'round', B.id, '(' + B.k + ')'); }
        if (B.over || B.auto) { await w(180); continue; }
        if (B.k === 'phrase3') await playPhrase(B.id);
        else if (B.k === 'top') await fromTop();
        else if (B.k === 'rope') await playRope(B.id);
        else if (B.k === 'post') await playPost(B.id);
        continue;
      }
      if (s.line && !s.held) {
        if (s.line !== last) {
          last = s.line;
          // Give natural reading pauses at ship-horn & You dropped me so 1.2s gap and horn ring out cleanly!
          if (/You dropped me/i.test(s.line)) await w(300);
          else if (s.tags?.act === 'ship-horn') await w(4200);
          else if (s.tags?.act === 'hum') await w(4800);
          else if (s.tags?.act || s.tags?.scene || s.tags?.object) await w(900);
        }
        await key('Space', 40); await w(100); continue;
      }
      if (s.ch.length) {
        const asks = s.ch.find(c => /Another night|That'll do/.test(c.t));
        const c = asks ? (tops.length ? s.ch.find(x => tops[0].test(x.t)) : asks) : P.map(r => s.ch.find(x => r.test(x.t))).find(Boolean) || s.ch[0];
        const idx = s.ch.indexOf(c);
        if (last !== c.t) console.log(T(), '>', c.t, c.at ? '@' + c.at : '');
        else if ((asked[c.t] = (asked[c.t] || 0) + 1) > 8) { console.log('STUCK'); break; }
        last = c.t;
        if (asks && tops.length) tops.shift();
        await w(450);
        if (c.sx != null) {
          await goto(c.sx); await w(400);
          if (c.dec) { await key('Space', 50); await w(1200); await key('Space', 2200); }
          else if (c.do === 'hold') { await key('Space', 850); await w(250); }
          else await key('Space', 50);
        } else await key(String(idx + 1), 50);
        await w(650);
        continue;
      }
      await w(180);
    }
    await w(4000);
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

  const meta = await ev(() => {
    const J = MARKING.world.jumps3;
    return {
      rounds: MARKING.world.rounds3.map(r => [r.id, r.fMax >= 0 ? `${r.fMin}-${r.fMax}` : '-', r.B.hung && typeof r.B.hung === 'object' ? Object.keys(r.B.hung).join('.') : '', r.B.wrongs ?? 0, r.B.value ?? null]),
      state: { sure_mooring_noor: MARKING.tale.get('sure_mooring_noor'), mooring_noor: MARKING.tale.get('mooring_noor'), envelope: MARKING.tale.get('envelope'), saw_eggcup: MARKING.tale.get('saw_eggcup'), over: MARKING.over },
      strays: MARKING.world.strays,
      glCount: window.__glCount,
      fps: Object.fromEntries(Object.entries(window.__ft).map(([k, r]) => [k, [Math.round(1000 * r.n / r.ms), r.late, Math.round(r.worst), Math.round(r.ms / 1000)]])),
      jumps: { move: J.move, put: J.put, over: J.over.map(o => ({ ...o, end: undefined })), slide: J.slide.filter(s => s.m > .12).map(s => ({ ...s, m: +s.m.toFixed(2), end: undefined })), top: J.top },
      meas3: window.__meas3,
      log: window.__alog,
    };
  });
  meta.topSummaries = topSummaries;
  meta.audio = { bytes: bytes.length, rate: audio.rate, err: audio.err, contexts: audio.contexts };
  meta.errs = [...new Set(errs)].slice(0, 12);
  fs.writeFileSync(outPre + '.json', JSON.stringify(meta, null, 2));

  console.log('rounds', JSON.stringify(meta.rounds));
  console.log('state', JSON.stringify(meta.state));
  console.log('walked by itself', JSON.stringify(meta.strays));
  console.log('FPS', JSON.stringify(meta.fps));
  console.log('JUMPS move/put/over/slide:', meta.jumps.move.length, meta.jumps.put.length, meta.jumps.over.length, meta.jumps.slide.length);
  console.log('noorSmaller', JSON.stringify({ ...meta.meas3.noorSmaller, samples: meta.meas3.noorSmaller.samples.length }));
  console.log('audioBytes', bytes.length, 'rate', audio.rate);
  console.log('errors', meta.errs);
  await b.close();
})();
