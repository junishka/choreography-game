# Reloads with the painted figure, on the Mac's graphics chip

Played by Gemini (Antigravity command line) on 29 December in a real Chrome on the Mac's chip, on a copy of main at `e46174c`, plain address, keyboard only. It changed no code. Its report follows unchanged below the line, except that picture names point to this folder. Only the pictures that show a fault are kept here, as JPEG; the table names many more that were looked at and not kept.

## What was checked afterwards, by Claude, on main at `f1da6c6`

Same Chrome, painted figure. "Reproduced" means I ran it myself and measured it.

| Fault | Checked how | Result |
|---|---|---|
| 1. Pause, the watched dance | 5 s pause at count 8.3 of the restore ending | **No longer happens.** The dance went on from 8.6 to 16.1. The dance fix merged at `f1e18a5` came after the copy Gemini played. `sound.counts()` still starts again from 0 after a pause. |
| 1. Pause, between the seven and the four on the steps | 5 s pause after the seven, then held for the four | **Reproduced.** The count ran on while paused (7.0 to 13.4), fell to 0.1 on going on, and the page said "Keep holding. The tape comes round in six" down to "two" for 5.6 s before the four was counted. The round was then accepted. |
| 1. Pause, in the middle of a hold in the shop | not run by me | Gemini's picture shows "That was four. Try for seven." and Ambrose's line after the pause. `pause()` in `main.js` lets the hold go with `bout.up()`. |
| 2. Patten Row after a reload | reload at the first line, then walked left | **Reproduced** on `f1da6c6`. Aim "Get off the tram." and "Walk along the street." from x 21.5 to 2.9, nothing said on the way; the line came at the shop door. Mended since by the cloud session (`b37f343`) and run again on the chip: the aim and the line are right at once and the street's lines come on the walk. |
| 3. An old card comes back on the page | read `since()` in `book.js` and `start()` in `main.js` | The reading holds: a card that has scrolled off the 60 kept lines gives `since()` 0, and `picture()` puts it at the bottom. Not reproduced by me: my run reloaded often, which empties the page. |
| 4. The tram's close view | reload while seated; also a change of window size | **Reproduced**, and it happened on any resize. Mended in `size()` in `play/src/world.js` (`8b76d5f`): after a resize and after a reload while seated the close view stays. |
| 5. The flat patten on the closing card after a reload | my own picture of a reload on the closing card | **Seen.** The reopened card in Gemini's picture has the painted pair. |
| 6. First frames | looked at its three pictures | They show what it says. Not timed by me. |
| 7. The part chosen on the tram | read `saved.js` | `part` is not kept. Not run by me. |
| 8. `READ-usage` warnings | every run of mine | Seen in all of them. They came from `src/figure.js`; mended since in `c671eaa`. |

Nobody listened to the sound.

---

# Marking — Save/Resume Check with Painted Figure on Mac GPU

- **Repository tested (untouched):** `a copy of main at `e46174c``
- **Page tested:** `file://a copy of main at `e46174c`/play/dist/index.html` (plain address, no query string)
- **Browser and graphics chip:** Google Chrome via Playwright (`ws://127.0.0.1:9333/marking`), viewport `1440x860`, stage canvas `1051x860`, WebGL2 renderer `ANGLE (Apple, ANGLE Metal Renderer: Apple M2 Max, Unspecified Version)`, vendor `Google Inc. (Apple)`.
- **Painted figure active:** `plainFigure: false`, `hasFigBR: true`, `quality: 3`, room light tint `hasTint: true`.
- **Sound:** **Nobody listened to the sound.** The browser was muted. All music cues, counts, and score states below were read from the page (`window.MARKING.sound` and `score.getState()`).
- **Errors summary:** Zero uncaught page errors and zero console errors across all 33 checkpoints (66 comebacks), the 3 decision runs, and the 3 Esc pause checks. Chrome emitted WebGL `READ-usage buffer` performance warnings continuously (see Fault 8).
- **Expected save behavior (not counted as faults):** Opening a save replays the line on the page, resets an unfinished hold or round while keeping completed rounds, and in a count bout resets Berit to walking back to the tape if she was away from it. On `tide-steps` during `laying-out`, Berit's missing legs at 0 good rounds and missing feet at 1 good round are intentional (`doubtOf` in `play/src/drawn.js:7-9`).

---

## 1. Checkpoint Table (Reload and Close-Reopen)

All 33 checkpoints were played in one browser context from the start of chapter one to the closing card, using real arrow keys and Space holds. At each checkpoint, Berit walked or played on after both **(1) reload** and **(2) close & reopen in the same context** to confirm she was never stuck. All pictures live under `the folder of the run`.

| # | Checkpoint | Way | What matched | What did not match | Picture |
|---|---|---|---|---|---|
| 01 | Training room: first choice | reload | Place (`training-room`), `x=3.084, z=1.386`, standing, hands free, no coat, Pell lying (`x=4.184`, arms crossed), aim, 4 choices, last lines, slip, music (`null`), zoom/cam (`1 / 0.867`), room light, walk ok, 0 page/console errors. | None (13 WebGL READ warnings). | `01_tr_first_choice_reload.jpg` |
| 01 | Training room: first choice | close & reopen | Same (`x=3.020, z=1.386`, Pell lying, 4 choices, aim, lines, slip, cam `0.803`, room light, walk ok). | None (22 WebGL READ warnings). | `01_tr_first_choice_reopen.jpg` |
| 02 | Training room: Pell up from floor | reload | Place, `x=3.080, z=1.386`, standing, Pell standing (`x=4.627`), aim (`Find out what Pell wants.`), `go on`, last line (`You could have telephoned.`), speech strip, music (`null`), zoom/cam (`1 / 0.863`), walk ok. | Transient `touching` cleared (`pell -> null`, normal on reload; 24 READ warnings). | `02_tr_pell_up_reload.jpg` |
| 02 | Training room: Pell up from floor | close & reopen | Same (`x=3.030, z=1.386`, Pell standing, aim, line, speech strip, cam `0.813`, walk ok). | Same (24 READ warnings). | `02_tr_pell_up_reopen.jpg` |
| 03 | Training room: middle of Pell's questions | reload | Place, `x=3.025, z=1.386`, standing, Pell standing (`x=4.627`), aim (`Ask Pell one more thing...`), 2 choices + whiteboard look, last line (`We were nosy.`), slip, music (`null`), zoom/cam (`1 / 0.808`), walk ok. | None (12 READ warnings). | `03_tr_pell_questions_reload.jpg` |
| 03 | Training room: middle of Pell's questions | close & reopen | Same (`x=2.980, z=1.386`, 2 choices, aim, slip, cam `0.763`, walk ok). | None (22 READ warnings). | `03_tr_pell_questions_reopen.jpg` |
| 04 | Training room: just after "Take the card" | reload | Place, `x=4.008, z=1.386`, standing, Pell standing (`x=4.627`), aim (`Give Pell some kind of answer.`), `go on`, last line (`It may be observed...`), music (`null`), zoom/cam (`1 / 1.791`), walk ok. | Transient `touching` cleared (`index-card -> null`, normal; 15 READ warnings). | `04_tr_after_take_card_reload.jpg` |
| 04 | Training room: just after "Take the card" | close & reopen | Same (`x=3.954, z=1.386`, Pell standing, aim, line, cam `1.737`, walk ok). | Same (21 READ warnings). | `04_tr_after_take_card_reopen.jpg` |
| 05 | Tram: middle of finger count (round 2) | reload | Place (`tram-nine`), `x=2.971, z=0.314`, seated, coat on, fingers on knee, Child seated (`x=2.112`), aim, last lines, music (`pulse-lost`), round 1 kept (`1 of 2.` on slip), bout playable after reload. | **Fault 4:** Close-up zoom permanently lost (`1.298 -> 1.02`, shows driver cab). Unfinished hold of 6 reset (expected; 17 READ warnings). | `05_tram_fingers_mid_reload.jpg` |
| 05 | Tram: middle of finger count (round 2) | close & reopen | Same; zoomed in properly to `1.298` (`cam=0.42`), round 1 kept (`1 of 2.`), bout playable. | Frame 1 starts un-zoomed (`1.042`) and eases to `1.298` over ~1 s (`05_tram_fingers_mid_reopen_f1.jpg`). Unfinished hold reset (expected; 15 READ warnings). | `05_tram_fingers_mid_reopen.jpg` |
| 06 | Tram: seated, asking a part (`spine`) | reload | Place (`tram-nine`), `x=2.971, z=0.314`, seated, coat on, Child seated (`x=2.112`), aim, 4 body-part choices, last lines, slip, music (`null`), playable after reload. | **Fault 4:** Close-up zoom permanently lost (`1.298 -> 1.02`). **Fault 7:** Selected part reset from `back` (spine) to `knee` (16 READ warnings). | `06_tram_ask_part_reload.jpg` |
| 06 | Tram: seated, asking a part (`spine`) | close & reopen | Same, with close-up zoom restored to `1.298` (`cam=0.42`), playable. | **Fault 7:** Selected part reset from `back` (spine) to `knee`. Frame 1 starts un-zoomed (`1.042`) then eases in (15 READ warnings). | `06_tram_ask_part_reopen.jpg` |
| 07 | Tram: standing at the door | reload | Place (`tram-nine`), `x=8.429, z=0.767`, standing, right hand on door rail, coat on, Child seated at `x=2.112`, aim (`Get off the tram.`), choice (`Get off at the harbour.`), last lines, music (`null`), zoom/cam (`1 / 4.913`), walk ok. | **Fault 7:** Off-screen Child's hands not placed on her knees (`handsL/R: false` vs `true`); `me.part` cleared (`knee -> null`, unused while standing; 26 READ warnings). | `07_tram_standing_door_reload.jpg` |
| 07 | Tram: standing at the door | close & reopen | Same (`x=8.376, z=0.767`, right hand on rail, aim, choice, lines, cam `4.913`, walk ok). | **Fault 7:** Same off-screen Child hands (`handsL/R: false`; 25 READ warnings). | `07_tram_standing_door_reopen.jpg` |
| 08 | Patten Row: before shop door offered | reload | Place (`patten-row`), `x=17.482, z=0.72`, standing, coat on, hands free, music (`null`), zoom/cam (`1 / 13.117`). | **Fault 2:** Aim reverted to `"Get off the tram."`, `"The sea is coming up..."` dropped from page, stale `walkedTo=3.084` locked street behind `"Walk along the street."` all the way to the shop door (12 READ warnings). | `08_patten_before_door_reload.jpg` |
| 08 | Patten Row: before shop door offered | close & reopen | Same place, position, pose, coat, cam. | **Fault 2:** Identical wrong aim, missing line, and stuck street walk gate until `near('shop-door')` (6 READ warnings). | `08_patten_before_door_reopen.jpg` |
| 09 | Patten Row: after shop door offered | reload | Place (`patten-row`), `x=2.149, z=0.72`, standing at T. Tull door, coat on, aim (`Find Ambrose Tull's shop.`), choice (`Go into the shop...`), last lines, slip, music (`null`), zoom/cam (`1 / 0.03`), walk ok. | None (16 READ warnings). | `09_patten_after_door_reload.jpg` |
| 09 | Patten Row: after shop door offered | close & reopen | Same (`x=2.190, z=0.72`, aim, choice, lines, slip, cam `0.03`, walk ok). | None (16 READ warnings). | `09_patten_after_door_reopen.jpg` |
| 10 | Shop: before the tape | reload | Place (`tull-shop`), `x=2.591, z=0.82`, standing, coat on, Ambrose at bench (`x=3.872`), aim (`Get Ambrose to show you...`), choice (`Play the tape.`), last lines, music (`null`), zoom/cam (`1 / 0.562`), walk ok. | None (`cam` settled from `0.769` to `0.562` because Berit stopped walking; 21 READ warnings). | `10_shop_before_tape_reload.jpg` |
| 10 | Shop: before the tape | close & reopen | Same (`x=2.553, z=0.82`, Ambrose `3.872`, choice, aim, lines, cam `0.524`, walk ok). | None (31 READ warnings). | `10_shop_before_tape_reopen.jpg` |
| 11 | Shop: tape countdown (`comes round in ...`) | reload | Place (`tull-shop`), `x=1.500, z=0.82` on tape X, holding patten pair (`pairInHands=1`), coat on, Ambrose by bench (`x=3.565`), cassette card on page, aim, music (`tape-laying-out`), zoom/cam (`1 / 0.03`), playable. | Countdown verdict cleared (`Keep holding. The tape comes round in eight.` -> blank) because unfinished hold resets on reload (expected; 26 READ warnings). | `11_shop_tape_countdown_reload.jpg` |
| 11 | Shop: tape countdown (`comes round in ...`) | close & reopen | Same (`x=1.500`, holding patten pair, cassette card, music `tape-laying-out`, cam `0.03`, playable). | Same expected countdown reset (24 READ warnings). | `11_shop_tape_countdown_reopen.jpg` |
| 12 | Shop: mid-seven with tape (round 2) | reload | Place (`tull-shop`), `x=2.922, z=0.82`, standing, coat on, Ambrose (`x=3.172`), cassette card, aim, music (`tape-laying-out`), zoom/cam (`1 / 0.893`), round 1 kept (`stage=1`), walking back to tape works. | Unfinished round cancelled: hands emptied (`pairInHands: 1 -> 0`) and slip changed to `"Walk to the tape on the floor."` (expected; 15 READ warnings). | `12_shop_tape_mid_seven_reload.jpg` |
| 12 | Shop: mid-seven with tape (round 2) | close & reopen | Same (`x=2.801`, Ambrose `3.099`, `stage=1` kept, music `tape-laying-out`, playable). | Same expected mid-round reset (16 READ warnings). | `12_shop_tape_mid_seven_reopen.jpg` |
| 13 | Shop: looking at the three things | reload | Place (`tull-shop`), `x=4.300, z=0.82`, coat on, Ambrose at stove (`x=5.159`), wooden last card (`LOME`) on page, aim (`Look at two more things...`), 4 choices + tools look, slip, music (`null`), zoom/cam (`1 / 2.271`), walk ok. | None (20 READ warnings). | `13_shop_looking_three_reload.jpg` |
| 13 | Shop: looking at the three things | close & reopen | Same (`x=4.242, z=0.82`, Ambrose `5.159`, last card, 4 choices, slip, cam `2.213`, walk ok). | None (22 READ warnings). | `13_shop_looking_three_reopen.jpg` |
| 14 | Shop: carrying a thing (`eight-lasts`) | reload | Place (`tull-shop`), `x=3.500, z=0.82`, standing, coat on, **both hands still holding wooden last**, Ambrose (`x=5.159`), last card, aim, 4 choices, slip (`Press space to put down...`), music (`null`), zoom/cam (`1 / 1.471`), walk ok. | None (14 READ warnings). | `14_shop_carrying_reload.jpg` |
| 14 | Shop: carrying a thing (`eight-lasts`) | close & reopen | Same (`x=3.451, z=0.82`, both hands holding wooden last, slip, card, choices, cam `1.422`, walk ok). | None (18 READ warnings). | `14_shop_carrying_reopen.jpg` |
| 15 | Shop: thing put down on floor (`eight-lasts`) | reload | Place (`tull-shop`), `x=3.405, z=0.82`, standing, hands free, coat on, **wooden last still on floor** (`loose: eight-lasts`), Ambrose (`x=5.159`), card, aim, 4 choices, music (`null`), zoom/cam (`1 / 1.376`), walk ok. | None (8 READ warnings). | `15_shop_put_down_reload.jpg` |
| 15 | Shop: thing put down on floor (`eight-lasts`) | close & reopen | Same (`x=3.452, z=0.82`, wooden last on floor at exact spot, choices, card, cam `1.423`, walk ok). | None (23 READ warnings). | `15_shop_put_down_reopen.jpg` |
| 16 | Tide steps: before lean (pole & lamp) | reload | Place (`tide-steps`), `x=11.792, z=1.00`, standing, coat on, **lit lamp in right hand**, Ambrose (`x=12.46`) holding hooked pole over Joris's pair, aim, 4 choices, slip, music (`null`), zoom/cam (`1 / 8.088`), walk ok. | None (18 READ warnings). | `16_steps_before_lean_pole_reload.jpg` |
| 16 | Tide steps: before lean (pole & lamp) | close & reopen | Same (`x=11.845, z=1.00`, lamp in hand, Ambrose with pole, 4 choices, slip, cam `8.141`, walk ok). | None (22 READ warnings). | `16_steps_before_lean_pole_reopen.jpg` |
| 17 | Tide steps: before lean (hands joined) | reload | Place (`tide-steps`), `x=13.380, z=1.168`, standing without coat, purple coat on stone, lamp on stone, boathook leaning, hands joined with Ambrose (`x=12.46`), aim, slip, music (`null`), zoom/cam (`1 / 9.676`), playable. | **Fault 6:** Frame 1 wiped blank (`21 KB` transparent canvas) when `loadArt` triggered `w.size()`. Settled cleanly (17 READ warnings). | `17_steps_before_lean_reload.jpg` |
| 17 | Tide steps: before lean (hands joined) | close & reopen | Same (`x=13.337, z=1.15`, coat on stone, lamp lit, hands joined, slip, cam `9.633`, playable). | **Fault 6:** Frame 1 shows Berit facing straight at camera with arms down before turning to Ambrose (`17_steps_before_lean_reopen_f1.jpg`; 18 READ warnings). | `17_steps_before_lean_reopen.jpg` |
| 18 | Tide steps: middle of the lean | reload | Place (`tide-steps`), `x=13.335, z=1.148`, coat & lamp on stone, hands joined with Ambrose (`x=12.46`), aim, slip, music (`null`), zoom/cam (`1 / 9.631`), lean playable. | **Fault 6:** Frame 1 wiped blank (`21 KB`), and `bkneel=0.67` bounced back to standing (`0.01`) as unfinished lean reset to `p=0` (reset itself expected; 34 READ warnings). | `18_steps_mid_lean_reload.jpg` |
| 18 | Tide steps: middle of the lean | close & reopen | Same (`x=13.335, z=1.148`, coat & lamp on stone, hands joined, slip, playable). | **Fault 6:** Frame 1 draws both mid-kneel with hands unjoined (`bkneel=0.49`, `18_steps_mid_lean_reopen_f1.jpg`), then both stand back up over ~1 s (32 READ warnings). | `18_steps_mid_lean_reopen.jpg` |
| 19 | Tide steps: middle of count (round 2) | reload | Place (`tide-steps`), `x=13.938, z=1.20`, coat & lamp on stone, aim (`Dance it with Ambrose...`), round 1 kept (`stage=1, sure=0.268, changed=['alone']`), walking back to tape & finishing rounds works. | Unfinished round cancelled: hands emptied (`pairInHands: 1 -> 0`), Ambrose back at tape (`11.9`), zoom `1.45 -> 1`, music `learn-laying-out -> null` until Space held at tape, slip says `"Walk to the tape..."` (expected; 8 READ warnings). | `19_steps_mid_count_reload.jpg` |
| 19 | Tide steps: middle of count (round 2) | close & reopen | Same (`x=13.746, z=1.20`, `stage=1, sure=0.268` kept, Ambrose `11.9`, walking back to tape works). | Same expected mid-round reset (12 READ warnings). | `19_steps_mid_count_reopen.jpg` |
| 20 | Tide steps: after count (seated talk) | reload | Place (`tide-steps`), `x=13.610, z=0.85`, **both seated cross-legged** (Ambrose on coat at `12.61`, Berit on stone), lamp lit, boathook leaning, Joris's pair in row, aim, 3 choices, slip, music (`null`), zoom/cam (`1 / 9.906`), playable. | None (20 READ warnings). | `20_steps_after_count_reload.jpg` |
| 20 | Tide steps: after count (seated talk) | close & reopen | Same (`x=13.610, z=0.85`, both seated, coat/lamp/pole/pattens exact, 3 choices, cam `9.906`, playable). | None (19 READ warnings). | `20_steps_after_count_reopen.jpg` |
| 21 | Shop: decision offered | reload | Place (`tull-shop`), `x=2.200, z=0.82`, standing, coat back on, Ambrose at bench (`x=3.85`), aim (`Decide how Laying Out...`), all 3 decision choices, slip, music (`null`), zoom/cam (`1 / 0.171`), walk ok. | None (21 READ warnings). | `21_decision_offered_reload.jpg` |
| 21 | Shop: decision offered | close & reopen | Same (`x=2.231, z=0.82`, Ambrose `3.85`, 3 decision choices, slip, cam `0.202`, walk ok). | None (34 READ warnings). | `21_decision_offered_reopen.jpg` |
| 22 | Shop: decision held halfway, not decided | reload | Place (`tull-shop`), `x=1.510, z=0.82` by boathook, coat on, Ambrose (`x=3.85`), all 3 decision choices still offered, `laying_out` still empty, slip, music (`null`), zoom/cam (`1 / 0.03`), hold playable. | Unfinished hold progress cleared (expected; 27 READ warnings). | `22_decision_holding_reload.jpg` |
| 22 | Shop: decision held halfway, not decided | close & reopen | Same (`x=1.510`, all 3 choices still offered, `laying_out` empty, cam `0.03`, hold playable). | Same expected hold reset (28 READ warnings). | `22_decision_holding_reopen.jpg` |
| 23 | Shop: just after decision (`restore`) | reload | Place (`tull-shop`), `x=1.552, z=0.82`, coat on, Ambrose (`x=3.85`), `laying_out='restore'`, **decision NOT offered again** (`choices=0`), last line (`I complained when Odile made it...`), `go on`, music (`null`), zoom/cam (`1 / 0.03`), walk ok. | None here (see **Fault 3** on continuous non-reloaded playthroughs; 31 READ warnings). | `23_decision_just_after_reload.jpg` |
| 23 | Shop: just after decision (`restore`) | close & reopen | Same (`x=1.601`, `laying_out='restore'`, `choices=0`, line & speech strip exact, cam `0.03`, walk ok). | Same (32 READ warnings). | `23_decision_just_after_reopen.jpg` |
| 24 | Patten Row: on the way home | reload | Place (`patten-row`), `x=2.938, z=0.72`, standing outside T. Tull, coat on, aim (`Go home, and meet Ambrose...`), `go on`, last line (`You walk home through the flood...`), music (`null`), zoom/cam (`1 / 0.03`), walk ok. | None (4 READ warnings). | `24_patten_home_reload.jpg` |
| 24 | Patten Row: on the way home | close & reopen | Same (`x=2.886, z=0.72`, aim, line, `go on`, cam `0.03`, walk ok). | None (15 READ warnings). | `24_patten_home_reopen.jpg` |
| 25 | Weighhouse lobby: first lines | reload | Place (`weighhouse-lobby`), `x=1.126, z=1.618`, standing by street door, coat on, aim (`Go through the lobby...`), `go on`, last line (`It is Monday morning...`), music (`null`), zoom/cam (`1 / 0.03`), walk ok. | None here (see **Fault 3** in Decision Run 3; 4 READ warnings). | `25_lobby_first_lines_reload.jpg` |
| 25 | Weighhouse lobby: first lines | close & reopen | Same (`x=1.160, z=1.618`, aim, line, `go on`, cam `0.03`, walk ok). | Same (17 READ warnings). | `25_lobby_first_lines_reopen.jpg` |
| 26 | Weighhouse lobby: at the stage door | reload | Place (`weighhouse-lobby`), `x=7.734, z=1.618`, standing at red curtain door, coat on, aim, choice (`Go through to the stage.`), last line (`Odile got her title...`), music (`null`), zoom/cam (`1 / 3.648`), walk ok. | None (13 READ warnings). | `26_lobby_at_door_reload.jpg` |
| 26 | Weighhouse lobby: at the stage door | close & reopen | Same (`x=7.686, z=1.618`, choice, aim, line, cam `3.648`, walk ok). | None (17 READ warnings). | `26_lobby_at_door_reopen.jpg` |
| 27 | Stage: at the warm-up | reload | Place (`weighhouse-stage`), `x=8.612, z=2.554`, standing in white rehearsal clothes, Ambrose (`x=6.673`), Pell at desk (`x=10.782`), aim (`Warm up, or start with Ambrose.`), 2 choices, last line, music (`null`), zoom/cam (`1 / 5.052`), walk ok. | None visually (internal `Pell.cross: null -> 0`, harmless; 16 READ warnings). | `27_stage_warmup_reload.jpg` |
| 27 | Stage: at the warm-up | close & reopen | Same (`x=8.580, z=2.554`, Ambrose `6.673`, Pell `10.782`, 2 choices, cam `5.052`, walk ok). | Same (30 READ warnings). | `27_stage_warmup_reopen.jpg` |
| 27b | Stage: lying on bare stage | reload | Place (`weighhouse-stage`), `x=4.733, z=2.554`, **lying flat on back**, Ambrose (`x=6.673`), Pell (`x=10.782`), aim, `go on`, last line (`A bone at a time...`), music (`null`), zoom/cam (`1 / 1.692`), playable. | None (31 READ warnings). | `27b_stage_lying_reload.jpg` |
| 27b | Stage: lying on bare stage | close & reopen | Same (`x=4.733, z=2.554`, lying flat, Ambrose `6.673`, Pell `10.782`, cam `1.692`, playable). | None (22 READ warnings). | `27b_stage_lying_reopen.jpg` |
| 28 | Stage: placing pairs, two set down | reload | Place (`weighhouse-stage`), `x=7.399, z=2.197`, **next pair in hands**, **2 pairs on floor**, **Hedda & Casimir in chalk**, Ambrose (`x=4.441`), Pell (`10.782`), slip (`Noor and Piet...`), aim, music (`learn-laying-out`), zoom/cam (`1 / 2.119`), walk & place ok. | None (52 READ warnings). | `28_stage_placing_two_reload.jpg` |
| 28 | Stage: placing pairs, two set down | close & reopen | Same (`x=7.362, z=2.197`, pair in hands, 2 pairs on floor, Hedda & Casimir in chalk, slip, music `learn-laying-out`, cam `2.119`, walk & place ok). | None (57 READ warnings). | `28_stage_placing_two_reopen.jpg` |
| 29 | Stage: watched dance (`restore`) | reload | Place (`weighhouse-stage`), watched dance replays cleanly (`laying-out-restored`), Berit (`5.058`) and Ambrose (`4.050`) carrying pairs, slip (`There is nothing to press. Watch.`), music (`laying-out-certain`), zoom/cam (`1 / 2.119`), dance finishes cleanly. | **Fault 6:** Frame 1 wiped blank (`21 KB`), and Berit briefly sits at saved `x=5.13` before the 0.5 s cut restarts her at `2.904` (327 READ warnings). | `29_stage_watched_dance_reload.jpg` |
| 29 | Stage: watched dance (`restore`) | close & reopen | Same once settled (`x=5.089`, Ambrose `4.076`, music `laying-out-certain`, cam `2.119`, dance finishes cleanly). | **Fault 6:** Frame 1 draws empty stage with **two shadows and NO figures above them** (`29_stage_watched_dance_reopen_f1.jpg`), and `bx` jumps `5.302 -> 2.904` at the cut (341 READ warnings). | `29_stage_watched_dance_reopen.jpg` |
| 30 | Stage: eighth pair in her hands | reload | Place (`weighhouse-stage`), `x=6.196, z=2.554`, **eighth pair held in both hands**, 7 pairs on stage, Ambrose facing her (`x=7.046`), Pell (`10.782`), aim (`Put the eighth pair...`), 3 facing choices, music (`null`), zoom/cam (`1 / 3.155`), walk ok. | None (15 READ warnings). | `30_stage_eighth_in_hands_reload.jpg` |
| 30 | Stage: eighth pair in her hands | close & reopen | Same (`x=6.180, z=2.554`, eighth pair in hands, 7 pairs on floor, Ambrose `7.046`, 3 choices, cam `3.139`, walk ok). | None (23 READ warnings). | `30_stage_eighth_in_hands_reopen.jpg` |
| 31 | Stage: at the curtain in the wing | reload | Place (`weighhouse-stage`), `x=1.769, z=1.454`, standing by dark curtain with left hand out (`drape=1`), **Ambrose gone**, Pell (`10.782`), eighth pair on white cross (`dir=1`), aim, `go on`, last line (`The floor has a seam...`), music (`null`), zoom/cam (`1 / 0.03`), playable. | None (11 READ warnings). | `31_stage_curtain_wing_reload.jpg` |
| 31 | Stage: at the curtain in the wing | close & reopen | Same (`x=1.769, z=1.454`, `drape=1`, Ambrose gone, eighth pair on cross, line, cam `0.03`, playable). | None (13 READ warnings). | `31_stage_curtain_wing_reopen.jpg` |
| 32 | Stage: closing card | reload | Opens directly on closing card (`1. Laying Out`, `Ambrose will go down...`, `toes towards the stage.`, `One of seven.`, `Begin again`), Berit at wing, eighth pair on cross, music (`short-count`), zoom/cam (`1 / 0.03`). | **Fault 5:** Closing card permanently draws the **flat procedural stand-in patten** instead of the illustrated pair (30 READ warnings). | `32_stage_closing_card_reload.jpg` |
| 32 | Stage: closing card | close & reopen | Opens directly on closing card with **illustrated patten pair**, exact text, Berit at wing, eighth pair on cross, music (`short-count`), zoom/cam (`1 / 0.03`). | None (28 READ warnings). | `32_stage_closing_card_reopen.jpg` |
| 32+ | Closing card -> "Begin again" | button click | Clean start in `training-room`, `over=false`, `x=3.084`, Pell lying (`x=4.184`), aim (`Find out who is still on the floor.`), 0 bare frames, room light ok, arrow walk works (`dx=0.813`). | None (74 READ warnings). | `32_begin_again.jpg` |

---

## 2. Three Decision Endings (Closed at Three Different Moments)

Three separate clean runs (one browser context each, plain address, real arrow keys and Space holds) tested every decision choice, closing and reopening the page at a different moment after the decision.

| Decision | Closed & reopened at | Resumed state | Ending played & closing card | Pictures |
|---|---|---|---|---|
| `restore` (`boathook`) | First line after deciding in shop (`"We do it as it was..."`) | `tull-shop`, `x=1.552`, `laying_out='restore'`, `choices=0` (decision not re-offered). **Fault 3:** old boathook card reappeared at bottom of page (`hasCard: false -> true`). | Played `laying-out-restored` (`music='laying-out-certain'`). Closing card matched: `"Ambrose will go down to the floor for the last four counts, as it was made."` / `"toes towards the stage."` | `dec_restore_before_close.jpg`, `dec_restore_after_reopen.jpg`, `dec_restore_dance.jpg`, `dec_restore_closing.jpg` |
| `leave` (`stove`) | Last line in shop before leaving (`"Then take these home..."`) | `tull-shop`, `x=5.100`, `laying_out='leave'`, `choices=0`. **Fault 3:** old boathook card reappeared at bottom of page (`hasCard: false -> true`). | Played `laying-out-left` (`music=null`, empty stage with pairs and footprints). Closing card matched: `"The pairs will be there when the lights come up..."` / `"toes towards the way out."` | `dec_leave_before_close.jpg`, `dec_leave_after_reopen.jpg`, `dec_leave_dance.jpg`, `dec_leave_closing.jpg` |
| `remake` (`ambrose`) | First line of Weighhouse lobby (`"It is Monday morning..."`) | `weighhouse-lobby`, `x=1.126`, `laying_out='remake'`, `choices=0`. **Fault 3:** old boathook card reappeared at bottom of page in Monday's lobby (`hasCard: false -> true`). | Played `laying-out-remade` (`music='laying-out-remade'`, all 8 dancers standing in a row passing pairs hand to hand). Closing card matched: `"The pairs will go from hand to hand, at the height of a bench."` / `"Only Ambrose knows..."` (end-on pattens). | `dec_remake_before_close.jpg`, `dec_remake_after_reopen.jpg`, `dec_remake_dance.jpg`, `dec_remake_closing.jpg` |

---

## 3. Esc Pause Check (5 Seconds in Counts and Watched Dance)

In a separate clean run, Esc was pressed to pause, held paused for 5 seconds (`AudioContext` became `suspended`), and resumed with Esc in three places:

| Where paused | Before Esc | After 5 s pause + Esc resume | Result | Pictures |
|---|---|---|---|---|
| Shop tape count (`laying-out-tape`), mid-hold at step 4 | `counts=14.51`, `steps=3.51`, `logLen=0`, holding Space | Immediately on Esc, hold was released and scored as a miss (`seq=[4], match=false, offs=1`, `"That was four. Try for seven."`, Ambrose: `"That wasn't seven..."`). On resume, `counts` jumped `14.51 -> 0` (`scoreSinceCue=0`). Next round worked (`Seven. Good. 1 of 3.`). | **FAIL (Fault 1)** | `pause_shop_before.jpg`, `pause_shop_paused.jpg`, `pause_shop_after.jpg` |
| Tide steps count (`laying-out`), between 7-walk and 4-hold | `counts=7.04`, `seq=[7]`, `end=7`, `"Now hold again, for four."` | On resume, `counts` jumped `7.04 -> 0.11`. Holding Space for the 4-count locked `start=7`, froze Berit standing for ~5.6 s, and printed `"Keep holding. The tape comes round in seven."` down to `"two"`. Releasing after 4.2 s gave `lastLog=null`. | **FAIL (Fault 1)** | `pause_steps_before.jpg`, `pause_steps_after.jpg` |
| Stage watched dance (`laying-out-restored`), mid-dance at count 8 | `c=8.01`, `t=9.06`, `counts=8.01`, Berit kneeling (`x=5.43`), Ambrose bending (`x=4.35`) | On resume, `counts` jumped `8.01 -> 0`. `F.c` dragged backward `8.26 -> 1.25`. Berit snapped up off the floor, both dancers slid backward to the left edge of the radiator (`ambx: 4.35 -> 2.91`, `bx: 5.43 -> 3.76`), and replayed the first 8 counts from the start. | **FAIL (Fault 1)** | `pause_dance_before.jpg`, `pause_dance_paused.jpg`, `pause_dance_after_05s.jpg`, `pause_dance_after_2s.jpg`, `pause_dance_after_4s.jpg` |

---

## 4. Every Fault Found (Worst First)

### Fault 1 — Pressing Esc to pause resets the music clock to zero, rewinding the watched dance and breaking counts

- **What was done:** Pressed Esc for 5 seconds and pressed Esc again to go on in three places: mid-hold of the shop tape count (`laying-out-tape`), between the 7 and the 4 on the tide steps (`laying-out`), and 8 counts into the watched dance on stage (`laying-out-restored`).
- **What was seen:**
  1. **Watched dance:** Before Esc, Berit was already down on one knee at `x=5.43` and Ambrose was bending at `x=4.35` (`c=8.01`). When the player resumed, `sound.counts()` dropped from `8.01` to `0`. `F.c` was pulled backward from `8.255` to `1.247`. Berit jerked up off her knee, both figures slid backward across the stage to `ambx=2.91` / `bx=3.76`, and the opening 7-step walk replayed from scratch.
  2. **Tide-steps count (between 7 and 4):** Before Esc, Berit had finished the 7-step walk (`seq=[7], end=7, counts=7.04`) and the slip said `"Now hold again, for four."` On resume, `sound.counts()` reset to `0.11`. When the player held Space for the 4-count, the count froze for ~5.6 seconds and displayed `"Keep holding. The tape comes round in seven."` down to `"two"` — even though there is no tape on the tide steps — and did not start counting the 4 until `counts` climbed all the way back past `7`.
  3. **Shop tape count (mid-hold):** The instant Esc was pressed at step 4, the game released the hold and scored it as a miss (`seq=[4], match=false`, `offs` incremented to `1`). On resume, the slip scolded `"That was four. Try for seven."` and Ambrose said `"That wasn't seven. I put mine down on seven."`, even though the pause box reads `"Stopped. Nobody minds."` `sound.counts()` also reset from `14.51` to `0`.
  4. *(Secondary clock leak while paused)* On `tide-steps`, `sound.counts()` read `7.93` right after pressing Esc and `13.81` five seconds later while paused, because `score.clock()` returned `null` and `sound.counts()` fell back to raw wall-clock `own` (`performance.now()`).
- **What should have happened:** Pausing should freeze the hold, the bout, and the watched dance without scoring a miss. Resuming should continue the music clock (`sinceCue` / `counts()`) from where it stopped, so the watched dance continues forward from count 8 and the 4-count hold starts at once.
- **How bad it is for a first player:** High. Any player who pauses to answer the door or check settings during the climax dance watches the two dancers glide backward across the floor and repeat the opening. Pausing mid-count penalizes them with a recorded miss or stalls the next hold behind a nonsensical tape countdown.
- **Pictures:** `pause_dance_before.jpg`, `pause_dance_paused.jpg`, `pause_dance_after_05s.jpg`, `pause_dance_after_2s.jpg`, `pause_dance_after_4s.jpg`, `pause_shop_before.jpg`, `pause_shop_paused.jpg`, `pause_shop_after.jpg`, `pause_steps_before.jpg`, `pause_steps_after.jpg`.
- **Where in the code:**
  - `score/score.js:1128` (`describe` computes `since = (P - l.p0) / STEPS`) and `score/score.js:1177` (`unpause` overwrites `x.p0 = P` after a suspend, which zeroes `sinceCue`).
  - `play/src/sound.js:17` (`counts()` derives its count from `c.sinceCue`, and falls back to wall-clock `own` when `score.clock()` is `null` during pause).
  - `play/src/company.js:139` (`danceStage` pulls `F.lead` and `F.c` toward `sound.counts()`, dragging the dance backward when `counts()` drops to `0`).
  - `play/src/bout.js:41` (`c - this.end <= TUNE.join` is true when `c - this.end` is negative (`0.11 - 7 = -6.89`), locking `this.start = this.end = 7` and triggering the `"tape comes round in ..."` branch in `play/src/main.js:148`).
  - `play/src/main.js:124` (`pause()` calls `if (q?.bout) q.bout.up(performance.now())`, which evaluates and logs the interrupted hold as a finished attempt).

---

### Fault 2 — Reloading or reopening on Patten Row before the shop door locks the street behind a stale walk gate and shows the old tram aim

- **What was done:** Got off the tram onto Patten Row, walked a short way left while `"The sea is coming up through the drains in Patten Row..."` was on the page (`x=17.482`), then reloaded the page and also closed/reopened it.
- **What was seen:** After both reload and reopen, Berit stood on Patten Row at `x=17.482`, but the aim reverted to `"now: Get off the tram."`, the line `"The sea is coming up..."` vanished from the page, and the foot showed `"Walk along the street. ← →"`. Walking left did not trigger any of the three Patten Row lines for the entire 14-metre walk — even standing right outside T. Tull's window at `x=3.75`, the game still showed `"now: Get off the tram."` and `"Walk along the street."` Only walking all the way into `near('shop-door')` (`x <= 3.33`) released the gate and showed all three street lines at the door.
- **What should have happened:** Patten Row should reopen with `"The sea is coming up..."` on the page, `"now: Find Ambrose Tull's shop."` as the aim, and the next two street lines appearing every 3 metres as Berit walks left toward the shop.
- **How bad it is for a first player:** High. The aim tells them to get off a tram they already left, and the street plays silent and unresponsive for 14 metres until they happen to reach the exact door trigger.
- **Pictures:** `08_patten_before_door_before.jpg`, `08_patten_before_door_reload.jpg`, `08_patten_before_door_reopen.jpg`, `error_state.jpg`.
- **Where in the code:**
  - `play/src/main.js:40,43`: `walkedTo` starts at `Infinity` and is set to `w.b.x` (`3.084`) on the first line of `training-room`, then never cleared when changing scenes.
  - `play/src/main.js:85,88`: `mark()` captures `point` before line 238 (`# scene: patten-row # walk: 3 # auto`) runs, so `point` holds `aim: "Get off the tram."` and `walked: 3.084`. While line 238 is on the page (`waiting()` is true), `save()` writes `point` together with `place.set: "patten-row"` and `me.x: 17.482`.
  - `play/src/main.js:164,38`: On resume, `unpack()` puts Berit in `patten-row` at `x=17.482`, restores `walkedTo = 3.084`, and `before()` skips `w.go` because `s === now`. Line 38 then checks `walkedTo - w.b.x < 3` (`3.084 - 17.482 = -14.4 < 3`). Because Patten Row's left bound is `1.6`, `3.084 - x` can never reach `3`, so only `near('shop-door')` can break out of the gate.

---

### Fault 3 — On a continuous playthrough past 60 lines, reloading or reopening resurrects an old shop item card at the bottom of the page in later scenes

- **What was done:** Played straight from the training room through the shop (looking at three objects, ending with the boathook) and tide steps without reloading in between, then closed and reopened after the decision — once on `"We do it as it was..."` (`restore`), once on `"Then take these home..."` (`leave`), and once on `"It is Monday morning..."` in `weighhouse-lobby` (`remake`).
- **What was seen:** Before closing, the boathook card had long since scrolled off the page (`hasCard: false`). After reopening, on all three runs, the large illustrated boathook card suddenly reappeared at the bottom of the right-hand column right above the replayed line — even in the Weighhouse lobby on Monday morning.
- **What should have happened:** An item card that was evicted from the page history should not be saved or redrawn when resuming later in the chapter.
- **How bad it is for a first player:** Medium. Almost every real player plays continuously from the shop to the Weighhouse, so closing the browser after the tide steps or on Monday morning puts an unrelated boathook drawing in the middle of the current conversation.
- **Pictures:** `dec_restore_before_close.jpg` vs `dec_restore_after_reopen.jpg`; `dec_leave_before_close.jpg` vs `dec_leave_after_reopen.jpg`; `dec_remake_before_close.jpg` vs `dec_remake_after_reopen.jpg`.
- **Where in the code:**
  - `play/src/book.js:12` trims the page with `while (page.children.length > 60) page.firstChild.remove()`, which removes the `<canvas class="card">` element from the DOM without nulling the `card` variable.
  - `play/src/book.js:23`: `since` walks `for (let e = card?.nextElementSibling; e; ...)`. On a detached node `nextElementSibling` is `null`, so `n` is `0`, `card && n < 16` is true, and `since()` returns `0`.
  - `play/src/main.js:164`: sees `cardLine` (`"boathook"`) and `s.since != null` (`0`), and calls `book.picture(cardLine, w.state(cardLine), 0)`, appending the old card at the end of the restored column.

---

### Fault 4 — Reloading while seated on the tram permanently loses the close-up zoom

- **What was done:** Reloaded the page while seated on `tram-nine`, both in the middle of the finger count (`05_tram_fingers_mid`) and while choosing a body part (`06_tram_ask_part`).
- **What was seen:** Before reload, the camera was zoomed in to `1.298`, framing Berit and the child close up so their hands on their knees were clear. After reload, the camera stayed zoomed out at `1.02`, showing the driver's cab and front window on the left, and never zoomed back in. Closing and opening a fresh tab did zoom in to `1.298` (though frame 1 started at `1.042` and eased in over ~1 second).
- **What should have happened:** Both reload and close-reopen should hold the `1.298` close-up zoom whenever Berit is seated on the tram.
- **How bad it is for a first player:** Medium. On reload, the tram finger-marking scene stays pulled back too far to read the child's and Berit's hands clearly.
- **Pictures:** `05_tram_fingers_mid_before.jpg`, `05_tram_fingers_mid_reload.jpg`, `05_tram_fingers_mid_reopen.jpg`, `06_tram_ask_part_reload.jpg`.
- **Where in the code:**
  - Race between `loadArt` (`play/src/main.js:17`) and `start()` (`play/src/main.js:160-164`). On reload, cached fonts let `document.fonts.load` resolve before all inline PNGs finish decoding. `unpack()` runs `w.go('tram-nine')` -> `seat()` (`play/src/company.js:108`), which sets `this.Z = 1.298`. Then `loadArt` finishes and calls `w.sized = null; w.size()`.
  - `play/src/world.js:25` (`World.size()`) unconditionally resets `this.Z = Math.max(1.02, TUNE.zoom * S / this.S)` (`1.02`) and never reapplies `seat()`'s close-up `Z` (resizing the window while seated hits the same bug).

---

### Fault 5 — Reloading on the closing card permanently draws the flat stand-in patten instead of the illustrated art

- **What was done:** Reached the closing card (`1. Laying Out`, `restore`, toes toward the stage) and reloaded the page.
- **What was seen:** The closing card opened with the right wording, but the picture above the text was the flat procedural stand-in patten (plain brown trapezoid with triangular straps) instead of the painted pair, and it stayed that way forever. Closing and reopening in a new tab drew the illustrated pair properly.
- **What should have happened:** The closing card should show the illustrated patten pair on both reload and reopen.
- **How bad it is for a first player:** Medium. Reloading on the final card replaces the chapter's closing illustration with rough placeholder art.
- **Pictures:** `32_stage_closing_card_before.jpg`, `32_stage_closing_card_reload.jpg`, `32_stage_closing_card_reopen.jpg`.
- **Where in the code:**
  - Same `loadArt` vs `start()` reload race. `start()` (`play/src/main.js:167`) calls `closing()` (`play/src/main.js:80-81`) before `eighth-held-line` has finished decoding, so `w.shoe()` (`play/src/handling.js:114`) falls back to procedural `patten()`.
  - When `loadArt` finishes (`play/src/main.js:17`), its callback runs `book.redraw()` for right-column cards, but never redraws the `#close` canvas.

---

### Fault 6 — First-frame painted-figure glitches on reload and reopen (blank flash on reload; shadows without figures on watched-dance reopen; kneeling bounce on mid-lean)

- **What was done:** Recorded frame 1 (`draws === 1`) immediately on reload and reopen at every checkpoint.
- **What was seen:**
  1. **Blank frame-1 flash on reload:** On `17_steps_before_lean`, `18_steps_mid_lean`, and `29_stage_watched_dance` reloads, the frame-1 stage canvas was completely blank/transparent (`21 KB`) right after `draws === 1`, then redrew cleanly on the next frame.
  2. **Shadows with missing figures + position jump on watched-dance reopen:** On `29_stage_watched_dance` reopen, frame 1 drew the brick stage and **two oval floor shadows with neither Berit nor Ambrose drawn above them**. Berit also briefly started at her saved mid-dance `x = 5.30` before the 0.5 s cut jumped her back to `x = 2.90` to restart the dance.
  3. **Wrong pose on frame 1 of tide-steps lean:** On `17_steps_before_lean` reopen, frame 1 drew Berit facing straight out toward the viewer with her arms at her sides before turning to Ambrose. On `18_steps_mid_lean` reopen, frame 1 drew both figures mid-kneel with hands unjoined (`bkneel=0.49`–`0.67`), and both then stood back up over ~1 second.
- **What should have happened:** Frame 1 after resume should show the settled room and painted figures in the right pose without a blank wipe, shadow-only frame, or kneeling bounce.
- **How bad it is for a first player:** Low to medium. Each glitch lasts from one frame to about a second, then settles cleanly, so it never blocks play, though the shadow-only frame and kneeling bounce are visibly jarring with the painted figure.
- **Pictures:** `29_stage_watched_dance_reopen_f1.jpg`, `17_steps_before_lean_reopen_f1.jpg`, `18_steps_mid_lean_reopen_f1.jpg`, `17_steps_before_lean_reload_f1.jpg`, `18_steps_mid_lean_reload_f1.jpg`, `29_stage_watched_dance_reload_f1.jpg`.
- **Where in the code:**
  - Blank reload flash: `play/src/main.js:17` (`loadArt` callback calls `w.size()`) and `play/src/world.js:25` (`this.cv.width = this.W * d` wipes the canvas mid-frame).
  - Shadow-only frame 1: `play/src/drawn.js:20` (non-`exact` painted figures finish 1–2 frames asynchronously after the first `render()` call, while ground shadows draw immediately).
  - Watched-dance position jump: `play/src/saved.js:11,17` places Berit at her saved mid-dance `x` before `startFinale()` (`play/src/company.js:135-136`) runs its 0.5 s cut to `F.from + 0.6`.
  - Mid-lean bounce: `play/src/saved.js:5-6` restores `b.want.kneel` (`~0.5`), while `Lean` (`play/src/bout.js:69`) restarts at `this.p = 0`, pulling `want.kneel` back to `0`.

---

### Fault 7 — Selected body part on the tram resets to knee, and the seated child loses her hand pose after Berit stands up

- **What was done:** (a) Highlighted `"Ask your spine"` (`part = 'back'`) while seated on the tram (`06_tram_ask_part`), then reloaded and reopened. (b) Stood by the tram door (`07_tram_standing_door`), then reloaded and reopened.
- **What was seen:** (a) Both reload and reopen reset the selected part to `"Ask your knee"` (`part = 'knee'`), moving Berit's hand back to her knee. (b) When standing at the tram door, the seated child (`x=2.112`, off-screen left) had `hands: { l: null, r: null }` instead of resting her hands on her knees (`handsL/R: false` vs `true` before reload).
- **What should have happened:** The selected part on the tram should stay on `spine`, and the seated child should keep her hands on her knees even after Berit stands up.
- **How bad it is for a first player:** Low. One arrow press re-selects the spine, and the child is off-screen at the door unless the player walks back left down the tram.
- **Pictures:** `06_tram_ask_part_before.jpg`, `06_tram_ask_part_reload.jpg`, `06_tram_ask_part_reopen.jpg`, `07_tram_standing_door_reload.jpg`.
- **Where in the code:**
  - `play/src/saved.js:11-22` does not save `w.part`, and `play/src/main.js:63` (`offer()`) calls `w.attend(1)`, which always selects the first part (`knee`).
  - `play/src/saved.js:17` calls `w.standOnTram(true, s.me.x)` right after `w.go('tram-nine')` before `tramHands()` (`play/src/company.js:116-120`) ever runs, and `companyStep()` (`play/src/company.js:156`) only updates `tramHands()` while `this.seated` is true.

---

### Fault 8 — Continuous WebGL `READ-usage buffer` console warnings on the Apple GPU

- **What was done:** Logged all browser console warnings across every reload, reopen, decision run, and pause check on Apple M2 Max Chrome.
- **What was seen:** Chrome printed `performance warning: READ-usage buffer was written, then fenced, but written again before being read back...` continuously whenever painted figures drew: 4–57 warnings per normal reload/reopen (1,994 total across the 66 checkpoint comebacks), 327–341 during the watched dance with chalk dancers, and 824–951 during full runs until Chrome capped reporting with `"WebGL: too many errors, no more errors will be reported to the console for this context."` No visible defect was tied to these warnings.
- **What should have happened:** Painted figure rendering should not trigger repeated GPU readback pipeline stall warnings on Apple Metal.
- **How bad it is for a first player:** Very low directly (invisible unless DevTools is open, no crash or draw corruption seen), though it signals wasted GPU readback work during the chalk-company dance.
- **Pictures:** None (console-only; visible in `chapter1-log.json`, `decisions-log.json`, and `pause-log.json`).
- **Where in the code:** WebGL2 readback path inside `src/figure.js`, called through `play/src/drawn.js:12-20`.

---

## 5. What Was Not Checked and Why

- **Sound by ear:** Nobody listened to the sound. The test Chrome instance was muted; only the page's music cue IDs, `dim` memory values, `AudioContext` state, and `score.clock()` / `score.getState()` numbers were inspected.
- **Green kneeler unwrapped path on tide steps:** The coat-on-stone path was used at the tide steps; reloading with `green-kneeler` unwrapped (`bare: true`) and set down as the pad was not tested separately.
- **`pressMode` ("press once to begin, once to end") and mouse-only play:** All runs used default hold-Space mode and keyboard arrow keys, as asked.
- **Reloading mid-cut or mid-animation:** Reloading during a 2-second `# scene:` travel screen (`w.hold.text`), mid-lift/drop animation (`w.taking` / `w.setting`), or mid-`Pell` exit walk in the training room was not separately timed.
- **Closing and restarting the entire Chrome process:** Reopen tests closed the page and opened a fresh page in the same browser context, as asked (keeping `localStorage` intact in the profile); restarting the browser binary was disallowed by the test setup.
- **Other GPUs, browsers, or Retina DPR=2 / narrow viewports:** Only Chrome at `1440x860` (`devicePixelRatio = 1`) on `Apple M2 Max` was tested.
