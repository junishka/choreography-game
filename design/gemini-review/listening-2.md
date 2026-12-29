# Second Listening & Measurement Report: Chapter One Audio

**Subject:** `game/whole-chapter-counts-played.mp3` (411.06 s, 48 kHz stereo, 192 kbps MP3 — up from ~100.5 kbps in the first recording), checked against `game/count-log.json`, `game/run-log.txt`, `reference/*.mp3` (44.1 kHz, 192 kbps), and `code/` (`score.js`, `sound.js`, `bout.js`, `company.js`).

Every finding is tagged **heard** (direct listening to the MP3s and zoomed/residual clips), **measured** (Python/NumPy/SciPy zero-phase calibrated onsets, STFT alignment, Welch spectra, Hilbert FM analysis, `ffmpeg` EBU R128), or **inferred** (from `code/` and logs).

---

## 1. The shop, played through (100 to 190 s)

- **Timeline from switch to fade (heard, measured):**
  - `100.0–106.5 s`: reverberant board footsteps walking to the cassette player (carrying the tram's dark/wet room from `pulse-lost`).
  - `106.78 s`: double-click cassette `switch` (`-23.6 dBFS`), mono tape hiss starts (`-56.1 dBFS` in `4–10 kHz`), and the upright piano begins `tape-laying-out` on bar 0 (`D6/9 → G6/9`, tuneless intro, beat 0 at `107.22 s`, `-27.5 LUFS`).
  - `111.12 s` (log) / **`111.215 s`** (audio beat 0): **Yes — when space is first held, the tape restarts from its first bar (`D6/9 → G6/9`)**, cutting off the pre-press bar mid-phrase at `mc = 4.64`, with a soft breath, then 7 board footsteps (`112.10–116.89 s`), patten settle (`116.98 s`), and 4 piano-only counts (`117.0–120.0 s`).
  - `120.02–128.82 s` (**Round 2**): **Yes — the tune comes in cleanly while she walks** (`Am9 → Fmaj7`, `E5–C5–B4–E5` over her 7 steps, patten at `125.77 s`, `C5` ringing across the 4 empty counts).
  - `128.82–136.5 s` (**Round 3**): **Yes — bar 2 of the tune plays** (`D6/9 → G6/9`, `F♯5–E5–D5–E5` over her 7 steps, patten at `134.58 s`, `B4` on count 9–10), then the tape fades smoothly out at **`136.1–137.8 s`** (just before count 11 finishes).
  - `138.0–190.0 s`: **No music at all** — only dry/boxy board footsteps inside the shop (`138–175.5 s`, a faint plastic rustle at `158 s`) and stone footsteps outside (`178–190 s`), including when Ambrose is asked to count aloud (`172.3 s` in run-log).
- **One piano on a cassette, or any band? (heard, measured, inferred):** Strictly **one upright piano on a cassette** from `106.78` to `137.8 s` (plus breath, board footsteps, and 3 patten settles). Nothing of the band sounds anywhere in `100–190 s`; `code/score.js` (`tape-laying-out` has `only: ['tape']`, `writtenChairs` routes only `'hand'`, `'low'`, and `'lead'` piano seats).
- **Comparison with the two references (heard, measured):**
  - **`reference/1-shop-tape-ruths-piano-both.mp3`**: **Same notes and same sound** (`D6/9 → G6/9` intro then `Am9 → Fmaj7 | D6/9 → G6/9`; STFT correlation `r = 0.931` pre-press and `0.898` with footsteps; identical band shape, hiss texture, wow/flutter, and wide stereo piano melody). **Not the same level:** the game is **`2.3 LU` / `2.2 dB` quieter** across every bar and on the hiss floor itself (`-25.3` vs `-23.0 LUFS` over matched bars 0–2; bar-by-bar `-27.8/-25.0/-23.8` vs `-25.3/-22.8/-22.0 LUFS`; hiss `-56.1` vs `-53.9 dBFS`), consistent with `renderOffline` using `volume: 1` while the game uses `TUNE.volume` (inferred from `score.js` line 1550 and `sound.js` line 7).
  - **`reference/1-shop-tape.mp3`**: **Different notes** — this is the retired older `FIELDS` (`Dm7 → C6 → B♭maj9 → F/A`) tune (`code/score-README.md` line 301). Similar cassette upright timbre and hiss (`-53.9 dBFS`), `2.6 LU` louder than the game (`-22.7 LUFS` over `0.5–26.9 s`, `-20.7 LUFS` full).

---

## 2. The steps, played through (200 to 260 s)

- **Band and tune (heard, measured):** **Yes, it is the band** (`learn-laying-out` in `7+4`: marimba, organ, bass clarinet, clarinet, viola, voice), entering on the first space press at **`209.20 s`** after silence (`206.0–209.1 s`). **Yes, the tune comes in immediately on Round 1 (`209.2 s`, `intro: 0`)** on clarinet, hazy and thinned at first (`E5` anchors survive while passing notes thin out under `memory ≈ 1.0`), then filling out bar by bar. The music does **not** end at `254.8 s` when the bout finishes: it continues through Post-R3 (`253.2–262.0 s`), drops into soft bar 6 (`262.0 s`), hits a stray `switch` + 1.4 s cue snippet (`264.76–266.6 s`, see §6), and fades out `266.6–268.6 s`.
- **Clearing from Round 1 to Round 3 (heard, measured):**
  - **Heard:** Round 1 sounds distant, muffled, washed in reverb, thin in the accompaniment, with faint steady high-frequency hiss. At the end of Round 1 (`218.2 s`), the picture immediately warms and opens across Rest 1. Round 2 is noticeably cleaner, drier, and fuller in the bass/marimba than Round 1, though it **pulls back slightly** from Rest 1 rather than surging louder. Round 3 opens unmistakably: crisp marimba, solid low reed/organ, clear clarinet melody, hiss virtually gone; Post-R3 (`253.2–262.0 s`) blooms to full stage-band clarity.
  - **Measured per bar** (hiss measured as 15th-percentile 50 ms RMS in `7–14 kHz` above instrument fundamentals; loudness via EBU R128):

| Bar / passage | Time (s) | Loudness (LUFS) | RMS (dBFS) | Hiss `7–14 kHz` (dBFS) | Bass/Low-mid `100–400 Hz` | Upper-mid `1.2–2.5 kHz` | Bright `2.5–4 kHz` | Air `4–7 kHz` | Stereo `S/M` / `r` |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| **Round 1** (`Am9→Fmaj7`, `m≈1.0→0.85`) | `209.2–218.0` | `-26.0` | `-29.0` | `-67.0` | `-36.2` | `-38.7` | `-51.4` | `-64.6` | `-8.4 dB` / `+0.76` |
| Rest 1 (`D6/9→G6/9`, `sure=0.268`) | `218.0–226.8` | `-22.9` | `-25.6` | `-71.2` | `-35.4` | `-37.3` | `-48.8` | `-62.3` | `-8.5 dB` / `+0.78` |
| **Round 2** (`Am9→Fmaj7`, `FORM='less'`) | `226.8–235.6` | `-24.9` | `-27.5` | `-71.3` | `-32.9` | `-39.2` | `-49.4` | `-60.4` | `-10.7 dB` / `+0.84` |
| Rest 2 (`D6/9→G6/9`, `sure=0.536`) | `235.6–244.4` | `-23.0` | `-25.6` | `-78.1` | `-33.2` | `-37.8` | `-49.3` | `-61.9` | `-10.4 dB` / `+0.83` |
| **Round 3** (`Am9→Fmaj7`, `FORM='full'`) | `244.4–253.2` | `-22.1` | `-24.8` | `-78.2` | `-31.2` | `-36.2` | `-47.4` | `-58.9` | `-12.6 dB` / `+0.90` |
| Post-R3 (`D6/9→G6/9`, `sure=0.800`) | `253.2–262.0` | `-19.8` | `-22.5` | `-83.2` | `-30.8` | `-34.6` | `-45.9` | `-57.4` | `-10.0 dB` / `+0.82` |

  - **Net R1 → R3 shift (measured):** Hiss drops **`-11.2 dB`** (`-16.2 dB` by Post-R3); loudness climbs **`+3.9 LU`** (`+6.2 LU` by Post-R3); bass/low-mid fills out **`+5.0 dB`**; brightness rises **`+2.5 dB`** (`1.2–2.5 kHz`), **`+4.0 dB`** (`2.5–4 kHz`), and **`+5.7 dB`** (`4–7 kHz`); dry-to-wet tightens (`S/M` `-8.4 → -12.6 dB`).
  - **Why Round 2 dips below Rest 1 (inferred from `code/score.js` line 399):** `FORM = ['full', 'less', 'full', 'soft']` puts bar 2 (Round 2) in `'less'` (dropping viola/voice and pulling clarinet from `0.98` to `0.84`), causing a `-2.0 LU` dip from Rest 1 (`-22.9`) into Round 2 (`-24.9`) and keeping `1.2–2.5 kHz` flat (`-39.2` vs R1's `-38.7 dB`), even though hiss and reverb keep improving.

---

## 3. Footsteps and pattens against the beat, in both counted dances

**Method & beat-grid calibration (measured):** Exact audio beat 0 was calibrated via 1 ms STFT alignment against `reference/` plus raw 10% waveform onset of beat 0 (`0.517 s` in `1-shop-tape-ruths-piano-both`, `0.523 s` in `stage-1-restored-BAND` — both include the fixed `20 ms` delay `dl.delayTime = 0.02` in `makeTape()`). In all three dances, the audio beat precedes `count-log.json`'s `music_count` by **`90–97 ms`** (Shop `-97.1 ms`, Steps `-89.8 ms`, Finale `-91.0 ms`), with zero tempo drift (`0.8000 s/count`). Footstep and patten onsets were extracted with zero-phase (`sosfiltfilt`) bandpass detectors calibrated to `±1 ms` on isolated footsteps/pattens from the same recording (`142.35 s`, `180.85 s`, `392.33 s`, `398.66 s`).

**Every single footstep and patten in both dances is LATE against the music's beat in the audio (measured, subtly heard in zoomed clips):**

### A. Shop (`laying-out-tape`, audio beat 0 = `111.215 s`, 21/21 steps + 3/3 pattens)

| Round | Step 1 | Step 2 | Step 3 | Step 4 | Step 5 | Step 6 | Step 7 | Round mean ± SD | Patten settle (vs beat 7) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **R1** (`ct 1–7`) | `+82` | `+69` | `+79` | `+71` | `+82` | `+67` | `+77` | **`+75.4 ± 5.8 ms`** | **`+167 ms`** (`116.982 s`) |
| **R2** (`ct 12–18`) | `+69` | `+86` | `+67` | `+81` | `+71` | `+78` | `+70` | **`+74.7 ± 6.6 ms`** | **`+155 ms`** (`125.770 s`) |
| **R3** (`ct 23–29`) | `+77` | `+70` | `+80` | `+67` | `+86` | `+69` | `+78` | **`+75.4 ± 6.4 ms`** | **`+163 ms`** (`134.578 s`) |

- **All 21 shop footsteps:** mean **`+75.2 ms` late**, SD **`6.3 ms`**, range **`+67 to +86 ms`**, zero drift across rounds. Notice an exact **`~10–12 ms` left/right foot alternation** that flips parity on R2 because 7 is odd (R1/R3 odd steps `~+80 ms`, even `~+69 ms`; R2 inverted).
- **Shop pattens (`settle()`):** mean **`+161.5 ms` late** (range `+155 to +167 ms`, `~85 ms` after step 7). Why ~85 ms later than footsteps? Inferred from `count-log.json` (`rounds.letGoAfter`) and `bout.js` line 44: the script released space at `7.101–7.117` counts (`+81 to +94 ms` after beat 7), and `settle()` triggers `patten` immediately on keyup.

### B. Steps (`laying-out`, audio beat 0 = `209.201 s`, 21/21 walk steps + 3/3 pattens)

| Round | Step 1 | Step 2 | Step 3 | Step 4 | Step 5 | Step 6 | Step 7 | Round mean ± SD | Patten settle (vs beat 11) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **R1** (`ct 1–7`) | `+75` | `+64` | `+75` | `+65` | `+73` | `+66` | `+77` | **`+71.1 ± 5.1 ms`** | **`+159 ms`** (`218.160 s`) |
| **R2** (`ct 23–29`) | `+81` | `+64` | `+75` | `+64` | `+76` | `+66` | `+76` | **`+72.1 ± 6.4 ms`** | **`+136 ms`** (`235.737 s`) |
| **R3** (`ct 45–51`) | `+78` | `+67` | `+76` | `+63` | `+76` | `+66` | `+77` | **`+72.2 ± 5.8 ms`** | **`+143 ms`** (`253.344 s`) |

- **All 21 steps footsteps:** mean **`+71.8 ms` late**, SD **`5.8 ms`**, range **`+63 to +81 ms`**, zero drift across 45 s; same `~10.5 ms` odd/even foot alternation (constant parity across all three rounds). **No footsteps occur during the 4-count descent** (`counts 8–11`).
- **Steps pattens (`settle()`):** mean **`+146.4 ms` late** (range `+136 to +159 ms` after beat 11/33/55), again matching the script's release at `4.100–4.106` counts (`+80 to +85 ms` after the 4th count of descent) stacked onto the output latency.

---

## 4. Cassette piano against band in a room

**Is the change heard? (heard):** **Yes in timbre, hiss, pitch stability, and frequency range** — moving from the shop's narrow, warbly, hissy upright piano to the steps and stage clearly sounds like leaving an old cassette for an ensemble of players. **However, the stereo image is inverted:** the shop cassette sounds *wider* across the stereo field than the band in the room.

| Acoustic cue | Shop cassette (`111.1–136.5 s`) | Band on steps R3 (`244.4–253.2 s`) | Band on stage (`366.0–387.5 s`) | Basis |
|---|---|---|---|---|
| **Stereo width (`S/M`, L/R `r`)** | **`-3.6 dB` / `+0.39`** (tune bars R2–R3: **`-2.6` to `-2.9 dB` / `+0.29` to `+0.32`**!) | `-12.6 dB` / `+0.90` | **`-11.7 dB` / `+0.88`** | Measured, heard |
| **Hiss floor (`4–10 kHz` p20)** | **`-56.1 dBFS`** (continuous mono hiss, L/R `r = +0.97–1.00`) | `-67.9 dBFS` (`7–14 kHz`: `-78.2`) | **`-65.9 dBFS`** (mostly air/partials; `7–14 kHz` silent in bar 6 `-98`) | Measured, heard |
| **Bandwidth (`<150 Hz` / `1.5–4 kHz` / 95% rolloff)** | `-44.1` / `-49.3 dB` / **`990 Hz`** (`165 Hz` HPF, `+5 dB @ 850 Hz`, `3.6 kHz` LPF) | `-35.5` / `-36.7 dB` / `1969 Hz` | **`-33.5` / `-36.9 dB` / `1488 Hz`** (`+10.6 dB` bass, `+12.4 dB` upper-mid) | Measured, heard |
| **Wow (`0.3–3 Hz`) & Flutter (`6.2–11 Hz`)** on held `E5` | **Wow `5.2–6.2 c` SD** (`17–21 c` p-p); **Flutter `5.0–6.2 c` SD** | Wow `2.9 c` (phrasing); **Flutter `0.62 c`** (`~5 Hz` vib `3.9 c`) | Wow `2.4–2.9 c`; **Flutter `0.45–0.47 c`** (`~5 Hz` vib `3.8–3.9 c`) | Measured, heard |
| **Reverb tail (bar-end rest `550–2500 Hz`)** | Masked by hiss (`-43 → -53 dB` over `0.7 s`, piano pedal sustain) | Smooth ensemble bloom | **`-20.5 dB/s` (`RT60 ≈ 2.4–2.9 s`)** at `373.8 s`; isolated stage room `~2.3 s` | Measured, heard |

- **Why the cassette is 8 dB wider than the band (measured, inferred):** In `Ref 1-shop-tape-ruths-piano-both` and the game shop, the recorded piano melody notes (`600–1500 Hz`) carry a **`+0.27 to +0.33 ms` L/R inter-channel delay** (spaced-pair piano mic recording), rotating `E5/F♯5` nearly 90° between channels (`600–1500 Hz` L/R correlation `r = -0.02`, coherence `0.78`), plus `lead` sends `0.75` to the stereo convolver — and `makeTape()` (`code/score.js` lines 677–689) processes stereo in parallel without summing to mono.
- **Is the room on the band audible as a room? (heard, measured):** **Yes — restrained, natural, and well balanced.** After the reverb scaling fix, the band sits comfortably inside a believable wooden hall (`RT60 ≈ 2.4–2.9 s`): neither dry/clinical nor swimming. You hear cohesive room bloom around the marimba and clarinet and a natural decay in the count-11 pauses (`373.8 s`, `382.6 s`), though because the band is fairly narrow (`S/M = -11.7 dB`) and the shop cassette is unexpectedly wide, the spatial contrast between cassette and room is muted.

---

## 5. The watched dance at the end (365.3 to 389.3 s)

**Beat calibration (measured):** STFT alignment against `reference/stage-1-restored-BAND.mp3` (`r = 0.963`, zero drift across all 3 chunks) places audio beat 0 at **`365.785 s`** (`-91.0 ms` before `count-log.json`'s `365.876 s`). In the log, `dance_count` now tracks `music_count` tightly after lock-in (`dc − mc = -0.006 counts = -5 ms` across counts 2–27).

### Footsteps and patten landings against the music's beat in the audio (heard on residual, measured)

The fix **completely fixed the patten landings**, but **did NOT bring the opening walking footsteps down to the output latency**:

1. **All 8 patten landings — FIXED (measured, heard):** Every landing now falls **`+62 to +97 ms` late** (mean **`+74.2 ms`**, SD **`10.5 ms`**) against its written count in `code/company.js`, matching the `~72–75 ms` output latency of the counted dances (down from `+261 to +291 ms` in the first recording):
   - Berit (`c = 10.88`, `374.557 s`): **`+68 ms`** (`-28 ms` before beat 11)
   - Ambrose (`c = 12.60`, `375.936 s`): **`+71 ms`** (`+151 ms` after half-beat 12.5)
   - **Final 6 chalk landings (`c = 19.0, 20.5, 22.0, 23.5, 25.0, 26.5`):**
     - Emeric (`19.0`, `381.082 s`): **`+97 ms`**
     - Sunniva (`20.5`, `382.262 s`): **`+77 ms`**
     - Hedda (`22.0`, `383.450 s`): **`+65 ms`**
     - Noor (`23.5`, `384.667 s`): **`+82 ms`**
     - Piet (`25.0`, `385.857 s`): **`+72 ms`**
     - Casimir (`26.5`, `387.047 s`): **`+62 ms`**
     - Mean of final 6: **`+75.8 ms` late**, SD **`11.6 ms`**, range **`+62 to +97 ms`**.
2. **Opening walk footsteps (`366.4–371.8 s`) — STILL `+191 to +246 ms` LATE (measured, heard on residual):**
   - Main stride series (`110 Hz` centered L/R board thuds): `366.793 s` (beat 1 **`+209 ms`**, `dc_log = 1.13`), `367.575 s` (beat 2 **`+191 ms`**, `dc_log = 2.12`), beat 3 masked by `A2` bass clarinet re-strike, `369.230 s` (beat 4 **`+246 ms`**, `dc_log = 4.19`), `369.983 s` (beat 5 **`+199 ms`**, `dc_log = 5.13`), `370.825 s` (beat 6 **`+241 ms`**, `dc_log = 6.18`) — mean **`+217 ms`**, SD **`22 ms`** (plus early catch-up steps at `366.410, 366.606 s` while `F.lead` pulls `c` up from `-0.76`, and secondary/deceleration steps at `370.164, 371.022, 371.828, 373.219 s`).
   - **Why (inferred from `code/company.js` lines 138–139):** Unlike `putDown()` (which fires directly on `c`), `danceStage()` drives Ambrose and Berit through a proportional position controller `clamp((target - x) * 6, -1, 1)`, which inherently trails a steadily moving target by `~1/6 s` (`~120–167 ms`, visible as footsteps hitting at `dc_log = 1.13–1.19`) on top of the `~75 ms` output latency.
   - **Later footsteps (`379.2–381.2 s`):** Berit walking aside after `c > 16.5` (`379.200, 379.756, 380.323, 381.238 s`, spaced `~0.56 s`) runs at free walk speed uncoupled from the `0.8 s` beat.

### Ending alignment (heard, measured, inferred)

**The music goes on alone after the dance's last sound and after count 27:**
- Last dance sound (Casimir's patten at `c = 26.5`): **`387.047 s`** (`mc_aud = 26.58`, `338 ms` before audio beat 27 at `387.385 s`). No footsteps or pattens occur between `387.05 s` and Berit's post-finale walk at `391.41 s`.
- Dance ends (`F.end = 1`, `dc` freezes at `27.01` in `count-log.json`): **`387.54 s`**.
- **Music continues at full level (`-22.0` to `-23.3 dBFS`)** across beat 27 (`387.385 s`, `Fmaj7` + clarinet `E5`) and beat 28 (`388.185 s`) — **`~1.15 s` (~1.4 counts) after the last patten and `~0.65–0.8 s` after count 27** — until `cue('off')` triggers a smooth fade-out at **`388.2 s`** (`-60 dBFS` by `389.8 s`, silent by `391.3 s`).

### Comparison with `reference/stage-1-restored-BAND.mp3` (heard, measured)

**Reverb scaling fix confirmed — wet/dry balance now matches the reference:**
- **Wet/dry & stereo match (measured):** Steady state (`ref 4.0–22.5 s`): `dRMS = -0.17 dB`, `S/M = -11.6` vs `-11.7 dB` (`+0.09 dB`, down from `+0.36 dB` before), L/R `r = 0.8787` vs `0.8816`. In `550–3000 Hz` (free of board-thud lows): `dRMS = -0.27 dB`, **`S/M = -13.3` vs `-13.3 dB` (`+0.01 dB`)**, `r = 0.9176` vs `0.9189`. Quiet bar-end reverb pauses (`550–3000 Hz`): Bar 1 end **`-0.48 dB`** and Bar 2 end **`-0.09 dB`** (down from `+0.74` and `+1.09 dB` before!). Pulse-by-pulse dry attack (R) vs opposite-side tail (L): wet-dry shift **`-0.16 dB`** (down from `+0.22 dB`). **Heard:** indistinguishable in room wetness from `stage-1-restored-BAND.mp3`.
- **Loudness:** **`-21.0 LUFS`** (`LRA 3.6 LU`, TP `-10.1 dBFS`) vs reference **`-20.6 LUFS`** (`LRA 3.7 LU`, TP `-9.5 dBFS`) over the same 23.5 s window (`-0.4 LU`).
- **Remaining differences:** Added footsteps/pattens, the `places → finale` crossfade dip on count 1 (`365.8–366.6 s`, see §6), and the clean 192 kbps capture (no longer dull above 10 kHz).

---

## 6. Faults in this recording

- **Clipping / peaks (measured, heard):** Clean — global peak **`-8.16 dBFS`** (`132.833 s`, shop piano), `0` samples near the `-2.5 dBFS` clipper knee, DC `< 1.2e-6`.
- **Clicks / pops & mid-cue dropouts (measured, heard):** None — zero digital glitches and zero `> 12 dB / 20 ms` mid-cue dropouts in any music cue. The two largest sample-to-sample jumps (`264.762 s`, `408.714 s`) are synthesised `switch` double-clicks (though `264.762 s` is itself a cue-trigger fault below).
- **Hiccups at joins between cues (heard, measured, inferred):**
  1. **`111.1–111.2 s` (shop restart):** Holding space restarts `tape-laying-out` mid-bar (`mc = 4.64`) back to bar 0 (`D6/9`).
  2. **`264.76–266.6 s` (post-steps stray switch + 1.4 s cue snippet):** After the steps bout ends (`254.8 s`), `learn-laying-out` plays Post-R3 (`253.2–262.0 s`), drops `~8 dB` into soft bar 6 (`262.0 s`), then at **`264.76 s`** a loud sharp **`switch` double-click (`-15.0 dBFS`)** fires out of place on the outdoor harbour steps, starting a new cue (`265.2 s`) whose clarinet `E5` swells `+6 dB` at `266.0 s` before being cut off mid-note and faded out at **`266.6–268.6 s`**.
  3. **`362.3–366.6 s` (`laying-out-places → finale` join):** Drops `~8 dB` into tuneless soft bar 6 (`Am9`) at `362.3 s`, then 4 counts later (`365.78 s`) crossfades into `laying-out-certain` (`Am9` again), stretching `Am9` over 9 continuous counts with a quiet count 1.
  4. **`411.06 s` (recording end):** Stops right after group 2 of `short-count` (`408.71 s` switch, `409.15 s` A4, `409.95 & 410.38 s` A4), before group 3 (likely automation stopping at `THE END`).
- **Stuck cue filters coloring walking footsteps in silence (heard, measured, inferred):** Because `applyTone()` (`code/score.js` line 1001) keeps `this.last` after `cue('off')`, footsteps in silent scenes inherit the previous cue's processing: outdoor harbour and shop-entry footsteps (`55–105 s`) stay soaked in the tram's heavy reverb (`S/M = -3.0 to -3.3 dB`), and **70 seconds of shop and outdoor stone-step footsteps (`138–205 s`) stay trapped inside the cassette's `tape = 1` box/LPF/saturation filter** (`S/M = -18.3 dB`, midrange boxy vs warm post-band footsteps at `275–293 s` and `391–397 s`).
- **Level jumps between scenes (measured, heard):** Music cues span **`7.4 LU`** (`short-count -28.4`, `tram -26.4`, `shop -25.3`, `steps -22.6`, `places -23.5`, `finale -21.0 LUFS`). Walking stretches sit at `-52 to -56 dBFS` RMS, so isolated `switch` (`-15.0 dBFS` at `264.76 s`, `-16.5 dBFS` at `408.71 s`) and `patten` (`-17.3 dBFS` at `398.67 s`) hits jump out sharply.
- **Bars where nobody dances between rounds (heard, measured):** Clean of clicks, stray footsteps, or glitches in both Shop (`117–120`, `126–129`, `135–136.5 s`) and Steps (`218–226.8`, `235.6–244.4 s`). Two musical quirks: Shop R3's fade starts at `136.1 s` just before count 11 ends; on the Steps, Rest 1 jumps `+3.1 LU` above R1 (`-26.0 → -22.9 LUFS`), making Round 2's `'less'` bar feel like a `-2.0 LU` step *down* (`-24.9 LUFS`) from the bar right before it.

---

## 7. One thing to change

**Collapse the cassette path (`makeTape()`) to mono as `tape → 1`, and cut the shop piano's `lead` reverb send (`0.75` → `~0.2`).**

**Why (heard, measured, inferred):** Leaving aside the intentional `~75 ms` counted-dance lag, the single biggest missed opportunity in how Chapter One *feels* is that the cassette piano in the shop is currently **8 dB wider in stereo (`S/M = -3.6 dB`, `r = +0.39`, dropping to `-2.6 dB` / `r = +0.29` on the tune!) than the live band in a room (`S/M = -11.7 dB`, `r = +0.88`)**. Because the spaced-pair piano samples float wide across both ears while `makeTape()` stays stereo, the cassette player on Ambrose's bench feels unexpectedly plush and spacious — stealing the dramatic bloom that should happen when the live band enters on the steps and stage. Summing the tape bus toward mono as `x → 1` is a tiny change in `makeTape()` that would snap the shop cassette into a real single-speaker box and immediately make the band's stereo room feel twice as alive when you leave the shop.

---

## What I could not judge

1. **Why the shop tape is `-2.3 LU` quieter than `reference/1-shop-tape-ruths-piano-both.mp3` while the finale is within `-0.4 LU` of `stage-1-restored-BAND.mp3`:** `tuning.js` (`TUNE.volume`) and `jobs.json` are not in `code/`, so I cannot confirm which volume each preview was rendered with.
2. **The exact script/scene call that triggered the `264.76 s` `switch` and 1.4 s cue snippet after the steps:** Scene-dialogue scripts are not in `code/`, so the cause of that brief cue start before `cue('off')` is observed in the audio rather than verified in source.
3. **Beat 3 of the finale opening walk (`~368.38 s`):** Heavily masked at `110 Hz` by the `Am9` low `A2` bass-clarinet re-strike on count 4, so its exact footstep millisecond could not be isolated cleanly like beats 1, 2, 4, 5, and 6.
4. **Live loudspeaker/headphone feel, visual-to-audio sync, and human-played `lead()` / `'both'` modes:** The recording is an automated loopback capture without video or microphone-in-room pickup, and the chapter playthrough only exercises `7+4` (steps) and `5+6` (shop/stage restored).
5. **The `remade` and `left` stage endings in live play:** This run chose `"Restore it"`, so only `laying-out-certain` was recorded on stage.
