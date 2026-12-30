# Answer to Job C1: `top-herring`, `wait()`/`go()`, and Recut Herring Stage Cues

For the worker integrating this in `play/src/` (`top.js`, `watched.js`, `sound.js`, `chapter2.ink`).

---

## 1. Cue Names, Options, and Lengths

| Cue | How the game calls it | Required options | Danced length (from first note) | Full length to silence (with ending chord + room tail) |
|---|---|---|---|---|
| `top-herring` | `score.cue('top-herring', { from: 0, now: true })` (or `{ from: 0, now: true, memory: 'follow' }`) | `{ from: 0, now: true }` for an immediate start from pulse 0; add `memory: 'follow'` so `setMemory()` works while it plays (just like `learn-` cues) | **47.636 s** (52 counts across 3 stretches; 47.633 s target, +2.3 ms) | ~52.8 s (3.68 s fading Am9 chord + ~1.5 s room tail, then silence) |
| `herring-certain` | `score.cue('herring-certain')` (or `{ from: 0, now: true }`) | **None.** `rate: 1.101`, `top: true`, `intro: 0`, `length: 40`, `ending: 'herring'` are built into `CUE_TABLE`. Passing `{ rate }` still overrides if ever needed. | **14.17 s** (`14.169 s` = 13 counts, 39 pulses at `rate: 1.101`, 1.090 s/count) | ~19.7 s (+0.5 s breath-in from silence without `now: true`, 3.68 s fading Am9 chord + ~1.8 s room tail, then silence with tape hiss off) |
| `herring-remade` | `score.cue('herring-remade')` (or `{ from: 0, now: true }`) | **None.** `rate: 0.734` (`1.101 * 2/3`), `top: true`, `intro: 0`, `length: 40`, `ending: 'herring'` are built into `CUE_TABLE`. | **21.25 s** (`21.253 s` = 13 counts, 39 pulses at `rate: 0.734`, 1.635 s/count — half as long again, matching `watched.js` `pace: OWN * 1.5`) | ~26.8 s (+0.5 s breath-in from silence without `now: true`, 3.68 s fading Am9 chord + ~1.8 s room tail, then silence with tape hiss off) |

Untouched cues: `learn-herring`, `shoal`, `count-lost`, all Chapter 1 cues, and all other section cues are unchanged.

---

## 2. Added Functions, Options, and Examples

### 2.1. Starting `top-herring` with memory following
```js
score.setMemory(0.4);
score.cue('top-herring', { from: 0, now: true, memory: 'follow' });
// Later, as the player gets surer or hesitates:
score.setMemory(0.1);
```
Without `memory: 'follow'`, `top-herring` plays at fixed `memory: 0` (certain). With `memory: 'follow'`, it follows `score.setMemory(0..1)` smoothly with `memorySeconds`, thinning passing notes and inner accompaniment while keeping bass notes (`keep: 1.3`) and phrase openings/closings (`keep: 1.1..1.2`), including during waits.

### 2.2. Counting stretches with `score.onCount`
Three stretch-aware forms were added while keeping `score.onCount([7, 4], fn, { unit })` and `score.onCount('herring', fn)` unchanged for every other cue:
- `score.onCount('top-herring', fn, { ahead })` — counts of that specific multi-stretch cue.
- `score.onCount('stretch', fn, { ahead })` — counts of any active multi-stretch cue.
- `score.onCount(fn, { ahead })` — shorthand for `'stretch'`.

```js
const stop = score.onCount('top-herring', (c) => {
  // c.stretch:          'laying-out' | 'rise' | 'herring'
  // c.stretchIndex:     0 | 1 | 2  (also c.index)
  // c.count, c.of:      1..34 of 34 | 1..5 of 5 | 1..13 of 13
  // c.starts, c.last:   first / last count of the stretch
  // c.countSeconds:     0.8 | 1.2267 | 1.0899 (also c.countMs)
  // c.unit, c.rate:     pulses per count & pulse rate of this stretch
  // c.heardAt:          performance.now() when this count leaves the speakers
  // c.nextCountHeardAt: performance.now() when this count ends / next starts
  // c.endHeardAt:       performance.now() when this stretch ends
  // c.waiting:          false (onCount does not fire while waiting)
}, { ahead: 0.12 });
```
`onCount` emits exactly **52 counts** (34 + 5 + 13) and stops before the final resolving cadence chord at pulse 122 (so there is never a bogus count 14).

### 2.3. Reading every frame with `score.clock()`
During `top-herring`, `score.clock()` returns all standard fields (with `period` and `rate` set to the active stretch's own speed) plus:
```js
const c = score.clock();
// c.stretch          'laying-out' | 'rise' | 'herring'
// c.stretchIndex     0 | 1 | 2
// c.count            1..34 | 1..5 | 1..13 (stays frozen while waiting)
// c.of               34 | 5 | 13
// c.countPhase       0..1 within current count (1 while waiting)
// c.countSeconds     0.8 | 1.2267 | 1.0899
// c.countHeardAt     performance.now() when current count was heard
// c.nextCountHeardAt performance.now() when next count is heard (null while waiting before go())
// c.waiting          true while holding in the vamp, else false
// c.waitPending      true after wait() while finishing the current count before the hold starts
// c.waitHeardAt      performance.now() when the hold started/starts (or null)
// c.resumeHeardAt    performance.now() when go() will resume (or null)
// c.waitedSeconds    cumulative seconds waited so far (including active wait)
// c.vampPhase        0..1 through the current vamp pulse while waiting
```
On all non-stretch cues, `score.clock()` returns its existing fields unchanged plus `waiting: false`.

### 2.4. Holding and resuming with `score.wait()` and `score.go(opts)`
```js
// Player is late on a move: finish the current count, then hold quietly on the chord
const holdHeardAt = score.wait(); // performance.now() when the hold is heard (or null)

// Player catches up: go on from the count where it stopped
const goHeardAt = score.go();                 // resumes at the next count of the vamp (default)
const goFastAt  = score.go({ by: 'pulse' });  // or at the next pulse of the vamp
```
- Calling `wait()` when already waiting is idempotent and returns the same `holdHeardAt`.
- Calling `go()` before the pending hold even begins cancels the pending wait (0 s waited) and returns the original count boundary's `heardAt`.
- Calling `go()` when not waiting returns `null`.
- Calling `wait()` on a non-stretch cue, while paused, or after the final count has passed returns `null`.

### 2.5. Extending to Chapter 3 and later chapters (`STRETCHES`)
Multi-stretch cues are driven by the exported `STRETCHES` table (`score.js`). Adding Chapter 3 (`top-mooring-noor`, 24 counts in eight threes at 0.8 s/count) is one entry in `STRETCHES` (plus its stretch writer in `writtenStretch`) and one line in `CUE_TABLE` — or dynamically via `defineCue`:
```js
score.defineCue('top-mooring-noor', {
  like: 'top-herring',
  stretches: ['laying-out', 'rise', 'herring', { id: 'mooring-noor', counts: 24, unit: 2, rate: 1, tail: 0, plan: 'mooring-noor' }],
  ending: 'mooring-noor',
});
```
When Herring is no longer the last stretch (`s.isLast === false`), it automatically omits its closing cadence and goes straight from its empty 13th pulse into the next stretch.

---

## 3. Table of Times (With and Without Waits)

### Treating Laying Out's odd third of a pulse
Laying Out is 820 frames at 30 fps = **27.3333 s**, which is 68⅓ pulses of the 0.4 s base clock (34 counts of 0.8 s = 27.2000 s, plus **4/30 s = 0.1333 s** = ⅓ pulse).
- Counts 1–33 (pulses 0–65, `0.000–26.400 s`) run on the untouched 0.4000 s base clock (`rate: 1`, 0.8000 s/count) and play Laying Out's chosen notes note-for-note.
- Count 34 (pulses 66–67, `26.400–27.200 s`) plays a quiet 2-pulse Fmaj7 seated cadence, and the extra `4/30 s` (`133.3 ms`, `tail: 4/30` in `STRETCHES['laying-out']`) sits at the very end of Count 34 (`27.200–27.3333 s`) as a short breath before Getting Up's Count 1 lands at **27.3333 s** (`+0.00 ms` grid error).

### Stretch timeline without waits (`top-herring.mp3`, first note at `t0 = 0.0600 s`)

| Stretch | Counts | Unit (pulses/count) | Rate | Pulse length | Count length | First pulse (cue-relative) | Start time (after first note) | End time (after first note) | Target |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `laying-out` | 34 | 2 | `1` | 0.4000 s | 0.8000 s (count 34: 0.9333 s incl. 4/30 s breath) | 0 | **0.0000 s** | **27.3333 s** | 27.333 s |
| `rise` | 5 | 3 | `45/46` (`0.9783`) | 0.4089 s | 1.2267 s | 68 | **27.3333 s** | **33.4667 s** | 33.467 s |
| `herring` | 13 | 3 | `1.101` | 0.3633 s | 1.0899 s | 83 | **33.4667 s** | **47.6356 s** | 47.633 s |
| Ending chord | — | — | `1.101` | — | — | 122 | **47.6356 s** | ~52.8 s (silence) | — |

### Wait timeline in `top-herring-waits.mp3` (first note at `t0 = 0.0600 s`)
Three waits were scheduled in `jobs.json` (`top_herring-waits`):
1. **Wait 1 — Laying Out (3 counts = 2.4000 s):** `wait()` called at `11.0 s` (during Count 14); holds at Count 15 boundary **`11.2600 s`** (`11.2000 s` after first note) over **D6/9**; `go()` called at `13.2 s`; resumes Count 15 at **`13.6600 s`** (`13.6000 s` after first note).
2. **Wait 2 — Getting Up (2 counts = 2.4533 s):** `wait()` called at `31.8 s` (during Count 2); holds at Count 3 boundary **`32.2467 s`** (`32.1867 s` after first note) over **D6/9**; `go()` called at `34.1 s`; resumes Count 3 (G6/9) at **`34.7000 s`** (`34.6400 s` after first note).
3. **Wait 3 — Herring (4 counts = 4.3597 s):** `wait()` called at `44.5 s` (during Count 6); holds at Count 7 boundary **`44.9195 s`** (`44.8595 s` after first note) over **Fmaj7**; `go()` called at `48.7 s`; resumes Count 7 at **`49.2792 s`** (`49.2192 s` after first note).

| Landmark | No wait (after first note) | With 3 waits (after first note) | Shift | Expected wait sum | Error |
|---|---:|---:|---:|---:|---:|
| `laying-out` start | 0.0000 s | 0.0000 s | +0.0000 s | 0.0000 s | 0.000 ms |
| `rise` count 1 | 27.3333 s | 29.7333 s | +2.4000 s | 2.4000 s (W1) | 0.000 ms |
| `herring` count 1 | 33.4667 s | 38.3200 s | +4.8533 s | 4.8533 s (W1+W2) | 0.000 ms |
| `herring` end / final chord | 47.6356 s | 56.8486 s | +9.2130 s | 9.2130 s (W1+W2+W3) | 0.000 ms |

---

## 4. Composition of the Joins, Getting Up, and Endings (In Notes)

All three stretches stay on Inward's four-chord cycle **Am9 -> Fmaj7 -> D6/9 -> G6/9** in the same `'band'` room and ensemble (`band-marimba`, `band-organ`/`band-chord`, `band-bassclar`, `band-clarinet`, `band-viola`, `band-voice`):

1. **Laying Out (pulses 0–65, `0.000–26.400 s`):** Three complete elevens, identical to `laying-out-certain` (`5+6`, `intro: 0`, `human: 0.3`):
   - Eleven 1 (0–21, `full`): Am9 -> Fmaj7, clarinet tune `E5 C5 B4 E5 C5`, voice `E5`.
   - Eleven 2 (22–43, `full`): D6/9 -> G6/9, clarinet tune `F#5 E5 D5 E5 B4`, viola `A4`/`B4`, voice `E5`.
   - Eleven 3 (44–65, `less`): Am9 -> Fmaj7, clarinet tune `E5 C5 B4 E5 C5` finishing on pulse 63, pulses 64–65 resting over `E4*`.
2. **Join 1 — Laying Out into Getting Up (pulses 66–67 + `4/30 s` breath, `26.400–27.333 s`):**
   - Eleven 3 has just completed **Am9 -> Fmaj7**, leaving **D6/9 -> G6/9** as the natural second half of the cycle to carry the getting up back into Herring's **Am9**.
   - Instead of cutting off a two-pulse fragment of Eleven 4, pulses 66–67 settle quietly on **Fmaj7** as she sits down on the floor: `band-bassclar` `F2` (2 pulses), `band-chord` Fmaj7 (2 pulses), `band-marimba` `F3` (pulse 66) -> `C4` (pulse 67), clarinet silent. The chord releases into the `0.133 s` breath (`27.200–27.333 s`), so **D6/9** arrives fresh on Count 1 of Getting Up at `27.333 s`.
3. **Getting Up (`rise`, 5 counts of 3 pulses = 15 pulses, `27.333–33.467 s`, `rate: 45/46`):**
   - **Counts 1–2 (pulses 0–5, floor work — arm sweep, leg behind):** **D6/9**. Bass clarinet `D2`; organ `[F#3, A3, B3]`; marimba 3-pulse rising arpeggio `D3–A3–F#4`, then `D3–A3–E4`; clarinet enters low and climbs `F#4` (Count 1) -> `A4` (Count 2).
   - **Counts 3–5 (pulses 6–14, knee, turn round, stand into wide lunge):** **G6/9**. Bass clarinet `G2`; organ `[B3, D4, E4]`; viola enters warmly (`D4` -> `E4` -> `D4`); marimba `G3–D4–B4`, `G3–D4–A4`, `G3–D4`; clarinet lifts to `B4` (Count 3), dips to `A4` on the fold (Count 4), and rises back to `B4` for two pulses on Count 5 (pulses 12–13).
4. **Join 2 — Getting Up into Herring (pulse 14 of `rise`, `33.058–33.467 s`):**
   - Pulse 14 (the final pulse of Getting Up) is a **1-pulse empty breath** (0 notes across the band). It foreshadows Herring's empty thirteenth pulse, lets the tempo shift cleanly from `0.409 s/pulse` to `0.363 s/pulse`, and leaves the clarinet's `B4` stepping straight up into Herring's opening `C5` over **Am9** at `33.467 s`.
5. **Herring 13-count recut & Ending (used in `top-herring`, `herring-certain`, and `herring-remade`):**
   - 13 counts of 3 pulses = **39 pulses = exactly 3 bars of 13 pulses** (`0..12`, `13..25`, `26..38`), keeping every bar's empty 13th pulse (pulses 12, 25, 38: 0 notes).
   - **Bar 0 (pulses 0–12, Am9):** `C5(3), D5(3), E5(3), G5(3), rest(1)` — unchanged.
   - **Bar 1 (pulses 13–25, Fmaj7):** `E5(6), D5(3), C5(3), rest(1)` — unchanged.
   - **Bar 2 (pulses 26–38, cadential compression D6/9 -> G6/9):** Pulses 26–31 stay on **D6/9** (`D5(3), B4(3)`, bass `D2`, organ `[F#3, A3, B3]`, viola `F#4`), pulses 32–37 move to **G6/9** (`A4(3), B4(3)`, bass `G2`, organ `[B3, D4, E4]`, viola `D4`), and pulse 38 is the **third empty thirteenth pulse** (`0` notes).
   - **Final cadence (pulse 39, `14.169 s` in `herring-certain`, `21.253 s` in `herring-remade`, `47.636 s` in `top-herring`):** Immediately after the empty 13th breath on pulse 38, a single resolving **Am9** chord lands with `fade: 1` (3.68 s natural decay into the 1.85 s band room, then silence with room air and cassette hiss faded off):
     - `herring-certain` and `top-herring`: `band-clarinet` `A4`, `band-bassclar` `A2`, `band-chord` Am9, `band-viola` `C4`, single gentle `band-marimba` `A3`.
     - `herring-remade`: dual `band-clarinet` `A4 + E4`, `band-bassclar` `A2`, `band-chord` Am9 (no marimba or viola).

### What makes `herring-remade` "remade" to the ear (and how it is kept at half as long again)
1. **Dual harmonised clarinets (`remade: [1]` via `underOf`):** Every clarinet note carries a second clarinet a third or fourth underneath (`C5+A4, D5+B4, E5+C5, G5+E5 | E5+C5, D5+A4, C5+A4 | D5+B4, B4+F#4, A4+E4, B4+G4 | A4+E4` at the ending).
2. **Organ-and-bass-clarinet ground without marimba or viola (`full: false`):** Where `herring-certain` has a bright marimba pulse and lyrical viola, `herring-remade` keeps only the organ pulse figure, organ pad, and bass clarinet, giving it a heavier, slower tread.
3. **Closer sound (`tape: 0.08` vs `0.25`)** and **two-thirds speed (`rate: 0.734`, 1.635 s/count, 21.25 s for 13 counts):** Six longer/fade clarinet takes (`64@3.68s fade`, `66@1.68s`, `67@1.68s`, `72@3.12s`, `76@3.24s`, `79@1.68s`) were generated with `make-band.py` so every slow 3- and 6-pulse note sustains its full duration without cutting off early.

---

## 5. How Waiting Sounds and How Late `wait()` Can Be Asked For

- **Sound while waiting:** When the hold begins at the end of the current count, the clarinet tune, viola, and voice stop (any melody note crossing the boundary glides smoothly out over `tau = 30 ms`). The band holds quietly (`~10–12 dB` below the active stretch) on the exact chord of the count just finished, keeping the stretch's own pulse (`0.400 s`, `0.409 s`, or `0.363 s`) with a soft low-mid marimba pattern (`br: 0.86`), soft bass clarinet root on every vamp count downbeat, and a quiet organ chord (`band-chord` in Laying Out, `band-organ` in Getting Up and Herring). When `go()` resumes, the full band and tune step straight back in on the downbeat of the next vamp count (or pulse if `{ by: 'pulse' }`).
- **How late `wait()` can arrive and still hold before Count `k+1`:**
  - **Audio cutoff:** **`50 ms + score.latency()`** before Count `k+1`'s `heardAt` (`WAIT_MARGIN = 0.05 s` on the audio clock: `ctx.currentTime <= t_{k+1} - 0.05`). Already-scheduled notes for Count `k+1` within the `0.22 s` stretch lookahead horizon are cancelled silently (`gain = 0`, `stop()`) before they begin rendering.
  - If `wait()` arrives *later* than `50 ms + score.latency()` before Count `k+1`'s `heardAt`, Count `k+1` plays cleanly and the hold starts at Count `k+2`. Because `wait()` returns the exact `holdHeardAt`, the caller always knows which boundary was caught.
  - **Note on `onCount` `ahead`:** If you listen to `onCount` with default `ahead: 0.12` (120 ms) and call `wait()` between `120 ms` and `50 ms` before Count `k+1`, `onCount` may already have fired a speculative event for Count `k+1` before `wait()` cancelled it (and will fire Count `k+1` again with its new `heardAt` after `go()`). To avoid speculative events, either call `wait()` more than `ahead + score.latency()` early, use `ahead: 0.04`, or ignore `onCount` events with `heardAt >= holdHeardAt` while waiting.

---

## 6. What Changed in `repo/score/`

### `repo/score/score.js` (`143,251 -> 168,716`, `+25,465` bytes), by function
- `placeSeven`: added 3-bar cadential branch (`D6/9 -> G6/9` in Bar 2, `end: true` at pulse 39) when `plan === 1 && o.ending === 'herring'`.
- `writtenChairs`: uses `HERRING_CADENCE` in Bar 2 when `at.cadence`, fixes viola inner voice on G6/9 (`D4`), uses strict boolean `first = i === 0 || !!(at.cadence && i === 2)`, and writes the pulse-39 resolving `Am9` ending for `v = 0` and `v = 1` (both `'band'` and `'piano'`, with dual clarinet `A4 + E4` for `remade`).
- Added piece-so-far helpers (`STRETCHES`, `HERRING_CADENCE`, `HERRING_MARIMBA`, `VAMP_MARIMBA`, `buildStretches`, `stretchForStep`, `pieceSecAt`, `chordAtStretchStep`, `bandToPiano`, `writtenStretch`, `writtenVamp`).
- `BASE`, `CUE_TABLE`: added `ending: null, stretches: null` to `BASE`; added `'top-herring'`; recut `'herring-certain'` (`length: 40, ending: 'herring'`) and `'herring-remade'` (`rate: 0.734, length: 40, ending: 'herring'`); kept `'learn-herring'` explicitly at `length: 0, ending: null`.
- `Rig.playBand`, `Rig.playRecording`, `Rig.play`: added `fadeAt(at, tau)` on returned note handles for click-free fade of crossing notes on `wait()`/`go()`.
- `Engine.applyTone`: glides cassette `tape` hiss off cleanly once `l.endSilenceAt` is reached on cues with `ending` (preserving `.6` tau on normal `cue('off')`).
- `Engine.startCue`, `compose`, `endLayer`: initializes `layer.stretches`, `stretchEnd`, `waits`, `activeWait`, `stopAt`; passes `ending` into `l.score`; clears waits on `endLayer` and guards `timeAt(old, next)` against `Infinity`.
- `Engine.timeAt`, `pulseAt`, `heardTime`, `stretchClockInfo`: exact multi-speed + wait-shifted time mapping for stretch layers (non-stretch layers untouched).
- `Engine.wait`, `go`, `tickVamp`: count-boundary hold, speculative note cancellation, vamp scheduling, and quantized resume (`by: 'count' | 'pulse'`).
- `Engine.tick`, `pulse`, `note`, `describe`, `emit`, `leanFor`: 0.22–0.25 s horizon on stretch layers, `tickVamp`, silence after `ending` (`endSilenceAt = endAt + 3.8`, no post-ending `people` noises), skip `people` on Herring empty 13th pulses and Join 2 breath, per-stretch `pd`, `e.sec` / `e.ending` support, `stretch`/`vamp` metadata and `cancelled` filtering in `renderOffline`.
- Public API (`makeScore`): added `wait()`, `go(opts)`; extended `onCount`, `clock()`, and `getState()` for stretch cues while preserving existing behavior for all other cues.

### Other files changed under `repo/score/`
| File | Before | After | Delta | Why |
|---|---:|---:|---:|---|
| `samples/band.js` | 1,529,913 B | 1,529,913 B | **0 B** | Untouched (Chapter 1 samples preserved byte-for-byte) |
| `samples/band-company.js` | 2,178,732 B | 2,355,481 B | **+176,749 B** | 6 new slow/fade clarinet takes appended for `herring-remade` (`64@3.68s fade`, `66@1.68s`, `67@1.68s`, `72@3.12s`, `76@3.24s`, `79@1.68s`); all existing takes preserved byte-for-byte |
| `samples/band-notes.json` | 8,971 B | 9,209 B | +238 B | Added `co_extra` list of those 6 clarinet takes |
| `tools/need.mjs` | 1,253 B | 2,105 B | +852 B | Scans slow `herring-remade` (`rate 0.734`) for `co_extra` |
| `samples/make-band.py` | 4,266 B | 6,011 B | +1,745 B | Preserves existing `band.js`/`band-company.js` takes unless `--rebuild`, appending only newly needed takes from `co_extra` |
| `tools/jobs.json` | 6,616 B | 12,174 B | +5,558 B | Added `top_herring`, `top_herring-waits`, `six_herring-remade`, `six_learn-herring`, `six_shoal`, `six_count-lost`; set `six_herring-certain` duration to 24 s |
| `README.md`, `HANDOFF.md` | updated | updated | — | Documented `top-herring`, `wait()`/`go()`, stretch `onCount`/`clock()`, and recut Herring cues |

---

## 7. Verification Results (`check.py` and `test-api.cjs`)

### Before/After Proof Note
Two consecutive renders of the untouched `base/score.js` (`base` vs `base2`) in headless Chromium differ by `1.19e-7` to `1.24e-5` in raw float32 PCM (Web Audio `ConvolverNode` FFT floating-point non-determinism, `-130` to `-154 dB` RMS), while their `.json` note logs are byte-for-byte identical. Comparing `base/` against `repo/` across all 10 regression cues shows **10/10 byte-for-byte identical `.json` files** and float32 differences within the exact same `1.19e-7` to `1.58e-5` Chromium noise floor.

### Printed output of `python3 out/check.py`
```text
=== 1. BASELINE REFERENCE LOUDNESS (untouched base/score.js) ===
  laying-out-certain (0..27.333s): RMS = -23.14 dB, LUFS = -20.6
  herring-certain    (0..14.169s): RMS = -23.39 dB, LUFS = -20.6

=== 2. TOP-HERRING (NO WAITS): TIMING, JOINS, EMPTY 13THS, LOUDNESS, ENDING ===
  [PASS] Getting up count 1 grid = 27.3333s (target 27.3333s, err +0.00 ms)
  [PASS] Getting up count 1 sounding t0 = 27.3303s (err -3.03 ms)
  [PASS] Herring count 1 grid = 33.4667s (target 33.4667s, err -0.00 ms)
  [PASS] Herring count 1 sounding t0 = 33.4627s (err -3.92 ms)
  [PASS] Herring last count end / cadence = 47.6356s (target 47.6333s, err +2.27 ms)
  [PASS] No clipping: peak = 0.3465 (< 0.95), whole LUFS = -20.9
  [PASS] Join 1 (rise) audio breath->attack at 27.333s: pre=-35.0 dB -> post=-25.7 dB (+9.3 dB)
  [PASS] Join 2 (herring) audio breath->attack at 33.467s: pre=-42.6 dB -> post=-25.6 dB (+17.0 dB)
  [PASS] Stretch laying-out loudness: RMS=-23.18 dB (-0.03 vs laying-out-certain), LUFS=-20.6 (+0.0)
  [PASS] Stretch rise       loudness: RMS=-24.02 dB (-0.88 vs laying-out-certain), LUFS=-21.5 (-0.9)
  [PASS] Stretch herring    loudness: RMS=-23.44 dB (-0.05 vs herring-certain), LUFS=-20.6 (+0.0)
  [PASS] top-herring bar 0 13th pulse (@37.826s): notes=0, bar=-24.1 dB, p12=-37.2 dB (drop -13.1 dB)
  [PASS] top-herring bar 1 13th pulse (@42.549s): notes=0, bar=-23.3 dB, p12=-37.2 dB (drop -13.9 dB)
  [PASS] top-herring bar 2 13th pulse (@47.272s): notes=0, bar=-22.7 dB, p12=-35.5 dB (drop -12.8 dB)
  [PASS] top-herring post-tail silence (> 52.8s): RMS=-92.0 dB, peak=0.00021

=== 3. TOP-HERRING-WAITS: EXACT SHIFT TEST & VAMP CHECK ===
  [PASS] Rise shift = 2.400000s (expected 3 LO counts = 2.400000s, err +0.000 ms)
  [PASS] Herring shift = 4.853333s (expected W1+W2 = 4.853333s, err -0.000 ms)
  [PASS] Ending shift = 9.213006s (expected W1+W2+W3 = 9.213006s, err +0.000 ms)
  [PASS] No clipping in waits render: peak = 0.3465, LUFS = -21.2
  [PASS] Vamp in laying-out (11.20..13.60s): notes=12, tune_notes=0, RMS=-33.5 dB (-10.3 dB vs band)
  [PASS] Vamp in rise       (32.19..34.64s): notes=14, tune_notes=0, RMS=-34.9 dB (-11.8 dB vs band)
  [PASS] Vamp in herring    (44.86..49.22s): notes=28, tune_notes=0, RMS=-34.3 dB (-10.9 dB vs band)
  [PASS] top-herring-waits bar 0 13th pulse (@42.680s): notes=0, drop=-13.1 dB
  [PASS] top-herring-waits bar 1 13th pulse (@51.762s): notes=0, drop=-13.9 dB
  [PASS] top-herring-waits bar 2 13th pulse (@56.485s): notes=0, drop=-12.8 dB

=== 4. JOB B: RECUT HERRING-CERTAIN AND HERRING-REMADE ===
  [PASS] herring-certain: 13 counts length = 14.1689s (expected 14.1689s)
  [PASS] herring-certain: no clipping (peak=0.2447), active RMS=-23.21 dB (+0.18 vs base), active LUFS=-20.4
  [PASS] herring-certain: silence after tail (> 20.7s): RMS=-114.1 dB, peak=0.000020
  [PASS] herring-certain bar 0 13th pulse (@4.360s): notes=0, bar=-23.0 dB, p12=-34.7 dB (drop -11.7 dB)
  [PASS] herring-certain bar 1 13th pulse (@9.083s): notes=0, bar=-25.4 dB, p12=-36.2 dB (drop -10.7 dB)
  [PASS] herring-certain bar 2 13th pulse (@13.806s): notes=0, bar=-22.3 dB, p12=-34.4 dB (drop -12.1 dB)
  [PASS] herring-remade : 13 counts length = 21.2534s (expected 21.2534s)
  [PASS] herring-remade : no clipping (peak=0.2759), active RMS=-22.39 dB (+1.00 vs base), active LUFS=-19.5
  [PASS] herring-remade : silence after tail (> 27.8s): RMS=-108.7 dB, peak=0.000041
  [PASS] herring-remade  bar 0 13th pulse (@6.540s): notes=0, bar=-21.5 dB, p12=-38.3 dB (drop -16.8 dB)
  [PASS] herring-remade  bar 1 13th pulse (@13.624s): notes=0, bar=-24.5 dB, p12=-39.1 dB (drop -14.6 dB)
  [PASS] herring-remade  bar 2 13th pulse (@20.708s): notes=0, bar=-20.9 dB, p12=-37.2 dB (drop -16.3 dB)

=== 5. BEFORE/AFTER REGRESSION PROOF (base/ vs repo/) ===
  Note: Chromium OfflineAudioContext ConvolverNode has float32 non-determinism between identical runs:
    base vs base2 b_sketch                  : max_abs=1.192e-07, rms_diff=1.974e-08, json_identical=True
    base vs base2 six_learn-herring         : max_abs=1.013e-05, rms_diff=3.165e-07, json_identical=True
    base vs base2 six_mooring-noor-certain  : max_abs=1.240e-05, rms_diff=1.227e-07, json_identical=True
  [PASS] b_sketch                  : json_byte_identical=True, f32 max_abs=1.192e-07, rms_diff=2.109e-08
  [PASS] stage_restored            : json_byte_identical=True, f32 max_abs=1.192e-07, rms_diff=1.964e-08
  [PASS] stage_remade              : json_byte_identical=True, f32 max_abs=1.192e-07, rms_diff=1.854e-08
  [PASS] stage_marked-tram         : json_byte_identical=True, f32 max_abs=7.987e-06, rms_diff=1.154e-07
  [PASS] six_mooring-noor-certain  : json_byte_identical=True, f32 max_abs=1.240e-05, rms_diff=1.521e-07
  [PASS] six_ebb-certain           : json_byte_identical=True, f32 max_abs=6.318e-06, rms_diff=1.213e-07
  [PASS] six_holding-certain       : json_byte_identical=True, f32 max_abs=1.585e-05, rms_diff=7.477e-08
  [PASS] six_learn-herring         : json_byte_identical=True, f32 max_abs=1.001e-05, rms_diff=2.780e-07
  [PASS] six_shoal                 : json_byte_identical=True, f32 max_abs=7.868e-06, rms_diff=2.815e-08
  [PASS] six_count-lost            : json_byte_identical=True, f32 max_abs=2.146e-06, rms_diff=4.867e-08

=== SUMMARY: 0 failures ===
ALL CHECKS PASSED.
```

### Printed output of `out/test-api.cjs`
22/22 passed, 0 page errors: verified `onCount('top-herring')` (52 counts: 34 + 5 + 13, exact `heardAt` and `countSeconds`), `clock()` across all stretches and `finished`/`onEnd`, `wait()`/`go()`/`go({ by: 'pulse' })`, frozen count during wait, `50 ms` `WAIT_MARGIN` cutoff on both sides (holding at `13260 ms` when > 50 ms early, rolling to `14060 ms` when 36 ms early), `{ memory: 'follow' }` + `setMemory(0.9)`, untouched `onCount([7, 4])` and `onCount('herring')`, `'piano'` arrangement on `top-herring` and `herring-remade`, and 1-line chapter 3 `defineCue('top-mooring-noor', ...)` extension (76 counts).

---

## 8. What Was Listened To (In Full)

Every reference and output recording was listened to in full:
- `repo/design/chapter3/music/sketch/piece-so-far-A.mp3`: heard how Laying Out goes into Herring without a break over the shared four chords and band sound.
- Baseline `herring-certain` and baseline `herring-remade`: heard the full marimba+viola brightness of `herring-certain` versus the dual harmonised clarinets and organ-plus-bass-clarinet ground of `herring-remade`.
- `out/top-herring.mp3` (0:00–0:54): Laying Out plays unchanged through 0:26.4, settles gently on Fmaj7 with a short breath before D6/9 opens Getting Up right at 0:27.33. Getting Up rises cleanly in threes (`F#4 -> A4 -> B4 -> A4 -> B4`) over D6/9 -> G6/9, takes a clean 1-pulse empty breath at 0:33.06, and launches evenly into Herring at 0:33.47 with zero loudness jump (`-20.6` / `-21.5` / `-20.6 LUFS`). All three empty thirteenth pulses breathe cleanly, and the final Am9 chord at 0:47.64 decays naturally through the room tail into silence.
- `out/top-herring-waits.mp3` (0:00–1:04): All three waits (Laying Out 0:11.26–0:13.66, Getting Up 0:32.25–0:34.70, Herring 0:44.92–0:49.28) drop smoothly into a quiet chord vamp with no tune, hold steady pulse, and rejoin cleanly on the downbeat with no click or drift.
- `out/herring-certain.mp3` (0:00–0:24): Full Herring band from count 1, three crisp empty thirteenth pulses, cadential Bar 2 resolving onto Am9 at 0:14.67, warm room tail, and clean silence after 0:20 (first render had `-60 dB` cassette hiss after the tail, which was fixed and verified silent in the final render).
- `out/herring-remade.mp3` (0:00–0:31): Slow, weighty dual harmonised clarinets over organ and bass clarinet for 13 counts (`0:00.5–0:21.75`), every slow 3- and 6-pulse note sustaining whole, three deep empty thirteenth breaths, resolving dual-clarinet `A4+E4` over Am9 at 0:21.75, room tail, and clean silence.

### Things heard that are not perfect yet
1. **Wait 3 mid-note release in Herring (`top-herring-waits.mp3`, 0:44.92):** Herring's 6-pulse `E5` in Bar 1 begins on pulse 13 (Count 5) and crosses into Count 7 (pulse 18). Holding at Count 7 cleanly fades the final pulse of `E5` out (`tau = 30 ms`), and when `go()` resumes on Count 7 (pulse 18), there is one pulse (`0.36 s`) of band accompaniment before the clarinet enters on `D5` at pulse 19 (`0:49.64`). This is true to the score's written notes, though without seeing the dance the clarinet's re-entry sits one pulse after the downbeat of Count 7.
2. **Detached inner organ notes in slow `herring-remade.mp3`:** The 1-pulse inner organ figure notes (`52, 53, 55, 66, 69`) use their existing `0.34 s` takes on the slower `0.545 s` pulse, giving a slightly detached organ tread under the legato dual clarinets. It keeps the slow pulse clear, though generating longer `0.46 s` takes for those five pitches would make the organ pulse smoother if desired.
3. **Join 1 breath (`top-herring.mp3`, 0:27.20–0:27.33):** The `0.133 s` (`4/30 s`) breath absorbing Laying Out's odd third of a pulse reads cleanly as a seated pause before lifting into Getting Up, though listened to purely as audio without the dance it is a slight rhythmic breath before the meter shift.

---

## 9. What Was Not Done or Could Not Be Checked

- **Live in-game run with `play/src/top.js` and `watched.js`:** `play/src/` is read-only and owned by another worker (`top.js` does not exist here yet), so `top-herring`, `wait()`/`go()`, and the recut `herring-certain`/`herring-remade` were verified via `OfflineAudioContext` in headless Chromium (`render-ws.cjs`, `check.py`, `test-api.cjs`) rather than live through speakers with real `AudioContext.getOutputTimestamp()` latency, keyboard input, or browser tab hide/resume mid-wait.
- **Live Bluetooth / high-latency `wait()` edge timing:** `WAIT_MARGIN = 0.05 s` is tested against `ctx.currentTime` in offline mode (`latency = 0`); under live browser output latency, the effective cutoff before `heardAt` is `50 ms + score.latency()`, which should be verified in the live game.
- **Rendered audio listening of `'piano'` arrangement:** `'piano'` was checked programmatically in `test-api.cjs` (note counts and zero errors on `top-herring` and `herring-remade`) but was not rendered to MP3 or listened to by ear.
- **Chapter 3's actual music:** Not written, as requested; only the extensible `STRETCHES` table and 1-line `defineCue` path were built and verified.
