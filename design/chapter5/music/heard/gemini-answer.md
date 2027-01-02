# Chapter five hearing and mends — answer

Full hearing notes and exact proposed lines for `repo/play/src/chapter5-air.js` are in `listen.md`. This report records what changed in `repo/score/` and `repo/play/src/chapter5-phrase.js`, the regression proof, the re-recorded `hear5.cjs` and `measure.py` outputs, and what I heard on the new recordings.

---

## 1. Score changes (`repo/score/score.js`)

No notes of Version V were added, removed, or moved, and `repo/score/samples/` is untouched byte for byte. Six places in `repo/score/score.js` changed:

1. **`EBB_V_FLUTE` (lines 335–339).** Raised `keep` on the first two notes of each rising three-note alto flute answer from `.48` to `.62` (leaving `.76` on the landing third note). In learning rounds starting at `memory = 0.45–0.55`, the first two notes were being dropped by forgetting; at `.62` the rising answer plays intact through ordinary learning while still thinning before the marimba downbeats (`.92`) and hum (`1.15`) under heavy forgetting (`memory >= 0.70`).
2. **`writtenEbbV()` (lines 540, 546).** Raised `band-altoflute` velocity scaling from `.56` to `.68` (`+1.69 dB` on the flute alone) in both `remade` and standard (`certain`/`loop`) branches. Overall loudness of `ebb-certain` moves by `+0.10 dB` (to `-21.1 LUFS`, `0.1 dB` from `mooring-noor-certain`'s `-21.0 LUFS`), while the breath-in windows rise `+0.6` to `+1.5 dB` and the post-`hold42` fifth nine lands at `-31.66 dB` (matching `sketch/ebb-V.mp3`'s `-31.7 dB`).
3. **`CUE_TABLE['ebb-hum']` (line 1044).** Changed `level: .47, fade: 4` to `level: .56, fade: 1.2` (`inTau = 0.40 s` instead of `1.33 s`), keeping `room: 1.7`, `band-humfar`, and `cut: .08`. In the game's 1.2 s corridor walk (`33.84–35.02 s`), `ebb-hum` rises from `-36.7 dB` (peak `0.052`, buried under footsteps) to `-28.5 dB` (peak `0.124`, `+8.2 dB`), while remaining distant and reverberant when left running (`-24.45 dB` offline vs `-26.85 dB` before).
4. **`Engine.startCue()` (lines 1912–1918, 1947).** Added option `stopAfter` (positive integer pulses from `from`; default omitted). When set:
   - sets `layer.stopAt = pulse + stopN * STEPS` (works with any `from`, both rates `0.75` and `1`, `loop: 9`, and pulse waits because `l.next` advances in pulses, not seconds);
   - sets `ending: cue.ending || (cue.ebb45 ? 'ebb' : cue.piet36 ? 'mooring-piet' : 'round')` so the cue gets the clean 2.6 s room tail and silences post-end room noises (`!l.cue.ending`);
   - sets `close: cue.ebb45 === 'loop'`.
   When `stopAfter` is omitted, nothing changes.
5. **`Engine.tick()` (lines 2435–2443).** When a layer with `l.cue.close && l.cue.ebb45 === 'loop'` hits `l.stopAt` (`!l.finished`), computes the wrapped 0-based last pulse `pMod` (honouring `loop` and `loopFrom`). If `pMod !== 44` (a mid-tune stop, not pulse 45), plays one soft felt-muffled low marimba note on the current nine's chord root (`[45, 53, 50, 43, 45]` = `A2, F3, D3, G2, A2`, `vel = .72 * .45`, `ring: true, ending: true`, routed through `bandToPiano` in `'piano'` mode).
   - **Why this close:** Auditioned bare stops vs this single root note on `ebb-one`, `ebb-two`, `ebb-three`, and `mid22` (pulse 22). Stopping bare right after a rising breath-in flute note (`E4`, `F4`, `F#4`) left `ebb-one`, `ebb-two`, and `ebb-three` hanging awkwardly in mid-air; placing one quiet low felt marimba root on the downbeat where the next nine would have started sets the phrase down cleanly without starting a new hum or inventing new melodic material. Ending on pulse 45 (`ebb-four`, whole `ebb`) stays bare and open on the flute's `E4` to match `ebb-certain`; `ebb-held` (`ebb45: 'held'`, solo voice) stays bare so the third G3 hum fades alone into the room.
6. **`api.cue()` (line 2704).** Added `&& opts.stopAfter == null` to the duplicate-cue skip guard so re-cueing with a different `stopAfter` is never ignored.

### Balance before vs after (offline renders)

| Cue / window | Before (dB RMS) | After (dB RMS) | Change |
|---|---:|---:|---:|
| `six_ebb-hum` corridor walk (`0.5–1.7 s`) | -32.59 | -24.89 | +7.70 dB |
| `six_ebb-hum` steady (`0.5–16 s`) | -26.85 | -24.45 | +2.39 dB |
| `six_ebb-certain-v` N1..N5 breath-in windows | -30.31 / -29.54 / -28.92 / -30.83 / -33.11 | -29.34 / -28.95 / -28.05 / -29.71 / -31.60 | +0.59 to +1.50 dB |
| `six_ebb-certain-hold42` post-hold N5 breath-in | -33.18 | -31.66 (sketch `-31.7`) | +1.52 dB |
| `six_ebb-remade-v` N1 / N2 slow / N5 slow breath-in | -30.01 / -30.73 / -31.83 | -29.18 / -29.79 / -30.34 | +0.82 to +1.48 dB |

### Added jobs in `repo/score/tools/jobs.json`

Added eight jobs (101 total): `five_end_ebb-one`, `five_end_ebb-one-wait` (with a 2.2 s pulse wait across pulse 5), `five_end_ebb-two`, `five_end_ebb-three`, `five_end_ebb-four`, `five_end_ebb-whole`, `five_end_ebb-held`, and `five_end_mid22`.

---

## 2. Game-side change (`repo/play/src/chapter5-phrase.js` only)

One line changed; `chapter5-bed.js` needed zero edits because `Held5 extends Phrase5` and inherits `music()`. No other file in `repo/play/src/` was touched, and `repo/play/dist/index.html` was rebuilt with `node build.mjs`.

**File:** `repo/play/src/chapter5-phrase.js`, line 112 (`Phrase5.prototype.music`)

- **Before:**
  ```js
  music() { const s = this.w.sound; if (this.cue && !this.cued) { this.cued = 1; const span = this.last - this.p0 + 1; s.cue(this.cue, { from: (Math.max(0, this.p0 - 1)) % PULSES5, now: true, rate: SUNG5 / this.pace, ...(span === 9 && this.cue === 'learn-ebb' ? { loop: 9 } : {}) }); } }
  ```
- **After:**
  ```js
  music() { const s = this.w.sound; if (this.cue && !this.cued) { this.cued = 1; const span = this.last - this.p0 + 1; s.cue(this.cue, { from: (Math.max(0, this.p0 - 1)) % PULSES5, now: true, rate: SUNG5 / this.pace, ...(span === 9 && this.cue === 'learn-ebb' ? { loop: 9 } : {}), ...(this.cue === 'learn-ebb' || this.cue === 'ebb-held' ? { stopAfter: span } : {}) }); } }
  ```
- **Reason:** Tells `learn-ebb` and `ebb-held` the exact pulse span of the round (`23` for `ebb-held`, `9` for `ebb-one` and `ebb-two`, `13` for `ebb-three`, `22` for `ebb-four`, `45` for `ebb`) so the score ends the round on its own final pulse with its 2.6 s room tail, before `finish()` calls `cue('off')` 2.4 s later. `ebb-certain` (`ebb-six`) already ends by itself at 45 pulses.

---

## 3. Regression check (all 93 jobs in `before-score/tools/jobs.json`)

Rendered all 93 jobs from `before-score/score.js` and `repo/score/score.js` via `render-ws.cjs`:

- **74 / 93 jobs UNCHANGED:** 100% byte-for-byte identical `.json` notes; largest audio difference across all 74 jobs is **`2.611e-5`** (`p_learn`; well under `1e-4`), including all chapter 1–4 cues, `b_whole`, `p_whole`, `top_herring`, `top_mooring-noor`, `top_mooring-piet`, `heart_mooring-piet`, all 12 `four_wait_*` jobs, and `six_ebb-held` (without `stopAfter`).
- **19 / 93 jobs CHANGED ON PURPOSE (part C mends only; `pitch_time_exact = True` on all 19, zero notes moved/added/dropped):**
  - **3 `ebb-hum` jobs** (`level: .47 -> .56`, `fade: 4 -> 1.2`; `.json` byte-for-byte identical): `six_ebb-hum` (`+2.02 dB`), `six_ebb-hum-v` (`+3.54 dB`), `six_ebb-hum-loop` (`+2.36 dB`).
  - **16 Ebb alto-flute jobs** (`band-altoflute` velocity `.56 -> .68` only; overall RMS delta `+0.02` to `+0.15 dB`): `six_ebb-certain` (`+0.11 dB`), `six_ebb-certain-v` (`+0.10 dB`), `six_ebb-certain-hold42` (`+0.10 dB`), `six_ebb-remade-v` (`+0.12 dB`), `six_learn-ebb-full` (`+0.11 dB`), `six_learn-ebb-slow` (`+0.12 dB`), `six_learn-ebb-one` (`+0.10 dB`), `top_ebb` (`+0.02 dB`), `heart_ebb` (`+0.11 dB`), `ebb_wait-full-1` (`+0.05 dB`), `ebb_wait-empty5-1` (`+0.07 dB`), `ebb_wait-empty9-1` (`+0.12 dB`), `ebb_wait-full-075` (`+0.06 dB`), `ebb_wait-empty5-075` (`+0.08 dB`), `ebb_wait-empty9-075` (`+0.15 dB`), `ebb_learn-three-waits` (`+0.08 dB`).
- **Untouched files verified:** `repo/score/samples/` (`0` diffs vs `before-score/samples/`), `repo/story/` (`0` diffs vs `before-story/`), `repo/play/src/` (only `chapter5-phrase.js` differs vs `before-play-src/`).

---

## 4. Re-recorded game runs (`hear5.cjs` + `measure.py`)

Both runs were recorded from the rebuilt game (`repo/play/dist/index.html`) using `repo/play/tools/hear5.cjs` in windowless Chrome (`ws://127.0.0.1:9333/marking`), decoded with `ffmpeg -af aresample=async=1:first_pts=0` so Opus silence frames preserve exact timeline alignment across 7.5 minutes, and measured with `in5/measure.py`.

### Run 1: `TOP=1 LATE=1 '?figure=plain&chapter=5' - 'Stand round me,Restore' 2300`

```text
452s ended at the card | ebb restore sure 0.6631578947368422
walked by itself []
errors []
heard score air
```

```text
== five-after | score track 452 s, air track 425 s beginning 27.1 s in | peaks 0.55 0.10
  42.1-  64.0 ebb-bed                cue -            | music  -55.2 dB  air  -38.8 dB | air over music   nan dB | her place minus the music: -
  74.6-  76.4 ebb-warped             cue -            | music  -55.5 dB  air -180.0 dB | air over music   nan dB | her place minus the music: -
  76.4-  82.0 ebb-warped+music       cue -            | music  -53.5 dB  air  -46.1 dB | air over music   nan dB | her place minus the music: -
  98.3- 113.1 ebb-held               cue ebb-held     | music  -26.5 dB  air  -39.3 dB | air over music -12.8 dB | her place minus the music: median 0.03, from -2.45 to 0.59 (142 readings)
 129.7- 137.0 ebb-one                cue learn-ebb    | music  -26.1 dB  air  -39.7 dB | air over music -13.6 dB | her place minus the music: median 0.03, from -2.50 to 0.60 (67 readings)
 140.5- 146.8 ebb-two                cue learn-ebb    | music  -25.3 dB  air  -39.0 dB | air over music -13.7 dB | her place minus the music: median 0.03, from -2.48 to 0.08 (62 readings)
 157.3- 167.7 ebb-three              cue learn-ebb    | music  -24.4 dB  air  -39.5 dB | air over music -15.1 dB | her place minus the music: median 0.03, from -2.38 to 0.72 (93 readings)
 173.7- 187.9 ebb-four               cue learn-ebb    | music  -29.6 dB  air  -39.1 dB | air over music  -9.5 dB | her place minus the music: median 0.03, from -2.35 to 0.10 (131 readings)
 192.7- 217.3 ebb                    cue learn-ebb    | music  -25.5 dB  air  -38.6 dB | air over music -13.1 dB | her place minus the music: median 0.04, from -3.33 to 0.76 (206 readings)
 246.0- 269.5 ebb-six                cue ebb-certain  | music  -24.5 dB  air  -37.8 dB | air over music -13.3 dB | her place minus the music: median 0.04, from -3.21 to 0.65 (201 readings)
 273.8- 392.0 ebb-top                cue top-ebb      | music  -24.3 dB  air  -44.5 dB | air over music -20.2 dB | her place minus the music: median 0.04, from -17.93 to 1.00 (213 readings)
 403.8- 407.6 ebb-restored           cue ebb-certain  | music -102.9 dB  air -180.0 dB | air over music -77.1 dB | her place minus the music: -
 407.6- 430.1 ebb-restored+music     cue ebb-certain  | music  -24.3 dB  air  -39.4 dB | air over music -15.1 dB | her place minus the music: median 0.00, from -2.25 to 0.00 (208 readings)
```

### Run 2: `'?figure=plain&chapter=5&from=ebb-decision' - 'Stand round me,Remake' 600`

```text
69s ended at the card | ebb remake sure 0.9
walked by itself []
errors []
heard score air
```

```text
== remade-after | score track 69 s, air track 52 s beginning 17.3 s in | peaks 0.37 0.10
  12.1-  22.1 ebb-remade             cue ebb-remade   | music  -79.8 dB  air  -39.3 dB | air over music  40.5 dB | her place minus the music: -
  22.1-  47.3 ebb-remade+music       cue ebb-remade   | music  -24.6 dB  air  -37.7 dB | air over music -13.1 dB | her place minus the music: median 0.00, from -5.43 to 0.00 (249 readings)
```

### Post-round silence proof (`score` track, `+0.6` to `+2.4 s` after round end)

| Round | Before (`in5`, unwanted next breath) | After (with `stopAfter`) |
|---|---|---|
| `ebb-held` | Stray 4th G3 hum (`-23.0 dB` peak RMS) | **`-80.1 dB`** (peak `0.001`), zero 4th hum |
| `ebb-one` | Stray C4 restart (`-23.1 dB`, peak `0.227`) | **`-62.1 dB`** (peak `0.011`), clean A2 root close + tail |
| `ebb-two` | Stray A3 restart (`-21.3 dB`, peak `0.308`) | **`-47.4 dB`** (peak `0.030`, footsteps/room only), clean F3 root close + tail |
| `ebb-three` | Stray G3 restart (`-25.7 dB`, peak `0.186`) | **`-52.4 dB`** (peak `0.026`), clean D3 root close + tail |
| `ebb-four` | Stray C4 restart (`-22.6 dB`, peak `0.216`) | **`-49.7 dB`** (peak `0.026`), open E4 + tail |
| `ebb` (whole 45) | Stray C4 restart (`-24.1 dB`, peak `0.200`) | **`-47.6 dB`** (peak `0.030`, quiet room before baby's cry), open E4 + tail |

---

## 5. Listening verdict on the new recordings (`out/five-heard/*-after.mp3`)

Listened in full to all nine `-after.mp3` files beside their `-before.mp3` counterparts:

- **`opening-rain-and-corridor-hum-after.mp3`:** The corridor hum now speaks clearly out of the footsteps across the brief walk (`-28.5 dB`, peak `0.124`), noticeably distant and wet in the hall without turning loud or close, and cuts cleanly when the door closes.
- **`round-lying-down-after.mp3`:** Ends smoothly on the third G3 hum with nothing struck after; the stray 4th hum blast is gone.
- **`round-ebb-one-`, `-two-`, `-three-and-its-end-after.mp3`:** The full three-note rising alto flute now speaks cleanly during each breath in, and the single soft felt marimba chord-root close (`A2`, `F3`, `D3`) sets each short round down naturally into room decay. `ebb-two`'s ward buzzer now lands in clean silence.
- **`round-ebb-four-` and `round-ebb-whole-and-its-end-after.mp3`:** Both end on pulse 45 with the rising `A3–C4–E4` flute opening into quiet room air — zero C4 restart, and the baby's cry enters into quiet room instead of colliding with a chopped hum.
- **`showing-restored-after.mp3` and `showing-remade-as-played-after.mp3`:** Both preserve their exact timing (`median 0.00`), levels (`-24.3` / `-24.6 dB` in mix), and dramatic pauses, with the wooden alto flute's rising answer now clearly audible out of `hold42` and through the slowed fifth nine of `ebb-remade`.

---

## 6. What I did not check or am not sure of

- **`'piano'` arrangement with `stopAfter`.** The marimba root close passes through `bandToPiano([ev])` (mapping `band-ebbmarimba` to `marimba`, which is already verified in `'piano'` `ebb-certain`), checked by code inspection rather than a fresh `'piano'` render.
- **Proposed `chapter5-air.js` lines.** Because `chapter5-air.js` is read-only for this task, the proposed filter/level lines in `listen.md` were designed from the measured spectrum (`2–5 kHz` surf band and `-39 dB` RMS) and not live-rendered inside the browser. The owner of `chapter5-air.js` may want to tweak `level` by `±0.05` by ear once applied.
- **Very short `full` hang in `ebb-held` under `LATE=1`.** At `0:07.5–0:08.5` of `round-lying-down-after.mp3`, a brief hang right on the release of Space produces a short G3 blip followed by the whole G3 hum on resume (inherent to pulsing `wait()` and restarting an unbegun breath whole); not a regression, just worth keeping in mind on the game's side.
