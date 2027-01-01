# Chapter Four (`piet36`) Pulse-Grain Waits

## 1. What changed in `repo/score/score.js`

Only five functions changed (11 lines in total). The `'mooring-piet'` stretch in `top-mooring-piet`, `top-ebb`, and `heart-mooring-piet` was not touched, and no sample file changed.

- **`Engine.startCue()` (line 1947):** Enabled `layer.waits = []; layer.activeWait = null;` for `cue.piet36` alongside `cue.ebb45` (`if (cue.ebb45 || cue.piet36)`), leaving Ebb's `hold42` block scoped to `cue.ebb45 === 'certain'`. This activates `wait()`, `go({ by, at })`, silent pulse-grain holds (`noVamp`), frozen `clock()`, and `returnFull` on the resumed pulse for all five standalone `piet36` cues (`learn-mooring-piet`, `mooring-piet-certain`, `mooring-together`, `mooring-piet-remade`, `mooring-foot`).
- **`Engine.wait()` (line 2200):** Set the fade time constant for crossing sustained notes on `noVamp` waits to `0.075 s` when `l.cue.piet36` is active (`l.cue.piet36 ? .075 : .14`), keeping Ebb's hum and flute at `0.14 s`. On the bright solo viola, `0.14 s` dragged nearly a full pulse past the stop; `0.075 s` lifts the bow cleanly into the hall tail without clicking (see Section 5).
- **`Engine.resumeTies()` (lines 2275, 2280, 2283):** Allowed `l.cue.piet36` into the standalone tie-resume path, read written notes from `writtenMooringPiet(Q, l.score)` when `l.cue.piet36` is set, and skipped `'pedal'` in `'piano'` arrangement alongside `isStruck` (`band-cello`, `band-bare-foot`, `band-rope`, `bare-foot`, `rope`). Crossing sustained solo viola (or horn, if multi-pulse) notes resume softly from their mid-take offset (`openTau = 0.04 s`) for their exact remaining duration; plucked cello, bare foot, and rope are never struck a second time for the same pulse.
- **`Engine.note()` (lines 2518, 2526):** Guarded the `tempoMap` duration and wall `mapTime(...) - mapTime(...)` branch with `l.waits && (l.cue.ebb45 || l.waits.length)` so an unwaited `mooring-piet-remade` takes the exact same floating-point expression as before while a waited `mooring-piet-remade` still uses pure `tempoMap` durations.
- **`api.clock()` (lines 2775, 2779–2780, 2785):** Added `resumeSince` to the `l.waits` fields: the clamped 0-based pulse since cue start that `go()` actually resumed on (for any pending wait with `resumeStep != null && t < w.end`), or `null` if no resumed wait is pending (including early-cancelled waits and pre-scheduled `hold42`). This lets `chapter4-rounds.js` distinguish a real resumed wait from an early cancel and align to the exact clamped pulse.

Also updated: `repo/score/tools/jobs.json` (12 new `four_wait_*` comparison jobs), `repo/score/README.md`, and `repo/score/HANDOFF.md`.

## 2. Proposed patch in `repo/play/src/chapter4-rounds.js`

Only `repo/play/src/chapter4-rounds.js` was changed under `repo/play/src/`, and `repo/play/dist/index.html` was rebuilt (`cd repo/play && node build.mjs`). Every changed line and its reason:

- **Line 6 (comment):** Updated the header note to state that hangs during a round hold via `score.wait()` and resume via `score.go({ by: 'pulse', at })` in `resume()`, while `hush()` and `again()` still handle the silence before entry.
- **Line 49 (`strike(n)`):** Added `this.held4 = 0; this.from0 = n;`. Clears any held flag on a fresh cue start and records the count `n` the cue started on so elapsed pulses since cue start (`2 * (this.c - this.from0)`) are exact across the 36-pulse wrap.
- **Line 50 (`hush()`):** Added `this.held4 = 0;`. Ensures cutting the cue (before entry, missed entry, late entry, or fallback when `wait()` is unavailable) never leaves `held4` set.
- **Line 51 (`unhold()`):** Added `unhold() { if (!this.held4) return; this.held4 = 0; this.w.sound.score?.go?.({ by: 'pulse' }); }`. Releases any active wait cleanly when a round finishes, is skipped, or is left.
- **Line 53 (`tick(dt)`):** Added `|| this.held4` to the `c` guard (`performance.now() < this.deaf || this.held4 || ...`). Keeps `this.clock` advancing steadily while waiting instead of pulling against the frozen `s.counts()`.
- **Line 104 (`stop(n, what, key)`):** Checked `const was = this.hang; super.stop(...); if (was) return;`. During `this.running` when `this.data.cue` is playing and not quiet, calls `s.score?.wait?.()` and sets `this.held4 = 1`; otherwise falls back to `this.hush()` (keeping non-running/no-music cases unchanged).
- **Lines 105–113 (`resume()`):** Overrides `Phrase3.resume()`. When `!this.held4`, delegates to `super.resume()`. When `this.held4` is set:
  1. Clears `this.held4 = 0; this.hang = null;`.
  2. Computes `at = Math.max(0, Math.ceil(2 * (this.c - f0) - 1e-6))` and calls `sc.go({ by: 'pulse', at })`, reading `ck = sc.clock()`. (Falls back to `super.resume()` if `res == null || !ck`.)
  3. Checks `real = ck.resumeSince != null`. On a real wait, takes the exact clamped resumed count `nRes = f0 + ck.resumeSince / 2` and `dtGo = Math.max(0, (res - performance.now()) / 1000) / this.pace`; on an early cancel (`!real`), takes the unbroken live music count `nRes = f0 + (ck.sinceCue + ck.phase) / 2` and `dtGo = 0`.
  4. Chooses target count `m` on a half-count boundary `>= this.c + 0.25` and `>= nRes` (preserving `Phrase3`'s early-release-before-tap target `H.n` when applicable) and `T = this.clock + dtGo + (m - nRes)`, stepping `m` and `T` together by `+0.5` until `T - this.clock >= 0.25` and catch-up speed `(m - this.c) / (T - this.clock) <= 1.6`. She never moves backwards and meets the resumed pulse cleanly.
  5. Sets `this.go = { from: this.c, t: this.clock, m, T }`, updates `this.half = ((f0 + T - m) % 1 + 1) % 1` so `tick(dt)` locks cleanly to the resumed phase, and sets `this.deaf = (real ? res : performance.now()) + 60` so `tick(dt)` does not chase pre-resume audio during the output delay.
- **Line 126 (`update(dt)`):** Changed `this.quiet ? 0` to `this.quiet || this.held4 ? 0`. Preserves the existing behaviour where memory relaxes toward `0` while she hangs so the phrase comes back whole.
- **Line 131 (`finish(v)`):** Added `this.unhold();` at the start so ending a round never leaves the score waiting.
- **Line 135 (`mark()`):** Added `this.unhold();` on the non-running branch (the running branch calls `this.resume()` which already calls `go()`), so pressing `M` never leaves the score waiting.
- **Line 136 (`leave()`):** Added `leave() { this.unhold(); super.leave(); }` so leaving a round never leaves the score waiting.

## 3. Regression and option checks

All 81 jobs in `before-score/tools/jobs.json` were rendered from `before-score/score.js` and from `repo/score/score.js` through `render-ws.cjs`:

- **JSON notes:** **81 / 81 byte-for-byte identical** (`0` differences).
- **Audio:** largest sample difference across all 81 jobs is **`2.265e-5`** (`p_learn`, normal WebAudio noise jitter; well under `1e-4`).
- **All 8 `piet36` baseline jobs (unwaited):**
  - `six_mooring-piet-certain`: JSON same, max diff `0.000e+00`
  - `six_mooring-piet-certain-remade-noor`: JSON same, max diff `0.000e+00`
  - `six_mooring-together`: JSON same, max diff `1.192e-07`
  - `six_mooring-together-empty`: JSON same, max diff `0.000e+00`
  - `six_mooring-piet-remade`: JSON same, max diff `0.000e+00`
  - `six_learn-mooring-piet-full`: JSON same, max diff `0.000e+00`
  - `six_learn-mooring-piet-slow`: JSON same, max diff `1.192e-07`
  - `six_mooring-foot`: JSON same, max diff `0.000e+00`
- **Runs from the top and Ebb waits:** `top_mooring-piet` (`1.788e-07`), `heart_mooring-piet` (`1.192e-07`), `top_ebb` (`1.788e-07`), `ebb_wait-full-1` (`1.192e-07`), `ebb_learn-three-waits` (`1.192e-07`), all JSON identical.
- **`piet36` options tested with waits:**
  - `from: 32` wrapping across pulse 36: resumes viola B4 tie cleanly on pulse 33 (`0.400 s`).
  - `memory: 0.6`: pulse 9 return speaks full at `m = 0` (both resumed viola E4 tie and cello C3); forgetting resumes on pulse 10 (`m = 0.6`, dropping weak cello notes).
  - `mooring-together` (`post: 'foot', wrist: true`): 74 notes (`73 + 1` viola tie), zero double-struck foot, cello, or horn.
  - `mooring-piet-remade` (`tempoMap` 2/3 speed, `post: 'rope'`): 57 notes (`56 + 1` viola D4 tie of `0.600 s` on pulse 31), zero double-struck rope or cello.
  - `'piano'` arrangement: 25 notes, resumes `viola` tie cleanly, skips `pedal`.
  - Early cancel (`go()` before `holdTime - WAIT_MARGIN`): JSON byte-for-byte identical, audio max diff `0.0`.
- **Untouched files:** `repo/score/samples/` (`0` files changed vs `before-score/samples/`), `repo/story/` (`0` files changed vs `before-story/`), `repo/play/src/` (only `chapter4-rounds.js` changed vs `before-play-src/`).

## 4. `drive4-probe.cjs` results

### Run 1: `HANGS=2.5` (`'?figure=plain&chapter=4' - 'Restore' 900`)

Ended at the card (`his half restore sure 0.675`), `walked by itself []`, `errors []`.

```text
step {"mooring-sit":{"cue":"learn-mooring-piet","n":227,"hangs":1,"worst":0,"after":[],"silent":[],"was":0,"since":0.1833000000000029,"waits":1,"wasW":false,"strikes":0,"hung":1.216599999999998,"pend":1,"gap":0.1166999999999971},
  "mooring-leap":{"cue":"learn-mooring-piet","n":378,"hangs":0,"worst":0,"after":[],"silent":[],"was":0,"since":15.299699999999893,"waits":0,"wasW":false,"strikes":0},
  "mooring-back":{"cue":"learn-mooring-piet","n":224,"hangs":1,"worst":-1.87,"after":[-0.06],"silent":[0.12],"was":0,"since":2.1830999999999867,"waits":1,"wasW":false,"strikes":0,"hung":1.8666000000000054,"pend":0,"gap":0.11659999999999128},
  "mooring-piet":{"cue":"learn-mooring-piet","n":479,"hangs":4,"worst":0.04,"after":[0,0],"silent":[0.12,0.12],"was":0,"since":0.849899999999994,"waits":4,"wasW":false,"strikes":0,"hung":2.05,"pend":1,"gap":0.11660000000000581}}
```

- Every `after` value is within `±0.15` and none is `null` (`-0.06`, `0`, `0`).
- Every `silent` value is `0.12 s` (well under `0.6 s`, down from `0.75–1.22 s` before).
- `waits === hangs` in every round with music (`1/1`, `0/0`, `1/1`, `4/4`).
- Note on `mooring-back`'s `worst: -1.87`: that comes from `mooring-back`'s 1.1 s `stay` stillness at the end of count 16 (`this.c` clamped at `17` while `this.over` is still `null` and the loop continues); it also appears with zero hangs in Run 2 below (`worst: -3.1`). On `mooring-piet` (no `stay`), `worst` across 479 frames after hangs is `0.04` pulses.

### Run 2: `LATE=1` (`'?figure=plain&chapter=4' - 'Restore' 900`)

Ended at the card (`his half restore sure 0.84375`), `walked by itself []`, `errors []`.

```text
step {"mooring-sit":{"cue":"learn-mooring-piet","n":250,"hangs":0,"worst":0,"after":[],"silent":[],"was":0,"since":13.16649999999993,"waits":0,"wasW":false,"strikes":0},
  "mooring-leap":{"cue":"learn-mooring-piet","n":377,"hangs":0,"worst":0,"after":[],"silent":[],"was":0,"since":15.283099999999884,"waits":0,"wasW":false,"strikes":0},
  "mooring-back":{"cue":"learn-mooring-piet","n":358,"hangs":0,"worst":-3.1,"after":[],"silent":[],"was":0,"since":14.966399999999906,"waits":0,"wasW":false,"strikes":0},
  "mooring-piet":{"cue":"learn-mooring-piet","n":680,"hangs":1,"worst":0.05,"after":[0],"silent":[0],"was":0,"since":8.866399999999988,"waits":0,"wasW":false,"strikes":0,"hung":0.2166999999999826,"pend":0,"gap":0}}
```

- The single `LATE=1` hang (`mooring-piet`, `late5`, duration `0.217 s`) cleared before the next pulse boundary, so `go()` cancelled the pending wait without dropping the music (`silent: [0]`, `waits: 0`) and `resume()` kept her locked to the live pulse (`after: [0]`, `worst: 0.05`).

## 5. Listening verdict, pair by pair (`out/renders-T-waits/`)

All twelve MP3s (`four_wait_*_{old,new}.mp3`) were listened to in full, and the viola wait fade was auditioned at `0.14 s` (Ebb's value) versus `0.075 s` before settling on **`0.075 s`** for `piet36` (keeping `openTau = 0.04 s` on `playBand` ties).

- **Fade time (`0.14 s` vs `0.075 s` for bowed viola):** `0.14 s` was too long for the bright solo viola: at full speed (`0.40 s` a pulse), the dry viola stayed audible nearly a whole pulse past the hold (`-36.2 dB` at `+290 ms`, `-39.2 dB` at `+390 ms`), feeling sluggish as if the player kept bowing after she stopped. Shortening `piet36`'s wait fade to **`0.075 s`** lifts the bow crisply right on the pulse (`-34.0 dB` by `+140 ms`, down to the hall tail by `+200 ms`) with zero click.
- **Resumed viola tie (`openTau = 0.04 s`, mid-take `offSec`):** Sounds genuinely like one note taken up again — setting the bow gently back on the string without the initial bow bite — rather than a second articulated attack (`-22.4 dB` smooth entry vs `-19.9 dB` on the next fresh onset).
- **Plucked cello into silence:** Does not ring on oddly. Because a 1-pulse cello note ends at `holdTime`, `wait()` lets its damped pulse finish naturally (`-29.0 dB` at `4.85 s` dropping to `-41.4 dB` at `4.95 s`, gone into room decay within `150 ms`).

Pair-by-pair verdicts:

1. **`four_wait_viola_1_old.mp3` vs `four_wait_viola_1_new.mp3` (mid-viola E4 on pulse 9, rate 1):** **New is clearly better.** Old chops E4 and restarts on bare cello C3, leaving an awkward one-pulse hole in the melody; new lifts the bow cleanly at `3.66 s` (`tau = 0.075 s`) and sets it back down seamlessly into the second half of E4 at `6.26 s` so the phrase continues unbroken to C4.
2. **`four_wait_viola_075_old.mp3` vs `four_wait_viola_075_new.mp3` (mid-viola E4 on pulse 9, rate 0.75):** **New is clearly better.** At learning speed the missing viola pulse in old (`0.533 s` of bare cello) is even more conspicuous; in new, the resumed second half of E4 sounds completely natural like one long bowed note picked back up.
3. **`four_wait_cello_1_old.mp3` vs `four_wait_cello_1_new.mp3` (cello-only pulse 11 into pulse 12, rate 1):** **New is modestly better.** Neither has a crossing viola note, and the difference is subtle, but old cuts the cello's last 100 ms early and kills the room bus before restarting it on Fmaj7, whereas new lets cello E2 complete its damped decay naturally into the hall and holds the room continuously into pulse 12.
4. **`four_wait_cello_075_old.mp3` vs `four_wait_cello_075_new.mp3` (cello-only pulse 11 into pulse 12, rate 0.75):** **New is modestly better.** Same as full speed: cello E2 finishes cleanly into the hall tail without ringing on oddly, and Fmaj7 enters cleanly out of the same continuous room without the abrupt cutoff of `cue('off')`.
5. **`four_wait_three_1_old.mp3` vs `four_wait_three_1_new.mp3` (three waits in one pass: pulses 5, 20, 29, rate 1):** **New is much better.** Across a whole pass with repeated hangs, old breaks the melody twice (missing the second halves of C4 on pulse 5 and F#4 on pulse 29) and sounds stop-start; new holds the phrase together through all three waits, taking up C4 and F#4 cleanly without double-striking cello or breaking pulse 20.
6. **`four_wait_three_075_old.mp3` vs `four_wait_three_075_new.mp3` (three waits in one pass: pulses 5, 20, 29, rate 0.75):** **New is much better.** At slow learning speed, taking up C4 and F#4 on pulses 5 and 29 keeps the contour of Piet's line intact across three long waits while the solo cello pulse at 19 settles cleanly into silence before pulse 20.

## 6. What I did not check or am not sure of

- I did not play `MARK=1` (skipping mid-hang with `M`) or `RELOAD` / leaving mid-hang in the browser, because only the two probe runs (`HANGS=2.5` and `LATE=1`) were requested; `finish()`, `mark()`, and `leave()` clear `this.held4` via `unhold()` by inspection.
- In `LATE=1`, only one brief hang (`0.217 s`) occurred and took the early-cancel branch (`waits: 0`, `silent: [0]`, `after: [0]`), so `LATE=1` did not exercise a `0.6–0.9 s` hang right near the `holdTime` boundary. That boundary path is covered in `score.js` (`clock().resumeSince` scans `l.waits` even while `t < w.start`), and `HANGS=2.5` verified all real-wait resumes (`waits === hangs`, `after` `-0.06, 0, 0`, `silent` `0.12 s`).
- I did not audition `mooring-together` or `mooring-piet-remade` waits as separate MP3s (only verified their note tables, ties, and absence of double-struck foot/rope/cello by render inspection), since the game only waits in `learn-mooring-piet` rounds.
