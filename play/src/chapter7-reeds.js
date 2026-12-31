// Chapter six's stretch of the run from the top: Reeds, frames 2933 to 3247. ITS ROUNDS ARE NOT IN THIS BRANCH, so here it is danced through with one key held, as chapter five does with chapter four's stretch (HIS HALF in chapter5-top.js).
// Space is already down at the end of Ebb, on the last breath in. It stays down through all of it, and the Holding takes over from it with ←, press first and then let go.
//   reeds7(w, id, place, o)   the round that lies between Ebb and the Holding in chapter7-top.js. It has to have what any inner round there has: key(k, on), update(dt), finish(v), over, state, p, and what is drawn of it on the slip (strip7, or a strip of its own that strip7() in chapter7.js then has to draw)
// WHEN CHAPTER SIX HAS ITS ROUNDS put them here: return its round for the whole of Reeds, with `place`, `from: 1` (she is dancing already), `next` as below, and `o`, and nothing else has to change. LAST_KEY is the key that is down as it ends
import { Phrase7, MAIN7, OVER7 } from './chapter7-phrase.js';
import { SUNG7 } from './chapter7-clip.js';
import { lerp, clamp } from './draw.js';

export const FIRST_KEY = 'space', LAST_KEY = 'space', REEDS7 = { first: 2933, last: 3247, pulses: 26 }; /* ten and a half seconds: twelve frames to a pulse, as the Holding has, and the speed it was filmed at */
const frame = p => lerp(REEDS7.first, REEDS7.last + 1, clamp((p - 1) / REEDS7.pulses));
export function reeds7(w, id, place, o, data = {}) {
  const N = REEDS7.pulses, on = s => ({ ...s, a: s.a + N, b: s.b + N });
  return new Phrase7(w, id, { pulses: [1, N], pace: SUNG7, main: [{ key: 'space', a: 1, b: N + 1, word: 'reeds' }], over: [], frame, ref: REEDS7.first, place, from: FIRST_KEY, next: { key: MAIN7[0].key, a: N + 1, b: N + 2 }, shows: [...MAIN7.map((s, i) => ({ ...on(s), main: 1, i })), ...OVER7.map(on)], ...data }, o);
}
