// Berit's coat comes off before she dances and goes on again when it is time to go, in sight and by her own hand; and the boots of both of them, when Noor says so.
//   coatOff(w, boots)   her hands go to the front of it, the picture holds while it comes off her arms, she has it over her arm, and lays it down behind the belt. boots: 1 and then she bends to her boots
//   coatOn(w)           the same, backwards: called as the lights go out
//   coatWait(l, w)      a round that comes while she is still busy with it: a gate, as for Noor's hat. A round that comes while she has it on (a game saved before there was a line for it) has her take it off first
//   coatGoes(w)         every frame
//   coatEnds(w)         another place, or the dance seen again from the card: whatever she was doing is done
//   coatLies(w)         where it lies, and the boots, for whoever draws them (modelled/coat.js), or nothing
// She stays where she stands: what is not within her reach she doesn't reach for. w.shown.coatOff is kept in the saved game, and w.shown.coatAt, how far along the belt from where it lies behind it. w.coat3 is only the movement. The painted figure has the held picture and no more, as before.
import { BOUTS } from './bout.js';
import { clamp } from './draw.js';

const both = (p, dir, palm, curl, pole) => ({ r: { p, dir, palm, curl, pole }, l: { p: [p[0], p[1], -p[2]], dir: [dir[0], dir[1], -dir[2]], palm: [palm[0], palm[1], -palm[2]], curl, pole } }); // [forward, up, to her right]
const LAPELS = both([.175, 1.245, .060], [.10, .75, -.65], [-1, 0, -.15], .75, [-.35, -1, .9]), WIDE = both([.085, 1.300, .205], [-.20, .75, -.30], [-.85, 0, -.6], .9, [-.9, -.35, 1.2]); // hold of it in front; and drawing it back off her shoulders
const OVER = c => { const s = c === 'r' ? 1 : -1; return { [c]: { p: [.295, 1.115, .120 * s], dir: [1, .06, -.20 * s], palm: [-.1, .45, -.9 * s], curl: .45, pole: [-.5, -1, .25] }, [c === 'r' ? 'l' : 'r']: { p: [.235, 1.185, .045 * s], dir: [.70, -.30, .70 * s], palm: [-.1, -1, 0], curl: .35, pole: [-.3, -1, .5] } }; }; // it hangs over the arm that is nearer to us, and the other hand lies on it
const PLACE = { 'crane-quay': { row: 773, usual: [622, 1287] }, 'piet-classroom': { row: 798, usual: [1085, 1085] } } /* the second (chapter four): on the boards between the rug and the wall, by the post, out of everybody's way. In the hall she has come without it, and only puts it on */, ARM = [.36, .56], REACH = .75, SLOW = .30; // in pixels of the picture: the row of the stones behind the belt that it lies on, and where on it, on the second visit and on the first: dry, in the picture, and out of the way of what is danced. She puts it as near to there as she can from where she stands. Then how near to her and how far from her she can put it, how far she reaches to take it up, and how long the picture holds
const here = w => !!PLACE[w.set.id], usual = w => PLACE[w.set.id].usual[w.shown.visit2 ? 0 : 1], deep = w => here(w) ? (PLACE[w.set.id].row - w.set.f) / (w.set.k * .28) : w.b.z, side = w => Math.cos(w.b.heading) >= 0 ? 1 : -1, nearer = D => D > 0 ? 'r' : 'l';
const where = w => { const X = w.shown, [PX] = w.set.pixel; return X.coatAt ?? (here(w) ? PX(usual(w)) : w.b.x); };
const stones = (w, x) => w.set.middle + (x - w.set.middle) * w.at(w.set.box[3]).S / w.at(deep(w)).S; // the place on those stones that is seen where x is on the belt: they lie further back, and nearer to the middle of the picture
export const seenAt = (w, x, y = 0) => { const b = w.b, z = deep(w), A = w.at(b.z), R = w.at(z), gy = b.gy || 0; return [b.x + (R.x(stones(w, x)) - A.x(b.x)) / A.S, gy + (A.y(gy, b.z) - R.y(y, z)) / A.S]; }; // that place as her own body is drawn: a hand put there is seen on it

export const coatLies = w => { const X = w.shown; if (!w.modelled || !here(w) || !X || !(X.coatOff || X.bare)) return null; const x = stones(w, where(w)), D = x < w.set.middle ? 1 : -1; return { x, z: deep(w), turn: D, coat: !w.coat3?.held, boots: X.bare && w.set.id === 'crane-quay' ? { berit: x + .31 * D, noor: x - .33 * D } : null }; };

const stay = (w, H, face, f = 0) => { const b = w.b; b.want.fold = b.fold = f; b.face = face; b.do({ len: 60, fold: [[.01, f], [60, f]], l: [[.01, H?.l || null], [60, H?.l || null]], r: [[.01, H?.r || null], [60, H?.r || null]] }); }; // so she stands until the next thing she does: a task, for without one the world sees to her hands and turns her
const turned = D => D > 0 ? .22 : Math.PI - .22, away = D => D > 0 ? -.12 : Math.PI + .12, open = D => D > 0 ? .55 : Math.PI - .55; // a little to us; a little from us, bent over what lies behind the belt; and with the front of her coat to us

export function coatOff(w, boots = 0) {
  const X = w.shown, b = w.b; if (!here(w) || w.coat3 || X.bare || X.coatOff && !boots) return;
  const [PX] = w.set.pixel, to = PX(usual(w)) - b.x, D = to > 0 ? 1 : -1, x = b.x + D * clamp(Math.abs(to), ARM[0], ARM[1]);
  if (!w.modelled || X.coatOff) return w.cut(() => { X.coatOff = 1; X.coatAt = x; if (boots) X.bare = 1; }, boots ? .45 : .35);
  const C = w.coat3 = { do: 'off', x, D, boots, held: 0, back: b.face ?? b.heading };
  w.path = null; b.look = null; b.face = open(side(w));
  b.do({ len: .80, l: [[.40, LAPELS.l], [.48, LAPELS.l], [.78, WIDE.l]], r: [[.44, LAPELS.r], [.52, LAPELS.r], [.80, WIDE.r]], at: [[.44, () => w.sound.foot('lino', .12)], [.76, () => w.cut(() => { X.coatOff = 1; X.coatAt = C.x; C.held = 1; stay(w, OVER(nearer(D)), turned(D)); w.after_(.38, () => w.coat3 === C && lay(w, C)); }, SLOW)]] });
}

const onto = (w, C) => { const b = w.b, D = C.D, c = nearer(D), o = c === 'r' ? 'l' : 'r', s = c === 'r' ? 1 : -1, [x, y] = seenAt(w, C.x); return { [c]: { x: x + .10 * D, y: y + .125, z: b.z + .04, dir: [1, -.10, -.10 * s], palm: [0, .25, -s], curl: .4, pole: [-.6, -.5, .6] }, [o]: { x: x + .02 * D, y: y + .175, z: b.z - .16, dir: [.8, -.45, .35 * s], palm: [0, -1, 0], curl: .25, pole: [-.3, -.6, .8] } }; }; // both hands where it lies
const looks = (w, C, y) => { w.b.look = { x: C.x + .55 * C.D, y: y + .5, z: w.b.z + .22 }; }; // she is bent over it already: any lower and her face would be lost to us
const fold = (b, H) => Math.max(b.foldFor(H.l, -1), b.foldFor(H.r, 1));

function lay(w, C) {
  const b = w.b, D = C.D, H = onto(w, C), o = nearer(D) === 'r' ? 'l' : 'r', f = fold(b, H), S = OVER(nearer(D)); looks(w, C, H[o].y); b.face = away(D);
  const off = { ...H[o], y: H[o].y + .12, curl: .05 }, T = { len: 1.42, fold: [[.62, f], [.80, f], [1.38, C.boots ? .97 : 0]], l: [], r: [], at: [[.68, () => { C.held = 0; w.sound.foot('lino', .3); }], ...(C.boots ? [] : [[.95, () => back(w, C)]])] };
  for (const c of 'lr') T[c] = [[.10, S[c]], [.66, H[c]], [.78, H[c]], ...(C.boots ? [[1.30, AT[c]], [1.42, AT[c]]] : [[1.05, c === o ? off : null], [1.42, null]])];
  T.then = () => { if (w.coat3 !== C) return; if (C.boots) boots(w, C); else ends(w, C); }; b.do(T);
}
const AT = both([.135, .200, .200], [-.05, -1, -.30], [0, 0, -1], .85, [-.2, -.2, 1.6]); // at the tops of her boots
function boots(w, C) { const b = w.b, X = w.shown; w.cut(() => { X.bare = 1; stay(w, AT, b.face, .97); w.after_(.10, () => { if (w.coat3 === C) b.do({ len: .72, fold: [[.66, 0]], l: [[.42, null]], r: [[.42, null]], at: [[.20, () => back(w, C)]], then: () => ends(w, C) }); }); }, .42); } // that takes a minute. Everybody is where they were
const back = (w, C) => { w.b.look = null; w.b.face = C.back; }; // and turns to where she was turned before
function ends(w, C) { const b = w.b; if (w.coat3 !== C) return; w.coat3 = null; b.want.fold = 0; back(w, C); }

export function coatOn(w) { // inside a held picture: that of the lights going out
  const X = w.shown, b = w.b, was = X.bare || X.coatOff; X.bare = 0; w.coat3 = null; if (!w.modelled || !was) { X.coatOff = 0; return; }
  const x = where(w), near = here(w) && Math.abs(x - b.x) < REACH && Math.abs(x - b.x) > .15, D = near ? Math.sign(x - b.x) : side(w), C = w.coat3 = { do: 'on', x, D, held: 0, back: b.face ?? b.heading }; X.coatOff = 1; X.coatAt = x; w.path = null;
  if (near) { stay(w, null, away(D)); w.after_(.35, () => w.coat3 === C && pick(w, C)); return; }
  C.held = 1; stay(w, OVER(nearer(D)), turned(D)); w.after_(.55, () => w.coat3 === C && puts(w, C)); // it lies further off than she can reach: she has been for it, and for her boots, while the picture held
}
function pick(w, C) { const b = w.b, H = onto(w, C), S = OVER(nearer(C.D)), f = fold(b, H); looks(w, C, H.l.y); const T = { len: 1.5, fold: [[.62, f], [.76, f], [1.35, 0]], at: [[.70, () => { C.held = 1; w.sound.foot('lino', .2); }]], then: () => { if (w.coat3 !== C) return; b.look = null; stay(w, S, turned(C.D)); w.after_(.10, () => w.coat3 === C && puts(w, C)); } }; for (const c of 'lr') T[c] = [[.64, H[c]], [.78, H[c]], [1.45, S[c]]]; b.do(T); }
function puts(w, C) { const b = w.b, X = w.shown; w.cut(() => { X.coatOff = 0; delete X.coatAt; C.held = 0; stay(w, WIDE, open(C.D)); w.after_(.08, () => { if (w.coat3 === C) b.do({ len: 1.05, l: [[.34, LAPELS.l], [.55, LAPELS.l], [1.0, null]], r: [[.38, LAPELS.r], [.60, LAPELS.r], [1.05, null]], at: [[.36, () => w.sound.foot('lino', .12)], [.66, () => back(w, C)]], then: () => ends(w, C) }); }); }, SLOW); } // drawn together in front

export const coatWait = (l, w) => { if (!here(w)) return null; const X = w.shown || {}, t = l.tags; if (!w.coat3 && w.modelled && BOUTS[t.learn]?.kind === 'phrase3' && !X.bare && !X.coatOff) coatOff(w, X.visit2 ? 1 : 0); return w.coat3 && (t.learn || t.dance || t.scene) ? { quiet: 1, test: () => !w.coat3 } : null; };
export const coatGoes = w => { const X = w.shown; if (w.coat3) w.path = null; else if (X?.lightsOut && X.coatOff) { X.coatOff = 0; delete X.coatAt; } }; // the second: a game saved and opened again while she was putting it on
export const coatEnds = w => { const C = w.coat3; if (!C) return; w.coat3 = null; w.b.task = null; w.b.hands = { l: null, r: null }; if (C.do === 'on') w.shown.coatOff = 0; };
