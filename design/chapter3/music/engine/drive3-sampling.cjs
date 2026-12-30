// Chapter three played by keyboard from any place to its end, reading the page, walking with the arrows, and answering every round by key (including two keys at once).
//   node drive3.cjs [query] [picture prefix or -] [which answers: comma list of regexes] [most seconds]
//   node drive3.cjs '?figure=plain&chapter=3' - 'door,Hold her wrist,Give it,Restore' 600
//   LATE=1    delays phrase keys and releases mid-hold once per phrase round to verify wait-never-restart
//   WRONG=1   presses wrong keys during phrase/post rounds to verify warning + wait without restarting
//   FPS=1     times every frame and prints, by place and round: frames a second, frames over 20 ms, longest frame, seconds
//   MARK=1    skips every round and watched dance with M
//   PRESS=1   plays with "press once to begin, once to end" switched on
const L = require('../../../../play/tools/lib.cjs');
const [, , q = '?figure=plain&chapter=3', pre = '-', prefs = '', most = '700'] = process.argv;
const P = prefs.split(',').filter(Boolean).map(x => new RegExp(x));
const { LATE, WRONG, MARK, PRESS } = process.env;

(async () => {
  const h = await L(q);
  // FPS=1: time every frame, by place and round, and print frames a second, frames over 20 ms, the longest frame in ms and the seconds measured. Use it with '-' for the pictures: a screenshot stalls the page.
  if (process.env.FPS) await h.ev(() => { const F = window.__ft = {}; let t = performance.now(); const f = n => { const d = n - t; t = n; const W = MARKING.world, B = W.bout, k = W.set.id + (B ? ':' + B.id : ''); const r = F[k] ||= { n: 0, late: 0, worst: 0, ms: 0 }; r.n++; r.ms += d; if (d > 20) r.late++; if (d > r.worst) r.worst = d; requestAnimationFrame(f); }; requestAnimationFrame(f); });
  const { p, w, ev, key } = h;
  const t0 = Date.now();
  const T = () => ((Date.now() - t0) / 1000).toFixed(0) + 's';
  let n = 0, last = '', dance = '', idle = 0, asked = {};
  const down = {};
  const press = async (k, on) => {
    if (!!down[k] === on) return;
    down[k] = on;
    await p.keyboard[on ? 'down' : 'up'](k);
  };
  const clear = async () => { for (const k in down) await press(k, false); };
  const shot = async s => {
    if (pre !== '-') await p.screenshot({ path: `${pre}${String(n++).padStart(2, '0')}-${s}.jpg`, type: 'jpeg', quality: 84 });
  };

  if (await ev(() => !!document.getElementById('open'))) {
    await w(400);
    await shot('title');
    await key('Space');
    await w(300);
  }
  if (PRESS) await ev(() => { MARKING.tune.pressMode = true; });

  // Install stray-walk watch and frame tracker on the page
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
      if (k || held || W.hold || W.finale || W.watch3 || W.set.id !== set || phrase || B?.auto || (MARKING.tune.pressMode && B?.owns?.()) || d < 1e-4) {
        set = W.set.id; run = 0; return;
      }
      run += d;
      if (run > .85 && !W.strays.some(s => Math.abs(s.t - W.t) < 2)) {
        W.strays.push({ t: +W.t.toFixed(1), set, x: +x.toFixed(2), bout: B?.id });
      }
    };
  });
  await ev(() => { window.__S = []; window.__M = []; let last = ''; { const sc0 = MARKING.world.sound.score, snd = sc0.sound.bind(sc0); sc0.sound = (k, o) => { if (k === 'ship-horn' || k === 'hum') window.__M.push([+(performance.now() / 1000).toFixed(2), k, snd(k, o)]); else return snd(k, o); }; } setInterval(() => { const w = MARKING.world, W = w.watch3 || w.watch, B = w.bout, sc = w.sound.score, c = (() => { try { return sc && sc.clock(); } catch (e) { return { err: String(e) }; } })(), n = w.sound.now().id; const k = [n, B && B.id, W && W.id].join('|'); if (B || W || k !== last) window.__S.push({ t: +(performance.now() / 1000).toFixed(2), cue: n, bout: B && B.id, bc: B && B.c != null ? +(+B.c).toFixed(2) : null, clk: B && B.clock != null ? +(+B.clock).toFixed(3) : null, pace: B && B.pace, state: B && B.state, watch: W && W.id, wc: W && W.c != null ? +(+W.c).toFixed(2) : null, wt: W && W.t != null ? +(+W.t).toFixed(2) : null, pulse: c && c.pulse != null ? +(c.pulse + c.phase).toFixed(1) : null, pd: c && c.period ? +c.period.toFixed(4) : null, since: c && c.sinceCue != null ? +(c.sinceCue + c.phase).toFixed(1) : null, off: B && B.off, started: c && c.started, err: c && c.err }); last = k; }, 250); });

  const S = () => ev(() => {
    const M = MARKING, w = M.world, B = w.bout, l = M.line;
    return {
      hold: !!w.hold,
      set: w.set.id,
      x: w.b.x,
      nx: w.people?.Noor?.b.x ?? null,
      line: l && l.text,
      held: l && l.held,
      tags: l && l.tags,
      gateTo: M.gate?.to ?? null,
      ch: M.choices.map(c => ({
        t: c.text, at: c.at, do: c.do, dec: !!c.decision, l: c.learned,
        sx: c.at && w.spot(c.at) ? w.apart().find(o => o[0] === c.at)?.[1] : undefined,
      })),
      bout: B && {
        id: B.id, k: B.data.kind, state: B.state, over: B.over, auto: !!B.auto,
        place: B.startAt?.x ?? B.ps?.x ?? null,
        c: B.c, c0: B.c0, c1: B.c1,
        next: B.next?.(),
        hang: B.hang && (typeof B.hang === 'object' ? { n: B.hang.n, what: B.hang.what, key: B.hang.key, t: B.hang.t } : true),
        wind: B.wind ?? 0,
        L: B.L ?? null,
        stopStage: !!B.stopStage,
        slipped: !!B.slipped,
        closed: !!B.closed,
        gripped: !!B.gripped,
        virtual: B.virtual ? { ...B.virtual } : null,
        onRope: B.on || null,
        onSpace: !!B.onSpace,
        wrongs: B.wrongs ?? 0,
        verdict: document.getElementById('verdict')?.textContent || '',
      },
      fin: w.finale && w.finale.id,
      ft: w.finale?.t ?? 0,
      over: M.over,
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
    1: { do: 'tap', key: 'up' },
    2: { do: 'tap', key: 'space' },
    3: { do: 'tap', key: 'right' },
    4: { do: 'press', key: 'left' },
    5: { do: 'on', key: 'left' },
    6: { do: 'on', key: 'left' },
    7: { do: 'press', key: 'space' },
    8: { do: 'free', key: 'space' },
    9: { do: 'nothing' },
    10: { do: 'nothing' },
    11: { do: 'nothing' },
    12: { do: 'nothing' },
    13: { do: 'press', key: 'right' },
    14: { do: 'on', key: 'right' },
    15: { do: 'press', key: 'down' },
    16: { do: 'on', key: 'down', tap: 'space' },
    17: { do: 'on', key: 'down', tap: 'right' },
    18: { do: 'tap', key: 'up', free: 'down' },
    19: { do: 'press', key: 'right' },
    20: { do: 'press', key: 'down' },
    21: { do: 'on', key: 'down', tap: 'space' },
    22: { do: 'on', key: 'down', tap: 'right' },
    23: { do: 'on', key: 'down' },
    24: { do: 'tap', key: 'up', free: 'down' },
  };

  // Play a chapter-3 phrase round (including wind-in and two keys at once!)
  const playPhrase = async id => {
    let shown = -9, slipped = false, wrongDone = false, windShot = false, chordShot = false, hangShot = false;
    const late = LATE ? .75 : 0;
    for (let i = 0; i < 6000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.auto) { await w(100); continue; }
      if (B.state === 'place') {
        await clear();
        await goto(B.place);
        await w(350);
        continue;
      }
      if (B.state === 'wind') {
        if (PRESS) {
          if (B.wind < 1 && !B.virtual?.left) { await key('ArrowLeft', 50); await w(120); }
        } else if (B.wind < 1) {
          await press('ArrowLeft', true);
          if (!windShot && B.wind > .45) { windShot = true; await shot(id + '-wind'); }
        } else {
          await press('ArrowLeft', false);
        }
        await w(40);
        continue;
      }
      if (B.state === 'ready') {
        await clear();
        await w(350);
        await shot(id + '-ready');
        const e = DO[B.c0];
        if (PRESS || e.do === 'tap') { await key(K[e.key], 55); await w(120); }
        else { await press(K[e.key], true); await w(80); }
        continue;
      }
      if (B.state === 'run') {
        const n = B.next, e = DO[n];
        // Release old hold if the next count uses a different primary key (and isn't keeping it)
        if (e && B.c >= n - .25) {
          for (const prevK of ['ArrowLeft', 'ArrowRight', 'ArrowDown', 'Space']) {
            if (!down[prevK]) continue;
            if (e.key && K[e.key] === prevK && (e.do === 'press' || e.do === 'on')) continue;
            if (e.do === 'free' && K[e.key] === prevK) continue;
            await press(prevK, false);
          }
        }
        // Keep screenshots of key moments (including two-key chords and floor falls!)
        if (B.c > shown + 2.4 || shown < 0) {
          shown = B.c;
          await shot(`${id}-c${Math.max(B.c0, Math.round(B.c))}`);
        }
        if (!chordShot && (n === 16 || n === 21) && B.c >= n - .15) {
          chordShot = true;
          await shot(`${id}-two-keys-c${n}`);
        }

        // WRONG=1: deliberately press a wrong key once per round and verify it warns without restarting
        if (WRONG && !wrongDone && !B.hang && e && B.c >= n - .1) {
          if (n === 1 || n === 16 || n === 21) {
            wrongDone = true;
            const badKey = n === 1 ? 'Space' : 'ArrowLeft';
            await key(badKey, 50);
            await w(180);
            await shot(`${id}-wrong-c${n}`);
            console.log(T(), 'wrong-key probe', id, 'c=' + n, 'verdict:', (await S()).bout?.verdict);
          }
        }

        // LATE=1: let go mid-hold once on count 5, 16, or 21 to verify hang & resume
        if (LATE && !slipped && !B.hang && (n === 5 || n === 16 || n === 21) && B.c >= n - .3) {
          slipped = true;
          await clear();
          await w(250);
        }

        if (B.hang && e) {
          if (!hangShot) {
            hangShot = true;
            await w(220);
            await shot(`${id}-hang-c${B.hang.n}-${B.hang.what}`);
            console.log(T(), 'hang probe', id, 'c=' + B.hang.n, B.hang.what, 'verdict:', (await S()).bout?.verdict);
          }
          if (B.hang.t > .45) {
            if (e.tap) {
              await press(K[e.key], true);
              await w(70);
              await key(K[e.tap], 55);
            } else if (B.hang.what === 'early') {
              await press(K[B.hang.key], true);
            } else if (e.do === 'nothing' || e.do === 'free') {
              await clear();
            } else if (e.do === 'tap') {
              if (e.free) await press(K[e.free], false);
              await key(K[e.key], 55);
            } else {
              await press(K[e.key], true);
            }
          }
        } else if (e && B.c >= n - .12 + late) {
          if (PRESS) {
            const V = B.virtual || {};
            if (e.tap) {
              if (!V[e.key]) { await key(K[e.key], 45); await w(50); }
              await key(K[e.tap], 55);
              await w(80);
            } else if (e.do === 'nothing') {
              for (const vk in V) if (V[vk]) { await key(K[vk], 45); await w(45); }
            } else if (e.do === 'free') {
              if (V[e.key]) { await key(K[e.key], 45); await w(80); }
            } else if (e.do === 'tap') {
              await key(K[e.key], 55);
              await w(80);
            } else if (!V[e.key]) {
              await key(K[e.key], 50);
              await w(80);
            }
          } else if (e.tap) {
            // TWO KEYS AT ONCE: keep e.key held while tapping e.tap!
            await press(K[e.key], true);
            await w(35);
            await key(K[e.tap], 55);
          } else if (e.do === 'nothing') {
            await clear();
          } else if (e.do === 'free') {
            await press(K[e.key], false);
          } else if (e.do === 'tap') {
            if (e.free) await press(K[e.free], false);
            await key(K[e.key], 55);
          } else {
            await press(K[e.key], true);
          }
        } else if (n > B.c1) {
          // Last hold of mooring-out (c=6) stays held until round completes
          if (!PRESS && B.c1 !== 6) await clear();
        }
      }
      await w(25);
    }
    await clear();
  };

  // Play mooring-rope by keyboard: track Noor to keep rope off ground, then hold Space to lean
  const playRope = async id => {
    let pics = 0, leanShot = false;
    for (let i = 0; i < 4000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.auto) { await w(100); continue; }
      const d = s.x - (s.nx ?? 6.5);
      const target = (s.nx ?? 6.5) + B.L * .94;
      if (PRESS) {
        const wantDir = B.stopStage ? (d < B.L * .90 ? 'right' : null) : (target - s.x > .18 ? 'right' : target - s.x < -.18 ? 'left' : null);
        if (B.onRope !== wantDir) {
          const toggle = wantDir || B.onRope;
          if (toggle) { await key(toggle === 'right' ? 'ArrowRight' : 'ArrowLeft', 45); await w(70); }
        }
        if (B.stopStage && d >= B.L * .90 && !B.onSpace) {
          await key('Space', 50);
          if (!leanShot) { leanShot = true; await w(850); await shot(id + '-lean'); }
        }
      } else if (B.stopStage) {
        await press('Shift', false);
        if (d < B.L * .90) {
          await press('Space', false);
          await press('ArrowLeft', false);
          await press('ArrowRight', true);
        } else {
          await press('ArrowLeft', false);
          await press('ArrowRight', false);
          await press('Space', true);
          if (!leanShot) { leanShot = true; await w(850); await shot(id + '-lean'); }
        }
      } else {
        const diff = target - s.x;
        await press('Shift', B.L < 3.5);
        if (diff > .16) { await press('ArrowLeft', false); await press('ArrowRight', true); }
        else if (diff < -.16) { await press('ArrowRight', false); await press('ArrowLeft', true); }
        else { await press('ArrowLeft', false); await press('ArrowRight', false); }
        if (i % 25 === 10 && pics < 2) { pics++; await shot(`${id}-${pics}`); }
      }
      await w(60);
    }
    await clear();
  };

  // Play mooring-post by keyboard: hold space on 7 through 8, watch Noor's wrist slip out
  const playPost = async id => {
    let readyShot = false, holdShot = false, slipShot = false, earlyTested = false, stepTested = false;
    for (let i = 0; i < 3000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.auto) { await w(100); continue; }
      if (B.state === 'place') { await clear(); await goto(B.place); await w(300); continue; }
      if (B.state === 'ready') {
        if (!readyShot) { readyShot = true; await w(350); await shot(id + '-ready'); }
        await key('Space', 60);
        await w(120);
        continue;
      }
      if (B.state === 'run') {
        if (PRESS) {
          if (B.c >= 6.5 && B.c <= 8.6) {
            if (!B.onSpace) { await key('Space', 50); await w(70); }
            if (!holdShot && B.gripped && !B.slipped) { holdShot = true; await shot(id + '-hold'); }
            if (!slipShot && B.slipped) { slipShot = true; await shot(id + '-slipped'); }
          } else if (B.c > 8.6 && B.onSpace) {
            await key('Space', 50);
            await w(70);
          }
        } else if (B.c >= 6.5 && B.c <= 8.6) {
          await press('Space', true);
          if (LATE && !earlyTested && B.gripped && B.c > 7.15 && B.c < 7.45) {
            earlyTested = true;
            await press('Space', false);
            await w(300);
            console.log(T(), 'post early release verdict:', (await S()).bout?.verdict);
            await press('Space', true);
          }
          if (!holdShot && B.gripped && !B.slipped) { holdShot = true; await shot(id + '-hold'); }
          if (!slipShot && B.slipped) { slipShot = true; await shot(id + '-slipped'); }
        } else if (B.c > 8.6) {
          await press('Space', false);
          if (WRONG && !stepTested && B.c > 9.5) {
            stepTested = true;
            await key('ArrowLeft', 60);
            await w(150);
          }
        }
      }
      await w(35);
    }
    await clear();
  };

  try {
    while (Date.now() - t0 < +most * 1000) {
      if (h.errs.some(e => /^ERR/.test(e))) { console.log('PAGE ERROR'); break; }
      const s = await S();
      if (s.over) break;
      if (s.hold) { await w(120); continue; }

      // Walk gate (e.g. walk in under the crane)
      if (s.held && s.gateTo != null) {
        if (last !== 'gate-' + s.set) { last = 'gate-' + s.set; console.log(T(), 'walk to gate', s.gateTo.toFixed(1)); await shot('arrive-' + s.set); }
        await goto(s.gateTo);
        await w(250);
        continue;
      }

      // Watched dance
      if (s.fin) {
        if (dance !== s.fin) {
          dance = s.fin;
          console.log(T(), 'dance', s.fin);
          idle = 1.5;
          if (MARK) { await w(600); await key('m'); }
        }
        if (s.ft > idle) {
          idle = s.ft + 4.5;
          await shot(`${s.fin}-${s.ft.toFixed(0)}`);
        }
        await w(180);
        continue;
      }
      dance = '';

      // Active learning bout
      if (s.bout) {
        const B = s.bout;
        if (last !== B.id) {
          last = B.id;
          console.log(T(), 'round', B.id, '(' + B.k + ')');
          if (MARK) { await w(700); await key('m'); }
        }
        if (B.over || B.auto) { await w(180); continue; }
        if (B.k === 'phrase3') await playPhrase(B.id);
        else if (B.k === 'rope') await playRope(B.id);
        else if (B.k === 'post') await playPost(B.id);
        continue;
      }

      // Spoken or narrated line
      if (s.line && !s.held) {
        if (s.line !== last) {
          last = s.line;
          if (s.tags?.act || s.tags?.scene || s.tags?.object) {
            await w(700);
            await shot(String(s.tags.act || s.tags.object || s.tags.scene));
          }
        }
        await key('Space', 40);
        await w(95);
        continue;
      }

      // Choices
      if (s.ch.length) {
        const c = P.map(r => s.ch.find(c => r.test(c.t))).find(Boolean) || s.ch[0];
        const idx = s.ch.indexOf(c);
        if (last !== c.t) console.log(T(), '>', c.t, c.at ? '@' + c.at : '');
        else if ((asked[c.t] = (asked[c.t] || 0) + 1) > 8) { console.log('STUCK', await h.st()); break; }
        last = c.t;
        await w(450);
        if (c.dec) await shot('decision');
        if (c.sx != null) {
          await goto(c.sx);
          await w(400);
          if (c.dec) {
            await key('Space', 50);
            await w(1200);
            await key('Space', 2200);
          } else if (c.do === 'hold') {
            await key('Space', 850);
            await w(250);
          } else {
            await key('Space', 50);
          }
        } else {
          await key(String(idx + 1), 50);
        }
        await w(650);
        continue;
      }
      await w(200);
    }
    await w(3600);
    await shot('end');
    console.log(T(), 'end', await h.st());
  } catch (e) {
    console.log('FAIL', e.message.slice(0, 400), await h.st().catch(() => ''));
    await shot('fail');
  }

  console.log('rounds', await ev(() => JSON.stringify(MARKING.world.rounds3.map(r => [
    r.id,
    r.fMax >= 0 ? `${r.fMin}-${r.fMax}` : '-',
    r.B.hung && typeof r.B.hung === 'object' ? Object.keys(r.B.hung).join('.') : '',
    r.B.wrongs ?? 0,
    r.B.value ?? null,
  ]))));
  console.log('state', await ev(() => JSON.stringify({
    sure_mooring_noor: MARKING.tale.get('sure_mooring_noor'),
    mooring_noor: MARKING.tale.get('mooring_noor'),
    envelope: MARKING.tale.get('envelope'),
    saw_eggcup: MARKING.tale.get('saw_eggcup'),
    over: MARKING.over,
  })));
  console.log('MADE', await ev(() => JSON.stringify(window.__M))); console.log('SAMPLES', await ev(() => JSON.stringify(window.__S))); console.log('walked by itself', await ev(() => JSON.stringify(MARKING.world.strays)));
  if (process.env.FPS) console.log('FPS', JSON.stringify(Object.fromEntries(Object.entries(await ev(() => window.__ft)).map(([k, r]) => [k, [Math.round(1000 * r.n / r.ms), r.late, Math.round(r.worst), Math.round(r.ms / 1000)]]))));
  console.log('errors', [...new Set(h.errs)].slice(0, 8));
  await h.b.close();
})();
