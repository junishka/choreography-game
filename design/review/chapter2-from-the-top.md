# Second round on chapter two (`2. Herring`): the run from the top, heard

> **Checked by the Mac chat that has C3, 30 December.** Gemini played main as of `6ee6c85`: the music wired into the run from the top, but before the walk to the bench and the stage walks. My own runs of the same build on the chip agree with its numbers where they overlap: 0 waits with the right keys and 7 with late ones, her count on the music's at every join, 119 to 121 a second, and in my stills she is clear of the porters at the wall (`chapter2-look/6-from-the-top-on-the-wired-music.jpg`). **Not checked by me:** everything heard, its measured gaps and decibels, its ten starts of `herring-across`. Its drivers are `play/tools/c2r2-*.cjs`; its copied outputs are in `chapter2-from-the-top-notes.md`.


Played painted (never `figure=plain`), by keyboard, on the Mac's graphics chip, with Web Audio recorded and heard directly by ear:
- Three normal runs of `?from=pell-asks` with `TOP=1` to `Restore` (`out2/top-ok-1.mp3`, `top-ok-2.mp3`, `top-ok-3.mp3`; sliced `from-the-top` listens `out2/ok1-top.mp3`, `ok2-top.mp3`, `ok3-top.mp3`).
- Two late-key runs of `?from=pell-asks` with `LATE=1 TOP=1` to `Restore` (`out2/top-late-1.mp3`, `top-late-2.mp3`; sliced `out2/late1-top.mp3`, `late2-top.mp3`).
- One full stage run from `?from=porters` with `TOP=1` (`out2/porters-top-audio.webm`, sliced elbow-to-top `out2/elbow-to-top.mp3`), plus painted stills and per-frame porters telemetry (`out2/stills-top/`, `out2/stills-top-late/`).
- Ten starts of `herring-across` (`out2/across10/`) and visual/audio checks of every remaining round-one point (`out2/check5/`, `out2/check5/square-rain.mp3`).

Every run finished with `walked by itself []` and `errors []`. Every frame time below was recorded on a machine where other jobs may have been using the graphics chip at the same time. Stills are in `chapter2-from-the-top/` (15 files, all `121–197 KB`, well under 400 KB).

---

## Findings, most serious first

The run from the top itself (`top-herring`, its two joins, `score.wait()`/`score.go()`, the balance, and the porters) works very well. The most serious faults on today's main are the studio/square/Leave overlaps still waiting on other branches, plus small polish items in the run itself:

1. **Square `herring-far-side` overlap at `ready` and kick on count 10 (still there).** Casimir still walks straight through Berit at `ready` and collides with her kick on count 10 (`review/14-farside-ready-and-kick-still-overlap.jpg`, `play/src/phrase.js:23, 118`).
2. **`herring-across` start slide, 18 cm frame-1 jump, and Casimir's foot on the telephone at its end (still there + new end overlap).** Across 10 of 10 runs (`out2/across10/`), Casimir still glides sideways at `1.58–1.64 m/s` during `place` (while `herring-warped`'s `stay: 5.5` overlaps `P.path`) and still jumps `18.34–18.80 cm` in one frame on frame 1 of `run` (`play/src/watched.js:28`, `play/src/phrase.js:118`, `play/src/clip.js:43`). At the end of `herring-across`, Casimir's bare right foot now lands squarely on top of the telephone (`casX = 6.348`, `phoneX = 6.284`, `review/13-across-foot-on-phone-and-ring.jpg`).
3. **Leave's eight porters still stand in a row directly under the seven lights.** Despite `"Watch the lights, and nobody there."`, all eight porters stand right beneath the travelling pools of light (`review/15-leave-porters-still-under-lights.jpg`, `play/src/watched.js:32`).
4. **Ringing telephone still off-screen right on `"A telephone is ringing, face down on the floor."`** The phone sits 310 px past the right edge of the canvas (`phoneScreenX = 1361`, `canvasW = 1051`, `review/13-across-foot-on-phone-and-ring.jpg`, `story/chapter2.ink:182`).
5. **Rain on the square still drops out during `herring-far-side` and `herring`, with `# music: off` between them.** `learn-herring` still cuts `rain-square` out at `27.08 s` in `out2/check5/square-rain.mp3`, `# music: off` on `"That kick goes on the timesheet."` (`34.53 s`) still drops into silence with no rain while the player reads before `herring`, and `learn-herring` still runs on past `herring` (`50.95–53.80 s`) until `rain-square` cuts back in (`story/chapter2.ink:240–253`).
6. **Casimir's studio bow (`herring-warped` count 12) now comes up behind Berit's shoulder.** With Berit sitting left (`HERS.x = 1.5`) for the getting up, Casimir's bow moving left from `x = 5.4` ends right behind her (`review/12-studio-casimir-center-and-warped.jpg`, `play/src/watched.js:28`).
7. **Truncated preview pills on the right edge of the `from-the-top` strip (`play/src/top.js:54, 69`).** Because `WIDE = 13` previews the start of the next phrase on the right edge, page 1 ends with a lone `1` over `(space)` (`review/03-top-knocks-and-wall-clear.jpg`), the balance page ends with `1 2` over `hold space` for a 4-count hold (`review/04-top-balance-strip.jpg`), and the getting-up page ends with Herring's `1 2 3 4` over `hold →` without count 5 (`review/05-top-join-rise-porters-walk.jpg`).
8. **Minor musical / stage blemishes in the new rehearsal flow:**
   - Two consecutive 1-count waits at the start of Herring in `LATE=1` (`76.45–77.54 s` and `78.63–79.72 s` in `out2/top-late-1.mp3`) make the clarinet drop in and out twice in four seconds — never a stutter or off-beat, just slightly stop-start.
   - `herring-again` starts `learn-herring` immediately on Wen's `"Places. I've written them down."`, playing `7.8 s` of looping melody before Berit breathes in for count 1 (`out2/elbow-to-top.mp3` `0:08.5–0:16.3`).
   - On `pell_asks`, Pell's offstage speech bubble floats directly over Casimir's head (`review/01-pell-asks.jpg`).
   - The gap from Knock 2 to `top-herring` count 1 is `31–52 ms` longer than the `0.800 s` knock interval (audible only as a tiny musical breath, not a stumble).

---

## The six judgements, in order

### 1. The run from the top with the right keys (three runs, heard)

All three runs (`out2/top-ok-1.mp3`, `top-ok-2.mp3`, `top-ok-3.mp3`; sliced `ok1-top.mp3`, `ok2-top.mp3`, `ok3-top.mp3`) finished cleanly with `odd: {}`, `frames 160 to 1589`, `steps back 0`, `waits 0`, `silent false`, and `met` within `±0.0001` of a count at every single part join.

| Run | Knock 1 → Knock 2 (WAV peak) | Knock 2 → count 1 onset / `heardA` | Laying Out → Getting Up (`rise` 1) | Getting Up → Herring (`herring` 1) | Dance end (`top_over`) vs final chord / `score_finished` |
|---|---|---|---|---|---|
| Run 1 (`top-ok-1.mp3`) | `30.433 → 31.225 s` (`0.792 s`) | `32.056 / 32.081 s` (`0.831 / 0.856 s`) | `59.415 s` (`+27.334 s`) | `65.548 s` (`+33.467 s`) | `79.669 s` vs `79.717 s` / `79.801 s` |
| Run 2 (`top-ok-2.mp3`) | `30.350 → 31.161 s` (`0.810 s`) | `31.993 / 32.019 s` (`0.832 / 0.858 s`) | `59.353 s` (`+27.334 s`) | `65.486 s` (`+33.467 s`) | `79.601 s` vs `79.655 s` / `79.768 s` |
| Run 3 (`top-ok-3.mp3`) | `30.436 → 31.225 s` (`0.790 s`) | `32.077 / 32.112 s` (`0.852 / 0.887 s`) | `59.446 s` (`+27.334 s`) | `65.579 s` (`+33.467 s`) | `79.696 s` vs `79.748 s` / `79.852 s` |

- **The two knocks before the music (`30.4 s` and `31.2 s` in `top-ok-1.mp3`, `0:03.4` and `0:04.2` in `ok1-top.mp3`, `review/03-top-knocks-and-wall-clear.jpg`):** **Yes, they set the speed cleanly.** The two knocks sit `0.79–0.81 s` apart (exact match to Laying Out's `0.800 s` count). The first note of `top-herring` arrives `0.83–0.85 s` after Knock 2 (`31–52 ms` over `0.800 s`), which sounds to the ear like a tiny natural intake of breath before the organ chord blooms — never late or awkward.
- **Laying Out into the getting up (`59.4 s` in `top-ok-1.mp3`, `0:32.4` in `ok1-top.mp3`, `+27.334 s` from count 1, `review/05-top-join-rise-porters-walk.jpg`):** **Seamless — no lurch, no gap, no doubled beat.** Count 34 resolves cleanly with its `0.133 s` breath (`58.48–59.41 s`), then the low clarinet and organ sink directly into the slower `1.227 s` getting-up pulse. (In code, `top_part` flips to `idx 9` at `59.286 s`, `0.129 s` early during the `tail: 4/30` breath while `g` holds still at `36.0`, which simply gives `0.13 s` helpful advance notice of `Hold ↓`.)
- **Getting up into Herring (`65.5 s` in `top-ok-1.mp3`, `0:38.5` in `ok1-top.mp3`, `+33.467 s` from count 1, `review/07-top-join-herring.jpg`):** **Seamless — no lurch, no gap, no doubled beat.** Five slow rising counts pass over soft wooden footsteps as the porters take their marks, and right on `+33.467 s` the clarinet and band stride straight into Herring's `1.090 s` pulse with `met = 0.000`.
- **The balance in one count (`51.28–52.08 s` in `top-ok-1.mp3`, `0:24.3–0:25.1` in `ok1-top.mp3`, `frames 733–764`, `review/04-top-balance-strip.jpg`):** **Looks and sounds right, not hurried.** Visually, frames `733–764` are a held arabesque balance (`97` rendered frames over `0.787 s`); shortening that held shape from `1.07 s` to `0.80 s` keeps it poised and graceful rather than rushed. Musically, the organ holds cleanly across the count into the final five without any jolt.
- **Where the cue ends against where the dance ends (`79.67–83.5 s` in `top-ok-1.mp3`, `0:52.7–0:56.5` in `ok1-top.mp3`, `review/08-top-herring-c10-and-c13.jpg`):** **Right on the mark.** The dance finishes frame `1589` (`79.67 s`) `48–54 ms` before the final resolving chord blooms (`79.72 s`, `score_finished` `79.80 s`). The chord rings out untouched for `1.55 s` (`top.js:174`'s `1.6 s` pause), and when Pell speaks `"The tea's cold. From the top, or Herring? # music: off"` at `81.27 s`, the remaining tail fades smoothly over `2.5 s` (`-28.7 → -89.1 dB` by `83.5 s`) with zero cut-off.

### 2. The run from the top with late keys (two runs, heard)

Both late runs (`out2/top-late-1.mp3`, `out2/top-late-2.mp3`; sliced `late1-top.mp3`, `late2-top.mp3`) triggered `7` waits (`7 score_wait`, `7 score_go`), finished `frames 160 to 1589` with `odd: {}`, `steps back 0`, `walked by itself []`, `errors []`, and rejoined the beat within `0.0043` of a count (`< 5 ms`) every single time.

Measured in `out2/top-late-1.mp3` (`clip` = seconds in `out2/late1-top.mp3`):

| Wait | Stretch & count | Hold window (`top-late-1.mp3` / clip) | Duration | WAV level: pre → HOLD → post | `met` error on return | How it sounds |
|---|---|---|---:|---|---:|---|
| 1 | Laying Out c2 (slip) | `39.06–39.86 s` (`0:07.1–0:07.9`) | `0.799 s` (1 c) | `-24.5 → -35.5 → -39.8 dB` | `+0.0012` | Quiet held chord breath; melody returns softly on the beat. |
| 2+3 | Laying Out c11 (late + early) | `47.06–49.46 s` (`0:15.1–0:17.5`) | `2.400 s` (3 c) | `-30.5 → -35.4 → -28.4 dB` | `+0.0008` | Warm sustained low bed breathing cleanly for 3 counts; full tune swells back dead on the beat. |
| 4 | Getting up c1 (early) | `69.22–70.45 s` (`0:37.2–0:38.5`) | `1.226 s` (1 c) | `-26.8 → -37.0 → -24.4 dB` | `+0.0002` | Audible warm held chord; rise c2 enters cleanly on the beat (`review/06-top-late-rise-walk.jpg`). |
| 5 | Herring c1 (early) | `76.45–77.54 s` (`0:44.4–0:45.5`) | `1.090 s` (1 c) | `-24.2 → -33.9 → -24.2 dB` | `+0.0001` | Quiet held vamp over footsteps; c2 enters dead on the beat. |
| 6 | Herring c2 (early) | `78.63–79.72 s` (`0:46.6–0:47.7`) | `1.090 s` (1 c) | `-24.5 → -35.5 → -24.6 dB` | `+0.0019` | Second 1-count hold right after c2: clean on the beat, slightly stop-start back-to-back with Wait 5. |
| 7 | Herring c7 (late `↑`) | `85.17–86.26 s` (`0:53.2–0:54.3`) | `1.090 s` (1 c) | `-23.8 → -35.0 → -25.9 dB` | `+0.0011` | Clear held harmony; c8 enters dead on the beat (`review/10-top-late-herring-7-fixed.jpg`). |

- **Held note, stutter, or silence?** **Clearly a held chord**, about `10–11 dB` quieter than the melody (`-33.9` to `-37.0 dB` vs `-23.8` to `-26.8 dB`). Never dead silence, never a stutter, never a click or pop. `top-late-2.mp3` sounded identical across all seven waits (`met` max `0.0043`).
- **Does she come back in on the beat?** **Yes, every time.** Every wait lasts an exact integer number of counts (`0.80`, `2.40`, `1.23`, `1.09 s`) and every return lands within `0.004` of a count of the downbeat.

### 3. Pell's question and Herring once more

Heard end-to-end from `?from=porters` in `out2/elbow-to-top.mp3` (`0:00–0:48`, matching `44–92 s` of `out2/porters-top-audio.wav`):

- **Elbow into Pell's question (`0:00–0:08.5`, `review/01-pell-asks.jpg`):** `count-lost` fades smoothly over `2.5 s` (`0:01.7–0:04.2`) as Oskar calls `"Eleven."`, leaving counts 11–13 over quiet bare footsteps (`0:03–0:07`). Oskar's lines and Pell's dry `"From the top, Lome? Or Herring once more?"` land in calm, natural room silence. One small visual snag: Pell's offstage speech card floats directly across Casimir's head (`review/01-pell-asks.jpg`).
- **Into `learn-herring` again (`0:08.5–0:31.1`, `review/02-again-countin.jpg`):** Picking `"Herring once more."` starts `learn-herring` at once on Wen's `"Places. I've written them down."` (`0:08.5`). Because the porters walk back to their marks and Berit then counts `"Five, six, seven, eight."`, the looping clarinet plays `7.8 s` before count 1 (`0:16.3`). It reads clearly as rehearsal practice rather than a show run, though starting the cue a moment later (once they arrive) would tighten that 7.8 s intro.
- **Back to Pell's question and into the run (`0:31.1–0:36.5`):** When `herring-again` finishes (`0:31.1`), Pell's `"Again? From the top, or Herring? # music: off"` fades `learn-herring` smoothly out over `2.5 s` (`0:31.1–0:33.6`) while Berit walks to mark `1` and the porters walk to the wall. Two seconds of quiet follow, then her breath (`0:34.8`), the two knocks (`0:34.9`, `0:35.7`), and `top-herring`'s organ opening (`0:36.5`). That shift from Herring's loop into quiet knocks and Laying Out's solemn opening reads and sounds genuinely fine.

### 4. The porters during the run ("nobody vanishes")

Measured across every single frame in `out2/stills-top/telemetry.json` and `out2/stills-top-late/telemetry.json`:

- **Do they stand clear of her during Laying Out? Yes.** `B.wall` sits at `4.14 m` (`+0.30 m` past Berit's furthest joint reach `3.84 m`), leaving a minimum joint-to-joint gap of **`15.5 cm`** (`15.6 cm` in `LATE=1`) between Berit's outstretched hand (`f = 768`) and Porter1 (`minX = 3.995 m`). Visually (`review/03-top-knocks-and-wall-clear.jpg`, `review/04-top-balance-strip.jpg`), she has a wide, clean pool of empty boards with the porters watching from the wall.
- **Does the walk to their places read? Yes — it is the best moment in the run.** All eight porters leave the wall together on the exact beat she sits down (`g = 36.0`, `review/05-top-join-rise-porters-walk.jpg`, `review/06-top-late-rise-walk.jpg`), reach their marks cleanly in `1.3–2.1 s` (`g = 37.06` Oskar to `37.73` Porter1), stand quietly watching while she finishes rising, and lift their arms into Herring between `g = 40.55` (Wen) and `40.94` (Oskar) (`review/07-top-join-herring.jpg`). Afterwards they finish count 13 (`review/08-top-herring-c10-and-c13.jpg`) and walk smoothly back to the wall in sight (`review/09-top-porters-return.jpg`).
- **Does anybody appear, vanish, or jump in one frame? No.** Both the normal and `LATE=1` full-stage telemetry recorded **`jumps: 0`** (zero single-frame moves `> 15 cm`) and **`vanishes: 0`** across all ten characters from `herring-places` through `from-the-top` and the return to the wall.

### 5. Status of first-round points on today's main

- **The lost count's strip:** **Gone (mended).** Counts `1–6` stay, keys disappear, `7–13` drop out one by one, and the line says `"You have lost the count. There is nothing to press."` (`review/11-lost-strip-mended.jpg`).
- **Casimir's place in the studio (now centred for getting up) and the start of `herring-across` (10 starts):** **Changed / split.** Sitting centred (`HIS.x = 3.35`, `HERS.x = 1.5`) makes the getting-up staging much better (`review/12-studio-casimir-center-and-warped.jpg`), though two new studio overlaps appear: Casimir's bow on count 12 of `herring-warped` ends right behind Berit's shoulder (`review/12-studio-casimir-center-and-warped.jpg`), and his bare foot lands directly on the telephone at the end of `herring-across` (`review/13-across-foot-on-phone-and-ring.jpg`). At the start of `herring-across` (`out2/across10/`), long catch-up slides at `run` are `0 of 10`, but **both round-one glitches are still there in `10 of 10` runs**: a `1.58–1.64 m/s` sideways `clipFade` slide during `place` and an `18.34–18.80 cm` single-frame jump on frame 1 of `run`.
- **The far side's `ready` and the kick on 10:** **Still there.** Casimir still walks straight through Berit at `ready` and collides with her kick on count 10 (`review/14-farside-ready-and-kick-still-overlap.jpg`).
- **Leave's porters under the lights:** **Still there.** All eight porters still stand in a row directly beneath the seven travelling lights while the aim says `"nobody there"` (`review/15-leave-porters-still-under-lights.jpg`).
- **The telephone as it rings:** **Still there.** On `"A telephone is ringing, face down on the floor."`, the phone sits `310 px` off-screen right (`review/13-across-foot-on-phone-and-ring.jpg`).
- **The rain and the 3.3 s of silence round the far side:** **Still there.** `learn-herring` still replaces `rain-square` at `herring-far-side` (`27.08 s` in `out2/check5/square-rain.mp3`), `# music: off` (`34.53 s`) still leaves dry silence while the player reads before `herring` (with a quick key press here, a `0.38 s` dip and abrupt clarinet restart; with normal reading pace, ~3.3 s of dry silence), and `learn-herring` still bleeds past `herring` (`50.95–53.80 s`) until `rain-square` cuts back in.
- *(Noted in passing: C2's real painted shirts and poster close-up cards and the book's `# way:` scene-bridge lines are now live on main and read sharply, and C3's late-key strip mismatch on Herring 7/8 is gone: `review/10-top-late-herring-7-fixed.jpg`.)*

### 6. The whole of the run as a thing to play

- **Is it good to play, or long?** **Good to play, not too long.** At `47.7 s` (`49.3 s` with the two knocks), its three distinct tempos (`27.3 s` Laying Out → `6.1 s` Getting Up → `14.2 s` Herring) and the porters' mid-run entrance keep momentum rising all the way to count 13. Crucially, being late holds a warm chord instead of forcing a restart, so trying it feels inviting rather than punishing.
- **What a first-time player would lose track of:**
  1. **Truncated preview bars on the right edge of the 13-cell strip** (`review/03-top-knocks-and-wall-clear.jpg`, `review/04-top-balance-strip.jpg`, `review/05-top-join-rise-porters-walk.jpg`): seeing `1 2` under `hold space` when the actual hold is 4 counts, or Herring `1 2 3 4` without count 5, can briefly mislead the eye before the page flips.
  2. **The key-grammar jump at `+27.3 s` (`Laying Out → Getting Up`):** after 34 counts of nothing but `space`, switching immediately to rapid `↓ → ↑ → ↓ → ↑` swaps on every count — right as the eight porters walk onto the stage and draw the eye — is the easiest spot to slip.
  3. **The second grammar jump at `+33.5 s` (`Getting Up → Herring`):** going straight from holding `↑` into holding `→` on a newly flipped 13-count Herring page, and remembering that counts 7 and 8 are quick taps (`↑`, `↓`) after five counts of holding `→`.
  4. **The single-dot balance (`·` at `+19.2 s`, `review/04-top-balance-strip.jpg`):** only `0.80 s` wide between two `space` holds; pressing `space` one beat early trips an early hang.

---

## Frame times by run

*Note next to every frame time below: other jobs may have been using the Mac's graphics chip at the same time.* Format: `[frames/s, frames over 20 ms, longest frame ms, seconds]`.

| Run | `weighhouse-stage` | `herring-again` | `from-the-top` | `herring-restored` | `herring-last` | Other rounds (if run) |
|---|---|---|---|---|---|---|
| Normal 1 (`top-ok-1`, chip may be shared) | `[117, 12, 33, 31]` | `[112, 32, 42, 26]` | `[119, 9, 27, 54]` | `[120, 1, 42, 18]` | `[120, 0, 15, 2]` | — |
| Normal 2 (`top-ok-2`, chip may be shared) | `[116, 36, 33, 31]` | `[121, 6, 33, 26]` | `[120, 3, 25, 54]` | `[119, 7, 25, 18]` | `[120, 0, 17, 2]` | — |
| Normal 3 (`top-ok-3`, chip may be shared) | `[115, 51, 34, 31]` | `[114, 32, 41, 26]` | `[114, 42, 35, 54]` | `[120, 11, 25, 18]` | `[121, 0, 16, 2]` | — |
| Late 1 (`top-late-1`, chip may be shared) | `[115, 52, 34, 31]` | `[120, 3, 42, 31]` | `[114, 28, 33, 61]` | `[119, 8, 33, 18]` | `[123, 1, 26, 2]` | — |
| Late 2 (`top-late-2`, chip may be shared) | `[119, 11, 33, 31]` | `[121, 7, 39, 31]` | `[121, 2, 30, 61]` | `[122, 1, 33, 18]` | `[121, 0, 10, 2]` | — |
| From porters (`porters-top-audio`, chip may be shared) | `[118, 23, 233, 44]` | `[119, 5, 25, 23]` | `[118, 31, 31, 54]` | `[122, 2, 41, 18]` | `[122, 0, 17, 2]` | `places [122,0,17,12]`, `middle [120,8,33,20]`, `count-lost [123,0,17,3]`, `elbow [117,1,25,5]` |

Every `from-the-top` run held `114–121 frames/s` with a worst frame of `25–35 ms` across `54–61 s` (chip may be shared).

---

## What was not checked

- **`PRESS=1` inside `from-the-top`**, **`MARK=1` (`M` skip)** inside `from-the-top`, and **reopening a saved game** in the middle of `from-the-top` or `herring-again`.
- **Remake** after `from-the-top` (its removed quick stretch in `watchOn` was not re-recorded in this round; only `Restore` was played after `pell_asks`, and `Leave` was checked visually for the porters under the lights).
- **Chapter one** and **chapter three**.
- **The walk to the bench** (still on a branch, not yet on main).
