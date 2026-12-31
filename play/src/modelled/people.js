// Berit and Noor as they are modelled: what each of them is made of and wears, how they move, and one picture of one of them in the light of a place. index.js puts them into the game; design/trials/modelled-figure/page.js shows Berit by herself.
import { place as cameraFor, CAST } from '../../../src/figure.js';
import { ART } from '../art.js';
import { TUNE } from '../tuning.js';
import { PEOPLE3 } from '../chapter3-people.js';
import { Skeleton, restJoints, unit, sub, NAMES } from './skeleton.js';
import { pieces, Pieces, G, WEAR } from './shape.js';
import { carry } from './model.js';
import { Cloth } from './cloth.js';
import { Alive, tread } from './alive.js';
import { PLACES, taste, lightAt, washes, rgb, mix } from './light.js';
import { Ink } from './ink.js';
import { Swept } from './swept.js';

const WIDE = 2.9, HIGH = 2.96, FOOT = .775; // metres of picture round somebody, and how far down it their feet are: there is room for a shadow in front of them
const hex3 = p => p.map(rgb), c = CAST.berit, n = PEOPLE3.Noor.person, hairB = rgb(c.hair), grey = [.62, .52, .47];
// Their own colours, dark, flat and light, before any light falls on them, in the order of OF in model.js. bare: how much of the paper is left where the lamp touches
const BERIT = () => [null, { c: hex3(c.over) }, { c: [rgb(c.over[0]), mix(rgb(c.over[1]), rgb(c.over[0]), .55), rgb(c.over[1])], bare: .4 }, { c: hex3(c.shirt), bare: .5, grey: .55, up: 1.12 }, { c: [mix(rgb(c.flesh[1]), rgb(c.flesh[0]), .8), rgb(c.flesh[1]), rgb(c.flesh[2])], bare: .5, grey: .75, up: 1.30 }, { c: hex3(['#241c1a', '#4a3a31', '#7a6353']), bare: .24 }, { c: hex3(c.under), bare: .20, grey: .6 }, { c: hex3(c.shoes), bare: .34 }, { c: hex3(['#4a3a31', '#7d6758', '#a08b7a']) }, null, null];
const NOOR = () => [null, { c: n.shirt, bare: .46 }, { c: [mix(n.shirt[0], [.05, .05, .06], .4), mix(n.shirt[0], n.shirt[1], .35), n.shirt[1]], bare: .3 }, { c: hex3(['#1d2023', '#33363a', '#565b61']), bare: .3, grey: .7 }, { c: [mix(n.flesh[1], n.flesh[0], .8), n.flesh[1], n.flesh[2]], bare: .42, grey: .75, up: 1.38 }, { c: hex3(['#121112', '#2b292a', '#64605d']), bare: .16 }, { c: n.cloth, bare: .18, grey: .6 }, { c: hex3(['#17130f', '#33271d', '#5c4733']), bare: .30 }, { c: hex3(['#5d5852', '#98928a', '#cfc9be']) }, { c: hex3(['#a8a292', '#dcd6c6', '#f4f0e6']), bare: .5, grey: .5, up: 1.22 }, { c: hex3(['#3a3b39', '#6a6b67', '#9a9b95']), bare: .3, grey: .8 }];
const PEOPLE = {
  berit: { who: 0, scale: 1, seed: 1, loose: .6, stuffs: BERIT, clothes: { coat: ['coat', 'coat', 0], tunic: ['tunic', 'tail', 1] } }, // what she has on: how thick (WEAR), what hangs (cloth.js), and which seams and buttons (ink.js)
  noor: { who: 1, scale: PEOPLE3.Noor.scale, seed: 40, loose: .32, stuffs: NOOR, clothes: { jacket: ['jacket', null, 2] } }, // hers is held in a grip
};
const WORK = [['noor', ['hair']], ['berit', ['hair', 'tunic', 'arms', 'cloth']], ['noor', ['head', 'ends', 'jacket', 'collar', 'inner', 'trousers', 'shins', 'arms']], ['berit', ['head', 'ends', 'coat', 'collar', 'inner', 'trousers', 'shins']]]; // four threads, about as long each

class Person {
  constructor(o, names, rest) { Object.assign(this, o); this.rest = NAMES.map(b => rest[b]); this.bones = new Skeleton(names); this.alive = new Alive(o); this.P = new Pieces(G.count); this.M = new Float32Array(NAMES.length * 12); this.q = new Float32Array(names.length * 3); this.parts = []; this.colours = o.stuffs(); this.arm = ['l', 'r'].flatMap(s => rest[s + 'Up'].U); this.on = {}; this.cloths = {}; this.last = null; this.swept = new Swept(); }
  // calm: 1 when they stand or walk about, 0 in a dance. In the clips for standing and walking the ears are five centimetres in front of the shoulders, and in the two dances, over a thousand frames of them, not one (8 mm in the middle, and as often behind as before): so the first is a habit of those clips and is put right by half, and in a dance the head is where it was
  // what there is of somebody at this moment. now: { t, cut } the world's clock, and a number that is another one after every cut
  move(pose, at, wear, now, calm = 0) {
    const { q } = this, k = 1 / this.scale, A = [at.x * k, at.y * k, at.z * k], L = this.last, dt = L ? Math.max(0, now.t - L.t) : 0, shift = L ? A.map((v, i) => v - L.A[i]) : [0, 0, 0], jump = !L || L.cut !== now.cut || dt > .25 || Math.hypot(...shift) > .6; for (let i = 0; i < q.length; i++) q[i] = (pose[i] / 1000 - [at.x, at.y, at.z][i % 3]) * k; // as large as Berit, about the spot, in metres
    const d = Math.min(.05, dt); this.calm = jump ? calm : this.calm + (calm - this.calm) * (1 - Math.exp(-d * 4)); if (this.calm > .01) { const J = this.bones.J, g = this.bones.get(q), a = sub(g('neck'), g('spine')), s = sub(g('lShoulder'), g('rShoulder')), F = unit([s[1] * a[2] - s[2] * a[1], s[2] * a[0] - s[0] * a[2], s[0] * a[1] - s[1] * a[0]]), U = unit(a); for (const n of ['head', 'nose', 'lEar', 'rEar']) for (let i = 0; i < 3; i++) q[J[n] + i] -= (F[i] * .024 + U[i] * .012) * this.calm; }
    if (jump) this.bones.forget(); const [thick, hangs, dress] = this.clothes[wear], R = this.R = this.bones.frames(q, d); this.dress = dress; this.toe = tread(R); pieces(R, this.P, WEAR[thick]); carry(this.rest, R, this.M); this.alive.step(R.head, shift, d, jump);
    const C = this.cloth = hangs ? this.cloths[hangs] : null; if (C) { C.step(R, shift, d, jump || this.wear !== wear); } this.wear = wear; this.last = { t: now.t, cut: now.cut, A }; }
}

export class Modelled {
  constructor(names, thread) { // thread: gives a new thread that runs make.thread.js
    const rest = new Skeleton(names).frames(restJoints(names)); this.names = names; this.people = {}; for (const id in PEOPLE) this.people[id] = new Person(PEOPLE[id], names, rest); const B = this.people.berit; for (const [thick, hangs] of Object.values(B.clothes)) B.cloths[hangs] = new Cloth(rest, hangs, WEAR[thick]);
    this.most = 1760; /* dots, from top to bottom of a picture of somebody */ this.ink = new Ink(); this.sheets = {}; for (const k in B.cloths) this.sheets[k] = this.ink.sheet(B.cloths[k].COLS, B.cloths[k].ROWS); this.ink.canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.lost = true; });
    let left = WORK.length; for (const [who, what] of WORK) { const T = thread(); T.onerror = e => { throw new Error('the modelled figure was not made: ' + e.message); }; T.onmessage = ({ data }) => { if (data.done) { T.terminate(); if (!--left) this.made = performance.now(); } else this.people[who].parts.push(this.ink.part(data.p)); }; T.postMessage({ names, who, what }); }
  }
  ready() { return !!this.made && this.ink.ready(); }
  // the picture of somebody in a place, on the canvas; and what lays it into the scene. o: wear, shoes, hat, fingers; and place, where the place is not one of the game's (the trial page)
  draw(w, V, p, pose, at, o) {
    const S = w.set, F = o.place || PLACES[S.id], k = p.scale, out = !!w.shown?.lightsOut; p.move(pose, at, o.wear, { t: w.t, cut: (w.cuts || 0) + S.id }, o.calm); Object.assign(p.on, { coat: 0, tunic: 0, shoes: 0, bare: 0, hat: 0, [o.wear]: 1, [o.shoes ? 'shoes' : 'bare']: 1, ...(o.hat && { hat: 1 }) });
    const want = V.S * TUNE.zoom * HIGH * Math.max(1.6, Math.min(2, devicePixelRatio || 1)); if (!p.h || want > p.h || want < p.h - 190) p.h = Math.min(this.most, Math.ceil(want / 160) * 160); const h = p.h, wd = Math.round(h * WIDE / HIGH / 16) * 16, dots = h / (HIGH * V.S), x = V.x(at.x) - WIDE * V.S / 2, y = V.y(at.y, at.z) - HIGH * V.S * FOOT; // in few sizes, or every step nearer would be another picture
    const T = F.taste ||= taste(F, F.img || ART[F.picture].img), A = out ? F.dark ||= F.out(S) : F.lit ||= F.air(S), l = lightAt(S, A, T, at), look = out ? S.unlit : S.lit || S.look, paper = rgb(S.paper), inkOf = rgb(look.ink), of = rgb(look.light), cam = cameraFor({ x: .5, y: FOOT, height: 1.68 / HIGH }, [0, 0, 0], wd / h);
    const L = washes(l, p.colours), ground = paper.map((v, i) => Math.max(v, inkOf[i]) * (1 - look.much + look.much * of[i]) * .965), ox = x + w.cam * w.S, oy = y + HIGH * V.S - w.F; // ox, oy: where this picture lies on the paper of the place
    const ways = this.after === false ? 0 : p.swept.step(p.R, p.cloth, { t: w.t, cut: p.last.cut }, (X, Y, Z) => { const e = cam.z / k - Z; return [ox + (((X - cam.x / k) / (e * cam.tan * wd / h)) * .5 + .5) * WIDE * V.S, oy - ((((Y - cam.y / k) / e - cam.shift) / cam.tan) * .5 + .5) * HIGH * V.S]; }, V.S, p.on, L.open, ground), way = p.swept.d; for (let i = 0; i < ways * 8; i += 8) { way[i] = (way[i] - ox) * dots; way[i + 1] = (oy - way[i + 1]) * dots; }
    this.ink.draw({ ways, way, w: wd, h, parts: p.parts, on: p.on, R: p.R, d: p.P.d, bones: p.M, cloth: p.cloth, sheet: p.cloth && this.sheets[p.cloth.kind], cam: { ...cam, x: cam.x / k, y: cam.y / k, z: cam.z / k }, key: l.key, sky: unit([l.key[0] * .35 - .12, .80, .58]), sides: l.sides, s: l.s, wet: l.wet, front: (F.foot - S.f) / (S.k * .28) / k, floor: A.lamps.length ? .50 + .22 * l.s : .34, colours: { ...L, under: l.dark.map(v => v * .55), ink: mix(rgb('#211e20'), l.dark, .45), ground },
      stay: [-ox * dots, oy * dots], at: [at.x / k, at.y / k, at.z / k], eyes: p.alive.eyes, lag: p.alive.lag, fingers: p.alive.fingers(p.R, o.fingers), toe: p.toe, arm: p.arm, who: p.who, dress: p.dress });
    const c = this.ink.canvas, H = c.height; return g => { g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, H - h, wd, h, x, y, WIDE * V.S, HIGH * V.S); }; }
}
