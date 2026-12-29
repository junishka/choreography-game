// A saved game. What is kept is the story as it was BEFORE the line on the page, and the place as it is now. Taking it up says that line again,
// with everything the line does (what a line does comes out the same if it is done twice), so nothing that was chosen is lost and nothing is asked again.
// Here is the place: where everybody is and how they stand, as it will be when whatever is going on has finished.
import { SETS } from './sets.js';
const round = x => Math.round(x * 1000) / 1000, stance = (b, to) => ({ x: round(to?.x ?? b.x), z: round(to?.z ?? b.z), face: round(to?.face ?? b.heading), want: { ...b.want } });
const stand = (b, s) => { b.place(s.x, s.z, s.face); b.face = s.face; for (const k in s.want) b.want[k] = b[k] = s.want[k]; };
export const KEY = 'marking-play-6', OLD = ['marking-play-5']; // a save from before lines were kept is dropped: it says nothing about the version of the story it was made with
export const print = story => { const t = JSON.stringify(story); let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return t.length + '.' + h; }; // which story it was made with. In another one the same address may be another line
export function pack(w) {
  const shop = w.set.id === 'tull-shop', a = w.amb, P = w.ambPath.at(-1), busy = shop && (!w.ambHere || P?.then || w.show), setting = !w.eighth && w.setting, carry = setting ? null : w.taking || w.carry, states = Object.fromEntries(Object.entries(w.states).map(([k, v]) => [k, { ...v, gone: carry === k ? 1 : v.gone }]));
  return { set: w.set.id, me: { ...stance(w.b), lying: w.lying && { leg: w.lying.leg } }, seated: !!w.seated, amb: busy ? null : { ...stance(a, P), here: w.ambHere && !P?.off }, follow: w.follow, // on his way somewhere: he has got there
    people: Object.entries(w.people || {}).map(([name, p]) => ({ name, ...stance(p.b, p.path), cross: p.b.cross || 0, gone: p.gone || p.path?.off ? 1 : 0 })),
    states, shown: w.shown, loose: w.loose, carry, lamp: w.lamp, tide: w.tide, feeding: w.feeding, coat: w.coat, props: w.props, handOn: w.handOn, drape: w.drape, marking: w.marking ? .001 : 0, seen: w.seen,
    stage: w.company && { eighth: w.eighth || setting || null, pairs: w.stagePairs, away: w.away || (w.finale?.end ? 1 : 0), on: Object.keys(w.company).filter(n => w.company[n].on) } };
}
export function unpack(w, s) {
  if (!SETS[s.set]) throw new Error('no such place'); w.go(s.set, s.me.x, s.me.face); w.edge = 1;
  if (w.seated && !s.seated) w.standOnTram(true, s.me.x); if (!w.seated) { stand(w.b, s.me); if (s.me.lying) w.lying = { t: 14, ...s.me.lying }; }
  for (const p of s.people) { const P = w.people[p.name] || w.person(p.name, p); if (P.b.chair) continue; stand(P.b, p); P.b.cross = p.cross; P.gone = p.gone; }
  for (const k in s.loose) s.loose[k].at = 0;
  Object.assign(w.states, s.states); Object.assign(w, { shown: s.shown, loose: s.loose || {}, carry: s.carry, lamp: s.lamp, tide: s.tide || 0, feeding: s.feeding, props: s.props || {}, handOn: s.handOn, marking: s.marking, seen: s.seen || {} }); if (s.coat?.on) w.coat = { ...s.coat, t: 9 };
  if (s.stage) { w.lay_(); Object.assign(w, { eighth: s.stage.eighth, stagePairs: s.stage.pairs, away: s.stage.away }); for (const n in w.company) { const c = w.company[n]; c.on = s.stage.on.includes(n) ? 1 : 0; c.a = c.on && !w.away ? .92 : 0; } }
  w.drape = s.drape; if (s.amb) { w.ambHere = s.amb.here; stand(w.amb, s.amb); } w.ambPath = []; w.follow = s.follow; w.cam = w.camAt();
}
