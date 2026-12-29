// Learning. One engine: a place to stand, one button, the score's clock. A kind is { down(t), up(t), floor(on), update(dt), draw..., done }.
// Everything is judged in whole counts. A bout ends by calling finish(value): a number to write, or null if she walked away.
import { TUNE } from './tuning.js';
import { clamp, lerp, smooth } from './draw.js';
import { Fingers, Place } from './company.js';

// NO ROUND IS EVER THE SAME AS THE ONE BEFORE. Each entry is the one thing that has changed when she takes hold again.
// `match` is walked by rounds that somebody really danced, `off` by rounds that nobody did. When `off` runs out the story goes on
// with the figure as uncertain as she left it. `last` is watched after the last true round, for so many counts. Add a round by adding a line; world.change() is where each word is carried out.
// THE PASSAGES. What is danced in both counts is the tracked dance itself (motion.json, 30 frames a second), 24 frames to a count, so at its own speed (design/dance-score/mapping.md).
//   OPENING (the shop, laying-out-tape): the dance's own quiet opening.
//     two   160         stands still in frame 160 for the two counts before it: no key is held then, so nothing moves her
//     five  161 to 280  slides a foot through, bows over a bending knee with one hand low (the pair goes down around frame 235), and rises with that arm straight up; the four counts after it in the dance (283 to 396) are stillness
//   PASSAGE (the steps, laying-out): the second five and the four that goes to the ground.
//     two   717 to 764  "two for nothing": the held balance. Nobody presses anything
//     five  765 to 884  the leg swings down and through; a step to the right; a step to the left and the turn begins; turning, both arms high; still turning, down into a bent knee and up
//     four  885 to 980  arms up, legs crossed, down to sitting; folds over, hands at the feet, where a pair is set down; comes up sitting, arms open; holds it
// mends: [from, to], frames between which the tracker lost her. The body goes evenly from the one to the other instead. down: the part used where she goes down as somebody else did, on the stage (clipPose() in world.js): from standing to the hands at the feet
export const OPENING = { id: 'shop', count: 24, two: [160, 160], five: [161, 280], after: [281, 396], /* what the dance does in the four counts after it: she stands, and the raised arm folds slowly down over her head. Nobody presses anything for it: it plays once her five is right, while the music's four go on (the developer: "you didn't even let the hand play at the end") */ mends: [], handsDown: 3.1, oneHand: 'l', turn: -20 };
export const PASSAGE = { id: 'steps', count: 24, two: [717, 764], five: [765, 884], four: [885, 980], mends: [[901, 915], [929, 949], [949, 981]], down: [886, 921], handsDown: 6.35, turn: 160 };
export const BOUTS = { // the numbers live here, under the id in the tag, and not in the tag. lead: how many counts at the front of each eleven are for nothing
  'laying-out': { kind: 'count', cue: 'learn-laying-out', passage: PASSAGE, layers: [[5, 4]], second: 'down', lead: 2, music: 11, rounds: 2, // two true rounds and it is learned, once with him and once alone, each worth half of the most it may write
    last: { change: 'behind', counts: 11, note: 'after the last true round, with nothing to press: somebody dances it behind her, one phrase late, in line: the two, the five and the four' },
    match: [
      { change: 'alone', note: 'he stops going with her and watches; her knee remarks on it' },
      // for a longer bout: with two rounds these two are not reached
      { change: 'lamp', note: 'the lamp is brought nearer: the ground she dances on is lit further along' },
      { change: 'both', note: 'the music leans on five and six while the feet go on in five and four; the water comes up; the count is in figures' }],
    off: [
      { change: 'said', note: 'he says whose count that was, and she starts nearer the front of the step' },
      { change: 'lead', note: 'he says another; he goes first, she can follow' },
      { change: 'accent', note: 'a neighbour says the number; the weight in the music moves to five and six' },
      { change: 'water', note: 'the water comes up a mark; he tells her to go when he goes' }] },
  'laying-out-tape': { kind: 'count', cue: 'tape-laying-out', passage: OPENING, layers: [[5]], second: 'wait', lead: 2, music: 11, plain: true,
    match: [], // one true round, danced with him, and it is done
    last: { change: 'listen', counts: 5, note: 'after it, with nothing to press: he stops and listens, and the four go on alone: only the prints of where the feet would be' },
    off: [{ change: 'said', note: 'he says whose count that was, and she starts nearer the front' }, { change: 'said', note: 'he says another, and she starts further back' }, { change: 'lead', note: 'he puts his foot down next to hers' }] },
  'ambrose-down': { kind: 'lean' },
  'tram-hands': { kind: 'fingers', as: 'count', plain: true }, // company.js, both of these
  'laying-out-places': { kind: 'place' },
};

export class Count {
  constructor(w, id, data, o) { Object.assign(this, { w, id, data, o }); this.sure = o.sure || 0; this.most = o.most ?? .8; this.start = null; this.seq = []; this.last = null; this.end = null; this.stage = 0; this.good = 0; this.offs = 0; this.prev = ''; this.steadied = {}; this.pull = 0; this.memory = 1 - this.sure; this.paint = 0; this.pairs = []; this.prints = []; this.taught = 0; this.idle = 0; this.dry = 0; this.help = !!o.with; this.changed = []; this.q = 0; this.steps = 0; this.log = []; this.rec = []; this.tail = 0; this.over = null; this.started = false; this.emptied = 0; this.fresh = true; this.setDown = 0; this.auto = null; this.doubt = 0; this.show = null; this.enter = null; this.p = -(data.lead || 0); this.from = 0; this.changes = ['with him, one pair']; }
  now(t) { return this.w.sound.counts(t); }
  get holding() { return this.start != null; }
  next(c) { const { lead = 0, music } = this.data; return lead + music * Math.max(0, Math.ceil((c - lead - TUNE.half) / music)); } // where the five begins next, in the music's own eleven. A press up to half a count late still catches the one just gone
  get mode() { return this.seq.length === 0 ? 'walk' : this.data.second; }
  down(t) { // hold: she starts on the next five, or goes straight on into the four if she has only just let go
    if (this.over || this.holding || this.auto && !this.byM) return; /* while it is being marked her own holding does nothing */ this.idle = 0; if (!this.started) { this.started = true; this.w.sound.memory(this.memory); const on = this.w.sound.playing(this.data.cue) && this.now() != null; /* the tape is running: it is joined where it is */ if (!on) this.w.sound.cue(this.data.cue, { from: 0, now: true }); this.w.sound.eleven(this.beat || '7+4'); this.w.sound.make('breath', { level: .4 }); }
    if (this.setDown) this.again(); const c = this.now(t) ?? 0; this.start = this.seq.length && c - this.end <= TUNE.join ? this.end : this.seq.length || this.auto ? Math.max(0, Math.ceil(c - .25)) : this.next(c); /* marking does not wait for the music to come round */ this.phrase = this.mode; if (this.phrase === 'walk') this.steps = 0; else this.from = this.seq[0] >= 5 ? 5 : this.p; /* she goes on from where she stopped */ }
  up(t) { if (!this.holding || this.auto && !this.byM) return; const c = this.now(t) ?? 0, len = c - this.start, n = Math.floor(len + TUNE.half); if (len < 0 && TUNE.pressMode) return; /* the second press came before the five did: it has not begun, so it cannot end */ this.start = null; this.idle = 0; if (len < 0) return; // let go before the five came: nothing has begun
    if (this.phrase === 'wait') return; if (len < TUNE.shortest) { if (this.phrase === 'walk') { this.w.stumble(); this.steps = 0; this.again(true); } return; } /* she stays where she stopped, and the next press takes her back to the balance */
    const first = this.phrase === 'walk'; this.seq.push(Math.min(n, 12)); this.end = c - len + n; if (first) { this.steps = Math.min(n, 9); this.emptied = 0; if (this.data.second === 'wait') this.settle(true); } else this.settle(true); this.taught = Math.max(this.taught, first ? 2 : 3); }
  settle(set) { // a round is over
    this.setDown = 1; const k = this.seq.join(','), match = this.data.layers.some(l => l.join() === k); this.log.push({ seq: this.seq.slice(), match, sure: this.sure });
    if (match) { const D = this.data; this.stage++; this.dry = 0; this.doubt = 0; if (D.plain ? this.stage > D.match.length : D.rounds ? this.stage >= D.rounds : this.sure >= .8 - 1e-6 && this.prev === 'match') this.over = 'done'; if (!D.plain) this.sure = Math.min(this.most, +(this.sure + (D.rounds ? this.most / D.rounds + .001 : TUNE.trueGain)).toFixed(3)); this.prev = 'match'; this.enter = D.match[this.stage - 1] || null; }
    else { this.dry++; this.doubt = TUNE.doubt; if (this.prev === k && !this.steadied[k]) { this.steadied[k] = 1; if (!this.data.plain) this.sure = Math.min(this.most, this.sure + TUNE.steadyGain); } this.prev = k; const o = this.data.off[this.offs++]; if (o) { this.enter = o; if (this.offs <= 3) this.w.remark(this.id, 'off' + this.offs); else this.w.remark(this.id, 'help'); } else this.over = 'done'; } // nobody is kept here: the scene goes on
    this.w.setPair(this, match); if (this.over) { this.enter = null; const L = match && this.data.last; if (L) { this.tail = L.counts; this.w.change(this, L.change, 'next'); this.changes.push(L.note); } } else if (match && this.enter) this.w.change(this, this.enter.change, 'now');
    if (this.data.plain && this.over && !this.landed) this.w.sound.make('patten', { level: .7 }); }
  again(stumble) { if (!stumble) { if (this.enter) { this.w.change(this, this.enter.change, 'next'); this.changed.push(this.enter.change); this.changes.push(this.enter.note); this.enter = null; }  this.prints.forEach(p => p.age++); this.prints = this.prints.filter(p => p.age < 3); } this.rec = []; this.seq = []; this.end = null; this.q = 0; this.steps = 0; this.setDown = 0; this.emptied = 0; this.fresh = true; }
  floor(on, t) { // the Down key. On the steps it is the second hold. In the shop it finds something nobody has mentioned
    if (this.data.second === 'down') { if (on && this.seq.length && !this.holding && !this.setDown) { this.down(t); this.byDown = true; } else if (!on && this.byDown) { this.byDown = false; this.up(t); } } else if (on) { this.w.b.want.kneel = 1; if (!this.found) { this.found = true; this.w.remark('floor', 'kneel'); } } else this.w.b.want.kneel = 0; }
  update(dt) {
    const c = this.now(); this.idle += this.holding ? 0 : dt; if (this.auto) this.auto(c); if (this.idle > TUNE.helpIdle && this.started && !this.help) { this.help = true; this.idle = 0; this.w.remark(this.id, 'help'); }
    this.pull = clamp(this.pull + (this.holding && this.phrase !== 'wait' ? dt / (TUNE.gather * .8) : this.setDown ? 0 : -dt / (TUNE.slip * .8))); const want = clamp(1 - this.sure + this.doubt + TUNE.wobble * (1 - 2 * this.pull)); this.memory += (want - this.memory) * (1 - Math.exp(-TUNE.memoryEase * dt)); this.w.sound.memory(this.memory);
    this.paint = clamp(this.paint + (this.started && !this.data.plain && !this.half && !this.over ? dt / .9 : 0)); if (c == null) return;
    if (this.holding) { const g = c - this.start; if (this.phrase === 'walk') { this.steps = clamp(g, 0, 9); this.taught = Math.max(this.taught, g > 3.9 ? 1 : 0); }
      if (!this.fresh) { const to = this.phrase === 'walk' ? clamp(g, -(this.data.lead || 0), 5) : this.phrase === 'down' ? clamp(this.from + Math.max(0, g), this.from, 9) : this.p, d = to - this.p; this.p = d > 0 && d < 1.2 ? Math.min(to, this.p + dt / .8 * 2.5) : to; } /* where she is in the passage. A little behind, she catches up; further, the one shape turns into the other (passage.js) */ this.q = clamp((this.p - 5) / 4); }
    { const P = this.data.passage; if (P?.after && this.over && this.tail && !this.holding) this.p = clamp(5 + c - this.end, Math.max(5, this.p), 5 + (P.after[1] - P.five[1]) / P.count); } /* the arm after the five, by the music */
    if (this.seq.length === 1 && !this.holding && this.emptied < 4 && this.q < .1 && !(this.data.plain && !this.over)) { const k = Math.floor(c - this.end) + 1; while (this.emptied < Math.min(k, 4)) { this.emptied++; this.w.emptyPrint(this, this.emptied); } } // the music goes on, with nobody in it
    if (this.over === 'done' && !this.closing && !(this.tail && c < this.end + this.tail)) { this.closing = true; this.w.after_(this.data.last && this.prev === 'match' ? .2 : 1.5, () => this.o.finish(this.data.plain ? null : this.sure)); } }
  // the rounds already danced, for a saved game, and taking them up again: she walks back to the tape and goes on from there
  kept() { const { stage, offs, prev, steadied, dry, changed, enter } = this, M = this.auto && !this.over, rise = enter && /^(both|water)$/.test(enter.change) ? 1 : 0; return { log: M ? [...this.log, { seq: this.data.layers[0], match: true, sure: this.sure }] : this.log, stage, offs, sure: M ? Math.max(this.sure, this.most) : this.sure, prev, steadied, dry, changed: enter ? [...changed, enter.change] : changed, tide: Math.min(3, (this.w.tide || 0) + rise), over: M || this.over && this.over !== 'left' }; } // being marked counts as marked
  take({ changed, over, tide, ...k }) { Object.assign(this, k, { changed }); this.offs = 0; for (const c of changed) { if (this.data.off.some(o => o.change === c)) this.offs++; this.w.change(this, c, 'next'); } this.offs = k.offs; if (tide != null) this.w.tide = tide; /* each change as it was the first time, by how many rounds had been missed then, and the water no higher than it was */ this.memory = 1 - this.sure; if (over) { this.over = 'done'; this.closing = true; this.w.after_(.6, () => this.o.finish(this.data.plain ? null : this.sure)); } }
  mark() { if (this.over) this.tail = 0; /* what is only watched is over */ if (this.auto || this.over) return; this.half = true; let st = 0; this.start = null; this.byDown = false; this.again(true); const go = on => { this.byM = 1; this[on ? 'down' : 'up'](performance.now()); this.byM = 0; }; this.auto = c => { if (st === 0) { go(1); st = 1; } else if (st === 1 && c - this.start >= 5) { go(0); if (this.data.second !== 'down') st = 9; else { go(1); st = 2; } } else if (st === 2 && c - this.start >= 4) { go(0); st = 9; } if (st === 9 && !this.over) { this.over = 'marked'; this.sure = Math.max(this.sure, this.most); this.w.after_(.9, () => this.o.finish(this.data.plain ? null : this.sure)); } }; }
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
