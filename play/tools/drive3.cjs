// Chapter three played by keyboard from any place to its end, reading the page, walking with the arrows, and answering every round by key (including two keys at once).
//   node drive3.cjs [query] [picture prefix or -] [which answers: comma list of regexes] [most seconds]
//   node drive3.cjs '?figure=plain&chapter=3' - 'door,Hold her wrist,Give it,Restore' 600
//   LATE=1    delays phrase keys and releases mid-hold once per phrase round to verify wait-never-restart
//   WRONG=1   presses wrong keys during phrase/post rounds to verify warning + wait without restarting
//   FPS=1     times every frame and prints, by place and round: frames a second, frames over 20 ms, longest frame, seconds
//   MARK=1    skips every round and watched dance with M
//   PRESS=1   plays with "press once to begin, once to end" switched on
//   LOOK=1    looks at every thing there is to look at on the way in
//   TOP=1     when Noor asks: her half once more, then from the top, then on
//   HEART=1   when Noor asks: her half once more by heart, then on. HEART=2: that, then from the top, then all of it by heart. With LATE=1 the key is let go of twice on the way, and what she and the music do is printed
//   ENDONLY=1 in the binoculars at eleven: goes straight to the lit window, stays on it, and finds nothing else. Without it: waits for the hint, looks at everything, puts them down once and takes them up again, and leaves the window and comes back
//   SHIP=1    stands still when the ship's horn has gone, and takes three stills of it coming in. SHIP=2: and stops there
//   HAT=1     prints when Noor's hat comes off and goes on, with pictures of it
//   HURRY=1   goes on the moment a line is there, as somebody in a hurry does
//   Always: HAT FAULT, and the program stops there and ends with 1, if a round or a watched dance is on while her hat is in her hand or on its way, or if the chapter comes to its card so
//   JUMPS=1   measures every frame: how far each person's pelvis, hands and feet go in it, and prints the largest outside cuts, who was put somewhere else behind a cut, who stood in whom, and who slid with still legs
const L = require('./lib.cjs');
const [, , q = '?figure=plain&chapter=3', pre = '-', prefs = '', most = '700'] = process.argv;
const P = prefs.split(',').filter(Boolean).map(x => new RegExp(x));
const { LATE, WRONG, MARK, PRESS } = process.env;
const tops = process.env.HEART === '2' ? [/^Once more, by heart/, /^I'll show you|^From the top/, /^All of it, by heart/] : process.env.HEART ? [/^Once more, by heart/] : process.env.TOP ? [/yours again|once more/, /From the top/] : []; /* TOP=1: what is answered when Noor asks, one after the other, before going on (as drive2.cjs with Pell). Without it, it goes on at once */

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
  await require('./marks.cjs').watch(h);
  if (PRESS) await ev(() => { MARKING.tune.pressMode = true; });

  p.on('console', async m => { if (!/^HAT FAULT/.test(m.text())) return; console.log(m.text()); await shot('hat-fault').catch(() => {}); await h.b.close().catch(() => {}); process.exit(1); }); /* it stops there: with the hat in her hand for good a round waits for her for ever, and nothing would be printed */

  // Install stray-walk watch and frame tracker on the page
  await ev(() => {
    const W = MARKING.world, up = W.update.bind(W);
    let run = 0, x = W.b.x, set = '', lastKey = -9;
    W.strays = [];
    W.hatFaults = [];
    W.rounds3 = [];
    const KEYS = {};
    addEventListener('keydown', e => { KEYS[e.key] = 1; lastKey = W.t; }, true);
    addEventListener('keyup', e => { delete KEYS[e.key]; lastKey = W.t; }, true);
    W.update = dt => {
      const held = !!W.hold;
      up(dt);
      const d = Math.abs(W.b.x - x), B = W.bout, k = Object.keys(KEYS).length;
      if (W.hat3 && (B || W.watch3 || MARKING.over)) { const what = B ? `round ${B.id}, ${B.state}, slip ${document.getElementById('how').hidden ? 'not up' : 'up'}` : W.watch3 ? 'dance ' + W.watch3.id : 'the card'; if (!W.hatFaults.length) { W.hatFaults.push(1); console.log('HAT FAULT at ' + W.t.toFixed(1) + ' s: ' + what + ', while her hat is not down (' + W.hat3.do + (W.hat3.held ? ', in her hand)' : ')')); } }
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

  if (process.env.JUMPS) await ev(() => {
    const W = MARKING.world, up = W.update.bind(W), I = W.m.i, PARTS = ['pelvis', 'lHand', 'rHand', 'lToe', 'rToe'];
    const J = W.jumps3 = { move: [], put: [], over: [], slide: [], top: {} };
    let old = {}, cuts = W.cuts || 0, set = W.set.id;
    const take = b => PARTS.map(n => [b.pose[I[n] * 3] / 1000, b.pose[I[n] * 3 + 1] / 1000, b.pose[I[n] * 3 + 2] / 1000]);
    const where = () => ({ t: +W.t.toFixed(2), at: W.bout ? W.bout.id + ' ' + W.bout.state + ' ' + (W.bout.c || 0).toFixed(1) : W.watch3 ? W.watch3.id + ' ' + W.watch3.t.toFixed(1) : (MARKING.line?.text || MARKING.choices[0]?.text || '').slice(0, 40) });
    W.update = dt => {
      up(dt);
      const now = { Berit: [W.b, take(W.b)] };
      for (const n in W.people || {}) if (!W.people[n].gone) now[n] = [W.people[n].b, take(W.people[n].b)];
      const cut = (W.cuts || 0) !== cuts || W.set.id !== set;
      for (const n in now) {
        const q = now[n][1], o = old[n]; if (!o || W.set.id !== set) continue;
        const d = q.map((v, i) => Math.hypot(v[0] - o.q[i][0], v[1] - o.q[i][1], v[2] - o.q[i][2])), most = Math.max(...d), i = d.indexOf(most);
        if (cut) { if (d[0] > .15) J.put.push({ who: n, m: +d[0].toFixed(2), ...where() }); continue; }
        const v = most / Math.max(dt, .001), T = J.top[n + ' ' + PARTS[i]] ||= { m: 0 };
        if (most > T.m) J.top[n + ' ' + PARTS[i]] = { m: +most.toFixed(2), v: +v.toFixed(1), ...where() };
        if (d[0] > .2 || v > 13 && most > .3) J.move.push({ who: n, part: PARTS[i], m: +most.toFixed(2), pelvis: +d[0].toFixed(2), v: +v.toFixed(1), ...where() });
        const rel = [3, 4].map(k => Math.hypot(q[k][0] - q[0][0] - o.q[k][0] + o.q[0][0], q[k][2] - q[0][2] - o.q[k][2] + o.q[0][2])), go = Math.hypot(q[0][0] - o.q[0][0], q[0][2] - o.q[0][2]), S = J.slide.find(s => s.who === n && W.t - s.end < .25);
        if (go / dt > .25 && Math.max(...rel) < go * .12) { if (S) { S.end = W.t; S.m += go; } else J.slide.push({ who: n, end: W.t, m: go, ...where() }); }
      }
      const N = now.Noor; if (N && now.Berit) { const d = Math.hypot(N[1][0][0] - now.Berit[1][0][0], N[1][0][2] - now.Berit[1][0][2]), S = J.over.at(-1); if (d < .48) { if (S && W.t - S.end < .3) { S.end = W.t; S.d = Math.min(S.d, +d.toFixed(2)); S.s = +(S.end - S.t).toFixed(1); } else J.over.push({ end: W.t, d: +d.toFixed(2), s: 0, ...where() }); } }
      old = Object.fromEntries(Object.entries(now).map(([n, [, q]]) => [n, { q }])); cuts = W.cuts || 0; set = W.set.id;
    };
  });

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
        id: B.id, k: B.data.kind, state: B.state, came: B.came ?? true, over: B.over, auto: !!B.auto,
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
      if (B.state === 'ready' && !B.came) { await w(60); continue; }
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

  const fromTop = async () => { // the run from the top: the keys that are asked for at the count she is on, read off the round's own list. LATE lets go once in the middle of each kind of part, and comes late once to each
    await ev(() => { const B = MARKING.world.bout; MARKING.world.topRun = B; }); let shown = 0, late = {}, k = null; const odd = {}, pics = [.6, 5, 9.3, 14, 19, 23.5, 26.5, 30, 34.5, 35.9, 37, 40.2, 41.4, 44, 50, 53.5, 55.2, 57.4, 59.8, 60.6, 62.4, 64.5, 67, 69.3, 70.4, 73.5, 76, 77.6];
    for (;;) { const s = await ev(() => { const w = MARKING.world, B = w.bout; if (B?.id !== 'mooring-top' || B.over) return null; return { state: B.state, x: B.startAt.x, g: B.g, slip: B.strip() || B.strip3(), aim: B.running ? B.clock : 0, hang: B.hang && { what: B.hang.what, said: B.hang.said, key: B.hang.key }, way: B.part.way, asks: B.asks.map(({ do: d, key, at, to }) => ({ d, key, at, to })), hit: B.asks.map(a => !!a.hit), grip: B.grip && { key: B.grip.key, to: B.grip.to, swap: B.grip.W.swap }, end: B.end, on: Object.keys(B.virtual || {}).find(k => B.virtual[k]) }; }); if (!s) break;
      if (MARK) { await w(800); await key('m'); await w(1500); continue; } if (s.state === 'place') { await goto(s.x); await w(300); continue; } if (s.state === 'ready') { await w(500); await shot('top-ready'); await key('Space'); await w(60); continue; }
      { const L = s.slip.list, at = L.findIndex(q => q.lit), lit = L[at]?.plus ? null : L[at], hold = L.slice(0, at + 1).reverse().find(q => q.bar), t = s.slip.say, k = t.match(/[↑↓←→]|space/)?.[0], line = `${t} | ${lit ? lit.n + ' ' + (hold?.bar.text || '-') : 'none lit'}`; if (k && lit && !(hold?.bar.text || '').includes(k) && !/^Eight/.test(t) && !/Press/.test(PRESS ? t : '')) (odd[line] = (odd[line] || 0) + 1); if (/Too soon/.test(t) && !LATE) odd['TOLD ' + line] = 1; } /* the line under the strip and the number lit are about the same count */
      const g = s.g; if (shown < pics.length && g >= pics[shown]) { await shot('top-' + pics[shown]); shown++; }
      const G = s.asks.find(a => a.d === 'press' && g >= a.at - .06 && g < a.to - .15), H = s.grip && g < s.grip.to - (s.grip.swap ? .03 : .15) ? s.grip : null, T = s.asks.findIndex((a, i) => a.d === 'tap' && !s.hit[i] && g >= a.at - .08 && g < a.at + .9), slip = LATE && G && g > G.at + 1.2 && g < G.to - 1.6 && !late[s.way + 'go'], slow = LATE && G && !slip && !late[s.way + 'in'] && g < G.at + .6 && G.at > 3; let want = /long|bow/.test(s.hang?.what) ? null : (H || G)?.key || (T < 0 && /early|late/.test(s.hang?.what) ? s.hang.key : null); /* a key once taken is held to its end, as a person does it. The run said "Too soon" to this player when it let go of the next one again before its count */
      if (slip) { late[s.way + 'go'] = 1; await set(null); await w(900); await shot('top-let-go-' + s.way); continue; } if (slow) { late[s.way + 'in'] = 1; await set(null); await w(1000); await shot('top-late-' + s.way); }
      if (LATE && T >= 0 && !late.tap) { late.tap = 1; await w(1100); await shot('top-late-tap'); }
      if (T >= 0) await key(K[s.asks[T].key], 40); await set(want); await w(12);
      async function set(q) { if (PRESS) { if ((s.on || null) !== q) { await key(K[q || s.on], 30); if (q && s.on === q) await key(K[q], 30); } return; } if (k === q) return; if (k) await press(K[k], false); if (q) await press(K[q], true); k = q; } }
    await clear(); await w(100); await shot('top-end'); console.log('  the line and the lit number apart, or told off with the right keys:', JSON.stringify(odd)); console.log('  from the top:', await ev(() => { const B = MARKING.world.topRun, F = B.frames, d = F.slice(1).map((f, i) => f - F[i]); if (!F.length) return 'nothing danced'; return `frames ${F[0].toFixed(0)} to ${F.at(-1).toFixed(0)}, longest step ${Math.max(...d).toFixed(2)}, steps back ${d.filter(x => x < -1e-6).length}, waits ${B.waits}\n    ` + B.parts.map(p => { const f = F.filter(x => x >= p.frames[0] - 1e-3 && x <= p.frames[1] + 1e-3); return `${p.way} ${p.frames.join('-')}: danced ${f[0]?.toFixed(1)} to ${f.at(-1)?.toFixed(1)}`; }).join('\n    ') + `\n    her count less the music's, at each part's first count and after each wait${B.silent ? ' (NO SOUND: the page kept the count)' : ''}: ` + B.met.map(([f, n, d]) => `${f} on ${n.toFixed(2)}: ${d.toFixed(3)}`).join(', '); })); };

  const byHeart = async id => { // one key held. Pictures every three counts or so
    await ev(() => { const B = MARKING.world.bout; MARKING.world.heartRun = B; }); let next = 0; const drops = LATE ? [.31, .72] : [];
    const at = () => ev(id => { const w = MARKING.world, B = w.bout; if (B?.id !== id || B.over) return null; const m = B.cued ? B.read() : null, H = w.b.joint('head'), F = w.b.joint('lToe'), N = w.people.Noor.b, V = w.view(), px = b => { const A = w.at(b.z), top = w.toScreen(V, A.x(b.x), A.y(1.7 * (b.scale || 1), b.z)), low = w.toScreen(V, A.x(b.x), A.y(0, b.z)); return [+((low[1] - top[1]) / w.H).toFixed(2), +(top[0] / w.W).toFixed(2)]; }; return { state: B.state, came: B.clear(), x: B.startAt.x, g: B.g, end: B.end, held: m?.held, music: m?.G, say: document.getElementById('how').innerText.replace(/\s+/g, ' '), berit: px(w.b), noor: px(N) }; }, id);
    const sizes = [];
    for (;;) { const s = await at(); if (!s) break; if (MARK) { await w(800); await key('m'); await w(1500); continue; }
      if (s.state === 'place') { await goto(s.x); await w(300); continue; } if (s.state === 'ready') { if (!s.came) { await w(60); continue; } await w(400); await shot(id + '-ready'); if (PRESS) await key('Space'); else await press('Space', true); await w(60); continue; }
      sizes.push([s.berit, s.noor]); if (s.g >= next) { await shot(id + '-' + next); next += s.end > 40 ? 5 : 2; }
      if (drops.length && s.g > drops[0] * s.end) { drops.shift(); if (PRESS) await key('Space'); else await press('Space', false); await w(300); const a = await at(); await w(1700); const b = await at(); await shot(id + '-let-go-' + s.g.toFixed(0)); if (PRESS) await key('Space'); else await press('Space', true); await w(1800); const c = await at(); console.log('  let go at', s.g.toFixed(2), '| after .3 s', a?.g.toFixed(2), '| after 2 s', b?.g.toFixed(2), 'music holding', b?.held, '|', b?.say, '| held again 1.8 s', c?.g.toFixed(2), 'music', c?.music?.toFixed(2), '|', c?.say); }
      await w(40); }
    await clear(); await shot(id + '-end'); const m = (i, j, f) => Math[f](...sizes.map(s => s[i][j]));
    console.log('  by heart:', await ev(() => { const B = MARKING.world.heartRun, F = B.frames, d = F.slice(1).map((f, i) => f - F[i]); return `frames ${F[0]?.toFixed(0)} to ${F.at(-1)?.toFixed(0)}, longest step ${Math.max(...d).toFixed(2)}, steps back ${d.filter(x => x < -1e-6).length}, waits ${B.waits}${B.silent ? ', NO SOUND' : ''}; her count less the music's: ` + B.met.map(([f, n, d]) => `${f} on ${n.toFixed(2)}: ${d.toFixed(3)}`).join(', '); }), `| height of a standing person, share of the picture: Berit ${m(0, 0, 'min')} to ${m(0, 0, 'max')}, Noor ${m(1, 0, 'min')} to ${m(1, 0, 'max')}; across: Berit ${m(0, 1, 'min')} to ${m(0, 1, 'max')}, Noor ${m(1, 1, 'min')} to ${m(1, 1, 'max')}`);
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

  // The far bank through the binoculars: steers with the arrows to each thing, and rests on it until its line has come
  const playFar = async id => {
    const at = n => ev(n => { const B = MARKING.world.bout; if (B?.id !== 'far-bank' || B.over) return null; const g = n && B.goal(n), F = B.F; return { d: g && [g[0] - F.x, g[1] - F.y], v: F.v, dark: F.dark, hint: F.hint, down: B.down_, found: Object.keys(B.found), t: B.clock }; }, n);
    const until = async (f, n, most = 60000) => { const t = Date.now(); for (;;) { const s = await at(n); if (!s || f(s)) return s; if (Date.now() - t > most) throw new Error('far bank: nothing happened for ' + most / 1000 + ' s ' + JSON.stringify(s)); await w(60); } };
    const on = {}, arrow = async (k, want) => { if (!!on[k] === want) return; on[k] = want; if (PRESS) await key(k, 40); else await press(k, want); };
    const to = async n => { const t = Date.now(); for (;;) { const s = await at(n); if (!s) break; const [x, y] = s.d; if (Math.hypot(x, y) < 30 || Date.now() - t > 90000) break; for (const [k, v] of [['ArrowRight', x > 16], ['ArrowLeft', x < -16], ['ArrowDown', y > 16], ['ArrowUp', y < -16]].sort((a, b) => a[1] - b[1])) await arrow(k, v); await w(25); } for (const k in on) await arrow(k, false); };
    if (!await until(s => s.v >= 1)) return; await w(400); await shot(id + '-open');
    const all = process.env.ENDONLY ? ['window'] : ['fox', 'ferry', 'tram', 'bridge', 'hospital', 'window'];
    if (!process.env.ENDONLY) { await until(s => s.hint > .9); await shot(id + '-hint'); }
    for (const n of all) { await to(n); await until(s => s.found.includes(n) || s.dark); console.log(T(), '  seen', n); await w(700); await shot(id + '-' + n); if (n === 'ferry') { await w(1800); await shot(id + '-hands'); }
      if (n === 'tram') { await key('Space'); await until(s => s.v <= 0); await w(1500); await shot(id + '-down'); await key('Space'); await until(s => s.v >= 1); } }
    if (!process.env.ENDONLY) { await to('fox'); await w(300); await to('window'); }
    const s = await until(s => s.dark); console.log(T(), '  eleven, after', s?.t.toFixed(1), 's of looking'); await w(1700); await shot(id + '-dark'); await until(() => true); await key('Space'); await w(500);
  };

  // Play mooring-post by keyboard: hold space on 7 through 8, watch Noor's wrist slip out
  const playPost = async id => {
    let readyShot = false, holdShot = false, slipShot = false, earlyTested = false, stepTested = false;
    for (let i = 0; i < 3000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.auto) { await w(100); continue; }
      if (B.state === 'place') { await clear(); await goto(B.place); await w(300); continue; }
      if (B.state === 'ready' && !B.came) { await w(60); continue; }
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

  if (process.env.HAT) await ev(() => { const W = MARKING.world, up = W.update.bind(W); W.hats = []; let was = ''; W.update = dt => { up(dt); const k = W.set.id + ' ' + (W.shown?.helmetOff || 'on') + ' ' + (W.hat3?.do || '') + ' ' + (W.watch3?.ready ? W.watch3.id : W.bout?.state === 'run' ? W.bout.id : ''); if (k !== was) W.hats.push([+W.t.toFixed(1), was = k]); }; });
  if (process.env.HAT) (async () => { let on = '', k = 0; for (;;) { await w(110).catch(() => {}); const h2 = await ev(() => MARKING.world.hat3 && MARKING.world.hat3.do).catch(() => 'gone'); if (h2 === 'gone') return; if (h2 || on) await p.screenshot({ path: `${pre}hat-${String(k++).padStart(3, '0')}-${h2 || 'done'}.jpg`, type: 'jpeg', quality: 80 }).catch(() => {}); on = h2; } })(); /* HAT=1: a picture of every quarter of a second of the hat coming off and going on */
  try {
    while (Date.now() - t0 < +most * 1000) {
      if (h.errs.some(e => /^ERR/.test(e))) { console.log('PAGE ERROR'); break; }
      const s = await S();
      if (s.over) break;
      if (process.env.SHIP && !asked.ship && await ev(() => MARKING.world.shown?.shipNear)) { asked.ship = 1; await clear(); for (const at of [1.5, 6.5, 13.5]) { await p.waitForFunction(at => MARKING.world.t - MARKING.world.shown.shipAt > at, at, { polling: 50, timeout: 60000 }); await shot('ship-in-' + at); } if (process.env.SHIP === '2') break; continue; }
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
        else if (B.k === 'top') await fromTop();
        else if (B.k === 'heart') await byHeart(B.id);
        else if (B.k === 'rope') await playRope(B.id);
        else if (B.k === 'post') await playPost(B.id);
        else if (B.k === 'far') await playFar(B.id);
        continue;
      }

      // Spoken or narrated line
      if (s.line && !s.held) {
        if (s.line !== last) {
          last = s.line;
          if (s.tags?.act || s.tags?.scene || s.tags?.object) {
            if (!process.env.HURRY) await w(700);
            await shot(String(s.tags.act || s.tags.object || s.tags.scene));
          }
        }
        await key('Space', 40);
        await w(95);
        continue;
      }

      // LOOK=1: on the dock road and the long quay, every thing that can be looked at
      if (s.ch.length && process.env.LOOK && !asked['looks-' + s.set] && /^(dock-road|long-quay)$/.test(s.set)) { asked['looks-' + s.set] = 1; for (const [id, x] of await ev(() => Object.entries(MARKING.world.set.spots).filter(([id]) => MARKING.tale.bark(MARKING.world.set.id, id, 'name')).map(([id, o]) => [id, o.x]))) { await goto(x); await key('l'); await w(700); await shot('look-' + id); } continue; }

      // Choices
      if (s.ch.length) {
        const asks = s.ch.find(c => /Another night|That'll do/.test(c.t)), c = asks ? (tops.length ? s.ch.find(c => tops[0].test(c.t)) : asks) : P.map(r => s.ch.find(c => r.test(c.t))).find(Boolean) || s.ch[0];
        const idx = s.ch.indexOf(c);
        if (last !== c.t) console.log(T(), '>', c.t, c.at ? '@' + c.at : '');
        else if ((asked[c.t] = (asked[c.t] || 0) + 1) > 8) { console.log('STUCK', await h.st()); break; }
        last = c.t; if (asks && tops.length) tops.shift();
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
    if (process.env.HAT) console.log('hat', JSON.stringify(await ev(() => MARKING.world.hats)));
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
  console.log('hat down before every round, dance and the card');
  console.log('walked by itself', await ev(() => JSON.stringify(MARKING.world.strays)));
  if (process.env.FPS) console.log('FPS', JSON.stringify(Object.fromEntries(Object.entries(await ev(() => window.__ft)).map(([k, r]) => [k, [Math.round(1000 * r.n / r.ms), r.late, Math.round(r.worst), Math.round(r.ms / 1000)]]))));
  if (process.env.JUMPS) {
    const J = await ev(() => { const J = MARKING.world.jumps3; return { ...J, slide: J.slide.filter(s => s.m > .12).map(s => ({ ...s, m: +s.m.toFixed(2), end: undefined })), over: J.over.map(o => ({ ...o, end: undefined })) }; });
    for (const k of ['move', 'put', 'over', 'slide']) { console.log(k.toUpperCase()); for (const r of J[k]) console.log('  ', JSON.stringify(r)); }
    console.log('TOP'); for (const k in J.top) console.log('  ', k, JSON.stringify(J.top[k]));
  }
  console.log(await require('./marks.cjs').told(h));
  console.log('errors', [...new Set(h.errs)].slice(0, 8));
  if (process.env.AGAIN) await require('./again.cjs')(h, shot).catch(e => console.log('FAIL', e.message.slice(0, 300))); await h.b.close();
})();
