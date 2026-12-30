// API verification for top-herring, onCount, clock, wait/go, memory:'follow', piano, and stretch extensibility.
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const scoreDir = path.join(__dirname, '..', 'repo', 'score');

(async () => {
  const srv = http.createServer((q, r) => {
    const u = q.url.split('?')[0];
    if (u === '/') { r.setHeader('content-type', 'text/html'); return r.end('<!doctype html>'); }
    r.setHeader('content-type', 'text/javascript');
    try { r.end(fs.readFileSync(path.join(scoreDir, u))); }
    catch { r.statusCode = 404; r.end(); }
  }).listen(0);

  const b = await chromium.connect(process.env.BROWSER_WS);
  const p = await b.newPage();
  const pageErrors = [];
  p.on('pageerror', (e) => pageErrors.push(String(e)));
  await p.goto(`http://localhost:${srv.address().port}/`);

  const res = await p.evaluate(async () => {
    const m = await import('/score.js');
    const checks = [];
    const ok = (cond, msg) => checks.push({ pass: !!cond, msg });

    // 1. Test onCount('top-herring') & clock() without waits (fast synth offline context)
    {
      const counts = [], clocks = [];
      let endedId = null;
      await m.renderOffline({
        duration: 53, sampleRate: 22050, arrangement: 'band',
        onEnd: (id) => { endedId = id; },
        events: [
          { t: 0, do: (s) => {
            s.onCount('top-herring', (c) => counts.push({ stretch: c.stretch, count: c.count, of: c.of, starts: c.starts, last: c.last, countSeconds: c.countSeconds, heardAt: c.heardAt, endHeardAt: c.endHeardAt }));
            s.cue('top-herring', { from: 0, now: true });
          }},
          { t: 5.0, do: (s) => clocks.push({ at: 5.0, c: s.clock() }) },
          { t: 28.0, do: (s) => clocks.push({ at: 28.0, c: s.clock() }) },
          { t: 35.0, do: (s) => clocks.push({ at: 35.0, c: s.clock() }) },
          { t: 50.0, do: (s) => clocks.push({ at: 50.0, c: s.clock() }) },
        ],
      });
      const lo = counts.filter((c) => c.stretch === 'laying-out');
      const ri = counts.filter((c) => c.stretch === 'rise');
      const he = counts.filter((c) => c.stretch === 'herring');
      ok(counts.length === 52 && lo.length === 34 && ri.length === 5 && he.length === 13,
        `onCount emitted 52 counts: laying-out=${lo.length}, rise=${ri.length}, herring=${he.length}`);
      const c0 = lo[0].heardAt;
      ok(Math.abs((ri[0].heardAt - c0) - 27333.333) < 1.0, `onCount rise[0] heardAt delta = ${(ri[0].heardAt - c0).toFixed(2)} ms (target 27333.33)`);
      ok(Math.abs((he[0].heardAt - c0) - 33466.667) < 1.0, `onCount herring[0] heardAt delta = ${(he[0].heardAt - c0).toFixed(2)} ms (target 33466.67)`);
      ok(Math.abs(lo[0].countSeconds - 0.8) < 1e-6 && Math.abs(ri[0].countSeconds - 184 / 5 / 30) < 1e-6 && Math.abs(he[0].countSeconds - 1.2 / 1.101) < 1e-6,
        `onCount countSeconds: lo=${lo[0].countSeconds.toFixed(4)}, rise=${ri[0].countSeconds.toFixed(4)}, herring=${he[0].countSeconds.toFixed(4)}`);
      ok(clocks[0].c.stretch === 'laying-out' && clocks[0].c.of === 34 && clocks[0].c.waiting === false, `clock() at 5s: ${clocks[0].c.stretch} ${clocks[0].c.count}/${clocks[0].c.of}`);
      ok(clocks[1].c.stretch === 'rise' && clocks[1].c.of === 5 && Math.abs(clocks[1].c.countSeconds - 1.226667) < 1e-4, `clock() at 28s: ${clocks[1].c.stretch} ${clocks[1].c.count}/${clocks[1].c.of}`);
      ok(clocks[2].c.stretch === 'herring' && clocks[2].c.of === 13 && Math.abs(clocks[2].c.countSeconds - 1.089918) < 1e-4, `clock() at 35s: ${clocks[2].c.stretch} ${clocks[2].c.count}/${clocks[2].c.of}`);
      ok(clocks[3].c.finished === true && endedId === 'top-herring', `finished & onEnd fired: finished=${clocks[3].c.finished}, onEnd=${endedId}`);
    }

    // 2. Test wait(), go(), clock().waiting, frozen count, go({by:'pulse'}), and late wait() cutoff
    {
      const counts = [], snaps = {};
      let hold1, go1, holdPulse, goPulse, holdJustBefore, holdTooLate;
      await m.renderOffline({
        duration: 20, sampleRate: 22050, arrangement: 'band',
        events: [
          { t: 0, do: (s) => {
            s.onCount((c) => counts.push({ stretch: c.stretch, count: c.count, heardAt: c.heardAt }));
            s.cue('top-herring', { from: 0, now: true });
          }},
          // Count 5 starts at 0.06 + 4*0.8 = 3.26s. wait() at 3.0s -> holds at 3.26s
          { t: 3.0, do: (s) => { hold1 = s.wait(); snaps.pending = s.clock(); } },
          { t: 4.0, do: (s) => { snaps.wait1 = s.clock(); } },
          { t: 5.0, do: (s) => { snaps.wait2 = s.clock(); } },
          // Go at 5.2s -> next count boundary is 3.26 + 3*0.8 = 5.66s
          { t: 5.2, do: (s) => { go1 = s.go(); } },
          { t: 6.0, do: (s) => { snaps.resumed = s.clock(); } },
          // Count 10 is at 9.66s, Count 11 at 10.46s -> wait() at 10.0s holds at 10.46s, go({by:'pulse'}) at 10.7s resumes at 10.86s
          { t: 10.0, do: (s) => { holdPulse = s.wait(); } },
          { t: 10.7, do: (s) => { goPulse = s.go({ by: 'pulse' }); } },
          // After 0.4s pulse wait, Count 14 is at 13.26s.
          // Call wait() at 13.10s (~136ms before 13.26s -> >= 50ms margin) -> holds at 13.26s; cancel it immediately at 13.15s!
          { t: 13.10, do: (s) => { holdJustBefore = s.wait(); s.go(); } },
          // Call wait() at 13.20s (runs at quantum 13.224s, 36ms before 13.26s -> < 50ms margin) -> finishes Count 14 and holds at Count 15 (14.06s)!
          { t: 13.20, do: (s) => { holdTooLate = s.wait(); } },
        ],
      });
      ok(Math.abs(hold1 - 3260) < 1.0, `wait() returned holdHeardAt = ${hold1.toFixed(1)} ms (expected 3260.0 ms)`);
      ok(snaps.pending.waitPending === true && snaps.pending.waiting === false, `before hold: waitPending=${snaps.pending.waitPending}, waiting=${snaps.pending.waiting}`);
      ok(snaps.wait1.waiting === true && snaps.wait1.count === 4 && snaps.wait2.waiting === true && snaps.wait2.count === 4,
        `during wait: count stayed frozen at 4 (at 4s: ${snaps.wait1.count}, at 5s: ${snaps.wait2.count})`);
      ok(Math.abs(go1 - 5660) < 1.0, `go() returned resumeHeardAt = ${go1.toFixed(1)} ms (expected 5660.0 ms)`);
      ok(snaps.resumed.waiting === false && snaps.resumed.count === 5, `after go(): waiting=${snaps.resumed.waiting}, count=${snaps.resumed.count}`);
      const c5 = counts.find((c) => c.count === 5);
      ok(c5 && Math.abs(c5.heardAt - 5660) < 1.0, `onCount count 5 resumed at ${c5?.heardAt?.toFixed(1)} ms (expected 5660.0 ms)`);
      ok(Math.abs(holdPulse - 10460) < 1.0 && Math.abs(goPulse - 10860) < 1.0,
        `go({by:'pulse'}) held at ${holdPulse.toFixed(1)} ms and resumed 1 pulse later at ${goPulse.toFixed(1)} ms`);
      ok(Math.abs(holdJustBefore - 13260) < 1.0, `wait() > 50ms before count held at ${holdJustBefore.toFixed(1)} ms (expected 13260.0 ms)`);
      ok(Math.abs(holdTooLate - 14060) < 1.0, `wait() < 50ms before count (36ms) rolled to next count at ${holdTooLate.toFixed(1)} ms (expected 14060.0 ms)`);
    }

    // 3. Test { memory: 'follow' } and setMemory() on top-herring
    {
      const r0 = await m.renderOffline({
        duration: 12, sampleRate: 22050, arrangement: 'band', memory: 0,
        events: [{ t: 0, do: (s) => s.cue('top-herring', { from: 0, now: true, memory: 'follow' }) }],
      });
      const rHigh = await m.renderOffline({
        duration: 12, sampleRate: 22050, arrangement: 'band', memory: 0.9,
        events: [{ t: 0, do: (s) => { s.setMemory(0.9); s.cue('top-herring', { from: 0, now: true, memory: 'follow' }); } }],
      });
      ok(rHigh.notes.length < r0.notes.length && rHigh.notes.some((n) => n.inst === 'band-bassclar'),
        `memory:'follow' thins top-herring (${r0.notes.length} notes at m=0 -> ${rHigh.notes.length} notes at m=0.9, bass kept)`);
    }

    // 4. Test existing onCount([7,4]) and onCount('herring') unchanged + piano arrangement + extensibility
    {
      const listCounts = [], voiceCounts = [];
      await m.renderOffline({
        duration: 10, sampleRate: 22050, arrangement: 'band',
        events: [{ t: 0, do: (s) => {
          s.onCount([7, 4], (c) => listCounts.push(`${c.count}/${c.of}`), { unit: 2 });
          s.onCount('herring', (c) => voiceCounts.push(`${c.count}/${c.of}`));
          s.cue('laying-out-certain', { from: 0, now: true });
        }}],
      });
      ok(listCounts.slice(0, 8).join(',') === '1/7,2/7,3/7,4/7,5/7,6/7,7/7,1/4', `existing onCount([7,4]) unchanged: ${listCounts.slice(0, 8).join(',')}`);
      ok(voiceCounts.length > 0 && voiceCounts[0] === '1/3', `existing onCount('herring') unchanged: ${voiceCounts.slice(0, 4).join(',')}`);

      const pianoTop = await m.renderOffline({
        duration: 50, sampleRate: 22050, arrangement: 'piano',
        events: [{ t: 0, do: (s) => s.cue('top-herring', { from: 0, now: true }) }],
      });
      const pianoRemade = await m.renderOffline({
        duration: 24, sampleRate: 22050, arrangement: 'piano',
        events: [{ t: 0, do: (s) => s.cue('herring-remade', { from: 0, now: true }) }],
      });
      ok(pianoTop.notes.length > 150 && pianoRemade.notes.length > 50,
        `'piano' arrangement plays top-herring (${pianoTop.notes.length} notes) and herring-remade (${pianoRemade.notes.length} notes)`);

      // Extensibility: 1-line chapter 3 stretch cue
      const ch3Counts = [];
      await m.renderOffline({
        duration: 68, sampleRate: 22050, arrangement: 'band',
        events: [{ t: 0, do: (s) => {
          s.defineCue('top-mooring-noor', { like: 'top-herring', stretches: ['laying-out', 'rise', 'herring', { id: 'mooring-noor', counts: 24, unit: 2, rate: 1, tail: 0, plan: 'mooring-noor' }] });
          s.onCount('top-mooring-noor', (c) => ch3Counts.push(c.stretch));
          s.cue('top-mooring-noor', { from: 0, now: true });
        }}],
      });
      const mn = ch3Counts.filter((x) => x === 'mooring-noor').length;
      ok(mn === 24 && ch3Counts.length === 76, `1-line chapter 3 stretch extension emitted 24 mooring-noor counts (total ${ch3Counts.length})`);
    }

    return checks;
  });

  await b.close();
  srv.close();

  let fail = 0;
  for (const c of res) {
    console.log(`  [${c.pass ? 'PASS' : 'FAIL'}] ${c.msg}`);
    if (!c.pass) fail++;
  }
  if (pageErrors.length) { console.log('PAGE ERRORS:', pageErrors); fail++; }
  console.log(`API TESTS: ${res.length - fail}/${res.length} passed, ${pageErrors.length} page errors.`);
  process.exit(fail ? 1 : 0);
})();
