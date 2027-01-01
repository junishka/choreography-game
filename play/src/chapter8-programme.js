// What the game opens on when the last chapter has been danced to its end and somebody comes back to it another day: the programme, and not a menu (design/chapter8/plan.md, section 9).
// Eight lines, one for each part. Each can be watched, or danced from the wing, in the form that was chosen for it. Under them the whole evening, and small, "Begin again", which asks first. Nothing that was decided can be changed from here.
// Over it is Ambrose's shop, in the picture of his street that chapter one has: the window is lit, the card says NOT FOR SALE, and the pair that it was about has gone.
//   programme8({ w, sheet, again, first, X, play })   sheet: the paper that cards are written on (main.js). play(card, steps, hands): evening() in chapter8.js. again: this chapter from its beginning. first: to chapter one
import { CREDIT8, PARTS8, SHOAL8, TEN8 } from './chapter8-words.js';
import { line, shape, letter } from './draw.js';

const STEPS = [[0], [1], [2, 3], [4], [5], [6], [7], [8]]; /* which of the evening's nine pieces each line of the programme is: Mooring has two halves, and the last is the Flood, in which there is nothing to press */
const WAS = 'marking-8-programme', SHOP = [150, 540, 450, 262]; /* the piece of the picture that is seen: from the left, from the top, how wide, how high, in its own 2000 by 1125 */
export const wasOpen8 = () => { try { return sessionStorage.getItem(WAS) === '1'; } catch { return false; } };

function shop(cv) { // his window, and the empty place in it
  const g = cv.getContext('2d'), A = window.MARKING_ART?.['box/patten-row-ground']; if (!A) { cv.remove(); return; } const im = new Image(); im.onload = () => {
    const [x, y, w, h] = SHOP, k = im.naturalWidth / 2000, s = cv.width / w, at = (q, r) => [(q - x) * s, (r - y) * s]; g.imageSmoothingQuality = 'high'; g.drawImage(im, x * k, y * k, w * k, h * k, 0, 0, cv.width, cv.height);
    const cloth = [[372, 779], [449, 778], [456, 790], [438, 791], [414, 801], [392, 791], [366, 790]].map(p => at(...p)); shape(g, cloth, '#5c7a56'); line(g, [...cloth, cloth[0]], { w: 2.4, seed: 4 }); /* the cloth that they stood on */
    const card = [[459, 752], [497, 754], [496, 784], [458, 783]].map(p => at(...p)); shape(g, card, '#f3ecd6'); line(g, [...card, card[0]], { w: 2.4, seed: 7 }); const o = { font: 'IM Fell DW Pica', align: 'center', color: '#2b231d', tilt: 0 }; letter(g, 'NOT', ...at(477.5, 766), 11 * s, o); letter(g, 'FOR SALE', ...at(477.5, 778), 7.6 * s, o);
  }; im.src = A.src;
}

export function programme8({ w, sheet, again, first, X, play }) {
  try { sessionStorage.setItem(WAS, '1'); } catch { /* then a page read again shows the card */ }
  const { c, el } = sheet('close', 'The programme'), make = (t, text, css, go) => { const e = document.createElement(t); if (text) e.textContent = text; if (css) e.style.cssText = css; if (go) e.onclick = go; return e; }, type = "font-family:'Special Elite',monospace;"; c.querySelector('h2').remove(); c.classList.add('programme8'); c.style.cssText = 'width:min(560px,94%);padding:16px 30px 16px;margin-right:0;justify-self:center;max-height:97%;overflow:auto;box-sizing:border-box;transform:none;';
  const cv = make('canvas', '', 'width:100%;height:auto;display:block;margin:0 auto 10px;border:1.5px solid #3b2f26;box-sizing:border-box;'); cv.width = 1000; cv.height = Math.round(1000 * SHOP[3] / SHOP[2]); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', "Ambrose's shop window. The card says: not for sale. There is nothing beside it."); c.append(cv); shop(cv);
  const L = X.credit === 'company' ? ['INWARD', TEN8.join(', ')] : CREDIT8[X.credit] || CREDIT8.odile, h = el('h2', '', L[0]); h.style.cssText = 'letter-spacing:.12em;margin:0;font-size:25px;'; const by = el('p', '', L.slice(1).join(' ')); by.style.cssText = `margin:0 0 8px;font-size:${X.credit === 'company' ? 14 : 17}px;line-height:1.3;`;
  const list = make('div', '', 'text-align:left;'), small = 'margin:0 0 0 6px;padding:1px 10px 0;font-size:14px;line-height:1.5;'; list.setAttribute('role', 'list');
  PARTS8.forEach((name, i) => { const r = make('div', '', 'display:flex;align-items:baseline;border-bottom:1px dotted #a4977a;padding:3px 0;'), t = make('span', name, type + 'font-size:16px;flex:1;'); r.setAttribute('role', 'listitem'); if (name === 'Herring' && X.f8?.herring === 'restore') t.append(make('span', SHOAL8, 'font-size:11.5px;color:#8a1c18;margin-left:12px;')); const b = make('button', 'watch', small, () => play(c, STEPS[i], 0)); b.setAttribute('aria-label', 'Watch ' + name); r.append(t, b); if (i < 7) { const d = make('button', 'dance', small, () => play(c, STEPS[i], 1)); d.setAttribute('aria-label', 'Dance ' + name); r.append(d); } else { const d = make('button', 'dance', small + 'visibility:hidden;'); d.disabled = true; d.setAttribute('aria-hidden', 'true'); r.append(d); } /* there is nothing to press in the Flood */ list.append(r); }); c.append(list);
  const foot = make('div', '', 'margin-top:8px;'), ask = () => { foot.replaceChildren(make('span', 'Begin again? What was decided in this chapter is then open once more.', 'display:block;font-size:16px;'), make('button', 'Yes, this chapter', small, () => { try { sessionStorage.removeItem(WAS); } catch { /* it wasn't kept */ } again(); }), make('button', 'Go to the first chapter', small, first), make('button', 'No', small, () => { rest(); c.focus({ preventScroll: true }); })); }, rest = () => foot.replaceChildren(make('button', 'The whole evening', '', () => play(c)), make('button', 'Begin again', small + 'border:0;text-decoration:underline;', ask)); rest(); c.append(foot);
  addEventListener('click', e => { if (!c.isConnected || !e.target.closest?.('button.quiet')) return; e.stopImmediatePropagation(); e.preventDefault(); if (!c.hidden) ask(); }, true); /* "begin again" in the margin asks as well */
  c.tabIndex = -1; c.focus({ preventScroll: true }); void w;
}
