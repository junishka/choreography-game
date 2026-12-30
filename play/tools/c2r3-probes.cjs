// Chapter two painted stills & targeted probes driver:
// Modes (argv[2]):
//   stills-main   Full ?chapter=2 with TOP=1 to Restore, capturing targeted stills for every mend & earlier point
//                 (floor walk/sit, mirror reflection, across+phone, store glass, argue phone, square cross steps,
//                 far-side ready & c10 kick, bench walk/sit & Open it, porter foot/places, Oskar's hand per count
//                 11.0..13.9, from-the-top, Restore)
//   stills-end    ?from=herring-decision Leave and Remake painted stills + first-frame joint step telemetry
//   probe-mskip   Skip herring-warped (?chapter=2) and herring-restored (?from=herring-decision) with M:
//                 measure joint jumps, gone flags, walk paths, and take before/mid/after stills
//   probe-left    Left behind on the square (?from=square): stand still with NO key held in both herring-over
//                 and herring-back until crowd waits (late=1), wait 4 s with NO key held logging x/z/vx/strip,
//                 take stills, then hold direction key to catch up!
//
// Usage:
//   node run.mjs tool play/tools/c2r3-probes.cjs <mode> /abs/path/out/work/c2-probes
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const D = path.resolve(__dirname, '../dist/index.html');
const [, , mode = 'stills-main', outDir = '/tmp/c2r3-probes'] = process.argv;

async function openPage(b, q) {
  const p = await b.newPage({ viewport: { width: 1440, height: 860 } });
  const errs = [];
  p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GL Driver Message|READ-usage/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', e => errs.push('ERR ' + e.stack.slice(0, 600)));
  await p.goto('file://' + (process.env.DIST || D) + q);
  await p.waitForFunction(() => window.MARKING?.world, { timeout: 30000 });
  const w = t => p.waitForTimeout(t);
  const ev = (f, a) => p.evaluate(f, a);
  const key = async (k, ms = 60) => { await p.keyboard.down(k); await w(ms); await p.keyboard.up(k); };
  const down = {};
  const press = async (k, on) => { if (!!down[k] === on) return; down[k] = on; await p.keyboard[on ? 'down' : 'up'](k); };
  const clear = async () => { for (const k in down) await press(k, false); };
  if (await ev(() => !!document.getElementById('open'))) { await key('Space'); await w(200); }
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
  const S = () => ev(() => {
    const M = MARKING, ww = M.world, B = ww.bout, l = M.line;
    return {
      hold: !!ww.hold, set: ww.set.id, x: ww.b.x, z: ww.b.z,
      line: l && l.text, held: l && l.held, tags: l && l.tags,
      ch: M.choices.map(c => ({ t: c.text, at: c.at, do: c.do, dec: !!c.decision, sx: c.at && ww.spot(c.at) ? ww.apart().find(o => o[0] === c.at)?.[1] : undefined })),
      bout: B && { id: B.id, k: B.data.kind, state: B.state, over: B.over, auto: !!B.auto, place: B.place?.x, c: B.c, next: B.next?.(), hang: B.hang && { n: B.hang.n, what: B.hang.what, key: B.hang.key, t: B.hang.t }, lost: B.lost, stopped: B.stopped, late: !!B.late, want: B.now_ && ww.set.marks[B.now_.mark].x, near: !!B.near, steps: !!B.steps },
      go: ww.leaving && ww.leaving.t, fin: ww.finale && ww.finale.id, ft: ww.finale?.t, fc: ww.watch?.c, over: M.over,
      floor: ww.floor ? { him: ww.floor.him ?? null, me: ww.floor.me ?? null, sent: !!ww.floor.sent } : null,
      seats: ww.seats ? { him: !!ww.seats.him, me: !!ww.seats.me } : null,
      casChair: ww.people?.Casimir?.b.chair ?? 0,
      beritChair: ww.b.chair ?? 0,
    };
  });
  const shot = async name => {
    const fp = path.join(outDir, `${name}.jpg`);
    await p.screenshot({ path: fp, type: 'jpeg', quality: 86 });
    console.log('  shot:', name);
  };
  await ev(() => {
    const W = MARKING.world;
    const F = window.__ft = {};
    let tPrev = performance.now();
    const tick = n => {
      const d = n - tPrev; tPrev = n;
      const k = W.set.id + (W.bout ? ':' + W.bout.id : W.finale ? ':' + (W.finale.id || W.finale.kind) : '');
      const r = F[k] ||= { n: 0, late: 0, worst: 0, ms: 0 };
      r.n++; r.ms += d; if (d > 20) r.late++; if (d > r.worst) r.worst = d;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  return { p, w, ev, key, press, clear, goto, S, shot, errs };
}

const K = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', space: 'Space' };
const DO = { 1: ['press', 'right'], 2: ['on', 'right'], 3: ['on', 'right'], 4: ['on', 'right'], 5: ['on', 'right'], 6: ['free', 'right'], 7: ['tap', 'up'], 8: ['tap', 'down'], 9: ['press', 'left'], 10: ['on', 'left'], 11: ['on', 'left'], 12: ['on', 'left'], 13: ['nothing'] };

async function playRise(h, shots = false) {
  const { ev, w, press, clear, shot } = h;
  const see = () => ev(() => { const ww = MARKING.world, B = ww.bout; return B?.data.kind === 'rise' && !B.over && !B.auto && !ww.hold ? { state: B.state, c: B.c, part: B.i, hang: B.hang?.t } : null; });
  const want = c => 'Arrow' + (c < 3 || c >= 4 && c < 5 ? 'Down' : 'Up');
  let s = await see(), k = null, shotSit = false, shotReady = false, shotMid = false;
  if (!s) return false;
  while (s = await see()) {
    if (s.state === 'sit') {
      if (shots && !shotSit) { shotSit = true; await w(450); await shot('02-studio-berit-sitting'); }
      await w(50); continue;
    }
    if (s.state === 'ready' && shots && !shotReady) { shotReady = true; await w(300); await shot('03-studio-rise-ready'); }
    const c = s.state === 'run' ? s.c : 1;
    if (shots && !shotMid && c > 3.2) { shotMid = true; await shot('04-studio-rise-c3'); }
    const n = s.hang > .5 ? want([1, 3, 4, 5][s.part]) : want(Math.max(1, c - .05));
    if (n !== k || s.state === 'ready') {
      if (k && k !== n) await press(k, false);
      await press(n, true);
      k = n;
    }
    await w(20);
  }
  await w(150); await clear();
  return true;
}

async function playPhrase(h, id, onTick) {
  const { ev, w, S, goto, press, clear, key } = h;
  const first = await ev(() => MARKING.world.bout?.c0);
  for (let i = 0; i < 4000; i++) {
    const s = await S(), B = s.bout;
    if (!B || B.id !== id || B.over) break;
    if (onTick) await onTick(s, B);
    if (B.state === 'place') { await clear(); await goto(B.place); await w(300); continue; }
    if (B.state === 'ready') {
      await w(450);
      if (onTick) await onTick(await S(), (await S()).bout, 'ready-before-press');
      const [d, k] = DO[first];
      await press(K[k], true);
      if (d === 'tap') { await w(60); await press(K[k], false); }
      await w(80);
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
    await w(20);
  }
  await clear();
}

async function runStillsMain(b) {
  const h = await openPage(b, '?chapter=2');
  const { w, ev, key, press, clear, goto, S, shot } = h;
  const P = [/Open it/, /Restore/];
  const tops = ['Herring once more', 'From the top'];
  const took = {};
  let last = '', dance = '';
  const t0 = Date.now();

  while (Date.now() - t0 < 540000) {
    if (await playRise(h, true)) continue;
    const s = await S();
    if (s.over) break;
    if (s.hold) { await w(100); continue; }
    if (s.go != null) { await w(80); continue; }
    if (s.fin) {
      if (dance !== s.fin) {
        dance = s.fin;
        console.log('dance', s.fin);
      }
      if (s.fin === 'herring-warped') {
        if (!took.mirror1 && s.ft > 0.35) { took.mirror1 = 1; await shot('05-studio-mirror-rise-stand1'); }
        if (!took.mirror2 && s.ft > 0.85) { took.mirror2 = 1; await shot('06-studio-mirror-rise-stand2'); }
        if (!took.warped10 && s.fc > 10.2) { took.warped10 = 1; await shot('07-studio-warped-c10'); }
      }
      if (s.fin === 'herring-alone' && !took.alone && s.ft > 1.8) { took.alone = 1; await shot('11-store-glass-watching'); }
      if (s.fin === 'herring-restored' && !took.restored && s.fc > 9.8) { took.restored = 1; await shot('26-stage-restored-c10'); }
      await w(100); continue;
    }
    dance = '';
    if (s.bout) {
      const B = s.bout;
      if (last !== B.id) { last = B.id; console.log('round', B.id); }
      if (B.over || B.auto) { await w(180); continue; }
      if (B.k === 'phrase' || B.k === 'again') {
        const elbowTargets = [11.0, 11.5, 12.0, 12.5, 13.0, 13.5, 13.85];
        let eIdx = 0;
        let crossShot = false, farReady = false, farC10 = false, acEnd = false;
        await playPhrase(h, B.id, async (st, bState, tag) => {
          if (B.id === 'herring-across' && bState.state === 'run' && bState.c >= 5.7 && !acEnd) {
            acEnd = true; await shot('08-studio-across-end-phone');
          }
          if (B.id === 'herring-far-side') {
            if (bState.state === 'place' && !crossShot) {
              // Walk close to place.x so she takes steps in z toward cross
              await goto(bState.place);
              await w(250);
              if (!crossShot) { crossShot = true; await shot('13-square-cross-steps'); }
            }
            if (tag === 'ready-before-press' && !farReady) { farReady = true; await shot('14-square-farside-ready'); }
            if (bState.state === 'run' && bState.c >= 10.05 && !farC10) { farC10 = true; await shot('15-square-farside-c10-kick'); }
          }
          if (B.id === 'herring' && bState.state === 'place' && !took.wholeCross) {
            await goto(bState.place);
            await w(220);
            took.wholeCross = 1; await shot('16-square-whole-cross-steps');
          }
          if (B.id === 'herring-elbow' && bState.state === 'run' && eIdx < elbowTargets.length && bState.c >= elbowTargets[eIdx]) {
            const ct = elbowTargets[eIdx++];
            await shot(`22-oskar-hand-c${ct.toFixed(1).replace('.', '_')}`);
          }
        });
      } else if (B.k === 'flock') {
        const over = B.id === 'herring-over';
        for (let i = 0; i < 4000; i++) {
          const st = await S(), fb = st.bout;
          if (!fb || fb.id !== B.id || fb.over) break;
          if (fb.stopped) await clear();
          else await press(over ? 'ArrowRight' : 'ArrowLeft', true);
          if (over && i === 20) await key('ArrowUp');
          await w(120);
        }
        await clear();
      } else if (B.k === 'top') {
        let k = null, shotTop = false;
        for (;;) {
          const ts = await ev(() => {
            const ww = MARKING.world, bb = ww.bout;
            if (bb?.id !== 'from-the-top' || bb.over) return null;
            return { state: bb.state, x: bb.place.x, g: bb.g, hang: bb.hang && { what: bb.hang.what, key: bb.hang.key }, asks: bb.asks.map(({ do: d, key, at, to }) => ({ d, key, at, to })), hit: bb.asks.map(a => !!a.hit), grip: bb.grip && { key: bb.grip.key, to: bb.grip.to, swap: bb.grip.W.swap } };
          });
          if (!ts) break;
          if (ts.state === 'place') { await goto(ts.x); await w(300); continue; }
          if (ts.state === 'ready') { await w(500); await key('Space'); await w(60); continue; }
          if (!shotTop && ts.g >= 37) { shotTop = true; await shot('25-stage-top-porters-walk'); }
          const g = ts.g;
          const G = ts.asks.find(a => a.d === 'press' && g >= a.at - .06 && g < a.to - .15);
          const H = ts.grip && g < ts.grip.to - (ts.grip.swap ? .03 : .15) ? ts.grip : null;
          const Tidx = ts.asks.findIndex((a, i) => a.d === 'tap' && !ts.hit[i] && g >= a.at - .08 && g < a.at + .9);
          const want = /long|bow/.test(ts.hang?.what) ? null : (H || G)?.key || (Tidx < 0 && /early|late/.test(ts.hang?.what) ? ts.hang.key : null);
          if (Tidx >= 0) await key(K[ts.asks[Tidx].key], 40);
          if (k !== want) { if (k) await press(K[k], false); if (want) await press(K[want], true); k = want; }
          await w(12);
        }
        await clear();
      } else {
        // herring-places (lead)
        if (!took.placesWalk) {
          took.placesWalk = 1;
          await goto(B.want);
          await w(200);
          await shot('20-stage-places-porter-mark');
          await key('Space');
          await w(500);
        } else {
          await goto(B.want); await w(350); await key('Space'); await w(500);
        }
      }
      continue;
    }
    if (s.line && !s.held) {
      if (s.line !== last) {
        last = s.line;
        if (/Sit down next to me/i.test(s.line) && !took.casFloorWalk) {
          took.casFloorWalk = 1;
          await w(900); await shot('00-studio-casimir-to-floor');
        }
        if (/telephone is ringing/i.test(s.line) && s.set === 'vold-studio' && !took.arguePhone) {
          took.arguePhone = 1; await w(900); await shot('12-studio-argue-phone-ring');
        }
        if (/Casimir walks to the bench/i.test(s.line) && !took.benchCasWalk) {
          took.benchCasWalk = 1; await w(1600); await shot('17-square-bench-casimir-walk');
        }
        if (/He's out of breath/i.test(s.line) && !took.benchSeated) {
          took.benchSeated = 1; await w(1600); await shot('19-square-bench-both-seated');
        }
        if (/hand takes your elbow/i.test(s.line) && !took.elbowGrip) {
          took.elbowGrip = 1; await w(700); await shot('21-stage-elbow-taken');
        }
        if (s.tags?.act || s.tags?.scene || s.tags?.object || s.tags?.hold || s.tags?.move) await w(1200);
      }
      await key('Space', 40); await w(110); continue;
    }
    if (s.ch.some(c => /^That will do/.test(c.t))) {
      const go = tops.shift() || 'That will do';
      const i = s.ch.findIndex(c => c.t.startsWith(go));
      await w(500); await key(String(i + 1)); await w(800); continue;
    }
    if (s.ch.length) {
      const c = P.map(r => s.ch.find(x => r.test(x.t))).find(Boolean) || s.ch[0];
      const i = s.ch.indexOf(c);
      if (/Sit down next to him/i.test(c.t) && s.set === 'vold-studio' && !took.studioSitChoice) {
        took.studioSitChoice = 1; await w(1800); await shot('01-studio-sit-choice');
      }
      if (/Watch him through the glass/i.test(c.t) && !took.storeGlassChoice) {
        took.storeGlassChoice = 1; await w(600); await shot('10-store-glass-choice');
      }
      if (/Sit down next to him/i.test(c.t) && s.set === 'tram-terminus' && !took.benchChoice) {
        took.benchChoice = 1; await w(2200); await shot('18-square-bench-choice');
      }
      last = c.t;
      await w(500);
      if (c.sx != null) {
        await goto(c.sx); await w(450);
        if (c.dec) { await key('Space'); await w(2300); await key('Space', 2700); }
        else if (c.do === 'hold') { await key('Space', 950); await w(300); }
        else await key('Space');
      } else {
        await key(String(i + 1));
      }
      await w(800); continue;
    }
    await w(180);
  }
  const fps = await ev(() => Object.fromEntries(Object.entries(window.__ft).map(([k, r]) => [k, [Math.round(1000 * r.n / r.ms), r.late, Math.round(r.worst), Math.round(r.ms / 1000)]])));
  console.log('stills-main done', 'FPS:', JSON.stringify(fps), 'errs:', h.errs);
  fs.writeFileSync(path.join(outDir, 'stills-main.json'), JSON.stringify({ fps, errs: h.errs }, null, 2));
  await h.p.close();
}

async function runStillsEndings(b) {
  const summary = {};
  for (const choice of ['Leave', 'Remake']) {
    const h = await openPage(b, '?from=herring-decision');
    const { w, ev, key, goto, S, shot } = h;
    // Also measure first-frame joint steps for herring-left, herring-remade, herring-last!
    await ev(() => {
      const W = MARKING.world;
      const ALL = ['pelvis', 'head', 'lShoulder', 'rShoulder', 'lElbow', 'rElbow', 'lWrist', 'rWrist', 'lHand', 'rHand', 'lKnee', 'rKnee', 'lAnkle', 'rAnkle', 'lHeel', 'rHeel', 'lToe', 'rToe'];
      const snap = b => { const I = W.m.i, o = {}; for (const j of ALL) { const k = I[j] * 3; o[j] = [b.pose[k] / 1000, b.pose[k + 1] / 1000, b.pose[k + 2] / 1000]; } return o; };
      window.__endStarts = [];
      let prev = {}, prevWatch = null, prevOn = false, trackers = [];
      const up = W.update.bind(W);
      W.update = dt => {
        const cb = W.cuts || 0;
        up(dt);
        const cut = (W.cuts || 0) !== cb;
        const bodies = { Berit: W.b };
        for (const n in W.people || {}) if (!W.people[n].gone) bodies[n] = W.people[n].b;
        const cur = {}; for (const n in bodies) cur[n] = snap(bodies[n]);
        if (W.watch !== prevWatch) {
          if (W.watch) { const tr = { label: `watch:${W.watch.id}:start`, framesLeft: 12, maxJointM: 0, maxJointName: null, maxJointWho: null, maxPelvisM: 0 }; trackers.push(tr); window.__endStarts.push(tr); }
          prevWatch = W.watch; prevOn = !!W.watch?.on;
        } else if (W.watch && W.watch.on && !prevOn) {
          prevOn = true;
          const tr = { label: `watch:${W.watch.id}:on`, framesLeft: 12, maxJointM: 0, maxJointName: null, maxJointWho: null, maxPelvisM: 0 }; trackers.push(tr); window.__endStarts.push(tr);
        }
        if (!cut && dt > 1e-4) {
          for (const n in cur) {
            if (!prev[n]) continue;
            const p0 = prev[n], p1 = cur[n];
            const pm = Math.hypot(p1.pelvis[0] - p0.pelvis[0], p1.pelvis[1] - p0.pelvis[1], p1.pelvis[2] - p0.pelvis[2]);
            let bm = 0, bj = null;
            for (const j of ALL) { const dm = Math.hypot(p1[j][0] - p0[j][0], p1[j][1] - p0[j][1], p1[j][2] - p0[j][2]); if (dm > bm) { bm = dm; bj = j; } }
            for (const tr of trackers) {
              if (tr.framesLeft <= 0) continue;
              if (bm > tr.maxJointM) { tr.maxJointM = +bm.toFixed(4); tr.maxJointName = bj; tr.maxJointWho = n; }
              if (pm > tr.maxPelvisM) tr.maxPelvisM = +pm.toFixed(4);
            }
          }
          for (const tr of trackers) if (tr.framesLeft > 0) tr.framesLeft--;
        }
        prev = cur;
      };
    });
    const P = [new RegExp(choice)];
    const took = {};
    let last = '';
    const t0 = Date.now();
    while (Date.now() - t0 < 180000) {
      const s = await S();
      if (s.over) break;
      if (s.hold) { await w(100); continue; }
      if (s.fin) {
        if (s.fin === 'herring-left' && !took.left1 && s.ft > 3.5) { took.left1 = 1; await shot('27-stage-leave-lights-row'); }
        if (s.fin === 'herring-left' && !took.left2 && s.ft > 8.5) { took.left2 = 1; await shot('28-stage-leave-lights-mid'); }
        if (s.fin === 'herring-remade' && !took.rem1 && s.fc > 5.0) { took.rem1 = 1; await shot('29-stage-remake-c5'); }
        if (s.fin === 'herring-remade' && !took.rem2 && s.fc > 12.8) { took.rem2 = 1; await shot('30-stage-remake-c13-hold'); }
        if (s.fin === 'herring-last' && !took.last && s.ft > 0.6) { took.last = 1; await shot(`31-stage-last-${choice.toLowerCase()}`); }
        await w(150); continue;
      }
      if (s.line && !s.held) {
        if (s.line !== last) { last = s.line; if (s.tags?.act || s.tags?.move) await w(1000); }
        await key('Space', 40); await w(100); continue;
      }
      if (s.ch.length) {
        const c = P.map(r => s.ch.find(x => r.test(x.t))).find(Boolean) || s.ch[0];
        const i = s.ch.indexOf(c);
        last = c.t;
        await w(500);
        if (c.sx != null) {
          await goto(c.sx); await w(450);
          if (c.dec) { await key('Space'); await w(2300); await key('Space', 2700); }
          else if (c.do === 'hold') { await key('Space', 950); await w(300); }
          else await key('Space');
        } else await key(String(i + 1));
        await w(800); continue;
      }
      await w(180);
    }
    const res = await ev(() => ({
      starts: window.__endStarts,
      portersZ: Object.fromEntries(['Wen', 'Mags', 'Oskar', 'Porter1', 'Porter2', 'Porter3', 'Porter4', 'Porter5'].map(n => [n, MARKING.world.people?.[n] ? [+MARKING.world.people[n].b.x.toFixed(2), +MARKING.world.people[n].b.z.toFixed(2), !!MARKING.world.people[n].gone] : null])),
      fps: Object.fromEntries(Object.entries(window.__ft).map(([k, r]) => [k, [Math.round(1000 * r.n / r.ms), r.late, Math.round(r.worst), Math.round(r.ms / 1000)]])),
    }));
    summary[choice] = { ...res, errs: h.errs };
    console.log(choice, 'done', JSON.stringify(res.starts));
    await h.p.close();
  }
  fs.writeFileSync(path.join(outDir, 'stills-endings.json'), JSON.stringify(summary, null, 2));
}

async function runProbeMSkip(b) {
  const out = {};

  // Helper: attach jump/vanish monitor during M-skip
  const attachSkipMonitor = async (p) => {
    await p.evaluate(() => {
      const W = MARKING.world;
      const ALL = ['pelvis', 'head', 'lWrist', 'rWrist', 'lHand', 'rHand', 'lAnkle', 'rAnkle', 'lToe', 'rToe'];
      const snap = b => { const I = W.m.i, o = {}; for (const j of ALL) { const k = I[j] * 3; o[j] = [b.pose[k] / 1000, b.pose[k + 1] / 1000, b.pose[k + 2] / 1000]; } return o; };
      window.__skipMon = { active: false, jumps: [], vanished: [], maxJointM: 0, maxJointInfo: null, maxPelvisM: 0, walksStarted: [], endPos: {} };
      let prev = {}, prevGone = {};
      const up = W.update.bind(W);
      W.update = dt => {
        up(dt);
        const SM = window.__skipMon;
        if (!SM.active) return;
        const bodies = { Berit: W.b };
        for (const n in W.people || {}) {
          const P = W.people[n];
          if (P.gone && !prevGone[n]) SM.vanished.push({ t: +W.t.toFixed(2), who: n });
          prevGone[n] = !!P.gone;
          if (!P.gone) bodies[n] = P.b;
          if (W.walks?.[n] && !SM.walksStarted.includes(n)) SM.walksStarted.push(n);
        }
        const cur = {};
        for (const n in bodies) cur[n] = snap(bodies[n]);
        if (dt > 1e-4) {
          for (const n in cur) {
            if (!prev[n]) continue;
            const p0 = prev[n], p1 = cur[n];
            const pm = Math.hypot(p1.pelvis[0] - p0.pelvis[0], p1.pelvis[1] - p0.pelvis[1], p1.pelvis[2] - p0.pelvis[2]);
            if (pm > SM.maxPelvisM) SM.maxPelvisM = +pm.toFixed(4);
            for (const j of ALL) {
              const dm = Math.hypot(p1[j][0] - p0[j][0], p1[j][1] - p0[j][1], p1[j][2] - p0[j][2]);
              if (dm > SM.maxJointM) { SM.maxJointM = +dm.toFixed(4); SM.maxJointInfo = { t: +W.t.toFixed(2), who: n, joint: j, m: +dm.toFixed(4), spd: +(dm / dt).toFixed(1) }; }
              if (dm > 0.25 && dm / dt > 14 && SM.jumps.length < 30) SM.jumps.push({ t: +W.t.toFixed(2), who: n, joint: j, m: +dm.toFixed(3), pelM: +pm.toFixed(3), spd: +(dm / dt).toFixed(1) });
            }
          }
        }
        prev = cur;
      };
    });
  };

  // 1) Skip herring-warped in studio (?chapter=2)
  {
    const h = await openPage(b, '?chapter=2');
    await attachSkipMonitor(h.p);
    let last = '';
    const t0 = Date.now();
    while (Date.now() - t0 < 120000) {
      if (await playRise(h, false)) continue;
      const s = await h.S();
      if (s.hold) { await h.w(100); continue; }
      if (s.fin === 'herring-warped' && s.fc > 9.3) {
        await h.shot('mskip-warped-before');
        await h.ev(() => { window.__skipMon.active = true; });
        await h.key('m', 50);
        await h.w(450);
        await h.shot('mskip-warped-walking');
        await h.w(2000);
        await h.shot('mskip-warped-arrived');
        break;
      }
      if (s.fin) { await h.w(100); continue; }
      if (s.line && !s.held) { if (s.line !== last) { last = s.line; if (s.tags?.act) await h.w(1000); } await h.key('Space', 40); await h.w(100); continue; }
      if (s.ch.length) { const c = s.ch[0]; last = c.t; await h.w(450); if (c.sx != null) { await h.goto(c.sx); await h.w(400); await h.key('Space'); } else await h.key('1'); await h.w(700); continue; }
      await h.w(150);
    }
    out.warped = await h.ev(() => ({ ...window.__skipMon, casPos: [+MARKING.world.people.Casimir.b.x.toFixed(2), +MARKING.world.people.Casimir.b.z.toFixed(2)], watchDone: !!MARKING.world.watch?.done, skipped: MARKING.world.watch?.skipped || 0, there: !!MARKING.world.watch?.there }));
    out.warped.errs = h.errs;
    console.log('M-skip warped:', JSON.stringify(out.warped));
    await h.p.close();
  }

  // 2) Skip herring-restored on stage (?from=herring-decision Restore)
  {
    const h = await openPage(b, '?from=herring-decision');
    await attachSkipMonitor(h.p);
    const P = [/Restore/];
    let last = '';
    const t0 = Date.now();
    while (Date.now() - t0 < 120000) {
      const s = await h.S();
      if (s.hold) { await h.w(100); continue; }
      if (s.fin === 'herring-restored' && s.fc > 4.5) {
        await h.shot('mskip-restored-before');
        await h.ev(() => { window.__skipMon.active = true; });
        await h.key('m', 50);
        await h.w(550);
        await h.shot('mskip-restored-walking1');
        await h.w(900);
        await h.shot('mskip-restored-walking2');
        await h.w(3000);
        await h.shot('mskip-restored-arrived');
        break;
      }
      if (s.fin) { await h.w(100); continue; }
      if (s.line && !s.held) { if (s.line !== last) { last = s.line; if (s.tags?.act) await h.w(900); } await h.key('Space', 40); await h.w(100); continue; }
      if (s.ch.length) {
        const c = P.map(r => s.ch.find(x => r.test(x.t))).find(Boolean) || s.ch[0];
        last = c.t; await h.w(450);
        if (c.sx != null) { await h.goto(c.sx); await h.w(400); if (c.dec) { await h.key('Space'); await h.w(2300); await h.key('Space', 2700); } else await h.key('Space'); }
        else await h.key(String(s.ch.indexOf(c) + 1));
        await h.w(700); continue;
      }
      await h.w(150);
    }
    out.restored = await h.ev(() => ({
      ...window.__skipMon,
      watchDone: !!MARKING.world.watch?.done,
      skipped: MARKING.world.watch?.skipped || 0,
      there: !!MARKING.world.watch?.there,
      stillWalking: Object.keys(MARKING.world.walks || {}),
    }));
    out.restored.errs = h.errs;
    console.log('M-skip restored:', JSON.stringify(out.restored));
    await h.p.close();
  }

  fs.writeFileSync(path.join(outDir, 'probe-mskip.json'), JSON.stringify(out, null, 2));
}

async function runProbeLeftBehind(b) {
  const h = await openPage(b, '?from=square');
  const { w, ev, key, press, clear, S, shot } = h;
  const out = { over: null, back: null };

  // Monitor Berit x/z movement when NO keys are pressed!
  await ev(() => {
    const W = MARKING.world;
    const M = window.__leftMon = { active: false, phase: null, keyDownCount: 0, samples: [], maxMoveNoKey: 0, totalMoveNoKey: 0, startX: null, startZ: null };
    const KEYS = {};
    addEventListener('keydown', e => { KEYS[e.key] = 1; }, true);
    addEventListener('keyup', e => { delete KEYS[e.key]; }, true);
    let px = null, pz = null;
    const up = W.update.bind(W);
    W.update = dt => {
      up(dt);
      if (!M.active) { px = W.b.x; pz = W.b.z; return; }
      const kCount = Object.keys(KEYS).length;
      const dx = W.b.x - px, dz = W.b.z - pz, d = Math.hypot(dx, dz);
      if (kCount === 0) {
        M.totalMoveNoKey += d;
        if (d > M.maxMoveNoKey) M.maxMoveNoKey = d;
      }
      if (M.samples.length < 60 && (M.samples.length === 0 || W.t - M.samples.at(-1).t > 0.3)) {
        const B = W.bout;
        const crowdXs = (W.crowd?.list || []).map(p => p.b.x);
        const cAvg = crowdXs.length ? crowdXs.reduce((a, c) => a + c, 0) / crowdXs.length : null;
        M.samples.push({
          t: +W.t.toFixed(2),
          phase: M.phase,
          bx: +W.b.x.toFixed(3),
          bz: +W.b.z.toFixed(3),
          vx: +(B?.vx || 0).toFixed(3),
          late: !!B?.late,
          over: B?.over || null,
          stopped: !!B?.stopped,
          kCount,
          crowdAvgX: cAvg != null ? +cAvg.toFixed(2) : null,
          verdict: document.getElementById('verdict')?.textContent || '',
        });
      }
      px = W.b.x; pz = W.b.z;
    };
  });

  let last = '';
  const t0 = Date.now();
  while (Date.now() - t0 < 200000) {
    const s = await S();
    if (s.hold) { await w(100); continue; }
    if (s.bout?.id === 'herring-over' && !out.over) {
      console.log('Testing left behind in herring-over (holding NO keys until late=1 + 4s)...');
      await ev(() => {
        const M = window.__leftMon;
        M.active = true; M.phase = 'over-no-key'; M.samples = []; M.maxMoveNoKey = 0; M.totalMoveNoKey = 0;
        M.startX = MARKING.world.b.x; M.startZ = MARKING.world.b.z;
      });
      // Wait up to 42s for B.late === true without pressing any key
      let becameLateAt = null;
      const waitT0 = Date.now();
      while (Date.now() - waitT0 < 45000) {
        const st = await S();
        if (!st.bout || st.bout.over) break;
        if (st.bout.late && becameLateAt == null) {
          becameLateAt = Date.now();
          console.log('  herring-over became late=1! Waiting 4.5s with ZERO keys held...');
          await shot('left-over-crowd-waits');
        }
        if (becameLateAt && Date.now() - becameLateAt > 4500) break;
        await w(150);
      }
      const noKeyRes = await ev(() => ({
        startX: +window.__leftMon.startX.toFixed(3),
        endX: +MARKING.world.b.x.toFixed(3),
        startZ: +window.__leftMon.startZ.toFixed(3),
        endZ: +MARKING.world.b.z.toFixed(3),
        totalMoveNoKey: +window.__leftMon.totalMoveNoKey.toFixed(4),
        maxMoveNoKey: +window.__leftMon.maxMoveNoKey.toFixed(4),
        verdict: document.getElementById('verdict')?.textContent || '',
        late: !!MARKING.world.bout?.late,
        over: MARKING.world.bout?.over || null,
        crowdAvgX: +((MARKING.world.crowd?.list || []).reduce((a, p) => a + p.b.x, 0) / Math.max(1, (MARKING.world.crowd?.list || []).length)).toFixed(2),
        samplesTail: window.__leftMon.samples.slice(-10),
      }));
      console.log('  herring-over no-key result:', JSON.stringify(noKeyRes));
      // Now hold ArrowRight to catch up!
      await ev(() => { window.__leftMon.phase = 'over-catchup'; });
      await press('ArrowRight', true);
      let caughtShot = false;
      const cu0 = Date.now();
      while (Date.now() - cu0 < 15000) {
        const st = await S();
        if (!caughtShot && st.x > 7.5) { caughtShot = true; await shot('left-over-catching-up'); }
        if (!st.bout || st.bout.over) break;
        await w(100);
      }
      await press('ArrowRight', false);
      const afterCatch = await ev(() => ({ endX: +MARKING.world.b.x.toFixed(3), over: MARKING.world.bout?.over || 'finished' }));
      await ev(() => { window.__leftMon.active = false; });
      out.over = { noKeyRes, afterCatch };
      continue;
    }

    if (s.bout?.id === 'herring-back' && !out.back) {
      console.log('Testing left behind in herring-back (holding NO keys until late=1 + 4s)...');
      await ev(() => {
        const M = window.__leftMon;
        M.active = true; M.phase = 'back-no-key'; M.samples = []; M.maxMoveNoKey = 0; M.totalMoveNoKey = 0;
        M.startX = MARKING.world.b.x; M.startZ = MARKING.world.b.z;
      });
      let becameLateAt = null;
      const waitT0 = Date.now();
      while (Date.now() - waitT0 < 45000) {
        const st = await S();
        if (!st.bout || st.bout.over) break;
        if (st.bout.late && becameLateAt == null) {
          becameLateAt = Date.now();
          console.log('  herring-back became late=1! Waiting 4.5s with ZERO keys held...');
          await shot('left-back-crowd-waits');
        }
        if (becameLateAt && Date.now() - becameLateAt > 4500) break;
        await w(150);
      }
      const noKeyRes = await ev(() => ({
        startX: +window.__leftMon.startX.toFixed(3),
        endX: +MARKING.world.b.x.toFixed(3),
        startZ: +window.__leftMon.startZ.toFixed(3),
        endZ: +MARKING.world.b.z.toFixed(3),
        totalMoveNoKey: +window.__leftMon.totalMoveNoKey.toFixed(4),
        maxMoveNoKey: +window.__leftMon.maxMoveNoKey.toFixed(4),
        verdict: document.getElementById('verdict')?.textContent || '',
        late: !!MARKING.world.bout?.late,
        over: MARKING.world.bout?.over || null,
        crowdAvgX: +((MARKING.world.crowd?.list || []).reduce((a, p) => a + p.b.x, 0) / Math.max(1, (MARKING.world.crowd?.list || []).length)).toFixed(2),
        samplesTail: window.__leftMon.samples.slice(-10),
      }));
      console.log('  herring-back no-key result:', JSON.stringify(noKeyRes));
      // Now hold ArrowLeft to catch up!
      await ev(() => { window.__leftMon.phase = 'back-catchup'; });
      await press('ArrowLeft', true);
      let caughtShot = false;
      const cu0 = Date.now();
      while (Date.now() - cu0 < 15000) {
        const st = await S();
        if (!caughtShot && st.x < 7.5) { caughtShot = true; await shot('left-back-catching-up'); }
        if (!st.bout || st.bout.over) break;
        await w(100);
      }
      await press('ArrowLeft', false);
      const afterCatch = await ev(() => ({ endX: +MARKING.world.b.x.toFixed(3), over: MARKING.world.bout?.over || 'finished' }));
      await ev(() => { window.__leftMon.active = false; });
      out.back = { noKeyRes, afterCatch };
      break;
    }

    if (s.bout) { await w(150); continue; }
    if (s.line && !s.held) { if (s.line !== last) { last = s.line; if (s.tags?.act || s.tags?.scene) await w(800); } await key('Space', 40); await w(100); continue; }
    if (s.ch.length) { await key('1'); await w(600); continue; }
    await w(150);
  }
  out.errs = h.errs;
  fs.writeFileSync(path.join(outDir, 'probe-left-behind.json'), JSON.stringify(out, null, 2));
  console.log('probe-left done');
  await h.p.close();
}

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const b = process.env.BROWSER_WS
    ? await chromium.connect(process.env.BROWSER_WS)
    : await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  try {
    if (mode === 'stills-main') await runStillsMain(b);
    else if (mode === 'stills-end') await runStillsEndings(b);
    else if (mode === 'probe-mskip') await runProbeMSkip(b);
    else if (mode === 'probe-left') await runProbeLeftBehind(b);
    else console.log('unknown mode:', mode);
  } finally {
    await b.close();
  }
})();
