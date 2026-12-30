# Sound Review: Chapter One and Chapter Two

## 1. What changed and why

### Round 1 (clock, Herring speed, band parity, studio telephone)

1. **Herring to music at the dance's own speed (`1.090 s` / count, `RATE = 1.101`).**
   - `repo/score/score.js`: Added per-cue `rate` (`BASE.rate = 1`, clamped `0.25..4` in `defineCue`, accepted in `startCue` / `cue()`). Each layer computes `pd = cueRate === 1 ? this.pd : this.pd / cueRate`, so **every Chapter 1 cue (`rate: 1`) keeps the exact `this.pd` (`0.2 s` step, `0.4 s` pulse) without a single sample's timing change**. Set `rate: 1.101` on `'shoal'`, `'herring-certain'` (inherited by `'herring-remade'` and `'learn-herring'`), and `'count-lost'`, giving `0.363306 s`/pulse and `1.089918 s` per 3-pulse count (matching `OWN = 32.7 / 30 = 1.089744 s`).
   - `repo/score/score.js` (`Rig.playBand`): Tightened `whole` from `n.dur >= take.dur * .8` to `n.dur >= take.dur - .03` with a smooth exponential release (`n.dur - .035`, `tau = .045`, stopped by `n.dur + .36`). At `rate: 1.101`, `0.9083 * take.dur` previously exceeded `0.8 * take.dur`, causing 204 of 252 Herring notes to play their full `rate = 1` sample duration, piling up into the next note and bleeding across Herring's empty thirteenth pulse. 100% of Chapter 1 `laying` band notes (`5+6` and `7+4`) satisfy `take.dur === n.dur` and still play whole.
   - `repo/score/score.js` (`placeSeven`, `CUE_TABLE`, `BAND_LOUD`): Squared `'shoal'` to 12-pulse bars (`(o.square ? 12 : BARS[plan]) * STEPS`); set `intro: 0` on `'shoal'` and `'herring-certain'` so short dances (`herring-warped` 12 counts, `herring-restored` 24 counts) open with the tune on count 1; added `shoal: .66` to `BAND_LOUD` so `shoal` balances beside `herring-certain` instead of jumping +4.5 dB louder.
   - `repo/score/score.js` (`clock()`, `getState()`): Exposed `period: l.pd * STEPS` and `rate: l.rate` on `clock()`, and scaled `getState().bpm` by `l.rate`.
   - `repo/play/src/clip.js`: Set `RATE = 1.101`.
   - `repo/play/src/sound.js` (3 lines): Loaded `COMPANY` (`score/samples/company.js`, containing `band-organ`, `band-clarinet` long `D5` and full pitch range, `band-bassclar` 3-pulse takes) alongside `SAMPLES` (`chapter1.js`), and read `ms = (c.period || .4) * 2000` in `counts()`. Without `company.js`, 192 of 252 Herring notes fell back to Renaissance church organ and `band-clarinet` dropped out early on 6-pulse `D5` notes. (Bundle note: `company.js` adds ~2.6 MB to `dist/`; Herring's subset alone is ~783 KB if size is trimmed later.)
2. **Studio telephone bell (`'phone'`).**
   - `repo/score/score.js` (`Rig.makePhone`, `phoneDest`, `playPhone`, `Engine.playPhone`/`stopPhone`, `api.sound`, `pause`, `onVisibility`, `TRIM.phone = .34`): Lazily synthesised twin-gong electromechanical telephone bell (zero downloads). Two detuned brass/steel domes (`1510 Hz` & `1828 Hz` primaries with split shell doublets and ~20 Hz alternating clapper strikes + wood/casing thrum) sound **two strokes close together** (`0.00–0.35 s` and `0.58–0.95 s`, `230 ms` gap where the metal rings through) followed by a natural metallic tail (`0.95–1.75 s`).
   - Routed through a dedicated across-the-room stereo studio bus (`280 Hz` HPF, `5.2 kHz` LPF, pan `+0.34`, dry `0.44` + short `0.85 s` wooden-studio IR `0.74`, bypassing `this.tape` while staying inside `level -> gate -> volume -> safe`).
   - `score.sound('phone', { stop: true })` damps the bell (`tau = 0.006 s`, zero click, cancelling stroke 2) while letting the studio room settle naturally; `pause()` / `pause({ now: true })` and tab-hide damp both bell and phone room bus (`muteRoom = true`) for complete silence on pause and zero ghost tail on resume.

### Round 2 (fixes after Job 1's chip review and full-chapter audit)

3. **Full band weight on `herring-certain` (`Restore`) without touching the empty 13th pulse.**
   - `repo/score/score.js` (`BASE.full`, `CUE_TABLE['herring-certain']`, `UNDER_BAND`, `writtenChairs`, `compose`): Added `full: true` to `herring-certain` only (explicitly `full: false` on `herring-remade` and `learn-herring`). On pulses `0..11` (`len > 1`, so **pulse 12 — the 13th — receives 0 notes**), `herring-certain` now adds native `band-marimba` pulse accompaniment and `band-viola` sustained inner harmony (`5.7` pulses on counts 1 and 3, releasing cleanly before pulse 12), bringing `herring-restored` (`-20.7 dB` RMS live) to the same band fullness as `herring-remade` (`-20.8 dB`) and Chapter 1's `laying-out-certain`, while keeping every 13th pulse an unmistakable open breath (`-31.2` to `-38.0 dB` room tail). Proof clip: [01-herring-restored-109.mp3](sound/01-herring-restored-109.mp3).
4. **Softened `short-count` in Chapter 1 (exact clock and notes preserved).**
   - `repo/score/score.js` (`STRUCK`, `CUE_TABLE['short-count']`, `SEVEN_CUES['short-count']`, `BAND_CUES['short-count']`, `Engine.applyTone`): Chapter 1's closing `short-count` cue keeps its **exact 0.4 s pulse clock (`rate: 1`)** and **exact written `SHORT` note pattern (MIDI 69 `A4`, `0.0000 ms` timing difference, 39 of 39 notes in 18 s)**. What changed is solely how that single note sounds:
     - Removed `'solo'` from `STRUCK` (`['piano', 'marimba']`), removing the hard `1.5 ms` percussive attack click on `'solo'`.
     - Replaced the harsh Renaissance church-organ reed (`'solo'`, whose 3rd harmonic at `1320 Hz` stood at `-12.2 dB` relative to `440 Hz`) in `'band'` with native `'band-organ'` (`BAND_CUES['short-count'].play = { [SOLO]: 'band-organ' }`).
     - Added a warm `560 Hz` low-pass on `strips[SOLO].tone` whenever `c.short` is active (`Engine.applyTone`), lowered level (`BAND_CUES` `level: 0.4`, `SEVEN_CUES` `level: 0.64`), opened `room: 1.05` (placing it softly back in the empty theatre), and set `people: 0` (eliminating intrusive pre-start `switch`/`gasp` clicks).
   - Result: `1–4 kHz / 440 Hz` harmonic glare drops by **13.6 dB** offline (`-11.6` → `-25.2 dB`) and **13.1 dB** live (`-11.1` → `-24.2 dB`), `1320 Hz / 440 Hz` drops **14.1 dB** (`-12.2` → `-26.3 dB`), and overall loudness eases `-3.6 dB` (`-27.3` → `-30.9 dB` RMS offline; `-27.3` → `-31.7 dB` live). Proof clip: [03-short-count-before-after.mp3](sound/03-short-count-before-after.mp3).
5. **Fixed cue-cutoff phantom noise burst, live-cue `'switch'` clicks, and cassette filter stuck on footsteps.**
   - `repo/score/score.js` (`Rig.play`, `Rig.playRecording`, `Rig.playBand`, `Engine.startCue`, `Engine.endLayer`): Stored `start: n.t` on every note handle and made `stop(at)` immediately zero-gain and cancel any note not yet started (`k < n.t`, or glide `tau = 0.006 s` if already sounding). `Engine.startCue` now stores `layer.pre = pre` and restricts pre-start `'switch'` clicks to cassette cues (`cue.tape > 0.5`). `Engine.endLayer` immediately stops `layer.pre` and any future note (`n.start >= at - 0.005`), eliminating the phantom breath/noise burst when a queued `bar: true` cue is cut off (`-63.4 dB pk 0.0182` → `-110.5 dB pk 0.00003` offline; `-240.0 dB` silence after `tide-steps` live). Proof clip: [04-c1-cutoff-burst-before-after.mp3](sound/04-c1-cutoff-burst-before-after.mp3).
   - `repo/score/score.js` (`Engine.applyTone`): Changed `this.rig.setTape(x, ...)` to `this.rig.setTape(this.current ? x : 0, !!this.current, t, this.current ? tau : .6)` so the cassette band-limit, saturation, and wow glide cleanly back to transparent (`0`) whenever music stops. Footsteps after `pulse-lost` and `tape-laying-out` are no longer muffled inside cassette EQ (`tull-shop` post-tape `hi/lo` restored to `-18.8 dB`, verified by ear in `out/c1-walktest-whole-audio.webm`).
6. **Added outdoor square rain cue and tram sounds (`rain-square`, `'tram-door'`, `'tram-leave'`), and wired optional shop-tape voice slots (`call-five`, `call-six`).**
   - `repo/score/score.js`: Added `rain: 0` to `BASE`, cue `'rain-square'` (`only: [], voices: 0, rain: 1, tape: 0, people: 0`) with decorrelated stereo cold-rain-on-cobbles + soft distant harbour air (`-43.5 dB` RMS), and synthesised `'tram-door'` (pneumatic hiss + iron/wood door thud, `-28.9 dB`) and `'tram-leave'` (resonant traction rail hum + rolling fade, `-24.5 dB`) routed via `tramDest()` bypassing `this.tape`. Added preview buttons to `repo/score/demo.html`. Proof clip: [05-c2-rain-and-tram-preview.mp3](sound/05-c2-rain-and-tram-preview.mp3).
   - `repo/score/score.js` (`writtenChairs`): Wired the existing `optional: true` `'call-five'` (pulse 0) and `'call-six'` (pulse 10) triggers into `writtenChairs` (previously only in legacy `writtenAt`, never reached by `'band'` or `'piano'`). No synthetic voice was invented; these slots stay completely silent until real spoken takes of Ruth's counts are recorded and added to `repo/score/samples/chapter1.js`.
7. **Mended `repo/play/check/walk-test.mjs` for `AUDIO=1` on the plain address.**
   - `repo/play/check/walk-test.mjs`: Moved `window.__ctxs` and the `AUDIO=1` `AudioNode.prototype.connect` tap from post-`#open` `Runtime.evaluate` calls to `Page.addScriptToEvaluateOnNewDocument` right before `Page.navigate`, with a null guard on `window.__mon` in `saveAudio`. On the plain URL `''`, the opening card Space press now unlocks `AudioContext` *after* the tap is installed, capturing the entire chapter from millisecond 0 including `training-room`. Proof clip: [06-c1-walktest-training-room.mp3](sound/06-c1-walktest-training-room.mp3).

---

## 2. Cross-check against Job 1's review (`review/both-chapters-gemini.md`)

Every sound point raised by Job 1 was checked directly against our own recordings (and newly listened to where we had not specifically listened for it in Round 1):

| # | Job 1 observation | Cross-check in our recordings | Status after Round 2 |
|---|---|---|---|
| 1 | **C2 telephone as dry taps** | **Heard the same.** `out/c2-whole.webm` `1:13–1:19` (studio) and `2:18–2:22` (bench); `out/c2-whole-r2.webm` `1:12–1:18` (`08-c2-lingering-cue-and-crowd-feet.mp3` `0:03–0:09`): 98 rapid `fingertip` taps 55 ms apart. | **Built `'phone'` in `score.js`** (`02-telephone-ring-answer-pause.mp3`). Exact lines for untouchable `chapter2.js:61,98,126` in `out/notes.md`. |
| 2 | **C2 Herring to music dragging at 1.2 s/count** | **Heard the same before our edit** (`out/base-herring_c1.mp3`, `out/base-herring_co.mp3`). | **Mended** (`rate: 1.101`, `RATE = 1.101`). Every danced Herring round now runs at `1.0899 s/c` with `< 1.7 ms` drift (`Section 3.1`). |
| 3 | **C2 `learn-herring` playing on for 1 min 48 s through store, telephone, and square** | **Heard the same.** `out/c2-whole.webm` `0:24.6–2:06.0` (bleeding 1 min 11 s unbroken after `herring-far-side` through `vold-store`, argument/phone, and `tram-terminus` crowd, dropping the clarinet tune at `1:11–1:49`); `08-c2-lingering-cue-and-crowd-feet.mp3`. | **Needs untouchable `chapter2.ink`.** Exact `# music: off` edit at `chapter2.ink:85` in `out/notes.md`. (`herring` at line 236 restarts `learn-herring` via `PHRASES.herring`.) |
| 4 | **C2 no rain or street in square; tram doors and leaving too small** | **Had not specifically listened for rain/tram in Round 1; listened now** (`out/c2-whole.webm` `1:40–2:25` and `08-c2-lingering-cue-and-crowd-feet.mp3` `0:35–0:41`). Confirmed 100%: `tram-terminus` has no rain/street bed, `knuckle` (`1:47.5`) and `rail` (`1:47.8`) are tiny and buried under crowd feet/lingering cue, and the bench in rain (`2:06–2:24`) is dead digital silence (`-180 dB`). | **Built `'rain-square'`, `'tram-door'`, `'tram-leave'` in `score.js`** (`05-c2-rain-and-tram-preview.mp3`). Exact lines for untouchable `chapter2.ink:196,242,338` and `flock.js:67-68` in `out/notes.md`. |
| 5 | **C2 `herring-certain` (`Restore`) much thinner than `herring-remade`** | **Had not compared their harmonic fullness head-to-head in Round 1; compared now** (`out/c2-whole.webm` `3:43–4:09` vs `out/c2-remake.webm` `0:14–0:41`). Confirmed: `herring-certain` had `voices: 2` (identical to `learn-herring`), whereas `herring-remade` added harmonised `underOf` dual clarinet. | **Mended in `score.js`** (`full: true` adds `band-marimba` + `band-viola` on pulses 0–11, 0 notes on pulse 12). Verified live (`01-herring-restored-109.mp3`, `-20.7 dB` RMS). |
| 6 | **C1 no woman's voice on shop tape although text says she calls the counts** | **Had not listened for spoken counts in Round 1; listened now** (`out/c1-whole.webm` `1:58–2:18` and `out/c1-walktest-whole-audio.webm` `1:52–2:17`). Confirmed 100%: upright piano and cassette hiss only, zero spoken voice. Code check: `call-five` and `call-six` (`optional: true`) have no recordings in `samples/chapter1.js`, AND their triggers were missing from `writtenChairs` (used by `'band'`/`'piano'`; only in legacy `writtenAt:184`). | **Wired hooks in `writtenChairs`; did NOT invent a synthetic voice.** Real recorded takes of Ruth saying "five" and "and six" belong in `repo/score/samples/chapter1.js` under slots `'call-five'` and `'call-six'` (see `score/README.md:287`). |
| 7 | **C1 burst of noise at ~03:25 where steps' cue is cut off** | **Heard the exact same bug.** `out/c1-whole.webm` `4:19.5` (`259.5 s`, ~3:05 after `patten-row`): an uncancelled pre-start `'gasp'` from a withdrawn `bar: true` `laying-out-certain` fired into total silence 4.7 s after `cue('off')`. | **Mended in `score.js`** (`endLayer` cancels `layer.pre` and future notes). Verified offline (`-63.4` → `-110.5 dB`, `04-c1-cutoff-burst-before-after.mp3`) and live in `out/c1-walktest-whole-audio.webm` (`284–296 s` = `-240.0 dB` silence). |
| 8 | **C1 `short-count` one bright hard note struck 96 times in 44 s** | **Heard the same.** `out/c1-whole.webm` `6:19–7:05` and `out/c1-stage-before-audio.webm` `1:59–2:29` (`RMS -27.3 dB`, `A4 440.1 Hz` with harsh `-11.7 dB` 3rd harmonic at `1319 Hz` and `1.5 ms` `STRUCK` click attack on dry Renaissance reed `'solo'`). | **Mended in `score.js`** (warm `band-organ` + `560 Hz` LP + `level: 0.4` + `room: 1.05` + `people: 0`; exact 0.4 s clock and A4 notes untouched). Verified offline & live (`03-short-count-before-after.mp3`). |

---

## 3. Measurements

### 3.1 Chapter two: body vs sound speed and drift per round with music (final Round 2 build)

Measured from `out/c2-whole-r2.webm` + `out/c2-whole-r2.json` (Restore path, 267.6 s, built after all Round 2 edits) and `out/c2-remake.webm` + `out/c2-remake.json` (`?from=herring-decision`, Remake path, 55.0 s). Target Herring count: `OWN = 1.08974 s`, `SUNG = 1.2 / 1.101 = 1.08992 s`.

| Round / Dance | Cue | Span (counts) | Sound clock (s/count) | Body (s/count) | First-to-last drift (body − sound) |
|---|---|---:|---:|---:|---:|
| `herring-warped` | `shoal` | `0.51..12.94` (`12.44`) | `1.08992` | `1.08995` | **`+0.38 ms`** |
| `herring-across` | `learn-herring` | `1.02..7.53` (`6.51`) | `1.08993` | `1.08990` | **`-0.21 ms`** |
| `herring-far-side` | `learn-herring` | `1.00..5.53` (`4.53`) | `1.08991` | `1.09014` | **`+1.04 ms`** |
| `herring-alone` | `learn-herring` | `0.51..4.58` (`4.07`) | `1.08993` | `1.08969` | **`-0.96 ms`** |
| `herring` | `learn-herring` | `1.02..14.58` (`13.56`) | `1.08992` | `1.09004` | **`+1.62 ms`** |
| `herring-middle` | `learn-herring` | `4.02..16.97` (`12.95`) | `1.08992` | `1.08993` | **`+0.16 ms`** |
| `count-lost`¹ | `count-lost` | `0.51..7.97` (`7.46`) | `1.08992` | `1.13594`¹ | intentional slow-down |
| `herring-restored` | `herring-certain` | `0.52..24.38` (`23.86`) | `1.08992` | `1.08991` | **`-0.18 ms`** |
| `herring-remade`² | `herring-remade` | `0.50..16.98` (`16.48`) | `1.08992` | `1.60613`² | intentional 3:2 slow |
| `herring-elbow`, `herring-last` | none | — | — | `1.08996` / `1.08998` | — |

- ¹ `count-lost` intentionally slows the dancers' body count in `watched.js` while the score's pulse grid stays at `1.08992 s/count` (`0.363306 s`/pulse).
- ² `herring-remade` intentionally dances at `pace = OWN * 1.5` (`1.6346 s/c`, dipping briefly across kick frames in `watched.js:43`) over `1.090 s/count` music.
- **Enriched `herring-certain` balance and empty 13th pulse (`out/r2a-herring_certain.wav` / `.json`, `out/c2-whole-r2.webm`):**
  - Offline RMS: `learn-herring` `-22.0 dB` (`pk 0.297`), `herring-certain` `-21.7 dB` (`pk 0.310`), `herring-remade` `-20.8 dB` (`pk 0.326`). Live `herring-restored`: `-20.7 dB` (`pk 0.334`).
  - Notes scheduled on 13th pulse (`pulse % 13 === 12`): **`0` of 167**. Cycle-by-cycle mid-bar vs 13th pulse (`+80..343 ms`) RMS: Cycle 1 `-19.5` vs `-31.2 dB`; Cycle 2 `-20.1` vs `-32.6 dB`; Cycle 3 `-20.7` vs `-38.0 dB`; Cycle 4 `-20.5` vs `-31.5 dB` (clean open breath on every 13th).
- **`Esc` pause and `V` mute in Chapter 2 (Round 1 tests):** 2.5 s `Esc` pause mid-`herring-restored` (`out/c2-pause-test.webm`) ended with `+0.15 ms` drift, `max |dx| = 0.040`; `V` mute (`out/c2-v-test.webm`) dropped `-21.8` → `-180.0 dB` (`pk 0.0000`) and returned at `-22.5 dB`, `max |dx| = 0.036`.

### 3.2 Chapter one (`?from=stage`, `AUDIO=1`): before any edit vs final Round 2 build

Method: Compared pre-edit baseline `out/c1-stage-before.json` + `-audio.webm` (port 9951) against final Round 2 `out/c1-stage-after-r2.json` + `-audio.webm` (port 9956) via (a) `monitor.finale` body & music count slopes, (b) 2D STFT log-magnitude cross-correlation (`62–3000 Hz`, **1 ms hop**) across five 4 s blocks spanning the 20 s `laying-out-certain` end dance, and (c) live & offline spectral/note comparison of `short-count`.

| Metric | Before (pre-edit) | After (Round 2 final) | Difference / Drift |
|---|---:|---:|---:|
| End dance body count (`monitor.finale`, `n = 212`) | `0.80010 s/c` | `0.80004 s/c` | `-0.06 ms/c` |
| End dance music count (`monitor.finale`, `n = 212`) | `0.80004 s/c` | `0.80005 s/c` | `+0.01 ms/c` |
| `max \|music − dance\|` while dancing | `0.020 c` | `0.020 c` | `0.000 c` |
| `laying-out-certain` 1 ms STFT lags (`0.5–20.5 s`, 5 blocks) | — | `[+64, +64, +65, +64, +64] ms` (`r = 0.962–0.979`) | **`1 ms` total spread (`0 ms` drift)**¹ |
| Offline `short-count` note grid (18 s, `visit: 1`) | `39` notes, MIDI `69` | `39` notes, MIDI `69` | **`0.0000 ms` max `t0` diff** |
| Offline `short-count` timbre (`2–16 s`) | `-27.3 dB` RMS, `1320/440 = -12.2 dB`, `1–4k/440 = -11.6 dB` | `-30.9 dB` RMS, `1320/440 = -26.3 dB`, `1–4k/440 = -25.2 dB` | **`-14.1 dB` 3rd harmonic, `-13.6 dB` 1–4 kHz** |
| Live `short-count` (`c1-stage` tail, 30 s) | `-27.3 dB` RMS (`pk 0.141`), `1320/440 = -11.7 dB`, `1–4k/440 = -11.1 dB` | `-31.7 dB` RMS (`pk 0.089`), `1320/440 = -25.7 dB`, `1–4k/440 = -24.2 dB` | **`-14.0 dB` 3rd harmonic, `-13.1 dB` 1–4 kHz** |

- ¹ Constant `+64 ms` offset reflects only the 100 ms sampling quantization of the first `monitor.finale` row (`c > 0.1`); relative drift across the entire 20 s dance is `0–1 ms` (the 1 ms STFT hop resolution).

### 3.3 Whole Chapter one via mended `walk-test.mjs` (`AUDIO=1 ''`)

Command: `node run.mjs walktest AUDIO=1 '' out/c1-walktest-whole.json 600 9955` (`475 s`, `why: "the end"`, `errors: 0`, `noChange: []`, `max |music − dance| = 0.020 c`).

| Segment in `out/c1-walktest-whole-audio.webm` (`471.96 s`, `10.1 MB`, `startedMsAfterMonitor: -918 ms`) | Measured | Heard by ear |
|---|---|---|
| `0:00–0:30` (`training-room` on plain URL) | `0–5 s` `-56.3 dB`, `15–30 s` `-56.4` → `-43.9 dB` (`pk 0.073`) | Clear, tactile lino footsteps walking around `training-room` and out `training-door` ([06-c1-walktest-training-room.mp3](sound/06-c1-walktest-training-room.mp3)) |
| `0:30–0:50` (`tram-nine`, `pulse-lost`) | `-26.3` to `-22.8 dB` (`pk 0.326`) | Seamless transition from training room into tram motion and distant clarinet/organ |
| `2:10–2:55` (`tull-shop` tape → post-tape footsteps) | Post-tape footsteps `hi(>3.5k)/lo = -18.8 dB`, RMS `-45.2 dB` | Cassette hiss/saturation lifts cleanly when tape ends; wooden floorboards sound crisp and natural (not stuck in cassette EQ); zero spoken voice on tape |
| `4:28–5:10` (`tide-steps` cue fadeout → lobby) | `278–280 s` `-32.0 dB` → `284–296 s` **`-165.7` to `-240.0 dB` (`pk 0.0000`)** | Smooth fadeout to dead silence — **zero phantom breath/noise burst**; clean footsteps into lobby |
| `7:05–7:50` (`weighhouse-stage` closing `short-count`) | Soft wooden `A4` pulse, `0.4 s` clock | Warm, unhurried wooden pipe breathing gently in the back of the theatre; zero ear fatigue |

### 3.4 Telephone (`out/phone-live.webm`, re-run on final Round 2 build)

Proof clip: [02-telephone-ring-answer-pause.mp3](sound/02-telephone-ring-answer-pause.mp3) (`14.10 s` decoded AudioContext timeline, `16.88 s` wall timeline across two pauses).

| Test case | `ctx` time in clip | Measured | Heard by ear |
|---|---|---|---|
| Ring 1 & Ring 2 undisturbed | `0:00.9`, `0:03.3` | Active RMS `-26.9 dB` (`pk 0.178`), two strokes + metallic decay | Crisp twin-gong brass bell, two close strokes and pause, rattling clapper from across a wooden room |
| Answered mid-stroke 1 (`{ stop: true }`) | `0:05.9` → `0:06.2` | Drops `-25.4` → `-46.8 dB` (`+60..600 ms`, `pk 0.037`) | Cuts cleanly on pickup with zero click; stroke 2 cancelled; faint room tail settles naturally |
| Paused mid-stroke 1 (`pause({ now: true })`) & resumed | `0:07.6` → `0:07.9` | Before pause `-25.6 dB`; after resume (`+60..700 ms`) **`-144.8 dB`, `pk 0.00000`** | Stops dead on pause with zero click; total silence on resume — zero ghost reverb |
| Ringing over `learn-herring`, paused & resumed | `0:10.9` → `0:11.7` | Clean return to music only on resume | Bell sits across the studio from the band; pause cuts both cleanly; resume restores only music |

### 3.5 Offline Round 2 renders (`rain-square`, `tram-door`, `tram-leave`, `cutoff_burst`)

| Render (`out/r2a-*.wav`) | Measured | Heard by ear |
|---|---|---|
| `cutoff_burst` tail (`7.5–11.5 s` after `silence()`) | BEFORE `-63.4 dB` (`pk 0.01819`) → AFTER **`-110.5 dB` (`pk 0.00003`)** | Phantom breath burst completely eliminated ([04-c1-cutoff-burst-before-after.mp3](sound/04-c1-cutoff-burst-before-after.mp3)) |
| `rain_and_tram` — `rain-square` bed (`0.5–2.3 s`) | `-43.5 dB` RMS (`pk 0.040`) | Whisper-quiet stereo cold drizzle on cobbles and distant harbour air ([05-c2-rain-and-tram-preview.mp3](sound/05-c2-rain-and-tram-preview.mp3)) |
| `rain_and_tram` — `tram-door` (`2.5–3.3 s`) | `-28.9 dB` RMS (`pk 0.283`) | Pneumatic hiss followed by solid iron/wood door thud |
| `rain_and_tram` — `tram-leave` (`3.4–6.8 s`) | `-24.5 dB` RMS (`pk 0.340`) | Resonant rail-hum and traction roll pulling away and fading |
| `rain_and_tram` — `phone` over rain (`7.4–9.0 s`) | `-28.1 dB` RMS (`pk 0.241`) | Twin-gong bell cutting clearly across the wet square |

---

## 4. What is wrong by ear in both chapters (worst first)

### Still open (untouchable files or recordings not yet made)

#### 1. Chapter 2 `count-lost` drops completely out of the band into a buzzy synthesised voice and church organ
- **Recording & time:** `out/c2-whole-r2.webm` `3:16–3:26` (`196–206 s`); proof clip [07-c2-count-lost-off-band.mp3](sound/07-c2-count-lost-off-band.mp3) (`0:04–0:15`).
- **Source:** `heard` and `measured`. **Confidence:** high.
- **What happens:** Every other Chapter 2 Herring cue (`shoal`, `learn-herring`, `herring-certain`, `herring-remade`) now belongs unambiguously to **the same band as Chapter 1** (`band-clarinet`, `band-organ`, `band-bassclar`, `band-marimba`, `band-viola` in the same room). The moment `count-lost` crossfades in at `3:16`, the band disappears: loudness drops ~6–8 dB (`-30.7 dB`) and a harsh synthetic formant `voice` oscillator (`W.throat`) plus CC0 church organ and viola take over.
- **Cause:** `count-lost` sets `freeze: 0` (`score.js:546`), and `writtenSeven()` (`score.js:308`) skips `toBand()` whenever `o.freeze != null`.
- **Fix:** Allow `toBand()` on `count-lost` (either removing `freeze: 0` or mapping frozen chords through band takes using `band-voice` from `band-company.js`) and lift `count-lost`'s `level` ~+4–5 dB to sit near `-25 dB`.

#### 2. Chapter 2 `learn-herring` never turns off after `herring-far-side` — drags tunelessly through store, phone call, and outdoor square
- **Recording & time:** `out/c2-whole-r2.webm` `0:39–1:49` (`39–109 s`, worst at `1:10–1:49`); proof clip [08-c2-lingering-cue-and-crowd-feet.mp3](sound/08-c2-lingering-cue-and-crowd-feet.mp3) (`0:00–0:38`).
- **Source:** `heard` and `measured`. **Confidence:** high.
- **What happens:** Because nothing puts `# music: off` after `herring-far-side` finishes, `learn-herring` plays continuously through `vold-store`, `herring-alone` behind glass, the argument and telephone call back in `vold-studio`, and down into the outdoor `tram-terminus` crowd. After 8 bars (`k % 16 < 8`), the clarinet drops out for 38 s (`1:10–1:49`), leaving a muddy organ-and-bass loop underneath the argument, telephone, and tram crowd until `herring` abruptly cuts and restarts it at `1:50`.
- **Fix:** Add `# music: off` at `repo/story/chapter2.ink:85` (exact line in `out/notes.md`). `herring` at line 236 still restarts `learn-herring` via `PHRASES.herring`.

#### 3. Chapter 2 `tram-terminus` crowd footsteps pile up to 53 steps/second into a crackling hailstorm
- **Recording & time:** `out/c2-whole-r2.webm` `1:24–1:44` (`84–104 s`); proof clip [08-c2-lingering-cue-and-crowd-feet.mp3](sound/08-c2-lingering-cue-and-crowd-feet.mp3) (`0:14–0:34`).
- **Source:** `heard` and `measured` (726 stone footsteps in ~22 s, peaking at 53/s in `out/c2-whole.json`). **Confidence:** high.
- **What happens:** Every crowd member within 3 m fires `w.sound.foot('stone', ...)` independently with no global throttle, turning shoes on stone into static-like gravel hail.
- **Fix:** Add a global ~80 ms cooldown (or 3–4 voice cap) on crowd `foot` calls in `repo/play/src/flock.js:43,64` (exact optional edit in `out/notes.md`).

#### 4. Chapter 2 telephone still calls `'fingertip'` taps, and the square has no rain and tiny `knuckle`/`rail` tram cues until the cloud session's files are updated
- **Recording & time:** `out/c2-whole-r2.webm` `1:13–1:19` (studio phone taps), `1:47–1:48` (buried `knuckle`/`rail` tram), `2:06–2:24` (dead silence on rainy bench); proof clip [08-c2-lingering-cue-and-crowd-feet.mp3](sound/08-c2-lingering-cue-and-crowd-feet.mp3) (`0:03–0:09`, `0:36–0:39`).
- **Source:** `heard` and `measured`. **Confidence:** high.
- **What happens:** The new `'phone'`, `'rain-square'`, `'tram-door'`, and `'tram-leave'` cues are built and verified in `score.js` (`02-telephone-ring-answer-pause.mp3`, `05-c2-rain-and-tram-preview.mp3`), but `chapter2.js`, `chapter2.ink`, and `flock.js` are locked for the cloud session.
- **Fix:** Apply the exact one-line edits listed in `out/notes.md` for `chapter2.js:61,98,126`, `chapter2.ink:196,242,338`, and `flock.js:67-68`.

#### 5. Chapter 1 shop tape (`tape-laying-out`) has no woman's voice calling the counts
- **Recording & time:** `out/c1-walktest-whole-audio.webm` `1:52–2:17` (`112–137 s`).
- **Source:** `heard` and inspected in code. **Confidence:** high.
- **What happens:** The story says Ruth calls the counts on the cassette, but only upright piano and cassette hiss are heard. No recordings exist yet for `'call-five'` or `'call-six'`.
- **Fix:** We wired the `optional: true` triggers into `writtenChairs` (pulses 0 and 10 of `tape-laying-out`) without inventing a synthetic voice. Record 2–3 spoken takes each ("five", "and six", dry mono WAV, bored and exact, per `repo/score/README.md:287`) and pack them into `repo/score/samples/chapter1.js` under `'call-five'` and `'call-six'`.

#### 6. Chapter 1 identical-frame double `patten` knocks on `tide-steps` remembered dance
- **Recording & time:** `out/c1-whole.webm` `4:10.1`, `4:10.5`, `4:10.9` (`250.07`, `250.47`, `250.86 s`).
- **Source:** `measured` (pairs `0.1–0.2 ms` apart) and `heard`. **Confidence:** high.
- **What happens:** Pairs of remembered dancers hit `HANDS_DOWN` on the same animation frame (`world.js:141`), causing constructive +6 dB flange/spikes.
- **Fix:** Add `10–25 ms` per-dancer jitter or a `30 ms` deduplication guard on `patten` calls.

#### 7. Minor join, silence, mute, pause, and footstep-latency observations
- **Silent-room contrast (`patten-row`, `vold-studio` walk-in, `weighhouse-stage`):** `heard` and `measured`. Rooms with `# music: off` drop to `-180 dB` digital silence between dry synthetic footsteps. Real recorded step takes (per `score/README.md`) or subtle room air would soften scene joins.
- **`V` (sound off/on) and `Esc` (pause/resume):** `heard` and `measured` in both chapters — clean, silent (`-180 dB` on `V` off), click-free (`max |dx| <= 0.040`).
- **Music vs footsteps:** Chapter 1 counted bouts (`ahead()` / `heardAt`) land on the beat; visual-frame footsteps (`clip.js` and Chapter 1's end dance) remain ~1 output latency behind the visual pose (as noted in `score/HANDOFF.md`), which sits comfortably inside the `1.09 s` groove in `herring-restored` (`01-herring-restored-109.mp3`).

### Mended in Round 2 (verified by ear and measurement)

- **`herring-certain` thinness vs `herring-remade`:** Fixed (`full: true` marimba + viola on pulses 0–11; 13th pulse 100% empty; [01-herring-restored-109.mp3](sound/01-herring-restored-109.mp3)).
- **Chapter 1 `short-count` piercing reed note:** Fixed (`band-organ` + `560 Hz` LP + `level: 0.4` + `room: 1.05` + `people: 0`; exact 0.4 s clock and MIDI 69 notes kept; [03-short-count-before-after.mp3](sound/03-short-count-before-after.mp3)).
- **Chapter 1 cue-cutoff phantom breath/noise burst (`tide-steps`):** Fixed (`endLayer` cancels `layer.pre` and future notes; [04-c1-cutoff-burst-before-after.mp3](sound/04-c1-cutoff-burst-before-after.mp3), `-240 dB` live).
- **Chapter 1 footsteps trapped in cassette EQ after `pulse-lost` / `tape-laying-out`:** Fixed (`applyTone` glides `setTape` to `0` when `!this.current`).
- **Loud pre-start `'switch'` double-click on live cues:** Fixed (`'switch'` restricted to `cue.tape > 0.5`; `short-count` `people: 0`).
- **`walk-test.mjs` `AUDIO=1` missing audio on plain URL `''`:** Fixed (`Page.addScriptToEvaluateOnNewDocument` before `Page.navigate`; [06-c1-walktest-training-room.mp3](sound/06-c1-walktest-training-room.mp3)).
