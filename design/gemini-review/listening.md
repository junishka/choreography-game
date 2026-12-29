# Listening & Measurement Report: Chapter One Audio

**Subject:** `game/whole-chapter-as-played.mp3` (385.74 s, 48 kHz stereo, ~100.5 kbps MP3) checked against `game/count-log.json`, `game/run-log.txt`, `reference/*.mp3` (44.1 kHz, 192 kbps), `reference/answer.md`, and `code/` (`sound.js`, `bout.js`, `score.js`).

Every section below explicitly tags what was **heard** (direct listening to the MP3s and zoomed segments), **measured** (Python/NumPy/SciPy + `ffmpeg` `ebur128`), or **inferred** (deduced from `code/` and logs).

---

## 1. Is the band there?

**Yes — the band is present and working everywhere it is supposed to play.** The earlier 44.1 → 48 kHz convolver crash is fixed; the marimba, organ, bass clarinet, clarinet, viola, and wordless voice all sound clearly in the game recording. Where only piano plays (the shop tape and shop count), that is intentional in the score.

| Recording time | Scene / event | What plays | Basis |
|---|---|---|---|
| `0.0–29.5 s` | Opening (Pell, index card, door) | Footsteps and silence only (no music) | Heard, measured |
| `31.0–44.2 s` | **The tram** (`pulse-lost`) | **Band is there:** sparse, hazy marimba/organ/bass-clarinet/clarinet notes over tram rumble and wheel-joint clacks (`rail`), fading out `42.4–44.2 s`. Matches `0-tram-pulse-lost-BAND.mp3`. | Heard, measured |
| `45.0–105.5 s` | Harbour, street, entering shop | Footsteps (stone, then boards), one wood knock (`~96 s`), no music | Heard, measured |
| `106.7–121.5 s` | **Shop tape** (`tape-laying-out`) | **Piano only (upright on cassette):** cassette switch click (`106.7 s`), tape hiss, wobbly mono-ish upright piano playing the 5+6 intro bar (`D6/9 → G6/9`, `106.7–115.5 s`) and then the piano tune (`Am9 → Fmaj7`, `115.5–121.5 s`). | Heard, measured |
| `121.5–129.0 s` | **Shop count** (`laying-out-tape`) | **Piano only (upright on cassette):** restarts to `from: 0` (`D6/9 → G6/9`, tuneless intro bar) on the first space press (`121.53 s`), with board footsteps and a patten settle knock (`124.08 s`), fading out `128.3–130.1 s`. Piano here is **on purpose** in both arrangements (`code/score-HANDOFF.md`, `code/score-README.md`, `code/bout.js`). | Heard, measured, inferred |
| `130.0–221.3 s` | Shop exploration, walking to tide-steps, lean bout, waiting in `laying-out` | Footsteps (boards, then stone/wet from `~173 s`), brief handling noise (`~154 s`), silence (`207.3–221.3 s` while waiting for first space press on the steps). | Heard, measured |
| `221.4–240.5 s` | **The steps** (`laying-out` / `learn-laying-out`) | **Band is there:** enters on space press (`221.4 s`) hazy and low-passed in `7+4` (`221.4–230.2 s`), then opens cleanly into full marimba, organ, bass clarinet, clarinet tune, and viola in `5+6` (`230.2–239.0 s`) after M is pressed, ending with a patten knock (`239.38 s`) and fading out `240.1–242.3 s`. | Heard, measured |
| `242.0–283.4 s` | Post-steps, boathook, pass-door to stage | Silence and footsteps (stone corridor `266–272 s`, stage boards `274–280 s`). | Heard, measured |
| `283.5–339.5 s` | **Stage placement bout** (`laying-out-places`) | **Band is there:** starts hazy/uncertain in `5+6` (`283.5 s`) and blooms into the full band through bar 5 (`318.8–336.3 s`), then drops into the soft tuneless bar 6 (`336.4–339.5 s`). | Heard, measured |
| `339.6–363.8 s` | **Final dance** (`laying-out-certain`, restored) | **Band is there:** full marimba, organ, bass clarinet, clarinet tune, viola, and wordless voice in `5+6`, matching `stage-1-restored-BAND.mp3` (STFT correlation `r = 0.969–0.980`), plus stage footsteps and patten landings; fades out `362.7–365.3 s`. | Heard, measured |
| `365.5–380.0 s` | Walking on stage, curtains | Board footsteps (`366–372 s`, `376–377 s`), loud patten knock (`373.33 s`). | Heard, measured |
| `383.3–385.74 s` | **Ending — her hands** (`short-count`) | **Single organ key (`A4`, 440 Hz):** room thump (`383.34 s`), one note (`383.8 s`), rest, two notes (`384.6 s`, `385.0 s`), rest until recording stops at `385.74 s`. | Heard, measured |

- **Provenance:** Instrument identities and timelines were **heard** directly and confirmed by **measured** FFT pitch/spectral fingerprints and STFT alignment; the intentionality of piano on `tape-laying-out` is **inferred** from `code/bout.js`, `code/score.js`, and `code/score-HANDOFF.md`.

---

## 2. Does the game sound like the previews?

**Broadly yes — the band cues in the game sound very close to the `-BAND` previews in tone, tempo, stereo picture, and tune-to-accompaniment balance.** The differences that do exist are mostly explained by live gameplay context (crossfades, faster memory progression during automated play, footsteps/pattens layered on top), plus a **small, measurable increase in reverb wetness** consistent with the unscaled 44.1 → 48 kHz impulse response.

### Loudness, peaks, and tune/accompaniment balance (measured)

| Segment | Integrated LUFS | LRA | True Peak (dBFS) | Tune (480–820 Hz) − Acc (65–460 Hz) |
|---|---:|---:|---:|---:|
| Game: tram (`31–44 s`) | `-27.4` | `6.3 LU` | `-16.4` | — |
| Ref: `0-tram-pulse-lost-BAND.mp3` | `-26.7` | `5.6 LU` | `-14.5` | — |
| Game: shop tape pre-count (`106.7–121.5 s`) | `-25.9` | `3.6 LU` | `-9.6` | `+0.94 dB` (tune bar) / `-7.07 dB` (intro bar) |
| Game: shop count (`121.5–128.5 s`) | `-27.0` | `1.4 LU` | `-10.6` | `-7.68 dB` (intro bar only, no tune) |
| Ref: `g-laying-out-piano.mp3` (not cassette) | `-21.7` | `7.9 LU` | `-2.9` | `-4.60 dB` (clean full-bandwidth piano) |
| Game: steps music (`221.4–240.5 s`) | `-22.8` | `8.8 LU` | `-11.1` | `-1.01 dB` (bar 0 hazy) / `+3.02 dB` (bar 1 clear) |
| Ref: `2-learning-it-BAND.mp3` (full 100 s) | `-21.8` | `9.5 LU` | `-7.8` | `+0.53 dB` (0.5–18 s) / `+1.42 dB` (36–53 s) |
| Ref: `3-wrong-count-BAND.mp3` (full 62 s) | `-18.8` | `3.9 LU` | `-7.5` | `+2.08 dB` (0.5–18 s) |
| Game: stage places (`283.5–338.5 s`) | `-23.4` | `8.4 LU` | `-10.8` | — |
| Game: final dance (`339.6–363.8 s`) | `-20.4` | `3.9 LU` | `-10.1` | `+1.92 dB` (`340.4–362.5 s`) |
| Ref: `stage-1-restored-BAND.mp3` (`0–24.5 s`) | `-20.6` | `3.7 LU` | `-9.5` | `+2.01 dB` (`1.3–23.4 s`) |
| Ref: `laying-out-sketch-v2.mp3` | `-14.7` | `10.4 LU` | `-1.8` | `+2.24 dB` (`17.6–35.2 s`) |

### Scene-by-scene comparison

1. **Shop tape and count (`100–130 s`):**
   - **Missing preview:** `code/score-README.md` lists `1-shop-tape-ruths-piano-both`, but that file is not in `reference/`, so no direct 1:1 preview check of the cassette processing was possible.
   - **What sounds:** Switch click (`106.7 s`), narrow-band cassette hiss and gentle wow/saturation (`tape: 1`), upright piano in `5+6` at `0.800 s/count` (`bar = 8.796 s`). Relative to clean `g-laying-out-piano.mp3`, the cassette EQ (`165 Hz` HPF, `850 Hz` box peak, `3.6 kHz` LPF) rolls off low bass and pushes the melody forward (`+0.94 dB` tune−acc vs `-4.60 dB`).
   - **Added / missing vs expectation:** Footsteps and a patten settle knock (`124.08 s`) are added during the count; no spoken `"five"` / `"and six"` calls (`call-five`/`call-six` are unrecorded optional samples). Restarting the cue at `121.53 s` puts the count back into the 1-bar tuneless intro (`D6/9 → G6/9`), so **the tune never plays during the shop count itself** (`121.5–128.5 s`).

2. **The steps (`200–230 s`, music actually `221.4–240.5 s`):**
   - **Timing/structure difference vs `2-learning-it-BAND.mp3`:** The bout is silent for 14 s (`207.3–221.3 s`) until space is held. Once started (`221.4 s`), the game plays one hazy bar in **`7+4`** (`221.4–230.2 s`, RMS `-30.0 dBFS`), then after M is pressed it brightens quickly and switches into **`5+6`** on bar 1 (`230.2–239.0 s`, RMS `-23.2 dBFS`, tune clearly ahead at `+3.02 dB` over accompaniment) — essentially a compressed 18-second version of `2-learning-it-BAND.mp3`'s 52-second progression from unsure `7+4` to sure `5+6`.
   - **Level & added sounds:** Integrated loudness (`-22.8 LUFS`) is ~1.0 LU quieter than `2-learning-it-BAND` (`-21.8 LUFS`) because half the cue is spent at high memory (`~1.0`); the clear bar (`-23.2 dBFS` RMS) sits ~0.9 dB below `2-learning-it-BAND`'s clear stretch (`-22.3 dBFS`). Added: breath (`221.3 s`), stone footsteps (`222.3–223.9 s`), stumble clicks (`225.3–227.3 s`), and final patten knock (`239.38 s`). Tempo matches (`0.800 s/count`).

3. **The final dance (`339–364 s`) vs `stage-1-restored-BAND.mp3`:**
   - **Match:** Extremely close — same `laying-out-certain` (`5+6`) arrangement, same tempo (`0.800 s/count`; STFT lag against `stage-1-restored-BAND` varies by only `±5 ms` across 22 s, zero drift), virtually identical tune-to-accompaniment balance (`+1.92 dB` vs `+2.01 dB`), and matched loudness (`-20.4 LUFS` vs `-20.6 LUFS` over the same 24.5 s).
   - **Differences:**
     - **Added:** Stage-board footsteps and wooden patten landings throughout `340.5–362.0 s` (see §4), which push `110 Hz` (`+7.6 dB` in bar 2) and `294–316 Hz` (`+7 to +10 dB` in bars 1 and 3) above the reference.
     - **Transition:** Unlike `stage-1-restored-BAND.mp3` (which enters cleanly from silence after `0.5 s`), the game crossfades from `laying-out-places` (`tau = 2.5/4 = 0.625 s`), making count 1 (`339.6–340.4 s`) `-1.4 dB` quieter and creating a 9-count `Am9` stretch (`336.4–343.6 s`, see §5).
     - **Recording encoding:** `game/whole-chapter-as-played.mp3` is ~100.5 kbps MP3 (vs 192 kbps in `reference/`), slightly softer above 10 kHz, though the band itself has minimal energy above 6 kHz (`-56 dBFS` in `4–8 kHz`).

### The 44.1 → 48 kHz resampled reverb (+0.7 dB wet/dry check)

- **Inferred (from `code/score.js` lines 756, 760–764):** `Rig.bandRoom()` linearly resamples the 44.1 kHz impulse response to 48 kHz with `room.normalize = false` and does **not** multiply the resampled IR by `r = 44100 / 48000`. In discrete convolution, increasing IR sample density by `48000 / 44100` without scaling boosts the wet transfer function by `20·log10(48000 / 44100) = +0.736 dB` across the passband.
- **Measured:** Across all three cleanly comparable band scenes, the game recording consistently exhibits the exact acoustic signature of slightly hotter stereo reverb:
  - **Final dance steady state (`343.04–361.54 s` vs `stage-1-restored-BAND` `4.0–22.5 s`):** Overall RMS is `+0.39 dB` higher while true peak is `-0.59 dB` lower (crest factor **`-0.98 dB` lower**: `12.58 dB` vs `13.56 dB`), stereo Side/Mid ratio is **`+0.36 dB` wider** (`-11.35` vs `-11.71 dB`), and L/R correlation drops from `0.8816` to `0.8715` (`-0.0101`).
  - **Quiet bar-end pauses where the clarinet rests and reverb tails dominate (`550–3000 Hz`, patten-free):** Bar 1 end (`count 11`, `347.56–348.26 s`) is **`+0.74 dB` louder** (`S/M` `+2.89 dB` wider, L/R corr `0.740` vs `0.854`); bar 2 end (`count 22`, `356.36–357.06 s`) is **`+1.09 dB` louder** (`S/M` `+0.43 dB` wider, L/R corr `0.734` vs `0.752`).
  - **Dry attack vs opposite-side tail (`550–3000 Hz`, patten-free pulses):** Right-channel marimba attacks (`0–50 ms`) are `+0.36 dB` vs reference, while left-channel tails (`220–370 ms`) are `+0.57 dB` (`+0.22 dB` wet-over-dry shift even within continuous 0.4 s pulses).
  - **Same pattern in Tram and Steps:** Tram (`30.5–43.0 s` vs `0-tram-pulse-lost-BAND`) has `S/M` **`+0.41 dB` wider** (`-5.30` vs `-5.71 dB`), L/R corr `0.545` vs `0.579`, crest `-0.93 dB`; clear Steps (`229.5–238.5 s` vs `2-learning-it-BAND` `40–49 s`) has `S/M` **`+0.61 dB` wider**, L/R corr `0.764` vs `0.782`, crest `-2.38 dB`.
- **Heard:** By ear alone, `+0.7 dB` on the reverb send is **subtle — at the edge of audibility**. On casual listening the room sounds essentially the same as the previews; only on tight A/B listening between zoomed clips (`final_game_zoom` vs `final_ref_zoom`) do the quiet bar-end pauses feel faintly fuller/more diffused and the attacks slightly less dry. It is not a severe sonic problem, though multiplying `to[k]` by `r` in `bandRoom()` is a trivial one-token fix to make 48 kHz match 44.1 kHz exactly.

---

## 3. Does the music stay with the count?

**The tempo does not drift (counts are locked to `0.800 s`), and footsteps fire tightly on `count-log.json`'s `music's count` — BUT in the actual audio recording, every counted footstep lands `~75–105 ms` LATE behind the music's beat.**

### Clock rate & drift (measured)
- **`laying-out-tape` (pre-press, `106.9–121.4 s`, 18 counts):** Log rate = `0.79982 s/count` (std `4.3 ms`); audio piano beats drift `-1.09 ms/count` (negligible).
- **`laying-out-tape` (during count, `121.7–128.1 s`, 8 counts):** Log rate = `0.80024 s/count` (std `3.2 ms`); audio piano beats drift `-0.27 ms/count` (zero drift).
- **`laying-out` (steps, `221.6–228.2 s`, continuing to `239.5 s`):** Log rate = `0.79952 s/count` (std `6.4 ms`); STFT alignment of bar 1 (`230.2–238.4 s`) to `stage-1-restored-BAND` confirms `0.800 s/count` with zero drift.
- **No spoken counting voice** is heard in either bout (`call-five` / `call-six` are unrecorded). The audible rhythmic markers are footsteps (`foot`), an opening breath (`gasp`), and the wooden `patten` mark at settle.

### The systematic `~75–85 ms` audio-vs-log latency offset (measured + inferred)
In **every** section of the recording, the music in the audio speaks **`73–90 ms` earlier** than `count-log.json`'s `music's count`:
- Shop tape pre-press: audio piano beats are **`-89.3 ms` mean (`-91.5 ms` median, std `11.3 ms`)** vs log `music's count` (`mc = 0` at `106.825 s`).
- Shop tape during count: audio piano beats are **`-84.0 ms` mean (`-83.7 ms` median, std `9.1 ms`)** vs log `music's count` (`mc = 0` at `121.623 s`, fitted audio beat 0 = `121.539 s`).
- Steps (`laying-out`): STFT-aligned band beats are **`-73.1 ms`** vs log `music's count` (`mc = 0` at `221.477 s`, audio beat 0 = `221.404 s`).
- Final dance (`laying-out-certain`, see §4): STFT-aligned band beats are **`-78.8 ms`** vs log `music's count`.

**Why this happens (inferred from `code/score.js`):** `score.clock()` uses `heard()` (line 1116), which subtracts Web Audio `outputLatency` (`~80 ms` under `latencyHint: 'playback'`, line 1427) so `sound.counts()` reports when a beat leaves the speakers. When gameplay sees `sound.counts()` cross an integer count and calls `sound.foot()`, `score.sound()` (line 1505) schedules the footstep at `ctx.currentTime + 0.005` — which is *already* `~80 ms` after the music beat's scheduled `ctx.currentTime`. The footstep then goes into the audio stream `~75–105 ms` after the music beat.

### Measured onset tables (milliseconds)

**A. Shop count (`laying-out-tape`, `121.5–128.5 s`)** — `log mc=0` at `121.623 s`, actual audio piano beat 0 at `121.539 s`:

| Event | Audio onset (s) | Offset vs `count-log` beat (ms) | Offset vs actual audio music beat (ms) | Notes |
|---|---:|---:|---:|---|
| Counted footstep 1 | `122.432` | `+9 ms` | **`+93 ms` (late)** | Space held (`steps → 1`) |
| Counted footstep 2 | `123.243` | `+20 ms` | **`+104 ms` (late)** | Space held (`steps → 2`) |
| Counted footstep 3 | `124.052` | `+29 ms` | **`+113 ms` (late)** | Space held (`steps → 3`) |
| `patten` settle mark | `124.080` | `+57 ms` | **`+141 ms` (late)** | Release after 3 counts (`settle()`) |
| 5 stumble footsteps | `125.459, 125.865, 126.252, 126.658, 127.038` | `-164` to `+242 ms` | `-80` to `+326 ms` | Short key taps (`len < TUNE.shortest` → `stumble()`), spaced `~0.40 s` |

- Mean offset of the 3 counted footsteps: **`+19 ms`** vs log, **`+103 ms` late** vs the actual piano beats in the audio. The slight `+9 → +20 → +29 ms` progression spans only 3 steps (within frame/humanization jitter); the underlying music beat does not drift.

**B. Steps (`laying-out`, `221.4–240.5 s`)** — `log mc=0` at `221.477 s`, actual audio band beat 0 at `221.404 s`:

| Event | Audio onset (s) | Offset vs `count-log` beat (ms) | Offset vs actual audio music beat (ms) | Notes |
|---|---:|---:|---:|---|
| Counted stone step 1 | `222.275` | `-2 ms` | **`+71 ms` (late)** | Space held (`steps → 1`) |
| Counted stone step 2 | `223.086` | `+9 ms` | **`+82 ms` (late)** | Space held (`steps → 2`) |
| Counted stone step 3 | `223.875` | `-2 ms` | **`+71 ms` (late)** | Space held (`steps → 3`, then release) |
| 6 stumble clicks | `225.330, 225.733, 226.117, 226.522, 226.944, 227.331` | `-160` to `+256 ms` | `-87` to `+329 ms` | Short key taps before pressing M, spaced `~0.40 s` |
| Auto-marked `7+4` (`M`) | `228.0–239.4` | — | — | No audible stone footsteps detected during M auto-play; final `patten` settle mark hits at `239.383 s` (`mc_aud = 22.47`, `+379 ms` after beat 22) |

- Mean offset of the 3 counted steps: **`+2 ms`** vs log, **`+75 ms` late** vs the actual band beats in the audio. **No drift.**
- **Heard vs measured:** By ear (on zoomed clips), the `~103 ms` lag in the shop is faintly noticeable as the wooden step landing just *behind* each piano chord attack; the `~75 ms` lag on the steps is subtler because the band is very hazy and soft-attacked at `memory ≈ 1.0`. Both are clearly **measured** above.

---

## 4. The final dance (`339–364 s`)

**Yes — there are both wooden-board footsteps and wooden `patten` landings in the audio, and they fall unmistakably LATE against the music's beat — by roughly `1.35 counts` (`~1.08 s`) in total count alignment, or `+270 to +308 ms` (`~0.35` of a count) late relative to the nearest `0.8 s` music beat.**

### Clarification on `count-log.json` (measured)
- The prompt states that from the log the dance's count is "about `0.63` of a count behind the music's count." Inspecting all 224 active rows of `final_dance` in `game/count-log.json` (`339.87–362.17 s`), **`music_count − dance_count` is actually `1.2265 counts`** (range `1.22–1.26`, i.e. **`0.981 s`**):
  - Implied `music_count = 0`: `339.639 s` (std `5.7 ms`, rate `0.80009 s/count`).
  - Implied `dance_count = 0`: `340.620 s` (std `2.0 ms`, rate `0.80000 s/count`, after `dance_clock` starts at `339.82 s` at `dance_count = -1.0`).
  - Modulo one `0.8 s` count, `dance_count` in the log is **`+0.23` counts (`+181 ms`)** after the nearest logged music beat (or `-0.77` counts / `-619 ms` before the next). This closely matches `code/score-HANDOFF.md` line 21 ("the stage dance would be one count behind the music").

### What is heard and measured in the audio (`339.4–364.0 s`)
- **Heard:** Listening closely to `339–364 s` (and cleanly confirmed on the boosted clip and the `stage-1-restored-BAND` residual), soft hollow wooden-board thuds (`foot` on `boards`: `110 Hz + 297 Hz`) and crisper wooden **`patten` clacks** (`310 Hz + 753 Hz + 1271 Hz`) are clearly audible underneath the band, noticeably dragging off-beat against the marimba/clarinet pulse.
- **Measured against actual audio music beats:** STFT alignment against `stage-1-restored-BAND.mp3` (`r = 0.969–0.980`) places the actual audio music beat 0 at **`339.560 s`** (`-78.8 ms` before `count-log`'s `339.639 s` — the same `outputLatency` offset seen in §3), with zero drift over 22 s.
- Because the dance's sound triggers follow `dance_count` (`340.620 s + 0.8·k`, plus `+15 to +48 ms` scheduling/frame lag), the footsteps and landings land **`~1.34–1.38 counts` (`~1.07–1.11 s`) behind** the corresponding music count in the audio — which modulo one `0.8 s` beat puts them **`+270 to +308 ms` late** (more than a third of a beat off):

| Sound & time (s) | `dance_count` (log) | Offset vs `dance_count` | `music_count` (actual audio) | Offset vs nearest audio music beat |
|---|---:|---:|---:|---:|
| Opening footsteps (`boards`, `110+297 Hz`): `341.464, 342.234, 343.068, 343.834, 344.667, 345.437` | `1.06, 2.02, 3.06, 4.02, 5.06, 6.02` | `+14` to `+48 ms` (mean `+31 ms`) | `2.38, 3.34, 4.39, 5.34, 6.38, 7.35` | **`+274` to `+308 ms` late** (mean **`+291 ms`**, `~0.36` count) |
| Earlier `patten` landings: `349.309, 350.693` | `10.86, 12.59` | `-111 ms`, `+73 ms` (vs 12.5) | `12.19, 13.92` | `+149 ms` (after beat 12), `-67 ms` (before beat 14) |
| Finale `patten` landings (integer `d_cnt`): `355.832, 358.240, 360.651` | `19.01, 22.03, 25.04` | `+12, +20, +31 ms` | `20.34, 23.35, 26.36` | **`+272, +280, +291 ms` late** (mean **`+281 ms`**, `~0.35` count) |
| Finale `patten` landings (half `d_cnt`): `357.021, 359.445, 361.821` | `20.50, 23.53, 26.50` | `+0, +25, +1 ms` | `21.83, 24.86, 27.83` | **`+261, +285, +261 ms` late** vs half-beats `21.5, 24.5, 27.5` (`-139, -115, -139 ms` before beats `22, 25, 28`) |

*(Secondary/intermediate board footsteps also appear during `341.0–355.1 s`, e.g. `341.02, 341.68, 342.53, 343.50, 344.34, 345.28, 346.16, 346.56, 347.95, 348.25, 355.08 s`, likewise locked to the dance's clock rather than the music's beat.)*

- **Provenance:** Presence and late/off-beat feel of footsteps and pattens were **heard**; all timestamps, spectral signatures, and millisecond offsets were **measured**; the `~80 ms` extra audio lag beyond the log's `1.23` counts is **inferred** from `score.js`.

---

## 5. Faults

| Category | Verdict | Exact times & measurements | Basis |
|---|---|---|---|
| **Clipping / peaks** | **Clean (no clipping)** | Global max peak is **`-9.63 dBFS`** (`0.33016`) at `119.552 s` (shop piano ch 1), followed by `-10.06 dBFS` (`349.83 s`) and `-10.07 dBFS` (`353.59 s`) in the final dance. `0` samples reach the soft-clipper knee (`±0.75` / `-2.5 dBFS`). DC offset `< 2e-6`. | Measured, heard |
| **Clicks / pops** | **None** | Zero digital clicks, pops, or sample discontinuities. Every high-frequency spike flagged (`239.39 s`, `267.3–271.6 s`, `360.63 s`, `373.33 s`) is an intentional `patten` knock or `stone` footstep. | Measured, heard |
| **Mid-cue dropouts** | **None** | No unexpected drop `> 10 dB / 20 ms` inside any active musical cue. All scene fade-outs are smooth exponential decays (`42.4–45.8 s`, `128.3–130.1 s`, `240.1–242.3 s`, `362.7–365.3 s`). One tiny `-61 dBFS` (`-50 dBFS` peak) bump occurs at `44.4–44.8 s` at the tail of the tram fade — effectively inaudible. | Measured, heard |
| **Abrupt restarts / cutoffs / metric hiccups** | **3 noticeable issues** | 1. **`121.53 s` (shop count start):** Pressing space restarts `tape-laying-out` mid-phrase (`mc = 18.27` on `Fmaj7`) back to `from: 0` (`intro: 1`, `D6/9`), cutting the tune off abruptly; the bout finishes at `128.5 s` before the melody ever returns.<br>2. **`336.4–339.6 s` (places → final dance transition):** `laying-out-places` drops `-7.0 dB` (`-22.7 → -29.7 dBFS`) into its tuneless `'soft'` bar 6 (`Am9`) at `336.4 s`; then at `339.56 s` (only 4 counts in, snapped to a 5-pulse boundary by `startCue()`), `laying-out-certain` restarts `from: 0` (`Am9`), stretching `Am9` across **9 continuous counts** (`336.4–343.6 s`) with a slight fade-in dip on count 1 (`-1.4 dB`).<br>3. **`385.74 s` (very end):** Recording stops during the decay of `short-count`'s second group (`383.8 s` note 1; `384.6, 385.0 s` notes 2a–2b), right before group 3 (`385.8 s`). Probably the automation script stopping at `THE END` rather than an audio bug, so `short-count` barely gets 2.4 s. | Heard, measured, inferred |
| **Audible looping / repetition** | **Mild in `laying-out-places`** | `283.5–339.5 s` (`~56 s`) cycles the 2-bar `Am9–Fmaj7 \| D6/9–G6/9` progression 3+ times. Because uncertainty eases and volume/brightness climb from `-30.3` to `-22.7 dBFS` across bars 0–5, it reads mostly as an unfolding build, though the 4-chord cycle feels noticeably repetitive by bars 4–5 (`319–336 s`). | Heard, measured |
| **Level jumps between scenes & SFX balance** | **Noticeable contrasts** | Music cues span **`7.0 LU`** from quietest (`tram -27.4 LUFS`, `shop count -27.0 LUFS`, `short-count -27.3 LUFS`) to loudest (`final dance -20.4 LUFS`). Walking/room segments sit much lower (`-50` to `-59 dBFS` RMS, `-25` to `-33 dBFS` peaks), which makes isolated **`patten` spikes jump out**: `-16.3 dBFS` at `373.33 s` out of `-43 dBFS` stage steps, and `-10.6 dBFS` at `124.07 s` over the `-27 LUFS` shop tape. | Measured, heard |
| **Silences where sound might be expected** | **Long, but matches design** | `45–106 s` (61 s), `130–221 s` (91 s), `242–283 s` (41 s) have only footsteps/silence (`cue('off')`). Inside the steps bout (`207.3–221.3 s`), 14 s of silence precedes music because `learn-laying-out` starts only on the first space press (`code/bout.js` line 40). | Heard, measured, inferred |
| **Harshness / noise** | **No harshness; mild hiss at high memory** | No piercing resonances or distortion. When `memory` is near `1.0` (`221–229 s`, `283–305 s`), `tapeFor()` adds `0.2 × m` cassette hiss on top of quiet low-passed music (`-30 dBFS`), producing noticeable high-frequency hiss (`centroid ~2.4 kHz`) until memory clears. The recording's 100.5 kbps MP3 bitrate rolls off steeply above 12 kHz (`-26 dB` at `12–16 kHz`), which is a capture-encoding limitation rather than harshness. | Heard, measured, inferred |

*(Plus the two timing faults detailed in §§3–4: `~75–105 ms` footstep lag behind music beats in the counted dances, and `~270–308 ms` / `1.35`-count lag in the final dance.)*

---

## 6. Band or piano?

**Plainly: this is genuinely a matter of taste, because the two arrangements win on opposite emotional strengths** — and the developer's hesitation makes complete sense after listening to both in `reference/` (`laying-out-sketch-v2`, `g-laying-out-piano`, `2-learning-it-*`, `3-wrong-count-*`, `stage-1-restored-BAND`, `5-whole-tune-BAND`) and inside the played chapter.

### What `'piano'` does better (heard, supported by measurements)
- **Immediate, fragile, hand-made realism:** The recorded piano in `g-laying-out-piano`, `2-learning-it-PIANO`, and `3-wrong-count-PIANO` sounds unmistakably like a real wooden instrument in a real room — felt hammers, subtle resonance, wider natural dynamics (`LRA 11.6 LU`, peaks `-5.3` / `-3.6 dBFS` vs `9.5 LU` / `-7.8 dBFS` in band). There is zero synthetic patina.
- **Intimacy:** For a quiet game about *one* dancer remembering alone, a solitary piano melody feels raw, close, and personal from the first bar, whereas exposed solo clarinet in the band's hazy openings (`221–229 s`, `283–305 s`, `2-learning-it-BAND` `0:00–0:20`) occasionally carries a slightly hollow, wind-synth/additive-reed edge before the marimba and viola warm up the texture.

### What `'band'` does better (heard, supported by code/context)
- **Story contrast with the shop tape:** Because the shop cassette (`106.7–128.5 s`) is Ruth's upright piano in *both* arrangements, switching to the band on the steps (`221 s`) and stage (`283–363 s`) creates a striking dramatic shift: you leave a narrow, boxed-in old piano tape and hear a breathing ensemble of musicians come back into the room. With `'piano'`, that boundary blurs — you hear piano on the tape, then piano again on the steps and stage.
- **Sustained melody across the chord turn:** Laying Out's signature melodic gesture is holding `E5` for 3 full counts (`2.4 s`) while the chord turns underneath on count 6 (`5+6`) or count 8 (`7+4`). On **clarinet** (backed by viola and wordless voice), the note holds steady and re-colours emotionally when the harmony shifts; on **piano**, the struck note is already dying away as the chord turns.
- **Physical dance pulse and room cohesion:** The crisp **marimba** half-count (`0.4 s`) motor gives the `5+6` vs `7+4` count real physical weight for feet and pattens, and the whole band sits inside one unified stereo room (`band-room`). By contrast, in `2-learning-it-PIANO`, the low bass clarinet/pedal occasionally feels heavy and slightly pasted underneath the brighter recorded piano — and the other six sections are already balanced for `'band'` (`5-whole-tune-BAND.mp3`), whereas `'piano'` is unfinished for later chapters (`code/score-HANDOFF.md`).

### Recommendation
**Keep `'band'`** — it serves the arc of *remembering a whole company of dancers and musicians* better, preserves the vivid contrast against the shop's cassette piano, sings better across the 3-count held notes, and already works cleanly across the whole chapter and the seven-part suite. That said, if the developer personally hears the band's exposed clarinet as too synthetic in quiet moments and prefers the unvarnished, solitary acoustic realism of the recorded piano, switching to `'piano'` (after balancing the later sections) is a completely reasonable taste call.

- **Provenance:** Timbral, emotional, and narrative judgments are **heard**; dynamic range/peak figures are **measured**; unfinished later-section balance for `'piano'` is **inferred** from `code/score-HANDOFF.md`.

---

## 7. Does the tune resemble existing music?

### First notes of the tune (heard and verified by FFT measurement)
At `75 counts/min` (`0.8 s` per count) in 11-count bars over **Am9 → Fmaj7 | D6/9 → G6/9**, the opening two-bar phrase (10 notes total) is:

- **Bar 1 (`Am9 → Fmaj7`):**
  - Count 1: *rest* (`1` count = `0.8 s`)
  - Counts 2–3: **E5** (`2` counts = `1.6 s`, measured `659.2 Hz`)
  - Count 4: **C5** (`1` count = `0.8 s`, measured `522.9 Hz`)
  - Count 5: **B4** (`1` count = `0.8 s`, measured `493.7 Hz`)
  - Counts 6–8: **E5** (`3` counts = `2.4 s`, measured `659.2 Hz`, held across the chord turn)
  - Counts 9–10: **C5** (`2` counts = `1.6 s`, measured `522.9 Hz`)
  - Count 11: *rest* (`1` count = `0.8 s`)
- **Bar 2 (`D6/9 → G6/9`):**
  - Count 1: *rest* (`1` count = `0.8 s`)
  - Counts 2–3: **F♯5** (`2` counts = `1.6 s`, measured `739.7 Hz`, Dorian raised 6th)
  - Count 4: **E5** (`1` count = `0.8 s`, measured `659.2 Hz`)
  - Count 5: **D5** (`1` count = `0.8 s`, measured `587.4 Hz`)
  - Counts 6–8: **E5** (`3` counts = `2.4 s`, measured `659.2 Hz`, held across the chord turn)
  - Counts 9–10: **B4** (`2` counts = `1.6 s`, measured `493.7 Hz`)
  - Count 11: *rest* (`1` count = `0.8 s`)

### Resemblance to existing music
**Not close to any specific well-known piece I can name.** The melody itself (`5 – ♭3 – 2 – 5 – ♭3` in bar 1, then Dorian `♯6 – 5 – 4 – 5 – 2` in bar 2, framed by rests on counts 1 and 11 in an asymmetric 11-count bar) is a sparse, elemental 5-note-per-bar contour. It sits comfortably inside a broad European minimalist / chamber-folk / film-score *idiom* (sharing general mood and harmonic restraint with writers like Satie, Nyman, Tiersen, or Dorian folk airs), but I do not recognize it as a melodic quotation or near-match of any specific well-known classical, folk, jazz, film, or pop tune — and I will not guess a title.

- **Provenance:** Pitches and rhythm were **heard** directly and confirmed by **measured** FFT peaks (`±1 cent` of equal temperament); the resemblance judgment is **heard** / assessed from musical knowledge (see limits below).

---

## What I could not judge

1. **Exhaustive musical originality / copyright clearance (§7):** I cannot search an external melody or audio-fingerprint database across all published music; I can only confirm that the tune does not resemble any well-known piece in my musical memory.
2. **Direct 1:1 preview match for the shop cassette tape (§2):** `1-shop-tape-ruths-piano-both` is mentioned in `code/score-README.md` but is absent from `reference/`, so I could not measure the recorded shop tape against its offline preview (only against `g-laying-out-piano.mp3` and `code/score.js`).
3. **Human-played bout feel & full `7+4` / `both` progression (§§2–3):** Because the automation script held space for only `2.6 s` (3 steps), then tapped rapidly (producing stumble clicks) and pressed `M`, I could not hear or measure a real player holding a full `7+4` or `5+6` phrase, the `lead()` tempo-leaning behavior, or the `'both'` division mode in live play.
4. **The remade stage ending (`stage-2-remade-BAND`) and "left" silence ending in live play (§§1–2, 4):** The playthrough chose `"Restore it"`, so only `laying-out-certain` (`stage-1-restored-BAND`) was heard in `whole-chapter-as-played.mp3`.
5. **High-frequency transparency above ~12 kHz (§§2, 5):** `game/whole-chapter-as-played.mp3` was captured at ~100.5 kbps MP3 (vs 192 kbps in `reference/`), which attenuates upper air and could mask very faint ultrasonic artifacts or subtle top-end hiss/EQ differences.
6. **True loudspeaker / headphone playback latency and visual-to-audio sync (§§3–4):** Because the recording captures the audio stream without video or microphone-in-room pickup, I can measure the exact offset between footsteps and music *inside the audio stream* (`+75–105 ms` in counted dances, `+270–308 ms` in the final dance), and confirm the `~75–90 ms` discrepancy against `count-log.json`, but I cannot directly observe how animations on screen align to the audio or verify the exact `outputLatency` reported by the browser on the recording machine (that mechanism is inferred from `code/score.js`).
7. **The exact source of the prompt's "`0.63` of a count" figure (§4):** `game/count-log.json` unequivocally shows `music_count − dance_count = 1.23 counts` (`0.98 s`), not `0.63`, and `play/src/company.js` is not in `code/`, so I cannot confirm why `0.63` was cited or inspect `startFinale`/`danceStage` directly.
