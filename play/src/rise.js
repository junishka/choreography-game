// kind=rise: getting up off the floor, frames 981 to 1164 of the dance. It comes straight after the sitting down that ends chapter one (885 to 980), and its last frame is the step before Herring's first.
//   Five counts of 36.8 frames, 1.23 s at the dance's own speed, and the moves change on them: 981 the left arm sweeps down, back and over; 1018 the left leg goes out behind; 1055 up on to the right knee, both arms overhead, and
//   back away from them; 1091 folded over, hands on the floor, round to the left on hands and feet; 1128 up through the knee into the wide lunge. Herring's music is asked for at this round's own count, BEAT, 1.227 s, a little slower than Herring's 1.09, so it goes at its own speed.
//   Two keys, and always one of them held: the arrow says where she goes. Down for two, up, down, up. She is still when neither is held. A key may change up to SLACK of a count to either side of its number, and nothing stops.
//   Not pressed by then, or let go of too soon: she slows into the shape she is in and hangs there while the music goes on, and with the right key she is back on the music by its next count. A wait, and never a restart.
//   Whoever does it with her sits further to the left, a quarter of a count ahead, and never takes his eyes off the glass (glance(), below).
// When it is over both stay in the lunge. Whoever dances Herring next begins in it: nextFrom() says where, and w.risen carries it to watched.js.
import { TUNE } from './tuning.js';
import { clamp, lerp, smooth } from './draw.js';
import { FPS } from './clip.js';
import * as phrase from './phrase.js';

export const FIRST = 981, LAST = 1164, FIVE = 5, STEP = (LAST + 1 - FIRST) / FIVE, SLACK = .4;
const BEAT = STEP / FPS, RATE = 1.2 / BEAT; /* seconds to one of its counts at the dance's own speed, and how fast the score must play for three of its pulses to be that long (its own clock is 0.4 s a pulse) */
const PARTS = [{ key: 'down', from: 1, to: 3 }, { key: 'up', from: 3, to: 4 }, { key: 'down', from: 4, to: 5 }, { key: 'up', from: 5, to: 6 }], WORDS = ['arm', 'leg', 'knee', 'round', 'stand'], NAME = { up: '↑', down: '↓' };
const HERS = { x: 1.1, z: 1.65 }, HIS = { x: 3.35, z: 1.15 }; /* 30 December, the developer: "when they start from the ground, caisimir should be at the rather center, the teacher". He sits in the middle of the floor, under the middle of the glass, and she on his left, nearer us. What follows this note was true while he went straight on into Herring from where he sat; now he walks to his place for the showing (watched.js, herring-warped), so the left-hand place is no longer needed. She sat at 1.5, and the end of his showing was drawn through her: from 1.1 she comes up out of the lunge clear of where he stops. Before: HERS x 3.05, HIS x 1.12. */ /* where each of them sits, in metres. He goes straight on into Herring, which needs 4.9 m to the right of where he sat, so he has the left-hand place. The floor from the radiator to the telephone is no longer than his dance with its reach: at 1.6 his far side stood on the telephone by the store's door; at 1.12 his toes stop a hand short of its cord, and in the first counts of getting up his outstretched foot reaches the left edge of the picture, under the radiator */
export const RISES = { 'herring-rise': { cue: 'learn-herring', how: { hold: 'Hold down for two counts, then up, then down, and then up.', press: 'Press down once, then up on 3, down on 4, and up on 5.' }, off: what => what === 'early' ? 'off1' : 'off2' } };
const frameOf = c => clamp(FIRST + (c - 1) * STEP, FIRST, LAST);

// THE JOIN. The film cuts between 1164 and 1165 and the place on the floor jumps, 1.93 m across at the pelvis and 1.85 under the standing foot. The poses are the same lunge. So 1165 is put down where 1164 stood, between what the pelvis asks for and what the foot does
const JOIN = { x: -.04, z: .03 };
const nextFrom = b => ({ x: b.x + JOIN.x * b.scale, z: b.z + JOIN.z * b.scale });

export class Rise {
  constructor(w, id, data, o) {
    Object.assign(this, { w, id, data, o, state: 'sit', c: 1, at: 0, off: 0, i: 0, clock: 0, idle: 0, hung: {}, told: {}, begun: {}, order: [], hang: null, go: null, auto: null, over: null });
    /* what the page and the world read off any bout */
    Object.assign(this, { started: true, holding: false, seq: [], prints: [], pairs: [], changes: [], offs: 0, stage: 0, taught: 0, memory: .6, paint: 0 });
    const P = o.with && w.people?.[o.with[0].toUpperCase() + o.with.slice(1)]; this.place = { ...HERS, ref: FIRST, turn: 0, scale: 1 }; if (P) this.by = { P, c: 1, place: { ...HIS, ref: FIRST, turn: 0, scale: P.b.scale, own: glance } };
    w.sound.cue(data.cue, { from: 0, now: true, rate: RATE }); w.sound.memory(.6); w.risen = null;
    w.cut(() => { if (this.over) return; w.b.release(); w.path = null; w.b.clipCut = true; if (P) { P.path = null; w.goes(o.with[0].toUpperCase() + o.with.slice(1), null); P.b.release(); P.b.clipCut = true; } this.state = 'ready'; this.show(); }, .7); /* sitting down is not shown: the picture is held, as it is on the steps */
  }
  now() { return null; } down() {} up() {} floor() {}
  owns() { return true; } // the arrows are for the dance, and do not walk her
  get running() { return this.state === 'run'; }
  key(k, on) { if (on) this.idle = 0; if (k !== 'up' && k !== 'down') return; if (TUNE.pressMode) { if (on) this.virtual = this.virtual === k ? null : k; return; } this.order = this.order.filter(q => q !== k); if (on) this.order.push(k); }
  held() { return TUNE.pressMode ? this.virtual || null : this.order.filter(k => phrase.HELD[k]).at(-1) || null; } // the one pressed last, of those that are down
  begins() { return Math.ceil(this.clock + .12); }
  tick(dt) { // the count goes by the page and is drawn on to the music, so it never jumps
    this.clock += dt / BEAT; const s = this.w.sound, c = s.playing(this.data.cue) ? s.counts() : null; if (c == null) return; const d = c * 2 / 3 - this.clock, off = d - Math.round(d); this.clock += clamp(off, -dt * .35, dt * .35);
  }
  update(dt) {
    const w = this.w; this.tick(dt); this.idle += dt; if (this.over) { this.show(); return; } const k = this.held();
    if (this.state === 'ready' && (k === 'down' || this.auto)) { this.state = 'wait'; this.at = this.begins(); }
    if (this.state === 'wait') { if (k !== 'down' && !this.auto) this.state = 'ready'; else if (this.clock >= this.at) { this.state = 'run'; this.off = this.at - 1; w.sound.make('breath', { level: .4 }); } }
    if (this.running) this.run(dt, k);
    if (!this.told.help && (this.idle > 14 && !this.running || this.hang?.t > 6)) { this.told.help = 1; w.remark(this.id, 'help'); }
    this.memory += ((this.hang ? .8 : .55 * (1 - (this.c - 1) / FIVE)) - this.memory) * (1 - Math.exp(-3 * dt)); w.sound.memory(this.memory); this.show();
  }
  run(dt, k) {
    if (this.hang) { const H = this.hang; H.t += dt; H.v *= Math.exp(-5 * dt); this.c += H.v * dt / BEAT; if (k === PARTS[this.i].key) { this.begun[this.i] = 1; this.resume(); } return; }
    if (this.go) { const G = this.go; this.c = lerp(G.from, G.m, clamp((this.clock - G.t) / (G.T - G.t))); if (this.clock >= G.T) { this.off = G.T - G.m; this.go = null; } } else this.c = this.clock - this.off;
    if (this.c >= 6) return this.finish();
    if (this.auto) { this.i = PARTS.findIndex(p => this.c < p.to); return; }
    let p = PARTS[this.i], q = PARTS[this.i + 1]; if (q && (this.c >= p.to || k === q.key && this.c >= p.to - SLACK)) { this.i++; p = q; q = PARTS[this.i + 1]; }
    if (k === p.key) this.begun[this.i] = 1; else if (this.begun[this.i] ? this.c < p.to - SLACK : this.c >= p.from + SLACK) this.stop(this.begun[this.i] ? 'early' : 'late');
  }
  stop(what) { this.hang = { what, t: 0, v: .6 }; this.go = null; this.hung[clamp(Math.floor(this.c), 1, FIVE)] = 1; const b = this.data.off(what); if (!this.told[b]) { this.told[b] = 1; this.w.remark(this.id, b); } }
  resume() { const m = Math.min(6, Math.ceil(this.c + .25)); let T = Math.ceil(this.clock + .35); if ((m - this.c) / (T - this.clock) > 1.6) T++; this.hang = null; this.go = { from: this.c, t: this.clock, m, T }; }
  finish() { if (this.over) return; const w = this.w; this.c = 6; this.over = 'done'; this.value = (this.auto ? 1 : 1 - Object.keys(this.hung).length / FIVE) * (this.o.most ?? .8); this.show(); w.after_(.5, () => { this.done = w.t; if (this.by) w.risen = nextFrom(this.by.P.b); this.o.finish(this.value); }); }
  show() { // the dance on her, and on him
    if (this.state === 'sit') return; const run = this.running && !this.over; this.w.b.clip = { f: frameOf(this.c), place: this.place, own: this, loud: run ? .5 : 0 };
    const q = this.by; if (q) { q.P.path = null; q.c = Math.max(q.c, this.running ? Math.min(6, this.c + (this.hang ? 0 : .25 * smooth(1, 1.5, this.c))) : 1); q.P.b.clip = { f: frameOf(q.c), place: q.place, own: this, loud: run ? .2 : 0 }; }
  }
  mark() { if (this.over || this.auto) return; this.auto = true; this.hang = null; if (this.running) this.resume(); /* or it begins by itself, from update() */ }
  leave() { this.over = 'left'; this.done = this.w.t; this.o.finish(null); }
  kept() { return { over: !!this.over || !!this.auto, value: this.auto ? this.o.most ?? .8 : this.value ?? null }; } // for a saved game: a round broken off begins again from the floor
  take({ over, value }) { if (!over) return; this.over = 'done'; this.w.after_(.4, () => { this.done = this.w.t; this.o.finish(value); }); }
  view() { return this.w.hold_([[{ x: HERS.x, z: HERS.z }, 1, 1], [{ x: HIS.x, z: HIS.z }, 1, 2.3]], .46); } // all of the floor they use, so the picture stays where it is
  strip() { // the five numbers, and under them one bar for each time a key is held
    const run = this.running && !this.over, now = run ? clamp(Math.floor(this.c), 1, FIVE) : 0, p = PARTS[this.i], word = TUNE.pressMode ? '' : 'hold ';
    return { say: this.saying(), list: WORDS.map((w, j) => { const n = j + 1, k = PARTS.findIndex(q => n >= q.from && n < q.to), q = PARTS[k], first = n === q.from, on = run && q === p, was = run && k < this.i; return { n: String(n), word: w, mark: NAME[q.key], hold: !first, lit: now === n, was: run && n < now, bar: first ? { kind: 'hold', span: q.to - q.from, text: (q.to - q.from > 1 ? word : '') + NAME[q.key], on, was } : null }; }) };
  }
  saying() {
    if (this.over || this.auto || this.state === 'sit') return ''; const press = TUNE.pressMode, Hold = press ? 'Press' : 'Hold', p = PARTS[this.i], q = PARTS[this.i + 1]; if (this.state === 'ready') return `${Hold} ↓ to begin.`; if (this.state === 'wait') return 'With the music.';
    if (this.hang) return `${this.hang.what === 'early' ? 'Too soon. ' : ''}${Hold} ${NAME[p.key]}${this.hang.what === 'early' ? ' again' : ''}.`; if (!this.begun[this.i]) return `${Hold} ${NAME[p.key]}.`;
    return q && this.c > p.to - SLACK ? `Now ${press ? 'press' : 'hold'} ${NAME[q.key]}.` : press ? '' : `Keep holding ${NAME[p.key]}.`;
  }
}

// After the round they stay down in the lunge until the next dance has begun, and then she comes up and watches, and he is already in it. From dancing() in chapter2.js, before anybody's clip is put on
export function risen(w) {
  for (const b of [w.b, w.people?.Casimir?.b]) { const R = b?.clip?.own; if (!(R instanceof Rise) || w.bout === R) continue; if (w.watch && !w.watch.on && !w.watch.gone || w.t - (R.done ?? w.t) < .5) continue; if (b === w.b) { const q = b.clipShown || b.pose, [l, r] = ['lAnkle', 'rAnkle'].map(n => w.m.i[n] * 3), i = q[l] < q[r] ? l : r; b.x = q[i] / 1000; b.z = lerp(b.z, q[i + 2] / 1000, .5); } /* she comes up over her back foot, which stays where it is, and so she is out of his way */ b.clip = null; }
  const C = w.people?.Casimir?.b; if (C && w.watch?.on && w.watch.id === 'herring-warped' && !w.b.clip) w.b.face = C.x < w.b.x ? Math.PI - .35 : .35; /* she watches him go by */
}

// His own way of doing it: whatever the rest of him does, his face is turned to the glass, as far as a neck will go. q is a frame of the dance before it is put down in the room, and the glass is at the back
function glance(w, q) {
  const I = w.m.i, D = w.passage, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
  const [C, H] = D.frames(q), to = unit([0, -.12, -1]), front = C[2], far = Math.acos(clamp(dot(front, to), -1, 1)), k = Math.min(1, 1.15 / Math.max(far, 1e-3)) * smooth(2.9, 2.3, far), F = unit(front.map((v, d) => lerp(v, to[d], k))), R = unit(cross(F, unit([C[1][0], C[1][1] + .8, C[1][2]]))), M = [R, cross(R, F), F], N = I.neck * 3, neck = [q[N], q[N + 1], q[N + 2]];
  for (const n of ['head', 'nose', 'lEar', 'rEar']) { const j = I[n] * 3, v = [q[j] - neck[0], q[j + 1] - neck[1], q[j + 2] - neck[2]], l = H.map(c => dot(c, v)); for (let d = 0; d < 3; d++) q[j + d] = neck[d] + M[0][d] * l[0] + M[1][d] * l[1] + M[2][d] * l[2]; }
}
