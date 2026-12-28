// node tools/sets/draw.mjs        draws the places and writes play/art/*.png and play/art/art.json. Same seeds, same drawing.
// Entries in art.json that this file does not know (a photograph, a scan) are left alone, and so is any entry with "keep": true.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import * as A from './shop.mjs'; import * as B from './street.mjs'; import { CARDS } from './cards.mjs';
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../play/art'), list = path.join(out, 'art.json'); fs.mkdirSync(out, { recursive: true });
const old = fs.existsSync(list) ? JSON.parse(fs.readFileSync(list, 'utf8')) : {}, art = {}, r = x => +x.toFixed(4);
const put = (id, s, layer, more = {}) => { if (old[id]?.keep) return; const file = id + '.png'; s.L[layer] && (s.L[layer].save(path.join(out, file)), art[id] = { file, ...more }); };
const place = (id, s, names) => { for (const [n, l] of Object.entries(names)) put(n, s, l, { x0: s.x0, top: s.top, px: s.px }); };
const piece = (id, s, o = {}) => { const c = { px: s.px, x: r(o.x ?? -s.x0), y: r(o.y ?? s.top), ...(o.n ? { n: o.n } : {}), ...(o.rows ? { rows: o.rows } : {}) }; put(id + '-line', s, 'line', c); put(id + '-colour', s, 'colour', c); };
place('shop', A.shop(), { 'tull-shop-line': 'line', 'tull-shop-colour': 'colour', 'tull-shop-ground': 'ground' });
place('street', B.street(), { 'tide-steps-line': 'line', 'tide-steps-ground': 'evening', 'patten-row-ground': 'day' });
for (const [id, s] of [['tide-steps-patch', B.patch()], ['tide-steps-water', B.water()], ['bench', A.bench()]]) piece(id, s, { x: -s.x0, y: s.top });
piece('hang', A.hanging(), { n: 13, x: .25, y: 0 }); piece('patten', A.singles(), { n: 12, rows: 2, x: .18, y: .24 }); piece('lasts', A.lasts(), { n: 8, x: .065, y: .24 });
for (const [id, f] of Object.entries({ boathook: A.boathook, eighth: A.eighth, 'not-for-sale': A.card, 'nail-pair': A.nail, joris: A.joris, kneeler: () => A.kneeler(0), 'kneeler-bare': () => A.kneeler(1), 'kneeler-back': () => A.kneeler(1, 1), boots: () => A.boots(0), 'boots-gone': () => A.boots(1), deck: A.deck, programme: A.paperBall, lamp: A.lamp, 'shop-front': A.front, 'pattens-row': B.pattensRow, 'joris-set': B.jorisSet, bollard: B.bollard })) piece(id, f());
for (const [id, f] of Object.entries(CARDS)) { const s = f(); if (old['card-' + id]?.keep) continue; const c = s.layer('colour'); c.over(s.layer('line')); put('card-' + id, s, 'colour'); }
fs.writeFileSync(list, JSON.stringify({ ...Object.fromEntries(Object.entries(old).filter(([id, a]) => a.keep || !a.drawn)), ...Object.fromEntries(Object.entries(art).map(([k, v]) => [k, { ...v, drawn: true }])) }, null, 1).replace(/\n {2}("|\})/g, (m, c) => c === '}' ? ' }' : ' ' + c).replace(/\n \}/g, ' }') + '\n'); console.log(Object.keys(art).length, 'drawings in play/art');
