// Chapter two full clean audio + joint-step + telemetry + FPS driver (0 screenshots).
// Records Web Audio from before page load, logs every cue/rain/sound/scene/round/watch event,
// measures largest step of any joint in the first frames of every round and showing, porter foot steps,
// far-side separation & kick, Casimir's foot vs telephone, telephone screen X, Oskar's hand per count,
// studio/bench walks, square cross steps, Remake music sync, stray walks, and frame times.
//
// Usage:
//   node run.mjs tool play/tools/c2r3-full.cjs '?chapter=2' /abs/path/out/work/c2-full 'Open it,Restore' 600
//   node run.mjs tool play/tools/c2r3-full.cjs '?from=herring-decision' /abs/path/out/work/c2-remake 'Remake' 240
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const D = path.resolve(__dirname, '../dist/index.html');
const [, , q = '?chapter=2', outPre = '/tmp/c2r3-full', prefs = 'Open it,Restore', most = '600'] = process.argv;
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
    await w(200);
  }
  if (PRESS) await ev(() => { MARKING.world.press2 = 1; MARKING.tune.pressMode = true; });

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
      r.n++; r.ms += d;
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
      return { a: toA(now), w: +((now - wall0) / 1000).toFixed(3) };
    };
    const push = (kind, data) => L.push({ ...at(), kind, ...data });

    const s = W.sound;
    const origCue = s.cue.bind(s);
    s.cue = (id, o) => { push('cue', { id, o: o || null }); return origCue(id, o); };
    const origMake = s.make.bind(s);
    s.make = (kind, o) => {
      if (kind !== 'foot') push('make', { what: kind, level: o?.level ?? null, stop: !!o?.stop, bout: W.bout?.id ?? null });
      return origMake(kind, o);
    };
    if (s.score) {
      const sc = s.score;
      const origSil = sc.silence.bind(sc);
      sc.silence = fade => { push('silence', { fade: fade ?? 3 }); return origSil(fade); };
    }

    const ALL_JOINTS = ['pelvis', 'head', 'lShoulder', 'rShoulder', 'lElbow', 'rElbow', 'lWrist', 'rWrist', 'lHand', 'rHand', 'lKnee', 'rKnee', 'lAnkle', 'rAnkle', 'lHeel', 'rHeel', 'lToe', 'rToe'];
    const FOOT_JOINTS = ['lAnkle', 'rAnkle', 'lHeel', 'rHeel', 'lToe', 'rToe'];
    const PORTER_SET = new Set(['Wen', 'Mags', 'Oskar', 'Porter1', 'Porter2', 'Porter3', 'Porter4', 'Porter5']);

    const M = window.__meas = {
      danceStarts: [],      // per round / showing first-frames joint-step measurements
      porterFeet: { maxStepM: 0, maxSpd: 0, where: null, spikes: [] },
      bigJumps: [],         // any joint > 0.25 m outside cuts
      farside: { minDist: 99, readyDist: null, c10MinDist: 99, c10KickToBerit: 99, samples: [] },
      acrossPhone: { maxFootX: -99, minDistToPhone: 99, casEndX: null, phoneX: null },
      arguePhone: null,
      oskarHand: [],
      remakeSync: [],
      squareCross: [],
      floorWalk: { cuts: [], startedAt: null, doneAt: null, beritMovedWithoutKey: false },
      benchWalk: { cuts: [], startedAt: null, doneAt: null, beritMovedWithoutKey: false },
      mirrorStates: [],
    };

    const up = W.update.bind(W);
    let run = 0, x = W.b.x, set = '', keyAt = -9;
    W.strays = [];
    W.rounds2 = [];
    const KEYS = {};
    addEventListener('keydown', e => { KEYS[e.key] = 1; keyAt = W.t; }, true);
    addEventListener('keyup', e => { delete KEYS[e.key]; keyAt = W.t; }, true);

    let prevPoses = {};
    let prevCuts = W.cuts || 0;
    let prevSet = null;
    let prevBout = null;
    let prevBoutState = null;
    let prevWatch = null;
    let prevWatchOn = false;
    let prevWatchDone = false;
    let prevLine = null;
    let prevScoreFin = false;
    let activeTrackers = []; // { label, framesLeft, maxJointM, maxJointName, maxJointWho, maxPelvisM, maxPelvisWho, frameIdx, firstFrameSummary }
    let prevClipOn = {};
    let oskarCountBucket = -1;
    let lastRemakeSample = -9;

    const getBodies = () => {
      const out = { Berit: W.b };
      for (const n in W.people || {}) if (!W.people[n].gone) out[n] = W.people[n].b;
      return out;
    };
    const snapPose = b => {
      const I = W.m.i, res = {};
      for (const j of ALL_JOINTS) {
        const idx = I[j] * 3;
        res[j] = [b.pose[idx] / 1000, b.pose[idx + 1] / 1000, b.pose[idx + 2] / 1000];
      }
      return res;
    };
    const startTracker = (label) => {
      const tr = {
        label,
        set: W.set.id,
        t: +W.t.toFixed(2),
        framesLeft: 12,
        frameCount: 0,
        maxJointM: 0,
        maxJointSpd: 0,
        maxJointName: null,
        maxJointWho: null,
        maxJointFrame: null,
        maxPelvisM: 0,
        maxPelvisWho: null,
        cutHappened: false,
      };
      activeTrackers.push(tr);
      M.danceStarts.push(tr);
    };

    W.update = dt => {
      const held = !!W.hold;
      const cutsBefore = W.cuts || 0;
      up(dt);
      const cutNow = (W.cuts || 0) !== cutsBefore || W.set.id !== prevSet;
      const d = Math.abs(W.b.x - x);
      const B = W.bout;
      const k = Object.keys(KEYS).length;
      x = W.b.x;
      const phrase = /phrase|again|top/.test(B?.data.kind) && W.t - keyAt < 1.3;
      if (B && !W.rounds2.some(r => r.B === B)) W.rounds2.push({ B, id: B.id });

      if (W.set.id !== prevSet) {
        prevSet = W.set.id;
        push('scene', { set: W.set.id });
        prevPoses = {};
        prevClipOn = {};
      }
      const lineTxt = MARKING.line?.text || null;
      if (lineTxt !== prevLine) {
        prevLine = lineTxt;
        if (lineTxt) {
          push('line', { text: lineTxt.slice(0, 100), who: MARKING.line?.who || null });
          if (/telephone is ringing/i.test(lineTxt) && W.set.id === 'vold-studio' && W.set.at?.phone) {
            const V = W.view();
            const px = V.x(W.set.at.phone.x);
            const c = document.getElementById('stage');
            M.arguePhone = {
              t: +W.t.toFixed(2),
              phoneX: W.set.at.phone.x,
              phoneScreenX: +px.toFixed(1),
              canvasW: W.W,
              beritX: +W.b.x.toFixed(3),
              casX: W.people?.Casimir ? +W.people.Casimir.b.x.toFixed(3) : null,
              visible: px >= 0 && px <= W.W,
            };
          }
        }
      }

      if (B !== prevBout) {
        if (prevBout) push('bout_end', { id: prevBout.id, over: prevBout.over || null, value: prevBout.value ?? null });
        if (B) {
          push('bout_start', { id: B.id, kind: B.data.kind });
          startTracker(`bout:${B.id}:start`);
        }
        prevBout = B;
        prevBoutState = B?.state ?? null;
        oskarCountBucket = -1;
      } else if (B && B.state !== prevBoutState) {
        push('bout_state', { id: B.id, from: prevBoutState, to: B.state });
        if (B.state === 'ready' || B.state === 'run') startTracker(`bout:${B.id}:${B.state}`);
        prevBoutState = B.state;
      }

      if (W.watch !== prevWatch) {
        if (prevWatch) push('watch_gone', { id: prevWatch.id, c: +prevWatch.c.toFixed(2) });
        if (W.watch) {
          push('watch_start', { id: W.watch.id });
          startTracker(`watch:${W.watch.id}:start`);
        }
        prevWatch = W.watch;
        prevWatchOn = !!W.watch?.on;
        prevWatchDone = !!W.watch?.done;
        lastRemakeSample = -9;
      } else if (W.watch) {
        if (W.watch.on && !prevWatchOn) {
          prevWatchOn = true;
          push('watch_on', { id: W.watch.id, c: +W.watch.c.toFixed(2), wait: +W.watch.wait.toFixed(2) });
          startTracker(`watch:${W.watch.id}:on`);
        }
        if (W.watch.done && !prevWatchDone) {
          prevWatchDone = true;
          push('watch_done', { id: W.watch.id, c: +W.watch.c.toFixed(2), end: +W.watch.end.toFixed(2) });
        }
      }

      const scFin = !!s.score?.clock?.()?.finished;
      if (scFin !== prevScoreFin) {
        prevScoreFin = scFin;
        if (scFin) push('score_finished', { cue: s.now().id });
      }

      // Track Remake / Restore sync
      if (W.watch && /herring-(remade|restored)/.test(W.watch.id) && W.watch.on && !W.watch.gone) {
        if (W.t - lastRemakeSample >= 0.25) {
          lastRemakeSample = W.t;
          const mp = s.place();
          const sc = s.score?.clock?.();
          M.remakeSync.push({
            ...at(),
            id: W.watch.id,
            c: +W.watch.c.toFixed(3),
            end: +W.watch.end.toFixed(3),
            mSinceCount: mp ? +(mp.since * 2 / 3 - (W.watch.c0 || 0)).toFixed(3) : null,
            diff: mp && W.watch.c0 != null ? +(W.watch.c - (mp.since * 2 / 3 - W.watch.c0)).toFixed(3) : null,
            finished: !!sc?.finished,
            done: !!W.watch.done,
          });
        }
      }

      // Track bodies & joint steps
      const bodies = getBodies();
      const curPoses = {};
      for (const n in bodies) curPoses[n] = snapPose(bodies[n]);

      if (!cutNow && dt > 1e-4) {
        for (const n in curPoses) {
          const prev = prevPoses[n];
          if (!prev) continue;
          const cur = curPoses[n];
          const bObj = bodies[n];
          const clipNow = !!bObj.clip;
          if (clipNow && !prevClipOn[n]) {
            const label = `clip:${B?.id || W.watch?.id || (W.floor ? 'floor' : 'other')}:${n}`;
            if (!activeTrackers.some(tr => tr.label === label && tr.framesLeft > 6)) startTracker(label);
          }
          prevClipOn[n] = clipNow;

          const pelD = Math.hypot(cur.pelvis[0] - prev.pelvis[0], cur.pelvis[1] - prev.pelvis[1], cur.pelvis[2] - prev.pelvis[2]);
          let bestM = 0, bestJ = null;
          for (const j of ALL_JOINTS) {
            const dm = Math.hypot(cur[j][0] - prev[j][0], cur[j][1] - prev[j][1], cur[j][2] - prev[j][2]);
            if (dm > bestM) { bestM = dm; bestJ = j; }
            if (PORTER_SET.has(n) && FOOT_JOINTS.includes(j)) {
              const spd = dm / dt;
              if (dm > M.porterFeet.maxStepM) {
                M.porterFeet.maxStepM = +dm.toFixed(4);
                M.porterFeet.maxSpd = +spd.toFixed(2);
                M.porterFeet.where = { t: +W.t.toFixed(2), who: n, joint: j, bout: B?.id || null, watch: W.watch?.id || null, state: B?.state || null, strode: bObj.strode === W.t, fade: !!bObj.clipFade };
              }
              if (dm > 0.14 && M.porterFeet.spikes.length < 40) {
                M.porterFeet.spikes.push({ t: +W.t.toFixed(2), who: n, joint: j, m: +dm.toFixed(3), spd: +spd.toFixed(1), bout: B?.id || null, watch: W.watch?.id || null, clip: !!bObj.clip, fade: !!bObj.clipFade });
              }
            }
          }
          const bestSpd = bestM / dt;
          if (bestM > 0.25 && bestSpd > 14 && M.bigJumps.length < 60) {
            M.bigJumps.push({ t: +W.t.toFixed(2), set: W.set.id, who: n, joint: bestJ, m: +bestM.toFixed(3), pelM: +pelD.toFixed(3), spd: +bestSpd.toFixed(1), bout: B?.id || null, state: B?.state || null, watch: W.watch?.id || null, clip: !!bObj.clip, fade: !!bObj.clipFade });
          }

          for (const tr of activeTrackers) {
            if (tr.framesLeft <= 0) continue;
            if (bestM > tr.maxJointM) {
              tr.maxJointM = +bestM.toFixed(4);
              tr.maxJointSpd = +bestSpd.toFixed(2);
              tr.maxJointName = bestJ;
              tr.maxJointWho = n;
              tr.maxJointFrame = tr.frameCount + 1;
            }
            if (pelD > tr.maxPelvisM) {
              tr.maxPelvisM = +pelD.toFixed(4);
              tr.maxPelvisWho = n;
            }
          }
        }
        for (const tr of activeTrackers) {
          if (tr.framesLeft > 0) { tr.framesLeft--; tr.frameCount++; }
        }
        activeTrackers = activeTrackers.filter(tr => tr.framesLeft > 0);
      } else if (cutNow) {
        for (const tr of activeTrackers) if (tr.framesLeft > 0) tr.cutHappened = true;
      }
      prevPoses = curPoses;

      // Far-side overlap & kick check
      if (B?.id === 'herring-far-side' && bodies.Casimir) {
        const cb = bodies.Casimir, bb = W.b;
        const dist = Math.hypot(cb.x - bb.x, cb.z - bb.z);
        if (dist < M.farside.minDist) M.farside.minDist = +dist.toFixed(3);
        if (B.state === 'ready' && M.farside.readyDist == null) M.farside.readyDist = +dist.toFixed(3);
        if (B.state === 'run' && B.c >= 9.7 && B.c <= 10.6) {
          if (dist < M.farside.c10MinDist) M.farside.c10MinDist = +dist.toFixed(3);
          const cp = curPoses.Casimir, bp = curPoses.Berit;
          for (const fj of ['lToe', 'rToe', 'lAnkle', 'rAnkle']) {
            for (const bj of ['pelvis', 'lShoulder', 'rShoulder', 'head']) {
              const fd = Math.hypot(cp[fj][0] - bp[bj][0], cp[fj][1] - bp[bj][1], cp[fj][2] - bp[bj][2]);
              if (fd < M.farside.c10KickToBerit) M.farside.c10KickToBerit = +fd.toFixed(3);
            }
          }
        }
        if (M.farside.samples.length < 40 && (B.state === 'ready' || (B.state === 'run' && Math.abs(B.c - Math.round(B.c)) < 0.08))) {
          const lastS = M.farside.samples.at(-1);
          if (!lastS || W.t - lastS.t > 0.3) {
            M.farside.samples.push({ t: +W.t.toFixed(2), st: B.state, c: +B.c.toFixed(2), bx: +bb.x.toFixed(3), bz: +bb.z.toFixed(3), cx: +cb.x.toFixed(3), cz: +cb.z.toFixed(3), dist: +dist.toFixed(3) });
          }
        }
      }

      // Casimir's foot vs telephone in herring-across
      if (B?.id === 'herring-across' && bodies.Casimir && W.set.at?.phone) {
        const ph = W.set.at.phone;
        M.acrossPhone.phoneX = ph.x;
        const cp = curPoses.Casimir;
        for (const fj of ['lToe', 'rToe', 'lHeel', 'rHeel']) {
          if (cp[fj][0] > M.acrossPhone.maxFootX) M.acrossPhone.maxFootX = +cp[fj][0].toFixed(3);
          const pd = Math.hypot(cp[fj][0] - ph.x, cp[fj][2] - 0.1);
          if (pd < M.acrossPhone.minDistToPhone) M.acrossPhone.minDistToPhone = +pd.toFixed(3);
        }
        M.acrossPhone.casEndX = +bodies.Casimir.x.toFixed(3);
      }

      // Oskar's hand in elbow & herring-elbow
      if ((W.elbow || B?.id === 'herring-elbow') && bodies.Oskar) {
        const op = curPoses.Oskar, bp = curPoses.Berit;
        const dist3 = (a, b) => +Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]).toFixed(3);
        if (B?.id === 'herring-elbow' && B.state === 'run') {
          const bucket = Math.floor(B.c * 2); // every 0.5 counts: 22=11.0, 23=11.5, 24=12.0, 25=12.5, 26=13.0, 27=13.5
          if (bucket !== oskarCountBucket) {
            oskarCountBucket = bucket;
            const rh = op.rHand;
            M.oskarHand.push({
              phase: 'herring-elbow',
              c: +B.c.toFixed(2),
              rHand: rh.map(v => +v.toFixed(3)),
              toRElbow: dist3(rh, bp.rElbow),
              toLElbow: dist3(rh, bp.lElbow),
              toRShoulder: dist3(rh, bp.rShoulder),
              toPelvis: dist3(rh, bp.pelvis),
              toHead: dist3(rh, bp.head),
              relYFromPelvis: +(rh[1] - bp.pelvis[1]).toFixed(3),
              relYFromRElbow: +(rh[1] - bp.rElbow[1]).toFixed(3),
              relZFromBerit: +(rh[2] - bp.pelvis[2]).toFixed(3),
              targetElbow: bodies.Oskar.onElbow?.e || null,
            });
          }
        } else if (W.elbow && W.elbow.oskar.gripW > 0.95 && !M.oskarHand.some(o => o.phase === 'elbow-taken')) {
          const rh = op.rHand;
          M.oskarHand.push({
            phase: 'elbow-taken',
            c: null,
            rHand: rh.map(v => +v.toFixed(3)),
            toRElbow: dist3(rh, bp.rElbow),
            toLElbow: dist3(rh, bp.lElbow),
            toRShoulder: dist3(rh, bp.rShoulder),
            toPelvis: dist3(rh, bp.pelvis),
            toHead: dist3(rh, bp.head),
            relYFromPelvis: +(rh[1] - bp.pelvis[1]).toFixed(3),
            relYFromRElbow: +(rh[1] - bp.rElbow[1]).toFixed(3),
            targetElbow: bodies.Oskar.onElbow?.e || null,
          });
        }
      }

      // Square cross steps
      if (W.set.id === 'tram-terminus' && B && /herring-far-side|herring/.test(B.id) && B.state === 'place' && B.near && !W.keys.left && !W.keys.right) {
        const dx = B.place.x - W.b.x, dz = B.place.z - W.b.z, dist = Math.hypot(dx, dz);
        if (M.squareCross.length < 60) {
          const lastC = M.squareCross.at(-1);
          if (!lastC || lastC.id !== B.id || W.t - lastC.t > 0.12) {
            M.squareCross.push({ id: B.id, t: +W.t.toFixed(2), bx: +W.b.x.toFixed(3), bz: +W.b.z.toFixed(3), px: +B.place.x.toFixed(3), pz: +B.place.z.toFixed(3), d: +dist.toFixed(3), steps: !!B.steps, strode: W.b.strode === W.t, strideW: +(W.b.strideW || 0).toFixed(2), keysHeld: k });
          }
        }
      }

      // Stray walk check (same as drive2)
      if (k || held || W.hold || W.finale || W.set.id !== set || phrase || B?.auto || (MARKING.tune.pressMode && B?.owns?.()) || d < 1e-4) {
        set = W.set.id; run = 0; return;
      }
      run += d;
      if (run > .85 && !W.strays.some(s => Math.abs(s.t - W.t) < 2)) {
        W.strays.push({ t: +W.t.toFixed(1), set, x: +x.toFixed(2), bout: B?.id });
      }
    };
  });

  const down = {};
  const press = async (k, on) => { if (!!down[k] === on) return; down[k] = on; await p.keyboard[on ? 'down' : 'up'](k); };
  const clear = async () => { for (const k in down) await press(k, false); };

  const S = () => ev(() => {
    const M = MARKING, w = M.world, B = w.bout, l = M.line;
    return {
      hold: !!w.hold, set: w.set.id, x: w.b.x, line: l && l.text, held: l && l.held, tags: l && l.tags,
      ch: M.choices.map(c => ({ t: c.text, at: c.at, do: c.do, dec: !!c.decision, l: c.learned, sx: c.at && w.spot(c.at) ? w.apart().find(o => o[0] === c.at)?.[1] : undefined })),
      bout: B && { id: B.id, k: B.data.kind, state: B.state, over: B.over, auto: !!B.auto, place: B.place?.x, c: B.c, next: B.next?.(), hang: B.hang && { n: B.hang.n, what: B.hang.what, key: B.hang.key, t: B.hang.t }, on: B.virtual || {}, onF: B.on, lost: B.lost, stopped: B.stopped, want: B.now_ && w.set.marks[B.now_.mark].x },
      go: w.leaving && w.leaving.t, fin: w.finale && w.finale.id, ft: w.finale?.t, over: M.over,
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
    const see = () => ev(() => { const w = MARKING.world, B = w.bout; return B?.data.kind === 'rise' && !B.over && !B.auto && !w.hold ? { state: B.state, c: B.c, part: B.i, hang: B.hang?.t } : null; });
    const want = c => 'Arrow' + (c < 3 || c >= 4 && c < 5 ? 'Down' : 'Up');
    let s = await see(), k = null;
    if (!s) return false;
    console.log(T(), 'round herring-rise');
    while (s = await see()) {
      if (s.state === 'sit') { await w(50); continue; }
      if (s.state === 'ready') await w(350);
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

  const phrase = async id => {
    const first = await ev(() => MARKING.world.bout?.c0);
    for (let i = 0; i < 4000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.auto) { await w(100); continue; }
      if (B.state === 'place') { await clear(); await goto(B.place); await w(300); continue; }
      if (B.state === 'ready') {
        await w(450);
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
      if (B.lost && B.lost > 2) await clear();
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
      await w(120);
    }
    await clear();
  };

  const fromTop = async () => {
    await ev(() => { const B = MARKING.world.bout; MARKING.world.topRun = B; });
    let k = null;
    for (;;) {
      const s = await ev(() => {
        const w = MARKING.world, B = w.bout;
        if (B?.id !== 'from-the-top' || B.over) return null;
        return { state: B.state, x: B.place.x, g: B.g, hang: B.hang && { what: B.hang.what, key: B.hang.key }, asks: B.asks.map(({ do: d, key, at, to }) => ({ d, key, at, to })), hit: B.asks.map(a => !!a.hit), grip: B.grip && { key: B.grip.key, to: B.grip.to, swap: B.grip.W.swap } };
      });
      if (!s) break;
      if (s.state === 'place') { await goto(s.x); await w(300); continue; }
      if (s.state === 'ready') { await w(500); await key('Space'); await w(60); continue; }
      const g = s.g;
      const G = s.asks.find(a => a.d === 'press' && g >= a.at - .06 && g < a.to - .15);
      const H = s.grip && g < s.grip.to - (s.grip.swap ? .03 : .15) ? s.grip : null;
      const Tidx = s.asks.findIndex((a, i) => a.d === 'tap' && !s.hit[i] && g >= a.at - .08 && g < a.at + .9);
      const want = /long|bow/.test(s.hang?.what) ? null : (H || G)?.key || (Tidx < 0 && /early|late/.test(s.hang?.what) ? s.hang.key : null);
      if (Tidx >= 0) await key(K[s.asks[Tidx].key], 40);
      if (k !== want) {
        if (k) await press(K[k], false);
        if (want) await press(K[want], true);
        k = want;
      }
      await w(12);
    }
    await clear();
  };

  const tops = TOP ? ['Herring once more', 'From the top'] : [];
  let last = '', dance = '', asked = {};

  try {
    while (Date.now() - t0 < +most * 1000) {
      if (await rise()) continue;
      if (errs.some(e => /^ERR/.test(e))) { console.log('PAGE ERROR'); break; }
      const s = await S();
      if (s.over) break;
      if (s.hold) { await w(120); continue; }
      if (s.go != null) { if (!asked.leaving) { asked.leaving = 1; console.log(T(), 'the square empties'); } await w(80); continue; }
      if (s.fin) { if (dance !== s.fin) { dance = s.fin; console.log(T(), 'dance', s.fin); } await w(200); continue; }
      dance = '';
      if (s.bout) {
        const B = s.bout;
        if (last !== B.id) { last = B.id; console.log(T(), 'round', B.id); }
        if (B.over || B.auto) { await w(200); continue; }
        if (B.k === 'top') await fromTop();
        else if (B.k === 'phrase' || B.k === 'again') await phrase(B.id);
        else if (B.k === 'flock') await flock(B.id);
        else { await goto(B.want); await w(350); await key('Space'); await w(500); }
        continue;
      }
      if (s.line && !s.held) {
        if (s.line !== last) {
          last = s.line;
          // Give natural reading pauses on square lines so rain / cue gaps are cleanly heard!
          const isSquareLine = s.set === 'tram-terminus';
          if (s.tags?.act || s.tags?.scene || s.tags?.object || s.tags?.hold || s.tags?.move) await w(1500);
          else if (isSquareLine && /timesheet|seven of them|last tram|walks to the bench/i.test(s.line)) await w(2200);
        }
        await key('Space', 40);
        await w(120);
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
      await w(200);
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

  const meta = await ev(() => ({
    rounds: MARKING.world.rounds2.map(r => [r.id, r.B.hung && Object.keys(r.B.hung).join('.'), r.B.value ?? null]),
    sure_herring: MARKING.tale.get('sure_herring'),
    herring: MARKING.tale.get('herring'),
    letter: MARKING.tale.get('letter'),
    strays: MARKING.world.strays,
    glCount: window.__glCount,
    fps: Object.fromEntries(Object.entries(window.__ft).map(([k, r]) => [k, [Math.round(1000 * r.n / r.ms), r.late, Math.round(r.worst), Math.round(r.ms / 1000)]])),
    meas: window.__meas,
    log: window.__alog,
  }));
  meta.audio = { bytes: bytes.length, rate: audio.rate, err: audio.err, contexts: audio.contexts };
  meta.errs = [...new Set(errs)].slice(0, 12);
  fs.writeFileSync(outPre + '.json', JSON.stringify(meta, null, 2));

  console.log('rounds', JSON.stringify(meta.rounds));
  console.log('sure_herring', meta.sure_herring, 'herring', meta.herring, 'letter', meta.letter);
  console.log('walked by itself', JSON.stringify(meta.strays));
  console.log('FPS', JSON.stringify(meta.fps));
  console.log('porterFeet', JSON.stringify(meta.meas.porterFeet));
  console.log('farside', JSON.stringify({ minDist: meta.meas.farside.minDist, readyDist: meta.meas.farside.readyDist, c10MinDist: meta.meas.farside.c10MinDist, c10KickToBerit: meta.meas.farside.c10KickToBerit }));
  console.log('acrossPhone', JSON.stringify(meta.meas.acrossPhone));
  console.log('arguePhone', JSON.stringify(meta.meas.arguePhone));
  console.log('bigJumps count', meta.meas.bigJumps.length);
  console.log('audioBytes', bytes.length, 'rate', audio.rate);
  console.log('errors', meta.errs);
  await b.close();
})();
