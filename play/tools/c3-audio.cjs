// Audio-recording keyboard driver for chapter three (G1 look).
// Captures everything the game sends to Web Audio destination via AudioNode.prototype.connect BEFORE page load,
// plays chapter three painted by keyboard without screenshots (so audio has zero screenshot stalls),
// and writes <outPrefix>.webm and <outPrefix>.json (timestamped cue/act/round log).
//   node run.mjs tool play/tools/c3-audio.cjs '?chapter=3' /abs/path/out/c3-audio-restore 'door,egg cup,envelope,Hold her wrist,Give it,Restore' 500
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const D = path.resolve(__dirname, '../dist/index.html');
const [, , q = '?chapter=3', outPre = '/tmp/c3-audio', prefs = 'door,egg cup,envelope,Hold her wrist,Give it,Restore', most = '500'] = process.argv;
const P = prefs.split(',').filter(Boolean).map(x => new RegExp(x));

(async () => {
  const b = process.env.BROWSER_WS
    ? await chromium.connect(process.env.BROWSER_WS)
    : await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 860 } });
  const errs = [];
  p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GL Driver Message|READ-usage/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', e => errs.push('ERR ' + e.stack.slice(0, 600)));

  // Tap AudioNode.prototype.connect BEFORE navigation so every AudioContext and node is recorded from the first sound.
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
  });

  await p.goto('file://' + (process.env.DIST || D) + q);
  await p.waitForFunction(() => window.MARKING?.world, { timeout: 30000 });
  const w = t => p.waitForTimeout(t);
  const ev = (f, a) => p.evaluate(f, a);
  const key = async (k, ms = 60) => { await p.keyboard.down(k); await w(ms); await p.keyboard.up(k); };

  // Instrument sound cues and events with exact recording timestamps
  await ev(() => {
    const s = MARKING.world.sound;
    const L = window.__alog = [];
    const at = () => window.__rec?.t0 ? +((performance.now() - window.__rec.t0) / 1000).toFixed(2) : null;
    const origCue = s.cue.bind(s);
    s.cue = (id, o) => { L.push({ t: at(), kind: 'cue', id, o: o || null }); return origCue(id, o); };
    const origMake = s.make.bind(s);
    s.make = (kind, o) => { if (kind !== 'foot') L.push({ t: at(), kind: 'make', what: kind, level: o?.level ?? null }); return origMake(kind, o); };
    window.__markLog = (kind, detail) => L.push({ t: at(), kind, detail });
  });

  const t0 = Date.now();
  const T = () => ((Date.now() - t0) / 1000).toFixed(0) + 's';
  const down = {};
  const press = async (k, on) => { if (!!down[k] === on) return; down[k] = on; await p.keyboard[on ? 'down' : 'up'](k); };
  const clear = async () => { for (const k in down) await press(k, false); };

  if (await ev(() => !!document.getElementById('open'))) {
    await w(400);
    await key('Space');
    await w(400);
  }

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
      },
      fin: ww.finale && ww.finale.id, ft: ww.finale?.t ?? 0, over: M.over,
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

  const playPhrase = async id => {
    for (let i = 0; i < 6000; i++) {
      const s = await S(), B = s.bout;
      if (!B || B.id !== id || B.over) break;
      if (B.auto) { await w(100); continue; }
      if (B.state === 'place') { await clear(); await goto(B.place); await w(300); continue; }
      if (B.state === 'wind') {
        if (B.wind < 1) await press('ArrowLeft', true);
        else await press('ArrowLeft', false);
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
        if (e && B.c >= n - .25) {
          for (const prevK of ['ArrowLeft', 'ArrowRight', 'ArrowDown', 'Space']) {
            if (!down[prevK]) continue;
            if (e.key && K[e.key] === prevK && (e.do === 'press' || e.do === 'on')) continue;
            if (e.do === 'free' && K[e.key] === prevK) continue;
            await press(prevK, false);
          }
        }
        if (B.hang && e && B.hang.t > .4) {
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
      if (B.state === 'place') { await clear(); await goto(B.place); await w(250); continue; }
      if (B.state === 'ready') { await w(250); await key('Space', 60); await w(120); continue; }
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
        if (last !== 'gate-' + s.set) { last = 'gate-' + s.set; await ev(x => window.__markLog('gate', x), s.set); console.log(T(), 'gate', s.set); }
        await goto(s.gateTo); await w(250); continue;
      }
      if (s.fin) {
        if (dance !== s.fin) { dance = s.fin; await ev(x => window.__markLog('dance', x), s.fin); console.log(T(), 'dance', s.fin); }
        await w(180); continue;
      }
      dance = '';
      if (s.bout) {
        const B = s.bout;
        if (last !== B.id) { last = B.id; await ev(x => window.__markLog('bout', x), B.id); console.log(T(), 'round', B.id); }
        if (B.over || B.auto) { await w(180); continue; }
        if (B.k === 'phrase3') await playPhrase(B.id);
        else if (B.k === 'rope') await playRope(B.id);
        else if (B.k === 'post') await playPost(B.id);
        continue;
      }
      if (s.line && !s.held) {
        if (s.line !== last) {
          last = s.line;
          if (s.tags?.act || s.tags?.scene) {
            await ev(x => window.__markLog('tag', x), s.tags);
            // Let horn, knuckles, and hum sound out cleanly before advancing!
            if (s.tags.act === 'ship-horn') await w(2800);
            else if (s.tags.act === 'knuckles') await w(3600);
            else if (s.tags.act === 'fingers-fall') await w(3000);
            else if (s.tags.act === 'hum') await w(4500);
            else await w(500);
          }
        }
        await key('Space', 40); await w(160); continue;
      }
      if (s.ch.length) {
        const c = P.map(r => s.ch.find(c => r.test(c.t))).find(Boolean) || s.ch[0];
        const idx = s.ch.indexOf(c);
        if (last !== c.t) { console.log(T(), '>', c.t); await ev(x => window.__markLog('choice', x), c.t); }
        else if ((asked[c.t] = (asked[c.t] || 0) + 1) > 8) { console.log('STUCK'); break; }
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
    await w(4200);
  } catch (e) {
    console.log('FAIL', e.message.slice(0, 400));
  }

  // Stop MediaRecorder and extract webm bytes
  const info = await ev(async () => {
    const R = window.__rec;
    if (!R || !R.rec) return { none: R?.err || 'never joined output', log: window.__alog };
    await new Promise(done => { R.rec.onstop = done; R.rec.stop(); });
    const blob = new Blob(R.chunks, { type: 'audio/webm' });
    const u = new Uint8Array(await blob.arrayBuffer());
    let s = '';
    for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768));
    R.b64 = btoa(s);
    return {
      bytes: u.length, rate: R.rate, seconds: +((performance.now() - R.t0) / 1000).toFixed(1),
      state: R.tap.context.state, chars: R.b64.length, contexts: R.contexts, err: R.err,
      log: window.__alog,
    };
  });

  if (!info.none) {
    let b64 = '';
    for (let i = 0; i < info.chars; i += 600000) b64 += await ev(([i]) => window.__rec.b64.slice(i, i + 600000), [i]);
    fs.writeFileSync(outPre + '.webm', Buffer.from(b64, 'base64'));
  }
  const state = await ev(() => ({
    sure_mooring_noor: MARKING.tale.get('sure_mooring_noor'),
    mooring_noor: MARKING.tale.get('mooring_noor'),
    envelope: MARKING.tale.get('envelope'),
    over: MARKING.over,
  }));
  fs.writeFileSync(outPre + '.json', JSON.stringify({ q, prefs, state, errs, audio: { ...info, chars: undefined } }, null, 2));
  console.log('AUDIO DONE', outPre + '.webm', info.bytes || info.none, 'sec:', info.seconds, 'errs:', errs);
  await b.close();
})();
