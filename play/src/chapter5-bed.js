// The two rounds of chapter five in which nobody dances. The breath is the same as in the others, and so is the slip: Phrase5 with something else moved by it.
//   Bed5    `ebb-bed`. The bed with Ines in it goes along the ward to the last door: it rolls while Berit breathes out, hardly at all while she breathes in, and stands while she holds her breath. → is held all the way. Berit pushes, and Sunniva walks backwards in front of it with her shoulders up
//   Held5   `ebb-held`. Berit lies on her side with her back to Sunniva's hands. Space alone. Nothing at all seems to come of the first breath out, on the second her shoulder comes down, and on the third her head
import { clamp, lerp, smooth } from './draw.js';
import { stride } from './clip.js';
import { Phrase5, breathAt } from './chapter5-phrase.js';
import { LEARN5 } from './chapter5-clip.js';
import { BED } from './chapter5-sets.js';
import { wheels } from './chapter5-air.js';

const NINES = 4;
export const BEDS5 = {
  'ebb-bed': { kind: 'bed5', as: 'bed', pulses: [1, NINES * 9], pace: LEARN5, segs: [{ key: 'right', a: 1, b: NINES * 9 + 1, word: 'push', at: 1 }], taps: [], none: [], off: { full: 'off1', arrow: 'off2', empty: 'off3' }, walkTo: 'Walk to the end of the bed.', wait: 'Sunniva is taking the other end.' },
  'ebb-held': { kind: 'held5', as: 'breathe', wait: 'Sunniva is sitting down behind you.', pulses: [1, 23], pace: LEARN5, cue: 'ebb-held', segs: [], taps: [], none: [], walkKey: 1, rest: .35 /* she lies there already: there is nothing to come to rest from */, off: { soon: 'off1', full: 'off2', early: 'off2', empty: 'off3' } },
};

export class Bed5 extends Phrase5 {
  lay() {
    const w = this.w, B = this.bed = w.bed5, A = w.set.at; const { x, z } = w.bedOut ? A.bed : B; /* she may be here while the bed is still on its way out of the ward: the crosses go where it will stop */ this.from = x; this.to = A.last.x; this.place = { x, z }; this.startAt = this.stand = { x: x - BED.half - .42, z, face: 0 };
    this.lead5 = { x: x + BED.half + .42, z, face: Math.PI }; this.sunniva = w.people.Sunniva; this.v = 0;
  }
  here() { if (this.came) return true; const w = this.w, b = this.sunniva.b; if (Math.hypot(b.x - this.lead5.x, b.z - this.lead5.z) < .1) this.came = 1; else if (!w.walks5?.Sunniva && !w.bedOut) w.goes5('Sunniva', { ...this.lead5, v: 1.2 }); return !!this.came && !w.bedOut; }
  // how far along it has got at pulse p: most of a nine's way in the first three pulses of the breath out
  far(p) { const each = 1 / NINES, k = Math.floor((p - 1) / 9), B = breathAt(p), u = B.way === 'out' ? .88 * smooth(0, 1, Math.pow(B.u, .8)) : .88 + .12 * B.u; return clamp((k + u) * each); }
  dress(dt, _, live) {
    if (this.w.bedOut) return; const w = this.w, b = w.b, B = this.bed, a = this.sunniva.b, x = lerp(this.from, this.to, this.running || this.over ? this.far(this.p) : 0), v = dt > 0 ? (x - B.x) / dt : 0; B.x = x; B.breath = .5 + .5 * Math.sin(w.t * 1.5); wheels(w, live || Math.abs(v) > .02 ? Math.abs(v) : 0); if (this.state === 'place') return;
    if (this.over && this.rest) return; const on = !this.over || this.over && (this.rest = 1), push = this.running && !this.over ? 1 : .4;
    for (const [q, X, back, face] of [[b, x - BED.half - .42, 0, 0], ...(this.came ? [[a, x + BED.half + .42, 1, Math.PI]] : [])]) { if (on && Math.abs(X - q.x) > .0005) stride(w, q, dt, (X - q.x) / Math.max(dt, 1e-3), !!back); q.x = X; q.z = B.z; q.face = face; q.want.fold = back ? .04 : .1 + .12 * push * (1 - this.full); const h = (s, y) => ({ x: x + (back ? 1 : -1) * (BED.half + .02), y, z: B.z + s * .24, dir: [1, -.2, 0], palm: [0, -1, 0], curl: .85 }); q.hands = { l: h(back ? 1 : -1, back ? .9 : 1.04), r: h(back ? -1 : 1, back ? .9 : 1.04) }; }
    a.air5 = { k: .9, shrug: this.over ? .2 : .75 }; /* she holds her breath the whole way */
  }
  finish(v) { super.finish(v); this.w.shown.rolled = 1; for (const b of [this.w.b, this.sunniva.b]) { b.hands = { l: null, r: null }; b.want.fold = 0; } this.sunniva.b.air5 = null; wheels(this.w, 0); }
  view() { return this.w.hold_([[{ x: this.bed.x, z: this.bed.z }, 2.1, 2.1]], .44); }
  saying() { const s = super.saying(); if (this.running && !this.hang && !this.bad && s === 'Out.') return 'Out. It rolls.'; if (this.running && !this.hang && s === 'In.') return 'In.'; return s; }
}

export class Held5 extends Phrase5 {
  lay() { const w = this.w; this.place = { x: w.b.x, z: w.b.z }; this.startAt = this.stand = { x: w.b.x, z: w.b.z }; this.state = 'ready'; this.sunniva = w.people.Sunniva; w.goes5('Sunniva', null); w.sits5?.('Sunniva', w.set.at.sit); }
  here() { if (this.came) return true; const w = this.w; if ((w.lies5?.k ?? 1) >= 1 && w.people.Sunniva.on5) this.came = 1; this.waits = (this.waits || 0) + 1; if (this.waits > 600) this.came = 1; return !!this.came; }
  key(k, on) { if (k !== 'space') return; super.key(k, on); }
  // how much of herself she is still holding up: 1 at first. What each breath out takes away
  dress() { const w = this.w, p = this.state === 'run' || this.over ? this.p : 0, L = w.lies5; if (!L) return; L.tight = 1 - .06 * smooth(1, 6, p) - .44 * smooth(10, 14.5, p) - .5 * smooth(19, 23, p); L.head = smooth(19.5, 23.5, p); if (!this.over) L.air = this.full; /* and when it is over she goes on breathing by herself: bedside() in chapter5.js */ w.people.Sunniva.b.air5 = { k: this.over ? L.air : this.full, shrug: 0 }; }
  view() { const A = this.w.set.at.bed; return this.w.hold_([[{ x: A.x, z: this.w.set.z[1] }, 1.1, .95]], .72); }
}
