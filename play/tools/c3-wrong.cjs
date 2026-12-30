// Thorough wrong-key-in-every-round driver for chapter three (G1 look).
// Stock drive3.cjs WRONG=1 only checks n === 1, 16, 21 (and count 1 is already marked got[1]=1 on entry from ready!),
// missing mooring-rope, mooring-out, mooring-lean, and mooring-noor. This driver deliberately presses a wrong key
// in EVERY SINGLE ONE of the seven rounds and records verdict, bark, wrongs, hung, hang state, and stills.
//   node run.mjs tool play/tools/c3-wrong.cjs /abs/path/out/c3-wrong-all
const fs = require('node:fs');
const path = require('node:path');
const L = require('./lib.cjs');

const [, , outPre = '/tmp/c3-wrong-all'] = process.argv;

(async () => {
  const h = await L('?chapter=3');
  const { p, w, ev, key } = h;
  const t0 = Date.now();
  const T = () => ((Date.now() - t0) / 1000).toFixed(1) + 's';
  const down = {};
  const press = async (k, on) => { if (!!down[k] === on) return; down[k] = on; await p.keyboard[on ? 'down' : 'up'](k); };
  const clear = async () => { for (const k in down) await press(k, false); };

  if (await ev(() => !!document.getElementById('open'))) { await w(350); await key('Space'); await w(350); }

  // Capture all remarks/barks and stray walks
  await ev(() => {
    const W = MARKING.world;
    W.__barks = [];
    const origRemark = W.remark.bind(W);
    W.remark = (what, how, n) => {
      const r = origRemark(what, how, n);
      W.__barks.push({ t: +W.t.toFixed(2), bout: W.bout?.id || null, what, how, said: W.said?.text || null });
      return r;
    };
  });

  const S = () => ev(() => {
    const M = MARKING, ww = M.world, B = ww.bout, l = M.line;
    return {
      hold: !!ww.hold, set: ww.set.id, x: ww.b.x, nx: ww.people?.Noor?.b.x ?? null,
      line: l && l.text, held: l && l.held, tags: l && l.tags, gateTo: M.gate?.to ?? null,
      ch: M.choices.map(c => ({ t: c.text, at: c.at, do: c.do, dec: !!c.decision, sx: c.at && ww.spot(c.at) ? ww.apart().find(o => o[0] === c.at)?.[1] : undefined })),
      bout: B && {
        id: B.id, k: B.data.kind, state: B.state, over: B.over, auto: !!B.auto,
        place: B.startAt?.x ?? B.ps?.x ?? null, c: B.c, c0: B.c0, c1: B.c1, next: B.next?.(),
        hang: B.hang && (typeof B.hang === 'object' ? { n: B.hang.n, what: B.hang.what, key: B.hang.key, t: B.hang.t } : true),
        wind: B.wind ?? 0, L: B.L ?? null, stopStage: !!B.stopStage,
        wrongs: B.wrongs ?? 0, bad: B.bad ? { text: B.bad.text, t: +B.bad.t.toFixed(2) } : null,
        verdict: document.getElementById('verdict')?.textContent || '',
        said: ww.said?.text || '',
        hung: B.hung && typeof B.hung === 'object' ? Object.keys(B.hung) : [],
      },
      fin: ww.finale && ww.finale.id, over: M.over,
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
      await w(240);
    }
  };

  const K = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', space: 'Space' };
  const DO = {
    1: { do: 'tap', key: 'up' }, 2: { do: 'tap', key: 'space' }, 3: { do: 'tap', key: 'right' },
    4: { do: 'press', key: 'left' }, 5: { do: 'on', key: 'left' }, 6: { do: 'on', key: 'left' },
    7: { do: 'press', key: 'space' }, 8: { do: 'free', key: 'space' },
    9: { do: 'nothing' }, 10: { do: 'nothing' }, 11: { do: 'nothing' }, 12: { do: 'nothing' },
    13: { do: 'press', key: 'right' }, 14: { do: 'on', key: 'right' }, 15: { do: 'press', key: 'down' },
    16: { do: 'on', key: 'down', tap: 'space' }, 17: { do: 'on', key: 'down', tap: 'right' }, 18: { do: 'tap', key: 'up', free: 'down' },
    19: { do: 'press', key: 'right' }, 20: { do: 'press', key: 'down' },
    21: { do: 'on', key: 'down', tap: 'space' }, 22: { do: 'on', key: 'down', tap: 'right' },
    23: { do: 'on', key: 'down' }, 24: { do: 'tap', key: 'up', free: 'down' },
  };

  // Explicit wrong-key probes per round
  const PROBES = {
    'mooring-out': [{ n: 2, badKey: 'ArrowDown', releaseBefore: false, note: 'wrong key on tap count 2 (kick)' }],
    'mooring-lean': [{ n: 10, badKey: 'ArrowUp', releaseBefore: false, note: 'pressing a key during hands-off count 10' }],
    'mooring-down': [
      { n: 16, badKey: 'ArrowLeft', releaseBefore: false, note: 'wrong key during two-key count 16 while holding down' },
      { n: 17, badKey: 'ArrowRight', releaseBefore: true, note: 'tapping right WITHOUT holding down on count 17' },
    ],
    'mooring-again': [{ n: 21, badKey: 'ArrowLeft', releaseBefore: false, note: 'wrong key during count 21 while holding down' }],
    'mooring-noor': [
      { n: 2, badKey: 'ArrowDown', releaseBefore: false, note: 'wrong key on count 2 in full 24-count round' },
      { n: 16, badKey: 'ArrowLeft', releaseBefore: false, note: 'wrong key on count 16 in full 24-count round' },
    ],
  };

  const results = [];

  const playPhrase = async id => {
    const doneProbe = {};
    for (let i = 0; i < 6000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.state === 'place') { await clear(); await goto(B.place); await w(300); continue; }
      if (B.state === 'wind') {
        if (B.wind < 1) await press('ArrowLeft', true); else await press('ArrowLeft', false);
        await w(40); continue;
      }
      if (B.state === 'ready') {
        await clear(); await w(250);
        const e = DO[B.c0];
        if (e.do === 'tap') { await key(K[e.key], 55); await w(120); }
        else { await press(K[e.key], true); await w(80); }
        continue;
      }
      if (B.state === 'run') {
        const n = B.next, e = DO[n];
        // Fire configured wrong-key probes
        for (const pr of PROBES[id] || []) {
          const pk = id + ':' + pr.n;
          if (!doneProbe[pk] && !B.hang && n === pr.n && B.c >= pr.n - .2) {
            doneProbe[pk] = 1;
            if (pr.releaseBefore) { await clear(); await w(60); }
            const cBefore = B.c;
            await key(pr.badKey, 60);
            await w(200);
            const after = (await S()).bout;
            await p.screenshot({ path: `${outPre}-${id}-c${pr.n}.jpg`, type: 'jpeg', quality: 84 });
            const rec = {
              t: T(), id, n: pr.n, note: pr.note, badKey: pr.badKey,
              cBefore: +cBefore.toFixed(2), cAfter: after ? +after.c.toFixed(2) : null,
              wrongs: after?.wrongs, bad: after?.bad, verdict: after?.verdict,
              said: after?.said, hang: after?.hang,
            };
            results.push(rec);
            console.log('PROBE', JSON.stringify(rec));
          }
        }

        if (e && B.c >= n - .25) {
          for (const prevK of ['ArrowLeft', 'ArrowRight', 'ArrowDown', 'Space']) {
            if (!down[prevK]) continue;
            if (e.key && K[e.key] === prevK && (e.do === 'press' || e.do === 'on')) continue;
            if (e.do === 'free' && K[e.key] === prevK) continue;
            await press(prevK, false);
          }
        }
        if (B.hang && e && B.hang.t > .45) {
          if (e.tap) { await press(K[e.key], true); await w(70); await key(K[e.tap], 55); }
          else if (B.hang.what === 'early') await press(K[B.hang.key], true);
          else if (e.do === 'nothing' || e.do === 'free') await clear();
          else if (e.do === 'tap') { if (e.free) await press(K[e.free], false); await key(K[e.key], 55); }
          else await press(K[e.key], true);
        } else if (e && B.c >= n - .12) {
          if (e.tap) { await press(K[e.key], true); await w(35); await key(K[e.tap], 55); }
          else if (e.do === 'nothing') await clear();
          else if (e.do === 'free') await press(K[e.key], false);
          else if (e.do === 'tap') { if (e.free) await press(K[e.free], false); await key(K[e.key], 55); }
          else await press(K[e.key], true);
        } else if (n > B.c1 && B.c1 !== 6) await clear();
      }
      await w(25);
    }
    await clear();
  };

  const playRope = async id => {
    let wrongDone = false;
    for (let i = 0; i < 4000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      const d = s.x - (s.nx ?? 6.5), target = (s.nx ?? 6.5) + B.L * .94;
      if (!wrongDone && !B.stopStage && i > 20) {
        wrongDone = true;
        await key('ArrowUp', 60);
        await key('Space', 60);
        await w(180);
        const after = (await S()).bout;
        await p.screenshot({ path: `${outPre}-mooring-rope-wrong.jpg`, type: 'jpeg', quality: 84 });
        const rec = { t: T(), id, note: 'ArrowUp + Space mid-rope', verdict: after?.verdict, said: after?.said };
        results.push(rec);
        console.log('PROBE', JSON.stringify(rec));
      }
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
    let wrong7 = false, step9 = false;
    for (let i = 0; i < 3000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.state === 'place') { await clear(); await goto(B.place); await w(250); continue; }
      if (B.state === 'ready') { await w(250); await key('Space', 60); await w(120); continue; }
      if (B.state === 'run') {
        if (!wrong7 && B.c >= 6.8 && B.c <= 7.2) {
          wrong7 = true;
          await key('ArrowUp', 60);
          await w(150);
          const after = (await S()).bout;
          const rec = { t: T(), id, n: 7, note: 'wrong key ArrowUp on count 7 before holding space', verdict: after?.verdict, said: after?.said };
          results.push(rec);
          console.log('PROBE', JSON.stringify(rec));
        }
        if (B.c >= 6.9 && B.c <= 8.6) await press('Space', true);
        else if (B.c > 8.6) {
          await press('Space', false);
          if (!step9 && B.c > 9.2) {
            step9 = true;
            await key('ArrowLeft', 80);
            await w(200);
            const after = (await S()).bout;
            await p.screenshot({ path: `${outPre}-mooring-post-step.jpg`, type: 'jpeg', quality: 84 });
            const rec = { t: T(), id, n: 9, note: 'ArrowLeft after slip (stepping after her)', verdict: after?.verdict, said: after?.said };
            results.push(rec);
            console.log('PROBE', JSON.stringify(rec));
          }
        }
      }
      await w(35);
    }
    await clear();
  };

  const P = [/door/, /egg cup/, /envelope/, /didn/, /Give it/, /Restore/];
  let last = '', asked = {};
  try {
    while (Date.now() - t0 < 500000) {
      if (h.errs.some(e => /^ERR/.test(e))) { console.log('PAGE ERROR'); break; }
      const s = await S();
      if (s.over) break;
      if (s.hold) { await w(120); continue; }
      if (s.held && s.gateTo != null) { await goto(s.gateTo); await w(250); continue; }
      if (s.fin) { await w(180); continue; }
      if (s.bout) {
        const B = s.bout;
        if (B.over || B.auto) { await w(180); continue; }
        if (B.k === 'phrase3') await playPhrase(B.id);
        else if (B.k === 'rope') await playRope(B.id);
        else if (B.k === 'post') await playPost(B.id);
        continue;
      }
      if (s.line && !s.held) { await key('Space', 40); await w(95); continue; }
      if (s.ch.length) {
        const c = P.map(r => s.ch.find(c => r.test(c.t))).find(Boolean) || s.ch[0];
        const idx = s.ch.indexOf(c);
        if (last === c.t && (asked[c.t] = (asked[c.t] || 0) + 1) > 8) { console.log('STUCK'); break; }
        last = c.t;
        await w(350);
        if (c.sx != null) {
          await goto(c.sx); await w(300);
          if (c.dec) { await key('Space', 50); await w(1000); await key('Space', 2200); }
          else if (c.do === 'hold') { await key('Space', 850); await w(250); }
          else await key('Space', 50);
        } else await key(String(idx + 1), 50);
        await w(450); continue;
      }
      await w(180);
    }
    await w(2500);
  } catch (e) {
    console.log('FAIL', e.message.slice(0, 400));
  }

  const barks = await ev(() => MARKING.world.__barks);
  const state = await ev(() => ({
    sure_mooring_noor: MARKING.tale.get('sure_mooring_noor'),
    over: MARKING.over,
  }));
  fs.writeFileSync(outPre + '.json', JSON.stringify({ results, barks, state, errs: [...new Set(h.errs)] }, null, 2));
  console.log('WRONG-ALL DONE. probes:', results.length, 'over:', state.over, 'errs:', [...new Set(h.errs)]);
  await h.b.close();
})();
