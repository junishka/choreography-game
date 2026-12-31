# Round 7 — Full Return Count After `wait()` / `go()` Under Memory

Baseline snapshot kept untouched at `out/score-round6.js` (main's `repo/score/score.js` before any Round 7 edit). Only files under `repo/score/` were changed (`score.js`, `README.md`, `HANDOFF.md`, `tools/jobs.json`); no sample file was touched.

---

## 1. What Changed (`repo/score/score.js`)

Two small additions (+3/-1 lines total) in `Engine.go` and `Engine.note`:

1. **`Engine.go` (lines 1947–1949):**
   - Right after marking a really-reached wait finished (`w.end = resumeTime; w.dur = resumeTime - w.start; w.resumed = false; w.faded = null;`), stores the end step of the one return count using the **resumed stretch's** `unit`:
     ```js
     w.returnEnd = w.step < l.stretchEnd ? w.step + stretchForStep(l.stretches, w.step).unit * STEPS : l.stopAt;
     ```
   - Using `stretchForStep(l.stretches, w.step).unit` rather than `w.unit` (which belongs to the outgoing stretch for the vamp) ensures that a wait right on a stretch boundary (such as `laying-out` → `rise`, where `unit` changes from 2 to 3, or `herring` → `mooring-noor`, where `unit` changes from 3 to 2) covers the exact one count of the stretch that resumes. When `w.step === l.stretchEnd` (such as `top-herring`'s final Am9 chord), `l.stopAt` covers the ending chord.
   - Early-cancelled waits (`now < w.start - WAIT_MARGIN`, lines 1932–1938) never push `w` onto `l.waits`, so they never create a `returnEnd` window.
   - If two waits follow closely (even on consecutive counts), each pushed entry in `l.waits` keeps its own `[w.step, w.returnEnd)` range.

2. **`Engine.note` (lines 2176–2178):**
   - Checks whether the note is a non-vamp stretch note falling inside any completed wait's return count, and evaluates `m` as `0` there:
     ```js
     const returnFull = !!(l.stretches && !meta?.vamp && l.waits.some((w) => P >= w.step && P < w.returnEnd));
     const { cue } = l, pd = e.pd || (l.stretches ? stretchForStep(l.stretches, P).pd : l.tempoMap ? mapPd(l.tempoMap, P) : l.pd), m = returnFull ? 0 : this.memoryFor(l), long = e.d >= 8, handed = cue.play[v], inst = handed || e.inst || INST[v];
     ```
   - Setting `m = 0` for `returnFull` covers every memory-driven effect on that one count:
     - **Forgetting drop** (line 2188): skipped (`m > 0` is false) for both new onsets from `pulse()` and sustained ties resumed at `w.step` by `resumeTies()`.
     - **Hesitating timing shift** (line 2190): `shift = 0`.
     - **Detuning drift** (line 2211): zero memory detune (`det = detEnd = H * (who.tune + bent)`).
     - **Loudness dimming** (line 2215): full velocity (`1 - .3 * 0 = 1`).
     - **Softened attack in `Rig.playBand` / `playRecording` / `Rig.play`**: new onsets speak with `m = 0` attack, while resumed ties still use their `n.tie` `0.04 s` gentle swell-in.
   - From `P === w.returnEnd` (the first pulse of the next count) onward, `returnFull` is false and forgetting, shift, detune, and dimming work identically to Round 6.
   - Vamp notes (`meta.vamp === true`), unwaited stretch cues (`l.waits` empty), `memory === 0` renders, and all non-stretch cues (`!l.stretches`) are untouched.

### Documentation & jobs updated
- `repo/score/README.md`: updated "Waiting and going on" (line 68) and the `wait()`, `go({ by })` API table row (line 221).
- `repo/score/HANDOFF.md`: added Round 7 entry under "After the listening: what was mended" (line 43).
- `repo/score/tools/jobs.json`: added `top_mooring-noor-wait-c5-mem06` and `top_herring-wait-c6-mem06` (verified through `tools/render-ws.cjs`).

---

## 2. Check 1 — Return-Count Note Exactness at `memory = 0.6` (3 Random Seeds per Count)

Tested every reachable count of `top-mooring-noor` (75 counts: 33 Laying Out + 5 Rise + 13 Herring + 24 Mooring) and `top-herring` (51 counts: 33 Laying Out + 5 Rise + 13 Herring, plus the final ending chord boundary at step 244), waiting in the count before, calling `setMemory(.6)` just before `wait()`, and calling `go()` one count late, across three independent random seeds (`visit = 1, 2, 3`). Tested under **two memory protocols**:
- **Default ramp (`memorySeconds = 1.2`):** literal `setMemory(.6)` right before `wait()` from `memory = 0` (`this.m` ramps to ~0.37–0.43 by `resumeTime`, matching the game's "heard once in three plays" Mooring count 5 E4 drop).
- **Full `0.60` (`memorySeconds = 0.01`):** `setMemory(.6)` reaches full `0.60` immediately before the hold (matching elevated prior memory or multi-count waits, catching every note with `keep < 0.68`).

Every return count's new onsets `(inst, midi, step)` were checked against unwaited `memory = 0`, and its resumed ties `(inst, midi, step)` against waited `memory = 0`.

| Cue | Protocol | Return counts | Total runs (3 seeds) | Before differing counts (runs) | After differing counts (runs) | After max vel err vs unwaited `m=0` | After max cents err vs unwaited `m=0` |
|---|---|---:|---:|---:|---:|---:|---:|
| `top-mooring-noor` | Default ramp (`setMemory(.6)` before wait, `memorySeconds=1.2`) | 75 | 225 | 43/75 (109/225) | **0/75 (0/225)** | `0.00e+00` | `0.0000` |
| `top-mooring-noor` | Full `0.60` on return (`memorySeconds=0.01`) | 75 | 225 | 63/75 (183/225) | **0/75 (0/225)** | `0.00e+00` | `0.0000` |
| `top-herring` | Default ramp (`setMemory(.6)` before wait, `memorySeconds=1.2`) | 51 | 153 | 40/51 (104/153) | **0/51 (0/153)** | `0.00e+00` | `0.0000` |
| `top-herring` | Full `0.60` on return (`memorySeconds=0.01`) | 51 | 153 | 51/51 (147/153) | **0/51 (0/153)** | `0.00e+00` | `0.0000` |

### Per-stretch breakdown of Check 1

| Cue | Stretch | Counts | Ramp: before diff counts (runs) | Ramp: after diff | Full `0.6`: before diff counts (runs) | Full `0.6`: after diff |
|---|---|---:|---:|---:|---:|---:|
| `top-mooring-noor` | `laying-out` | 33 | 26/33 (69/99) | **0/33** | 33/33 (94/99) | **0/33** |
| `top-mooring-noor` | `rise` | 5 | 3/5 (6/15) | **0/5** | 5/5 (15/15) | **0/5** |
| `top-mooring-noor` | `herring` | 13 | 11/13 (29/39) | **0/13** | 13/13 (38/39) | **0/13** |
| `top-mooring-noor` | `mooring-noor` | 24 | 3/24 (5/72) | **0/24** | 12/24 (36/72) | **0/24** |
| `top-herring` | `laying-out` | 33 | 26/33 (69/99) | **0/33** | 33/33 (94/99) | **0/33** |
| `top-herring` | `rise` | 5 | 3/5 (6/15) | **0/5** | 5/5 (15/15) | **0/5** |
| `top-herring` | `herring` | 13 | 11/13 (29/39) | **0/13** | 13/13 (38/39) | **0/13** |

Additional Check 1 details:
- **Reproduced exact game report (`top-mooring-noor`, Mooring count 5):** Under default ramp, before the mend `band-horn` E4 (MIDI 64, step 260, `keep = 0.38`) dropped in **1 of 3 seeds** (`visit = 1`, `-15.72 dB` in 0.4 s); at full `0.60`, it dropped in **3 of 3 seeds** along with the resumed Am9 organ post (`keep = 0.52`, `-24.11 dB` in 0.4 s). After the mend: **0/3 seeds drop any note** in either protocol.
- **Timing check:** Memory shift (`shift`) is strictly `0.0000 ms` on every return count (`vel` error `0.00e+00`, `cents` error `0.0000`). Against an unwaited `m = 0` render, the first onset after a vamp can differ by up to `7.3920 ms` solely because `this.lastMidi[0]` was updated by the vamp's last pitch, which slightly changes the non-memory `habit(0, ...)` wide-reach offset — the exact same behavior as Round 6 at `memory = 0`.
- **Ending chord wait (`top-herring`, step 244 at `m = 0.6`):** `5/5` notes match unwaited `m = 0`.
- **Two consecutive waits close together (`top-mooring-noor`, Mooring c4 then c5 at `m = 0.6`):**
  - Return on c4: before dropped `band-chord:57@256` (leaving only `band-horn:59@256`); after plays both (`band-chord:57@256`, `band-horn:59@256`) matching unwaited `m = 0`.
  - Return on c5: before dropped both `band-horn:64@260` (E4) and the resumed `band-chord:57` tie; after plays all three (`band-horn:64@260`, `band-horn:67@262`, and `band-chord:57` tie) matching `m = 0`.
- **`heart-herring` (count 6) and `heart-mooring-noor` (count 5) at `m = 0.6`:**
  - `heart-herring` c6: before `8/13` notes → after `13/13` notes (`match = true`).
  - `heart-mooring-noor` c5: before `1/3` notes → after `3/3` notes (`match = true`).

---

## 3. Check 2 — Same 126 Return Counts at `memory = 0` (After vs Round 6)

| Cue | Counts tested | Note mismatches | Worst max abs sample diff | Worst RMS diff |
|---|---:|---:|---:|---:|
| `top-mooring-noor` | 75 | **0** | `1.19e-07` (`laying-out c2`) | `2.31e-08` |
| `top-herring` | 51 | **0** | `1.19e-07` (`laying-out c2`) | `2.33e-08` |

Every single count at `memory = 0` is identical in notes and within `1.19e-07` in audio against `out/score-round6.js`.

---

## 4. Check 3 — No Wait at `memory = 0.3, 0.6, 0.9` (After vs Round 6)

| Cue & memory | Notes vs `score-round6.js` | Max abs audio diff | RMS audio diff |
|---|---|---:|---:|
| `top-mooring-noor` (`m=0.3`) | Identical (278) | `1.08e-05` | `2.99e-07` |
| `top-herring` (`m=0.3`) | Identical (251) | `1.18e-05` | `3.84e-07` |
| `learn-mooring-noor` (`m=0.3`) | Identical (36) | `5.36e-06` | `2.37e-08` |
| `learn-herring` (`m=0.3`) | Identical (135) | `1.05e-05` | `3.04e-07` |
| `learn-laying-out` (`m=0.3`) | Identical (88) | `1.07e-05` | `5.83e-07` |
| `top-mooring-noor` (`m=0.6`) | Identical (181) | `7.27e-06` | `1.74e-07` |
| `top-herring` (`m=0.6`) | Identical (163) | `8.58e-06` | `2.27e-07` |
| `learn-mooring-noor` (`m=0.6`) | Identical (23) | `5.72e-06` | `2.35e-08` |
| `learn-herring` (`m=0.6`) | Identical (88) | `7.99e-06` | `1.93e-07` |
| `learn-laying-out` (`m=0.6`) | Identical (53) | `8.58e-06` | `4.07e-07` |
| `top-mooring-noor` (`m=0.9`) | Identical (70) | `8.11e-06` | `7.34e-08` |
| `top-herring` (`m=0.9`) | Identical (64) | `8.11e-06` | `1.03e-07` |
| `learn-mooring-noor` (`m=0.9`) | Identical (9) | `5.96e-06` | `2.20e-08` |
| `learn-herring` (`m=0.9`) | Identical (28) | `7.51e-06` | `1.67e-07` |
| `learn-laying-out` (`m=0.9`) | Identical (24) | `7.87e-06` | `1.09e-07` |

---

## 5. Check 4 — Early Cancel (`go()` Before Hold Reached) at Three Places

Tested calling `wait()` then `go()` before `holdTime - WAIT_MARGIN` at `laying-out c10`, `herring c4`, and `mooring-noor c5`, at both `memory = 0` and `memory = 0.6`:

| Place | Memory | `wait()` / `go()` / `holdAt` (s) | Notes vs unwaited | Max diff vs unwaited | Max diff vs Round 6 |
|---|---:|---|---|---:|---:|
| `laying-out c10` | 0 | 6.710 / 7.010 / 7.260 | Identical | `1.19e-07` | `1.19e-07` |
| `herring c4` | 0 | 36.246 / 36.546 / 36.796 | Identical | `1.19e-07` | `1.19e-07` |
| `mooring-noor c5` | 0 | 50.346 / 50.646 / 50.896 | Identical | `1.19e-07` | `1.19e-07` |
| `laying-out c10` | 0.6 | 6.710 / 7.010 / 7.260 | Identical | `8.58e-06` | `8.64e-06` |
| `herring c4` | 0.6 | 36.246 / 36.546 / 36.796 | Identical | `8.64e-06` | `5.90e-06` |
| `mooring-noor c5` | 0.6 | 50.346 / 50.646 / 50.896 | Identical | `8.64e-06` | `7.99e-06` |

---

## 6. Check 5 — Count After the Return Count at `memory = 0.6`

On **100% of counts** (`75/75` in `top-mooring-noor`, `51/51` in `top-herring`, across both default ramp and full `0.60` protocols and all 3 seeds), the note set on the count immediately following the return count (`[returnEnd, nextCountEnd)`) is **identical** between `out/score-round6.js` and `repo/score/score.js`.

Concrete examples of notes lost to forgetting on that following count in **both** before and after (`visit = 1`):
- **After returning on `mooring-noor` count 1 (count 2 is thinned):** in both before and after (both ramp and full `0.60`), `band-horn` E4 (MIDI 64 at step 248, `keep = 0.35`) is dropped (1 of 2 written notes kept).
- **After returning on `laying-out` count 2 (count 3 is thinned):** under default ramp, `band-marimba` E4 (MIDI 64 at step 10) is dropped in both (1 of 2 kept); under full `0.60`, both `band-marimba` E4 and B4 (steps 10 and 8) are dropped in both (0 of 2 kept).
- **After returning on `laying-out` count 5 (count 6 is thinned):** under default ramp, both `band-marimba` C4 (MIDI 60, step 22) and `band-voice` E5 (MIDI 76, step 20) are dropped in both before and after (4 of 6 kept).

Overall counts where the following count had at least one note thinned (identical in before and after):
- `top-mooring-noor`: `48/75` counts (ramp), `58/75` counts (full `0.60`).
- `top-herring`: `42/51` counts (ramp), `50/51` counts (full `0.60`).

---

## 7. Check 6 — Levels in First 0.4 s and 0.8 s After Return at `memory = 0.6` vs Unwaited `memory = 0`

Note on expected offset: `setMemory(.6)` still leaves the global band room/tone filter (`applyTone` / `setMemoryTone`) at `memory = 0.6` (`dry` ~ `-2.4 dB`, `back` ~ `+2.7 dB`, `tone` low-pass ~ `5 kHz`), so even when 100% of notes sound at full `m = 0` velocity, a return at `m = 0.6` naturally sits ~`1.0–3.0 dB` softer/further off than unwaited `m = 0` (matching the room distance of `memory = 0.6` without pumping the reverb bus).

### Worst cases named (`visit = 1`, stereo RMS vs unwaited `m = 0`)

| Cue & protocol | Scope | Worst 0.4 s: Before → After | Worst 0.8 s: Before → After |
|---|---|---|---|
| `top-mooring-noor` (ramp) | All counts | `mooring-noor c8` (`-16.02`) → `mooring-noor c8` (`-16.02 dB`, empty pulse 14) | `mooring-noor c5` (`-6.12`) → `laying-out c34` (`-3.00 dB`) |
| `top-mooring-noor` (ramp) | Non-empty counts | `mooring-noor c5` (`-15.72`) → `mooring-noor c17` (`-11.94 dB`, horn rest over organ) | `mooring-noor c5` (`-6.12`) → `laying-out c34` (`-3.00 dB`) |
| `top-mooring-noor` (ramp) | Non-rest counts | `mooring-noor c5` (`-15.72`) → `laying-out c20` (`-3.39 dB`) | `mooring-noor c5` (`-6.12`) → `laying-out c34` (`-3.00 dB`) |
| `top-mooring-noor` (full `0.60`) | All counts | `mooring-noor c5` (`-24.11`) → `mooring-noor c8` (`-19.72 dB`, empty pulse 14) | `mooring-noor c14` (`-17.67`) → `laying-out c22` (`-3.98 dB`) |
| `top-mooring-noor` (full `0.60`) | Non-empty counts | `mooring-noor c5` (`-24.11`) → `mooring-noor c17` (`-12.18 dB`, horn rest over organ) | `mooring-noor c14` (`-17.67`) → `laying-out c22` (`-3.98 dB`) |
| `top-mooring-noor` (full `0.60`) | Non-rest counts | `mooring-noor c5` (`-24.11`) → `laying-out c22` (`-5.25 dB`) | `mooring-noor c14` (`-17.67`) → `laying-out c22` (`-3.98 dB`) |
| `top-herring` (ramp) | All counts | `herring c5` (`-5.98`) → `herring c5` (`-5.33 dB`, empty 13th pulse) | `herring c11` (`-3.96`) → `laying-out c34` (`-3.00 dB`) |
| `top-herring` (ramp) | Non-empty counts | `herring c12` (`-4.48`) → `herring c12` (`-3.81 dB`) | `herring c11` (`-3.96`) → `laying-out c34` (`-3.00 dB`) |
| `top-herring` (full `0.60`) | All counts | `herring c5` (`-11.42`) → `herring c5` (`-10.01 dB`, empty 13th pulse) | `laying-out c11` (`-8.57`) → `laying-out c22` (`-3.98 dB`) |
| `top-herring` (full `0.60`) | Non-empty counts | `laying-out c11` (`-10.48`) → `laying-out c22` (`-5.25 dB`) | `laying-out c11` (`-8.57`) → `laying-out c22` (`-3.98 dB`) |

Key improvements on the reported and largest drops:
- **`mooring-noor c5`:** ramp `-15.72 / -6.12 dB` → **`-0.69 / -0.67 dB`**; full `0.60` `-24.11 / -7.59 dB` → **`-1.38 / -1.25 dB`**.
- **`mooring-noor c2`:** full `0.60` `-14.34 / -7.75 dB` → **`-0.37 / -0.11 dB`**.
- **`mooring-noor c14`:** full `0.60` `-15.57 / -17.67 dB` → **`-3.70 / -2.39 dB`**.
- **`mooring-noor c11` / `c17`:** full `0.60` 0.4 s `-20.54` / `-21.94 dB` → **`-9.53` / `-12.18 dB`** (restored organ post under horn rest; 0.8 s **`-2.12` / `-3.21 dB`**).
- **`laying-out c11` / `c15` / `c22`:** full `0.60` 0.4 s `-10.48` / `-7.81` / `-9.31 dB` → **`-3.79` / `-2.40` / `-5.25 dB`** (`laying-out c22` sits on the quiet marimba-only pulse 11 under `5 kHz` memory tone filtering).

### Full level table: `top-mooring-noor` (75 counts, `visit = 1`)

| Stretch | Count | Unwaited `m=0` 0.4s / 0.8s (dB) | Ramp Before diff 0.4s / 0.8s | Ramp After diff 0.4s / 0.8s | Full `0.6` Before diff 0.4s / 0.8s | Full `0.6` After diff 0.4s / 0.8s |
|---|---:|---:|---:|---:|---:|---:|
| `laying-out` | 2/34 | -23.20 / -22.63 | -1.69 / -1.90 | -1.40 / -1.45 | -3.46 / -3.55 | -2.30 / -2.23 |
| `laying-out` | 3/34 | -22.55 / -23.04 | -3.04 / -2.86 | -2.24 / -1.99 | -5.00 / -4.46 | -3.10 / -2.73 |
| `laying-out` | 4/34 | -24.50 / -24.07 | -0.86 / -1.20 | -1.53 / -1.20 | -6.45 / -6.80 | -2.69 / -2.09 |
| `laying-out` | 5/34 | -22.62 / -22.95 | -3.13 / -2.56 | -2.13 / -1.96 | -3.74 / -3.15 | -3.99 / -3.38 |
| `laying-out` | 6/34 | -22.42 / -21.69 | -1.98 / -2.16 | -1.68 / -1.41 | -3.09 / -2.60 | -2.43 / -2.07 |
| `laying-out` | 7/34 | -20.99 / -21.29 | -2.35 / -2.06 | -2.12 / -1.69 | -3.70 / -3.14 | -2.76 / -2.34 |
| `laying-out` | 8/34 | -22.93 / -23.07 | -2.05 / -2.06 | -1.69 / -1.46 | -3.87 / -3.41 | -2.92 / -2.41 |
| `laying-out` | 9/34 | -24.30 / -23.82 | -2.53 / -2.41 | -1.81 / -1.33 | -4.39 / -4.06 | -2.59 / -1.89 |
| `laying-out` | 10/34 | -22.95 / -23.35 | -3.36 / -3.15 | -2.35 / -1.89 | -6.51 / -5.75 | -3.05 / -2.44 |
| `laying-out` | 11/34 | -25.83 / -27.36 | -3.62 / -3.12 | -2.97 / -2.49 | -10.48 / -8.57 | -3.79 / -3.16 |
| `laying-out` | 12/34 | -25.46 / -25.56 | -1.88 / -2.18 | -1.29 / -1.35 | -3.76 / -4.10 | -2.71 / -2.55 |
| `laying-out` | 13/34 | -20.66 / -19.58 | -2.06 / -2.28 | -0.72 / -0.76 | -4.95 / -5.13 | -1.19 / -1.08 |
| `laying-out` | 14/34 | -19.62 / -20.20 | -3.04 / -2.29 | -2.01 / -1.27 | -5.48 / -5.00 | -2.60 / -1.70 |
| `laying-out` | 15/34 | -22.14 / -22.59 | -1.71 / -1.20 | -1.86 / -1.58 | -7.81 / -7.85 | -2.40 / -2.10 |
| `laying-out` | 16/34 | -22.87 / -23.14 | -1.95 / -1.68 | -1.32 / -1.07 | -4.01 / -3.47 | -2.06 / -1.68 |
| `laying-out` | 17/34 | -21.22 / -20.91 | -2.37 / -2.02 | -1.95 / -1.72 | -4.13 / -3.81 | -2.87 / -2.52 |
| `laying-out` | 18/34 | -20.62 / -20.54 | -2.16 / -2.20 | -1.50 / -1.60 | -4.98 / -4.68 | -2.31 / -2.26 |
| `laying-out` | 19/34 | -21.54 / -21.76 | -2.83 / -2.70 | -2.10 / -1.78 | -5.73 / -5.41 | -2.85 / -2.38 |
| `laying-out` | 20/34 | -21.57 / -22.17 | -1.31 / -0.88 | -3.39 / -0.84 | -4.31 / -1.96 | -3.29 / -0.97 |
| `laying-out` | 21/34 | -21.39 / -22.30 | -2.08 / -1.76 | -1.75 / -1.19 | -4.20 / -2.77 | -2.57 / -1.72 |
| `laying-out` | 22/34 | -26.84 / -27.94 | -3.59 / -3.32 | -3.20 / -2.83 | -9.31 / -7.71 | -5.25 / -3.98 |
| `laying-out` | 23/34 | -25.84 / -27.10 | -1.38 / -1.00 | -1.15 / -1.09 | -2.65 / -1.86 | -1.82 / -1.66 |
| `laying-out` | 24/34 | -23.94 / -23.48 | -1.76 / -1.93 | -1.32 / -1.39 | -2.85 / -2.95 | -2.48 / -2.43 |
| `laying-out` | 25/34 | -23.75 / -24.56 | -3.08 / -2.55 | -2.45 / -2.19 | -4.38 / -3.63 | -3.51 / -3.06 |
| `laying-out` | 26/34 | -24.95 / -24.94 | -2.19 / -1.98 | -1.58 / -1.14 | -6.29 / -7.01 | -2.46 / -1.77 |
| `laying-out` | 27/34 | -24.81 / -24.90 | -2.42 / -1.79 | -0.99 / -0.76 | -2.78 / -1.60 | -0.69 / -0.93 |
| `laying-out` | 28/34 | -23.19 / -23.05 | -2.08 / -1.71 | -1.48 / -1.34 | -3.23 / -2.51 | -2.58 / -2.29 |
| `laying-out` | 29/34 | -22.20 / -22.28 | -2.17 / -2.14 | -1.89 / -1.70 | -3.56 / -3.22 | -2.62 / -2.34 |
| `laying-out` | 30/34 | -23.17 / -23.54 | -3.07 / -2.73 | -2.77 / -2.18 | -3.66 / -3.37 | -3.25 / -2.66 |
| `laying-out` | 31/34 | -24.16 / -23.64 | -2.62 / -2.66 | -1.73 / -1.28 | -4.26 / -4.18 | -2.77 / -2.07 |
| `laying-out` | 32/34 | -23.37 / -24.03 | -3.16 / -2.71 | -2.40 / -1.63 | -5.96 / -4.80 | -3.14 / -2.23 |
| `laying-out` | 33/34 | -26.96 / -28.37 | -3.18 / -2.47 | -3.15 / -2.58 | -4.47 / -3.94 | -3.41 / -2.84 |
| `laying-out` | 34/34 | -28.91 / -28.46 | -1.97 / -1.77 | -2.08 / -3.00 | -3.59 / -4.53 | -2.87 / -3.92 |
| `rise` | 1/5 | -25.93 / -25.61 | -1.35 / -1.24 | -0.98 / -1.02 | -2.18 / -1.73 | -1.37 / -1.32 |
| `rise` | 2/5 | -25.07 / -24.42 | -1.43 / -1.35 | -1.51 / -1.12 | -2.17 / -2.43 | -2.00 / -1.45 |
| `rise` | 3/5 | -23.14 / -23.05 | -2.16 / -2.11 | -1.41 / -1.11 | -2.95 / -3.42 | -1.89 / -1.43 |
| `rise` | 4/5 | -23.65 / -23.24 | -1.99 / -1.25 | -1.64 / -1.10 | -6.99 / -7.97 | -2.48 / -1.59 |
| `rise` | 5/5 | -22.54 / -22.80 | -3.00 / -2.60 | -1.44 / -1.12 | -4.46 / -4.41 | -1.99 / -1.49 |
| `herring` | 1/13 | -25.07 / -23.83 | -0.43 / -0.89 | -1.27 / -0.95 | -0.87 / -1.73 | -1.79 / -1.27 |
| `herring` | 2/13 | -23.39 / -23.16 | -0.92 / -0.53 | -1.19 / -1.14 | -1.71 / -1.70 | -1.79 / -1.62 |
| `herring` | 3/13 | -24.19 / -23.74 | -2.57 / -2.77 | -1.42 / -1.37 | -3.66 / -3.58 | -2.21 / -2.03 |
| `herring` | 4/13 | -24.39 / -24.13 | -1.23 / -1.46 | -1.60 / -1.47 | -1.95 / -0.67 | -2.57 / -2.20 |
| `herring` | 5/13 | -36.16 / -26.28 | -5.98 / -1.47 | -5.33 / -1.65 | -11.42 / -2.43 | -10.01 / -2.16 |
| `herring` | 6/13 | -21.91 / -21.92 | -2.07 / -1.95 | -2.01 / -1.88 | -2.73 / -2.43 | -2.74 / -2.51 |
| `herring` | 7/13 | -24.24 / -23.31 | -2.97 / -2.13 | -2.90 / -1.75 | -3.62 / -3.08 | -3.49 / -2.17 |
| `herring` | 8/13 | -22.97 / -23.20 | -2.97 / -1.98 | -2.51 / -1.82 | -3.97 / -2.75 | -3.00 / -2.30 |
| `herring` | 9/13 | -23.65 / -26.22 | -3.06 / -2.97 | -2.96 / -2.60 | -3.56 / -3.43 | -3.57 / -3.11 |
| `herring` | 10/13 | -22.67 / -23.18 | -2.47 / -1.79 | -2.05 / -1.61 | -3.68 / -3.14 | -2.54 / -2.04 |
| `herring` | 11/13 | -22.91 / -23.30 | -3.60 / -3.95 | -2.00 / -1.25 | -5.25 / -4.87 | -2.46 / -1.54 |
| `herring` | 12/13 | -22.35 / -22.56 | -4.09 / -2.68 | -3.31 / -1.81 | -5.18 / -4.02 | -3.86 / -2.13 |
| `herring` | 13/13 | -23.45 / -24.02 | -2.85 / -2.47 | -2.11 / -1.91 | -4.21 / -3.49 | -2.82 / -2.57 |
| `mooring-noor` | 1/24 | -21.47 / -20.84 | -1.85 / -1.84 | -0.71 / -0.94 | -2.98 / -2.66 | -1.32 / -1.30 |
| `mooring-noor` | 2/24 | -22.08 / -22.89 | -1.83 / -1.54 | -0.34 / -0.06 | -14.34 / -7.75 | -0.37 / -0.11 |
| `mooring-noor` | 3/24 | -24.71 / -27.13 | -3.06 / -2.74 | -2.34 / -2.03 | -4.51 / -4.15 | -3.26 / -2.79 |
| `mooring-noor` | 4/24 | -22.28 / -22.15 | -1.47 / -1.64 | -1.11 / -1.23 | -2.56 / -2.66 | -1.76 / -1.50 |
| `mooring-noor` | 5/24 | -22.79 / -23.07 | -15.72 / -6.12 | -0.69 / -0.67 | -24.11 / -7.59 | -1.38 / -1.25 |
| `mooring-noor` | 6/24 | -24.12 / -26.50 | -3.36 / -3.02 | -2.83 / -2.52 | -5.07 / -4.48 | -3.64 / -3.12 |
| `mooring-noor` | 7/24 | -25.00 / -24.09 | -0.58 / -0.19 | -0.55 / -0.25 | -1.54 / -0.67 | -1.24 / -0.57 |
| `mooring-noor` | 8/24 | -30.67 / -24.41 | -16.02 / -2.37 | -16.02 / -1.32 | -19.72 / -3.33 | -19.72 / -1.90 |
| `mooring-noor` | 9/24 | -21.44 / -23.96 | -3.27 / -2.93 | -2.44 / -2.09 | -4.90 / -4.41 | -3.30 / -2.80 |
| `mooring-noor` | 10/24 | -20.82 / -20.94 | -0.77 / -1.09 | -0.83 / -0.83 | -1.57 / -2.01 | -1.76 / -1.49 |
| `mooring-noor` | 11/24 | -27.82 / -24.27 | -8.56 / -2.25 | -8.51 / -2.40 | -20.54 / -3.16 | -9.53 / -2.12 |
| `mooring-noor` | 12/24 | -21.80 / -24.13 | -2.48 / -1.91 | -2.53 / -1.97 | -3.67 / -2.85 | -3.21 / -2.39 |
| `mooring-noor` | 13/24 | -21.47 / -20.84 | -1.48 / -1.52 | -0.82 / -0.60 | -2.03 / -1.95 | -0.76 / -0.20 |
| `mooring-noor` | 14/24 | -22.41 / -22.16 | -3.03 / -2.17 | -2.80 / -1.79 | -15.57 / -17.67 | -3.70 / -2.39 |
| `mooring-noor` | 15/24 | -21.39 / -21.81 | -2.91 / -2.66 | -2.04 / -1.63 | -4.66 / -4.10 | -2.94 / -2.27 |
| `mooring-noor` | 16/24 | -19.62 / -19.53 | -1.21 / -1.15 | -1.13 / -0.80 | -2.84 / -2.78 | -1.82 / -1.25 |
| `mooring-noor` | 17/24 | -26.30 / -23.82 | -12.12 / -3.70 | -11.94 / -2.69 | -21.94 / -5.10 | -12.18 / -3.21 |
| `mooring-noor` | 18/24 | -21.31 / -21.92 | -3.16 / -4.43 | -2.53 / -1.61 | -5.44 / -6.68 | -3.23 / -2.07 |
| `mooring-noor` | 19/24 | -21.61 / -22.18 | -2.49 / -2.23 | -1.68 / -1.30 | -4.04 / -3.13 | -2.50 / -1.84 |
| `mooring-noor` | 20/24 | -22.94 / -22.19 | -2.04 / -1.62 | -1.41 / -1.12 | -2.96 / -5.58 | -2.10 / -1.64 |
| `mooring-noor` | 21/24 | -21.14 / -21.65 | -1.91 / -1.48 | -1.67 / -1.37 | -2.71 / -1.57 | -2.67 / -2.02 |
| `mooring-noor` | 22/24 | -21.05 / -21.59 | -2.42 / -1.40 | -2.11 / -1.60 | -2.89 / -1.88 | -2.87 / -2.16 |
| `mooring-noor` | 23/24 | -30.32 / -25.91 | -8.95 / -3.08 | -8.71 / -1.60 | -9.68 / -3.76 | -8.92 / -2.17 |
| `mooring-noor` | 24/24 | -22.96 / -24.12 | -1.68 / -1.24 | -2.20 / -1.80 | -3.23 / -2.56 | -2.62 / -2.08 |

### Full level table: `top-herring` (51 counts, `visit = 1`)

| Stretch | Count | Unwaited `m=0` 0.4s / 0.8s (dB) | Ramp Before diff 0.4s / 0.8s | Ramp After diff 0.4s / 0.8s | Full `0.6` Before diff 0.4s / 0.8s | Full `0.6` After diff 0.4s / 0.8s |
|---|---:|---:|---:|---:|---:|---:|
| `laying-out` | 2/34 | -23.20 / -22.63 | -1.69 / -1.90 | -1.40 / -1.45 | -3.46 / -3.55 | -2.30 / -2.23 |
| `laying-out` | 3/34 | -22.55 / -23.04 | -3.04 / -2.86 | -2.24 / -1.99 | -5.00 / -4.46 | -3.10 / -2.73 |
| `laying-out` | 4/34 | -24.50 / -24.07 | -0.86 / -1.20 | -1.53 / -1.20 | -6.45 / -6.80 | -2.69 / -2.09 |
| `laying-out` | 5/34 | -22.62 / -22.95 | -3.13 / -2.56 | -2.13 / -1.96 | -3.74 / -3.15 | -3.99 / -3.38 |
| `laying-out` | 6/34 | -22.42 / -21.69 | -1.98 / -2.16 | -1.68 / -1.41 | -3.09 / -2.60 | -2.43 / -2.07 |
| `laying-out` | 7/34 | -20.99 / -21.29 | -2.35 / -2.06 | -2.12 / -1.69 | -3.70 / -3.14 | -2.76 / -2.34 |
| `laying-out` | 8/34 | -22.93 / -23.07 | -2.05 / -2.06 | -1.69 / -1.46 | -3.87 / -3.41 | -2.92 / -2.41 |
| `laying-out` | 9/34 | -24.30 / -23.82 | -2.53 / -2.41 | -1.81 / -1.33 | -4.39 / -4.06 | -2.59 / -1.89 |
| `laying-out` | 10/34 | -22.95 / -23.35 | -3.36 / -3.15 | -2.35 / -1.89 | -6.51 / -5.75 | -3.05 / -2.44 |
| `laying-out` | 11/34 | -25.83 / -27.36 | -3.62 / -3.12 | -2.97 / -2.49 | -10.48 / -8.57 | -3.79 / -3.16 |
| `laying-out` | 12/34 | -25.46 / -25.56 | -1.88 / -2.18 | -1.29 / -1.35 | -3.76 / -4.10 | -2.71 / -2.55 |
| `laying-out` | 13/34 | -20.66 / -19.58 | -2.06 / -2.28 | -0.72 / -0.76 | -4.95 / -5.13 | -1.19 / -1.08 |
| `laying-out` | 14/34 | -19.62 / -20.20 | -3.04 / -2.29 | -2.01 / -1.27 | -5.48 / -5.00 | -2.60 / -1.70 |
| `laying-out` | 15/34 | -22.14 / -22.59 | -1.71 / -1.20 | -1.86 / -1.58 | -7.81 / -7.85 | -2.40 / -2.10 |
| `laying-out` | 16/34 | -22.87 / -23.14 | -1.95 / -1.68 | -1.32 / -1.07 | -4.01 / -3.47 | -2.06 / -1.68 |
| `laying-out` | 17/34 | -21.22 / -20.91 | -2.37 / -2.02 | -1.95 / -1.72 | -4.13 / -3.81 | -2.87 / -2.52 |
| `laying-out` | 18/34 | -20.62 / -20.54 | -2.16 / -2.20 | -1.50 / -1.60 | -4.98 / -4.68 | -2.31 / -2.26 |
| `laying-out` | 19/34 | -21.54 / -21.76 | -2.83 / -2.70 | -2.10 / -1.78 | -5.73 / -5.41 | -2.85 / -2.38 |
| `laying-out` | 20/34 | -21.57 / -22.17 | -1.31 / -0.88 | -3.39 / -0.84 | -4.31 / -1.96 | -3.29 / -0.97 |
| `laying-out` | 21/34 | -21.39 / -22.30 | -2.08 / -1.76 | -1.75 / -1.19 | -4.20 / -2.77 | -2.57 / -1.72 |
| `laying-out` | 22/34 | -26.84 / -27.94 | -3.59 / -3.32 | -3.20 / -2.83 | -9.31 / -7.71 | -5.25 / -3.98 |
| `laying-out` | 23/34 | -25.84 / -27.10 | -1.38 / -1.00 | -1.15 / -1.09 | -2.65 / -1.86 | -1.82 / -1.66 |
| `laying-out` | 24/34 | -23.94 / -23.48 | -1.76 / -1.93 | -1.32 / -1.39 | -2.85 / -2.95 | -2.48 / -2.43 |
| `laying-out` | 25/34 | -23.75 / -24.56 | -3.08 / -2.55 | -2.45 / -2.19 | -4.38 / -3.63 | -3.51 / -3.06 |
| `laying-out` | 26/34 | -24.95 / -24.94 | -2.19 / -1.98 | -1.58 / -1.14 | -6.29 / -7.01 | -2.46 / -1.77 |
| `laying-out` | 27/34 | -24.81 / -24.90 | -2.42 / -1.79 | -0.99 / -0.76 | -2.78 / -1.60 | -0.69 / -0.93 |
| `laying-out` | 28/34 | -23.19 / -23.05 | -2.08 / -1.71 | -1.48 / -1.34 | -3.23 / -2.51 | -2.58 / -2.29 |
| `laying-out` | 29/34 | -22.20 / -22.28 | -2.17 / -2.14 | -1.89 / -1.70 | -3.56 / -3.22 | -2.62 / -2.34 |
| `laying-out` | 30/34 | -23.17 / -23.54 | -3.07 / -2.73 | -2.77 / -2.18 | -3.66 / -3.37 | -3.25 / -2.66 |
| `laying-out` | 31/34 | -24.16 / -23.64 | -2.62 / -2.66 | -1.73 / -1.28 | -4.26 / -4.18 | -2.77 / -2.07 |
| `laying-out` | 32/34 | -23.37 / -24.03 | -3.16 / -2.71 | -2.40 / -1.63 | -5.96 / -4.80 | -3.14 / -2.23 |
| `laying-out` | 33/34 | -26.96 / -28.37 | -3.18 / -2.47 | -3.15 / -2.58 | -4.47 / -3.94 | -3.41 / -2.84 |
| `laying-out` | 34/34 | -28.91 / -28.46 | -1.97 / -1.77 | -2.08 / -3.00 | -3.59 / -4.53 | -2.87 / -3.92 |
| `rise` | 1/5 | -25.93 / -25.61 | -1.35 / -1.24 | -0.98 / -1.02 | -2.18 / -1.73 | -1.37 / -1.32 |
| `rise` | 2/5 | -25.07 / -24.42 | -1.43 / -1.35 | -1.51 / -1.12 | -2.17 / -2.43 | -2.00 / -1.45 |
| `rise` | 3/5 | -23.14 / -23.05 | -2.16 / -2.11 | -1.41 / -1.11 | -2.95 / -3.42 | -1.89 / -1.43 |
| `rise` | 4/5 | -23.65 / -23.24 | -1.99 / -1.25 | -1.64 / -1.10 | -6.99 / -7.97 | -2.48 / -1.59 |
| `rise` | 5/5 | -22.54 / -22.80 | -3.00 / -2.60 | -1.44 / -1.12 | -4.46 / -4.41 | -1.99 / -1.49 |
| `herring` | 1/13 | -25.07 / -23.83 | -0.43 / -0.89 | -1.27 / -0.95 | -0.87 / -1.73 | -1.79 / -1.27 |
| `herring` | 2/13 | -23.39 / -23.16 | -0.92 / -0.53 | -1.19 / -1.14 | -1.71 / -1.70 | -1.79 / -1.62 |
| `herring` | 3/13 | -24.19 / -23.74 | -2.57 / -2.77 | -1.42 / -1.37 | -3.66 / -3.58 | -2.21 / -2.03 |
| `herring` | 4/13 | -24.39 / -24.13 | -1.23 / -1.46 | -1.60 / -1.47 | -1.95 / -0.67 | -2.57 / -2.20 |
| `herring` | 5/13 | -36.16 / -26.28 | -5.98 / -1.47 | -5.33 / -1.65 | -11.42 / -2.43 | -10.01 / -2.16 |
| `herring` | 6/13 | -21.91 / -21.92 | -2.07 / -1.95 | -2.01 / -1.88 | -2.73 / -2.43 | -2.74 / -2.51 |
| `herring` | 7/13 | -24.24 / -23.31 | -2.97 / -2.13 | -2.90 / -1.75 | -3.62 / -3.08 | -3.49 / -2.17 |
| `herring` | 8/13 | -22.97 / -23.20 | -2.97 / -1.98 | -2.51 / -1.82 | -3.97 / -2.75 | -3.00 / -2.30 |
| `herring` | 9/13 | -23.65 / -26.22 | -3.06 / -2.97 | -2.96 / -2.60 | -3.56 / -3.43 | -3.57 / -3.11 |
| `herring` | 10/13 | -22.67 / -23.18 | -2.47 / -1.79 | -2.05 / -1.61 | -3.68 / -3.14 | -2.54 / -2.04 |
| `herring` | 11/13 | -22.91 / -23.27 | -3.60 / -3.96 | -2.00 / -1.27 | -5.25 / -4.88 | -2.46 / -1.55 |
| `herring` | 12/13 | -22.10 / -22.12 | -4.48 / -3.78 | -3.81 / -2.36 | -5.84 / -4.84 | -4.34 / -2.68 |
| `herring` | 13/13 | -22.72 / -23.27 | -3.42 / -3.67 | -2.01 / -1.26 | -5.20 / -4.82 | -2.57 / -1.58 |

---

## 8. Check 7 — Sample Files Unchanged (SHA-256)

All four sample files are byte-for-byte identical before and after:
- `repo/score/samples/band.js`: `5f2450b9000a201469acb2529a23a6be7b1b6214fba8a5d54317d1686f887a36`
- `repo/score/samples/band-company.js`: `6966f403b466f3ffb64947ccbd1bbe6ebb395d521b09f969739f51b27cfab0c7`
- `repo/score/samples/chapter1.js`: `fb65648fcaac51dcf4588da616cd3f6c1ff6bedc1aed2d49cde425c7f972cb36`
- `repo/score/samples/company.js`: `c9876467a553bb8b939621ead60c78f695622777da02f20c856c6f24da7afced`

---

## 9. Listening Check (`out/round7/mooring-c5-*.mp3`)

Listened in full to `mooring-c5-ramp-before.mp3` vs `mooring-c5-ramp-after.mp3` and `mooring-c5-full-before.mp3` vs `mooring-c5-full-after.mp3`:
- **Ramp (`memorySeconds = 1.2`, `visit = 1`):** before, at `0:02.8` the Am9 vamp releases into 0.4 s of weak organ alone with the horn's E4 missing before G4 pops in at `0:03.2`; after, the horn E4 speaks immediately on the beat at `0:02.8` over the softly resumed Am9 organ post, then steps cleanly into G4.
- **Full `0.60` (`memorySeconds = 0.01`, `visit = 1`):** before, both the horn E4 and the resumed Am9 organ post are dropped, leaving 0.4 s of near silence until G4 enters dry; after, both horn E4 and Am9 organ return together cleanly on the beat with no click or hesitation.

---

## 10. What Was Not Checked or Could Differ

- **Global room/tone bus during the return count:** `applyTone()` / `setMemoryTone()` still reflects the active `memory` value (~0.4–0.6) during the return count rather than snapping the master dry/wet/low-pass bus to `0` for one count and back; this avoids audible reverb pumping, and means the return count sounds full in notes, velocity, tuning, and timing while sitting in the same ~1–2 dB distant room tone as the surrounding `memory = 0.6` passage.
- **Live game playback:** all checks were run offline (`renderOffline` / `render-ws.cjs`) through the shared headless browser, not inside a live interactive playthrough of `play/src/`.
- **Seeds 2 and 3 note-only runs:** for `visit = 2` and `visit = 3` in Check 1, `renderOffline` was run at `22050 Hz` (identical `0.0986848 s` scheduler step to `44100 Hz`) with `recordings: null` to keep total runtime reasonable; `visit = 1` ran all 126 counts × 2 protocols × 2 engines at full `44100 Hz` with all samples loaded, and `Engine.note`'s forgetting/vel/timing logic does not depend on `recordings` for stretch cues (none use `optional`).
- **`go({ by: 'pulse' })` and `'piano'` arrangement at `memory = 0.6`:** `returnFull` keys strictly off `w.step` and `w.returnEnd` and applies identically to `'piano'` and `by: 'pulse'`, though all 756 sweep runs tested `'band'` and default `by: 'count'`.
- **Early cancel inside the 0.25 s lookahead window:** Check 4 tested early cancels with `go()` at `holdAt - 0.25 s` (well before `WAIT_MARGIN = 0.05 s`); cancelling inside the final `0.05–0.25 s` lookahead window where notes at `holdStep` were already scheduled and rolled back by `wait()` was not separately re-tested at `m = 0.6`, though the Round 7 edit adds zero code to the early-cancel path.
