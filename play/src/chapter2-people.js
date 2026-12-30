// Who is in chapter two, and the flat drawn figure for everybody who is not painted: the porters, the crowd, whoever is in the mirror.
// Casimir is painted, like Ambrose. The porters are the flat figure in their own clothes, all eight alike in kind. To paint one, add the name to PAINTED (each takes two of the page's sixteen drawing contexts).
import { PEOPLE } from '../../src/figure.js';
import { drawWalker } from './figure.js';
import { canvas, shape, line, mix, smooth, INK } from './draw.js';

const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), pal = (...a) => a.map(hex);
export const PAINTED = ['Casimir', 'Pell'];
const porter = (scale, bulk, tunic, flesh, hair, o = {}) => ({ scale, look: { flesh, tone: tunic, under: '#39464f', top: tunic, hairTone: hair, shoe: '#d9d6cc', cuff: 1, coat: 0, bulk, ...o }, person: { ...PEOPLE.berit, hair: hex(hair), cloth: pal('#26313a', '#39464f', '#5b6a73'), shirt: pal(mix(tunic, '#101820', .35), tunic, mix(tunic, '#ffffff', .3)), over: pal('#333333', tunic, '#aaaaaa'), outfit: { coat: 0, apron: 0, shoes: 0 } } });
const G = '#7fa39a', B = '#7f98b0'; /* hospital tunics, green or blue; and they are in their socks */
export const PEOPLE2 = {
  // grey practice clothes, silver hair, barefoot. Out of doors, CasimirOut below: a long dark coat and shoes
  Casimir: { scale: 1.05, person: { ...PEOPLE.berit, girth: [1.02, .98], line: 1, crop: 1, hair: hex('#c9c8c4'), wear: [1, .97, 1], cloth: pal('#3a3c40', '#5c5f63', '#85888a'), shirt: pal('#5a5d60', '#8b8e8f', '#b3b5b3'), over: pal('#16181d', '#2b2f38', '#4a505c'), outfit: { coat: 0, apron: 0, shoes: 0 } } },
  Wen: porter(.93, .92, B, '#d9b48c', '#1f1c1c'), Mags: porter(.95, 1.22, G, '#e2b99c', '#b9855a', { hair: 'grip' }), Oskar: porter(1.15, 1.42, G, '#d6a583', '#4a3626', { neck: 1.25, beard: true }),
  Porter1: porter(1.02, 1, G, '#8a5b41', '#1d1716'), Porter2: porter(.98, 1.12, B, '#e6c0a2', '#8f4a2c', { hair: 'grip' }), Porter3: porter(1.06, 1.05, B, '#c8966f', '#2d2320'), Porter4: porter(.96, .95, G, '#6f4a37', '#191514', { hair: 'grip' }), Porter5: porter(1.0, 1.2, B, '#e4c3a8', '#8c8781'),
};
export const PORTERS = ['Wen', 'Mags', 'Oskar', 'Porter1', 'Porter2', 'Porter3', 'Porter4', 'Porter5'];
PEOPLE2.CasimirOut = { ...PEOPLE2.Casimir, person: { ...PEOPLE2.Casimir.person, outfit: { coat: 1, apron: 0, shoes: 1 } } };
// Ambrose at the age he was, for the seven who dance in the square: the other six are REMEMBERED in company.js
export const YOUNG_AMBROSE = { top: '#bba578', under: '#6d6147', flesh: '#e3b795', hairTone: '#5b4632', tone: '#bba578', shoe: '#e3b795', cuff: .9, coat: 0, bulk: 1.25, neck: 1.15, beard: true, edge: '#f3ead2', ink: '#5b4337' };

// ---- the crowd: coats, hats, bags ----
const COATS = ['#4a4f63', '#4f4a45', '#3d4a4a', '#6a5a48', '#454b57', '#3b3f49', '#6b6a63', '#43523f'], HATS = [null, '#5f5648', null, '#3a3d48', '#6b6a55', null, '#4b5d63', null], BAGS = [null, '#5b4030', null, null, '#8f8a72', null, '#33414c'], SKIN = ['#e3bb9d', '#b98263', '#d8a685', '#7d543f', '#ecc9ad'], HAIR = ['#2a211d', '#6b4a30', '#a9a59b', '#8a5a34', '#191514'];
export const passer = i => ({ flesh: SKIN[i * 3 % 5], tone: COATS[i * 5 % 8], under: '#2f343c', hairTone: HAIR[i * 2 % 5], shoe: '#1d1b1c', cuff: 1, coat: 1, bulk: .95 + i * 7 % 5 * .07, hat: HATS[i % 8], bag: BAGS[i % 7], hair: i % 4 === 1 ? 'grip' : 0 });
export const OLD_MAN = { ...passer(2), tone: '#6a5a48', hairTone: '#dcd8cf', hat: '#4a4038', bag: null, cake: 1 };

// ---- one flat person, kept on a small canvas and drawn again twelve times a second, not all in the same frame ----
const WIDE = 2.5, HIGH = 2.6, SOLE = .86, kept = new Map(); let turn = 0;
export function flat(w, g, key, b, look, V, o = {}) { // V: the view where they stand. o: { hz, a, alone }: a is how much of them shows
  const at = { x: b.pose[0] / 1000, y: b.gy, z: b.pose[2] / 1000 }, res = w.res(), S = V.S * res, W = Math.ceil(WIDE * S / 16) * 16, H = Math.ceil(HIGH * S / 16) * 16; let k = kept.get(key); if (!k) kept.set(key, k = { c: canvas(8, 8), n: turn++ * .37 });
  const tick = Math.floor(w.t * (o.hz || 12) + k.n), moving = b.clip || b.walkW > .1 || b.going, now = moving ? tick : 'still' + Math.floor(w.t * 2 + k.n) + (b.look ? 1 : 0);
  if (k.now !== now || k.c.width !== W || k.c.height !== H || k.look !== look) {
    if (k.c.width !== W || k.c.height !== H) { k.c.width = W; k.c.height = H; } Object.assign(k, { now, look }); const q = k.c.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, W, H); q.lineJoin = 'round';
    const v = { S, x: (x, z) => W / 2 + (V.x(x) - V.x(at.x)) * res, y: (y, z) => H * SOLE + (V.y(y, z) - V.y(at.y, at.z)) * res }, P = drawWalker(q, b.pose, w.m, v, look, Math.floor(w.t * 3) % 3, { lw: Math.max(1.1, 6.5 * S / 1000) }).P, mm = S / 1000;
    if (look.hat) { const h = P.head, r = 98 * mm; shape(q, [[h[0] - r, h[1] - 30 * mm], [h[0] - r * .8, h[1] - 118 * mm], [h[0], h[1] - 145 * mm], [h[0] + r * .8, h[1] - 118 * mm], [h[0] + r, h[1] - 30 * mm]], look.hat); line(q, [[h[0] - r, h[1] - 30 * mm], [h[0] - r * .8, h[1] - 118 * mm], [h[0], h[1] - 145 * mm], [h[0] + r * .8, h[1] - 118 * mm], [h[0] + r, h[1] - 30 * mm], [h[0] - r, h[1] - 30 * mm]], { w: 1.2, seed: 4 }); }
    if (look.bag) { const h = P.lHand, q4 = [[h[0] - 120 * mm, h[1] + 60 * mm], [h[0] + 120 * mm, h[1] + 60 * mm], [h[0] + 130 * mm, h[1] + 300 * mm], [h[0] - 130 * mm, h[1] + 300 * mm]]; shape(q, q4, look.bag, { straight: true }); line(q, [...q4, q4[0]], { w: 1.2, seed: 6, straight: true }); line(q, [q4[0], h, q4[1]], { w: 1.2, seed: 7 }); }
    if (look.cake) { const h = P.rHand, u = 170 * mm, q4 = [[h[0] - u, h[1] - u * .9], [h[0] + u, h[1] - u * .9], [h[0] + u, h[1] + 10 * mm], [h[0] - u, h[1] + 10 * mm]]; shape(q, q4, '#efe6d2', { straight: true }); line(q, [...q4, q4[0]], { w: 1.4, seed: 8, straight: true }); line(q, [[h[0], h[1] - u * .9], [h[0], h[1]]], { w: 2, color: '#a3472a', seed: 9 }); }
  }
  g.save(); if (o.a != null) g.globalAlpha *= o.a; g.drawImage(k.c, V.x(at.x) - W / res / 2, V.y(at.y, at.z) - H / res * SOLE, W / res, H / res); g.restore();
}
export const forget = () => kept.clear();

// ---- the mirror: whoever is in the room, from behind, paler, inside the glass. Drawn before anybody else ----
export function mirror(w, g, V, who) {
  const G = w.set.glass; if (!G) return; const [a, b, lo, hi] = G, k = w.set.box, deep = k[2]; g.save(); g.beginPath(); g.rect(V.x(a), V.y(hi, 0), (b - a) * V.S, (hi - lo) * V.S); g.clip();
  for (const [key, body, look] of who) {
    const n = body.pose.length, q = body.behind ||= new Float32Array(n), z = body.pose[2]; for (let i = 0; i < n; i += 3) { q[i] = body.pose[i]; q[i + 1] = body.pose[i + 1]; q[i + 2] = -z * .5 - (body.pose[i + 2] - z); } /* as far behind the glass as they are in front of it, by half: all the way, their feet would be a third of the way up it */
    flat(w, g, 'glass-' + key, { pose: q, gy: body.gy, clip: 1 }, look, w.at(q[2] / 1000), { hz: 12, a: .42 });
  }
  g.restore();
}
export const inGlass = { berit: { flesh: '#d3b9a0', tone: '#8a6166', under: '#4b525e', top: '#8a949d', hairTone: '#5a4a42', shoe: '#4b423a', cuff: .8, coat: 0 }, casimir: { flesh: '#d0b096', tone: '#8b8e8f', under: '#6a6d70', top: '#9a9d9d', hairTone: '#cfcfca', shoe: '#d0b096', cuff: 1, coat: 0 } };
inGlass.beritCoat = { ...inGlass.berit, coat: 1 }; /* her image wears what she wears: with the coat fixed off, she stood in the glass without it after putting it back on (the developer, playing) */
