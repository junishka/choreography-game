// Chapter six's stretch of the run from the top: Reeds, frames 2933 to 3247. It is chapter six's own round (Phrase6, chapter6-phrase.js) for all thirty-five pulses: the same five winds, the same keys, the same two pulses' warning and the same strip. Its first wind comes to her standing open, as Ebb left her.
// Space is already down at the end of Ebb, on the last breath in, and that is the foot on the floor. In chapter six the hand at the end stays up until Hedda says. She isn't here: it is kept up for four pulses, comes down, and with the foot still on the floor ← goes down, and that is the Holding
//   reeds7(w, id, place, o)   the round that lies between Ebb and the Holding in chapter7-top.js. LAST_KEY is the key that is down as it ends
import { Phrase6, PHRASES6 } from './chapter6-phrase.js';
import { MAIN7 } from './chapter7-phrase.js';
import { FIRST6, LAST6, PULSES6, SUNG6 } from './chapter6-clip.js';

export const FIRST_KEY = 'space', LAST_KEY = 'space', REEDS7 = { first: FIRST6, last: LAST6, pulses: PULSES6 };
export function reeds7(w, id, place, o, data = {}) {
  return new Phrase6(w, id, { ...PHRASES6.reeds, pulses: [1, PULSES6], pace: SUNG6, cue: null, off: {}, by: 0, marks: 0, from: FIRST_KEY, next: { key: MAIN7[0].key, word: MAIN7[0].word }, place, ...data }, o);
}
