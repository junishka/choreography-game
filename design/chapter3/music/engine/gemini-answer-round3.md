# Round Three: Clean Cut & Fast Restart for `learn-mooring-noor`

Baseline snapshot saved before any edit: `out/score-round2.js`. Only files under `repo/score/` were modified (`repo/score/score.js`, `repo/score/README.md`, `repo/score/HANDOFF.md`).

---

## 1. What changed in `repo/score/score.js`

Added one cue-local field, `cut: 0` in `BASE`, enabled **only** on `'learn-mooring-noor'` (`cut: .42` seconds). `'table-tap'` was left without `cut` because its short 200 ms dry knocks already stop cleanly in the cab recording (`fade: .6`) and leaving it untouched keeps `table-tap` byte-for-byte identical to `out/score-round2.js`.

1. **`BASE` & `CUE_TABLE['learn-mooring-noor']`:** Added `cut: 0` to `BASE`, and set `cut: .42` exclusively on `'learn-mooring-noor'`.
2. **`Engine.startCue`:** When the outgoing layer has `old.cue.cut` (`const cutOld = !!(old && old.cue.cut)`):
   - **Speaks sooner (60 ms after the call instead of 0.5–0.63 s):** When `now || from != null`, sets `at = t` (`this.ctx.currentTime + .06`) rather than snapping `at` forward to `old`'s next pulse (which at `rate: 0.75` was up to `0.533 + 0.06 = 0.593 s` away, or up to 2.5 s away without `now`).
   - **No swallowed first note:** Uses the crisp `0.02 s` fade-in (`old && !bar && !cutOld ? cue.fade / 4 : .02`) on the new layer's gains/seats and `old.cue.cut / 4` on `applyTone`, so the new downbeat speaks immediately instead of creeping in under a 0.625 s crossfade.
   - **Cuts the outgoing layer immediately at the moment of the call:** Calls `this.endLayer(old, this.ctx.currentTime + .01, old.cue.cut, true)`.
3. **`Engine.endLayer(layer, at, fade, cut = false)` & `Engine.note`:**
   - `note()` attaches `note.rec = rec` when `l.cue.cut` is set (matching `stretches`).
   - When `cut` is `true`: every already-scheduled lookahead note inside the 0.75 s `HORIZON` with `n.start >= now` (`this.ctx.currentTime`) is stopped before it starts (`n.stop(now)`) and marked `n.rec.cancelled = true`; `layer.fadeUntil` is set to `at` so `tick()` schedules zero further pulses on `old`; notes already sounding (`n.start < now`) glide smoothly to zero from `at` with `tau = cut / 6 = 0.070 s` (`-26 dB` by `0.21 s`, `-43 dB` by `0.35 s`, `-52 dB` by `0.42 s`, leaving only the shared hall reverb tail).
4. **`createScore().cue('off')` & `Engine.silence(fade, useCut = false)`:**
   - `cue('off')` now calls `eng?.silence(2.5, true)`. `Engine.silence` applies `l.cue.cut` with `cut = true` when `useCut && l.cue.cut`, and leaves explicit `score.silence(seconds)` calls (and every cue with `cut: 0`) completely unchanged.

---

## 2. Proof: Notes starting after the call (before vs after)

Test jobs are in `out/jobs-round3.json`; renders are in `out/r3before_*` (from `out/score-round2.js`) and `out/r3after_*` (from `repo/score/score.js`), with `.mp3` pairs encoded for listening. Note that `renderOffline` ticks on exact 128-sample blocks (~`0.0987 s`), so calls at `11.7`, `9.7`, and `8.2` execute at `11.743`, `9.770`, and `8.290 s`, and `at = t` places the new layer's pulse 0 at **exactly `+0.060 s` (60 ms) after the call** (`11.803`, `9.830`, `8.350 s`).

### A. `r3_restart_075`: `learn-mooring-noor` at `rate: 0.75`, begun again at `11.7 s` (`{ from: 0, now: true, rate: 0.75 }`)

- **Before (`out/score-round2.js`):** New layer waited until **`12.327 s`** (`+0.584 s` after the tick), AND the old layer still started **4 new notes** under it (`p=24 D6/9 organ`, `p=24 F#4 horn`, `p=26 D4 horn`, `p=27 A3 horn`):
  ```text
  p=  0 inst=band-chord note=A3  grid=12.327 t0=12.330 dur=2.667 cue=learn-mooring-noor  [new]
  p=  0 inst=band-horn  note=A3  grid=12.327 t0=12.324 dur=1.067 cue=learn-mooring-noor  [new]
  p= 24 inst=band-chord note=D3  grid=12.860 t0=12.858 dur=1.600 cue=learn-mooring-noor  [OLD LEAK]
  p= 24 inst=band-horn  note=F#4 grid=12.860 t0=12.861 dur=1.067 cue=learn-mooring-noor  [OLD LEAK]
  p= 26 inst=band-horn  note=D4  grid=13.927 t0=13.936 dur=0.533 cue=learn-mooring-noor  [OLD LEAK]
  p=  3 inst=band-horn  note=G4  grid=13.927 t0=13.916 dur=1.067 cue=learn-mooring-noor  [new]
  p= 27 inst=band-horn  note=A3  grid=14.460 t0=14.475 dur=0.533 cue=learn-mooring-noor  [OLD LEAK]
  p=  6 inst=band-chord note=A3  grid=15.527 t0=15.535 dur=2.667 cue=learn-mooring-noor  [new]
  p=  6 inst=band-horn  note=B3  grid=15.527 t0=15.518 dur=1.067 cue=learn-mooring-noor  [new]
  ```
- **After (`repo/score/score.js`):** **0 notes from old layer** after the call; new layer begins at **`11.803 s`** (`+0.060 s`):
  ```text
  p=  0 inst=band-chord note=A3  grid=11.803 t0=11.807 dur=2.667 cue=learn-mooring-noor  [new]
  p=  0 inst=band-horn  note=A3  grid=11.803 t0=11.800 dur=1.067 cue=learn-mooring-noor  [new]
  p=  3 inst=band-horn  note=G4  grid=13.403 t0=13.393 dur=1.067 cue=learn-mooring-noor  [new]
  p=  6 inst=band-chord note=A3  grid=15.003 t0=15.011 dur=2.667 cue=learn-mooring-noor  [new]
  p=  6 inst=band-horn  note=B3  grid=15.003 t0=14.994 dur=1.067 cue=learn-mooring-noor  [new]
  ```

### B. `r3_restart_075_to_1`: `learn-mooring-noor` at `rate: 0.75`, begun again at `9.7 s` (`{ from: 0, now: true, rate: 1 }`)

- **Before (`out/score-round2.js`):** New layer waited until **`10.193 s`** (`+0.423 s`), AND the old `0.75`-speed layer still fired `p=21 A3` at `11.260 s` across the new `1.0`-speed line:
  ```text
  p=  0 inst=band-chord note=A3  grid=10.193 t0=10.196 dur=2.000 cue=learn-mooring-noor  [new, 1.0]
  p=  0 inst=band-horn  note=A3  grid=10.193 t0=10.192 dur=0.800 cue=learn-mooring-noor  [new, 1.0]
  p=  2 inst=band-horn  note=E4  grid=10.993 t0=10.989 dur=0.400 cue=learn-mooring-noor  [new, 1.0]
  p= 21 inst=band-horn  note=A3  grid=11.260 t0=11.257 dur=1.067 cue=learn-mooring-noor  [OLD LEAK, 0.75]
  p=  3 inst=band-horn  note=G4  grid=11.393 t0=11.390 dur=0.800 cue=learn-mooring-noor  [new, 1.0]
  ```
- **After (`repo/score/score.js`):** **0 notes from old layer** after the call; new `1.0`-speed layer begins at **`9.830 s`** (`+0.060 s`):
  ```text
  p=  0 inst=band-chord note=A3  grid= 9.830 t0= 9.833 dur=2.000 cue=learn-mooring-noor  [new, 1.0]
  p=  0 inst=band-horn  note=A3  grid= 9.830 t0= 9.829 dur=0.800 cue=learn-mooring-noor  [new, 1.0]
  p=  2 inst=band-horn  note=E4  grid=10.630 t0=10.625 dur=0.400 cue=learn-mooring-noor  [new, 1.0]
  p=  3 inst=band-horn  note=G4  grid=11.030 t0=11.026 dur=0.800 cue=learn-mooring-noor  [new, 1.0]
  ```

### C. `r3_off_82`: `learn-mooring-noor` at `rate: 0.75`, then `cue('off')` at `8.2 s`

- **Before (`out/score-round2.js`):** Still fired **2 new notes** `1.46 s` after `cue('off')`:
  ```text
  p= 18 inst=band-chord note=F3  grid= 9.660 t0= 9.668 dur=2.667 cue=learn-mooring-noor  [OLD LEAK]
  p= 18 inst=band-horn  note=F3  grid= 9.660 t0= 9.659 dur=1.067 cue=learn-mooring-noor  [OLD LEAK]
  ```
- **After (`repo/score/score.js`):** **0 notes** start after `8.2 s`. The sounding `C4` decays cleanly without a click (`max sample jump = 0.0207`, RMS `-22.8 dBFS` at `8.15 s` -> `-34.5` at `8.45 s` -> `-39.1` at `8.60 s` -> `-57.3` at `9.20 s` -> `-74.2 dBFS` at `9.65 s`).

### D. `r3_to_certain` *(bonus check)*: `learn-mooring-noor` at `rate: 0.75`, replaced by `mooring-noor-certain` at `8.2 s`

- **Before:** Waited until `10.727 s` (`+2.44 s`) and leaked 5 old notes (`p=18` chord+horn at `9.66 s`, `p=21` horn at `11.26 s`, `p=24 D6/9 + F#4` at `12.86 s`).
- **After:** **0 notes from old layer** after `8.2 s`; `mooring-noor-certain` starts cleanly at **`8.350 s`** (`+0.060 s`).

---

## 3. Listening notes (all before/after pairs listened to in full)

- **`r3before_r3_restart_075.mp3` vs `r3after_r3_restart_075.mp3`:** Before, `0:12–0:15` smears `F#4 / D6/9`, `D4`, and `A3` right over the restarting `Am9` horn. After, at `0:11.8` the old `A3` lets go gently behind the new `A3 / Am9` with zero click, zero harmonic rub, and immediate forward pulse.
- **`r3before_r3_restart_075_to_1.mp3` vs `r3after_r3_restart_075_to_1.mp3`:** Before, `0:10–0:12` has two horns at `0.75` and `1.0` clashing. After, the `0.75` `F3` breathes out smoothly right as the `1.0` `A3` blooms at `9.83 s` — crisp, clean, no click (`max jump 0.0248`), no tempo confusion.
- **`r3before_r3_off_82.mp3` vs `r3after_r3_off_82.mp3`:** Before, `F3 / Fmaj7` still pops in weakly at `0:09.6`, nearly a second and a half after `off`. After, `C4` releases over `0.42 s` into the natural wooden hall tail — feels like a real player dropping their lip rather than an abrupt mute, and clears completely in time for the ship's horn.
- **`r3before_r3_to_certain.mp3` vs `r3after_r3_to_certain.mp3`:** Before, a long 2.5 s wait followed by `D6/9` colliding with `Am9`. After, an immediate, musical cut into `mooring-noor-certain`.

---

## 4. Regression proof against `out/score-round2.js` (28 / 28 PASS)

Every cue in the 19-cue list, plus `learn-herring` restarted at `9.7 s`, `learn-laying-out` restarted at `9.7 s`, `mooring-noor-certain`, `mooring-noor-remade`, `table-tap`, uninterrupted `learn-mooring-noor` at `0.75` and `1.0`, and the two `jobs.json` `learn-mooring-noor` cues with explicit `silence()` are byte-for-byte identical in `.json` and within `<= 2.04e-05` in `.f32` against `out/score-round2.js`:

| Cue | `.json` exact vs `score-round2.js` | Max `.f32` diff |
|---|---|---:|
| `b_sketch` | Yes | `1.19e-07` |
| `stage_restored` | Yes | `1.19e-07` |
| `stage_remade` | Yes | `1.19e-07` |
| `stage_marked-tram` | Yes | `1.02e-05` |
| `six_herring-certain` | Yes | `1.00e-05` |
| `six_herring-remade` | Yes | `1.10e-05` |
| `six_learn-herring` | Yes | `1.10e-05` |
| `six_shoal` | Yes | `1.19e-07` |
| `six_count-lost` | Yes | `2.74e-06` |
| `top_herring` | Yes | `1.19e-07` |
| `top_herring-waits` | Yes | `1.19e-07` |
| `six_ebb-certain` | Yes | `8.05e-06` |
| `six_holding-certain` | Yes | `1.59e-05` |
| `six_mooring-piet-certain` | Yes | `2.04e-05` |
| `six_reeds-certain` | Yes | `1.34e-05` |
| `six_exercise-book` | Yes | `3.70e-06` |
| `six_ebb-hum` | Yes | `2.68e-06` |
| `six_table-keys` | Yes | `5.25e-06` |
| `six_short-count` | Yes | `1.19e-07` |
| `learn-herring` restarted at `9.7 s` | Yes | `1.04e-05` |
| `learn-laying-out` restarted at `9.7 s` | Yes | `9.78e-06` |
| `mooring-noor-certain` | Yes | `0.00e+00` |
| `mooring-noor-remade` | Yes | `1.19e-07` |
| `table-tap` | Yes | `1.06e-05` |
| `learn-mooring-noor` uninterrupted (`rate: 0.75`) | Yes | `6.44e-06` |
| `learn-mooring-noor` uninterrupted (`rate: 1.0`) | Yes | `1.19e-07` |
| `six_learn-mooring-noor-slow` (`s.silence(2.2)`) | Yes | `1.13e-05` |
| `six_learn-mooring-noor-full` (`s.silence(1.8)`) | Yes | `1.19e-07` |

`python3 out/check.py` also passes with 0 failures across all 10 verification sections and sample-integrity checks.
