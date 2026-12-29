# Listening and Measurement Report: Pause and Tab-Hide Behaviour

All six MP3 recordings (`48 kHz`, stereo) in `game/` were listened to directly (full recordings plus zoomed-in clips around every interruption, round, and transition) and measured with Python (`numpy` / `scipy`, decoded via `ffmpeg` to 32-bit float PCM). Cross-checks against `game/facts.json` and `code/` (`score.js`, `sound.js`, `pause-from-main.js`) are noted where they help explain an audible finding, but every claim about the sound itself rests on what is in the audio files.

---

## Settling the Recorder Timeline First

In **all five interrupted recordings**, the recorder **skips the suspended seconds completely**—it does **not** write 3, 4, or 5 seconds of silence while `AudioContext` is suspended. Only the short fade-out before `ctx.suspend()` and the fade-in after `ctx.resume()` appear in the MP3, during which the audio clock (`ctx.currentTime`) was still running.

Evidence (measured independently in every file):
- **Total musical duration matches uninterrupted musical time**, not wall-clock time from `facts.json`: `dance-esc.mp3` (3 s pause) has `85.40 s` of continuous music and `dance-hidden.mp3` (5 s tab hide) has `85.32 s`, matching `dance-plain.mp3` (`85.73 s`, no interruption). `dance-esc-wait.mp3` (3 s pause, 19-count dance = 8 counts / `6.4 s` shorter than 27 counts) has `78.77 s` of music (`85.73 - 6.4 = 79.3 s`).
- **Beat and spectrogram continuity across the interruption**: in `shop-esc.mp3` and `steps-esc.mp3`, musical phrases before the pause match the same bar two elevens (`17.600 s`) later within `10–15 ms` (no `+4.0 s` offset). In all three interrupted dances, spectrogram alignment against `dance-plain.mp3` keeps the same constant offset before and after the interruption within `±5–10 ms` (no `+3.0 s` or `+5.0 s` shift).

| Recording | Wall-clock interruption (`facts.json`) | Interruption in MP3 (fade-out start → trough) | Trough depth (2 ms RMS) | Span `< -60 dB` | Span `< -3 dB` vs ref | Holds or skips pause? |
|---|---:|---|---:|---:|---:|---|
| `shop-esc.mp3` | ~4.0 s (Esc) | `51.742 → 51.814 s` (`72 ms`) | `-88.8 dBFS` | `68 ms` | ~`240 ms` | **Skips** 4 s |
| `steps-esc.mp3` | ~4.0 s (Esc) | `38.408 → 38.464 s` (`56 ms`) | `-71.7 dBFS` | `18 ms` | `~180 ms` | **Skips** 4 s |
| `dance-esc.mp3` | ~3.0 s (Esc) | `75.336 → 75.414 s` (`78 ms`) | `-81.1 dBFS` | `32 ms` | `200 ms` | **Skips** 3 s |
| `dance-esc-wait.mp3` | ~3.0 s (Esc) | `66.970 → 67.030 s` (`60 ms`) | `-78.1 dBFS` | `24 ms` | `260 ms` | **Skips** 3 s |
| `dance-hidden.mp3` | ~5.0 s (tab hide) | `66.978 → 67.392 s` (`414 ms`) | `-99.5 dBFS` | `252 ms` | `1160 ms` | **Skips** 5 s |

---

## 1. `shop-esc.mp3` (123.96 s)

Context: walking into the shop (`0–47.1 s`), cassette click (`47.55 s`) and lo-fi cassette piano starting at `47.99 s` (count 0, `0.8 s` per count, `8.8 s` per eleven). Esc pauses for 4 s during the intro eleven before she has begun stepping; afterwards she walks three rounds of 7 steps (counts `12–18`, `23–29`, `34–40`).

1. **Where the interruption is and whether pause time is skipped**: At **`51.742–51.848 s`** (trough `-88.8 dBFS` at `51.814 s`, ~count `4.7–4.8`). Found both by ear (brief clean dip in the cassette piano and hiss) and by 2 ms RMS scan (the only `< -55 dBFS` dip inside the `47.59–85.05 s` cassette span). The recording **skips the 4 s pause**: pre-pause cassette `[48.2–51.5 s]` matches two elevens later at `+17.590 s` (`-10 ms` from `17.600 s`, `spec_r = 0.7586`), and piano pulse `10` (`51.982 s`) lands on the exact `47.989 + 0.4·p` grid (`-3 ms`).
2. **Last second before it (`50.74–51.74 s`)**: Clean exponential fade-out starting at `51.742 s` from `-35.3 dB` down to `-88.8 dB` at `51.814 s` (`72 ms`, fitted slope `-727 dB/s`, `τ ≈ 11.9 ms`, matching `pause({ now: true })`'s `12 ms` glide). No click or pop (max sample-to-sample jump within `±15 ms` of the splice is `0.00018`, vs `0.0144` in the preceding second). Because `p = 8` (`51.18 s`) is a held 2-pulse note (`F#4*`) decaying naturally across `p = 9` (`51.57 s`), no note onset is sliced in half—only the decaying piano tail and tape hiss fade smoothly down.
3. **First two seconds after it (`51.81–53.81 s`)**: The sound rises smoothly from `-86.3 dB` (`51.820 s`) back to `-50 dB` (decaying tail + hiss) over `51.825–51.980 s` (`~160 ms`), then the next chord turn (`p = 10`, count `5.0`) strikes cleanly on beat at `51.982 s`. The music continues from the exact same place in the same eleven (`row 1`, `G6/9` chord turn). No repeated, omitted, or doubled notes, no clicks, bursts, or stray sounds. Because `unpause()` fades `gate.gain` back in with `τ = 100 ms` after a `20 ms` wait (`1 - e^{-151/100} = 0.78`, `≈ -2.2 dB`), the `51.982 s` attack is slightly softer than nominal, though comparing `51.98–52.38 s` directly against `+17.6 s` (`69.58–69.98 s`) is confounded because the intro eleven has no melody (`-28.2 dB` vs `-22.6 dB` with melody).
4. **Are things still together after it?**: Yes—tightly locked. Piano onsets stay on the same `47.989 + 0.4·p` grid before (`median +8.0 ms`, `n = 9`) and after (`median +2.0 ms`, `n = 78`) the pause. All 21 post-pause footsteps (measured in the `50–120 Hz` lino-thump band, which stands `+19.3 dB` above non-step counts) land consistently on counts `12–18`, `23–29`, and `34–40` with zero drift:
   - Round 1 (`57.59–62.38 s`, 7 steps): onset median **`+21 ms`** (`+7` to `+25 ms`), peak `+23 ms` rel. to `47.989 + 0.8·c`.
   - Round 2 (`66.39–71.19 s`, 7 steps): onset median **`+17 ms`** (`+7` to `+26 ms`), peak `+23 ms`.
   - Round 3 (`75.19–79.98 s`, 7 steps): onset median **`+16 ms`** (`+9` to `+20 ms`), peak `+21 ms`.
   *(Note: she does not walk to the cassette before Esc, so there are no pre-pause in-music steps to compare against; by ear, the lino steps are very quiet under the cassette piano because they pass through the cassette's 165 Hz high-pass filter—see "Anything else wrong".)*
5. **Anything during the interruption itself**: Nothing audible or measurable during the `68 ms` `< -60 dB` trough (minimum `-88.8 dBFS`). What left the loudspeakers during the skipped 4 s of `ctx.suspend()` is not recorded (see "What could not be judged").

| Time in file (s) | What is there | Heard / Measured (how) | Confidence |
|---|---|---|---|
| `47.55` | Cassette key `switch` click (`pk -16.9 dBFS`, `sdiff 0.103`), cassette starts `47.99 s` | Heard (zoomed clip) + measured (10 ms RMS & sample diff) | High |
| `51.742–51.814` | Smooth exponential Esc fade-out (`72 ms`, `τ ≈ 11.9 ms`) to `-88.8 dBFS`; 4 s pause skipped | Heard (zoomed clip) + measured (2 ms RMS slope & 17.6 s self-similarity) | High |
| `51.820–51.982` | Smooth fade-in of hiss/tail; `p = 10` chord strikes on time (`51.982 s`, `-3 ms` err); no click/stray sound | Heard (zoomed clip) + measured (2 ms RMS, `sdiff 0.00018`, onset grid) | High |
| `57.59–79.98` | 3 rounds × 7 lino footsteps on counts `12–18`, `23–29`, `34–40` (onset `+16..+21 ms` rel. to piano grid; `0` drift), very quiet under piano | Faintly heard (zoomed clip) + measured (`50–120 Hz` bandpass, `+19.3 dB` SNR) | High |
| `84.5–85.1` | Cassette stops with a brisk `~0.6 s` fade-out | Heard (zoomed clip) + measured (50 ms RMS) | High |
| `85.1–123.96` | Walking footsteps continue with thin, boxy cassette EQ (`50–120 Hz / 350–1500 Hz` ratio drops `~10 dB` vs `45.7 s`) | Heard (A/B clips `45.5 s` vs `89.0 s`) + measured (4-band RMS) | High |

---

## 2. `steps-esc.mp3` (113.70 s)

Context: walking to the harbour steps (`2.5–30.9 s`), band music (`learn-laying-out`) starts at `32.45 s` (`0.8 s` per count). Round 1 walks 7 stone steps (`33.25–38.05 s`), lets go, **pauses with Esc for 4 s between the 7 and the 4**, then holds for 4 counts; Rounds 2 (`50.05 s`) and 3 (`67.65 s`) repeat uninterrupted.

1. **Where the interruption is and whether pause time is skipped**: At **`38.408–38.472 s`** (trough `-71.7 dBFS` at `38.464 s`, right on count `7.44–7.51` / pulse `15.0`). Found by ear (short clean dip right after the 7th step) and by 2 ms RMS scan (`26 ms` below `-55 dB`, `18 ms` below `-60 dB`). The recording **skips the 4 s pause**: Round 1's 7 footsteps (`33.245–38.045 s`) and Round 2's 7 footsteps (`50.845–55.645 s`) are separated by **exactly `17.600 s`** (22 counts, `0.0 ms` drift), and `Eleven 0..2` bass downbeats fall at `32.452`, `41.288`, `50.067 s` (`~8.8 s` apart).
2. **Last second before it (`37.41–38.41 s`)**: Step 6 lands at `37.245 s` and Step 7 at `38.045 s`. At `38.408 s`, the band fades smoothly out from `-26.1 dB` to `-71.7 dB` at `38.464 s` (`56 ms`, fitted slope `-733 dB/s`, `τ ≈ 11.9 ms`). No click (`sdiff = 0.0012` at splice vs `0.0261` pre-pause) and no note left hanging, though the fade-out begins only `47 ms` before pulse `15` (`38.455 s`, marimba E4), cutting off the ongoing clarinet/organ sustain and swallowing pulse `15`'s attack.
3. **First two seconds after it (`38.46–40.46 s`)**:
   - The band fades back in smoothly over `~140–180 ms` (`norm_gain` relative to Round 2 recovers from `-22.7 dB` at `38.464 s` to `-3.8 dB` at `38.564 s` and `-1.0 dB` at `38.604 s`), continuing from the exact same place in Eleven 0. No click, burst, or doubled note.
   - **Notable single sound after resume (`38.816 s`, `+352 ms` after trough)**: A crisp stone footstep (`HF 3.5–12 kHz` peak `-44.3 dB`) fires at **count `7.91`**—that is the **press-down step** starting the 4-count descent, shifted **`+384 ms` (`0.48 counts`) later** than in uninterrupted Round 2 (`56.032 s`, count `7.43`) and Round 3 (`73.632 s`, count `7.43`), because the pause interrupted the gap between releasing the 7 and pressing for the 4. Its companion release/landing step still lands at **`41.417 s` (count `11.17`)**—the exact same beat as Round 2 (`59.018 s`, count `11.17`) and Round 3 (`76.618 s`, count `11.17`)—leaving only **`2.601 s` (`3.25 counts`)** between start and release steps instead of `2.986 s` (`3.73 counts`).
   - **Apparent quietness at `38.85–41.25 s` (`-6` to `-9.4 dB` below Round 2)**: Heard clearly in the zoomed clip—the clarinet C5 (`p = 16`, `keep = 0.78`) is absent here. However, measuring the *pre-pause* pulses of Round 1 shows the same high-uncertainty/memory thinning (`sure = 0` before Round 1 finishes): `p = 0` is `-10.3 dB` below R2 and `p = 7..9` (`keep = 0.50–0.62`) are `-14` to `-15 dB` below R3. This quietness is therefore expected `learn-laying-out` memory behaviour, **not** a pause bug.
4. **Are things still together after it?**:
   - **The 7-step walks**: Perfectly locked before and after the pause with **zero drift**. Measured in `3.5–12 kHz` against the refined low-memory marimba grid (`t0 = 32.484 s`, `0.400 s` pulse; `El0` bass onset `32.452 s`):
     - Round 1 (before pause, `33.245–38.045 s`): onset median **`-34.0 ms`** (`-35` to `-33 ms`), peak `-29 ms` (`~ -10 ms` rel. to `El0` bass onset).
     - Round 2 (after pause, `50.845–55.645 s`): onset median **`-34.0 ms`** (`-34` to `-34 ms`), peak `-29 ms`.
     - Round 3 (after pause, `68.445–73.245 s`): onset median **`-34.0 ms`** (`-35` to `-33 ms`), peak `-29 ms`.
   - **The 4-step descents**: In **all three rounds**, there are **no individual footsteps on counts 8, 9, 10, or 11** (`HF` stays at `-58` to `-72 dB` background); only the press step (`cnt 7.91` in R1; `7.43` in R2/R3) and release step (`cnt 11.17` in all three) sound. Thus, apart from R1's `+384 ms` delayed press step, post-pause alignment is exact.
5. **Anything during the interruption itself**: Nothing audible or measurable during the `18 ms` `< -60 dB` trough (minimum `-71.7 dBFS`). The 4 s suspended interval itself is absent from the file.

| Time in file (s) | What is there | Heard / Measured (how) | Confidence |
|---|---|---|---|
| `33.245–38.045` | Round 1: 7 crisp stone footsteps before pause (`0.800 s` spacing, `-34 ms` rel. to marimba grid) | Heard (full + zoomed clip) + measured (`3.5–12 kHz` 1 ms RMS) | High |
| `38.408–38.464` | Smooth Esc fade-out (`56 ms`, `τ ≈ 11.9 ms`) to `-71.7 dBFS`; swallows pulse `15` (`38.455 s`) attack; 4 s skipped | Heard (zoomed clip) + measured (2 ms RMS slope & 17.6 s alignment) | High |
| `38.47–38.65` | Smooth fade-in (`~140–180 ms` to within `1 dB` of R2 baseline); no click | Heard (zoomed clip) + measured (20 ms normalized gain vs R2) | High |
| `38.816` & `41.417` | R1 descent press step delayed `+384 ms` (`cnt 7.91` vs `7.43` in R2/R3); release step on normal beat (`cnt 11.17`) → `2.60 s` span vs `2.99 s` | Heard (zoomed clips R1 vs R2) + measured (`3.5–12 kHz` 1 ms RMS) | High |
| `38.85–41.25` | Music `-6` to `-9.4 dB` quieter than R2 (missing clarinet C5), consistent with pre-pause `sure = 0` memory thinning | Heard (zoomed clips) + measured (0.4 s pulse RMS R1 vs R2/R3) | High |
| `50.845–73.245` | Rounds 2 & 3: 7 steps each at exact `-34.0 ms` (`0.0 ms` drift vs R1); no steps on counts 8–11 | Heard + measured (`3.5–12 kHz` 1 ms RMS) | High |
| `93.76` | Loud unprompted breath/`gasp` (`-40.3 dB` 20 ms RMS, `-30.5 dB` peak) out of silence `2.6 s` after band ends, with no music following | Heard (full + zoomed clip) + measured (20 ms RMS) | High |

---

## 3. `dance-esc.mp3` (117.06 s)

Context: shoes set down to music (`8.66–63.9 s`), dancers wait (`63.9–70.3 s`), 27-count dance (`70.26–91.86 s`, count 0 at `~70.30 s`), **paused with Esc for 3 s at ~count 6.28** (`75.34 s`).

1. **Where the interruption is and whether pause time is skipped**: At **`75.336–75.422 s`** (trough `-81.1 dBFS` at `75.414 s`, right at count `6.3` / pulse `12.6`). Found by ear (a quick mute/stutter mid-clarinet note) and 2 ms RMS scan (`32 ms` `< -60 dB`). The recording **skips the 3 s pause**: spectrogram alignment against `dance-plain.mp3` is `+40.0 ms` before (`10–60 s`, `70.5–75.0 s`) and `+45.0 ms` after (`75.8–92.0 s`, `spec_r = 0.9611`).
2. **Last second before it (`74.34–75.34 s`)**: Full dance band playing cleanly (`-21.4 dB` median). At `75.336 s`, the audio fades smoothly out to `-81.1 dB` at `75.414 s` (`78 ms`, fitted slope `-728 dB/s`, `τ ≈ 11.9 ms`). No click (`sdiff = 0.00235` at splice vs `0.0339` pre-pause) and no hanging note, though the fade cuts across the middle of the sustained clarinet melody note (`E5`, count `5–8`).
3. **First two seconds after it (`75.41–77.41 s`)**: Smooth exponential fade-in over `~130–220 ms` (`-6 dB` at `+70 ms`, `-4 dB` at `+100 ms`, `-1 dB` at `+220 ms` vs aligned `dance-plain.mp3`; total span `< -3 dB` is `200 ms`, `75.344–75.544 s`, and `< -6 dB` is `140 ms`). The music resumes from the exact same place in the bar and melody. Because pulse `+13` (`75.460 s`, count `6.5`) hits `46 ms` after the trough during the fade-in, its `150 ms` attack is **`-3.8 dB` softer** than `dance-plain.mp3` (`-2.1 dB` over the full `380 ms` pulse). By pulse `+14` (`75.860 s`, `-0.7 dB`) and across `[75.91–77.91 s]` (`-23.67` vs `-23.36 dB`, diff `-0.31 dB`), level and content match `dance-plain.mp3` with no clicks, bursts, doubled notes, or stray sounds.
4. **Bar-by-bar comparison against `dance-plain.mp3`** (`plain_t = file_t + 40 ms`):
   - **Wait (last 8 counts, `63.86–70.26 s`)**: `-30.7` vs `-31.7 dB` (`+0.98 dB`), `spec_r = 0.9287`, drift `0 ms`. (Pre-dance `people` sound at `69.84 s` is a soft `thump`/`chair`, vs a loud `switch` in `dance-plain.mp3`.)
   - **Bar 1a (counts 1–5, `70.26–74.26 s`)**: `-23.6` vs `-24.2 dB` (`+0.59 dB`), `spec_r = 0.9507`, drift `0 ms`. Same music; count `1.5` (`70.66 s`, `p = 1`) has a stronger `330 Hz` E4 marimba tone (`+6.5 dB` vs `dance-plain`) due to marimba/organ phase interference occurring *before* the pause.
   - **Bar 1b (counts 6–11, `74.26–79.06 s`)**: `-23.8` vs `-23.1 dB` (`-0.71 dB`), `spec_r = 0.9378`, drift `+5 ms`. Identical apart from the `200 ms` Esc dip at `75.34–75.54 s`.
   - **Bar 2a (counts 12–16, `79.06–83.06 s`)**: `-22.2` vs `-22.0 dB` (`-0.18 dB`), `spec_r = 0.9647`, drift `0 ms`. Identical.
   - **Bar 2b (counts 17–22, `83.06–87.86 s`)**: `-22.0` vs `-22.5 dB` (`+0.50 dB`), `spec_r = 0.9544`, drift `0 ms`. Identical (small `±5 dB` 50 ms fluctuations at counts 20–21 reflect normal `human` timing/phase interference on B4).
   - **Bar 3 (counts 23–27, `87.86–91.86 s`)**: `-24.5` vs `-25.4 dB` (`+0.90 dB`), `spec_r = 0.9324`, drift `+5 ms`. Same music (`p = 1` E4 at `88.26 s` again stronger by `+6 dB` in `dance-esc` due to phase).
   - **Post-27 tail (`91.86–94.26 s`)**: The end-of-dance fade-out begins at **`92.81 s`** (`plain_t = 92.85 s`), **`~400 ms` earlier** than `dance-plain.mp3` (`93.25 s`), making `93.2–94.9 s` `~8.5 dB` quieter; matches `facts.json` (`0.90 s` after `dance_ended_at_s` vs `1.20 s` in `dance-plain`).
5. **Anything during the interruption itself**: Nothing audible or measurable during the `32 ms` `< -60 dB` trough (minimum `-81.1 dBFS`). The 3 s suspended period is skipped by the recorder.

| Time in file (s) | What is there | Heard / Measured (how) | Confidence |
|---|---|---|---|
| `70.26–75.34` | Dance counts `1–6.3`, matching `dance-plain.mp3` (`spec_r = 0.951`, drift `0 ms`) | Heard + measured (STFT alignment & 0.8 s RMS) | High |
| `75.336–75.414` | Smooth Esc fade-out (`78 ms`, `τ ≈ 11.9 ms`) to `-81.1 dBFS` mid-clarinet note; 3 s pause skipped | Heard (zoomed clip) + measured (2 ms RMS & STFT lag) | High |
| `75.42–75.64` | Smooth fade-in (`-1 dB` at `+220 ms`); pulse `+13` (`75.46 s`) attack softened `-3.8 dB`; no click or stray sound | Heard (zoomed clip) + measured (20 ms gain curve vs `dance-plain`) | High |
| `75.91–91.86` | Counts `7–27` stay locked to `dance-plain.mp3` (`spec_r = 0.93–0.96`, drift `0–5 ms`, RMS within `±0.9 dB`) | Heard + measured (bar-by-bar STFT & RMS) | High |
| `92.81` | End-of-dance fade-out begins `~400 ms` earlier than `dance-plain.mp3` (`93.25 s`) | Measured (50 ms RMS vs `dance-plain` & `facts.json`) | High |

---

## 4. `dance-esc-wait.mp3` (110.58 s)

Context: same venue, 19-count dance (`70.28–85.48 s`), **paused with Esc for 3 s while the dancers stand waiting** (`66.97 s`, ~4 counts before the dance starts).

1. **Where the interruption is and whether pause time is skipped**: At **`66.970–67.038 s`** (trough `-78.1 dBFS` at `67.030 s`, ~count `-4.1` before dance start). Found by ear (brief clean dip during the sparse waiting music) and 2 ms RMS scan (`24 ms` `< -60 dB`). The recording **skips the 3 s pause**: spectrogram shift vs `dance-plain.mp3` is `+25–30 ms` before (`10–66.5 s`) and `+10–20 ms` after (`67.6–86.0 s`, `spec_r = 0.91–0.95`), and the total file is `~6.9 s` shorter than `dance-plain.mp3` solely because the dance is 8 counts (`6.4 s`) shorter.
2. **Last second before it (`65.97–66.97 s`)**: Sparse waiting eleven playing at `-30.3 dB` median. Smooth exponential fade-out from `66.970 s` to `-78.1 dB` at `67.030 s` (`60 ms`, fitted slope `-654 dB/s`, `τ ≈ 13.3 ms`). No click (`sdiff = 0.00023` at splice vs `0.0105` pre-pause) and no hanging note.
3. **First two seconds after it (`67.03–69.03 s`)**: Smooth fade-in (`-6 dB` at `+50 ms`, `-4 dB` at `+60 ms`, `-1 dB` at `+220 ms`; total span `< -3 dB` is `260 ms`, `66.980–67.240 s`, and `< -6 dB` is `140 ms`). The waiting music continues from the exact same beat. Pulse `-8` (`67.085 s`, `55 ms` after the trough) has its `150 ms` attack softened by **`-4.0 dB`** (`-1.7 dB` over the full pulse); by pulse `-7` (`67.485 s`, `0.0 dB` diff) and over `[67.53–69.53 s]` (`-31.45` vs `-31.46 dB`, diff `+0.01 dB`) it is indistinguishable from `dance-plain.mp3`. No clicks, bursts, doubled/missed notes, or stray sounds. *(Note: `2.6 s` after resume, at `69.64–69.85 s`, an audible `gasp`/breath precedes the dance start at `70.28 s`—this is `startCue`'s normal random `cue.people` pre-start sound, not caused by the pause.)*
4. **Bar-by-bar comparison against `dance-plain.mp3`** (`plain_t = file_t + 15 ms`, up to count 19):
   - **Wait (`63.88–70.28 s`)**: `-31.2` vs `-31.7 dB` (`+0.52 dB`), `spec_r = 0.8883`, drift `+5 ms`. Matches apart from the `260 ms` Esc dip at `66.97–67.24 s` and normal per-run `p = 1`/shoe timing differences at `64.0–65.5 s` (before the pause).
   - **Bar 1a (counts 1–5, `70.28–74.28 s`)**: `-24.4` vs `-24.2 dB` (`-0.18 dB`), `spec_r = 0.9539`, drift `-5 ms`. Virtually identical (including the same E4 phase cancellation at `70.69 s` as `dance-plain.mp3`!).
   - **Bar 1b (counts 6–11, `74.28–79.08 s`)**: `-23.4` vs `-23.1 dB` (`-0.26 dB`), `spec_r = 0.9200`, drift `+10 ms`. Identical.
   - **Bar 2a (counts 12–16, `79.08–83.08 s`)**: `-22.1` vs `-22.0 dB` (`-0.07 dB`), `spec_r = 0.9258`, drift `+5 ms`. Identical.
   - **Bar 2b (counts 17–19, `83.08–85.48 s`)**: `-21.4` vs `-21.4 dB` (`+0.02 dB`), `spec_r = 0.8831`, drift `0 ms`. Identical.
   - **End of 19-count dance (`85.48–88.0 s`)**: Plays cleanly past count 19 (`85.48 s`) and begins fading out at `86.33 s` (`~0.85 s` after count 19, matching `facts.json`'s `0.82 s`), with a soft room knock/thump at `87.90 s` (`-45 dB`) as it fades out.
5. **Anything during the interruption itself**: Nothing audible or measurable during the `24 ms` `< -60 dB` trough (minimum `-78.1 dBFS`). The 3 s suspended interval is skipped by the recorder.

| Time in file (s) | What is there | Heard / Measured (how) | Confidence |
|---|---|---|---|
| `66.970–67.030` | Smooth Esc fade-out (`60 ms`, `τ ≈ 13.3 ms`) to `-78.1 dBFS` during wait; 3 s pause skipped | Heard (zoomed clip) + measured (2 ms RMS slope & STFT lag) | High |
| `67.04–67.24` | Smooth fade-in (`-1 dB` at `+220 ms`); pulse `-8` (`67.085 s`) attack softened `-4.0 dB`; no click/stray sound | Heard (zoomed clip) + measured (20 ms gain curve vs `dance-plain`) | High |
| `69.64–69.85` | Audible breath/`gasp` (`-21.2 dB` pk) before dance cue starts at `70.28 s` (normal `cue.people` pre-start) | Heard (zoomed clip) + measured (20 ms RMS) | High |
| `70.28–85.48` | All 19 dance counts match `dance-plain.mp3` (`spec_r = 0.88–0.95`, RMS within `±0.26 dB`, drift `≤10 ms`) | Heard + measured (bar-by-bar STFT & RMS) | High |
| `86.33` | Clean fade-out after count 19 (with a quiet wooden knock/thump at `87.90 s`) | Heard (zoomed clip) + measured (100 ms RMS) | High |

---

## 5. `dance-hidden.mp3` (116.88 s)

Context: 27-count dance (`70.27–91.88 s`), **another browser tab put in front for 5 s while the dancers stand waiting** (`66.98 s`, ~4 counts before the dance starts).

1. **Where the interruption is and whether pause time is skipped**: At **`66.978–67.44 s`** (a **clearly audible gap** with trough `-99.5 dBFS` at `67.392 s`, ~count `-4.1` to `-3.6` before dance start). Found immediately by ear (far more noticeable than the Esc pauses) and by 2 ms RMS scan (`252 ms` `< -60 dB`, `110 ms` `< -80 dB`). The recording **still skips the 5 s of suspension**: spectrogram shift vs `dance-plain.mp3` is `+25 ms` before (`10–60 s`) and `+20–25 ms` after (`70.5–92.0 s`, `spec_r = 0.94–0.96`). The `~414 ms` drop in the file is **not** part of the 5 s suspend—it is the `420 ms` pre-suspend fade-out (`onVisibility()`) running while `ctx.currentTime` is still advancing.
2. **Last second before it (`65.98–66.98 s`)**: Sparse waiting eleven at `-29.4 dB` median. At `66.978 s`, the music fades out much more slowly than Esc (`414 ms` down to `-99.5 dBFS` at `67.392 s`, fitted slope `-143 dB/s`, `τ ≈ 60.8 ms`, matching `onVisibility()`'s `60 ms` glide + `420 ms` `setTimeout`). No click (`sdiff = 0.00010` at splice vs `0.0112` pre-hide) and no hanging note, **but because the audio clock keeps running for those 414 ms while gated down, pulse `-8` (`67.075 s`, 4 counts before dance start) is swallowed almost completely (`-24.2 dB` vs `dance-plain.mp3`)**.
3. **First two seconds after it (`67.39–69.39 s`)**: Smooth, slow exponential fade-in (`onVisibility()` uses `τ = 250 ms` after a `20 ms` delay): recovers to `-6 dB` at `+140 ms`, `-1 dB` at `+260 ms`, and stays `1.5–3 dB` below `dance-plain.mp3` until `~68.15 s` (total window `< -3 dB` is **`1160 ms`**, `66.992–68.152 s`; `< -6 dB` is **`540 ms`**, `66.992–67.532 s`). Pulse `-7` (`67.475 s`) has its attack softened by **`-5.2 dB`** (`-3.0 dB` over the full pulse), and pulse `-6` (`67.875 s`) is still `-1.1 dB` soft. Apart from the swallowed pulse `-8` and softened pulse `-7`, the waiting eleven continues from the exact right musical place with no clicks, bursts, doubled notes, or stray sounds (`68.39–70.39 s` RMS is `-31.68` vs `-31.55 dB`, diff `-0.13 dB`).
4. **Bar-by-bar comparison against `dance-plain.mp3`** (`plain_t = file_t + 25 ms`):
   - **Wait (`63.88–70.27 s`)**: `-32.0` vs `-31.7 dB` (`-0.34 dB`), `spec_r = 0.8830`, drift `0 ms`. Clearly shows the `1.16 s` dip (`-51.5 dB` peak 50 ms deficit at `67.37 s`) swallowing pulse `-8`.
   - **Bar 1a (counts 1–5, `70.27–74.27 s`)**: `-23.7` vs `-24.2 dB` (`+0.49 dB`), `spec_r = 0.9438`, drift `-10 ms`. Same music (count `1.5` `330 Hz` E4 resonant here, as in `dance-esc.mp3`).
   - **Bar 1b (counts 6–11, `74.27–79.07 s`)**: `-23.4` vs `-23.1 dB` (`-0.29 dB`), `spec_r = 0.9645`, drift `-5 ms`. Identical.
   - **Bar 2a (counts 12–16, `79.07–83.07 s`)**: `-22.4` vs `-22.0 dB` (`-0.33 dB`), `spec_r = 0.9591`, drift `+10 ms`. Identical.
   - **Bar 2b (counts 17–22, `83.07–87.88 s`)**: `-22.4` vs `-22.5 dB` (`+0.11 dB`), `spec_r = 0.9593`, drift `0 ms`. Identical.
   - **Bar 3 (counts 23–27, `87.88–91.88 s`)**: `-24.9` vs `-25.4 dB` (`+0.53 dB`), `spec_r = 0.9473`, drift `+10 ms`. Identical.
   - **Post-27 tail (`91.88–94.27 s`)**: End-of-dance fade-out starts at **`92.72 s`** (`plain_t = 92.75 s`), **`~500 ms` earlier** than `dance-plain.mp3` (`93.25 s`), making `93.2–94.9 s` `~10.8 dB` quieter; matches `facts.json` (`0.90 s` after `dance_ended_at_s` vs `1.20 s` in `dance-plain`).
5. **Anything during the interruption itself**: Nothing extraneous during the `252 ms` `< -60 dB` trough (minimum `-99.5 dBFS`); only the smooth exponential tail of the fading waiting music. The 5 s suspended interval itself is skipped by the recorder.

| Time in file (s) | What is there | Heard / Measured (how) | Confidence |
|---|---|---|---|
| `66.978–67.392` | Slow `onVisibility` fade-out (`414 ms`, `τ ≈ 60.8 ms`) to `-99.5 dBFS`; 5 s hide skipped | Heard (full + zoomed clip) + measured (2 ms RMS slope & STFT lag) | High |
| `67.075` | Pulse `-8` (4 counts before dance) swallowed (`-24.2 dB` vs `dance-plain.mp3`) while clock kept running before suspend | Heard (zoomed clip) + measured (pulse RMS vs `dance-plain`) | High |
| `67.392–68.152` | Slow fade-in (`1160 ms` total `< -3 dB`); pulse `-7` (`67.475 s`) attack `-5.2 dB`; no click/stray sound | Heard (zoomed clip) + measured (20 ms gain curve vs `dance-plain`) | High |
| `70.27–91.88` | All 27 dance counts match `dance-plain.mp3` (`spec_r = 0.94–0.96`, RMS within `±0.53 dB`, drift `≤10 ms`) | Heard + measured (bar-by-bar STFT & RMS) | High |
| `92.72` | End-of-dance fade-out begins `~500 ms` earlier than `dance-plain.mp3` (`93.25 s`) | Measured (50 ms RMS vs `dance-plain` & `facts.json`) | High |
| `114.61` | Sharp, jarring mechanical `switch` double-click (`pk -17.6 dBFS`, `sdiff 0.078`) `0.45 s` before the delicate closing chimes (`115.06 s`) | Heard (full + zoomed clip) + measured (20 ms RMS & sample diff) | High |

---

## 6. `dance-plain.mp3` (117.48 s — Control)

Context: uninterrupted 27-count dance (`70.30–91.90 s`), overall peak `-9.46 dBFS`, zero in-music dropouts. Used as the aligned reference for Sections 3–5. Even as the control, listening and measuring turned up three notable artefacts/quirks:

| Time in file (s) | What is there | Heard / Measured (how) | Confidence |
|---|---|---|---|
| `8.71–94.45` | Continuous music (`85.73 s`), zero dropouts (`< -55 dB`) inside music | Heard + measured (2 ms RMS scan) | High |
| `69.86` | Loud mechanical `switch` double-click (`pk -13.0 dBFS`, `sdiff 0.082`) `0.44 s` before dance count 1 (`cue.people` pre-start) | Heard (full + zoomed clip) + measured (20 ms RMS & sample diff) | High |
| `70.70` & `88.30` | `330 Hz` E4 marimba fundamental drops `-12` to `-16 dB` (`L -56.3 dB` vs `-43.6 dB` in `dance-esc`) while `1320 Hz` mallet attack is present (`-63.8 dB`, `+23 dB` over pre-note): destructive phase cancellation against the sustained Am9 organ chord's E4 | Heard (zoomed A/B clip vs `dance-esc`) + measured (L/R FFT at `330 Hz` & `1320 Hz`) | High |
| `93.25` | End-of-dance fade-out starts `~0.4–0.5 s` later than `dance-esc` (`92.81 s`) and `dance-hidden` (`92.72 s`), holding `1.2 s` after count 27 instead of `0.9 s` | Measured (50 ms RMS & `facts.json`) | High |
| `115.35` | Audible breath/`gasp` (`pk -30.1 dBFS`) right before the three closing chimes (`115.70–116.90 s`) | Heard (zoomed clip) + measured (20 ms RMS) | High |

---

## Anything Else Wrong Anywhere in the Six Files

1. **Live footsteps routed through the cassette filter chain and left stuck there after the cassette stops (`shop-esc.mp3`, `57.59–80.0 s` and `85.1–123.96 s`)**:
   - During the cassette (`48.0–85.1 s`), her lino footsteps (`strips[FEET]`) pass through `this.tape` (165 Hz high-pass, 3.6 kHz low-pass, `+5 dB` 850 Hz box peak, saturation), burying them `-13` to `-15 dB` under the piano so they are barely audible by ear.
   - Worse, after the cassette stops (`85.1 s`), `applyTone()` intentionally keeps `this.last` (`tape: 1`) active, so **every walking step from `85.1 s` to the end of the file (`123.96 s`) sounds thin and boxy**: the `50–120 Hz` to `350–1500 Hz` energy ratio drops from **`+19.8 dB`** pre-cassette (`45.7–46.4 s`) to **`+8.1` to `+11.1 dB`** post-cassette (`89.2–123.9 s`)—an audible `~10 dB` loss of low-end weight.
2. **Jarring or unprompted `cue.people` pre-start sounds (`steps-esc.mp3` `93.76 s`; `dance-hidden.mp3` `114.61 s`; `dance-plain.mp3` `69.86 s`)**:
   - In `steps-esc.mp3` at `93.76 s`, `2.6 s` after the band finishes fading out, a loud `gasp` (`pk -30.5 dBFS`) plays out of total silence with **no music after it** (triggered by the silent `left` cue having `people: 1`).
   - In `dance-hidden.mp3` at `114.61 s`, a harsh mechanical `switch` double-click (`pk -17.6 dBFS`) fires right before the quiet closing chimes (`115.06 s`), sounding like a glitch/tape click rather than a room sound (similarly in `dance-plain.mp3` at `69.86 s`, `pk -13.0 dBFS`, right before the live band dance begins).
3. **Marimba/organ `330 Hz` E4 phase cancellation on `p = 1` of Am9 bars (`dance-plain.mp3` `70.70 s` & `88.30 s`; `dance-esc-wait.mp3` `70.69 s`)**:
   - When the marimba plays E4 (`329.6 Hz`) one pulse after the Am9 organ chord enters, `±1.5 ms` of random `human` timing jitter shifts the marimba fundamental by `~180°` relative to the organ's E4 partial. In `dance-plain.mp3` (`70.70 s`, `88.30 s`) and `dance-esc-wait.mp3` (`70.69 s`) the two cancel (`330 Hz` drops `-12` to `-16 dB` compared to `dance-esc.mp3` and `dance-hidden.mp3`, making the second pulse of the bar sound hollow/missing by ear even though the `1320 Hz` mallet attack is identical across all four runs).
4. **In `steps-esc.mp3`, the four-step descent has no steps on counts 8–11 (`38.8–41.4 s`, `56.0–59.0 s`, `73.6–76.6 s`) and its press step shifts `+384 ms` after Esc (`38.816 s`)**:
   - Unlike the 7-step walk (7 crisp beat-locked steps), the "four steps" descent sounds only as an immediate unquantized step on space-press (`cnt 7.43` in R2/R3, `cnt 7.91` in R1 after Esc) and a step on release (`cnt 11.17` in all three). After Esc in R1, that puts a lone step `352 ms` after resume and compresses the perceived descent to `2.60 s` (`3.25 counts`) while still passing as `4.113` counts.
5. **End-of-dance fade-out starts `~400–500 ms` earlier in `dance-esc.mp3` (`92.81 s`) and `dance-hidden.mp3` (`92.72 s`) than in `dance-plain.mp3` (`93.25 s`)**:
   - Measurable in both audio and `facts.json` (`0.90 s` vs `1.20 s` after `dance_ended_at_s`), though subtle by ear and possibly due to test-script or page-advance timing rather than audio pausing.
6. **General signal hygiene (good news)**: No digital clipping (`max |x| = 0.458 / -6.79 dBFS` across all 6 files), negligible DC offset (`< 1e-5`), and zero clicks or buffer pops at any of the five suspend/resume splices.

---

## Three Things to Mend First

1. **Tighten the fade/suspend timing in `onVisibility()` and the resume fade-in in `unpause()` (`code/score.js`)**:
   - On tab hide (`dance-hidden.mp3`), waiting `420 ms` (`τ = 60 ms`) before `ctx.suspend()` and fading back in with `τ = 250 ms` creates a **`1.16 s` hole (`< -3 dB`)** that completely swallows pulse `-8` (`-24.2 dB`) and softens pulse `-7` (`-5.2 dB`). Even on Esc (`unpause()`), `20 ms + τ = 100 ms` softens the first post-resume note attack by `-3.8` to `-4.0 dB` (`200–260 ms` `< -3 dB`).
   - Shortening `onVisibility()`'s pre-suspend glide/wait closer to Esc's (`τ ≈ 12–20 ms`, `50–80 ms` wait) and speeding up the resume fade-in (`τ ≈ 25–40 ms` with minimal delay) will preserve click-free transitions while stopping pauses and tab hides from eating audible beats.
2. **Keep live footsteps/SFX (`strips[FEET]`) out of the cassette effect chain—and reset `tape` when a cassette stops (`code/score.js`)**:
   - Right now `strips[FEET]` sums *before* `this.tape`, and `applyTone()` holds `this.last`'s `tape: 1` after `silence()`. That buries her lino steps during the shop cassette and leaves her walking footsteps boxy and `-10 dB` bass-starved for the remaining `39 s` of `shop-esc.mp3` (`85.1–123.96 s`). Bypassing `this.tape` for live `sound()` / `FEET` (or clearing `tape` to `0` on `silence()`) immediately restores natural footsteps in and after the shop.
3. **Gate out or soften `cue.people` pre-start sounds (`switch`, `gasp`) on silent, closing, and non-cassette cues (`code/score.js`)**:
   - Remove `switch` from non-cassette cues (`dance-plain.mp3` `69.86 s`, `dance-hidden.mp3` `114.61 s` at `-13` to `-17.6 dBFS` peak—they read as sharp UI/audio glitches before delicate cues) and disable pre-start `gasp` on silent cues like `left` (`steps-esc.mp3` `93.76 s`, where a breath pops out of nowhere `2.6 s` after the music has ended).

---

## What Could Not Be Judged

- **What left the loudspeakers during the suspended 3–5 seconds themselves**: Because the AudioContext recorder stops advancing while `ctx.suspend()` is active, those 3, 4, and 5 seconds simply do not exist in the MP3 files. I cannot verify from these recordings whether real-world loudspeaker playback stayed completely silent (free of OS/driver hum, buffer repeat, or late hardware flush) across the full suspended duration, only that the audio entering and leaving the splice is click-free and that `facts.json` shows the game's clock stayed frozen.
- **Pre-pause vs. post-pause footstep alignment in `shop-esc.mp3`**: Because Esc is pressed before she starts walking to the cassette, there are no pre-pause in-music footsteps in `shop-esc.mp3`. I can confirm all 21 post-pause steps sit tightly on the cassette's pulse (`+16` to `+21 ms`, zero drift) and that the cassette pulse itself did not shift across Esc, but I cannot compare against pre-pause shop steps.
- **Cause of the `+384 ms` delayed descent-press step in `steps-esc.mp3` (`38.816 s`)**: From the recording and `facts.json` alone, I cannot tell whether the `~330 ms` gap between unpausing (`count 7.52`) and pressing space (`count 7.88`) reflects the test script waiting after Esc or the game ignoring/delaying input right after resume.
- **Cause of the `~400–500 ms` earlier end-of-dance fade-out in `dance-esc.mp3` and `dance-hidden.mp3` vs. `dance-plain.mp3`**: Both audio and `facts.json` confirm `dance-plain.mp3` holds `~1.2 s` after count 27 before fading out while `dance-esc.mp3` and `dance-hidden.mp3` hold `~0.9 s`, but without the script's own event log or scene-end code I cannot tell whether that is a game timing difference after an interruption or normal script/frame-boundary variance.
- **Visual alignment of the dancers**: The recordings carry audio only; whether the visual choreography stayed locked to the music across the interruptions can only be inferred from `facts.json` (which shows picture count and music count matching within `±0.03` counts after resume), not directly observed here.
