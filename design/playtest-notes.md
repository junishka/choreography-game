# Chapter One Playtest Notes

Task 1 of `HANDOFF.md`, 29 December 2026. The playing, the notes and the fixes are by Gemini through the Antigravity command line. The local Claude session checked them before the commit: it read every changed line, rebuilt `play/dist` and got the same files, ran `story/check/rules.cjs` and `walks.mjs`, replayed the whole chapter and the three endings on the same graphics chip with no page errors, and reloaded the old and the new build in the training room to see the crash before and the clean resume after. It did not repeat the touch run, the speed table or the eight-checkpoint reload run.

## Read this first: main moved while this was played

The playing below was done on main at `c25a6d4`. While it ran, main took in the hold-to-walk rule, top quality only, the room's light done on the graphics card, the faster figure and a round of fixes (`cdb7490`). The fixes were then carried onto that main by hand and the game was checked again there. What that changes in these notes:

- **Speed is no longer a fault.** Fault 2 and the table under "Speed on the Real Graphics Chip" describe the old build. The same script on the merged build, same window, same chip, real Chrome: 8.3 ms a frame at the median in every place, standing and walking, which is the screen's own 120 a second; the slowest frame in any place was 16.7 ms. The tram went from 41 ms to 8.3. Not measured again: walking along the tram's aisle and the final dance with the company, because the script did not reach them on the new build. The `READ-usage` warnings were not counted again.
- **Touch is worse than fault 3 says.** The touch run was on the old build, where a tap on the floor walked her. On main a click or a tap sends her nowhere and the page has no direction keys of its own, so a player with only a touch screen cannot walk. Not run again.
- **There is no quality fallback any more.** Where the notes speak of `watch()`, a 55 ms limit or falling back to the plain figure, that code is gone from main.
- **Three fixes were already on main in another form, and main's were kept:** the throw on reloading a room that is only a picture, standing at the tram door after a reload, and the band's room at 48000 Hz.
- **Checked again on the merged build:** `play/dist` rebuilt; `rules.cjs` 0 problems; `walks.mjs` 1500 of 1500; `play/check/walk-test.mjs` from `?from=training` to the closing card in 381 s with no page errors; the same test with `RELOAD_AT=tram-door` (she stands where she stood and walks 3.3 m); a reload at the first choice in the training room (Pell lying, the page's seven lines, the aim and the choices all as before the reload, no errors; on the old build the same reload threw, emptied the page and stood Pell up).
- **Also played again on the merged build, in the real Chrome on the chip, painted figure:** the tram from its start to Patten Row (her fingers walk on her thigh to the right of the pole, the child's hand is on her knee); `?from=decision` with Leave chosen and with Remake chosen, each to the closing card with no page errors, the leave dance running its eighteen counts in silence; the hand at the curtain's edge in the wing.
- **Not checked again on the merged build:** the other seven reload places, the close-up crops at two pixels to one, and the touch run. They were checked on the old build only, as written below.

Playtest of chapter one (`play/dist/index.html`, drawn figure, top quality) on macOS with Google Chrome running on the hardware GPU.

- **WebGL renderer**: `ANGLE (Apple, ANGLE Metal Renderer: Apple M2 Max, Unspecified Version)` (`vendor: Google Inc. (Apple)`)
- **Display & quality**: Apple M2 Max, 120 Hz screen, `quality: 3` (`ultra`), `plainFigure: false` throughout every run (never fell back to the plain figure).
- **Network**: 0 HTTP requests, 0 failed requests (`file://` self-contained build).
- **Pictures**: the ones named below are in `design/playtest-pictures/`, as smaller JPEG copies. File names below are relative to that folder. The full set of pictures, the logs and the scripts that made them were kept outside the repository and may no longer exist.

---

## Unfixed Faults (ordered by impact on a first player)

### 1. (Fixed on 29 December, commit `27c22df`: Pell holds it out, Berit takes it and carries it to the door.) Index card is never seen
- **Where**: `training-room` — plain address (`play/dist/index.html`) or `?from=training`
- **What was done**: Played through `training-room` until Pell says `"She holds out a card."`, selected `"Take the card."` (`at: index-card`), and stepped through the following line tagged `# hold: index-card`.
- **What happened**: Pell's hands stay empty when offering the card, Berit's hands stay empty after taking it, and `# hold: index-card` is ignored by `play/src/main.js`. Although `box/index-card` (and `box/handbag`) exist in `play/art/art.json`, nothing renders the card during play unless the player already knows the undocumented `C` key overlay.
- **What should have happened**: Either show the index card when Pell offers it and when Berit takes/holds it (and surface `C` if players are meant to inspect it later), or adjust the staging/tags so the prose does not describe a visible held card that never appears.
- **How bad**: High — direct contradiction between prose (`"She holds out a card."`) and picture in the opening scene.
- **Pictures**: `closeups/07-index-card-offered-crop.jpg`, `closeups/08-index-card-held-crop.jpg`, `full/008-choice-training-room-index-card.jpg`, `full/009-line-index-card.jpg`.

### 2. (Old build only; see "Read this first") Slow frame times on `tram-nine` and 1,248 WebGL `READ-usage` buffer warnings
- **Where**: `tram-nine` (worst) and every scene with drawn figures — plain address or `?from=tram`
- **What was done**: Measured frame times at `quality: 3` (`guideRows: 880`, drawn figure, `1440×860`, `dpr: 1`) on Apple M2 Max and captured all browser console messages across the full chapter playthrough.
- **What happened**: On `tram-nine`, median frame time is **41.4–41.7 ms** (~24 fps), with the slowest tenth averaging **49.2–52.0 ms** and spikes up to **58.7 ms**. That sits just under `watch()`'s 55 ms quality-downgrade threshold even on an M2 Max, meaning slower Macs will likely drop quality or fall back to the plain figure during the tram scene. Across the full playthrough, Chrome also logged **1,248** warnings (`performance warning: READ-usage buffer was written, then fenced, but written again before being read back. This discarded the shadow copy that was created to accelerate readback.`) before hitting `WebGL: too many errors, no more errors will be reported to the console for this context.` on four WebGL contexts (`figB`, `figA`, `figD`, `Chalk`).
- **What should have happened**: Frame times on an M2 Max should stay well below 33 ms (ideally ~8–16 ms), and figure PBO readbacks should not overwrite fenced readback buffers or flood the console until Chrome disables WebGL error reporting.
- **How bad**: High — hurts smoothness during the first counting bout and threatens drawn-figure fallback on typical laptops.
- **Logs & pictures**: `bench_speed.log`, `full_run.log`, `full/014-bout-start-tram-hands.jpg`.

### 3. Touch-screen gaps: missing controls, keyboard-only wording, broken double-tap run, and seated choices skipping pose preview
- **Where**: All scenes — plain address, `?from=tram`, `?from=shop`, `?from=decision` (tested with `hasTouch: true, isMobile: true`)
- **What was done**: Played tablet landscape (`1024×768`) and phone portrait (`390×844`) stretches using touch taps and touch-holds (no keyboard).
- **What happened**: Core play works on touch (details in the Touch section below), including the page-tap audio unlock fixed in this pass. Four gaps remain:
  1. **No touch controls** for Pause (`Esc`), Pell's address card (`C`), or hiding counts (`N`).
  2. **Keyboard-only instructions**: slips from `play/src/how.js` (`"Press space, or click the page, to go on."`, `"Hold down the left or right arrow key to walk."`, `"Hold space while your fingers walk..."`) and `.key` badges (`space`, `1`, `hold space`) assume a keyboard even on touch devices.
  3. **Double-tap to run does not work**: `play/src/world.js` checks `e.detail === 2`, which stays `0` on Chrome touch `PointerEvent`s.
  4. **Seated `# do: hold` choices skip their pose preview**: single-tapping `"Ask your breath."` (or knee/spine/hands) in `.foot` on `tram-nine` triggers `choose(c)` immediately instead of moving Berit's hand to that body part first and requiring a hold.
- **What should have happened**: Touch devices should have touch buttons for Pause/Card/Counts, touch-appropriate copy (or hidden `.key` badges on coarse pointers), timestamp-based double-tap detection for running, and a hold or two-step preview on seated body-part choices.
- **How bad**: High for tablet/phone players; no impact on desktop keyboard/mouse players.
- **Pictures & logs**: `touch/01-tablet-training-start.jpg` through `touch/08-phone-tram.jpg`, `touch.log`.

### 4. (Fixed since on main: the strips wrap.) Long body-voice strips on the canvas do not wrap, overlapping faces and clipping at the edge
- **Where**: `training-room`, `tide-steps` — plain address or `?from=steps`
- **What was done**: Played `training-room` (1024×768) and `tide-steps` (1440×860) where body voices render on-canvas via `w.say()`.
- **What happened**: `w.say()` draws a single unwrapped line. On `tide-steps`, `BREATH: and five and five and five, and it wasn't ten minutes, was it` spans across both figures to the canvas edge; in `training-room` at 1024 px width, `KNEE: It's Pell. Leave her there.` sits over Berit's head.
- **What should have happened**: Body-voice canvas strips should wrap like `#said` speech bubbles and clamp cleanly above heads without crossing the canvas border.
- **How bad**: Medium — noticeably untidy whenever a body voice speaks a longer line or on narrower viewports.
- **Pictures**: `full/077-choice-tide-steps-I_don_t_know_what_.jpg`, `touch/02-tablet-walked-by-tap.jpg`.

### 5. (Fixed since on main: the top line fades.) Scrolled page text clips halfway under the `.aim` divider
- **Where**: All scenes once `.page` overflows — plain address
- **What was done**: Read through `training-room`, `tide-steps`, `tull-shop`, and `weighhouse-stage` as prose accumulated in `.page`.
- **What happened**: The top visible line in the scrolling `.page` container is cut in half horizontally against the bottom rule of `.aim` (visible in `training-room`, `tide-steps`, `tull-shop`, and `weighhouse-stage`).
- **What should have happened**: Add a soft top fade mask or adjust scroll padding/overflow inside `.page` so half-sliced ascenders do not sit directly against the `.aim` rule.
- **How bad**: Medium — visible for most of chapter one, though it never hides current text.
- **Pictures**: `full/003-choice-training-room-pell.jpg`, `full/006-choice-training-room-Why_me_.jpg`, `full/059-line-kneeler-down.jpg`, `full/082-choice-tull-shop-boathook.jpg`, `verify/07-fix-wing-curtain-full.jpg`.

### 6. Tide steps backdrop has no visible gap in the painted patten row
- **Where**: `tide-steps` — plain address or `?from=steps`
- **What was done**: Followed Ambrose to the top step on `"There is a gap in the row for Joris's pair."` and watched `joris-set`.
- **What happened**: The painted pattens on the backdrop sit in an unbroken row on the left, so Ambrose sets Joris's pair on open stone to the right of the row instead of inside a gap. (Already tracked in `HANDOFF.md` under redrawing `tide-steps` without baked-in pattens.)
- **What should have happened**: Either remove the baked-in pattens from the backdrop and draw the row dynamically with a gap, or place the gap where `joris-set` lands.
- **How bad**: Medium — visible mismatch between text and stage picture during an emotional beat.
- **Pictures**: `full/054-line-pole-out.jpg`, `full/074-line-joris-set.jpg`.

### 7. Drawn-figure cloth and arm artifacts (tram coat hem stretch, hand clipping coat, `remake` left-arm twist)
- **Where**: `tram-nine` (`?from=tram`), `training-room` (`?from=training`), `weighhouse-stage` (`?from=stage&as=remake`)
- **What was done**: Inspected full-run, Retina close-up, and stage-ending frames with the drawn figure.
- **What happened**:
  - **Tram coat hem**: While seated on `tram-nine`, Berit's plum coat hem stretches horizontally past her knees toward the child (`closeups/02-tram-fingers-step3-crop.jpg`, `verify/06-fix-tram-child-copy-crop.jpg`, `full/012-scene-tram-nine.jpg`–`018`).
  - **Hand through coat**: In standing profile, a hand occasionally clips through the side of a coat (Pell in `full/000-start-training-room.jpg` and `closeups/07-index-card-offered-crop.jpg`; Berit standing up on the tram in `full/022-held-cut-tram-nine.jpg`).
  - **`remake` catch arm twist**: During `laying-out-remade` (`?from=stage&as=remake`), Ambrose's left arm twists behind his back as he catches/hands off a pair (`endings/remake/05-finale-c3.jpg`).
- **What should have happened**: Coat skirts should hang down over seated knees without projecting across the aisle; coat silhouettes should not be pierced by resting hands; Ambrose's left-arm IK pole in `remake` should keep his elbow forward.
- **How bad**: Medium–Low — noticeable in close-ups and the `remake` ending, does not block understanding.
- **Pictures**: `closeups/02-tram-fingers-step3-crop.jpg`, `verify/06-fix-tram-child-copy-crop.jpg`, `closeups/07-index-card-offered-crop.jpg`, `full/022-held-cut-tram-nine.jpg`, `endings/remake/05-finale-c3.jpg`.

### 8. (Cause found on 29 December, not mended; see the end of this entry.) Chalk figures crowd tightly behind Ambrose in the `restore` finale
- **Where**: `weighhouse-stage` — plain address or `?from=stage&as=restore`
- **What was done**: Watched the `laying-out-restored` finale across counts 0–24.
- **What happened**: Several chalk figures cluster directly behind Ambrose while he kneels, overlapping into a dense tangle of outlines rather than reading as separate company members.
- **What should have happened**: Slightly wider horizontal or depth spacing between the chalk figures during the kneeling counts so each dancer reads clearly.
- **How bad**: Low–Medium — muddies the finale staging slightly on the `restore` route.
- **Pictures**: `full/109-finale-laying-out-restored-c12.jpg`, `full/111-finale-laying-out-restored-c18.jpg`, `full/113-finale-laying-out-restored-c24.jpg`.
- **Cause, and a mend that was refused**: in `danceStage()` in `play/src/company.js` the six who are gone come on one after another from the left, each 1.5 counts after the one on her left (`k = c - 8 - i * 1.5`), and walk 0.3 m a count. So each walks 0.45 m nearer to her left-hand neighbour than she will stand, which puts Noor and Piet on the same spot and Hedda, Noor and Piet over Ambrose. Gemini turned the order round (the right-hand one first), which spreads them well in pictures at counts 10 to 24. It was not taken: it brings Casimir on first, and the story has him leave everything till the last count; and it walks Noor and Piet 0.9 m apart, when the story has them always within reach of each other. A mend has to keep the order from the left. The entry times belong to whoever has the final dance.

### 9. Opening six lines of `training-room` have no aim line
- **Where**: `training-room` — plain address (`play/dist/index.html`)
- **What was done**: Started chapter one from the plain address and stepped through lines 1–6 before Pell is named.
- **What happened**: The `.aim` header stays hidden until line 7 (`"It's right, too. Pell was the stage manager..."`), when `# aim: Choose a way to get Pell up off the floor.` appears.
- **What should have happened**: Confirm whether an empty `.aim` during the opening reveal is intended; if not, set an opening `# aim:` on line 1.
- **How bad**: Low — the top slip (`"Press space, or click the page, to go on."`) still tells the player what to do.
- **Pictures**: `full/000-start-training-room.jpg`, `full/002-line-pell.jpg`.

### 10. Mid-walk position in `weighhouse-lobby` is not saved until the next choice
- **Where**: `weighhouse-lobby` — plain address (saving disabled under `?from=`)
- **What was done**: Entered `weighhouse-lobby`, walked partway across the lobby (`x = 1.13 -> 3.84`), and reloaded the page.
- **What happened**: Scene, aim line, choice, and page text all restored cleanly, but Berit returned to the street door (`x = 1.13`) because `save()` only runs inside `offer()`.
- **What should have happened**: If exact mid-walk position should survive reloads, also save on `pagehide` / `visibilitychange`.
- **How bad**: Low — only resets a few seconds of walking across a short lobby.
- **Pictures & logs**: `save_resume_fixed/05-lobby-pass-door-before.jpg`, `save_resume_fixed/05-lobby-pass-door-after.jpg`, `save_resume_fixed.log`.

### 11. Berit is still drawn in ordinary shoes during the walk home in borrowed pattens
- **Where**: `patten-row` (after the shop decision) — plain address
- **What was done**: Completed the shop decision (`restore`) and read `"Ambrose lends you a pair of pattens, size thirty-eight. You walk home in them through the flood, with dry feet."`
- **What happened**: Berit is still drawn in her ordinary dark shoes while walking through the water.
- **What should have happened**: Minor prose-vs-picture mismatch; likely acceptable under "whatever cannot be shown well is not shown", unless worn pattens are added later.
- **How bad**: Low — brief transitional scene.
- **Pictures**: `full/086-scene-patten-row.jpg`, `full/087-line-none.jpg`.

---

## Weak Spots Checked Close Up (Retina 2× crops, drawn figure)

1. **Two walking fingers on the tram**: Initially walked behind `tram-pole-1` by step 3 (`closeups/02-tram-fingers-step3-crop.jpg`), and the child's hand stayed tucked into her waist (`closeups/04-tram-child-copy-crop.jpg`). **Fixed** in `play/src/company.js` (`fingers_`): Berit's fingers now step cleanly across her visible thigh right of the pole with clearer alternating finger lift, and the child's hand reaches visibly onto her knee (`verify/03-fix-tram-fingers-step1-crop.jpg` through `06-fix-tram-child-copy-crop.png`).
2. **Hand on the chest**: Checked at 2× (`closeups/05-tram-part-chest-crop.jpg`, plus `knee`, `back`, `hands`). Flat left palm rests squarely on the upper sternum (`lHand.y = 0.869`, `chest.y = 0.925`, well below chin at `1.146`). Looks right; no change needed.
3. **Hand on the curtain at the stage wing**: Initially floated ~20 cm left of the second curtain's vertical edge (`lhPx = 370.3` vs curtain edge at `x ≈ 402 px`; `closeups/06-stage-wing-curtain-crop.jpg`). **Fixed** in `play/src/company.js` (`companyStep`): left hand now reaches and curls directly onto the curtain edge (`lhPx = 399.6`; `verify/07-fix-wing-curtain-crop.jpg`).
4. **Index card**: Confirmed **never seen** (`closeups/07-index-card-offered-crop.jpg`, `08-index-card-held-crop.png`); logged as Fault #1 above.
5. **Lobby aim line in the full run**: Confirmed working in the full playthrough (`now: Go through the lobby to the stage door, behind the red curtain.`, `full/089-scene-weighhouse-lobby.jpg`, `090-choice-weighhouse-lobby-pass-door.png`). Arriving on `weighhouse-stage` previously kept that lobby aim on line 1 (`full/092-scene-weighhouse-stage.jpg`); **fixed** with `# aim: none` in `story/chapter1.ink`.

---

## Stage Endings Checked (`?from=stage`, drawn figure)

All three routes reached their closing cards with `0` page errors (`endings.log`, `endings/{restore,leave,remake}/`):
- **`&as=restore`**: Full 7-pair placement, `laying-out-restored` finale (`laying-out-certain`), eighth pair toes-in, wing scene, `short-count`, closing card (`endings/restore/30-closing-card.jpg`).
- **`&as=leave`**: Pairs left standing, Ambrose by Pell's desk (`laying-out-left`), eighth pair toes-out, wing scene, closing card (`endings/leave/19-closing-card.jpg`). Caught `learn-laying-out` continuing over the silent `leave` finale and wing scene — **fixed** with `# music: off` in `story/chapter1.ink` and verified (`verify_fixes.log`).
- **`&as=remake`**: Hand-to-hand bench-height finale (`laying-out-remade`), eighth pair set by Ambrose while Berit looks away, wing scene, closing card (`endings/remake/19-closing-card.jpg`).

---

## Save & Resume Across the Four New Scenes

Reloading mid-scene initially crashed into a dead brown canvas (`TypeError: set.back is not a function` in `play/src/world.js`, `save_resume/01-training-pell-lying-after-CRASH.jpg`), wiped `.page`, stood Pell back up on `training-room`, soft-locked Berit back into her tram seat when reloading at `tram-door`, and walked Ambrose back to center stage on `weighhouse-stage`.

After fixes in `play/src/world.js`, `play/src/book.js`, and `play/src/main.js`, all 8 mid-scene reloads across `training-room`, `tram-nine`, `weighhouse-lobby`, and `weighhouse-stage` restored cleanly with `0` page errors (`save_resume_fixed.log`, `save_resume_fixed/01..08-{before,after}.png`):
- `01-training-pell-lying` & `02-training-pell-whiteboard`: exact match (Pell lying/at whiteboard, Berit position, aim, choices, page).
- `03-tram-seated-parts` & `04-tram-standing-door`: exact match (both seated in `03`; Berit standing & freely walking via `ArrowRight` from `x = 4.12` to `8.39` while Child remains seated in `04`).
- `05-lobby-pass-door`: scene, aim, choice, and page match; Berit resets to door `x = 1.13` (Fault #10 above).
- `06-stage-warmup`, `07-stage-eighth-pair`, `08-stage-wing`: stage pairs, eighth pair, carried item, Ambrose staying in place (`07`) or off-stage (`08`), Pell, aim, choices, and page all match.

---

## Touch Check (`hasTouch: true, isMobile: true`)

Old build only. Tapping the floor no longer walks her on main; see "Read this first".

Tested tablet landscape (`1024×768`) and phone portrait (`390×844`) with CDP touch events (`touch.log`, `touch/01..08.png`), `0` page errors:
- **Works**: tapping `.page` advances lines (and now unlocks `AudioContext`, verified in `verify_fixes.log`); tapping the floor walks Berit there; tapping `.foot` choice buttons selects choices; tapping canvas objects (`eighth-pair`) inspects them; tapping a book card turns it over; touch-holding the canvas runs the `tram-hands` counting bout; tapping a `.slow` shop decision tries it without deciding and holding it ~2.3 s fills and commits it; phone portrait stacks cleanly (~58% stage / ~42% book).
- **Does not work / gaps**: see Fault #3 above (no touch controls for Pause/Card/Counts, keyboard-only copy/badges, double-tap run fails because `e.detail === 0`, seated `# do: hold` choices skip pose preview when tapped in `.foot`).

---

## Sound Checks (**Nobody Listened**)

**Important: Chrome was muted throughout all runs. Nobody listened to the audio by ear.** Only programmatic audio state, cue changes, clock sync, and console cleanliness were verified:
1. **AudioContext unlock**: Starts at `none` before input; transitions immediately to `running` on the first Space keypress (`full_run.log`) and, after the touch/mouse fix in `play/src/main.js`, also on the first `.page` tap (`verify_fixes.log`: `none -> running`).
2. **Score cues across scenes & endings**:
   - `training-room`: `null` (silent)
   - `tram-nine`: `null -> pulse-lost` on entry; after fix in `main.js`, stays `pulse-lost` through `"She has it now."` until `# music: off` (`save_resume_fixed.log`)
   - `patten-row`: `null`
   - `tull-shop`: `null -> tape-laying-out` when playing the tape; after fix in `main.js`, stays `tape-laying-out` on `"I've finished, and she's still playing."` until `"The piano is cut off."` `# music: off` (`save_resume_fixed.log`)
   - `tide-steps`: `null -> learn-laying-out` during counting bout -> `laying-out-certain` on the 11th count -> `null` on `# music: off`
   - `weighhouse-lobby`: `null`
   - `weighhouse-stage`: `null -> learn-laying-out` on placing dancers -> `laying-out-certain` (`restore`) / `null` (`leave`, after fix) / `laying-out-remade` (`remake`) -> `null` -> `short-count` on `"Down at your sides..."` through the closing card
3. **Count sync between music and UI**: Sampled continuously across all 11 bout holds in the full run (`tram-hands` 5 & 6, `laying-out-tape` 7 × 3, `laying-out` 7+4 × 3): **0 mismatches** between the score's reported count and the lit UI count; maximum clock drift `0.001` counts (`0.003` on one sample).
4. **Sound console output**: After fixing the 44.1 kHz -> 48 kHz `ConvolverNode` `NotSupportedError` in `score/score.js` (`bandRoom()`), **0 sound errors or warnings** appeared in the console across the full run and all three endings.

---

## Speed on the Real Graphics Chip

This table is the old build (`c25a6d4`). On the merged build every row that was measured again is 8.3 ms at the median; see "Read this first".

Renderer: `ANGLE (Apple, ANGLE Metal Renderer: Apple M2 Max, Unspecified Version)`  
Conditions: `quality: 3` (`ultra`), drawn figure (`plainFigure: false`), `1440×860`, `dpr: 1`, 120 Hz display (`bench_speed.log`).

| Scene | Mode | `guideRows` | Frames | Median (ms) | p90 (ms) | Slowest 10% mean (ms) | Max (ms) | Median FPS |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| `training-room` | Standing (Berit + Pell) | 880 | 240 | 24.8 | 25.4 | 28.48 | 41.4 | 40.3 |
| `training-room` | Walking (Berit + Pell) | 880 | 180 | 25.3 | 33.5 | 35.53 | 42.8 | 39.5 |
| `tram-nine` | Seated still (Berit + Child) | 880 | 240 | 41.4 | 43.2 | 49.22 | 58.1 | 24.2 |
| `tram-nine` | Fingers walking (Berit + Child) | 880 | 200 | 41.7 | 50.0 | 51.99 | 58.7 | 24.0 |
| `tram-nine` | Walking along aisle | 880 | 160 | 33.4 | 41.7 | 43.08 | 50.0 | 29.9 |
| `patten-row` | Standing (Berit) | 587 | 240 | 8.3 | 9.0 | 9.98 | 15.3 | 120.5 |
| `patten-row` | Walking (Berit) | 587 | 180 | 8.3 | 9.7 | 11.12 | 16.7 | 120.5 |
| `tull-shop` | Standing (Berit + Ambrose) | 880 | 240 | 25.0 | 33.3 | 33.51 | 35.0 | 40.0 |
| `tull-shop` | Walking (Berit + Ambrose) | 880 | 180 | 32.8 | 41.5 | 41.93 | 43.4 | 30.5 |
| `tide-steps` | Standing (Berit + Ambrose) | 733 | 240 | 8.4 | 16.9 | 18.78 | 26.9 | 119.0 |
| `tide-steps` | Walking (Berit + Ambrose) | 733 | 180 | 10.1 | 17.0 | 19.57 | 25.4 | 99.0 |
| `weighhouse-lobby` | Standing (Berit) | 880 | 240 | 8.4 | 16.7 | 18.21 | 33.5 | 119.0 |
| `weighhouse-lobby` | Walking (Berit) | 880 | 180 | 16.6 | 17.2 | 20.89 | 25.3 | 60.2 |
| `weighhouse-stage` | Standing (Berit + Ambrose + Pell) | 880 | 240 | 18.2 | 25.6 | 28.90 | 33.4 | 54.9 |
| `weighhouse-stage` | Walking (Berit + Ambrose + Pell) | 880 | 180 | 25.0 | 33.3 | 33.98 | 41.7 | 40.0 |
| `weighhouse-stage` | Restore dance (2–6 chalk + Berit + Ambrose + Pell) | 880 | 240 | 25.0 | 33.5 | 38.24 | 50.8 | 40.0 |

Note: `patten-row`, `tide-steps`, and `weighhouse-lobby` hit 60–120 fps cleanly. Indoor scenes with two full drawn figures close to camera (`training-room`, `tull-shop`, `tram-nine`) sit at 24–40 fps, with `tram-nine` being the heaviest due to the zoomed-in two-figure crop plus WebGL `READ-usage` stalls.

---

## Small Faults Already Fixed in This Working Tree

For completeness, the following small, clear faults found during this playtest were fixed, rebuilt (`cd play && node build.mjs`), and re-verified with fresh screenshots/logs. They are in the same commit as these notes:
1. `play/tools/lib.cjs`: Added `BROWSER_WS` env-var switch to connect to an already-running hardware-GPU Chrome instead of launching SwiftShader Chromium.
2. `score/score.js`: the band's room threw at every note at 48000 Hz. Found here too, but main's own fix was kept and this one dropped.
3. `play/src/handling.js`, `play/src/world.js`: Renamed `Handling.lying()` to `drawLoose()` to fix `TypeError: this.lying is not a function` when dropping any carried item (crashed `rAF` at the shop door).
4. `play/src/world.js`: `set.back is not a function` on reloading any of the four new scenes. Found here too, but main's own fix was kept and this one dropped.
5. `play/src/company.js`: Started Pell lying on the lino on frame 0 of `training-room` (matching `rooms.js` `lies: true` and line 1), moved tram walking fingers out from behind `tram-pole-1` and brought the child's hand onto her knee, and moved Berit's left hand at `stage-right-wing` onto the second curtain's edge.
6. `story/chapter1.ink`: Cleared stale lobby aim on `weighhouse-stage` line 1 (`# aim: none`), silenced `learn-laying-out` on the `leave` finale (`# music: off`), and updated `aim_now()` to count down from two questions to one (`"Ask Pell one more thing before you answer her."`). `rules.cjs` (`problems: 0`) and `walks.mjs` (`1500/1500, warnings 0`) both pass.
7. `play/src/main.js`, `play/src/book.js`: Preserved `tape-laying-out` / `pulse-lost` across plain bout completion until `# music: off`; unlocked `AudioContext` on `.page` / choice clicks & taps; cleared `how` slip on `B.over` for `laying-out-places` and prioritized dialogue `answer` slip over `walk` slip when all choices are pure speech; saved/restored `.page` lines, `people` (including `lie`/`chair`/`gone`), and stage Ambrose position/departure. Standing up again at the tram door is main's fix, not this one. Clearing the slip when a placing is over is main's too.
8. `play/src/style.css`: Styled `.EAR` voice lines in Special Elite monospace with indentation so `EAR` reads distinctly from narration on the closing scene.

---

## What Was Not Checked and Why

- **Sound by ear (mix, balance, timing feel, timbre, clicks, reverb)**: Chrome was muted in this environment, so nobody listened. Only AudioContext unlock, cue state transitions, count clock sync, and console silence were checked.
- **Safari / Firefox / non-Apple GPUs**: Only Google Chrome on an Apple M2 Max (Metal) was running on the debug endpoint (`ws://127.0.0.1:9333/marking`), and launching other browsers locally was disallowed.
- **Retina `dpr: 2` frame-time benchmark**: Speed measurements were captured at viewport `dpr: 1` (the default Playwright context); close-up crops were captured at `dpr: 2`, so full `dpr: 2` frame-rate overhead on a built-in MacBook Retina screen was not separately benchmarked.
- **Alternate branch combinations beyond Task 1**: `?from=decision` played straight into `leave`/`remake`, `?test=list`, `?test=count`, `?test=shop`, and alternative choices inside `training-room` (`whiteboard`, `lino`, `hoist`), `tram-nine` (`knee`, `back`, `hands`), `tull-shop` (`programme-stuffing`, `boathook` as way-in), and `tide-steps` (`coat-down` without `green-kneeler`) were not manually screenshotted (though `story/check/walks.mjs` verified 1,500 random chapter walks with 0 warnings).
- **Physical touch hardware (iPad / iPhone Safari)**: Touch was tested via Chromium's emulated touch context (`hasTouch: true, isMobile: true`) and CDP touch events, not on a physical touchscreen.
- **Chapters 2–18**: Not yet written (`HANDOFF.md` Task 1 covers chapter one only).
