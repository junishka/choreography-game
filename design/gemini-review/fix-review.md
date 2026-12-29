# Review of `fixes.patch` and `figure.patch`

No `//` comment in either patch swallows trailing code on a single-line function (`node --check` passes on all files, and every `//` added in both patches sits at end-of-line after a closing brace or statement; inline comments use `/* ... */`).

Findings are ordered by player impact.

---

## A. Issues in `fixes.patch` (worst first)

### 1. Fix 7 (`danceStage()`): the `leave` ending skips itself in ~0.1–0.3 s — **certain**

- **Function**: `Company.danceStage(dt)` in `tree/play/src/company.js` (line 135), interacting with `Place` constructor (line 69), `learn()` in `tree/play/src/main.js` (line 59), and `chapter1.ink` (line 680).
- **Fragment**:
  ```js
  const heard = this.sound.playing() ? this.sound.counts() : null;
  if (heard != null) F.lead = (F.lead || 0) + (heard - (F.t / .8 - 1) - (F.lead || 0)) * Math.min(1, dt * 4);
  F.c = F.t / .8 - 1 + (F.lead || 0);
  ...
  if (F.t + (F.lead || 0) * .8 > F.len && !F.end) { F.end = 1; ... }
  ```
- **What goes wrong**: `Place` starts `w.sound.cue('learn-laying-out', { from: 0, now: true })`, and `learn()` only calls `sound.cue('off')` when `B.data.plain` is truthy (`BOUTS['laying-out-places']` has no `plain`). The `leave` ink line (`# dance: laying-out-left memory=1`) has no `# music:` tag, so `learn-laying-out` is still active when `leave` begins. `this.sound.playing()` is `true` and `this.sound.counts()` returns the total counts elapsed since `Place` began (30–80+ counts in normal play, and non-null even when WebAudio is blocked because `{ now: true }` set `own` in `sound.js`). `F.lead` immediately chases `+30..+80`, rocketing `F.c` past `20` and `F.t + F.lead * .8` past `F.len` (`16.8`) in ~0.1–0.3 s. Dozens of `boards` footstep sounds fire in a single burst, the chalk dancers never appear, and the 17-second `leave` finale ends almost instantly. (Even if `Place` was skipped immediately with `M`, `heard` is already ~6–15+ counts, cutting out the first half of the dance.)
- **How a player meets it**: Every playthrough that chose `leave` (`Leave it empty`), with or without audio enabled (including `?from=stage&as=leave`).
- **Smallest change**: Only sync `danceStage` to `sound.counts()` when the finale actually has music (`const heard = F.kind !== 'leave' && this.sound.playing() ? this.sound.counts() : null;`), or cue `'off'` when `Place` finishes / `startFinale` runs for `leave`.

### 2. Fix 7 (`danceStage()`): skipping the final dance with `M` ("skip the dance") fails whenever music is playing — **certain**

- **Functions**: `skip()` in `tree/play/src/main.js` (line 74) and `Company.danceStage(dt)` in `tree/play/src/company.js` (line 135).
- **Fragment**:
  ```js
  // main.js:74
  const skip = () => { if (w.finale) w.finale.t = w.finale.len; };

  // company.js:135
  F.t += dt; const heard = this.sound.playing() ? this.sound.counts() : null;
  if (heard != null) F.lead = (F.lead || 0) + (heard - (F.t / .8 - 1) - (F.lead || 0)) * Math.min(1, dt * 4);
  F.c = F.t / .8 - 1 + (F.lead || 0);
  ...
  if (F.t + (F.lead || 0) * .8 > F.len && !F.end) { F.end = 1; ... }
  ```
- **What goes wrong**: `F.t + (F.lead || 0) * .8` is `(F.c + 1) * .8`. When `skip()` sets `F.t = F.len`, on the very next frame `F.t / .8 - 1` jumps to `len` (`27` in `restore`, `19` in `remake`), while `heard` is still the current music count (e.g. `4`). Before the end check runs, `F.lead` is pulled down by `dt * 4 * (heard - (F.t / .8 - 1) - F.lead)` (e.g. `-1.5` to `-4.5` counts in one frame), which drops `F.t + F.lead * .8` *below* `F.len` on frame 1 so `F.end` is never set. `F.c` spikes briefly near `len` (dumping all remaining pairs and patten sounds at once), then rewinds backwards over ~0.5 s all the way back down to `heard`, forcing the player to sit through the entire rest of the dance. Pressing `M` again resets `F.t` backwards to `F.len` and still does not end it.
- **How a player meets it**: Pressing `M` or clicking "skip the dance" during `restore` or `remake` with audio running (and during `leave` until issue #1 is fixed).
- **Smallest change**: In `main.js:74`, mark the skip and zero `lead`:
  `const skip = () => { const F = w.finale; if (F) { F.t = F.len; F.lead = 0; F.skip = 1; } };`
  and in `company.js:135`, skip audio tracking when skipped: `if (heard != null && !F.skip)`. (That preserves the one final frame at `c = len` that sets down any remaining pairs, then sets `F.end = 1`.)

### 3. Fix 7 (`danceStage()`): pausing with `Esc` in the middle of `restore` or `remake` rewinds the dance to count 0 — **certain**

- **Functions**: `Company.danceStage(dt)` in `tree/play/src/company.js` (line 135), interacting with `Engine.unpause()` in `tree/score/score.js` (line 1175) and `pause()` in `tree/play/src/main.js` (line 115).
- **Fragment**:
  ```js
  // score.js:1175 (unpause)
  if (now > this.timeAt(x, x.holdAt) - .1) { const P = x.holdAt; x.t0 = now + .15; x.p0 = P; x.next = P; }

  // company.js:135
  if (heard != null) F.lead = (F.lead || 0) + (heard - (F.t / .8 - 1) - (F.lead || 0)) * Math.min(1, dt * 4);
  ```
- **What goes wrong**: `score.pause()` lets the current five finish plus 1.5 s before suspending `ctx`. When the player resumes after ~1.5 s or more paused, `Engine.unpause()` sets `x.p0 = x.holdAt`, which resets `clock().sinceCue` (`(P - l.p0) / STEPS`) back to `0`. `sound.counts()` jumps from e.g. `14` back to `0`, so `danceStage()` pulls `F.lead` sharply negative (`-14`), rewinding `F.c` to `0`. Dancers slide backwards and repeat the entire 16–22 s finale over already-placed pairs (`F.set` / `F.passed` are not reset). (The same rewind happens if audio was blocked at the start of the finale and gets unlocked mid-dance, since `heard` flips from `null` to `0`; and on a very brief pause < 1.5 s where `p0` isn't reset, `ctx.currentTime` kept advancing during fade-out while `F.t` paused, jumping `F.c` forward on resume.)
- **How a player meets it**: Pressing `Esc` to pause for two seconds or more during `restore` or `remake` and then resuming.
- **Smallest change**: Don't let `heard` pull the dance backwards or track a restarted cue — track `F.heard0` on first non-null `heard` or ignore `heard` if `heard < (F.lastHeard ?? -Infinity) - 0.5` (and if `F.c > 0` when `heard` first becomes non-null after blocked audio). Better yet, keep `Engine.unpause()` from resetting `sinceCue` (or track `F.heardOff` whenever `heard` drops discontinuously, adding the drop back so `heard` stays monotonic).

### 4. Fix 5 (`rowWide()`, `camAt()`): narrow-window framing still crops the final dance and double-counts the margin in `Place` — **certain**

- **Functions**: `World.camAt()`, `World.rowWide()` in `tree/play/src/world.js` (lines 29–30), and `Company.startFinale()` in `tree/play/src/company.js` (line 133).
- **Fragment**:
  ```js
  // world.js:29-30
  x = this.seated ? this.seated.x0 : this.company && (this.finale || this.bout?.data.kind === 'place' && !this.rowWide()) ? this.rowMid : ...
  rowWide() { return this.W / this.S / 2 - .4 < (this.rowHalf || 0) + .4; }
  // company.js:133 (leave)
  this.b.place(this.rowMid - this.W / this.S / 2 + .5, this.set.z[1], .35);
  ```
- **What goes wrong**:
  1. `camAt()` still pins `this.finale` to `this.rowMid` even when `rowWide()` is true. At 1000×900 (`#book` 290 px, canvas 710×900, visible width `v = W / S = 3.93 m`, visible x `[3.20, 7.12]`), the crosses span `[2.94, 7.39]`: Emeric (`2.94`) and Casimir (`7.39`) are off-screen in all three endings; in `restore`, Ambrose begins off-screen left at `2.30` (out of view for 3 counts) and Berit starts off-screen at `2.90`; in `remake`, the 8-dancer row `[2.85, 7.47]` crops Emeric, Casimir, and the passed-pair stack (`7.84..8.38`); in `leave`, `startFinale()` places Berit at `rowMid - v/2 + 0.5 = 3.70`, right on top of Sunniva's pair (`3.69`) inside the row rather than to its left.
  2. `rowWide()` subtracts `0.4` on the left *and* adds `0.4` on the right, requiring `v >= 2 * rowHalf + 1.6 = 6.05 m` (`0.8 m` margin per side instead of `0.4 m`). Because `#book` takes 27% of the window, even standard 1440×900 and 1280×800 screens give `v = 5.81 m < 6.05 m` — so `rowWide()` returns `true` and the camera pans during `Place` even though all seven crosses (`4.45 m`) fit inside `5.81 m` with `0.68 m` spare on each side.
- **How a player meets it**: Watching any final dance in a narrow window (e.g. 1000×900); or doing `Place` on a 1280×800 / 1440×900 laptop where the stage needlessly pans.
- **Smallest change**: Change `rowWide()` to `this.W / this.S / 2 < (this.rowHalf || 0) + .4` (0.4 m margin per side: `v < 5.25 m`) if static framing is desired on 16:10 laptops (matching the clamp `Math.max(this.W / this.S / 2 - .4, this.rowHalf)` or keeping `rowHalf + .4` only when `rowWide()`). For `restore` in a narrow window, let `camAt()` follow `(this.b.x + this.amb.x) / 2` when `this.finale?.kind === 'restore' && this.rowWide()`. (Other `rowMid` readers — `remake` line 134 and `leave` `b.look` line 142 — are fine; `leave` line 133 `b.place` can be clamped `Math.min(this.rowMid - this.rowHalf - .4, ...)` or kept inside `S.bounds` when very wide.)

### 5. Fix 7 (`danceStage()`): brief startup stall in `restore` and `remake` while waiting for the next five — **certain**

- **Functions**: `Company.danceStage(dt)` in `tree/play/src/company.js` (line 135), `show()` in `tree/play/src/main.js` (line 41), and `score.clock()` in `tree/score/score.js` (line 1491).
- **Fragment**:
  ```js
  const heard = this.sound.playing() ? this.sound.counts() : null;
  if (heard != null) F.lead = (F.lead || 0) + (heard - (F.t / .8 - 1) - (F.lead || 0)) * Math.min(1, dt * 4);
  ```
- **What goes wrong**: Because `learn-laying-out` is still running after `Place` and `show()` calls `sound.cue(t.music)` without `{ now: true }`, `score.startCue()` schedules `laying-out-certain` / `laying-out-remade` up to 2.0 s ahead (on the next "one" of a five). Before `l.t0` arrives, `score.clock()` clamps `P >= l.p0` and returns `sinceCue: 0, phase: 0, started: false`. Because `sound.counts()` checks `c.sinceCue >= 0` without checking `c.started`, `heard` is `0` for up to 1.5 s after the 0.5 s cut. That pulls `F.c` prematurely from `-1` up to `+0.31` (starting Ambrose and Berit's first step, or the first pass in `remake`) and stalls `F.c` at `0.31` until the new cue actually starts.
- **How a player meets it**: Starting `restore` or `remake` with audio running whenever the previous `learn-laying-out` five has > 0.5 s left.
- **Smallest change**: Have `sound.counts()` check `c.started` (or return the signed pre-roll `(t - l.t0) / 0.8`), or pass `{ now: true }` when cueing finale music.

### 6. Fix 1 (`start()`, `standOnTram()`): reloading a tram save overwrites `localStorage` with `seated: true` and starts the camera at the wrong end — **certain**

- **Functions**: `start()` in `tree/play/src/main.js` (line 155) and `Company.standOnTram(now, x)` in `tree/play/src/company.js` (line 105).
- **Fragment**:
  ```js
  // main.js:155
  offer(); if (w.seated && !w.parts().length && choices.some(c => c.at && w.spot(c.at))) w.standOnTram(true, s.seated === false ? s.x : null);

  // company.js:105
  standOnTram(now, x) { if (!this.seated) return; const up = () => { this.seated = null; this.zoom = 1; this.zc = null; const b = this.b; b.want.chair = b.chair = 0; const s = this.set.at.stand; b.place(x ?? s.x, s.z, Math.PI); b.face = Math.PI - .4; }; if (now) up(); else this.cut(up, .5); }
  ```
- **What goes wrong**: `start()` calls `w.go(s.set, s.x, 0)` (which calls `seat()`, setting `w.seated` and moving `w.b.x` to `seat.x`), then calls `offer()` *before* `w.standOnTram(true, ...)`. Inside `offer()`, `save()` immediately overwrites `localStorage` with `seated: true, x: seat.x`, discarding a saved standing `x` (e.g. if she walked toward the door during line 208's `auto` delay before `offer()` saved) on a second reload; and `feet()` shows `← →` instead of `space` for 0.1 s if she saved at `tram-door`. Also, `standOnTram(true, x)` skips `settle()`, so `this.cam` stays at `seat.x0` and pans across the tram on reload instead of snapping to `x`.
- **How a player meets it**: Reloading the page after standing up on the tram (especially if she walked down the aisle before `offer()` saved, or reloads twice). She is never stuck: old saves (no `seated` field), saves taken during line 208's 0.5 s stand-up `cut` (`seated: true`), and new saves (`seated: false`) all stand her up at line 210 (`tram-door`), while saves before standing (`Why?` lines 171–175 and `Ask a part` lines 182–206) correctly keep her seated.
- **Smallest change**: Add `this.cam = this.camAt();` inside `up()` in `standOnTram`, and after `w.standOnTram(true, ...)` in `start()` call `save(); feet();` (or stand her up before `offer()` when `s.seated === false`, keeping the post-`offer()` check for old saves).

### 7. Fix 6 (`Place.down()`, `update()`, `right()`): two minor input/timing edges — **certain**

- **Functions**: `Place.down()`, `Place.update()`, `Place.right()` in `tree/play/src/company.js` (lines 73, 76, 80).
- **Fragment**:
  ```js
  down() { ... w.walkTo(this.x, this.z); w.b.face = 0; this.held = true; this.was = false; w.pairInHands = 1; }
  update(dt) { ... if (this.held && !!w.keys.left !== !!w.keys.right) this.held = false; ... }
  right() { ... if (this.i < WALK.length) w.after_(2.1, () => { if (w.bout === this && !this.held && !this.over && !w.pairInHands) w.cut(() => { w.pairInHands = 1; }, .3); }); ... }
  ```
- **What goes wrong**:
  1. If the player presses Space a split-second *before* releasing Left/Right while walking onto a cross, `down()` sets `this.held = true` and `w.pairInHands = 1`, then the next frame's `world.update()` clears `w.path` and `Place.update()` clears `this.held = false`. Releasing the arrow key while keeping Space held does nothing until the player releases and presses Space again (and `pairInHands` stays 1).
  2. If the player finishes a cross (`right()`) and presses `M` (`mark()`) within 2.1 s, `this.over` is still unset for 2.7 s, so the `after_(2.1)` callback fires a 0.3 s `w.cut` mid-skip.
- **How a player meets it**: Overlapping arrow release with Space press at a cross; or pressing `M` right after placing a dancer.
- **Checks requested**:
  - **Placing all four in order**: works cleanly (all four targets are inside `S.bounds`, `S.z`, and `rowMid ± v`; `walkTo` stops at `d < .05`, well inside `< .15`).
  - **Holding space up to ~1 m in depth from the cross**: works cleanly (`walkTo` covers up to 1.15 m in `z` for Noor/Piet/Emeric; `go` stays `false` until arrival; releasing Space cancels `w.path` immediately; walking off cancels `this.held`).
  - **Press-once mode (`TUNE.pressMode = true`)**: works cleanly — one tap begins `down()`, releasing Space does not call `up()` so she walks onto the cross and places the pair (where `right()` clears `this.held`), a second tap calls `up()` and stops both the step and the kneel, and Left/Right cancels both. (Note: `how.js` stage slips still say "hold space" rather than having a `press` variant, pre-existing.)
- **Smallest change**: In `Place.down()`, return early if `!!w.keys.left !== !!w.keys.right` (or let `Place.update()` check keys only after `down`); in `Place.right()`'s `after_` guard, add `&& !this.auto`.

### 8. Fix 10 (`world.js` Down while seated/lying): a quick tap of Down while lying still stands her up — **certain**

- **Functions**: `World.update()` in `tree/play/src/world.js` (line 69) and `keyup` in `tree/play/src/main.js` (line 101).
- **Fragment**:
  ```js
  // world.js:69
  if (K.down && !want && !B && !b.task && !locked) { ... }
  // main.js:101
  if ((k === 'up' || k === 'down') && quick && !w.bout && !listMode) { ... w.walkTo(w.b.x, ...); }
  ```
- **What goes wrong**: Holding Down while seated, lying, or in `finale` now does nothing, and tapping Down while seated or in `finale` does nothing (`walkTo` returns early). However, a quick tap (< 240 ms) of Down (or Up) while `lying` (`training-room` lino or `weighhouse-stage` bare stage) calls `walkTo()`, which calls `this.getUp()` (standing her up in a 0.5 s cut and then stepping in `z`).
- **How a player meets it**: Tapping Down briefly while Berit is lying on the floor.
- **Smallest change**: Guard `main.js:101` with `&& !w.lying` if Down while lying should truly do nothing (or leave as-is if tapping Up/Down is meant to stand her up like Left/Right does).

---

## Fixes that are right (one line each)

- **Fix 2** (`world.js` `set.back?.(...)` and `main.js` `frame()`): right — picture-only rooms render bare paper until `loadArt` clears `w.layers`, and scheduling `requestAnimationFrame` first keeps a single-frame error from freezing the loop.
- **Fix 3** (`world.js` `boutMove()`): right — removing `B.leave()` on `kx` stops an arrow tap from aborting a started count; `M` and the round limit still prevent any stuck state.
- **Fix 4** (`main.js` `closing()`): right — focusing `#close` (`tabIndex = -1`) instead of its button stops Space/Enter from restarting the chapter, while Tab reaches the button normally.
- **Fix 8** (`score.js` `bandRoom()`): right — scaling by `r = sr / out` preserves unnormalized `ConvolverNode` gain across sample rates, `n < 1` guards too-short takes, `Math.min(c, chans - 1)` handles mono takes, and `j` never exceeds `end` across standard sample rates.
- **Fix 9** (`main.js` number keys and `howTo()`): right — number keys now match only choices displaying that digit (`x.key === K`), `'hold'` can show before `'answer'` (e.g. `green-kneeler`) without being marked `told` merely from standing near a spot, and `B.over && (B.want || B.data.kind === 'place')` stops `laying-out-places` from flashing after Emeric.
- **Fix 10 (`handling.js` `pose_()`)**: right — `B?.data.kind === 'lean' && B.placed && !this.path` joins hands only after `settle()` stands her beside Ambrose.
- **Fix 10 (`company.js` `Fingers.mark()`)**: right — starts `pulse-lost` with `{ now: true }` when `this.now() == null`, so skipping `tram-hands` finishes even when audio is blocked or not yet unlocked.
- **Fix 10 (`tint.js` `draw()`)**: right — clamping `cw`/`ch` to at least 256 and checking `(c.width !== cw || c.height !== ch)` stops per-frame WebGL buffer reallocation for small figures (`W * H * 4 < 256 * 256`).
- **Other `F.t` / `F.c` readers**: `handling.js:102` (`ambHolds`) reads `F.c < 13`, and `main.js:64` (`watching`) reads `w.finale && !w.finale.end`; both remain consistent once Fix 7's issues above are fixed.

---

## B. `figure.patch`: `hang()`, `trace()`, and `BASE`

Checked by line-by-line comparison and fuzz-tested in Node (300 randomized `hang()` cases with coat/apron/half-off/memory, and 80 randomized `trace()` cases on both little-endian and big-endian layouts including shrinking buffers and non-multiple-of-4 `NV`: **0 differences**).

### `hang()`
- **Order of floating-point operations**: **Same number for number.** Hoisted `col[j]` (`dn`, `o`, `Lj`, `sk`, `c`), `dd`, `m`, `m8`, and `Q` fold scaling `(r-2)/(CR-3) * ck * col[j].sk * hk` keep the exact same left-to-right operations and parenthesization. `CN` is a `Float64Array` (same double precision before writing into `Float32Array` `CV`), and inline `p1[i] - p0[i]` matches `sub(p1, p0) = p1[i] + p0[i] * -1` bit-for-bit in IEEE-754 (including all `±0` combinations).
- **`Math.hypot` vs hand-written root**: **Same number for number.** Both old and new use `Math.hypot` at every length/normal calculation (lines 497, 500, 503, 504, 510); no hand-written `Math.sqrt` was introduced.
- **Coat's closing seam**: **Same number for number.** Splitting `j = 0..CA-2` followed by `if (coat)` averaging `row[CA-1]` and `row[0]` inside `for (let e = 0; e < 4; e++)` executes in the exact same order on the exact same elements.
- **`held`**: **Same number for number.** `fall = held || !((r-3)*L < lt*1.04)`, `NT = held ? 0 : tp.length`, and `Lj = held ? col[j].Lj : L` branch identically to the old code for both `held === 0` and `held > 0`.
- **Tapes**: **Same number for number.** Precomputing `bx, by, bz, bb, flat` in `tp` uses the same expressions. The box skip `o = R * 1.000001; if (x > o || x < -o || y > o || y < -o || z > o || z < -o) continue;` cannot skip any point with `d < R` because `R >= .02 > 0` and `Math.hypot(x, y, z) >= max(|x|, |y|, |z|)`. Even for a degenerate zero-length limb (`bx = by = bz = 0`, giving `h = NaN, R = NaN`), `NaN` comparisons are false so both take the same path and leave `p` unchanged.

### `trace()`
- **Order of floating-point operations & `Math.hypot`**: **Same number for number.** `EX` (`Float64Array`), `cx`/`cy` (`Float64Array`), smoothing accumulation `k = -r..r`, and `Math.hypot` calls are identical. (The pre-existing `bits` typo `(q&1)+(q>>1&1)+(q>>2&1)+(q&1)` was preserved verbatim, so chains are traced in the exact same order.)
- **Little-endian / big-endian branch**: **Same number for number** on all `guideSet()` buffers (`new Uint8Array(gw * GH * 4 + 4)`, `byteOffset === 0`). Verified `[R, G, B, A]` bit positions for both `TLE = true` (`TSA=24, TSZ=16, TSG=12`, `TSAME=0x80fff000`) and `TLE = false` (`TSA=0, TSZ=8, TSG=20`, `TSAME=0x00f0ff80`), and unsigned shifts `>>>` match `px[i+3] > 127`, `Math.abs(px[i+2] - px[k+2]) > DT`, and `(px[i+1] >> 4) !== (px[k+1] >> 4)`. *Hypothetical divergence only*: if `trace()` were ever called with a `Uint8Array` view whose `byteOffset % 4 !== 0`, `new Int32Array(px.buffer, px.byteOffset, ...)` would throw `RangeError` (impossible with `guideSet()`).
- **Bounds `lo..hi` (`lo2..hi2`)**: **Same number for number.** Since `V = W + 1 >= 1`, `v < v + 1 <= v + V`, so updating `lo = min(lo, v)` and `hi = max(hi, v + V)` / `max(hi, v + 1)` on every edge write tightly encloses every non-zero vertex; when no edges exist, `lo = NV > hi = -1` runs 0 iterations.
- **Four-at-a-time skip over empty corners**: **Same number for number.** Every edge write has index `<= (H - 1) * V + W - 1 = NV - V - 2 <= NV - 3`, so `v + 3 <= b` guarantees all four bytes of `Q4[v >> 2]` lie strictly inside `0..NV-1` (zeroed by `fill(0, 0, NV)` and never reading stale tail bytes from an earlier larger frame). `Q4` aliases `Q.buffer`, so in-place edge clearing during pass 0/1 is seen immediately, and `!(v & 3)` aligns the 4-byte skip cleanly.

### `BASE`
- `BASE = QUALITY.length - 1` unconditionally starts every renderer at `'ultra'` regardless of GPU/software renderer string. (Minor: the older comment on line 340 still says `standard` is what a renderer starts at.)

---

## C. Rules 1 and 2

- **Rule 1 (she moves only while a direction key is held, with the named exceptions)**: No regressions in either patch. `fixes.patch` tightens compliance: `Place.up()` stops the step onto a cross as soon as Space is released, and removing the `asks` number-key fallback stops number keys from triggering room spots. Two boundary notes already present outside the patch's intent: (1) in `TUNE.pressMode = true`, tapping Space on the stage walks her up to ~1.3 m onto a cross while Space is *not* held (that is how press-once mode substitutes for holding Space, and the second press or an arrow key now stops her mid-step); (2) as noted in A.8, tapping Down quickly while `lying` calls `walkTo()` -> `getUp()` (a picture cut plus tapped-Down depth step).
- **Rule 2 (no frame-rate check, no quality level chosen by the game)**: No violations in either patch. `figure.patch` removes the previous Rule 2 violation (`BASE` downgrading software renderers to level 1), leaving `card` strictly as a read-only exported string.

---

## What I did not check

- I did not run the bundled game in a real browser or execute `build.mjs` / WebGL2 / WebAudio live (all checks were static code review plus standalone Node math/fuzz tests on extracted logic).
- I did not inspect `score/samples/chapter1.js` or `play/art/art.json` (not present in `tree/`), so I did not verify the actual `band-room` recording's channel count, `from`, or `gain` fields.
- I did not test real-time WebAudio `getOutputTimestamp()` / `outputLatency` drift on actual hardware for `danceStage()`'s `0.63`-count lag claim, or visual alignment of `Place` chalk/patten positions on rendered stage art.
