// Who is in chapter two, and how everybody besides Berit, Ambrose and Pell is drawn:
// Casimir (his own person in ../../src/figure.js), Casimir through the store's glass (reusing his renderer),
// the studio mirror (one shared WebGL2 renderer for both reflections), and the porters and crowd (same hand: line, wash, room light and paper tooth).
import { PEOPLE, OUTFITS, createRenderer, place } from '../../src/figure.js';
import { Drawn } from './drawn.js';
import { Tint } from './tint.js';
import { drawWalker } from './figure.js';
import { canvas, shape, line, mix, clamp, smooth, rng, INK } from './draw.js';
import { ART, ok } from './art.js';
import { TUNE } from './tuning.js';

const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), pal = (...a) => a.map(hex);
export const PAINTED = ['Casimir', 'Pell'];
const porter = (scale, bulk, tunic, flesh, hair, o = {}) => {
  const sock = o.shoe || '#b8b3a7', g0 = clamp(bulk * .92, .90, 1.28), g1 = clamp(bulk * .88, .88, 1.20), bun = o.hair === 'grip';
  return {
    scale,
    look: { flesh, tone: tunic, under: '#3a444d', top: tunic, hairTone: hair, shoe: sock, sock: 1, cuff: 1, coat: 0, bulk, ...o },
    person: {
      ...PEOPLE.berit,
      girth: [g0, g1], belly: bulk > 1.25 ? .48 : bulk > 1.15 ? .18 : 0, line: bulk > 1.25 ? 1.08 : 1.0,
      bun: bun ? 1 : 0, crop: bun ? 0 : 1, flat: bun ? 0 : 1, beard: o.beard ? 1 : 0,
      wear: [.28, .98, 1.05], tunic: [-.03, -.04], open: [.07, .28], fringe: [1, 0, 1, 0], temple: bun ? 1.0 : 1.15,
      hair: hex(hair),
      flesh: pal(mix(flesh, '#28150d', .38), flesh, mix(flesh, '#fff1dd', .18)),
      cloth: pal('#232b33', '#38424b', '#55616b'),
      shirt: pal(mix(tunic, '#141d22', .34), tunic, mix(tunic, '#f2f0e8', .22)),
      over: pal('#333333', tunic, '#aaaaaa'),
      shoe: pal(mix(sock, '#2a2620', .36), sock, mix(sock, '#ffffff', .20)),
      face: { browW: o.beard ? 1.45 : bun ? 1.05 : 1.22, arch: bun ? .95 : .78, pale: o.pale ?? 0, ...(o.beard && { tache: 1 }) },
      outfit: { coat: 0, apron: 0, shoes: 1 },
    },
  };
};
const G = '#768f88', B = '#748799'; /* muted hospital cotton tunics, sage-green or dusty slate-blue; in their socks */
export const PEOPLE2 = {
  // grey practice clothes, silver swept hair, dark brows, lean dancer's carriage, barefoot. Out of doors, CasimirOut below: a long dark coat and shoes
  Casimir: { scale: 1.06, person: PEOPLE.casimir },
  Wen: porter(.93, .92, B, '#d5ae86', '#24201f', { shoe: '#9e9b93' }), Mags: porter(.95, 1.22, G, '#deb699', '#ad7d54', { hair: 'grip', shoe: '#afa99d', pale: .62 }), Oskar: porter(1.15, 1.42, G, '#d09f7e', '#463325', { neck: 1.22, beard: true, shoe: '#9f9b92' }),
  Porter1: porter(1.02, 1, G, '#8c5f44', '#221c1a', { shoe: '#a6a198' }), Porter2: porter(.98, 1.12, B, '#e1baa0', '#87482d', { hair: 'grip', shoe: '#aea99e', pale: .58 }), Porter3: porter(1.06, 1.05, B, '#c4936e', '#302521', { shoe: '#97948e' }), Porter4: porter(.96, .95, G, '#744e3b', '#1e1918', { hair: 'grip', shoe: '#aba69b' }), Porter5: porter(1.0, 1.2, B, '#dfbda2', '#7d776f', { shoe: '#a09c93', pale: .52 }),
};
export const PORTERS = ['Wen', 'Mags', 'Oskar', 'Porter1', 'Porter2', 'Porter3', 'Porter4', 'Porter5'];
const PORTER_IDX = new Map(PORTERS.map((n, i) => [n, i]));
PEOPLE2.CasimirOut = { ...PEOPLE2.Casimir, person: { ...PEOPLE.casimir, outfit: OUTFITS.casimir.street } };
// Ambrose at the age he was, for the seven who dance in the square: the other six are REMEMBERED in company.js
export const YOUNG_AMBROSE = { top: '#bba578', under: '#6d6147', flesh: '#e3b795', hairTone: '#5b4632', tone: '#bba578', shoe: '#e3b795', cuff: .9, coat: 0, bulk: 1.25, neck: 1.15, beard: true, edge: '#f3ead2', ink: '#5b4337' };

// ---- the crowd: muted rainy-evening coats, soft hats, bags (kept cool and subdued so Berit's warm plum coat reads among them) ----
const COATS = ['#474f5c', '#4f4d48', '#3e4a4c', '#5e564a', '#444b56', '#3c414a', '#60615d', '#434f45'], HATS = [null, '#575249', null, '#3b404b', '#5e6056', null, '#48565d', null], BAGS = [null, '#58483c', null, null, '#7a7768', null, '#38444e'], SKIN = ['#d9b69a', '#b58468', '#cfa184', '#7f5946', '#e0bfa6'], HAIR = ['#2d2521', '#654a36', '#9e9b94', '#7c563a', '#211d1c'];
export const passer = i => ({ flesh: SKIN[i * 3 % 5], tone: COATS[i * 5 % 8], under: '#31363e', hairTone: HAIR[i * 2 % 5], shoe: '#252324', cuff: 1, coat: 1, bulk: .95 + i * 7 % 5 * .07, hat: HATS[i % 8], hatKind: i % 3, bag: BAGS[i % 7], hair: i % 4 === 1 ? 'grip' : 0 });
export const OLD_MAN = { ...passer(2), tone: '#655a4c', hairTone: '#d4d0c7', hat: '#4d443c', hatKind: 2, bag: null, cake: 1 };

// ---- single-pass transparent wet-brush watercolour & cold-press paper overlay (zero canvas copies, source-atop) ----
let WASH_OVER = null;
function washOverlay() {
  if (WASH_OVER) return WASH_OVER;
  const n = 256, c = canvas(n, n), g = c.getContext('2d'), r = rng(19);
  for (let i = 0; i < 46; i++) {
    const x = r() * n, y = r() * n, rx = 32 + r() * 68, ry = 42 + r() * 92, dark = r() < .58, m = Math.max(rx, ry);
    const gr = g.createRadialGradient(x, y, 4, x, y, m);
    gr.addColorStop(0, dark ? `rgba(38,26,20,${.07 + r() * .07})` : `rgba(255,248,232,${.07 + r() * .08})`);
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    for (const [ox, oy] of [[0, 0], [n, 0], [-n, 0], [0, n], [0, -n]]) {
      g.save(); g.translate(x + ox, y + oy); g.scale(rx / m, ry / m);
      g.fillStyle = gr; g.beginPath(); g.arc(0, 0, m, 0, 7); g.fill(); g.restore();
    }
  }
  for (let i = 0; i < 1200; i++) {
    const x = r() * n, y = r() * n, d = r() < .62;
    g.fillStyle = d ? `rgba(34,26,20,${.025 + r() * .035})` : `rgba(255,248,234,${.018 + r() * .025})`;
    g.fillRect(x, y, 1 + r() * 1.4, 1 + r() * 1.4);
  }
  return WASH_OVER = c;
}
const multHex = (h1, h2, much) => {
  if (!h1 || !h2 || h1[0] !== '#' || h2[0] !== '#') return h1;
  const a = parseInt(h1.slice(1), 16), b = parseInt(h2.slice(1), 16);
  const ch = s => { const x = (a >> s) & 255, y = (b >> s) & 255; return Math.round(x * (1 - much + much * (y / 255))); };
  return '#' + ((1 << 24) + (ch(16) << 16) + (ch(8) << 8) + ch(0)).toString(16).slice(1);
};
const tintedLooks = new WeakMap();
function litLook(look, L, crowd) {
  if (!L) return look;
  let m = tintedLooks.get(look); if (!m) tintedLooks.set(look, m = new Map());
  const key = L.light + '|' + L.much + '|' + (crowd ? 1 : 0);
  let out = m.get(key);
  if (!out) {
    const k = L.much * (crowd ? .88 : .76);
    out = { ...look };
    for (const f of ['flesh', 'tone', 'under', 'top', 'hairTone', 'shoe', 'hat', 'bag']) if (out[f]) out[f] = multHex(out[f], L.light, k);
    m.set(key, out);
  }
  return out;
}

// ---- Casimir seen through the store's glass: the real painted figure, reusing his renderer (zero extra WebGL2 contexts) ----
const STUDIO_LOOK = { ink: '#352d28', light: '#ece2cf', much: .46 };
function throughGlass(w, g, b, V) {
  const F = w.figs2 ||= {}, D = F.Casimir ||= new Drawn('Casimir', PEOPLE2.Casimir.person);
  if (!D.R) return false;
  D.person = PEOPLE2.Casimir.person; D.id = 'Casimir'; D.ground('#e4decb');
  const at = { x: b.pose[0] / 1000, y: b.gy, z: b.pose[2] / 1000 }, S = V.S;
  g.save(); g.globalAlpha *= .45; w.stand(g, V, { chair: 0, lie: 0 }, at); g.restore();
  const T = w.lightFor(D), opts = { time: w.t, paint: b.clip || b.clipFade ? 1 : 0, take: (w.cuts || 0) + 100, memory: 0, outfit: PEOPLE2.Casimir.person.outfit, nib: w.nib(), quick: !!(b.clip || b.clipFade) };
  if (T) {
    if (!D.draw(null, V, b.pose, at, opts)) return false;
    const M = g.getTransform(), k = M.a, ww = 3 * S, hh = 2.9 * S, X = V.x(at.x) - ww / 2, Y = V.y(at.y, at.z) - hh * .86, W = Math.ceil(ww * k), H = Math.ceil(hh * k);
    const [x, y, pw, ph] = D.box(V, at), wash = ok('wash') ? ART.wash.img : null;
    const c = T.draw(D.c, W, H, [(x - X) * k, (y - Y) * k, pw * k, ph * k], { ink: STUDIO_LOOK.ink, light: STUDIO_LOOK.light, much: STUDIO_LOOK.much, wash, washA: .65, washAt: [W / 2, H * .86, S * k / 260] });
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0, W, H, X * k + M.e, Y * k + M.f, W, H); g.restore();
    return true;
  }
  return D.draw(g, V, b.pose, at, opts);
}

// ---- painted porters on stage: ONE shared WebGL2 renderer + ONE shared Tint (2 contexts total for all 8 porters) ----
// Each porter keeps a tight-cropped 2D cache canvas at poolC's native resolution (no zoom upscaling or bicubic blit),
// updated strictly asynchronously (no synchronous readPixels), with at most one PBO in flight in poolR at a time,
// phased off Berit's 25 Hz exact grid, and yielding whenever foreground figures (Berit, Casimir, Pell) are busy.
let poolR = null, poolC = null, poolT = null, poolGround = null, poolFrame = -1, poolSat = false, poolFG = null, poolPend = null, poolLast = null, poolHold = -9;
const poolSlots = new Map();
function fgState(w) {
  let pend = 0, sync = false, start = false;
  const cuts = w.cuts, B = w.bout;
  const pt = B && B.data.kind === 'count' ? smooth(0, 1, B.paint) : B?.data.kind === 'place' ? smooth(0, .35, B.q) : w.finale ? smooth(0, 1, w.finale.paint) : w.dance ? smooth(0, 1, w.dance.paint) : w.after ? w.after.paint * (1 - smooth(0, 1.2, w.after.t)) : 0;
  const solidRamp = w.solid > .01 && w.solid < .99;
  const check = (D, b, ex) => {
    if (!D?.R) return;
    let hasP = false, held = false, cut = false, at = -9;
    for (const S of D.R.figures.values()) {
      if (S.pending) hasP = true;
      if (S.held) { held = true; at = S.at ?? -9; if (S.take !== cuts) cut = true; }
    }
    if (hasP) pend++;
    if (!held || cut || (ex && (!D.was || D.owed))) sync = true;
    else if (ex && Math.floor(w.t * 25) / 25 !== at) start = true;
    else if (!ex && b && (b.walkW > .05 || b.going || solidRamp) && Math.floor(w.t * 12.5) !== Math.floor(at * 12.5)) start = true;
  };
  const b = w.b, bEx = !!(b.task || b.clip || b.stir || b.spin > 1.2 || Math.abs(b.fold - b.want.fold) > .05 || Math.abs(b.kneel - b.want.kneel) > .05) && pt < .02;
  check(w.figB, b, bEx);
  if (w.figs2) for (const n of PAINTED) {
    const P = w.people?.[n]; if (!P || P.gone) continue;
    const pb = P.b; check(w.figs2[n], pb, !!(pb.clip || pb.stir || pb.spin > 1.2));
  }
  return { pend, sync, start };
}
function finishPoolPend(w) {
  if (!poolPend || !poolR) return;
  const { key, id, slot, entry, q, fingers, cam, rTime, pt, want, cuts, nib, wPx, px, moving } = poolPend;
  const Sfig = poolR.figures.get(id);
  if (!Sfig?.pending) { poolPend = null; return; }
  slot.wait++;
  const fg = poolFG, fgHard = fg.sync || (fg.pend >= 2 && !(w.t - poolHold < .1)), fgSoft = fg.pend > 0 || (!moving && fg.start);
  if (fgHard || (fgSoft && !(moving && slot.wait >= 2) && slot.has)) return;
  poolR.resize(wPx, px);
  const f = { id, pose: { q, ...(fingers && { fingers }) }, person: entry.person, look: TUNE.look, memory: 0, paint: pt, alpha: 1, take: cuts, outfit: entry.person.outfit, nib, hold: true };
  let st;
  try {
    st = poolR.render({ time: rTime, camera: cam, stepped: true, keep: true, async: true, figures: [f] });
  } catch (e) { console.warn('porter:', e.message); poolR = null; poolPend = null; return; }
  const Safter = poolR.figures.get(id);
  if (st.redrawn && Safter?.held) {
    const r = Safter.held.rect, GH = poolR.guideRows, gw = Math.max(2, Math.round(GH * wPx / px / 2) * 2), pad = Math.ceil(px * .045);
    const cx = Math.max(0, Math.floor(r[0] * wPx / gw) - pad), cx1 = Math.min(wPx, Math.ceil((r[0] + r[2]) * wPx / gw) + pad);
    const cy = Math.max(0, Math.floor((GH - (r[1] + r[3])) * px / GH) - pad), cy1 = Math.min(px, Math.ceil((GH - r[1]) * px / GH) + pad);
    const cw = Math.max(16, cx1 - cx), ch = Math.max(16, cy1 - cy);
    if (slot.c.width < cw || slot.c.height < ch) { slot.c.width = Math.max(slot.c.width, Math.ceil(cw / 64) * 64); slot.c.height = Math.max(slot.c.height, Math.ceil(ch / 64) * 64); }
    const o = slot.c.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, cw, ch);
    const L = w.set.look;
    if (L && poolT && poolT.ok()) {
      const pale = w.set.dress, wash = ok('wash') ? ART.wash.img : null, washA = pale ? .4 : 1, much = L.much * (pale ? .5 : 1);
      const c = poolT.draw(poolC, cw, ch, [-cx, -cy, wPx, px], { ink: L.ink, light: L.light, much, wash, washA, washAt: [wPx / 2 - cx, px * .86 - cy, px / 2.45 / 260] });
      o.drawImage(c, 0, 0, cw, ch, 0, 0, cw, ch);
    } else {
      o.drawImage(poolC, cx, cy, cw, ch, 0, 0, cw, ch);
    }
    slot.has = true; slot.want = want; slot.cx = cx; slot.cy = cy; slot.cw = cw; slot.ch = ch; slot.wPx = wPx; slot.px = px; slot.wait = 0;
    poolPend = null;
  } else if (!Safter?.pending) {
    slot.want = want;
    poolPend = null;
  }
}
function paintedPorter(w, g, key, b, V) {
  const entry = PEOPLE2[key]; if (!entry?.person) return false;
  if (!poolR) { poolC = document.createElement('canvas'); poolC.width = poolC.height = 8; try { poolR = createRenderer(poolC, { transparent: true }); } catch { poolR = null; } }
  if (!poolR || poolR.gl.isContextLost()) return false;
  if (poolT === null) { try { poolT = new Tint(); } catch { poolT = false; } }
  const paper = w.set.paper || '#d8d0bc';
  if (poolGround !== paper) { poolGround = paper; poolR.setStage({ transparent: true, ground: paper, lines: [], shadow: false, wash: true }); poolSlots.clear(); poolPend = null; }
  if (w.t !== poolFrame) { poolFrame = w.t; poolSat = false; poolFG = fgState(w); finishPoolPend(w); }
  if (!poolR) return false;
  const at = { x: b.pose[0] / 1000, y: b.gy, z: b.pose[2] / 1000 }, M = g.getTransform(), k = M.a, S = V.S;
  const ww = 2.9 * S, hh = 2.45 * S, X = V.x(at.x) - ww / 2, Y = V.y(at.y, at.z) - hh * .86;
  const dx = X * k + M.e, dy = Y * k + M.f, dw = ww * k, dh = hh * k;
  if (dx + dw < -64 || dx > w.cv.width + 64 || dy + dh < -64 || dy > w.cv.height + 64) return true;
  const idx = PORTER_IDX.get(key) || 0, id = 'p-' + key, pt = Math.round(smooth(0, 1, w.solid) * 3) / 3;
  const moving = !!(b.clip || b.clipFade || b.walkW > .05 || b.going);
  const phase = moving ? (idx + .5) * .01 : (idx + .5) * .25;
  const beat = moving ? Math.floor((w.t + phase) * 12.5) : Math.floor((w.t + phase) * .5);
  const want = (moving ? 'm' : 's') + beat + '|' + pt + '|' + (w.cuts || 0);
  let slot = poolSlots.get(key);
  if (!slot) poolSlots.set(key, slot = { c: canvas(8, 8), has: false, want: '', cx: 0, cy: 0, cw: 8, ch: 8, wPx: 8, px: 8, at: -9, stale: false, wait: 0 });
  const isPend = poolPend?.key === key;
  slot.stale = !isPend && (!slot.has || slot.want !== want);
  if (slot.stale) slot.wait++; else if (!isPend) slot.wait = 0;
  let older = false;
  slot.first = !!(b.letGo || b.clip?.grip && poolLast !== key); /* his hand is on her elbow, and she is painted 25 times a second: in turn with the seven others he came round every .4 s, and his painted hand was 25 cm behind the real one. Now he has every other turn, and every one while he lets go */
  if (slot.stale && !slot.first) for (const p of poolSlots.values()) if (p !== slot && p.stale && (p.first || (p.has === slot.has ? p.at < slot.at : !p.has))) { older = true; break; }
  const holds = !!(b.clip?.grip || b.letGo), fg = poolFG, fgHard = fg.sync || (fg.pend >= 2 && !holds), fgSoft = fg.pend > 0 || (!moving && fg.start); /* while he holds her he is as near as she is, and does not wait until all of those in front are painted: on a busy machine that was never, and his hand stood still for the whole round */
  if (holds) poolHold = w.t;
  if (slot.stale && !poolPend && !poolSat && !older && !fgHard && (!fgSoft || (moving && slot.wait >= 2) || !slot.has)) {
    const d = Math.max(1.6, Math.min(2, devicePixelRatio || 1)), Sref = Math.max(180, w.S), px = Math.min(1024, Math.round(Sref * 2.45 * d / 16) * 16), wPx = Math.round(px * 2.9 / 2.45 / 16) * 16;
    poolR.resize(wPx, px);
    const n = b.pose.length, q = b.poolQ?.length === n ? b.poolQ : (b.poolQ = new Float32Array(n));
    for (let i = 0; i < n; i += 3) { q[i] = b.pose[i] / 1000 - at.x; q[i + 1] = b.pose[i + 1] / 1000 - at.y; q[i + 2] = b.pose[i + 2] / 1000 - at.z; }
    const cam = { ...place({ x: .5, y: .86, height: 1.68 / 2.45 }, [0, 0, 0], wPx / px), aspect: wPx / px };
    const rTime = w.t + phase, nib = w.nib(), fingers = b.fing;
    const f = { id, pose: { q, ...(fingers && { fingers }) }, person: entry.person, look: TUNE.look, memory: 0, paint: pt, alpha: 1, take: w.cuts, outfit: entry.person.outfit, nib };
    poolSat = true; poolLast = key; slot.at = w.t; slot.stale = false;
    try {
      poolR.render({ time: rTime, camera: cam, stepped: true, keep: true, async: true, figures: [f] });
      const Safter = poolR.figures.get(id);
      if (Safter?.pending) poolPend = { key, id, slot, entry, q: q.slice(), fingers, cam, rTime, pt, want, cuts: w.cuts, nib, wPx, px, moving };
      else slot.want = want;
    } catch (e) { console.warn('porter:', e.message); poolR = null; return false; }
  }
  if (!slot.has) return true;
  const sx = dw / slot.wPx, sy = dh / slot.px;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingQuality = 'low';
  g.drawImage(slot.c, 0, 0, slot.cw, slot.ch, Math.round(dx + slot.cx * sx), Math.round(dy + slot.cy * sy), Math.round(slot.cw * sx), Math.round(slot.ch * sy));
  g.restore();
  return true;
}

// ---- one flat person, kept on a small canvas and drawn again twelve times a second, not all in the same frame ----
const WIDE = 2.5, HIGH = 2.6, SOLE = .86, kept = new Map(); let turn = 0;
export function flat(w, g, key, b, look, V, o = {}) { // V: the view where they stand. o: { hz, a, alone }: a is how much of them shows
  if (!w.plainFigure) {
    if (key === 'through' && throughGlass(w, g, b, V)) return;
    if (PORTER_IDX.has(key) && paintedPorter(w, g, key, b, V)) return;
  }
  const at = { x: b.pose[0] / 1000, y: b.gy, z: b.pose[2] / 1000 }, res = w.res(), S = V.S * res, W = Math.ceil(WIDE * S / 16) * 16, H = Math.ceil(HIGH * S / 16) * 16; let k = kept.get(key); if (!k) kept.set(key, k = { c: canvas(8, 8), n: turn++ * .37 });
  const tick = Math.floor(w.t * (o.hz || 12) + k.n), moving = b.clip || b.clipFade || b.walkW > .1 || b.going, now = moving ? tick : 'still' + Math.floor(w.t * 2 + k.n) + (b.look ? 1 : 0);
  if (k.now !== now || k.c.width !== W || k.c.height !== H || k.look !== look) {
    if (k.c.width !== W || k.c.height !== H) { k.c.width = W; k.c.height = H; k.pat = null; } Object.assign(k, { now, look }); const q = k.c.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-over'; q.globalAlpha = 1; q.clearRect(0, 0, W, H); q.lineJoin = 'round';
    const hand = !w.plainFigure, crowd = key.startsWith('crowd'), L = w.set.look, ink = hand && L ? L.ink : INK, nib = hand ? w.nib() : 1;
    const inkA = hand ? (crowd ? .62 : .84) : .9, lw = Math.max(1.0, (hand ? 6.2 * nib : 6.5) * S / 1000);
    const drawnLook = hand ? litLook(look, L, crowd) : look;
    const v = { S, x: (x, z) => W / 2 + (V.x(x) - V.x(at.x)) * res, y: (y, z) => H * SOLE + (V.y(y, z) - V.y(at.y, at.z)) * res };
    const R = drawWalker(q, b.pose, w.m, v, drawnLook, Math.floor(w.t * 3) % 3, { lw, hand, ink, a: inkA }), P = R.P, mm = S / 1000;
    if (drawnLook.hat) {
      const h = P.head, r = (hand ? 94 : 98) * mm, face = (P.nose[0] - h[0]) >= 0 ? 1 : -1, kind = look.hatKind ?? 0;
      if (!hand) {
        const pts = [[h[0] - r, h[1] - 30 * mm], [h[0] - r * .8, h[1] - 118 * mm], [h[0], h[1] - 145 * mm], [h[0] + r * .8, h[1] - 118 * mm], [h[0] + r, h[1] - 30 * mm]];
        shape(q, pts, drawnLook.hat); line(q, [...pts, pts[0]], { w: 1.2, color: ink, seed: 4 });
      } else if (kind === 1) { // soft flat cap with peak
        const pts = [[h[0] - r * 1.02, h[1] - 30 * mm], [h[0] - r * .84, h[1] - 96 * mm], [h[0], h[1] - 112 * mm], [h[0] + r * .84, h[1] - 96 * mm], [h[0] + r * 1.02, h[1] - 30 * mm]];
        shape(q, pts, drawnLook.hat); line(q, pts, { w: lw * .72, color: ink, a: inkA * .82, seed: 4 });
        const peak = [[h[0] + face * r * .55, h[1] - 34 * mm], [h[0] + face * r * 1.22, h[1] - 24 * mm], [h[0] + face * r * .88, h[1] - 46 * mm]];
        shape(q, peak, mix(drawnLook.hat, '#16161a', .22)); line(q, [peak[0], peak[1]], { w: lw * .78, color: ink, a: inkA * .88, seed: 5 });
      } else if (kind === 2) { // soft brimmed rain hat
        const crown = [[h[0] - r * .88, h[1] - 36 * mm], [h[0] - r * .78, h[1] - 108 * mm], [h[0], h[1] - 118 * mm], [h[0] + r * .78, h[1] - 108 * mm], [h[0] + r * .88, h[1] - 36 * mm]];
        shape(q, crown, drawnLook.hat); line(q, crown, { w: lw * .72, color: ink, a: inkA * .82, seed: 4 });
        const brim = [[h[0] - r * 1.26, h[1] - 26 * mm], [h[0] - r * .6, h[1] - 42 * mm], [h[0] + r * .6, h[1] - 42 * mm], [h[0] + r * 1.26, h[1] - 26 * mm], [h[0], h[1] - 20 * mm]];
        shape(q, brim, mix(drawnLook.hat, '#16161a', .14)); line(q, [brim[0], brim[4], brim[3]], { w: lw * .75, color: ink, a: inkA * .85, seed: 5 });
      } else { // soft knit wool hat with turned-up cuff
        const pts = [[h[0] - r * .94, h[1] - 26 * mm], [h[0] - r * .86, h[1] - 92 * mm], [h[0] - r * .36, h[1] - 132 * mm], [h[0] + r * .36, h[1] - 132 * mm], [h[0] + r * .86, h[1] - 92 * mm], [h[0] + r * .94, h[1] - 26 * mm]];
        shape(q, pts, drawnLook.hat); line(q, pts, { w: lw * .72, color: ink, a: inkA * .82, seed: 4 });
        line(q, [[h[0] - r * .92, h[1] - 46 * mm], [h[0], h[1] - 52 * mm], [h[0] + r * .92, h[1] - 46 * mm]], { w: lw * .58, color: ink, a: inkA * .62, seed: 5 });
      }
    }
    if (drawnLook.bag) {
      const h = P.lHand, q4 = [[h[0] - 115 * mm, h[1] + 55 * mm], [h[0] + 115 * mm, h[1] + 55 * mm], [h[0] + 122 * mm, h[1] + 285 * mm], [h[0] - 122 * mm, h[1] + 285 * mm]];
      shape(q, q4, drawnLook.bag, { straight: true }); line(q, [...q4, q4[0]], { w: hand ? lw * .72 : 1.2, color: ink, a: inkA * (hand ? .8 : 1), seed: 6, straight: true }); line(q, [q4[0], h, q4[1]], { w: hand ? lw * .65 : 1.2, color: ink, a: inkA * (hand ? .75 : 1), seed: 7 });
    }
    if (look.cake) {
      const h = P.rHand, u = 170 * mm, q4 = [[h[0] - u, h[1] - u * .9], [h[0] + u, h[1] - u * .9], [h[0] + u, h[1] + 10 * mm], [h[0] - u, h[1] + 10 * mm]];
      shape(q, q4, hand ? multHex('#ebe1cc', L?.light, (L?.much || 0) * .7) : '#ebe1cc', { straight: true }); line(q, [...q4, q4[0]], { w: hand ? lw * .85 : 1.4, color: ink, a: inkA, seed: 8, straight: true }); line(q, [[h[0], h[1] - u * .9], [h[0], h[1]]], { w: hand ? lw * 1.15 : 2, color: '#9c4a30', a: .9, seed: 9 });
    }
    if (hand) {
      // single-pass source-atop: directional watercolour light/shade, cached wash+tooth tile, evening crowd veil (zero canvas copies)
      q.save(); q.globalCompositeOperation = 'source-atop';
      const sh = q.createLinearGradient(W * .24, H * .14, W * .78, H * .88);
      sh.addColorStop(0, 'rgba(255,248,232,.11)'); sh.addColorStop(.46, 'rgba(0,0,0,0)'); sh.addColorStop(1, crowd ? 'rgba(26,28,36,.24)' : 'rgba(42,28,20,.22)');
      q.fillStyle = sh; q.fillRect(0, 0, W, H);
      const sc = S / 260; k.pat ||= q.createPattern(washOverlay(), 'repeat');
      q.save(); q.setTransform(sc, 0, 0, sc, W / 2, H * SOLE); q.fillStyle = k.pat; q.fillRect(-W / sc, -H / sc, W * 2 / sc, H * 2 / sc); q.restore();
      if (crowd) {
        const far = clamp(1 - (V.S / Math.max(1, w.S) - .55) / .55);
        q.globalAlpha = .11 + far * .15; q.fillStyle = '#adb4be'; q.fillRect(0, 0, W, H);
      }
      q.restore();
    }
  }
  g.save(); if (o.a != null) g.globalAlpha *= o.a; g.drawImage(k.c, V.x(at.x) - W / res / 2, V.y(at.y, at.z) - H / res * SOLE, W / res, H / res); g.restore();
}
export const forget = () => { kept.clear(); poolSlots.clear(); poolPend = null; glassSlots.clear(); };

// ---- the studio mirror: one shared WebGL2 renderer (1 context total for both reflections), cached per beat ----
const LR_NAMES = ['Shoulder', 'Elbow', 'Wrist', 'Hand', 'Hip', 'Knee', 'Ankle', 'Heel', 'Toe', 'Thumb', 'Index', 'Pinky', 'Ear'];
let glassR = null, glassC = null, glassPairs = null, glassStaged = false;
const glassSlots = new Map();
function mirrorPose(src, m, out) {
  if (!glassPairs) glassPairs = LR_NAMES.filter(n => ('l' + n) in m.i && ('r' + n) in m.i).map(n => [m.i['l' + n] * 3, m.i['r' + n] * 3]);
  const n = src.length, z0 = src[2];
  for (let i = 0; i < n; i += 3) { out[i] = src[i]; out[i + 1] = src[i + 1]; out[i + 2] = -z0 * .5 - (src[i + 2] - z0); }
  // reflecting Z reverses handedness; swapping left/right joints makes it a true right-handed mirror image
  for (const [a, b] of glassPairs) for (let k = 0; k < 3; k++) { const t = out[a + k]; out[a + k] = out[b + k]; out[b + k] = t; }
  return out;
}
export function mirror(w, g, V, who) {
  const G = w.set.glass; if (!G) return; const [a, b, lo, hi] = G;
  g.save(); g.beginPath(); g.rect(V.x(a), V.y(hi, 0), (b - a) * V.S, (hi - lo) * V.S); g.clip();
  if (!w.plainFigure) {
    if (!glassR) { glassC = document.createElement('canvas'); glassC.width = glassC.height = 8; try { glassR = createRenderer(glassC, { transparent: true }); } catch { glassR = null; } }
    if (glassR && !glassR.gl.isContextLost()) {
      const d = Math.max(1.4, Math.min(2, devicePixelRatio || 1)), px = Math.min(960, Math.round(V.S * 2.45 * d / 16) * 16), wPx = Math.round(px * 2.9 / 2.45 / 16) * 16;
      if (!glassStaged) { glassStaged = true; glassR.setStage({ transparent: true, ground: '#d5dad0', lines: [], shadow: false, wash: true }); }
      const cam = { ...place({ x: .5, y: .86, height: 1.68 / 2.45 }, [0, 0, 0], wPx / px), aspect: wPx / px };
      const pt = smooth(0, 1, w.solid);
      for (const [key, body, look] of who) {
        const qm = mirrorPose(body.pose, w.m, body.behind ||= new Float32Array(body.pose.length));
        const at = { x: qm[0] / 1000, y: body.gy, z: qm[2] / 1000 }, V2 = w.at(at.z), id = 'm-' + key;
        const isC = key === 'c', moving = !!(body.clip || body.walkW > .05 || body.going || body.dancing || body.clipFade || body.strode === w.t);
        const beat = moving ? Math.floor((w.t + (isC ? .04 : 0)) * 12.5) : Math.floor((w.t + (isC ? .5 : 0)) * .5);
        const outfit = isC ? PEOPLE2.Casimir.person.outfit : (look === inGlass.beritCoat ? { coat: 1, apron: 0, shoes: 1 } : w.wearing());
        const want = (moving ? 'm' : 's') + beat + '|' + pt.toFixed(2) + '|' + (outfit.coat ? 1 : 0) + '|' + (w.cuts || 0);
        let slot = glassSlots.get(key); if (!slot) glassSlots.set(key, slot = { c: canvas(8, 8), has: false, want: '', W: 0, H: 0 });
        const Sfig = glassR.figures.get(id);
        if (!slot.has || Sfig?.pending || slot.want !== want) {
          glassR.resize(wPx, px);
          const q = body.behindQ ||= new Float32Array(qm.length);
          for (let i = 0; i < qm.length; i += 3) { q[i] = qm[i] / 1000 - at.x; q[i + 1] = qm[i + 1] / 1000 - at.y; q[i + 2] = qm[i + 2] / 1000 - at.z; }
          const person = isC ? PEOPLE2.Casimir.person : PEOPLE.berit;
          const f = { id, pose: { q, ...(body.fing && { fingers: [body.fing[1], body.fing[0]] }) }, person, look: TUNE.look, memory: 0, paint: pt, alpha: 1, take: w.cuts || 0, outfit, nib: w.nib() * .92 };
          try {
            const st = glassR.render({ time: w.t + (isC ? .04 : 0), camera: cam, stepped: true, keep: true, async: slot.has, figures: [f] });
            const Safter = glassR.figures.get(id);
            if (st.redrawn || (!slot.has && Safter?.held)) {
              if (slot.c.width !== wPx || slot.c.height !== px) { slot.c.width = wPx; slot.c.height = px; }
              const o = slot.c.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, wPx, px); o.drawImage(glassC, 0, 0);
              slot.has = true; slot.want = want; slot.W = wPx; slot.H = px;
            } else if (!Safter?.pending) {
              slot.want = want;
            }
          } catch (e) { console.warn('mirror:', e.message); glassR = null; break; }
        }
        if (slot.has) {
          g.save(); g.globalAlpha *= .34;
          g.drawImage(slot.c, 0, 0, slot.W, slot.H, V2.x(at.x) - 2.9 * V2.S / 2, V2.y(at.y, at.z) - 2.45 * V2.S * .86, 2.9 * V2.S, 2.45 * V2.S);
          g.restore();
        }
      }
      g.fillStyle = 'rgba(205,213,206,.18)'; g.fillRect(V.x(a), V.y(hi, 0), (b - a) * V.S, (hi - lo) * V.S);
      g.restore(); return;
    }
  }
  for (const [key, body, look] of who) {
    const n = body.pose.length, q = body.behind ||= new Float32Array(n), z = body.pose[2]; for (let i = 0; i < n; i += 3) { q[i] = body.pose[i]; q[i + 1] = body.pose[i + 1]; q[i + 2] = -z * .5 - (body.pose[i + 2] - z); } /* as far behind the glass as they are in front of it, by half: all the way, their feet would be a third of the way up it */
    flat(w, g, 'glass-' + key, { pose: q, gy: body.gy, clip: 1 }, look, w.at(q[2] / 1000), { hz: 12, a: .42 });
  }
  g.restore();
}
export const inGlass = { berit: { flesh: '#d3b9a0', tone: '#8a6166', under: '#4b525e', top: '#8a949d', hairTone: '#5a4a42', shoe: '#4b423a', cuff: .8, coat: 0 }, casimir: { flesh: '#d0b096', tone: '#b0b3b0', under: '#555a60', top: '#b0b3b0', hairTone: '#c7c6c2', shoe: '#d0b096', cuff: 1, coat: 0 } };
inGlass.beritCoat = { ...inGlass.berit, coat: 1 }; /* her image wears what she wears: with the coat fixed off, she stood in the glass without it after putting it back on (the developer, playing) */
