// Chapter four with modelled figures: Piet in the classroom and in the school hall. Berit is there as in every other place (index.js), and the light of the two places is in light.js.
//   1  whoever the chapter calls Piet is drawn here, whatever he does: he only has to be among w.people under that name
//   2  as long as the chapter has no Piet of its own (its own people are in OTHERS, as Noor is), he is put where the story has him, and does what the story says for as far as it can be seen from here. The day the chapter brings him, none of that runs any more
import { OTHERS } from '../company.js';
import { PEOPLE3 } from '../chapter3-people.js';

const TALL = 1.92 / 1.68, CLASS = q => (q - 79) / 284, HALL = q => (q - 79) / 153; // his height by hers; and the columns of the two pictures in metres, as chapter4-sets.js has them
// The joints are those of a dancer of her build. His shoulders are broader: two centimetres more on each side, and the elbows go half as far, so that his hands stay where they are
const BROAD = 20, OUT = [['Shoulder', 1], ['Elbow', .5]];
export function broad(w, pose, was) {
  const I = w.m.i, q = was || (w.piet4Q ||= new Float32Array(pose.length)), l = I.lShoulder * 3, r = I.rShoulder * 3, d = [0, 1, 2].map(i => pose[l + i] - pose[r + i]), k = BROAD / (Math.hypot(...d) || 1); q.set(pose);
  for (const [n, f] of OUT) for (let i = 0; i < 3; i++) { q[I['l' + n] * 3 + i] += d[i] * k * f; q[I['r' + n] * 3 + i] -= d[i] * k * f; } return q; }

// Where he is, until the chapter says so itself. x and z: metres, from the pixels of the pictures. face: which way he is turned, 0 to the right, half of pi to us
const at = (X, k, f, [q, r], middle, size, o) => { const z = (r - f) / (k * .28); return { x: X(middle) + (q - middle) / k / size(z), z, ...o }; };
const inClass = (q, r, o) => at(CLASS, 284, 780, [q, r], 985, z => (198 + z * 79.52) / 323, o), inHall = (q, r, o) => at(HALL, 153, 549, [q, r], 1000, z => (179 + z * 42.84) / 278, o);
const WHERE = {
  'piet-classroom': { hello: inClass(928, 838, { face: .5 }), board: inClass(560, 838, { face: .7 }) }, // at the right end of the board when she comes in; and to the left of what he has drawn, behind the rug, from where he watches round two
  'school-hall': { stand: inHall(850, 598, { face: .8 }), bench: inHall(925, 566, { face: 1.25, seat: .43 }), off: { x: HALL(2060), z: 1.3 } }, // before the bench, on it while she decides, and gone when Pell has come
};
export function joinFour(w, M, here, calm) {
  const mine = () => here() && WHERE[w.set.id], put = (name, fn) => { const was = w[name]; w[name] = function (...a) { return fn((...b) => was.apply(w, b), ...a); }; };
  put('drawPerson', (was, g, V, P) => {
    if (P.name !== 'Piet' || !here()) return was(g, V, P); const b = P.b, pose = broad(w, b.pose), held = P.hold; w.redraw_ = null; if (held) w.heldThing(g, V, b, pose, held, 0);
    const lay = M.draw(w, V, M.people.piet, pose, { x: b.x, y: b.gy, z: b.z }, { wear: 'jacket', shoes: P.shoes, fingers: b.fing, calm: calm(b) }); lay(g); w.redraw_ = lay; if (held) w.heldThing(g, V, b, pose, held, 1); }); // barefoot in both places, unless the chapter gives him shoes
  put('drawPerson', (was, g, V, P) => { if (P.name !== 'Noor' || !mine()) return was(g, V, P); const X = w.shown; w.shown = { ...X, bare: P.shoes ? 0 : 1, helmetOff: 1 }; try { return was(g, V, P); } finally { w.shown = X; } }); // and Noor, when the chapter brings her, has no helmet here and nothing on her feet: index.js reads both from what chapter three keeps in w.shown, where chapter four has Berit's own shoes
  put('stand', (was, g, V, b, spot) => { if (!here() || b !== w.people?.Piet?.b) was(g, V, b, spot); }); // he casts a shadow of his own
  if (OTHERS.Piet) return; // the chapter has him
  let now = '', set = null, pell = false; put('who', (was, name) => { if (name === 'Pell' && now === 'bench') pell = true; return was(name); });
  put('update', (was, dt) => { const A = mine(); if (!A) { if (set) { set = null; delete OTHERS.Piet; } return was(dt); }
    const X = w.shown || {}, H = w.hot || {}, fresh = set !== w.people; if (fresh) { set = w.people; now = ''; pell = false; }
    const to = w.set.id === 'piet-classroom' ? now === 'board' || H.blackboard || X.folded || X.atDesk || X.bare || w.bout ? 'board' : 'hello' : pell ? 'off' : now === 'bench' || H['wall-bars'] && H['tug-rope'] ? 'bench' : 'stand', s = A[to];
    if (fresh) { OTHERS.Piet = { scale: TALL, person: PEOPLE3.Noor.person }; w.person('Piet', to === 'off' ? A.bench : s); } const P = w.people.Piet, b = P.b; if (fresh) { let v = null; Object.defineProperty(b, 'look', { configurable: true, get: () => v && { ...v, y: w.b.joint('head')[1] + .02 }, set: q => { v = q; } }); } // he looks at her face, wherever it is: on the rug it is near the floor
    if (to !== now) { if (!now) { if (s.seat) sit(b, s, 1); } else { if (b.chair) b.want.chair = 0; P.path = { x: s.x, z: s.z, face: s.face, off: to === 'off' ? 1 : 0 }; } now = to; }
    if (s.seat && !P.path && !b.want.chair) sit(b, s, 0); was(dt); });
}
function sit(b, s, at_once) { b.seatY = s.seat; b.want.chair = 1; if (at_once) b.chair = 1; b.face = s.face; }
