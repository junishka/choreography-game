# Chapter two (`2. Herring`): second look on the chip, painted and heard

> **Checked by the Mac chat that has C3, 30 December.** Gemini played main as of `cfa69ac`: before Pell's question, Herring once more and the run from the top, before Casimir was moved to the middle of the studio floor, before the lost count's strip was mended, and before the six close-ups were the developer's pictures. **So its points on the lost count's strip (the boxes all showing 7 and then 8), on the studio's places and on the stand-in close-ups are about a build that is gone.** I looked at its stills for the far side (10, 11), the start of the way across (17, 18), Leave (25), the telephone (22) and the bench (24): each shows what it says. On today's main my own stills show the far side's overlap at "ready" and the telephone out of the picture as it rings, still there (`chapter2-look/`). **Not checked by me:** everything heard, its measured speeds and seconds, its three reloads. Its drivers are `play/tools/c2-*.cjs`; its copied outputs are in `chapter2-second-look-notes.md`.


Played painted (never `figure=plain`), by keyboard, on the Mac's graphics chip, to all three endings (`Restore`, `Leave`, `Remake`), with audio recorded from Web Audio and listened to by ear. Also run once each: `LATE=1` from the square, `PRESS=1` through the whole chapter, ten starts of `herring-across` (plus a four-path trace), and a saved game reopened in the middle of three stage rounds.

Nothing moved Berit by itself in any run (`walked by itself []`, `errors []` everywhere). Every frame time below was taken on a machine where other jobs may have been using the graphics chip at the same time.

Stills are in `chapter2-second-look/` (29 files, all under 400 KB). Audio recordings are in `out/c2-audio-restore.mp3`, `out/c2-audio-leave.mp3`, and `out/c2-audio-remake.mp3` (with the full Restore play split into `out/c2-part1-studio-store.mp3`, `out/c2-part2-square-bench.mp3`, and `out/c2-part3-stage-restore.mp3` for listening).

---

## Findings, most serious first

1. **Casimir walks and kicks straight through Berit in `herring-far-side` on the square.** When the square empties, Casimir finishes on Berit's left (`x ≈ 5.4`). `herring-far-side` puts his mark to her right (`x: +0.95`, `ahead: 0.25`). At `ready` he walks right across her body, is still crossing on count 7, and on count 10 kicks straight into her torso while her right hand passes into his coat. Stills: `review/10-farside-ready-overlap.jpg`, `review/11-farside-c10-kick-overlap.jpg`. Code: `play/src/phrase.js:23, 49, 118`.

2. **Casimir slides sideways into `herring-across` and then teleports 18 cm on frame 1 of `run` (10 of 10 runs).** Two separate faults happen back to back at the start of `herring-across`:
   - Because `herring-warped` keeps `stay: 5.5`, starting `herring-across` within 5.5 s calls `endWatch` and starts a 0.6 s `clipFade` out of his bow while `companyStep` walks him along `P.path`. He glides sideways with legs splayed at `1.44–1.48 m/s` (about 1.5× walking speed) in 10 of 10 normal runs; if the player takes the second choice (`@casimir`), he slides into Berit's knees. Waiting longer than 5.5 s removes this slide. Stills: `review/17-across-start-place-slide.jpg`, `review/18-across-start-choice2-clash.jpg`. Code: `play/src/watched.js:28`, `play/src/chapter2.js:138`, `play/src/clip.js:43`.
   - On frame 1 of `run`, Casimir jumps `18.4–18.8 cm` in a single frame (`20.1–26.0 m/s`) in 10 of 10 runs, even after a long wait. `phrase.js:118` holds him on `frameAt(1.0)` (`1165`) while waiting and switches on frame 1 to `frameAt(1.25)` (`1173.2`, `+8.2` frames), which is under `clip.js:43`'s 14-frame blend threshold.

3. **In the `Leave` ending, the seven lights sweep directly over all eight standing porters.** The text says `"nobody dances"` and `"Watch the lights, and nobody there"`, yet `herring-left`'s `before()` puts the eight porters in a stiff line right across the floor (`x = 1.6` to `5.8`, `z = 0.9`) directly beneath the seven travelling pools of light (`x = 2.1` to `5.1`, `z = 1.0` to `2.3`). Still: `review/25-leave-lights-over-porters.jpg`. Code: `play/src/watched.js:32`, `story/chapter2.ink:445, 472`.

4. **The ringing telephone is off-screen when the text names it on the floor.** In the store-to-studio argument, the line reads `"A telephone is ringing, face down on the floor."` The camera frames `x ≈ 0.8–4.7`, while the telephone sits at `x = 6.284`, well outside the right edge. Still: `review/22-argue-phone-offscreen.jpg`. Code: `story/chapter2.ink:182`, `play/src/chapter2-sets.js:24`.

5. **Saved game reopened mid-stage hides the newest lines below the book's fold (and anchors `herring-elbow` left).** All three mid-stage reloads (`herring-places`, `herring-middle`, `herring-elbow`) recover the stage cleanly with zero errors, and `herring-middle` / `herring-elbow` restart safely from count 1 / count 11. However, the right-hand book column stays scrolled `142–181 px` short of its bottom after reload, cutting off the current line behind `"go on"` until a new line arrives. Also, reloading mid-`herring-elbow` after moving left restarts the round anchored `1.67 m` left (`x = 4.42` instead of `6.09`). Still: `review/28-reload-mid-stage-scroll.jpg`. Code: `play/src/book.js:17, 31`, `play/src/phrase.js:123`.

6. **Berit stands through the bench seat after `"Open it"`, and Casimir phones with an empty hand.** Picking `Open it` stands Berit up on top of `bench.x + 0.1` so her legs cut straight through the bench planks. Moments later, on `"Mama. Yes."`, Casimir holds an empty curled fist to his ear with no phone prop drawn, and the aim line still says `"Decide what to do with the envelope."` Still: `review/24-bench-stand-and-empty-phone.jpg`. Code: `play/src/chapter2.js:133, 138`, `story/chapter2.ink:313–338`.

7. **Rain on the square drops into dry silence between `herring-far-side` and `herring`, and `learn-herring` bleeds briefly over talk.** Because a new cue replaces the active cue, `learn-herring` cuts `rain-square` out at `143.58 s`; `# music: off` on `"That kick goes on the timesheet."` (`150.02 s`) then leaves `3.32 s` of completely dry silence in a rainstorm before `herring` starts `learn-herring` again (`153.34 s`). After `herring` ends (`168.67 s`), `learn-herring` continues `1.34 s` over `"The seven of them used to start together..."` until `rain-square` returns at `170.01 s`. Recording: `out/c2-part2-square-bench.mp3` (`0:38–1:06`). Code: `story/chapter2.ink:240–253`.

8. **Early misses on the square fire a late-count bark (`"EAR: You had the first ten."`).** In `LATE=1`, missing count 4 or 5 in `herring` triggers `off2`, which speaks `"EAR: You had the first ten."` when Berit is only halfway across. Also, floating slips and journal entries still show raw `"EAR: "`, `"BREATH: "`, `"KNEE: "` prefixes, and floating barks overlap Casimir's head. Still: `review/27-late-wrong-bark-and-places.jpg`. Code: `play/src/phrase.js:25`, `story/chapter2.ink:608–609`, `play/src/main.js:63, 106`.

9. **Oskar's hand in `herring-elbow` aims near Berit's cheek and lower back rather than her elbow, and dancers clip the right edge of the stage.** During `herring-elbow` (`clip.js:48` `armTo`), Oskar's hand rises near Berit's cheek/shoulder on count 11 and lands on her back on count 12; meanwhile Casimir's bare grey arm pokes in from the right edge of the screen. In `count-lost`, `herring-restored`, and `herring-remade`, Oskar and Porter4 crop partly off the right edge on counts 7–11 because `watched.js:46` pads only `m = 0.7`. Stills: `review/04-porters-elbow-c11.jpg`, `review/15-count-lost-1.5s-kick.jpg`. Code: `play/src/clip.js:48`, `play/src/watched.js:46`.

10. **Stale speech bubbles, stale aim lines, frozen mirror lunge, and closing-card overlap.**
    - Casimir's speech card stays stuck over his head through the entire 10 s of `herring-warped` (covering his raised hand on count 10) and through `herring-far-side`; `herring-warped` keeps `herring-rise`'s aim (`"Get up off the floor with Casimir..."`), and `count-lost` shows `"now: Find the count."` above `"There is nothing to press. Watch."` Stills: `review/09-warped-c10-phone-clearance.jpg`, `review/11-farside-c10-kick-overlap.jpg`, `review/15-count-lost-1.5s-kick.jpg`. Code: `play/src/main.js:63–64`, `story/chapter2.ink:58, 394`.
    - In the studio mirror, `chapter2-people.js:323–324` omits `body.clipFade` from `moving`, leaving Berit's reflection frozen in the end-of-rise lunge for up to 2 s while she stands up. Still: `review/07-warped-walk-near-berit.jpg`.
    - The closing card still overlaps Berit's right shoulder and head edge (`review/29-closing-card-overlap.jpg`).

---

## The nine judgements, in order

### 1. The porters on the stage: learners, or a fault in the drawing?

**They read clearly as people learning the dance from her, not as a fault in the drawing.** All eight porters are now painted with the same pooled WebGL2 renderer as the leads (`glCount: 10` across the whole chapter), standing `305–396 px` tall during `herring-middle` and `261–343 px` during `herring-elbow` — large enough to read faces, arms, knees, and socked feet at a glance.

Comparing counts 3, 7, and 11 (`review/01-porters-c3-c7-c11-sheet.jpg`, plus full frames `review/02-porters-middle-c3.jpg`, `review/03-porters-middle-c7.jpg`, `review/04-porters-elbow-c11.jpg`):

- **Smaller (`smaller()` via `wayOf` in `play/src/watched.js:22–24`):** On count 3 (`herring-middle`, walking forward), the scale-down is **almost too subtle** to spot in a still because counts 1–5 are compact strides (`much` runs from `0.094` on Wen to `0.468` on Mags and `0.393` on Oskar; right-hand heights span `0.82–1.04 m` against Berit's `1.03 m`). On count 7 (`herring-middle`, lifting into the far side), it becomes **clearly visible** without looking broken: Mags and Porter4 lift their arms less high than Berit and Wen, reading as cautious marking. By count 11 (`herring-elbow`), `learnt` has halved `much` (`0.05–0.25`) and the whole shoal opens out visibly fuller together.
- **Lateness (`lateOf`):** **Reads unmistakably as lateness, not rendering lag.** On count 3, Wen trails Berit by `1.5` frames (`0.05 s`) and Oskar by `12.9` frames (`0.43 s`). On count 7, the spread is `1.25` to `8.9` frames (`0.30 s`), creating a natural front-to-back wave through the loose three-two-three shoal. In `count-lost`, the spread is vivid: Wen's kicking foot is already dropping (`0.47 m` high) while Oskar's is still at its peak (`1.48 m`, `review/15-count-lost-1.5s-kick.jpg`). In `herring-restored` at count 11 (`review/05-porters-restored-c11-mags.jpg`), Mags (`late: 0.6`) is clearly caught mid-kick while the others have moved on — a lovely human detail, and all nine finish cleanly together on count 13 (`review/06-porters-restored-end.jpg`).
- **Two stage blemishes beside the learning:** Oskar's `armTo` reach in `herring-elbow` (`play/src/clip.js:48`) puts his hand near Berit's cheek on count 11 (`review/04-porters-elbow-c11.jpg`) and on her lower back on count 12; and Oskar/Porter4 clip slightly past the right edge of the frame at counts 7–11 (`play/src/watched.js:46`), with Casimir's bare grey arm poking in at the right border during `herring-elbow`.

### 2. Casimir's walk to his place in the studio and the first pose he shows

- **Does he cross the telephone on the floor? No.** The telephone sits at `x = 6.284, z = 0.10` (`play/src/chapter2-sets.js:24`). During his `3.27 s` walk (`x: 2.64 → 5.35` along `z: 0.95 → 1.20`), his furthest foot reaches `maxFootX = 5.712 m`, staying at least `1.254 m` from the telephone. During count 10's high kick (`clipF = 1465–1467`), his raised foot reaches `x = 6.399 m` high in the air (`y > 0.7 m`), while his standing foot stays at `x = 5.53 m` (`0.75 m` left of the phone on the floor; minimum horizontal `(x, z)` foot clearance `0.402 m`). Still: `review/09-warped-c10-phone-clearance.jpg`.
- **Is the join from walking to count 8 abrupt? Mathematically smooth, slightly abrupt in phrasing.** `clipFade` blends over `0.55 s` (`sc = -0.50` to `0.00`, largest foot step `1.2 cm/frame`), so there is no snap or pop. Visually, however, Casimir arrives upright at `sc = -0.79`, stands still for ~0.3 s, and then sinks straight into count 8's crouched down-pose (bent knees, heels lifted, hands pulled to ribs) without count 7's rise ahead of it. It looks a touch awkward to the eye, though readable. Still: `review/08-warped-join-strip.jpg`.
- **Three side blemishes in the same showing:** he walks very close behind Berit on his way right; Berit's reflection in the mirror freezes in her lunge for up to 2 s while she stands up (`review/07-warped-walk-near-berit.jpg`, `play/src/chapter2-people.js:323–324`); and Casimir's speech bubble stays stuck over his raised hand for all 10 s while the aim line remains `"Get up off the floor with Casimir..."` (`review/09-warped-c10-phone-clearance.jpg`, `play/src/main.js:63–64`, `story/chapter2.ink:58`).

### 3. The far side learnt on the emptied square

**Only partly successful right now, mainly because Casimir walks and kicks through Berit.**

- **What works:** The rain-dark emptied square gives plenty of open room for the kick, and having Casimir beside her means she is not alone in empty space; she still has a real partner marking the rhythm.
- **What breaks it:**
  1. **Body overlap (most serious bug in the chapter):** Because `leaving` leaves Casimir to Berit's left (`x ≈ 5.4`) while `herring-far-side` (`play/src/phrase.js:23, 49, 118`) places him at `place.x + 0.95` (to her right, `ahead: 0.25`), he walks straight through her body at `ready` (`review/10-farside-ready-overlap.jpg`), is still walking on count 7, and kicks straight into her ribs on count 10 (`review/11-farside-c10-kick-overlap.jpg`).
  2. **Sense of place:** With both trams and every commuter gone and both dancers standing right outside the near-side bus shelter, calling counts 7–10 `"the far side"` feels less rooted in the space than before (there is no longer a far side of anything visible).
  3. **Audio drop:** `learn-herring` shuts off `rain-square`, then `# music: off` (`story/chapter2.ink:244`) drops into `3.32 s` of dry silence in the rain before `herring` starts `learn-herring` again (`out/c2-part2-square-bench.mp3`).

### 4. The lost count on the stage

What the player sees and hears spans **two linked stretches**, not only the 3-second watched dance:

1. **Inside `herring-middle`, `B.lost` (`7.51 s`, `252.90–260.41 s`, keys disabled):** As Berit hits count 7, all thirteen boxes on the key strip flash `7` simultaneously (`review/13-lost-count-strip-7s.jpg`), then `8` (`review/14-lost-count-8s-crouch.jpg`) — because `play/src/chapter2.js:138` `canon.numbers()` returns a single-element array `[floor(theirs(c))]` — before going blank after `3.6 s`. Berit creeps stiffly into a low semi-crouch while the porters keep going around her, and `learn-herring` thins (`memory → 0.95`) over footsteps (`out/c2-part3-stage-restore.mp3`).
2. **`count-lost` itself (`3.14 s`, `260.51–263.65 s`):** The strip vanishes and `"There is nothing to press. Watch."` appears beneath a contradictory `"now: Find the count."` (`story/chapter2.ink:394`). Visually this 3-second hold is strong: white-clad Berit stands still, turning her head from side to side, while the eight porters move in slow motion (`pace = SUNG * 2.2 = 2.40 s/count`) through count 10's high kick (`review/15-count-lost-1.5s-kick.jpg`). Oskar clips half off the right edge of the frame.
3. **Heard:** The detuned dissonant chord wash of `count-lost` begins at `260.51 s` and runs **`8.10 s`** right across `"BREATH: and it's gone..."` and Oskar's `2.35 s` `elbow` walk (`review/16-elbow-grip-mended.jpg`) until `"Oskar: Eleven. # music: off"` at `268.61 s`, then fades cleanly over `2.5 s` into the opening of `herring-elbow`. Dramatically, carrying the held dissonance right to `"Eleven."` works very well.

### 5. Casimir at the start of `herring-across` (10 runs + 4-path trace)

Run ten times painted on the chip with `drive2` pacing (`play/tools/c2-across10.cjs`), plus a four-path frame-by-frame trace (`play/tools/c2-across-trace.cjs`):

- **Fast `clipFade` sideways slide during `place` (`1.44–1.48 m/s`, legs splayed): 10 of 10 runs.** Every run started `herring-across` within `herring-warped`'s `stay: 5.5` window (`play/src/watched.js:28`), so `endWatch` (`play/src/chapter2.js:138`) started a `0.6 s` `clipFade` (`play/src/clip.js:43`) out of his bow while `companyStep` simultaneously walked him `0.72 m` along `P.path` (`review/17-across-start-place-slide.jpg`). In `choice2-fast` (`@casimir`), he slides right into Berit's knees (`review/18-across-start-choice2-clash.jpg`). In `choice1-slow` (waiting `6.5 s` so `stay: 5.5` expires first), the slide vanished completely (`maxFadeSpd = 0.95 m/s`).
- **Single-frame teleport on frame 1 of `run` (`18.4–18.8 cm`, `20.1–26.0 m/s`): 10 of 10 runs** (and also in `choice1-slow` and `walk-left-first`). `play/src/phrase.js:118` holds him at `frameAt(1.0) = 1165` during `ready`/`wait`, then jumps straight to `frameAt(1.25) = 1173.2` (`+8.2` frames) on frame 1 of `run`, slipping under `clip.js:43`'s 14-frame blend rule.
- **Long catch-up slide at `run` (`reachedBeforeRun === false`): 0 of 10 runs** under standard pacing (Berit starts `2.30 m` right of `place.x = 2.19`, giving Casimir ~2 s to cover his `0.72 m` walk). However, if the player skips `herring-warped` early or walks left first while Casimir is still far right, `phrase.js:118` (`if (this.running || there ...)`) can still pull him across in a `0.55 s` `clipFade` slide — the same mechanism seen in `herring-far-side`.

### 6. Each cue against its shortened dance, and `music: off`

Measured from WAV RMS envelopes, event logs (`out/c2-audio-{restore,leave,remake}.json`), and direct listening (`out/c2-part1-studio-store.mp3`, `c2-part2-square-bench.mp3`, `c2-part3-stage-restore.mp3`, `c2-audio-leave.mp3`, `c2-audio-remake.mp3`):

| Showing | Cue | Cue start | Dance moves | Watch ends (page free) | Music end / behaviour | Verdict |
|---|---|---:|---:|---:|---|---|
| Studio showing (`herring-warped`) | `shoal` (`from: 12`, loops) | `23.55 s` | `27.13–32.51 s` (`5.38 s`, after `3.27 s` walk) | `33.59 s` (`10.05 s`) | Loops at `-22 dB` until `# music: off` on `"It ends in a bow."` (`34.29 s`), then fades cleanly to `-93 dB` by `37.0 s` (`2.5 s`). | Does not end with dance; fades cleanly once player advances. |
| Restore (`herring-restored`) | `herring-certain` | `293.19 s` | `293.77–308.57 s` (`14.80 s`, Mags `0.6` late) | `311.19 s` (`18.00 s`) | `score_finished` `307.51 s`; final chord strikes at `~307.9 s` (`-25.5 dB`) right on count 13 and decays naturally over `~5 s` (`-77.1 dB` by `313.0 s`) before `# music: off` at `313.21 s`. | **Spot on.** Rich sound, no cutoff, no bleed over talk. |
| Leave (`herring-left`) | None (`# music: off` at `16.44 s`) | — | `16.94–31.48 s` (`14.54 s`) | `33.11 s` (`16.67 s`) | Complete silence throughout (`16.44–33.11 s`). | Matches `"There isn't any music."` Still no relay clicks or whispers. |
| Remake (`herring-remade`) | `herring-remade` | `15.28 s` | `15.86–36.97 s` (`21.11 s`; Casimir/Wen ~0.3 s ahead of Oskar due to `watched.js:54` `OWN` stretch) | `43.51 s` (`28.22 s`) | `score_finished` `36.86 s`; final chord strikes at `37.0 s` (`-23.5 dB`), decays cleanly to `-79.4 dB` by `42.0 s` (`5.0 s` tail), leaving `~1.5 s` of quiet room before page free. `# music: off` at `45.60 s` hits silence. | **Spot on.** Lovely warm slow clarinet/band; zero cutoff, zero bleed. |

- **Other cues that bleed or drop:**
  - `learn-herring` in the studio (`herring-rise` at `1.227 s/count`, `herring-across` at `1.090 s/count`) stops cleanly on `# music: off` (`54.65 s`) and no longer bleeds into the store or square.
  - On the square, `learn-herring` kills `rain-square` during `herring-far-side` (`143.58 s`), `# music: off` (`150.02 s`) drops into `3.32 s` of dry silence, and `learn-herring` bleeds `1.34 s` past `herring` (`168.67–170.01 s`) over `"The seven of them used to start together..."` until `rain-square` returns.
  - `count-lost` runs `8.10 s` (`260.51–268.61 s`) across `BREATH` and `elbow`, fading `2.5 s` over the opening of `herring-elbow` — effective rather than jarring.
- **Does `music: off` fade or stop dead?** **Always fades smoothly over `2.5 s`** (`score/score.js:1979`, `api.silence(2.5)`). Confirmed by ear and WAV RMS across `shoal` (`34.3–37.0 s`), `herring-across` (`54.65–57.5 s`), `herring-far-side` (`150.0–152.5 s`), `rain-square` (`214.0–216.5 s`), and `count-lost` (`268.6–271.1 s`).

### 7. The chapter against the three rules, and watch vs dance seconds

- **Always gradual (each place adds one piece; nothing asked whole before its pieces): Passes.**
  - **Studio** adds getting up (`herring-rise`, frames 981–1164) and the way across (`herring-across`, counts 1–6).
  - **Store** adds (watched through glass) count 13 (`herring-alone`, counts 10½–13).
  - **Square** adds crossing with the crowd (`herring-over`), coming back and hands-off 13 (`herring-back`), the far side (`herring-far-side`, counts 7–10), and only then the **whole** phrase (`herring`, counts 1–13) — after every piece has been learnt.
  - **Stage** adds arranging the shoal (`herring-places`), teaching the porters on her count (`herring-middle`, 1–6 + lost), and finishing together (`herring-elbow`, 11–13).
- **Danced twice, watched little: Much better, with two caveats.**
  - *Danced twice:* On this build she dances Herring **whole once** on the square (`herring`, 1–13) and dances 1–6 + 11–13 in the rehearsal (7–10 is interrupted by the scripted lost count; Pell's question and Herring once more are not yet on main).
  - *Watched little:* Every watched dance shows something genuinely new: `herring-warped` (8–12: the bow she does not remember), `herring-alone` (10½–13: count 13 behind glass), `count-lost` (10: the porters carrying on without her), the decision ending (1–13: what her choice makes of the piece), and `herring-last` (13: turning to the curtain). Caveats: `herring-middle`'s `7.51 s` `lost` tail is hands-off watching inside a danced round, and the three decision endings still show all 13 counts (`16.7–28.2 s`).
- **The rehearsal is her teaching: Passes strongly.** She places the porters in a loose shoal (`herring-places`), gives them the count while they follow smaller and slightly late (`herring-middle`), and when she loses it they keep going because they now have it.

#### Watch vs dance seconds (measured from `c2-audio-restore.json`, `c2-audio-leave.json`, `c2-audio-remake.json`)

| Round / sequence | Place | Kind | Active dancing (s) | Round incl. place/wait (s) | Watched dance (s) | Other hands-off watch (s) | What is new in watched piece |
|---|---|---|---:|---:|---:|---:|---|
| `herring-rise` | Studio | Danced | 5.95 | 8.00 | — | — | — |
| `herring-warped` | Studio | Watched | — | — | 10.05 | — | Counts 8–12 and the bow |
| `herring-across` | Studio | Danced | 6.43 | 10.55 | — | — | — |
| `herring-alone` | Store | Watched | — | — | 5.48 | — | Count 13 behind the glass |
| `herring-over` | Square | Danced | 7.32 | 8.62 | — | — | — |
| `herring-back` | Square | Danced | 7.11 | 8.41 | — | — | — |
| `leaving` (square empties) | Square | Hands-off scene | — | — | — | 7.33 | Crowd boards trams, square clears |
| `herring-far-side` | Square | Danced | 4.25 | 6.44 | — | — | — |
| `herring` (whole) | Square | Danced | 14.12 | 16.04 | — | — | — |
| `herring-places` | Stage | Formation walk | 9.65 | 11.45 | — | — | — |
| `herring-middle` (active 1–6) | Stage | Danced | 6.54 | 11.13 | — | — | — |
| `herring-middle` (`lost` tail) | Stage | Hands-off tail | — | — | — | 7.51 | Keys locked; porters keep going |
| `count-lost` | Stage | Watched | — | — | 3.14 | — | Porters on count 10 without her |
| `elbow` walk & grip | Stage | Hands-off act | — | — | — | 2.35 | Oskar comes and takes her elbow |
| `herring-elbow` | Stage | Danced | 3.22 | 5.01 | — | — | — |
| `herring-last` | Stage | Watched | — | — | 2.20 | — | Count 13 looking at the curtain |
| **Common subtotal** | | | **64.59** (54.94 excl. `places`) | **85.65** | **20.87** | **17.19** | |
| **+ Restore (`herring-restored`)** | Stage | Watched | **64.59** | **85.65** | **38.87** (`+18.00`) | **56.06 total watch** (0.87× active) | All nine together, Casimir on 4 |
| **+ Leave (`herring-left`)** | Stage | Watched | **64.59** | **85.65** | **37.54** (`+16.67`) | **54.73 total watch** (0.85× active) | Seven lamps cross in silence |
| **+ Remake (`herring-remade`)** | Stage | Watched | **64.59** | **85.65** | **49.09** (`+28.22`) | **66.28 total watch** (1.03× active) | Slow 2/3 speed, Mags on 4, 13 held |

### 8. First look's chapter-two points: mended, still there, or gone

| First-look point | Status | Evidence |
|---|---|---|
| **6. Casimir's painted figure vs portrait** (wrong silhouette, hair, keyhole top) | **Mended** | Swept silver hair, dark temples/brows, flat male torso, grey short-sleeve t-shirt (`review/19-studio-casimir-mended.jpg`, `review/20-rise-floorwork.jpg`). Minor: dead-front jaw looks slightly pinched on stage. |
| **7a. Eight porters flat beside painted leads** | **Mended** | All eight painted via pooled WebGL2 renderer (`review/02-porters-middle-c3.jpg`, `review/06-porters-restored-end.jpg`). |
| **7b. Casimir through store window flat + arm clipped** | **Mended** | Painted Casimir through glass; raised arm fits inside pane (`review/21-store-glass-mended.jpg`). |
| **7c. 26 square commuters flat beside painted pair** | **Mended** | Painterly wash, varied hats, room light (`review/23-square-leaving-both-doors.jpg`). Still fade to 0.42 in front of Berit, now much less jarring. |
| **7d. Studio mirror flat / white dot / Casimir overlap** | **Mended** (1 small new bug) | Real painted mirror, dot gone, Casimir separated (`review/19-studio-casimir-mended.jpg`). New bug: Berit's reflection freezes in lunge up to 2 s during `clipFade` (`review/07-warped-walk-near-berit.jpg`). |
| **8. Left tram door placement & 27-person pileup** | **Mended** | Commuters split cleanly across both doors (12 at Door 0, 15 incl. old man at Door 1, `minSep = 0.499 m`, clean detours around Berit & Casimir: `review/23-square-leaving-both-doors.jpg`). |
| **9. Herring music speed & `carry` cone-heads / coat balloon** | **Mended** | `learn-herring` runs at `1.09 s/count` (`RATE = 1.101`); heads, shoulders, knees, and coat kick are clean (`review/12-whole-c10-kick-mended.jpg`, `review/27-late-wrong-bark-and-places.jpg`). |
| **10a. Woodpecker telephone ring** | **Mended** | Crisp double-bell metallic ring heard clearly (`out/c2-part1-studio-store.mp3`, `out/c2-part2-square-bench.mp3`). |
| **10b. `learn-herring` 1 m 48 s bleed across store/square** | **Mended** | Stops cleanly on `# music: off` at `54.65 s` (`out/c2-part1-studio-store.mp3`). |
| **10c. Missing square rain & tram departure sound** | **Mended** (rain gap remains) | Rain and tram sounds heard (`out/c2-part2-square-bench.mp3`), but `learn-herring` drops rain out and leaves `3.32 s` dry silence between `herring-far-side` and `herring`. |
| **10d. Thin `herring-certain` (`Restore`) & `herring-remade` sync** | **Mended** | Both recut cues sound full and warm and finish cleanly with the dance (`out/c2-part3-stage-restore.mp3`, `out/c2-audio-remake.mp3`). |
| **10e. `Leave` complete silence (no clicks/whispers)** | **Still there** | Completely silent across `16.67 s` (`out/c2-audio-leave.mp3`), matching `"There isn't any music."` |
| **Job 4: `elbow` freeze/teleport** | **Mended** | Oskar walks cleanly to Berit and gently takes her elbow with porters loosely around (`review/16-elbow-grip-mended.jpg`). |
| **Stage canon (and square watched canon)** | **Gone (cut)** | Replaced by the porters learning together on her count. |
| **Closing card overlapping Berit's head/shoulder** | **Still there** | Profile peeks left; shoulder and back still cut (`review/29-closing-card-overlap.jpg`). |
| **Studio coat on hook as flat plum oval** | **Still there** | `play/src/chapter2.js:160` (`review/07-warped-walk-near-berit.jpg`). |
| **Casimir empty hand on `"Mama. Yes."`** | **Still there** | `play/src/chapter2.js:133` (`review/24-bench-stand-and-empty-phone.jpg`). |
| **Raw `"WHO: "` prefixes on barks** | **Still there** | `play/src/main.js:63, 106` (`review/27-late-wrong-bark-and-places.jpg`). |
| **Floating grey shirt & yellow envelope props** | **Still there** | `play/src/chapter2.js:184–185` (`review/21-store-glass-mended.jpg`). |
| **Stand-in close-up cards (shirts, poster, letter)** | **Still there** | C2 close-up art not yet on main (`out/late-26-letter.jpg`). |

### 9. Anything else a first-time player would notice

- **Off-screen ringing telephone** on `"A telephone is ringing, face down on the floor."` (`review/22-argue-phone-offscreen.jpg`, `story/chapter2.ink:182`, `play/src/chapter2-sets.js:24`).
- **Berit standing through the bench seat** right after choosing `Open it`, with stale aim `"Decide what to do with the envelope."` through Casimir's phone call (`review/24-bench-stand-and-empty-phone.jpg`, `story/chapter2.ink:313–338`).
- **Wrong bark on early misses in `herring`**: missing count 4 or 5 displays `"EAR: You had the first ten."` (`review/27-late-wrong-bark-and-places.jpg`, `play/src/phrase.js:25`, `story/chapter2.ink:608–609`).
- **Dead-front Casimir jaw pinch**: when facing dead straight at the camera (e.g. at the stage opening and decision), his lower jaw looks a little pinched compared to his portrait.
- **Scene-load single-frame hitches** when entering each major room (other jobs may share the chip): `217–257 ms` entering `vold-studio`, `83–91 ms` entering `tram-terminus`, `117–142 ms` entering `weighhouse-stage`.
- **`herring-remade` speed-up (`play/src/watched.js:54`):** frames 1515–1535 run at `OWN` instead of `OWN * 1.5`, putting the lead dancers ~0.3 s ahead of the final chord on counts 12–13 (`review/26-remake-c13-hold.jpg`; already noted in the 13:17 UTC mailbox entry).

---

## Extra runs and frame times

### `LATE=1` from the square (`?from=square`, `drive2-fps.cjs`)
- Finished cleanly in `200 s`, `sure_herring 0.37692307692307686`, `herring restore`, `letter read`, `walked by itself []`, `errors []`.
- Round results: `herring-over [null, null]`, `herring-back [null, null]`, `herring-far-side ["8.9", 0.4]`, `herring ["4.6.7.8.9.13", 0.3769]`, `herring-places [null, null]` (including wrong-mark answers handled cleanly: `review/27-late-wrong-bark-and-places.jpg`), `herring-middle ["4.6", null]`, `herring-elbow ["12.13", 0.3]`.
- Hang poses stayed visually clean (no torn knees or cone heads), and every hang resumed cleanly once the late key arrived. Only flaw spotted: the wrong bark `"EAR: You had the first ten."` at count 5.

### `PRESS=1` whole chapter (`?chapter=2`, `drive2-fps.cjs`)
- Finished cleanly in `266 s`, `sure_herring 0.9`, `herring restore`, `letter read`, `walked by itself []`, `errors []`.
- `herring-rise`: `frames danced in it 981 to 1164, longest step 0.7, steps back 0`.
- All nine rounds passed with zero hangs (`herring-rise 0.8`, `herring-across 0.8`, `herring-far-side 0.8`, `herring 0.7`, `herring-elbow 0.9`).

### Saved game reopened mid-stage (`play/tools/c2-reload.cjs`)
Reopened at `?ch=2` mid-round three times, then finished to the closing card (`over: true`, `herring: restore`, `errors: []`):
1. **Mid-`herring-places` (`i = 2`):** resumed at exact position `(4.39, 2.55)` and `i = 2`, zero errors; book `scrollGap` jumped from `1 px` to `143 px`.
2. **Mid-`herring-middle` (`c = 3.61`, `state: run`):** restarted cleanly at `state: ready, c = 1`, `x = 3.45` (within `0.10 m`), `learn-herring` playing, zero errors; book `scrollGap` jumped from `0 px` to `181 px` (`review/28-reload-mid-stage-scroll.jpg`).
3. **Mid-`herring-elbow` (`c = 12.55`, `state: run`):** restarted cleanly at `state: ready, c = 11`, zero errors, anchored at `x = 4.42` (`1.67 m` left of original `6.09`); book `scrollGap` jumped from `0 px` to `142 px`.

### Frame times by place and round

*Note next to every frame time below: other jobs may have been using the Mac's graphics chip at the same time.* Format: `[frames/s, frames over 20 ms, longest frame ms, seconds]`.

| Place / round | Restore full (`c2-audio.cjs`, chip may be shared) | `PRESS=1` full (`drive2-fps.cjs`, chip may be shared) | `LATE=1` square (`drive2-fps.cjs`, chip may be shared) | Leave / Remake (`c2-audio.cjs`, chip may be shared) |
|---|---|---|---|---|
| `vold-studio` | `[118, 8, 257, 53]` | `[117, 6, 217, 26]` | `[121, 0, 10, 2]` | — |
| `vold-studio:herring-rise` | `[110, 22, 34, 8]` | `[115, 1, 25, 8]` | — | — |
| `vold-studio:herring-warped` | `[120, 0, 18, 10]` | `[120, 0, 17, 10]` | — | — |
| `vold-studio:herring-across` | `[117, 2, 25, 11]` | `[119, 0, 17, 11]` | — | — |
| `vold-store` | `[120, 1, 24, 22]` | `[120, 1, 33, 22]` | — | — |
| `vold-store:herring-alone` | `[120, 1, 25, 5]` | `[119, 1, 25, 5]` | — | — |
| `tram-terminus` | `[127, 3, 91, 65]` | `[123, 2, 83, 43]` | `[123, 5, 83, 43]` | — |
| `tram-terminus:herring-over` | `[112, 10, 26, 9]` | `[113, 10, 33, 9]` | `[113, 7, 25, 9]` | — |
| `tram-terminus:herring-back` | `[117, 8, 32, 8]` | `[114, 10, 26, 8]` | `[115, 5, 33, 10]` | — |
| `tram-terminus:herring-far-side` | `[131, 1, 22, 6]` | `[119, 2, 25, 6]` | `[128, 1, 25, 9]` | — |
| `tram-terminus:herring` | `[129, 1, 22, 16]` | `[120, 0, 18, 16]` | `[126, 0, 17, 21]` | — |
| `weighhouse-stage` | `[127, 22, 142, 65]` | `[118, 3, 133, 41]` | `[126, 3, 117, 41]` | Leave `[121, 48, 54, 39]` (`drive2-fps` `[119, 3, 58, 27]`); Remake `[116, 53, 56, 38]` |
| `weighhouse-stage:herring-places` | `[128, 0, 14, 11]` | `[120, 0, 10, 12]` | `[122, 0, 10, 15]` | — |
| `weighhouse-stage:herring-middle` | `[118, 17, 32, 19]` | `[119, 0, 17, 20]` | `[125, 2, 26, 21]` | — |
| `weighhouse-stage:count-lost` | `[124, 0, 15, 3]` | `[120, 0, 17, 3]` | `[126, 0, 14, 3]` | — |
| `weighhouse-stage:herring-elbow` | `[130, 1, 22, 5]` | `[119, 0, 17, 5]` | `[126, 0, 16, 6]` | — |
| `weighhouse-stage:herring-restored` | `[122, 1, 30, 18]` | `[120, 1, 42, 18]` | `[128, 1, 38, 18]` | — |
| `weighhouse-stage:herring-left` | — | — | — | `[127, 1, 24, 17]` (`drive2-fps` `[120, 1, 33, 17]`) |
| `weighhouse-stage:herring-remade` | — | — | — | `[117, 25, 41, 28]` |
| `weighhouse-stage:herring-last` | `[123, 0, 15, 2]` | `[120, 0, 17, 2]` | `[129, 0, 9, 2]` | Leave `[120, 0, 9, 2]` (`drive2-fps` `[120, 0, 9, 2]`); Remake `[121, 0, 9, 2]` |

Every danced and watched round held `110–131 frames/s` (chip may be shared). Outside scene-entry spikes (`217–257 ms` studio, `83–91 ms` square, `117–142 ms` stage), the longest frame inside any round was `42 ms` (chip may be shared).

---

## What was not checked

- **Pell's question, Herring once more, and the run from the top (`top-herring`)**: not yet on main, as noted in the brief.
- **C2's final close-up pictures** (shirts, letter, poster): not yet on main; stand-ins remain.
- **`Leave` and `Remake` played from `?chapter=2` rather than `?from=herring-decision`**: both were played, recorded, and filmed from `?from=herring-decision` as asked.
- **Refusing the envelope (`Don't open it`)**: only `Open it` was played through the bench.
- **`LATE=1` in the studio** (`herring-rise` and `herring-across`): `LATE=1` was run from `?from=square` as asked.
- **The `M` skip/mark-through key** on watched dances and rounds.
- **One non-reproduced anomaly in `Leave`**: during an earlier stills run (`c2-stills.cjs` on `?from=herring-decision` `Leave`, saved in `out/stills-leave/`), `herring-left` passed through without triggering its 16 s showing, while three other `Leave` runs (`drive2-fps.cjs`, `c2-audio.cjs`, `c2-endings-stills.cjs`) all played `herring-left` cleanly for `16.2–17 s` with zero errors. The cause of that single skipped showing was not isolated.
