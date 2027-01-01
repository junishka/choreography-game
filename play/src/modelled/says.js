// The lips of somebody who is speaking. The game has no voices: a line is on the page, and it is the mouth that says whose it is. So it goes through the words of the line at the pace of talk, opens for an a or an o, half for an e or an i, shuts for an m, a b or a p, and rests at a full stop; and when the line is said it is shut again, however long the page waits.
// Nothing is worked out for it but one number for each picture, and the pen draws the mouth it draws anyhow.
//   says(w, name)      how far open the mouth of whoever has that name is, 0 to 1
//   lips(text, t)     the same for words that are not on the page as a line, t seconds after they were begun
//   counts(c)          the same for somebody who counts to himself: c, the count and how far through it he is
const OPEN = { a: .95, o: .80, u: .50, e: .58, i: .42, y: .38, m: 0, b: 0, p: 0, f: .12, v: .12, ' ': .14, ',': .02, '.': 0, '?': 0, '!': 0 }, PACE = 15; // letters to a second
let line = null, from = 0, text = '', who = '';
export function says(w, name) {
  const l = window.MARKING?.line, t = l?.text || null; if (t !== line || w.t < from) { line = t; from = w.t; who = l?.who || ''; text = (t || '').toLowerCase(); } /* the line has who says it by itself: it was looked for in front of the words, and nobody's lips moved */
  return who === name && text ? lips(text, w.t - from) : 0; }
export function lips(text, t) { const at = (t - .12) * PACE; if (at < 0 || at > text.length + 1) return 0; let s = 0, k = 0; for (let i = Math.floor(at) - 1; i <= at + 2; i++) { const q = Math.max(0, 1 - Math.abs(i - at) / 1.7), c = text[i]; s += q * (c == null ? 0 : OPEN[c] ?? .24); k += q; } return s / (k || 1); }
export const counts = c => { const t = c - Math.floor(c); return .62 * Math.max(0, 1 - Math.abs(t - .16) / .20); };
