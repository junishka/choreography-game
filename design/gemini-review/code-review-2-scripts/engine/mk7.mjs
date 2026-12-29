import fs from 'fs'; let s = fs.readFileSync('orig/score/score.js', 'utf8'); const a = '    const bar = cue.bar && !now && this.current?';
if (s.split(a).length !== 2) throw 1;
s = s.replace(a, () => `    if (this.current && this.current.t0 > this.ctx.currentTime) { const x = this.current, n = this.ctx.currentTime; x.end = x.fadeUntil = x.reap = n; [...x.gains, ...Object.values(x.seats).flatMap(Object.values)].forEach(({ fade: f }) => { f.gain.cancelScheduledValues(0); }); this.current = [...this.layers].reverse().find((y) => y.t0 <= n) || null; }\n` + a);
fs.writeFileSync('fix7/score/score.js', s);
