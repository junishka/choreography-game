// Six porters and the Holding: where they stand, and how they do it. They take it from whoever they are watching: a shade late, and smaller. The leg is only knee high, and in the quick part (13 to 15) three of them are lost for a pulse and arrive on the floor anyhow. In the stay they are good.
//   six7(w, round)     a round that she leads, in the form that was chosen: there(dt) walks them to their places, dance(round, p, dt) puts on them what they do at p
//   porters7(w, at)    the same six in a dance that is watched: begins() and show(own, p, dt, lift)
//   wall7(w)           back to the wall, all of them, with room for the whole dance
import { clamp, smooth } from './draw.js';
import { frame7, begins7, CHEEKS7 } from './chapter7-clip.js';
import { at5, go5 } from './chapter5-move.js';
import { PORTERS7 } from './chapter7-people.js';

const LATE = { Wen: .1, Mags: .22, Oskar: .16, Porter1: .13, Porter2: .25, Porter3: .19 }, LOST = { Mags: .75, Oskar: .6, Porter2: .8 };
// from where she begins, in metres. close: an arm's length from one another, in two rows, and she is in the middle. Nobody is ever between her and us
const FORM = { close: { Wen: [-1.3, -1.1], Oskar: [-.3, -1.15], Porter1: [1.15, -1.1], Mags: [-.75, 0], Porter2: [.85, .15], Porter3: [1.55, -.35] }, scattered: { Wen: [-1.45, -1.15], Oskar: [-.25, -1.2], Porter1: [1.35, -1.15], Mags: [-.95, .75], Porter2: [.85, .8], Porter3: [1.65, .15] } };
const WALL = [2.7, 3.7, 4.7, 5.9, 6.9, 7.9];
const behind = (n, p) => { const l = LATE[n] + (LOST[n] || 0) * smooth(12.6, 13.6, p) * (1 - smooth(14.6, 16.4, p)); return clamp(p - l * smooth(1, 1.6, p) * (1 - smooth(30, 30.9, p)), 1, 31); };
const less = f => .62 * (1 - smooth(3405, 3429, f)); /* how much smaller. On the floor there is nothing to make smaller */

function group(w, at) {
  const place = {}; for (const n of PORTERS7) place[n] = { x: at[n][0], z: at[n][1], ref: 3248, turn: 0, scale: w.people[n].b.scale, small: less, leg: .5, cheek: CHEEKS7[n] }; let start = null; const G = { place, wait: 0, begins: () => start ||= Object.fromEntries(PORTERS7.map(n => [n, begins7(w, 3248, place[n])])),
    show(own, p, dt, lift = 0) { for (const n of PORTERS7) { const P = w.people[n]; if (P.gone) continue; const b = P.b, q = behind(n, p); b.clip5 = { f: frame7(q), place: place[n], loud: p > 1 && p < 17 ? .16 : 0, ...own.worn(LATE[n], 1) }; b.look = null; b.air5 = p > 16 ? { k: .3 + lift * .7, shrug: lift * .25, big: 1.4 } : null; } },
    there(dt) { let all = true; G.wait += dt; const to = G.begins(); for (const n of PORTERS7) { const P = w.people[n], b = P.b; if (P.gone) continue; P.path = null; if (b.up7) { all = false; continue; } if (at5(b, to[n])) { b.look = null; continue; } if (b.clip5?.place === place[n]) continue; all = false; if (!w.walks5?.[n]) go5(w, n, { ...to[n], v: 1.25 }); } return all || G.wait > 15; },
    dance(round, p, dt) { if (!round.came) return; if (round.state === 'ready' || round.state === 'lead' || round.running || round.over) { const u = (p - 1) % 5; G.show(round, p, dt, p > 16 && p < 31 ? smooth(0, .3, u) * Math.exp(-u * 1.3) : 0); } } }; /* on each new five six backs lift a little, with her key, and settle */
  return G;
}
export function six7(w, round) { const D = round.place, F = FORM[w.shown.form] || FORM.scattered; return group(w, Object.fromEntries(PORTERS7.map(n => [n, [D.x + F[n][0], D.z + F[n][1]]]))); }
export const porters7 = (w, at) => group(w, at);
export const WALL7 = [...PORTERS7.map((n, i) => [n, { x: WALL[i], z: .35, face: 1.3 }]), ['Emeric', { x: 9.0, z: .75, face: 2.4 }]];
export function wall7(w) { const go = (n, s) => { if (w.people[n] && !w.people[n].gone) go5(w, n, { ...s, v: 1.3 }); }; w.wallAt7 = WALL7; for (const [n, s] of w.wallAt7) go(n, s); w.wall7T = w.t; }
export const backing7 = w => !w.wallAt7 || w.t - w.wall7T > 14 || w.wallAt7.every(([n, s]) => !w.people[n] || w.people[n].gone || !w.walks5?.[n] && !w.people[n].b.up7 && Math.abs(w.people[n].b.x - s.x) < .4);
