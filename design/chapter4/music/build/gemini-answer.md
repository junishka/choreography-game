# Building Chapter Four's Music (Version T) into the Engine

## 1. What was built

Version T ("Phased Cycles: Six Against Eight") is built into `repo/score/` and wired into `repo/play/src/` (built into `repo/play/dist/index.html`).

- **Instruments and sample takes (`repo/score/samples/make-band.py`, `repo/score/tools/need.mjs`, `repo/score/samples/band-company.js`):**
  - Ported `synth_viola_remade_note` (`band-soloviola`) and `synth_pizz_cello_note` (`band-cello`, damped cleanly before chord changes) from `design/chapter4/music/sketch/instruments4.py` into `make-band.py`.
  - Updated `need.mjs` to collect every pitch and length Version T needs at `rate: 1`, `rate: 0.75`, and `rate: 2/3` (`co_extra` in `samples/band-notes.json`).
  - Appended **58 takes** to `samples/band-company.js`: 32 `band-soloviola+` (9 pitches, A3 to B4), 25 `band-cello+` (10 pitches, D2 to E3), and 1 `band-horn+` (`D3`, MIDI 50, 0.40 s).
  - File size change: `samples/band-company.js` grew from `3,253,588` to `3,902,861` bytes (`+649,273` bytes; 231 takes total).
  - **173/173 pre-existing takes** in `samples/band-company.js` are byte-for-byte identical.
  - `samples/band.js` (`1,529,913` bytes, SHA-256 `5f2450b9000a`), `samples/chapter1.js` (`5,456,297` bytes, `fb65648fcaac`), and `samples/company.js` (`467,066` bytes, `c9876467a553`) are byte-for-byte identical. Chapter one loads nothing new.

- **Noor's bare foot and falling rope (`repo/score/score.js`, `Rig`):**
  - Added `Rig.bqPeak`, `Rig.makeBareFoot` (3 micro-variations, 0.24 s unpitched flat bare-sole slap plus hollow sprung-floor thud), `Rig.makeFallingRope` (2 micro-variations, 0.78 s braided hemp coil cascade), and `Rig.playHall`.
  - Routed both into the band's room (`band-bare-foot` at pan `+0.15`, wet `0.30`; `band-rope` at pan `-0.16`, wet `0.28`), obeying score volume, mute, pause, and hidden-tab gating.
  - Marked in-cue foot and rope events with `e.exact = true` so `Engine.note()` places them at exact grid time (`0.0000 ms` lag) without humanisation jitter or memory dimming.
  - Reachable three ways:
    1. Inside the chapter four cues (`learn-mooring-piet`, `mooring-piet-certain`, `mooring-together`, `mooring-piet-remade`, `top-mooring-piet`, `heart-mooring-piet`).
    2. Alone on the 36-pulse clock with no musical voices (`mooring-foot`).
    3. As single sounds (`score.sound('bare-foot', { heardAt, level })` and `score.sound('rope', { heardAt, level })`).

- **Score engine changes by function (`repo/score/score.js`):**
  - Data tables: `PIET_T_VIOLA`, `PIET_T_CELLO`, `PIET_T_HORN`, `PIET_T_REMADE_VIOLA`, `PIET_T_REMADE_CELLO`, `PIET_T_FEET`, `PAN_BAND` (`soloviola`, `cello`, `bare-foot`, `rope`), `TRIM` (`bare-foot: 2.75`, `rope: 2.15`).
  - `writtenMooringPiet(P, o)`: renders all Version T forms (`alone`, `together`, `remade`, `loop`, `foot`) on 36 pulses with zero introduction, isolated behind `cue.piet36`.
  - `STRETCHES['mooring-piet']`, `chordAtStretchStep`, `writtenStretch`: 18 counts of 2 pulses at `rate: 1` (36 pulses, `pietScale: .64`), carrying T's `together_wrist` form into `top-mooring-piet` and `heart-mooring-piet`.
  - `bandToPiano`: maps `band-soloviola` -> `viola` and `band-cello` -> `pedal` so `'piano'` plays every chapter four cue without error.
  - `Engine.startCue`, `Engine.compose`, `Engine.resumeTies`, `Engine.tick`, `Engine.note`, `api.cue`: accept `{ post, wrist }` options, skip re-striking `band-cello` / `band-bare-foot` / `band-rope` on tie resume, add `endSilenceAt` (`2.6 s`) for `'mooring-piet'` stage endings, and preserve exact timing on `e.exact`.
  - Updated `repo/score/tools/jobs.json`, `repo/score/README.md`, and `repo/score/HANDOFF.md`.

---

## 2. Cue options, defaults, and musical choices

Every chapter four Piet cue runs on **36 pulses** (`rate: 1` = 14.4 s; pulse 1 = 0-based pulse 0 = Noor's foot; Piet's count `n` = 0-based pulse `2n + 2`, so count 1 begins on pulse 5 / 0-based 4). No cue has an introduction.

| Cue | Length | Rate / Tempo | Options & Defaults | What plays |
|---|---|---|---|---|
| `learn-mooring-piet` | Loops (36 pulses) | `1` (or `0.75`) | `{ post: 'foot', wrist: true }` | T's `loop` form: solo viola (4 eights) + damped plucked cello (6s) + bare foot on pulses 1, 9, 17, 25, 33 (`post: 'none'` suppresses foot for classroom `mooring-sit`). Starts from any `from`, keeps pitch at `0.75`, `cut: .42`, thins under `setMemory` by T's keep weights. |
| `mooring-piet-certain` | 36 pulses + 2.6 s tail + silence | `1` (14.4 s danced) | `{ post: 'none', wrist: false }` | Default (`post: 'none', wrist: false`, Noor left): T's `alone` form — solo viola + cello, no foot, pulse 36 empty. With `{ post: 'rope', wrist: true }` (Noor remade): rope falls on pulse 1, and **plucked cello D3 (MIDI 50, vel 0.56) completes pulse 36** with no horn. |
| `mooring-together` | 36 pulses + 2.6 s tail + silence | `1` (14.4 s danced) | `{ post: 'foot', wrist: true }` | Default: T's `together_wrist` — solo viola + cello + French horn fifths across every 6th pulse + bare foot on 1, 9, 17, 25, 33, completed on pulse 36 (cello D3 + horn D4). Pass `{ wrist: false }` for T's `together_empty` (pulse 36 empty). |
| `mooring-piet-remade` | 36 pulses + 2.6 s tail + silence | `tempoMap: [[0,1],[28,2/3]]` (16.0 s danced) | `{ post: 'rope', wrist: false }` | T's `remade` form: rope on pulse 1, remade solo viola + cello tune, pulses 29–36 at two thirds speed, pulse 36 empty. |
| `mooring-foot` | Loops (36 pulses) | `1` (or any `rate`) | `{ post: 'foot' }` | Noor's bare foot alone on pulses 1, 9, 17, 25, 33 in the band's room (`cut: .42`, `memory: 0`, `people: 0`). |
| `top-mooring-piet` | 5 stretches (81.30 s danced + tail) | Stretch table | `stretches: ['laying-out','rise','herring','mooring-noor','mooring-piet']` | Full run from the top through Piet's 18 counts of 2 pulses. Supports `wait()`, `go()`, `onCount()`, `clock()`, tied-note return, and full return count under memory. |
| `heart-mooring-piet` | 1 stretch (14.4 s danced + tail) | `1` | `stretches: ['mooring-piet']` | Piet's 18-count stretch alone for the by-heart pass (`HisHeart4` starts at `{ from: 4, now: true, memory: 'follow' }`, which is count 3 of the stretch = his count 1). |

### Why `mooring-piet-certain` with `{ post: 'rope', wrist: true }` ends on plucked cello D3 alone
When Noor's half was remade, she does not dance her half in Mooring, so the French horn (her danced voice) stays absent throughout Piet's solo. She drops the rope on pulse 1 and walks in at the end to take his wrist. Completing pulse 36 with **plucked cello D3 (MIDI 50, vel 0.56)** — the exact missing final note of T's 6-pulse G6/9 cello cycle — closes his hand cleanly without introducing a stray single horn note out of nowhere.

### What Noor's ending does in `top-mooring-piet`
In `top-mooring-noor`, `'mooring-noor'` is the last stretch (`s.isLast === true`), so it plays Noor's closing stage ending (`D4` 1 pulse, `E4` 2 pulses fading over a held `G6/9` organ chord). In `top-mooring-piet`, `'mooring-piet'` follows `'mooring-noor'`, so `s.isLast` on `'mooring-noor'` is `false`. Noor's bar 3 therefore plays `TUNE_SEVEN[2][3]` (`D4` 2 pulses on 65.70–66.50 s, `E4` 1 pulse on 66.50–66.90 s, with the regular 5-pulse `G6/9` organ chord releasing before pulse 48), leading directly into Piet's pulse 1 (bare foot + cello A2 + horn E4) on the exact next pulse at `66.8956 s`. Nothing in `top-mooring-noor` changes.

### What the whole-tune 625-pulse cues will need later
`mooring-certain`, `mooring-remade`, `rehearsal`, `performance`, and `flood` were not changed (`b_whole` stays 2,253 notes, 625 pulses). When later chapters move those cues to Version T, expanding T's `D6/9` and `G6/9` from 6 + 6 pulses to 12 + 12 pulses (two full 6-pulse cello cycles each, adding a fifth and sixth 8-pulse viola cycle — or repeating two bars of the figure) returns Piet's half to 48 pulses and keeps the seven-section sum at `44 + 52 + 48 + 48 + 36 + 44 + 40 = 312`, twice plus 1 = `625` pulses.

---

## 3. Verification tables

### 3.1 Pulse-by-pulse note check against `versions.json` T

Every cue was rendered through `score.js` and compared pulse-by-pulse (pitch, instrument, pulse index, foot lag against grid) against `repo/design/chapter4/music/versions.json` under `"T"`:

| Render | Target in `versions.json` | Expected | Got | Missing | Extra | Max foot lag | Notes |
|---|---|---|---|---|---|---|---|
| `mooring-piet-certain-alone.json` | `T.alone` | 55 | 55 | 0 | 0 | — | Exact match; pulse 36 empty |
| `mooring-piet-certain-remade-noor.json` | `T.alone` + rope p1 + cello D3 p36 | 57 | 57 | 0 | 0 | 0.0000 ms (rope) | +1 rope (p1), +1 cello D3 (p36) |
| `mooring-together.json` | `T.together_wrist` | 73 | 73 | 0 | 0 | 0.0000 ms | Exact match |
| `mooring-together-empty.json` | `T.together_empty` | 71 | 71 | 0 | 0 | 0.0000 ms | Exact match; pulse 36 empty |
| `mooring-piet-remade.json` | `T.remade` | 56 | 56 | 0 | 0 | 0.0000 ms (rope) | Exact match; pulses 29–36 at 2/3 speed |
| `learn-mooring-piet-full.json` (2 rounds) | `T.loop` × 2 | 122 | 122 | 0 | 0 | 0.0000 ms | Exact match at `rate: 1` |
| `learn-mooring-piet-slow.json` (2 rounds) | `T.loop` × 2 | 122 | 122 | 0 | 0 | 0.0000 ms | Exact match at `rate: 0.75` |
| `top-mooring-piet.json` (Piet stretch) | `T.together_wrist` | 73 | 73 | 0 | 0 | 0.0000 ms | Exact match starting at pulse 170 (`66.8956 s`) |
| `heart-mooring-piet.json` | `T.together_wrist` | 73 | 73 | 0 | 0 | 0.0000 ms | Exact match (`from: 4` gives 67 notes, p4..35) |
| `mooring-foot.json` | `T.loop` feet | 5 | 5 | 0 | 0 | 0.0000 ms | Exact bare foot on p1, 9, 17, 25, 33 |

### 3.2 Loudness, peak, clipping, and top-section balance

Reference: `mooring-noor-certain` = **`-21.00 LUFS`**. All new music cues sit within `0.60 dB` of reference with zero clipping:

| Cue | Duration | LUFS | Delta vs ref | Peak (dBFS) | Clips |
|---|---|---|---|---|---|
| `mooring-noor-certain` (ref) | 25.0 s | -21.00 | +0.00 dB | — | 0 |
| `mooring-piet-certain-alone` | 19.0 s | -21.00 | +0.00 dB | -10.26 | 0 |
| `mooring-piet-certain-remade-noor` | 19.0 s | -21.00 | +0.00 dB | -10.26 | 0 |
| `mooring-together` | 19.0 s | -21.00 | +0.00 dB | -5.59 | 0 |
| `mooring-together-empty` | 19.0 s | -20.90 | +0.10 dB | -5.59 | 0 |
| `mooring-piet-remade` | 20.5 s | -21.00 | +0.00 dB | -9.04 | 0 |
| `learn-mooring-piet-full` (2×) | 31.0 s | -20.80 | +0.20 dB | -4.89 | 0 |
| `learn-mooring-piet-slow` (2×) | 40.5 s | -21.20 | -0.20 dB | -4.99 | 0 |
| `mooring-foot` (1×) | 16.0 s | -25.40 | -4.40 dB | -2.30 | 0 |
| `top-mooring-piet` (whole) | 86.0 s | -20.60 | +0.40 dB | -4.95 | 0 |
| `heart-mooring-piet` | 19.0 s | -20.40 | +0.60 dB | -5.05 | 0 |

Section levels inside `top-mooring-piet`:
- Laying Out (0.06–27.39 s): RMS `-23.18 dB`, `-20.60 LUFS`, peak `-9.21 dBFS`
- Rise (27.39–33.53 s): RMS `-24.03 dB`, `-21.50 LUFS`, peak `-11.87 dBFS`
- Herring (33.53–47.70 s): RMS `-23.55 dB`, `-20.70 LUFS`, peak `-13.15 dBFS`
- Mooring Noor (47.70–66.90 s): RMS `-22.57 dB`, `-20.10 LUFS`, peak `-7.38 dBFS`
- Mooring Piet (66.90–81.30 s): RMS `-22.27 dB`, `-20.40 LUFS`, peak `-4.95 dBFS` (`+0.30 dB` RMS / `-0.30 dB` LUFS against Noor)

### 3.3 Bare foot and rope level against `noise4('foot')` (same render)

Measured in one offline render (`out/renders-T/foot-compare.f32`) placing `noise4('foot')` (from `chapter4-people.js`), `score.sound('bare-foot')`, and `score.sound('rope')` in sequence, alongside the in-cue hits:

| Sound | Peak (dBFS) | 150 ms RMS (dB) | A-weighted 150 ms RMS (dB) | 60–250 Hz (dB) | 250–1k Hz (dB) | 1k–4.5k Hz (dB) |
|---|---|---|---|---|---|---|
| `noise4('foot')` (old) | -3.55 | -16.91 | -32.49 | -17.05 | -32.86 | -39.33 |
| `score.sound('bare-foot')` | **-2.01** (+1.54) | -20.07 | **-27.68** (+4.81) | -21.56 | **-30.98** (+1.88) | **-29.91** (+9.42) |
| `mooring-foot` p1 | -4.67 | -22.40 | -29.91 (+2.58) | -23.90 | -33.36 | -32.01 |
| `mooring-foot` p25 | -2.70 | -19.65 | -27.89 (+4.60) | -20.95 | -31.38 | -29.77 |
| `mooring-together` p1 (in music) | -7.69 | -22.51 | -30.39 | -23.61 | -30.80 | -35.55 |
| `score.sound('rope')` | -11.58 | -36.85 | -38.54 | -45.28 | -42.04 | -40.44 |

The old `noise4('foot')` put almost all its energy in a narrow 128->54 Hz sine tom (`-17.05 dB` sub-250 Hz, `-39.33 dB` above 1 kHz). `score.sound('bare-foot')` is **`+1.54 dB` higher in peak** and **`+4.81 dB` louder A-weighted** (`+9.42 dB` in the 1–4.5 kHz slap band), reading clearly as an unpitched bare sole on sprung wood. `score.sound('rope')` sits `10.9 dB` softer than the bare foot, matching the story ("It makes less noise than a foot, and Piet hears it").

### 3.4 Loop starts from each of his fours, `setMemory`, waits, early cancel, and `'piano'`

- **Starting from each of his fours (`from = 4, 12, 20, 28`) at `rate = 1` and `rate = 0.75`:** All 8 renders produced `61/61` notes over one 36-pulse cycle with `0` wrap differences (`from=4`: cello A2 + viola C4; `from=12`: cello F2 + viola C4; `from=20`: cello C3 + viola F4; `from=28`: cello D2 + viola F#4).
- **`setMemory` on `learn-mooring-piet`:**
  - `0.3`: `54/61` notes (`19/20` viola, `30/36` cello, `5/5` bare foot)
  - `0.6`: `23/61` notes (`12/20` viola, `6/36` cello, `5/5` bare foot)
  - `0.9`: `19/61` notes (`9/20` viola structural anchors at pulses `[5, 9, 13, 17, 21, 25, 29, 33, 35]`, `5/36` cello roots, `5/5` bare foot)
- **`top-mooring-piet` wait/go and early cancel:**
  - Early cancel vs unwaited: `notesEq = true`, `maxSampleDiff = 1.19e-7`.
  - Wait before Piet count 3 (pulse 178) at `memory = 0.6`: 6 vamp notes during hold; return count `4/4` exact match to unwaited `memory = 0`; next count thinned `2/4`; level diff vs unwaited `-1.06 dB` (0.4 s) and `-0.98 dB` (0.8 s).
  - Wait before Piet count 11 LAND (pulse 194) at `memory = 0.6`: 6 vamp notes; return count `5/5` exact match; next count thinned `2/3`; level diff `-1.30 dB` (0.4 s) and `-1.16 dB` (0.8 s).
- **`'piano'` arrangement:** All 6 new chapter four cues plus `top-mooring-piet` with a wait/go rendered cleanly (`465` notes total, zero errors).

### 3.5 Regression check (34 unchanged cues: `before-score/` vs `repo/score/`)

All 34 regression cues passed with identical notes (`notesEq = true`) and audio differences within floating-point noise (`<= 1.46e-5`):

| Cue | Notes (before/after) | Max sample diff | Cue | Notes (before/after) | Max sample diff |
|---|---|---|---|---|---|
| `b_sketch` | 219 / 219 | 1.19e-7 | `six_ebb-hum` | 12 / 12 | 2.68e-6 |
| `stage_restored` | 271 / 271 | 1.19e-7 | `six_holding-certain` | 194 / 194 | 1.46e-5 |
| `stage_remade` | 215 / 215 | 1.19e-7 | `six_reeds-certain` | 787 / 787 | 1.41e-5 |
| `stage_marked-tram` | 85 / 85 | 7.99e-6 | `six_table-keys` | 56 / 56 | 4.65e-6 |
| `six_herring-certain` | 106 / 106 | 9.54e-6 | `six_short-count` | 53 / 53 | 4.17e-7 |
| `six_herring-remade` | 106 / 106 | 1.13e-5 | `top_herring` | 255 / 255 | 1.19e-7 |
| `six_learn-herring` | 187 / 187 | 1.10e-5 | `top_herring-waits` | 316 / 316 | 1.19e-7 |
| `six_shoal` | 67 / 67 | 7.87e-6 | `top_mooring-noor` | 282 / 282 | 1.19e-7 |
| `six_count-lost` | 478 / 478 | 2.74e-6 | `top_mooring-noor-wait-c3` | 269 / 269 | 1.19e-7 |
| `six_mooring-noor-certain` | 32 / 32 | 1.19e-7 | `top_mooring-noor-wait-c5-mem06` | 272 / 272 | 7.51e-6 |
| `six_mooring-noor-remade` | 35 / 35 | 1.19e-7 | `rain_leave` | 101 / 101 | 1.23e-5 |
| `six_learn-mooring-noor-slow` | 65 / 65 | 8.64e-6 | `rain_enter` | 53 / 53 | 1.39e-5 |
| `six_learn-mooring-noor-full` | 100 / 100 | 1.19e-7 | `rain_restart` | 122 / 122 | 1.19e-5 |
| `six_table-tap` | 25 / 25 | 1.13e-5 | `rain_off` | 101 / 101 | 1.05e-5 |
| `six_mooring-certain` | 94 / 94 | 8.58e-6 | `ch3_ship-horn` | 0 / 0 | 0 |
| `six_exercise-book` | 16 / 16 | 3.93e-6 | `ch3_hum` | 0 / 0 | 0 |
| `six_ebb-certain` | 520 / 520 | 7.27e-6 | `b_whole` | 2253 / 2253 | 2.38e-7 |

---

## 4. What was listened to (in full)

Every sketch (`mooring-piet-T.mp3`, `mooring-piet-remade-T.mp3`, `piece-so-far-4-T.mp3`, `foot.mp3`, `rope.mp3`) and every final MP3 in `out/renders-T/` was listened to from start to finish:

- **`mooring-piet-certain-alone.mp3` & `mooring-piet-certain-remade-noor.mp3`:** Warm, slightly dry bowed solo viola singing the four 8-pulse figures cleanly above the damped thumb-plucked cello sixes. No chord blur across Am9 -> Fmaj7 -> D6/9 -> G6/9. In `alone`, stopping after pulse 35 leaves an unmistakable hung hand in the room tail. In `remade-noor`, the hemp rope cascade opens pulse 1 softly and the cello D3 on pulse 36 closes the phrase firmly without sounding like a horn entry.
- **`mooring-together.mp3` & `mooring-together-empty.mp3`:** Matches `sketch/mooring-piet-T.mp3` closely in colour, balance, and pulse. The horn fifths sit clearly behind the viola and bridge every sixth pulse; Noor's bare foot cuts cleanly through the strings on pulses 1, 9, 17, 25, 33 with zero pitch tone. `together` closes warmly on cello D3 + horn D4; `together-empty` breaks off cleanly on pulse 35.
- **`mooring-piet-remade.mp3`:** Matches `sketch/mooring-piet-remade-T.mp3`. Rope opens pulse 1 clearly, the remade viola melody has its own rising shape over the cello, the tempo map eases naturally to two thirds speed on pulse 29 without a hitch or pitch bend, and the room tail dies to silence after pulse 35.
- **`learn-mooring-piet-full.mp3` & `learn-mooring-piet-slow.mp3`:** Two full rounds loop cleanly from pulse 36 back to pulse 1 with no click or overlap. At `rate: 0.75` the solo viola and cello keep exact pitch and natural bow/damp lengths, and the bare foot stays crisp.
- **`top-mooring-piet.mp3` & `heart-mooring-piet.mp3`:** Matches `sketch/piece-so-far-4-T.mp3`. Laying Out, Rise, Herring, Noor, and Piet flow as one piece at matching volume; Noor's last horn E4 hands straight into Noor's bare foot and Piet's cello A2 + horn E4 at `1:06.9` with no break and no closing sag.
- **`mooring-foot.mp3` & `foot-compare.mp3`:** `foot-compare.mp3` makes the contrast plain: `noise4('foot')` sounds like a soft low drum thump, whereas `score.sound('bare-foot')` sounds like a real bare sole landing on sprung hall boards, noticeably crisper and easier to read. `rope` is quieter, papery, and braided.

---

## 5. Game-side patch (`repo/play/src/`) — line by line

Only three files under `repo/play/src/` were changed. Chapter 3 (`chapter3-phrase.js`) and chapters 5–7 (`chapter5-top.js` onward) were not touched.

### 5.1 `repo/play/src/chapter4-rounds.js`
- **Line 14:** Removed unused `noise4` import (`import { go4, stay4, walking4, lifted } from './chapter4-people.js';`) because `Round4` now uses `score.sound('bare-foot')` and the score's in-cue foot.
- **Line 22:** Added `cue(lead)` override on `Round4`:
  ```js
  cue(lead) { const d = this.data; this.w.sound.cue(d.cue, { from: (2 * ((this.c0 || 1) + 1 - lead) + 36) % 36, now: true, rate: SUNG4 / this.pace, post: d.feet ? 'foot' : 'none' }); }
  ```
  *Why:* `Phrase3.cue()` computes `% 48` for chapter 3. Version T is 36 pulses with Piet's count `n` on pulse `2n + 2` (count 1 -> 4, count 7 -> 16, count 13 -> 28; lead 2 before count 1 -> 0, lead 2 before count 13 -> 24, lead 4 before count 7 -> 8). `post: d.feet ? 'foot' : 'none'` keeps Noor's foot out of the classroom sitting round (`mooring-sit`) and puts it on exact pulses 1, 9, 17, 25, 33 in `mooring-leap`, `mooring-back`, and `mooring-piet`.
- **Line 31 (`call`):** Changed `this.stomp(); if (this.data.cue) this.cue(LEAD);` to `if (this.data.cue) this.cue(LEAD); else this.stomp();`.
  *Why:* When `learn-mooring-piet` plays with `post: 'foot'`, pulse 1 of the cue is Noor's foot; firing `stomp()` as well would double it.
- **Line 39 (`stomp`):** Changed `noise4(this.w.sound, 'foot', 1) || ...` to `this.w.sound.make('bare-foot', { level: 1 });`.
  *Why:* Any fallback bare-foot trigger uses the score's hall-room bare foot.
- **Line 48 (`update`):** Guarded the mid-round foot loop with `&& !(this.data.cue && this.w.sound.playing(this.data.cue))`.
  *Why:* Prevents duplicate bare-foot hits on counts 3, 7, 11, 15 while `learn-mooring-piet` is playing them on the score's clock.

### 5.2 `repo/play/src/chapter4-top.js`
- **Lines 2, 4:** Updated top-of-file comments to note `top-mooring-piet` and `heart-mooring-piet`.
- **Line 22 (`Top4` constructor):** Changed `this.cue5 = 'top-mooring-noor'; this.full5 = false;` to `this.cue5 = data.cue5 || 'top-mooring-piet'; this.full5 = true;`.
  *Why:* `Top4` now follows the score's `'mooring-piet'` stretch all the way through Piet's half (with real `wait()`/`go()`) instead of switching to the page's own silent clock after Noor's half. `Top5` and chapters 5–7 are untouched.
- **Lines 40–41 (`HisHeart4`):** Passed `cue5: 'heart-mooring-piet'` in `super(...)`, replaced `begin()` to call `s.cue(this.cue5, { from: 4, now: true, memory: 'follow' })` when audio is running (falling back to `this.mute()` otherwise), and removed the old `plays(g)` (`% 48`) and `update(dt)` silence/restart hack.
  *Why:* `ALONE` starts at `g = 0` = Piet's count 1, which is pulse 4 of the 18-count `'mooring-piet'` stretch (`heart-mooring-piet`), giving `HisHeart4` real stretch-clock sync and `wait()`/`go()`.

### 5.3 `repo/play/src/chapter4-watched.js`
- **Line 12:** Removed unused `noise4` import.
- **Lines 16–18:** Replaced `foot` helper and added `rope` and `stageOpts`:
  ```js
  const foot = (w, inSec = 0) => w.sound.make('bare-foot', { level: 1, ...(inSec > 0 ? { heardAt: performance.now() + inSec * 1000 } : {}) });
  const rope = (w, inSec = 0) => w.sound.make('rope', { level: 1, ...(inSec > 0 ? { heardAt: performance.now() + inSec * 1000 } : {}) });
  const stageOpts = S => S.music === 'mooring-piet-certain' ? { post: S.noor === 'remake' ? 'rope' : 'none', wrist: S.noor === 'remake' } : S.music === 'mooring-together' ? { post: 'foot', wrist: true } : { post: 'rope', wrist: false };
  ```
  *Why:* Maps the story's `(S.music, S.noor)` pair cleanly onto Version T's `post` and `wrist` options, and routes silent-stage foot/rope (`mooring-piet-left`) through `score.sound` with `heardAt` lead compensation.
- **Lines 39–40 (`mooring-piet-restored`), line 55 (`mooring-piet-remade`):** Guarded manual `foot(w)` / `rope(w)` triggers with `if (!S.music)`.
  *Why:* The score cues play Noor's feet and rope on the beat; they must never sound twice.
- **Lines 47–48 (`mooring-piet-left`):** Scheduled `foot` / `rope` early by `(latency + 0.04) s` with `heardAt` targeting `S.t = 0.8 s`.
  *Why:* Keeps the silent-stage foot/rope aligned with the visual drop at `0.8 s`.
- **Line 54 (`mooring-piet-remade`):** Replaced incremental `S.c` integration with closed-form `S.c = S.t < 12 ? 1 + (S.t - 2.4) / SUNG4 : 13 + (S.t - 12) / (SUNG4 * 1.5);`.
  *Why:* Keeps `S.c` exact when `S.t` gently locks to the music clock.
- **Line 67 (`gather`):** Deferred cue start for `mooring-piet-restored` and `mooring-piet-remade` out of `gather()`.
- **Lines 73–83 (`watch4On`):** Started `S.music` with `stageOpts(S)` at `S.t >= Math.max(0, .8 - .06 - latency)` so pulse 1 lands at `S.t = 0.8 s` (where Noor's foot/rope drops), and gently synced `S.t` toward `0.8 + musicSec` while the cue is playing.

### Why the plank round (`mooring-wait` in `chapter4-phrase.js`) was left as it is
Round 2 (`Phrase4`, `mooring-wait`) uses Bruno's 2-metre wooden plank slammed on the classroom floor (`playPlankBang`), not Noor's bare foot, and it pauses and restarts its count whenever the player hangs or misses. Leaving `Phrase4` untouched keeps Bruno's plank distinct from Noor's bare foot while `mooring-foot` stays available in `score.js` for any future silent foot-alone round.

---

## 6. Headless game checks (`?figure=plain&chapter=4`, windowless Chrome)

### 6.1 Full runs from `?figure=plain&chapter=4&from=all` (`drive4-whole.cjs`, `TOP=1`, `Restore` -> card)

| Run | Rounds played | Ended at | `walked by itself` | `errors` |
|---|---|---|---|---|
| Normal (`TOP=1`) | `mooring-piet` (`21.1 s`, hangs `""`, sure `0.9`), `piet-top` (`85.4 s`, hangs `"late"`, frames `160..2560`), `watch mooring-piet-restored` | `the card` (`152 s`, `restore`, sure `0.9`) | `[]` | `[]` |
| Late (`TOP=1 LATE=1`) | `mooring-piet` (`22.2 s`, hangs `"late5"`, sure `0.84375`), `piet-top` (`95.4 s`, hangs `"long late"`, frames `160..2560`), `watch mooring-piet-restored` | `the card` (`161 s`, `restore`, sure `0.84375`) | `[]` | `[]` |

### 6.2 Stage showings and `HisHeart4` (`out/probe-stage4.cjs`)

All three stage decisions (including all three `NOOR` states under `Restore`) and `HisHeart4` (`piet-heart`) were reached and instrumented for `sound.cue`, `sound.make`, and `noise4('foot')` 128 Hz oscillators:

| Case | Reached | Watched | Cues called | `bare-foot` / `rope` makes | `noise4` 128 Hz | `walked by itself` | `errors` |
|---|---|---|---|---|---|---|---|
| Stage Restore (`NOOR=restore`) | `card` | `mooring-piet-restored` | `mooring-together {from:0, now:true, post:'foot', wrist:true}` -> `off` | `0` / `0` | `0` | `[]` | `[]` |
| Stage Restore (`NOOR=remake`) | `card` | `mooring-piet-restored` | `mooring-piet-certain {from:0, now:true, post:'rope', wrist:true}` -> `off` | `0` / `0` | `0` | `[]` | `[]` |
| Stage Restore (`NOOR=leave`) | `card` | `mooring-piet-restored` | `mooring-piet-certain {from:0, now:true, post:'none', wrist:false}` -> `off` | `0` / `0` | `0` | `[]` | `[]` |
| Stage Leave (`NOOR=restore`) | `card` | `mooring-piet-left` | `off` | `1` (`heardAt`) / `0` | `0` | `[]` | `[]` |
| Stage Remake (`NOOR=restore`) | `card` | `mooring-piet-remade` | `mooring-piet-remade {from:0, now:true, post:'rope', wrist:false}` -> `off` | `0` / `0` | `0` | `[]` | `[]` |
| `HisHeart4` (`?from=piet-asks`) | `heart-done` | — | `heart-mooring-piet {from:4, now:true, memory:'follow'}` -> `off` | `0` / `0` | `0` | `[]` | `[]` |

No foot or rope ever sounded twice, and zero legacy `noise4('foot')` oscillators fired in any run.

---

## 7. Deliverables in `out/renders-T/`

- `learn-mooring-piet-slow.mp3` (`rate: 0.75`, twice round)
- `learn-mooring-piet-full.mp3` (`rate: 1`, twice round)
- `mooring-piet-certain-alone.mp3` (Noor left: `{ post: 'none', wrist: false }`)
- `mooring-piet-certain-remade-noor.mp3` (Noor remade: `{ post: 'rope', wrist: true }`)
- `mooring-together.mp3` (`together_wrist`: `{ post: 'foot', wrist: true }`)
- `mooring-together-empty.mp3` (`together_empty`: `{ post: 'foot', wrist: false }`)
- `mooring-piet-remade.mp3` (`{ post: 'rope', wrist: false }`, slowed pulses 29–36)
- `top-mooring-piet.mp3` (full run from the top through Piet's half)
- `heart-mooring-piet.mp3` (Piet's stretch alone)
- `mooring-foot.mp3` (bare foot alone on the 36-pulse loop)
- `foot-compare.mp3` (`noise4('foot')`, `score.sound('bare-foot')`, `score.sound('rope')` in one render)

---

## 8. What was not checked or remains uncertain

- **Live loudspeaker playthrough of chapter 4 with picture:** All browser checks ran headless without capturing live game audio mixed with dancing footsteps (`foot` on `boards`) and speech. The exact visual sync of Noor's heel-drop animation at `S.t = 0.8 s` against the `startAt = 0.8 - 0.06 - latency` music lead should be checked once with ears and eyes on a real device (especially over Bluetooth).
- **Mid-round hang phase drift in `Round4`:** If the player hangs during `mooring-piet` or `mooring-leap` for a non-multiple of 4 counts, `learn-mooring-piet` keeps looping its bare foot on the score's own 8-pulse clock (and `Round4.update` suppresses any out-of-time extra foot on `this.q`). That avoids double feet, though the strip's visual foot marker resumes from the held count when she catches up.
- **`Stage Leave` with `NOOR=remake` / `NOOR=leave` and `Watch the dance again` (`CARD=1`):** `probe-stage4.cjs` ran `Stage Leave` with `NOOR=restore`; `NOOR=remake` and `NOOR=leave` follow the same guarded lines in `chapter4-watched.js` and `SHOWINGS` in `chapter4.js` (which passes `mooring-together` or `mooring-piet-certain` into `begin4`, so `stageOpts` applies identically on replay), but those replay clicks were not separately driven.
- **Earlier classroom rounds (`mooring-sit`, `mooring-leap`, `mooring-back`) in live gameplay:** Verified via `from = 4, 12, 20, 28` offline renders and `Round4.cue(lead)` pulse arithmetic (`mooring-sit` -> `post: 'none'`, `mooring-leap` -> `from: 8`, `mooring-back` -> `from: 24`, `mooring-piet` -> `from: 0`), not driven from `?chapter=4` start all the way through the classroom dialogue.
- **Chapters 5–7 live driver runs:** Verified by diff that `chapter5-top.js` and all chapter 5–7 files are completely untouched; did not run `drive5.cjs`.
