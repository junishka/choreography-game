import fs from 'fs';
const src = fs.readFileSync('/private/tmp/claude-501/s/240573961291/scratchpad/wt-merge/score/score.js', 'utf8');
const rep = (s, a, b) => { if (s.split(a).length !== 2) throw Error('not once: ' + a); return s.replace(a, () => b); };
const base = rep(src, 'eng = new Engine(ctx, s, options.onNote);', 'eng = globalThis.__eng = new Engine(ctx, s, (n) => { globalThis.__notes?.push(n); options.onNote?.(n); });');
fs.writeFileSync('orig/score/score.js', base);
// Gemini's own proposals for 4 and 5, 7, 9 as literally as they can be read
let f = base;
f = rep(f, 'if (l) t = this.timeAt(l, l.holdAt);', 'const now = t; { const on = this.layers.filter((x) => x.t0 <= now && x.end > now); if (l) t = on.length ? Math.max(...on.map((x) => this.timeAt(x, x.holdAt))) : t; }');
f = rep(f, '    for (const x of this.layers) { if (x.holdAt === Infinity) continue; if (now > this.timeAt(x, x.holdAt) - .1) { const P = x.holdAt; x.t0 = now + .15; x.p0 = P; x.next = P; } x.holdAt = Infinity; }',
`    let D = 0; const on = this.layers.filter((x) => x.next > x.p0), qd = this.layers.filter((x) => x.next <= x.p0);
    for (const x of on) { if (x.holdAt === Infinity) continue; if (now > this.timeAt(x, x.holdAt) - .1) { const P = x.holdAt, d = now + .15 - this.timeAt(x, P); x.t0 += d; x.next = P; if (x.end !== Infinity) { x.end += d; x.fadeUntil += d; x.reap += d; } D = Math.max(D, d); } x.holdAt = Infinity; }
    for (const x of qd) { x.t0 += D; x.holdAt = Infinity; }`);
f = rep(f, "!this.current.cue.freeze && from == null", "this.current.cue.freeze == null && this.current.stopAt === Infinity && from == null");
fs.writeFileSync('fixed/score/score.js', f);
