// The way-to-go marks and the strip together, looked at in every frame: which ring or edge slip (whereto.js) lies under the strip, where, and by how much; whether the lit number is ever out of sight; and how far each place's picture was raised (beside.js).
//   const marks = require('./marks.cjs'); await marks.watch(h); ... console.log(await marks.told(h))
exports.watch = h => h.ev(() => {
  const R = MARKING.world.markLog = { hits: {}, up: {}, seen: {}, lost: {} }, how = document.getElementById('how');
  const go = () => {
    requestAnimationFrame(go); const w = MARKING.world, M = w.where, B = w.bout; if (!w.set || !M) return;
    const at = w.set.id + (B ? ':' + B.id + ' ' + (B.over ? 'over' : B.state || '') : ''), up = w.stripUp || 0, V = w.view(); R.up[at] = Math.max(R.up[at] || 0, Math.round(up));
    const marks = []; for (const id in M.rings) { const r = M.rings[id]; if (r.a < .15) continue; const A = w.at(r.z), [X, Y] = w.toScreen(V, A.x(r.x), A.y(w.set.ground(r.x), r.z)), k = A.S * w.zoom * .3; marks.push(['ring ' + id, X - k, Y - k * .36, X + k, Y + k * .36]); }
    for (const q of [-1, 1]) { const s = M.slips[q]; if (s.a < .15) continue; const y = Math.max(90, Math.min(w.H - 60, s.y - 22)); marks.push(['slip ' + q, q > 0 ? w.W - 68 : 0, y, q > 0 ? w.W : 68, y + 44]); }
    for (const m of marks) R.seen[at + ' ' + m[0]] = 1;
    if (how.hidden) return; const lit = [...how.querySelectorAll('#steps b.lit, #steps3 b.lit')].at(-1); if (lit) { const a = lit.getBoundingClientRect(), b = lit.closest('.rolls').getBoundingClientRect(), m = a.left + a.width / 2; if (m < b.left + 6 || m > b.right - 6) R.lost[at] = (R.lost[at] || 0) + 1; }
    const c = document.querySelector('canvas').getBoundingClientRect(), r = how.getBoundingClientRect(), L = r.left - c.left, T = r.top - c.top;
    for (const [n, a, b, x, y] of marks) { const ox = Math.min(x, L + r.width) - Math.max(a, L), oy = Math.min(y, T + r.height) - Math.max(b, T); if (ox > 1 && oy > 1) { const k = at + ' ' + n + (how.classList.contains('beside') ? ' STRIP' : ' slip at the top'), h = R.hits[k] ||= { frames: 0, most: [0, 0] }; h.frames++; if (ox * oy > h.most[0] * h.most[1]) h.most = [Math.round(ox), Math.round(oy)]; } }
  }; go();
});
exports.told = h => h.ev(() => { const R = MARKING.world.markLog; return 'marks seen: ' + Object.keys(R.seen).join(', ') + '\nmarks under the strip: ' + (JSON.stringify(R.hits, null, 1)) + '\nframes with the lit number out of sight: ' + JSON.stringify(R.lost) + '\npicture raised: ' + JSON.stringify(Object.fromEntries(Object.entries(R.up).filter(([, v]) => v))); });
