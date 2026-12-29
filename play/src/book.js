// The book: where longer talk goes. Lines in, clicks out. Swap for the shell by giving the world the same five calls.
import { CARDS } from './sets.js';
import { canvas } from './draw.js';
import { ART } from './art.js';
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
export function createBook(root, on) {
  const page = el('div', 'page'), foot = el('div', 'foot'), goal = el('div', 'aim'); goal.setAttribute('aria-live', 'polite'); goal.hidden = true; page.setAttribute('aria-live', 'polite'); root.append(goal, page, foot); let card = null, back = false, cardId, cardState, prevWho = null;
  const down = () => { page.scrollTo({ top: page.scrollHeight, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  const paintCard = () => { const g = card.getContext('2d'); g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, 340, 190); const o = [0, 0, 340, 190], A = ART['card-' + cardId + (back ? '-b' : '-a')]; if (A?.ready) { g.imageSmoothingQuality = 'high'; g.drawImage(A.img, ...o); const W = ART['card-kneeler-wrap']; if (cardId === 'green-kneeler' && !cardState?.bare && W?.ready) g.drawImage(W.img, ...o); return; } CARDS[cardId]?.(g, back, cardState || {}); };
  root.addEventListener('click', e => { if (e.target.closest('button, canvas')) return; on.next(); });
  return {
    line(l) { const p = el('p', l.voice ? 'voice ' + l.who : l.who ? 'speech' : 'told'); if (l.who) p.append(el('span', 'who', l.who)); p.append(el('span', 't', l.text)); prevWho = l.who; page.append(p); while (page.children.length > 60) page.firstChild.remove(); page.querySelectorAll('.now').forEach(q => q.classList.remove('now')); p.classList.add('now'); requestAnimationFrame(down); },
    chose(text, said) { const p = el('p', said ? 'speech chose' : 'told chose'); if (said) p.append(el('span', 'who', 'Berit')); p.append(el('span', 't', text)); prevWho = null; page.append(p); requestAnimationFrame(down); }, // what she chose to say or do stays on the page, so that what comes next has something to answer
    aside(l) { const p = el('p', l.met ? 'told aside met' : 'voice aside ' + l.who); p.append(el('span', 'who', l.who), el('span', 't', l.text)); page.append(p); requestAnimationFrame(down); },
    aim(text) { if (goal.dataset.t === (text || '')) return; goal.dataset.t = text || ''; goal.hidden = !text; goal.replaceChildren(...(text ? [el('span', 'now', 'now:'), el('span', 't', text)] : [])); }, // what she is trying to do now, always there
    card(id, state) { if (!CARDS[id]) return; card = canvas(680, 380); card.className = 'card'; card.dataset.id = id; card.setAttribute('role', 'button'); card.setAttribute('aria-label', 'turn it over'); cardId = id; cardState = state; back = false; card.onclick = () => on.turn(); page.append(card); paintCard(); prevWho = null; },
    turn(state) { if (!card) return; back = !back; cardState = state; paintCard(); return back; }, redraw() { if (card) paintCard(); }, space() { prevWho = null; page.append(el('div', 'space')); },
    foot(items) { const key = JSON.stringify(items.map(i => [i.text, i.kind, i.key])); if (foot.dataset.k === key) return; foot.dataset.k = key; foot.replaceChildren(...items.map(i => { const b = el(i.go ? 'button' : 'div', i.kind || '', i.text); if (i.key) b.append(el('span', 'key', i.key)); if (i.go) b.onclick = i.go; if (i.hold) { b.classList.add('slow'); b.dataset.at = i.at; b.onpointerdown = e => { if (!e.button) i.hold(e.timeStamp); }; b.onpointerleave = e => i.free(e.timeStamp); } return b; })); requestAnimationFrame(down); },
    fill(at, k) { for (const b of foot.querySelectorAll('.slow')) b.style.setProperty('--k', b.dataset.at === at ? k : 0); }, // how far a held decision has got
    // the foot of the column as it stands, for a saved game, and put back. Only the last picture comes back: `now` is the one that can still be turned over
    keep: () => [...page.children].slice(-14).map(e => e.dataset.id ? { card: e.dataset.id } : { c: e.className, t: e.children.length ? [...e.children].map(q => [q.className, q.textContent]) : e.textContent }),
    put(list, state, now) { const last = list.findLastIndex(e => e.card); if (now && last < 0) this.card(now, state(now)); list.forEach((e, i) => { if (e.card) { if (i === last) this.card(e.card, state(e.card)); return; } const p = el(e.c === 'space' ? 'div' : 'p', e.c); typeof e.t === 'string' ? p.textContent = e.t : p.append(...e.t.map(([c, t]) => el('span', c, t))); page.append(p); }); requestAnimationFrame(down); },
    clear() { page.replaceChildren(); foot.replaceChildren(); foot.dataset.k = ''; card = null; },
  };
}
