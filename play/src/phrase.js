// kind=phrase: a run of counts out of one tracked clip. The clip is the figure; the player's keys drive it and do not replace it.
//   Before it starts she stands on the cross, and on the last count before her first she goes into the first frame. When it is over she comes to rest, and then the page goes on (rest.js). The first right key starts it on the music's next group of three pulses.
//   A key is right within half a count either side of its number, and the number is lit for exactly that long. The clip then runs on without a hitch.
//   A hold may be let go of while its last count is lit, as in chapter one, or on the number after it. A round that begins inside a hold has it pressed on its first count; one that ends inside a hold is over with it.
//   Not pressed, or let go too soon, or held too long: the clip slows to a tenth and she hangs in the shape she is in, while the music goes on. When the hands are right she goes on, and is back
//   on the music by its next group. So being late costs a wait and never a restart, and the round is over when it has been done once.
// A round is an entry in PHRASES. To make another: which counts, whether anybody dances it with her, and KEYS if its moves are other moves.
import { roll, unroll, MOST } from './roll.js';
import { beside, unbeside } from './beside.js';
import { TUNE } from './tuning.js';
import { clamp, lerp, smooth } from './draw.js';
import { afterRest, START } from './rest.js';
import { frameAt, countAt, reach, stride, SUNG } from './clip.js';

// what each count asks. press: the key goes down and stays down. on: it is still down. free: it comes up. tap: once. nothing: hands off everything
// Two holds and two taps: five of the right arrow, up, down, four of the left arrow. Five and four are what the hands know from chapter one.
export const KEYS = {
  1: { do: 'press', key: 'right', word: 'turn in' }, 2: { do: 'on', key: 'right' }, 3: { do: 'on', key: 'right', word: 'walk' }, 4: { do: 'on', key: 'right' }, 5: { do: 'on', key: 'right' }, 6: { do: 'free', key: 'right' },
  7: { do: 'tap', key: 'up' }, 8: { do: 'tap', key: 'down' },
  9: { do: 'press', key: 'left', word: 'turn' }, 10: { do: 'on', key: 'left', word: 'kick' }, 11: { do: 'on', key: 'left', word: 'back' }, 12: { do: 'on', key: 'left' }, 13: { do: 'nothing', word: 'look' },
};
const NAME = { up: '↑', down: '↓', left: '←', right: '→', space: 'space' };
// off: what has gone wrong, and which bark it sets off, once each. `what` is late, early, long, wrong or bow; n the count it was
export const PHRASES = {
  'herring-across': { counts: [1, 6], tall: 2.3 /* the strip is over her head: in the studio they dance on the front edge of the picture, and there is no floor under their feet */, cue: 'learn-herring', by: { x: .9, z: -.5, ahead: .25, room: .6 } /* room: how far short of the end of the floor he stops, clear of the telephone */, off: (what, n) => what === 'early' ? n > 3 ? 'off1' : 'off2' : what === 'long' ? 'off3' : null },
  'herring-far-side': { counts: [7, 10], cue: 'learn-herring-rain', then: 'rain-square', by: { x: .95, z: -.5, ahead: .25 }, off: (what, n) => n < 9 ? 'off2' : what === 'wrong' ? 'off1' : 'off3' },
  /* the first time it is one thing. How fast: RATE in clip.js */
  herring: { counts: [1, 13], cue: 'learn-herring-rain', then: 'rain-square' /* the music stops with the dance, and the rain never does */, by: { x: .8, z: -.6, ahead: 0 }, off: (what, n) => what === 'bow' ? 'off1' : n >= 11 ? 'off3' : 'off2' },
  /* lost: from here the keys do nothing, the numbers stop agreeing, and she slows to a stop at this frame, bent over */
  'herring-middle': { counts: [1, 13], cue: 'learn-herring', lost: { from: 7, stop: 1409 }, canon: true, mark: 'four' },
  'herring-elbow': { counts: [11, 13], cue: null, by: { x: -.42, z: -.12, ahead: 0, grip: true }, off: what => what === 'bow' ? 'off2' : 'off1' },
};
const THREE = SUNG;

export const HELD = {}; /* every key that is down now, whatever it is for */
const MAP = { arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right', arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down', ' ': 'space', enter: 'space' };
export function listen(w) {
  const stopped = () => !document.getElementById('pause')?.hidden;
  addEventListener('keydown', e => { const k = MAP[e.key.toLowerCase()]; if (!k || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return; HELD[k] = true; if (!stopped() && !w.hold?.text) w.bout?.key?.(k, true); });
  addEventListener('keyup', e => { const k = MAP[e.key.toLowerCase()]; if (!k) return; HELD[k] = false; if (!stopped()) w.bout?.key?.(k, false); });
  addEventListener('blur', () => { for (const k in HELD) HELD[k] = false; });
}

export class Phrase {
  constructor(w, id, data, o) {
    Object.assign(this, { w, id, data, o, state: 'place', got: {}, hung: {}, told: {}, wrongs: 0, clock: 0, idle: 0, late: 0, auto: null, over: null });
    /* what the page and the world read off any bout */
    Object.assign(this, { started: true, holding: false, seq: [], prints: [], pairs: [], changes: [], offs: 0, stage: 0, taught: 0, memory: .6, paint: 0 });
    if (data.tall) this.tall = () => data.tall; [this.c0, this.c1] = data.counts; this.c = this.c0; this.keys = { ...KEYS, [this.c0]: { ...KEYS[this.c0], do: KEYS[this.c0].do === 'on' ? 'press' : KEYS[this.c0].do } }; w.b.release();
    const R = reach(w, this.c0, this.c1), S = w.set, m = data.mark && S.marks?.[data.mark], side = data.by?.x || 0, lo = S.bounds[0] - R.x0 - Math.min(0, side), hi = S.bounds[1] - R.x1 - Math.max(0, side) - (data.by?.room || 0);
    this.place = { x: m ? m.x : clamp(w.b.x, lo, Math.max(lo, hi)), z: m ? m.z : S.size ? S.box[3] : clamp(w.b.z, .55 - R.z0 - Math.min(0, data.by?.z || 0), Math.max(S.z[1] - R.z1, S.z[0])), ref: frameAt(this.c0), turn: 0, scale: 1 }; /* where she is, if the round fits there: then there is nowhere to walk to */
    const P = o.with && w.people?.[o.with[0].toUpperCase() + o.with.slice(1)], q = data.by; if (P && q) this.by = { P, ahead: q.ahead, grip: q.grip, place: { x: this.place.x + q.x, z: this.place.z + q.z, ref: this.place.ref, turn: 0, scale: P.b.scale } };
    if (data.cue) w.sound.cue(data.cue, { from: 0, now: true }); w.sound.memory(.6);
  }
  now() { return null; } down() {} up() {} floor() {}
  owns() { return this.state !== 'place'; } // the keys are for the dance, and do not walk her
  held(k) { return TUNE.pressMode ? !!this.virtual?.[k] : !!HELD[k]; }
  any() { return TUNE.pressMode ? Object.values(this.virtual || {}).some(Boolean) : ['left', 'right', 'up', 'down', 'space'].some(k => HELD[k]); }
  get running() { return this.state === 'run'; }
  get stands() { return !this.running && !this.over && (this.state !== 'wait' || this.clock < this.at - START / THREE); } /* she is still standing, and whoever does it with her */
  ended() { return true; } /* and everybody else who is in it has come to the end of theirs */
  key(k, on) {
    if (this.over || this.auto) return; if (on) this.idle = 0;
    const first = this.keys[this.c0];
    if (TUNE.pressMode) { /* once to begin a hold, once to end it */ if (!on) return; const V = this.virtual ||= {}; if (V[k]) { V[k] = false; return; } const n = this.next(); if (['press', 'on'].includes(this.keys[this.running ? n : this.c0]?.do)) V[k] = true; }
    if (!on) return;
    if (this.state === 'ready') {
      if (k === first.key) { this.state = 'wait'; this.at = this.begins(); }
      else if (k === 'left' || k === 'right') { this.state = 'place'; this.w.b.clip = null; this.w.keys[k] = true; } /* walking off is always allowed */
      return;
    }
    if (!this.running || this.lost) return;
    for (let n = this.c0; n <= this.c1; n++) if (!this.got[n] && this.keys[n].do === 'tap' && this.keys[n].key === k && (this.hang?.n === n || Math.abs(this.c - n) <= .5)) { this.got[n] = 1; if (this.hang?.n === n) this.resume(); return; }
    const n = this.next(), want = this.keys[n]; if (want && want.key !== k && this.keys[Math.round(this.c)]?.key !== k && (want.do === 'tap' || want.do === 'press') && this.c > n - .5) this.say('wrong', n);
  }
  begins() { return Math.ceil(this.clock + .12) + (this.data.canon ? 4 : 0); } /* with the others: she counts them in, five, six, seven, eight (the developer, a dancer: "who says one two three ever in dance studio? isn't it always 5 6 7 8"). It was three counts, and the strip said One, Two, Three */
  next() { for (let n = this.c0; n <= this.c1; n++) if (!this.got[n]) return n; return this.c1 + 1; }
  say(what, n) { const k = this.data.off?.(what, n); if (k && !this.told[k]) { this.told[k] = 1; this.w.remark(this.id, k); } }
  stop(n, what) { if (this.hang) return; this.hang = { n, what, crept: 0, t: 0 }; this.hung[n] = 1; this.go = null; this.say(what, n); }
  resume() { // back on the music by its next group of three, wherever in the move she was left hanging
    const m = Math.ceil(this.c + .25); let T = Math.ceil(this.clock + .35); if ((m - this.c) / (T - this.clock) > 1.6) T++; this.hang = null; this.go = { from: this.c, t: this.clock, m, T };
  }
  tick(dt) { // the count, in groups of three pulses. It goes by the page and is drawn on to the music, so it never jumps
    this.clock += dt / THREE; const s = this.w.sound, c = this.data.cue && s.playing(this.data.cue) ? s.counts() : null; if (c == null) return; const d = c * 2 / 3 - this.clock, off = d - Math.round(d); this.clock += clamp(off, -dt * .35, dt * .35);
  }
  update(dt) {
    const w = this.w, b = w.b; this.tick(dt); this.idle += dt; if (this.over) { this.show(); return; }
    if (this.state === 'place') {
      const dx = this.place.x - b.x, dz = this.place.z - b.z, dir = w.keys.left || w.keys.right; this.near = Math.abs(dx) < .45;
      if (this.near && !dir) { b.face = w.passage.heading(w.m.at(this.place.ref / w.m.fps)); const d = Math.hypot(dx, dz), v = Math.min(1.5, 3 * d + .05), k = Math.min(1, dt * 6); if (d > .3 || this.steps && d > .06) { this.steps = 1; stride(w, b, dt, Math.min(v, d / Math.max(dt, 1e-3)), false, Math.atan2(dz, dx)); } /* out on the square the cross may be two metres nearer to us than she is: those are steps, and not a slide */ else { this.steps = 0; b.x += dx * k; b.z += dz * k; } if (d < .05) this.state = 'ready'; }
    }
    if (this.state === 'wait') { if (this.keys[this.c0].do === 'press' && !this.held(this.keys[this.c0].key) && !this.auto && !this.data.canon) this.state = 'ready'; else if (this.clock >= this.at) { this.state = 'run'; this.off = this.at - this.c0; if (this.keys[this.c0].do !== 'press' || this.auto || this.held(this.keys[this.c0].key)) this.got[this.c0] = 1; /* let go of while the others counted three: it is late, and not too soon */ w.sound.make('breath', { level: .4 }); } }
    if (this.running) this.run(dt);
    if (this.idle > 14 && !this.told.help && this.state !== 'run' || this.hang?.t > 6 && !this.told.help) { this.told.help = 1; w.remark(this.id, 'help'); }
    const done = Object.keys(this.got).length / (this.c1 - this.c0 + 1); this.memory += ((this.lost ? .95 : this.hang ? .8 : .55 * (1 - done)) - this.memory) * (1 - Math.exp(-3 * dt)); w.sound.memory(this.memory); this.show();
  }
  run(dt) {
    const L = this.data.lost;
    if (this.lost) { const stop = countAt(L.stop); this.c = Math.min(stop, this.c + dt / THREE * Math.max(.04, (stop + .06 - this.c) / (stop - L.from))); this.lost += dt; if (this.lost > 7.5) this.finish(null); return; }
    if (this.hang) {
      const H = this.hang, e = this.keys[H.n]; H.t += dt; const d = Math.min(dt / THREE * .1, Math.max(0, .3 - H.crept)); if (H.what !== 'bow') { H.crept += d; this.c += d; }
      if (H.what === 'early' ? this.held(H.key) : e.do === 'nothing' ? !this.any() : e.do === 'free' ? !this.held(e.key) : e.do !== 'tap' && this.held(e.key)) { if (H.what !== 'early') this.got[H.n] = 1; this.resume(); } return;
    }
    if (this.go) { const G = this.go; this.c = lerp(G.from, G.m, clamp((this.clock - G.t) / (G.T - G.t))); if (this.clock >= G.T) { this.off = G.T - G.m; this.go = null; } } else this.c = this.clock - this.off;
    if (L && this.c >= L.from) { this.lost = 1e-3; return; }
    if (this.auto) { for (let n = this.c0; n <= this.c; n++) this.got[n] = 1; } else for (let n = this.c0; n <= this.c1; n++) {
      if (this.got[n]) continue; const e = this.keys[n], d = this.c - n; if (d < -.5) break;
      if (e.do === 'nothing' ? !this.any() : e.do === 'free' ? !this.held(e.key) : e.do !== 'tap' && this.held(e.key)) { this.got[n] = 1; continue; }
      if (e.do === 'on') { this.early(n, e.key); break; } /* let go of in the middle of it */
      if (d >= (e.do === 'nothing' ? .25 : .5)) this.stop(n, e.do === 'nothing' ? 'bow' : e.do === 'free' ? 'long' : 'late'); break;
    }
    if (!this.auto && !this.hang) { // a key that has to stay down until a later number, and did not
      const n = this.next(), e = this.keys[n], p = this.keys[n - 1]; if (n <= this.c1 && e.do === 'on' && this.got[n - 1] && this.c < n - .5 && !this.held(p.key)) this.early(n, p.key);
    }
    const end = this.c1 === 13 ? 13.95 : this.c1 + .9; if (this.c >= end && this.next() > this.c1) this.finish(1);
  }
  early(n, key) { this.stop(n, 'early'); this.hang.key = key; }
  finish(v) { // done once is done. How sure she is of it: the share of the counts that did not hang
    if (this.over) return; this.over = 'done'; this.w.keys.left = this.w.keys.right = false; /* an arrow still down belonged to the dance, and does not walk her off when it is over */ if (this.data.then) this.w.sound.cue(this.data.then); const all = this.c1 - this.c0 + 1, share = 1 - Object.keys(this.hung).length / all; this.value = v == null ? null : (this.auto ? 1 : share) * (this.o.most ?? .8); afterRest(this.w, this.lost ? .1 : .7, () => { this.done = this.w.t; this.o.finish(this.value); }, () => this.ended());
  }
  show() { // the clip on her, and on whoever does it with her
    const w = this.w, b = w.b, off = b => { if (b.clip?.own === this) b.clip = null; }; if (this.over || this.stands) off(b); else b.clip = { f: frameAt(Math.min(this.c, 14)), place: this.place, own: this, loud: this.running ? .5 : 0 };
    const q = this.by; if (q) { const a = q.P.b, there = Math.hypot(a.x - q.place.x, a.z - q.place.z) < .12; if (this.over) off(a); else if (this.stands && there) { q.P.path = null; off(a); a.face = w.passage.heading(w.m.at(q.place.ref / w.m.fps)); } else if (this.running || there || a.clip?.own === this) { q.P.path = null; const c = this.running ? Math.min(this.c + (this.hang ? 0 : q.ahead * smooth(this.c0, this.c0 + .6, this.c) /* he draws ahead, and does not jump there */), this.c1 + .95) : this.c0; q.c = q.c == null ? c : Math.max(q.c, c); a.clip = { f: frameAt(q.c), place: q.place, own: this, loud: this.running ? .2 : 0, grip: q.grip && b }; } else q.P.path = { x: q.place.x, z: q.place.z, face: 0 }; }
    if (this.data.canon && w.canon) { w.canon.own = this; w.canon.c = this.running ? this.lost ? w.canon.c + w.dt2 / THREE * .12 * clamp((8.1 - w.canon.c) / .25) /* she has stopped, and they go on without her, slower and slower, until the page does */ : this.c : this.state === 'wait' ? this.c0 - (this.at - this.clock) : this.c0 - 4; }
  }
  mark() { if (this.over || this.auto) return; this.auto = true; this.hang = null; if (this.running) this.resume(); else { this.state = 'wait'; this.at = this.begins(); } }
  leave() { this.over = 'left'; this.done = this.w.t; this.o.finish(null); }
  kept() { return { over: !!this.over || !!this.auto, value: this.auto ? this.o.most ?? .8 : this.value ?? null }; } // for a saved game: a round broken off begins again from its first count
  take({ over, value }) { if (!over) return; this.over = 'done'; this.w.after_(.4, () => { this.done = this.w.t; this.o.finish(this.data.lost ? null : value); }); }
  view() { const L = [[this.w.b, 1.05, 1.05]]; if (this.by) L.push([this.by.P.b, .8, .8]); return this.w.hold_(L, .52); }
  // ---- the strip: the numbers of this round, and under each the key for it ----
  strip() {
    const now = !this.running || this.lost || this.over ? 0 : this.hang ? this.hang.n : Math.round(this.c), list = row(this.keys, this.c0, this.c1, now, n => !!this.got[n]);
    if (this.lost) { const from = this.data.lost.from; list.forEach((q, i) => { const n = this.c0 + i; q.lit = false; q.bar = null; q.word = ''; if (n >= from && this.lost > (n - from) * .3) q.n = ''; }); } /* the count is lost: what she has danced stays, the keys go, and the numbers still to come go out one after the other. It showed the numbers the porters near her were on, which made sense while each of them was on another count; now that they are all on one it read "6 6 6 6", and the developer: "the strip changes to just numbers 7777 8888 whatever and I cannot follow anymore" */
    return { list, say: this.saying() };
  }
  saying() {
    const press = TUNE.pressMode; if (this.lost && !this.over) return 'You have lost the count. There is nothing to press.'; /* said, so that nobody goes on trying to follow */ if (this.over || this.lost || this.auto) return ''; if (this.state === 'place') return this.near ? '' : 'Walk to the cross on the floor.'; const f = this.keys[this.c0];
    if (this.state === 'ready') return `${f.do === 'press' && !press ? 'Hold' : 'Press'} ${NAME[f.key]} to begin.`; if (this.state === 'wait') return this.data.canon ? ['And.', 'Five.', 'Six.', 'Seven.', 'Eight.'][clamp(Math.floor(5 - this.at + this.clock), 0, 4)] : 'With the music.';
    const n = this.hang ? this.hang.n : this.next(), e = this.keys[n], k = NAME[e?.key]; if (!e || n > this.c1) return '';
    if (this.hang?.what === 'early') return `Too soon. ${press ? 'Press' : 'Hold'} ${NAME[this.hang.key]} again.`;
    const p = this.keys[n - 1], down = p && (p.do === 'press' || p.do === 'on') && this.held(p.key); /* in the middle of a hold it says one thing from end to end */
    if (!this.hang && this.c < n - .75) return down ? press ? '' : `Keep holding ${NAME[p.key]}.` : '';
    if (e.do === 'nothing' || e.do === 'free') { const q = e.key || p.key; return press ? this.held(q) ? `Press ${NAME[q]} again to let go.` : '' : this.hang && !this.held(q) ? 'Take your hands off the keys.' : this.any() ? 'Let go.' : ''; }
    return e.do === 'on' ? press ? '' : `Keep holding ${k}.` : `${e.do === 'press' && !press ? 'Hold' : 'Press'} ${k}.`;
  }
}

// ---- the numbers from one to another as the slip draws them. A hold is one bar under all its counts, a tap is a key under its own, and letting go has nothing round it ----
export function row(keys, from, to, now, got) {
  const list = []; for (let n = from; n <= to; n++) {
    const e = keys[n], lit = now === n, q = { n: String(n), word: e.word || '', lit, was: got(n) && !lit, bar: null }; list.push(q); if (e.do === 'on' && n > from) continue;
    let end = n; const long = e.do === 'press' || e.do === 'on'; if (long) while (end < to && keys[end + 1].do === 'on') end++; const on = now >= n && now <= end;
    q.bar = { kind: long ? 'hold' : e.do === 'tap' ? 'tap' : 'free', span: end - n + 1, text: long ? TUNE.pressMode ? NAME[e.key] : `hold ${NAME[e.key]}` : e.do === 'tap' ? NAME[e.key] : 'let go', on, was: got(end) && !on };
  } return list;
}
// ---- drawn on the slip at the top of the picture. counting: N shows and hides the numbers ----
let box = null, drawn = '', mine = false;
export function strip(B, counting) {
  const V = document.getElementById('verdict'), S = B?.strip && !B.over ? B.strip() : null; if (B?.strip && B.over) document.getElementById('how').hidden = true; /* danced: what to press isn't said again */ if (!S) { if (mine) { unroll(box); unbeside(); V.textContent = drawn = ''; mine = false; } return; } mine = true;
  if (!box) { const s = document.createElement('style'); s.textContent = `#steps { padding-top: 6px; } #steps:empty { display: none; } #steps > div > * { text-align: center; color: #85755f; white-space: nowrap; }
#steps b { grid-row: 1; font: 400 27px/30px 'Covered By Your Grace'; } #steps i { grid-row: 2; box-sizing: border-box; height: 25px; margin-top: 4px; border: 1.5px solid transparent; font: normal 13px/23px 'Special Elite', monospace; } #steps em { grid-row: 3; font: normal 15px/18px 'IM Fell DW Pica', serif; min-height: 18px; }
#steps .hold, #steps .tap { border-color: #8d7a5c; color: #2a2320; } #steps .hold { border-radius: 13px; } #steps .tap { border-radius: 4px; margin-inline: 6px; } #steps .free { font-size: 12px; }
#steps .was { color: #2a2320; } #steps .hold.was, #steps .tap.was { background: #cdbb8c; } #steps .lit, #steps .tap.lit, #steps .hold.lit { color: #fff7e4; background: #8a1c18; border-color: #8a1c18; }
#steps b.lit { font-size: 36px; } #steps .hold.lit, #steps .tap.lit { font-size: 15px; } #steps .tap.lit { margin-inline: 1px; }`; document.head.append(s); box = document.createElement('div'); box.id = 'steps'; box.setAttribute('aria-hidden', 'true'); document.getElementById('counts').after(box); }
  const list = counting ? S.list : [], key = JSON.stringify(list); let nodes = null; if (key !== drawn || !box.firstChild) { drawn = key; const put = (tag, text, cls, col, span = 1) => { const e = document.createElement(tag); e.textContent = text; e.className = cls; e.style.gridColumn = `${col} / span ${span}`; return e; }, how = q => q.lit || q.on ? 'lit' : q.was ? 'was' : '';
    const bar = (q, i) => { const e = put('i', q.bar.span > 1 ? '' : q.bar.text, `${q.bar.kind} ${how(q.bar)}`, i + 1, q.bar.span); if (q.bar.span > 1) e.append(Object.assign(document.createElement('span'), { className: 'ride', textContent: q.bar.text })); return e; };
    nodes = list.flatMap((q, i) => [put('b', q.n, how(q), i + 1), ...(q.bar ? [bar(q, i)] : []), ...(q.word ? [put('em', q.word, q.was || q.lit ? 'was' : '', i + 1)] : [])]); }
  if (list.length || S.say) document.getElementById('how').hidden = false; /* before it is rolled: what is hidden can't be, and main.js hides the slip in every frame once its words have been told */
  roll(box, nodes, list.map(() => 41), S.at ?? list.findIndex(q => q.lit), B, S.few ? S.few * 44 - 3 : MOST[0]);
  if (V.textContent !== S.say) V.textContent = S.say; if (B.data.kind !== 'place') beside(B); /* leading people to their numbers is walking */
}
