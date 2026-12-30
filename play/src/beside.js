// Where the strip is while she dances: on the floor just under her feet, so that the dance and the numbers are seen together (the developer, 30 December, after the first player had said that she could not see the dancing because she was busy looking at the strip).
//   beside(B)     every frame that a round has a strip. unbeside() when it has none: the slip is at the top of the picture again, as it is everywhere else
//   joinBeside(W) the picture is held a little higher for as long as the slip needs the room under her
// One rule to a round: under her feet, or, when the round has tall (the two rounds in the studio, which are danced on the front edge of the picture, with no floor under her), over her head like what she says: just above the top of her as she is at that moment, low while she is on the floor and rising as she does (the developer, 30 December: "still too far… it should stand like chat bubble if it cannot be at the bottom"). It never goes from one to the other.
// It goes sideways with her, slowly: a spring with no swing in it, and what it follows is where she is and not what her feet or arms do. How high it is comes from the floor she stands on, so a jump or a fall doesn't move it.
// The slip's own place on the page is above the edge of the picture, and `translate` brings it down: main.js keeps what people say clear of the slip's own place, and that is then clear of nothing, as it should be. Over her head it is really where it is seen, and what is said goes beside the head
const SPRING = 2.6, EDGE = 8, LOW = 3, FLOAT = 34, FOOT = .17; /* FLOAT: the picture is raised until there is this much of it under the slip, so that the slip floats on the floor under her and is not fitted to the picture's bottom edge (the developer, 30 December). LOW: where the picture can't be raised so far, the slip still keeps this from the edge */
const $ = id => document.getElementById(id);
/* the top of her as she is now, on the screen: the head, or a hand that is higher. Over her head the slip stands on that, as what she says does, and is never farther from her than a hand's breadth */
const GAP = 6, crown = (w, V, b) => { const hd = b.joint('head'), l = b.joint('lHand'), r = b.joint('rHand'), t = Math.max(hd[1] + .17, l[1] + .06, r[1] + .06), A = w.at(hd[2]); return w.toScreen(V, A.x(hd[0]), A.y(t, hd[2]))[1]; };
let S = null, styled = 0;

export function beside(B) {
  if (!styled) { styled = 1; const s = document.createElement('style'); s.textContent = `#desk #how.beside { background-color: #ece2c6d4; border-color: #3b2f26c8; box-shadow: 0 7px 16px #1a120c38; position: absolute; left: 0; margin: 0; padding: 1px 12px 2px; width: max-content; max-width: 97% !important; transform: none; animation: none !important; display: flex; flex-direction: column; } #how.beside[hidden] { display: none; }
#how.beside #words, #how.beside #verdict { max-width: 560px; align-self: center; text-align: center; line-height: 1.2; } #how.beside #words { order: 9; } #how.beside #counts:empty { display: none; } #how.beside #steps, #how.beside #steps3 { padding-top: 1px; } #how.beside #steps i, #how.beside #steps3 i.bar { margin-top: 2px; } #how.beside #steps em, #how.beside #steps3 em { line-height: 16px; min-height: 16px; } #how.beside.dancing #words { display: none; } #how.beside.dancing #verdict { min-height: 1.2em; }`; document.head.append(s); }
  const e = $('how'), w = B.w, b = w.b, now = performance.now(); if (S?.B !== B) S = { B, e, w, x: null, v: 0, y: null, t: now, want: 0, high: !!B.tall };
  const dt = Math.min(.05, (now - S.t) / 1000); S.t = now; e.classList.add('beside'); e.classList.toggle('dancing', !!((B.running || B.state === 'run') && (B.data.kind !== 'heart' || B.hang?.said)));
  const V = w.view(), A = w.at(b.z), u = A.S * w.zoom, [x, y0] = w.toScreen(V, A.x(b.x), A.y(b.gy || 0, b.z)), h = e.offsetHeight, wide = e.offsetWidth; if (!h) return;
  const under = y0 + FOOT * u; S.want = S.high ? 0 : Math.max(S.want, Math.min(w.H * .3, under + (w.stripUp || 0) + h + FLOAT - w.H)); /* once raised for a round the picture stays there */
  const y = S.high ? Math.max(EDGE, crown(w, V, b) - h - GAP) : Math.min(w.H - h - LOW, under), most = Math.max(EDGE, w.W - wide - EDGE), to = Math.max(EDGE, Math.min(most, x - wide / 2));
  if (S.x == null) { S.x = to + wide / 2; S.y = y; } const c = to + wide / 2, a = SPRING * SPRING * (c - S.x) - 2 * SPRING * S.v; S.v += a * dt; S.x += S.v * dt; S.y += (y - S.y) * (1 - Math.exp(-(S.high ? (y < S.y ? 9 : 2.4) : 6) * dt)); /* over her head it gets out of the way of a hand quickly, and comes down after her slowly */ S.short = under - y;
  const X = Math.round(Math.max(EDGE, Math.min(most, S.x - wide / 2)) * 2) / 2, Y = Math.round(Math.min(w.H - h - LOW, S.y)), top = S.high ? Y : 2 - h; e.style.top = top + 'px'; e.style.translate = `${X}px ${Y - top}px`;
}
export function unbeside() { if (!S) return; S.e.classList.remove('beside', 'dancing'); S.e.style.top = S.e.style.translate = ''; S = null; }
export const besideNow = () => S; /* for the checks */

export function joinBeside(W) {
  if (W.besides) return; W.besides = 1; const come = W.come, aim = W.aim;
  W.come = function (dt) { come.call(this, dt); this.stripLift = (this.stripLift || 0) + ((S?.w === this ? S.want : 0) - (this.stripLift || 0)) * (1 - Math.exp(-3 * dt)); if (this.stripLift < .3 && !S) this.stripLift = 0; };
  W.aim = function (V) { const A = aim.call(this, V); this.stripUp = 0; if (A && this.stripLift) { const y = Math.max(this.set.tall ? Math.min(A.y, this.H - (this.H - A.zy) * A.z) : -1e9, A.y - this.stripLift); this.stripUp = A.y - y; A.y = y; } return A; }; /* no higher than the picture has floor to show */
}
