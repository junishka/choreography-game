// The chapters after the first, each by itself: it compiles, every walk reaches its last line, no line of it is never reached, and its tags and speakers are ones the plans name.
// rules.cjs runs it at its end. By itself: node later.cjs [chapter] [walks], for example: node later.cjs 5 1500
const path = require('path'), fs = require('fs'), { Compiler, CompilerOptions, Story } = require(path.join(__dirname, '../../play/vendor/inkjs/ink-full.cjs'));
const at = f => path.join(__dirname, '..', f), read = f => fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '');
const NAMES = 'Berit KNEE SPINE BREATH HANDS EAR'.split(' ');
// who speaks, and the last line that is said, or the last words a player chooses
// also: a second file of the chapter. set: other things decided before it, each with what it may be. join: a line that the game answers by going to another knot, once, until a variable is true (play/src/chapter4.js, tell4)
const CHAPTERS = {
  2: { who: 'Casimir Pell Mags Oskar Wen Driver', last: 'EAR: Thirteen.', decision: 'herring', before: { laying_out: 3 }, set: { told: ['unknown', 'shoes', 'knee'], facing: ['home', 'out', 'his'] }, least: 600 },
  3: { who: 'Noor', last: 'EAR: You do that when you\'re about to go on.', decision: 'mooring_noor', before: { laying_out: 3, herring: 3 }, set: { letter: ['taken', 'read', 'left'] }, least: 600 },
  4: { who: 'Piet Bruno Noor Pell', last: 'KNEE: Don\'t look at me.', decision: 'mooring_piet', also: 'chapter4-asks.ink', join: { line: 'Berit: So how do we do your half, on the stage?', to: 'piet_asks', until: 'c04_asked' }, before: { laying_out: 3, herring: 3, mooring_noor: 3 }, set: { envelope: ['taken', 'left'], saw_eggcup: [true, false], c04_oskar: [true, false], c04_saw_window: [true, false] }, least: 600 },
  6: { who: 'Hedda Ruth Mags Oskar Wen Pell Ambrose Casimir', last: 'SPINE: One has been meaning to.', quiet: { voice: 'KNEE', after: 'Hedda: Come away from the door, Berit. They\'re meant to be looking at me.' }, decision: 'reeds', before: { laying_out: 3, herring: 3, mooring_noor: 3, mooring_piet: 3, ebb: 3 } },
  5: { who: 'Sunniva Ines Mags Oskar Wen Odile', last: 'HANDS: We forgot.', quiet: { voice: 'KNEE', after: 'Sunniva: You\'re holding yourself up.' }, decision: 'ebb', before: { laying_out: 3, herring: 3, mooring_noor: 3, mooring_piet: 3 } },
  7: { who: 'Emeric Control Pell Mags Oskar Wen', last: 'Berit: Me.', quiet: { voice: 'KNEE', after: 'A tall man in a yellow coat is holding an iron wheel with both hands. He doesn\'t turn round.' }, decision: 'holding', before: { laying_out: 3, herring: 3, mooring_noor: 3, mooring_piet: 3, ebb: 3, reeds: 3 } },
  // chapter eight reads more of what went before than any other, so its walks begin from more of it. KNEE is quiet until she asks for it
  8: { who: 'Emeric Pell Mags Oskar Wen Ambrose Casimir Noor Piet Sunniva Hedda Ruth Odile Emil Child', last: 'You go in.', until: { voice: 'KNEE', line: 'Berit: Are you still there?' }, decision: 'inward', before: { laying_out: 3, herring: 3, mooring_noor: 3, mooring_piet: 3, ebb: 3, reeds: 3, holding: 3 },
    from: { facing: ['home', 'out', 'his'], kept_programme: [true, false], sum_done: [true, false], heed_knee: [0, 1, 5], heed_spine: [0, 2, 8], heed_breath: [0, 2, 8], heed_hands: [0, 2, 8], heed_ear: [0, 1, 2] } },
};
const TAG = /^(chapter: .+|scene: [a-z-]+|object: [a-z-]+|music: [a-z-]+|dance: [a-z-]+ memory=(0(\.\d+)?|1)( at=[a-z-]+)?|beat|auto|pace: (walk|still)|hold: [a-z-]+|light: [a-z-]+|move: [a-z]+ to=[a-z-]+|aim: .+|until: .+|way: .+|by: [a-z-]+|act: [a-z-]+|try: [a-z]+|learn: [a-z-]+ kind=(flock|rise|place|find|rope|post|far|add|night|wheel|bed|breathe|phrase|top|heart)( writes=sure_[a-z_]+)?( most=0\.\d+)?( with=[a-z]+)?( at=[a-z-]+)?)$/;
const CTAG = /^(voice: (KNEE|SPINE|BREATH|HANDS|EAR)|decision|at: [a-z-]+|do: (hold|stand|lie|sit)|say|learned)$/;
module.exports = function later(n, walks = 1000) {
  walks = Math.max(walks, CHAPTERS[n]?.least || 0); /* fewer walks than that and some line of it is missed by chance */
  const C = CHAPTERS[n], file = at(`chapter${n}-alone.ink`), src = read(at(`chapter${n}.ink`)) + (C.also ? read(at(C.also)) : ''), errs = [], problems = new Map(), prob = (k, p = '') => { if (!problems.has(k)) problems.set(k, p); };
  const files = { ResolveInkFilename: f => path.resolve(path.dirname(file), f), LoadInkFileContents: f => fs.readFileSync(f, 'utf8') };
  let json; try { json = new Compiler(read(file), new CompilerOptions(file, [], false, (m, t) => errs.push(t + ': ' + m), files)).Compile().ToJson(); } catch (e) { console.log(`chapter ${n}: COMPILE FAIL`, e.message, errs); process.exitCode = 1; return; }
  const names = new Set([...NAMES, ...C.who.split(' ')]), seen = new Set(), ids = { learn: new Set(), dance: new Set(), act: new Set() }, ends = {}, counts = []; let ended = 0, longest = 0, seed = 11;
  const rnd = k => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 8) % k; }, three = ['restore', 'leave', 'remake'];
  for (let w = 0; w < walks; w++) {
    let s = new Story(json), fresh = true, last = '', hush = false, steps = 0, words = 0; const err = () => { s.onError = m => prob('runtime: ' + m); }; err();
    for (;;) {
      while (s.canContinue) { let t = s.Continue().trim(), tags = s.currentTags;
        // what was decided before is set once the first line has been read: the stand-ins at the top of the -alone file run with that line, and would write over it
        if (fresh) { fresh = false; for (const v in C.before) s.variablesState[v] = three[rnd(3)]; for (const v in C.from) s.variablesState[v] = C.from[v][rnd(C.from[v].length)]; for (const v in C.set) s.variablesState[v] = C.set[v][rnd(C.set[v].length)]; }
        if (C.join && t === C.join.line && !s.variablesState[C.join.until]) { s.ChoosePathString(C.join.to, false); continue; } /* chapter four: Piet's question lies in a file of its own */
        if (!t) { if (tags.length) prob('tag on an empty line: ' + tags); continue; }
        last = t; seen.add(t); words += t.split(/\s+/).length; const m = t.match(/^([A-Z][A-Za-z]*):/); if (m && !names.has(m[1])) prob('unknown speaker: ' + t);
        if (C.quiet) { if (t === C.quiet.after) hush = true; if (hush && m?.[1] === C.quiet.voice) prob(`${C.quiet.voice} speaks after it has gone quiet: ` + t); }
        if (C.until) { if (t === C.until.line) hush = true; if (!hush && m?.[1] === C.until.voice) prob(`${C.until.voice} speaks before it is asked: ` + t); }
        for (const x of tags) { if (!TAG.test(x)) prob('bad tag: ' + x, t); const q = x.match(/^(learn|dance|act): ([a-z-]+)/); if (q) ids[q[1]].add(q[2]); } }
      const cs = s.currentChoices; if (!cs.length) break;
      for (const c of cs) { seen.add(c.text); for (const x of c.tags || []) if (!CTAG.test(x)) prob('bad choice tag: ' + x, c.text); if (/#/.test(c.text)) prob('hash in a choice', c.text); }
      if (w % 4 === 0) { const j = s.state.ToJson(); s = new Story(json); s.state.LoadJson(j); err(); }
      s.ChooseChoiceIndex(rnd(s.currentChoices.length)); if (++steps > 900) { prob('no end after 900 choices'); break; }
    }
    if (last === C.last) ended++; else prob('dead end after: ' + last); counts.push(words); longest = Math.max(longest, steps); const d = s.variablesState[C.decision]; ends[d] = (ends[d] || 0) + 1;
  }
  counts.sort((a, b) => a - b);
  // lines of the story that no walk reached. A line with a choice of words in it ({a|b}) is looked for by its first plain stretch of ten letters or more
  const all = [...seen].join('\n'), missed = []; for (let l of src.split('// Said in passing')[0].split('\n')) { l = l.trim(); if (!l || /^(\/\/|VAR|~|->|=|\{|\}|INCLUDE)/.test(l)) continue; l = l.replace(/^- ("\w+"|else): (?=\S)/, '').split(' #')[0].replace(/^[*+\-\s]+/, '').replace(/^>.*/, '').replace(/^\d+: /, '').replace(/^\(\w+\)\s*/, '').replace(/^(\w+ == )?"?\w+"?:\s*$/, '').replace(/^\{[^}]*\}\s*\[/, '['); const q = l.split(/[{}|\[\]]/).map(x => x.trim()).filter(x => x.length > 9 && !/ (==|>=|>) |^\w+\([^)]*\)/.test(x)); for (const x of q) if (!all.includes(x)) missed.push(x); }
  // what is said in passing: every one can be said, and an inner voice keeps to a short line
  const B = module.exports.barks(new Story(json), src), barks = B.length; for (const { fn, what, how, out } of B) { if (!out.length) prob('nothing is said: ' + fn + ' ' + what + ' ' + how); for (const t of out) { const v = t.match(/^([A-Z][A-Za-z]*):/); if (v && !names.has(v[1])) prob('unknown speaker: ' + t); } }
  console.log(`\nchapter ${n} by itself: compile messages: ${errs.length}`, errs, `| walks ${walks}, reached the end ${ended} | words said, shortest ${counts[0]}, middle ${counts[walks >> 1]} | most choices ${longest} | endings`, ends);
  console.log('  lines never reached:', missed.length, missed, '| said in passing:', barks, '| problems:', problems.size, [...problems].slice(0, 12), '| long dashes:', (src.match(/[\u2013\u2014]/g) || []).length);
  console.log('  rounds:', [...ids.learn].join(' '), '\n  dances:', [...ids.dance].join(' '), '\n  acts:', [...ids.act].join(' '));
  if (errs.length || ended < walks || problems.size || missed.length) process.exitCode = 1; return { json, last: C.last };
};
module.exports.CHAPTERS = CHAPTERS;
// What is said in passing, called as the game calls it, for every line of a bark_ function that names a what and a how. Some of it is said only at certain stages of the chapter (cNN_stage), so each is asked for at every stage that the ink names, and out holds all that it can say. Empty: it is never said at all
module.exports.barks = (S, src) => {
  const name = src.match(/^VAR (c\d+_stage) =/m)?.[1], stages = name ? [...new Set([...src.matchAll(new RegExp(`${name} *[!=]?= *"([^"]*)"`, 'g'))].map(m => m[1]))] : [null], all = []; let fn = '';
  for (const l of src.split('\n')) {
    const f = l.match(/^=== (?:function )?(\w+)/); if (f) { fn = /^=== function/.test(l) ? f[1] : ''; continue; } const what = fn && l.match(/^- what == "([^"]+)"/)?.[1]; if (!what) continue;
    for (const [, how] of l.matchAll(/how == "([^"]+)"/g)) { const out = new Set(); for (const s of stages) { if (name) S.variablesState[name] = s; for (const t of S.EvaluateFunction(fn, [what, how], true).output.split('\n')) if (t.trim()) out.add(t.trim()); } all.push({ fn, what, how, out: [...out] }); }
  }
  return all;
};
if (require.main === module) for (const n of process.argv[2] ? [process.argv[2]] : Object.keys(CHAPTERS)) module.exports(n, +process.argv[3] || 1000);
