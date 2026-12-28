// What each dance id needs from the picture: whose body, on what ground, seen from where, and where the doubt sits.
// Doubt table: art-direction.md 3.1. kinds: absent, contradicted (a second version `lag` seconds late, still visible), overworked, wiped (one pull, in degrees).
const all = (parts, level, kind, more) => Object.fromEntries(parts.map(p => [p, { level, kind, ...more }]));
const legs = ['lLeg', 'rLeg', 'lFoot', 'rFoot'], feet = ['lFoot', 'rFoot'], hands = ['lHand', 'rHand'];
// where the seven stood, and what they left there. turn: 0 toes to the audience, 90 toes to audience right
const seven = [[-1.55, -.55, 96], [-1.0, .25, 84], [-.52, -.85, 100], [-.05, .1, 172], [.5, -.45, 88], [1.02, .35, 78], [1.6, -.2, 93]];
const rehearsal = ['floor', 'centre', 'wings'];
export const DANCES = {
  'laying-out': { person: 'dancer', ground: 'laying-out', lines: ['floor'], company: 3 },
  'laying-out-warped': { person: 'ambrose', ground: 'laying-out', lines: rehearsal, doubt: all(legs, 1, 'absent') },
  'laying-out-restored': { person: 'ambrose', ground: 'laying-out', lines: ['floor'], from: 'floor' },
  'laying-out-left': { ground: 'laying-out', lines: ['floor'], empty: true, pairs: seven.map(([x, z, turn]) => ({ x, z, turn })), tape: seven.map(([x, z], i) => ({ x: x - .02, z: z + .13, turn: i * 37 % 13 - 6, long: .3 })) },
  'laying-out-remade': { person: 'ambrose', ground: 'laying-out', lines: ['floor'], partner: { person: 'berit', outfit: 'rehearsal', apart: .62, late: .8 } },
  'herring-warped': { person: 'dancer', ground: 'herring', lines: rehearsal },
  'mooring-piet': { person: 'dancer', ground: 'mooring', lines: rehearsal },
  'mooring-noor': { person: 'dancer', ground: 'mooring', lines: rehearsal, doubt: all(legs, 1, 'contradicted'), lag: .8 },
  'ebb-warped': { person: 'dancer', ground: 'ebb', lines: rehearsal, doubt: { torso: { level: .85, kind: 'overworked' } } },
  'reeds-warped': { person: 'dancer', ground: 'reeds', lines: rehearsal, doubt: all(['lArm', 'rArm', ...hands], .8, 'overworked') },
  'holding': { person: 'dancer', ground: 'holding', lines: ['floor'], doubt: { head: { level: 1, kind: 'wiped', dir: 8 } } },
  'count-lost': { person: 'dancer', ground: 'laying-out', lines: rehearsal, doubt: all(feet, 1, 'contradicted'), lag: .8, times: 3 },
  'inward-marked': { person: 'berit', outfit: 'rehearsal', ground: 'inward', lines: [], doubt: all(['torso', 'head', 'lArm', 'rArm', ...legs], 1, 'absent') },
  'inward-wing': { person: 'berit', outfit: 'rehearsal', ground: 'inward', lines: ['floor'] },
  'inward': { person: 'berit', outfit: 'rehearsal', ground: 'inward', lines: ['floor'] },
};
