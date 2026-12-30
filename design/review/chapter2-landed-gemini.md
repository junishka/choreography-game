> **Passed on by the Mac chat that has C3, 30 December.** Gemini looked and listened on main `cf2f691`, painted, with sound recorded. Its stills are in `design/review/landed/gemini/`, its drivers `play/tools/c2r3-*.cjs` and `c3r3-*.cjs`. What I checked of it, and the two faults I mended from it, are in my mailbox entry of the same hour; everything else here is Gemini's word.

# Chapter Two — Landed Build Look and Listen

Built from `repo/` as of the cloud session entry of 2026-12-30, 16:52 UTC (commit `cf2f691`). Every run below was painted on the Mac's graphics chip, with zero script errors and zero unprompted movement (`walked by itself: []`). All stills are under `out/landed/gemini/`.

## Faults that are still there (worst first)

1. **Remake music (`herring-remade`) starts 1.86 s before the dancers reach their marks, shifting the dance one full count late.** The cue fires at `13.50 s` while Casimir is still walking 5.7 m from `@casimir` to mark `one`; the dancers only begin at `15.36 s` (`S.c0 = 1`). The final resolving chord lands at `35.05 s` while the dancers are still finishing count 12 (`S.c = 11.84`), `2.10 s` before they reach count 13 (`37.15 s`), leaving roughly `4.0 s` of dead silence (`39.7–43.69 s`) before the showing ends and Mags asks, *"Is that the end?"*. Chapter three avoids this by holding the ending cue until gathering finishes; chapter two does not. (`landed/gemini/c2-14-stage-remake-ending.jpg`)
2. **Leave's eight porters are still lined up across the stage behind the seven light cones.** Moving them back to `z = 0.6 m` cleared their feet from the floor pools, but they still stand in a stiff museum row straight across the back wall with all seven bright cones sweeping across their heads and chests, while the aim reads *"Watch the lights, and nobody there."* (`landed/gemini/c2-13-stage-leave-porters-lights.jpg`)
3. **The ringing telephone in `argue` is still off-screen.** At `85.04 s` when the telephone rings, its world position (`x = 6.284 m`) projects to `1490.7 px` on a `1051.2 px` wide canvas — `440 px` past the right edge. (`landed/gemini/c2-05-studio-argue-phone-offscreen.jpg`)
4. **Rain on the square audibly pumps (dips 16–18 dB) leaving both square rounds.** Rain now runs cleanly underneath `herring-far-side` and `herring`, and there is no silence longer than a second, but on finishing both rounds (`130.1–132.5 s` and `148.5–151.0 s`) `learn-herring-rain` cuts out in `0.42 s` faster than `rain-square` fades in, and `rain-square` is then re-cued `0.7 s` later (twice after `herring`), pulling the rain bed down to `-57.7 dB` (`131.0 s`) and `-55.8 dB` (`149.4–149.8 s`) before it swells back to `-41 dB`.
5. **Oskar's hand in `herring-elbow` moves smoothly now, but still leaves her elbow across counts 11–13.** The jitter and cheek-poke are gone, and his hand sits squarely on her right elbow at `elbow-taken` (`4.7 cm`) and count `13.0` (`4.8 cm`), but in between it lands at the back of her head/neck (`c=11.5`), her lower back/hip (`c=12.0`), her right shoulder (`c=12.5`), and her mid-back/ribs (`c=13.5`). (`landed/gemini/c2-11-stage-oskar-hand-counts.jpg`)
6. **Single-frame left-knee IK flips (`20.5–33.9 cm`) still pop when Berit turns sharply while standing or walking outside a dance clip.** Seen on `Berit.lKnee` (`19–41.5 m/s`, pelvis moving `0.4–1.5 cm`) at the start of `herring-alone` (`33.9 cm` at frame 3), during `herring-across` placement turns (up to `28.7 cm`), in `vold-store` (`34.0 cm` at `63.37 s`), and on stage walks (`32.7–33.7 cm`).
7. **Smaller blemishes still visible in stills:**
   - **Wrong floating bark when left behind in `herring-back`:** standing completely motionless with no key held triggers `"EAR: They stopped. You didn't."` (`landed/gemini/c2-06-square-left-behind.jpg`, panel 3), because `flock.js` reuses the same bark slot for idling out of the crowd and overrunning the stop; the floating slip also prints the raw `EAR:` prefix.
   - **Small automatic depth step onto the square cross:** once Berit is within `|dx| < 0.45 m` of the cross and the player releases the direction key, `phrase.js` walks her `1.04 m` in depth (`z = 5.43 -> 4.39 m`) onto the mark with `keysHeld = 0`. Visually it is a clean walk (not a slide), though it briefly moves her after key release.
   - **Minor studio delay before Casimir sits:** because `rise.js` waits until Berit steps more than `0.8 m` aside, Casimir stays standing in place facing her until she begins walking left toward `@floor` (`landed/gemini/c2-01-studio-floor-walk-sit.jpg`).
   - **Minor UI/art holdovers:** stale speech bubbles from Casimir remain visible during `herring-warped` and `herring-far-side`; journal barks from `Casimir:` and `Wen:` appear without the speaker-header styling used by regular dialogue.

---

## 1. Each mend from the 16:52 entry, seen painted

### No joint jumps as a dance begins

**Mended for dance starts.** The old `0.4–0.7 m` wrist snaps and the `18.8 cm` frame-one jump in `herring-across` are gone.

- **Ten painted starts of `herring-across`** (`c2r3-across10.cjs`, measuring all 18 joints of Berit and Casimir across the first 10 frames of `run`):
  - Every run (`10/10`) settled into the starting pose before `run` began (`reachedBeforeRun: true`, `atRunFade: false`; fade-in peak `1.21–1.40 m/s`).
  - Largest pelvis step in the first 10 frames of `run`: **`0.92–1.71 cm`** across all 10 starts.
  - Largest step of any joint in the first 10 frames of `run`: **`6.29–10.24 cm`** across all 10 starts (`7.32, 6.83, 10.24, 7.55, 7.59, 6.73, 7.54, 7.04, 6.44, 6.29 cm`).
  - *(Note: during the earlier `place` turn before `run`, `Berit.lKnee` still threw a single-frame leg-IK pole flip up to `28.71 cm` — fault #6 above.)*
- **One painted start of every other round and showing** (largest joint step and pelvis step in the first 12 frames, from `c2r3-full.cjs` and `c2r3-probes.cjs` `stills-endings`):

| Round / showing | Phase | Largest joint step (first 12 f) | Who / joint (frame, speed) | Largest pelvis step |
|---|---|---|---|---|
| `herring-rise` | `start` / `run` | `7.6 cm` / `2.1 cm` | `Casimir.lWrist` (f2, 2.3 m/s) / `Casimir.lHand` (f12, 2.6 m/s) | `0.5 cm` / `0.0 cm` |
| `herring-warped` | `start` / `on` | `0.0 cm` / `0.0 cm` | *(still at start)* | `0.0 cm` |
| `herring-across` | `start` / `run` | `10.7 cm` / `8.9 cm` | `Berit.lToe` (f9, 6.4 m/s) / `Casimir.lToe` (f7, 8.6 m/s) | `2.4 cm` / `1.1 cm` |
| `herring-alone` | `start` | **`33.9 cm`** | **`Berit.lKnee` (f3, 40.8 m/s — turn IK flip, clip not yet running)** | `0.4 cm` |
| `herring-over` | `start` | `7.6 cm` | `Casimir.lToe` (f3, 3.0 m/s) | `4.7 cm` |
| `herring-back` | `start` | `0.7 cm` | `Berit.rHand` (f2, 0.8 m/s) | `0.1 cm` |
| `herring-far-side` | `start` / `run` | `9.9 cm` / `1.7 cm` | `Berit.rToe` (f4, 10.5 m/s) / `Casimir.lHand` (f11, 1.7 m/s) | `2.2 cm` / `0.8 cm` |
| `herring` | `start` / `run` | `6.3 cm` / `7.5 cm` | `Berit.rHand` (f3, 3.8 m/s) / `Casimir.lToe` (f9, 8.1 m/s) | `1.2 cm` / `0.9 cm` |
| `herring-places` | `start` | `1.8 cm` | `Wen.lToe` (f12, 2.1 m/s) | `0.8 cm` |
| `herring-middle` | `ready` / `run` | `21.3 cm`* / `5.9 cm` | `Berit.lHand` (f12, 5.1 m/s — 42 ms chip-shared frame) / `Porter5.lWrist` (f1, 5.7 m/s) | `8.1 cm`* / `0.7 cm` |
| `count-lost` | `start` | `12.2 cm` | `Wen.lHand` (f8, 4.9 m/s) | `1.8 cm` |
| `herring-elbow` | `start` / `run` | `14.2 cm` / `16.2 cm` | `Oskar.lHand` (f11, 5.8 m/s) / `Casimir.rHand` (f11, 10.2 m/s) | `0.2 cm` / `3.5 cm` |
| `herring-again` | `start` / `run` | `11.7 cm` / `11.8 cm` | `Porter1.lHand` (f7, 4.7 m/s) / `Berit.lToe` (f9, 7.6 m/s) | `3.8 cm` / `1.4 cm` |
| `from-the-top` | `start` / `run` | `12.6 cm` / `0.2 cm` | `Mags.lToe` (f4, 3.8 m/s) / `Porter1.lKnee` (f1, 0.2 m/s) | `2.9 cm` / `0.0 cm` |
| `herring-restored` | `start` / `on` | `19.3 cm` / `17.1 cm` | `Berit.lKnee` (f4, 11.9 m/s) / `Casimir.lHeel` (f2, 6.8 m/s) | `1.0 cm` / `2.4 cm` |
| `herring-remade` | `start` / `on` | `13.2 cm` / `3.3 cm` | `Berit.rKnee` (13.2 cm) / `Oskar.rHand` (3.3 cm) | `2.6 cm` / `0.3 cm` |
| `herring-left` | `start` | `1.8 cm` | `Berit.lToe` | `0.0 cm` |
| `herring-last` | `start` | `2.6 cm` | `Berit.rHand` (f3, 2.6 m/s) | `1.1 cm` |

*\*At `herring-middle` `ready` (`208.65 s`), the high distance came from a 42 ms shared-chip frame (`5.1 m/s` normal walking speed), not a joint snap.*

### The porter's foot

**Mended.** Zero foot spikes occurred anywhere in `herring-places` (`landed/gemini/c2-10-stage-places-porter-foot.jpg`). Across the entire 378 s Restore run, the single largest porter foot step was `32.5 cm` (`12.9 m/s`) on `Oskar.rToe` mid-kick during `herring-restored` (`349.20 s`), normal fast motion inside an active dance clip.

### Casimir walks to the middle and sits, and the choice "Sit down next to him."

**Mended in both places (studio floor and square bench).**
- **Studio floor** (`landed/gemini/c2-01-studio-floor-walk-sit.jpg`): the choice reads *"Sit down next to him."*, there is no cut, and both characters walk into view and sit down on the floor. One slight awkwardness: Casimir stays standing until Berit steps more than `0.8 m` aside out of his way, then walks to the middle and sits.
- **Square bench** (`landed/gemini/c2-09-square-bench-walk-sit.jpg`): after the last tram leaves, Casimir walks visibly all the way to the tram-shelter bench and sits; the choice reads *"Sit down next to him."*; Berit walks across to the bench and sits beside him with no cut.

### "Watch him through the glass." at the store

**Mended** (`landed/gemini/c2-04-store-watch-through-glass.jpg`). The choice reads *"Watch him through the glass."*; choosing it walks Berit smoothly to `@glass` with no behind-a-cut shift, where she watches Casimir through the window pane.

### A showing skipped with M

**Mended on `herring-restored`** (`landed/gemini/c2-12-stage-mskip-walk.jpg`). Pressing `M` mid-phrase cleanly stopped the clip and started all nine dancers (`Casimir`, `Wen`, `Mags`, `Oskar`, `Porter1–5`) walking to their count-13 end marks. Nobody jumped and nobody vanished (`jumps: []`, `vanished: []`). The largest joint step across the whole `2.56 s` walk was `11.7 cm` (`Porter5.lToe`, `7.0 m/s`), largest pelvis step `4.0 cm`, and all nine arrived and settled into count 13 before `watchDone`. *(See "What was not run" regarding `herring-warped`.)*

### Left behind on the square

**Mended — she does not move without a direction key held** (`landed/gemini/c2-06-square-left-behind.jpg`). Tested in both `herring-over` and `herring-back` with zero keys pressed from start through `late = true` and `4.5 s` afterwards:
- **`herring-over`:** crowd walked ahead to `x = 11.18 m` and waited; strip updated to *"Hold → and catch up with them."*; Berit stayed pinned at `x = 3.817 m, z = 5.952 m` (`totalMoveNoKey: 0.000 m`, `maxMoveNoKey: 0.000 m`). Holding `→` then walked her smoothly to them (`x = 9.848 m`, `over: done`).
- **`herring-back`:** crowd walked left to `x = 5.59 m` and waited; strip updated to *"Hold ← and catch up with them."*; Berit stayed pinned at `x = 9.970 m, z = 5.952 m` (`totalMoveNoKey: 0.000 m`, `maxMoveNoKey: 0.000 m`). Holding `←` walked her smoothly to them (`x = 8.947 m`, `over: done`).
- Minor blemish caught in panel 3 of `landed/gemini/c2-06-square-left-behind.jpg`: while Berit stands still in `herring-back`, a floating slip pops up reading `"EAR: They stopped. You didn't."`.

### The reflection in the studio

**Mended** (`landed/gemini/c2-02-studio-mirror-reflection.jpg`). As Berit rises out of the lunge in `herring-warped`, her reflection in the studio mirror rises smoothly alongside her instead of staying frozen low.

### Her steps to the cross on the square

**Mended visually** (`landed/gemini/c2-07-square-cross-steps.jpg`). Walking onto the chalk cross across the tram rails now plays a full walking stride (`steps: true, strode: true, strideW: 1`) instead of sliding. Note that once the player guides Berit within `|dx| < 0.45 m` and releases the key, `phrase.js` completes the `1.04 m` depth walk (`z = 5.43 -> 4.39 m`, `123.00–123.38 s`) automatically with `keysHeld: 0`.

---

## 2. Rain, heard (square to stage)

Heard directly from `c2-full.wav` (`90–192 s`, from entering `tram-terminus` to arriving on `weighhouse-stage`):

| Time (`c2-full`) | Event / cue | What is heard |
|---|---|---|
| `92.73 s` | Enter square (`rain-square`) | Rain fades in smoothly from silence (`-93 dB`) to steady bed (`-43.5 dB` by `94.9 s`, settling at `-40 to -42 dB`). |
| `94.86–122.9 s` | `herring-over`, `herring-back`, street talk | Steady rain bed (`-40 to -42 dB`) with tram and wet footsteps cleanly over it. |
| `123.38 s` | Into `herring-far-side` (`learn-herring-rain`) | **Seamless.** Music enters over the rain with zero dip (`-31.5 to -34.2 dB`); rain stays audible under the band throughout. |
| `130.10 s` & `130.80 s` | Out of `herring-far-side` (`rain-square` fired twice) | **Audible 16–18 dB pump/dip.** `learn-herring-rain` cuts out in `0.42 s`, and the second `rain-square` restarts the fade-in from near silence: level drops to **`-57.7 dB` at `131.0 s`** (`0.4 s` below `-55 dB`, `130.9–131.3 s`), then swells back slowly to `-43.3 dB` by `133.0 s`. |
| `133.16 s` | Into `herring` (`learn-herring-rain`) | **Seamless** (`-41.0 -> -32.9 dB`); rain remains clearly audible underneath the whole square round. |
| `148.54 s`, `149.24 s`, `150.89 s` | Out of `herring` (`rain-square` fired three times) | **Audible 16 dB pump/dip.** Same cutout + restarted fade: drops to **`-55.8 dB` at `149.4–149.8 s`**, then climbs back to `-41.3 dB` by `153.0 s`. |
| `153.0–189.0 s` | Bench talk & leave square | Steady, uninterrupted rain (`-40 to -42 dB`). |
| `189.02 s` | Enter stage (`off`) | Clean `2.8 s` fade out (`-40.5 dB` to `-93.3 dB` by `191.8 s`). |

- **Rain under the square's rounds now?** Yes — both `herring-far-side` and `herring` keep rain audible beneath the instruments.
- **Cut or pump where one cue replaces another?** Smooth going *into* the rounds, **noticeable 16–18 dB dip and slow swell coming *out* of both rounds** (`130.1–132.5 s` and `148.5–151.0 s`), caused by `learn-herring-rain` inheriting `cut: 0.42` plus duplicate `rain-square` cues `0.7 s` apart.
- **Any unasked silence longer than a second?** **No.** The longest quiet dip across the entire 96-second square stretch (`93–189 s`) is `0.4 s` (`130.9–131.3 s`). The previous `3.32 s` dry silence is gone.

---

## 3. Remake ending under its new tune (`herring-remade`, version B)

Heard whole from `c2-remake.wav` (`landed/gemini/c2-14-stage-remake-ending.jpg`):

- **Does it read as the same piece?** **Yes.** Compared directly against `herring-certain` in Restore (`c2-full.wav`, `339–357 s`), version B reads immediately as the same piece remade rather than a different composition. The viola and clarinet hand the slower lyrical line back and forth naturally over a steady walking bass clarinet, continuous marimba figure, and open organ posts, and all three empty thirteenth counts ring with the same shape as the chapter's music.
- **Does it sit on the dance's counts, and end where the dance ends?** **No — shifted one full count (`1.64 s`) early relative to the dancers.**
  - At `13.502 s`, `# music: herring-remade` fires while Berit has already reached `@stage-side` (`x = 9.15 m`) from `@casimir`, but Casimir still has to walk `5.7 m` from `@casimir` (`x = 8.25 m`) to mark `one` (`x = 2.6 m`).
  - Gathering finishes only at `15.358 s` (`wait = 1.86 s`), which is already past count 1 of the cue (`1.64 s`), so `watched.js` sets `S.c0 = 1`. Once started, the beats track tightly (`diff = 0.000`), but every musical phrase is one count ahead of the choreography.
  - The final resolving chord strikes at **`35.054 s`** (`score_finished`) while the dancers are still finishing **count 12** (`S.c = 11.84`, dance count `12.84`), **`2.10 s` before they reach count 13** (`37.15 s`).
  - The chord decays to quiet by `39.7 s`, leaving **`~4.0 s` of dead silence (`39.7–43.69 s`)** while the dancers remain frozen in their count-13 hold before `watch_done` (`43.685 s`) and Mags's line *"Is that the end?"*.
  - *(By comparison, Restore in `c2-full` gathered in `0.58 s` — under one count — so `herring-certain` landed cleanly on count 13.)*

---

## 4. Earlier points — which are still there

1. **The kick into her on the far side's 10 — GONE (mended).** Casimir and Berit start `1.074 m` apart (`readyDist`); at count 10 their closest body distance is `0.787 m` and his kicking foot stays `0.598 m` clear of her (`landed/gemini/c2-08-square-farside-c10-clear.jpg`).
2. **Casimir's foot and the telephone (`herring-across`) — GONE (mended).** His furthest foot reaches `x = 5.821 m` against the telephone at `x = 6.284 m` (`1.11 m` 2D clearance; `landed/gemini/c2-03-studio-across-phone-clear.jpg`).
3. **The telephone out of the picture as it rings (`argue`) — STILL THERE.** At `85.04 s` when it rings, the telephone sits `440 px` off the right side of the frame (`1490.7 px` on a `1051.2 px` canvas; `landed/gemini/c2-05-studio-argue-phone-offscreen.jpg`).
4. **Leave's porters under the lights — STILL THERE VISUALLY.** They were shifted back to `z = 0.6 m` so their shoes no longer touch the oval pools on the floor, but all eight remain lined up straight across the back wall inside the seven sweeping light cones while the aim says *"Watch the lights, and nobody there."* (`landed/gemini/c2-13-stage-leave-porters-lights.jpg`).
5. **Oskar's hand (`herring-elbow`) — SMOOTH, BUT OFF HER ELBOW ON MOST COUNTS.** No jitter and no cheek-poke; exact measured position and visual check at each count (`landed/gemini/c2-11-stage-oskar-hand-counts.jpg`):

| Moment / count | Where his right hand reads visually | Distance to Berit's right elbow | Nearest landmark (3D) |
|---|---|---|---|
| `elbow-taken` (before run) | On her right elbow | `4.7 cm` | Right elbow (`4.7 cm`) |
| `c = 11.0` | Behind her upper torso / right elbow | `2.6 cm` | Right elbow (`2.6 cm`) |
| `c = 11.5` | **At the back of her head / neck** | `10.5 cm` | Projected over back of hair (`toHead 26.4 cm`) |
| `c = 12.0` | **At her lower back / hip** | `4.8 cm` | Right elbow (`4.8 cm`), `relYFromPelvis +1.4 cm` |
| `c = 12.5` | **On her right shoulder / upper back** | `26.8 cm` | Right shoulder (`9.3 cm`) |
| `c = 13.0` | **Genuinely on her right elbow** | `4.8 cm` | Right elbow (`4.8 cm`) |
| `c = 13.5` | **At her mid-back / ribs** | `26.2 cm` | Right shoulder (`23.6 cm`), mid-torso |
| `c = 13.85` | **Back of her right shoulder / collar** | *(visual check)* | Upper shoulder / collar |

---

## Frame times (painted, on the chip)

Another programme was sharing the graphics chip part of the time; disturbed numbers are flagged below.

| Run | Mode / scope | Median fps (per section) | Late frames (`> 20 ms`) / worst frame | Chip disturbance note |
|---|---|---|---|---|
| `c2-full` (`c2r3-full.cjs`) | Whole chapter 2, `TOP=1`, Restore, audio recorded | `112–120 fps` (except `herring-elbow` `97 fps`) | `herring-middle`: `25` late, **`258 ms`** worst; `weighhouse-stage` walk: `68` late, `125 ms` worst | **Disturbed during mid-stage** (`herring-middle` / `herring-elbow`): the same rounds ran at `119 fps` (`0` late, `18 ms`) and `118 fps` (`0` late, `17 ms`) in `stills-main`. |
| `c2-remake` (`c2r3-full.cjs`) | `?from=herring-decision`, Remake, audio recorded | `114–120 fps` (`herring-remade`: `117 fps`) | `herring-remade`: `10` late, `42 ms` worst | Mild chip share during stage walk (`52` late, `50 ms`). |
| `c2-across10` (`c2r3-across10.cjs`) | 10 starts of `herring-across` | `117–122 fps` across all 10 runs | `0–1` late per run, `17–27 ms` worst | Clean. |
| `stills-main` (`c2r3-probes.cjs`) | Whole chapter 2 stills (`TOP=1`, Restore) | `112–120 fps` across all 20 sections | Mostly `0–5` late (`17–33 ms`); `weighhouse-stage` `125 ms` spike on shot | Clean except brief screenshot / chip hiccup. |
| `stills-endings` (`c2r3-probes.cjs`) | Leave & Remake stills | `115–120 fps` (`herring-left`: `119 fps`) | `herring-left`: `1` late (`25 ms`) | Clean. |
| `probe-mskip` & `probe-left` | M-skip & left-behind probes | Not separately tabulated (no dropped-frame glitches observed) | — | Clean. |

## What was not run or not heard

- **M-skip on `herring-warped` (studio showing):** not triggered in `probe-mskip` because our driver checked absolute count `> 9.3` whereas `W.watch.c` runs `0..4.94` relative to `o.from = 8`; only `herring-restored` (stage showing, 9 dancers) was skipped with `M`.
- **`LATE=1` on chapter two:** not run (not requested for chapter two).
- **Chapter two Leave audio:** not recorded separately (only `c2-full` Restore and `c2-remake` Remake were recorded and listened to).
