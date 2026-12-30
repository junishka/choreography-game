// Targeted stills and geometry telemetry driver for chapter two (G2 second look).
// Captures high-value painted stills at exact counts and moments, plus per-frame telemetry for
// Casimir's studio walk/join (herring-warped), the stage porters (counts 3/7/11), and the lost count.
// Usage:
//   node run.mjs tool play/tools/c2-stills.cjs '?chapter=2' /abs/path/out/stills-restore 'Open it,Restore' 700
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const D = path.resolve(__dirname, '../dist/index.html');
const [, , q = '?chapter=2', outDir = '/tmp/c2-stills', prefs = 'Open it,Restore', most = '700'] = process.argv;
const P = prefs.split(',').filter(Boolean).map(x => new RegExp(x));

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

  const taken = {};
  const shot = async name => {
    if (taken[name]) return;
    taken[name] = 1;
    const fp = path.join(outDir, name + '.jpg');
    await p.screenshot({ path: fp, type: 'jpeg', quality: 86 });
    console.log(T(), 'shot', name);
  };

  // Install per-frame telemetry for warped walk/join, stage porters, lost count, and elbow.
  await ev(() => {
    const W = MARKING.world;
    const tel = window.__tel = {
      warped: [],
      across: [],
      portersSnapshots: [],
      countLost: [],
      leaving: [],
      elbow: [],
      riseJoin: null,
    };
    const up = W.update.bind(W);
    let prevCasPose = null;
    let prevCasTime = 0;
    let snapMask = {};
    const PORTER_NAMES = ['Wen', 'Mags', 'Oskar', 'Porter1', 'Porter2', 'Porter3', 'Porter4', 'Porter5'];

    const sampleBody = (name, body) => {
      const I = W.m.i;
      const q = body.pose;
      const j = n => {
        const k = I[n] * 3;
        return [+(q[k] / 1000).toFixed(3), +(q[k + 1] / 1000).toFixed(3), +(q[k + 2] / 1000).toFixed(3)];
      };
      const V = W.at(body.z);
      const head = j('head');
      const lToe = j('lToe');
      const rToe = j('rToe');
      const lHeel = j('lHeel');
      const rHeel = j('rHeel');
      const lHand = j('lHand');
      const rHand = j('rHand');
      const [hx, hy] = W.toScreen(V, V.x(head[0]), V.y(head[1], head[2]));
      const [fx, fy] = W.toScreen(V, V.x(body.x), V.y(0, body.z));
      return {
        name,
        x: +body.x.toFixed(3),
        z: +body.z.toFixed(3),
        heading: +body.heading.toFixed(3),
        scale: body.scale,
        clipF: body.clip ? +body.clip.f.toFixed(2) : null,
        clipMuch: body.clip?.place?.much != null ? +body.clip.place.much.toFixed(3) : null,
        fadeT: body.clipFade ? +body.clipFade.t.toFixed(3) : null,
        pelvisY: +(q[1] / 1000).toFixed(3),
        rHandY: rHand[1],
        lHandY: lHand[1],
        lFootY: Math.min(lToe[1], lHeel[1]),
        rFootY: Math.min(rToe[1], rHeel[1]),
        minFootX: Math.min(lToe[0], rToe[0], lHeel[0], rHeel[0]),
        maxFootX: Math.max(lToe[0], rToe[0], lHeel[0], rHeel[0]),
        screenHead: [Math.round(hx), Math.round(hy)],
        screenFoot: [Math.round(fx), Math.round(fy)],
        screenH: Math.round(fy - hy),
      };
    };

    W.update = dt => {
      up(dt);

      // Record herring-warped Casimir trajectory and telephone proximity every frame.
      if (W.set.id === 'vold-studio' && W.watch?.id === 'herring-warped' && W.people?.Casimir) {
        const C = W.people.Casimir.b;
        const phone = W.set.at.phone;
        const s = sampleBody('Casimir', C);
        let maxJumpCm = 0;
        if (prevCasPose && W.t - prevCasTime < .15) {
          for (let i = 0; i < C.pose.length; i += 3) {
            const d = Math.hypot(C.pose[i] - prevCasPose[i], C.pose[i + 1] - prevCasPose[i + 1], C.pose[i + 2] - prevCasPose[i + 2]) / 10;
            if (d > maxJumpCm) maxJumpCm = d;
          }
        }
        prevCasPose = C.pose.slice();
        prevCasTime = W.t;
        const I = W.m.i;
        const feet = ['lToe', 'rToe', 'lHeel', 'rHeel'].map(n => [C.pose[I[n] * 3] / 1000, C.pose[I[n] * 3 + 2] / 1000]);
        const footDistToPhone = Math.min(...feet.map(([fx, fz]) => Math.hypot(fx - phone.x, fz - phone.z)));
        const Vp = W.at(phone.z);
        const [pSx, pSy] = W.toScreen(Vp, Vp.x(phone.x), Vp.y(phone.y, phone.z));
        tel.warped.push({
          t: +W.t.toFixed(3),
          sc: +W.watch.c.toFixed(3),
          on: !!W.watch.on,
          walking: !!W.walks?.Casimir,
          x: s.x,
          z: s.z,
          minFootX: s.minFootX,
          maxFootX: s.maxFootX,
          phoneX: +phone.x.toFixed(3),
          phoneZ: +phone.z.toFixed(3),
          phoneScreen: [Math.round(pSx), Math.round(pSy)],
          footScreen: s.screenFoot,
          footDistToPhone: +footDistToPhone.toFixed(3),
          clipF: s.clipF,
          fadeT: s.fadeT,
          maxJumpCm: +maxJumpCm.toFixed(2),
        });
      }

      // Record stage porters snapshots at key counts during herring-middle, count-lost, herring-elbow, herring-restored, herring-remade.
      if (W.set.id === 'weighhouse-stage') {
        const snap = (label, extra = {}) => {
          if (snapMask[label]) return;
          snapMask[label] = 1;
          const people = [sampleBody('Berit', W.b)];
          for (const n of ['Casimir', ...PORTER_NAMES]) {
            if (W.people?.[n]) people.push(sampleBody(n, W.people[n].b));
          }
          tel.portersSnapshots.push({ label, t: +W.t.toFixed(3), ...extra, people });
        };

        const B = W.bout;
        if (B?.id === 'herring-middle' && B.state === 'run') {
          if (B.c >= 3.0) snap('middle-c3', { c: +B.c.toFixed(2) });
          if (B.c >= 5.0) snap('middle-c5', { c: +B.c.toFixed(2) });
          if (B.c >= 6.85) snap('middle-c7pre', { c: +B.c.toFixed(2) });
          if (B.lost) snap('middle-lost', { c: +B.c.toFixed(2), lost: +B.lost.toFixed(2) });
        }
        if (W.watch?.id === 'count-lost') {
          const stripEl = document.getElementById('steps');
          const stripNums = stripEl ? [...stripEl.querySelectorAll('b')].map(e => e.textContent) : [];
          tel.countLost.push({
            t: +W.t.toFixed(3),
            sc: +W.watch.c.toFixed(3),
            beritFace: +W.b.face.toFixed(3),
            stripNums: stripNums.join(','),
            portersC: W.watch.cast ? W.watch.cast.map(o => [o.who, o.c != null ? +o.c.toFixed(2) : null]) : [],
          });
          if (W.watch.c >= .2) snap('count-lost-early', { sc: +W.watch.c.toFixed(2) });
          if (W.watch.c >= .8) snap('count-lost-mid', { sc: +W.watch.c.toFixed(2) });
        }
        if (B?.id === 'herring-elbow' && B.state === 'run') {
          if (B.c >= 11.15) snap('elbow-c11', { c: +B.c.toFixed(2) });
          if (B.c >= 12.2) snap('elbow-c12', { c: +B.c.toFixed(2) });
          if (B.c >= 13.3) snap('elbow-c13', { c: +B.c.toFixed(2) });
        }
        if (W.watch?.id === 'herring-restored' && W.watch.on) {
          if (W.watch.c >= 2.05) snap('restored-c3', { sc: +W.watch.c.toFixed(2) });
          if (W.watch.c >= 6.05) snap('restored-c7', { sc: +W.watch.c.toFixed(2) });
          if (W.watch.c >= 10.05) snap('restored-c11', { sc: +W.watch.c.toFixed(2) });
          if (W.watch.c >= 12.2) snap('restored-c13', { sc: +W.watch.c.toFixed(2) });
        }
        if (W.watch?.id === 'herring-remade' && W.watch.on) {
          if (W.watch.c >= 2.05) snap('remade-c3', { sc: +W.watch.c.toFixed(2) });
          if (W.watch.c >= 10.05) snap('remade-c11', { sc: +W.watch.c.toFixed(2) });
          if (W.watch.c >= 13.5) snap('remade-c13hold', { sc: +W.watch.c.toFixed(2) });
        }
      }

      // Record square leaving min separation between crowd and Berit/Casimir.
      if (W.leaving) {
        const minSep = Math.min(...W.leaving.all.filter(p => p.in == null).map(p =>
          Math.min(
            Math.hypot(p.b.x - W.b.x, p.b.z - W.b.z),
            W.people?.Casimir ? Math.hypot(p.b.x - W.people.Casimir.b.x, p.b.z - W.people.Casimir.b.z) : 99
          )
        ));
        if (tel.leaving.length < 400) {
          tel.leaving.push({
            t: +W.leaving.t.toFixed(2),
            active: W.leaving.all.filter(p => p.in == null).length,
            d0: W.leaving.all.filter(p => p.door === 0 && p.in == null).length,
            d1: W.leaving.all.filter(p => p.door === 1 && p.in == null).length,
            minSep: Number.isFinite(minSep) ? +minSep.toFixed(3) : null,
          });
        }
      }
    };
  });

  const down = {};
  const press = async (k, on) => { if (!!down[k] === on) return; down[k] = on; await p.keyboard[on ? 'down' : 'up'](k); };
  const clear = async () => { for (const k in down) await press(k, false); };

  if (await ev(() => !!document.getElementById('open'))) {
    await w(450);
    await shot('00-title');
    await key('Space');
    await w(400);
  }

  const S = () => ev(() => {
    const M = MARKING, ww = M.world, B = ww.bout, l = M.line;
    return {
      hold: !!ww.hold, set: ww.set.id, x: ww.b.x,
      cx: ww.people?.Casimir?.b.x ?? null,
      line: l && l.text, held: l && l.held, tags: l && l.tags,
      ch: M.choices.map(c => ({ t: c.text, at: c.at, do: c.do, dec: !!c.decision, l: c.learned, sx: c.at && ww.spot(c.at) ? ww.apart().find(o => o[0] === c.at)?.[1] : undefined })),
      bout: B && {
        id: B.id, k: B.data.kind, state: B.state, over: B.over, auto: !!B.auto,
        place: B.place?.x, c: B.c, next: B.next?.(),
        hang: B.hang && { n: B.hang.n, what: B.hang.what, key: B.hang.key, t: B.hang.t },
        lost: B.lost, stopped: B.stopped,
        want: B.now_ && ww.set.marks[B.now_.mark].x,
      },
      go: ww.leaving && ww.leaving.t,
      elbow: ww.elbow && { t: ww.elbow.t, shown: ww.elbow.shown, gripW: ww.elbow.oskar.gripW },
      fin: ww.finale && ww.finale.id,
      ft: ww.finale?.t ?? 0,
      wc: ww.watch ? ww.watch.c : null,
      won: ww.watch ? !!ww.watch.on : false,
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
      if (s.state === 'ready') { await w(350); await shot('03-rise-ready'); }
      const c = s.state === 'run' ? s.c : 1;
      if (c >= 2.2) await shot('04-rise-c2');
      if (c >= 4.2) await shot('05-rise-c4');
      const n = s.hang > .5 ? want([1, 3, 4, 5][s.part]) : want(Math.max(1, c - .05));
      if (n !== k || s.state === 'ready') {
        if (k && k !== n) await press(k, false);
        await press(n, true);
        k = n;
      }
      await w(20);
    }
    await w(150);
    await shot('06-rise-end-lunge');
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
        if (id === 'herring-across') await shot('13-across-ready');
        if (id === 'herring-far-side') await shot('26-farside-ready');
        if (id === 'herring-middle') await shot('37-middle-ready');
        const [d, k] = DO[first];
        await press(K[k], true);
        if (d === 'tap') { await w(60); await press(K[k], false); }
        await w(100);
        continue;
      }
      if (B.state === 'run' && !B.lost) {
        if (id === 'herring-across' && B.c >= 1.4) await shot('14-across-c1');
        if (id === 'herring-across' && B.c >= 3.5) await shot('15-across-c3');
        if (id === 'herring-far-side' && B.c >= 7.1) await shot('27-farside-c7');
        if (id === 'herring-far-side' && B.c >= 8.1) await shot('28-farside-c8');
        if (id === 'herring-far-side' && B.c >= 9.2) await shot('29-farside-c9');
        if (id === 'herring-far-side' && B.c >= 10.3) await shot('30-farside-c10-kick');
        if (id === 'herring' && B.c >= 3.0) await shot('31-whole-c3');
        if (id === 'herring' && B.c >= 10.4) await shot('32-whole-c10-kick');
        if (id === 'herring' && B.c >= 13.2) await shot('33-whole-c13');
        if (id === 'herring-middle' && B.c >= 3.0) await shot('38-middle-c3');
        if (id === 'herring-middle' && B.c >= 5.0) await shot('39-middle-c5');
        if (id === 'herring-middle' && B.c >= 6.85) await shot('40-middle-c7-pre');
        if (id === 'herring-elbow' && B.c >= 11.15) await shot('47-elbow-c11');
        if (id === 'herring-elbow' && B.c >= 12.2) await shot('48-elbow-c12');
        if (id === 'herring-elbow' && B.c >= 13.25) await shot('49-elbow-c13');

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
      if (B.lost) {
        await clear();
        if (B.lost >= .1 && B.lost < 1.5) await shot('41-middle-c7-lost');
        if (B.lost >= 3.2) await shot('42-middle-lost-3s');
      }
      await w(20);
    }
    await clear();
  };

  const flock = async id => {
    const over = id === 'herring-over';
    for (let i = 0; i < 4000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (over && i === 18) await shot('22-square-over');
      if (!over && i === 18) await shot('23-square-back');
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
      if (s.hold) { await w(100); continue; }
      if (s.go != null) {
        if (s.go >= .8) await shot('25a-leaving-0.8');
        if (s.go >= 2.1) await shot('25b-leaving-2.1');
        if (s.go >= 3.5) await shot('25c-leaving-3.5');
        if (s.go >= 4.9) await shot('25d-leaving-4.9');
        await w(50);
        continue;
      }
      if (s.elbow && !s.elbow.shown) {
        if (s.elbow.t >= .4) await shot('45-elbow-walk');
        if (s.elbow.gripW >= .85) await shot('46-elbow-grip');
        await w(60);
        continue;
      }
      if (s.fin) {
        if (dance !== s.fin) { dance = s.fin; console.log(T(), 'dance', s.fin); }
        if (s.fin === 'herring-warped') {
          if (s.cx != null && s.cx >= 2.4) await shot('07-warped-walk-mid');
          if (s.cx != null && s.cx >= 4.8) await shot('08-warped-walk-near');
          if (s.wc != null && s.wc >= -.35 && s.wc < 0) await shot('09-warped-join-pre');
          if (s.wc != null && s.wc >= .05) await shot('10-warped-join-c8');
          if (s.wc != null && s.wc >= .45) await shot('10b-warped-c8-settled');
          if (s.wc != null && s.wc >= 2.2) await shot('11-warped-c10');
          if (s.wc != null && s.wc >= 4.4) await shot('12-warped-c12-bow');
        }
        if (s.fin === 'herring-alone') {
          if (s.wc != null && s.wc >= 1.5) await shot('18-store-glass-bow');
          if (s.wc != null && s.wc >= 2.9) await shot('19-store-glass-c13');
        }
        if (s.fin === 'count-lost') {
          if (s.ft >= .25) await shot('43-count-lost-0.3s');
          if (s.ft >= 1.5) await shot('44-count-lost-1.5s');
          if (s.ft >= 2.5) await shot('44b-count-lost-2.5s');
        }
        if (s.fin === 'herring-restored' && s.won) {
          if (s.wc >= 2.05) await shot('50-restored-c3');
          if (s.wc >= 6.05) await shot('51-restored-c7');
          if (s.wc >= 10.05) await shot('52-restored-c11');
          if (s.wc >= 12.25) await shot('53-restored-c13-mags');
          if (s.wc >= 13.4) await shot('54-restored-end');
        }
        if (s.fin === 'herring-left' && s.won) {
          if (s.wc >= 2.05) await shot('50-left-c3');
          if (s.wc >= 6.05) await shot('51-left-c7');
          if (s.wc >= 10.05) await shot('52-left-c11');
        }
        if (s.fin === 'herring-remade' && s.won) {
          if (s.wc >= 2.05) await shot('50-remade-c3');
          if (s.wc >= 6.05) await shot('51-remade-c7');
          if (s.wc >= 10.05) await shot('52-remade-c11');
          if (s.wc >= 13.5) await shot('53-remade-c13-hold');
        }
        if (s.fin === 'herring-last' && s.won) {
          if (s.wc >= .5) await shot('55-herring-last');
        }
        await w(35);
        continue;
      }
      dance = '';
      if (s.bout) {
        const B = s.bout;
        if (last !== B.id) { last = B.id; console.log(T(), 'round', B.id); }
        if (B.over || B.auto) { await w(150); continue; }
        if (B.k === 'phrase') await phrase(B.id);
        else if (B.k === 'flock') await flock(B.id);
        else {
          await goto(B.want);
          await w(350);
          await key('Space');
          await w(500);
          const placed = await ev(() => MARKING.world.bout?.i ?? 0);
          if (placed === 1) await shot('36a-places-wen');
          if (placed === 3) { await w(900); await shot('36b-places-shoal'); }
        }
        continue;
      }
      if (s.line && !s.held) {
        if (s.line !== last) {
          last = s.line;
          if (s.tags?.scene === 'vold-studio' && !taken['01-studio-open']) { await w(900); await shot('01-studio-open'); }
          if (s.tags?.act === 'coat-off') { await w(1000); await shot('02-studio-coat-off'); }
          if (s.tags?.object === 'thirteen-shirts') { await w(800); await shot('16-store-shirts-a'); }
          if (s.tags?.object === 'shoal-poster') { await w(800); await shot('17-store-poster'); }
          if (s.tags?.object === 'letter' && s.set === 'vold-store') { await w(800); await shot('17b-store-letter-a'); }
          if (s.tags?.act === 'phone-ring' && s.set === 'vold-studio') { await w(1100); await shot('20-argue-phone-ring'); }
          if (s.tags?.act === 'out-backwards') { await w(1100); await shot('20b-argue-backwards'); }
          if (s.tags?.scene === 'tram-terminus') { await w(900); await shot('21-square-open'); }
          if (s.tags?.act === 'last-man') { await w(1100); await shot('24-square-last-man'); }
          if (s.tags?.act === 'sit') { await w(1100); await shot('34a-bench-sit'); }
          if (s.tags?.act === 'envelope-out') { await w(800); await shot('34b-bench-env'); }
          if (s.tags?.object === 'letter' && s.set === 'tram-terminus') { await w(800); await shot('34c-bench-letter-open'); }
          if (s.tags?.act === 'phone-up') { await w(800); await shot('34d-bench-phone-mama'); }
          if (s.tags?.scene === 'weighhouse-stage') { await w(1100); await shot('35-stage-open'); }
          if (s.tags?.act === 'curtain-moves') { await w(900); await shot('56-curtain-moves'); }
        }
        await key('Space', 40);
        await w(110);
        continue;
      }
      if (s.ch.length) {
        const c = P.map(r => s.ch.find(x => r.test(x.t))).find(Boolean) || s.ch[0];
        const i = s.ch.indexOf(c);
        if (last !== c.t) console.log(T(), '>', c.t, '@' + c.at);
        else if ((asked[c.t] = (asked[c.t] || 0) + 1) > 6) { console.log('STUCK'); break; }
        last = c.t;
        await w(450);
        if (c.sx != null) {
          await goto(c.sx);
          await w(400);
          if (c.dec) { await key('Space'); await w(2200); await key('Space', 2600); }
          else if (c.do === 'hold') { await key('Space', 950); await w(250); }
          else await key('Space');
        } else await key(String(i + 1));
        await w(700);
        continue;
      }
      await w(180);
    }
    await w(3800);
    await shot('57-closing-card');
    console.log(T(), 'end');
  } catch (e) {
    console.log('FAIL', e.message.slice(0, 400));
    await shot('fail');
  }

  const tel = await ev(() => window.__tel);
  fs.writeFileSync(path.join(outDir, 'telemetry.json'), JSON.stringify(tel, null, 2));
  console.log('warpedFrames', tel.warped.length, 'portersSnapshots', tel.portersSnapshots.length, 'countLostFrames', tel.countLost.length, 'errors', [...new Set(errs)].slice(0, 6));
  await b.close();
})();
