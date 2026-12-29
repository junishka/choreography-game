# Pre-release Review: *Marking* (Chapter 1, post-merge)

Findings are ordered by how badly they hurt a first-time player, tagged with review areas **[A–G]**. Complete audits for **A–G** (including parts verified clean) and **What I did not check** follow at the end.

---

## Ranked Findings

### 1. Permanent softlock on page reload at the tram exit `[E, G]`
- **File / location:** `tree/play/src/main.js` (`save`, `start`: `w.go(s.set, s.x, 0)`); `tree/play/src/company.js` (`enter_`: `if (id === 'tram-nine') this.seat();`)
- **What goes wrong:** At `chapter1.ink:208` (`# pace: walk`), `w.standOnTram()` clears `w.seated` so Berit can walk to `tram-door` (`chapter1.ink:210`), and `offer()` saves to `localStorage`. `save()` does not store whether she is still seated. On reload, `start()` calls `w.go('tram-nine', s.x, 0)`, which runs `enter_('tram-nine')` → `this.seat()`, welding Berit back into the seat (`w.seated` truthy, `x = 2.97`). `world.js` `update()` locks walking while `this.seated`, `world.js` `nearest()` returns `null` (`tram-door` is not in `PARTS`), and `main.js` `feet()` renders `Get off at the harbour.` (`x = 8.32`) as a non-clickable `choice far` with `[← →]`. No key or click can move her or advance the story, and every refresh reloads the same stuck save until the player hits `Esc` → "begin again".
- **How a player meets it:** Close or reload the browser tab on the tram right after the driver calls "Harbour" and before choosing "Get off at the harbour."
- **Certainty:** `certain`
- **Smallest fix:** Record `seated: !!w.seated` in `save()`. In `start()`, right after `w.go(s.set, s.x, 0)`, if `s.set === 'tram-nine' && s.seated === false`, clear seated state directly (`w.seated = null; w.zoom = 1; w.zc = null; w.b.chair = w.b.want.chair = 0; w.b.place(s.x, w.set.at.stand.z, Math.PI);`).

---

### 2. Permanent softlock in `tram-hands` if skipped with `M` / "mark it" before audio is running `[E, G]`
- **File / location:** `tree/play/src/company.js` (`Fingers.mark`: `const c0 = Math.ceil(this.now() ?? 0);`, `Fingers.update`: `const c = this.now(); if (c == null) return;`); `tree/play/src/sound.js` (`cue`, `counts`); `tree/play/src/main.js` (`next`, `feet`, `keydown`)
- **What goes wrong:** On entering the tram, `# music: pulse-lost` (`chapter1.ink:153`) calls `sound.cue('pulse-lost')` without `{ now: true }`, so `sound.js` leaves `own = null`. Clicking the book page (`book.js` → `next()`), clicking `.foot` buttons (`feet()`), and pressing `M` (`keydown`) never call `sound.unlock()`. Whenever the `AudioContext` is not `'running'` (e.g., mouse-only play from `?from=tram`, Safari suspending audio, or audio init failure), `Fingers.now()` returns `null`. `Fingers.down()` recovers by calling `this.w.sound.cue('pulse-lost', { now: true })`, but `Fingers.mark()` omits that call. `mark()` sets `this.auto`, `Fingers.update()` returns early on `if (c == null) return;` every frame, and both `down()` and `mark()` early-return while `this.auto` is truthy — permanently freezing the bout with no escape.
- **How a player meets it:** Click "mark it, and skip the counting" or press `M` at `tram-hands` when Web Audio is suspended/blocked (e.g. Safari autoplay/suspend, or opening `?from=tram` and clicking the book to advance).
- **Certainty:** `certain`
- **Smallest fix:** Add `if (this.now() == null) this.w.sound.cue('pulse-lost', { now: true });` at the start of `Fingers.mark()` (before `const c0 = ...`), and call `sound.unlock()` in `next()`, `.foot` click handlers, and `M` handling.

---

### 3. Outer stage crosses (Casimir and Emeric) are unreachable on half-screen / narrower MacBook windows `[E, G]`
- **File / location:** `tree/play/src/world.js` (`update`: `if (this.company && this.bout?.data.kind === 'place') { const v = this.W / this.S / 2 - .4; b.x = clamp(b.x, this.rowMid - v, this.rowMid + v); }`, `camAt`: `this.company && (this.finale || this.bout?.data.kind === 'place') ? this.rowMid`)
- **What goes wrong:** During `laying-out-places` on `weighhouse-stage`, `camAt()` locks the camera to `this.rowMid` (`5.16 m`), and `update()` clamps Berit's `x` to `rowMid ± (W / S / 2 - 0.4)`. Emeric's cross is at `2.94 m` and Casimir's at `7.39 m` (`±2.225 m` from `rowMid`), and `Place.here` requires `|b.x - c.x| < 0.42`. Whenever the stage canvas aspect ratio `W / H` is below `~0.886` — every side-by-side window width from `761 px` up to **`1092 px` at 900 px height** (`1192 px` at `982 px` height on a 14" MacBook Pro, `1311 px` at `1080 px` height) — `rowMid ± v` stops short of both `[2.94 + 0.42, 7.39 - 0.42]`. Both outer crosses sit off-screen behind an invisible wall, so Berit cannot reach Casimir (step 2 of 4) or Emeric (step 4 of 4). Because `Place` has no `B.log`, `HOW.mark` never appears to tell the player they can press `M`.
- **How a player meets it:** Play in a non-maximized or half-screen browser window on a MacBook (e.g., `900×900` or `1050×900`) and reach `laying-out-places` on the stage.
- **Certainty:** `certain`
- **Smallest fix:** In `world.js` `camAt()`, only lock to `this.rowMid` during `place` when the full dancer row fits (`this.W / this.S > 5.4`), otherwise track `this.b.x`; widen or remove the `rowMid ± v` clamp in `world.js` `update()` so `b.x` can always reach `S.bounds`.

---

### 4. Tapping Left or Right during `laying-out-tape` or `laying-out` instantly aborts the bout and skips ahead `[E, G]`
- **File / location:** `tree/play/src/world.js` (`boutMove`: `if (kx && !B.holding && B.idle > .25) { B.leave(); return null; }`); `tree/play/src/bout.js` (`Count.leave`); `tree/play/src/main.js` (`learn`)
- **What goes wrong:** Once a `count` bout has started (`B.started === true`), `B.idle` accumulates whenever Space is not held — both during the pause between the 7-count walk and the 4-count kneel on `tide-steps`, and between rounds while Berit stands 7 steps to the right of the tape. Neither the help slip nor the hints tell the player that pressing Space snaps her back to the tape for the next round; in fact `HOW.back` just instructed them to walk back to the tape with arrow keys. A single tap of Left/Right/A/D once `B.idle > 0.25 s` calls `B.leave()` → `finish(null)` → `tale.choose(c.i); pull();`, silently aborting all remaining rounds, discarding `sure_laying_out`, and jumping the story forward.
- **How a player meets it:** Finish round 1 of 3 in `laying-out-tape` (or finish the 7 steps in `laying-out` on the steps) and tap Left Arrow to walk back to the tape.
- **Certainty:** `certain`
- **Smallest fix:** Remove `if (kx && !B.holding && B.idle > .25) { B.leave(); return null; }` from `world.js` `boutMove()` (since `M` is already the explicit skip; or if walking away is wanted before starting, do not call `B.leave()` once `B.started` is true).

---

### 5. Single-clicking a near `# do: hold` choice, pressing its number key, or clicking it on the canvas skips holding space and violates Rule 1 `[A, E]`
- **File / location:** `tree/play/src/main.js` (`feet`: `const there = !spotOf(c) || near(c.at);` and `else if (spotOf(c) && w.touching !== c.at) { going = c; w.touch(c.at); } else choose(c);`; `keydown`: `(asks.find(x => x.key === K) || asks.find((x, i) => i + 1 === +K && /space/.test(x.key)))?.go();`; `pointerdown`: `if (w.hot[id]) { if (w.hot[id].do === 'hold') going = w.hot[id]; w.touch(id); }`)
- **What goes wrong:** Three coupled bugs introduced/left by the merge:
  1. **Clicking `.foot` buttons skips `# do: hold` and activates `← →` buttons:** `there` uses `near(c.at)` (`< 0.70 m`, and **always `true` for all four seated tram body parts** because `bodySpot()` returns `x: this.b.x`), while `key` uses `w.nearest() === c.at` (`< 0.55 m` and only the single closest/attended spot). Every choice `0.55–0.70 m` away, every non-closest nearby choice, and all 3 unattended tram parts render as active clickable `<button class="choice">` elements even though their badge says `← →`. Worse, `go()` checks only `c.decision` and **never** `c.do === 'hold'`: clicking any near `# do: hold` choice (`hoist`, all 4 tram parts, `green-kneeler`, `ambrose` ×3, `boathook`, `stage-right-wing`) sets `going = c; w.touch(c.at)` (or calls `choose(c)` directly), walking her up to 0.70 m and **completing the hold choice immediately on a single click**.
  2. **Number keys walk and act on placed/`# do: hold` choices (Rule 1 violation):** `keydown` still falls back to `asks.find((x, i) => i + 1 === +K && /space/.test(x.key))?.go()`. Whenever Berit stands at any placed choice (badge `'space'` or `'hold space'`), pressing its 1-based number key fires `go()`, walking her the remaining step and acting — and for `# do: hold` choices (including the selected tram part), skipping the hold entirely. Meanwhile on the tram, pressing the number keys of the other 3 parts does nothing (contradicting `play/README.md:95`, `"A number key asks directly"`).
  3. **Canvas click skips `# do: hold` when `near(id)` but `w.nearest() !== id`:** In `pointerdown`, clicking a `# do: hold` object `0.55–0.70 m` away or any unattended tram body part misses `keep(w.hot[id]) && w.nearest() === id` and falls through to `going = w.hot[id]; w.touch(id)`, immediately completing it on one click without holding.
- **How a player meets it:** Click any choice line in the book (especially on the tram or beside `hoist` / `green-kneeler` / `ambrose` / `stage-right-wing`), press `1`–`4` while standing at a placed choice, or click a body part on the tram.
- **Certainty:** `certain`
- **Smallest fix:**
  - In `main.js` `keydown`, delete `|| asks.find((x, i) => i + 1 === +K && /space/.test(x.key))` so number keys only fire when `x.key === K`.
  - In `main.js` `feet()`, set `there = !spotOf(c) || w.nearest() === c.at` so `← →` lines are not clickable, and for `c.do === 'hold'` do not set `going = c` / call `choose(c)` on a click (either wire `hold`/`free` with `HOLD` duration or only call `w.touch(c.at)` without `going = c`).
  - In `main.js` `pointerdown`, replace the `if (w.hot[id])` branch for `keep(w.hot[id])` so clicking a `# do: hold` spot only sets `press = { t, id, c: w.hot[id] }` when `w.nearest() === id` and never sets `going` on a single click.

---

### 6. `Place` bout (`laying-out-places`): walking while holding Space places dancers anywhere; letting go early still walks Berit onto the cross `[A, E]`
- **File / location:** `tree/play/src/company.js` (`Place.down`, `Place.up`: `up() { this.held = false; }`, `Place.update`: `const go = this.held && !w.path;`, `Place.right`); `tree/play/src/world.js` (`update`: `else if (kx && !locked) { if (this.path || this.touching) { this.path = null; ... }`)
- **What goes wrong:**
  1. `Place.down()` calls `w.walkTo(this.x, this.z)` and sets `this.held = true`. Because `world.js` only hands `kind === 'count'` to `boutMove()`, pressing Left or Right while holding Space hits `world.js` `update()`, which sets `this.path = null` and walks Berit freely across the stage. In `Place.update()`, `const go = this.held && !w.path` immediately turns `true` — it never checks proximity to `(this.x, this.z)` or `!w.keys.left && !w.keys.right`. `this.q` climbs to `1.0` while she walks across the stage and `Place.right()` drops the shoes at `w.endOf(w.b)` wherever she walked.
  2. If the player taps Space at a cross and lets go before `w.walkTo(this.x, this.z)` finishes stepping up to ~1 m back in Z, `Place.up()` only sets `this.held = false` without clearing `w.path`, so Berit keeps walking onto the cross with Space released (violating Rule 1(d), which only allows stepping onto the cross while holding Space).
- **How a player meets it:** Release Space immediately after pressing it at a cross on `weighhouse-stage`, or adjust Left/Right while holding Space at a cross.
- **Certainty:** `certain`
- **Smallest fix:** In `Place.up()`, clear `if (this.w.path) this.w.path = null;`. In `Place.update()`, cancel `this.held = false` whenever `w.keys.left || w.keys.right || (!w.path && Math.hypot(b.x - this.x, b.z - this.z) > .2)`.

---

### 7. `bandRoom()` omits the `sr / out` gain factor for non-normalized convolution, crashes on 1-channel takes, and writes `NaN` if `i >= length` `[D, G]`
- **File / location:** `tree/score/score.js` (`makeBand`: `room.normalize = false;`, `bandRoom`: `const sr = take.buffer.sampleRate, out = this.ctx.sampleRate, r = sr / out, ...`, `loadInto`: `from = Math.max(0, i / buffer.sampleRate - .004);` / `from: Math.max(0, from + .004 - given.at)`)
- **What goes wrong:**
  1. **Missing `r = sr / out` convolution gain scaling (`certain`):** `makeBand()` sets `room.normalize = false` and `build_room_ir()` (`tree/design/gemini-music/sketch/render_laying_out_v2.py:469`) normalized the 44.1 kHz IR for discrete convolution (`Σ x[n-k] h[k]`). Linearly resampling `h` to `out` Hz without multiplying amplitudes by `r = sr / out` scales the wet reverb output by `out / sr` across the entire audible band. Verified directly with `build_room_ir`: **+0.72 dB** too loud at 48 kHz (standard MacBook output), **+6.75 dB (2.17×)** too loud at 96 kHz (external Mac DAC/audio interface, washing out the mix and risking clipping), and **−5.31 dB (0.54×)** too quiet at 24 kHz (Bluetooth headset HFP).
  2. **1-channel take crashes every band note (`certain`):** `for (const c of [0, 1]) { const from = take.buffer.getChannelData(c) ... }` throws `DOMException: IndexSizeError` on `c = 1` if `take.buffer.numberOfChannels === 1`. Because `bandRoom()` runs inside `playBand()` before creating the note and `B.room.buffer` remains `null`, every band note throws and the entire band is silent. (Shipped `band.js` `band-room` is 2-channel `joint_stereo` MP3, so this triggers only if a mono room take is ever supplied.)
  3. **`NaN` poisoning if `i >= take.buffer.length` (`certain`):** When `n = take.buffer.length - i <= 0`, `N = Math.max(1, ...)` still executes `k = 0` with `j = i >= take.buffer.length`; `from[j]` is `undefined`, writing `NaN` into `B.room.buffer` and silencing/corrupting the `ConvolverNode`.
  4. **Minor resampling details (`certain`):** Upsampling 44.1→48 kHz gives `N = 115199` vs `round(n / r) = 115200` (ending 0.84 input samples / 21 µs before `end` — inaudible on a 2.4 s decayed tail); downsampling (`out < sr`) uses linear interpolation without an anti-aliasing lowpass filter.
  5. **Related Safari onset clipping in `loadInto()` (`likely`):** Every `band-marimba` take (24/24) has `at` in `0..0.0002` s (`band-clarinet` has 4/10 at `0.0035` s). When Safari/CoreAudio strips LAME encoder delay so `i / sr < 0.004`, line 1398 clamps `from` to `0`, and line 1400 computes `from + .004 - given.at = 0.004`, trimming 4 ms off the front of every marimba attack transient.
- **How a player meets it:** Slight reverb excess (+0.7 dB) on every 48 kHz MacBook, severe reverb boost (+6.8 dB) on 96 kHz Mac audio interfaces, thin reverb (−5.3 dB) on Bluetooth headsets, softened marimba attacks on Safari, or total band silence if a mono IR is loaded.
- **Certainty:** `certain` (items 1–4); `likely` (item 5)
- **Smallest fix:** In `bandRoom()`, return if `n <= 0`, read `take.buffer.getChannelData(Math.min(c, take.buffer.numberOfChannels - 1))`, and scale by `take.gain * r` (`to[k] = (a + (z - a) * (p - j)) * take.gain * r;`). In `loadInto()`, keep `const raw = i / buffer.sampleRate` and use `from: Math.max(0, raw - given.at)` for `given?.gain`.

---

### 8. Up to 8 simultaneous WebGL2 contexts, missing `webglcontextlost` handling in `Tint`, and silent invisible characters when `Drawn` loses context `[C, G]`
- **File / location:** `tree/play/src/tint.js` (`Tint.constructor`, `ok`); `tree/play/src/world.js` (`World.constructor`, `lightFor`); `tree/play/src/drawn.js` (`Drawn.draw`); `tree/src/figure.js` (`render`: `if(lost||gl.isContextLost())return stats;`)
- **What goes wrong:**
  1. **8 active WebGL2 contexts simultaneously:** `World` creates `figB`, `figA`, `figC` (3, with `figC` idle until `tide-steps`), plus `figD` (4) and `chalk` on `weighhouse-stage` (5, neither disposed when leaving a scene), and `lightFor()` creates a separate `Tint` WebGL2 context (and duplicate `box-wash.webp` texture) **per figure** (`figB.light`, `figA.light`, `figD.light` = 3 more), totaling **8 live WebGL2 contexts**. WebKit/Safari on macOS limits active WebGL contexts per page (often evicting the oldest at 8–16 contexts).
  2. **No `webglcontextlost` listener in `Tint` + eviction cascade:** `Tint` never calls `e.preventDefault()` on `webglcontextlost`, so a lost context (MacBook lid sleep/wake, GPU/display switch, or Safari's cap) cannot restore. `lightFor()` then creates up to 3 new `Tint` canvases/contexts per figure without releasing old ones, potentially evicting `figA`/`figB` in a cascade.
  3. **Invisible figures on `Drawn` context loss:** `src/figure.js:762` returns `stats` without throwing when `lost || gl.isContextLost()`. `drawn.js` never checks `this.R.gl.isContextLost()`, so `fig.draw()` returns `true` and `among()` composites an empty transparent canvas — Berit or Ambrose vanishes instead of falling back to `drawWalker`.
- **How a player meets it:** Reach `weighhouse-stage` in Safari (creating the 8th context `chalk`), or close/open the MacBook lid or switch displays mid-game.
- **Certainty:** `certain` (context count, missing listener, silent empty draw); `likely` (Safari eviction threshold depending on macOS/WebKit build)
- **Smallest fix:** Share a single `Tint` instance (`this.tint`) across all figures (dropping 2 WebGL2 contexts and 2 copies of `box-wash.webp`), create `figC` lazily in `behind()`, add `webglcontextlost` (`e.preventDefault()`) / `webglcontextrestored` (re-init & clear `this.wash`) in `Tint`, and return `false` at the top of `Drawn.draw()` when `this.R.gl.isContextLost()`.

---

### 9. `HOW.hold` is unreachable dead code; `HOW.ways` tells the player to "press space" on `# do: hold` choices `[F, E]`
- **File / location:** `tree/play/src/main.js` (`howTo`: `else if (/^Choose/.test(aim) && choices.length > 1) id = 'ways'; else if (choices.length === 1 && keep(choices[0])) id = 'one'; else if (c && keep(c)) id = 'hold';`); `tree/play/src/how.js` (`HOW.ways`, `HOW.hold`)
- **What goes wrong:** In `howTo()`, `c && keep(c)` (`'hold'`) comes *after* `part`, `answer`, `ways`, and `one`, and line 131 never records `told[ask]` for `ways`/`answer`/`one`. Checking all 11 `# do: hold` choices in `chapter1.ink` shows every single one is shadowed (`part` for the 4 tram parts; `answer` for `green-kneeler`; `ways` for `hoist`, `shop_done/ambrose`, `tide_steps/ambrose`, `tide_steps/boathook`; `one` for `the_question/ambrose` and `stage-right-wing`). `HOW.hold` (`"Keep space held down here until it is done."`) can never appear anywhere in Chapter 1. At the 4 `Choose ...` hold spots, walking up keeps showing `HOW.ways` (`"Walk to any one of these and press space. Any of them will work."`); tapping Space as told touches the spot once and subsequent taps do nothing (`main.js:91`: `if (w.touching && w.touching === p.id && keep(p.c)) return;`).
- **How a player meets it:** In the opening `training-room`, walk to `hoist` and tap Space as the top slip instructs; nothing completes until they notice the small `hold space` badge in the book footer. Same at `shop_done` and `tide_steps`.
- **Certainty:** `certain`
- **Smallest fix:** Move `else if (c && keep(c) && !c.decision) id = 'hold';` before `answer`, `ways`, and `one` in `main.js` `howTo()`.

---

### 10. Missing spot `# at: coat`, and `# away` / mixed choices trigger `HOW.answer` and number keys `[E, F, A]`
- **File / location:** `tree/story/chapter1.ink:381` (`# at: coat`), `tree/story/chapter1.ink:412` (`# away`); `tree/play/src/main.js` (`spotOf`, `feet`, `howTo`, `save`, `step`)
- **What goes wrong:**
  1. **`# at: coat` has no spot:** Neither `boxShop`, `genShop`, nor `shop` defines a `coat` spot. `spotOf(c)` returns `false`, so `"Keep the programme."` gets key `[1]` while its sibling `"Put it back in the boot."` (`# at: boots`) gets `[space]` / `[← →]`. `howTo()` sees `choices.some(x => !spotOf(x))` and shows `HOW.answer` (`"Press the number beside a line, or click it. No answer is wrong."`), even though choice 2 has no number and pressing `2` does nothing unless standing at `boots`.
  2. **`# away` acts via number key/click without walking away:** `spotOf` excludes `!c.away`, so `"Leave it wrapped, and walk away."` (`chapter1.ink:412`) also falls into the placeless branch: it shows `[2]` and `HOW.answer` (shadowing `HOW.hold` for choice 1), and pressing `2` or clicking it chooses "walk away" while Berit stands still at the kneeler.
  3. **Same `HOW.answer` mismatch on `training-room` `pell_list` (`chapter1.ink:128-135`):** Choice 1 (`# at: index-card`) has `[← →]`, while choices 2–3 have `[2]`, `[3]`; `HOW.answer` still claims every line has a number.
  4. **Reload breaks `# away` walk-away trigger:** `save()` omits `cardLine`, so reloading at `green-kneeler` makes `step()` (`if (c && !listMode && cardLine && ...)`) never fire when walking away.
- **How a player meets it:** Inspect the programme in the boot or the green kneeler in `tull-shop`, or reach Pell's card offer in `training-room`.
- **Certainty:** `certain`
- **Smallest fix:** Give `c.away` choices a non-clickable `← →` entry in `feet()` (walking away triggers them) and exclude `c.away` from `choices.some(x => !spotOf(x))` in `howTo()`; either add a `coat` spot or remove `# at: coat`; only show `HOW.answer` when `choices.every(x => !spotOf(x))` (or note mixed choices); persist `cardLine` in `save()`/`start()`.

---

### 11. Holding `Down` while seated on the tram or lying on the floor twists Berit into a kneel/floor-sit `[E, G]`
- **File / location:** `tree/play/src/world.js` (`update`: `if (K.down && !want && !B && !b.task) { this.downFor = (this.downFor || 0) + dt; ... b.want.kneel = 1; ... b.want.sit = 1; }`)
- **What goes wrong:** When `this.seated` (tram) or `this.lying` (training room / bare stage) is true, `locked` is `true` so `want` is always `null`. Line 67 omits `&& !locked`, so holding `Down` or `S` for >0.22 s blends `berit-kneel` and then `berit-sit` (floor-sitting) on top of `berit-chair` or `berit-lie`, distorting Berit through the tram seat or floor; while seated, `want` stays `null`, so she stays stuck like that until `Up` is pressed.
- **How a player meets it:** Hold `Down` or `S` on the tram or while lying on the lino/stage.
- **Certainty:** `certain`
- **Smallest fix:** Add `&& !locked` to `if (K.down && !want && !B && !b.task && !locked)` at `world.js:67`.

---

### 12. `ambrose-down` (`Lean`): arms snap together from the wrong side / mid-walk, and `world.js:47` still calls `walkTo` `[A, E]`
- **File / location:** `tree/play/src/handling.js` (`pose_`: `if (B?.data.kind === 'lean' && !this.path && Math.abs(b.x - a.x) < 1.3 || this.gripped) { this.joined(); this.holdingOn = 1; }`); `tree/play/src/world.js` (`startBout`: `if (b.data.kind === 'lean') { ... this.walkTo(a.x + .92, a.z, false, () => { this.b.face = Math.PI; }); }`); `tree/play/src/main.js` (`learn`, `settle`)
- **What goes wrong:**
  1. `handling.js:95` checks `Math.abs(b.x - a.x) < 1.3` instead of `B.placed`. When Berit is to Ambrose's **left** (after choosing `lamp` or `ambrose` on `tide-steps`) or walks right past him to reach `a.x + 0.92`, `this.joined()` welds their wrists together while she is on the wrong side and still walking, twisting both characters' arms behind their backs while `stage(B)` is still `false` and `HOW.beside` asks her to walk to his right.
  2. `world.js:47` (`startBout`) still calls `this.walkTo(a.x + .92, a.z, ...)` directly. `main.js:59` masks the walk with `w.path = null`, but `walkTo()` has already executed its side effects (`b.hurry()`, `b.release()`, `this.touching = null`, `getUp()`), and any other caller of `startBout` would auto-walk her (Rule 1).
  3. Also, `beside()` uses `TUNE.near + .15 = 0.70 m`: if she chose `top-step` (`x = 14.1`, `0.68 m` from `13.42`), `settle()` immediately walks her `0.68 m` on frame 1 of `ambrose-down` with no key held (wider than a half-step).
- **How a player meets it:** Choose `lamp` or `ambrose` on `tide-steps`, then walk right across Ambrose when `ambrose-down` starts.
- **Certainty:** `certain`
- **Smallest fix:** Change `handling.js:95` to `if (B?.data.kind === 'lean' && B.placed || this.gripped)`, remove `this.walkTo(...)` from `world.js:47`, and tighten `beside()` (e.g., `< .45` to match `count` tape settle).

---

### 13. Help slips and count verdicts contradict `pressMode`, flash stale text after Emeric, and lock onto `HOW.mark` after two misses `[F, E]`
- **File / location:** `tree/play/src/how.js:21-26, 29`; `tree/play/src/main.js:127, 131, 138-139` (`howTo`, `numbers`)
- **What goes wrong:**
  1. `HOW['ambrose-down'].press` (`how.js:29`) is identical to `.hold` (`"Hold space for about five seconds, until this slip has filled."`), contradicting `TUNE.pressMode` ("press once to begin, once to end"), `main.js:89` (which toggles `Lean`), and `hints()` (`press [space]`).
  2. `HOW['laying-out-places']` and `HOW['place-hedda' | 'place-casimir' | 'place-noor' | 'place-emeric']` (`how.js:21-26`) are plain strings that always say `"hold space"`, contradicting `hints()` (`press [space]`) and `main.js:89` in `pressMode`.
  3. Count verdicts in `main.js:139` (`"That was too short. Keep holding."`, `"Now hold again, for ..."`, `"Too far. Let go."`, `"Let go."`) always use hold wording even in `pressMode`.
  4. When Emeric (4th dancer, `i = 3`) is placed, `Place.right()` increments `this.i` to `4`, making `B.want` `undefined` while `this.over = 'done'` lasts 1.8 s. In `main.js:127`, `id` falls back to `B.id` (`'laying-out-places'`) and `if (B.over && B.want) id = null;` fails because `B.want` is `undefined` — flashing `"Walk to the cross where a dancer stood, and hold space until they are there."` right after the bout is finished.
  5. After 2 wrong rounds (`B.offs > 1`) in `tram-hands`, `laying-out-tape`, or `laying-out`, `main.js:127` switches `id` to `'mark'` (`"Press M if you would rather skip the counting."`). Because `id` stays `'mark'`, line 131 (`if (id !== how)`) never sets `told.mark = 1`, permanently replacing the bout's instructions for the rest of the bout.
  6. In `tram-hands`, doing 6 before 5 (explicitly accepted by `Fingers`) triggers `numbers()` (`main.js:138`) to print `"Six. Good: the music counts it that way. 1 of 2."`, which is wording written for `5+6` vs `7+4` on `tide-steps`.
- **How a player meets it:** Turn on "press once to begin, once to end" in `Esc`, complete the 4th dancer on stage, miss twice in any counting bout, or do 6 before 5 on the tram.
- **Certainty:** `certain`
- **Smallest fix:** Fix `HOW['ambrose-down'].press` to press wording; give `place-*` `{ hold, press }` entries; adapt `main.js:139` strings when `TUNE.pressMode` is true; change `if (B.over && B.want) id = null;` to `if (B.over && B.data.kind === 'place') id = null;`; mark `told.mark = 1` once `how === 'mark' && howFor > 4`.

---

### 14. `tree/src/figure.js` still keeps `QUALITY` levels and silently downgrades on `gl.RENDERER` (Rule 2) `[B]`
- **File / location:** `tree/src/figure.js:343-344, 528-532, 787-789` (`QUALITY`, `setQuality`, `BASE`, `best`)
- **What goes wrong:** `tree/src/figure.js` (imported by `drawn.js` and `company.js`) still defines the 4-level `QUALITY` array (`low`, `standard`, `high`, `ultra`) and reads `gl.RENDERER` / `UNMASKED_RENDERER_WEBGL` to drop `BASE` from `ultra` (3) to `standard` (1: `guide: 3, prims: 44, steps: 56` instead of `9, 80, 96`) if the renderer matches `/swiftshader|llvmpipe|softpipe|software|basic render/i`. Rule 2 forbids lowering drawing quality automatically or picking a cheaper path except where WebGL2 is genuinely absent. (Standalone viewer `tree/src/page.js` also keeps `?quality=`, the `q` key, and an FPS counter, though `play/src/` does not import `page.js`.)
- **How a player meets it:** Run in any browser/VM/fallback reporting a software/basic WebGL2 renderer string; quality silently drops to `standard` even though WebGL2 works.
- **Certainty:** `certain`
- **Smallest fix:** In `tree/src/figure.js:531-532`, remove the `card` check and set `BASE = QUALITY.length - 1` (or remove `QUALITY`/`setQuality` and fix `GM = 9, MA = 80, RS = 96`).

---

### 15. `tint.js` & `among()`: `this.again` clobbered by `drawBerit`, per-frame `texImage2D` reallocation + un-mipmapped minification, small-size resize thrash, and `figD` multi-figure thrash `[C]`
- **File / location:** `tree/play/src/world.js:122-123, 140-145, 150, 160` (`render`, `among`, `drawAmb`, `drawBerit`); `tree/play/src/tint.js:25, 28, 34-36`; `tree/play/src/company.js:161-162` (`drawPerson`); `tree/src/figure.js:539, 775`
- **What goes wrong:**
  1. **`this.again` clobbered before `this.late`:** `drawAmb` schedules `this.late` at `z = .73` (when Ambrose reaches over the bench during his demo) and `this.late` calls `this.over()` using `this.again`. Because `this.again` is a single field on `World`, if Berit stands at `b.z < .73` (possible in `?art=gen`, where `genShop.z` is `[.6, 1.2]`; default `boxShop.z` is `[.78, .9]`), `drawBerit` runs before `this.late` and overwrites `this.again` with Berit's canvas (and in `byHand` 2D mode overwrites the shared `this.amongC`), so `this.late` clips Berit's pixels onto Ambrose's arm. Also, if `sprite()` ever returns `true` in `drawBerit`, `this.again` isn't cleared before `heldThing(..., 1)`.
  2. **Per-frame `texImage2D` reallocation & no mipmaps on >2× downscale:** `tint.js:36` calls `gl.texImage2D` every frame (60–120 Hz on MacBook ProMotion) even when `fig.c` hasn't resized or redrawn (still figures only redraw every 2 s in `figure.js`). `uFig` uses `gl.LINEAR` without mipmaps, while `drawn.js:18` renders `fig.c` at `TUNE.zoom * Math.max(1.6, d)` — `1.45×` on Retina, **`2.32×` on a 1× external monitor**, where un-mipmapped `LINEAR` drops texels and shimmers on thin `nib = 0.66` ink lines compared to the 2D canvas path. Minor: `tint.js:25` never calls `gl.deleteShader` after `linkProgram`.
  3. **Infinite per-frame drawing-buffer resize thrash at small scales:** `tint.js:34` resizes whenever `c.width * c.height > W * H * 4` to multiples of 256. Whenever `S * k <= 43.4` (e.g., `patten-row` at `700×500` on a 1× display: `W = 122, H = 118`), the new `256×256` buffer (`65536`) still exceeds `4 * W * H` (`57584`), reallocating the WebGL drawing buffer every single frame forever. Also `W <= 0 || H <= 0` sets canvas dimensions to `0`.
  4. **Multiple figures sharing `figD`:** Currently Chapter 1 never puts two people in `this.people` at once (Pell is in `training-room`/`weighhouse-stage`, Child in `tram-nine`; the 6 missing stage dancers are rendered by `Chalk`, not `figD`). If two figures ever share `figD`, `company.js:161` swaps `D.id` between them each frame and `src/figure.js:775` drops every figure id not in `figures: [f]`, destroying and reallocating all FBOs/PBOs/cloth state twice per frame with synchronous `gl.readPixels` stalls (and `D.R.resize()` rebuilds all targets twice per frame if their perspective depths `z` differ).
- **How a player meets it:** Extra GPU upload churn on ProMotion MacBooks; shimmering ink lines and narrow-window buffer thrash on 1× external monitors; arm corruption in `?art=gen` when standing at `z < .73` during Ambrose's demo; severe slowdown if future scenes add a second character to `this.people`.
- **Certainty:** `certain`
- **Smallest fix:** Capture `const put = this.again;` in `drawAmb` and pass it into `over()`; in `tint.js:34`, guard `W > 0 && H > 0` and only shrink when `c.width > Math.max(256, Math.ceil(W / 256) * 256) || c.height > Math.max(256, Math.ceil(H / 256) * 256)`; use `texSubImage2D` when `fig.width/height` matches cached size (and generate mipmaps with `LINEAR_MIPMAP_LINEAR` when `fig.height > box[3] * 1.8`); if multiple people ever coexist in `this.people`, give each their own `Drawn` (or batch them in one `R.render` call).

---

### 16. `Place.right()` skips restoring the next pair of shoes if player reaches the next cross in < 2.1 s; `save()` drops `Pell` and `sit` context `[E, G]`
- **File / location:** `tree/play/src/company.js:80` (`Place.right`: `w.after_(2.1, () => { if (w.bout === this && !this.held && !this.over) w.cut(() => { w.pairInHands = 1; }, .3); });`); `tree/play/src/main.js:80, 155` (`save`, `start`)
- **What goes wrong:**
  1. After placing a dancer in `laying-out-places`, `w.pairInHands` is cleared to `0` and restored 2.1 s later only if `!this.held`. Walking from Hedda (`x = 5.16`) to Noor (`x = 5.85`) or Casimir (`x = 7.39`) takes ~0.6–1.5 s; if the player starts holding Space before 2.1 s pass, `this.held` is `true`, the callback does nothing, and Berit kneels and places the next pair empty-handed.
  2. `save()` does not save Pell's lying/standing/gone state in `training-room` (reloading at the first choice stands Pell up instead of lying on the lino, shifting `bodySpot('pell')`), and restores `s.sit` onto both Berit and Ambrose (`w.b.want.sit = w.amb.want.sit = 1`), so reloading after sitting on the shop floor makes Ambrose sit behind the bench.
- **How a player meets it:** Walk straight to the next cross on `weighhouse-stage` without pausing 2.1 s, or reload during `training-room` / `tull-shop`.
- **Certainty:** `certain`
- **Smallest fix:** In `Place.down()`, set `w.pairInHands = 1;` before starting the kneel; in `save()`/`start()`, only set `w.amb.want.sit = 1` on `tide-steps` and save Pell's pose (`lying`/`gone`/`x`) in `training-room`.

---

### 17. Pause (`Esc`), travel-card footer glitch, closing-card accidental Space restart, and minor Chrome/Safari polish `[E, G]`
- **File / location:** `tree/play/src/main.js:53, 66, 76, 78, 97, 101, 105, 115`; `tree/play/src/bout.js:61-62`; `tree/play/src/company.js:82`; `tree/play/src/world.js:168`; `tree/score/score.js:601, 769`
- **What goes wrong:**
  1. **Pause doesn't cancel `press` or `setTimeout`s (`certain`):** `pause()` clears `w.keys = {}` but leaves `press` set, and `keyup` (`main.js:101`) doesn't check `!$('pause').hidden`, so releasing Space while paused runs `up()` behind the menu. Raw `setTimeout`s in `bout.js:61-62`, `company.js:82`, and `main.js:76` keep ticking and finish bouts / open `#close` while paused.
  2. **Travel card flashes `"Go out of the shop."` (`certain`):** When leaving `tull-shop` for `tide-steps`, `travel()` sets `gate = { pass: 1 }` and `l.held = true` for 2 s, which makes `atDoor()` (`main.js:66`) return `true`, flashing `"Go out of the shop. [space]"` during the travel card; clicking it or pressing `1` triggers `early('shop-door')` mid-travel.
  3. **Accidental restart on closing card (`certain`):** `closing()` (`main.js:78`) focuses `"Begin again"`; because `main.js:97` passes Space through to focused buttons when `!waiting() && !w.bout`, a player who taps Space out of habit as the closing card appears wipes their save and reloads immediately.
  4. **Shifted click/speech coordinates (`certain`):** `hit(p)` (`main.js:105`) compares canvas click pixels against unzoomed `w.view()` instead of `w.toScreen()`, misaligning click targets on the zoomed tram; `placeStrip()` (`main.js:53`) and `lettering()` (`world.js:168`) use `w.view()` instead of `w.at(b.z)` in `box` perspective rooms, slightly offsetting Ambrose's speech strip at `z = 0.3`.
  5. **Web Audio `glide()` and short band notes (`likely`):** `score.js:601` calls `param.cancelScheduledValues(t)` without `cancelAndHoldAtTime(t)` before `setTargetAtTime`, which can produce subtle gain-step clicks when interrupting an active fade in Chrome/Safari; `playBand()` (`score.js:769`) schedules fade-out at `n.t + n.dur - .06`, which precedes `n.t` if `n.dur < .06`.
- **How a player meets it:** Press `Esc` mid-hold or right as a bout finishes; walk out of Tull's shop; tap Space when the chapter ends; click Berit's body parts on the tram.
- **Certainty:** `certain` (items 1–4); `likely` (item 5)
- **Smallest fix:** Clear/release `press` in `pause()` and return early in `keyup` when `!$('pause').hidden`; replace bout/end `setTimeout`s with `w.after_()`; add `&& !w.hold` to `atDoor()`; remove auto-focus on `"Begin again"` (or delay/require click/Enter); project `hit()` through `w.toScreen()`; use `param.cancelAndHoldAtTime?.(t) ?? param.cancelScheduledValues(t)` in `glide()`.

---

## Complete Audits & Clean-Part Checks (A–G)

### A. Rule 1 Audit (Every movement, turn, action, timer, click, and number-key path)

| Location | Mechanism | Trigger | Rule 1 verdict |
|---|---|---|---|
| `world.js:47` (`startBout`) | `this.walkTo(a.x + .92, a.z, ...)` | Starting `ambrose-down` (`lean`) | **Violation** (masked by `w.path = null` in `main.js:59`, but still runs `walkTo` side effects — **Finding 12**) |
| `main.js:73` (`feet` `go()`), `main.js:100` (`keydown` `0–9`), `main.js:109` (`pointerdown`) | `w.touch(c.at)` with `going = c` / `choose(c)` | Clicking `← →` buttons (`0.55–0.70 m` or unattended tram parts), pressing number keys on placed/hold choices, or clicking `# do: hold` spots when `near` but not `nearest` | **Violation** (number key acts on placed/hold choices; single click walks up to 0.70 m and skips `# do: hold` — **Finding 5**) |
| `company.js:73-74` (`Place.down` / `Place.up`) | `w.walkTo(this.x, this.z)` not cleared on `up()` | Releasing Space before she reaches the cross | **Violation** of 1(d) (continues walking after Space is released — **Finding 6**) |
| `main.js:153` (`start`, `?test=count`) | `w.walkTo(w.set.bout.x, w.set.bout.z)` | Starting `?test=count` | **Violation** (test-only harness, 0.60 m auto-walk onto tape) |
| `world.js:78` (`boutMove` `if (this.path)`) | Follows `this.path` when `!B.started` | Only reachable via `?test=count` in current code | Dead in normal play; remove alongside `main.js:153` |
| `main.js:92` (`settle`) | `w.walkTo(w.amb.x + .92, w.amb.z, ...)` | Releasing arrows within `beside()` (`0.70 m`) of `a.x + 0.92` during `lean` | **Allowed by 1(a)**, though `0.70 m` is generous and fires immediately on bout start from `top-step` (**Finding 12**) |
| `world.js:78` (`boutMove`) | `b.x += (B.x0 - b.x) * ...` when `d < .45` and `!kx` | Releasing arrows within `0.45 m` of tape during `count` | **Allowed by 1(a)** |
| `world.js:36` (`touch`), `main.js:56` (`look`), `main.js:91, 93` (`up` → `takeUp`), `handling.js:69` (`pickUp`) | `walkTo` within `TUNE.near` (`0.55 m`, `0.65 m` for `pickUp`) | Explicit Space / `L` / near canvas click | **Allowed by 1(a)** (final half-step to a thing she was told to touch/pick up) |
| `main.js:101` (`keyup`) | `w.walkTo(w.b.x, z ± (b-a)/2)` | Quick tap (`< 240 ms`) of Up/Down/W/S | **Allowed by 1(b)** |
| `world.js:28` (`go`), `main.js:28-36` (`before`/`travel`), `company.js:100-105, 119, 131, 148`, `handling.js:77-86` | `b.place()` / `cut()` | Scene transitions and non-shown posture cuts (`lie`, `getUp`, `seat`, `standOnTram`, `sitBoth`, `soften`, `jorisSet`, `wrists`, `giveEighth`, `setEighth`) | **Allowed by 1(c)** (picture cuts / scene placement; `before()` leaving `tull-shop` → `patten-row` no longer calls `walkTo`) |
| `company.js:73, 80` (`Place.down`, `Place.right` `after_(.9)`) | `w.walkTo(this.x, this.z)` while Space held; `after_(.9)` steps `b.x - .62` off cross if no direction held | Holding Space at a cross / after dancer is placed | **Allowed by 1(d)** (once `Place.up` cancels `w.path` — **Finding 6**) |
| `company.js:130-145` (`startFinale`, `danceStage`) | `F.wantB` moves Berit in `restore` finale | Watching finale performance (`watching() === true`, `M` skips) | Choreographed cut-scene performance (not player-control walking); clean |
| `main.js:142` (`step`: `auto`, `# away`) | Auto-advances `# auto` / final lines; chooses `# away` when walked `> 1.3 m` away | Timer for text lines; player walking away | Text advance / player-walked trigger; clean (except `# away` also having key `2` — **Finding 10**) |
| `main.js:110` (`pointerdown` near Berit) | Sets `w.keys.down = true; w.byMouse = 1` (below `w.F`), or `press = { t }` (above `w.F` while carrying) | Holding/clicking mouse directly on Berit | Player mouse gesture (never walks her); clean |
| `world.js:72, 86` (`update`, `idle`) | Turns `b.face` toward nearest spot/audience after `0.5 s` still; starts finger-marking solo after `12 s` idle (`b.step.l = 1` at 625 pulses) | Idle animation only | Cosmetic idle turning/marking (no translation); note if strictly unwanted under "turn without key" |
| `bout.js:61-62`, `company.js:63, 80, 82, 148-149`, `handling.js:59, 69, 82, 87`, `main.js:76, 151, 153` | `after_()` / `setTimeout()` | Animation beats, bout end delays, font timeout | No unprompted walking (except `Place.right` 1(d) step-off); raw `setTimeout`s ignore pause (**Finding 17**) |

*Checked and clean:* `Tab` auto-walk, click-on-floor walking, far-choice number-key walking, far-choice `.foot` walking, `before()` auto-walk out of `tull-shop`, and `down()` auto-walk to tape when off-tape have all been cleanly removed from `main.js`.

---

### B. Rule 2 Audit (Frame-rate checks and quality switches)
- **Found:** `tree/src/figure.js` `QUALITY` / `setQuality` / `BASE` software-renderer downgrade (**Finding 14**).
- **Checked and clean:** `watch()`, `pace`, and `effort` are completely gone from `tree/play/src/main.js` and `tree/play/src/drawn.js`. `play/src/main.js:25` only switches to `plainFigure` when explicitly requested via `?figure=plain` or when `createRenderer()` throws (no WebGL2). `fitGuide(h)` in `tree/src/figure.js:527` scales only to canvas pixel height, not frame times. (`tree/HANDOFF.md` and `tree/play/HANDOFF.md` still mention old `?quality=` / `?figure=drawn` notes in docs only.)

---

### C. `tint.js`, `among()`, and `lightFor()` Audit
- **Found:** 8 WebGL2 contexts + missing `webglcontextlost` handling + `Drawn` silent invisibility on context loss (**Finding 8**); `this.again` clobbered by `drawBerit` before `this.late`, per-frame `texImage2D` reallocation + un-mipmapped minification >2× on 1× displays, `c.width * c.height > W * H * 4` infinite resize thrash at `S * k <= 43.4`, and `figD` multi-figure FBO/PBO thrash (**Finding 15**).
- **Checked and clean (nothing found):**
  - **Blend arithmetic & premultiplied alpha (`tint.js:16-18` vs `world.js:142-144`):** Verified algebraically and numerically across `[0..255]` alpha/color grids that premultiplied `lighten` (`s + c - min(s * a, c * sa)`) and premultiplied `multiply` (`s * (1 - a) + c * (1 - sa) + s * c`) with `source-in` masking and 8-bit `q()` quantization match the W3C / 2D canvas three-pass pipeline to `< 4e-16` floating-point error, with zero `c > a` premultiplied-alpha invariant violations.
  - **`UNPACK_PREMULTIPLY_ALPHA_WEBGL = true` (`tint.js:27`):** Correct for both `fig.c` (WebGL2 `premultipliedAlpha: true`, passed through premultiplied per WebGL2 spec) and `o.wash` (`HTMLImageElement`, premultiplied on upload).
  - **Wash placement, `uBox`, `uTop`, sizes/rounding, and `gl.clear`:** `gl_FragCoord` top-down conversion `vec2(gl_FragCoord.x, uTop - gl_FragCoord.y)` with `gl.viewport(0, c.height - H, W, H)` maps pixel centers `(0.5, 0.5)` identically to the 2D fallback's `W = Math.ceil(w * k)`, `H = Math.ceil(h * k)`, `uBox = [(x - X)*k, (y - Y)*k, pw*k, ph*k]`, `washAt = [W / 2, H * .86, S * k / 260]`, and `gl.REPEAT`; whole-buffer `gl.clear(gl.COLOR_BUFFER_BIT)` prevents edge bleed when blitting `(0, 0, W, H)` at fractional screen coordinates.

---

### D. `bandRoom()` Audit (`tree/score/score.js:758-762`)
- **Found:** Missing `r = sr / out` convolution gain scaling with `room.normalize = false`, 1-channel `IndexSizeError` crash silencing the band, `i >= take.buffer.length` `NaN` poisoning, minor 21 µs end truncation / un-filtered downsampling, and `loadInto()` 4 ms attack clipping on Safari for `at < 0.004` takes (**Finding 7**).
- **Checked and clean (nothing found):**
  - For all valid `n >= 1` across standard sample-rate pairs (`22050`–`192000 Hz`), `j = Math.floor(i + k * r)` never exceeds `end` (the ~1e-14 float64 overshoot cases on `48000 → 44100` still yield `j === end` and `z === a`, producing no `NaN`).
  - Both stereo channels `[0, 1]` are resampled identically with the same offset `i`, matching `make-band.py` which derives `at` from channel 0 (where the 14 ms left early reflection precedes the 17 ms right early reflection).

---

### E–G. Clean-Part Checks
- **Story / scene wiring:** Every `# scene:`, `# music:`, `# act:`, `# move:`, `# learn:`, `# dance:`, and `# at:` tag in `tree/story/chapter1.ink` was cross-checked against `rooms.js`, `sets.js`, `shop-gen.js`, `bout.js`, `company.js`, `main.js`, and `score.js`. Aside from the missing `coat` spot (**Finding 10**), all other 31 `# at:` spots, all 7 `# scene:` ids, all 6 `# music:` cues, all 7 `# act:` tags, and all 5 `# learn:` bouts resolve cleanly and sit inside their rooms' `bounds`.
- **Walk cycles (`body.js`):** `LOOP` (`start: 1260, n: 36, blend: 6`) ends at frame 1296 before the cut at 1302 and reads back to 1254 (`>= 0`); `SLOW` (`start: 103, n: 35, blend: 6`) reads `97..138` (`>= 0`).
- **Offline / `file://` resilience:** `localStorage` is wrapped in `try/catch` (`main.js:16`), `bytesOf` decodes `data:` URLs without `fetch` (`score.js:1380`), and `startTimer()` falls back from blob `Worker` to `setInterval` on both sync throw and async `w.onerror` (`score.js:1369-1374`).

---

## What I Did Not Check

1. **`tree/play/src/index.html` and built `tree/play/dist/`:** Neither file exists in the `tree/` review snapshot, so HTML element IDs (`#desk`, `#stage`, `#book`, `#how`, `#words`, `#counts`, `#verdict`, `#said`, `#card`, `#pause`, `#live`), script load order, CSP/meta tags, and `play/build.mjs` output were not verified against `main.js`.
2. **Binary art & font assets (`tree/play/art/gen/`, `tree/play/art/cut/`, `tree/play/fonts/*.woff2`):** The image and font binaries are absent from the `tree/` snapshot (empty `gen/` and `cut/` directories), so actual `box-wash.webp` dimensions/alpha, sprite alignments, and woff2 loading were not inspected.
3. **Live runtime testing in Chrome and Safari on macOS (including `walk-test.mjs`):** Review was performed strictly by static code reading and Python mathematical verification; actual WebGL2 driver quirks, Safari `decodeAudioData` LAME delay behavior, audio balance by ear, and live frame pacing were not run in a browser.
4. **Raw motion capture data (`tree/motion/*.json`):** Joint counts, frame counts, and visual smoothness of `LOOP` / `SLOW` seams were not inspected in the JSON binaries.
5. **Unrelated / non-Chapter-1 files:** `tree/shell/`, `tree/score/pieces.js`, `tree/score/samples/company.js`, `tree/score/samples/band-company.js`, `tree/story/marking.ink`, and `tree/story/check/`.
