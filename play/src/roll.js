// The strip as one long band that goes along with her (the developer, 30 December: "I also think the strip could be longer, to have better anticiaption of waht is coming").
//   roll(box, nodes, wide, at, B)   box: the strip's element. nodes: what is drawn on it, or null when nothing has changed. wide: how wide each count is, in pixels. at: which count she is on. B: the round
// A band that fits into the picture stands still, with all of the round on it. A longer one shows as much as there is room for, up to MOST (thirteen of chapter two's counts, twelve of chapter three's, which are wider), and glides by one count as each count begins, so that the lit number stays about a third of the way along and what comes next is always to its right.
// The slip has to be showing already when this is called: a hidden box forgets where it is told to be
// What has been danced leaves on the left. The writing in a long bar stays in sight as the bar goes by (.ride in the two strips' styles)
const GAP = 3, MOST = [572, 972], THIRD = .3, SPEED = 9;
let style = null;

export { MOST };
export function roll(box, nodes, wide, at, B, most_ = MOST[1]) {
  if (!style) { style = document.createElement('style'); style.textContent = `.rolls { overflow: hidden; margin-inline: auto; } .rolls > div { display: grid; width: max-content; column-gap: ${GAP}px; } .rolls .ride { position: sticky; left: 7px; right: 7px; display: inline-block; } #how:has(.rolls.long) { max-width: 97%; }`; document.head.append(style); box.classList.add('rolls'); }
  box.classList.add('rolls'); let T = box.firstElementChild; if (!T) box.append(T = document.createElement('div'));
  if (nodes) { T.style.gridTemplateColumns = wide.map(w => w + 'px').join(' '); T.replaceChildren(...nodes); }
  const R = box.rolls ||= {}, now = performance.now(), dt = Math.min(.1, (now - (R.t || now)) / 1000); R.t = now;
  let x = 0, here = 0; wide.forEach((w, i) => { if (i === at) here = x; x += w + GAP; }); const all = Math.max(0, x - GAP), room = Math.floor(document.getElementById('stage').clientWidth * .97) - 46, W = Math.min(all, most_, room), most = all - W;
  if (R.W !== W) { box.style.width = W + 'px'; box.classList.toggle('long', W > 586); R.W = W; } /* 586: what the slip holds without being made wider */
  const want = Math.max(0, Math.min(most, here - W * THIRD)); R.x = R.B !== B ? want : R.x + (want - R.x) * (1 - Math.exp(-SPEED * dt)); if (Math.abs(want - R.x) < .3) R.x = want; R.B = B; if (box.scrollLeft !== R.x) box.scrollLeft = R.x;
  const l = R.x > 1 ? 34 : 0, r = R.x < most - 1 ? 34 : 0, m = `linear-gradient(90deg, transparent, #000 ${l}px, #000 calc(100% - ${r}px), transparent)`; if (R.m !== m) box.style.maskImage = l || r ? m : 'none'; R.m = m;
}
export const unroll = box => { box.replaceChildren(); box.style.width = ''; box.classList.remove('long'); box.rolls = null; };
