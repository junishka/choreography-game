// Is the way into chapter five whole? For a build made with SHUT5 = false. Run by drive4-whole.cjs once it has come to chapter four's last card:
//   DIST=/path/to/index.html THEN=./open5.cjs node drive4-whole.cjs '?figure=plain&chapter=4&from=piet-decision' - Remake 900
// The card goes on with everything decided so far, the finished chapter opened again still offers it, every first page offers it, and five's own card goes back
module.exports = async (h, shot) => {
  const { p, w, ev, key } = h, url = q => p.url().split('?')[0] + q, ready = async () => { await p.waitForFunction(() => window.MARKING?.world, null, { timeout: 30000 }); await w(1200); };
  const all = s => ev(s => [...document.querySelectorAll(s)].map(b => b.textContent), s), front = () => all('#open button, #open .chapter'), card = () => all('#close button'), here = () => ev(() => JSON.stringify({ set: MARKING.world.set.id, line: MARKING.line?.text?.slice(0, 40), shelf: localStorage.getItem('marking-chapter') })), KEYS = ['heed_knee', 'laying_out', 'herring', 'mooring_noor', 'mooring_piet', 'theory', 'letter', 'envelope', 'facing', 'report_early', 'sure_mooring_piet'], says = () => ev(K => JSON.stringify(Object.fromEntries(K.map(k => [k, MARKING.tale.get(k)]))), KEYS);
  console.log('four ends', await card(), await says()); await shot('four-card');
  await p.goto(url('?figure=plain&ch=4')); await ready(); console.log('four opened again', await card(), await front(), await here()); await shot('four-again');
  await p.click('#close button:has-text("fifth")'); await ready(); console.log('on to five', p.url().split('?')[1], await front(), await here()); await shot('five-first');
  if ((await front()).length) await key('Space'); await w(1800); console.log('carried', await says(), await here());
  for (const c of ['1', '2', '3', '4', '5']) { await p.goto(url('?figure=plain&ch=' + c)); await ready(); const f = await front(); console.log('first page of', c, JSON.stringify(f), await here()); if (f.length) await shot('first-' + c); }
  await p.goto(url('?figure=plain')); await ready(); console.log('the page alone opens', await front(), await here());
  await ev(() => localStorage.removeItem('marking-play-5-1')); await p.goto(url('?figure=plain&ch=5')); await ready(); console.log('five begun afresh', await front(), await here()); await shot('five-first');
  await p.goto(url('?ch=5')); await p.waitForFunction(() => window.MARKING?.world, null, { timeout: 60000 }); console.log('a plain visit to five: modelled?', await ev(() => !!MARKING.world.modelled));
};
