// Chapter four, round 2 (mooring-wait) played by keyboard from ?chapter=4&from=wait.
//   node drive4.cjs [query] [picture prefix or -] [mode: right|early|late1|late3|nothing|all] [most seconds]
//   FPS=1     times every frame in piet-classroom:mooring-wait (use with '-' for pictures)
//   PRESS=1   plays with "press once to begin, once to end" switched on
const L = require('./lib.cjs');
const [, , q = '?chapter=4&from=wait', pre = '-', modeArg = 'right', most = '120'] = process.argv;
const { FPS, PRESS } = process.env;

const MODES = modeArg === 'all' ? ['right', 'early', 'late1', 'late3', 'nothing'] : [modeArg];

async function runMode(mode) {
  const h = await L(q);
  if (FPS) {
    await h.ev(() => {
      const F = window.__ft = {};
      let t = performance.now();
      const f = n => {
        const d = n - t;
        t = n;
        const W = MARKING.world, B = W.bout, k = W.set.id + (B ? ':' + B.id : '');
        const r = F[k] ||= { n: 0, late: 0, worst: 0, ms: 0 };
        r.n++;
        r.ms += d;
        if (d > 20) r.late++;
        if (d > r.worst) r.worst = d;
        requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    });
  }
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
  const shot = async name => {
    if (pre !== '-') await p.screenshot({ path: `${pre}${name}.jpg`, type: 'jpeg', quality: 84 });
  };

  if (await ev(() => !!document.getElementById('open'))) {
    await w(300);
    await key('Space');
    await w(300);
  }
  if (PRESS) await ev(() => { MARKING.tune.pressMode = true; });

  // Install stray-walk watch and per-frame motion tracker on the page
  await ev(() => {
    const W = MARKING.world, up = W.update.bind(W);
    let run = 0, x = W.b.x, set = '', lastKey = -9;
    W.strays = [];
    W.trace4 = { danced: [], back: 0, maxStep: 0, lastF: null, foldedF: null, peakPeek: 0, maxCup: 0 };
    const KEYS = {};
    addEventListener('keydown', e => { KEYS[e.key] = 1; lastKey = W.t; }, true);
    addEventListener('keyup', e => { delete KEYS[e.key]; lastKey = W.t; }, true);
    W.update = dt => {
      const held = !!W.hold;
      up(dt);
      const d = Math.abs(W.b.x - x), B = W.bout, k = Object.keys(KEYS).length;
      x = W.b.x;
      if (B && B.id === 'mooring-wait') {
        const cl = W.b.clip4;
        if (cl) {
          if (!B.running && !B.over) {
            W.trace4.foldedF = cl.f;
            if (cl.peek > W.trace4.peakPeek) W.trace4.peakPeek = cl.peek;
          } else if (B.running) {
            if (W.trace4.lastF != null) {
              const df = cl.f - W.trace4.lastF;
              if (df < -1e-4) W.trace4.back++;
              if (df > W.trace4.maxStep) W.trace4.maxStep = df;
            }
            W.trace4.lastF = cl.f;
            W.trace4.danced.push(Math.round(cl.f));
            if (cl.cupboard > W.trace4.maxCup) W.trace4.maxCup = cl.cupboard;
          }
        }
      }
      const phrase = B?.data.kind === 'phrase4' && W.t - lastKey < 1.3;
      if (k || held || W.hold || W.finale || W.set.id !== set || phrase || B?.auto || (MARKING.tune.pressMode && B?.owns?.()) || d < 1e-4) {
        set = W.set.id; run = 0; return;
      }
      run += d;
      if (run > .85 && !W.strays.some(s => Math.abs(s.t - W.t) < 2)) {
        W.strays.push({ t: +W.t.toFixed(1), set, x: +x.toFixed(2), bout: B?.id });
      }
    };
  });

  const S = () => ev(() => {
    const M = MARKING, w = M.world, B = w.bout, l = M.line;
    return {
      set: w.set.id,
      x: w.b.x,
      z: w.b.z,
      line: l && l.text,
      who: l && l.who,
      held: l && l.held,
      ch: M.choices.map(c => c.text),
      words: document.getElementById('words')?.textContent || '',
      verdict: document.getElementById('verdict')?.textContent || '',
      asides: [...document.querySelectorAll('#book .page p.aside')].map(e => e.textContent.trim()),
      bout: B && {
        id: B.id,
        k: B.data.kind,
        state: B.state,
        over: B.over,
        c: B.c,
        c0: B.c0,
        c1: B.c1,
        next: B.next?.(),
        b: B.sinceBang,
        callStep: B.callStep,
        bangCount: B.bangCount,
        bangFallen: B.bangFallen,
        entryKind: B.entryKind,
        lateBy: B.lateBy,
        waitedSec: B.waitedSec,
        peek: B.peek ? B.peek.t : null,
        earlyTries: B.earlyTries,
        told: { ...B.told },
        hang: B.hang && { n: B.hang.n, what: B.hang.what, t: B.hang.t },
        f: w.b.clip4?.f ?? null,
        cup: w.b.clip4?.cupboard ?? 0,
      },
    };
  });

  // Step through the three brief intro lines into mooring-wait (unlocks audio cleanly too)
  let inBout = false;
  for (let i = 0; i < 60 && !inBout; i++) {
    const s = await S();
    if (s.bout && s.bout.id === 'mooring-wait') { inBout = true; break; }
    if (s.line && !s.held) {
      await key('Space', 40);
      await w(110);
    } else {
      await w(80);
    }
  }
  if (!inBout) throw new Error('did not reach mooring-wait: ' + JSON.stringify(await S()));

  const shots = {};
  const once = async (tag, fn) => {
    if (shots[tag]) return;
    shots[tag] = 1;
    await fn();
  };

  let early1Done = false, early2Done = false, entered = false;
  let tap6Done = false, hold7Done = false;
  let lastBout = null, howDuring = '';

  const deadline = t0 + +most * 1000;
  while (Date.now() < deadline) {
    if (h.errs.some(e => /^ERR/.test(e))) break;
    const s = await S(), B = s.bout;
    if (!B) break;
    lastBout = B;
    if (s.words && !howDuring) howDuring = s.words;
    if (B.over) {
      await clear();
      if (mode === 'right') await once('cup', async () => { await w(120); await shot('09-hands-at-cupboard'); });
      await w(100);
      continue;
    }

    if (B.state === 'folded') {
      if (mode === 'right') {
        if (!B.bangFallen && B.b > -1.3 && B.b < -.6) await once('fold', () => shot('01-folded-before-bang'));
        if (B.bangFallen && B.callStep === 1 && B.b >= .04) await once('bang', () => shot('02-strip-at-bang'));
        if (B.bangFallen && B.callStep === 2 && B.b >= 1.10) await once('two', () => shot('03-strip-at-two'));
        if (B.bangFallen && B.callStep === 3 && B.b >= 1.92) {
          await once('lit', () => shot('04-strip-lit'));
          if (!entered) {
            entered = true;
            if (PRESS) await key('ArrowDown', 50);
            else await press('ArrowDown', true);
          }
        }
      } else if (mode === 'early') {
        // 1. Press early BEFORE the first bang
        if (!early1Done && !B.bangFallen && B.b > -1.2 && B.b < -.65) {
          early1Done = true;
          await key('ArrowDown', 55);
          await w(250);
          await once('early1', () => shot('10-early-head-lift'));
        }
        // 2. Press early BETWEEN the bang and its two (step 1)
        if (!early2Done && B.bangFallen && B.callStep === 1 && B.b > .35 && B.b < .90) {
          early2Done = true;
          await key('ArrowDown', 55);
          await w(240);
          await once('early2', () => shot('11-early-between-bang-two'));
        }
        // 3. Then press on time once lit!
        if (early1Done && early2Done && B.callStep === 3 && B.b >= 1.92 && !entered) {
          entered = true;
          if (PRESS) await key('ArrowDown', 50);
          else await press('ArrowDown', true);
        }
      } else if (mode === 'late1') {
        // Late by 1 count (b = 3.0, 1 count after entry at b = 2.0)
        if (B.bangFallen && B.b >= 3.0 && !entered) {
          entered = true;
          if (PRESS) await key('ArrowDown', 50);
          else await press('ArrowDown', true);
        }
      } else if (mode === 'late3') {
        // Late by 3 counts (b = 5.0, 3 counts after entry at b = 2.0)
        if (B.bangFallen && B.b >= 4.4 && B.b < 4.9) await once('latewait', () => shot('12-late-waiting-mark'));
        if (B.bangFallen && B.b >= 5.0 && !entered) {
          entered = true;
          if (PRESS) await key('ArrowDown', 50);
          else await press('ArrowDown', true);
        }
      } else if (mode === 'nothing') {
        // Press nothing for 4 counts after entry -> off2 fires, plank lifts, second bang falls!
        if (B.bangCount === 1 && !B.bangFallen && B.b > -1.3 && B.b < -.6) {
          await once('reset', () => shot('13-second-bang-reset'));
        }
        if (B.bangCount >= 2 && B.bangFallen && B.callStep === 1 && B.b >= .04) {
          await once('bang2', () => shot('14-second-bang'));
        }
        if (B.bangCount >= 2 && B.callStep === 3 && B.b >= 1.92 && !entered) {
          entered = true;
          if (PRESS) await key('ArrowDown', 50);
          else await press('ArrowDown', true);
        }
      }
    } else if (B.state === 'wait-next') {
      // Keep holding Down until she goes on the next count
    } else if (B.state === 'run') {
      if (mode === 'right') {
        if (B.c >= 5.30 && B.c < 5.65) await once('c5', () => shot('05-count5-hands'));
        if (B.c >= 6.10 && B.c < 6.45) await once('c6', () => shot('06-count6-up'));
        if (B.c >= 7.12 && B.c < 7.50) await once('c7', () => shot('07-count7-run'));
        if (B.c >= 8.20 && B.c < 8.55) await once('c8', () => shot('08-count8-run'));
      }
      if (!tap6Done && B.c >= 5.82) {
        tap6Done = true;
        if (!PRESS) await press('ArrowDown', false);
        await key('ArrowUp', 55);
      }
      if (!hold7Done && B.c >= 6.82) {
        hold7Done = true;
        if (PRESS) await key('ArrowRight', 55);
        else await press('ArrowRight', true);
      }
    }
    await w(20);
  }

  await clear();
  await w(350);
  const after = await S();
  const report = await ev(() => {
    const tr = MARKING.world.trace4;
    const set = new Set(tr.danced);
    const fMin = tr.danced.length ? Math.min(...tr.danced) : null;
    const fMax = tr.danced.length ? Math.max(...tr.danced) : null;
    const skipped = [];
    if (fMin != null) {
      for (let f = fMin; f <= fMax; f++) if (!set.has(f)) skipped.push(f);
    }
    return {
      foldedF: tr.foldedF,
      frames: fMin != null ? `${fMin}-${fMax}` : '-',
      uniqueCount: set.size,
      skipped,
      wentBack: tr.back,
      maxStep: +tr.maxStep.toFixed(2),
      peakPeek: +tr.peakPeek.toFixed(2),
      maxCup: +tr.maxCup.toFixed(2),
      strays: MARKING.world.strays,
    };
  });

  console.log(`=== MODE ${mode} (${T()}) ===`);
  console.log('how:', JSON.stringify(howDuring));
  console.log('post-line:', JSON.stringify((after.who ? after.who + ': ' : '') + (after.line || '')));
  console.log('asides:', JSON.stringify(after.asides));
  console.log('entry:', JSON.stringify({
    kind: lastBout?.entryKind,
    lateBy: lastBout?.lateBy,
    waitedSec: lastBout?.waitedSec,
    bangCount: lastBout?.bangCount,
    earlyTries: lastBout?.earlyTries,
    told: lastBout?.told,
  }));
  console.log('danced:', JSON.stringify({
    foldedF: report.foldedF,
    frames: report.frames,
    uniqueCount: report.uniqueCount,
    skipped: report.skipped,
    wentBack: report.wentBack,
    maxStep: report.maxStep,
    peakPeek: report.peakPeek,
    maxCup: report.maxCup,
  }));
  console.log('walked by itself', JSON.stringify(report.strays));
  if (FPS) {
    console.log('FPS', JSON.stringify(Object.fromEntries(
      Object.entries(await ev(() => window.__ft)).map(([k, r]) => [k, [Math.round(1000 * r.n / r.ms), r.late, Math.round(r.worst), +(r.ms / 1000).toFixed(1)]])
    )));
  }
  console.log('errors', [...new Set(h.errs)].slice(0, 8));
  await h.b.close();
}

(async () => {
  for (const m of MODES) await runMode(m);
})();
