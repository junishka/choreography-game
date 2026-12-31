# Musical Originality Check: Mooring, His Half (Version T)

## 1. Exact Reading of the Score and Listening Check

### Tempo, Metre, Key, Scope, and Forms

The section runs on the score's base clock of 150 pulses a minute (0.4 seconds per pulse).
One full round lasts 36 pulses (14.4 seconds at full speed).
The chords follow the piece's shared four-chord loop, shortened in the second half: `Am9` for pulses 1 to 12, `Fmaj7` for pulses 13 to 24, `D6/9` for pulses 25 to 30, and `G6/9` for pulses 31 to 36.
In the 625-pulse whole piece, `D6/9` and `G6/9` double from 6 to 12 pulses each, restoring 48 pulses.
The four-chord loop is common property and was checked in the earlier report, as were the earlier sections; neither is re-checked here.

Two repeating cycles run against each other on the same 0.4-second pulse grid.
A thumb-plucked cello (`pizz_cello`) walks a 6-pulse figure (six cycles across 36 pulses, feeling like compound `6/8` or slow `3/4` in eighth-note pulses).
A solo bowed viola enters on pulse 5 and plays an 8-pulse figure four times across pulses 5 to 36 (offset by 4 pulses, feeling like `4/4` in eighth-note pulses).
Because 6 and 8 share a least common multiple of 24, the viola's third peak (`A4`), the cello's fifth cycle (`D2`), the `D6/9` chord change, the bare foot (`foot_pulses: 1, 9, 17, 25, 33`), and (when present) the horn's `D3` all converge on pulse 25.

The judged key is **A minor with a Dorian raised sixth (`F#`) on the third chord (`D6/9`)**.
Pulses 1 to 24 (`Am9` and `Fmaj7`) sit in A natural minor (Aeolian).
Pulses 25 to 36 (`D6/9` and `G6/9`) shift to A Dorian by raising `F` to `F#`.
All scale degrees below use A as `1`: `1 = A`, `2 = B`, `b3 = C`, `4 = D`, `5 = E`, `b6 = F`, `nat6 = F#`, `b7 = G`.
For key-independent checking, relative-major degrees (C as `1`) are also listed.
Parsons code uses `*` for the first note, `U` for up, `D` for down, and `R` for repeat.
Pulses below are 1-indexed (`1..36`), matching `mooring-piet-T.json`.

The JSON file defines five forms:

- **`alone`:** Plain stage form (empty hand). Viola (20 notes, pulses 5–35) over continuous 6-pulse plucked cello (35 notes, stopping on pulse 35; pulse 36 empty). No foot, rope, or horn.
- **`loop`:** Learning rounds. Same 20-note viola, bare foot on pulses `1, 9, 17, 25, 33`, and 36-note cello completing pulse 36 (`D3`) to walk straight back into pulse 1 (`A2`).
- **`together_wrist`:** Stage together (wrist caught). Same 20-note viola, 36-note cello, bare foot on `1, 9, 17, 25, 33`, plus a 12-note French horn line across every sixth pulse, completing pulse 36 (`D4` horn with `D3` cello).
- **`together_empty`:** Counterfactual empty-hand contrast. Identical to `together_wrist` except cello stops on pulse 35 (`G2`) and horn stops after pulse 31 (`G3`, 11 notes), leaving pulse 36 empty.
- **`remade`:** Stage variation. Falling rope sound on pulse 1; cello figure turned upside down (35 notes, stopping on pulse 35); viola contour inverted and rhythm reversed (`1, 1, 2, 1, 2, r1`); tempo slows to `2/3` speed (0.6 s per pulse, 100 pulses/min) from pulse 29 through pulse 36; pulse 36 empty.

---

### The Solo Viola Line — Plain Form (`alone`, `loop`, `together_wrist`, `together_empty`; 20 Notes)

- **MIDI numbers:** `60, 57, 60, 64, 60 | 60, 57, 60, 65, 60 | 65, 60, 65, 69, 66 | 66, 62, 67, 71, 67`
- **Note names:** `C4, A3, C4, E4, C4 | C4, A3, C4, F4, C4 | F4, C4, F4, A4, F#4 | F#4, D4, G4, B4, G4`
- **Scale degrees (A minor / Dorian):** `b3, 1, b3, 5, b3 | b3, 1, b3, b6, b3 | b6, b3, b6, 1, nat6 | nat6, 4, b7, 2, b7`
- **Scale degrees (relative C major):** `1, 6, 1, 3, 1 | 1, 6, 1, 4, 1 | 4, 1, 4, 6, #4 | #4, 2, 5, 7, 5`
- **Solfege (la-based minor):** `do, la, do, mi, do | do, la, do, fa, do | fa, do, fa, la, fi | fi, re, so, ti, so`
- **Solfege (do-based minor):** `me, do, me, so, me | me, do, me, le, me | le, me, le, do, la | la, fa, te, re, te`
- **Intervals (19 intervals in semitones):** `-3, +3, +4, -4, 0, -3, +3, +5, -5, +5, -5, +5, +4, -3, 0, -4, +5, +4, -4`
- **Parsons code (20 notes):** `*DUUDRDUUDUDUUDRDUUD`
- **Range:** `A3` (MIDI 57) to `B4` (MIDI 71), a span of 14 semitones (major ninth).
- **Top notes across the four statements (pulses 9, 17, 25, 33):** `E4, F4, A4, B4`.
- **Pulse rhythm (`r` = rest):** `r4 | 2, 1, 1, 2, 1, r1 | 2, 1, 1, 2, 1, r1 | 2, 1, 1, 2, 1, r1 | 2, 1, 1, 2, 1, r1`.

| Statement | Chord | Start pulse | Length | Rest after | Note | MIDI | Scale degree (A min) | Interval from prior |
|---|---|---:|---:|---:|---|---:|---|---:|
| 1 | `Am9` | 5 | 2 | 0 | `C4` | 60 | `b3` | — |
| 1 | `Am9` | 7 | 1 | 0 | `A3` | 57 | `1` | `-3` |
| 1 | `Am9` | 8 | 1 | 0 | `C4` | 60 | `b3` | `+3` |
| 1 | `Am9` | 9 | 2 | 0 | `E4` | 64 | `5` | `+4` |
| 1 | `Am9` | 11 | 1 | 1 | `C4` | 60 | `b3` | `-4` |
| 2 | `Fmaj7` | 13 | 2 | 0 | `C4` | 60 | `b3` | `0` |
| 2 | `Fmaj7` | 15 | 1 | 0 | `A3` | 57 | `1` | `-3` |
| 2 | `Fmaj7` | 16 | 1 | 0 | `C4` | 60 | `b3` | `+3` |
| 2 | `Fmaj7` | 17 | 2 | 0 | `F4` | 65 | `b6` | `+5` |
| 2 | `Fmaj7` | 19 | 1 | 1 | `C4` | 60 | `b3` | `-5` |
| 3 | `Fmaj7` | 21 | 2 | 0 | `F4` | 65 | `b6` | `+5` |
| 3 | `Fmaj7` | 23 | 1 | 0 | `C4` | 60 | `b3` | `-5` |
| 3 | `Fmaj7` | 24 | 1 | 0 | `F4` | 65 | `b6` | `+5` |
| 3 | `D6/9` | 25 | 2 | 0 | `A4` | 69 | `1` | `+4` |
| 3 | `D6/9` | 27 | 1 | 1 | `F#4` | 66 | `nat6` | `-3` |
| 4 | `D6/9` | 29 | 2 | 0 | `F#4` | 66 | `nat6` | `0` |
| 4 | `G6/9` | 31 | 1 | 0 | `D4` | 62 | `4` | `-4` |
| 4 | `G6/9` | 32 | 1 | 0 | `G4` | 67 | `b7` | `+5` |
| 4 | `G6/9` | 33 | 2 | 0 | `B4` | 71 | `2` | `+4` |
| 4 | `G6/9` | 35 | 1 | 1 | `G4` | 67 | `b7` | `-4` |

---

### The Solo Viola Line — Remade Form (`remade`, 20 Notes)

- **MIDI numbers:** `64, 60, 57, 60, 64 | 65, 60, 57, 60, 65 | 69, 65, 60, 66, 69 | 69, 66, 62, 67, 71`
- **Note names:** `E4, C4, A3, C4, E4 | F4, C4, A3, C4, F4 | A4, F4, C4, F#4, A4 | A4, F#4, D4, G4, B4`
- **Scale degrees (A minor / Dorian):** `5, b3, 1, b3, 5 | b6, b3, 1, b3, b6 | 1, b6, b3, nat6, 1 | 1, nat6, 4, b7, 2`
- **Scale degrees (relative C major):** `3, 1, 6, 1, 3 | 4, 1, 6, 1, 4 | 6, 4, 1, #4, 6 | 6, #4, 2, 5, 7`
- **Solfege (la-based minor):** `mi, do, la, do, mi | fa, do, la, do, fa | la, fa, do, fi, la | la, fi, re, so, ti`
- **Solfege (do-based minor):** `so, me, do, me, so | le, me, do, me, le | do, le, me, la, do | do, la, fa, te, re`
- **Intervals (19 intervals in semitones):** `-4, -3, +3, +4, +1, -5, -3, +3, +5, +4, -4, -5, +6, +3, 0, -3, -4, +5, +4`
- **Parsons code (20 notes):** `*DDUUUDDUUUDDUURDDUU`
- **Range:** `A3` (MIDI 57) to `B4` (MIDI 71), span 14 semitones.
- **Pulse rhythm (`r` = rest):** `r4 | 1, 1, 2, 1, 2, r1 | 1, 1, 2, 1, 2, r1 | 1, 1, 2, 1, 2, r1 | 1, 1, 2, 1, 2, r1` (pulses 29–36 at `2/3` speed).

| Statement | Chord | Start pulse | Length | Rest after | Note | MIDI | Scale degree (A min) | Interval from prior |
|---|---|---:|---:|---:|---|---:|---|---:|
| 1 | `Am9` | 5 | 1 | 0 | `E4` | 64 | `5` | — |
| 1 | `Am9` | 6 | 1 | 0 | `C4` | 60 | `b3` | `-4` |
| 1 | `Am9` | 7 | 2 | 0 | `A3` | 57 | `1` | `-3` |
| 1 | `Am9` | 9 | 1 | 0 | `C4` | 60 | `b3` | `+3` |
| 1 | `Am9` | 10 | 2 | 1 | `E4` | 64 | `5` | `+4` |
| 2 | `Fmaj7` | 13 | 1 | 0 | `F4` | 65 | `b6` | `+1` |
| 2 | `Fmaj7` | 14 | 1 | 0 | `C4` | 60 | `b3` | `-5` |
| 2 | `Fmaj7` | 15 | 2 | 0 | `A3` | 57 | `1` | `-3` |
| 2 | `Fmaj7` | 17 | 1 | 0 | `C4` | 60 | `b3` | `+3` |
| 2 | `Fmaj7` | 18 | 2 | 1 | `F4` | 65 | `b6` | `+5` |
| 3 | `Fmaj7` | 21 | 1 | 0 | `A4` | 69 | `1` | `+4` |
| 3 | `Fmaj7` | 22 | 1 | 0 | `F4` | 65 | `b6` | `-4` |
| 3 | `Fmaj7` | 23 | 2 | 0 | `C4` | 60 | `b3` | `-5` |
| 3 | `D6/9` | 25 | 1 | 0 | `F#4` | 66 | `nat6` | `+6` |
| 3 | `D6/9` | 26 | 2 | 1 | `A4` | 69 | `1` | `+3` |
| 4 (slow) | `D6/9` | 29 | 1 | 0 | `A4` | 69 | `1` | `0` |
| 4 (slow) | `D6/9` | 30 | 1 | 0 | `F#4` | 66 | `nat6` | `-3` |
| 4 (slow) | `G6/9` | 31 | 2 | 0 | `D4` | 62 | `4` | `-4` |
| 4 (slow) | `G6/9` | 33 | 1 | 0 | `G4` | 67 | `b7` | `+5` |
| 4 (slow) | `G6/9` | 34 | 2 | 1 | `B4` | 71 | `2` | `+4` |

---

### The Plucked Cello Line — Plain Form (`alone` / `together_empty`: 35 Notes; `loop` / `together_wrist`: 36 Notes)

Every note has length 1 pulse (`1, 1, 1, 1, 1, 1`) with no rests until pulse 36 in the empty-hand forms.
Notice one exact octave detail: on `Am9` (cycles 1 and 2), the sixth pulse drops *below* the root to `E2` (`-5` semitones), whereas on `Fmaj7`, `D6/9`, and `G6/9` (cycles 3 to 6), the sixth pulse leaps *above* the root to the upper fifth (`C3`, `A2`, `D3`, `+7` semitones).

- **MIDI numbers (35 notes; add `50` on pulse 36 for `loop` / `together_wrist`):**
  `45, 48, 52, 48, 45, 40 | 45, 48, 52, 48, 45, 40 | 41, 45, 48, 45, 41, 48 | 41, 45, 48, 45, 41, 48 | 38, 42, 45, 42, 38, 45 | 43, 47, 50, 47, 43 (, 50)`
- **Note names:**
  `A2, C3, E3, C3, A2, E2 | A2, C3, E3, C3, A2, E2 | F2, A2, C3, A2, F2, C3 | F2, A2, C3, A2, F2, C3 | D2, F#2, A2, F#2, D2, A2 | G2, B2, D3, B2, G2 (, D3)`
- **Scale degrees (A minor / Dorian):**
  `1, b3, 5, b3, 1, 5 | 1, b3, 5, b3, 1, 5 | b6, 1, b3, 1, b6, b3 | b6, 1, b3, 1, b6, b3 | 4, nat6, 1, nat6, 4, 1 | b7, 2, 4, 2, b7 (, 4)`
- **Scale degrees (relative C major):**
  `6, 1, 3, 1, 6, 3 | 6, 1, 3, 1, 6, 3 | 4, 6, 1, 6, 4, 1 | 4, 6, 1, 6, 4, 1 | 2, #4, 6, #4, 2, 6 | 5, 7, 2, 7, 5 (, 2)`
- **Solfege (la-based minor):**
  `la, do, mi, do, la, mi | la, do, mi, do, la, mi | fa, la, do, la, fa, do | fa, la, do, la, fa, do | re, fi, la, fi, re, la | so, ti, re, ti, so (, re)`
- **Solfege (do-based minor):**
  `do, me, so, me, do, so | do, me, so, me, do, so | le, do, me, do, le, me | le, do, me, do, le, me | fa, la, do, la, fa, do | te, re, fa, re, te (, fa)`
- **Intervals (34 intervals; add `+7` for 36-note forms):**
  `+3, +4, -4, -3, -5 | +5, +3, +4, -4, -3, -5 | +1, +4, +3, -3, -4, +7 | -7, +4, +3, -3, -4, +7 | -10, +4, +3, -3, -4, +7 | -2, +4, +3, -3, -4 (, +7)`
- **Parsons code (35 notes; add `U` for 36-note forms):** `*UUDDDUUUDDDUUUDDUDUUDDUDUUDDUDUUDD(U)`
- **Range:** `D2` (MIDI 38) to `E3` (MIDI 52), span 14 semitones.

---

### The Plucked Cello Line — Remade Form (`remade`, 35 Notes)

Every note has length 1 pulse (`1, 1, 1, 1, 1, 1`), inverted into a descending-then-ascending wave (`5th, 3rd, root, 3rd, 5th, root`), stopping on pulse 35 (`D3`) with pulse 36 empty.

- **MIDI numbers:**
  `52, 48, 45, 48, 52, 45 | 52, 48, 45, 48, 52, 45 | 48, 45, 41, 45, 48, 41 | 48, 45, 41, 45, 48, 41 | 45, 42, 38, 42, 45, 38 | 50, 47, 43, 47, 50`
- **Note names:**
  `E3, C3, A2, C3, E3, A2 | E3, C3, A2, C3, E3, A2 | C3, A2, F2, A2, C3, F2 | C3, A2, F2, A2, C3, F2 | A2, F#2, D2, F#2, A2, D2 | D3, B2, G2, B2, D3`
- **Scale degrees (A minor / Dorian):**
  `5, b3, 1, b3, 5, 1 | 5, b3, 1, b3, 5, 1 | b3, 1, b6, 1, b3, b6 | b3, 1, b6, 1, b3, b6 | 1, nat6, 4, nat6, 1, 4 | 4, 2, b7, 2, 4`
- **Scale degrees (relative C major):**
  `3, 1, 6, 1, 3, 6 | 3, 1, 6, 1, 3, 6 | 1, 6, 4, 6, 1, 4 | 1, 6, 4, 6, 1, 4 | 6, #4, 2, #4, 6, 2 | 2, 7, 5, 7, 2`
- **Intervals (34 intervals):**
  `-4, -3, +3, +4, -7 | +7, -4, -3, +3, +4, -7 | +3, -3, -4, +4, +3, -7 | +7, -3, -4, +4, +3, -7 | +4, -3, -4, +4, +3, -7 | +12, -3, -4, +4, +3`
- **Parsons code (35 notes):** `*DDUUDUDDUUDUDDUUDUDDUUDUDDUUDUDDUU`
- **Range:** `D2` (MIDI 38) to `E3` (MIDI 52), span 14 semitones.

---

### The French Horn Line (`together_wrist`: 12 Notes; `together_empty`: 11 Notes)

Every note has length 1 pulse, grouped into falling perfect-fifth pairs (`-7` semitones) straddling every sixth-to-first pulse boundary, with 4 pulses of rest between pairs.

- **MIDI numbers:** `64, 64, 57, 64, 57, 60, 53, 57, 50, 62, 55 (, 62)`
- **Note names:** `E4 | E4, A3 | E4, A3 | C4, F3 | A3, D3 | D4, G3 | (D4)`
- **Scale degrees (A minor / Dorian):** `5 | 5, 1 | 5, 1 | b3, b6 | 1, 4 | 4, b7 | (4)`
- **Scale degrees (relative C major):** `3 | 3, 6 | 3, 6 | 1, 4 | 6, 2 | 2, 5 | (2)`
- **Solfege (la-based minor):** `mi, mi, la, mi, la, do, fa, la, re, re, so (, re)`
- **Intervals (11 intervals; 10 in `together_empty`):** `0, -7, +7, -7, +3, -7, +4, -7, +12, -7 (, +7)`
- **Parsons code:** `*RDUDUDUDUD(U)`
- **Range:** `D3` (MIDI 50) to `E4` (MIDI 64), span 14 semitones.
- **Onset pulses (`r` = rest):** `1 (E4), r4, 6 (E4), 7 (A3), r4, 12 (E4), 13 (A3), r4, 18 (C4), 19 (F3), r4, 24 (A3), 25 (D3), r4, 30 (D4), 31 (G3), r4, 36 (D4 in together_wrist; silent in together_empty)`.

---

### The Last Two Pulses (Pulses 35 and 36) Across Forms

- **`alone` and `together_empty` (without the final horn note):** Pulse 35 sounds viola `G4` (1 pulse, falling from `B4` on pulses 33–34) over cello `G2` (1 pulse), a bare two-octave `G`. Pulse 36 is silent in every instrument, cutting the cello's sixth cycle one pulse short.
- **`together_wrist` (with the horn):** Pulse 35 sounds viola `G4` over cello `G2`. On pulse 36, the viola rests while horn `D4` and cello `D3` strike an open octave `D`, completing the cello's sixth cycle on the fifth of `G6/9`.
- **`loop`:** Pulse 35 sounds viola `G4` over cello `G2`; pulse 36 sounds cello `D3` alone to step straight into pulse 1 (`A2`).
- **`remade`:** Viola holds `B4` across pulses 34 and 35 while cello steps `B2` (34) to `D3` (35), ending on a bare major tenth (`D3 + B4`) at `2/3` speed, with pulse 36 empty.

---

### Listening Verification of All Three Recordings

What is heard in all three MP3 recordings matches `mooring-piet-T.json` accurately in pitch, octave, rhythm, harmony, and form.

- **`mooring-piet-T.mp3` (81.5 seconds):**
  - `0:00.0–0:14.0` (decay to ~`0:14.9`): Plays **`alone`** accurately. Four pulses of solo plucked cello (`A2, C3, E3, C3`) precede the viola entrance at `0:01.6` (pulse 5, `C4`). All 20 viola pitches and 35 cello pitches match the JSON, stopping cleanly on pulse 35 (`G2 + G4`) with pulse 36 silent and no horn or footfall.
  - `0:20.0–0:34.4` (decay to ~`0:35.3`): Plays **`together_wrist`** accurately. Soft bare footfalls land on pulses `1, 9, 17, 25, 33`; the horn enters on pulse 1 (`E4`), plays all five falling-fifth pairs (`E4-A3`, `E4-A3`, `C4-F3`, `A3-D3`, `D4-G3`), and lands on pulse 36 (`0:34.0`) with horn `D4` and cello `D3`.
  - `0:40.0–1:08.8` (decay to ~`1:09.7`): Plays **`loop`** twice round (`0:40.0–0:54.4` and `0:54.4–1:08.8`) with bare footfalls and no horn. Both passes complete pulse 36 (`D3` on cello at `0:54.0` and `1:08.4`), joining seamlessly into the second round.
  - `1:12.0–1:18.4` (decay to ~`1:18.9`): Plays the opening 12 pulses (`Am9`, two cello cycles and the first viola statement) at three-quarters speed (0.533 s per pulse, 112.5 pulses/min), stopping after pulse 12 (`E2`).
  - Note: `together_empty` is defined in the JSON as a counterfactual contrast and is not separately rendered in the MP3s.
- **`mooring-piet-remade-T.mp3` (19.5 seconds):**
  - Plays **`remade`** accurately from `0:00.0`. A rope-fall sound lands on pulse 1 with the inverted plucked cello (`E3, C3, A2, C3, E3, A2`). The viola enters at `0:01.6` (pulse 5) with all 20 inverted pitches and reversed `1, 1, 2, 1, 2, r1` rhythm. At `0:11.2` (pulse 29), the tempo drops cleanly to `2/3` speed (0.6 s per pulse), finishing on pulse 35 (`0:14.8`, `B4` viola over `D3` cello) with pulse 36 empty and room tail decaying to `0:19.5`.
- **`piece-so-far-4-T.mp3` (85.9 seconds):**
  - Plays the three earlier sections in order (*Laying Out* `0:00.0–0:27.3`, rising transition `0:27.3–0:33.5`, *Herring* `0:33.5–0:47.6`, and *Mooring, her half* `0:47.6–1:06.8`), then enters *Mooring, his half* cleanly at `1:06.8` in the **`together_wrist`** form (re-touching the horn's `E4` on pulse 1 over the plucked cello, continuing with viola, bare foot, and horn falling fifths, and closing on pulse 36 at `1:20.8` with horn `D4` and cello `D3`, plus tail to `1:25.9`).

---

## 2. Comparisons from Musical Knowledge

Every existing work below is referred to only by a neutral label. Real titles, creators, years, and sources are recorded outside this repository in `names.md`.

### Core Features Checked

1. **Solo viola 8-pulse figure (plain):** `C4(2), A3(1), C4(1), E4(2), C4(1), r(1)` (`b3-1-b3-5-b3` in `2-1-1-2-1-r1`), moving through four statements whose top notes climb `E4, F4, A4, B4` over `Am9, Fmaj7, D6/9, G6/9`.
2. **Solo viola 8-pulse figure (remade):** `E4(1), C4(1), A3(2), C4(1), E4(2), r(1)` (`5-b3-1-b3-5` in `1-1-2-1-2-r1`), climbing through a `C4 -> F#4` tritone in statement 3 and ending high on `B4` at `2/3` speed.
3. **Plucked cello walking six (plain and remade):** Even-pulse `root, 3rd, 5th, 3rd, root, 5th` (dropping to low `E2` on `Am9`, jumping to upper fifth on `Fmaj7`, `D6/9`, `G6/9`) and inverted `5th, 3rd, root, 3rd, 5th, root`, phasing 6 against 8 under solo viola.
4. **French horn falling fifths:** Sparse single-pulse descending perfect fifths across every sixth-to-first pulse boundary (`E4-A3`, `C4-F3`, `A3-D3`, `D4-G3`).
5. **Last two pulses (35–36):** Bare `G2+G4` into empty pulse 36 (`alone`/`together_empty`), `G2+G4` into open `D3+D4` octave (`together_wrist`), or `D3+B4` into empty pulse 36 (`remade`).

---

### Minimal Music

This piece uses hallmarks of the minimalist tradition: an even pulse, short repeating figures, broken-triad ostinato, and two unequal cycles (6 against 8) phasing across a chord loop.
The key question is whether any specific figure — or the 6-against-8 solo-viola and plucked-cello texture — comes close enough to a famous minimalist work that a listener would name it.

- **Candidate A (1985 minimalist string quartet closing movement adapted from a biographical film score):**
  This is the closest concert-and-film string-minimalist sound reference.
  It uses cycling broken triads on strings (violins, viola, cello) in an A-minor/F-major modal field (`vi–IV–I–III` / `Am–F–C–E` variants).
  However, it is scored for a brisk bowed string quartet (no thumb-plucked cello ground, no solo viola playing a staggered 8-pulse motif with rests against a 6-pulse bass), drives in rapid motoric triplet/eighth subdivisions (around 144 quarter notes a minute), uses a different chord progression without Dorian `D6/9`, and agrees on **0 melodic phrases** in pitch or rhythm with *Mooring*'s viola or cello lines.
  A listener hears the same broad string-minimalist idiom, not the same piece.

- **Candidate B (1982 minimalist solo keyboard opening track of a landmark chamber album):**
  This is the most famous minimalist piece built on cycling broken triads and cross-rhythm.
  It pits triplet eighth notes in the right hand against straight duplet eighth notes in the left hand (`3 against 2`) in `4/4` time in F minor (`Fm–Eb–Db–C` / modal shifts).
  Comparing note by note: its right hand alternates 3-note cells (`F–Ab–F | Ab–F–Ab`, two pitches per triad alternating) over a two-note left-hand rock (`F–C`), not a 6-note `root–3rd–5th–3rd–root–5th` bass wave; its cross-rhythm divides the same beat simultaneously (`3:2`) rather than phasing equal-pulse cycles of length 6 and 8; its harmony, timbre (piano), and melody agree on **0 opening notes in rhythm** with *Mooring*.

- **Candidate C (1993 minimalist film-score piano theme in A minor and `6/8` / `12/8`):**
  This is one of the best-known A-minor minimalist film cues in a six-pulse metre, and it opens on `Am` moving to `F` (matching *Mooring*'s first two chords) with cross-rhythmic phrasing.
  Comparing note by note: it is for solo piano (not pizzicato cello and solo viola); its left-hand broken chord leaps up a fifth first (`A–E–A–C–A–E`, `1–5–1–b3–1–5`, agreeing on only **1 opening note** before parting on note 2); its unmistakable right-hand melody steps down `C–B–A–E` / `A–B–C–B–A–E` (**0 consecutive notes** matching *Mooring*'s viola in scale degree and rhythm); and its harmony diverges after `F` without a Dorian `D6/9`.

- **Candidate D (1978 minimalist chamber piece in `6/4` for solo viola, violin, or cello and piano):**
  This is the single most famous minimalist work pairing a **solo viola** with a steady **six-pulse broken-triad accompaniment**.
  Beyond that chamber pairing and gentle six-pulse triad feel, the two works are entirely different: Candidate D stays in static F major throughout (no four-chord loop), its piano plays slow rising three-note triads (`1–3–5`, never walking back down `5–3–1–5`), and its solo viola holds very slow whole-note and half-note stepwise scales pivoting around `A4` (**0 melodic or rhythmic overlap**).

- **Candidate G (1983 minimalist string quartet in minor keys originally written for theatre):**
  Shares minor-key string texture and repeating compound (`6/8`) arpeggio cells across viola and cello.
  It is scored for full bowed quartet with rapid continuous figuration and wholly different harmonies and arpeggio shapes (**0 matching melodic phrases**).

- **Candidate H (1988 minimalist solo piano suite, second movement, widely known from a 2002 film):**
  Cycles steady eighth-note broken chords in A minor / E minor with modal `F/F#` shifts and upper rhythmic displacement.
  Solo piano timbre, continuous running eighths with upper stepwise motion (`G–F#–E`), different chord sequence, and **0 matching opening melody** against *Mooring*'s viola or cello.

- **Candidate I (2002 minimalist film score for piano and strings, opening and morning cues):**
  Uses G-minor `2-against-3` piano arpeggios and sliding chromatic chord blocks with viola and cello accompaniment.
  Different key, chromatic chord progressions (`Gm–F#+–Bb/F–A/E`), piano-led texture, and **0 matching melody or bass figure**.

- **Candidate J (1982 minimalist film score cue in A minor for strings, keyboards, brass, and choir):**
  Uses a driving A-minor eighth/triplet ostinato over a pedal `A` (`Am–F/A–F#dim/A`).
  Different harmony, orchestration, tempo, and ostinato pattern (**0 melodic overlap**).

- **Candidate K (1987 minimalist violin concerto in three movements):**
  Features orchestral `3-against-2` broken-triad string arpeggios in its first movement and a slow passacaglia in its second.
  Orchestral bowed texture, different keys, harmonies, and melodic material (**0 matching figures**).

- **Candidate L (1967 phase-shifting minimalist works for violins and for pianos) and Candidate M (1976 pulsing ensemble classic and 2003 multi-cello work):**
  These works established the minimalist principle of repeating equal-pulse patterns cycling out of phase (such as a 12-pulse melodic cell phasing against itself, or pulsing chords and rapid multi-cello ostinatos).
  *Mooring, his half* inherits that broad polymetric concept (`6 against 8`), but shares **0 melodies, rhythms, harmonies, or specific repeating cells** with any of them.

- **Candidate N (1977 minimalist chamber work for solo string instrument and accompaniment in A minor/Phrygian):**
  Uses solo violin/viola in A minor, but with a distinctive augmented-second Phrygian scale (`A–Bb–C#–D–E–F–G#`) and chordal variation structure (**0 melodic or rhythmic match**).

- **Candidate O (1983 European minimalist arpeggio piece famous in concert halls, film, and television ads):**
  Built on fast cascading sixteenth-note triad arpeggios in F minor (`Fm–Db–Eb`) in `4/4` time around 140 BPM.
  Different key, metre, tempo, timbre, and melody (**0 matching phrases**).

- **Candidate P (2002–2012 post-minimalist string works: a slow minor string quintet, a recomposed E-major baroque spring ostinato, and an A-minor solo-violin lament):**
  All three are landmarks of modern string minimalism, yet none shares *Mooring*'s 6-against-8 plucked-cello-and-viola pairing, its `2-1-1-2-1-r1` viola motif, or its chord loop (**0 matching melodic phrases**).

- **Candidate Q (2004 A-minor solo piano piece and 2013 F#-minor piano-and-strings ostinato track):**
  Both use minimalist broken chords in `4/4` (`Am–F–C–G` and `F#m–D–A–E` / `A–C#m–D–F#m`) with lyrical stepwise melodies; neither uses a 6-against-8 cycle, plucked cello walking six, or *Mooring*'s jumping viola figure (**0 melodic match**).

- **Candidate R (1985 minimalist ground-bass film cue in Ab major, `4/4`):**
  Uses repeating ground-bass chords (`Ab–Db–C–Fm–Eb–Bb`) with staccato brass and strings; wholly different key, metre, and melody (**0 match**).

- **Candidate S (1987 British chamber-minimalist piece in `15/8` for strings and plucked instruments):**
  Combines bowed melody strings with a steady plucked ostinato in a cycling odd metre, famous from film and advertising, yet sits in a bright major key with completely different metre, harmony, and pitches (**0 match**).

- **Candidate T (1973 British progressive-minimalist album opening in A minor, `15/8`):**
  Famous A-minor pulsing figure, but built on a fixed upper `E` pedal (`E–A–E–B–E–G–A–E–C–E–D–E–B–C`) in `7/8 + 8/8` (**0 match**).

---

### Concert Music

- **Candidate U (1812 classical symphony slow movement in A minor, `2/4`, opening with violas and cellos):**
  This is the strongest concert-music rhythmic and colour echo.
  It sits in A minor, puts violas and cellos in the foreground, and repeats a `long, short-short, long, long` (`2, 1, 1, 2, 2`) march cell very close in cadence to *Mooring*'s `2, 1, 1, 2, 1, r1` viola rhythm.
  Melodically, however, it stays on a repeated single pitch (`E4–E4–E4–E4–E4 | E4–E4–E4–F4–E4`, **0 consecutive matching pitches** against `C4–A3–C4–E4–C4`), has no 6-pulse plucked cello bass, and uses standard `Am–E7` functional harmony.

- **Candidate V (1824 Romantic string quartet slow movement in G minor, `2/2`):**
  Uses the same `2, 1, 1, 2, 2` rhythm on low strings in minor, again on repeated block chords with **0 melodic overlap**.

- **Candidate W (c. 1720 solo cello preludes in G major and D minor):**
  Classic concert models for continuous single-line cello broken chords.
  Neither uses `root–3rd–5th–3rd–root–5th` in sixes or matches *Mooring*'s harmony or viola counterpoint (**0 match**).

- **Candidate X (19th-century Italian opera and German song accompaniments found in RISM Online: `RISM 1001149043/incipits/1.1.2`, `RISM 452028207/incipits/1.1.1`, `RISM 550281412/incipits/1.2.1`):**
  These three historical scores directly demonstrate that repeating a 6-note minor-triad wave (`1–b3–5–b3–1–low5`) twice in a row (12 notes) is centuries-old common-property accompaniment figuration.
  All three are brisk `3/8` or `4/4` sextuplet/triplet vocal accompaniments in D minor or G minor with wholly unrelated melodies and harmonies.

- **Candidate F (`RISM 1001136987/incipits/1.1.1`, 19th-century German solo piano piece in E minor, `3/8` Allegro agitato):**
  The sole RISM match for the first 8 intervals of the **`remade` viola** line (`E4–C4–A3–C4–E4–F4–C4–A3`).
  The match occurs mid-phrase inside rapid continuous sixteenth-note piano arpeggios (`{6'EGB}/{''C'GEGBG}`), has completely different rhythm, metre, tempo, harmony, and timbre, diverges immediately on note 9, and is public domain.

- **Candidate Y (1824 and 1874 symphonic openings featuring French horn falling fifths):**
  Classic orchestral precedents for bare falling fifths (`5 -> 1`) on French horn.
  They confirm that *Mooring*'s sparse single-pulse horn pairs (`E4–A3`, `C4–F3`, `A3–D3`, `D4–G3`) are elementary horn-call grammar, not a borrowed melody (**0 melodic phrase overlap**).

---

### Film and Television Music

- **Candidate Z (2011 fantasy television main title in C minor, `3/4` / six-pulse cello ostinato):**
  Shares a minor six-pulse string ostinato and prominent low-string colour.
  Its repeating cello riff (`G–C–Eb–F–G–C–Eb–F–D`) and backing figuration differ in pitch pattern, rhythm, and harmony (`Cm–Gm/Bb–Ab–Eb`), agreeing on **0 opening viola notes** and **0 cello cycle matches**.

- **Candidate AA (2000 psychological-drama film theme for string quartet in G minor, `4/4`):**
  Famous minimalist-style string cue, but built on a stepwise `G–G–G–F#–G` ostinato in `4/4` (**0 overlap**).

- **Candidate AB (2001 French film piano piece in E minor, `4/4`):**
  Uses a `1–5–b3–5` broken-chord piano accompaniment (`E–B–G–B`) in `4/4` under a lyrical melody; different pattern, metre, timbre, and harmony (**0 overlap**).

- **Candidate AC (2014 science-fiction film theme in A minor, `3/4` / six-pulse ostinato):**
  Uses a steady six-pulse A-minor repeating pattern (`A–E–A–E–A–E | B–E–B–E–B–E`), already compared in the earlier report.
  Only the opening root `A` agrees with *Mooring*'s cello before Candidate AC jumps to `E` while *Mooring* walks up `A2–C3–E3–C3–A2–E2` (**0 melodic overlap** with the viola).

---

### Pop and Rock Songs

- **Candidate AD (2007 British alternative-rock track in E minor built on `3/8` arpeggios against `4/4` drums):**
  One of the best-known pop/rock examples of polymetric broken-chord phasing (3-pulse guitar cells cycling across 8-pulse bars).
  Different key, chord sequence (`Em7–F#m7–A–Gmaj7`), electric-guitar/drum timbre, and melody (**0 matching phrases**).

- **Candidate AE (1964 British rock ballad in A minor, `6/8`, with guitar arpeggios):**
  Shares A minor, `6/8` broken chords, and an `Am / F / Dorian D` chord palette (`Am–C–D–F–Am–E`).
  Its guitar arpeggio rises across an octave (`A–C–E–A–E–C`, agreeing on the first **3 notes** `A–C–E` of a minor triad before climbing to high `A` instead of stepping back to `C–A–E2`), and its vocal melody agrees on **0 notes** with *Mooring*'s viola.

- **Candidate AF (1992 American rock ballad in D major `6/8` and 1991 American metal ballad in E minor `6/8`):**
  Famous `6/8` broken-chord rock introductions (`1–5–1–3–1–5` and `1–b3–5–1–5–b3` respectively); neither matches `1–b3–5–b3–1–low5` past the triad notes or matches *Mooring*'s viola (**0 melodic match**).

---

### Folk Tunes and Hymns

- **Candidate E (traditional French `2/4` bourrée in C major, found via `abcnotation.com` search `"c2Ac e2c"`):**
  In bar 11 (part B), this dance plays `c2Ac e2c2` — matching all **5 pitches** (`C–A–C–E–C`) and nearly exact rhythm (`2–1–1–2–2` vs `2–1–1–2–1–r1`) of *Mooring*'s viola Statement 1.
  However, it appears mid-sequence inside a brisk major-key falling pattern (`e2ce g2e2 | d2Bd f2d2 | c2Ac e2c2 | BABc BAG2`), parts completely on note 6, has no minor/Dorian harmony or 6-against-8 cello bass, and is traditional public-domain repertoire.

- **Candidate AG (1970 animated-film children's song returned by web solfege search):**
  Matched only because the query contained triadic solfege syllables (`do–mi–so`); its cheerful major-key teaching melody has **0 resemblance** to *Mooring*.

- **Candidate AH (19th-century English and German folk manuscripts found via `abcnotation.com` searches `"AcecAE"` and `"ecAceA"`):**
  Two single-bar 6-note broken-triad matches in fast `3/8` or major dances; both immediately diverge on note 7 and are public-domain traditional manuscripts.

- **Hymns:** Across all 20,473 historical English-language tunes in the Hymn Tune Index, zero tunes match the 10-note scale-degree opening of either the plain or remade viola line, or the 15-note Parsons contour of the plain viola line.

---

### Game Music

- **Candidate AI (2013 narrative survival game main theme in E minor, `4/4`, featuring plucked folk instrument):**
  Uses a sparse plucked minor ostinato (`G–E–A–F#` / E-minor cells) in rubato `4/4`.
  Different metre, pitch pattern, chord loop, and timbre (**0 melodic match**).

- **Candidate AJ (2017 indie action-adventure game minor-key string cues and 2012 desert-adventure game solo cello/viola theme):**
  Both use intimate solo cello and viola colours in minor keys, sometimes with light pizzicato pulse.
  Neither uses *Mooring*'s 6-against-8 polymetre, walking-six bass figure, or `b3–1–b3–5–b3` viola motif (**0 melodic match**).

- **Candidate AK (1987 role-playing game title prelude built on continuous rising-and-falling arpeggios):**
  Iconic game arpeggio piece, but uses rapid 16-note add-9 waves (`1–2–3–5`) in `4/4` on harp/synth (**0 overlap**).

---

### Advertising

Minimalist broken-chord ostinatos are widely heard in television commercials, most famously through licensing or imitation of Candidates B, O, Q, and S.
None of those tracks matches *Mooring*'s pitches, viola rhythm, or 6-against-8 cello/viola dialogue.
No commercial jingle or sonic logo matches the viola figure, the horn fifths, or the bare two-pulse ending.

---

### Note on the Horn's Falling Pairs and the Last Two Pulses

- **Horn pairs (`together_wrist` / `together_empty`):** Single-pulse falling perfect fifths (`E4–A3`, `E4–A3`, `C4–F3`, `A3–D3`, `D4–G3`) separated by four-pulse silences are basic tonal grammar and horn idiom (Candidate Y). The 7-, 9-, and 12-note sequences returned **0 hits** in every database searched.
- **Last two pulses (35–36):** Ending on a bare two-octave `G2+G4` cut off before pulse 36 (`alone`/`together_empty`), or resolving pulse 36 to an open `D3+D4` octave (`together_wrist`), or holding `B4` over `D3` into silence (`remade`), is an unadorned open-interval ending. None quotes any recognizable cadence, chime, fanfare, or jingle.

---

## 3. Database and Web Searches

Every query sent, its exact text or URL, where it went, and its one-line result is logged in chronological order in `queries.md`.

### Web Searches

Targeted web searches were run for:
- Plain and remade viola note names and scientific pitch strings (`"C A C E C" "C A C F C"`, `"C4 A3 C4 E4 C4"`, `"E C A C E" "F C A C F"`).
- Plain and remade cello note names and scientific pitch strings (`"A C E C A E"`, `"A2 C3 E3 C3 A2 E2"`, `"E3 C3 A2 C3 E3 A2"`).
- Solfege and scale-degree strings for both lines (`"do la do mi do"`, `"me do me so me"`, `"mi do la do mi"`, `"la do mi do la mi"`, `"do me so me do so"`, `"b3 1 b3 5 b3"`, `"1 6 1 3 1" "1 6 1 4 1"`, `"1 b3 5 b3 1 5"`, `"6 1 3 1 6 3"`).
- Parsons codes (`"DUUDRDUUDUDUUD"`, `"*DUUDRDUUD"`, `"DDUUUDDUUU"`, `"UUDDDUUUDDD"`, `"*UUDDDUUUDDD"`, `"*DDUUDUDDUUD"`).
- Horn falling fifths (`"E4 A3" "C4 F3" "A3 D3"`) and minimalist solo-viola / pizzicato-cello `6 against 8` repertoire, plus factual verification of specific minimalist and repertoire candidates.

No web search turned up an existing piece matching *Mooring, his half*.
Solfege searches returned only Candidate AG (a major-key children's arpeggio song); `"A2 C3 E3 C3 A2 E2"` returned only generic music-theory and live-coding broken-chord documentation; `"DDUUUDDUUU"` returned only a generic guitar strumming pattern.

### Open Incipit and Melody Databases Searched via `curl`

Six open endpoints answered automated requests cleanly:

1. **RISM Online (`https://rism.online/search`, JSON-LD Plaine and Easie incipit search, over 1.5 million historical incipits):**
   - **Viola (`alone`) full 20 notes (intervals):** `0` hits; **(contour):** `3` hits (`RISM 1001009981/incipits/1.13.1`, `RISM 1001009869/incipits/1.49.1`, `RISM 212008823/incipits/1.15.1` — brisk 18th-century C-major operatic allegro/maestoso runs sharing only up/down/repeat contour).
   - **Viola (`alone`) Statements 1–2 (10 notes, intervals and exact pitches):** `0` hits each; **(contour):** `75` hits; **Statements 2–3 (10 notes, intervals):** `0` hits; **Statements 3–4 (10 notes, intervals):** `0` hits.
   - **Viola (`alone`) cutoff check:** First 9 notes (intervals): `0` hits; first 8 notes (`C4–A3–C4–E4–C4–C4–A3–C4`, intervals): `0` hits; first 7 notes (intervals): `4` hits (e.g., `RISM 850029050/incipits/1.1.1`, `RISM 300512813/incipits/1.3.2`, unrelated 18th-century vocal/choral incipits diverging immediately on note 8); Statement 1 alone (5 notes, intervals): `797` hits (**exact pitches:** `34` hits, e.g. `RISM 850682939/incipits/1.1.1`, `RISM 1001402736/incipits/1.1.1`, all generic broken-triad cells diverging on note 6).
   - **Viola (`remade`) full 20 notes and Statements 1–2 (10 notes, intervals):** `0` hits each; **(10 notes, contour):** `66` hits; **first 8 notes (intervals):** `1` hit — **Candidate F** (`RISM 1001136987/incipits/1.1.1`, a rapid `3/8` E-minor piano piece diverging on note 9); **Statement 1 (5 notes, intervals):** `997` hits.
   - **Cello (`alone`) Cycles 1–3 (18 notes, crossing `Am9` into `Fmaj7`, intervals):** `0` hits; **Cycles 1–2 (12 notes, `Am9` repeated, intervals):** `8` hits (**Candidate X**: `RISM 1001149043/incipits/1.1.2`, `RISM 452028207/incipits/1.1.1`, `RISM 550281412/incipits/1.2.1`, confirming `1–b3–5–b3–1–low5` is standard common-property accompaniment); **Cycle 1 (6 notes, intervals):** `244` hits (**exact pitches:** `0` hits); **Cycle 3 major triad (`F2–A2–C3–A2–F2–C3`, intervals):** `758` hits.
   - **Cello (`remade`) Cycles 1–2 (12 notes) and Cycles 1–3 (18 notes, intervals):** `0` hits each; **Cycle 1 (6 notes, intervals):** `28` hits (e.g. `RISM 301009666/incipits/1.14.1`, an 18th-century French opera chorus).
   - **Horn full 12 notes, first 9 notes, and first 7 notes (intervals):** `0` hits each; **first 5 notes (`E4–E4–A3–E4–A3`, intervals):** `378` hits (generic `5–5–1–5–1` bass/cadential motion).

2. **The Hymn Tune Index (`https://hymntune.library.illinois.edu/api/tunes/`, 20,473 historical English-language hymn tunes indexed by scale-degree incipit and Parsons code):**
   - **Scale-degree incipits (`choice=8`, substring search):** Viola `alone` 10-note (`3135331363` A minor, `1613116141` C major), Viola `remade` 10-note (`5313563136`, `3161341614`), Viola `alone` 5-note C-major (`16131`), Cello `alone` C-major (`613163`), and Horn 12-note (`551513614474`) all returned `0` hits.
   - **Short single-cell scale degrees (`choice=8`):** Viola `alone` 5-note (`31353`, 21 hits, major-key triads such as `HTI 10987`), Cello `alone` 6-note (`135315`, 6 hits, major-key openings such as `HTI 2353`, `HTI 8420`, all diverging on note 7), and Cello `remade` 6-note (`531351`, 19 hits, e.g. `HTI 17269`).
   - **Parsons code (`choice=10`):** Viola `alone` 15-note (`*DUUDR DUUDU DUUD`): `0` hits; 10-note (`*DUUDR DUUD`): `1` hit (`HTI 5672`, a stepwise minor tune with different intervals). Viola `remade` 11-note (`*DDUUU DDUUU`): `5` hits (unrelated stepwise minor tunes such as `HTI 14947`, `HTI 4653`). Cello `alone` 11-note (`*UUDDD UUUDD`): `41` hits (stepwise major tunes such as `HTI 16758`). Cello `remade` 12-note (`*DDUUD UDDUU D`): `3` hits (unrelated major tunes `HTI 13`, `HTI 7369`).

3. **Cantus Index (`https://cantusindex.org/searchmelody` and `/searchmelody-con`, Volpiano chant melody search, transposed anywhere in chant):**
   - Viola `alone` 10 notes (`1-c-a-c-e-c-c-a-c-f-c`), Viola `remade` 10 notes (`1-e-c-a-c-e-f-c-a-c-f`), Cello `alone` 12 notes (`1-a-c-e-c-a-7-a-c-e-c-a-7`), Cello `remade` 6 notes (`1-e-c-a-c-e-a`), and Horn 12 notes (`1-e-e-a-e-a-c-8-a-6-d-9-d`) all returned `0` melodies (and `0` network concordances for the 10-note viola).
   - Short 5- and 6-note single cells matched small numbers of unrelated diatonic chant formulas: Viola `alone` 5 notes (`1-c-a-c-e-c`: 10 melodies, 354 network concordances), Viola `remade` 5 notes (`1-e-c-a-c-e`: 4 melodies), Cello `alone` Cycle 1 (`1-a-c-e-c-a-7`: 6 melodies), and Cello Cycle 3 major triad (`1-8-a-c-a-8-c`: 146 melodies).

4. **Dutch Song Database (`https://www.liederenbank.nl/searchmusic/piano.php`, ranked melodic similarity in LilyPond notation):**
   - Queried with exact rhythms for Viola `alone` Statements 1–2, Viola `remade` Statements 1–2, Cello `alone` Cycles 1–2, and Cello `remade` Cycles 1–2 (transposed into the engine's `c'–c'''` pitch range).
   - This engine always returns a ranked nearest-neighbour list; top-ranked entries (`NLB146168`, `NLB72639`, `NLB195852`, `NLB182964`, `NLB177287`, `NLB152375` — Dutch folk and 18th/19th-century manuscript songs) are musically unrelated distant neighbours.

5. **`abcnotation.com` (`https://abcnotation.com/searchTunes`, ~830,000 folk and traditional ABC files, literal string search):**
   - Multi-statement and exact spaced strings returned `0` exact hits: `"C2 A C E2 C"`, `"c2 A c e2 c"`, `"cAceccAcfc"`, `"c2 A c f2 c"`, `"G2 E G B2 G"`, `"e c A2 c e2"`, `"ecAcefcAcf"`, `"ecA2 ce2"`, `"A c e c A E"`, `"F A c A F c"`, `"c2Ac e2c" "c2Ac f2c"`, and `"eA eA cF"`.
   - Short single-bar beamed strings matched generic triad dance fragments: `"c2Ac e2c"` (`29` hits, including **Candidate E**), `"c2Ac f2c"` (`33` hits, unrelated quadrilles/reels), `"F2 D F A2 F"` (`1` hit, an unrelated Irish `4/4` march), `"B2GB d2B"` (`46` hits), `"F2DF A2F"` (`66` hits), `"AcecAE"` (`1` hit, **Candidate AH**), `"FAcAFc"` (`5` hits, unrelated waltzes), and `"ecAceA"` (`1` hit, **Candidate AH**).

6. **The Session (`https://thesession.org/tunes/search`, JSON API):**
   - Confirmed that its public API searches tune titles and metadata only, not melody notes (returning `316` title-letter matches for `C A C E C`).

### Sites That Could Not Be Searched

Every site returning a JavaScript, cookie, or security challenge was stopped immediately without attempting to bypass it.

- **Blocked by automated challenges:**
  - `Musipedia` (`https://www.musipedia.org/`): HTTP 403 Cloudflare challenge.
  - `Hymnary.org` melody search (`https://hymnary.org/melody/search`): HTTP 403 Bunny Shield challenge (`Establishing a secure connection ...`).
  - `Folk Tune Finder` (`https://www.folktunefinder.com/`): HTTP 403 Cloudflare challenge.
  - `Traditional Tune Archive` (`https://tunearch.org/`): HTTP 403 Cloudflare challenge.
- **Requires browser session, CSRF token, or interactive client-side app (no open stateless GET melody endpoint):**
  - `ABC Tune Search` (`https://www.abctunesearch.com/`): CSRF-token-gated form.
  - `Hooktheory` (`https://www.hooktheory.com/trends`): client-side React/Next.js web app without an open GET melody endpoint.
  - `Tunepal` (`https://tunepal.org/`): client-side AngularJS web app without an open stateless melody GET endpoint.
- **Offline, unreachable, or returning server errors:**
  - `Themefinder` (`https://www.themefinder.org/`): connection timed out after 10 seconds.
  - `MIT ABC Tune Finder` (`http://trillian.mit.edu/~jc/cgi/abc/tunefind`): HTTP 500 Internal Server Error.
  - `Peachnote` (`https://www.peachnote.com/rest/api/v0/ngramCounts`): HTTP 500 Server Error.
  - `FolkWiki` (`https://www.folkwiki.se/`): connection refused.

---

## 4. Verdicts on the Nearest Six Candidates

1. **Candidate A (1985 minimalist string quartet closing movement adapted from a biographical film score)**
   - **Verdict:** a family likeness only.
   - **Why:** This is the nearest concert-and-film string-minimalist cousin in general atmosphere, using cycling minor-key broken triads on strings in an A-minor/F-major modal palette. However, it is scored for a brisk bowed string quartet rather than a thumb-plucked cello under a solo viola, moves in rapid continuous triplet/eighth motor rhythms rather than a staggered 6-against-8 dialogue with rests, omits the Dorian `D6/9` progression, and shares 0 matching melodic phrase.

2. **Candidate B (1982 minimalist solo keyboard opening piece from a landmark chamber album)**
   - **Verdict:** a family likeness only.
   - **Why:** It is the canonical minimalist archetype for cycling broken triads paired with a cross-rhythm. Even so, it is in F minor for solo piano, uses simultaneous `3:2` triplets against duplets within the same beat rather than equal-pulse `6-against-8` phasing, alternates two-pitch triad fragments (`F–Ab–F / Ab–F–Ab`) over a `F–C` rock rather than walking `root–3rd–5th–3rd–root–5th`, and shares 0 melodic phrase with the viola.

3. **Candidate C (1993 minimalist film-score piano theme in A minor and six-pulse compound metre)**
   - **Verdict:** a family likeness only.
   - **Why:** It shares A minor, a steady six-pulse broken-chord bass engine, cross-rhythmic phrasing, and the opening `Am -> F` harmonic step. However, it is for solo piano, its left-hand arpeggio jumps up a fifth first (`A–E–A–C–A–E`, parting on note 2 from *Mooring*'s `A–C–E–C–A–E`), its famous stepwise right-hand melody (`C–B–A–E` / `A–B–C–B–A–E`) agrees on 0 notes with the viola, and its chord loop diverges right after `F`.

4. **Candidate D (1978 minimalist chamber work in `6/4` for solo viola, violin, or cello and piano)**
   - **Verdict:** a family likeness only.
   - **Why:** It is the best-known minimalist work pairing a solo viola with a steady six-pulse broken-triad accompaniment. Beyond that chamber instrumentation and six-pulse triad idea, it sits in static F major, plays rising 3-note piano triads (`1–3–5`) rather than an up-and-down walking six, and puts the viola on slow sustained stepwise scales around `A4` with 0 melodic or rhythmic overlap.

5. **Candidate E (traditional French `2/4` bourrée in C major, found via `abcnotation.com` search `"c2Ac e2c"`)**
   - **Verdict:** unlike.
   - **Why:** It is the closest folk-index hit on pitch and rhythm combined, matching all 5 pitches (`C–A–C–E–C`) and nearly exact rhythm (`2–1–1–2–2`) of the viola's first statement in bar 11. That match sits mid-sequence inside a brisk C-major folk dance (`e2ce g2e2 | d2Bd f2d2 | c2Ac e2c2 | BABc BAG2`), parts completely on note 6, shares none of *Mooring*'s minor/Dorian harmony, texture, or polymetre, and is traditional public-domain music.

6. **Candidate F (`RISM 1001136987/incipits/1.1.1`, 19th-century German solo piano piece in E minor, `3/8` Allegro agitato)**
   - **Verdict:** unlike.
   - **Why:** It is the sole match across more than 1.5 million RISM incipits for the first 8 intervals of the `remade` viola line (`E4–C4–A3–C4–E4–F4–C4–A3`). The match occurs mid-phrase in rapid continuous sixteenth-note piano arpeggios, diverges immediately on note 9, shares none of the rhythm, tempo, harmony, or string colour, and is in the public domain.

---

## 5. What This Check Cannot Show

No search done here can cover several large bodies of music:

- **Modern copyrighted commercial catalogues (roughly 1920s to the present):** RISM Online covers mostly pre-1900 scores, the Hymn Tune Index covers historical English-language hymnody, Cantus Index covers medieval chant, the Dutch Song Database covers mainly Dutch historical and folk repertoire, and `abcnotation.com` covers traditional folk tunes. Contemporary minimalist and post-minimalist chamber works, film and television scores, pop and rock tracks, video game soundtracks, production-library cues, and advertising jingles are not indexed in any open symbolic melody engine.
- **Databases blocked by challenges or offline:** Crowdsourced classical and pop themes behind `Musipedia`, modern hymnody behind `Hymnary.org`'s melody search, contour folk search behind `Folk Tune Finder` and `Traditional Tune Archive`, classical theme indexes at `Themefinder` and `Peachnote`, and interactive apps (`ABC Tune Search`, `Hooktheory`, `Tunepal`) could not be searched automatically.
- **Mid-piece themes, B-sections, and inner accompaniment layers:** Incipit catalogues index openings (mostly melody lines), so a matching repeating bass or viola figure appearing midway through an orchestral or chamber movement would not surface there.
- **Literal spelling limits in `abcnotation.com`:** That search matches literal ABC note letters and lengths rather than key- or metre-independent intervals, so transpositions or note-length defaults not explicitly queried would be missed.
- **Audio-only, indie, improvised, and non-Western releases:** Recordings never transcribed into symbolic notation or searchable web text cannot be checked here.

After this check, anyone can be **very confident** that *Mooring, his half* (in both its plain and remade forms, with or without the French horn) does not reproduce any famous minimalist work, concert piece, film or television cue, pop or rock song, game soundtrack, hymn, chant, or folk tune.
The 6-pulse plucked cello line is a common-property broken triad, the 8-pulse viola line parts from every historical incipit by note 8 (plain) or note 9 (remade) across more than 1.5 million RISM incipits and 20,473 hymn tunes, the horn pairs are elementary falling fifths, and the two-pulse endings quote nothing.
Overall confidence is **high (about 80 to 85 percent)**, with the unavoidable caveat that no open check can achieve 100 percent certainty against an obscure modern recording, indie release, or stock library track without commercial audio-fingerprinting or specialist clearance.

---

## Actionable Summary

**No — nothing in this music needs to be changed before the game is shown to anyone.**
A listener who knows modern chamber or film music will hear a clear minimalist style — a steady pulse, a walking plucked-cello pattern, and a repeating solo viola figure cycling six against eight — in the broad family of well-known minimalist string and piano scores from the 1970s to the 1990s, but no listener could reasonably say "that is X" and no rights holder has a reasonable basis to object.
The cello's six-note walking pattern is an everyday broken chord used for centuries, neither the plain nor the remade viola tune matches any published melody past a generic five-note opening triad, the sparse horn pairs are simple falling fifths, and both endings (stopping empty or landing on a bare open octave) are completely generic.
I am **about 80 to 85 percent sure overall** — very sure as to well-known minimalist, concert, film, television, pop, rock, game, hymn, and folk music, while noting that no open online check can cover obscure modern recordings, stock library tracks, or melody databases that block automated searching.
