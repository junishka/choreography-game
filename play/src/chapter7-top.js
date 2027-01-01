// "From the top", on the stage: everything there is but the last piece, in one run, frames 161 to 3611. It is chapter five's run (chapter5-top.js) as far as the end of Ebb, and then two things after it, each a round of its own that takes over in the middle of the movement:
//   Reeds         2933 to 3247. chapter7-reeds.js
//   the Holding   3248 to 3611, with the keys of chapter7-phrase.js
// It is danced to the music that chapter five's run has, and where that ends to nothing: the cue `top-holding` is used once the score has it.
import { TUNE } from './tuning.js';
import { TOP } from './top.js';
import { heart } from './heart.js';
import { KEYS3, row3 } from './chapter3-phrase.js';
import { COUNT3, COUNTS3, SUNG3, FROM3, TO3 } from './chapter3-clip.js';
import { KEYS4, COUNT4, SUNG4 } from './chapter4-phrase.js';
import { FIRST5 } from './chapter5-clip.js';
import { Top5 } from './chapter5-top.js';
import { Phrase7, PHRASES7 } from './chapter7-phrase.js';
import { reeds7, REEDS7, LAST_KEY } from './chapter7-reeds.js';
import { begins7, pose7, SUNG7 } from './chapter7-clip.js';
import { afterRest } from './rest.js';

const HIS = { stretch: 'mooring-piet', beat: SUNG4 };
const PARTS7 = [
  ...TOP.map(({ mark, with: _, ...p }) => p),
  { frames: [FROM3, TO3], per: COUNT3, counts: COUNTS3, way: 'steps', keys: KEYS3, stretch: 'mooring-noor', beat: SUNG3, mark: 'mooring' },
  { ...HIS, frames: [TO3, TO3 + 1], per: .5, counts: 2, way: 'rest' },
  { ...HIS, frames: [2183, FIRST5 - 1], per: COUNT4, counts: 16, way: 'steps', keys: { ...KEYS4, 1: { ...KEYS4[1] } } },
];
const reach = {}; /* how far the middle of her goes to each side of where she begins, over all of it: worked out once */
export class Top7 extends Top5 {
  constructor(w, id, data, o) {
    super(w, id, { parts: PARTS7, ...data }, o); const all = new Set(this.parts.map(p => p.place)), P0 = this.parts[0].place, s = begins7(w, this.parts[0].frames[0], P0);
    const R = reach.at ||= (() => { let a = 1e9, b = -1e9; const T = new Float32Array(w.m.n * 3), see = (f, P) => { const x = pose7(w, f, P, T).x - s.x; a = Math.min(a, x); b = Math.max(b, x); }; for (const p of this.parts) for (let f = p.frames[0]; f <= p.frames[1]; f += 4) see(f, p.place); for (let f = 2562; f <= 3611; f += 4) see(f, this.last.place); return [a, b]; })();
    const [lo, hi] = w.set.run7 || w.set.bounds, dx = (lo + hi) / 2 - (s.x + (R[0] + R[1]) / 2), dz = 1.72 - s.z; for (const P of all) { P.x += dx; P.z += dz; } this.reach7 = R; this.stand = this.startAt = begins7(w, this.parts[0].frames[0], P0); this.z5 = this.stand.z; w.backs5 = null; w.wall7?.(); this.wall_ = w.wallAt7;
    if (w.sound.score?.listCues?.()['top-holding']) { this.cue5 = 'top-holding'; this.full5 = 1; }
  }
  others() { const w = this.w; for (const P of Object.values(w.people || {})) if (!P.gone && !w.walks5?.[P.name] && P.name !== 'Pell') P.b.look = { x: w.b.x, y: 1.2, z: w.b.z }; }
  update(dt) { if (this.state === 'place' && !this.over && !this.inner5) { this.came = 0; const ok = !this.w.backing7 || this.w.backing7(); super.update(dt); this.came = ok ? 1 : 0; return; } super.update(dt); const I = this.inner5; if (I?.strip5 && I.sayingWas == null) { const was = I.saying.bind(I); I.sayingWas = 1; I.saying = () => I.running && I.p > 44.2 && !I.hang ? 'Keep holding space.' : was(); } }
  finish() { // the last count of Mooring is over: chapter five puts Ebb in. When Ebb is over Reeds comes, and then the Holding
    if (this.over || this.inner5) return; const w = this.w; super.finish(); const E = this.inner5, by = E.heart, o = { ...this.o, finish: () => {} }, P = this.last.place; if (!E) return; E.data.then = { key: 'left', word: 'the wind,' }; /* what comes after the last breath in is on the line before it is asked for */
    const end = v => { w.keys.left = w.keys.right = false; void v; this.over = 'done'; afterRest(w, 1, () => { this.done = w.t; this.o.finish(null); }); };
    E.finish = () => { if (E.over || this.inner5 !== E) return; E.over = 'done'; this.frames.push(REEDS7.first); const R = this.inner5 = reeds7(w, this.id, P, o, by ? { heart: 1 } : {}); R.outer = this; if (TUNE.pressMode) R.virtual = { space: true };
      R.finish = () => { if (R.over || this.inner5 !== R) return; R.over = 'done'; const N = REEDS7.pulses, back = by ? [] : [{ key: LAST_KEY, a: 1 - N, b: 1, word: '', main: 1 }], H = this.inner5 = new Phrase7(w, this.id, { ...PHRASES7['holding-again'], pace: SUNG7, six: 0, cue: null, place: P, from: LAST_KEY, shows: back, heart: by ? 1 : 0, kind: this.data.kind }, o); H.outer = this; H.pressed.space = -9; if (TUNE.pressMode) H.virtual = { space: true, [H.main[0].key]: !!R.virtual[H.main[0].key] }; /* pressed already, at the end of Reeds */ const last = H.finish.bind(H); H.finish = v => { if (H.over) return; last(v); end(v); }; }; };
  }
  strip3() {
    const S = super.strip3(), at = this.last.at; if (!S) return S; const L = S.list.slice(at), lit = L.findIndex(q => q.lit) + 1;
    return { ...S, list: [...S.list.slice(0, at), ...row3(KEYS4, 1, 16, lit, n => L[n - 1].was, k => this.running && this.held(k)).map((q, i) => ({ ...q, gap: i % 4 === 0 }))] };
  }
  telling() {
    const T = super.telling(); if (this.over) return T;
    if (this.state === 'ready' && !this.clear()) return ['They are going to the wall.'];
    if (this.g > this.end - .6) return [TUNE.pressMode ? 'Press → to let go, and press ←.' : 'Let go of →, and hold ←.', T[1]];
    return T;
  }
  show() { if (!this.inner5 && this.stands) { const b = this.w.b; this.f = this.frame(); b.clip5 = null; if (this.state !== 'place') b.face = this.stand.face; return; } super.show(); } /* she stands until the last count before the first */
  mark() { if (this.over) return; const w = this.w; this.over = 'done'; if (this.inner5) this.inner5.over = 'done'; this.inner5 = null; w.sound.cue('off'); w.b.clip5 = null; w.b.release(); afterRest(w, .5, () => this.o.finish(null)); } /* she comes to rest where she is, out of whatever she was in */
  view() { const w = this.w; if (this.data.kind === 'heart' && (this.inner5?.strip7 || this.inner5?.asks6)) return this.inner5.view(); const v = super.view(); if (v && this.running) v.z = Math.min(2.2, v.z * 1.12); /* a little nearer, so that there is floor under her feet for the strip */ return v; }
}
const Heart = heart(Top7);
export class TopHeart7 extends Heart { strip() { return this.inner5 ? null : super.strip(); } key(k, on) { if (this.inner5) return this.inner5.key(k, on); super.key(k, on); } }
