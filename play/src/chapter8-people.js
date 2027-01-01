// Who is in chapter eight: everybody. Each is drawn flat (flat() in chapter2-people.js) from the colours that they have in their own chapter, until there are painted figures for so many at once.
// On the stage all of them are in their socks. Emil is Berit's son, fifteen: thin, a dark green jumper, hair in his eyes. His portrait will be art/portraits/emil.webp
import { PEOPLE } from '../../src/figure.js';
import { PEOPLE2, passer } from './chapter2-people.js';
import { PEOPLE4 } from './chapter4-people.js';

const SOCK = '#a8a297', look = (top, under, flesh, hairTone, o = {}) => ({ top, tone: top, under, flesh, hairTone, shoe: SOCK, sock: 1, cuff: 1, coat: 0, bulk: 1, ...o }), one = (scale, L) => ({ scale, person: PEOPLE.berit, look: L });
export const SEVEN8 = ['Ambrose', 'Casimir', 'Noor', 'Piet', 'Sunniva', 'Hedda', 'Emeric'], PORTERS8 = ['Wen', 'Mags', 'Oskar', 'Porter1', 'Porter2', 'Porter3'], THIRTEEN8 = [...SEVEN8, ...PORTERS8];
export const PEOPLE8 = {
  Ambrose: one(1.13, look('#8d7f5f', '#4f4a3f', '#dcb092', '#cfc8ba', { bulk: 1.3, neck: 1.15, beard: true })),
  Casimir: one(1.06, look('#6f7478', '#3a3e43', '#d3a587', '#b9b7b0', { bulk: 1.0 })),
  Noor: one(PEOPLE4.Noor.scale, { ...PEOPLE4.Noor.look, shoe: SOCK, sock: 1 }), Piet: one(1.143, { ...PEOPLE4.Piet.look, shoe: SOCK, sock: 1 }),
  Sunniva: one(.93, look('#5f7f9a', '#3d5263', '#dfb79c', '#b0623d', { bulk: 1.16, hair: 'grip' })), Hedda: one(1.0, look('#b5893c', '#5c4a33', '#dcb59b', '#dad6cc', { bulk: .94, hair: 'grip' })),
  Emeric: one(1.13, look('#24324c', '#363c42', '#d3a083', '#a5743f', { bulk: 1.42, neck: 1.3, beard: true })), Ruth: one(.93, look('#7a4450', '#3b3236', '#8a5a40', '#8f8a84', { bulk: 1.05, hair: 'grip' })),
  Odile: one(.92, look('#4c4658', '#393544', '#dcb9a3', '#e9e5dc', { bulk: 1.0, hair: 'grip', coat: 1, shoe: '#2b2522', sock: 0 })), Pell: one(.97, { ...PEOPLE4.Pell.look }),
  Emil: one(.97, look('#3d5b46', '#2f3747', '#d7ab8d', '#5a3f2c', { bulk: .84 })), Child: one(.66, look('#c08a3c', '#5a6d74', '#d9ae90', '#6b4a30', { bulk: 1.15, hair: 'grip' })),
  ...Object.fromEntries(PORTERS8.map(n => [n, { scale: PEOPLE2[n].scale, person: PEOPLE2[n].person, look: PEOPLE2[n].look }])),
  ...Object.fromEntries(Array.from({ length: 7 }, (_, i) => ['Guest' + i, one(.94 + i % 3 * .06, { ...passer(i), shoe: SOCK, hat: null, bag: null })])),
};
export const GUESTS8 = Array.from({ length: 7 }, (_, i) => 'Guest' + i);
