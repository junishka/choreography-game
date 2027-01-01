// Who is in chapter four, where they are, and how they get from one place to another. They are drawn as plain flat figures (drawWalker() in figure.js) until the modelled figure comes; what has to be right here is where they stand, where their hands are and what is in them.
//   Piet    49, the biggest of the seven: 1.92 m, a brown cardigan, brown hair going grey, dark corduroys
//   Bruno   ten, 1.40 m
//   Noor    chapter three's, wet, without her helmet
//   Pell    chapter one's stage manager, with a stopwatch
// WHERE EACH OF THEM IS has a name (w.shown.who: { Piet: 'desk', ... }), and the names are `at` in chapter4-sets.js. That is all that a saved game keeps of them, and from it they are put back
//   place4(w)                   everybody who is there, put where w.shown.who says
//   go4(w, name, home, o)       somebody walks there, in sight, and stands or sits as that place says. o: { v, then, back }
//   walk4(w, dt), seat4(w, dt)  every frame
//   lift4(w, b, k), hand4       a foot lifted to be put down, and a right hand that goes to a wrist and holds it
import { ik } from './body.js';
import { stride } from './clip.js';
import { step5 } from './chapter5-move.js';
import { arms3 } from './chapter3-move.js';
import { reachPost } from './chapter3-clip.js';
import { drawWalker } from './figure.js';
import { PEOPLE3 } from './chapter3-people.js';
import { PEOPLE } from '../../src/figure.js';
import { OTHERS } from './company.js';
import { TUNE } from './tuning.js';
import { shape, line, clamp, lerp, smooth } from './draw.js';

export const PEOPLE4 = {
  Piet: { scale: 1.143, person: PEOPLE.berit, look: { flesh: '#deb394', tone: '#7d6243', under: '#463f3a', top: '#7d6243', hairTone: '#6f4a30', shoe: '#3a2f28', cuff: 1, coat: 0, bulk: 1.24, neck: 1.12 } },
  Bruno: { scale: .833, person: PEOPLE.berit, look: { flesh: '#d9a883', tone: '#3f6a86', under: '#57534a', top: '#3f6a86', hairTone: '#2b2320', shoe: '#a8402f', cuff: .92, coat: 0, bulk: .9 } },
  Noor: { scale: PEOPLE3.Noor.scale, person: PEOPLE3.Noor.person, look: { flesh: '#b47c54', tone: '#a9512c', under: '#2e363f', top: '#a9512c', hairTone: '#26211f', shoe: '#2b2622', cuff: 1, coat: 0, bulk: 1.04, hair: 'grip' } },
  Pell: { scale: OTHERS.Pell.scale, person: OTHERS.Pell.person, look: { flesh: '#d9b59c', tone: '#33363a', under: '#26282b', top: '#33363a', hairTone: '#b8b0a2', shoe: '#1f1e1d', cuff: 1, coat: 0, bulk: 1.02, hair: 'grip' } },
};
const bareLook = Object.fromEntries(Object.entries(PEOPLE4).map(([n, P]) => [n, { ...P.look, shoe: P.look.flesh, cuff: Math.min(.95, P.look.cuff) }]));

// ---- where they are ----
export const HERE4 = { 'piet-classroom': { Piet: 'desk', Bruno: 'pattern' }, 'school-hall': { Piet: 'west', Noor: 'east', Pell: 'bench3', Bruno: 'bench1' } };
const homeOf = (w, n) => { const h = w.shown?.who?.[n]; return typeof h === 'string' ? w.set.at[h] : h || null; };
function settle(P, h) { const b = P.b; b.want.sit = h.sit ? 1 : 0; b.want.chair = h.chair ? 1 : 0; if (h.chair) b.seatY = h.chair; b.face = h.face; }
export function place4(w) {
  const X = w.shown ||= {}; X.who ||= { ...HERE4[w.set.id] }; w.walks4 = {}; w.people = {};
  for (const n in HERE4[w.set.id]) {
    const h = homeOf(w, n), P = w.person(n, h || { x: 0, z: 1 }); P.b.seatY = .45; P.door4 = -1; if (!h || X.who[n] === 'gone') { P.gone = 1; continue; }
    settle(P, h); P.b.sit = P.b.want.sit; P.b.chair = P.b.want.chair; P.b.ground = () => P.up ?? 0; P.up = h.up || 0; P.b.gy = P.up;
  }
}
export function go4(w, n, home, o = {}) {
  const P = w.people?.[n]; if (!P) return; const X = w.shown; (X.who ||= {})[n] = o.last || home; if (P.gone && home !== 'gone') P.gone = 0;
  const h = typeof home === 'string' ? w.set.at[home] : home; if (!h) return; P.b.clip4 = null;
  if (!w.walks4[n] && Math.hypot(P.b.x - h.x, P.b.z - h.z) < .06) { settle(P, h); P.up = h.up || 0; o.then?.(); return; }
  for (const k of ['sit', 'chair', 'kneel', 'fold']) P.b.want[k] = 0; P.b.hands = { l: null, r: null }; w.walks4[n] = { ...h, v: 1.35, ...o, h };
}
export const walking4 = (w, ...L) => (L.length ? L : Object.keys(w.walks4 || {})).some(n => w.walks4?.[n]);
export function walk4(w, dt) {
  for (const n in w.walks4) {
    const o = w.walks4[n], P = w.people?.[n]; if (!P || P.gone) { delete w.walks4[n]; continue; } const b = P.b; if (b.clip4) continue;
    if (Math.max(b.sit, b.chair, b.kneel) > .12 && !o.t) continue; /* up first */ if (P.up > 0) P.up = Math.max(0, P.up - dt * .6);
    if (step5(w, b, o, dt)) { if (w.walks4[n] === o) delete w.walks4[n]; settle(P, o.h); P.up = o.h.up || 0; o.then?.(); }
  }
}
export function seat4(w, dt) { // sitting or standing where they are, they stay on the spot. A dance has put them somewhere else, and they are left there
  for (const n in w.people) { const P = w.people[n], h = homeOf(w, n), b = P.b; if (P.gone || w.walks4[n] || b.clip4 || w.watch4 && !w.watch4.done && w.watch4.on?.[n] || n === 'Bruno' && w.bruno4 || !h || !(h.sit || h.chair) || Math.hypot(b.x - h.x, b.z - h.z) > .6) continue; /* only where they are already at their seat: from further off they walk to it, and are not drawn across the floor to it (the Mac, 31 December: Piet glided from the desk to his chair) */ settle(P, h); if (h.sit && !w.acts4?.some(A => A.who === n)) b.hands = { l: { p: [.34, .4, -.2], dir: [1, -.2, .2], palm: [0, -1, 0], curl: .3 }, r: { p: [.34, .4, .2], dir: [1, -.2, -.2], palm: [0, -1, 0], curl: .3 } }; const k = 1 - Math.exp(-6 * dt); b.x += (h.x - b.x) * k; b.z += (h.z - b.z) * k; }
}
export function stay4(w, n, o = {}) { const P = w.people?.[n]; if (P) (w.shown.who ||= {})[n] = { x: +P.b.x.toFixed(3), z: +P.b.z.toFixed(3), face: +(o.face ?? P.b.heading).toFixed(2), ...o }; } // where they are now is their place

// Berit walks at somebody who only stands there: they step back, into the picture
export function aside4(w) {
  const b = w.b, K = w.keys, dir = (K.right ? 1 : 0) - (K.left ? 1 : 0) || Math.sign(w.path ? w.path.x - b.x : 0); if (!dir || w.watch4 && !w.watch4.done || w.bout?.owns?.()) return;
  for (const [n, P] of Object.entries(w.people || {})) {
    const q = P.b, dx = q.x - b.x; if (P.gone || w.walks4[n] || q.clip4 || q.want.chair || q.want.sit || q.z < .5 || dx * dir < 0 || Math.abs(dx) > 1.2 || Math.abs(q.z - b.z) > .5) continue;
    if (w.path && Math.abs(w.path.x - b.x) < Math.abs(dx) - .5) continue; go4(w, n, { x: q.x, z: b.z - .95, face: dx > 0 ? Math.PI : 0 }, { v: 1.1 });
  }
}

// ---- a foot that is lifted and put down ----
export function lift4(w, b, k) {
  if (k < .01) return; const I = w.m.i, q = b.pose, K = b.scale || 1, C = Math.cos(b.heading), S = Math.sin(b.heading), at = n => [q[I[n] * 3], q[I[n] * 3 + 1], q[I[n] * 3 + 2]], put = (n, v) => { for (let i = 0; i < 3; i++) q[I[n] * 3 + i] = v[i]; };
  const h = at('rHip'), a = at('rAnkle'), up = [a[0] + C * 170 * k * K, a[1] + 260 * k * K, a[2] + S * 170 * k * K], [kn, an] = ik(h, up, 401 * K, 392 * K, [C, .2, S]); for (const n of ['rHeel', 'rToe']) { const v = at(n); put(n, v.map((c, i) => c - a[i] + an[i] + (i === 1 && n === 'rToe' ? 40 * k : 0))); } put('rKnee', kn); put('rAnkle', an); b.stir = true;
}
// when a foot falls on count f, how far it is off the floor at count c
export const lifted = (c, feet, before = .8) => { for (const f of feet) if (c > f - before && c < f) return smooth(f - before, f - .32, c) * (1 - smooth(f - .2, f, c)); return 0; };

// ---- her hand on his wrist (or on hers): she goes to where that wrist is, and has it ----
// o: { of: whose, k: how far on it is, from 0 to 1 }. The hand is led by reachPost() of chapter three
export function wrist4(w, n, o, dt) {
  const b = w.people?.[n]?.b; if (!b) return; if (!o) { arms3(w, b, null, dt, () => {}); return; }
  const tall = o.of.scale > 1 ? .4 : 0, e = o.of.joint('rElbow'), r = o.of.joint('rWrist').map((v, i) => v + (e[i] - v) * tall) /* his arm goes up higher than she can reach: she has him just under the wrist */, A = w.at(o.of.z), B = w.at(b.z), deep = b.z + .2, t = [w.set.middle + (A.x(r[0]) - B.x(w.set.middle)) / B.S, (B.y(0, deep) - A.y(r[1], r[2])) / B.S, deep]; /* everybody is drawn in the size of the depth that they stand at: so this is where that wrist is seen, in her own size */
  if (o.step) { /* half a pace towards it, on her own feet */ const to = { x: t[0] - .13, z: Math.max(r[2] - .5, o.of.z - .5) }, dx = to.x - b.x, dz = to.z - b.z, d = Math.hypot(dx, dz); if (d > .04) { const v = Math.min(1.5, d * 5); stride(w, b, dt, v, false, b.heading); b.x += dx / d * Math.min(d, v * dt) - Math.cos(b.heading) * v * dt; b.z += dz / d * Math.min(d, v * dt) - Math.sin(b.heading) * v * dt; } b.face = .7; b.heading += clamp(Math.atan2(Math.sin(.7 - b.heading), Math.cos(.7 - b.heading)), -4 * dt, 4 * dt); } /* beside it, on the side that isn't behind the dancer */
  arms3(w, b, { t, closed: o.closed }, dt, (w, b, g) => reachPost(w, b, g.t, { closed: g.closed }));
}

// ---- drawing ----
export function drawPerson4(w, g, V, P) {
  const b = P.b, bare = P.name !== 'Pell' && w.shown?.bare && w.set.id === 'school-hall' && P.hold !== 'shoes4' /* he has stepped into his own before he runs out with theirs */, look = bare || P.name === 'Piet' && w.shown?.pietBare ? bareLook[P.name] : PEOPLE4[P.name].look; if (!b.chair && !P.inside) w.stand(g, V, b, { x: b.x, y: b.gy, z: b.z });
  const under = P.hold === 'coat4'; if (under) held4(w, g, V, b, P.hold); drawWalker(g, b.pose, w.m, V, look, Math.floor(w.t * 3) % 3); if (P.hold && !under) held4(w, g, V, b, P.hold);
}
const J = (w, V, b, n) => { const p = b.joint(n); return [V.x(p[0]), V.y(p[1], p[2])]; };
export function held4(w, g, V, b, what) {
  const u = V.S, S = (q, c, seed) => { shape(g, q, c, { straight: true }); line(g, [...q, q[0]], { w: 1.4, seed, straight: true }); }, sheet = ([x, y], a, h, c) => S([[x - a * u, y - h * u], [x + a * u, y - h * u * .9], [x + a * u, y + h * u * .25], [x - a * u, y + h * u * .2]], c, 5), h = n => J(w, V, b, n);
  if (what === 'letter4' || what === 'note4') { const a = h('rHand'); sheet(a, .075, .15, '#f0e8d2'); if (what === 'note4') for (const d of [-.03, .025]) line(g, [[a[0] + d * u, a[1] - .1 * u], [a[0] + d * u, a[1] - .03 * u]], { w: 1.3, seed: 3, color: '#4a4744' }); }
  if (what === 'report4') sheet(h('lHand'), .09, .2, '#e9e2cd');
  if (what === 'pattern4') { const a = h('rHand'); sheet(a, .1, .12, '#efe6cf'); for (let i = 0; i < 6; i++) S([[a[0] + (-.08 + i % 3 * .055) * u, a[1] - (.1 - (i > 2 ? .055 : 0)) * u], [a[0] + (-.04 + i % 3 * .055) * u, a[1] - (.1 - (i > 2 ? .055 : 0)) * u], [a[0] + (-.04 + i % 3 * .055) * u, a[1] - (.065 - (i > 2 ? .055 : 0)) * u], [a[0] + (-.08 + i % 3 * .055) * u, a[1] - (.065 - (i > 2 ? .055 : 0)) * u]], ['#a83a2c', '#d9cfb4', '#3e5f92'][i % 3], 2); }
  if (what === 'watch4') { const [x, y] = h('rHand'); S([[x - .028 * u, y - .03 * u], [x + .028 * u, y - .03 * u], [x + .028 * u, y + .03 * u], [x - .028 * u, y + .03 * u]], '#c9c2b0', 6); }
  if (what === 'shoes4') for (const n of ['lHand', 'rHand']) { const [x, y] = h(n); for (const d of [-.05, .05]) S([[x + (d - .05) * u, y + .02 * u], [x + (d + .02) * u, y + .02 * u], [x + (d + .09) * u, y + .1 * u], [x + (d - .05) * u, y + .1 * u]], n === 'lHand' ? '#3a2f28' : '#2b2622', 8); }
  if (what === 'coat4') { const [x, y] = h('lShoulder'), e = h('lElbow'); S([[x - .06 * u, y], [x + .07 * u, y], [e[0] + .1 * u, e[1] + .3 * u], [e[0] - .12 * u, e[1] + .34 * u]], '#8f7d3c', 9); }
}
// the long rope: from one point to another in metres, hanging by `sag`. drop: from 0 to 1 it falls on to the floor, from the end `first` ('a' or 'b')
export function drawRope4(w, g, a, b, { sag = .35, drop = 0, first = 'a', tied = false } = {}) {
  const P = [], n = 22, len = Math.hypot(b[0] - a[0], b[2] - a[2]); for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(a[0], b[0], u), z = lerp(a[2], b[2], u), hang = Math.max(.03, lerp(a[1], b[1], u) - sag * 4 * u * (1 - u)), mine = clamp(drop * 1.7 - (first === 'a' ? u : 1 - u) * .7), y = lerp(hang, .025, mine * mine * (tied ? smooth(0, .3, u) : 1)), W = w.at(z), wave = mine * .1 * Math.sin(u * len * 2.1); P.push([W.x(x + wave), W.y(y, z + wave * .8)]); }
  const s = w.at(a[2]).S; line(g, P, { w: Math.max(2.4, .034 * s), color: '#4b3a26', seed: 11 }); line(g, P, { w: Math.max(1.4, .02 * s), color: '#b79a69', seed: 11 });
}

// ---- what is heard, made here because the score has none of it: her bare foot put down flat, the rope, a car's horn, a door ----
let hiss = null; const muted = () => document.querySelector('.hush[aria-pressed]')?.getAttribute('aria-pressed') === 'false';
export function noise4(sound, kind, level = 1) {
  const c = sound?.score?.context; if (!c || c.state !== 'running' || muted()) return false; const vol = (TUNE.volume ?? .8) * level, t = c.currentTime + .004;
  try {
    if (!hiss || hiss.sampleRate !== c.sampleRate) { hiss = c.createBuffer(1, Math.floor(c.sampleRate * .3), c.sampleRate); const d = hiss.getChannelData(0); let s = 4242; for (let i = 0; i < d.length; i++) { s = s * 16807 % 2147483647; d[i] = s / 1073741823.5 - 1; } }
    const out = c.createGain(); out.gain.value = Math.min(.9, vol); out.connect(c.destination);
    const puff = (f, q, peak, len, at = t) => { const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = hiss; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(.0001, at); g.gain.linearRampToValueAtTime(peak, at + .003); g.gain.exponentialRampToValueAtTime(.0001, at + len); s.connect(b).connect(g).connect(out); s.start(at); s.stop(at + len + .02); };
    const tone = (f0, f1, peak, len, type = 'sine', at = t) => { const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(f1, at + len * .5); g.gain.setValueAtTime(.0001, at); g.gain.linearRampToValueAtTime(peak, at + .006); g.gain.setValueAtTime(peak, at + (type === 'sine' ? .007 : len * .8)); g.gain.exponentialRampToValueAtTime(.0001, at + len); o.connect(g).connect(out); o.start(at); o.stop(at + len + .02); };
    if (kind === 'foot') { puff(1250, .9, .5, .045); puff(420, 1.2, .55, .09); tone(128, 54, .8, .22); }
    if (kind === 'rope') { puff(300, .8, .4, .16); puff(240, .8, .3, .2, t + .12); puff(500, .8, .2, .12, t + .26); }
    if (kind === 'horn') { const f = c.createGain(); f.gain.value = 1; for (const at of [t, t + .55]) for (const h of [392, 494]) tone(h, h, .045, at === t ? .28 : .6, 'triangle', at); }
    if (kind === 'door') { puff(900, 2, .25, .03); tone(96, 60, .5, .16, 'sine', t + .03); }
    return true;
  } catch { return false; }
}
