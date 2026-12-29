import { reset, go, ctxs, flush, W } from './fake.mjs';
const V = process.argv[2] || 'orig';
const { createSound } = await import(`./${V}/play/src/sound.js`), { startBout } = await import(`./${V}/play/src/bout.js`);
const f = (x) => (x == null ? x : +x.toFixed(3));
const make = async (id, cue) => { reset(); globalThis.__notes = []; const sound = createSound(), log = [];
  const w = { sound, b: { want: {} }, stumble: () => log.push('stumble'), setPair: () => log.push('pair'), remark: (a, b) => log.push('remark ' + b), change: () => {}, emptyPrint: () => {}, after_: (t, fn) => setTimeout(fn, t * 1000) };
  if (cue) sound.cue(cue); await sound.unlock(); await flush(); const B = startBout(w, id, {}, { finish: (v) => log.push('finish ' + v) }); w.bout = B; return { sound, w, B, log }; };
const tick = (B) => { let n = 0; return () => { if (++n % 3 === 0) B.update(.015); }; };
const pulse = () => { const c = __eng.current, t = ctxs[0].currentTime; return { P: f(__eng.pulseAt(c, t)), since: f(__eng.pulseAt(c, t) - c.p0), p0: c.p0, bar: f((__eng.pulseAt(c, t) % 44) / 4) }; };
const to = async (S, c, each) => { let n = 0; while (S.sound.counts() < c && n++ < 40000) await go(.005, each); };
console.log('## 5 tape countdown at 13, Esc, 4 s, Esc, hold');
{ const S = await make('laying-out-tape', 'tape-laying-out'), t = tick(S.B); await to(S, 13, t); S.B.down(performance.now()); console.log('down at', f(S.sound.counts()), 'join', S.B.join, 'start', S.B.start, 'plan', __eng.current.score.plan, 'intro', __eng.current.cue.intro);
  S.B.up(performance.now()); S.sound.score.pause(); await go(4); S.sound.score.resume(); await go(.3, t); console.log('after resume counts', f(S.sound.counts()), 'place.count', f(S.sound.place().count), pulse(), 'join', S.B.join, 'log', S.log.join());
  S.B.down(performance.now()); const st = S.B.start; await to(S, st, t); console.log('new start (counts)', st, 'music is then at count', f(S.sound.place().count), '-> count of its eleven', f(S.sound.place().count % 11)); }
console.log('## 5b Esc before ever pressing');
{ const S = await make('laying-out-tape', 'tape-laying-out'), t = tick(S.B); await to(S, 6, t); S.sound.score.pause(); await go(4); S.sound.score.resume(); await go(1, t); S.B.down(performance.now()); const st = S.B.start; await to(S, st, t); console.log('join', S.B.join, 'start', st, 'music count', f(S.sound.place().count), 'of eleven', f(S.sound.place().count % 11)); }
console.log('## extra: Esc between the seven and the four on the steps');
{ const S = await make('laying-out', null), t = tick(S.B); S.B.down(performance.now()); await go(.1, t);
  const round = async () => { const st = S.B.start; await to(S, st + 7, t); S.B.up(performance.now()); await go(.2, t); };
  await round(); S.B.down(performance.now()); await to(S, S.B.start + 4, t); S.B.up(performance.now()); await go(2.4, t); console.log('round 1', JSON.stringify(S.B.log), 'counts', f(S.sound.counts()));
  S.B.down(performance.now()); await round(); console.log('second seven done: seq', S.B.seq.join(), 'end', f(S.B.end), 'counts', f(S.sound.counts()));
  S.sound.score.pause(); await go(4); S.sound.score.resume(); await go(.5, t); console.log('after resume counts', f(S.sound.counts()), 'end', f(S.B.end));
  S.B.down(performance.now()); console.log('hold again: start', f(S.B.start), '=> counts to wait', f(S.B.start - S.sound.counts())); await go(4 * .8, t); S.B.up(performance.now()); console.log('held 4 counts, let go: seq', S.B.seq.join(), 'setDown', S.B.setDown, 'q', f(S.B.q), 'log', S.log.join(), 'rounds', S.B.log.length); }

console.log('## extra: tram, Esc while the hands answer');
{ const S = await make('tram-hands', 'pulse-lost'), t = tick(S.B); await to(S, 24, t); S.B.down(performance.now()); await to(S, S.B.start + 5.1, t); S.B.up(performance.now()); console.log('answer ends at count', S.B.copy?.end, 'now', f(S.sound.counts()));
  await go(.5, t); S.sound.score.pause(); await go(4); S.sound.score.resume(); await go(.3, t); S.B.down(performance.now()); console.log('counts', f(S.sound.counts()), 'copy still on', !!S.B.copy, 'next hold starts in', f(S.B.start - S.sound.counts()), 'counts'); }
process.exit(0);
