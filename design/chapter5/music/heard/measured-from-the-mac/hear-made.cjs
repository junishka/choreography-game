// node hear-made.cjs <path to play/src/chapter5-air.js> <out prefix> <scene> [scene…]
// Chapter five's made sounds and its breath, from the game's own code, rendered without the game: in the Chrome that is already running (BROWSER_WS, default ws://127.0.0.1:9333/marking). It starts no browser and opens no window.
// Scenes: bell lift click doors buzz tape cry (one sound each, as sound5 plays it) | lift-shuts (the click and the doors together, as chapter5.js plays them)
//         breath-berit breath-sunniva breath-six (four breaths at the learning pace, told every frame as the game tells them) | breath-hang (Berit: a breath out, held full 2 s at the top, then on)
// Writes <prefix><scene>.f32 (stereo float, 44100) and, where ffmpeg is there, <prefix><scene>.mp3. What is heard is what goes to the speakers beside the music: through the kit's own gain and compressor.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const [, , mod, pre, ...scenes] = process.argv, dir = path.dirname(path.resolve(mod));
(async () => {
  const srv = http.createServer((q, r) => { const u = q.url.split('?')[0]; if (u === '/') { r.setHeader('content-type', 'text/html'); return r.end('<!doctype html>'); } r.setHeader('content-type', 'text/javascript'); try { r.end(fs.readFileSync(u === '/air.js' ? mod : path.join(dir, u))); } catch { r.statusCode = 404; r.end(); } }).listen(0);
  const b = await chromium.connect(process.env.BROWSER_WS || 'ws://127.0.0.1:9333/marking'), cx = await b.newContext(), p = await cx.newPage(); p.on('console', m => console.log('[page]', m.text())); p.on('pageerror', e => console.log('[err]', e)); await p.goto(`http://localhost:${srv.address().port}/`);
  for (const scene of scenes) {
    const r = await p.evaluate(async scene => {
      const m = await import('/air.js'), SR = 44100, PD = .4 / .75 /* one pulse at the learning pace, seconds */, one = /^breath/.test(scene) ? null : scene;
      const len = one ? (one === 'cry' ? 6.5 : 3.5) : scene === 'breath-hang' ? 9 * PD * 2 + 3 : 9 * PD * 4 + 1, off = new OfflineAudioContext(2, Math.ceil(len * SR), SR);
      const c = new Proxy(off, { get(t, k) { if (k === 'state') return 'running'; const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; } }), w = { sound: { score: { context: c } } }, jobs = [];
      const at = (t, f) => jobs.push(off.suspend(Math.max(0, Math.round(t * SR / 128) * 128 / SR)).then(() => { f(); off.resume(); }));
      at(0, () => m.air(w)); /* the kit, and its gain opening */
      if (one === 'lift-shuts') at(.3, () => { m.sound5(w, 'click'); m.sound5(w, 'doors'); }); else if (one) at(.3, () => m.sound5(w, one));
      else { const who = scene === 'breath-hang' ? 'berit' : scene.slice(7), B = m.breathOf(w, who); for (let t = .3; t < len - .4; t += 1 / 60) { let q = (t - .3) / PD, move = 1; if (scene === 'breath-hang') { const top = 9; if (q > top && q < top + 2 / PD) { q = top; move = 0; } else if (q >= top + 2 / PD) q -= 2 / PD; } q %= 9; const way = q < 5 ? 'out' : 'in', u = q < 5 ? q / 5 : (q - 5) / 4; at(t, () => B.at(way, u, move)); } }
      const buf = await off.startRendering(); await Promise.all(jobs); const n = buf.length, a = new Float32Array(n * 2), L = buf.getChannelData(0), R = buf.getChannelData(1); for (let i = 0; i < n; i++) { a[2 * i] = L[i]; a[2 * i + 1] = R[i]; }
      const u8 = new Uint8Array(a.buffer), parts = []; for (let i = 0; i < u8.length; i += 3e6) { let s = ''; const k = u8.subarray(i, i + 3e6); for (let j = 0; j < k.length; j += 8192) s += String.fromCharCode.apply(0, k.subarray(j, j + 8192)); parts.push(btoa(s)); } return { parts, len };
    }, scene);
    const f = pre + scene + '.f32'; fs.writeFileSync(f, Buffer.concat(r.parts.map(x => Buffer.from(x, 'base64'))));
    const mp3 = spawnSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'f32le', '-ar', '44100', '-ac', '2', '-i', f, '-b:a', '192k', pre + scene + '.mp3']).status === 0; console.log(scene, r.len.toFixed(1) + ' s', mp3 ? 'f32 and mp3' : 'f32 only');
  }
  await cx.close(); await b.close(); srv.close();
})();
