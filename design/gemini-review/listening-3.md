# Third Listening & Measurement Report: Chapter One Audio

**Subject:** `game/whole-chapter.mp3` (`426.36 s`, 48 kHz stereo, 192 kbps MP3), measured against `game/count-log.json`, `game/run-log.txt`, `reference/*.mp3` (44.1 kHz, 192 kbps, including the new `stage-0-placing-into-the-dance-BAND.mp3`), `code/` (`score.js`, `sound.js`, `bout.js`, `world.js`, `company.js`), and laid side-by-side with `second-listening.md`.

Every finding is tagged **heard** (direct listening to `whole-chapter.mp3`, zoomed clips, residuals, and all four `reference/` renders), **measured** (Python/NumPy/SciPy 0.25 ms STFT alignment, matched-filter and zero-phase `sosfiltfilt` onset detectors calibrated to `< 0.5 ms` on isolated hits from the same recording, Wiener FIR cancellation, Welch spectra, `ffmpeg` EBU R128), or **inferred** (from `code/` and logs). All timestamps are seconds into `game/whole-chapter.mp3`.

---

## A. Footsteps against the beat in the shop's count and in the steps' count

**Beat-grid calibration (measured):** Exact audio beat 0 was calibrated identically to the second report (0.25 ms STFT alignment against `reference/` plus raw 10% waveform onset of beat 0, and cross-checked in the shop by the cassette `switch` at `106.475 s + 0.440 s = 106.915 s` and direct piano beat 0 at `106.916 s`). Audio beat 0 precedes `count-log.json`'s `music_count` by **`64–72 ms`** across all three dances (Shop `106.915 s` vs log `106.987 s` = `-72 ms`; Steps `214.002 s` vs log `214.066 s` = `-64 ms`; Finale `379.835 s` vs log `379.907 s` = `-71 ms`), with zero tempo drift (`0.8000 s/count`). Footstep onsets were measured with matched-filter (`85–145 Hz`, calibrated to `-0.08 ± 0.37 ms` on isolated shop board steps at `144.5–150.8 s`) and zero-phase UHF (`3.5–7.5 kHz`, calibrated to `±0.5 ms` on isolated outdoor stone steps at `183.9–186.2 s`) detectors.

### 1. Shop (`laying-out-tape`, audio beat 0 = `106.915 s`, 21/21 steps + 3/3 pattens)

| Round | Step 1 | Step 2 | Step 3 | Step 4 | Step 5 | Step 6 | Step 7 | Round mean ± SD | Patten settle (vs beat 7 of walk) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **R1** (`ct 12–18`, `116.52–121.32 s`) | `-2` | `+5` | `-1` | `+3` | `+4` | `0` | `+3` | **`+1.8 ± 2.7 ms`** | **`+168 ms`** (`121.483 s`, vs `ct 18`) |
| **R2** (`ct 23–29`, `125.32–130.12 s`) | `-2` | `+3` | `-2` | `-1` | `+1` | `+1` | `+1` | **`+0.2 ± 1.9 ms`** | **`+176 ms`** (`130.291 s`, vs `ct 29`) |
| **R3** (`ct 34–40`, `134.12–138.92 s`) | `+1` | `-1` | `+9` | `-5` | `+4` | `+3` | `-1` | **`+1.3 ± 4.0 ms`** | **`+165 ms`** (`139.081 s`, vs `ct 40`) |
| *Second report (R1–R3)* | *`+82 / +69 / +77`* | *`+69 / +86 / +70`* | *`+79 / +67 / +80`* | *`+71 / +81 / +67`* | *`+82 / +71 / +86`* | *`+67 / +78 / +69`* | *`+77 / +70 / +78`* | *`+75.2 ± 6.3 ms`* | *`+161.5 ms` (`+155..+167`)* |

- **All 21 shop footsteps (measured, heard):** mean **`+1.1 ms`**, SD **`3.0 ms`**, range **`-5 to +9 ms`** (down from `+75.2 ± 6.3 ms`, range `+67 to +86 ms`). **Right — footsteps now land right on the tape's beat.** The `~11 ms` odd/even left-right stride alternation from the second report is gone; the small remaining `±3 ms` spread matches the cassette's `±2.1 ms` wow modulation (`makeTape()`) plus slight low-end overlap from piano bass notes on `ct 36/37`.

### 2. Steps (`laying-out`, audio heard beat 0 = `214.002 s` / scheduled grid `213.998 s`, 21/21 walk steps + 3/3 pattens)

*(Values below are measured against the band's **heard acoustic beat onset** `214.002 s`, calibrated to `ref_stage1` 10% onset `0.5239 s`, matching the second report's method. Against the exact **scheduled Web Audio grid** `213.998 s` = `l.t0 + 20 ms` tape delay, add `+3.9 ms` to every cell.)*

| Round | Step 1 | Step 2 | Step 3 | Step 4 | Step 5 | Step 6 | Step 7 | Round mean ± SD (vs heard / vs grid) | Patten settle (vs beat 11 of bar) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **R1** (`ct 1–7`, `214.80–219.60 s`) | `-4` | `-5` | `-4` | `-3` | `-5` | `-5` | `-5` | **`-4.3 ± 0.6 ms`** / **`-0.4 ms`** | **`+165 ms`** (`222.967 s`, vs `ct 11`) |
| **R2** (`ct 23–29`, `232.40–237.20 s`) | `-5` | `-4` | `-5` | `-5` | `-4` | `-5` | `-4` | **`-4.5 ± 0.3 ms`** / **`-0.6 ms`** | **`+144 ms`** (`240.546 s`, vs `ct 33`) |
| **R3** (`ct 45–51`, `250.00–254.80 s`) | `-4` | `-5` | `-4` | `-5` | `-5` | `-4` | `-5` | **`-4.6 ± 0.5 ms`** / **`-0.7 ms`** | **`+160 ms`** (`258.162 s`, vs `ct 55`) |
| *Second report (R1–R3)* | *`+75 / +81 / +78`* | *`+64 / +64 / +67`* | *`+75 / +75 / +76`* | *`+65 / +64 / +63`* | *`+73 / +76 / +76`* | *`+66 / +66 / +66`* | *`+77 / +76 / +77`* | *`+71.8 ± 5.8 ms`* | *`+146.4 ms` (`+136..+159`)* |

- **All 21 steps footsteps (measured, heard):** mean **`-4.4 ms` early**, SD **`0.5 ms`**, range **`-5 to -3 ms`** against the band's heard acoustic beat — and **`-0.5 ± 0.5 ms`** (range `-2 to +1 ms`) against the scheduled audio grid, with zero drift across 40 seconds and no footsteps during the 4-count descents (`ct 8–11`, `30–33`, `52–55`). **Right — to the ear they lock dead onto the band's pulse.**
- **Why `-4.4 ms` against the heard band beat (inferred from `code/score.js` lines 772, 915, 1403):** Synthesised `foot` rises immediately at scheduled `t`, whereas recorded band samples retain `4 ms` of pre-attack silence (`from = Math.max(0, raw - .004)`) plus `memory` attack softening (`tau = 0.03 * m`) and `habit()`.
- **Did Change 1 do what was hoped? (heard, measured):** **Yes — completely.** It brought both counted dances from `+63 to +86 ms` late down to within a few milliseconds of zero (`+1.1 ms` shop, `-4.4 ms` steps vs heard beat / `-0.5 ms` vs grid), and as a bonus eliminated the `~11 ms` odd/even stride alternation and cut jitter from `~6 ms` SD to `0.5 ms` SD on the steps.
- **Are the first steps of a round different from the later ones? (measured, inferred):**
  - **No** among the 7 audible steps: on the steps, Step 1 averages **`-4.3 ms`** (`-3.9, -4.8, -4.1 ms`) vs Steps 2–7 **`-4.5 ± 0.5 ms`**; in the shop, Step 1 averages **`-1.3 ms`** (`-2.4, -2.0, +0.6 ms`) vs Steps 2–7 **`+1.5 ± 3.1 ms`** (well inside the cassette's wow/overlap spread).
  - **One important note on *which* count Step 1 lands on (measured, inferred from `world.js` line 83):** In every round of both dances, **no footstep sounds on `B.start` itself** (Shop `ct 11, 22, 33`; Steps `ct 0, 22, 44`). The first audible footstep (`Step 1`) lands one full count later (`B.start + 1`: Shop `ct 12, 23, 34`; Steps `ct 1, 23, 45`), because `this.lastHeard` initializes to `0` and `on > this.lastHeard` first fires at `on = 1`. That also guarantees Step 1 always has `> 0.9` counts (`> 720 ms`) of lead time before it is needed, so `heardAt` is never clamped.
  - **Side note (measured, inferred from `world.js` lines 22, 92):** Faint, uncompensated off-beat board footsteps from **Ambrose** (`level = 0.16`) still appear in Shop R1 (`120.01 s`, `ct 16.37`) and Shop R2 (`124.71 s`, `ct 22.25` as he walks back left after R1; `128.07 s`, `ct 26.44`), then vanish in R3 once `change = 'listen'` sets `B.help = false`.

---

## B. The join in the shop (`110.7 s` to `115.8 s` and through the rounds)

- **Does the tape play on without starting again or dropping out? (heard, measured):** **Right — yes, completely continuous.** From the cassette `switch` at `106.475 s` and beat 0 at `106.915 s`, bar 0 (`D6/9 → G6/9`) plays straight through the space press (`110.73 s`, `mc = 4.69`) and into bar 1 (`115.715 s`) without restarting, stuttering, or dropping out. STFT alignment against `reference/1-shop-tape-ruths-piano-both.mp3` stays locked continuously across the press: pre-press (`106.9–110.2 s`) `offset = 106.397 s` (`r = 0.934`), across-press (`110.2–113.2 s`) `106.407 s` (`r = 0.951`), post-press wait (`112.9–115.7 s`) `106.398 s` (`r = 0.904`), and R1 (`115.7–124.5 s`) `106.393 s` (`r = 0.887`). Zero mid-cue dropouts and zero clicks (`max |dx| = 0.016 = -35.9 dBFS` across `110.0–116.5 s`, which is just the normal `G6/9` chord attack at `110.965 s`).
- **Is anything heard at the press (`110.73 s`)? (heard, measured, inferred):** **No click.** A **very faint, soft breath** (`bout.js` line 40: `sound.make('breath', { level: .4 })`) is barely detectable in the zoomed clip (`110.2–112.2 s`) right before and under the `G6/9` chord attack: in `700–2200 Hz`, `whole` rises `+3.5 dB` above `ref_shop` at `110.80–110.85 s` and `+2.2 dB` at `110.85–110.90 s` (`-50.9` vs `-54.3 dBFS`, right in the decay trough before beat 5 strikes at `110.915 s`). At normal listening it is essentially masked by the tape hiss and the incoming `G6/9` chord `~180 ms` later.
- **Does her first step land on the first count of the tape's bar (`ct 11`, `115.715 s`)? (heard, measured, inferred):** **No — it lands one count later, on `ct 12` (`116.515 s`), the second count of bar 1.**
  - At **`115.715 s` (`ct 11`, first count of bar 1):** `Am9` and the piano tune (`E5`) enter cleanly, and in `count-log.json` `steps` starts climbing off `0` (`steps = 0.05` at `115.83 s`, `mc = 11.05`), **with no footstep sound** (`85–145 Hz` excess over `ref_shop` is `-40.7 dB`, pure piano bass).
  - At **`116.513 s` (`ct 12`, `-2 ms` vs beat 12):** her **first audible footstep** sounds (`-28.3 dB` in `85–145 Hz`), followed by steps 2–7 on counts `13–18` (`117.32–121.32 s`). The same offset repeats in R2 (bar starts `ct 22` `124.515 s`; steps on `ct 23–29`) and R3 (bar starts `ct 33` `133.315 s`; steps on `ct 34–40`).
  - **Cause (inferred from `world.js` line 83):** `boutMove()` triggers a footstep when `on = Math.floor(now - B.start + ahead)` exceeds `this.lastHeard` (initialized to `0`), so `on = 0` (`B.start = 11`) produces no sound and `on = 1` (`B.start + 1 = 12`) is the first footstep.
- **Is the tune under her in the first round now, or only from the second? (heard, measured):** **Right — the tune is under her from Round 1 now.** Because bar 0 (`106.92–115.72 s`) spends the tuneless `D6/9 → G6/9` intro while she waits for the eleven (`480–800 Hz = -37.0 dB`, `E5 = -60.2`, `C5 = -63.2 dB`), **Round 1 (`115.72–124.52 s`, bar 1)** gets `Am9 → Fmaj7` with the full `E5–C5–B4–E5` melody (`480–800 Hz` rises `+5.4 dB` to `-31.6 dB`, `E5 = -43.8 dB`, `C5 = -46.3 dB`); **Round 2 (`124.52–133.32 s`, bar 2)** gets `D6/9 → G6/9` (`F♯5–E5–D5–E5`: `F♯5 = -49.5`, `E5 = -43.4`, `D5 = -44.3 dB`); **Round 3 (`133.32–141.5 s`, bar 3)** gets `Am9 → Fmaj7` (`E5 = -43.9`, `C5 = -45.5 dB`) again, and the fade-out (`141.5–142.8 s`, `ct 43.2–44.8`) now waits until bar 3's eleven finishes cleanly.

---

## C. The entry of the final dance (`370 s` to `382 s`, vs `reference/stage-0-placing-into-the-dance-BAND.mp3`)

- **What is heard while they stand (`373.07–379.84 s`)? (heard, measured):** **Yes — the old placing music (`learn-laying-out`) finishes its eleven cleanly to the end.** Placing began at `318.24 s` (`bar 0`) and played 7 complete elevens (`bars 0–6`):
  - `370.0–371.04 s`: the last 1.3 counts of **Placing Bar 5** (`D6/9 → G6/9`, loud `-20.1 LUFS` / `-23.2 dBFS` RMS, full clarinet melody ending).
  - **`371.04–379.84 s` (Placing Bar 6, `Am9 → Fmaj7`):** At `371.04 s` the placing cue drops **`-8.8 LU`** (`-8.1 dB` RMS) into its quiet, tuneless **bar 6** (`-28.9 LUFS`, `-31.3 dBFS` RMS, `E5` down to `-56.0 dB` — sparse organ + marimba pulses, no clarinet). The dancers stand still from `373.07 s` (count 2.5 of bar 6) through `379.84 s` (end of count 11 of bar 6), hearing **`Am9`** finish its 5 counts (`371.04–375.04 s`) and move cleanly to **`Fmaj7`** for its full 6 counts (`375.04–379.84 s`).
  - **`379.44 s` (`-398 ms` before beat 0):** a very quiet pre-entry `people` sound (`1.5–5 kHz` peak `-49.7 dB`, centroid `1.6 kHz` — soft breath/rustle, barely audible).
  - **`379.835 s`:** `laying-out-certain` enters cleanly on **`Am9`** with full band and clarinet `E5` (`-21.1 LUFS` / `-23.9 dBFS` RMS in Bar 0; `379.84–383.84 s` `Am9`, `383.84–388.64 s` `Fmaj7`).
- **Gap, doubled chord, jump in level, or click at `379.835 s`? (heard, measured):**
  - **Gap:** **Right — none.** Bar 6's `Fmaj7` pulse decays smoothly (`-35.5` to `-36.4 dBFS` over the final `250 ms`) straight into beat 0 at `379.835 s` (`-27.4 dBFS`).
  - **Doubled chord / old music over new:** **Right — none.** The 9-count `Am9` stretch from the second recording is completely gone. Harmony moves cleanly `Am9 (5) → Fmaj7 (6) | Am9 (5) → Fmaj7 (6)`, and `old.fadeUntil` prevents any old bar-7 notes from firing over the new cue.
  - **Click:** **Right — none.** Across `370–382 s`, `max |dx| = 0.0287 (-30.8 dBFS)` at `381.089 s` (normal beat transient well after entry); right across `379.75–379.95 s`, `max |dx| <= 0.0084`.
  - **Jump in level:** **Yes — a pronounced `+7.8 LU` (`+7.4 dB` RMS) musical swell up** from Placing Bar 6 (`-28.9 LUFS` / `-31.3 dBFS`) into Finale Bar 0 (`-21.1 LUFS` / `-23.9 dBFS`), with a `+9.0 dB` step across the 50 ms beat boundary (`-36.4 → -27.4 dBFS`). Musically this reads well as a hush while they stand still followed by a full ensemble entry, rather than an error, though it is much starker than in the reference.
- **Comparison with `reference/stage-0-placing-into-the-dance-BAND.mp3` (heard, measured):**
  - Structurally the join mechanics are identical (`bar: true` waiting for an exact multiple of 11 counts with zero gap, zero overlap, zero click, and exact `Am9` entry).
  - **Two audible differences:**
    1. **Which placing bar precedes the dance:** `stage-0` starts placing at `0.084 s` and transitions after only **3 elevens** (`26.484 s`), so its last placing bar is **Bar 2** (`Am9 → Fmaj7`, **with clarinet still singing**, `-22.8 LUFS` / `-25.6 dBFS`). Entering Finale (`-20.6 LUFS` / `-23.9 dBFS`) is therefore only a **`+2.2 LU` (`+1.7 dB` RMS)** lift in `stage-0`, whereas in `whole-chapter.mp3` placing ran into **tuneless Bar 6** (`-28.9 LUFS`), creating a **`-8.8 LU` drop** at `371.04 s` and a **`+7.8 LU` rise** at `379.84 s`.
    2. **Pre-entry `people` sound:** `stage-0` plays a clearly audible breath/page noise (`-34.0 dB` in `1.5–5 kHz`, centroid `4.3 kHz`) peaking at `26.207 s` (`-277 ms` before beat 0), whereas `whole-chapter.mp3` happened to pick a much quieter `people` cue (`-49.7 dB`, `15.7 dB` softer) at `379.437 s` (`-398 ms` before beat 0).
- **Is `laying-out-certain`'s first count where `game/count-log.json` says count 0 is? (measured):**
  - `count-log.json` (`final_dance`) stays at `dc = -1`, `mus = 0` through `379.87 s`, jumps to `dc = 0.08`, `mus = 0.08` at `379.97 s`, and extrapolates to **log count 0 = `379.907 s`** (`dc - mc = -0.0046` counts = `-3.7 ms` across counts 0–27).
  - Audio beat 0 sounds at **`379.835 s`** (Bar 0 STFT `379.842 s`, scheduled grid `379.832 s`) — **`71 ms` earlier than `count-log.json`'s `379.907 s`**. That `-71 ms` offset is the exact same recording-vs-log clock offset measured in Shop (`-72 ms`) and Steps (`-64 ms`), confirming that the dance's clock locks onto the music's first note as intended.
- **Change 5 check — band room scaling `44100 / out` (heard, measured):** **Right — matches `reference/stage-1-restored-BAND.mp3`.** Steady state (`ref 4.0–22.5 s`, `550–3000 Hz`): `dRMS = -0.01 dB`, `S/M = -13.71` vs `-13.58 dB` (`-0.13 dB`), L/R `r = 0.9225` vs `0.9215`; fullband `dRMS = -0.16 dB`, `S/M = -11.66` vs `-11.71 dB` (`+0.05 dB`), `r = 0.8790` vs `0.8816`. Quiet bar-end reverb pauses (`550–3000 Hz`): Bar 0 end `+0.07 dB` and Bar 1 end `+0.27 dB` relative to steady state. Loudness: `-20.8 LUFS` (`LRA 3.9 LU`, TP `-9.6 dBFS`) vs reference `-20.6 LUFS` (`LRA 3.7 LU`, TP `-9.5 dBFS`, `-0.2 LU`).

---

## D. The patten against the tape, in the shop and on the steps

- **When it sounds against the beat it belongs to (measured, inferred from `bout.js` line 50 & `count-log.json`):** **Still ~144–176 ms late (unchanged)**, because `settle()` triggers `sound.make('patten', { level: .7 })` immediately on space keyup without `on`/`heardAt`, stacking the script's release delay (`letGoAfter = 7.113–7.117` in shop, `4.102–4.121` on steps = `+82 to +97 ms` past the beat) onto the uncompensated `~65–80 ms` audio output latency:
  - **Shop (vs beat 7 of walk: `ct 18, 29, 40`):** R1 **`+168 ms`** (`121.483 s`), R2 **`+176 ms`** (`130.291 s`), R3 **`+165 ms`** (`139.081 s`) — mean **`+170 ms`** (second report: `+161.5 ms`, range `+155 to +167 ms`).
  - **Steps (vs 4th descent beat: `ct 11, 33, 55`):** R1 **`+165 ms`** (`222.967 s`), R2 **`+144 ms`** (`240.546 s`), R3 **`+160 ms`** (`258.162 s`) — mean **`+156 ms`** (second report: `+146.4 ms`, range `+136 to +159 ms`).
  - **Audible side-effect of Change 1 (heard, measured):** In the shop, because Step 7 moved forward from `+75 ms` to `~+1 ms` while the patten stayed at `+170 ms`, the gap between Step 7 and the patten doubled from `~87 ms` to **`~168 ms`** (roughly a fifth of a beat). It sounds like a deliberate "step — set down" rather than a simultaneous landing, which actually reads naturally as putting wooden soles down after stopping.
- **How loud it is beside the music now (heard, measured):** **Right — no longer a spike; the `-6 dB` cut (`MADE.patten = 0.5`) fixed it.**
  - **Shop (`121.48, 130.29, 139.08 s`):** raw peak **`-17.8` to `-18.6 dBFS`**, which is **`0.0` to `-2.6 dB` below** the surrounding piano peaks (`-15.3` to `-18.6 dBFS`), and 20 ms RMS (`-25.6` to `-26.8 dBFS`) sits just `+4.1` to `+5.2 dB` above the local piano RMS (`-29.9` to `-31.9 dBFS`).
  - **Steps (`222.97, 240.55, 258.16 s`):** raw peak **`-23.8, -18.8, -17.2 dBFS`**, **`-0.6` to `-1.0 dB` below** the surrounding band peaks (`-23.2, -18.2, -16.3 dBFS`), and 20 ms RMS only `+2.6` to `+3.6 dB` above local band RMS.
  - **Isolated check (eighth pair at `412.58 s`):** peak dropped to **`-24.5 dBFS`** (down **`-7.2 dB`** from `-17.3 dBFS` in the second report).
  - **Heard:** Clear, dry wooden knock that sits comfortably inside both the cassette piano and the band without poking out.

---

## E. The final dance's own sounds (`379.8 s` to `403.2 s`)

**Yes — both have moved slightly or substantially later compared to the second report:** the **eight patten landings** stayed in the same uncompensated output-latency band (**`~+10 ms` later on average**), while the **opening walk's footsteps moved `~+71 ms` LATER** (now **`+261 to +315 ms` late**, up from `+191 to +246 ms`).

### 1. All 8 patten landings (heard on spectral residual, measured via multi-band excess & residual vs audio beat 0 = `379.835 s`)

| Dancer | Written count (`company.js`) | Audio onset (s) | Offset vs written count (now) | Second report | Shift |
|---|---:|---:|---:|---:|---:|
| **Berit** | `10.88` | `388.619` | **`+79 ms`** (`-17 ms` vs beat 11) | `+68 ms` | `+11 ms` |
| **Ambrose** | `12.60` | `390.005` | **`+90 ms`** (`+170 ms` vs `12.5`) | `+71 ms` | `+19 ms` |
| **Emeric** | `19.00` | `395.127` | **`+92 ms`** | `+97 ms` | `-5 ms` |
| **Sunniva** | `20.50` | `396.319` | **`+84 ms`** | `+77 ms` | `+7 ms` |
| **Hedda** | `22.00` | `397.515` | **`+80 ms`** | `+65 ms` | `+15 ms` |
| **Noor** | `23.50` | `398.709` | **`+74 ms`** | `+82 ms` | `-8 ms` |
| **Piet** | `25.00` | `399.925` | **`+90 ms`** | `+72 ms` | `+18 ms` |
| **Casimir** | `26.50` | `401.120` | **`+85 ms`** | `+62 ms` | `+23 ms` |
| **All 8 mean ± SD** | — | — | **`+84.3 ± 5.9 ms`** (`+74..+92`) | **`+74.2 ± 10.5 ms`** (`+62..+97`) | **`+10.1 ms`** |
| **Final 6 chalk mean ± SD** | — | — | **`+84.2 ± 6.1 ms`** (`+74..+92`) | **`+75.8 ± 11.6 ms`** (`+62..+97`) | **`+8.4 ms`** |

- **Verdict (measured, heard):** Effectively **unmoved** in kind (still `~74–92 ms` uncompensated output latency; the `+10 ms` mean shift with half the spread `5.9` vs `10.5 ms` reflects cleaner lock-in plus run-to-run frame/latency variance). Because of `MADE.patten = 0.5`, the six chalk landings (`level = 0.3`) are now `6 dB` quieter and sit very softly inside the full band (`-38` to `-42 dB` in `3–7.5 kHz`, barely audible without isolating the residual).

### 2. Opening walk footsteps (`379.8–388.0 s`) — MOVED `~+71 ms` LATER (heard on Wiener residual, measured)

- **Main 6-beat stride series (matched-filter on Wiener-cancelled `100–650 Hz`, cross-checked on raw `103–122 Hz` during `Fmaj7` where `ref_stage1` is `-82 dB` silent):**
  - Beat 1 (`380.635 s`): **`380.896 s`** = **`+261 ms`** (`dc_log = 1.23`; was `+209 ms`)
  - Beat 2 (`381.435 s`): **`381.749 s`** = **`+314 ms`** (`dc_log = 2.30`; was `+191 ms`)
  - Beat 3 (`382.235 s`): **`382.497 s`** = **`+261 ms`** (`dc_log = 3.23`; masked before)
  - Beat 4 (`383.035 s`): **`383.350 s`** = **`+315 ms`** (`dc_log = 4.30`; was `+246 ms`)
  - Beat 5 (`383.835 s`): **`384.096 s`** = **`+261 ms`** (`dc_log = 5.23`; was `+199 ms`) — plus second dancer's step at `384.185 s` (`+350 ms`, `dc = 5.35`, raw `110 Hz` `-35.3 dB`)
  - Beat 6 (`384.635 s`): **`384.950 s`** = **`+314 ms`** (`dc_log = 6.30`; was `+241 ms`) — plus second dancer's step at `385.143 s` (`+507 ms`, `dc = 6.54`, raw `110 Hz` `-35.8 dB`)
  - **Mean of beats 1–6:** **`+288 ± 27 ms` late** (range **`+261 to +315 ms`**, exact `0.853 / 0.747 s` L/R alternation averaging `0.8000 s/step`), **`+71 ms` later** than the second report's `+217 ± 22 ms` (`+191 to +246 ms`).
- **Why they moved later (inferred from `company.js` line 146 & `count-log.json`):** In the second recording, `F.lead` pulled `c` up from `-0.76` across beats `0–2`. With Change 3, the dancers stand at rest (`dc = -1`, `v = 0`) until `m.started`, at which point `F.t` jumps straight to `dc = 0.08` (`379.97 s`); accelerating from rest through the proportional controller `clamp((target - x) * 6, -1, 1)` shifts their footfall phase roughly `+0.10` counts (`~+75 ms`) later (`dc = 1.23–2.30` instead of `1.13–1.19`).
- **Secondary / deceleration & later footsteps (measured, heard on residual):** Early start-up/secondary steps around `380.556 s` (`c = 0.90`) and `381.515 s` (`c = 2.10`), deceleration/settling steps at `385.908 s` (`c = 7.59`), `387.276 s` (`c = 9.30`), and `387.533 s` (`c = 9.62`), and Berit's free-walk steps aside (`392.90, 393.26, 393.82 s`, uncoupled from the beat).
- **Ending alignment (heard, measured):** Unchanged from the second report — last dance sound (Casimir's patten) is at **`401.120 s`** (`c = 26.61`, `315 ms` before beat 27 at `401.435 s`), dance ends (`F.end = 1`) at **`401.57 s`**, and the band keeps playing at full level (`-22.8` to `-24.4 dBFS`) through beat 27 (`401.44 s`) and beat 28 (`402.24 s`) until `cue('off')` fades it smoothly out over `402.2–404.0 s` (silent by `404.8 s`, Berit's post-finale walk at `405.11 s`).

---

## F. Anything wrong that was not wrong before, and status of Section 6 faults

### 1. New or changed issues in this recording

1. **Tram (`pulse-lost`, `31.3–49.0 s`) is much louder than before and louder than intended (heard, measured, inferred):** Integrated loudness jumped **`+5.5 LU`**, from `-26.4 LUFS` in the second report to **`-20.9 LUFS`** (`LRA 6.9 LU`, TP `-9.7 dBFS`), peaking at **`-19.1 LUFS`** during `39–47 s`. That puts the early tram scene at the exact same loudness as the climactic final dance (`-20.8 LUFS`), `+2.8 LU` louder than the shop tape (`-23.7 LUFS`), and **`+2.9 LU` hotter** than the `-23.8 LUFS` noted in `code/score-HANDOFF.md` (inferred from `score.js` line 585: `BAND_CUES['pulse-lost']` sets `level: .6`, overriding `SEVEN_CUES`'s `.42`, on top of the tram rumble bed).
2. **Opening walk in the final dance shifted `~+71 ms` later (measured, inferred):** Now `+261 to +315 ms` late (mean `+288 ms`, up from `+191 to +246 ms`, see §E).
3. **Shop first step is on count 12 (2nd count of bar 1), not count 11 (1st count of bar 1) (heard, measured, inferred):** Technically the same `B.start + 1` rule as before, but now newly salient because the shop join waits up to `8.8 s` for bar 1 (`ct 11`, `115.72 s`), so the player hears bar 1's downbeat (`Am9` + `E5`) arrive a full `0.8 s` *before* her first audible footstep (`116.51 s`, see §B).
4. **No new clicks, clipping, or dropouts (measured, heard):** Global peak is **`-6.68 dBFS`** (`128.544 s`, shop piano — `0` samples near `-2.5 dBFS`, DC `< 1.02e-6`). Zero digital glitches and zero `> 12 dB / 20 ms` mid-cue dropouts across all six music cues.

### 2. Status of Section 6 faults from the second report

| Second-report §6 fault | Status now | Evidence |
|---|---|---|
| **1. Shop restart mid-bar on space press** (`111.1–111.2 s` before) | **GONE (fixed)** | **Heard, measured:** Tape plays uninterrupted through `110.73 s` into bar 1 (`115.72 s`), with zero restart or dropout (§B). |
| **2. Post-steps stray `switch` + 1.4 s cue snippet** (`264.76–266.6 s` before) | **STILL THERE (mutated)** | **Heard, measured:** The 1.4 s clarinet snippet is gone — `learn-laying-out` plays Post-R3 (`258.0–266.8 s`), drops into soft bar 6 (`266.8–271.6 s`), and fades cleanly to silence (`271.8–273.5 s`). **Then, in dead silence (`-95 dBFS`) at `275.164 s` (second click `275.234 s`), a lone loud `switch` double-click (`-17.1 dBFS`, `|dx| = 0.0912` — the largest sample jump in the whole file) fires out of nowhere**, followed by total silence (`-155 dBFS` by `277.5 s`). |
| **3. `laying-out-places → finale` doubled `Am9` (9 counts)** (`362.3–366.6 s` before) | **GONE (fixed)** | **Heard, measured:** Bar 6 (`371.04–379.84 s`) finishes its full 11 counts (`Am9` 5 + `Fmaj7` 6) before `laying-out-certain` enters cleanly on `Am9` at `379.835 s` (§C). |
| **4. Recording stops mid-`short-count` after group 2** (`411.06 s` before) | **STILL THERE** | **Heard, measured:** `short-count` begins with its `switch` at `424.09 s` (`-16.0 dBFS`), plays group 1 (`424.53 s`, `A4`) and group 2 (`425.33` & `425.73 s`, `A4`), and cuts off at `426.36 s` before group 3 (automation stopping at `THE END`). |
| **5. Stuck cue filters coloring walking footsteps in silence** (`applyTone()` keeping `this.last`) | **STILL THERE** | **Heard, measured, inferred (`score.js` line 1002):** Harbour/shop-entry footsteps after the tram (`60–104 s`) stay soaked in tram reverb (`S/M = -3.54 dB`, `r = +0.390`); shop & outdoor stone footsteps after the tape (`144–188 s`) stay trapped inside the boxy `tape = 1` filter (`S/M = -18.27 dB`, `r = +0.975`), contrasting with natural post-band footsteps (`278–310 s`, `S/M = -12.50 dB`; `405–418 s`, `S/M = -12.99 dB`). |
| **6. Level jumps between scenes & spikes** (`7.4 LU` span before) | **IMPROVED, partly still there** | **Measured, heard:** Cue span tightened from **`7.4 LU` to `4.5 LU`** (`short-count -25.3`, `shop -23.7`, `placing -23.6`, `steps -22.4`, `tram -20.9`, `finale -20.8 LUFS`). Patten spikes are gone (`-24.5 dBFS` isolated vs `-17.3 dBFS` before). Remaining level issues: Tram overshot to `-20.9 LUFS` (item 1 above), and isolated `switch` clicks at `275.16 s` (`-17.1 dBFS`) and `424.09 s` (`-16.0 dBFS`) still jump sharply out of silence. *(Shop tape is now `-23.6 LUFS` vs `ref_shop` `-21.7 LUFS` over bars 0–2, `-1.9 LU` quieter.)* |
| **7. Bars where nobody dances (Shop R3 early fade; Steps R2 `'less'` dip)** | **HALF GONE** | **Heard, measured:** **Shop R3 early fade is GONE** (fade now waits until `141.5–142.8 s`, after bar 3 completes). **Steps R2 `'less'` dip is STILL THERE** (Rest 1 `-21.8 LUFS` → R2 `-25.4 LUFS`, a `-3.6 LU` step down, before Rest 2 `-22.6`, R3 `-22.0`, Post-R3 `-19.9 LUFS`; hiss still clears smoothly `-67.5 → -78.9 → -90.2 dBFS`). |
| **8. Shop cassette wider in stereo than the band** (§7 of second report) | **STILL THERE** | **Heard, measured:** Shop cassette `S/M = -3.81 dB` (`r = +0.412`; tune bars R1–R3 `-3.20 dB`, `r = +0.352`) remains `~8 dB` wider than the band on the steps (`-12.28 dB`, `r = +0.900`) and on stage (`-11.86 dB`, `r = +0.886`). |

---

## What I could not judge

1. **Exact source trigger of the lone `switch` double-click at `275.164 s` after the steps:** Scene/story scripts are not in `code/`, so I cannot confirm whether a scene line cues `'left'` (`only: [], people: 1`) or starts and immediately cancels another cue there.
2. **Exact beat-0 timing of the tram knocks (`tram-hands`, `34.9–47 s`):** `count-log.json` does not log the tram bout, and the automated run marks it immediately with `M` (`run-log.txt` line 7), so `Fingers`'s `ahead()` scheduling could not be independently verified against player keydowns.
3. **Why Shop (`-23.6 LUFS`) still sits `-1.9 LU` below `reference/1-shop-tape-ruths-piano-both.mp3` (`-21.7 LUFS`) while Finale (`-20.8 LUFS`) sits within `-0.2 LU` of `stage-1-restored-BAND.mp3` (`-20.6 LUFS`):** `tuning.js` (`TUNE.volume`) and the offline preview render config (`jobs.json`) are not in `code/`.
4. **Live human play feel of the up-to-8.8 s shop wait, visual-to-audio sync, `lead()` / `'both'` modes, and `remade` / `left` endings:** This capture is a single automated audio-only loopback playthrough choosing `"Restore it"`, with no video or live player input.
5. **Distinguishing Berit's vs Ambrose's individual footsteps during beats `1–4` (`380.6–383.8 s`) of the finale opening walk:** During `Am9` (`A2 = 110 Hz`), Wiener cancellation cleanly isolates the main `+261 / +314 ms` 6-beat stride series, but the softer second dancer's (`level = 0.16`) concurrent steps only separate unambiguously once `Fmaj7` drops `A2` at beat 5 (`384.185` and `385.143 s`).
