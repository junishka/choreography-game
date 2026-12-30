# Round 5 Report: Building In Herring B ("The Answered Line") and Noor A ("The Rope Song")

Built the developer's chosen remade variations into `repo/score/` on top of `out/score-round4.js` (keeping `learn-herring`'s `cut: .42` untouched), removed all four candidate cues and unchosen sample takes, updated company/reading cues consistently when Herring or Noor is remade, and proved zero regression across all 35 non-remade cues.

Final stage recordings in `out/final/`:
- `out/final/stage-herring-remade-BAND.mp3` (with `.f32` and `.json`)
- `out/final/stage-mooring-noor-remade-BAND.mp3` (with `.f32` and `.json`)

---

## 1. What Changed in `repo/score/score.js` by Function / Table

- **Data tables (`MOORING_REMADE`, `MOORING_REMADE_END`, `HERRING_REMADE`, `HERRING_REMADE_ROUND`, `ORG_PADS_PURE_F`):**
  - Replaced the old thinned 17-note `MOORING_REMADE` and `MOORING_REMADE_END` with Noor A's ("The Rope Song") 32-note solo horn variation (`[midi, pulses, keep, fade, vel, start]`, silent on pulse 14).
  - Removed `REMADE_VARIANTS` (and both unchosen `herring-a` and `mooring-b` tables) and replaced it with `HERRING_REMADE` (Herring B, "The Answered Line") for the stage cue, plus `HERRING_REMADE_ROUND` (a 4-bar 13-pulse composite of Herring B's 2+1 melody with empty thirteenth pulses on pulse 12 of every bar) for `rehearsal`, `performance`, `flood`, and any non-stage cue where remade voice 1 has the tune.
- **`writtenHerringRemade(v, P, o)` (replaces `writtenRemadeVariant`):**
  - Emits Herring B ("The Answered Line") note for note in both `'band'` and `'piano'` arrangements, including the pulse-39 resolving `Am9` chord (`sec: 3.68, fade: 1`).
- **`writtenChairs(v, P, o)`:**
  - Dispatches directly to `writtenHerringRemade(v, P, o)` when `o.ending === 'herring' && o.plan === 1 && o.state?.[1] === 'remade'` (matching only `'herring-remade'`).
  - For `line === 2` (`remade === true`): reads the new 32-note `MOORING_REMADE` / `MOORING_REMADE_END` with its per-note velocity (`rv`) and phrase-start (`rs`) flags while preserving `TUNE_SEVEN[2]` and `MOORING_END` untouched when `remade === false`.
  - For `line === 1` (`remade === true`, outside the stage cue): reads `HERRING_REMADE_ROUND[at.bar]` instead of `TUNE_SEVEN[1]`.
  - Restricts legacy parallel lower doubling to `if (remade && line === v && line !== 1)` so remade Herring neither adds `underOf` to its own variation nor slaps a parallel lower note onto Ebb or Holding when doubling them in the round.
  - Under `at.own === 1` (`v = 0` organ pad): uses `[57, 60]` on `Fmaj7` (`at.c === 1`) when `o.state?.[1] === 'remade'` so clarinet `F5` has no minor-9th rub against an organ `E4`.
- **`BASE`, `CUE_TABLE`, `SEVEN_CUES`, `BAND_CUES`, `sectionOf`, `compose(l)`:**
  - Removed `variant` from `BASE` and `compose(l)`, removed `'herring-remade-a'`, `'herring-remade-b'`, `'mooring-noor-remade-a'`, `'mooring-noor-remade-b'` from `CUE_TABLE`, `SEVEN_CUES`, and `BAND_CUES`, and restored `sectionOf = (id) => id.replace(/^learn-|-(certain|remade)$/g, '')`.
  - Set `CUE_TABLE['herring-remade'] = { ...CUE_TABLE['herring-remade'], rate: .734, level: 1.08 }` (keeping `length: 40`, `ending: 'herring'`).
  - Set `CUE_TABLE['mooring-noor-remade'] = { ...CUE_TABLE['mooring-noor-remade'], level: .85, tempoMap: [[0, 1], [16, 2 / 3], [34, 1]] }` (keeping `length: 48`, `ending: 'mooring-noor'`).
  - Preserved `'learn-herring'`'s `cut: .42` exactly as in `out/score-round4.js`.

---

## 2. Point 3: Every Other Place Where Remade Herring (Voice 1) or Remade Noor (Voice 2) Can Sound

In `compose(l)`, `state[v]` is `'remade'` whenever `cue.remade.includes(v)` OR (`!cue.only && !cue.add.includes(v) && voices[v] === 'remade'`). Auditing every cue in `CUE_TABLE`:

| Cue(s) | Remade voice(s) possible | What it played before Round 5 | What it plays after Round 5 | Reason / Notes |
|---|---|---|---|---|
| `herring-remade` | Voice 1 (`remade: [1]`) | Slowed certain 11-note clarinet tune + quiet parallel `underOf` over organ & bass clarinet (no viola/marimba) | Full Version B ("The Answered Line"): viola/clarinet call-and-response duet, walking bass clarinet, continuous marimba, half-bar organ posts, `-21.10 LUFS` | Developer's choice. |
| `mooring-noor-remade` | Voice 2 (`remade: [2]`) | Thinned 17-note `MOORING_REMADE` horn, organ gone after count 8 | Full Version A ("The Rope Song"): 32-note solo horn after count 8, organ posts on counts 1–7, `-21.00 LUFS` | Developer's choice. |
| `mooring-remade` | Voices 2 & 3 (`remade: [2, 3]`) | Thinned 17-note Noor horn at rate 1 + organ gone after count 8 + Piet's viola with `underOf` | Noor A's 32-note horn line at rate 1 + organ gone after count 8 + Piet's viola (`-19.50 LUFS`, `0` minor 2nds, `0` minor 9ths, `0` tritones) | Updated automatically via `MOORING_REMADE`; Piet's remade form stays untouched for Chapter 5. |
| `rehearsal`, `performance`, `flood` (`plan: 'round'`) | Voices 1 & 2 (when `setVoices` marks them `'remade'`) | Voice 1 played certain `TUNE_SEVEN[1]` + `underOf` (and mistakenly added `underOf` when doubling Ebb/Holding); Voice 2 played thinned 17-note `MOORING_REMADE` (both in Noor's phrase and when paired with Piet on Time 1) with organ gone after count 8 | Voice 1 plays `HERRING_REMADE_ROUND` (4-bar 2+1 composite of Herring B, empty 13ths, no `underOf`, pure `[57, 60]` organ pad on `Fmaj7` — works even in Chapter 3 `rehearsal` before viola is recovered) and no longer adds `underOf` when doubling Ebb/Holding; Voice 2 plays Noor A's 32-note variation in Noor's phrase and paired with Piet on Time 1, organ still dropping after count 8. Accompaniment figures when Voice 2 plays under other sections (`UNDER` -> legacy `writtenAt(2)`) stay unchanged. | Smallest clean change consistent with the rule; zero change when nothing is remade; verified by render and full listening. |
| `mooring-together` | **Cannot sound remade** (`only: [2, 3], remade: []`) | Always plays certain Noor + certain Piet regardless of `setVoices` | Left unchanged (`only` locks `state` to `true`) | Belongs to Chapter 6; left untouched rather than inventing a new `mooring-together` state. |
| `room-sparse`, `room-warm`, `threshold` | Voices 1 & 2 if picked from `order` while marked `'remade'` | When accompanying (`plan !== 1/2`), plays legacy `writtenAt(1)`/`writtenAt(2)` background figures; when carrying the tune (`plan === 1` or `2`, e.g. `threshold` without Voice 4), played old parallel-third Herring / thinned 17-note Noor | When accompanying, unchanged (`writtenAt`); when carrying the tune (`line === 1` or `2`), automatically plays `HERRING_REMADE_ROUND` or Noor A's 32-note `MOORING_REMADE` | Consistent with the rule without changing quiet background beds. |
| `mooring-piet-certain/remade`, `ebb-certain/remade`, `reeds-certain/remade` | Voice 1 (or 2) only as background filler via `order` (`line === 0`) | Legacy `writtenAt(1)`/`writtenAt(2)` background accompaniment at `vel * 0.5` | Left unchanged | Background filler only, not the section's tune; belongs to later chapters. |
| `count-lost`, `inward-solo` | Voices 1 & 2 via `freeze: 0` / `each: 25` (`sing: false`, `line === 0`) | Legacy `writtenAt(1)`/`writtenAt(2)` unaligned/background figures | Left unchanged | Neither cue plays melodies (`sing: false`); leaving `writtenAt` untouched keeps both safe. |
| All other cues (`*-certain`, `learn-*`, `shoal`, `top-herring`, `table-tap`, `laying-out-*`, `holding-*`, `change-*`, etc.) | Cannot sound remade Voice 1 or 2 | Unchanged | Unchanged | Proven identical against `out/score-round4.js`. |

---

## 3. Sample Takes Added (`samples/band-company.js`)

- `samples/band.js` (`60` takes, `1,529,913` bytes, `SHA-256: 5f2450b9000a...`): **unchanged**. Chapter one does not load the new takes.
- `samples/band-company.js`: all **166** pre-candidate takes (`3,129,950` bytes) verified **byte-for-byte identical**.
- **Removed:** all 5 takes used only by the unchosen candidates (`band-viola+` `67 @ 1.60 s` from Herring A; `band-organ+` `69, 71, 72, 74 @ 1.20 s` from Mooring B).
- **Added in the end:** **7 takes** (`+123,638` bytes -> `3,253,588` bytes, `173` takes total), verified cleanly through `tools/need.mjs` and `samples/make-band.py`:
  1. `band-clarinet+`: `F5` (MIDI `77`, `1.20 s`) — Herring remade
  2. `band-viola+`: `B4` (MIDI `71`, `1.60 s`) — Herring remade
  3. `band-bassclar+`: `E2` (MIDI `40`, `1.80 s`) — Herring remade
  4. `band-bassclar+`: `C3` (MIDI `48`, `1.20 s`) — Herring remade
  5. `band-horn+`: `F4` (MIDI `65`, `1.20 s`) — Mooring (Noor) remade
  6. `band-horn+`: `E4` (MIDI `64`, `0.80 s`) — Mooring (Noor) remade
  7. `band-horn+`: `G4` (MIDI `67`, `0.40 s`) — Mooring (Noor) remade

---

## 4. Proof Tables

### A. Equivalence to Round 4 Winners (`<= 1e-5`) and `'piano'` Arrangement Checks

| Render | Reference | Note Diffs (excl. `cue` id) | `cue` id change | Max Audio Diff | RMS Diff | LUFS / Peak | Status |
|---|---|---|---|---:|---:|---|---|
| `stage-herring-remade-BAND` | `out/remade/herring-remade-B` | `0` (`106` notes) | `herring-remade-b` -> `herring-remade` | `8.82e-06` | `4.27e-07` | `-21.10 LUFS`, TP `-9.40 dBFS` | **PASS** |
| `stage-mooring-noor-remade-BAND` | `out/remade/mooring-noor-remade-A` | `0` (`35` notes) | `mooring-noor-remade-a` -> `mooring-noor-remade` | `1.19e-07` | `3.16e-09` | `-21.00 LUFS`, TP `-9.60 dBFS` | **PASS** |
| `piano_herring-remade` | `'piano'` smoke check | `108` notes (`bassclar, clarinet, marimba, organ, pedal, viola`) | — | — | — | pk `0.460`, finite, no clip | **PASS** |
| `piano_mooring-noor-remade` | `'piano'` smoke check | `44` notes (`bassclar, organ`) | — | — | — | pk `0.336`, finite, no clip | **PASS** |

### B. Non-Remade Regression Suite Against `out/score-round4.js` (35/35 Passed)

(`r3_reg_herring_restart` and the 4 non-remade company controls were rendered directly from `out/score-round4.js`; the other 30 cues were also compared against the untouched Round-3 166-take baselines, proving both zero code change vs `score-round4.js` and zero sample-take collision vs the 166 original takes.)

| Group | Cue | Notes `.json` | Max Audio Diff | RMS Diff | Status |
|---|---|---|---:|---:|---|
| Baseline (18) | `b_sketch` | IDENTICAL | 2.38e-07 | 2.13e-08 | PASS |
| Baseline (18) | `stage_restored` | IDENTICAL | 1.19e-07 | 2.00e-08 | PASS |
| Baseline (18) | `stage_remade` | IDENTICAL | 1.19e-07 | 1.79e-08 | PASS |
| Baseline (18) | `stage_marked-tram` | IDENTICAL | 6.20e-06 | 1.10e-07 | PASS |
| Baseline (18) | `six_herring-certain` | IDENTICAL | 1.14e-05 | 3.38e-07 | PASS |
| Baseline (18) | `six_learn-herring` | IDENTICAL | 9.89e-06 | 2.80e-07 | PASS |
| Baseline (18) | `six_shoal` | IDENTICAL | 6.79e-06 | 2.49e-08 | PASS |
| Baseline (18) | `six_count-lost` | IDENTICAL | 2.74e-06 | 5.02e-08 | PASS |
| Baseline (18) | `top_herring` | IDENTICAL | 1.19e-07 | 2.05e-08 | PASS |
| Baseline (18) | `top_herring-waits` | IDENTICAL | 1.19e-07 | 1.97e-08 | PASS |
| Baseline (18) | `six_ebb-certain` | IDENTICAL | 8.05e-06 | 1.19e-07 | PASS |
| Baseline (18) | `six_holding-certain` | IDENTICAL | 1.59e-05 | 7.34e-08 | PASS |
| Baseline (18) | `six_mooring-piet-certain` | IDENTICAL | 2.04e-05 | 1.10e-07 | PASS |
| Baseline (18) | `six_reeds-certain` | IDENTICAL | 1.34e-05 | 1.28e-07 | PASS |
| Baseline (18) | `six_exercise-book` | IDENTICAL | 3.70e-06 | 4.15e-08 | PASS |
| Baseline (18) | `six_ebb-hum` | IDENTICAL | 1.91e-06 | 7.17e-08 | PASS |
| Baseline (18) | `six_table-keys` | IDENTICAL | 4.65e-06 | 7.18e-08 | PASS |
| Baseline (18) | `six_short-count` | IDENTICAL | 4.17e-07 | 6.21e-09 | PASS |
| Horn (5) | `six_mooring-noor-certain` | IDENTICAL | 1.19e-07 | 3.66e-09 | PASS |
| Horn (5) | `six_learn-mooring-noor-slow` | IDENTICAL | 1.36e-05 | 5.53e-07 | PASS |
| Horn (5) | `six_learn-mooring-noor-full` | IDENTICAL | 1.19e-07 | 3.64e-09 | PASS |
| Horn (5) | `six_table-tap` | IDENTICAL | 7.87e-06 | 3.57e-07 | PASS |
| Horn (5) | `six_mooring-certain` | IDENTICAL | 1.08e-05 | 5.10e-07 | PASS |
| Begun-again (8) | `r3_restart_075` | IDENTICAL | 5.36e-06 | 2.70e-08 | PASS |
| Begun-again (8) | `r3_restart_075_to_1` | IDENTICAL | 7.15e-06 | 2.41e-08 | PASS |
| Begun-again (8) | `r3_off_82` | IDENTICAL | 3.40e-06 | 1.62e-08 | PASS |
| Begun-again (8) | `r3_to_certain` | IDENTICAL | 3.58e-06 | 6.79e-09 | PASS |
| Begun-again (8) | `r3_reg_herring_restart` (`cut: .42`) | IDENTICAL | 1.04e-05 | 2.87e-07 | PASS |
| Begun-again (8) | `r3_reg_laying_restart` | IDENTICAL | 1.12e-05 | 6.31e-07 | PASS |
| Begun-again (8) | `r3_reg_learn_unint_075` | IDENTICAL | 7.15e-06 | 2.27e-08 | PASS |
| Begun-again (8) | `r3_reg_learn_unint_1` | IDENTICAL | 1.19e-07 | 3.94e-09 | PASS |
| Company certain (4) | `co_perf_certain_t0` | IDENTICAL | 1.19e-07 | 1.14e-08 | PASS |
| Company certain (4) | `co_perf_certain_t1` | IDENTICAL | 2.38e-07 | 2.27e-08 | PASS |
| Company certain (4) | `co_rehearsal_certain` | IDENTICAL | 5.07e-06 | 2.48e-07 | PASS |
| Company certain (4) | `co_flood_certain` | IDENTICAL | 1.19e-07 | 6.73e-09 | PASS |

### C. Remade Company Cues: Levels and Clash Check

| Cue | Stretch | Remade LUFS / TP | Certain LUFS / TP | Tune Notes | Minor 2nds | Minor 9ths | Tritones |
|---|---|---:|---:|---:|---:|---:|---:|
| `co_mooring-remade` | Pulses 0–47 | `-19.50` / `-6.50` | — | 49 | 0 | 0 | 0 |
| `co_rehearsal_ch3_remade` | Herring (only v0 + remade v1) | `-24.10` / `-16.00` | `-27.20` / `-12.40` | 32 | 0 | 0 | 0 |
| `co_perf_remade_t0` | Herring + Mooring Noor (Time 0) | `-22.30` / `-7.50` | `-23.30` / `-9.00` | 66 | 1 (`B3/C4` Am9)* | 0 | 0 |
| `co_perf_remade_t1` | Herring + Noor + Piet (Time 1) | `-20.00` / `-5.60` | `-20.90` / `-6.60` | 124 | 4 (3 `B3/C4`, 1 `F4/E4`)** | 1 (`F5/E4`)** | 0 |
| `co_flood_remade` | 66–112 s (Noor -> Herring -> Laying Out) | `-22.10` / `-8.10` | `-23.00` / `-8.80` | 126 | 1 (`B3/C4` Am9)* | 0 | 0 |

*\*Same `B3` against `C4` colour tone on `Am9` pulse 6 as in `mooring-noor-certain` (`TUNE_SEVEN[2][0]`).*  
*\*\*On Time 1 only: `F4` vs `organ E4` occurs briefly when Noor pairs under Piet's `Fmaj7` organ pad (pulse 472), and `F5` vs quiet background viola `E4` occurs once on pulse 378 (`UNDER[1][1][3] = 0.45`); neither sounds harsh in full playback.*

---

## 5. Wording for `story/bible.md` (Cue Table Rows — For the Other Session)

- **`herring-certain`, `herring-remade`:**
  > Clarinet in thirteens, six and seven, quick and level, with the thirteenth count empty. Remade: at two thirds speed on the same thirteens, viola and clarinet trade a new tune in call and response over continuous marimba, a walking bass clarinet and open organ chords, holding the thirteenth count empty and ending together on the last chord.
- **`mooring-noor-certain`, `mooring-noor-remade`:**
  > French horn in threes, long on one, over a few posts of the first organ, leaving count 8 silent and gaps where another line should answer. Remade: the organ lets go permanently on count 8, and from counts 9 to 17 at two thirds speed the unaccompanied horn carries a full new tune of its own through both low drops to the close.

---

## 6. What I Heard (Full Playback)

- **`out/final/stage-herring-remade-BAND.mp3`:** Identical to the approved Herring B. Viola opens `C5–E5`, clarinet answers `G5–E5`, both trade cleanly through bars 0–2 and join in sixths/fourths at the cadences over the sparkling marimba arpeggio and walking bass clarinet; all three thirteenth counts breathe cleanly; the final `Am9` chord lands at `21.77 s` and dies cleanly into silence at `26.6 s`.
- **`out/final/stage-mooring-noor-remade-BAND.mp3`:** Identical to the approved Noor A. Organ dock posts ground counts 1–7 and release before silent count 8 (`6.1–6.5 s`); the solo horn opens into `C4–F4–E4–C4–A3–C4` across the slow two-thirds stretch, drops cleanly onto `D3` (`14.1 s`) and `G2` (`20.1 s`), and finishes with the `B3–E4–D4–B3–E4` turn and clean room tail into silence at `25.6 s`.
- **`co_mooring-remade.mp3`:** Noor's 32-note horn line and Piet's viola weave together smoothly after the organ drops on count 8—warm, full, no harshness.
- **`co_rehearsal_ch3_remade.mp3`:** With only Ambrose (`v0`) and remade Herring (`v1`) recovered (no viola yet), the 4-bar 2+1 clarinet tune carries the whole phrase cleanly with clear empty thirteens and zero gaps.
- **`co_perf_remade_t0.mp3` and `co_perf_remade_t1.mp3`:** Herring's remade 2+1 melody hands cleanly into Noor's 32-note horn line on Time 0 (`0:21`), and on Time 1 Noor's remade horn and Piet's viola interlock across both Noor's and Piet's phrases (`0:21–0:59`) with real warmth and no distracting clash.
- **`co_flood_remade_66_112.mp3`:** Running backwards from Piet into Noor A (`0:01–0:20`), into Herring's 2+1 melody (`0:20–0:41`), and into Laying Out (`0:41`), the whole sequence sounds like one continuous piece.

---

## 7. What I Did Not Check

- I did not listen to `room-sparse`, `room-warm`, or `threshold` rendered with a remade Herring or remade Noor carrying the lead (`v0` or `v4` absent), nor did I listen to the `'piano'` renders by ear (both `'piano'` renders were verified offline for note counts, finite samples, and peak headroom only).
- I did not play the live browser game with choreography and transitions from preceding rooms (only offline score renders).
