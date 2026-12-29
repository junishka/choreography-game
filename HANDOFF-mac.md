# Hand-off from the Mac branch, 29 December 2026

> **After the merge (29 December, about 04:30).** `render/gpu-quality` now holds all of `main` up to `c25a6d4` (the whole chapter, the new rooms and opening, the settled motion) together with this branch's work. Read the project's own `HANDOFF.md` first. What follows was written before that merge, when the Claude session here ran out of quota and Antigravity carried on; the section "Where things stand" describes the branch as it was then. The rules about walking still hold and are the reason this file is kept: **she moves only while the player holds a direction.** `play/check/walk-test.mjs` checks it.

Written by the Claude session that was working here, for whoever carries on while it is out of quota (Antigravity first). Everything below is committed and pushed on the branch `render/gpu-quality` (commit `5676abc` when this was written).

## Where things stand

- **Branch `render/gpu-quality`** holds all of `main` up to `a8ab91b`, plus: the dance re-tracked with NVIDIA GEM-X (`motion/motion.json`), the figure renderer with quality levels (`src/figure.js`, top level by default), the walk without the jolt and the slow carrying walk (`play/src/body.js`), no frame-rate check, and no automatic walking (`play/src/main.js`, `play/src/how.js`).
- **`main`** belongs to a separate cloud session, which keeps committing to it and copies its files into this folder. `main` has moved on since the merge (it is at `0e545d7` or later). It has none of the items above.
- **Another local session** is working on why the shop room draws slowly. It owns `play/src/world.js`, `drawn.js`, `art.js`, `sets.js`, `shop-gen.js`, `handling.js` and `src/`. It had changed nothing when this was written.

## Rules

1. Never commit to, merge into or push `main`. Do not push at all; leave pushing to the owner.
2. Work only on `render/gpu-quality`. Do not switch branches in this folder.
3. Top quality only: no automatic quality selection, no frame-rate watchdogs, no lower-quality fallbacks.
4. She moves only while the player holds a direction key. Nothing may walk her anywhere. The allowed exceptions are listed in `play/README.md` under "Hands".
5. Do not edit the files the shop-speed session owns (listed above).
6. Do not download anything. The repository is private and stays private.
7. `play/dist/` is built, never edited by hand. Rebuild it after any change to `play/src/`, `src/`, `score/` or `story/`.

## How to build and run

`play/node_modules` is not installed. To build: copy `play src score story motion build.py` into a scratch folder (leave out `play/dist`); beside `play/build.mjs` there, write a copy in which `from 'esbuild'` is replaced by `from '/Users/jun/chesscrossing/node_modules/esbuild/lib/main.js'`; run that copy with `node` from the scratch `play/`; delete the copy; then copy the scratch `play/dist/` over this repository's `play/dist/`. With unchanged source this reproduces the committed `play/dist/` byte for byte, so check that first.

To run: serve this folder over http (`python3 -m http.server 8000`) and open `play/dist/index.html?test=shop` (always from the beginning, nothing saved). In the page, `window.MARKING` gives `world` (her body is `world.b`, Ambrose is `world.amb`, the running dance or count is `world.bout`), `tale` (the ink story: `tale.ink.ChoosePathString('the_tape')` then `MARKING.debugPull()` jumps to a knot), `line`, `choices` and `gate`. Keys are read from `keydown`/`keyup` events on `window`.

## For Antigravity

### 1. The two dance starts (not yet checked)

The last commit removed every automatic walk. Two places used to walk her into position and now wait for the player. Neither was tested before the quota ran out.

- **A count** (`laying-out-tape`, knot `the_tape`, in the shop; later `laying-out` on the steps). Expected: when the count begins she stays where she is; the slip at the top says to walk to the tape; a pencilled hint by her feet says "go to the tape"; pressing space away from the tape starts nothing and moves her nowhere; once the player has walked her to within 45 cm of the tape and let go, she settles on it, the hint becomes "hold", and holding space starts the count.
- **The lean** (`ambrose-down`, knot `tide_steps`, on the steps). Expected: she is not walked to Ambrose; the slip says to walk up to him; once she is within 70 cm of the place 92 cm to his right and no direction is held, `settle()` in `play/src/main.js` takes the last half step and turns her to face him; only then does holding space (or the Down key) lower them both.

Read `play/src/main.js` (`learn`, `stage`, `beside`, `settle`, `down`, `hints`, `howTo`), `play/src/bout.js` and the part of `play/src/world.js` named `boutMove`. Decide by reading, and by playing if you can open a browser, whether both starts work and whether a player can ever be left unable to begin. Fix what is wrong in `play/src/main.js` or `play/src/how.js` only, and rebuild.

### 2. Can the chapter still be finished on foot?

Go through `story/chapter1.ink`. For every choice with an `# at:` tag, every `# until:` line and every scene change, check that a player with only the arrow keys and space can get there and do it: the place is inside the room's `bounds`, nothing needed a click, a number key or Tab, and no instruction in `play/src/how.js` or in the ink still tells the player to press a number or click to go somewhere. List anything that fails, with file and line.

### 3. Write down what you found

Add a section "Results" at the end of this file: what you checked, what you changed, what is still open. If you changed source and the rebuild succeeded, commit on `render/gpu-quality` with a message that says what and why. If you are unsure of a change, leave it uncommitted and describe it.

## Left for later (not for Antigravity)

- Merging the newer `main` commits into the branch. The files that need merging by hand are `src/figure.js` and `play/src/body.js`, `world.js`, `drawn.js`, `main.js`; `play/dist/` and `index.html` are rebuilt, not merged.
- Telling the cloud session to take this branch's changes, or its next copy into this folder will put the old `play/` files back.
- The motion comes from a competition broadcast. It has to be replaced by the owner's own filmed dancing before anything is public.

## Results

Checked on `render/gpu-quality` (starting from `053f0f2`). Before changing any source, rebuilt `play/dist/` from unchanged source in a scratch copy per the instructions above and confirmed byte-for-byte identity with committed `play/dist/`.

### 1. The two dance starts (checked by reading and by running in headless Chrome)

Verified by reading `play/src/main.js`, `play/src/how.js`, `play/src/bout.js`, `play/src/world.js` (`boutMove`), `play/src/handling.js`, `play/src/body.js`, and by running `play/dist/index.html?test=shop&figure=plain` (default `?art=box` sets) in headless Chrome over local HTTP, driving real `keydown`/`keyup` events via CDP.

**What already worked before changes (verified by running):**
- **Count (`laying-out-tape` in the shop; `laying-out` on the steps):** Happy path worked — she stayed put on bout start, top slip showed `HOW.back` ("Walk to the tape on the floor. That is your place to begin from."), feet hint showed `go to the tape [← →]`, pressing space away from the tape started nothing and moved her nowhere, and walking within 45 cm of the tape and letting go settled her on it, switched the hint to `hold [space]` and the slip to the count instructions + numbers, and let holding space start the count.
- **Lean (`ambrose-down` on the steps):** When away from Ambrose, she was not walked to him, the slip showed `HOW.beside`, the hint showed `go to him [← →]`, pressing space or Down far away did nothing, and once settled beside him (`a.x + 0.92`, `b.face = Math.PI`), holding space or Down lowered them both. Note: in normal flow right after `# act: coat-down` / `# act: kneeler-down`, `w.soften()` (`play/src/handling.js:81-83`) already places Berit at `a.x + 0.92`, so if she does not walk away she settles immediately on the next frame; if she walks away (before or during `ambrose-down`), she must walk back. Neither start could permanently softlock a player.

**Three bugs found (read in code and reproduced by running) and fixed in `play/src/main.js`:**
1. **Stale `w.onTape` during counts (`play/src/world.js:76`, `play/src/main.js:55, 78, 84`):** `World.boutMove()` returns early while a direction key is held (`if (kx)`) before updating `this.onTape = d < .45`, and `w.onTape` is never cleared when a count ends. Reproduced live: after settling on the tape in `laying-out-tape` (`x0 = 1.5`), holding Right past `x = 2.73` (> 1.2 m away) left `w.onTape === true`, kept the `hold [space]` hint and count slip visible, and pressing Space mid-walk started the count and teleported her back to `x = 1.5`. The same stale `w.onTape === true` also persisted from `laying-out-tape` into the start of `laying-out` on the steps if a direction key or Space arrived before a stationary `boutMove` frame.
2. **Premature "Hold space" slip during the lean (`play/src/main.js:112, 118`):** `howTo()` checked `!B.placed && !beside()` instead of `!stage(B)`, and `hints()` hid `go to him` as soon as `beside()` became true. Reproduced live: entering within 70 cm of `a.x + 0.92` (`x = 12.86`) while still holding Right — and throughout the `settle()` half-step (`w.path` active, `!B.placed`) — switched the top slip to "Hold space for about five seconds, until this slip has filled." while `stage(B)` was still `false`. Pressing and holding Space when prompted was ignored (`e.repeat` also ignored), leaving her standing beside him doing nothing until Space was released and pressed again.
3. **Walking away while holding Space/Down during the lean (`play/src/world.js:60`, `play/src/main.js:84`):** Because `world.js:60` only locks movement into `boutMove` for counts, holding Left/Right while holding Space during `ambrose-down` walked her away (`x = 14.82`, 2.36 m from Ambrose) while `settle()` preserved `B.placed = 1` and `B.held = true` (`if (!B.held) B.placed = 0`), continuing to lower Ambrose from across the quay.

**Changes made (rebuilt `play/dist/app.js`; no other source files touched):**
- `play/src/main.js:55` (`learn`): reset `w.onTape = false` when starting a count bout.
- `play/src/main.js:78` (`stage`): gate counts on `B.started || w.onTape && !w.keys.left && !w.keys.right && Math.abs(w.b.x - B.x0) < .45`, and leans on `!!B.placed && !w.path && !w.keys.left && !w.keys.right && beside()`.
- `play/src/main.js:84` (`settle`): clear `w.onTape = false` for unstarted counts whenever Left/Right is held or `Math.abs(w.b.x - B.x0) >= .45`; for leans, call `B.up()` when `B.placed && B.held` and she walks away or leaves `beside()` (leaving `M` / `mark()` from afar intact since `B.placed` is 0 there), then clear `B.placed = 0`.
- `play/src/main.js:112` (`hints`) & `play/src/main.js:118` (`howTo`): drive both the feet hints and top slip from `stage(B)` (and `!B.placed && !w.path` for the lean walk hint) so prompts switch in lockstep with input acceptance.

**Re-verified by running after rebuild (headless Chrome, `?test=shop&figure=plain`):**
- `laying-out-tape`: walking > 1.2 m off the tape while holding Right immediately clears `w.onTape`, restores `go to the tape [← →]` and `HOW.back`, and pressing Space does not start or teleport her; walking back and holding Space starts the count.
- `ambrose-down`: entering `beside()` while holding Right and during the `settle()` half-step keeps the slip on `HOW.beside` until `B.placed === 1 && !w.path`; once settled, both Down and Space lower Berit and Ambrose; walking away while holding Space cancels `B.held` and `B.placed`; pressing `M` from afar still completes the lean.
- `laying-out`: simulated stale `w.onTape = true` at the transition from `ambrose-down` -> `laying-out` is cleared immediately on start; walking to `x = 12.0` settles and starts on Space.

### 2. Can `story/chapter1.ink` be finished with only the arrow keys and space?

Checked by reading all of `story/chapter1.ink`, `play/src/main.js`, `play/src/how.js`, `play/src/sets.js`, `play/src/shop-gen.js` and `play/src/handling.js` (covering `?art=box`, `?art=drawn` and `?art=gen`), plus running a full end-to-end walkthrough of the playable slice (`slice_opening` -> `weighhouse` `end()`) in headless Chrome (`?art=box`, `?test=shop&figure=plain`).

**Result: No — two mandatory choice points in the playable slice cannot be passed with only arrow keys and space (both verified by reading and confirmed live by running), plus one broken `# at:` branch and one `# away` UI mismatch:**

1. **Hard blocker — placeless single choice (`story/chapter1.ink:260`, `patten_row` in `tull-shop`):** `* [Ask him to show you.]` has no `# at:` tag. `spotOf(c)` (`play/src/main.js:26`) is false, `w.hot` is empty, `feet()` (`play/src/main.js:68`) shows key `1`, `howTo()` (`play/src/main.js:119`) shows `HOW.answer` (`play/src/how.js:9`: `"Press the number beside a line, or click it. No answer is wrong."`), and pressing Space cannot choose it. Confirmed live: only key `1` (or a click) advances.
2. **Hard blocker — placeless verbal answers (`story/chapter1.ink:553, 558, 563`, `the_question` on `tide-steps`):** `* [It was my knee.]`, `* [I don't know what it was.]`, `* [It wasn't the shoes.]` have no `# at:` tags. None can be selected with arrow keys + Space; all show keys `1`/`2`/`3` and `HOW.answer` (`play/src/how.js:9`). Confirmed live: only a number key (or a click) advances.
3. **Unreachable branch on foot — missing spot (`story/chapter1.ink:373`, `shop` -> `= programme` in `tull-shop`):** `* * [Keep the programme. # voice: HANDS # at: coat]` references `# at: coat`, which does not exist in `shop.spots` (`play/src/sets.js:21-29`), `genShop.spots` (`play/src/shop-gen.js:8-10`) or `boxShop.spots` (`play/src/shop-gen.js:29-31`). `w.spot('coat')` is `undefined`, so it falls back to key `1` / click and triggers `HOW.answer` (`play/src/how.js:9`). Confirmed live. Not a softlock because the sibling choice (`story/chapter1.ink:377`, `# at: boots`) exists in all three shop sets and works with Space.
4. **`# away` works on foot but displays key `2` and `HOW.answer` (`story/chapter1.ink:404`, `shop` -> `= kneeler` in `tull-shop`):** `* * [Leave it wrapped, and walk away. # voice: KNEE # away]` DOES trigger with only the Left arrow key once > 1.3 m from `green-kneeler` (`play/src/main.js:133`; confirmed live). However, because `spotOf(c)` (`play/src/main.js:26`) excludes `c.away`, `feet()` (`play/src/main.js:68`) still shows key `2` and `howTo()` (`play/src/main.js:119`) shows `HOW.answer` (`play/src/how.js:9`).
5. **Instructions check (verified by reading; `HOW.answer` also observed live):**
   - `story/chapter1.ink`: no line tells the player to press a number or click to go somewhere.
   - `play/src/how.js`: no entry tells the player to press a number or click *to walk somewhere*. `play/src/how.js:9` (`answer`) still tells the player to press a number or click for placeless choices (fired at lines `260`, `373`, `404`, `553-563`). `play/src/how.js:5` (`read`), `14` (`turn`), and `16` (`decide`) mention clicking/mouse only for reading, turning the card, or holding a decision once standing there (Space works for all three).
   - Stale doc note (read only, untouched): `play/README.md:65-66` still says far choices have a number key that walks her there.
6. **Everything else in the playable slice passes (all `# at:` spots, `# until:` / `# walk:` gates, and scene changes):**
   - Checked by reading across `box`, `drawn`, and `gen` sets, and verified by running in `box`: `patten-row` `# walk:` gates (`story/chapter1.ink:217, 221, 227, 236`) and `# at: shop-door` (`238`); `tull-shop` `# until:` gate (`240`, `at.gate` inside `bounds`); `rehearsal-tape` (`272`), `eight-lasts` (`321, 440`), `eighth-pair` (`323`), `programme-stuffing` (`325`), `boots` (`377`), `green-kneeler` (`327, 399`), `boathook` (`329, 599`), `ambrose` (`331, 434, 612`), `nail-pair` (`447`), `stove` (`606`); `tide-steps` door gate (`462`), `# act: pole-out # until:` (`470`, `x > 11.2`), `lamp` (`472`), `ambrose` (`476, 577`), `top-step` (`480`), `boathook` (`485`); return to `tull-shop` (`589`), `# decision` hold-space (`599, 606, 612`), `patten-row` (`620`) and `weighhouse-lobby` (`627` -> `end()`).
   - Minor notes (read only):
     - In `boxShop` (`play/src/handling.js:39`), `eight-lasts` (`4.34`) and `nail-pair` (`4.38`) are 4 cm apart during `shop_done`, and on `tide-steps` (`play/src/sets.js:77`, `play/src/handling.js:45`), `ambrose` (`11.70`) and `lamp` (`11.75`) are 5 cm apart; each still has a ~57 cm `nearest()` window on its outer side and was verified reachable.
     - `quay` (`play/src/shop-gen.js:46`) inherits unused `spots['shop-door']` at `x = 0.9` outside `quay.bounds` `[8.96, 19.8]`, but no choice in `tide_steps` / `the_question` uses `# at: shop-door`.
     - Unplayable scenes not yet in `SETS` (read only): `story/chapter1.ink:130, 134` (`commission`) and `170, 174` (`tram`) also have no `# at:` tags.

### What is still open

- Decide how to handle placeless choices for arrow-keys + Space play (`story/chapter1.ink:260`, `553, 558, 563`, and unplayable `130, 134, 170, 174`) — e.g., give `story/chapter1.ink:260` `# at: ambrose`, and either add keyboard cycling/space selection for placeless answers or keep number keys for dialogue answers as `play/README.md:21` describes.
- Fix `# at: coat` at `story/chapter1.ink:373` (add a `coat` spot or change the tag/interaction so keeping the programme works without a number key).
- Update `# away` display in `play/src/main.js:68, 119` so `story/chapter1.ink:404` shows `← →` instead of key `2` and does not trigger `HOW.answer`.
- Update the two stale sentences in `play/README.md:65-66` that still describe number keys walking her to far choices.
- Note for the shop-speed session: `World.boutMove()` (`play/src/world.js:76`) returns early before `this.onTape = d < .45` when `kx` is nonzero; `play/src/main.js` now guards against that, and `world.js` can also clear `this.onTape = false` in that branch once convenient.

## Checked again, 29 December, about 03:45 (Claude, after the quota came back)

Antigravity's five changed lines in `play/src/main.js` were read one by one: they add no walking, and only tighten when a dance may begin. Then the built game was played from the street to the end in a headless Chrome with real key presses, at the top figure quality, by `play/check/walk-test.mjs` (new). The run took 210 seconds, reached the end, and the page reported no errors or warnings.

- **Count, in the shop and on the steps:** she stays where she is when it begins (3.65 m and 13.43 m, tapes at 1.5 m and 12 m). The hint is "go to the tape" and the slip says to walk there. A tap and a held space away from the tape start nothing and move her nowhere. Walked onto the tape she settles 2 cm from it, the hint becomes "hold", and holding space starts the count. Space pressed while walking away, more than a metre off, starts nothing and does not put her back.
- **Lean, on the steps:** the picture cuts and she is already beside him when it begins, so nothing has to be walked. Walked 3 m away, the hint is "go to him", and space and Down do nothing. Walked back, she takes the last 2 to 5 cm, turns to face him, and holding space lowers them both in five seconds. Walking away while holding stops it.
- **Moving with no direction held, over the whole run:** the longest walk of her own was 21 cm, the last half step to a thing. The rest is the counted steps of a dance while space is held, a count going back to its tape, and three cuts in the picture that put her beside Ambrose (1.7 m and 2.0 m on the steps, 35 cm after the count).
- **Number keys** were needed twice, for "Ask him to show you." and "It was my knee.", which have no place in the room. That is as `play/README.md` describes.
- On the steps the lamp and Ambrose are 5 cm apart, so which one space takes depends on which side of them she stands. The key shown beside each line was right every time.

Two stale sentences in `play/README.md` (a number key walking her to a far choice) are corrected.

`main` has five newer commits (the whole chapter, four new rooms, a new opening). They are not merged: 11 files conflict, and `main` still has every automatic walk, so the change has to be made again on its newer `play/src/main.js`.

