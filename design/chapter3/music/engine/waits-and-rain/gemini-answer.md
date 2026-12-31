# Round 6 — Two Mends in `repo/score/score.js`

Baseline snapshot kept untouched at `out/score-round5.js` (main's `repo/score/score.js` before any Round 6 edits). Only files under `repo/score/` were changed (`score.js`, `README.md`, `HANDOFF.md`, `tools/jobs.json`); no sample file was touched.

Four short deliverable recordings are in `out/round6/`:
- `mooring-count3-before.mp3` (`.f32`, `.json`) — `top-mooring-noor` waiting after Mooring count 2 and returning on count 3, before the mend
- `mooring-count3-after.mp3` (`.f32`, `.json`) — the same return after Mend 1
- `rain-leave-before.mp3` (`.f32`, `.json`) — 9.0 s slice (`11.0–20.0 s`) of leaving `learn-herring-rain` (`cut: 0.42`) to `rain-square` at `+3.5 s` plus a duplicate `rain-square` at `+4.2 s`, before the mend
- `rain-leave-after.mp3` (`.f32`, `.json`) — the same transition after Mend 2

---

## 1. What changed, by function and line (`repo/score/score.js`)

### Mend 1 — Resuming tied sustained notes on `wait()` / `go()` in stretch cues
1. **`Rig.playBand` (lines 1107–1118):**
   - Added optional `n.tie` and `n.offset` handling (completely inactive when `n.tie` is falsy, leaving normal notes unchanged).
   - Selects the exact same recorded take via `n.full` (original written duration), seeks inside the take to `take.from + offSec * rate` where `offSec = clamp(n.offset, 0, Math.max(0, take.dur - Math.min(n.dur, .35) - .05))`, and opens softly (`openTau = .04 s`) with `setTargetAtTime(peak, n.t, .04)` so there is no re-attack or click and the tie crossfades cleanly against the vamp's `fadeAt(resumeTime, .025)`.
   - Uses `remTake = take.dur - offSec` for `whole`, so notes cut before the end of the take still release cleanly at `relAt = Math.max(n.t + .02, n.t + n.dur - .035)` while fade-ending takes and notes whose remaining written length reaches the end of the take play out naturally.
   - Added `unfade(at)` to the returned note handle to restore the scheduled release envelope if a pending `wait()` is cancelled before `holdTime`.
2. **`Rig.playRecording` (lines 1136–1143) and `Rig.play` (lines 1436–1453, 1593):**
   - Added matching `n.tie` / `n.offset` soft re-entry (`open = .04` in `playRecording`, `A = .12` -> `A/3 = .04` in `Rig.play`) and `unfade(at)` so `'piano'` arrangement and synthesised fallback handle ties and early `go()` cancellation identically without error.
3. **`Engine.wait` (lines 1894–1927) and `Engine.go` (lines 1929–1951):**
   - `wait()` records notes whose fade was scheduled at `holdTime` into `w.faded`.
   - `go()` calls `n.unfade?.(w.start)` on `w.faded` in the early-cancel branch (`now < w.start - WAIT_MARGIN`), and marks `w.resumed = false` before pushing a finished wait onto `l.waits`.
   - Neither `wait()`, `go()`, `timeAt()`, `stretchClockInfo()`, `emit()`, nor `onCount()` alters any clock arithmetic (`holdMs`, `resumeMs`, `waitedSeconds`, `count`, `countHeardAt` are sample-identical).
4. **`Engine.resumeTies` (new method, lines 1953–1968) and `Engine.tick` (line 2124):**
   - Right before `this.pulse(l, l.next++, now)` in `tick()`, if `l.stretches` has any completed wait `w` with `!w.resumed && w.step === l.next`, marks `w.resumed = true` and calls `this.resumeTies(l, w.step, this.timeAt(l, w.step), now)`.
   - `resumeTies()` scans earlier piece steps `Q` (up to 64 steps / 32 pulses back, aligned to `STEPS`) in `writtenStretch(l, 0, Q)`. It skips struck instruments (`e.ring`, `band-marimba`, `marimba`, `piano`), computes `startSec`, `origDur = e.sec ?? e.d * sQ.pd`, and `rem = startSec + origDur - tH` using unwaited `pieceSecAt()`. For any note with `rem > 0.08 s`, it calls `this.note()` with `sec: rem`, `full: origDur`, `offset: Math.max(0, tH - startSec)`, `tie: true`, `start: false`, `free: true`, `pd: sQ.pd`, and `meta = { pieceStep: step, stretch: sH.id, tie: true, origStep: Q, origK: k }`.
   - Because it inspects `writtenStretch()` generically, it works automatically on `top-herring`, `top-mooring-noor`, `heart-*`, and any future `top-*` stretch cue on every count.
5. **`Engine.note` (lines 2175–2223):**
   - Uses `hP = meta?.origStep ?? P` and `hK = meta?.origK ?? k` for deterministic memory/density filtering, tuning drift, velocity humanization, and sample seed so resumed ties obey the same thinning/memory state and tuning as the note they came from.
   - When `e.tie` is true, sets `shift = 0` and `body = 0` (landing cleanly at `resumeTime`) without mutating `this.lastMidi` or `this.ruth`, passes `full`, `offset`, and `tie` to `this.rig.play()`, and marks `rec.tie = true` on the note log.

### Mend 2 — Continuous bed handoff across cues (general rule, not rain-specific)
1. **`Engine.startCue` (line 1716):**
   - Passes `old` into `this.startBed(layer, old)` before `endLayer(old, ...)`.
2. **`Engine.makeBedPart` (new method, lines 1742–1772) and `Engine.startBed` (lines 1773–1784):**
   - Splits `layer.bed` from one shared bus into per-ingredient parts (`layer.bed = { parts: {} }`) for `k` in `['bed', 'tram', 'rain', 'people']`. Each ingredient gets its own `bus` into `rig.dry` and `rig.wetIn` with the exact same filters, panning, gains, and `tau = 1.8 s` fade-in as before (linear sum, mathematically identical on single cues).
   - When a new cue requests ingredient `k` and `old` has an active, already-started part `old.bed.parts[k]` (`old.end === Infinity && old.endSilenceAt == null && prev.t0 <= now + .02`), `startBed()` removes it from `old.bed.parts` and attaches it directly to `layer.bed.parts[k]`. If the requested level is unchanged (`Math.abs(want - prev.cur) <= 1e-4`), `prev.bus.gain` is not touched at all; if the level differs, it glides smoothly (`tau = 0.25 s`) to `want / prev.base`.
   - Any ingredient not requested by the new cue stays on `old.bed.parts` and fades out with `old` (for example, `learn-herring-rain`'s `people: 0.7` fades out in `0.42 s` when leaving to `rain-square`, while `rain: 1` carries straight across).
3. **`Engine.endLayer` (line 1799) and `Engine.tick` (lines 2117, 2129):**
   - Updated ending fade, ending silence, and layer reaping to iterate `Object.values(layer.bed.parts)` so transferred parts are never cut, stopped, or disconnected when the old layer is reaped.
4. **Already-playing duplicate cue check (`api.cue`, line 2370, unchanged):**
   - `if (wanted?.id === k && opts.from == null && ended !== k) return k;` already guarantees calling `cue('rain-square')` while `rain-square` is playing is a complete no-op.

### Documentation & jobs updated
- `repo/score/README.md`: updated "Waiting and going on", API row for `wait()`/`go()`, cue table rows for `rain-square` and `learn-herring-rain`, and the cue-fields note on per-part bed continuation.
- `repo/score/HANDOFF.md`: added Round 6 summary under "After the listening: what was mended" and aligned the `cut: .42` note.
- `repo/score/tools/jobs.json`: added `top_mooring-noor`, `top_mooring-noor-wait-c3`, `rain_leave`, `rain_enter`, `rain_restart`, and `rain_off`.

---

## 2. Fault 1 Proof — Every Count of `top-mooring-noor` and `top-herring`

For every reachable hold boundary (75 counts in `top-mooring-noor`, 51 counts in `top-herring`), the test script (`out/round6/probe.cjs`) calls `wait()` inside the previous count, lets the vamp hold, calls `go()` to resume on the target count, and compares stereo RMS in the first **0.4 s** and **0.8 s** after `resumeTime` against the exact same step in an unwaited render.

### Summary & invariant checks
- **Clock identity (before vs after across all 126 counts):** maximum difference across `holdMs`, `resumeMs`, `waitedSec`, `clkCount`, and `clkCountHeardAt` = **`0.000000000`** (zero samples changed).
- **Clicks (`maxStep` sample-to-sample delta in ±50 ms around `resumeTime`):** before max `0.01490`, after max `0.01500` (no clicks; clean `0.04 s` swell-in against `0.025 s` vamp release).
- **Double-sounding:** zero counts double-strike any note; struck instruments (`marimba`, `piano`) are never re-triggered, and every resumed note has `rem > 0.08 s` strictly from a prior step `Q < step`.
- **Reported faulty counts in `top-mooring-noor`:**
  - Mooring count 3 (`2 → 3`): 0.4 s `-18.75 → -1.73 dB`, 0.8 s `-18.28 → -1.61 dB` (2 ties resumed: horn G4 + Am9 organ post).
  - Mooring count 6 (`5 → 6`): 0.4 s `-18.54 → -1.69 dB`, 0.8 s `-18.18 → -1.60 dB` (2 ties resumed: horn G4 + Am9 organ post).
  - All other previously hollow counts also fixed: Mooring c9 (`-22.60 → -2.27 dB`), c12 (`-23.49 → -1.71 dB`), c18 (`-29.52 → -1.67 dB`), Herring c6–c13 (`-13.88..-18.36 → -0.81..-2.67 dB`), and Laying Out 16 counts (`-4.49..-14.20 → -0.55..-2.58 dB`).
- **Worst remaining cases:**
  - **Intentionally silent pulses (`ties = 0`, no written note sounding):** Mooring count 8 (pulse 14, `-14.59 dB` in 0.4 s, `-0.51 dB` in 0.8 s) and Herring count 5 (empty 13th pulse, `-6.05 dB` in 0.4 s, `-0.16 dB` in 0.8 s). In the unwaited run, the first 0.4 s contains only the decaying room/release tail of the preceding horn or clarinet note, which has already decayed during the vamp; both pulses are intentionally silent and remain silent.
  - **Horn rests over a sustained organ post (`ties = 1`, written horn ended cleanly at the boundary while only the quieter organ holds pulse 1 of the count):** Mooring c17 (`-22.40 → -10.83 dB` in 0.4 s, `-1.53 dB` in 0.8 s), c11 (`-19.03 → -8.24 dB` in 0.4 s, `-1.23 dB` in 0.8 s), and c23 (`-17.33 → -7.56 dB` in 0.4 s, `-0.47 dB` in 0.8 s). In all three, the organ post is restored (`+9.8` to `+11.6 dB` louder than before), and the remaining 0.4 s gap vs unwaited is strictly the acoustic decay tail of the previous horn note whose written duration ended before the rest; in 0.8 s (once the next horn note enters on the second pulse of the count) all three are within `-0.47` to `-1.53 dB`.
  - **Worst non-rest count across all 126 counts:** in **0.4 s**, `herring` c12 in `top-herring` (`-2.67 dB`, down from `-18.36 dB`) and `laying-out` c20 (`-2.63 dB`, `-0.04 dB` in 0.8 s); in **0.8 s**, `mooring-noor` c9 (`-2.08 dB`, down from `-22.18 dB`) in `top-mooring-noor` and `laying-out` c11 (`-1.98 dB`, down from `-5.55 dB`) in `top-herring`.

### Full table: `top-mooring-noor` (75 counts across 4 stretches)

| Stretch | Count | Unwaited 0.4s (dB) | Before 0.4s (dB) | Before diff 0.4s | After 0.4s (dB) | After diff 0.4s | Unwaited 0.8s (dB) | Before 0.8s (dB) | Before diff 0.8s | After 0.8s (dB) | After diff 0.8s | Resumed ties |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `laying-out` | 2/34 | -23.20 | -24.49 | -1.29 | -23.69 | -0.49 | -22.63 | -23.65 | -1.02 | -22.93 | -0.30 | 2 |
| `laying-out` | 3/34 | -22.55 | -32.97 | -10.42 | -23.94 | -1.39 | -23.04 | -32.53 | -9.49 | -24.13 | -1.09 | 3 |
| `laying-out` | 4/34 | -24.50 | -24.46 | +0.04 | -24.46 | +0.04 | -24.07 | -24.26 | -0.19 | -24.26 | -0.19 | 0 |
| `laying-out` | 5/34 | -22.62 | -25.03 | -2.41 | -23.83 | -1.21 | -22.95 | -25.12 | -2.17 | -24.10 | -1.15 | 2 |
| `laying-out` | 6/34 | -22.42 | -23.26 | -0.84 | -23.26 | -0.84 | -21.69 | -22.08 | -0.39 | -22.08 | -0.39 | 0 |
| `laying-out` | 7/34 | -20.99 | -32.33 | -11.34 | -22.03 | -1.04 | -21.29 | -31.46 | -10.17 | -21.84 | -0.55 | 4 |
| `laying-out` | 8/34 | -22.93 | -33.82 | -10.89 | -23.78 | -0.85 | -23.07 | -32.45 | -9.38 | -23.61 | -0.54 | 4 |
| `laying-out` | 9/34 | -24.30 | -25.07 | -0.77 | -25.07 | -0.77 | -23.82 | -24.21 | -0.39 | -24.21 | -0.39 | 0 |
| `laying-out` | 10/34 | -22.95 | -31.19 | -8.24 | -24.54 | -1.59 | -23.35 | -31.28 | -7.93 | -24.52 | -1.17 | 3 |
| `laying-out` | 11/34 | -25.83 | -30.95 | -5.12 | -28.41 | -2.58 | -27.36 | -32.91 | -5.55 | -29.34 | -1.98 | 2 |
| `laying-out` | 12/34 | -25.46 | -25.81 | -0.35 | -25.81 | -0.35 | -25.56 | -25.82 | -0.26 | -25.82 | -0.26 | 0 |
| `laying-out` | 13/34 | -20.66 | -21.72 | -1.06 | -20.84 | -0.18 | -19.58 | -20.41 | -0.83 | -19.80 | -0.22 | 3 |
| `laying-out` | 14/34 | -19.62 | -33.82 | -14.20 | -20.94 | -1.32 | -20.20 | -32.23 | -12.03 | -20.88 | -0.68 | 4 |
| `laying-out` | 15/34 | -22.14 | -23.39 | -1.25 | -23.08 | -0.94 | -22.59 | -23.45 | -0.86 | -23.15 | -0.56 | 1 |
| `laying-out` | 16/34 | -22.87 | -24.45 | -1.58 | -23.28 | -0.41 | -23.14 | -24.42 | -1.28 | -23.27 | -0.13 | 3 |
| `laying-out` | 17/34 | -21.22 | -22.19 | -0.97 | -22.19 | -0.97 | -20.91 | -21.48 | -0.57 | -21.48 | -0.57 | 0 |
| `laying-out` | 18/34 | -20.62 | -31.59 | -10.97 | -21.17 | -0.55 | -20.54 | -30.25 | -9.71 | -21.05 | -0.51 | 5 |
| `laying-out` | 19/34 | -21.54 | -32.54 | -11.00 | -22.60 | -1.06 | -21.76 | -31.07 | -9.31 | -22.49 | -0.73 | 5 |
| `laying-out` | 20/34 | -21.57 | -23.30 | -1.73 | -24.20 | -2.63 | -22.17 | -22.68 | -0.51 | -22.21 | -0.04 | 1 |
| `laying-out` | 21/34 | -21.39 | -33.23 | -11.84 | -22.28 | -0.89 | -22.30 | -30.88 | -8.58 | -22.79 | -0.49 | 4 |
| `laying-out` | 22/34 | -26.84 | -33.79 | -6.95 | -28.87 | -2.03 | -27.94 | -36.44 | -8.50 | -29.74 | -1.80 | 3 |
| `laying-out` | 23/34 | -25.84 | -26.12 | -0.28 | -26.12 | -0.28 | -27.10 | -27.29 | -0.19 | -27.29 | -0.19 | 0 |
| `laying-out` | 24/34 | -23.94 | -26.14 | -2.20 | -24.63 | -0.69 | -23.48 | -25.39 | -1.91 | -24.01 | -0.53 | 2 |
| `laying-out` | 25/34 | -23.75 | -33.27 | -9.52 | -25.28 | -1.53 | -24.56 | -32.80 | -8.24 | -25.71 | -1.15 | 3 |
| `laying-out` | 26/34 | -24.95 | -26.17 | -1.22 | -26.17 | -1.22 | -24.94 | -25.73 | -0.79 | -25.73 | -0.79 | 0 |
| `laying-out` | 27/34 | -24.81 | -25.57 | -0.76 | -25.00 | -0.19 | -24.90 | -25.98 | -1.08 | -24.96 | -0.06 | 2 |
| `laying-out` | 28/34 | -23.19 | -23.63 | -0.44 | -23.63 | -0.44 | -23.05 | -23.23 | -0.18 | -23.23 | -0.18 | 0 |
| `laying-out` | 29/34 | -22.20 | -33.02 | -10.82 | -23.13 | -0.93 | -22.28 | -32.32 | -10.04 | -22.94 | -0.66 | 3 |
| `laying-out` | 30/34 | -23.17 | -34.50 | -11.33 | -25.00 | -1.83 | -23.54 | -33.12 | -9.58 | -24.74 | -1.20 | 3 |
| `laying-out` | 31/34 | -24.16 | -25.27 | -1.11 | -25.27 | -1.11 | -23.64 | -24.14 | -0.50 | -24.14 | -0.50 | 0 |
| `laying-out` | 32/34 | -23.37 | -31.40 | -8.03 | -24.87 | -1.50 | -24.03 | -31.63 | -7.60 | -24.84 | -0.81 | 3 |
| `laying-out` | 33/34 | -26.96 | -31.45 | -4.49 | -29.10 | -2.14 | -28.37 | -33.41 | -5.04 | -29.87 | -1.50 | 2 |
| `laying-out` | 34/34 | -28.91 | -29.56 | -0.65 | -29.56 | -0.65 | -28.46 | -30.22 | -1.76 | -30.22 | -1.76 | 0 |
| `rise` | 1/5 | -25.93 | -25.93 | +0.00 | -25.93 | +0.00 | -25.61 | -25.61 | +0.00 | -25.61 | +0.00 | 0 |
| `rise` | 2/5 | -25.07 | -25.36 | -0.29 | -25.36 | -0.29 | -24.42 | -24.51 | -0.09 | -24.51 | -0.09 | 0 |
| `rise` | 3/5 | -23.14 | -23.49 | -0.35 | -23.49 | -0.35 | -23.05 | -23.23 | -0.18 | -23.23 | -0.18 | 0 |
| `rise` | 4/5 | -23.65 | -24.25 | -0.60 | -24.25 | -0.60 | -23.24 | -23.55 | -0.31 | -23.55 | -0.31 | 0 |
| `rise` | 5/5 | -22.54 | -22.95 | -0.41 | -22.95 | -0.41 | -22.80 | -23.05 | -0.25 | -23.05 | -0.25 | 0 |
| `herring` | 1/13 | -25.07 | -25.07 | +0.00 | -25.07 | +0.00 | -23.83 | -23.83 | +0.00 | -23.83 | +0.00 | 0 |
| `herring` | 2/13 | -23.39 | -23.53 | -0.14 | -23.60 | -0.21 | -23.16 | -23.23 | -0.07 | -23.29 | -0.13 | 1 |
| `herring` | 3/13 | -24.19 | -24.29 | -0.10 | -24.29 | -0.10 | -23.74 | -23.77 | -0.03 | -23.77 | -0.03 | 0 |
| `herring` | 4/13 | -24.39 | -24.70 | -0.31 | -24.73 | -0.34 | -24.13 | -24.29 | -0.16 | -24.27 | -0.14 | 1 |
| `herring` | 5/13 | -36.16 | -42.21 | -6.05 | -42.21 | -6.05 | -26.28 | -26.44 | -0.16 | -26.44 | -0.16 | 0 |
| `herring` | 6/13 | -21.91 | -38.05 | -16.14 | -22.72 | -0.81 | -21.92 | -35.45 | -13.53 | -22.44 | -0.52 | 6 |
| `herring` | 7/13 | -24.24 | -38.12 | -13.88 | -25.88 | -1.64 | -23.31 | -25.51 | -2.20 | -23.95 | -0.64 | 6 |
| `herring` | 8/13 | -22.97 | -38.06 | -15.09 | -24.55 | -1.58 | -23.20 | -26.41 | -3.21 | -23.93 | -0.73 | 6 |
| `herring` | 9/13 | -23.65 | -38.69 | -15.04 | -25.49 | -1.84 | -26.22 | -36.33 | -10.11 | -27.86 | -1.64 | 6 |
| `herring` | 10/13 | -22.67 | -36.69 | -14.02 | -23.69 | -1.02 | -23.18 | -35.43 | -12.25 | -23.78 | -0.60 | 6 |
| `herring` | 11/13 | -22.91 | -40.41 | -17.50 | -23.92 | -1.01 | -23.30 | -37.14 | -13.84 | -23.79 | -0.49 | 6 |
| `herring` | 12/13 | -22.35 | -36.86 | -14.51 | -24.48 | -2.13 | -22.56 | -35.45 | -12.89 | -23.67 | -1.11 | 6 |
| `herring` | 13/13 | -23.45 | -41.08 | -17.63 | -24.28 | -0.83 | -24.02 | -40.56 | -16.54 | -24.54 | -0.52 | 6 |
| `mooring-noor` | 1/24 | -21.47 | -21.10 | +0.37 | -21.10 | +0.37 | -20.84 | -20.93 | -0.09 | -20.93 | -0.09 | 0 |
| `mooring-noor` | 2/24 | -22.08 | -22.43 | -0.35 | -21.34 | +0.74 | -22.89 | -23.02 | -0.13 | -22.02 | +0.87 | 1 |
| `mooring-noor` | 3/24 | -24.71 | -43.46 | -18.75 | -26.44 | -1.73 | -27.13 | -45.41 | -18.28 | -28.74 | -1.61 | 2 |
| `mooring-noor` | 4/24 | -22.28 | -22.43 | -0.15 | -22.43 | -0.15 | -22.15 | -22.45 | -0.30 | -22.45 | -0.30 | 0 |
| `mooring-noor` | 5/24 | -22.79 | -22.72 | +0.07 | -22.91 | -0.12 | -23.07 | -22.99 | +0.08 | -23.09 | -0.02 | 1 |
| `mooring-noor` | 6/24 | -24.12 | -42.66 | -18.54 | -25.81 | -1.69 | -26.50 | -44.68 | -18.18 | -28.10 | -1.60 | 2 |
| `mooring-noor` | 7/24 | -25.00 | -24.88 | +0.12 | -24.88 | +0.12 | -24.09 | -24.01 | +0.08 | -24.01 | +0.08 | 0 |
| `mooring-noor` | 8/24 | -30.67 | -45.26 | -14.59 | -45.26 | -14.59 | -24.41 | -24.92 | -0.51 | -24.92 | -0.51 | 0 |
| `mooring-noor` | 9/24 | -21.44 | -44.04 | -22.60 | -23.71 | -2.27 | -23.96 | -46.14 | -22.18 | -26.04 | -2.08 | 1 |
| `mooring-noor` | 10/24 | -20.82 | -20.69 | +0.13 | -20.69 | +0.13 | -20.94 | -20.87 | +0.07 | -20.87 | +0.07 | 0 |
| `mooring-noor` | 11/24 | -27.82 | -46.85 | -19.03 | -36.06 | -8.24 | -24.27 | -25.73 | -1.46 | -25.50 | -1.23 | 1 |
| `mooring-noor` | 12/24 | -21.80 | -45.29 | -23.49 | -23.51 | -1.71 | -24.13 | -47.75 | -23.62 | -25.60 | -1.47 | 2 |
| `mooring-noor` | 13/24 | -21.47 | -21.73 | -0.26 | -21.73 | -0.26 | -20.84 | -21.11 | -0.27 | -21.11 | -0.27 | 0 |
| `mooring-noor` | 14/24 | -22.41 | -24.54 | -2.13 | -24.31 | -1.90 | -22.16 | -23.20 | -1.04 | -23.08 | -0.92 | 1 |
| `mooring-noor` | 15/24 | -21.39 | -22.18 | -0.79 | -22.18 | -0.79 | -21.81 | -22.26 | -0.45 | -22.26 | -0.45 | 0 |
| `mooring-noor` | 16/24 | -19.62 | -19.90 | -0.28 | -19.90 | -0.28 | -19.53 | -19.66 | -0.13 | -19.66 | -0.13 | 0 |
| `mooring-noor` | 17/24 | -26.30 | -48.70 | -22.40 | -37.13 | -10.83 | -23.82 | -25.46 | -1.64 | -25.35 | -1.53 | 1 |
| `mooring-noor` | 18/24 | -21.31 | -50.83 | -29.52 | -22.98 | -1.67 | -21.92 | -26.63 | -4.71 | -22.79 | -0.87 | 2 |
| `mooring-noor` | 19/24 | -21.61 | -22.32 | -0.71 | -22.32 | -0.71 | -22.18 | -22.59 | -0.41 | -22.59 | -0.41 | 0 |
| `mooring-noor` | 20/24 | -22.94 | -23.66 | -0.72 | -23.55 | -0.61 | -22.19 | -22.59 | -0.40 | -22.49 | -0.30 | 1 |
| `mooring-noor` | 21/24 | -21.14 | -21.64 | -0.50 | -21.64 | -0.50 | -21.65 | -21.98 | -0.33 | -21.98 | -0.33 | 0 |
| `mooring-noor` | 22/24 | -21.05 | -22.21 | -1.16 | -22.21 | -1.16 | -21.59 | -22.33 | -0.74 | -22.33 | -0.74 | 0 |
| `mooring-noor` | 23/24 | -30.32 | -47.65 | -17.33 | -37.88 | -7.56 | -25.91 | -26.89 | -0.98 | -26.38 | -0.47 | 1 |
| `mooring-noor` | 24/24 | -22.96 | -24.40 | -1.44 | -24.69 | -1.73 | -24.12 | -25.25 | -1.13 | -25.57 | -1.45 | 1 |

### Full table: `top-herring` (51 counts across 3 stretches)

| Stretch | Count | Unwaited 0.4s (dB) | Before 0.4s (dB) | Before diff 0.4s | After 0.4s (dB) | After diff 0.4s | Unwaited 0.8s (dB) | Before 0.8s (dB) | Before diff 0.8s | After 0.8s (dB) | After diff 0.8s | Resumed ties |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `laying-out` | 2/34 | -23.20 | -24.49 | -1.29 | -23.69 | -0.49 | -22.63 | -23.65 | -1.02 | -22.93 | -0.30 | 2 |
| `laying-out` | 3/34 | -22.55 | -32.97 | -10.42 | -23.94 | -1.39 | -23.04 | -32.53 | -9.49 | -24.13 | -1.09 | 3 |
| `laying-out` | 4/34 | -24.50 | -24.46 | +0.04 | -24.46 | +0.04 | -24.07 | -24.26 | -0.19 | -24.26 | -0.19 | 0 |
| `laying-out` | 5/34 | -22.62 | -25.03 | -2.41 | -23.83 | -1.21 | -22.95 | -25.12 | -2.17 | -24.10 | -1.15 | 2 |
| `laying-out` | 6/34 | -22.42 | -23.26 | -0.84 | -23.26 | -0.84 | -21.69 | -22.08 | -0.39 | -22.08 | -0.39 | 0 |
| `laying-out` | 7/34 | -20.99 | -32.33 | -11.34 | -22.03 | -1.04 | -21.29 | -31.46 | -10.17 | -21.84 | -0.55 | 4 |
| `laying-out` | 8/34 | -22.93 | -33.82 | -10.89 | -23.78 | -0.85 | -23.07 | -32.45 | -9.38 | -23.61 | -0.54 | 4 |
| `laying-out` | 9/34 | -24.30 | -25.07 | -0.77 | -25.07 | -0.77 | -23.82 | -24.21 | -0.39 | -24.21 | -0.39 | 0 |
| `laying-out` | 10/34 | -22.95 | -31.19 | -8.24 | -24.54 | -1.59 | -23.35 | -31.28 | -7.93 | -24.52 | -1.17 | 3 |
| `laying-out` | 11/34 | -25.83 | -30.95 | -5.12 | -28.41 | -2.58 | -27.36 | -32.91 | -5.55 | -29.34 | -1.98 | 2 |
| `laying-out` | 12/34 | -25.46 | -25.81 | -0.35 | -25.81 | -0.35 | -25.56 | -25.82 | -0.26 | -25.82 | -0.26 | 0 |
| `laying-out` | 13/34 | -20.66 | -21.72 | -1.06 | -20.84 | -0.18 | -19.58 | -20.41 | -0.83 | -19.80 | -0.22 | 3 |
| `laying-out` | 14/34 | -19.62 | -33.82 | -14.20 | -20.94 | -1.32 | -20.20 | -32.23 | -12.03 | -20.88 | -0.68 | 4 |
| `laying-out` | 15/34 | -22.14 | -23.39 | -1.25 | -23.08 | -0.94 | -22.59 | -23.45 | -0.86 | -23.15 | -0.56 | 1 |
| `laying-out` | 16/34 | -22.87 | -24.45 | -1.58 | -23.28 | -0.41 | -23.14 | -24.42 | -1.28 | -23.27 | -0.13 | 3 |
| `laying-out` | 17/34 | -21.22 | -22.19 | -0.97 | -22.19 | -0.97 | -20.91 | -21.48 | -0.57 | -21.48 | -0.57 | 0 |
| `laying-out` | 18/34 | -20.62 | -31.59 | -10.97 | -21.17 | -0.55 | -20.54 | -30.25 | -9.71 | -21.05 | -0.51 | 5 |
| `laying-out` | 19/34 | -21.54 | -32.54 | -11.00 | -22.60 | -1.06 | -21.76 | -31.07 | -9.31 | -22.49 | -0.73 | 5 |
| `laying-out` | 20/34 | -21.57 | -23.30 | -1.73 | -24.20 | -2.63 | -22.17 | -22.68 | -0.51 | -22.21 | -0.04 | 1 |
| `laying-out` | 21/34 | -21.39 | -33.23 | -11.84 | -22.28 | -0.89 | -22.30 | -30.88 | -8.58 | -22.79 | -0.49 | 4 |
| `laying-out` | 22/34 | -26.84 | -33.79 | -6.95 | -28.87 | -2.03 | -27.94 | -36.44 | -8.50 | -29.74 | -1.80 | 3 |
| `laying-out` | 23/34 | -25.84 | -26.12 | -0.28 | -26.12 | -0.28 | -27.10 | -27.29 | -0.19 | -27.29 | -0.19 | 0 |
| `laying-out` | 24/34 | -23.94 | -26.14 | -2.20 | -24.63 | -0.69 | -23.48 | -25.39 | -1.91 | -24.01 | -0.53 | 2 |
| `laying-out` | 25/34 | -23.75 | -33.27 | -9.52 | -25.28 | -1.53 | -24.56 | -32.80 | -8.24 | -25.71 | -1.15 | 3 |
| `laying-out` | 26/34 | -24.95 | -26.17 | -1.22 | -26.17 | -1.22 | -24.94 | -25.73 | -0.79 | -25.73 | -0.79 | 0 |
| `laying-out` | 27/34 | -24.81 | -25.57 | -0.76 | -25.00 | -0.19 | -24.90 | -25.98 | -1.08 | -24.96 | -0.06 | 2 |
| `laying-out` | 28/34 | -23.19 | -23.63 | -0.44 | -23.63 | -0.44 | -23.05 | -23.23 | -0.18 | -23.23 | -0.18 | 0 |
| `laying-out` | 29/34 | -22.20 | -33.02 | -10.82 | -23.13 | -0.93 | -22.28 | -32.32 | -10.04 | -22.94 | -0.66 | 3 |
| `laying-out` | 30/34 | -23.17 | -34.50 | -11.33 | -25.00 | -1.83 | -23.54 | -33.12 | -9.58 | -24.74 | -1.20 | 3 |
| `laying-out` | 31/34 | -24.16 | -25.27 | -1.11 | -25.27 | -1.11 | -23.64 | -24.14 | -0.50 | -24.14 | -0.50 | 0 |
| `laying-out` | 32/34 | -23.37 | -31.40 | -8.03 | -24.87 | -1.50 | -24.03 | -31.63 | -7.60 | -24.84 | -0.81 | 3 |
| `laying-out` | 33/34 | -26.96 | -31.45 | -4.49 | -29.10 | -2.14 | -28.37 | -33.41 | -5.04 | -29.87 | -1.50 | 2 |
| `laying-out` | 34/34 | -28.91 | -29.56 | -0.65 | -29.56 | -0.65 | -28.46 | -30.22 | -1.76 | -30.22 | -1.76 | 0 |
| `rise` | 1/5 | -25.93 | -25.93 | +0.00 | -25.93 | +0.00 | -25.61 | -25.61 | +0.00 | -25.61 | +0.00 | 0 |
| `rise` | 2/5 | -25.07 | -25.36 | -0.29 | -25.36 | -0.29 | -24.42 | -24.51 | -0.09 | -24.51 | -0.09 | 0 |
| `rise` | 3/5 | -23.14 | -23.49 | -0.35 | -23.49 | -0.35 | -23.05 | -23.23 | -0.18 | -23.23 | -0.18 | 0 |
| `rise` | 4/5 | -23.65 | -24.25 | -0.60 | -24.25 | -0.60 | -23.24 | -23.55 | -0.31 | -23.55 | -0.31 | 0 |
| `rise` | 5/5 | -22.54 | -22.95 | -0.41 | -22.95 | -0.41 | -22.80 | -23.05 | -0.25 | -23.05 | -0.25 | 0 |
| `herring` | 1/13 | -25.07 | -25.07 | +0.00 | -25.07 | +0.00 | -23.83 | -23.83 | +0.00 | -23.83 | +0.00 | 0 |
| `herring` | 2/13 | -23.39 | -23.53 | -0.14 | -23.60 | -0.21 | -23.16 | -23.23 | -0.07 | -23.29 | -0.13 | 1 |
| `herring` | 3/13 | -24.19 | -24.29 | -0.10 | -24.29 | -0.10 | -23.74 | -23.77 | -0.03 | -23.77 | -0.03 | 0 |
| `herring` | 4/13 | -24.39 | -24.70 | -0.31 | -24.72 | -0.33 | -24.13 | -24.29 | -0.16 | -24.27 | -0.14 | 1 |
| `herring` | 5/13 | -36.16 | -42.21 | -6.05 | -42.21 | -6.05 | -26.28 | -26.44 | -0.16 | -26.44 | -0.16 | 0 |
| `herring` | 6/13 | -21.91 | -38.05 | -16.14 | -22.72 | -0.81 | -21.92 | -35.45 | -13.53 | -22.44 | -0.52 | 6 |
| `herring` | 7/13 | -24.24 | -38.12 | -13.88 | -25.88 | -1.64 | -23.31 | -25.51 | -2.20 | -23.95 | -0.64 | 6 |
| `herring` | 8/13 | -22.97 | -38.06 | -15.09 | -24.55 | -1.58 | -23.20 | -26.41 | -3.21 | -23.93 | -0.73 | 6 |
| `herring` | 9/13 | -23.65 | -38.69 | -15.04 | -25.49 | -1.84 | -26.22 | -36.33 | -10.11 | -27.86 | -1.64 | 6 |
| `herring` | 10/13 | -22.67 | -36.69 | -14.02 | -23.69 | -1.02 | -23.18 | -35.43 | -12.25 | -23.78 | -0.60 | 6 |
| `herring` | 11/13 | -22.91 | -40.41 | -17.50 | -23.92 | -1.01 | -23.27 | -36.65 | -13.38 | -23.76 | -0.49 | 6 |
| `herring` | 12/13 | -22.10 | -40.46 | -18.36 | -24.77 | -2.67 | -22.12 | -35.78 | -13.66 | -23.73 | -1.61 | 6 |
| `herring` | 13/13 | -22.72 | -40.14 | -17.42 | -23.80 | -1.08 | -23.27 | -39.30 | -16.03 | -23.81 | -0.54 | 6 |

---

## 3. Fault 2 Proof — Rain Continuity Across All Four Transitions

Measured in 100 ms non-overlapping stereo RMS windows filtered through a 4th-order zero-phase Butterworth bandpass at **5000–8500 Hz**, where the rain band sits ~16 dB above the Herring band notes (steady `rain-square` natural noise spread across 100 ms windows is `-0.65` to `+0.59 dB`).

| Transition (100 ms windows, 5000–8500 Hz rain band) | Steady ref (dB) | Before worst dip | Before worst bump | After worst dip | After worst bump |
|---|---:|---:|---:|---:|---:|
| Leaving round (`learn-herring-rain` → `rain-square` @ 14.5 s, dup @ 15.2 s, `m=0`) | -46.54 | -25.33 dB @ 15.80s | -0.07 dB @ 14.00s | **-0.67 dB** @ 15.70s | **+0.49 dB** @ 19.30s |
| Leaving round at `m=0.5` (`learn-herring-rain` → `rain-square` @ 14.5 s, dup @ 15.2 s) | -48.02 | -21.95 dB @ 15.80s | +0.29 dB @ 13.90s | **-0.76 dB** @ 18.30s | **+0.87 dB** @ 14.70s |
| Going in (`rain-square` → `learn-herring-rain` @ 8.0 s, `m=0`) | -46.54 | -8.73 dB @ 9.00s | +0.33 dB @ 7.30s | **-1.02 dB** @ 8.90s | **+0.63 dB** @ 12.20s |
| Restarting round (`learn-herring-rain` `{from:0, now:true}` @ 9.7 s, `m=0`) | -46.54 | -14.33 dB @ 10.00s | +0.51 dB @ 9.00s | **-0.63 dB** @ 10.90s | **+0.51 dB** @ 9.00s |
| Duplicate `rain-square` while playing (@ 8.0 s & 8.7 s, `m=0`) | -46.54 | -0.30 dB @ 7.10s | +0.47 dB @ 13.30s | **-0.30 dB** @ 7.10s | **+0.47 dB** @ 13.30s |

Additional checks:
- **Every transition stays well within ±2 dB** (`-1.02` to `+0.87 dB` across all five rows).
- **Duplicate `rain-square` is a strict no-op:** `after_rain_dup.f32` vs uninterrupted `after_rain_steady.f32` has max absolute sample diff **`1.19e-07`**.
- **Music cut on leaving (`learn-herring-rain` → `rain-square`) is unchanged:** `before_rain_leave.json` and `after_rain_leave.json` are **byte-for-byte identical**, and in the 100–3500 Hz band during the `0.42 s` music cut (`14.50–14.70 s`, while music drops from `-21.7` to `-32.5 dB`), `before` and `after` agree to `0.05–0.10 dB` before `after` settles smoothly onto the `-44.0 dB` steady rain floor (whereas `before` collapsed to `-69.2 dB`).
- **`learn-herring-rain` → `'off'` is unchanged:** `before_rain_off.json` and `after_rain_off.json` are **byte-for-byte identical**, and audio max absolute diff is **`4.95e-06`**.

---

## 4. Regression Table, `'piano'` Check & Sample Integrity

43 cues and multi-cue sequences rendered from `out/score-round5.js` ("before") and `repo/score/score.js` ("after"):

| Case | Notes vs `score-round5.js` | Max abs audio diff | RMS audio diff | Status / Cause |
|---|---|---:|---:|---|
| `b_sketch` | Identical | `1.19e-07` | `2.12e-08` | Unchanged |
| `stage_restored` | Identical | `1.19e-07` | `1.85e-08` | Unchanged |
| `stage_remade` | Identical | `1.19e-07` | `1.71e-08` | Unchanged |
| `stage_marked-tram` | Identical | `7.39e-06` | `1.14e-07` | Unchanged |
| `six_herring-certain` | Identical | `9.30e-06` | `3.22e-07` | Unchanged |
| `six_herring-remade` | Identical | `1.10e-05` | `4.31e-07` | Unchanged |
| `six_learn-herring` | Identical | `1.10e-05` | `2.80e-07` | Unchanged |
| `six_shoal` | Identical | `7.87e-06` | `2.77e-08` | Unchanged |
| `six_count-lost` | Identical | `2.26e-06` | `4.83e-08` | Unchanged |
| `top_herring` | Identical | `1.19e-07` | `2.05e-08` | Unchanged |
| `top_herring-waits` | 309 → 316 (+7 ties) | `1.26e-01` | `4.83e-03` | **Mend 1** (7 crossing sustained ties resumed across 3 waits) |
| `six_ebb-certain` | Identical | `6.32e-06` | `1.22e-07` | Unchanged |
| `six_holding-certain` | Identical | `1.45e-05` | `8.59e-08` | Unchanged |
| `six_exercise-book` | Identical | `2.26e-06` | `4.12e-08` | Unchanged |
| `six_ebb-hum` | Identical | `2.68e-06` | `7.29e-08` | Unchanged |
| `six_table-keys` | Identical | `2.38e-06` | `5.71e-08` | Unchanged |
| `six_short-count` | Identical | `4.17e-07` | `6.58e-09` | Unchanged |
| `six_mooring-piet-certain` | Identical | `1.91e-05` | `1.43e-07` | Unchanged |
| `six_reeds-certain` | Identical | `1.31e-05` | `1.26e-07` | Unchanged |
| `six_mooring-noor-certain` | Identical | `1.19e-07` | `3.66e-09` | Unchanged |
| `six_mooring-noor-remade` | Identical | `0.00e+00` | `0.00e+00` | Unchanged |
| `six_learn-mooring-noor-slow` | Identical | `1.12e-05` | `5.28e-07` | Unchanged |
| `six_learn-mooring-noor-full` | Identical | `1.19e-07` | `4.09e-09` | Unchanged |
| `six_table-tap` | Identical | `9.72e-06` | `2.49e-07` | Unchanged |
| `six_mooring-certain` | Identical | `1.05e-05` | `5.48e-07` | Unchanged |
| `ch3_ship-horn` | Identical | `0.00e+00` | `0.00e+00` | Unchanged |
| `ch3_hum` | Identical | `0.00e+00` | `0.00e+00` | Unchanged |
| `top_mooring-noor_unwaited` | Identical | `1.19e-07` | `1.80e-08` | Unchanged |
| `r3_restart_075` | Identical | `2.33e-03` | `3.52e-04` | **Mend 2** (general bed handoff keeps `people: 0.7` room air continuous across restart; notes identical) |
| `r3_restart_075_to_1` | Identical | `2.31e-03` | `3.64e-04` | **Mend 2** (same continuous `people: 0.7` room air; notes identical) |
| `r3_off_82` | Identical | `2.62e-06` | `9.43e-09` | Unchanged |
| `r3_reg_herring_restart` | Identical | `2.82e-03` | `3.99e-04` | **Mend 2** (same continuous `people: 0.7` room air; notes identical) |
| `r3_reg_laying_restart` | Identical | `7.11e-04` | `6.91e-05` | **Mend 2** (same continuous `people: 0.7` room air; notes identical) |
| `reg_rain_off` | Identical | `1.24e-05` | `3.55e-07` | Unchanged |
| `co_perf_certain` | Identical | `1.19e-07` | `1.76e-08` | Unchanged |
| `co_perf_remade` | Identical | `1.19e-07` | `1.67e-08` | Unchanged |
| `co_rehearsal_certain` | Identical | `8.58e-06` | `3.98e-07` | Unchanged |
| `co_flood_certain` | Identical | `1.19e-07` | `1.03e-08` | Unchanged |
| `co_mooring-remade` | Identical | `8.23e-06` | `4.85e-08` | Unchanged |
| `co_mooring-together` | Identical | `1.48e-05` | `1.10e-06` | Unchanged |
| `reg_the-five` | Identical | `2.38e-07` | `1.25e-08` | Unchanged |
| `reg_inward-wing` | Identical | `1.19e-07` | `2.29e-08` | Unchanged |
| `reg_room-warm` | Identical | `6.44e-06` | `4.01e-07` | Unchanged |

- **`'piano'` arrangement (`top-mooring-noor` with wait at Mooring count 2 → 3):** `errors: 0`, zero NaN/Inf samples, peak `0.494`, `holdMs: 49295.60`, `resMs: 50095.60`, 4 ties cleanly resumed (`organ` A3/C4/E4 + `bassclar` G4).
- **Sample files byte-for-byte unchanged (verified by SHA-256 before and after):**
  - `samples/band.js`: `5f2450b9000a201469acb2529a23a6be7b1b6214fba8a5d54317d1686f887a36`
  - `samples/band-company.js`: `6966f403b466f3ffb64947ccbd1bbe6ebb395d521b09f969739f51b27cfab0c7`
  - `samples/chapter1.js`: `fb65648fcaac51dcf4588da616cd3f6c1ff6bedc1aed2d49cde425c7f972cb36`
  - `samples/company.js`: `c9876467a553bb8b939621ead60c78f695622777da02f20c856c6f24da7afced`

---

## 5. What I Heard

Listened in full to all before/after pairs (`mooring-count3`, `mooring-count6`, `mooring-count5`, `herring-count4`, `laying-out-count5`, `rise-count3`, `laying-out-count14`, and `rain-leave`):

1. **Faulty case 1 — Mooring count 2 → 3 (`mooring-count3-before.mp3` vs `mooring-count3-after.mp3`):**
   - Before: at `0:04.1` the Am9 vamp ends and leaves a stark 0.8 s hole of silence before B3 enters at `0:04.9`.
   - After: at `0:04.1` both the tied G4 horn and the Am9 organ post glide straight back in softly without a fresh brass attack or click, hold pulse 4, breathe on pulse 5, and hand cleanly into B3 on count 4 at `0:04.9`. It sounds like a live horn player picking up the held note naturally after waiting.
2. **Faulty case 2 — Mooring count 5 → 6 (`listen-mooring-count6-before.mp3` vs `listen-mooring-count6-after.mp3`):**
   - Before: the same dead 0.8 s gap at `0:04.1` before A4 over Fmaj7 enters at `0:04.9`.
   - After: G4 horn and Am9 organ return gently at `0:04.1`, hold pulse 10, breathe on pulse 11, and step up to A4 on Fmaj7 at `0:04.9` with no click or double attack.
3. **Additional faulty case — Laying Out count 13 → 14 (`listen-laying-out-count14-before.mp3` vs `listen-laying-out-count14-after.mp3`):**
   - Before: at `0:04.1` only the bare marimba returns for an entire count while clarinet, organ, bass clarinet, and viola are gone (`-14.20 dB`).
   - After: all four sustained parts glide back smoothly under the marimba (`-1.32 dB`), completely closing the drop-out.
4. **Already-smooth returns — which sound different now, and whether that is right or wrong:**
   - Out of 42 counts in `top-mooring-noor` that were already within 3 dB before, **27 counts have zero crossing ties and are completely unchanged** (all 5 counts of `rise` — verified by ear on `listen-rise-count3-before/after.mp3`, identical — plus 10 counts of `laying-out`, 2 of `herring`, and 10 of `mooring-noor`).
   - **15 already-smooth counts do sound subtly different now** because a background sustained voice was previously dropped while a foreground voice started fresh on that count:
     - **Mooring count 4 → 5 (`listen-mooring-count5-before/after.mp3`, 1 tie):** Slightly warmer underneath the horn's E4–G4 because the Am9 organ post from count 4 now returns softly instead of leaving the horn dry (`-0.12 dB` vs unwaited). **Right** — the organ post belongs to count 5 in the unwaited piece, and there is no thickening or clash. (The same holds on Mooring c2, c14, c20, c24; on c2 the organ return adds `+0.74 dB` over unwaited during the brief crossfade with the vamp, which is slightly warm but clean.)
     - **Herring count 3 → 4 (`listen-herring-count4-before/after.mp3`, 1 tie):** Almost indistinguishable in overall loudness (`-0.03 dB` delta), with the missing viola harmonic thread (C4 under Am9) quietly restored beneath the clarinet G5, bass clarinet, organ, and marimba. **Right** — restores the written inner harmony with zero clutter. (Same on Herring c2.)
     - **Laying Out count 4 → 5 (`listen-laying-out-count5-before/after.mp3`, 2 ties):** Audibly fuller in the low end and middle at `0:03.3` because the organ Am9 chord and bass clarinet A1 from pulse 6 now return under the clarinet B4 instead of leaving clarinet + marimba alone (`-2.41 → -1.21 dB` vs unwaited). **Right** — the harmonic ground belongs under that count. (Same on Laying Out c2, c13, c15, c16, c24, c27. The one minor wrinkle is Laying Out c20, where resuming the viola B4 under the newly entering clarinet B4 shifts 0.4 s RMS from `-1.73` to `-2.63 dB` due to unison phase cancellation while improving 0.8 s RMS from `-0.51` to `-0.04 dB`; keeping the written viola tie is still right.)
5. **Rain leaving a round (`rain-leave-before.mp3` vs `rain-leave-after.mp3`):**
   - Before: at `0:03.5` the music cuts cleanly in `0.42 s`, and the rain collapses into a noticeable ~1.3 s hole before slowly ramping back in.
   - After: the music cuts identically in `0.42 s`, and the rain flows unbroken straight across the cut and across the duplicate `rain-square` call at `0:04.2` with zero dip, bump, click, or tonal seam.

---

## 6. What Was Not Checked

- **Live interactive playback inside the browser game** (`play/src/` + visual dance synchronization, real-time audio hardware output latency, and manual keyboard timing during `wait()` / `go()` and chapter two square rounds): all measurements and listening were done via offline renders (`renderOffline`) against `repo/score/score.js`, not inside a running game build.
- **Early-cancel `go()` before `holdTime` (`unfade()`) by ear:** the `unfade(at)` path in `playBand`, `playRecording`, and `Rig.play` was reviewed line by line for Web Audio API safety, but no separate listening render was made specifically for calling `go()` inside the `WAIT_MARGIN` pre-hold window.
- **`go({ by: 'pulse' })`:** `resumeTies()` keys off `w.step` (always a count boundary), so `by: 'pulse'` resumes identically at a different `resumeTime`, though all 126 sweep renders exercised the default `by: 'count'`.
- **Non-rain bed transitions by ear (`bed` and `tram`):** `makeBedPart()` / `startBed()` handle `bed`, `tram`, `rain`, and `people` identically through the same code path, and `people` continuity was measured on four restart cases, but dedicated `bed`-to-`bed` (`room-sparse` → `room-warm`) or `tram`-to-`tram` transitions were not rendered separately.
- **Listening to `'piano'` arrangement audio:** `top-mooring-noor` with wait in `'piano'` was rendered and verified error-free with 4 resumed ties and clean peak (`0.494`), but its audio was not listened to by ear.
