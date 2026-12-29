// print context around regex matches: node ctx.mjs regex before after files
import fs from 'fs'; const [,, re, b, a, ...fs_] = process.argv;
for (const f of fs_) { const s = fs.readFileSync(f, 'utf8'); for (const m of s.matchAll(new RegExp(re, 'g'))) { const ln = s.slice(0, m.index).split('\n').length; console.log(`${f}:${ln}: …${s.slice(Math.max(0, m.index - b), m.index + +a).replace(/\n/g, '⏎')}…\n`); } }
