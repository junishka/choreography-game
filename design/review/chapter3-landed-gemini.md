> **Passed on by the Mac chat that has C3, 30 December.** Gemini looked and listened on main `cf2f691`, painted, with sound recorded. Its stills are in `design/review/landed/gemini/`, its drivers `play/tools/c2r3-*.cjs` and `c3r3-*.cjs`. What I checked of it, and the two faults I mended from it, are in my mailbox entry of the same hour; everything else here is Gemini's word.

# Chapter Three — Landed Build Look and Listen

Built from `repo/` as of the cloud session entry of 2026-12-30, 16:52 UTC (commit `cf2f691`). Every run below was painted on the Mac's graphics chip, with zero script errors, zero unprompted movement (`walked by itself: []`), zero behind-a-cut placements (`put: 0`), and zero sliding (`slide: 0`). All stills are under `out/landed/gemini/`.

## Faults that are still there (worst first)

1. **In Remake (`mooring-noor-remade`), the rope never meets Noor's hand across counts 1–8 — it stays anchored at her idle standing hip height (`y = 0.704 m`).** At count `3.06` it floats `40 cm` below her right hand; at count `6.03` it pins to her pelvis `63 cm` from her hand; during the count-7 lean (`c = 7.02–7.62`) her right arm reaches empty toward the bollard while the rope sags from her hip/crotch (`70–79 cm` from her hand). Cause: `chapter3.js:292` runs `watch3On()` (`chapter3-watched.js:115`, which reads `nb.joint('rHand')`) *before* `wear3()` applies the dance clip at `chapter3.js:335`, right after `body.update()` has overwritten `nb.pose` with her arms-down standing pose (`rHand.y = 0.704 m`). Once she drops it on count 8 (`f > 1762`), the fallen rope on the belt looks fine. (`landed/gemini/c3-12-remake-rope-off-hand.jpg`)
2. **In `top-mooring-noor` with `LATE=1`, resuming after a wait on Mooring count 2 or count 5 leaves an audible `0.8 s` hole of near-silence on counts 3 and 6.** Waits #1–#6 (across Laying Out, Getting Up, and Herring) and Wait #8 (Mooring count 4 -> 5) hold and return smoothly. On Wait #7 (Mooring count 2 -> 3, `65.14–66.33 s`) and Wait #9 (Mooring count 5 -> 6, `68.92–70.33 s`), `wait()` fades out the crossing tied notes from counts 1–2 / 4–5 and `go()` fades the vamp at `retA` (`66.33 s` / `70.33 s`); because Mooring bar 0 writes no new horn or organ attack on pulses 4–5 (count 3) or pulses 10–11 (count 6), the audio drops to **`-43.5 to -57.4 dB`** for a full `0.80 s` count right when the player presses the key expecting the music back.
3. **In `mooring-noor-remade`, Noor's dance count runs `~0.11–0.16` counts (`~100–130 ms`) ahead of the music.** `watch3On()` pulls `S.t` toward the score clock, while `mooring-noor-remade`'s `frame()` advances `S.c` directly from `dt` rather than `S.t`, so she hits count 8 and starts dropping the rope (`S.c = 7.98` at `105.64 s`) slightly ahead of the musical count (`mCount = 7.81`). Subtle visually, consistent throughout.
4. **Occasional single-frame hand jumps (`0.30–0.51 m`, pelvis `0 m`) at clip/scene boundaries and one brief body brush:**
   - `Berit.lHand` (`0.34 m`, `13.1 m/s`) leaving `mooring-again` (`143.10 s` in `c3-full`).
   - `Berit.rHand` (`0.30 m`, `36.0 m/s`) entering `mooring-again` `place` (`23.56 s` in `c3-leave`).
   - `Noor.lHand` (`0.51 m`, `15.2 m/s`) on the eleven-o'clock lights-out line (`145.29 s` in `c3-top-late`).
   - Brief `0.2 s` body brush (`0.45 m`) during `mooring-out` `place` (`42.66 s` in `c3-full`).
   - *(On the developer jump-in `?from=floor` only, Berit and Noor briefly overlap for `1.7–1.9 s` before `visit2` separates them; this does not occur in a normal run from the start.)*
5. **Minor surface blemishes visible in stills:**
   - **Raw `EAR:` prefix on the closing floating slip:** walking home shows `"EAR: You do that when you're about to go on."` inside the canvas speech box (`landed/gemini/c3-14-leave-and-endcard.jpg`, panel 2).
   - **Stale aim after `mooring-down`:** while Noor walks to put her hard hat down and asks about the second fall, the top-right aim still reads *"Wind yourself in. Then spin, down, leg, over your arm, and up."* (`landed/gemini/c3-06-noor-walks-helmet.jpg`).
   - **Small visual details:** Noor's white hard hat sitting on top of the bollard reads as a flat half-dome behind the rim (`landed/gemini/c3-08-noor-asks.jpg`, `landed/gemini/c3-13-remake-one-picture-drop-dark.jpg`); in the cab, Noor's right shin overlaps the front lever slightly and Berit's dancing fingers sit just under the upper lip of the window sill (`landed/gemini/c3-03-cab-framing.jpg`).

---

## 5. Whole chapter, painted, against the rules (Restore, plus Remake and Leave from the floor)

Ran whole `?chapter=3` with right keys and `TOP=1` to Restore (`c3-full`, 344 s, all 9 rounds 0 hangs / 0 wrongs; painted stills in `c3r3-stills`), plus from `?from=floor` to Remake (`c3-remake`, 144 s) and to Leave (`c3-leave`, 138 s), plus Remake and Leave stills from `?from=mooring-decision`.

| Rule | Status | What was seen (and still) |
|---|---|---|
| **People walk to their places; nobody is put anywhere** | **Kept** | `put: 0` and `slide: 0` across all four telemetry runs (`c3-full`, `c3-remake`, `c3-leave`, `c3-top-late`). Returning from the cab places Berit naturally by the ladder while Noor stands on the belt inspecting her palms (`landed/gemini/c3-04-return-from-cab.jpg`); Noor walks visibly to set her hard hat on the bollard (`landed/gemini/c3-06-noor-walks-helmet.jpg`); every watched ending waits for both dancers to walk to their marks before starting (`gather()` waits: `1.82 s` Restore, `4.42 s` Remake, `2.16 s` Leave). |
| **Hands on the rope** | **Kept in rounds; broken in Remake** | In `mooring-rope`, both Noor's and Berit's hands grip the pale rope cleanly while walking and during the taut lean (`landed/gemini/c3-01-rope-hands-walk-lean.jpg`). In `mooring-down`, the rope coils tidily round Berit's waist while Noor holds the other end in both hands (`landed/gemini/c3-05-down-wind-rope.jpg`). **In Remake (`mooring-noor-remade`), broken** — rope sits at Noor's idle hip height `40–79 cm` below her hand across counts 1–8 (`landed/gemini/c3-12-remake-rope-off-hand.jpg`, Fault #1). |
| **The cab in the picture** | **Kept** | `allNoorIn: true` and `allBeritIn: true` on all 30 cab telemetry checks. Visually verified across all three beats: the red container swinging beneath the glass floor panels with Noor lifting both hands off the levers; Noor's knuckles knocking in threes on the lever; and the tighter frame showing Berit's fingers dancing on the window sill (`landed/gemini/c3-03-cab-framing.jpg`). |
| **The count-in** | **Kept** | Every counted round (`mooring-out`, `mooring-lean`, `mooring-down`, `mooring-again`, `mooring-noor` ×2, `mooring-post`) enters `wait` and counts `"And. Five. Six. Seven. Eight."` clearly under the strip over four counts of music (`landed/gemini/c3-02-countin-out-down.jpg`). |
| **Noor smaller in `mooring-again` (second fall only marked)** | **Kept** | Immediately legible painted (`landed/gemini/c3-07-again-noor-smaller.jpg`): at count 22 Berit is hands-down on the coal belt with one leg kicked high while Noor holds a higher, guarded squat barely reaching toward the belt (`beritMaxFootY 1.518 m` vs `noorMaxFootY 0.804 m`; `beritMinPelvisY 0.199 m` vs `noorMinPelvisY 0.379 m`). |
| **Noor's question, her half once more, and the run from the top** | **Kept** | Noor asks *"That's all of mine. What comes before it? I only ever saw it from the wings."* with all three choices cleanly grounded (`landed/gemini/c3-08-noor-asks.jpg`). Choosing *"Let me do yours again first."* runs `mooring-noor` cleanly; choosing *"From the top."* runs `160–2182` seamlessly (`landed/gemini/c3-09-top-ready-and-herring.jpg`, `landed/gemini/c3-10-top-mooring-wrist-fall.jpg`): Noor stands aside during Laying Out, Getting Up, and Herring, then steps in as Piet for Mooring's wrist hold and falls. |
| **Restore and Leave endings** | **Kept** | Restore (`landed/gemini/c3-11-restore-ending.jpg`) frames Noor taking the full falls while Berit stands as the post, with `mooring-noor-certain` finishing cleanly (`score_finished 322.64 s`, `watch3_done 324.64 s`). Leave (`landed/gemini/c3-14-leave-and-endcard.jpg`) holds 24 silent counts (`96.92–116.31 s`) with Berit's arm outstretched and floating numbers counting upward, followed by clean footsteps and soft humming (`125.26 s`) on the walk home. |

---

## 6. The run from the top, heard (`top-mooring-noor`)

### Right keys (`c3-full.wav`, `196–270 s`)

- **Count-in against music speed:** Two clean wooden knocks (`knuckle`, level `0.25`) at `197.94 s` and `198.74 s` — **`0.800 s` apart**, matching Laying Out's exact `0.800 s/count` tempo. The cue starts at `199.50 s` with count 1 heard at `199.63 s` (`0.89 s` after knock 2), feeling natural and unhurried.
- **Every join between parts:** Zero lurch, zero gap, and zero doubled beat across all three joins:
  - **Laying Out -> Getting Up (`226.97 s`):** `+27.33 s` (`34` counts + `0.133 s` breath tail), enters Getting Up smoothly.
  - **Getting Up -> Herring (`233.10 s`):** `+33.47 s`, shifts directly into Herring's thirteen-pulse swing.
  - **Herring -> Mooring (`247.27 s`):** `+47.64 s`, the French horn enters squarely out of Herring's empty thirteenth count with real momentum.
- **The horn's line against her counts:** Tight throughout — `met` error stays within **`0.0001` counts** across all 11 parts (`odd: {}`, `longestStep: 1.17 f`, `stepsBack: 0`, `waits: 0`). On Mooring count 8 (`252.87–253.20 s`), pulse 14 drops cleanly to silence in both organ and horn right as Noor lets go of Berit's wrist, followed by the horn's middle-C pickup on pulse 15 (`253.3 s`).
- **Cue end against dance end:** `top_over` lands at `266.43 s` (`g = 78`, frame `2182`), `166 ms` before `score_finished` (`266.60 s`). The final cadence decays smoothly to `-76 dB` by `267.8 s`, well ahead of `# music: off` (`268.37 s`) — no premature cut and no dead air.

### With `LATE=1` (`c3-top-late.wav`, `6–92 s`, 9 waits across all four dances)

Nine waits triggered (`+6.4 s` added cleanly to `endHeardA`, `met` error within `<= 0.0024` counts, `stepsBack: 0`, `odd: {}`):

| Wait # | Section & count | `wait()` -> `go()` -> `retA` | Duration held | What is heard on wait and return |
|---|---|---|---|---|
| #1 | Laying Out c2 -> c3 | `10.38 -> 11.82 -> 12.60 s` | `1.43 s` | **Smooth.** Marimba pauses, organ holds gently (`-31 to -38 dB`), resumes on beat. |
| #2 | Laying Out c11 -> c12 | `19.42 -> 20.06 -> 20.60 s` | `0.64 s` | **Smooth.** Warm held vamp (`-34 dB`), clean return (`-28 dB`). |
| #3 | Getting Up c1 -> c2 | `39.21 -> 40.38 -> 41.58 s` | `1.18 s` | **Smooth.** Sustained hold (`-27 to -30 dB`), clean return (`-25 dB`). |
| #4 | Herring c1 -> c2 | `46.51 -> 47.61 -> 48.67 s` | `1.10 s` | **Smooth.** Clarinet/organ hold (`-24 to -26 dB`), clean return (`-24 dB`). |
| #5 | Herring c2 -> c3 | `48.93 -> 49.93 -> 50.85 s` | `1.00 s` | **Smooth.** Held vamp (`-24 to -27 dB`), clean return (`-25 dB`). |
| #6 | Herring c7 -> c8 | `55.77 -> 56.33 -> 57.39 s` | `0.56 s` | **Smooth.** Held chord (`-24 dB`), clean return. |
| **#7** | **Mooring c2 -> c3** | `65.14 -> 65.79 -> 66.33 s` | `0.65 s` | **Audible `0.8 s` hole on return.** Vamp fades at `66.33 s`, then count 3 (`66.33–67.13 s`) drops to **`-43.5 to -52.7 dB`** (only a faint footstep at `66.9 s`) until count 4 wakes up at `67.13 s` (`-25.4 -> -21.6 dB`). |
| #8 | Mooring c4 -> c5 | `67.54 -> 68.20 -> 68.73 s` | `0.66 s` | **Smooth.** Count 5 (`pulse 8`) has a fresh horn onset, so it re-enters cleanly (`-23.1 dB`). |
| **#9** | **Mooring c5 -> c6** | `68.92 -> 69.92 -> 70.33 s` | `1.00 s` | **Audible `0.8 s` hole on return.** Vamp fades at `70.33 s`, then count 6 (`70.33–71.13 s`) drops to **`-43.3 to -57.4 dB`** for a full count until count 7 enters at `71.13 s` (`-28.5 -> -23.6 dB`). |

- **Why #7 and #9 drop out:** in `score.js`, `wait()` fades crossing notes at `holdTime` (`1897`) and `go()` fades the vamp at `resumeTime` (`1922`). In Mooring bar 0 (`TUNE_SEVEN[2]` / `MOORING_ORGAN`), count 3 (`pulses 4–5`) and count 6 (`pulses 10–11`) have no new horn or organ onset — normally they carry the tied tails from counts 1–2 and 4–5, which `wait()` already ended.
- **Final ending after 9 waits:** still clean (`top_over 85.49 s`, `score_finished 85.68 s`, smooth decay to `-74 dB` by `86.8 s` before `# music: off` at `87.47 s`).

---

## 7. Round bars, soft foot for Noor's falls, and 1.2 s before the ship's horn — heard

- **Each round's cue from its own bars (`c3-full.wav`, heard and logged):**
  - `mooring-out`: `learn-mooring-noor` `from: 0` (`40.75 s`, placement) -> **`from: 40` (`44.47 s`, count-in into bar 0)** at `rate: 0.75`.
  - `mooring-lean`: **`from: 4` (`57.48 s`, count-in into bar 1, counts 7–12)** at `rate: 0.75`.
  - `mooring-down`: `from: 24` (`110.72 s`, wind-in) -> **`from: 16` (`116.20 s`, count-in into bar 2, counts 13–18)** at `rate: 0.75`.
  - `mooring-again`: **`from: 28` (`131.70 s`, count-in into bar 3, counts 19–24)** at `rate: 0.75`.
  - `mooring-noor` (first & second pass) and `mooring-post`: **`from: 40`** (`145.58 s`, `171.21 s`, `272.21 s`) at `rate: 1.0`.
  - By ear, each learning round now clearly carries its own section of the horn melody and chord progression instead of looping back to bar 0 every time.
- **The soft foot for Noor's falls (`c3-full.wav`, heard and logged):**
  - Every fall-hand contact now plays `foot('lino', level * 0.8)` — `level 0.36` in `phrase3` (`123.07–125.87 s` in `mooring-down`, `138.35–141.05 s` in `mooring-again`, `160.37–167.01 s` and `186.00–192.65 s` in `mooring-noor`), `level 0.32` in `mooring-top` (`258.73–265.37 s`), and `level 0.336` in `mooring-noor-restored` (`315.69–322.33 s`).
  - By ear, all woody `knuckle` bangs are gone; hands and feet hitting the old coal belt sound like soft, muted rubber-belt touches that sit gently inside the music.
- **The 1.2 s before the ship's horn (`c3-full.wav`, `68–76 s`):**
  - `# music: off` fires at **`68.883 s`** (music fades to `-58 dB` by `69.8 s`).
  - `make('ship-horn')` triggers at **`70.082 s`** — an exact **`1.20 s`** pause.
  - The deep ship's horn blooms cleanly out of `0.6 s` of quiet at `70.4–70.5 s` and fades naturally into harbour stillness by `74.8 s`.

---

## 8. Remake ending under its new tune (`mooring-noor-remade`, version A)

Heard whole from `c3-remake.wav` (`99–136 s`) and checked painted (`landed/gemini/c3-12-remake-rope-off-hand.jpg`, `landed/gemini/c3-13-remake-one-picture-drop-dark.jpg`):

- **Music start and organ release:** `watch3` holds the cue back cleanly until both Noor (picking up the rope end) and Berit reach their spots (`wait = 4.42 s`, cue starts at `100.07 s`). Over counts 1–7 the organ grounds the horn warmly (`-24 to -27 dB`). Right at count 8 (`105.6 s`), the organ drops out into a clean half-count breath (`-42.3 dB` at `106.0 s`) and **stays gone** for the rest of the piece.
- **Solo horn through the slow stretch:** From `106.1 s` to `122.2 s`, the French horn plays completely unaccompanied through counts 9–18 at two-thirds speed (`106.4–117.2 s`) and back into full speed (`117.3–122.2 s`). It never feels thin or gutted: the solo line carries real shape and poise, unmistakably Mooring remade rather than muted. It resolves cleanly on count 24 (`score_finished 122.18 s`) and decays naturally (`-53.7 dB` by `watch3_done 123.59 s`, `-69.4 dB` by `# music: off 124.19 s`), followed by footsteps and soft humming on the walk home (`131.92 s`).
- **Against the one picture:** The single fixed frame (`cam = 5.402` constant throughout) is striking and calm — Noor on the belt left, Berit watching right, the bollard coil foreground right, the overhead crane lamp, and the lit window across the water all stay in one unified composition (`landed/gemini/c3-13-remake-one-picture-drop-dark.jpg`), and both lights going dark at eleven reads powerfully. **The one thing that breaks the spell before count 8 is Fault #1**: because the rope stays pinned at Noor's hip (`y = 0.704 m`) while her hands dance empty in the air (`landed/gemini/c3-12-remake-rope-off-hand.jpg`), the story line *"She doesn't look at the knot, and takes the other end out along the belt... On eight she drops the rope"* does not match what the eye sees during counts 1–8. (Note also the minor `0.11–0.16` count lead of `S.c` over `mCount`, Fault #3.)

---

## 9. As a thing to play for the first time

- **Where a player could lose track:**
  1. **Two-keys-at-once floor chords (`mooring-down`, `mooring-again`, and the end of `mooring-top`):** holding `↓` continuously while pressing `space` on 16/21 and `→` on 17/22, then lifting `↓` to tap `↑` on 18/24, is noticeably the hardest keyboard coordination in chapters 1–3. The 3/4-speed learning rounds and the scrolling 6-count strip (`landed/gemini/c3-10-top-mooring-wrist-fall.jpg`) explain it clearly, so players can read what is asked, though first-timers are likely to trip once or twice when `mooring-noor` speeds up to full tempo.
  2. **Laying Out's rest dots in `mooring-top`'s opening strip (`7 8 | 1 2 3 4 5 hold space | . . . . . 1 (space)`):** a player returning after a gap since chapter one may hesitate over the five blank dots before the single `(space)` (`landed/gemini/c3-09-top-ready-and-herring.jpg`). Wait/resume catches them kindly across the first three sections, **but** if they hesitate on Mooring count 2 or count 5, the `0.8 s` musical drop-out (Fault #2) could momentarily make them think the audio broke or they missed the entry.
  3. **Reading `mooring-rope` on first contact:** following Noor's sudden runs as she folds the rope in half takes a beat to feel out, though the strip wording (*"Keep the rope off the ground (← →)"* / *"Hold space to lean"*) is now plain and unambiguous.
  4. **Narrative clarity:** the cab sequence is now completely clear on a first play (the swinging box, knocking knuckles, and window-sill fingers are all inside the picture when spoken of), and Noor's question before the ending flows naturally.
- **Is the run from the top good to play, or long?** **Good to play — earned, not too long.** Played cleanly it runs `67 seconds` (`199.5–266.4 s`), and because it sits behind an explicit choice (*"I'll show you. From the top."* vs *"Let me do yours again first."* vs *"Another night."*), nobody is forced into it unready. Hearing all four dances stitch together in one unbroken cue — especially the horn entering out of Herring's empty thirteenth just as Noor steps onto the belt to catch Berit's wrist — makes it feel like a genuine reward rather than a long endurance test.

---

## Frame times (painted, on the chip)

Another programme was sharing the graphics chip part of the time; disturbed runs are flagged below.

| Run | Mode / scope | Median fps (per section) | Late frames (`> 20 ms`) / worst frame | Chip disturbance note |
|---|---|---|---|---|
| `c3-full` (`c3r3-audio.cjs`) | Whole chapter 3, `TOP=1`, Restore, audio recorded | `114–120 fps` (`mooring-top`: `120 fps`, `mooring-noor-restored`: `120 fps`) | `crane-quay` walk: `12` late, `242 ms` worst (scene load/transition); `crane-cab`: `25` late (`41 ms`); `mooring-top`: `2` late (`25 ms`) | Mild chip share during `crane-cab` & `mooring-down` (`13` late, `41 ms`); `mooring-top` and Restore rock-solid at `120 fps`. |
| `c3-remake` (`c3r3-audio.cjs`) | `?from=floor`, Remake, audio recorded | `120–121 fps` across every section (`mooring-noor-remade`: `120 fps`) | `mooring-noor-remade`: **`0` late**, `17 ms` worst; `crane-quay` walk: `4` late (`109 ms`) | Clean (`120 fps` throughout). |
| `c3-leave` (`c3r3-audio.cjs`) | `?from=floor`, Leave, audio recorded | `111–121 fps` (`mooring-noor-left`: `120 fps`, `0` late, `17 ms`) | `mooring-down`: `20` late (`42 ms`), `111 fps` | Slight chip share during `mooring-down` (ran at `120 fps`, `1` late in `c3-remake`). |
| `c3-top-late` (`c3r3-audio.cjs`) | `?from=noor-asks`, `TOP_ONLY=1`, `LATE=1`, audio recorded | `113–121 fps` (`mooring-top`: `118 fps`) | `crane-quay`: `53` late (`51 ms`); `mooring-top`: `23` late (`42 ms`) | Moderate chip share during the early `mooring-top` pass (`120 fps`, `2` late in `c3-full`). |
| `c3r3-stills` & `c3r3-remake-c7` | Painted stills passes (Restore, Remake, Leave) | Not separately logged (zero errors, smooth capture) | — | — |

## What was not run or not heard

- **`WRONG=1` in chapter three:** not run (only right keys + `TOP=1` across all three endings and `LATE=1` on `mooring-top` were run).
- **M-skip in chapter three:** not tested separately.
- **Per-section FPS inside `c3r3-stills.cjs`:** not logged (full FPS was measured cleanly across all four 0-screenshot runs above).
