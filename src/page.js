// The standalone page: a clip, a clock and a few keys on top of figure.js. Everything that knows about time is here.
import { createRenderer, prepareClip, stand, restPose, frame, place, GROUNDS, LOOKS, QUALITY } from './figure.js';
import { DANCES } from './dances.js';
const $ = i => document.getElementById(i), query = new URLSearchParams(location.search), PULSE = .4, CADENCES = [60, 25, 12.5, 8];
const tell = m => { if (parent !== window) parent.postMessage(m, '*'); };
const canvas = $('c'); let R, clip;
try { R = createRenderer(canvas, { now: () => performance.now() }); clip = prepareClip(JSON.parse($('motion').textContent)); } catch (e) { $('err').style.display = 'grid'; tell({ marking: 'failed', reason: String(e.message || e) }); throw e; }
const st = { t: 0, playing: true, memory: +(query.get('memory') || 0), look: LOOKS.includes(query.get('look')) ? query.get('look') : 'drawn', cadence: +query.get('cadence') || 12.5, stepped: query.get('stepped') === '1', id: query.get('dance'), parts: {}, range: null, token: 0, place: null, at: null, paint: 1, person: query.get('person'), ground: query.get('ground'), hideBadTracking: query.get('hide') === '1', zoom: +query.get('zoom') || 1, target: query.get('target') || 'lHand', group: +query.get('group') || 0, past: 0 };
const NAMES = 'pelvis,spine,chest,neck,head,nose,lShoulder,lElbow,lWrist,lHand,rShoulder,rElbow,rWrist,rHand,lHip,lKnee,lAnkle,lHeel,lToe,rHip,rKnee,rAnkle,rHeel,rToe'.split(',');
const takeAt = t => { let k = 0; for (const c of clip.cuts) if (t >= c - 1e-6) k++; return k; };
const D = () => DANCES[st.id] || {}, span = () => st.range || [0, clip.duration];
const views = new Map(), watched = new Map();
let mover = null, moverKey = ''; // a passage can begin at a given place and facing
const sample = t => { if (!st.at) return clip.sample(t); const key = JSON.stringify([st.at, span()[0]]); if (key !== moverKey) { moverKey = key; mover = clip.at(span()[0], st.at); } return mover(t); };
// one still camera for each take, or for the passage a host asked for
function cameraFor(k) {
  const aspect = canvas.width / canvas.height, from = D().from || 'rowD';
  if (st.place) { const q = sample(span()[0]).q, f = [18, 23].map(j => [q[j * 3], q[j * 3 + 1], q[j * 3 + 2]]); return place(st.place, [(f[0][0] + f[1][0]) / 2, 0, (f[0][2] + f[1][2]) / 2], aspect, from); }
  const seg = clip.segments[k], [a, b] = span(), key = [k, aspect.toFixed(3), a, b, st.id, st.group].join();
  if (!views.has(key)) { const e = clip.extent(Math.max(seg[0], a), Math.min(seg[1], b)); views.set(key, frame({ ...e, half: e.half + (st.group || D().company || D().partner ? .9 : 0), near: D().partner ? Math.max(e.near ?? 0, 1.5) : e.near, aspect, from })); }
  return views.get(key);
}
const close = (c, q) => { const i = NAMES.indexOf(st.target) * 3, d = c.z - q[i + 2]; return { ...c, tan: c.tan / st.zoom, x: q[i], shift: (q[i + 1] - c.y) / d }; };
// the other one, across from the first: the same passage half a turn round a point between them, a beat late, so a hand has a hand to go to
const middles = new Map();
function facing(t, a, b, k, o) { const s = clip.segments[k], lo = Math.max(a, s[0]), hi = Math.min(b, s[1]), key = [k, a, b, st.at && JSON.stringify(st.at)].join(); if (!middles.has(key)) { let x = 0, z = 0, fx = 0, fz = 0; for (let i = 0; i < 24; i++) { const q = sample(lerp2(lo, hi, (i + .5) / 24)).q; x += q[0] / 24; z += q[2] / 24; const lx = q[42] - q[57], lz = q[44] - q[59]; fx -= lz; fz += lx; } const n = Math.hypot(fx, fz) || 1; middles.set(key, [x + fx / n * o.apart, z + fz / n * o.apart]); } const m = middles.get(key); return stand(sample(Math.max(lo, t - o.late)), { turn: 180, about: m }); }
const lerp2 = (a, b, k) => a + (b - a) * k;
function doubt(d) { const o = {}; for (const k in d.doubt) o[k] = { ...d.doubt[k] }; for (const k in st.parts) o[k] = { kind: 'overworked', ...o[k], level: st.parts[k] }; return Object.keys(o).length ? o : undefined; }
function picture(t, sync) {
  const d = D(), person = st.person || d.person || 'berit', k = takeAt(t), cut = k ? clip.cuts[k - 1] : -9, [a, b] = span(), since = t - cut, figures = [], empty = d.empty ?? st.empty;
  let mem = st.memory; if (st.hideBadTracking) mem = Math.max(mem, .8 * (1 - Math.min(1, clip.confidence(t) / .7)));
  const fig = { id: 'one', person, outfit: st.person ? undefined : d.outfit, look: st.look, memory: mem, doubt: doubt(d), take: k, paint: st.paint };
  let c = cameraFor(k), dim = 1;
  if (empty) { const dark = Math.min(8, (b - a) / 3), u = (b - t - dark) / Math.min(3, dark); dim = u >= 1 ? 1 : u > 0 ? .03 + .97 * u * u : .03; } // the last eight seconds are almost black
  else if (since < 2 * PULSE && cut >= a + 1e-6) { // a cut: the last drawing held for a pulse, then its outline on bare ground for a pulse
    c = cameraFor(k - 1); const last = sample(cut - 1 / 30 - 1e-4);
    figures.push(since < PULSE ? { ...fig, pose: last, take: k - 1, hold: !sync } : { id: 'ghost', style: 'line', bare: true, alpha: .42, person, pose: last, take: k - 1 });
  } else {
    fig.pose = sample(t);
    if (d.lag) { const now = fig.pose, h = [now.q[0], now.q[2]]; fig.echoes = Array.from({ length: d.times || 1 }, (_, i) => { const p = sample(Math.max(clip.segments[k][0], a, t - d.lag * (i + 1) / (d.times || 1))); return stand(p, { x: h[0] - p.q[0], z: h[1] - p.q[2] }); }); }
    figures.push(fig);
    if (d.partner) figures.push({ ...fig, id: 'two', person: d.partner.person, outfit: d.partner.outfit, echoes: undefined, pose: facing(t, a, b, k, d.partner) });
    // the rest of the company: outlines, each entering a round after the one before
    const n = st.group || d.company || 0; for (let i = 1; i <= n; i++) { const u = t - i * (st.group ? 2 : 5) * PULSE; if (u < Math.max(a, clip.segments[k][0])) continue; figures.push({ id: 'c' + i, style: 'line', person: ['dancer', 'berit', 'ambrose'][i % 3], take: k, weight: .9, pose: stand(sample(u), { x: (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .95, z: -.35 * i, scale: [1, .97, 1.04][i % 3] }) }); }
    // earlier viewings stay underneath, up to three
    for (let i = 1; i <= Math.min(3, st.past); i++) figures.push({ id: 'p' + i, style: 'line', bare: true, person, take: k, alpha: .34 - .07 * i, weight: .7, pose: sample(Math.max(a, clip.segments[k][0], t - .12 * i)) });
  }
  if (st.zoom > 1 && figures[0]) c = close(c, figures[0].pose.q);
  R.setStage({ ground: st.ground ? GROUNDS[st.ground] || st.ground : GROUNDS[d.ground] || (st.look === 'red' ? '#dcd7cb' : GROUNDS.plain), lines: d.lines || ['floor'], tape: d.tape, pairs: d.pairs, dim });
  return R.render({ time: t, camera: c, figures, cadence: st.cadence, stepped: st.stepped, sync });
}
function fit() { const [w, h] = R.best(innerWidth, innerHeight); R.resize(w, h); } // about two pixels to one, so that small lines have clean edges, up to what the quality allows
// ---------- how much of the machine to use ----------
// The renderer starts at its top level. ?quality=low|standard|high|ultra, or the key q, asks for another.
const LEVELS = QUALITY.map(q => q.name);
{ const asked = query.get('quality'); if (LEVELS.includes(asked)) R.setQuality(asked); else if (asked && isFinite(+asked)) R.setQuality(+asked); }
// ---------- hands on ----------
const scrub = $('scrub'), mem = $('mem'); mem.value = st.memory; const bounds = () => { [scrub.min, scrub.max] = span(); }; bounds();
let idle; const wake = () => { document.body.classList.remove('idle'); clearTimeout(idle); idle = setTimeout(() => st.playing && document.body.classList.add('idle'), 2200); };
const setPlay = p => { st.playing = p; $('play').textContent = p ? 'stop' : 'go'; wake(); };
addEventListener('pointermove', wake); addEventListener('pointerdown', wake);
addEventListener('keydown', e => { wake(); if (e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key.toLowerCase();
  if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) setPlay(!st.playing); }
  if (k === 'd') $('dbg').hidden = !$('dbg').hidden;
  if (k === 'l') st.look = LOOKS[(LOOKS.indexOf(st.look) + 1) % LOOKS.length];
  if (k === 'q' && !e.repeat) R.setQuality((R.quality + 1) % LEVELS.length);
  if (k === 'c') st.cadence = CADENCES[(CADENCES.indexOf(st.cadence) + 1) % CADENCES.length];
  if (k === 's') st.stepped = !st.stepped;
  if (k === 'n') { const ids = [null, ...Object.keys(DANCES)]; st.id = ids[(ids.indexOf(st.id) + 1) % ids.length]; st.parts = {}; } });
addEventListener('keyup', e => { if (e.code === 'Space') e.preventDefault(); });
$('play').onclick = e => { setPlay(!st.playing); e.currentTarget.blur(); };
scrub.oninput = () => { st.t = +scrub.value; }; mem.oninput = () => { st.memory = +mem.value; };
// ---------- a host ----------
// in: play {token,id,memory,from,to,empty,place,at,look}, stop, memory {value[,part]}, paint {value}, time {value} ; out: ready, failed, done {token}
let external = null;
addEventListener('message', e => { const m = e.data; if (!m?.marking || e.source !== parent || parent === window) return;
  if (m.marking === 'play') { document.body.classList.add('hosted'); const a = Math.max(0, m.from ?? 0), b = Math.min(clip.duration, m.to ?? clip.duration), w = watched.get(m.id) || 0; watched.set(m.id, w + 1); Object.assign(st, { token: m.token, id: m.id, memory: m.memory ?? 0, range: [a, Math.max(a, b)], t: a, parts: {}, empty: !!m.empty, place: m.place || null, at: m.at || null, paint: m.paint ?? 1, playing: true, past: m.past ?? w }); if (LOOKS.includes(m.look)) st.look = m.look; external = m.time ?? null; bounds(); }
  if (m.marking === 'stop') { st.playing = false; st.token = 0; }
  if (m.marking === 'memory') { if (m.part) st.parts[m.part] = m.value; else st.memory = m.value; }
  if (m.marking === 'paint') st.paint = m.value;
  if (m.marking === 'quality') R.setQuality(m.value);
  if (m.marking === 'time') external = m.value; });
let last = 0, frames = 0, since = 0, worst = 0, redraws = 0; const cost = { sit: 0, read: 0, trace: 0, put: 0 };
function tick(now) { requestAnimationFrame(tick); const ms = last ? now - last : 16; last = now; const [a, b] = span();
  if (st.playing) { if (external != null) st.t = a + external; else st.t += Math.min(.1, ms / 1000); if (st.t >= b) { if (st.range) { st.t = b; st.playing = false; if (st.token) tell({ marking: 'done', token: st.token }); st.token = 0; } else st.t = 0; } }
  if (document.activeElement !== scrub || st.playing) scrub.value = st.t;
  fit(); const s = picture(st.t);
  redraws += s.redrawn; for (const k in cost) cost[k] += s.ms[k]; // a redraw is spread over two frames: the pose is set in one, the marks are made in the next
  frames++; since += ms; worst = Math.max(worst, ms); if (since > 500) { if (!$('dbg').hidden) $('dbg').textContent = `${(frames * 1000 / since).toFixed(0)} fps, slowest frame ${worst.toFixed(0)} ms\n${st.look}, marks renewed ${st.cadence} times a second${st.stepped ? ', stepped' : ''}\n${s.marks} marks, ${s.figures} figure(s), ${st.id || 'no dance id'}\n${canvas.width} x ${canvas.height}, ${st.t.toFixed(2)} s, doubt ${st.memory.toFixed(2)}, motion v${clip.version}\nquality ${LEVELS[R.quality]}, body seen at ${R.guideRows} rows${redraws ? `\neach redraw ${((cost.sit + cost.read + cost.put) / redraws).toFixed(1)} ms of script: pose ${(cost.sit / redraws).toFixed(1)}, read back ${(cost.read / redraws).toFixed(1)}, contours ${(cost.trace / redraws).toFixed(1)}, marks ${((cost.put - cost.trace) / redraws).toFixed(1)}` : ''}`; frames = since = worst = redraws = 0; for (const k in cost) cost[k] = 0; } }
$('dbg').hidden = query.get('debug') !== '1'; if (query.has('t')) st.t = Math.min(clip.duration, Math.max(0, +query.get('t')));
// a still: plays the moments before it, so that what is rubbed over is there to be seen
window.__marking = { st, R, clip, picture, DANCES, stand, place, frame, createRenderer, restPose, QUALITY };
window.__seek = (t, o = {}) => { Object.assign(st, o); st.playing = false; st.t = t; fit(); const n = o.steps ?? (st.memory > 0 || D().doubt ? 14 : 0); let s; for (let i = n; i >= 0; i--) s = picture(Math.max(span()[0], t - i * .08), true); scrub.value = t; return { ...s }; };
fit(); if (query.get('paused') === '1') { setPlay(false); window.__seek(st.t); if (!query.has('hold')) requestAnimationFrame(tick); } else { setPlay(true); requestAnimationFrame(tick); }
tell({ marking: 'ready' });
