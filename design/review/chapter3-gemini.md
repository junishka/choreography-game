# Review of Chapter Three on the Chip (`3. Mooring, her half`)

> **Checked by the Mac chat that landed chapter three, 30 December.** Gemini played main as of `63262de`; nothing in chapter three's engine has changed on main since. I looked at its stills for points 1, 3, 4, 5, 6 and 8 (the return from the cab, the missing hold bar, the early verdict on 7, the rope at the hips, Noor not drawn at the start of `mooring-out`, the Remake's crop): each shows what it says. I read the lines it names for 3, 4, 9 (no `OPEN.face`) and the 333 ms frame (`chapter3.js` 450 makes a new figure at "Boots off"): they are as it says. **Not checked by me:** everything it heard (point 2), its measured jumps and overlaps beyond the stills, the cab's staging (7), and its three runs (wrong key, press once, reload), which I did not repeat. Its five drivers are in `play/tools/c3-*.cjs`; its copied outputs are in `chapter3-gemini-notes.md`.


Looked at on the Mac graphics chip in real Chrome, with painted figures everywhere (`figure=plain` never used) and loudspeaker audio recorded directly from the Web Audio graph and listened to as MP3 (`out/c3-audio-restore.mp3`, 222.8 s full play; `out/c3-audio-remake.mp3`, 56.9 s Remake ending). Played all the way through by keyboard to each of the three endings (`Restore`, `Leave`, `Remake`), plus stock `WRONG=1`, a full 7-round wrong-key run (`c3-wrong.cjs`), `PRESS=1`, a 3-point mid-chapter reload at plain `?ch=3` (`c3-reload.cjs`), stock `FPS=1`, a WebGL2/jump/overlap audit (`c3-audit.cjs`), and a `1100×660` viewport strip check (`c3-strip1100.cjs`). All 31 stills cited below live in `chapter3/` (each under 400 KB); exact copied outputs of every run and all five helper drivers under `repo/play/tools/` are indexed in `out/notes.md`.

**Performance on the chip (good news first — note another job shared the Mac's graphics chip during timing runs):** Across all nine full painted runs, there were **zero page errors, zero console errors, zero WebGL context-loss warnings, and zero stray walks (`walked by itself []`)**. Every dance round held **120–128 fps** painted on the chip: in stock `FPS=1` (`crane-quay:mooring-again`, `mooring-noor`, `mooring-post` all hit **128 fps** with **0 frames > 20 ms**, worst 15–17 ms; `mooring-down` 124 fps, 2 > 20 ms; `mooring-out` 126 fps, 5 > 20 ms; `mooring-lean` 123 fps, 3 > 20 ms). In a second un-screenshotted timing run (`out/c3-hitch.json`), all six post-rope rounds had **0 frames > 20 ms** (worst 9–17 ms). The one real hitch (`183 ms` in `FPS=1`, `66.8 ms` in `c3-hitch`, `50.1 ms` in `c3-deep` — the same stall that once hit 333 ms) happens on the line `"Boots off, then."` when switching to `NoorBare` allocates two brand-new WebGL2 contexts mid-frame; see **Two known small things** below for the exact stack trace and 2-line fix.

---

## Three things a person playing for the first time would notice

1. **Coming down from the crane cab drops Berit out in the rain at the far right of the quay instead of at the ladder — and Noor's glove-off reveal happens completely off-screen.** Because `main.js:43` enters `crane-quay` before `main.js:50` sets `X.visit2 = 1`, Berit spawns at `x = 16.38 m` outside the right crane leg in the rain (`13-return-from-cab-wrong-spot.jpg`), reads `"She takes her gloves off, and has a look at her hands."` while looking at empty concrete, and then has to walk 7 m straight through Noor to reach `mooring-down`.
2. **In the final 24-count round (`mooring-noor`), the `hold ↓` bar disappears from the strip right when the player needs two keys at once — and three verdicts tell you to press or release a full count too early.** When the rolling six-count window splits `hold ↓` across the dimmed preview boundary on counts `13–18` and `19–24`, `chapter3-phrase.js:589, 593` drops the second half of the bar completely, leaving `+ space` and `+ →` floating in blank space (`17-mooring-noor-missing-bar-c13.jpg`, `18-mooring-noor-missing-bar-c20.jpg`). Meanwhile, missing chapter two's lookahead guard causes `"Let go of space."` to print while count `7` is still lit red, `"Keep holding ↓, press space."` on count `15`, and `"Let go of ↓, and press ↑."` on count `23` (`08-mooring-lean-early-verdict.jpg`, `14-mooring-down-wind-and-verdict.jpg`, `19-mooring-noor-early-release-c23.jpg`).
3. **The rehearsal music never stops between scenes, plays out of step with every learning round, and ends with six microwave-beep tones instead of humming.** `learn-mooring-noor` bleeds 27 seconds across the ship horn, ladder climb, and cab inspection (`01:02–01:29` in `out/c3-audio-restore.mp3`), then drones unbroken for **97.4 seconds** (`01:47–03:25`) across all four floor rounds, the revelation, the letter choice, and straight into `Restore`. All four slow learning rounds run at `1.067 s/count` against an un-slowed `0.8 s/count` music track, and `synthHum` (`03:33.7–03:36.5`) sounds like six bare 220 Hz appliance beeps. *(Reported for the sound job; nothing composed or wired here.)*

---

## What holds

- **Painted figures through spins, kicks, and double floor falls (`15-mooring-down-two-keys-clean.jpg`, `16-mooring-again-behind-and-claw.jpg`, `23-ending-restore-clean.jpg`):** Setting `b.stir = true` keeps `exact: true` on the painted shader during clips, completely eliminating chapter two's stretched cone-heads and torn limbs. Berit and Noor spin, drop onto their hands, kick overhead, roll over an arm, and recover through one knee with crisp limbs and clean ink lines at 120+ fps.
- **Two keys at once feels natural (`15-mooring-down-two-keys-clean.jpg`, `28-press-once-mode.jpg`):** Holding `↓` to stay on the floor while tapping `+ space` (leg) and `+ →` (over) maps cleanly to body weight vs. limb motion. The two-track strip (`#steps3` — continuous dark-brown hold bar on row 2, `+ space` / `+ →` pills on row 3, grouped in threes) is readable at both `1440×860` and `1100×660` with zero horizontal clipping (`20-strip-at-1100x660.jpg`). Both hold mode and `PRESS=1` press-once mode play smoothly end to end.
- **The wrist-grip turn (`21-mooring-post-grip-and-slip.jpg`):** In `mooring-lean`, `mooring-noor`, `mooring-post`, `mooring-wrist-again`, and `mooring-noor-restored`, the post-pass IK (`chapter3.js:396-411`) lands Berit's or Noor's palm cleanly on the partner's wrist with zero frame lag. When Noor pulls her wrist out at frame `1760` (`WRIST_GO`), Berit's closed fist hanging in empty air reads immediately (`21-mooring-post-grip-and-slip.jpg`, right).
- **Saved-game reload at plain `?ch=3` (`29-reload-between-rounds.jpg`, `30-reload-mid-round.jpg`, `31-reload-mid-noor.jpg`):** Reopening `?ch=3` in the middle of the floor scene — both between rounds and inside active `mooring-again` and `mooring-noor` rounds — restores `crane-quay`, barefoot/coat-off state, `helmetOff`, ship-gone state, and positions with zero errors and plays cleanly to the closing card.
- **Tactile dry foley (`out/c3-audio-restore.mp3`):** Barefoot `lino` steps on the coal belt, rubber-belt `knuckle` hand drops during the floor falls (`01:59–02:34`, `03:15–03:22`), and woody `table-tap` threes in the cab (`01:29–01:39`) sound grounded and clear.

---

## What is wrong (most serious first)

### 1. Returning from the cab puts Berit in the rain at the far right and hides `act: palms` off-screen
- **Still:** `13-return-from-cab-wrong-spot.jpg`
- **Cause:** `play/src/main.js:43` calls `w.go(s)` (which runs `chapter3.js:269` `enter_`) **before** `play/src/main.js:50` calls `tell3(l)` (which sets `S.visit2 = 1` at `chapter3.js:161-165`). Inside `enter_` (`chapter3.js:279-285`), `X.visit2` is therefore still falsy on the transition from `crane-cab` back to `crane-quay`. Berit lands at `craneQuay.start` (`x = 16.38 m`, outside the right crane leg in the rain) instead of `A.fromCab` (`x = 3.32 m`, foot of the ladder), and Noor stays off-screen left at `x = 10.38 m`.
- **Effect:** The entire post-cab exchange (`"Forty boxes..."`, `"You had splinters..."`, `"She takes her gloves off, and has a look at her hands."`) plays with Berit alone in the rain and Noor invisible off-screen (`act: palms` never seen). When `mooring-down` starts, Berit walks 7 m from the right straight through Noor (`out/c3-hitch.json` overlap at `wt = 93.57 s`, `dist = 0.474 m`) to reach the cross.
- **Mend:** Set `X.visit2 = 1` and `X.shipNear = 0` inside `enter_` whenever returning to `crane-quay` from `crane-cab` (check previous `this.set?.id === 'crane-cab'`), or move the `visit2` check into `before3` before `w.go`.

### 2. Audio: bleeding music, 4:3 learning tempo drift, buried horn, and microwave-beep hum *(for G4 / sound engine; nothing wired here)*
- **Recordings:** `out/c3-audio-restore.mp3` (222.8 s, full Restore), `out/c3-audio-remake.mp3` (56.9 s, Remake ending). Exact event timestamps in `out/c3-audio-restore.json` and `out/c3-audio-remake.json`.
- **Music bleed #1 (`01:02.0–01:28.9` = 26.9 s in driver; much longer for a human reader):** `chapter3-phrase.js:137` starts `learn-mooring-noor` for `mooring-lean`, and `story/chapter3.ink:94-225` has no `# music: off`. The warm organ/flute loop bleeds across `ship-horn`, the ladder climb, the entire cab arrival, both cab inspections, `box-swings`, and the opening-night conversation until `# music: table-tap` finally interrupts it at line 225.
- **Music bleed #2 (`01:47.5–03:24.9` = 97.4 s unbroken):** `learn-mooring-noor` starts at `mooring-down` (`01:47.5`), restarts at `mooring-again`, `mooring-noor`, and `mooring-post` (`chapter3-post.js:39`), and never shuts off (`story/chapter3.ink:308-405` has no `# music: off`). It drones underneath `"You never opened yours"`, `mooring-wrist-again`, the letter choice, the decision, and straight into `mooring-noor-certain` — where the restored finale sounds nearly indistinguishable from the rehearsal loop.
- **4:3 tempo mismatch in all four learning rounds:** `chapter3-phrase.js:51, 56, 61, 66` run `mooring-out`, `mooring-lean`, `mooring-down`, and `mooring-again` at `LEARN3 = 1.067 s/count` (3/4 speed), while `chapter3-phrase.js:137` calls `w.sound.cue(data.cue, { from: 0, now: true })` with no `rate: 0.75`. Because `chapter3-phrase.js:286` only syncs the dance clock to `s.counts()` when `this.pace === SUNG3`, the audio beats run 33% faster than the visual counts throughout all four learning rounds.
- **Horn, hum, and missing foley:**
  - `synthHorn` (`chapter3.js:113-132`, heard at `01:02.0`) is a low buzzy sawtooth buried inside the bleeding `learn-mooring-noor` chord; it does not read as a ship's horn across water.
  - `synthHum` (`chapter3.js:134-150`, heard at `03:33.7–03:36.5`) plays six bare 220 Hz triangle-wave pulses (`0.22 s` each) that sound like an appliance / microwave alert, not Berit humming.
  - `mooring-noor-remade` (`out/c3-audio-remake.mp3`, `00:10–00:35`) has a far richer musical arc than `mooring-noor-certain` (delicate solo piano opening into warm reeds), **but** its playback tempo stays constant while Noor's dance slows to `2/3` speed on counts `9–18` (`chapter3-watched.js:136`).
  - Missing foley called for in `design/chapter3/plan.md:262`: no rope lift/snap/creak in `mooring-rope` or `Remake`, no rain/harbour atmosphere outside the crane legs, no cab box thud/creak, `mooring-short` (`00:31–00:40`) is silent apart from footsteps, and the wrist grip/slip (`knuckle` + `fingertip` at `02:42.0–02:42.8`) is nearly drowned under the music drone.
- **Mend:** Stop `learn-mooring-noor` on round end (or add `# music: off` after `mooring-lean` and `mooring-post`), pass `rate: 0.75` for `LEARN3` rounds once `score.js` supports per-cue rate, and hand `synthHorn`, `synthHum`, `mooring-noor-certain`, and quay/cab ambience to the chapter-three sound job (G4).

### 3. Rolling strip deletes the second half of `hold ↓` in `mooring-noor`
- **Stills:** `17-mooring-noor-missing-bar-c13.jpg`, `18-mooring-noor-missing-bar-c20.jpg`
- **Cause:** `play/src/chapter3-phrase.js:589` and `593`. On counts `13–18` (`dimFrom = 16`), count `14` (`press down`) builds a bar whose `while` loop at line 593 stops at `end = 15` because `end + 1 < dimFrom` becomes false. Then at `n = 16` (`on down`), line 589 executes `if (e.do === 'on' && n > from && keys[n - 1]?.key === e.key && ...) continue;` — skipping bar creation for `n = 16` and `17`! The exact same bug repeats on counts `19–24` (`dimFrom = 22`), dropping the bar for `22` (`over`) and `23` (`knee`).
- **Effect:** On counts `13–15` and `19–21`, the dimmed preview pills `+ space` and `+ →` float under blank empty air on row 2, and count `23` (`knee`) shows nothing at all in row 2 until the window shifts. A first-time player reads this as "let go of ↓ after 15 (or 21), then tap space/→ alone," causing an immediate hang.
- **Mend:** In `chapter3-phrase.js:589`, add `&& n !== dimFrom` so a hold crossing the `dimFrom` seam starts a dimmed continuation pill on `dimFrom`.

### 4. Premature lookahead verdicts contradict the currently lit red count
- **Stills:** `08-mooring-lean-early-verdict.jpg`, `14-mooring-down-wind-and-verdict.jpg` (right), `19-mooring-noor-early-release-c23.jpg`
- **Cause:** `play/src/chapter3-phrase.js:558-571` (`saying()`) immediately advances to `this.next()` the moment the current count's `got[n]` flips to `1` — missing chapter two's `if (!this.hang && this.c < n - .75)` lookahead guard (`play/src/phrase.js:138`).
- **Effect (three player traps):**
  1. On `mooring-lean` count `7` (`08-mooring-lean-early-verdict.jpg`), the moment `7` turns red (`hold space`), the verdict already says `"Let go of space."` (Note also that `mooring-lean` runs straight past 7 on the fixed `LEARN3` clock rather than letting the player hold 7 as long as they want before Noor opens her hand, as `plan.md:165` described.)
  2. On `mooring-down` count `15` (`14-mooring-down-wind-and-verdict.jpg`, right), while `15` is lit red (`down`), the verdict already says `"Keep holding ↓, press space."` — a full count before 16. Pressing `space` then falls outside `Math.abs(this.c - 16) <= 0.55` (`chapter3-phrase.js:224`) and is silently ignored.
  3. On `mooring-noor` count `23` (`19-mooring-noor-early-release-c23.jpg`), while `23` is lit red (`knee`, still holding `↓`), the verdict already tells the player `"Let go of ↓, and press ↑."` Obeying causes an early-release hang on count 23.
- **Mend:** Port `phrase.js:138`'s `if (!this.hang && this.c < n - .75)` guard into `chapter3-phrase.js:559` so while the current count is still active, `saying()` keeps confirming the active hold (`Keep holding ↓.` / `Keep holding space.`) until ~0.75 counts before the next input window opens.

### 5. Rope round (`mooring-rope`) and `mooring-down` wind-in: hand IK wiped every frame, rope drags on floor, Noor stays upright
- **Stills:** `03-rope-hands-and-sag.jpg`, `14-mooring-down-wind-and-verdict.jpg` (left)
- **Causes:**
  1. **Frame-order overwrite (`chapter3-rope.js:122, 135-136, 179, 182-186` vs `clip.js:63-67`):** `b.step(dt)` resolves `b.hands` and `b.want.lean` into `b.pose` *before* `w.dancing(dt)` runs. Inside `Rope.update()`, `stride(w, nb, ...)` and `stride(w, b, ...)` overwrite `nb.pose` and `b.pose` straight from `berit-stand`/`berit-walk`, wiping out the hand-grip IK, Noor's warning raised finger (`fingerUp`, line 185), and Noor's counter-lean (`nb.want.lean = -.24`, line 135) every single frame before drawing! Both women hold the rope at their hanging thigh/groin (`03-rope-hands-and-sag.jpg`, left), and on the lean (`03-rope-hands-and-sag.jpg`, right), Berit leans back in frame `1747` while Noor stands bolt upright with both hands by her hips.
  2. **Sag clamps to the floor even when within target distance (`chapter3-sets.js:248, 258`):** With hanging hands at `y ≈ 0.75 m` and `L = 4.2 m`, even at `d = 0.94 L` (`3.95 m`) `sqrt(L² - d²) * 0.48 = 0.69 m` drops the midpoint right to `floorY = 0.03 m`, so the rope visibly lies flat on the coal belt while the game considers it "off the ground."
  3. **`mooring-down` wind-in (`chapter3.js:383, 479, 487-488`):** Noor stands passively with `nb.hands = { l: null, r: null }`, so the rope runs out of her hanging right hip to Berit's pelvis, and the waist coils draw as three flat horizontal beige strokes pasted across Berit's shorts (`14-mooring-down-wind-and-verdict.jpg`, left).
- **Mend:** Apply arm/lean IK *after* `stride()` inside `dancing()` (the same post-pass pattern `reachPost` already uses at `chapter3.js:396-411`, or give Noor frame `1747` mirrored on `tautLean`), anchor `ropePoints()` at waist/chest grip height (`y ≈ 1.05 m`), and tighten `drawRope` sag coefficient (e.g. `* 0.25` when `d >= 0.88 * len`) so "clear of the ground" looks clear on screen.

### 6. Abrupt teleports, invisible-Noor blink on `mooring-out`, body overlaps, and Berit's frozen-leg sideways skate
- **Stills:** `04-belt-overlap-after-rope.jpg`, `06-mooring-out-noor-vanish.jpg`, `09-ship-horn-stale-aim-and-walk.jpg`, `10-cab-egg-cup-on-glass.jpg`
- **Summary (full jump/overlap inventory in Question (c) below):**
  - **Six unmasked Noor teleports (0.88 m to 3.44 m)** at the start of every non-rope round (`out/c3-hitch.json` `jumps`). Worst is `mooring-out` (**3.44 m**, `[8.47, 2.98] -> [11.65, 1.67]`): because `wear3` (`chapter3-clip.js:88-89`) snaps `b.x = at.x` immediately while blending `b.pose` from `x = 8.47`, Noor's blended body sits **outside `Drawn`'s 2.9 m off-screen box (`world.js:176`) and turns completely invisible for ~0.2 s** while her speech bubble floats over empty concrete (`06-mooring-out-noor-vanish.jpg`).
  - **Standing inside each other:** Walking to `@belt` (`x = 8.80`) right after `mooring-rope` walks Berit directly inside Noor where she stopped (`x = 8.91`, `dist = 0.112 m`, `04-belt-overlap-after-rope.jpg`). In `crane-cab`, walking to `egg-cup` clips Noor's seated knees (`dist = 0.47 m`) and parks Berit directly on the glass floor (`10-cab-egg-cup-on-glass.jpg`) right next to `KNEE: I'm not standing on that.` At `mooring-decision`, `@belt` stands `0.44 m` against Noor (`22-decision-envelope-still-held.jpg`).
  - **Berit skates 2.28 m sideways with frozen legs** in `mooring-noor-restored`: `chapter3-watched.js:74-76` linearly slides `b.x` and `b.z` without calling `stride()`.
  - **One-frame coat/boots pop** with no cut when entering `mooring-out`, leaving `mooring-lean` (`09-ship-horn-stale-aim-and-walk.jpg`), and on `"Boots off, then."` (`chapter3.js:166, 296-305`), unlike `lights-out` which cleanly uses `w.cut`.
  - **`ship-horn` contradiction:** The ink line says `"Noor is already on the ladder."` while Noor strolls 7 m across the belt (`09-ship-horn-stale-aim-and-walk.jpg`) and blinks out of existence (`N.gone = 1`) at the bottom (`chapter3.js:176`).

### 7. Crane cab staging (`box-swings` & `knuckles` off-screen) and `fingers-fall` stick-figure inset
- **Stills:** `10-cab-egg-cup-on-glass.jpg`, `11-cab-box-swings-offscreen.jpg`, `12-cab-fingers-fall-inset.jpg`
- **Causes & effects:**
  - `chapter3.js:424` does not pan the camera toward Noor or the glass floor on `box-swings` or `knuckles`. If the player inspects `noor-envelope` and `binoculars` (or inspects `egg-cup` first and `noor-envelope`/`binoculars` second — true in two of our three full runs!), **both Noor and the swinging red box under the glass floor are completely off-screen to the left** during `box-swings` and `knuckles` (`11-cab-box-swings-offscreen.jpg`, left).
  - Even when Noor is in frame (`11-cab-box-swings-offscreen.jpg`, right), `handsOff` (`chapter3.js:367`) holds her hands at `[.18, .98, ±.22]`, visually inches from the lever knobs `[.34, .88, ±.15]` so she barely looks off the controls; and `knocking` (`chapter3.js:365`) taps `[.28, .96, -.22]` near the levers instead of reaching to the window frame.
  - `drawFingersFall` (`chapter3-sets.js:277-310`, `12-cab-fingers-fall-inset.jpg`) pastes a flat beige rectangle (`#e8dec6`) right across Berit's head and shoulders containing three bare black matchsticks with no hand or palm silhouette.
- **Mend:** Pan the cab camera to frame Noor + glass floor when `box-swings` / `knuckles` fire (or shift `egg-cup` slightly right of the glass edge so Berit stays off the glass), raise `handsOff` hands visibly up/back (e.g. chest/shoulder height, open palms), and replace the floating box of sticks in `drawFingersFall` with either an anchored window-sill detail corner clear of Berit's head or a proper hand/wrist silhouette.

### 8. Remake ending: both Berit and the bollard cropped off-screen, rigid stick rope, off-screen Noor at `lights-out`, and buried helmet
- **Stills:** `25-ending-remake-crop-and-rope.jpg`, `26-ending-remake-lights-out-and-helmet.jpg`
- **Causes & effects:**
  - In `mooring-noor-remade` (`chapter3-watched.js:121-150`, `25-ending-remake-crop-and-rope.jpg`), the camera centers on Noor (`x ≈ 10.1`), cropping **both** Berit (`x = 5.4`, off-screen left) **and** the iron bollard (`x = 13.5`, off-screen right). The player never sees the rope tied to the bollard — it just disappears off the right edge.
  - After frame `1762` (`chapter3-watched.js:149`), `drawRope(..., slackOnFloor = true)` clamps every interior point linearly to `floorY = 0.03` (`chapter3-sets.js:258`), turning the dropped rope into a **ramrod-straight rigid broomstick** lying across the belt (`25-ending-remake-crop-and-rope.jpg`, right). Worse, `chapter3.js:496` pushes `drawRope` at fixed `z = 3.5`, drawing it **in front of** Noor's body and feet even when she dances closer to the camera.
  - At `lights-out` in Remake (`26-ending-remake-lights-out-and-helmet.jpg`), Berit stays where `mooring-noor-remade` parked her (`x = 5.4`), so **Noor (`x ≈ 10.3`) is completely off-screen right** for the entire closing exchange (`"Piet was. I was looking at him..."`, `"And bring your door on Saturday."`).
  - Once `X.helmetOff = 1`, `chapter3-sets.js:43, 205-218` draws Noor's discarded white hard hat at `crate.y = Y(795) = (780 - 795) / 160 = -0.094 m` (**below ground level!**). It peeks out buried at the bottom of the crate instead of resting on top (`26-ending-remake-lights-out-and-helmet.jpg`, left of Berit).
- **Mend:** Move Berit closer in `mooring-noor-remade` (around `x = 7.4`) or widen framing, give `slackOnFloor` a gentle lateral S-curve in `z` instead of a ruler-straight line, depth-sort the rope using Noor's `z` rather than hardcoded `3.5`, walk/place Berit and Noor together inside `lights-out`'s `w.cut`, and fix `crate.y` in `chapter3-sets.js:43` to sit on the crate lid (around `+0.48 m`, not `Y(795)`).

### 9. Smaller UI, staging, and polish defects
- **Title page shows Berit instead of Noor (`01-title-berit-portrait.jpg`):** `chapter3.js:226` sets `OPEN.chapter` and `OPEN.other` but never sets `OPEN.face` (and `repo/play/art/front/` has no `noor.webp` cutout yet), so chapter three's cover card reuses Berit's portrait.
- **Two stale `NOW:` aim bars:** `story/chapter3.ink:46-84` keeps `"Keep the rope straight between you and Noor..."` visible throughout `mooring-short` (`05-mooring-short-bubbles-and-aim.jpg`, left); `story/chapter3.ink:94-110` keeps `"Lean on Noor's wrist..."` visible throughout `ship-horn` and climbing the ladder (`09-ship-horn-stale-aim-and-walk.jpg`). Add `# aim:` tags on `mooring-short` and `ship-horn`.
- **Speech cards & barks:**
  - `#said` overlaps the active dancers in `mooring-short` (`05-mooring-short-bubbles-and-aim.jpg`, right) and `mooring-again` (`16-mooring-again-behind-and-claw.jpg`, left).
  - Floating body-voice slips print raw `"HANDS: "` / `"KNEE: "` prefixes (`27-wrong-key-probes.jpg`), and unstyled journal barks print raw `"Noor: ..."` with no speaker header (`03-rope-hands-and-sag.jpg`, `27-wrong-key-probes.jpg`).
  - **`KNEE: THAT WAS ME. YOU'RE WELCOME.`** (`chapter3-phrase.js:69`, `off2`) fires on a *wrong key* in `mooring-again` (`27-wrong-key-probes.jpg`, bottom-left) and on an *early release* (`30-reload-mid-round.jpg`, left) — a triumphant line firing when the player just fumbled.
  - **`envTimer`** (`chapter3.js:354`, 3.5 s) leaves Noor still holding out the envelope while the decision choices are on screen (`22-decision-envelope-still-held.jpg`).
- **`Leave` ending details (`24-ending-leave-in-rope-and-counts.jpg`):** Noor's watching spot (`O.x + 2.4 = 12.50 m`, `chapter3-watched.js:95`) puts her feet dead center inside the coiled rope on the concrete (`at.rope = 12.60 m`, `chapter3-sets.js:45`). At the bottom edge, the two non-active neighbor count numbers (`#968b78` at `alpha 0.45`, `chapter3-watched.js:114`) almost vanish against the dark rubber belt border.
- **Closing card overlaps Berit (`23-ending-restore-clean.jpg`, `24-ending-leave-in-rope-and-counts.jpg`):** In all three endings, `#close` sits centered right on top of Berit walking out along the right edge of the quay.
- **Figure accessories:** Noor's white hard hat draws as a flat sideways clam-shell wedge in rear/side turns (`05-mooring-short-bubbles-and-aim.jpg`), and her hair claw floats slightly off the back of her head when pitched forward in `mooring-again` (`16-mooring-again-behind-and-claw.jpg`, right).
- **`PRESS=1` leftover hold wording (`28-press-once-mode.jpg`):** `chapter3-rope.js:231-232` still prints `"Keep holding space to lean."` and `chapter3-post.js:217` still prints `"Holding her wrist. Let go on 8."` when `TUNE.pressMode` is enabled.
- **Journal scroll on reload (`29-reload-between-rounds.jpg`):** Reopening `?ch=3` restores every journal line cleanly, but does not auto-scroll `#book` to the bottom line (stopped three lines above the active line in Reload 1).

---

## Brief Question (a): The ladder & strip at viewing size

### Is two keys at once a fair step up from chapter two's two holds and two taps?
**Yes — it is a genuine, well-judged rung three.** Holding `↓` ("stay down on the floor") while tapping `+ space` (leg up) and `+ →` (turn over) is physically intuitive, comfortable on one hand (`↓` + `→` on arrow keys, `space` on thumb) or two hands (`S` + `D` + `Space`), and plays cleanly in both hold mode and `PRESS=1` press-once mode. The two-track strip makes the simultaneous structure visible at a glance (`15-mooring-down-two-keys-clean.jpg`).

### Does the chapter open with a round as plain as chapter two's first and end on its hardest?
**Almost, with two real caveats:**
1. **Opening (`mooring-rope`, then `mooring-out`):** `mooring-rope` opens the chapter without counts (left/right + space lean), which is gentle in concept — though the broken hand IK and floor-dragging rope undermine its first impression. The first counted round, `mooring-out` (`07-mooring-out-strip-plain.jpg`, counts 1–6: `↑`, `space`, `→`, then `hold ←` for 4–6), is clean and single-key, but **slightly busier at the start** than chapter two's opening (`herring-rise`: `↓`/`↑` holds, or `herring-across`: one 5-count `→` hold + let go) because counts 1–2–3 demand three different single-count taps back-to-back before the first hold.
2. **Hardest round is penultimate, not last:** The chapter's hardest round is **`mooring-noor`** (round 6 of 7: all 24 counts at full `0.8 s` speed, two-key holds on counts `15–17` and `20–23`, rolling 6-count window). The actual final round, **`mooring-post`** (round 7 of 7), is a 1-key dramatic turn (`hold space` on 7, pulled out of your hand before 8). Dramatically, ending on `mooring-post` is right — it delivers the chapter's emotional reveal — so the ladder peaks on the penultimate round by design, worth stating plainly.

### Where a first-time player would be lost
1. **`mooring-noor` counts `13–18` and `19–24` (`17-mooring-noor-missing-bar-c13.jpg`, `18-mooring-noor-missing-bar-c20.jpg`):** The missing `hold ↓` bar across `dimFrom` actively misleads the player into releasing `↓` before counts `16` and `22`.
2. **Early verdicts (`08-mooring-lean-early-verdict.jpg`, `14-mooring-down-wind-and-verdict.jpg`, `19-mooring-noor-early-release-c23.jpg`):** Telling the player `"Let go of space."` on `7`, `"press space."` on `15`, and `"Let go of ↓, and press ↑."` on `23` while those counts are still lit red punishes anyone who reads the bottom line literally.
3. **Music tempo drift in all four learning rounds:** Listening to the `0.8 s` music pulse while the visual strip advances at `1.067 s` breaks rhythmic anticipation in `mooring-out`, `mooring-lean`, `mooring-down`, and `mooring-again`.
4. **`mooring-down` wind-in (`14-mooring-down-wind-and-verdict.jpg`, left):** The wind-in (`hold ←`, then let go of `←`, then hold `→`) has no progress meter or count cue — just `"Winding in..."` — and switches abruptly into `ready` after 1.8 s.
5. **`mooring-post` counts `1–5`:** After pressing `space` to start, Noor dances counts `1–5` (4 full seconds) while the strip only starts at `6 coming`, giving no indication which count Noor is on until `6` lights up.

### Strip at viewing size (`1440×860` and `1100×660`)
Measured from live DOM boxes (`out/c3-deep.json` and `out/c3-extra.json`; `20-strip-at-1100x660.jpg`):

| Viewport | Round | Stage (px) | `#how` box (px) | `% of stage H` | `#steps3` (px) | Horizontal clip / cell overflow |
| --- | --- | --- | --- | --- | --- | --- |
| `1440×860` | `mooring-out` | `1051×860` | `519×158` | 18.4% | `484×91` | None (0 overflow) |
| `1440×860` | `mooring-lean` | `1051×860` | `678×159` | 18.5% | `643×92` | None (0 overflow) |
| `1440×860` | `mooring-down` | `1051×860` | `781×209` | **24.3%** | `746×118` | None (0 overflow) |
| `1440×860` | `mooring-again` | `1051×860` | `647×184` | 21.4% | `611×117` | None (0 overflow) |
| `1440×860` | `mooring-noor` (run) | `1051×860` | `691×184` | 21.4% | `656×118` | None (0 overflow) |
| `1440×860` | `mooring-post` | `1051×860` | `615×159` | 18.5% | `580×92` | None (0 overflow) |
| `1100×660` | `mooring-down` | `803×660` | `740×208` | **31.5%** | `706×118` | None (0 overflow) |
| `1100×660` | `mooring-noor` | `803×660` | `690×158` | 23.9% | `656×93` | None (0 overflow) |
| `1100×660` | `mooring-post` | `803×660` | `614×158` | 23.9% | `580×92` | None (0 overflow) |

Every count label, pill bar, `+ space` / `+ →` badge, and move word fits cleanly at both sizes with **zero clipping and zero cell overflow**. The only tight spot is `mooring-down` at `1100×660` (`20-strip-at-1100x660.jpg`, left), where the two-line instruction paragraph pushes `#how` to `208 px` tall (**31.5%** of the `660 px` stage), though Berit and Noor stay clearly visible below it. Trimming `mooring-down`'s `HOW` line (`chapter3.js:236`) to fit on one line saves ~26 px.

---

## Brief Question (b): Repetition — every showing and playing of Mooring

| # | Scene / ID | Kind | Who dances | Frames (Counts) | Keys (or none) | What is new that time |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `mooring-rope` (quay) | Played (`rope`) | Berit + Noor on 4.2 m / 2.1 m rope | Held frame `1747` on final lean (~18 s) | `←` / `→` (+ `Shift`), then `space` lean | Teaches weight/counter-tension and moving with Noor before any count exists. |
| 2 | `mooring-short` (quay) | Watched (`watched3`) | Noor solo (boots & helmet) | `1590–1836`, freeze `1836` (0.9 s), `1856–1868` (counts `1–10`, 9.2 s) | None | First look at Noor's half — and establishes her *edited* version that stops before falling. |
| 3 | `mooring-out` (quay) | Played (`phrase3`) | Berit + Noor beside her (`0.2 c` ahead) | `1590–1737` (counts `1–6`, `LEARN3`) | `↑`, `space`, `→`, `hold ←` (`4–6`) | First counted round; teaches threes 1–2 plain single-key. |
| 4 | `mooring-lean` (quay) | Played (`phrase3`) | Berit dancing; Noor as post (`7–8`) | `1738–1885` (counts `7–12`, `LEARN3`) | `hold space` (`7`), `let go` (`8`), hands off (`9–12`) | First wrist grip, first hands-off balance (counts `9–12`), first taste of Noor's version of count 8. |
| 5 | `fingers-fall` (cab) | Watched (`act`) | 2D fingers on window sill (7.8 s) | Abstract 2D diagram (no mocap frames) | None | First visual reveal of the forgotten fall after Noor's knuckles tap threes. |
| 6 | `mooring-down` (quay 2) | Played (`phrase3`) | Berit barefoot; Noor watching | Wind `1917→1866`, then `1886–2034` (counts `13–18`, `LEARN3`) | `hold ←` wind; `hold →` (`13–14`), `hold ↓` (`15–17`) + `space` (`16`) + `→` (`17`), `↑` (`18`) | First floor fall, barefoot, wind-in, and **introduces rung 3 (two keys at once)**. |
| 7 | `mooring-again` (quay 2) | Played (`phrase3`) | Berit leading; Noor mirroring `0.8 c` behind (helmet off) | `2035–2182` (counts `19–24`, `LEARN3`) | `hold →` (`19`), `hold ↓` (`20–23`) + `space` (`21`) + `→` (`22`), knee (`23`), `↑` (`24`) | Second deeper fall (`19–24`), Berit now teaching Noor (`pupil`), adds held knee recovery (`23`). |
| 8 | `mooring-noor` (quay 2) | Played (`phrase3`) | Berit full 24; Noor as post (`7–8`) | `1590–2182` (counts `1–24`, `SUNG3` 0.8 s) | All 8 threes combined at full speed | First time all 24 counts join continuously at performance tempo (`0.8 s/count`), rolling 6-count strip. |
| 9 | `mooring-post` (quay 2) | Played (`post`) | Noor dancing `1–12`; Berit as post | `1590–1885` (counts `1–12`, `SUNG3`) | `space` to start; `hold space` (`7`), `let go` (`8` — pulled out at `1760`) | **Role reversal & dramatic twist:** Noor pulls her own wrist out before 8 while Berit's fist stays shut. |
| 10 | `mooring-wrist-again` *(optional)* | Watched (`watched3`) | Noor + Berit (if `"Hold her wrist again"` chosen) | `1744–1787` (counts `7–8`, 2.3 s) | None | Tight 2.3 s proof replay of frame `1760` wrist slip. |
| 11 | Ending dance *(1 of 3)* | Watched (`watched3`) | **Restore:** Noor `1–24` + Berit post; **Leave:** Berit arm out 24 counts; **Remake:** Noor `1–24` on bollard rope (`9–18` at `2/3` speed) | `1590–2182` (`20.4 s` / `19.4 s` / `23.4 s`) | None | The chapter's chosen resolution rendered live on the belt. |

**Verdict on repetition:** Chapter three is **far tighter than chapter two** — every quarter of the 24-count dance (`1–6`, `7–12`, `13–18`, `19–24`) is played **only once** while learning, then assembled once at full speed (`mooring-noor`). Nothing repeats an entire teaching round like chapter two's three Herring runs.

**Three showings that can be shortened without skipping a single frame of the dance in play:**
1. **`mooring-post` (showing #9, `chapter3-post.js:11-17, 130-140`):** By round 7, the player has already seen counts `1–5` three times (`mooring-short`, `mooring-out`, `mooring-noor`). Standing motionless for 4 full seconds (counts `1–5`, off the strip!) before `6 coming / 7 wrist`, and then standing through `9–12`, feels like dead air. Start Noor at **count 4 or 5** (`frame3(4)`/`frame3(5)`) and end cleanly at **count 10** — trimming ~5.5 seconds of waiting while keeping the entire approach, grip (`7`), slip (`1760`), and stunned aftermath (`8–10`).
2. **`mooring-rope` (showing #1, `chapter3-rope.js:90-108`):** Six scripted back-and-forth legs (~18 s) before the stop-and-lean feel one leg too long, especially while the rope IK is stiff. Trimming to 4 legs (full length out-and-back, fold in half, one fast out-and-back, stop-and-lean = ~11–12 s) lands the exact same lesson crisply.
3. **`mooring-short` (showing #2, `chapter3-watched.js:27-30`):** Trim the static 0.9 s freeze on frame `1836` to ~0.4 s (and fix the stale aim bar). Keep all five `phrase3` rounds (`out`, `lean`, `down`, `again`, `noor`), `fingers-fall` (once redesigned), and optional `mooring-wrist-again` (at 2.3 s it earns its keep).

---

## Brief Question (c): Anything abrupt (jumps, cuts, standing in somebody)

Measured directly on the chip across a full painted Restore play with `c3-audit.cjs` (`out/c3-hitch.json`):

### Unmasked single-frame teleports (`jumps`, > 0.20 m with no `w.cut`)
| Time (`wt`) | Who | Distance | From → To `(x, z)` | Moment / Cause |
| --- | --- | --- | --- | --- |
| `38.33 s` | **Noor** | **3.44 m** | `[8.47, 2.98] → [11.65, 1.67]` | Start of `mooring-out` (`chapter3-clip.js:88-89`). **Worst jump:** Noor clips outside `Drawn`'s 2.9 m box and blinks invisible (`06-mooring-out-noor-vanish.jpg`). |
| `50.88 s` | **Noor** | **0.88 m** | `[9.71, 2.37] → [9.30, 3.15]` | Start of `mooring-lean` (`postSpot` snap with no walk or cut). |
| `90.15 s` | **Noor** | **1.20 m** | `[10.38, 2.50] → [11.58, 2.57]` | Start of `mooring-down` (`postBack` snap). |
| `98.61 s` | **Berit** | **0.26 m** | `[8.37, 3.03] → [8.22, 2.81]` | `mooring-down` transition from `wind` to `ready` (`clip3` root offset snap). |
| `107.38 s` | **Noor** | **0.92 m** | `[11.53, 2.52] → [10.62, 2.40]` | Start of `mooring-again` (`pupil` spot snap). |
| `116.13 s` | **Noor** | **2.56 m** | `[11.71, 2.27] → [9.30, 3.15]` | Start of `mooring-noor` (`postSpot` snap across the belt). |
| `136.99 s` | **Noor** | **1.49 m** | `[11.53, 2.57] → [10.10, 2.15]` | Start of `mooring-post` (belt origin snap). |

*(Five transitions DID use `w.cut` cleanly: entering `mooring-rope`, `mooring-short`, `mooring-wrist-again`, `mooring-noor-restored`, and `lights-out`. Adding a brief `goes3` walk or a short `w.cut` at `Phrase3`/`Post` start would remove all six Noor teleports.)*

### Standing inside somebody (`overlaps`, `< 0.48 m`)
- **Post-rope `@belt` (`wt = 27.28 s`, `dist = 0.112 m`, `04-belt-overlap-after-rope.jpg`):** `mooring-rope` ends with Noor at `[8.91, 3.23]`, right on top of `spots.belt` (`x = 8.80`). Choosing `"Watch Noor's half"` walks Berit straight through Noor.
- **Cab `egg-cup` (`wt = 70.00 s` & `73.05 s`, `dist = 0.47 m`, `10-cab-egg-cup-on-glass.jpg`):** Walking from the hatch to `egg-cup` brushes seated Noor's knees and places Berit's feet on the glass floor.
- **Return from cab into `mooring-down` (`wt = 93.57 s`, `dist = 0.474 m`):** Consequence of Bug #1 — Berit walks from `x = 16.38` straight past/through Noor (`x = 11.58`) to reach the belt cross.
- **`mooring-decision` at `@belt` (`wt = 158.48–162.48 s`, `dist = 0.444 m`, `22-decision-envelope-still-held.jpg`):** Berit stands 44 cm from Noor (`[8.80, 2.72]` vs `[8.36, 2.72]`) during the final decision.

### Other abrupt cuts / motion breaks
- **One-frame coat/boots pop** (entering `mooring-out`, exiting `mooring-lean` in `09-ship-horn-stale-aim-and-walk.jpg`, and on `"Boots off, then."` — `chapter3.js:166, 296-305`).
- **Frozen-leg 2.28 m sideways skate** by Berit after count 9 in `mooring-noor-restored` (`chapter3-watched.js:74-76`).
- **`ship-horn` pop-out:** Noor walks across the belt and disappears (`N.gone = 1`) on arrival at the ladder foot (`chapter3.js:176`).

---

## Three previously unrun checks (with exact results)

*(Full verbatim stdout copied in `out/notes.md`.)*

### 1. Wrong key in every round (`WRONG=1` + `c3-wrong.cjs`)
- **Stock `WRONG=1`** (`node run.mjs tool WRONG=1 play/tools/drive3.cjs ...`): Completed cleanly in 213 s with `walked by itself []`, `errors []`, `state {"sure_mooring_noor":0.9,"mooring_noor":"restore","envelope":"taken","saw_eggcup":true,"over":true}`.
  - **Driver gap found:** Stock `drive3.cjs:212` only checks `if (n === 1 || n === 16 || n === 21)` — and count `1` already has `got[1] = 1` upon `wait → run`! So stock `WRONG=1` only fired **3 of 7 rounds**: `mooring-down c=16`, `mooring-again c=21`, and `mooring-noor c=16` (each showed `Wrong key. Hold ↓, and press space.`, `rounds` wrong counts `[0, 0, 0, 1, 1, 1, 0]`).
- **Full 7-round wrong-key run (`c3-wrong.cjs`, `out/c3-wrong-all.json`, `27-wrong-key-probes.jpg`):** Fired 9 probes across rounds (`over: true, errs: []`):
  - `mooring-rope` (`ArrowUp + Space` mid-walk): ignored cleanly; verdict stays `Keep the rope off the ground (← →).`
  - `mooring-out` c=2 (`ArrowDown`): `wrongs: 1`, verdict `Wrong key. Press space.`, round recovers cleanly.
  - `mooring-lean` c=10 (`ArrowLeft` attempted at `c >= 9.8`): **engine edge case** — `chapter3-phrase.js:396` marks `got[10] = 1` early at `d >= -0.35` (`c >= 9.65`), so an `early-foot` test must press before `c = 9.65` (or on `c = 9.2`).
  - `mooring-down` c=16 (`ArrowLeft` while holding `↓`): `wrongs: 1`, verdict `Wrong key. Hold ↓, and press space.`
  - `mooring-down` c=17 (`ArrowRight` **without** holding `↓`): `wrongs: 2`, verdict `Hold ↓ while you press →.`, enters clean `early` hang on `down`, recovers cleanly when `↓` + `→` pressed (`27-wrong-key-probes.jpg`, top-right).
  - `mooring-again` c=21 (`ArrowLeft` while holding `↓`): `wrongs: 1`, verdict `Wrong key. Hold ↓, and press space.` — **bug caught:** fires `KNEE: THAT WAS ME. YOU'RE WELCOME.` (`27-wrong-key-probes.jpg`, bottom-left).
  - `mooring-noor` c=2 (`ArrowDown`) & c=16 (`ArrowLeft`): `wrongs: 2`, verdicts `Wrong key. Press space.` and `Wrong key. Hold ↓, and press space.`, fires `EAR: Eight threes. Keep going.`, recovers cleanly.
  - `mooring-post` c=7 (`ArrowUp`) & c=9 (`ArrowLeft` after slip): c=7 safely waits on `Hold space: your hand closes.`; c=9 triggers `Stay still. Posts do not step after her.` + journal bark `Noor: You've stepped after me. Posts don't.` (`27-wrong-key-probes.jpg`, bottom-right).

### 2. Press-once setting (`PRESS=1`, `28-press-once-mode.jpg`)
- Run via `node run.mjs tool PRESS=1 play/tools/drive3.cjs ...`: Completed cleanly in 212 s with all 7 rounds passing (`hung ""`, `wrongs 0`, `sure_mooring_noor: 0.9`, `walked by itself []`, `errors []`).
- Strip pills drop `"hold "` cleanly (`←`, `↓`, `space`), two-key chords work via press-once toggle (`↓` toggled on, then tap `space` / `→`, verdict `With ↓, press space.`), and `mooring-down` wind-in auto-releases `virtual.left` at `wind >= 1` (`chapter3-phrase.js:322`).
- **Two minor copy leaks found (`28-press-once-mode.jpg`):** `chapter3-rope.js:231-232` still displays `"Keep holding space to lean."` and `chapter3-post.js:217` still displays `"Holding her wrist. Let go on 8."` under `PRESS=1`.

### 3. Saved game reopened in the middle at plain `?ch=3` (`c3-reload.cjs`, `out/c3-reload.json`)
Played from `?chapter=3` into `floor`, then reloaded at the plain `?ch=3` URL (no `chapter=3` and no `from=`) at **three** places, finishing to `over: true, errs: []`:

| Point | Before reload | After reload at `?ch=3` | Match? |
| --- | --- | --- | --- |
| **1. Floor, between rounds** (`29-reload-between-rounds.jpg`) | `crane-quay`, Berit `x=9.458`, Noor `x=11.58`, `coat:0, shoes:0`, `visit2:1, bare:1`, line `"And what does Piet do, while I'm down there?"` | `hadOpen: false`, `crane-quay`, Berit `x=9.458`, Noor `x=11.58`, `coat:0, shoes:0`, `visit2:1, bare:1`, same line, `0 errs` | **Pass** *(note: `#book` scroll sits slightly above bottom line)* |
| **2. Inside `mooring-again`** (`30-reload-mid-round.jpg`) | `bout: mooring-again (run, c=20.76)`, `coat:0, shoes:0`, `bare:1, helmetOff:1` | `hadOpen: false`, `bout: mooring-again (ready, c=19)`, Berit `x=8.926`, Noor `x=10.616`, `coat:0, shoes:0`, `bare:1, helmetOff:1`, `0 errs` | **Pass** (restarts the active round cleanly at `ready` on count 19 with helmet on crate) |
| **3. Inside `mooring-noor`** (`31-reload-mid-noor.jpg`) | `bout: mooring-noor (run, c=10.63)`, `coat:0, shoes:0`, `bare:1, helmetOff:1` | `hadOpen: false`, `bout: mooring-noor (place, c=1)`, Berit `x=8.223`, Noor `x=9.3`, `coat:0, shoes:0`, `bare:1, helmetOff:1`, `0 errs` | **Pass** (restarts cleanly at `place` on count 1, finishes chapter to closing card, `over: true, errs: []`) |

---

## Frame times (`FPS=1` + hitch audit)

*(Reminder: another job shared the Mac's graphics chip during all timing runs.)*

Stock `FPS=1` whole chapter painted (`drive3.cjs`, no screenshots, `[medianFps, framesOver20ms, worstMs, seconds]`):

```json
{
  "blank": [121, 0, 9, 0],
  "crane-quay": [120, 52, 183, 87],
  "crane-quay:mooring-rope": [123, 25, 33, 18],
  "crane-quay:mooring-out": [126, 5, 29, 12],
  "crane-quay:mooring-lean": [123, 3, 24, 8],
  "crane-cab": [120, 2, 49, 28],
  "crane-quay:mooring-down": [124, 2, 24, 17],
  "crane-quay:mooring-again": [128, 0, 15, 8],
  "crane-quay:mooring-noor": [128, 0, 17, 21],
  "crane-quay:mooring-post": [128, 0, 17, 12]
}
```

Un-screenshotted `c3-audit.cjs hitch` run (quieter chip window):
- `crane-quay`: `[120, 3, 67, 77]` (worst **66.8 ms** on `"Boots off, then."`)
- `crane-cab`: `[120, 1, 50, 22]` (worst **50.0 ms** on room switch into cab)
- `crane-quay:mooring-rope`: `[120, 1, 25, 18]`
- `mooring-out`, `mooring-lean`, `mooring-down`, `mooring-again`, `mooring-noor`, `mooring-post`: **120 fps, 0 frames > 20 ms**, worst **9–17 ms**.

---

## Two known small things

### 1. Noor's faded orange jacket is too near her skin colour from far off (`02-noor-jacket-vs-skin.jpg`)
- **What the eye and measurements show:** In `play/src/chapter3-people.js:26-29`:
  - `flesh: pal('#6e442c', '#b47c54', '#d8a77f')`
  - `shirt: pal('#7d4f32', '#be7f4f', '#dca678')`
  - Measured in CIE Lab, the Euclidean perceptual distance between her skin and her jacket is **ΔE = 5.9 (shadow), 6.0 (midtone), and 4.1 (highlight)** — their midtones are `(180, 124, 84)` vs `(190, 127, 79)`. Under warm amber quay lighting, with `drawJumperCollar` disabled in side profile (`F.fwd[2] < 0.20`) and during **all** dance clips (`b.clip3`, `chapter3-people.js:79`) and no cuff break at the wrists, Noor reads from afar as monochromatic tan from chin to knuckles (`02-noor-jacket-vs-skin.jpg`, middle and right).
- **What I would do:**
  1. Shift `shirt` and `over` in `chapter3-people.js:28-29` toward a weathered rust / terracotta work-jacket orange with distinct red-orange chroma — e.g. `pal('#853816', '#c95e28', '#e38c52')` (shown in the rightmost swatch of `02-noor-jacket-vs-skin.jpg`). That keeps the faded workwear feel of `noor.webp` without going hi-vis neon, while jumping midtone skin-to-jacket separation from **ΔE 6.0 to ~32**.
  2. Keep the dark charcoal jumper neckline visible in profile and while dancing (remove the `if (b.clip3)` / `F.fwd[2] < 0.20` bailouts in `drawJumperCollar` at `chapter3-people.js:79`, or paint a thin dark crew-neck band around the neck joint), and add a subtle darker sleeve-cuff ring at `lWrist`/`rWrist` so her hands separate cleanly from her sleeves.

### 2. The once-observed 333 ms frame between rounds on the quay
- **Exact root cause proven by WebGL2 instrumentation (`out/c3-hitch.json:119-133, 217-248`):**
  - At `wt = 89.99 s`, on the exact line `"Boots off, then. If it's a spin, wind yourself up in the rope, and I'll pull."` (right between returning from the cab and starting `mooring-down`), `chapter3.js:166` flips `S.bare = 1`.
  - On the next paint frame, `chapter3.js:448-450` sees `key = 'NoorBare'` and executes `F[key] ||= new Drawn(key, PEOPLE3[key].person)`.
  - That synchronously allocates **two brand-new WebGL2 contexts** (`glCount` jumps **`5 → 7`**: context #6 for `new Drawn('NoorBare', ...)` + context #7 for `new Tint()` inside `world.js:182` `lightFor(fig)`) and compiles all figure and tint shaders mid-frame!
  - In every single timing run, that exact frame is the chapter's worst spike: **66.8 ms** (`c3-hitch`), **50.1 ms** (`c3-deep`), **183 ms** (`FPS=1`), and on a cold Metal shader cache easily accounts for **333 ms**. *(Smaller 42–50 ms spikes occur once each when entering `crane-cab` and returning to `crane-quay` as the backdrop images upload to the canvas.)*
- **What I would do (2-line fix, cuts WebGL2 contexts from 7 to 5):** In `chapter3.js:446-455`, keep **one** `Drawn` instance for Noor (`F.Noor ||= new Drawn('Noor', PEOPLE3.Noor.person)`) and switch `D.person` / `D.id` in place when `bare` toggles — exactly as `play/src/company.js:191` already does (`if (D.name !== key) { D.name = key; D.person = PEOPLE3[key].person; D.id = key; }`). Zero new WebGL2 contexts, zero mid-chapter shader compilation, zero stall on `"Boots off, then."`.
