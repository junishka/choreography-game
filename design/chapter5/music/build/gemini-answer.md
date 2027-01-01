# Chapter Five (Ebb, Version V) — Engine Build Report

---

## Second pass

Two faults found after the first pass were diagnosed, fixed, and re-verified. Everything else from pass one holds, all 231 old takes stay byte for byte identical, and all 61 non-Ebb jobs of the 63-job baseline suite render identically.

### Fault 1: Music one pulse ahead after every wait (accumulating drift)

**What was wrong:**
- In pass one, `wait()` snapped forward to the next pulse boundary (`holdStep`, which under headless Chrome's ~270 ms audio output latency can be 1 to 2 pulses past what the player hears), `go()` always resumed from `holdStep`, and `Phrase5.beat()` wrapped the error with `d - Math.round(d)`. As soon as her speed ramp from zero let the gap cross half a pulse, `d - Math.round(d)` pulled her backward to lock onto `-1` pulse behind the music, repeating on every hang (`-0.96, -1.96, -2.96, -3.96, -4.96`).
- On `full` and `empty` hangs (a breath she had not begun yet), the hum or breath-in flute had already started by itself half a pulse before she hung and died away during the wait; resuming at `holdStep` failed to restart that breath whole with her.

**Where the fix belongs:**
- In **`score.js` (`Engine.go({ by, at })`)** paired with five small lines in **`play/src/chapter5-phrase.js`**. Putting `at` inside `go()` is smaller and surer than re-cueing from the game: it keeps the same layer, room tail, and memory state, works identically on standalone Ebb cues (`learn-ebb`, `ebb-held`, `ebb-certain`) and on the `'ebb'` stretch of `top-ebb` / `heart-ebb`, never touches count-vamp stretches before Ebb, and keeps `hold42: 3` on `ebb-restored` untouched.

**What changed:**
- `repo/score/score.js`:
  - `Engine.go({ by = 'count', at })`: on `noVamp` (Ebb) waits whose hold was reached, optional `at` (0-based pulse within the Ebb cue or `'ebb'` stretch, clamped never past `w.step`) sets `w.resumeStep` and `w.shift = w.dur + backSec`, fades any old crossing note with `pieceStep >= resumeStep` cleanly (`tau = 0.025 s`), rewinds `l.next` and `onPulse` cursors to `resumeStep`, and puts the full return pulse (`w.returnEnd`) at `[resumeStep, resumeStep + STEPS)`.
  - `Engine.timeAt()`, `Engine.pulseAt()`, `Engine.stretchClockInfo()`, `Engine.tick()`, and `Engine.note()`: read `w.resumeStep ?? w.step` and `w.shift ?? w.dur` (while `waitedSeconds` still sums real wall-clock `w.dur`). Count-vamp waits and early cancels are completely unchanged.
- `repo/play/src/chapter5-phrase.js`:
  - `go(dt)`: records `this.hangBreath = H.n` when a hang begins on `full` or `empty` (kept even if an arrow hang immediately follows before she clears), and on resume passes `at = this.hangBreath != null ? this.hangBreath - this.p0 : Math.ceil(this.p - this.p0)` to `sc.go({ by: 'pulse', at })`. Unbegun breaths therefore start again whole from pulse 1 of that breath; mid-breath hangs resume at her pulse without double-striking the marimba and let `resumeTies` take up the hum where it was.
  - `beat()` and `go(dt)`: removed `d - Math.round(d)` so `beat()` compares `(ck.sinceCue + ck.phase)` (or `ck.count - 1 + ck.phase` in `'ebb'`) directly against `this.p - this.p0`; stores `this.waitResume = { until: res, at }` from `go()`'s returned `heardAt` so she eases toward `at` during the browser's output delay instead of chasing the old pre-wait clock; widens the catch-up clamp to `[-0.65, +0.55] * dt / pace` with `Math.max(0, ...)` so she never steps backward.
- `repo/score/tools/jobs.json`: added `ebb_learn-three-waits` (rate `0.75` learning round with three consecutive waits: mid-breath `C4` hang resumed as a tie, `full` Nine 2 hang restarting `A3` whole, and `empty` breath-in hang restarting the alto flute from note 1).

**Proof — `drive5-probe.cjs` (`TOP=1 LATE=1`, `?figure=plain&chapter=5`, `'Stand round me,Restore'`):**
- Result: `399s ended at the card | ebb restore sure 0.6157894736842106`, **`walked by itself []`**, **`errors []`**.
- Every single entry in every `after` list is within `±0.04` (requirement: `±0.25`; `0.03` at rate 0.75 and `0.04` at rate 1 are one 60 Hz frame), and `notWaiting` is `0` on every round:

| Round | Cue | Hangs | Waits | `notWaiting` | Worst | `after` (pass 1 -> pass 2) |
|---|---|---:|---:|---:|---:|---|
| `ebb-held` | `ebb-held` | 1 | 1 | `0` | `0.03` | `[-0.97]` -> **`[0.03]`** |
| `ebb-one` | `learn-ebb` (`loop: 9`) | 2 | 2 | `0` | `0.03` | *(new)* -> **`[0.03, 0.03]`** |
| `ebb-two` | `learn-ebb` (`loop: 9`) | 1 | 1 | `0` | `0.03` | *(new)* -> **`[0.03]`** |
| `ebb-three` | `learn-ebb` | 2 | 2 | `0` | `0.03` | `[-0.97, -1.97]` -> **`[0.03, 0.03]`** |
| `ebb-four` | `learn-ebb` | 2 | 2 | `0` | `0.03` | *(new)* -> **`[0.03, 0.03]`** |
| `ebb` | `learn-ebb` (`rate: 1`) | 6 | 6 | `0` | `0.04` | `[0.04, -0.96, -1.96, -2.96, -3.96, -4.96]` -> **`[0.04, 0.04, 0.04, 0.04, 0.04, 0.04]`** |
| `ebb-six` | `ebb-certain` | 6 | 6 | `0` | `0.04` | `[0.04, -0.96, -1.96, -2.96, -3.96]` -> **`[0.04, 0.04, 0.04, 0.04, 0.04, 0.04]`** |
| `ebb-top/ebb` | `top-ebb` | 4 | 4 | `0` | `0.04` | `[-0.96, -1.96, -2.96, -3.96]` -> **`[0.04, 0.04, 0.04, 0.04]`** |

- **Three-waits render (`out/renders-V/learn-ebb-three-waits.mp3`, listened to in full):**
  - Wait 1 (`1.95 -> 3.20 s`, mid-breath `C4`): `C4` fades softly, resumes at `3.297 s` as a `0.53 s` tie (`tie: true`) with marimba continuing on pulse 5 and zero double strikes.
  - Wait 2 (`6.18 -> 7.70 s`, `full` Nine 2): `A3` starts briefly at `5.964 s`, dies away in the wait, then restarts at `7.833 s` whole (`dur = 2.67 s`, not a tie) for all 5 pulses.
  - Wait 3 (`10.68 -> 12.10 s`, `empty` Nine 2 breath-in): alto flute `A3` fades in the wait, then restarts fresh from pulse 15 (`12.175 s`, `A3 -> C4 -> F4`) and carries cleanly into Nine 3 (`14.312 s`) and Nine 4 (`19.109 s`). Zero clicks or artifacts.

### Fault 2: Per-nine hum levels (and remade voices, marimba, alto flute) against the sketch

**What was wrong (true root cause):**
- The takes in `make-band.py` were **not** levelled when made (`pack()` scales peak to `0.85` and stores `take.gain = peak / 0.85`, restoring the exact dry RMS of `instruments5.synth_voice_remade_note`: `C4 -8.93`, `A3 -9.03`, `G3 -10.39 dB`).
- The 4.4 dB `C4`/`A3` reversal came from **room-mode coloration between two different RNG draws of `K.build_room_ir(rt60=1.85)`**: `sketch/render_ebb5.py` seeded its room IR with `20260510` (which has a `+2.5 dB` room peak at `A3 = 220 Hz` and `+4.1 dB` at `D4 = 293.7 Hz`), whereas `samples/band.js`'s baked `band-room` IR (from chapter one, untouchable) has a `-0.7 dB` dip at `A3`, a `+1.7 dB` peak at `C4 = 261.6 Hz`, and a `-1.8 dB` dip at `D4`. Because a closed-lips hum puts ~90% of its energy into a single fundamental, those narrow room modes shifted `A3` down ~4 dB relative to `C4` and `G3`, and pulled `ebb-remade`'s `voice2` down `1.6 dB` overall (`-4.3 dB` on `A3`/`F3`).
- Measuring isolated parts against single-part renders from `sketch/render_ebb5.py` (at matching LUFS) also showed:
  - `band-altoflute` was `+1.27 dB` (`ebb-certain`) / `+1.73 dB` (`ebb-remade`) too loud in pass one (driven by `Rig`'s `+5 dB / 1700 Hz` master shelf plus the elevated pass-one `cue.level` that had compensated for the dipped `A3` hums), with Nine 4 dipped `-3.2 dB` in `band-room`.
  - `band-ebbmarimba` was `0.00 dB` in pass one only by accident (its `-1.98 dB` dip in `band-room` cancelled the `+1.8 dB` pass-one `cue.level` bump), and would have dropped `-1.51 / -1.64 dB` below sketch once `band-hum` and `cue.level` were restored.

**What changed:**
- `repo/score/samples/make-band.py`: added `ebb_irs()` and `ebb_room_match()` applied **only** when packing the 5 new Ebb slots (`hum`, `humlow`, `hum2`, `altoflute`, `ebbmarimba`). Each take's `gain` is scaled by `(RMS in render_ebb5.py's seed-20260510 room) / (RMS of the decoded MP3 take in band.js's band-room + Rig's master shelf)` for its exact seat pan, wet send, and room setting (`hum`, `hum1`, `humfar` at `room: 1.7`, `humlow`, `hum2`, `altoflute`, `ebbmarimba`). All 231 pre-existing takes were copied verbatim from `before-score/samples/band-company.js` before regenerating only the 63 Ebb takes (`band-company.js`: `5,097,695` B, `+1,194,834` B; `band.js`, `chapter1.js`, `company.js` unchanged byte for byte).
- `repo/score/score.js`: calibrated overall Ebb levels after restoring the room-dipped hums: `ebb-certain` (and `learn-ebb`) `level: .53 -> .425`, `ebb-remade` `level: .535 -> .44`, and `STRETCHES['ebb']` `ebbScale: .88 -> .72`.

**Proof — Per-nine voice levels (first 2.0 s of each nine, stereo dB RMS; `ebb-remade` first 6 pulses; `ebb-hum` 1.6 s):**

| Cue | Nine 1 (`C4`) | Nine 2 (`A3`) | Nine 3 (`A3`) | Nine 4 (`G3`) | Overall LUFS (ref `-21.00`) |
|---|---:|---:|---:|---:|---:|
| `sketch/ebb-V.mp3` (0:00 on) | `-21.16` | `-19.06` | `-19.23` | `-23.70` | `-20.80` |
| `ebb-certain` — pass 1 | `-19.04` (`+2.12`) | `-21.37` (`-2.31`) | `-21.38` (`-2.15`) | `-21.89` (`+1.81`) | `-21.00` |
| **`ebb-certain` — pass 2** | **`-20.98` (`+0.17`)** | **`-19.39` (`-0.33`)** | **`-19.44` (`-0.21`)** | **`-23.54` (`+0.16`)** | **`-20.90` (`+0.10`)** |
| `learn-ebb` (`rate: 1`) | `-20.98` | `-19.39` | `-19.44` | `-23.54` | `-20.50` |
| `learn-ebb` (`rate: 0.75`, 2.67 s) | `-20.91` | `-19.46` | `-19.62` | `-23.53` | `-20.50` |
| `heart-ebb` | `-20.28` | `-18.68` | `-18.73` | `-22.84` | `-19.80` |
| `sketch/piece-so-far-5-V.mp3` (Ebb) | `-20.85` | `-18.81` | `-18.98` | `-23.45` | Ebb − Piet `-0.67 dB` |
| **`top-ebb` (`ebb` stretch)** | **`-20.53` (`+0.31`)** | **`-18.81` (`-0.01`)** | **`-18.91` (`+0.07`)** | **`-23.12` (`+0.33`)** | **Ebb − Piet `-0.79 dB`** |
| `ebb-held` (`G3` low-held, 3 nines) | `-23.66` | `-26.70` *(fade)* | `-35.47` *(fade)* | — | `-22.90` |
| `ebb-hum-loop` (corridor, 4 nines) | `-31.10` *(fade-in)* | `-22.59` | `-21.80` | `-26.53` (`-4.7` vs `A3`) | `-22.70` |

**`ebb-remade` per-nine (first 6 pulses of each nine, dB RMS) vs `sketch/ebb-remade-V.mp3` (`-21.10 LUFS`):**
- Nine 1: sketch `-22.56` | pass 2 **`-22.02`** (`+0.54 dB`; note `sketch/ebb-remade-V.mp3`'s single seed `5451` randomly dipped its 0.8 s `E4` by ~3 dB)
- Nine 2: sketch `-20.29` | pass 2 **`-20.35`** (`-0.06 dB`)
- Nine 3: sketch `-21.42` | pass 2 **`-21.73`** (`-0.31 dB`)
- Nine 4: sketch `-21.77` | pass 2 **`-21.95`** (`-0.18 dB`)
- Nine 5: sketch `-38.48` | pass 2 **`-38.99`** (`-0.51 dB`, no synthetic breath out in engine)
- Overall `ebb-remade`: **`-21.00 LUFS`** (`0.00 dB` vs `mooring-noor-certain`, peak `0.3638`).

**Isolated solo parts vs single-part sketch renders (full active span, dB RMS):**

| Part | `ebb-certain` (`0..18 s`, `@-20.8`) | `ebb-remade` (`0..21.6 s`, `@-21.0`) |
|---|---|---|
| `band-hum` (`voice` / `voice1`) | `-23.97` vs `-24.10` (**`+0.13 dB`**) | `-26.28` vs `-26.05` (**`-0.23 dB`**) |
| `band-hum2` (`voice2`) | — | `-29.06` vs `-29.14` (**`+0.08 dB`**) |
| `band-ebbmarimba` | `-40.19` vs `-40.08` (**`-0.11 dB`**) | `-40.45` vs `-40.28` (**`-0.17 dB`**) |
| `band-altoflute` | `-36.39` vs `-35.61` (**`-0.78 dB`**) | `-36.32` vs `-36.26` (**`-0.06 dB`**) |

**Pass 2 notes, early-cancel, and full 63-job regression proof:**
- Pulse-by-pulse notes against `versions5.json` V: `ebb-certain` (64/64), `ebb-certain hold42` (64/64), `ebb-remade` (72/72), `learn-ebb` rate 1 (128/128), `learn-ebb` rate 0.75 (128/128), `ebb-held` (3/3), `ebb-hum` (2/2), `top-ebb` (64/64), `heart-ebb` (64/64) — **0 differences**.
- Full **63-job regression** (`before-score/tools/jobs.json` rendered from `before-score/score.js` vs `repo/score/score.js`): **61 / 63 identical** (100% byte-for-byte identical `.json` notes; worst max abs audio diff `2.36e-5` on `p_learn`), with only the 2 Ebb jobs (`six_ebb-certain`, `six_ebb-hum`) changed as intended.
- Early cancels still sample-identical: `ebb_no_wait_learn` vs `ebb_early_cancel_learn` (`json_eq=True`, max diff `1.19e-7`); `top_ebb` vs `top_ebb_early_cancel` (`json_eq=True`, max diff `1.79e-7`).
- All 18 MP3s in `out/renders-V/` (17 replaced + `learn-ebb-three-waits.mp3` added) were listened to in full: the hum contour (`C4 < A3 ≈ A3 > G3`) now matches `sketch/ebb-V.mp3`, Berit's second voice sits cleanly beside Sunniva in `ebb-remade`, `top-ebb`'s join at `1:21.3` balances Piet's half cleanly, and every wait is smooth without clicks or double strikes.

---

## Pass one (original build report)

Version V ("Five Against Nine") is built into `repo/score/` and wired into `repo/play/src/` with `repo/play/dist/index.html` rebuilt. All existing takes, all non-Ebb regression cues (including the 625-pulse whole tune), `repo/story/`, `repo/design/`, `play/src/chapter5-air.js`, and all `before-*` copies are untouched.

---

## 1. What Was Built in `repo/score/`

### Instruments and sample takes
- Added `synth_voice_remade_note` (`band-hum` for Sunniva, `band-humlow` for Sunniva's low-held lying-down form, `band-hum2` for Berit in `ebb-remade`) and `synth_alto_flute_note` (`band-altoflute`) verbatim from `design/chapter5/music/sketch/instruments5.py` into `repo/score/samples/make-band.py`.
- Added `band-ebbmarimba`: `K.synth_marimba_note(f, 0.6, brightness=1.0)` followed by `K.butter_lowpass(..., 1850.0, order=2)`, matching `sketch/render_ebb5.py` so the low rosewood marimba sits softly under the hum without touching `band-marimba`.
- Added exact `prev` matching in `make-band.py` (`has_take` and saved `prev` metadata on `band-hum+` and `band-altoflute+`) so connected vocal glides (such as `ebb-remade` nine 1 `C4` gliding from `E4` vs. nine 2 fresh `C4` onset, both `1.20 s`) and connected alto-flute breath-in phrases select their exact take via `Rig.playBand`.
- Updated `repo/score/tools/need.mjs` to collect every Version V pitch, length, speed (`rate: 1`, `rate: 0.75`, and `rate: 2/3` in `ebb-remade` nines 2 and 5), and `prev` transition. Every five-pulse hum is synthesised natively at its own length (`2.00 s` at `rate: 1`, `2.67 s` at `rate: 0.75`) so it thins organically across the exhale rather than stretching a short take.
- Appended **63 new takes** (`+1,194,837` bytes) to `repo/score/samples/band-company.js` (now `5,097,698` bytes, 294 takes total):
  - `band-hum+`: 17 takes (Sunniva `C4/A3/G3` at `2.00 s`, `2.67 s`, `1.60 s`, plus 8 `remade` `voice1` takes at `0.80 s`, `1.20 s`, `1.80 s` with exact `prev`).
  - `band-humlow+`: 2 takes (`G3` low-held at `2.00 s` and `2.67 s`).
  - `band-hum2+`: 3 takes (Berit `A3 @ 1.60 s`, `F3 @ 2.40 s`, `G3 @ 1.60 s`).
  - `band-altoflute+`: 32 takes (`G3` through `A4` across `0.40 s`, `0.53 s`, `0.60 s`, `0.80 s`, `1.07 s`, `1.20 s` with exact `prev`).
  - `band-ebbmarimba+`: 9 takes (`G2, A2, B2, C3, D3, E3, F3, F#3, A3` ringing naturally from `0.60 s` synthesis via `ring` in `playBand`).

### What each chapter loads, before and after
- Standalone sample files:
  - `samples/band.js`: `1,529,913` B before -> `1,529,913` B after (`+0` B, SHA-256 `5f2450b9000a` identical).
  - `samples/chapter1.js`: `5,456,297` B before -> `5,456,297` B after (`+0` B, SHA-256 `fb65648fcaac` identical).
  - `samples/company.js`: `467,066` B before -> `467,066` B after (`+0` B, SHA-256 `c9876467a553` identical).
  - `samples/band-company.js`: `3,902,861` B (231 takes) before -> `5,097,698` B (294 takes) after (`+1,194,837` B; all 231 old takes verified byte-for-byte identical).
- In the built game (`play/build.mjs`), `play/src/sound.js` imports both `chapter1.js` and `company.js` into a single shared bundle (`dist/app.js`). Because all chapters share that bundle, chapters 1 to 5 all load the same `+1,194,837` B addition when opening the game page. A standalone score consumer that loads only `chapter1.js` (chapter one's own sample set) loads `+0` B new.

### Cues, options, and defaults
All new Version V note tables (`EBB_V_VOICE`, `EBB_V_MARIMBA`, `EBB_V_FLUTE`, `EBB_V_HUM`, `EBB_V_HELD`, `EBB_V_REMADE_V1`, `EBB_V_REMADE_V2`, `EBB_V_REMADE_MARIMBA`, `EBB_V_REMADE_FLUTE`) are isolated behind `cue.ebb45` and `writtenEbbV(P, o)` so no non-Ebb cue is affected. Instrument seats in `PAN_BAND` match `sketch/render_ebb5.py` `INST_MIX` (`hum: [-0.04, 0.26]`, `humfar: [0.16, 0.52]`, `humlow: [-0.04, 0.26]`, `hum1: [-0.15, 0.26]`, `hum2: [0.15, 0.26]`, `ebbmarimba: [0.22, 0.34]`, `altoflute: [-0.20, 0.38]`) and use the exact sketch relative gains (`1.62`, `1.42`, `1.32`, `0.45`, `0.56`, corridor `1.62 * 0.76`). Removed `ebb: 1.35` from `BAND_LOUD` so every Ebb cue's `level` in `CUE_TABLE` is direct.

| Cue | `listCues().pulses` | Defaults & Options | Behaviour |
|---|---:|---|---|
| `learn-ebb` | `45` | `from: 0`, `rate: 1` (also `0.75`), `loop: null` (pass `loop: 9` to repeat one nine from `from`), `cut: 0.42`, follows `setMemory` | Loops all 45 pulses (`45 -> 1`) or one nine (`[from, from+9)`), starts cleanly at `0, 9, 14, 23`, supports pulse-grain `wait()`/`go()`. |
| `ebb-certain` | `45` | `from: 0`, `rate: 1`, `length: 45`, `ending: 'ebb'`, `hold42: 0` (pass `hold42: 3` on the stage showing `ebb-restored`) | Plays all 45 pulses once (`18.0 s`), silent voice in nine 5, open alto-flute `E4` ending, `2.6 s` room tail then silence. With `hold42: 3`, inserts a quiet 3-pulse (`1.2 s`) hold after pulse 41 while she stays on her hands, then rises on pulses 42–45 (`17.6–19.2 s`). |
| `ebb-remade` | `45` | `from: 0`, `length: 45`, `ending: 'ebb'`, `tempoMap: [[0, 1], [9, 2/3], [18, 1], [36, 2/3]]` | Plays once (`21.6 s`): Sunniva and Berit a pulse apart, nines 2 and 5 at two-thirds speed, remade marimba and alto flute, room tail and silence. |
| `ebb-hum` | *(unset)* | `from: 0`, `length: 0`, `memory: 0.06`, `room: 1.7`, `fade: 4`, `cut: 0.08` | Corridor form: wrong way round (`4` pulses tone, `5` pulses breath) looping `C4, A3, A3, G3` over 36 pulses, far along (`band-humfar`), fading in gently (`tau = 1.33 s`) as if coming nearer, and cutting cleanly in `0.08 s` when `'off'` arrives mid-phrase. |
| `ebb-held` | `45` | `from: 0`, `rate: 1` (game passes `0.75`), `length: 0`, `cut: 0.42`, `level: 0.29` | Lying-down form: Sunniva's low-held `G3 (5)` + 4 pulses rest looping on 9 pulses, very quiet (`-23.0 LUFS`), supports pulse-grain `wait()`/`go()`. |
| `top-ebb` | `45` | `stretches: ['laying-out', 'rise', 'herring', 'mooring-noor', 'mooring-piet', 'ebb']`, `ending: 'ebb'` | Unbroken run from Laying Out through Ebb (`99.3 s` to pulse 45 end + room tail and silence). |
| `heart-ebb` | `45` | `stretches: ['ebb']`, `ending: 'ebb'` | Ebb stretch alone (`18.0 s` + tail), used by `ebb-heart` by-heart mode, with pulse-grain `wait()`/`go()`. |

### Run from the top (`top-ebb`) and Piet's ending into Ebb
- Added `STRETCHES['ebb'] = { id: 'ebb', counts: 45, unit: 1, rate: 1, tail: 0, plan: 'ebb', noVamp: true }`.
- In `top-ebb`, Piet's stretch (`mooring-piet`) keeps its `together_wrist` ending (`post: 'foot', wrist: true`): pulse 36 (`80.8956 s`) plays `band-cello D3` + `band-horn D4` over `G6/9`, and Ebb pulse 1 (`band-hum C4` + `band-ebbmarimba A2` over `Am9`) enters on the very next pulse at **`81.2956 s`** — the exact join of `sketch/piece-so-far-5-V.mp3`.
- Piet's completed (`wrist: true`) ending leads into Ebb rather than the empty-hand ending because the run from the top is the whole restored company dance end to end (Noor is present in the run, her half flows into his half with her foot and horn, and his pulse 36 `G6/9` resolves directly onto Ebb's pulse 1 `Am9` without a dead pulse).

### Pulse-grain waiting (`wait()` and `go()` for Ebb)
- Existing `wait()`/`go()` worked only on `l.stretches`, snapped to count boundaries (`unit = 2` or `3`), and played a chord vamp during the wait.
- Extended `Engine.wait()`, `Engine.go()`, `Engine.resumeTies()`, `Engine.timeAt()`, `Engine.pulseAt()`, `Engine.tickVamp()`, `Engine.tick()`, `Engine.note()`, and `api.clock()` so pulse-grain silent waits work both inside the `'ebb'` stretch (`unit: 1`, `noVamp: true`) and on standalone Ebb cues (`l.cue.ebb45`: `learn-ebb`, `ebb-held`, `ebb-certain`):
  - `wait()` snaps to the next pulse boundary (`>= now + WAIT_MARGIN`), cancels all future scheduled notes (`pieceStep >= holdStep`) and lookahead `people` noises (now tagged with `pieceStep`), and plays zero vamp notes (`noVamp: true`).
  - Notes whose written duration (`note.noteEnd`) finishes at or before `holdTime` (such as the 5-pulse hum ending after pulse 5, the 2-pulse flute ending after pulse 9, or any 1-pulse marimba) are left to die naturally into the room without choking their tail. Notes caught mid-hold (`noteEnd > holdTime + 0.05`, e.g., hanging in the middle of a hum) fade softly (`tau = 0.14 s`) like a held breath.
  - `go()` on a `noVamp` hold resumes immediately (`Math.max(now + GO_MARGIN, w.start)` = `+40 ms`), shifts `timeAt`/`pulseAt`/`clock` cleanly, never re-strikes `band-ebbmarimba`, softly resumes any mid-note sustained hum or flute via `resumeTies`, and marks the return pulse (`w.returnEnd = w.step + STEPS`) full at `m = 0` so memory never drops the pulse that tells her she is back.
  - Early cancel (`go()` before `w.start - WAIT_MARGIN`) unfades crossing notes and stays sample-identical to no wait (`1.19e-7` max diff in both `learn-ebb` and `top-ebb`).

---

## 2. Verification Tables and Numbers

### Pulse-by-pulse notes against `versions5.json` V
Every rendered note (`pulse`, `inst`, `midi`) was compared against `versions5.json` `versions.V.forms`:

| Render job | Form checked | Cycles / Span | Got | Expected | Differences |
|---|---|---|---:|---:|---:|
| `six_ebb-certain-v` | `certain` | 1x / 45p | 64 | 64 | **0** |
| `six_ebb-certain-hold42` | `certain` (`hold42: 3`) | 1x / 45p | 64 | 64 | **0** (p41 at `16.060 s`, p42 at `17.660 s`, exact `1.200 s` hold) |
| `six_ebb-remade-v` | `remade` | 1x / 45p | 72 | 72 | **0** (`21.6 s` tempo map) |
| `six_learn-ebb-full` | `loop` (`rate: 1`) | 2x / 45p | 128 | 128 | **0** |
| `six_learn-ebb-slow` | `loop` (`rate: 0.75`) | 2x / 45p | 128 | 128 | **0** |
| `six_learn-ebb-one` | `loop` (`from: 0, loop: 9, rate: 0.75`) | 3x / 9p | 39 | 39 | **0** |
| `learn_from_9_loop9` | `loop` (`from: 9, loop: 9, rate: 0.75`) | 3x / 9p | 39 | 39 | **0** |
| `six_ebb-hum-v` | `hum` (cut at `4.86 s`) | 1x / p1–12 | 2 | 2 | **0** (`C4` p1, `A3` p10) |
| `six_ebb-held` | `held` (`rate: 0.75`) | 3x / 9p | 3 | 3 | **0** (`band-humlow G3` x3) |
| `top_ebb` (`ebb` stretch) | `certain` | 1x / 45p | 64 | 64 | **0** (starts at `81.2956 s`) |
| `heart_ebb` | `certain` | 1x / 45p | 64 | 64 | **0** |

### `learn-ebb` start positions (`from: 0, 9, 14, 23`) and `setMemory` (`.3, .6, .9`)
- Start positions at `rate: 0.75` (first pulse grid `0.060 s` in all four):
  - `from: 0` (pulse 1): `band-hum C4 (60)` + `band-ebbmarimba A2 (45)`
  - `from: 9` (pulse 10): `band-hum A3 (57)` + `band-ebbmarimba F3 (53)`
  - `from: 14` (pulse 15): `band-ebbmarimba F3 (53)` + `band-altoflute A3 (57)`
  - `from: 23` (pulse 24): `band-ebbmarimba D3 (50)` + `band-altoflute A3 (57)`
- `setMemory` across one 45-pulse cycle (`learn-ebb` at `rate: 1`, 64 notes at `m = 0`):
  - `memory = 0.3`: **60 notes** (4/4 hum, 41/45 marimba, 15/15 alto flute)
  - `memory = 0.6`: **36 notes** (4/4 hum, 27/45 marimba, 5/15 alto flute — landing targets stay)
  - `memory = 0.9`: **10 notes** (4/4 hum, 6/45 strong-beat marimba anchors, 0/15 flute)

### Loudness and balance (reference: `mooring-noor-certain` = `-21.10 LUFS`)
Measured with `ffmpeg ebur128` and stereo RMS (engine volume `0.8`, matching prior builds):

| Cue / Render | Full LUFS | Active window LUFS | Active RMS (dB) | Peak | Target / Sketch comparison |
|---|---:|---:|---:|---:|---|
| `six_mooring-noor-certain` (ref) | `-21.10` | `-21.10` | `-24.00` | `0.340` | Reference |
| `six_ebb-certain-v` | `-21.00` | `-21.00` | `-23.89` | `0.274` | `+0.10 dB` vs ref (`sketch/ebb-V.mp3`: `-20.80 LUFS`); nine 5 is `-10.10 dB` below nines 1–4 (sketch `-11.55 dB`) |
| `six_ebb-certain-hold42` | `-21.00` | `-21.00` | `-24.16` | `0.274` | `+0.10 dB` vs ref |
| `six_ebb-remade-v` | `-21.00` | `-21.00` | `-23.88` | `0.335` | `+0.10 dB` vs ref (`sketch/ebb-remade-V.mp3`: `-21.10 LUFS`) |
| `six_learn-ebb-full` (`rate: 1`) | `-21.20` | `-21.10` | `-23.86` | `0.274` | `0.00 dB` vs ref |
| `six_learn-ebb-slow` (`rate: 0.75`) | `-20.90` | `-20.90` | `-23.78` | `0.294` | `+0.20 dB` vs ref |
| `six_learn-ebb-one` (Nine 1 loop) | `-18.80` | `-18.70` | `-21.18` | `0.297` | Higher because Nine 1 has no quiet fifth nine (`+2.4 dB` vs 45-pulse average) |
| `six_ebb-hum-v` (corridor fade+cut) | `-25.50` | `-24.90` | `-28.88` | `0.133` | Far along, emerging gently; steady `ebb-hum-loop` RMS `-26.99 dB` vs sketch corridor `-26.45 dB` |
| `six_ebb-held` (lying down) | `-23.00` | `-23.00` | `-26.95` | `0.164` | Quiet, low, intimate solo hum |
| `heart_ebb` | `-20.50` | `-20.50` | `-23.37` | `0.291` | `+0.60 dB` vs ref |
| `top_ebb` (whole 104 s) | `-20.60` | `-20.60` | `-23.19` | `0.565` | Piet half `-22.32 dB` RMS, Ebb half (`81.3–99.3 s`) `-23.41 dB` RMS (`sketch/piece-so-far-5-V.mp3`: Piet `-22.59`, Ebb `-23.25 dB`) |

### Waits, late returns in `top-ebb`, and early cancels
- All six 3-second waits on `learn-ebb` (`dups = 0`, zero vamp notes, zero double strikes):
  - `ebb_wait-full-1` (rate 1, after p9): stops after p9 marimba `A2`, resumes on p10 hum `A3` + marimba `F3` (`3.260 -> 6.751 s`, `3.09 s` hold).
  - `ebb_wait-empty5-1` (rate 1, after p5): hum `C4` finishes its natural exhale after p5, resumes on p6 marimba `A2` + alto flute `A3` (`1.660 -> 5.073 s`, `3.01 s` hold).
  - `ebb_wait-empty9-1` (rate 1, nine 5 after p39): stops after p39 marimba `A2`, resumes on p40 marimba `E3` (`0.860 -> 4.283 s`, `3.02 s` hold).
  - `ebb_wait-full-075` (rate 0.75, after p9): stops after p9, resumes on p10 hum `A3 (2.67 s)` + marimba `F3` (`4.327 -> 7.935 s`).
  - `ebb_wait-empty5-075` (rate 0.75, after p5): stops after p5, resumes on p6 marimba `A2` + alto flute `A3 (0.53 s)` (`2.193 -> 5.764 s`).
  - `ebb_wait-empty9-075` (rate 0.75, nine 5 after p39): stops after p39, resumes on p40 marimba `E3` (`1.127 -> 4.678 s`).
- Late return inside `top-ebb` at `memory = 0.6` (`top_ebb_wait_late`, wait after Ebb p5 -> resume at `86.192 s`): return pulse p6 speaks in full at `m = 0.00` (both `band-ebbmarimba A2` and `band-altoflute A3`, whereas `A3` `keep: 0.48` would otherwise be dropped at `m = 0.6`), and `m = 0.60` thinning resumes on p7/p8.
- Mid-hum wait inside `top-ebb` (`top_ebb_wait_midhum`, wait at `82.0 s` after Ebb p2 -> resume at `84.613 s`): hum `C4` fades softly (`tau = 0.14 s`) during the wait, then `resumeTies` takes up the remaining `1.20 s` of `C4` (`tie: true`) on p3 while marimba picks up cleanly on `C3` without re-striking.
- Early cancels:
  - `top_ebb` vs `top_ebb_early_cancel`: JSON identical (`419/419`), audio max abs diff `1.19e-7`.
  - `ebb_no_wait_learn` vs `ebb_early_cancel_learn`: JSON identical (`38/38`), audio max abs diff `1.19e-7`.

### Regression check (`before-score/` vs `repo/score/`) and `'piano'` smoke test
- **43 non-Ebb regression jobs** rendered from `before-score/score.js` and `repo/score/score.js` (`b_sketch`, `b_whole` [2253 notes, 625 pulses], `stage_restored`, `stage_remade`, `stage_marked-tram`, `six_herring-certain`, `six_herring-remade`, `six_learn-herring`, `six_shoal`, `six_count-lost`, `six_reeds-certain`, `six_holding-certain`, `six_exercise-book`, `six_table-keys`, `six_short-count`, `six_table-tap`, `six_mooring-noor-certain`, `six_mooring-noor-remade`, `six_learn-mooring-noor-full`, `six_learn-mooring-noor-slow`, `six_mooring-certain`, `six_mooring-piet-certain`, `six_mooring-piet-certain-remade-noor`, `six_mooring-together`, `six_mooring-together-empty`, `six_mooring-piet-remade`, `six_learn-mooring-piet-full`, `six_learn-mooring-piet-slow`, `six_mooring-foot`, `top_herring`, `top_herring-waits`, `top_mooring-noor`, `top_mooring-noor-wait-c3`, `top_mooring-noor-wait-c5-mem06`, `top_herring-wait-c6-mem06`, `top_mooring-piet`, `heart_mooring-piet`, `rain_leave`, `rain_enter`, `rain_restart`, `rain_off`, `ch3_ship-horn`, `ch3_hum`):
  - **43/43 passed**: 100% byte-for-byte identical `.json` notes, worst audio max abs diff `1.51e-5` (`b_whole`: `2.38e-7`, `top_mooring-piet`: `1.79e-7`).
- **`'piano'` arrangement smoke test**: `piano_ebb_certain` (64 notes), `piano_ebb_remade` (72 notes), and `piano_top_ebb` (475 notes) all rendered with zero errors.

### Whole-tune 625-pulse cues (for later chapters)
- `rehearsal`, `performance`, and `flood` stay untouched (`b_whole`: 2253 notes, 625 pulses).
- When Ebb is later brought into the 625-pulse whole tune, its 36-pulse slot holds V's four sung nines (`C4`, `A3`, `A3`, `G3` over `Am9`, `Fmaj7`, `D6/9`, `G6/9` — 36 pulses total, keeping `44 + 52 + 48 + 48 + 36 + 44 + 40 = 312`, twice plus 1 = `625`). The silent fifth nine belongs to the standalone chapter five cues and the run from the top (`top-ebb`), or in a future whole-tune pass could stand as a stillness hole when Ebb is left.

---

## 3. What I Listened To

Every MP3 in `out/renders-V/` (17 files) was auditioned in full beside `sketch/ebb-V.mp3`, `sketch/ebb-remade-V.mp3`, `sketch/piece-so-far-5-V.mp3`, `sketch/instrument-voice-remade.mp3`, and `sketch/instrument-alto-flute.mp3`:
- **The hum (`band-hum`, `band-humlow`, `band-hum2`) vs. `instrument-voice-remade.mp3`:** Matches the sketch's closed-lips chest-nasal colour across every pitch (`F3` to `E4`) and every speed (`1`, `0.75`, `2/3`). At `rate: 0.75` (`2.67 s`), the native take thins naturally over the exhale with zero pitch-stretch wobble or open-vowel "ooh" tone. In `ebb-held`, the `low_held` `G3` take sounds hushed, warm, and close to the chest without boominess.
- **`ebb-certain.mp3` and `ebb-certain-hold42.mp3`:** Same balance as `ebb-V.mp3` — the hum sits cleanly in front, the felt-muffled marimba ticks quietly underneath in five-against-nine, the wooden alto flute rises gently on every breath-in, and nine 5 drops unmistakably into a hushed bare A–E room space before opening on `E4`. With `hold42: 3`, the 1.2 s pause after pulse 41 feels natural and unhurried before the final flute rise.
  - *Honest difference from `sketch/ebb-V.mp3`:* The sketch mixes synthesized human breath (`synth_human_breath`) directly into the MP3, whereas the game makes breath separately in `play/src/chapter5-air.js` (outside this task). Because of that, the bare engine render has cleaner silence between the marimba strokes in nine 5 (`-10.1 dB` below nines 1–4 vs `-11.55 dB` in the sketch).
- **`ebb-remade.mp3`:** Sunniva and Berit separate cleanly left/right (`-0.15` / `+0.15`), the legato `voice1` glides (`E4 -> C4`, `C4 -> A3`, `D4 -> F#3`, `B3 -> D4`) read smoothly, and the two-thirds slow breaths in nines 2 and 5 match `sketch/ebb-remade-V.mp3`.
- **`learn-ebb-full.mp3`, `learn-ebb-slow.mp3`, `learn-ebb-one-nine.mp3`:** Clean `45 -> 1` and `9 -> 1` joins at both speeds, zero blips, zero pile-ups.
- **`ebb-hum.mp3` and `ebb-hum-loop.mp3`:** Clearly distant and reverberant (`band-humfar`), rises gently out of the corridor over the first four seconds, sits wrong way round (`4` tone / `5` silence), and cuts cleanly without a click when `# music: off` arrives mid-phrase.
- **`top-ebb.mp3`:** Auditioned end to end (`1:44`). The join at `1:21.3` out of Piet's pulse 36 (`cello D3 + horn D4`) straight into Sunniva's `C4` hum and low marimba `A2` is seamless and sits at the right level against his half.
- **All six waits (`wait-full-*`, `wait-empty5-*`, `wait-empty9-*` at `1` and `0.75`):** Total stillness in the room during each 3-second hold, zero clicks, zero chopped hum/flute tails, zero double strikes, and the marimba picks up on the exact next note of its five-pulse cycle.

---

## 4. Minimal Game-Side Patch (`repo/play/src/`) — Current after Second Pass

Five files touched, rebuilt into `repo/play/dist/index.html`. Nothing in `chapter5-air.js`, keys, judging, pictures, or text changed.

1. **`repo/play/src/chapter5-phrase.js`**
   - Line 56 (`constructor`): stores `this.follow = data.follow || null;` so `Phrase5` inside `Top5` follows `top-ebb` without restarting it.
   - Line 111 (`music()`): when `this.last - this.p0 + 1 === 9` and `this.cue === 'learn-ebb'`, passes `{ loop: 9 }` so single-breath rounds (`ebb-one`, `ebb-two`) loop their own nine instead of running into the next nine.
   - Line 112 (`beat()`): reads `this.cue || this.follow`; while `this.waitResume` is active (before `go()`'s returned `heardAt` leaves the speakers), aims at `this.waitResume.at - (this.p - this.p0)` instead of chasing the pre-wait clock; returns `0` while `clock().waiting` is true; otherwise compares `(ck.count - 1 + ck.phase)` (in `'ebb'`) or `(ck.sinceCue + ck.phase)` directly against `this.p - this.p0` without `d - Math.round(d)` modulo wrapping.
   - Line 125 (`update()`): updates `w.sound.memory(this.memory)` whenever `this.cue || this.follow` is active.
   - Lines 129–135 (`go()`): when `this.running` enters a hang (`!this.musicHeld`), clears `this.waitResume`, records `this.hangBreath = H.n` for `full` or `empty` hangs (and `null` for mid-breath hangs), and calls `sc.wait()`; when the hang clears, computes `at = this.hangBreath != null ? this.hangBreath - this.p0 : Math.ceil(this.p - this.p0)`, calls `sc.go({ by: 'pulse', at })`, and stores `{ until: res, at }` in `this.waitResume`. Clamps catch-up to `[-0.65, +0.55] * dt / pace` with `Math.max(0, ...)` so she never steps backward.
   - Lines 143, 166–167 (`finish()`, `mark()`, `leave()`): clears any open `musicHeld`, `hangBreath`, and `waitResume` with `go({ by: 'pulse' })` so a finished, skipped, or left round never leaves the score waiting.
2. **`repo/play/src/chapter5-bed.js`**
   - Line 14 (`BEDS5['ebb-held']`): adds `cue: 'ebb-held'` so lying down plays V's low-held hum (and inherits pulse-grain `wait()`/`go({ by: 'pulse', at })` from `Phrase5`). `ebb-bed` remains without music.
3. **`repo/play/src/chapter5.js`**
   - Line 155 (`BOUTS['ebb-heart']`): adds `cue: 'heart-ebb'` so Ebb by heart plays the `'ebb'` stretch cue and waits if Space is let go.
4. **`repo/play/src/chapter5-top.js`**
   - Lines 40–41 (`Top5.read()`): when `c.stretch` advances past `this.parts` (from `'mooring-piet'` into `'ebb'`), returns `G = this.end + (c.count - 1 + phase) / 2` instead of `null` so `Top.tick()` smoothly hands off to `Top5.finish()` instead of stalling and calling `mute()`.
   - Lines 57–58 (`Top5.finish()`): clears any pending wait at the `mooring-piet -> ebb` seam (`go({ by: 'pulse' })`) and passes `follow: this.full5 ? this.cue5 : null` into `this.inner5` (`Phrase5`). `Top6` and `Top7` inherit this unchanged and continue to override `E.finish` cleanly.
5. **`repo/play/src/chapter5-watched.js`**
   - Line 29 (`ebb-remade` `frame`): gently pulls `S.p` toward `1 + S.ck.sinceCue + S.ck.phase` while `ebb-remade` plays so the dance follows the music's `tempoMap` to the end.
   - Line 46 (`gather()`): passes `{ hold42: 3 }` when starting `ebb-certain` for `ebb-restored`.
   - Lines 52–54 (`watch5On()`): holds `S.t` until `ck.started` (unless skipped) and gently pulls `ebb-restored`'s `S.t` toward `(ck.sinceCue + ck.phase) * SUNG5 + (ck.waitedSeconds || 0)` so the showing stays locked to `ebb-certain` through the 3-pulse hold on her hands and to the end.

---

## 5. Headless Game Runs (flat figure, windowless Chrome)

| Run | Result | `walked by itself` | `errors` | Notes |
|---|---|---:|---:|---|
| Ch 5 whole (`?figure=plain&chapter=5`, `Restore`) | `260s ended at the card \| ebb restore sure 0.9` | `[]` | `[]` | Played `ebb-bed`, `ebb-warped`, `ebb-held`, `ebb-one`, `ebb-two`, `ebb-three`, `ebb-four`, `ebb`, `ebb-six`, `ebb-restored`. |
| Ch 5 whole `TOP=1 LATE=1` (`Restore`) | `394s ended at the card \| ebb restore sure 0.62` | `[]` | `[]` | Hung and recovered cleanly in every round including `ebb-held` (`empty15`), `ebb-one..ebb-six`, and `ebb-top` (`late arrow1 empty6 arrow21 full28 full37`, frames `160..2932`, `114.8 s`). |
| Ch 5 `Remake` (`from=ebb-decision`) | `44s ended at the card \| ebb remake sure 0.9` | `[]` | `[]` | Reached and completed `watch ebb-remade` cleanly. |
| Ch 5 live music & hang probe (`out/work-V/probe5.cjs`) | Passed | — | `[]` | Verified `listCues().pulses === 45` for `learn-ebb`, `ebb-certain`, `ebb-remade`, `ebb-held`, `top-ebb`, `heart-ebb` (`null` for `ebb-hum`), `ebb-held` cue enabled, `ebb-top` `cue5: 'top-ebb', full5: true`, and live hang in `learn-ebb`: `score.wait()` fired on hang, `clock().waiting === true` with `sinceCue` frozen at `1` and `phase: 0` across `1.68 s` while `waitedSeconds` incremented, then `score.go({ by: 'pulse' })` resumed cleanly on Space. |
| Ch 6 run from the top (`from=reeds-asks`, `TOP=1 ONLY=reeds-top`) | `124s ended at reeds-top` (frames `160..3247`, `121.3 s`) | `[]` | `[]` | Completed Laying Out through Ebb on `top-ebb` and handed off cleanly into Reeds (`Phrase6`). |
| Ch 7 run from the top (`from=holding-asks`, `TOP=1 ONLY=holding-top`) | `136s ended at holding-top` (frames `160..3611`, `132.3 s`) | `[]` | `[]` | Completed Laying Out through Ebb on `top-ebb` and handed off cleanly into Reeds (`reeds7`) and the Holding (`Phrase7`). |

---

## 6. Deliverables in `out/renders-V/`

18 MP3 files (`192 kbps`, stereo `44.1 kHz`, all refreshed in the second pass):
- `learn-ebb-full.mp3`, `learn-ebb-slow.mp3`, `learn-ebb-one-nine.mp3`, `learn-ebb-three-waits.mp3`
- `ebb-certain.mp3`, `ebb-certain-hold42.mp3`, `ebb-remade.mp3`
- `ebb-hum.mp3`, `ebb-hum-loop.mp3`, `ebb-held.mp3`
- `top-ebb.mp3`, `heart-ebb.mp3`
- `wait-full-rate1.mp3`, `wait-empty5-rate1.mp3`, `wait-empty9-rate1.mp3`
- `wait-full-rate075.mp3`, `wait-empty5-rate075.mp3`, `wait-empty9-rate075.mp3`

---

## 7. What Was Not Checked or Remains Uncertain

- **Live loudspeaker mix of `chapter5-air.js` breath + Version V music:** Because the headless runs do not capture live WebAudio output with the separate `chapter5-air.js` breath generator mixed in, the exact balance of `chapter5-air.js` breath against the `-21.0 LUFS` Version V cues (especially in nine 5 and during `ebb-held`) should be checked by ear in a live browser play of chapter five.
- **By-heart (`HEART=1`) and `PRESS=1` modes in chapter five:** `ebb-heart` (`heart-ebb`) was verified by offline render and `BOUTS` wiring, not run through a dedicated `HEART=1` browser pass.
- **`ebb-restored` `hold42: 3` visual alignment:** Verified by clock math and offline render timing (`p41` at `16.06 s`, `p42` at `17.66 s`) and by the headless run completing `watch ebb-restored`, without capturing screenshots or live audio video of the 3-pulse floor hold.
- **Bundle size across chapters:** Because `play/src/sound.js` imports `company.js` (which imports `band-company.js`) into the single `dist/app.js` bundle, chapters 1–4 also receive the `+1.14 MB` addition in `dist/app.js` until sample bundles are split per chapter.
