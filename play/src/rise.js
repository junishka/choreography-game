// kind=rise: getting up off the floor, frames 981 to 1164 of the dance. It comes straight after the sitting down that ends chapter one (885 to 980), and its last frame is the step before Herring's first.
//   Five counts of 36.8 frames, 1.23 s at the dance's own speed, and the moves change on them: 981 the left arm sweeps down, back and over; 1018 the left leg goes out behind; 1055 up on to the right knee, both arms overhead, and
//   back away from them; 1091 folded over, hands on the floor, round to the left on hands and feet; 1128 up through the knee into the wide lunge. Herring's music is asked for at this round's own count, BEAT, 1.227 s, a little slower than Herring's 1.09, so it goes at its own speed.
//   Two keys, and always one of them held: the arrow says where she goes. Down for two, up, down, up. She is still when neither is held. A key may change up to SLACK of a count to either side of its number, and nothing stops.
//   Not pressed by then, or let go of too soon: she slows into the shape she is in and hangs there while the music goes on, and with the right key she is back on the music by its next count. A wait, and never a restart.
//   Whoever does it with her sits further to the left, a quarter of a count ahead, and never takes his eyes off the glass (glance(), below).
// Before it they sit with their hands on their knees, and go into the first shape on the last count before it. When it is over both come up out of the lunge and stand (rest.js), and whoever dances Herring next goes to his place from there: w.risen tells watched.js so.
import { TUNE } from './tuning.js';
import { clamp, lerp, smooth } from './draw.js';
import { FPS, poseAt } from './clip.js';
import { START, KNEES, atRest, afterRest } from './rest.js';
import * as phrase from './phrase.js';

export const FIRST = 981, LAST = 1164, FIVE = 5, STEP = (LAST + 1 - FIRST) / FIVE, SLACK = .4;
const BEAT = STEP / FPS, RATE = 1.2 / BEAT; /* seconds to one of its counts at the dance's own speed, and how fast the score must play for three of its pulses to be that long (its own clock is 0.4 s a pulse) */
const PARTS = [{ key: 'down', from: 1, to: 3 }, { key: 'up', from: 3, to: 4 }, { key: 'down', from: 4, to: 5 }, { key: 'up', from: 5, to: 6 }], WORDS = ['arm', 'leg', 'knee', 'round', 'stand'], NAME = { up: '↑', down: '↓' };
const HERS = { x: 1.1, z: 1.65 }, HIS = { x: 3.35, z: 1.15 }; /* 30 December, the developer: "when they start from the ground, caisimir should be at the rather center, the teacher". He sits in the middle of the floor, under the middle of the glass, and she on his left, nearer us. What follows this note was true while he went straight on into Herring from where he sat; now he walks to his place for the showing (watched.js, herring-warped), so the left-hand place is no longer needed. She sat at 1.5, and the end of his showing was drawn through her: from 1.1 she comes up out of the lunge clear of where he stops. Before: HERS x 3.05, HIS x 1.12. */ /* where each of them sits, in metres. He goes straight on into Herring, which needs 4.9 m to the right of where he sat, so he has the left-hand place. The floor from the radiator to the telephone is no longer than his dance with its reach: at 1.6 his far side stood on the telephone by the store's door; at 1.12 his toes stop a hand short of its cord, and in the first counts of getting up his outstretched foot reaches the left edge of the picture, under the radiator */
export const RISES = { 'herring-rise': { cue: 'learn-herring', how: { hold: 'Hold down for two counts, then up, then down, and then up.', press: 'Press down once, then up on 3, down on 4, and up on 5.' }, off: what => what === 'early' ? 'off1' : 'off2' } };
const frameOf = c => clamp(FIRST + (c - 1) * STEP, FIRST, LAST);

// THE JOIN. The film cuts between 1164 and 1165 and the place on the floor jumps, 1.93 m across at the pelvis and 1.85 under the standing foot. The poses are the same lunge. So where one runs on into the other (TOP in top.js), 1165 is put down where 1164 stood, between what the pelvis asks for and what the foot does: 4 cm back and 3 cm nearer us

export class Rise {
  constructor(w, id, data, o) {
    Object.assign(this, { w, id, data, o, state: 'sit', c: 1, at: 0, off: 0, i: 0, clock: 0, idle: 0, hung: {}, told: {}, begun: {}, order: [], hang: null, go: null, auto: null, over: null });
    /* what the page and the world read off any bout */
    Object.assign(this, { started: true, holding: false, seq: [], prints: [], pairs: [], changes: [], offs: 0, stage: 0, taught: 0, memory: .6, paint: 0 });
    const P = o.with && w.people?.[o.with[0].toUpperCase() + o.with.slice(1)]; this.place = { ...HERS, ref: FIRST, turn: 0, scale: 1 }; if (P) this.by = { P, c: 1, place: { ...HIS, ref: FIRST, turn: 0, scale: P.b.scale, own: glance } };
    w.sound.cue(data.cue, { from: 0, now: true, rate: RATE }); w.sound.memory(.6); w.risen = null;
    if (!w.floor) { if (P) w.goes(P.name, null); /* a saved game, opened in this round: they are down there already */ w.b.release(); seat(w, 'me'); if (P) { P.b.release(); seat(w, 'him'); } w.path = null; this.state = 'ready'; } /* or they are still sitting down, in sight, and it begins when both are there */
  }
  now() { return null; } down() {} up() {} floor() {}
  owns() { return true; } // the arrows are for the dance, and do not walk her
  get running() { return this.state === 'run'; }
  get stands() { return !this.running && (this.state !== 'wait' || this.clock < this.at - START / BEAT); } /* sitting still */
  key(k, on) { if (on) this.idle = 0; if (k !== 'up' && k !== 'down') return; if (TUNE.pressMode) { if (on) this.virtual = this.virtual === k ? null : k; return; } this.order = this.order.filter(q => q !== k); if (on) this.order.push(k); }
  held() { return TUNE.pressMode ? this.virtual || null : this.order.filter(k => phrase.HELD[k]).at(-1) || null; } // the one pressed last, of those that are down
  begins() { return Math.ceil(this.clock + .12); }
  tick(dt) { // the count goes by the page and is drawn on to the music, so it never jumps
    this.clock += dt / BEAT; const s = this.w.sound, c = s.playing(this.data.cue) ? s.counts() : null; if (c == null) return; const d = c * 2 / 3 - this.clock, off = d - Math.round(d); this.clock += clamp(off, -dt * .35, dt * .35);
  }
  update(dt) {
    const w = this.w; this.tick(dt); this.idle += dt; if (this.state === 'sit') { w.floor.me ??= 0; if (w.floor.sent && !w.walks?.Casimir || !this.by) w.floor.him ??= 0; }
    if (this.state === 'sit' && ['him', 'me'].every(q => w.floor[q] != null && floorGo(w.floor[q]) >= 1) && atRest(w)) { w.floor = null; this.state = 'ready'; this.idle = 0; } if (this.over) { this.show(); return; } const k = this.held();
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
  finish() { if (this.over) return; const w = this.w; this.c = 6; this.over = 'done'; this.value = (this.auto ? 1 : 1 - Object.keys(this.hung).length / FIVE) * (this.o.most ?? .8); this.show(); afterRest(w, .5, () => { this.done = w.t; if (this.by) w.risen = 1; this.o.finish(this.value); }); }
  show() { // the dance on her, and on him
    if (this.state === 'sit') return; if (this.over || this.stands) { for (const b of [this.w.b, this.by?.P.b]) if (b?.clip?.own === this) { b.clip = null; if (b === this.w.b && this.over && this.by) { const q = b.clipShown || b.pose, [l, r] = ['lAnkle', 'rAnkle'].map(n => this.w.m.i[n] * 3), i = q[l] < q[r] ? l : r; b.x = q[i] / 1000; b.z = lerp(b.z, q[i + 2] / 1000, .5); } } /* she comes up over her back foot, which stays where it is, and so she is out of his way when he dances the end of it */ return; } const run = this.running; this.w.b.clip = { f: frameOf(this.c), place: this.place, own: this, loud: run ? .5 : 0 };
    const q = this.by; if (q) { q.P.path = null; q.c = Math.max(q.c, this.running ? Math.min(6, this.c + (this.hang ? 0 : .25 * smooth(1, 1.5, this.c))) : 1); q.P.b.clip = { f: frameOf(q.c), place: q.place, own: this, loud: run ? .2 : 0 }; }
  }
  mark() { if (this.over || this.auto) return; this.auto = true; this.hang = null; if (this.running) this.resume(); /* or it begins by itself, from update() */ }
  leave() { this.over = 'left'; this.done = this.w.t; this.o.finish(null); }
  kept() { return { over: !!this.over || !!this.auto, value: this.auto ? this.o.most ?? .8 : this.value ?? null }; } // for a saved game: a round broken off begins again from the floor
  take({ over, value }) { if (!over) return; this.over = 'done'; for (const b of [this.w.b, this.by?.P.b]) if (b?.want.sit) b.place(b.x, b.z, 0); /* up already */ this.w.after_(.4, () => { this.done = this.w.t; this.o.finish(value); }); }
  view() { return floorView(this.w); }
  tall() { return 1.4 + .9 * smooth(2.6, 4.8, this.running || this.over ? this.c : 1); } /* the strip is over her head, and goes up as she does */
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

// ---- sitting down for it, in sight: frames 885 to 980, the end of chapter one's part, and 981 is this round's first ----
//   # act: to-floor    he walks to the middle of the floor and sits down. Said twice it does nothing the second time
//   # at: floor        a choice with this place is taken by walking to where she sits, and there she sits down
// w.floor: { him, me }, how many seconds each has been sitting down, and null or undefined before it. Kept in a save: w.shown.floor. 1 from when he is asked for and 2 from when he sits down; then he is sitting when it is opened
const DOWN = [885, 980], QUICK = 1.15, LONG = (DOWN[1] - DOWN[0]) / FPS / QUICK, seatOf = (w, k) => k === 'me' ? w.floorHers ||= { ...HERS, ref: FIRST, turn: 0, scale: 1 } : w.floorHis ||= { ...HIS, ref: FIRST, turn: 0, scale: w.people.Casimir.b.scale };
const floorGo = t => clamp(t / LONG), T0 = {}, DOWNED = f => ({ face: f, hands: KNEES });
function seat(w, k) { const b = k === 'me' ? w.b : w.people.Casimir.b, T = T0.q ||= new Float32Array(w.m.n * 3), a = poseAt(w, DOWN[1], seatOf(w, k), T), f = w.passage.heading(T); b.clip = null; b.clipCut = !!(b.clipWas || b.clipFade); b.place(a.x, a.z, f); b.face = f; b.sit = b.want.sit = 1; b.hands = { ...KNEES }; b.handW = { l: 1, r: 1 }; } /* sitting there already, hands on the knees */ /* 0 standing, 1 sitting */
function stands(w, k) { const T = T0.q ||= new Float32Array(w.m.n * 3), a = poseAt(w, DOWN[0], seatOf(w, k), T); return { x: a.x, z: a.z, face: w.passage.heading(T) }; } /* where the feet are before they sit, and the way they face: half away from us, to the glass */
const floorView = w => { const s = 1.05 * smooth(2.4, 5.4, w.bout instanceof Rise ? w.bout.c : 1); return w.hold_([[{ x: HERS.x + s, z: HERS.z }, .85, .8], [{ x: HIS.x + s, z: HIS.z }, .8, .9]], .46); }; // both of them, whole. The picture is no wider than four metres, and they go nearly a metre and a half to the right as they get up, so it goes with them
export function toFloor(w) { const X = w.shown ||= {}, C = w.people?.Casimir; if (!C || w.floor || w.bout) return; if (X.floor === 2) { w.floor = { him: 99 }; seat(w, 'him'); return; } X.floor = 1; w.floor = {}; C.path = null; w.goes('Casimir', null); }
export function joinFloor(W) {
  const over = (name, f) => { const was = W[name]; W[name] = function (...a) { return f.call(this, (...b) => was.apply(this, b), ...a); }; };
  over('enter_', function (was, id) { was(id); this.floor = null; if (this.shown) this.shown.floor = 0; });
  over('bodySpot', function (was, id) { return id === 'floor' && this.floor ? { ...stands(this, 'me'), look: [HIS.x, 1, HIS.z] } : was(id); });
  over('arrive', function (was, id) { was(id); if (id === 'floor' && this.floor) this.floor.me ??= 0; });
  over('update', function (was, dt) { const K = this.keys; if (this.floor?.me != null) this.keys = {}; try { was(dt); } finally { if (this.keys !== K) this.keys = K; } }); /* sitting down, she is not walked off */
  over('near', function (was) { return this.floor && !this.bout ? floorView(this) : was(); });
}
export function floorOn(w, dt) { // from dancing() in chapter2.js, before anybody's clip is put on
  const F = w.floor; if (!F) return; if (F.him == null && !F.sent && Math.abs(w.b.x - HIS.x) > .8) { F.sent = 1; w.goes('Casimir', { ...stands(w, 'him'), v: 1.15, free: 1, then: () => { if (w.floor) { w.floor.him ??= 0; w.shown.floor = 2; } } }); } /* as soon as she is out of the way: she may be standing where he sits */ for (const [k, b] of [['him', w.people?.Casimir?.b], ['me', w.b]]) if (F[k] != null && b) { F[k] += dt; const t = floorGo(F[k]); if (k === 'me') { w.path = null; b.look = null; } if (t >= 1) { if (b.clip?.own === floorOn) { b.restSeat = DOWNED(w.passage.heading(b.pose)); b.clip = null; } continue; } /* down: the arms come in, and they sit */ const u = t * LONG, v = Math.min(u + .3 * (Math.exp(-u / .3) - 1) + .3 * t, LONG); /* it begins slowly */ b.clip = { f: lerp(...DOWN, v / LONG), place: seatOf(w, k), own: floorOn, loud: .3 }; }
}

// While he dances the end of it she watches him go by. From dancing() in chapter2.js, before anybody's clip is put on
export function risen(w) { const C = w.people?.Casimir?.b; if (C && w.watch?.on && w.watch.id === 'herring-warped' && !w.b.clip) w.b.face = C.x < w.b.x ? Math.PI - .35 : .35; }

// His own way of doing it: whatever the rest of him does, his face is turned to the glass, as far as a neck will go. q is a frame of the dance before it is put down in the room, and the glass is at the back
function glance(w, q) {
  const I = w.m.i, D = w.passage, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
  const [C, H] = D.frames(q), to = unit([0, -.12, -1]), front = C[2], far = Math.acos(clamp(dot(front, to), -1, 1)), k = Math.min(1, 1.15 / Math.max(far, 1e-3)) * smooth(2.9, 2.3, far), F = unit(front.map((v, d) => lerp(v, to[d], k))), R = unit(cross(F, unit([C[1][0], C[1][1] + .8, C[1][2]]))), M = [R, cross(R, F), F], N = I.neck * 3, neck = [q[N], q[N + 1], q[N + 2]];
  for (const n of ['head', 'nose', 'lEar', 'rEar']) { const j = I[n] * 3, v = [q[j] - neck[0], q[j + 1] - neck[1], q[j + 2] - neck[2]], l = H.map(c => dot(c, v)); for (let d = 0; d < 3; d++) q[j + d] = neck[d] + M[0][d] * l[0] + M[1][d] * l[1] + M[2][d] * l[2]; }
}
