// Plays the walking game from the street to the end of what can be played, in a headless Chrome of its own,
// with real key events (arrows, space, a number key only for an answer that has no place, M to mark a count),
// and records every time she moves while no direction key is held. It also tests the two dance starts:
// a count begins only once she has been walked onto the tape, a lean only once she has been walked up beside him.
//
//   serve the repository over http, then:
//   node play/check/walk-test.mjs "http://localhost:8000/play/dist/index.html?test=shop" /tmp/walk.json 660
//
// Read in the result: `why` ("the end" is a whole run), `errors` (page errors and warnings), `monitor.episodes`
// (kind "moved" with path:true and a few centimetres is the last half step at a thing; "placed" is a cut in the
// picture or a count going back to its tape; anything longer with no bout is her being walked, which must not happen),
// and `results["bout ..."]`. With SHOTS=1 in the environment it also keeps pictures beside the result. Needs Google Chrome and Node 22 or later. The page must stay visible or it stops drawing:
// the flags and the focus emulation below are what keep it so.
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const [url, out, maxS = '600', PORT = '9377'] = process.argv.slice(2);
const PROFILE = join(tmpdir(), `marking-walk-test-${PORT}`); // a profile of its own: never the user's Chrome profile
rmSync(PROFILE, { recursive: true, force: true }); mkdirSync(PROFILE, { recursive: true });
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`, '--no-first-run', '--no-default-browser-check', '--window-size=1452,941', '--mute-audio', '--enable-gpu', '--use-angle=metal', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', '--disable-features=CalculateNativeWinOcclusion', '--autoplay-policy=no-user-gesture-required', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const log = [], results = { placeless: [], noChange: [] }, errors = [], T0 = Date.now();
const note = (...a) => { const line = `[${((Date.now() - T0) / 1000).toFixed(1)}] ` + a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); log.push(line); };
let final = null, mon = null;
const finish = async (why) => { try { writeFileSync(out, JSON.stringify({ why, seconds: Math.round((Date.now() - T0) / 1000), results, monitor: mon, errors, final, log }, null, 1)); } catch (e) { console.error(e); } try { chrome.kill(); } catch {} process.exit(0); };
try {
  let target; for (let i = 0; i < 60 && !target; i++) { await sleep(250); try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); target = l.find(t => t.type === 'page'); } catch {} }
  if (!target) throw new Error('chrome did not start');
  const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((r, j) => { ws.onopen = r; ws.onerror = () => j(new Error('ws')); });
  let id = 0; const pend = new Map();
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { const [r, j] = pend.get(d.id); pend.delete(d.id); d.error ? j(new Error(d.error.message)) : r(d.result); } else if (d.method === 'Runtime.exceptionThrown') errors.push('exception: ' + String(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text).slice(0, 400)); else if (d.method === 'Runtime.consoleAPICalled' && (d.params.type === 'error' || d.params.type === 'warning')) errors.push(d.params.type + ': ' + d.params.args.map(a => a.value ?? a.description ?? '').join(' ').slice(0, 400)); };
  const send = (method, params = {}) => new Promise((r, j) => { pend.set(++id, [r, j]); ws.send(JSON.stringify({ id, method, params })); });
  const ev = async expr => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(String(r.exceptionDetails.exception?.description || r.exceptionDetails.text).slice(0, 300)); return r.result.value; };
  const KEYS = { left: ['ArrowLeft', 'ArrowLeft', 37], right: ['ArrowRight', 'ArrowRight', 39], down: ['ArrowDown', 'ArrowDown', 40], up: ['ArrowUp', 'ArrowUp', 38], space: [' ', 'Space', 32], m: ['m', 'KeyM', 77], tab: ['Tab', 'Tab', 9] }; for (let i = 0; i < 10; i++) KEYS[i] = [String(i), 'Digit' + i, 48 + i];
  const press = async k => { const [key, code, vk] = KEYS[k]; await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk }); };
  const release = async k => { const [key, code, vk] = KEYS[k]; await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk }); };
  const tap = async (k, ms = 90) => { await press(k); await sleep(ms); await release(k); };
  await send('Page.enable'); await send('Runtime.enable'); await send('Emulation.setFocusEmulationEnabled', { enabled: true }); await send('Page.bringToFront'); try { await send('Page.setWebLifecycleState', { state: 'active' }); } catch {} await send('Page.navigate', { url });
  let ready = false; for (let i = 0; i < 240 && !ready; i++) { await sleep(250); try { ready = await ev('!!(window.MARKING && MARKING.world && MARKING.world.b && MARKING.world.set)'); } catch {} }
  if (!ready) throw new Error('game did not load');
  await ev(`window.__errs = []; addEventListener('error', e => window.__errs.push(String(e.message) + ' @' + (e.filename || '').split('/').pop() + ':' + e.lineno + ':' + e.colno)); addEventListener('unhandledrejection', e => window.__errs.push('rejection ' + String(e.reason && e.reason.stack || e.reason).slice(0, 300))); 1`);
  // AUDIO=1: what the game sends to the loudspeakers is also recorded (webm, Opus), from the first sound to the end, and saved beside the result file
  if (process.env.AUDIO) await ev(`(() => { const join = AudioNode.prototype.connect, R = window.__rec = { chunks: [], rec: null }; AudioNode.prototype.connect = function (to, ...a) { const r = join.call(this, to, ...a); try { if (to instanceof AudioDestinationNode && !(this.context instanceof OfflineAudioContext)) { if (!R.rec) { const c = this.context; R.rate = c.sampleRate; R.tap = c.createMediaStreamDestination(); R.rec = new MediaRecorder(R.tap.stream, { mimeType: 'audio/webm;codecs=opus', audioBitsPerSecond: 192000 }); R.rec.ondataavailable = e => { if (e.data.size) R.chunks.push(e.data); }; R.rec.start(1000); R.t0 = performance.now(); } join.call(this, R.tap); } } catch (e) { R.err = String(e); } return r; }; return 1; })()`);
  const saveAudio = async () => { const info = await ev(`(async () => { const R = window.__rec; if (!R || !R.rec) return { none: R && R.err || 'the game never joined a sound to the output' }; await new Promise(done => { R.rec.onstop = done; R.rec.stop(); }); const b = new Blob(R.chunks, { type: 'audio/webm' }), u = new Uint8Array(await b.arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); R.b64 = btoa(s); return { bytes: u.length, rate: R.rate, seconds: Math.round((performance.now() - R.t0) / 1000), startedMsAfterMonitor: Math.round(R.t0 - window.__mon.t0), state: R.tap.context.state, chars: R.b64.length }; })()`); results.audio = info; if (info.none) return; let b64 = ''; for (let i = 0; i < info.chars; i += 600000) b64 += await ev(`window.__rec.b64.slice(${i}, ${i} + 600000)`); const file = out.replace(/\.json$/, '') + '-audio.webm'; writeFileSync(file, Buffer.from(b64, 'base64')); results.audio.file = file; };
  // the monitor: an episode is her moving while no direction key is, or has just been, held
  await ev(`(() => { const W = MARKING.world, b = W.b, M = window.__mon = { eps: [], cur: null, lastKey: 0, lx: b.x, lz: b.z, lset: W.set.id, frames: 0, t0: performance.now(), rooms: {}, sync: [], st: 0 };
    const ctx = () => ({ set: W.set.id, bout: W.bout ? W.bout.id : null, started: !!(W.bout && W.bout.started && W.bout.data.kind === 'count'), line: String(MARKING.line && MARKING.line.text || '').slice(0, 46) });
    const f = t => { M.frames++; M.t1 = t; const keyed = !!(W.keys.left || W.keys.right || W.keys.up || W.keys.down); if (keyed) M.lastKey = t; const set = W.set.id; const dt = t - (M.pt ?? t), R = M.rooms[set] ||= { frames: 0, ms: 0, over20: 0, over34: 0, worst: 0, walkFrames: 0, walkMs: 0, walkOver20: 0 }; M.pt = t; R.frames++; R.ms += dt; if (dt > 20) R.over20++; if (dt > 34) R.over34++; if (dt > R.worst) R.worst = Math.round(dt); if (keyed) { R.walkFrames++; R.walkMs += dt; if (dt > 20) R.walkOver20++; } /* frame times as the browser hands them to requestAnimationFrame, by place, and while a direction is held */
      if (W.bout && W.bout.data.kind === 'count' && t - M.st > 90) { M.st = t; let c = null; try { c = W.sound.counts(); } catch {} const rec = window.__rec; M.sync.push([Math.round(t - M.t0), rec && rec.t0 ? +((t - rec.t0) / 1000).toFixed(2) : null, W.bout.id, c == null ? null : +c.toFixed(2), +(W.bout.steps || 0).toFixed(2), W.bout.holding ? 1 : 0]); } /* in a count: the time, the time in the recording, the music's count and her steps, ten times a second */
      if (W.finale && t - M.st > 90) { M.st = t; let c = null, on = null; try { c = W.sound.counts(); on = W.sound.playing(); } catch {} const F = W.finale, rec = window.__rec; (M.finale ||= []).push([Math.round(t - M.t0), rec && rec.t0 ? +((t - rec.t0) / 1000).toFixed(2) : null, +(+F.t || 0).toFixed(2), F.c == null ? null : +(+F.c).toFixed(2), c == null ? null : +c.toFixed(2), on ? 1 : 0]); } /* in the watched dance at the end: its own clock, its own count, and the music's count */
      const dx = b.x - M.lx, dz = b.z - M.lz, d = Math.hypot(dx, dz);
      const close = () => { const c = M.cur; if (c) { M.eps.push({ kind: c.kind, ...c.ctx, from: +c.fx.toFixed(2), to: +b.x.toFixed(2), z: [+c.fz.toFixed(2), +b.z.toFixed(2)], dist: +c.dist.toFixed(2), secs: +((c.end - c.t) / 1000).toFixed(1), path: c.path }); M.cur = null; } };
      if (set !== M.lset) { close(); M.lset = set; }
      else if (d > .6) { close(); M.eps.push({ kind: 'placed', ...ctx(), from: +M.lx.toFixed(2), to: +b.x.toFixed(2), z: [+M.lz.toFixed(2), +b.z.toFixed(2)], dist: +d.toFixed(2), keyed }); }
      else { const free = !keyed && t - M.lastKey > 450; if (free && d > .0012) { if (!M.cur) M.cur = { kind: 'moved', ctx: ctx(), fx: M.lx, fz: M.lz, t, dist: 0, path: false }; M.cur.dist += d; M.cur.end = t; if (W.path) M.cur.path = true; } else if (M.cur && (keyed || t - M.cur.end > 300)) close(); }
      M.lx = b.x; M.lz = b.z; requestAnimationFrame(f); }; requestAnimationFrame(f); })()`);
  const SNAP = `(() => { const M = window.MARKING, W = M.world, b = W.b, B = W.bout, a = W.amb; return { set: W.set.id, x: +b.x.toFixed(2), z: +b.z.toFixed(2), face: +(b.face || 0).toFixed(2), path: !!W.path, line: M.line ? { text: String(M.line.text || '').slice(0, 60), held: !!M.line.held } : null, waiting: !!(M.line && !M.line.held), gate: M.gate ? { to: M.gate.to ?? null, door: !!M.gate.door } : null, seated: !!W.seated, part: W.part || null, choices: M.choices.filter(c => !c.learned).map(c => ({ text: c.text.slice(0, 44), at: c.at || null, x: c.at && W.spot(c.at) ? +W.spot(c.at).x.toFixed(2) : null, do: c.do, decision: !!c.decision, away: !!c.away })), bout: B ? { id: B.id, kind: B.data.kind, started: !!B.started, x0: B.x0 ?? null, held: !!B.held, holding: !!B.holding, p: +(B.p || 0).toFixed(2), placed: B.placed || 0, over: B.over || null, steps: +(B.steps || 0).toFixed(1), auto: !!B.auto } : null, onTape: !!W.onTape, amb: a ? +a.x.toFixed(2) : null, ambZ: a ? +a.z.toFixed(2) : null, over: !!M.over, foot: [...document.querySelectorAll('.choice,.quiet')].map(e => e.tagName[0] + '.' + e.className + ': ' + e.textContent), slip: (document.getElementById('words') || {}).textContent || '', hints: (W.hints || []).map(h => h.word + (h.key ? ' [' + h.key + ']' : '')), nearest: W.nearest() || null, bounds: W.set.bounds }; })()`;
  const snap = () => ev(SNAP);
  const seenSets = {}, shot = async name => { if (!process.env.SHOTS) return; try { const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: 72 }); writeFileSync(out.replace(/\.json$/, '') + '-' + name.replace(/[^\w-]+/g, '_') + '.jpg', Buffer.from(r.data, 'base64')); } catch {} }; // SHOTS=1 keeps pictures of each place, each dance start and each dancer placed
  const DEBUG2 = `(async () => { const W = MARKING.world, b = W.b, rec = [], u = b.update, f0 = window.__mon.frames, t0 = W.t; let raf = 0; requestAnimationFrame(() => raf++); b.update = function (dt, want) { rec.push({ dt: +dt.toFixed(4), want }); return u.call(this, dt, want); }; await new Promise(r => setTimeout(r, 400)); b.update = u; return { updates: rec.length, first: rec[0], monitorFrames: window.__mon.frames - f0, rafFired: raf, gameSeconds: +(W.t - t0).toFixed(3), errs: window.__errs, vis: document.visibilityState }; })()`;
  const DEBUG = `(() => { const W = MARKING.world, b = W.b; return { keys: W.keys, v: [+b.vx.toFixed(2), +b.vz.toFixed(2)], path: W.path, touching: W.touching || null, hold: W.hold ? W.hold.t : null, busy: W.busy, task: b.task ? Object.keys(b.task) : null, edge: W.edge, carry: W.carry || null, pauseHidden: document.getElementById('pause').hidden, active: document.activeElement && document.activeElement.tagName, focus: document.hasFocus(), line: MARKING.line && { text: MARKING.line.text.slice(0, 50), tags: MARKING.line.tags, held: MARKING.line.held }, wet: W.set.wet(b.x), walkW: b.walkW, pose: typeof b.pose === 'string' ? b.pose : null }; })()`;
  const sig = s => JSON.stringify([s.set, s.line?.text, s.line?.held, s.choices.map(c => c.text), s.gate, s.bout?.id, s.over]);
  const waitChange = async (s0, ms) => { const g = sig(s0), t0 = Date.now(); while (Date.now() - t0 < ms) { await sleep(80); const s = await snap(); if (sig(s) !== g) return s; } return null; };
  async function walkToX(x, tol = .25, maxMs = 30000, stop, quiet) {
    let s = await snap(); if (Math.abs(s.x - x) <= tol) return s; const k = x < s.x ? 'left' : 'right', set = s.set, t0 = Date.now(); let lastX = s.x, still = 0; await press(k);
    try { while (Date.now() - t0 < maxMs) { await sleep(50); s = await snap(); if (s.set !== set) break; if (k === 'left' ? s.x <= x + tol * .5 : s.x >= x - tol * .5) break; if (stop && stop(s)) break; if (!quiet && s.waiting) await tap('space'); if (Math.abs(s.x - lastX) < .002) { if (++still > 30) { note('  cannot go further than x=' + s.x + ' towards ' + x, await ev(DEBUG), await ev(DEBUG2)); break; } } else still = 0; lastX = s.x; } } finally { await release(k); }
    await sleep(750); return snap(); }
  const brief = s => ({ x: s.x, z: s.z, face: s.face, path: s.path, onTape: s.onTape, hints: s.hints, slip: s.slip.slice(0, 90), bout: s.bout && { started: s.bout.started, held: s.bout.held, holding: s.bout.holding, p: s.bout.p, placed: s.bout.placed, steps: s.bout.steps, over: s.bout.over } });

  async function testCount(s0) {
    const x0 = s0.bout.x0, r = { x0, atStart: brief(s0) }; await sleep(1500); let s = await snap(); r.afterWaiting = { movedByHerself: +(s.x - s0.x).toFixed(2), ...brief(s) };
    const [lo, hi] = s.bounds, dir = x0 + 1.7 < hi - .15 ? 1 : -1;
    if (Math.abs(s.x - x0) < .7) { await walkToX(x0 + dir * 1.6, .1, 8000, null, true); s = await snap(); r.walkedOff = brief(s); }
    let x1 = s.x; await tap('space', 300); await sleep(1500); s = await snap(); r.spaceOffTheTape = { moved: +(s.x - x1).toFixed(2), ...brief(s) };
    x1 = s.x; await press('space'); await sleep(1600); s = await snap(); await release('space'); r.holdSpaceOffTheTape = { moved: +(s.x - x1).toFixed(2), ...brief(s) }; await sleep(600);
    await walkToX(x0, .2, 8000, null, true); await sleep(900); s = await snap(); r.walkedOntoTape = brief(s);
    // walk off again and press space while still walking, more than a metre away
    await press(dir > 0 ? 'right' : 'left'); const t0 = Date.now(); while (Date.now() - t0 < 4000) { await sleep(40); s = await snap(); if (Math.abs(s.x - x0) > 1.2) break; } await tap('space', 120); await sleep(300); s = await snap(); r.spaceWhileWalkingAway = brief(s); await release(dir > 0 ? 'right' : 'left'); await sleep(800); s = await snap(); r.afterLettingGoAway = brief(s);
    await walkToX(x0, .2, 8000, null, true); await sleep(900); s = await snap(); r.backOnTape = brief(s);
    await press('space'); await sleep(2600); s = await snap(); r.holdSpaceOnTape = brief(s); await release('space'); await sleep(900); return r; }

  async function testLean(s0) {
    const r = { amb: s0.amb, ambZ: s0.ambZ, place: +(s0.amb + .92).toFixed(2), atStart: brief(s0) }; await sleep(1500); let s = await snap(); r.afterWaiting = { movedByHerself: +(s.x - s0.x).toFixed(2), ...brief(s) };
    const [lo, hi] = s.bounds, place = s.amb + .92, far = place + 2.3 < hi - .1 ? place + 2.3 : Math.max(lo + .2, place - 3.2);
    await walkToX(far, .1, 9000, null, true); s = await snap(); r.walkedAway = brief(s);
    await tap('space', 700); await sleep(700); s = await snap(); r.spaceFromAfar = brief(s);
    await tap('down', 180); await sleep(900); s = await snap(); r.downFromAfar = brief(s);
    // walk back with the key held past the edge of "beside", and look before letting go
    await press(far > place ? 'left' : 'right'); const t0 = Date.now(); while (Date.now() - t0 < 9000) { await sleep(40); s = await snap(); if (Math.abs(s.x - place) < .5) break; } r.besideWithKeyStillHeld = brief(s); await release(far > place ? 'left' : 'right');
    await sleep(120); s = await snap(); r.justLetGo = brief(s); await sleep(1600); s = await snap(); r.settled = { ...brief(s), offPlace: +(s.x - (s.amb + .92)).toFixed(2), offZ: +(s.z - s.ambZ).toFixed(2) };
    // hold, then walk away while holding
    await press('space'); await sleep(1500); s = await snap(); r.holding1_5s = brief(s); await press('right'); await sleep(1100); s = await snap(); r.walkedAwayWhileHolding = brief(s); await release('right'); await release('space'); await sleep(600);
    s = await snap(); await walkToX(s.amb + .92, .45, 8000, null, true); await sleep(1500); s = await snap(); r.settledAgain = { ...brief(s), offPlace: +(s.x - (s.amb + .92)).toFixed(2) };
    await press('space'); const ps = []; let done = false, t1 = Date.now(); while (Date.now() - t1 < 9000) { await sleep(500); s = await snap(); if (!s.bout || s.bout.id !== s0.bout.id || s.bout.over) { done = true; break; } ps.push(s.bout.p); } await release('space');
    r.holdToTheEnd = { finished: done, p: ps, kneel: await ev('[+MARKING.world.b.want.kneel.toFixed(2), +MARKING.world.amb.want.kneel.toFixed(2)]') }; return r; }

  // placing the dancers: she is walked to each empty cross by the keys, and space is held there
  async function playPlace(s0) {
    const P = `(() => { const W = MARKING.world, B = W.bout; if (!B || B.data.kind !== 'place') return null; const c = W.company, who = B.want ? B.want.who : []; return { i: B.i, who, xs: who.map(n => +c[n].x.toFixed(2)), held: !!B.held, over: B.over || null, here: B.here || null, x: +W.b.x.toFixed(2) }; })()`, r = { steps: [] };
    for (let k = 0; k < 12; k++) { const q = await ev(P); if (!q || q.over || !q.who.length) break; await walkToX(q.xs[0], .15, 15000, null, true); await sleep(500); const q1 = await ev(P); if (!q1) break; const t0 = Date.now(); let q2 = q1; await press('space'); while (Date.now() - t0 < 12000) { await sleep(250); q2 = await ev(P); if (!q2 || q2.i !== q1.i || q2.over) break; } await release('space'); const justAfter = await snap(); await sleep(2500); const after = await snap(); await shot('placed-' + q.i);
      r.steps.push({ i: q.i, who: q.who, crosses: q.xs, walkedFrom: q.x, stoodAt: q1.x, here: q1.here, placed: !q2 || q2.i !== q1.i || !!q2.over, xWhenPlaced: justAfter.x, xLater: after.x }); for (let n = 0; n < 10; n++) { const w2 = await snap(); if (!w2.waiting) break; await tap('space'); await sleep(450); } }
    return r; }
  // TINT=1: in each place, the same frame drawn with the room's light put on by the graphics card (twice, to show nothing else moves) and then by hand, and the three compared
  const TINT = `(() => { const W = MARKING.world, cv = document.getElementById('stage'), g = cv.getContext('2d'), grab = () => g.getImageData(0, 0, cv.width, cv.height).data, cmp = (a, b) => { let n = 0, max = 0, over2 = 0; for (let i = 0; i < a.length; i++) { const d = Math.abs(a[i] - b[i]); if (d) { n++; if (d > max) max = d; if (d > 2) over2++; } } return { differing: n, max, over2 }; }; const was = W.byHand; W.byHand = false; W.render(); W.render(); const a1 = grab(); W.render(); const a2 = grab(); W.byHand = true; W.render(); const b = grab(); W.byHand = was; W.render(); return { values: a1.length, cardTwice: cmp(a1, a2), cardAgainstHand: cmp(a2, b), look: !!W.set.look, dress: !!W.set.dress, onCard: !!(W.figB && W.figB.light) }; })()`;
  const tested = {};
  async function handleBout(s) {
    const B = s.bout; if (!tested[B.id]) { tested[B.id] = 1; note(`BOUT ${B.id} (${B.kind}) begins, she is at x=${s.x}`); await shot('bout-' + B.id); try { results['bout ' + B.id] = B.kind === 'count' ? await testCount(s) : B.kind === 'lean' ? await testLean(s) : B.kind === 'place' ? await playPlace(s) : { kind: B.kind, note: 'marked with M, not played' }; } catch (e) { results['bout ' + B.id] = { error: String(e.message) }; } }
    s = await snap(); if (!s.bout || s.bout.id !== B.id) return;
    if (s.bout.kind === 'count') { if (!s.bout.started && !s.onTape) { await walkToX(s.bout.x0, .2, 8000, null, true); await sleep(600); } await tap('m'); note('  marked it with M'); const t0 = Date.now(); while (Date.now() - t0 < 60000) { await sleep(300); const q = await snap(); if (!q.bout || q.bout.id !== B.id) return; if (q.waiting) await tap('space'); } note('  count did not end after M'); await tap('m'); }
    else if (s.bout.kind !== 'lean') { await tap('m'); note('  marked it with M'); const t0 = Date.now(); while (Date.now() - t0 < 90000) { await sleep(300); const q = await snap(); if (!q.bout || q.bout.id !== B.id) return; if (q.waiting) await tap('space'); } note('  ' + s.bout.kind + ' did not end after M'); }
    else { await press('space'); const t0 = Date.now(); while (Date.now() - t0 < 9000) { await sleep(400); const q = await snap(); if (!q.bout || q.bout.id !== B.id) break; } await release('space'); const q = await snap(); if (q.bout && q.bout.id === B.id) { await tap('m'); await sleep(1500); } } }

  const chosen = new Map();
  async function handleChoices(s) {
    const K = c => s.set + '|' + c.text, by = (a, b) => (chosen.get(K(a)) || 0) - (chosen.get(K(b)) || 0), spots = s.choices.filter(c => c.x != null && !c.away).sort(by);
    if (s.seated) { for (const c of spots) { chosen.set(K(c), (chosen.get(K(c)) || 0) + 1); let q = s; for (let n = 0; n < 14; n++) { q = await snap(); if (q.part === c.at || q.nearest === c.at) break; await tap('right'); await sleep(260); } note(`seated: "${c.text}" at ${c.at}; attending to ${q.part} (nearest ${q.nearest}); foot: ${q.foot.join(' | ').slice(0, 200)}`); if (sig(q) !== sig(s)) return; await press('space'); const ch = await waitChange(q, 4500); await release('space'); if (ch) return; results.noChange.push({ set: s.set, seated: true, at: c.at, text: c.text, part: q.part, foot: q.foot }); note('  no change after holding space'); } }
    else for (const c of spots) { chosen.set(K(c), (chosen.get(K(c)) || 0) + 1); const far = Math.abs(s.x - c.x) > .7, lab = s.foot.find(f => f.includes(c.text.slice(0, 20))) || ''; note(`choice at ${c.at} (x=${c.x}, she is at ${s.x}): "${c.text}" shown as ${lab.slice(-12)}`);
      if (far) { const x1 = s.x; await tap(String(s.choices.indexOf(c) + 1)); await sleep(900); const q = await snap(); if (q.path || Math.abs(q.x - x1) > .05) { results.numberKeyWalked = (results.numberKeyWalked || []).concat({ text: c.text, moved: +(q.x - x1).toFixed(2), path: q.path }); note('  !! the number key moved her'); } if (sig(q) !== sig(s)) { note('  !! the number key took a far choice'); return; } }
      let s1 = await walkToX(c.x, .2); if (sig(s1) !== sig(s)) return;
      if (c.do === 'hold' || c.decision) { await press('space'); const ch = await waitChange(s1, 4500); await release('space'); if (ch) return; } else { await tap('space'); if (await waitChange(s1, 4000)) return; }
      s1 = await snap(); results.noChange.push({ set: s.set, at: c.at, text: c.text, x: s1.x, nearest: s1.nearest, foot: s1.foot }); note('  no change after space there'); }
    const free = s.choices.filter(c => c.x == null && !c.away).sort(by);
    if (free.length) { const c = free[0], n = s.choices.indexOf(c) + 1; chosen.set(K(c), (chosen.get(K(c)) || 0) + 1); await tap('space'); const viaSpace = await waitChange(s, 1500); results.placeless.push({ set: s.set, text: c.text, at: c.at, spaceWorked: !!viaSpace, foot: s.foot }); note(`placeless answer "${c.text}"${c.at ? ' (at: ' + c.at + ', no such place)' : ''}: space ${viaSpace ? 'took it' : 'did nothing'}`); if (viaSpace) return; await tap(String(n)); if (await waitChange(s, 3000)) return; note('  number key ' + n + ' did nothing either'); }
    const away = s.choices.find(c => c.away); if (away) { note(`walking away for "${away.text}"`); const t = s.x - 2.2 > s.bounds[0] ? s.x - 2.2 : s.x + 2.2; await walkToX(t, .1, 8000, q => sig(q) !== sig(s)); } }

  let last = '', same = 0, guard = 0;
  while (Date.now() - T0 < +maxS * 1000) {
    const s = await snap(); final = s; const g = sig(s) + '|' + s.x; if (g === last) same++; else { same = 0; last = g; }
    if (guard % 25 === 0) { const vis = await ev('document.visibilityState'); if (vis !== 'visible') { note('page was ' + vis + ': bringing it to the front'); await send('Page.bringToFront'); } }
    if (!seenSets[s.set] && !s.waiting) { seenSets[s.set] = 1; await shot('place-' + s.set); if (process.env.TINT) try { (results.tint ||= {})[s.set] = await ev(TINT); } catch (e) { (results.tint ||= {})[s.set] = String(e.message); } }
    if (s.over) { note('THE END reached'); await shot('end'); break; } if (same > 60) { note('STUCK', s); break; } if (++guard > 4000) break;
    if (s.bout && !s.bout.over) { await handleBout(s); continue; }
    if (s.waiting) { await tap('space'); await sleep(380); continue; }
    if (s.gate && s.gate.to != null) { note(`asked to walk to x=${s.gate.to} in ${s.set} (she is at ${s.x}); foot: ${s.foot.join(' | ')}`); await walkToX(s.gate.to, .1, 40000, q => !q.gate || q.gate.to !== s.gate.to); continue; }
    if (s.gate && s.gate.door) { const d = await ev(`MARKING.world.spot('shop-door').x`); note(`asked to go out by the door at x=${d}; foot: ${s.foot.join(' | ')}`); await walkToX(d, .2); const q = await snap(); await tap('space'); await waitChange(q, 4000); continue; }
    if (s.choices.length) { await handleChoices(s); continue; }
    await sleep(300);
  }
  final = await snap(); mon = await ev(`(() => { const M = window.__mon; const rooms = {}; for (const [k, R] of Object.entries(M.rooms)) rooms[k] = { seconds: Math.round(R.ms / 1000), fps: R.ms ? Math.round(R.frames / (R.ms / 1000)) : null, over20ms: R.over20, over34ms: R.over34, worstMs: R.worst, walkingFps: R.walkMs ? Math.round(R.walkFrames / (R.walkMs / 1000)) : null, walkingOver20ms: R.walkOver20, walkingFrames: R.walkFrames }; return { fps: Math.round(M.frames / ((M.t1 - M.t0) / 1000)), rooms, episodes: M.eps, sync: M.sync, finale: M.finale || [] }; })()`);
  if (process.env.AUDIO) try { await saveAudio(); } catch (e) { results.audio = 'not saved: ' + e.message; }
  results.figure = await ev(`(() => { const W = MARKING.world; try { return { quality: W.figA && W.figA.R && W.figA.R.quality, canvas: [document.getElementById('stage').width, document.getElementById('stage').height] }; } catch (e) { return String(e); } })()`);
  await finish(final.over ? 'the end' : 'stopped');
} catch (e) { note('ERROR ' + (e.stack || e.message)); try { mon = null; } catch {} await finish('error'); }
