// Learning. One engine: a place to stand, one button, the score's clock. A kind is { down(t), up(t), floor(on), update(dt), draw..., done }.
// Everything is judged in whole counts. A bout ends by calling finish(value): a number to write, or null if she walked away.
import { TUNE } from './tuning.js';
import { clamp, lerp, smooth } from './draw.js';
import { Fingers, Place } from './company.js';

// NO ROUND IS EVER THE SAME AS THE ONE BEFORE. Each entry is the one thing that has changed when she takes hold again.
// `match` is walked by rounds that somebody really danced, `off` by rounds that nobody did. When `off` runs out the story goes on
// with the figure as uncertain as she left it. `last` is watched after the last true round, for so many counts. Add a round by adding a line; world.change() is where each word is carried out.
export const BOUTS = { // the numbers live here, under the id in the tag, and not in the tag
  'laying-out': { kind: 'count', cue: 'learn-laying-out', layers: [[7, 4], [5, 6]], second: 'down', music: 11, rounds: 2, // two true rounds and it is learned, once with him and once alone, each worth half of the most it may write
    last: { change: 'behind', counts: 8, note: 'after the last true round, with nothing to press: somebody enters behind her, one phrase late, in line, and walks the seven' },
    match: [
      { change: 'alone', note: 'he stops going with her and watches; her knee remarks on it' },
      // for a longer bout: with two rounds these two are not reached
      { change: 'lamp', note: 'the lamp is brought nearer: the ground she dances on is lit further along' },
      { change: 'both', note: 'the music leans on five and six while the feet go on in seven and four; the water comes up; the count is in figures' }],
    off: [
      { change: 'said', note: 'he says whose count that was, and she starts nearer the front of the step' },
      { change: 'lead', note: 'he says another; he goes first, she can follow' },
      { change: 'accent', note: 'a neighbour says seven; the weight in the music moves from seven and four to five and six' },
      { change: 'water', note: 'the water comes up a mark; he tells her to go when he goes' }] },
  'laying-out-tape': { kind: 'count', cue: 'tape-laying-out', layers: [[7]], second: 'wait', music: 11, plain: true,
    match: [], // one true round, walked with him, and it is done
    last: { change: 'listen', counts: 5, note: 'after it, with nothing to press: he stops and listens, and the four empty prints go on alone' },
    off: [{ change: 'said', note: 'he says whose count that was, and she starts nearer the front' }, { change: 'said', note: 'he says another, and she starts further back' }, { change: 'lead', note: 'he puts his foot down next to hers' }] },
  'ambrose-down': { kind: 'lean' },
  'tram-hands': { kind: 'fingers', as: 'count', plain: true }, // company.js, both of these
  'laying-out-places': { kind: 'place' },
};

export class Count {
  constructor(w, id, data, o) { Object.assign(this, { w, id, data, o }); this.sure = o.sure || 0; this.most = o.most ?? .8; this.start = null; this.seq = []; this.last = null; this.end = null; this.stage = 0; this.good = 0; this.offs = 0; this.prev = ''; this.steadied = {}; this.pull = 0; this.memory = 1 - this.sure; this.paint = 0; this.pairs = []; this.prints = []; this.taught = 0; this.idle = 0; this.dry = 0; this.help = !!o.with; this.changed = []; this.q = 0; this.steps = 0; this.log = []; this.rec = []; this.tail = 0; this.over = null; this.started = false; this.emptied = 0; this.fresh = true; this.setDown = 0; this.auto = null; this.doubt = 0; this.show = null; this.enter = null; this.changes = ['with him, one pair']; }
  now(t) { return this.w.sound.counts(t); }
  get holding() { return this.start != null; }
  get mode() { return this.seq.length === 0 ? 'walk' : this.data.second; }
  down(t) { // hold: she starts on the next count, or goes straight on if she has only just let go
    if (this.over || this.holding || this.auto && !this.byM) return; /* while it is being marked her own holding does nothing */ this.idle = 0; if (!this.started) { this.started = true; this.w.sound.memory(this.memory); const on = this.w.sound.playing(this.data.cue) && this.now() != null; this.join = on && !this.auto; /* the tape is running: join it at its next eleven. Marking does not wait for that */ if (!on) this.w.sound.cue(this.data.cue, { from: 0, now: true }); this.w.sound.eleven(this.beat || '7+4'); this.w.sound.make('breath', { level: .4 }); }
    if (this.setDown) this.again(); const c = this.now(t) ?? 0; this.start = this.seq.length && c - this.end <= TUNE.join ? this.end : this.join ? this.data.music * Math.max(0, Math.ceil((c - .25) / this.data.music)) : Math.max(0, Math.ceil(c - .25)); this.phrase = this.mode; if (this.phrase === 'walk') this.from = this.steps = 0; }
  up(t) { if (!this.holding || this.auto && !this.byM) return; const c = this.now(t) ?? 0, len = c - this.start, n = Math.floor(len + TUNE.half); this.start = null; this.idle = 0; if (len < 0 && this.join) return; this.join = false; // let go before the eleven came round: nothing has begun
    if (this.phrase === 'wait') return; if (len < TUNE.shortest) { if (this.phrase === 'walk') { this.w.stumble(); this.steps = 0; this.again(true); } return; }
    const first = this.phrase === 'walk'; this.seq.push(Math.min(n, 12)); this.end = c - len + n; if (first) { this.steps = Math.min(n, 9); this.emptied = 0; if (this.data.second === 'wait') this.settle(true); } else { this.q = Math.max(this.q, .8); this.settle(true); } this.taught = Math.max(this.taught, first ? 2 : 3); }
  settle(set) { // the pair is down: a round is over
    this.setDown = 1; this.w.setPair(this); const k = this.seq.join(','), match = this.data.layers.some(l => l.join() === k); this.log.push({ seq: this.seq.slice(), match, sure: this.sure });
    if (match) { const D = this.data; this.stage++; this.dry = 0; this.doubt = 0; if (D.plain ? this.stage > D.match.length : D.rounds ? this.stage >= D.rounds : this.sure >= .8 - 1e-6 && this.prev === 'match') this.over = 'done'; if (!D.plain) this.sure = Math.min(this.most, +(this.sure + (D.rounds ? this.most / D.rounds + .001 : TUNE.trueGain)).toFixed(3)); this.prev = 'match'; this.enter = D.match[this.stage - 1] || null; }
    else { this.dry++; this.doubt = TUNE.doubt; if (this.prev === k && !this.steadied[k]) { this.steadied[k] = 1; if (!this.data.plain) this.sure = Math.min(this.most, this.sure + TUNE.steadyGain); } this.prev = k; const o = this.data.off[this.offs++]; if (o) { this.enter = o; if (this.offs <= 3) this.w.remark(this.id, 'off' + this.offs); else this.w.remark(this.id, 'help'); } else this.over = 'done'; } // nobody is kept here: the scene goes on
    if (this.over) { this.enter = null; const L = match && this.data.last; if (L) { this.tail = L.counts; this.w.change(this, L.change, 'next'); this.changes.push(L.note); } } else if (match && this.enter) this.w.change(this, this.enter.change, 'now');
    this.w.sound.make('patten', { level: .7 }); }
  again(stumble) { if (!stumble) { if (this.enter) { this.w.change(this, this.enter.change, 'next'); this.changed.push(this.enter.change); this.changes.push(this.enter.note); this.enter = null; }  this.prints.forEach(p => p.age++); this.prints = this.prints.filter(p => p.age < 3); } this.rec = []; this.seq = []; this.end = null; this.q = 0; this.steps = 0; this.setDown = 0; this.emptied = 0; this.fresh = true; }
  floor(on, t) { // the Down key. On the steps it is the second hold. In the shop it finds something nobody has mentioned
    if (this.data.second === 'down') { if (on && this.seq.length && !this.holding && !this.setDown) { this.down(t); this.byDown = true; } else if (!on && this.byDown) { this.byDown = false; this.up(t); } } else if (on) { this.w.b.want.kneel = 1; if (!this.found) { this.found = true; this.w.remark('floor', 'kneel'); } } else this.w.b.want.kneel = 0; }
  update(dt) {
    const c = this.now(); this.idle += this.holding ? 0 : dt; if (this.auto) this.auto(c); if (this.idle > TUNE.helpIdle && this.started && !this.help) { this.help = true; this.idle = 0; this.w.remark(this.id, 'help'); }
    this.pull = clamp(this.pull + (this.holding && this.phrase !== 'wait' ? dt / (TUNE.gather * .8) : this.setDown ? 0 : -dt / (TUNE.slip * .8))); const want = clamp(1 - this.sure + this.doubt + TUNE.wobble * (1 - 2 * this.pull)); this.memory += (want - this.memory) * (1 - Math.exp(-TUNE.memoryEase * dt)); this.w.sound.memory(this.memory);
    this.paint = clamp(this.paint + (this.started && !this.data.plain && !this.half && !this.over ? dt / .9 : 0)); if (c == null) return;
    if (this.holding) { const g = c - this.start; if (this.phrase === 'walk') { this.steps = clamp(g, 0, 9); this.taught = Math.max(this.taught, g > 5.4 ? 1 : 0); } else if (this.phrase === 'down') this.q = clamp(g / 4); }
    else if (this.seq.length && this.q > 0 && !this.setDown) this.q = Math.max(0, this.q - dt * .5); else if (this.setDown && this.q > 0) this.q = Math.min(1, this.q + dt * .8);
    if (this.seq.length === 1 && !this.holding && this.emptied < this.data.music - this.seq[0] && this.q < .1) { const k = Math.floor(c - this.end) + 1; while (this.emptied < Math.min(k, this.data.music - this.seq[0])) { this.emptied++; this.w.emptyPrint(this, this.emptied); } } // the music goes on, with nobody in it
    if (this.over === 'done' && !this.closing && !(this.tail && c < this.end + this.tail)) { this.closing = true; this.w.after_(this.data.last && this.prev === 'match' ? .2 : 1.5, () => this.o.finish(this.data.plain ? null : this.sure)); } }
  // the rounds already danced, for a saved game, and taking them up again: she walks back to the tape and goes on from there
  kept() { const { stage, offs, prev, steadied, dry, changed, enter } = this, M = this.auto && !this.over, rise = enter && /^(both|water)$/.test(enter.change) ? 1 : 0; return { log: M ? [...this.log, { seq: this.data.layers[0], match: true, sure: this.sure }] : this.log, stage, offs, sure: M ? Math.max(this.sure, this.most) : this.sure, prev, steadied, dry, changed: enter ? [...changed, enter.change] : changed, tide: Math.min(3, (this.w.tide || 0) + rise), over: M || this.over && this.over !== 'left' }; } // being marked counts as marked
  take({ changed, over, tide, ...k }) { Object.assign(this, k, { changed }); this.offs = 0; for (const c of changed) { if (this.data.off.some(o => o.change === c)) this.offs++; this.w.change(this, c, 'next'); } this.offs = k.offs; if (tide != null) this.w.tide = tide; /* each change as it was the first time, by how many rounds had been missed then, and the water no higher than it was */ this.memory = 1 - this.sure; if (over) { this.over = 'done'; this.closing = true; this.w.after_(.6, () => this.o.finish(this.data.plain ? null : this.sure)); } }
  mark() { if (this.over) this.tail = 0; /* what is only watched is over */ if (this.auto || this.over) return; this.half = true; let st = 0; this.start = null; this.join = this.byDown = false; this.again(true); const go = on => { this.byM = 1; this[on ? 'down' : 'up'](performance.now()); this.byM = 0; }; this.auto = c => { if (st === 0) { go(1); st = 1; } else if (st === 1 && c - this.start >= 7) { go(0); if (this.data.second !== 'down') st = 9; else { go(1); st = 2; } } else if (st === 2 && c - this.start >= 4) { go(0); st = 9; } if (st === 9 && !this.over) { this.over = 'marked'; this.sure = Math.max(this.sure, this.most); this.w.after_(.9, () => this.o.finish(this.data.plain ? null : this.sure)); } }; }
  leave() { if (!this.over) { this.over = 'left'; this.o.finish(null); } }
}
export class Lean { // a stand-in with the right shape: hold and they go down together, take it back and he stops where he is
  constructor(w, id, data, o) { Object.assign(this, { w, id, data, o }); this.p = 0; this.held = false; this.taught = 0; this.started = true; this.prints = []; this.pairs = []; this.memory = 1; this.paint = 0; }
  down() { this.held = true; } up() { this.held = false; } floor(on) { this.held = on; } get holding() { return this.held; }
  update(dt) { if (this.over) return; if (this.held) { this.p += dt / 5; this.taught = 2; } const b = this.w.b, a = this.w.amb; b.want.kneel = smooth(0, .8, this.p); a.want.kneel = smooth(.15, 1, this.p); if (this.p >= 1.05) { this.over = 'done'; this.o.finish(null); } }
  mark() { this.p = 1; this.held = true; } leave() { this.over = 'left'; this.o.finish(null); }
}
// A hold that was broken off by a pause: it is as if it had not begun. Nothing is judged, and the rounds before it stand
export function drop(B) { if (!B.holding || B.auto || B.over) return; const k = B.data.kind;
  if (k === 'count') { const walk = B.phrase === 'walk'; B.start = null; B.idle = 0; B.byDown = false; if (walk) B.again(true); } else if (k === 'fingers') Object.assign(B, { start: null, seq: [], steps: 0, home: 1 }); else if (k !== 'lean' || B.p < 1) B.up(); } // a lean that was marked goes on
export const KINDS = { count: Count, lean: Lean, fingers: Fingers, place: Place };
export const startBout = (w, id, args, o) => { const data = BOUTS[id], K = data && KINDS[data.kind]; return K && (!args.kind || args.kind === (data.as || data.kind)) ? new K(w, id, data, o) : null; };
