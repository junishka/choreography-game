// The trial: Herring, tracked frames 1165 to 1589, on the square. Left, the figure the game draws today, by the game's own code (World.drawBerit). Right, the same joints as a modelled figure.
import { World } from '../../../play/src/world.js';
import { Motion, Body } from '../../../play/src/body.js';
import { Drawn, prepare } from '../../../play/src/drawn.js';
import { Passage } from '../../../play/src/passage.js';
import { SETS2 } from '../../../play/src/chapter2-sets.js';
import { poseAt, FROM, TO, FPS } from '../../../play/src/clip.js';
import { ART } from '../../../play/src/art.js';
import { TUNE } from '../../../play/src/tuning.js';
import { place as cameraFor, CAST } from '../../../src/figure.js';
import { Skeleton, restJoints, unit, clamp, lerp } from './skeleton.js';
import { pieces, Pieces, G } from './shape.js';
import { build, carry } from './model.js';
import { Coat, POINTS } from './coat.js';
import { Ink } from './ink.js';

const $ = id => document.getElementById(id), image = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('no picture: ' + src)); i.src = src; }), Q = new URLSearchParams(location.search);
const art = '../../../play/art/', [raw, picture, wash] = await Promise.all([fetch('../../../motion/motion.json').then(r => r.json()), image(art + 'chapter2/tram-terminus.jpg'), image(art + 'gen/box-wash.webp')]);
const set = SETS2['tram-terminus']; ART.wash = { ready: true, img: wash }; prepare(raw);
const NEAR = { game: 168, nearer: 300 }; // dots of the page to the metre where she stands. The game's own, in a window of 1440 by 860, is 168 on the square

// ---------- today's: the game's world with nothing in it but her ----------
const w = Object.create(World.prototype), m = new Motion(raw); Object.assign(w, { m, set, passage: new Passage(m), b: new Body(m, { seed: 1 }), figB: new Drawn('berit', 'berit'), coat: { on: 0 }, art: {}, cuts: 0, solid: 0, t: 0, cam: 0, S: 168, F: 600, carry: null, lamp: null, props: {} });
w.at = function (z) { const S = this.set, V = this.view(), s = V.S * S.size(z), vp = S.middle, c = V.x(vp); return { S: s, x: x => c + (x - vp) * s, y: (y, q) => this.F - y * s + z * V.S * .28 + (q - z) * s * .28 }; }; // as in chapter2.js, for a square seen in depth
w.lampInHand = () => false;
const place = { x: set.dance.x, z: set.box[3], ref: FROM, turn: 0, scale: 1 }, tracked = new Float32Array(m.n * 3);
function stand(f) { const p = poseAt(w, f, place, tracked), b = w.b; b.pose.set(tracked); b.clip = { f, place }; b.x = p.x; b.z = p.z; b.gy = 0; b.heading = b.face = w.passage.heading(b.pose); b.walkW = b.runW = 0; return p; } // the same as wearClip in clip.js, without the way into it

// ---------- modelled: the same joints ----------
const count = TO - FROM + 1, joints = (i, q) => { const p = poseAt(w, FROM + i, place, q); for (let k = 0; k < q.length; k += 3) { q[k] = q[k] / 1000; q[k + 1] /= 1000; q[k + 2] /= 1000; } return p; };
const bones = new Skeleton(raw.joints, count, joints), here = new Float32Array(m.n * 3), rest = bones.frames(restJoints(raw.joints)), t0 = performance.now(), model = build(rest), tModel = performance.now() - t0, ink = new Ink(model, rest);
const fall = await Coat.whole(rest, count, t => { joints(t, here); return bones.frames(here, t); }, k => { $('how').textContent = Math.round(k * 100) + ' of 100'; });
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), look = set.look, inkOf = hex(look.ink), lightOf = hex(look.light);
const inRoom = (c, warm = 0) => c.map((v, i) => Math.min(1, Math.max(v, inkOf[i]) * (1 - look.much + look.much * lightOf[i]) * .965 * (1 + warm * [.045, .012, -.04][i]))); // the square's light on a colour, the arithmetic of among() in world.js
const three = ([dark, flat, light], a = .20, b = .40, c = .80) => { const D = hex(dark), F = hex(flat), L = hex(light); return [inRoom(mix(F, L, a), 1), inRoom(mix(F, D, b)), inRoom(mix(F, D, c), -.6)]; };
const c = CAST.berit, stuffs = [null, three(c.over), three([c.over[0], c.over[2], c.over[2]], 0, .45, .85), three(c.shirt), three(c.flesh, .32, .30, .58), [inRoom(mix(hex(c.hair), [.45, .36, .32], .16), 1), inRoom(mix(hex(c.hair), [.08, .06, .06], .22)), inRoom(mix(hex(c.hair), [.05, .04, .05], .55))], three(c.under), three(c.shoes, .35, .4, .8), [inRoom(mix(hex(c.hair), [.62, .52, .47], .55), 1), [0, 0, 0], [0, 0, 0]]];
const colours = { lit: [], shade: [], cast: [], ink: hex('#211e20'), ground: inRoom(hex(set.paper)) }; for (let i = 0; i < 9; i++) { const s = stuffs[i] || [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; colours.lit.push(...s[0]); colours.shade.push(...s[1]); colours.cast.push(...s[2]); }
// The lamps. The one that lights her stands on the far pavement at pixel 798 of the picture, its flame at row 558: on the floor that is 1.4 to 5 m to the left of her and 4 m behind. The next to the right is ten metres away
const lamp = { x: set.at_(798, 765), y: 3.76, z: (765 - set.f) / (set.k * .28) };
const lights = p => { const dx = lamp.x - p.x; return { key: unit([clamp(dx, -3.2, -1.7), 3.3, 1.7]) /* brought round to her front: with the lamp strictly behind her she would be all shade */ }; };
const P = new Pieces(G.count), M = new Float32Array(17 * 12), sheet = new Float32Array(POINTS * 3), HIGH = 2.64, WIDE = 2.9, FOOT = .87; /* a little taller than today's canvas (2.45): with an arm straight up her fingers were cut off */
function modelled(g, V, f, p, untimed) {
  const h = Math.min(1600, Math.ceil(V.S * TUNE.zoom * HIGH * Math.max(1.6, Math.min(2, devicePixelRatio || 1)) / 160) * 160), wd = Math.round(h * WIDE / HIGH / 16) * 16, i = f - FROM; ink.size(wd, h); // as finely as today's; in few sizes, or every step nearer would mean new pictures to draw on
  for (let k = 0; k < here.length; k += 3) { here[k] = tracked[k] / 1000 - p.x; here[k + 1] = tracked[k + 1] / 1000; here[k + 2] = tracked[k + 2] / 1000 - p.z; }
  const R = bones.frames(here, i); pieces(R, P); carry(model.inverse, R, M); const u = clamp(i * 2, 0, fall.n - 1.001), a = u | 0, t = u - a, A = fall.A, n = POINTS * 3; for (let k = 0, x = a * n, y = x + n; k < n; k++) sheet[k] = A[x + k] + (A[y + k] - A[x + k]) * t;
  const x = V.x(p.x) - WIDE * V.S / 2, y = V.y(0, p.z) - HIGH * V.S * FOOT, L = lights(p), dots = h / (HIGH * V.S); ink.draw(R, P.d, { bones: M, sheet, at: [p.x, 0, p.z], cam: cameraFor({ x: .5, y: FOOT, height: 1.68 / HIGH }, [0, 0, 0], wd / h), key: L.key, untimed, colours, floor: set.shade * .92, stay: [-(x + w.cam * w.S) * dots, (y + HIGH * V.S - w.F) * dots] });
  g.imageSmoothingQuality = 'high'; g.drawImage(ink.canvas, x, y, WIDE * V.S, HIGH * V.S);
}

// ---------- the page ----------
const S = { f: +(Q.get('f') || FROM), play: Q.get('play') !== '0', speed: 1, over: Q.has('over'), near: Q.has('near'), wipe: clamp(+(Q.get('wipe') || .5)), only: null };
const away = []; for (let i = 0; i < count; i++) { const p = joints(i, here); away.push(p.x); } const path = away.map((_, i) => { let s = 0, q = 0; for (let d = -30; d <= 30; d++) { const g = Math.exp(-d * d / 260), k = clamp(i + d, 0, count - 1); s += away[k] * g; q += g; } return s / q; }); // the picture follows her, slowly
const views = {}; function panel(id) { const cv = $(id), r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), v = views[id] ||= { cv, g: cv.getContext('2d') }; if (v.w !== r.width || v.h !== r.height || v.d !== d) { Object.assign(v, { w: r.width, h: r.height, d }); cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); } return v; }
function ground(v) { const g = v.g, k = w.S / set.k; g.setTransform(v.d, 0, 0, v.d, 0, 0); g.globalAlpha = 1; g.fillStyle = set.paper; g.fillRect(0, 0, v.w, v.h); g.imageSmoothingQuality = 'high'; g.drawImage(picture, -(79 / set.k + w.cam) * w.S, w.F - set.f * k, set.wide * k, 1125 * k); }
const Sum = () => ({ cpu: 0, n: 0, gpu: 0, m: 0 }), sums = { a: Sum(), b: Sum(), tint: Sum() }, shown = {};
const bgl = w.figB.c.getContext('webgl2'), bt = Q.has('noclock') ? null : bgl.getExtension('EXT_disjoint_timer_query_webgl2'), waiting = []; // the card's own clock on today's figure: the same measure as for the modelled one
function drawA(v, p, V) { let q = null; if (bt && waiting.length < 6) { q = bgl.createQuery(); bgl.beginQuery(bt.TIME_ELAPSED_EXT, q); } const t = performance.now(); w.g = v.g; w.drawBerit(v.g, V, null, null, 0); sums.a.cpu += performance.now() - t; sums.a.n++; if (q) { bgl.endQuery(bt.TIME_ELAPSED_EXT); waiting.push(q); } while (waiting.length && bgl.getQueryParameter(waiting[0], bgl.QUERY_RESULT_AVAILABLE)) { const o = waiting.shift(); sums.a.gpu += bgl.getQueryParameter(o, bgl.QUERY_RESULT) / 1e6; sums.a.m++; bgl.deleteQuery(o); } }
function drawB(v, p, V, f) { const t = performance.now(); modelled(v.g, V, f, p); sums.b.cpu += performance.now() - t; sums.b.n++; ink.timed(ms => { sums.b.gpu += ms; sums.b.m++; }); }
function camera(v, f) { w.W = v.w; w.H = v.h; w.d = v.d; w.S = NEAR[S.near ? 'nearer' : 'game'] * (Q.get('s') || 1); const i = clamp(f - FROM, 0, count - 1), a = i | 0, x = lerp(path[a], path[Math.min(a + 1, count - 1)], i - a); w.cam = x - v.w / 2 / w.S; w.F = v.h * (S.near ? .885 : .84) - (905 - set.f) / set.k * w.S + (Q.get('y') || 0) * w.S; } // for a look at her face: ?near&s=2.6&y=1.25 in the address
function draw(f) {
  const v = panel('a'); camera(v, f); const p = stand(f), V = w.at(p.z); ground(v);
  if (!S.over) { if (S.only !== 'b') drawA(v, p, V); const u = panel('b'); camera(u, f); const U = w.at(p.z); ground(u); if (S.only !== 'a') drawB(u, p, U, f); return; }
  const g = v.g, at = S.wipe * v.w; g.save(); g.beginPath(); g.rect(0, 0, at, v.h); g.clip(); if (at > 1) drawA(v, p, V); g.restore(); g.save(); g.beginPath(); g.rect(at, 0, v.w - at, v.h); g.clip(); if (at < v.w - 1) drawB(v, p, V, f); g.restore(); $('line').style.left = at + 'px'; }
let last = null, frames = 0, since = 0, rate = 0, late = 0; const ms = v => v == null || !isFinite(v) ? '…' : v.toFixed(2);
function tell() { const A = sums.a, B = sums.b, line = (s, k) => `drawing asked for in <i>${ms(s.cpu / s.n)}</i> ms, the graphics chip busy <i>${s.m ? ms(s.gpu / s.m) : k ? '…' : 'not told'}</i> ms${shown[k] ? `, one after another without a pause <i>${ms(shown[k])}</i> ms, all told` : ''}`; $('ca').innerHTML = 'today: ' + line(A, 'a'); $('cb').innerHTML = 'modelled: ' + line(B, 'b');
  $('cc').innerHTML = `frame ${Math.floor(S.f)} · ${rate ? rate.toFixed(0) + ' pictures a second' : ''} · averages since the page opened or the view changed · ${model.faces.toLocaleString('en')} faces, made in ${(tModel / 1000).toFixed(1)} s · her coat: ${fall.cost.toFixed(2)} ms a step if it were worked out as she goes (here once, at load)` + (shown.a ? '' : ' · <button id="finish" style="padding:3px 8px 1px;font-size:12px">Measure without a pause</button>'); const b = $('finish'); if (b) b.onclick = finish; }
const clear = () => { sums.a = Sum(); sums.b = Sum(); };
// Each figure alone, every third frame of the dance one after the other without a pause, and only at the end waiting until the card has done them all. The best of three: whatever else the machine is doing can only make it slower.
// The card's own clock, beside it, says more: between two pictures the chip rests and runs slowly, and it counts what other programs have it do meanwhile
async function finish() {
  const was = { ...S }; S.busy = true; S.over = false; const v = panel('a'), one = new Uint8Array(4), sync = gl => { gl.finish(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, one); }, page = document.createElement('canvas'), g = page.getContext('2d'); page.width = v.cv.width; page.height = v.cv.height; const cards = { a: () => { sync(bgl); const l = w.figB.light?.gl; if (l) sync(l); }, b: () => sync(ink.gl) };
  for (const k of ['a', 'b']) { let best = 1e9; for (let turn = 0; turn < 3; turn++) { let n = 0; cards[k](); const t = performance.now(); for (let f = FROM; f <= TO; f += 3, n++) { camera(v, f); const p = stand(f), V = w.at(p.z); w.t += .041; g.setTransform(v.d, 0, 0, v.d, 0, 0); w.g = g; if (k === 'a') { w.figB.was = false; /* made whole and at once, as after a cut: otherwise it is handed over a frame or two later, and in a run without a pause most of them would never be made */ w.drawBerit(g, V, null, null, 0); } else modelled(g, V, f, p, true); } cards[k](); best = Math.min(best, (performance.now() - t) / n); await new Promise(r => setTimeout(r, 60)); } shown[k] = best; }
  Object.assign(S, was, { busy: false }); last = null; tell(); return { ...shown }; }
function tick(now) { requestAnimationFrame(tick); if (S.busy) return; const dt = last == null ? 0 : Math.min(.1, (now - last) / 1000); last = now; w.t += dt; if (S.play) { S.f += dt * FPS * S.speed; if (S.f >= TO) { S.f = FROM; w.cuts++; } $('bar').value = S.f; } draw(S.f); frames++; since += dt; if (since > .5) { rate = frames / since; frames = since = 0; tell(); } }
const press = (id, on) => $(id).setAttribute('aria-pressed', on), show = () => { $('two').classList.toggle('over', S.over); $('line').hidden = $('nameR').hidden = !S.over; press('side', !S.over); press('over', S.over); press('far', !S.near); press('near', S.near); $('play').textContent = S.play ? 'Stop' : 'Play'; clear(); shown.a = shown.b = null; };
$('play').onclick = () => { S.play = !S.play; $('play').textContent = S.play ? 'Stop' : 'Play'; }; $('bar').oninput = e => { S.f = +e.target.value; S.play = false; $('play').textContent = 'Play'; w.cuts++; }; $('speed').onchange = e => { S.speed = +e.target.value; }; $('side').onclick = () => { S.over = false; show(); }; $('over').onclick = () => { S.over = true; show(); }; $('far').onclick = () => { S.near = false; show(); }; $('near').onclick = () => { S.near = true; show(); };
{ const wipe = e => { if (S.over && (e.buttons || e.type === 'pointerdown')) { const r = $('left').getBoundingClientRect(); S.wipe = clamp((e.clientX - r.left) / r.width); } }; $('left').addEventListener('pointerdown', wipe); $('left').addEventListener('pointermove', wipe); }
addEventListener('keydown', e => { if (e.target.tagName === 'SELECT') return; if (e.key === ' ') { e.preventDefault(); $('play').click(); } if (e.target.id !== 'bar' && /^Arrow(Left|Right)$/.test(e.key)) { S.play = false; $('play').textContent = 'Play'; S.f = clamp(Math.round(S.f) + (e.key === 'ArrowLeft' ? -1 : 1), FROM, TO); $('bar').value = S.f; } });
show(); $('wait').hidden = true; window.TRIAL = { S, w, ink, draw, sums, shown, finish, fall, model, bones, show, rate: () => rate, head: () => { const p = stand(S.f), V = w.at(p.z), h = bones.frames(here, S.f - FROM).head.o; return [V.x(p.x + h[0]), V.y(h[1] + .03, p.z + h[2])]; }, ready: true }; requestAnimationFrame(tick);
