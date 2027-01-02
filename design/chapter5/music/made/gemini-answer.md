# Chapter five made sounds and breath-start waits — answer

All recordings in `in6/` and `in6/made-as-it-is/` were heard in full, and every change below was auditioned through `hear-made.cjs`, `render-ws.cjs`, and `hear5.cjs` in windowless Chrome (`ws://127.0.0.1:9333/marking`).

---

## 1. The breath as it now stands

**What I heard:**
- **Alone (`first-bed-round-the-new-breath-alone.mp3`, `breath-berit.mp3`, `-35.4 dB` in game):** Warm, near, unvoiced human air; the surf hiss is completely gone, with no vocal pitch or whistle. The exhale opens immediately and thins smoothly over five; the inhale draws in clearly and quietly over four.
- **Held (`breath-hang.mp3`):** Settles smoothly to silence across the 2 s hold at the top and resumes without a click.
- **Under the hum (`round-lying-down-with-the-new-breath.mp3`, `round-ebb-one-with-the-new-breath.mp3`, and `ebb-two`/`ebb-three` in the long recording; `9.1` to `11.2 dB` under the music):** Clearly heard as the count through both the hummed exhale and the breath-in beside the alto flute, without fighting or crowding either instrument.
- **Six (`breath-six.mp3`, `-36.6 dB` from tool):** Lower, softer, gently spread in stereo by the 90 ms offset; reads cleanly as a quiet group of six breathing together.

**What changed:** Nothing. Every number is right to the ear; `VOICES` and `Breath` in `repo/play/src/chapter5-air.js` were left untouched.

---

## 2. The baby's cry (`MADE.cry` in `repo/play/src/chapter5-air.js`)

**What I heard before (`in6/made-as-it-is/cry.mp3`, `end-of-the-whole-round-then-the-cry-in-the-game.mp3`):**
Against the quiet room tail at the end of the whole learning round, the four identical stacked-sawtooth bursts with a rigid `13 Hz` vibrato read immediately as an electronic siren/synthesizer, and the loop also fired an extra orphan gasp after the fourth burst.

**What changed (`repo/play/src/chapter5-air.js`, `MADE.cry`, lines 55–123):**
Rebuilt using only Web Audio oscillators, `K.noise`, biquad filters, gains, and short delays (same signature `MADE.cry(K, t)`):
- **Glottal voice source:** One custom warm harmonic `PeriodicWave` (`K.glot`, 14 partials rolling off smoothly) plus a brief rough subharmonic catch oscillator (`0.5 * f`) at each burst onset (and a brief mid-cry voice crack on the longest burst's second heave).
- **Non-periodic living pitch and shimmer:** Four independent streams of `K.noise` filtered through `4.5 Hz` lowpass (slow drift), `13 Hz` bandpass (irregular crying tremor), `54 Hz` bandpass decaying over `0.22 s` (rough laryngeal catch jitter), and `12 Hz` bandpass on a series shimmer gain node (amplitude flutter, zero edge clicks) — no steady periodic LFO anywhere.
- **Breath noise in the same vocal tract:** Continuous filtered aspiration noise (`1380 Hz`, elevated at the opening catch and trailing collapse) summed with the glottal source *before* the parallel newborn vocal-tract formant resonators (`<560 Hz` warmth, sweeping `F1 ~820–1240 Hz` with subtle `4 Hz` mouth-shape drift, `F2 ~2050–2550 Hz`, `F3 ~3250–3650 Hz`).
- **Four distinct bursts and live gasps:** Ragged wet-flutter opening gasp (`0.00–0.44 s`), then four uneven bursts (`0.58 s` len `0.86 s`, `1.72 s` len `1.22 s` with mid-cry heave, `3.28 s` len `0.62 s`, `4.16 s` len `0.54 s`, done at `4.70 s`) with quick irregular intake gasps *between* bursts only (no trailing gasp after burst 4).
- **Closed hospital door and night corridor:** Highpass `230 Hz`, two cascaded lowpass filters (`1150 Hz` and `1620 Hz`), gentle `540 Hz` door-panel body, and two dark (`860 Hz`) early corridor reflections (`34 ms` left, `76 ms` right).

**Measured (`hear-made.cjs`, `6.5 s` render) and heard (`cry-before.mp3` vs `cry-after.mp3`):**
- Before: `-38.1 dB` RMS, peak `0.0829`, `>2 kHz` energy `1.46%`.
- After: **`-38.0 dB` RMS, peak `0.0709`, `>2 kHz` energy `0.12%`**.
- By ear: opens with a clear ragged gasp, erupts into four uneven, straining, trembling newborn cries muffled through a solid door down a corridor, and fades cleanly within 5 s with nothing electronic or bright leaking through.

---

## 3. The lift's button (`MADE.click` in `repo/play/src/chapter5-air.js`)

**What I heard before (`in6/made-as-it-is/click.mp3`, `lift-shuts.mp3`):**
The `30 ms` and `25 ms` noise bursts had a flat plateau that sounded slightly sandy, `tone(K, 'sine', 310, t, .07, .05, 180)` had a `12 ms` ramp and `70 ms` pitch drop that sounded like a tiny hollow "boop", and in `lift-shuts.mp3` the release click was mostly lost under the start of `doors`.

**What changed (`repo/play/src/chapter5-air.js`, `MADE.click`, lines 48–52):**
- Replaced the long sandy bursts and `70 ms` sine boop with a tight mechanical press-in transient (`12 ms` decaying plastic snap `2400 -> 1350 Hz` + `24 ms` `2 ms`-attack triangle panel knock `410 -> 210 Hz`) followed `95 ms` later by a lighter, slightly higher spring-return click (`11 ms` `2950 -> 1850 Hz` + `16 ms` `540 -> 340 Hz`).

**Measured (`hear-made.cjs`, `3.5 s` render) and heard (`click-before.mp3`/`after.mp3`, `lift-shuts-before.mp3`/`after.mp3`):**
- `click`: `-54.4 -> -59.8 dB` RMS, peak `0.0709 -> 0.0629`, `>2 kHz` `18.83% -> 13.87%`.
- `lift-shuts`: `-48.9 -> -50.2 dB` RMS, peak `0.0688 -> 0.0729`, `>2 kHz` `8.03% -> 4.12%`.
- By ear: reads cleanly as a tactile hospital lift button pressed in and springing back out, crisp and unexaggerated both alone and against the doors shutting.

---

## 4. The double start of the hum at a breath-start hang

**Why it happened (causality + `WAIT_MARGIN`):**
In `round-lying-down-with-the-new-breath.mp3` (`7.30–8.50 s`), the hum of breath 2 began at `7.30 s` (`pulse 9`, reaching `-21.8 dB` by `7.50 s`) while Space was still held down; `chapter5-phrase.js` did not call `sc.wait()` until `q >= HALF` (`7.57 s`, `270 ms` *after* the hum had already left the speakers); `score.wait()` then held on the *next* pulse (`pulse 10`, `7.83 s`, letting the hum blast `530 ms` before fading); and releasing Space called `sc.go({ by: 'pulse', at: 9 })`, striking the hum a second time at `8.38 s`. Because `score.js` cannot un-play audio that already sounded `270 ms` before `wait()` was called (without delaying unwaited hums and breaking normal rhythm), fixing it cleanly for both standalone score waits and the real game required a small change in `score.js` paired with a minimal pre-hold in `chapter5-phrase.js`.

### Changes in `repo/score/score.js`
1. **`Engine.isEbbBreathStart(l, step)` (lines 2166–2177):** Returns `true` when `step` is the first pulse of an Ebb breath (`p % 9 === 0`) in standalone `ebb45` cues (`ebb-held`, `learn-ebb`, `ebb-certain`, honouring `loop`/`loopFrom`) or the `'ebb'` stretch of `top-ebb`/`heart-ebb`.
2. **`Engine.wait()` (lines 2183, 2196, 2205–2212):** For `noVamp` Ebb cues/stretches, if the pulse immediately before `holdStep` (`bs = holdStep - STEPS >= minStep`) is a breath start and either has not started yet (`bt >= now + 0.004`, even inside `WAIT_MARGIN = 0.055`) or is younger than `min(0.10 s, 0.25 * pulseSec)`, snaps `holdStep = bs` and `holdTime = bt` so lookahead or just-attacked notes at `bs` are cancelled cleanly (`n.rec.cancelled = true; n.stop(now)`) and `go({ by: 'pulse', at })` starts the breath once on exact time (`bt + (resumeTime - bt) === resumeTime`). Mid-breath hangs (`empty`, `arrow`, `tap`) are never touched.
3. **`Engine.go()` (line 2235):** Changes the early-cancel window from `WAIT_MARGIN` (`55 ms`) to `0.012 s` when `w.noVamp` is true, so an on-time release right before the breath downbeat early-cancels seamlessly with zero timing shift.

### Changed lines outside `score/` (all listed with reasons)

**File 1: `repo/play/src/chapter5-phrase.js` (function `Phrase5.prototype.go`, lines 131–140)**
- **Added lines 131–132:**
  ```js
    const q = way(this.p), g = this.grace ?? HALF, nextOut = q >= 8.7 ? outAt(nine(this.p) + 1) : q < g ? outAt(nine(this.p)) : 0;
    const preFull = this.running && !this.auto && !this.heart && this.held('space') && !(this.soonAt > this.p) && nextOut > this.p0 - .01 && nextOut < this.p1 - .1 ? nextOut : 0;
  ```
  *Reason:* Detects when Space is still held as she reaches the top of a breath-in (`way >= 8.7`, ~120–160 ms before the breath-out downbeat, comfortably ahead of output latency) or is inside the grace window (`way < HALF`) before `asked()` triggers a hang, without touching `auto`, `heart`, `soonAt`, mid-breath positions, or the end of a round.
- **Added lines 137–139 (`else if (preFull)`):**
  ```js
    } else if (preFull) {
      if (sc && !this.musicHeld) { this.musicHeld = 1; this.waitResume = null; this.hangBreath = preFull; sc.wait(); }
      this.hang = null; const hurry = this.rough > this.p ? 1.7 : 1; this.speed += (hurry - this.speed) * (1 - Math.exp(-(this.speed < hurry ? 11 : 5) * dt));
  ```
  *Reason:* Holds the score silently at the upcoming breath-out pulse before its hum sounds, without setting `this.hang`, `this.hung`, `this.say`, or slowing her down unless she crosses `q >= HALF` (`asked()` stays untouched).
- **Changed line 140 (`else` resume branch):**
  - Before: `} else { if (this.musicHeld) { this.musicHeld = 0; const at = this.hangBreath != null ? this.hangBreath - this.p0 : Math.ceil(this.p - this.p0); this.hangBreath = null; const res = sc?.go({ by: 'pulse', at }); if (res != null) this.waitResume = { until: res, at }; } ...`
  - After: `} else { if (this.musicHeld) { this.musicHeld = 0; const at = this.hangBreath != null ? this.hangBreath - this.p0 : Math.ceil(this.p - this.p0), wasHang = !!this.hang; this.hangBreath = null; const res = sc?.go({ by: 'pulse', at }); if (res != null && (wasHang || this.p - this.p0 >= at)) this.waitResume = { until: res, at }; } ...`
  *Reason:* On an on-time release before the breath downbeat (`!wasHang && this.p - this.p0 < at`), skips `this.waitResume` so `go()`'s early cancel lets `beat()` track the unwaited pulse smoothly with zero jump; on any real hang or late release (`>= at`), aligns her to `at` exactly as before.

**File 2: `repo/play/src/chapter5-air.js`**
- Lines 48–52 (`MADE.click`): tactile lift-button press and release (point 3 above).
- Lines 55–123 (`MADE.cry`): living newborn cry behind a closed hospital corridor door (point 2 above).
- No other lines in `chapter5-air.js` changed (`VOICES`, `Breath`, `doors`, `buzz`, `tape`, `bell`, `lift`, `wheels` are untouched).

No other file in `repo/play/src/`, `repo/story/`, or `repo/score/samples/` was modified. `repo/play/dist/index.html` was rebuilt with `node build.mjs`.

---

## 5. Checks and measurements

### A. Eight new `five_late_*` jobs (`repo/score/tools/jobs.json`, `wait()` at `4.83 s` just before pulse 9 at `4.86 s`, `go({ by: 'pulse', at: 9 })` after `0.1`, `0.3`, `0.6`, `2.0 s`)

| Job | Before pulse 9 notes (count & times) | After pulse 9 notes (count & times) |
|---|---|---|
| `five_late_held-01` | 1 (`4.857` — ignored wait, played early) | **1** (`4.971` — held until release) |
| `five_late_held-03` | 1 (`4.857` — ignored wait, played early) | **1** (`5.169` — held until release) |
| `five_late_held-06` | **2** (`4.857`, `5.563` — double start) | **1** (`5.563` — single start) |
| `five_late_held-20` | **2** (`4.857`, `6.945` — double start) | **1** (`6.945` — single start) |
| `five_late_learn-01` | 2 (`4.863` hum, `4.858` mar — played early) | **2** (`4.971` hum, `4.970` mar — single start on release) |
| `five_late_learn-03` | 2 (`4.863` hum, `4.858` mar — played early) | **2** (`5.169` hum, `5.167` mar — single start on release) |
| `five_late_learn-06` | **4** (`4.863`/`4.858` + `5.563`/`5.562` — double start) | **2** (`5.563` hum, `5.562` mar — single start) |
| `five_late_learn-20` | **4** (`4.863`/`4.858` + `6.945`/`6.944` — double start) | **2** (`6.945` hum, `6.944` mar — single start) |

Auditioned the pairs in `out/five-made/five_late_*-{before,after}.mp3`: every `-after.mp3` stays completely silent during the breath hold and enters once, whole, with no click or false start.

### B. Full regression (`before-score/tools/jobs.json`, all 101 jobs)
- **101 / 101 jobs UNCHANGED:** 100% byte-for-byte identical `.json` notes; largest audio sample difference across all 101 jobs is **`2.110e-5`** (`p_learn`; all `< 1e-4`).
- `repo/score/samples/` and `repo/story/`: zero differences against `before-*`.

### C. Game verification (`hear5.cjs` + `in6/measure.py`, `LATE=1 ONLY=ebb-three '?figure=plain&chapter=5' - 'Stand round me,Restore' 900`)
```text
   {"id":"ebb-bed","hangs":"empty6 empty24","value":0.6222222222222222,"s":25.9}
   {"id":"ebb-held","hangs":"full10","value":0.6666666666666667,"s":15.8}
   {"id":"ebb-one","hangs":"empty6","lo":2562,"hi":2647,"big":0.4,"bigAt":2591,"value":0.6000000000000001,"s":12.6}
   {"id":"ebb-two","hangs":"","lo":2647,"hi":2719,"big":0.4,"bigAt":2690,"value":0.8,"s":8.4}
   {"id":"ebb-three","hangs":"full19 empty24","lo":2696,"hi":2807,"big":0.4,"bigAt":2767,"value":0.48,"s":13.9}
167s ended at ebb-three | ebb  sure 0
walked by itself []
errors []
heard score air
```

```text
== game-after | score track 166 s, air track 139 s beginning 27.1 s in | peaks 0.30 0.20
  42.1-  64.0 ebb-bed                cue -            | music  -55.2 dB  air  -35.4 dB | air over music   nan dB | her place minus the music: -
  74.8-  76.6 ebb-warped             cue -            | music  -55.4 dB  air -180.0 dB | air over music   nan dB | her place minus the music: -
  76.6-  81.9 ebb-warped+music       cue -            | music  -53.4 dB  air  -35.7 dB | air over music   nan dB | her place minus the music: -
  97.5- 111.4 ebb-held               cue ebb-held     | music  -26.9 dB  air  -35.1 dB | air over music  -8.2 dB | her place minus the music: median 0.03, from -0.59 to 0.62 (126 readings)
 126.7- 134.0 ebb-one                cue learn-ebb    | music  -26.1 dB  air  -35.8 dB | air over music  -9.7 dB | her place minus the music: median 0.03, from -2.37 to 0.57 (66 readings)
 137.6- 143.8 ebb-two                cue learn-ebb    | music  -24.4 dB  air  -35.1 dB | air over music -10.7 dB | her place minus the music: median 0.03, from -2.38 to 0.03 (61 readings)
 154.4- 164.9 ebb-three              cue learn-ebb    | music  -25.8 dB  air  -35.7 dB | air over music  -9.9 dB | her place minus the music: median 0.03, from -2.35 to 0.72 (87 readings)
```

Auditioned both `ebb-held` (with `full10`) and `ebb-three` (with `full19` and `empty24`) from the game recording: during `full10` (`+4.0` to `+5.8 s` of `ebb-held`) the score track stays at `-74.4` to `-75.6 dB` (complete silence, zero false start), then opens cleanly on one whole G3 hum at `+6.0 s`; `ebb-three`'s `full19` does the exact same on its A3 hum while `empty24` holds and resumes mid-breath unchanged.

---

## 6. What I did not check or am not sure of

- **`MADE.cry` and `MADE.click` inside a full live game run:** Both were verified through `hear-made.cjs` (which runs `chapter5-air.js` through the exact `kit.out` + `DynamicsCompressor` chain), and `chapter5-air.js` ran with zero errors in the `ONLY=ebb-three` game run, but `ONLY=ebb-three` stops before `baby-cries` (after `ebb`) and `lift-shuts` (after `ebb-restored`/`remade`).
- **Very high Bluetooth output latency (`> 110 ms`):** In `chapter5-phrase.js`, `preFull` triggers at `way >= 8.7` (`160 ms` before pulse 9 at `rate 0.75`, `120 ms` at `rate 1`). On systems with normal output latency (`10–50 ms`), `sc.wait()` always arrives before pulse 9; if a Bluetooth device reports `> 110 ms` at `rate 1`, `score.wait()`'s `0.10 s` young-note cutoff catches the attack, though a tiny soft attack puff might escape if latency exceeded `220 ms`.
- **On-time `drive5.cjs` without `LATE=1`:** Traced by hand (`B.p = 8.94` releases Space `32 ms` early, triggering `go()`'s `12 ms` early-cancel with `!wasHang && this.p - this.p0 < at`), and verified indirectly on `ebb-two` (`hangs: ""`) and breath 3 of `ebb-held` in the `LATE=1` run (`median 0.03`), though a separate non-`LATE` run was not recorded.
