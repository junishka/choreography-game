// Which way to go. Whenever there is somewhere for her to walk to and she is not there yet, the way is made plain, in every chapter: on the slip in words, at the foot of the page by one arrow and not two, and in the picture by a mark.
// The marks: a ring drawn on the floor at the place while it is in the picture, and a slip of paper with an inked arrow at the edge it lies beyond while it is not. They are help for somebody who doesn't know where to go, and not a lead to be followed: they come in only after four seconds of standing still, or a second and a half of walking where there is nothing to walk to, and go when she is there (the developer, 30 December: shown at once, "feels like I have no control over it").
//   goals     what main.js gives every frame (places() there): [{ id, x, z, own }]. own: a cross or a number is drawn on that floor already, and it gets no ring
//   dir       1 or -1 when all of them lie one way, 0 when they lie both ways, null when there is nowhere to go or she is at one
// Nothing is saved: it is all worked out again from the offers and the gate, so a game opened again has the same marks. Nothing here moves her or the picture.
import { TUNE } from './tuning.js';
import { line, shape, clamp, smooth, INK } from './draw.js';
import { PLACES } from './how.js';

const EDGE = 50, /* a ring nearer than this to the edge of the picture would be cut by it: the paper stands there instead */ STILL = 4, WRONG = 1.6, MANY = 3, IN = .55, OUT = .3; /* seconds of standing, seconds of walking the wrong way; more places than this and only the nearest on each side is marked; seconds to come and to go */
export const ARROW = { '-1': '←', 1: '→', 0: '← or →' };
const keep = d => TUNE.pressMode ? `Keep ${ARROW[d]} held` : `Hold ${ARROW[d]}`; /* in press-once mode a dance is pressed once and walking is still held, and the words say so */
// a sentence that begins with Walk is told with its arrow: "Walk to the cross on the floor." is "Hold → to walk to the cross on the floor."
export const aimed = (s, d) => d ? s.replace(/^Walk /, `${keep(d)} to walk `) : s;

export class Where {
  constructor(w) { this.w = w; w.where = this; this.goals = []; this.dir = null; this.on = false; this.t = this.wrong = 0; this.key = ''; this.rings = {}; this.slips = { '-1': { a: 0 }, 1: { a: 0 } }; }
  step(dt, goals, here, all) { // here: the ids of those she is at. Come to one, she has no need of the others' marks; but where she only happened to stand at one when they were offered, the others are marked. all: every one is marked, however many (a decision: none of them is put before another)
    const w = this.w, b = w.b, key = goals.map(o => o.id).join(), kx = (w.keys.right ? 1 : 0) - (w.keys.left ? 1 : 0), side = o => o.x < b.x ? -1 : 1; if (key !== this.key) this.from = b.x; if (Math.abs(b.x - this.from) > .3) this.from = 1e9; const stood = here.length > 0 && this.from < 1e9, open = goals.length > (stood ? here.length : 0) && (stood || !here.length); this.stood = stood && open;
    if (key !== this.key || !open) { this.key = key; this.on = false; this.t = this.wrong = 0; }
    this.goals = open ? goals.filter(o => !here.includes(o.id)) : []; const ways = new Set(this.goals.map(side)); this.dir = !open ? null : ways.size > 1 ? 0 : [...ways][0];
    if (open) { this.t = kx || w.path || Math.abs(b.vx) > .1 ? 0 : this.t + dt; this.wrong = kx && !ways.has(kx) ? this.wrong + dt : 0; if (this.t > STILL || this.wrong > WRONG) this.on = true; }
    const V = w.view(), near = q => this.goals.filter(o => side(o) === q).sort((a, c) => Math.abs(a.x - b.x) - Math.abs(c.x - b.x))[0], show = !this.on ? [] : all || this.goals.length <= MANY ? this.goals : [near(-1), near(1)].filter(Boolean), out = {};
    for (const o of show) { const A = w.at(o.z), y = w.set.ground(o.x), [X, Y] = w.toScreen(V, A.x(o.x), A.y(y, o.z)), off = X < EDGE ? -1 : X > w.W - EDGE ? 1 : 0; if (off) { if (out[off] == null) out[off] = Y; } else if (!o.own) Object.assign(this.rings[o.id] ||= { a: 0, seed: [...o.id].reduce((s, c) => s + c.charCodeAt(0), 0) }, { x: o.x, z: o.z, want: 1 }); }
    for (const id in this.rings) { const r = this.rings[id]; r.a = clamp(r.a + (r.want ? dt / IN : -dt / OUT)); r.going = !r.want; r.want = 0; if (!r.a) delete this.rings[id]; }
    for (const q of [-1, 1]) { const s = this.slips[q], y = out[q]; if (y != null) s.y = s.a ? s.y + (y - s.y) * (1 - Math.exp(-8 * dt)) : y; s.a = clamp(s.a + (y != null ? dt / IN : -dt / OUT)); }
  }
  name(o) { const s = this.w.set.id; return PLACES[s + '/' + o.id] || PLACES[o.id] || Object.keys(this.w.people || {}).find(n => n.toLowerCase() === o.id) || null; }
  // the line on the slip. what: what is done there, the first time or where it has to be held
  say(what = '') {
    const d = this.dir, G = this.goals; if (d == null) return ''; const go = keep(d), one = G.length === 1 && G[0]; if (this.stood) return `${what ? what[0].toUpperCase() + what.slice(1) : 'Press space'} here, or ${go[0].toLowerCase()}${go.slice(1)} to walk on. Any of them will do.`;
    if (!one) return d ? `${go} to walk there. Any of them will do.` : `${go} to walk. Either way will do.`;
    if (one.say) return `${go} to ${one.say[0].toLowerCase()}${one.say.slice(1)}`;
    const to = this.name(one); return `${go} to walk ${to ? 'to ' + to : 'there'}${what && `, and ${what} there`}.`;
  }

  // ---- drawn ----
  // on the floor, under everybody: one turn of the brush, a little more than closed, as somebody marks a place on a stage. It is drawn as it comes. Under it the same turn in the paper's own colour, so that it is seen on dark boards and wet stone too
  floor(g) {
    const w = this.w; for (const id in this.rings) { const r = this.rings[id], A = w.at(r.z), S = A.S, x = A.x(r.x), y = A.y(w.set.ground(r.x), r.z), k = r.going ? 1 : smooth(0, 1, r.a), a = r.going ? r.a : 1, n = Math.max(3, Math.round(30 * k)), turn = -2.5 + (r.seed % 7) * .12, p = [];
      for (let i = 0; i < n; i++) { const u = i / 29, t = turn + u * 6.95, q = .25 + .02 * Math.sin(t * 1.5 + r.seed) + .009 * Math.sin(t * 5 + r.seed * 2) - .04 * u; p.push([x + Math.cos(t) * q * S, y + Math.sin(t) * q * S * .34]); }
      line(g, p, { w: S * .058, color: '#efe3c4', a: .58 * a, seed: r.seed, step: 5 }); line(g, p, { w: S * .025, color: INK, a: .88 * a, seed: r.seed, step: 5 }); }
  }
  // at the edge, over everything, at the height of the floor there
  edge(g) {
    const w = this.w; for (const q of [-1, 1]) { const s = this.slips[q]; if (!s.a) continue; const k = smooth(0, 1, s.a), W = 74, H = 44, y = clamp(s.y - H * .5, 90, w.H - H - 16), x = q > 0 ? w.W - W + 6 + (1 - k) * 14 : -6 - (1 - k) * 14, m = q > 0 ? 7 : -7;
      g.save(); g.globalAlpha = k; g.translate(x + W / 2, y + H / 2); g.rotate(q * -.035); const P = [[-W / 2, -H / 2 + 3], [-W * .1, -H / 2], [W / 2, -H / 2 + 2], [W / 2 - 2, 1], [W / 2 + 1, H / 2 - 1], [W * .1, H / 2 + 1], [-W / 2 + 2, H / 2 - 2], [-W / 2 - 1, -2]]; shape(g, P.map(([a, b]) => [a + 1.5, b + 2.5]), '#2b231d', { straight: true, a: .28 }); shape(g, P, '#e8dcb8', { straight: true });
      const X = v => (v - 3) * q; line(g, [[X(-20), 3], [X(-4), -.8], [X(20), .6]], { w: 3.6, seed: 8 + q, step: 4 }); line(g, [[X(8), -11], [X(15), -5.5], [X(22), .4]], { w: 3.3, seed: 21 + q, step: 4 }); line(g, [[X(22), .2], [X(15), 6], [X(9), 11.5]], { w: 3, seed: 34 + q, step: 4 }); g.restore(); }
  }
}
