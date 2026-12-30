// herring-places: she leads three porters, one after another, each to a number chalked on the boards. They walk behind her. One press of space at the number, and they stay. Every press is answered: at another number, and where there is none, the slip says so.
// The numbers are places in the crowd, from left to right, and not counts: they all start together. Two (the mark `four`) is left empty: it is hers, at the front and in the middle. Of the porters who are not named two go after Wen, two after Mags and one after Oskar, and the eight end as a loose shoal round her, about three quarters of a metre from one to the next.
import { clamp } from './draw.js';
import { HOLD } from './handling.js';
export const LEAD = [{ who: 'Wen', mark: 'one', with: ['Porter1', 'Porter5'], say: 'off1' }, { who: 'Mags', mark: 'seven', with: ['Porter2', 'Porter3'], say: 'off2' }, { who: 'Oskar', mark: 'ten', with: ['Porter4'], say: 'off3' }];
export const NUMBER = { one: 1, four: 2, seven: 3, ten: 4 };
export const BESIDE = { Porter1: [-.65, .5], Porter5: [.45, -.6], Porter2: [.4, .6], Porter3: [-.5, -.55], Porter4: [.35, .65] }; /* where the ones with them stand, from the mark */
export class Lead {
  constructor(w, id, data, o) { Object.assign(this, { w, id, data, o, i: 0, note: null, shook: 0, told: {}, idle: 0, over: null, auto: null, started: true, holding: false, seq: [], prints: [], pairs: [], changes: [], offs: 0, stage: 0, taught: 0, memory: .3, paint: 0 }); (w.shown ||= {}).marks = 1; w.sound.memory(.3); }
  get now_() { return LEAD[this.i]; }
  get here() { /* by what is seen: her feet over the place, however deep each of them is */ const w = this.w, B = w.at(w.b.z), x = B.x(w.b.x); let best = null, d = .42; for (const n in w.set.marks) { const m = w.set.marks[n], A = w.at(m.z), k = Math.abs(A.x(m.x) - x) / A.S; if (k < d) { d = k; best = n; } } return best; }
  now() { return null; } down() { const L = this.now_, n = this.here; this.idle = 0; if (this.over || this.auto || !L) return; if (n === L.mark) this.right(); else this.wrong(L, n); } up() {} floor() {} owns() { return false; }
  update(dt) {
    const w = this.w, L = this.now_; if (this.over || !L) return; this.idle += dt; if (this.idle > 20 && !this.told.help) { this.told.help = 1; w.remark(this.id, 'help'); }
    const P = w.people[L.who], b = w.b, side = this.side = Math.abs(b.vx) > .3 ? -Math.sign(b.vx) : this.side || (P.b.x < b.x ? -1 : 1); w.goes(L.who, { x: clamp(b.x + side * .75, 1.2, 9.6), z: b.z - .16, face: side < 0 ? 0 : Math.PI, v: 1.75 });
    if (this.note && (this.note.t -= dt) <= 0) this.note = null; if (this.shook > 0) { this.shook -= dt; const u = Math.sin((.9 - this.shook) * 14); P.b.look = this.shook > 0 ? { x: P.b.x + u * 2, y: 1.5, z: P.b.z + 1 } : null; } /* no, not here */
  }
  put(L, now) { const w = this.w, m = w.set.marks[L.mark], set = (n, x, z) => { if (now) { const b = w.people[n].b; w.goes(n, null); b.place(x, z, .4); b.face = .4; } else w.goes(n, { x, z, face: .4, v: 1.4, free: 1 }); }; set(L.who, m.x, m.z); L.with.forEach(n => set(n, m.x + BESIDE[n][0], m.z + BESIDE[n][1])); }
  right() { this.w.sound.make('knuckle', { level: .4 }); this.put(this.now_); this.w.people[this.now_.who].b.look = null; this.i++; this.stage++; this.note = null; this.shook = 0; this.side = 0; if (this.i >= LEAD.length) this.end(1.8); }
  wrong(L, n) { this.w.sound.make('fingertip', { level: .5 }); this.note = { t: 2.6, text: n ? `This is ${NUMBER[n]}. ${L.who} stands on ${NUMBER[L.mark]}.` : 'Stand on a number first.' }; if (!n) return; this.offs++; this.shook = .9; if (!this.told[L.say]) { this.told[L.say] = 1; this.w.remark(this.id, L.say); } }
  end(s) { this.over = 'done'; this.w.after_(s, () => { this.done = this.w.t; this.o.finish(null); }); }
  mark() { if (this.over || this.auto) return; this.auto = 1; for (const L of LEAD.slice(this.i)) { this.put(L); this.w.people[L.who].b.look = null; } this.i = LEAD.length; this.end(1.8); } /* they all go to their places by themselves, in sight */
  leave() { this.over = 'left'; this.o.finish(null); }
  kept() { return { i: this.over || this.auto ? LEAD.length : this.i, told: this.told }; }
  take({ i, told }) { this.told = told || {}; this.i = i; for (const L of LEAD.slice(0, i)) this.put(L, 1); if (i >= LEAD.length) this.end(.5); }
  view() { return null; }
  strip() { const L = this.now_; return { list: [], say: this.over || !L ? '' : this.note ? this.note.text : `${L.who} is behind you, and stands on ${NUMBER[L.mark]}.` }; }
}
