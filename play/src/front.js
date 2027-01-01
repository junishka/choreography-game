// Everything round the chapter: the title page, the sound on and off, the eight pairs on the closing card, and what happens when the page is put behind another. Its looks are in front.css; the sheet it writes on, and the title, are in index.html, so that they are there before this is.
import { TUNE } from './tuning.js';
import BERIT from '../art/front/berit.webp';
const $ = id => document.getElementById(id), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
const key = x => el('span', 'key', x);

// Eight pairs of overshoes on a rail, one to a chapter. `upTo`: the ones after it are not made yet, and are only a pale line
const RAIL = '<svg class="rail" viewBox="0 0 1600 40" preserveAspectRatio="none" aria-hidden="true"><path d="M-5 13C180 10 330 15 560 12S980 9 1180 13 1470 11 1605 12L1605 25C1420 27 1260 23 1050 26S640 23 430 26 150 24-5 26Z" fill="#a98158"/><path d="M-5 21C260 18 420 23 700 20S1200 18 1605 21L1605 25C1420 27 1260 23 1050 26S640 23 430 26 150 24-5 26Z" fill="#7d5a3a" opacity=".5"/><g fill="none" stroke="#2b231d" stroke-linecap="round"><path d="M-5 13C180 10 330 15 560 12S980 9 1180 13 1470 11 1605 12M-5 26C150 24 220 28 430 26S840 28 1050 26 1420 27 1605 25" stroke-width="2" vector-effect="non-scaling-stroke"/><path d="M60 18C90 16 105 19 128 18M150 20 172 19M438 17C470 16 490 19 530 17M548 21 561 21M846 19C880 17 905 20 930 19M1108 17 1134 18M1236 20C1270 18 1290 21 1322 19M1500 17C1520 16 1540 19 1560 18" stroke-width="1" opacity=".6" vector-effect="non-scaling-stroke"/></g></svg>';
const HUNG = [[1, 7, 15.6, -.6], [6, 18.6, 13.2, .8], [3, 30.6, 14, 0], [10, 44, 15.4, .5], [2, 56.2, 12.8, -1], [5, 68.4, 13.8, .4], [4, 80.4, 13, -.4], [8, 92.6, 15, .9]]; // which drawing, how far along in hundredths, how big, how far it swings: nobody hung them with a ruler
function pairs(upTo = 8) { const box = el('div', 'pairs'); box.setAttribute('aria-hidden', 'true'); box.innerHTML = RAIL; for (const [i, [n, x, h, r]] of HUNG.entries()) { const a = window.MARKING_ART[`gen/hang-${n}`]; if (!a) continue; const p = el('img', i < upTo ? 'pair' : 'pair later'); p.alt = ''; p.src = a.src; for (const [k, v] of Object.entries({ x: x + '%', h, r: r + 'deg' })) p.style.setProperty('--' + k, v); box.append(p); } return box; }

// ---- the title page ----
const settled = imgs => Promise.all([...imgs].map(i => i.decode().catch(() => {}))); // shown when the pictures can be painted whole, not one by one
export function openPage(OPEN, sound, begin) { // gives back what takes it away
  const f = $('front'), c = el('div'), face = el('img', 'berit'), b = el('button', 'begin', OPEN.begin), s = el('p', 'say', OPEN.sound); $('wait')?.remove(); c.id = 'open'; c.tabIndex = -1; c.setAttribute('role', 'dialog'); c.setAttribute('aria-label', OPEN.title);
  face.alt = ''; face.src = OPEN.face || BERIT; /* each chapter's first page shows the dancer it is about (the developer: "the portrait should change to the other dancer") */ b.append(key(OPEN.key)); b.onclick = begin; if (OPEN.forWhom) c.append(el('p', 'whom', OPEN.forWhom)); c.append(el('p', 'chapter', OPEN.chapter), b, s, hush.button()); const ways = [OPEN.other, ...(/^[12345]\./.test(OPEN.chapter) ? OPEN.more || [] : [])].filter(Boolean); if (ways.length) { const row = el('div', 'others'); row.append(el('span', 'say', 'or go to')); for (const m of ways) { const o = el('button', 'other', m.label.replace(/^or go (back )?to /, '')); o.onclick = m.go; row.append(o); } c.append(row); } /* the chapters a player can reach are all offered on each one's first page, in one row: as a list, the last of them fell below the edge of a wide, low window (the developer could not find chapter four) */ const ruled = el('div', 'ruled'); ruled.append(el('i', 'a'), el('i', 'b')); f.prepend(ruled, pairs(), face); f.append(c); settled(f.querySelectorAll('img')).then(() => f.classList.add('laid')); c.focus({ preventScroll: true });
  return () => { c.remove(); turnOver(); }; }
export function turnOver() { if (turnOver.wait?.()) return; /* modelled/index.js: not before there is a picture under it */ const f = $('front'); if (!f || f.classList.contains('gone')) return; f.classList.add('gone'); setTimeout(() => f.remove(), 900); hush.corner(); } // the sheet goes, and what is under it is the game

// ---- the closing card: where in the whole this was ----
export const eightPairs = (upTo = 1) => { const p = pairs(upTo); settled(p.querySelectorAll('img')).then(() => p.classList.add('laid')); return p; };

// ---- sound on and off: the V key, or the words themselves. Off is only silence: the music's count goes on, and everything that follows it ----
const KEPT = 'marking-sound'; let sound = null, off = false; const all = new Set();
const keep = () => { try { localStorage.setItem(KEPT, JSON.stringify({ off, loud: TUNE.volume })); } catch { /* not kept, and nothing else */ } };
function tell() { sound?.volume(off ? 0 : TUNE.volume); for (const b of all) { if (b.firstChild.data !== word()) b.firstChild.data = word(); b.setAttribute('aria-pressed', String(!off)); } }
const word = () => off ? 'sound off' : 'sound on';
export const hush = {
  begin(s, stop) { sound = s; hush.stop = stop; try { const k = JSON.parse(localStorage.getItem(KEPT)); if (k) { off = !!k.off; if (k.loud >= 0 && k.loud <= 1) TUNE.volume = k.loud; } } catch { /* as it comes */ } tell(); },
  turn() { off = !off; if (!off && !TUNE.volume) TUNE.volume = .5; tell(); keep(); },
  loud(v) { TUNE.volume = v; off = !v; tell(); keep(); },
  button() { const b = el('button', 'hush', word()); b.append(key('V')); b.onpointerdown = e => e.preventDefault(); /* space must stay with the game, and not go to this */ b.onclick = () => { hush.turn(); }; for (const o of all) if (!o.isConnected) all.delete(o); all.add(b); tell(); return b; },
  corner() { if ($('corner') || !hush.stop) return; const c = el('div'), s = el('button', 'hush', 'stop'); c.id = 'corner'; s.append(key('esc')); s.onpointerdown = e => e.preventDefault(); s.onclick = () => hush.stop(); c.append(hush.button(), s); $('book').append(c); }, /* under the page, where it covers nothing of the picture */
};
// Another tab in front: the game stops, as with Esc, and is found stopped. Before the score hears of it, which would only fall silent (hence the capture)
export const outOfSight = stop => document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); }, true);
addEventListener('keydown', e => { if (e.key.toLowerCase() === 'v' && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) hush.turn(); });
