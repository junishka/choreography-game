> **Passed on by the Mac chat that has C3, 30 December.** Gemini's own notes on building chapter four's second round. What I checked myself is in the mailbox entry of the same hour; the rest here is Gemini's word.

# Chapter four, round 2 (`mooring-wait`) alone — notes

## What was built

Implemented chapter four's second round, `mooring-wait` (frames 2278 to 2371, his counts 5 to 8), in chapter four's own files with `SHUT4 = true`, openable only via `?chapter=4` or `?chapter=4&from=wait`.

### New files (chapter four's own)
- `repo/play/build4.mjs` — compiles `repo/story/chapter4-alone.ink` into `window.MARKING_STORY_4` (and picks up any pictures placed in `repo/play/art/chapter4/` later), mirroring `build3.mjs`.
- `repo/play/src/chapter4-sets.js` — plain drawn stand-in of `piet-classroom`, sized from `design/chapter4/plan.md` section 9 and `design/chapter4/pictures.md` section 3:
  - Room width 9.09 m (`tall: [3.40, 1.55]`), back wall foot two thirds down the frame, quiet upper-left wall under the strip.
  - Dull-blue reading rug, 5.0 m by 2.2 m, spanning 7 to 62 in 100 of the width (`x` 0.64 to 5.64 m, `z` 1.20 to 3.40 m).
  - Paint cupboard standing at the right end of the rug (`x` 5.64 to 6.48 m, height 1.96 m) with coloured handprints of two sizes on its doors.
  - Seesaw plank (1.90 m long) on a red brick at the left end of the rug (`x` 0.70 to 2.60 m, `z` 2.25 m), drawn live each frame via `drawPlank()` with tilt, pre-bang weight wobble, bounce, and impact marks/dust puff. Bruno is heard and not painted: only the plank moves.
  - Background details from `pictures.md`: blackboard with Piet's chalk footprints `9 -> 11`, round wall clock at 4:10 with chair below, low child coat hooks (`P`), pattern squares, window onto the dark river and distant lit crane, desk with exercise books and egg cup, armchair facing the window, low table with upside-down small chairs, classroom door, two hanging lamps.
  - `drawFoldShade()` gently darkens the classroom while Berit is folded inside her arms and clears smoothly as she rises on count 5.
- `repo/play/src/chapter4-phrase.js` — rung-four call-and-response phrase engine (`Phrase4`, `kind: 'phrase4'`, `as: 'phrase'`), `listen4()`, `playPlankBang()`, and the two-row strip `strip4()`:
  - **Why wrapped in chapter four's own file:** chapter three's `Phrase3` (`chapter3-phrase.js`) starts a round off the player's own first key and runs a single row driven by the clock alone. `Phrase4` keeps the same half-count windows, wait-never-restart rule, and hold/tap/press-once handling, and adds an independent partner row (`plank`) and a call-driven entry (`callStep`: 0 hollow before the bang, 1 half-filled at the bang, 2 fully filled in warm ochre at "two", 3 crimson lit from half a count before her entry). The entry never lights from the clock alone.
  - **Round `mooring-wait`:** counts 5 to 8 (`5: hold ↓ hands`, `6: tap ↑ up`, `7: hold → run`, `8: hold → run`), frames 2278 to 2371 at `LEARN4 = 0.8 / 0.75 = 1.067 s` a count.
  - **Entry table (section 6, "from a stillness"):**
    - Within half a count (`b` in `[1.5, 2.5]`): she goes immediately, easing cleanly onto the partner's grid so count 7 meets the partner's next bang mark in column 5.
    - Early (`b < 1.5`, both before the bang and between the bang and its two): nothing moves on the timeline; she lifts her head a little (`peek`, 0.85 s) and folds again; remark `off1` (`Bruno: I haven't banged yet!`) fires once. An early key press never queues an automatic launch when the window opens.
    - Late (`2.5 < b < 6.0`): she goes on the next count (`Math.ceil(clock + 0.12)`); the partner's upper row moves on through column 4 and waits at its next mark (column 5, dashed waiting box) until her count 7 reaches it.
    - Nothing for four counts after the entry (`b >= 6.0`): remark `off2` (`Bruno: You missed it. I'll do another one.`) fires once, entry 5 returns to hollow, the plank lifts back up on its brick, and a second bang falls on the next bar (`callAt + 8.0`). Late costs a wait; nothing starts again.
  - **Plank bang sound (`playPlankBang`):** built directly with the existing WebAudio `AudioContext` (`sound.score.context`, respecting `TUNE.volume` and mute, changing nothing in `repo/score/`): broad wooden slap (bandpass noise at 760 Hz), sharp edge crack (1920 Hz), hollow floorboard thud (sine sweep 176 to 62 Hz), low-passed wooden resonance (triangle 124 to 84 Hz), and a quiet 62 ms lever bounce. Pre-bang weight shift uses the score's existing `chair` and `breath` sounds; bare-foot steps during counts 5 to 8 use `foot('boards')`, hands on the rug use quiet `thump`, and hands meeting the paint cupboard use quiet `patten`.
  - **Two-row strip (`#steps4`):** row labels `plank` and `you`; upper row shows `bang` marks in columns 1 and 5 with circular dots between them; lower row is set two columns to the right (columns 3 to 6).
- `repo/play/src/chapter4.js` — `SHUT4 = true`, `FROM4.wait`, `FOUR`, `tell4`, `before4`, `closing4`, `onward4`, `HOW['mooring-wait']` (`"Wait for the bang. Count two. Then hold ↓."`, and `"Then press ↓."` in press-once mode), coat-off and barefoot `wearing()` override in the classroom, `pose4()`/`wear4()` implementing the 2280 join with 8-frame blend, early head-lift `applyPeek()`, and last-6-frames cupboard braking `applyCupboardHands()` (0.70 m short of the cupboard door at `x = 5.64 m`, both hands flat against it).
- `repo/play/tools/drive4.cjs` — keyboard driver for `?chapter=4&from=wait` supporting modes `right`, `early`, `late1`, `late3`, `nothing`, `all`, plus `FPS=1`, `PRESS=1`, and screenshot capture.

### Every line touched outside chapter four's own files

Only two existing files were edited, with minimal hooks mirroring chapter three:

1. `repo/play/build.mjs` (2 lines):
   - Line 2: added `import { fourth } from './build4.mjs';`
   - Line 14: added `fourth(compile, at, path.join(out, 'data.js'), js); /* chapter four */`
2. `repo/play/src/main.js` (7 lines):
   - Line 4: added `import { FROM4, tell4, before4, strip4, closing4, onward4 } from './chapter4.js';`
   - Line 40 (in `before()`): added `{ const G4 = before4(l, w, took); if (G4) { gate = G4; return true; } }`
   - Line 53 (in `show()`): added `tell4(l, { tale, book, card: cardLine });`
   - Line 96 (in `closing()`): added `if (closing4(tale, sheet, again)) return;` and `{ onward4(tale); return; }` on `closing3`
   - Line 168 (in `step()`): added `strip4(w.bout, counting);`
   - Line 174 (in `FROM`): added `...FROM4,`
   - Line 186 (in `start()`): changed `after?.();` to `after?.(tale);` so `FROM4.wait` can advance `chapter4-alone.ink` cleanly to Bruno's plank without editing any ink file.

No held files were touched (`chapter3*.js`, `chapter2*.js`, `phrase.js`, `top.js`, `watched.js`, `world.js`, `clip.js`, `rise.js`, `lead.js`, `elbow.js`, `flock.js`, `story/*.ink`, `drive2.cjs`, `drive3.cjs`, `src/figure.js`, `tuning.js`, and all of `repo/score/` are byte-identical to `base/`).

## Measurement of the join at frame 2280

Measured directly from `repo/motion/motion.json` (`segments`: `[2183..2280)` and `[2280..2828)`):
- Raw pelvis at 2279: `(131, 167, -162)` mm; raw pelvis at 2280: `(-1688, 175, 10)` mm. Raw cut jump: `(+1.819, -0.008, -0.172)` m (1.827 m).
- After moving everything from frame 2280 on by the plan's offset `(+1.82, 0, -0.17)` m (`[+1820, 0, -170]` mm):
  - Pelvis discrepancy drops to 0.008 m (1 mm x, 8 mm y, 2 mm z).
  - Across all 32 joints between 2279 and shifted 2280: **mean 10.86 cm, max 20.89 cm (`lToe`)** (matching section 1's "11 cm on average and 21 cm at most (a toe)"). Next largest: `rPinky` 20.01 cm, `lAnkle` 17.67 cm, `rHand` 17.62 cm, `lKnee` 15.46 cm.
- Important engine detail: `Motion.at()` linearly interpolates consecutive frames, which would interpolate raw 2279 and raw 2280 across the cut. `rawFrame4()` never interpolates across 2279/2280, and `sample4()` blends across the 8 frames `2279..2287` with `w.passage.mix(raw(2279), raw(2287), smooth(2279, 2287, f))` (keeping every bone length exact and grounding the lowest joint).
- Measured frame-to-frame deltas with the 8-frame blend across `2279..2287`:
  - `2279->2280`: mean 1.85 cm, max 3.89 cm (`lPinky`)
  - Peak step inside the 8-frame blend (`2282->2283` and `2283->2284`): mean 7.90 cm, max 16.60 cm (`lPinky`), smaller than the unblended natural motion step right after (`2288->2289`: max 17.22 cm on `rToe`).

## What was left out / departures from the brief

- **Left out as specified:** rounds 1 (`mooring-sit`), 3 (`mooring-leap`), 4 (`mooring-back`), and 5 (`mooring-piet`), `school-hall`, Piet's and Noor's figures, all watched dances, the decision, all close-up cards, chapter four's music cues in `repo/score/`.
- **Piet "watching":** left out (so only Berit is drawn in the classroom; Piet's spoken lines appear cleanly in the book column).
- **Opening `?chapter=4&from=wait`:** advances `chapter4-alone.ink` to three short lines (20 words) right before `mooring-wait` (`"Bruno is standing on a plank with a brick under the middle."`, `"Piet: That's for learning about levers, Bruno."`, `"Bruno: I'm learning."`), with Berit already folded on the rug at frame 2279 and the plank raised at the left end. This gives a fresh player context for the plank and guarantees Chrome unlocks WebAudio on their first Space press before the first bang falls.
- **Berit's x position on the rug:** placed at `x = 4.36 m` (48 in 100 of the room width; section 9 gives 45) so that frame 2371's pelvis (`+0.58 m` -> `4.94 m`, 54 in 100) ends exactly 0.70 m short of the paint cupboard door at `x = 5.64 m` (62 in 100), matching section 6's "0.7 m short of its door, and her hands go to it".

## Checks and copied outputs

### 1. Build (`node run.mjs build`)
```text
built dist/index.html
```

### 2. Story check (`node run.mjs rules chapter4-alone.ink`)
```text
compile messages: 0 []
scripted | paths 6 | ended 0 | words min/median/max 1593 1595 1618 | choices 17-17
random | paths 1000 | ended 0 | words min/median/max 1593 1607 1623 | choices 17-17
...
source lines never reached: 0 []
...
dashes: 0
barks called: 0 | bark problems: []
```
(The 96 "unknown speaker" messages are chapter four's own speakers `Piet` and `Bruno`, which chapter one's `rules.cjs` does not list.)

### 3. `drive4.cjs`, painted, all modes with `FPS=1` (no screenshots)
Command: `node run.mjs tool FPS=1 play/tools/drive4.cjs '?chapter=4&from=wait' - all`

```text
=== MODE right (10.1s) ===
how: "Wait for the bang. Count two. Then hold ↓."
post-line: "Berit: You've run out of classroom."
asides: []
entry: {"kind":"good","lateBy":-0.06,"waitedSec":4.2,"bangCount":1,"earlyTries":[],"told":{}}
danced: {"foldedF":2279,"frames":"2278-2371","uniqueCount":94,"skipped":[],"wentBack":0,"maxStep":0.28,"peakPeek":0,"maxCup":1}
walked by itself []
FPS {"piet-classroom":[119,1,23,0.8],"piet-classroom:mooring-wait":[120,1,42,9.3]}
errors []
=== MODE early (10.0s) ===
how: "Wait for the bang. Count two. Then hold ↓."
post-line: "Berit: You've run out of classroom."
asides: ["Bruno: I haven't banged yet!"]
entry: {"kind":"good","lateBy":-0.07,"waitedSec":4.2,"bangCount":1,"earlyTries":[{"b":-1.19,"step":0,"key":"down"},{"b":0.36,"step":1,"key":"down"}],"told":{"off1":1}}
danced: {"foldedF":2279,"frames":"2278-2371","uniqueCount":94,"skipped":[],"wentBack":0,"maxStep":0.23,"peakPeek":1,"maxCup":1}
walked by itself []
errors []
=== MODE late1 (12.2s) ===
how: "Wait for the bang. Count two. Then hold ↓."
post-line: "Berit: You've run out of classroom."
asides: []
entry: {"kind":"late","lateBy":1.02,"waitedSec":6.4,"bangCount":1,"earlyTries":[],"told":{}}
danced: {"foldedF":2279,"frames":"2278-2371","uniqueCount":94,"skipped":[],"wentBack":0,"maxStep":0.23,"peakPeek":0,"maxCup":1}
walked by itself []
errors []
=== MODE late3 (14.3s) ===
how: "Wait for the bang. Count two. Then hold ↓."
post-line: "Berit: You've run out of classroom."
asides: []
entry: {"kind":"late","lateBy":3.02,"waitedSec":8.54,"bangCount":1,"earlyTries":[],"told":{}}
danced: {"foldedF":2279,"frames":"2278-2371","uniqueCount":94,"skipped":[],"wentBack":0,"maxStep":0.37,"peakPeek":0,"maxCup":1}
walked by itself []
errors []
=== MODE nothing (18.6s) ===
how: "Wait for the bang. Count two. Then hold ↓."
post-line: "Berit: You've run out of classroom."
asides: ["Bruno: You missed it. I'll do another one."]
entry: {"kind":"good","lateBy":-0.08,"waitedSec":12.72,"bangCount":2,"earlyTries":[],"told":{"off2":1}}
danced: {"foldedF":2279,"frames":"2278-2371","uniqueCount":94,"skipped":[],"wentBack":0,"maxStep":0.26,"peakPeek":0,"maxCup":1}
walked by itself []
errors []
```

**Frame times and chip sharing:** all five painted runs held **120 fps** in `piet-classroom:mooring-wait` (1 frame over 20 ms at bout entry, worst frame 33 to 42 ms over 9.3 to 17.8 s). Process inspection (`ps`) was unavailable inside the sandbox, so I cannot name other processes on the Mac; at a steady 120 fps with 1 late frame per run, the graphics chip did not appear contended during these runs.

### 4. Press-once mode (`PRESS=1`)
Command: `node run.mjs tool PRESS=1 play/tools/drive4.cjs '?chapter=4&from=wait' - right`

```text
=== MODE right (10.1s) ===
how: "Wait for the bang. Count two. Then press ↓."
post-line: "Berit: You've run out of classroom."
asides: []
entry: {"kind":"good","lateBy":-0.07,"waitedSec":4.19,"bangCount":1,"earlyTries":[],"told":{}}
danced: {"foldedF":2279,"frames":"2278-2371","uniqueCount":94,"skipped":[],"wentBack":0,"maxStep":0.23,"peakPeek":0,"maxCup":1}
walked by itself []
errors []
```

### 5. Plank bang audio check
Rendered the exact `playPlankBang` WebAudio graph in Chrome's `OfflineAudioContext` at 48 kHz and listened to the resulting WAV directly:

```text
plank bang audio: {
  peak: 0.4749,
  peakDb: -6.5,
  rmsDb: -26.3,
  clipped: false
}
```
Audible assessment: sharp flat wooden slap with hollow floorboard thump and a brief subtle lever settle bounce ~62 ms later; clean, unclipped, louder and broader than footsteps, pattens, or knuckles. Not yet heard live through speakers in the full room mix by a human ear.

### 6. Regression checks (chapters 1, 2, and 3)

**Chapter 1:** `node run.mjs walktest '?test=shop' out/shop.json 200 11101` + `python3 sum.py out/shop.json`
```text
== shop.json: stopped in 217 s, errors 0 
   fps by place: {'patten-row': 60, 'tull-shop': 60, 'tide-steps': 60}
   moves with no direction held: {'moved': 23, 'placed': 1} | noChange: []
   final: {'set': 'tide-steps', 'x': 12.82, 'line': {'text': 'You remember all seven of them now, each with a pair for som', 'held': False}, 'waiting': True, 'seated': False}
```

**Chapter 2:** `node run.mjs drive2 '?figure=plain&from=square' - 'Restore' 250`
```text
4s round herring-over
13s round herring-back
24s the square empties
31s round herring-far-side
38s round herring
57s > Sit down next to him. @bench
64s > What do you remember about opening night? @undefined
70s > Open it. @letter
78s > Walk home. @square-edge
95s > Tell them what Odile used to say. @undefined
97s round herring-places
110s > Stand on the mark that's left, in the middle of them. @bare-stage
113s round herring-middle
134s dance count-lost
141s round herring-elbow
147s Pell asks > That will do. Go on.
149s > Restore it. Casimir dances it in the middle of the porters, and the programme says that Shoal came from here. @bare-stage
159s > Stand at the side and watch. @stage-side
166s dance herring-restored
186s > Where was Noor that night? @undefined
189s > Do the last count again, and look the other way. @bare-stage
197s dance herring-last
204s end {"set":"weighhouse-stage","x":3.53,"z":2.4,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["herring-over",null,null],["herring-back",null,null],["herring-far-side","",0.8],["herring","",0.7],["herring-places",null,null],["herring-middle","",null],["herring-elbow","",0.9]]
sure_herring 0.9 herring restore letter read
walked by itself []
errors []
```

**Chapter 3:** `node run.mjs tool play/tools/drive3.cjs '?figure=plain&from=floor' - 'Give it,Restore' 250`
```text
4s round mooring-down (phrase3)
17s round mooring-again (phrase3)
26s round mooring-noor (phrase3)
47s round mooring-post (post)
60s > I didn't. You'd already gone. 
62s > Give it to me, and I'll take it to him. 
65s > Restore it. Noor dances it as it was, and Piet holds her wrist. @belt
72s dance mooring-noor-restored
95s > You had your back to me, that night. Who was looking my way? 
97s > Walk home. @quay-end
106s end {"set":"crane-quay","x":12.56,"z":3.04,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["mooring-down","1887-2032","",0,0.8],["mooring-again","2035-2182","",0,0.8],["mooring-noor","1590-2182","",0,0.7],["mooring-post","1591-1883","",0,0.9]]
state {"sure_mooring_noor":0.9,"mooring_noor":"restore","envelope":"taken","saw_eggcup":true,"over":true}
walked by itself []
errors []
```

## Review stills (`out/review/`, 14 stills, 115–131 KB each)

All 14 stills were taken painted at 1440×860 and inspected directly:

1. `01-folded-before-bang.jpg` — Berit folded on the reading rug in the pose of frame 2279 (coat off, barefoot), room gently darkened, plank tilted up on the brick at left, paint cupboard at right; entry `5` (`hold ↓`) is dashed hollow; sentence `"Wait for the bang. Count two. Then hold ↓."` on the slip.
2. `02-strip-at-bang.jpg` — Plank slammed flat on the rug with impact lines and dust puff; upper row `bang` box dark/lit; entry `5` half-filled warm ochre (step 1 of 2); verdict `"Bang."`.
3. `03-strip-at-two.jpg` — Upper row dot 2 lit with dark ring; entry `5` fully filled in warm ochre with solid border (step 2 of 2, not yet red); verdict `"Two."`.
4. `04-strip-lit.jpg` — Upper row dot 3 lit directly above `5`; entry `5` and `hold ↓` lit crimson; verdict `"Now. Hold ↓."`.
5. `05-count5-hands.jpg` — Count 5 (`hands`): Berit tipping onto her hands, `hold ↓` dark held, room brightening.
6. `06-count6-up.jpg` — Count 6 (`up`): Berit rising through one knee, `6` and `↑` lit crimson, `5` warm tan (`was`).
7. `07-count7-run.jpg` — Count 7 (`run`): Berit upright turning right, plank slammed on the partner's second mark (column 5 `bang` dark/lit), `7` crimson and `hold →` dark held.
8. `08-count8-run.jpg` — Count 8 (`run`): Berit running right across the rug, column 6 dot lit above `8`, rug clean with no stray prints.
9. `09-hands-at-cupboard.jpg` — End of count 8 (frame 2371): Berit stopped 0.70 m short of the paint cupboard with both open hands planted flat against its door beside the coloured child handprints.
10. `10-early-head-lift.jpg` — Early press before the bang (`b = -1.2`): Berit lifts her head slightly above her arms toward the plank while staying folded; `Bruno: I haven't banged yet!` printed once in the book; entry stays hollow; verdict `"Too soon. Wait for the bang."`.
11. `11-early-between-bang-two.jpg` — Early press between the bang and its two (`b = 0.37`): entry at step 1 (half-filled), head lifts again without moving the timeline, `off1` not repeated, verdict `"Too soon. Count two after the bang."`.
12. `12-late-waiting-mark.jpg` — Late by 3 counts (`b = 4.6`): partner's upper row moved on and waits at its next mark (`bang` dashed box in column 5); entry `5` stays lit crimson; verdict `"Late. Hold ↓ to go on the next count."`.
13. `13-second-bang-reset.jpg` — After 4 counts of nothing: `Bruno: You missed it. I'll do another one.` in the book, plank lifted back up on its brick, entry `5` hollow again, verdict `"Wait for the bang."`.
14. `14-second-bang.jpg` — Second bang slamming down (`bangCount = 2`): impact lines and dust puff at the plank, upper row `bang` dark/lit, entry `5` half-filled (step 1).

### Can a person read from the strip alone when to press? (Honest assessment)

- **What reads clearly from the strip alone:** the `plank` and `you` labels separate the two rows immediately; the two-column offset makes the two-count delay visible at a glance; and the four-state entry (`dashed hollow` -> `half ochre` -> `full ochre` -> `crimson` directly under the active dot in column 3) makes it clear that pressing only belongs after both beats have filled the pill. The dashed waiting `bang` box in column 5 also shows cleanly when the partner has moved on and is waiting.
- **Where a first-time player could still stumble without extra help:**
  1. **Step 2 ("two") lasts only half a count (~0.53 s)** before the half-count press window opens at `b = 1.5` and turns `5` crimson. A player staring only at the strip might see `half -> full -> red` as uneven in pace (`1.07 s`, `0.53 s`, `1.07 s`) and press slightly early on the crimson flash rather than feeling the steady beat of `"bang — two — go"`. If human playtesting shows this feels rushed, we could light `5` closer to `b = 1.8` (giving "two" ~0.85 s) while still accepting keys from `b = 1.5`.
  2. **The second `bang` box in column 5 (above `7: run`)** appears from the start; a player who does not read the sentence above might briefly wonder whether they must wait for both bangs before holding `↓`, until they see `5` start filling on the first bang.
  3. **Berit's floating speech card (`When he bangs, I count two and I go.`)** stays on screen through count 6. It does not overlap her head or the strip, but on a first play it adds a third text box alongside the slip and the book column.
  4. **The three short lines before the round on `?chapter=4&from=wait`** require three presses of Space before the round begins (so audio unlocks before Bang 1). A tester expecting the bang immediately on page load should know to tap Space three times.
