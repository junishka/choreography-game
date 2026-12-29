// A saved game. What is kept is the story as it was BEFORE the line on the page, and the place as it is now. Taking it up says that line again,
// with everything the line does (what a line does comes out the same if it is done twice), so nothing that was chosen is lost and nothing is asked again.
// Here is the place: where she and Ambrose are and how they stand, as it will be when whatever is going on has finished.
import { SETS } from './sets.js';
const round = x => Math.round(x * 1000) / 1000, stance = (b, to) => ({ x: round(to?.x ?? b.x), z: round(to?.z ?? b.z), face: round(to?.face ?? b.heading), want: { ...b.want } });
const stand = (b, s) => { b.place(s.x, s.z, s.face); b.face = s.face; for (const k in s.want) b.want[k] = b[k] = s.want[k]; };
export let KEY = 'marking-play-6'; export const saveAs = k => { KEY = k; }; export const OLD = ['marking-play-5']; // a save from before lines were kept is dropped: it says nothing about the version of the story it was made with
export const print = story => { const t = JSON.stringify(story); let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return t.length + '.' + h; }; // which story it was made with. In another one the same address may be another line
export function pack(w) {
  const shop = w.set.id === 'tull-shop', a = w.amb, P = w.ambPath.at(-1), busy = shop && (!w.ambHere || P?.then || w.show), setting = !w.eighth && w.setting, carry = setting ? null : w.taking || w.carry, states = Object.fromEntries(Object.entries(w.states).map(([k, v]) => [k, { ...v, gone: carry === k ? 1 : v.gone }])), W = w.will, D = w.finale?.end && !w.away ? w.finale : null, me = stance(w.b); if (w.peeling) states['green-kneeler'] = { ...states['green-kneeler'], bare: 1 }; if (W) Object.assign(me, { x: W.x, z: W.z, face: 0, want: { ...me.want, lie: 1 } });
  return { set: w.set.id, me: { ...me, lying: W ? { leg: W.leg } : w.lying && { leg: w.lying.leg }, down: !!w.isDown }, seated: !!w.seated, part: w.seated && w.part || null, amb: busy ? null : { ...stance(a, P), here: w.ambHere }, follow: w.follow, // on his way somewhere: he has got there
    states, shown: w.shown, loose: w.loose, carry, lamp: w.lamp, tide: w.tide, feeding: w.feeding, coat: w.coat, props: w.props, handOn: w.handOn, drape: w.drape, marking: w.marking ? .001 : 0, seen: w.seen,
    stage: w.company && { eighth: w.eighth || setting || null, pairs: w.stagePairs, away: w.away || 0, dance: D && { id: D.id, kind: D.kind, len: D.len, memory: D.memory, who: Object.fromEntries(Object.entries(w.company).filter(([, c]) => c.b).map(([n, c]) => [n, { ...stance(c.b), face: c.b.face, a: round(c.a), hands: c.b.hands, dancing: c.b.dancing || null }])) }, on: Object.keys(w.company).filter(n => w.company[n].on) } };
}
export function unpack(w, s) {
  if (!SETS[s.set]) throw new Error('no such place'); w.go(s.set, s.me.x, s.me.face); w.edge = 1;
  if (w.seated && !s.seated) w.standOnTram(true, s.me.x); if (!w.seated) { stand(w.b, s.me); if (s.me.lying) w.lying = { t: 14, ...s.me.lying }; w.isDown = !!s.me.down; /* down by the Down key: Up stands her */ }
  if (w.seated && s.part) w.part = s.part; // the part of her that has her attention, on the tram
  for (const k in s.loose) s.loose[k].at = 0;
  Object.assign(w.states, s.states); Object.assign(w, { shown: s.shown, loose: s.loose || {}, carry: s.carry, lamp: s.lamp, tide: s.tide || 0, feeding: s.feeding, props: s.props || {}, handOn: s.handOn, marking: s.marking, seen: s.seen || {} }); if (s.coat?.on) w.coat = { ...s.coat, t: 9 };
  if (s.stage) { w.lay_(); Object.assign(w, { eighth: s.stage.eighth, stagePairs: s.stage.pairs, away: s.stage.away }); for (const n in w.company) { const c = w.company[n]; c.on = s.stage.on.includes(n) ? 1 : 0; c.a = c.on && !w.away ? .92 : 0; } const D = s.stage.dance; if (D) { for (const n in D.who) { const c = w.company[n], q = D.who[n]; stand(c.b, q); c.b.hands = q.hands; c.b.dancing = q.dancing || null; c.b.cutTo = true; c.a = q.a; } w.finale = { id: D.id, kind: D.kind, len: D.len, memory: D.memory, t: D.len, c: D.len / .8 - 1, end: 1, over: 1, paint: 0, me: { q: 0, memory: D.memory, started: true, prints: [] }, set: {}, prints: [], passed: [], step: .3 }; } /* the dance is over and they are still where it left them */ }
  w.drape = s.drape; if (s.amb) { w.ambHere = s.amb.here; stand(w.amb, s.amb); } w.ambPath = []; w.follow = s.follow; w.cam = w.camAt(); w.straight = .4; /* if the moment has a near view, it is opened in it */
}
