// Verification of piano arrangement, whole tune (625 pulses), mooring-together, tempoMap clock(), and score.sound() pause/mute/stop.
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const scoreDir = path.resolve(__dirname, '../repo/score');

(async () => {
  const srv = http.createServer((q, r) => {
    const u = q.url.split('?')[0];
    if (u === '/') { r.setHeader('content-type', 'text/html'); return r.end('<!doctype html>'); }
    r.setHeader('content-type', 'text/javascript');
    const f = path.join(scoreDir, u);
    try { r.end(fs.readFileSync(f)); } catch { r.statusCode = 404; r.end(); }
  }).listen(0);

  const b = await chromium.connect(process.env.BROWSER_WS);
  const url = `http://localhost:${srv.address().port}/`;
  const errs = [];

  async function runOne(fn, arg) {
    const p = await b.newPage();
    p.on('pageerror', (e) => errs.push(String(e)));
    await p.goto(url);
    const res = await p.evaluate(fn, arg);
    await p.close();
    return res;
  }

  const out = { piano: {}, whole: {}, together: {}, remadeClock: [], soundControl: {}, stretches: [] };

  // 1. Piano arrangement across every Chapter 3 cue
  const pianoCues = [
    ['mooring-noor-certain', 24, { from: 0, now: true }],
    ['mooring-noor-remade', 27, { from: 0, now: true }],
    ['learn-mooring-noor-slow', 28, { cue: 'learn-mooring-noor', from: 0, now: true, rate: 0.75 }],
    ['learn-mooring-noor-full', 22, { cue: 'learn-mooring-noor', from: 0, now: true, rate: 1 }],
    ['table-tap', 19.2, { from: 0, now: true }],
    ['mooring-certain', 22, { from: 0, now: true }],
    ['mooring-together', 22, { from: 0, now: true }],
  ];
  out.piano = await runOne(async (cues) => {
    const m = await import('/score.js');
    const S = {};
    for (const f of ['chapter1.js', 'company.js']) Object.assign(S, (await import('/samples/' + f)).default);
    const res = {};
    for (const [label, dur, opt] of cues) {
      const cueName = opt.cue || label;
      const r = await m.renderOffline({
        arrangement: 'piano', duration: dur, sampleRate: 22050, recordings: S,
        events: [{ t: 0, do: (s) => s.cue(cueName, opt) }],
      });
      const insts = {}, v2Insts = {};
      let v2Count = 0;
      for (const n of r.notes) {
        insts[n.inst] = (insts[n.inst] || 0) + 1;
        if (n.voice === 2) { v2Count++; v2Insts[n.inst] = (v2Insts[n.inst] || 0) + 1; }
      }
      const L = r.buffer.getChannelData(0), R = r.buffer.getChannelData(1);
      let peak = 0;
      for (let i = 0; i < L.length; i++) { const a = Math.max(Math.abs(L[i]), Math.abs(R[i])); if (a > peak) peak = a; }
      res[label] = { notes: r.notes.length, v2Count, v2Insts, insts, peak: +peak.toFixed(4) };
    }
    return res;
  }, pianoCues);

  // 2. Whole tune (performance & flood) in band and piano (one page per render to keep memory tiny)
  for (const arr of ['band', 'piano']) {
    for (const cueName of ['performance', 'flood']) {
      out.whole[`${arr}_${cueName}`] = await runOne(async ({ arr, cueName }) => {
        const m = await import('/score.js');
        const S = {};
        for (const f of ['chapter1.js', 'company.js']) Object.assign(S, (await import('/samples/' + f)).default);
        const r = await m.renderOffline({
          arrangement: arr, duration: 254, sampleRate: 22050, recordings: S,
          events: [{ t: 0, do: (s) => s.cue(cueName, { from: 0, now: true }) }, { t: 250.2, do: (s) => s.silence(1.5) }],
        });
        const inCycle = r.notes.filter((n) => n.pulse <= 624);
        const endChordPulses = [...new Set(r.notes.filter((n) => n.pulse === 624).map((n) => n.inst))];
        const v2 = inCycle.filter((n) => n.voice === 2);
        const v2Insts = {};
        for (const n of v2) v2Insts[n.inst] = (v2Insts[n.inst] || 0) + 1;
        const maxCyclePulse = inCycle.reduce((a, n) => Math.max(a, n.pulse), -1);
        return { notesIn625: inCycle.length, maxCyclePulse, wholeTunePulses: maxCyclePulse + 1, pulse624Insts: endChordPulses, v2NotesIn625: v2.length, v2Insts };
      }, { arr, cueName });
    }
  }

  // 3. mooring-together, remade clock(), STRETCHES, and score.sound() control
  const misc = await runOne(async () => {
    const m = await import('/score.js');
    const S = {};
    for (const f of ['chapter1.js', 'company.js']) Object.assign(S, (await import('/samples/' + f)).default);
    const out = { stretches: Object.keys(m.STRETCHES), together: {}, remadeClock: [], soundControl: {} };

    // mooring-together
    {
      const r = await m.renderOffline({
        arrangement: 'band', duration: 22, sampleRate: 22050, recordings: S,
        events: [{ t: 0, do: (s) => s.cue('mooring-together', { from: 0, now: true }) }],
      });
      const insts = {};
      for (const n of r.notes) insts[n.inst] = (insts[n.inst] || 0) + 1;
      out.together = { notes: r.notes.length, insts };
    }

    // remade clock()
    {
      const snaps = [];
      const times = [1.0, 6.0, 7.0, 12.0, 17.0, 18.0, 22.0];
      await m.renderOffline({
        arrangement: 'band', duration: 24, sampleRate: 22050, recordings: S,
        events: [
          { t: 0, do: (s) => s.cue('mooring-noor-remade', { from: 0, now: true }) },
          ...times.map((tm) => ({ t: tm, do: (s) => { const c = s.clock(); snaps.push({ t: tm, pulse: c ? +c.pulse.toFixed(2) : null, rate: c ? +c.rate.toFixed(4) : null, period: c ? +c.period.toFixed(3) : null }); } })),
        ],
      });
      out.remadeClock = snaps;
    }

    // ship-horn & hum mute/pause/stop
    for (const kind of ['ship-horn', 'hum']) {
      const rNorm = await m.renderOffline({ arrangement: 'band', duration: 3.0, recordings: S, events: [{ t: 0.1, do: (s) => s.sound(kind) }] });
      const rMute = await m.renderOffline({ arrangement: 'band', duration: 3.0, recordings: S, events: [{ t: 0, do: (s) => s.setMuted(true) }, { t: 0.1, do: (s) => s.sound(kind) }] });
      const rStop = await m.renderOffline({ arrangement: 'band', duration: 3.0, recordings: S, events: [{ t: 0.1, do: (s) => s.sound(kind) }, { t: 0.8, do: (s) => s.sound(kind, { stop: true }) }] });
      const rPause = await m.renderOffline({ arrangement: 'band', duration: 3.0, recordings: S, events: [{ t: 0.1, do: (s) => s.sound(kind) }, { t: 0.8, do: (s) => s.pause({ now: true }) }] });
      const rmsAfter = (buf, t0) => {
        const L = buf.getChannelData(0), R = buf.getChannelData(1), i0 = Math.floor(t0 * buf.sampleRate);
        let s = 0, n = 0;
        for (let i = i0; i < L.length; i++) { s += L[i] * L[i] + R[i] * R[i]; n += 2; }
        return Math.sqrt(s / Math.max(1, n));
      };
      out.soundControl[kind] = {
        normRms15: +rmsAfter(rNorm.buffer, 1.5).toFixed(5),
        muteRmsAll: +rmsAfter(rMute.buffer, 0.0).toFixed(6),
        stopRms15: +rmsAfter(rStop.buffer, 1.5).toFixed(6),
        pauseRms15: +rmsAfter(rPause.buffer, 1.5).toFixed(6),
      };
    }

    return out;
  }, null);

  Object.assign(out, misc);
  console.log(JSON.stringify({ errors: errs, ...out }, null, 2));
  await b.close();
  srv.close();
  if (errs.length) process.exit(1);
})();
