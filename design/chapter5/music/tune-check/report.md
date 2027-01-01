# Musical Originality Check: Ebb (Version V)

## 1. Exact Reading of the Score and Listening Check

### Tempo, Metre, Key, Scope, and Forms

This section runs on the score's base clock of 150 pulses a minute (0.4 seconds per pulse).
One full round lasts 45 pulses (18.0 seconds at full speed, 24.0 seconds at three-quarters learning speed).
The chords follow the piece's shared four-chord loop, nine pulses each, ending back on the opening chord: `Am9` (pulses 1–9), `Fmaj7` (pulses 10–18), `D6/9` (pulses 19–27), `G6/9` (pulses 28–36), and `Am9` again (pulses 37–45).
The four-chord loop is common property and was checked in the earlier report, as were the four earlier sections; neither is re-checked here.

Two unequal cycles run against each other on the same 0.4-second pulse grid.
The vocal breath sets a metre of nine pulses: five pulses out (sung) and four pulses in (rest), repeated five times across 45 pulses, with the voice silent in the fifth nine.
Under the voice, a felt-muffled low marimba plays one note on every pulse, grouped in fives.
Because 5 and 9 are coprime (`LCM(5, 9) = 45`), beat 1 of the marimba's five-pulse figure walks one pulse later inside each successive nine: pulses 1 and 6 in Nine 1 (offsets 1, 6), pulses 11 and 16 in Nine 2 (offsets 2, 7), pulses 21 and 26 in Nine 3 (offsets 3, 8), pulses 31 and 36 in Nine 4 (offsets 4, 9), and pulse 41 in Nine 5 (offset 5).
After pulse 45, beat 1 lands cleanly back on pulse 1.
During every four-pulse breath in (pulses 6–9, 15–18, 24–27, 33–36, 42–45), a wooden alto flute answers with three rising notes in a `1, 1, 2` (short, short, long) rhythm, leaving Nine 5 open on `E4`.

The judged key is **A minor with a Dorian raised sixth (`F#`) on the third chord (`D6/9`)**.
Nines 1, 2, and 5 (`Am9` and `Fmaj7`) sit in A natural minor (Aeolian).
Nines 3 and 4 (`D6/9` and `G6/9`) shift into A Dorian by raising `F` to `F#`.
All scale degrees below take `A = 1`: `1 = A`, `2 = B`, `b3 = C`, `4 = D`, `5 = E`, `b6 = F`, `nat6 = F#`, `b7 = G`.
Relative-major scale degrees (`C = 1`) are also listed for key-independent checking.
Parsons code uses `*` for the first note, `U` for up, `D` for down, and `R` for repeat.
All pulse numbers are 1-indexed (`1..45`), matching `ebb-V.json`.

The file `ebb-V.json` defines five forms:

- **`certain`:** Plain stage form (45 pulses). Solo closed-lips hum (`C4, A3, A3, G3`, 5 pulses each, silent in Nine 5), continuous 5-pulse low marimba (switching to bare `A–E` fifths in Nine 5), and rising 3-note wooden alto flute on every breath in.
- **`loop`:** Learning rounds (45 pulses, with `single_nine_pulses: 9` for single-nine looping). Every note event is identical to `certain`; pulse 45 (`E3` on marimba) steps cleanly back into pulse 1 (`A2`).
- **`hum`:** Wrong-way-round corridor hum (`pulses: 18`, `stop_after_pulse: 12`). Voice alone: `C4` for 4 pulses (1–4), 5 pulses of breath/rest (5–9), then `A3` for 3 pulses (10–12), cut off before its fourth pulse.
- **`held`:** Lying-down loop (`pulses: 9`). Voice alone holding one low `G3` for 5 pulses out (1–5) and 4 pulses rest (6–9).
- **`remade`:** Stage variation (45 pulses, 21.6 seconds via `tempo_map`: Nines 1, 3, 4 at full speed `1.0`, Nines 2 and 5 at `2/3` speed, 0.6 s per pulse). First voice (`voice1`) sings two notes per breath (`2 + 3` pulses); second voice (`voice2`) enters one pulse later holding one tone (`4` pulses); marimba inverts its 5-pulse shape; alto flute shifts into a higher triadic register and dips down in Nine 5 (`C4–A3–E4`).

---

### The Voice Line — Plain Form (`certain` and `loop`; 4 Notes)

- **MIDI numbers:** `60, 57, 57, 55`
- **Note names:** `C4, A3, A3, G3`
- **Scale degrees (A minor / Dorian):** `b3, 1, 1, b7`
- **Scale degrees (relative C major):** `1, 6, 6, 5`
- **Solfege (la-based minor):** `do, la, la, so`
- **Solfege (do-based minor):** `me, do, do, te`
- **Intervals (3 intervals in semitones):** `-3, 0, -2`
- **Parsons code (4 notes):** `*DRD`
- **Range:** `G3` (MIDI 55) to `C4` (MIDI 60), a span of 5 semitones (perfect fourth).
- **Pulse rhythm (`r` = rest):** `5, r4 | 5, r4 | 5, r4 | 5, r4 | r9`.

| Nine | Chord | Start pulse | Length | Rest after | Note | MIDI | Scale degree (A min) | Interval from prior |
|---|---|---:|---:|---:|---|---:|---|---:|
| 1 | `Am9` | 1 | 5 | 4 | `C4` | 60 | `b3` | — |
| 2 | `Fmaj7` | 10 | 5 | 4 | `A3` | 57 | `1` | `-3` |
| 3 | `D6/9` | 19 | 5 | 4 | `A3` | 57 | `1` | `0` |
| 4 | `G6/9` | 28 | 5 | 4 | `G3` | 55 | `b7` | `-2` |
| 5 | `Am9` | 37 | — | 9 | *(silent)* | — | — | — |

In `hum`, only the first two notes appear (`C4` at pulse 1 for 4 pulses, `r5`, `A3` at pulse 10 for 3 pulses; interval `-3`, Parsons `*D`).
In `held`, only one note appears (`G3` at pulse 1 for 5 pulses, `r4`; Parsons `*`).

---

### The Remade Voices (`remade`)

#### First Voice (`voice1`; 8 Notes)

- **MIDI numbers:** `64, 60 | 60, 57 | 62, 54 | 59, 62`
- **Note names:** `E4, C4 | C4, A3 | D4, F#3 | B3, D4`
- **Scale degrees (A minor / Dorian):** `5, b3 | b3, 1 | 4, nat6 | 2, 4`
- **Scale degrees (relative C major):** `3, 1 | 1, 6 | 2, #4 | 7, 2`
- **Solfege (la-based minor):** `mi, do | do, la | re, fi | ti, re`
- **Solfege (do-based minor):** `so, me | me, do | fa, la | re, fa`
- **Intervals (7 intervals in semitones):** `-4, 0, -3, +5, -8, +5, +3`
- **Parsons code (8 notes):** `*DRDUDUU`
- **Range:** `F#3` (MIDI 54) to `E4` (MIDI 64), a span of 10 semitones (minor seventh).
- **Pulse rhythm (`r` = rest):** `2, 3, r4 | 2, 3, r4 (2/3 speed) | 2, 3, r4 | 2, 3, r4 | r9 (2/3 speed)`.

#### Second Voice (`voice2`; 4 Notes)

- **MIDI numbers:** `57, 53, 57, 55`
- **Note names:** `A3, F3, A3, G3`
- **Scale degrees (A minor / Dorian):** `1, b6, 1, b7`
- **Scale degrees (relative C major):** `6, 4, 6, 5`
- **Solfege (la-based minor):** `la, fa, la, so`
- **Solfege (do-based minor):** `do, le, do, te`
- **Intervals (3 intervals in semitones):** `-4, +4, -2`
- **Parsons code (4 notes):** `*DUD`
- **Range:** `F3` (MIDI 53) to `A3` (MIDI 57), a span of 4 semitones (major third).
- **Pulse rhythm (`r` = rest):** `r1, 4, r4 | r1, 4, r4 (2/3 speed) | r1, 4, r4 | r1, 4, r4 | r9 (2/3 speed)`.

#### Both Remade Voices Together (Combined Onsets and Vertical Dyads)

In each of Nines 1–4, `voice1` enters alone on pulse 1 of the nine, `voice2` enters one pulse later, and `voice1` shifts on pulse 3 while `voice2` holds through pulse 5.
In Nine 3 (`D6/9`), the voices cross: `voice1` drops a minor sixth (`-8` semitones) from `D4` to `F#3` below `voice2`'s sustained `A3`.

- **Combined onset line (12 notes):** `E4, A3, C4 | C4, F3, A3 | D4, A3, F#3 | B3, G3, D4`
- **Combined MIDI:** `64, 57, 60 | 60, 53, 57 | 62, 57, 54 | 59, 55, 62`
- **Combined intervals (11 intervals):** `-7, +3, 0, -7, +4, +5, -5, -3, +5, -4, +7`
- **Combined Parsons code:** `*DURDUUDDUDU`

| Nine | Chord | Speed | Pulse 1 | Pulse 2 (dyad) | Pulses 3–5 (dyad) | Pulses 6–9 |
|---|---|---|---:|---|---|---|
| 1 | `Am9` | `1.0` | `E4` solo | `E4` over `A3` (P5) | `C4` over `A3` (m3) | rest |
| 2 | `Fmaj7` | `2/3` | `C4` solo | `C4` over `F3` (P5) | `A3` over `F3` (M3) | rest |
| 3 | `D6/9` | `1.0` | `D4` solo | `D4` over `A3` (P4) | `F#3` under `A3` (m3, crossed) | rest |
| 4 | `G6/9` | `1.0` | `B3` solo | `B3` over `G3` (M3) | `D4` over `G3` (P5) | rest |
| 5 | `Am9` | `2/3` | *(silent)* | *(silent)* | *(silent)* | *(silent)* |

---

### The Low Marimba Line — Plain Form (`certain` and `loop`; 45 Notes)

Every note lasts 1 pulse (`1, 1, 1, 1, 1`) with no rests.
Beat 1 of each five-pulse cycle carries a gentle dynamic accent (`loudness: 0.86`, softening to `0.74` on pulse 41 in Nine 5).
Across every chord, the five-pulse shape stays fixed as `[low, high, mid, low, mid]`, mapping onto that chord's voiced triad (`A2–C3–E3` on `Am9`, second-inversion `C3–F3–A3` on `Fmaj7`, `D3–F#3–A3` on `D6/9`, `G2–B2–D3` on `G6/9`, and bare fifths `A2–E3–A3` on Nine 5).
When a chord changes mid-cycle (pulses 10, 19, 28, 37), the pattern keeps its place in the five and simply updates its pitches to the new chord.

- **Five-pulse cell (Nine 1, pulses 1–5):** `A2, E3, C3, A2, C3` (MIDI `45, 52, 48, 45, 48`; A minor `1, 5, b3, 1, b3`; C major `6, 3, 1, 6, 1`; solfege `la, mi, do, la, do` / `do, so, me, do, me`; intervals `+7, -4, -3, +3`; Parsons `*UDDU`).
- **First nine (pulses 1–9):** `A2, E3, C3, A2, C3, A2, E3, C3, A2` (intervals `+7, -4, -3, +3, -3, +7, -4, -3`; Parsons `*UDDUDUDDU`).
- **Full 45 notes (divided by nines):**
  - Nine 1 (`Am9`, 1–9): `A2, E3, C3, A2, C3, A2, E3, C3, A2`
  - Nine 2 (`Fmaj7`, 10–18): `F3, C3, A3, F3, C3, F3, C3, A3, F3`
  - Nine 3 (`D6/9`, 19–27): `D3, F#3, D3, A3, F#3, D3, F#3, D3, A3`
  - Nine 4 (`G6/9`, 28–36): `B2, G2, B2, G2, D3, B2, G2, B2, G2`
  - Nine 5 (`Am9`, 37–45): `A3, E3, A2, E3, A2, A3, E3, A2, E3`
- **Full 45 MIDI numbers:** `45, 52, 48, 45, 48, 45, 52, 48, 45 | 53, 48, 57, 53, 48, 53, 48, 57, 53 | 50, 54, 50, 57, 54, 50, 54, 50, 57 | 47, 43, 47, 43, 50, 47, 43, 47, 43 | 57, 52, 45, 52, 45, 57, 52, 45, 52`
- **Full scale degrees (A minor / Dorian):** `1, 5, b3, 1, b3, 1, 5, b3, 1 | b6, b3, 1, b6, b3, b6, b3, 1, b6 | 4, nat6, 4, 1, nat6, 4, nat6, 4, 1 | 2, b7, 2, b7, 4, 2, b7, 2, b7 | 1, 5, 1, 5, 1, 1, 5, 1, 5`
- **Full scale degrees (C major):** `6, 3, 1, 6, 1, 6, 3, 1, 6 | 4, 1, 6, 4, 1, 4, 1, 6, 4 | 2, #4, 2, 6, #4, 2, #4, 2, 6 | 7, 5, 7, 5, 2, 7, 5, 7, 5 | 6, 3, 6, 3, 6, 6, 3, 6, 3`
- **Full intervals (44 semitone steps):** `+7, -4, -3, +3, -3, +7, -4, -3, +8, -5, +9, -4, -5, +5, -5, +9, -4, -3, +4, -4, +7, -3, -4, +4, -4, +7, -10, -4, +4, -4, +7, -3, -4, +4, -4, +14, -5, -7, +7, -7, +12, -5, -7, +7`
- **Full Parsons code (45 notes):** `*UDDUDUDDUDUDDUDUDDUDUDDUDUDDUDUDDUDUDDUDUDDU`
- **Range:** `G2` (MIDI 43) to `A3` (MIDI 57), span 14 semitones.

---

### The Low Marimba Line — Remade Form (`remade`; 45 Notes)

Every note lasts 1 pulse (`1, 1, 1, 1, 1`), slowing to `2/3` speed across Nines 2 and 5.
The five-pulse cell is inverted to `[low, mid, high, low, high]`.

- **Five-pulse cell (Nine 1, pulses 1–5):** `A2, C3, E3, A2, E3` (MIDI `45, 48, 52, 45, 52`; A minor `1, b3, 5, 1, 5`; C major `6, 1, 3, 6, 3`; solfege `la, do, mi, la, mi` / `do, me, so, do, so`; intervals `+3, +4, -7, +7`; Parsons `*UUDU`).
- **First nine (pulses 1–9):** `A2, C3, E3, A2, E3, A2, C3, E3, A2` (intervals `+3, +4, -7, +7, -7, +3, +4, -7`; Parsons `*UUDUDUUD`).
- **Full 45 notes (divided by nines):**
  - Nine 1 (`Am9`, 1–9): `A2, C3, E3, A2, E3, A2, C3, E3, A2`
  - Nine 2 (`Fmaj7`, 10–18): `A3, C3, F3, A3, C3, A3, C3, F3, A3`
  - Nine 3 (`D6/9`, 19–27): `D3, A3, D3, F#3, A3, D3, A3, D3, F#3`
  - Nine 4 (`G6/9`, 28–36): `D3, G2, D3, G2, B2, D3, G2, D3, G2`
  - Nine 5 (`Am9`, 37–45): `E3, A3, A2, A3, A2, E3, A3, A2, A3`
- **Full MIDI:** `45, 48, 52, 45, 52, 45, 48, 52, 45 | 57, 48, 53, 57, 48, 57, 48, 53, 57 | 50, 57, 50, 54, 57, 50, 57, 50, 54 | 50, 43, 50, 43, 47, 50, 43, 50, 43 | 52, 57, 45, 57, 45, 52, 57, 45, 57`
- **Full intervals (44 steps):** `+3, +4, -7, +7, -7, +3, +4, -7, +12, -9, +5, +4, -9, +9, -9, +5, +4, -7, +7, -7, +4, +3, -7, +7, -7, +4, -4, -7, +7, -7, +4, +3, -7, +7, -7, +9, +5, -12, +12, -12, +7, +5, -12, +12`
- **Full Parsons code (45 notes):** `*UUDUDUUDUDUUDUDUUDUDUUDUDUDDUDUUDUDUUDUDUUDU`
- **Range:** `G2` (MIDI 43) to `A3` (MIDI 57), span 14 semitones.

---

### The Wooden Alto Flute Line — Plain Form (`certain` and `loop`; 15 Notes)

- **MIDI numbers:** `57, 60, 64 | 57, 60, 65 | 57, 62, 66 | 55, 59, 62 | 57, 60, 64`
- **Note names:** `A3, C4, E4 | A3, C4, F4 | A3, D4, F#4 | G3, B3, D4 | A3, C4, E4`
- **Scale degrees (A minor / Dorian):** `1, b3, 5 | 1, b3, b6 | 1, 4, nat6 | b7, 2, 4 | 1, b3, 5`
- **Scale degrees (relative C major):** `6, 1, 3 | 6, 1, 4 | 6, 2, #4 | 5, 7, 2 | 6, 1, 3`
- **Solfege (la-based minor):** `la, do, mi | la, do, fa | la, re, fi | so, ti, re | la, do, mi`
- **Solfege (do-based minor):** `do, me, so | do, me, le | do, fa, la | te, re, fa | do, me, so`
- **Intervals (14 intervals in semitones):** `+3, +4, -7, +3, +5, -8, +5, +4, -11, +4, +3, -5, +3, +4`
- **Parsons code (15 notes):** `*UUDUUDUUDUUDUU`
- **Range:** `G3` (MIDI 55) to `F#4` (MIDI 66), span 11 semitones (major seventh).
- **Top notes across the five nines:** `E4, F4, F#4, D4, E4`.
- **Pulse rhythm (`r` = rest):** `r5, 1, 1, 2 | r5, 1, 1, 2 | r5, 1, 1, 2 | r5, 1, 1, 2 | r5, 1, 1, 2`.

| Nine | Chord | Pulses | Notes | MIDI | A min degrees | Rhythm |
|---|---|---|---|---|---|---|
| 1 | `Am9` | 6, 7, 8–9 | `A3, C4, E4` | `57, 60, 64` | `1, b3, 5` | `1, 1, 2` |
| 2 | `Fmaj7` | 15, 16, 17–18 | `A3, C4, F4` | `57, 60, 65` | `1, b3, b6` | `1, 1, 2` |
| 3 | `D6/9` | 24, 25, 26–27 | `A3, D4, F#4` | `57, 62, 66` | `1, 4, nat6` | `1, 1, 2` |
| 4 | `G6/9` | 33, 34, 35–36 | `G3, B3, D4` | `55, 59, 62` | `b7, 2, 4` | `1, 1, 2` |
| 5 | `Am9` | 42, 43, 44–45 | `A3, C4, E4` | `57, 60, 64` | `1, b3, 5` | `1, 1, 2` |

---

### The Wooden Alto Flute Line — Remade Form (`remade`; 15 Notes)

- **MIDI numbers:** `60, 64, 69 | 60, 65, 69 | 62, 66, 69 | 59, 62, 67 | 60, 57, 64`
- **Note names:** `C4, E4, A4 | C4, F4, A4 | D4, F#4, A4 | B3, D4, G4 | C4, A3, E4`
- **Scale degrees (A minor / Dorian):** `b3, 5, 1 | b3, b6, 1 | 4, nat6, 1 | 2, 4, b7 | b3, 1, 5`
- **Scale degrees (relative C major):** `1, 3, 6 | 1, 4, 6 | 2, #4, 6 | 7, 2, 5 | 1, 6, 3`
- **Solfege (la-based minor):** `do, mi, la | do, fa, la | re, fi, la | ti, re, so | do, la, mi`
- **Solfege (do-based minor):** `me, so, do | me, le, do | fa, la, do | re, fa, te | me, do, so`
- **Intervals (14 intervals in semitones):** `+4, +5, -9, +5, +4, -7, +4, +3, -10, +3, +5, -7, -3, +7`
- **Parsons code (15 notes):** `*UUDUUDUUDUUDDU`
- **Range:** `A3` (MIDI 57) to `A4` (MIDI 69), span 12 semitones (octave).
- **Note on Nine 5:** Whereas Nines 1–4 rise cleanly to a repeated `A4` peak and `G4`, Nine 5 dips down (`C4 -> A3`, `-3` semitones) before rising a fifth to `E4`.
- **Pulse rhythm:** `r5, 1, 1, 2` in every nine (Nines 2 and 5 at `2/3` speed).

---

### Listening Verification of All Three Recordings

What is heard in all three MP3 recordings matches `ebb-V.json` accurately in pitch, octave, rhythm, tempo, harmony, and form.

- **`ebb-V.mp3` (92.5 seconds):**
  - `0:00.0–0:18.0` (decay to `0:18.3`): Plays **`certain`** accurately. The closed-lips hum sings `C4, A3, A3, G3` for 5 pulses each with 4 pulses of rest and sits out Nine 5. The felt-muffled low marimba walks all 45 pulses in fives, thinning to bare `A–E` fifths in Nine 5 (`0:14.4–0:18.0`). The wooden alto flute answers on every breath in (`A3–C4–E4`, `A3–C4–F4`, `A3–D4–F#4`, `G3–B3–D4`, `A3–C4–E4`), ending open on `E4`.
  - `0:26.0–1:02.0` (decay to `1:02.3`): Plays **`loop`** twice round cleanly (`0:26.0–0:44.0` and `0:44.0–1:02.0`), joining pulse 45 (`E3` marimba) directly into pulse 1 (`A2` marimba + `C4` voice) with no seam.
  - `1:06.0–1:20.4` (decay to `1:20.7`): Plays Nine 1 (`pulses 1–9`) three times at three-quarters speed (`learn_rate: 0.75`, 0.533 s per pulse, 4.8 s per nine). All three passes sound `C4` voice, `A2–E3–C3–A2–C3–A2–E3–C3–A2` marimba, and `A3–C4–E4` alto flute.
  - `1:24.0–1:28.8` (decay to `1:29.4`): Plays **`hum`** exactly as written in `ebb-V.json` (`stop_after_pulse: 12`): 4 pulses of solo `C4` (`1:24.0–1:25.6`), 5 pulses of silence with audible breath (`1:25.6–1:27.6`), and 3 pulses of `A3` (`1:27.6–1:28.8`) cut off early before its fourth pulse. (Note: `score-README.md` describes the looping cue as spanning all four notes `C4, A3, A3, G3`, whereas both `ebb-V.json` and `ebb-V.mp3` render the cut-off 12-pulse corridor form. The fifth JSON form, `held`, is not separately rendered in the MP3s.)
- **`ebb-remade-V.mp3` (24.8 seconds):**
  - Plays **`remade`** accurately from `0:00.0` to `0:21.6` (decay to `0:22.0`). `voice1` sings all eight notes (`E4–C4`, `C4–A3`, `D4–F#3`, `B3–D4`), `voice2` enters one pulse later on `A3, F3, A3, G3` (crossing above `voice1`'s `F#3` in Nine 3 at `0:09.8`), the inverted marimba and higher alto flute match every written pitch (including Nine 5's dipping `C4–A3–E4` at `0:19.2–0:21.6`), and Nines 2 (`0:03.6–0:09.0`) and 5 (`0:16.2–0:21.6`) drop cleanly to `2/3` speed.
- **`piece-so-far-5-V.mp3` (102.5 seconds):**
  - Plays the four earlier sections in order (0:00.0–1:21.3) and enters *Ebb* seamlessly at `1:21.3` (`join_from_mooring_sec: 81.295604`) in the **`certain`** form, running 18.0 seconds to `1:39.3` (decay to `1:39.7`) with every pitch and pulse matching `ebb-V.json`.

---

## 2. Comparisons from Musical Knowledge

Every existing work below is referred to only by a neutral label. Real titles, creators, years, and sources are recorded outside this repository in `names.md`.

### Direct Answers to the Four Structural Questions

- **(a) Plain voice (`C4, A3, A3, G3`, five pulses out, four of rest):**
  Honestly, a line this plain cannot belong to anyone. It has only four notes, uses three pitch classes (`C, A, G`), spans a perfect fourth, moves by `-3, 0, -2` semitones (`b3–1–1–b7` in minor / `1–6–6–5` in major), and places one sustained tone on each chord. Those exact three intervals appear **29,299 times** across RISM Online (597 at exact pitches), **266 times** across the Hymn Tune Index (7 openings), and **799 times** across Cantus Index chants (when unisons are collapsed). It does match the exact four-note pitch sequence of the closing cadence of one famous traditional song (**Candidate E**), yet rhythm, key, harmony, tempo, and vocal colour diverge completely, and no famous lullaby, hymn, chant, song, film theme, or game theme opens with or centres on `C4–A3–A3–G3` in slow breath-length tones.
- **(b) Remade voices (`voice1`: `E4–C4, C4–A3, D4–F#3, B3–D4`; `voice2`: `A3, F3, A3, G3` one pulse later):**
  The opening four notes of `voice1` (`E4–C4–C4–A3`) are a common descending third-plus-third drop (`4,738` RISM hits; loosely adjacent to the pentatonic vocabulary of **Candidate AF**). On note 6, however, `voice1` plunges a minor sixth (`D4 -> F#3`, `-8` semitones) below `voice2`'s `A3` and rises `F#3–B3–D4` (`+5, +3`). That 6-note prefix and full 8-note line return **0 hits** in RISM Online, **0 hits** in the Hymn Tune Index, **0 hits** in Cantus Index, and **0 exact hits** in `abcnotation.com`. `voice2` is a plain 4-note chord anchor (`16,088` RISM hits). Together, the staggered two-voice duet (`12` combined onsets: **0 interval hits** in RISM) sits in the broad ambient/minimalist tradition of overlapping sustained female voices (**Candidates A, B, C, M**) with no melodic or harmonic match to any of them.
- **(c) Marimba broken chords in fives against nine, alone and with voice and flute:**
  Broken triads are common property, and the repeating 5-pulse cell (`A2–E3–C3–A2–C3` plain; `A2–C3–E3–A2–E3` remade) returns **0 hits** in RISM, Hymn Tune Index, Cantus Index, and `abcnotation.com` once repeated across Nine 1 (9 notes). The real question is the minimalist canon for mallet percussion and wordless women's voices. As shown below, **Candidates A, B, C, G, H, K, and L** define that exact concert-hall lineage — and **Candidates D and Q** define its film-music mallet counterpart — so a knowledgeable listener will immediately hear the minimalist family, especially the pairing of steady marimba pulse with breath-length wordless female singing. Yet every single work differs fundamentally in tempo, ensemble scale, harmonic cycle, metre, flute alternation, and note patterns (**0 matching phrases or cycles**).
- **(d) Flute rising three notes (`A3–C4–E4 | A3–C4–F4 | A3–D4–F#4 | G3–B3–D4 | A3–C4–E4`, rhythm `1, 1, 2`; remade `C4–E4–A4 | C4–F4–A4 | D4–F#4–A4 | B3–D4–G4 | C4–A3–E4`):**
  Each three-note group is an unadorned chord triad in `short, short, long` rhythm. Rising `i -> VI` triads (`A–C–E | A–C–F`, the first 6 notes) are standard tonal voice-leading found in 30 RISM incipits (15 up to note 7, including **Candidates F and S**) and 12 `abcnotation.com` folk tunes (**Candidate AG**). On note 8 (`D4` into Dorian `F#4`), every database drops to **0 hits** (`8, 9, 12, 15` notes in RISM; `9, 12` notes in Hymn Tune Index; all queries in Cantus Index; `"Ace2" "Acf2" "Ad^f2"` in `abcnotation.com`). The remade alto flute similarly drops to **0 RISM hits** by note 7. The chromatic top-note rise `E4 -> F4 -> F#4` echoes the generic minor line-cliché (**Candidate Z**) only in passing before breaking to `D4` and changing the inner note from `C4` to `D4`.

---

### Minimal Music

This is the primary field to check closely, because *Ebb* combines a steady low marimba pulse, a 5-against-9 cycle, a breath-measured wordless woman's voice, and a wooden alto flute.

- **Candidate A (1973 American minimalist ensemble work for four marimbas, glockenspiels, vibraphone, three wordless women's voices, and electric organ):**
  This is the single closest timbral and conceptual cousin in minimalist music. It directly pairs continuous pulsing marimbas with long, sustained wordless women's vocal tones separated by rests. Comparing strictly: Candidate A is scored for a large bright mallet-and-organ ensemble (no alto flute); moves through four long static modal blocks (`F Dorian` in `3/4`, `Ab Dorian` in `2/4`, `Bb minor` in `3/4`, `Ab11/Db` in `3/4`) with **no four-chord loop**; builds dense multi-marimba interlocking 12-beat/8-beat webs while voices and organ systematically augment chord durations on open vowels (*"ee"*), plus a third voice doubling fast marimba resultant patterns. *Ebb* uses one muted low marimba in slow `0.4 s` pulses (`5 against 9`), a single closed-lips hum, and answering alto flute, agreeing on **0 notes in rhythm or harmony**.

- **Candidate B (1976 American minimalist ensemble landmark for an eighteen-player group featuring marimbas, pianos, clarinets, and four wordless women's voices):**
  This is the work most concert-hall and film listeners know for combining pulsing marimbas with **breath-governed** wordless women's voices. Its voices and bass clarinets sustain pulsing waves measured by a single human breath over relentless mallet/piano patterns. Comparing strictly: Candidate B runs at a brisk shimmering ~176–210 BPM across 18 players (4 pianos, 3 marimbas, 2 xylophones, metallophone, violin, cello, bass clarinets; no alto flute); is built on a famous 11-chord sharp-key cycle (`A major / E major / B minor / F# minor` voicings) stretched into ~5-minute static sections; and agrees on **0 melodic phrases, marimba cells, or chord progressions** with *Ebb*.

- **Candidate C (1978 British ambient tape-loop track for wordless women's voices sustaining single long tones across independent cycles):**
  This is the closest vocal-process cousin to *Ebb*'s long hummed tones separated by silences, and to `remade`'s staggered overlapping two-voice chords. Candidate C layers seven independent tape loops of single sustained female vocal tones ("ah") on mathematically incommensurable lengths (`~23.5 s` to `~30 s`) so chords bloom and dissolve slowly. Comparing strictly: it sits in static `Db major / F minor` pentatonic with **no marimba, no flute, no steady pulse or 5-against-9 grid, and no four-chord progression** (**0 melodic or rhythmic match**).

- **Candidate G (1971 American minimalist percussion work, Parts II and IV, for three marimbas, two wordless women's voices, and piccolo):**
  Combines marimbas with wordless women's voices (and adds piccolo in Part IV). However, Part II uses nine players on three marimbas in a fast 12-beat phasing web in `G# minor` (`G#–A#–B–C#` pitch set), and the women's voices sing short percussive syllables (*"bou/dou"*) to imitate the marimba timbre on emergent patterns rather than holding long closed-lips tones (**0 matching figures**).

- **Candidate H (1978 American minimalist large-ensemble work for four marimbas, xylophones, pianos, two wordless women's voices, flutes, clarinets, brass, and strings):**
  Actually includes marimbas, wordless women's voices, and flutes in the same score, with breath-measured swells. It is a bright 30-player symphonic-minimalist canvas driven by four pianos, four trumpets, strings, and rapid augmentation/diminution arches across shifting keys (**0 matching lines, metres, or harmonies**).

- **Candidate I (1986 American minimalist piece for a six-player marimba ensemble, transcribed from a 1973 multi-piano work):**
  Famous concert marimba canon, built on a fast 8-beat duple interlocking pattern in `Db/D major` and `Eb Dorian` with no voices or flute (**0 overlap**).

- **Candidate J (1982 American minimalist solo-plus-tape work for live flutist doubling alto flute, flute, and piccolo):**
  The canonical minimalist work featuring **alto flute**. It layers 11 interlocking flute tracks in fast additive canons across four keys with no marimba, no voice, and **0 matching phrases** against *Ebb*'s simple rising triads.

- **Candidate K (1982 American minimalist documentary-film cue pairing wordless vocal ensemble with flutes, saxophones, and keyboards):**
  Widely known from cinema for wordless voices woven with flutes over minimalist repetition. It uses a vocal sextet, organ/synth pads, and saxophones (no marimba) in brisk additive metres (`7/8, 8/8`) built on oscillating stepwise cells (**0 melodic or harmonic match**).

- **Candidate L (1993–1999 minimalist dance suite and album arranged for custom wooden marimbas and flutes):**
  Directly pairs wooden marimbas and flutes in a minimalist rhythmic idiom. It has no humming voice, uses brisk Latin/Brazilian-inflected dance grooves and completely different keys, arpeggios, and melodies (**0 overlap**).

- **Candidate M (1979 American avant-garde minimalist vocal cycle for six wordless voices with sparse cello and percussion):**
  Iconic wordless-voice minimalism with overlapping staggered vocal entries and ritual modal cells. Scored for six voices using open phonemes, cries, and rhythmic ostinatos with cello rather than closed-lips humming over a low marimba and alto flute (**0 matching lines**).

- **Candidate N (1964 American foundational minimalist pulse piece of 53 repeating modules):**
  Often realized with marimba, flute, and voice over a steady pulse, yet its bright C-major diatonic modules and open-form progression share **0 lines, harmonies, or 5-against-9 structure** with *Ebb*.

- **Candidate O (1984 American minimalist solo marimba concert piece):**
  One of the best-known concert marimba ostinato works, driven by continuous four-mallet eighth-note streams in shifting `2/2, 6/4, 7/4, 6/8` metres with jazz-fusion harmonies and no voice or flute (**0 overlap**).

- **Candidate P (1978 and 2004 Estonian tintinnabuli chamber and choral works):**
  Share the sparse meditative pairing of long sustained tones and plain triadic arpeggios. Both stay strictly in static modal/diatonic tintinnabuli systems (slow `6/4` piano/strings or four-part chorus) with no marimba pulse, no 5-against-9 phasing, and **0 matching phrases**.

---

### Concert Music

- **Candidate Q (1952 German educational mallet work for marimbas, xylophones, and glockenspiels in C major and `3/4`, also widely heard in 1973 and 1993 film scores):**
  The most universally recognized concert-and-film marimba ostinato. It sits in bright C major in brisk `3/4` triple time with a bouncy Renaissance-derived chordal melody, no humming voice, no alto flute, no 5-against-9 cross-cycle, and **0 melodic or arpeggio overlap**.

- **Candidate R (1976 Polish slow symphony for solo soprano and strings):**
  Famous for long, slow sustained female vocal tones over modal harmony. Scored for full orchestral strings and lyric soprano with text in `E Aeolian`, no marimba or flute, and **0 matching melodic contour**.

- **Candidate S (`RISM 1001297561/incipits/1.1.1`, late-19th-century orchestral overture opening in G minor, `4/4` Andante):**
  Matches the first **7 intervals** of *Ebb*'s plain alto flute in transposition (`G–Bb–D | G–Bb–Eb | G` = `A–C–E | A–C–F | A` in `dotted-quarter, eighth, half`) before immediately diverging on note 8 (`Bb` instead of `D`). It is a public-domain 19th-century orchestral work in `4/4` with no Dorian chord, marimba, or voice.

- **Candidate F (`RISM 850816260/incipits/1.1.1`, 19th-century Italian concerto opening in Bb major/D minor, `2/4` Largo):**
  Also matches the first **7 intervals** of *Ebb*'s plain alto flute (`D–F–A | D–F–Bb | D` in dotted-eighth/sixteenth/half rhythm) before diverging on note 8 (`F` -> `B natural`, keeping the middle note fixed instead of moving to `D4`). Public-domain 19th-century orchestral work.

- **Candidate T (`RISM 454007374/incipits/1.1.2`, early-19th-century German sacred work in C major, `3/4`):**
  Sole exact-pitch RISM match for the first **6 notes** of *Ebb*'s plain alto flute (`A3–C4–E4–A3–C4–F4`), appearing mid-bar inside brisk continuous eighth-note `3/4` accompaniment arpeggios (`G–C–E | G–C–E | A–C–E | A–C–F | G–C–E`) and diverging on note 7.

- **Candidate U (`RISM 250004007/incipits/1.2.2`, late-18th/early-19th-century German sacred bass line in F major, `4/4`):**
  One of only 5 RISM incipits matching **7 consecutive intervals** of *Ebb*'s plain marimba (`D3–A3–F3–D3–F3–D3–A3`, transposing `A2–E3–C3–A2–C3–A2–E3`), occurring mid-phrase in a Baroque/Classical bass line and parting on note 8.

- **Candidate V (`RISM 455034009/incipits/1.5.1`, late-17th/early-18th-century German aria bass line in A minor, `4/4`):**
  Sole exact-pitch RISM match for the 5-note plain marimba cell (`A2–E3–C3–A2–C3`), diverging immediately on note 6 (`E3` instead of `A2`).

- **Candidate W (`RISM 850694350/incipits/1.1.1`, 19th-century Italian stage work in Eb major, `4/4` Andante):**
  Sole exact-pitch RISM match for the first **6 notes** of *Ebb*'s remade alto flute (`C4–E4–A4–C4–F4–A4`), embedded inside rapid thirty-second-note arpeggio runs and diverging on note 7.

---

### Film and Television Music

- **Candidate D (1999 American film-score cue anchored by a woody low-to-mid marimba ostinato in G minor/Dorian and `6/4`):**
  The best-known modern film cue led by a dry, low-register marimba pulse in a minor/Dorian mode. Comparing strictly: Candidate D drives a syncopated `6/4` eighth-note riff over a `Cm7–F` vamp with medium-hard mallets, hand percussion, and piano; it has **no humming voice, no alto flute, no 5-against-9 phasing**, a different key and chord loop, and **0 matching pitches or cycles**.

- **Candidate X (1968 horror-film wordless vocal lullaby in C minor, `3/4`):**
  The most famous film lullaby sung wordlessly by a solo woman. It is a swaying `3/4` jazz-inflected waltz (`Cm7 – Dbmaj7(#11)`) whose opening motif (`G–C–Eb–D`) agrees on **0 notes in pitch or rhythm** with *Ebb*'s plain or remade voices.

- **Candidate Y (2016 science-fiction film track built on looping wordless vocal ensemble textures):**
  Prominent modern cinema use of cyclical wordless vocals. It relies on processed multi-voice choir loops and ambient drones with no marimba pulse, no alto flute, and **0 melodic or harmonic match**.

- **Candidate Z (1962 spy-film theme built on a chromatic minor line-cliché):**
  Shares only the generic three-step chromatic upper motion `5 -> b6 -> nat6` (`E4 -> F4 -> F#4`) visible in the top notes of *Ebb*'s first three alto-flute phrases. Candidate Z sits over a static minor pedal (`5–b6–nat6–b6`) in brisk surf-guitar/brass `4/4`; *Ebb* moves through `Am9–Fmaj7–D6/9–G6/9`, changes the inner triad note (`C4 -> D4`), drops to `D4` in Nine 4, and shares **0 recognizable melody**.

---

### Pop, Rock, Jazz, and Progressive Music

- **Candidate AA (1975 British progressive-rock album, Part One, combining marimba, flutes/recorders, and wordless/phonetic women's voices):**
  One of the rare non-classical landmarks bringing together marimba, flutes, and wordless women's chanting. It sits in `F# minor`, builds to a driving African-percussion crescendo with guitars and Celtic harp, and agrees on **0 melodies, rhythms, or broken-chord patterns**.

- **Candidate AB (1981 American jazz-fusion 20-minute title track with mallet-like keyboard pulses and wordless voice):**
  Atmospheric fusion tone poem combining synthesizer mallet textures and wordless vocalizations across shifting modes (`Gb Lydian`, `A Dorian`, `C Dorian`, `C major`). Completely different through-composed structure, harmonies, instruments, and **0 melodic overlap**.

- **Candidate AC (1971 British rock ballad opening with an A-minor arpeggio and recorders/flutes):**
  Opens with the same first three notes (`A3–C4–E4`) as *Ebb*'s alto flute, paired with flute/recorder colour on the repeat. On note 4, Candidate AC leaps straight to `A4` in steady even eighth notes over a descending chromatic bass (`Am – E+/G# – C/G – D/F# – Fmaj7`), parting immediately in pitch, rhythm, and harmony (**3 generic triad notes only**).

- **Candidate AD (1959 American jazz standard in `5/4`, Eb minor) and Candidate AE (2007 British alternative-rock track in `5/4` with rhythmic mallet/percussion layers):**
  Checked as famous five-beat pieces. Candidate AD uses swung `3+2` piano vamp chords under a saxophone theme; Candidate AE uses fast drum-machine/clapping grooves and electric guitar. Both share **0 notes, cycles, or harmonies** with *Ebb*'s 5-against-9 marimba.

---

### Folk Tunes, Lullabies, Hymns, and Chants

- **Candidate E (traditional Scottish pentatonic song in C major, `4/4`):**
  Matches all **4 pitches** (`C4–A3–A3–G3`, `1–6–6–5` = `-3, 0, -2`) of *Ebb*'s plain voice at its closing cadence (`C4–A3–A3–G3–C4`). However, Candidate E is a brisk major-key `4/4` anthem (`I–vi–V–I`) whose dotted cadence resolves immediately up a fourth to `C4`, whereas *Ebb* holds each single hummed tone for 2.0 seconds with 1.6 seconds of rest over slow A-minor/Dorian chords without resolving to `C4`. No listener would hear one as the other.

- **Candidate AF (traditional 19th-century American pentatonic spiritual in C major):**
  Opens with a falling major third (`E4–C4`) matching the first two notes of `remade` `voice1`, and its continuation (`E4–C4–C4–A3–G3`) shares a four-note pentatonic descent (`E–C–C–A`). However, Candidate AF immediately repeats `E4` on note 3 (so only 2 opening notes match), moves in crisp major-key pentatonic rhythm, and drops to `G3` rather than leaping `+5, -8` (`D4 -> F#3`) over Dorian `D6/9`.

- **Candidate AG (traditional Scottish reel and Austrian alpine folk dance from `abcnotation.com` search `"Ace2" "Acf2"`):**
  Only 12 tunes across ~830,000 ABC files contain both `Ace2` and `Acf2` anywhere in the score, and **0** also contain `Ad^f2`. The hits are brisk tonal dances whose triads appear in separate bars with unrelated melodies.

- **Candidate AH (19th-century waltz and 18th-century Baroque C-major keyboard sonata from `abcnotation.com` search `"ceacfa"`):**
  Only 2 tunes match the 6 consecutive pitches of the remade alto flute (`C–E–A–C–F–A`), both inside continuous broken-chord dance/keyboard runs with no rhythmic, harmonic, or textural match.

- **Hymns and Chants:** Across 20,473 historical tunes in the Hymn Tune Index, the 4-note plain voice appears as an opening 7 times (`HTI 8232` in minor; `HTI 4434`, `HTI 3218`, `HTI 11948`, and 3 others in major) and 266 times as a substring — confirming it is elementary common-property stock. Every longer line — remade `voice1` (6 or 8 notes), plain and remade marimba Nine 1 (9 notes), and plain and remade alto flute (9 or 12 notes) — returned **0 hits** in the Hymn Tune Index and **0 hits** in Cantus Index.

---

### Game Music

- **Candidate AI (2011 sandbox-game track anchored by a minimalist mallet/marimba ostinato in C major and `7/4`):**
  Widely known game marimba cue, but in bright C major and `7/4` (`C'–B–G–C' | B–E–C'`) with no humming voice, no alto flute, and **0 matching pitches or cycles**.

- **Candidate AJ (1998 action-adventure game waltz cue in D minor, `3/4`):**
  Uses a `short, short, long` rising three-note cell (`D–F–D'`, `1–b3–8`), superficially echoing the rhythm of *Ebb*'s alto flute (`1–b3–5`). It leaps an octave (`+9` semitones) on note 3 instead of a major third (`+4`), repeats the same bar twice before a stepwise melody, runs in brisk `3/4`, and agrees on only **2 generic opening notes**.

- **Candidate AK (2002 nautical adventure-game village theme pairing marimba/percussion with flute):**
  Bright major-key pastoral dance with completely different metre, harmony, tempo, and melody (**0 overlap**).

- **Candidate AL (2015 platform-adventure game score featuring wordless solo female voice and wooden/concert flutes):**
  Shares the lyrical wordless-voice-plus-flute colour, yet uses lush sweeping orchestral writing in flowing minor melodies with no 5-against-9 low marimba pulse and **0 matching phrases**.

---

### Advertising

- **Candidate AM (1995 Welsh classical-crossover track originally composed for an airline television commercial):**
  The most famous advertising piece combining wordless phonetic women's voices, flute, and a steady driving pulse. It runs in brisk `3/4` in D minor/major with lush symphonic strings, soaring open-vowel vocal melodies, and **0 notes, cycles, or harmonies** in common with *Ebb*.
  No commercial jingle, sonic logo, or minimalist ad track (including licensed uses of Candidates B, D, and Q) matches *Ebb*'s pitches, 5-against-9 marimba cycle, or alto flute answers.

---

## 3. Database and Web Searches

Every query sent, its exact text or URL, where it went, and its one-line result is logged in chronological order in `queries.md`.

### Web Searches

Targeted web searches were run for:
- Plain voice note names, solfege, and scale degrees (`"C4 A3 A3 G3" OR "C A A G"`, `"do la la so" OR "me do do te"`, `"b3 1 1 b7" OR "1 6 6 5"`).
- Remade `voice1` note names, solfege, and scale degrees (`"E4 C4 C4 A3" OR "E C C A D F#"`, `"mi do do la" OR "so me me do"`, `"5 b3 b3 1 4" OR "3 1 1 6 2"`).
- Alto flute and marimba note strings, scale degrees, and solfege (`"A C E" "A C F" "A D F#" "G B D"`, `"A3 C4 E4" "A3 C4 F4" "A3 D4 F#4" OR "A2 E3 C3 A2 C3"`, `"C4 E4 A4" "C4 F4 A4" "D4 F#4 A4" OR "A2 C3 E3 A2 E3"`, `"1 5 b3 1 b3" OR "la mi do la do" OR "6 3 1 6 1"`).
- Parsons codes (`"UUDUUDUUDUUDUU" OR "UDDUDUDDU" OR "DRDUDUU"`), minimalist `marimba + alto flute + humming + 5/9` instrumentation queries, and factual verification of Candidates A–D, E, G–M, O, Q, X–Y, AA–AB, AF, AI, and AM.

Web searches turned up **Candidate E** (closing 4-note cadence `C4–A3–A3–G3` in a traditional Scottish song) and **Candidate AF** (pentatonic `E–C` / `C–C–A–G` vocabulary in a traditional spiritual), plus generic arpeggio/pedagogy pages and zero modern pieces matching *Ebb*.

### Open Incipit and Melody Databases Searched via `curl`

Four open melody databases answered automated requests cleanly (and one additional folk API was verified to be title-only):

1. **RISM Online (`https://rism.online/search`, JSON-LD Plaine and Easie incipit search, over 1.5 million historical incipits):**
   - **Plain voice (`C4–A3–A3–G3`, 4 notes):** `29,299` interval hits (`597` exact pitches; `84,486` contour) — proves this 4-note descent is universal common property.
   - **Remade `voice1` (`E4–C4–C4–A3–D4–F#3–B3–D4`):** full 8 notes (`0` interval, `0` exact-pitch, `130` contour), 7 notes (`0` interval), and **6 notes (`0` interval)**! Cutoff at 5 notes (`326` interval hits, all parting on note 6); 4 notes (`4,738` interval, `187` exact-pitch).
   - **Remade `voice2` (`A3–F3–A3–G3`, 4 notes):** `16,088` interval hits (`324` exact-pitch).
   - **Remade combined voice onsets (12 notes):** `0` interval hits (`2` contour hits: `RISM 450031362/incipits/1.1.2`, `RISM 1001038209/incipits/1.4.1`); first 6 notes (`16` interval hits).
   - **Plain marimba (`A2–E3–C3–A2–C3–A2–E3–C3–A2`):** 14 notes, 9 notes, and **8 notes (`0` interval hits)**; 9-note contour (`756` hits); 7 notes (`5` interval hits, including **Candidate U** `RISM 250004007/incipits/1.2.2` and `RISM 550265099/incipits/1.3.1`, all parting on note 8); 6 notes (`31` interval); 5-note cell (`204` interval, `1` exact-pitch: **Candidate V** `RISM 455034009/incipits/1.5.1`).
   - **Remade marimba (`A2–C3–E3–A2–E3–A2–C3–E3–A2`):** 14 notes, 9 notes, and **7 notes (`0` interval hits)**; 6 notes (`3` interval hits); 5-note cell (`64` interval, `7` exact-pitch).
   - **Plain alto flute (`A3–C4–E4 | A3–C4–F4 | A3–D4–F#4 | G3–B3–D4 | A3–C4–E4`):** 15 notes, 12 notes, 9 notes, Nines 2–4 (9 notes), and **8 notes (`0` interval hits)**; 7 notes (`15` interval hits, including **Candidate F** `RISM 850816260/incipits/1.1.1` and **Candidate S** `RISM 1001297561/incipits/1.1.1`, all parting on note 8); 6 notes (`30` interval, `1` exact-pitch: **Candidate T** `RISM 454007374/incipits/1.1.2`).
   - **Remade alto flute (`C4–E4–A4 | C4–F4–A4 | D4–F#4–A4 | B3–D4–G4 | C4–A3–E4`):** 15 notes, 12 notes, 9 notes, 8 notes, and **7 notes (`0` interval hits)**; 6 notes (`12` interval, `1` exact-pitch: **Candidate W** `RISM 850694350/incipits/1.1.1`).

2. **The Hymn Tune Index (`https://hymntune.library.illinois.edu/api/tunes/`, 20,473 historical English-language hymn tunes indexed by scale-degree incipit and Parsons code):**
   - **Plain voice (4 notes):** `3117` (A minor): `1` opening (`HTI 8232`), `138` substring; `1665` (C major): `6` openings (`HTI 4434`, `HTI 3218`, `HTI 11948`, etc.), `128` substring; `*DRD` Parsons: `98` hits.
   - **Remade `voice1`:** 8 notes (`53314624` and `31162472`) and **6 notes (`533146`)**: `0` hits; 5 notes (`53314`: `4` hits, `31162`: `3` hits, all major tunes parting on note 6); 4-note opening (`5331`: `11`, `3116`: `2`); Parsons `*DRDUD UU`: `2` hits (`HTI 10817`, `HTI 2606`, unrelated stepwise/major tunes).
   - **Remade `voice2`:** `1617` opening (`1` hit: `HTI 489`), `6465` opening (`0` hits).
   - **Marimba Nine 1 (9 notes):** plain (`153131531`, `631616316`) and remade (`135151351`): `0` hits; 5-note cells (`15313`: `25`, `13515`: `97` openings); 9-note Parsons (`*UDDUD UDDU`: `10`, `*UUDUD UUD`: `21`, unrelated stepwise/diatonic tunes).
   - **Alto flute (12 and 9 notes):** plain (`135136146724`, `135136146`) and remade (`351361461247`, `351361461`): `0` hits; 6-note triads (`135136`: `6`, `351361`: `3`, `136146`: `1`, all parting on note 7); 15-note plain flute Parsons (`*UUDUU DUUDU UDUU`): `1` contour-only hit (`HTI 10825`, unrelated stepwise major tune).

3. **Cantus Index (`https://cantusindex.org/searchmelody` and `/searchmelody-con`, Volpiano chant search across 2,301 melodies and >61,000 network concordances):**
   - Note: Cantus Index strips consecutive repeated notes (repercussions) from its search index, so melodies containing unisons (`C4–A3–A3–G3` and `E4–C4–C4–A3-...`) were also queried with immediate repeats collapsed, and A-Dorian passages containing `F#` were transposed up a fourth to white-key D Dorian to preserve exact semitones.
   - **Plain voice (collapsed `1-c-a-9`):** `131` chant openings (`3,846` concordances) and `799` anywhere (`28,804` concordances) — universal chant nucleus.
   - **Remade `voice1` (collapsed in exact D Dorian):** 7 notes (`1-h-f-d-g-b-e-g`), 6 notes (`1-h-f-d-g-b-e`), and **5 notes (`1-h-f-d-g-b`)**: `0` melodies (`0` concordances); 4 unique notes (`1-h-f-d-g`): `5` melodies (`278` concordances, all parting on note 5).
   - **Remade `voice2` (`1-e-c-e-d` transposed):** `6` openings (`519` concordances), `93` anywhere (`7,125` concordances).
   - **Marimba Nine 1 (9 notes):** plain (`1-a-e-c-a-c-a-e-c-a`) and remade (`1-a-c-e-a-e-a-c-e-a`): `0` melodies (`0` concordances); 5-note cells: plain `12` (`478` concordances), remade `0` (`62` concordances).
   - **Alto flute (plain and remade, 6, 9, and 12 notes):** `0` melodies and `0` concordances on every query.

4. **`abcnotation.com` (`https://abcnotation.com/searchTunes`, ~830,000 folk and traditional ABC files, literal string search):**
   - Zero exact matches for `"c5 A5 A5 G5"`, `"e2c3" "c2A3" "d2^F3"`, `"AecAcAecA"`, `"AceAeAceA"`, `"Ace2" "Acf2" "Ad^f2"`, `"AceAcf"`, and `"cea2" "cfa2"`.
   - Short generic fragments matched unrelated traditional dances: `"c A A G"` (`26`), `"cAAG"` (`1,992`), `"e2c3" "c2A3"` (`46`), `"eccA"` (`522`), `"AecAc"` (`7`), `"AceAe"` (`11`), `"Ace2" "Acf2"` (`12`, **Candidate AG**), `"Ace2"` (`363`), and `"ceacfa"` (`2`, **Candidate AH**).

5. **The Session (`https://thesession.org/tunes/search`, JSON API):**
   - Confirmed title/metadata search only (`1,319` title-word hits for `C A A G`, not melody notes).

### Sites That Could Not Be Searched

Every site returning a JavaScript, cookie, or security challenge was stopped immediately without attempting to bypass it.

- **Blocked by automated challenges or HTTP 403:**
  - `Musipedia` (`https://www.musipedia.org/`): HTTP 403 Cloudflare challenge (`Just a moment...`).
  - `Hymnary.org` melody search (`https://hymnary.org/melody/search`): HTTP 403 Bunny Shield challenge (`Establishing a secure connection ...`).
  - `Folk Tune Finder` (`https://www.folktunefinder.com/`): HTTP 403 Cloudflare challenge (`Just a moment...`).
  - `Traditional Tune Archive` (`https://tunearch.org/`): HTTP 403 Cloudflare challenge.
  - `Dutch Song Database` (`https://www.liederenbank.nl/searchmusic/piano.php`): HTTPS connection refused; HTTP returned HTTP 403 Forbidden.
- **Requires browser session, CSRF token, or client-side app (no open stateless GET melody endpoint):**
  - `ABC Tune Search` (`https://www.abctunesearch.com/`): CSRF-token-gated Rails form.
  - `Hooktheory` (`https://www.hooktheory.com/trends`): client-side React/Next.js app without an open GET melody endpoint.
  - `Tunepal` (`https://tunepal.org/`): client-side AngularJS app without an open stateless melody endpoint.
- **Offline, timed out, or returning server errors:**
  - `Themefinder` (`https://www.themefinder.org/`): connection timed out after 10 seconds.
  - `MIT ABC Tune Finder` (`http://trillian.mit.edu/~jc/cgi/abc/tunefind`): HTTP 500 Internal Server Error.
  - `Peachnote` (`https://www.peachnote.com/rest/api/v0/ngramCounts`): HTTP 500 Server Error.
  - `FolkWiki` (`https://www.folkwiki.se/`): connection refused.

---

## 4. Verdicts on the Nearest Six Candidates

1. **Candidate A (1973 American minimalist ensemble work for four marimbas, glockenspiels, vibraphone, three wordless women's voices, and electric organ)**
   - **Verdict:** a family likeness only.
   - **Why:** This is the closest minimalist precedent for pairing pulsing marimbas with long, sustained wordless women's vocal tones separated by rests. However, it uses a large bright mallet-and-organ ensemble with no alto flute, stays in four long static modal blocks (`F Dorian`, `Ab Dorian`, `Bb minor`, `Ab11/Db`) with no four-chord loop, drives dense interlocking 12-beat/8-beat patterns with rhythmic augmentation rather than a single muted marimba in `5 against 9`, and shares 0 matching melodies or repeating cells.

2. **Candidate B (1976 American minimalist ensemble landmark for an eighteen-player group featuring marimbas, pianos, clarinets, and four breath-paced wordless women's voices)**
   - **Verdict:** a family likeness only.
   - **Why:** This is the most widely recognized concert-hall work uniting steady marimba pulses with human-breath-length wordless female singing. Even so, it runs much faster (~176–210 BPM) across eighteen players (four pianos, strings, bass clarinets, no alto flute), follows an eleven-chord sharp-key cycle stretched into multi-minute static sections rather than a four-chord A-minor/Dorian loop, and agrees on 0 melodic lines or marimba figures.

3. **Candidate C (1978 British ambient tape-loop track for wordless women's voices sustaining single long tones across independent cycles)**
   - **Verdict:** a family likeness only.
   - **Why:** It is the closest conceptual and vocal-texture relation to *Ebb*'s long hummed single notes separated by silences and to `remade`'s staggered overlapping two-voice dyads. Beyond that sustained wordless-voice aesthetic, Candidate C is an unpulsed static ambient tape-loop piece in `Db major / F minor` pentatonic with no marimba, no alto flute, no 5-against-9 grid, and no chord progression.

4. **Candidate D (1999 American film-score cue anchored by a woody low-to-mid marimba ostinato in G minor/Dorian and `6/4`)**
   - **Verdict:** a family likeness only.
   - **Why:** It is the closest modern film-music sound reference for a dry, low-register minor/Dorian marimba pulse. However, it uses a brisk syncopated `6/4` riff over a `Cm7–F` vamp with hand percussion and piano, has no humming voice or alto flute, omits any 5-against-9 phasing, and agrees on 0 pitches or repeating figures.

5. **Candidate E (traditional Scottish pentatonic song in C major, `4/4`, whose final cadence spells `C4–A3–A3–G3–C4`)**
   - **Verdict:** unlike.
   - **Why:** It is the nearest famous melodic pitch-sequence hit for the plain voice's four tones (`C4–A3–A3–G3`), appearing verbatim at the closing cadence of a universally known public-domain song. Yet it occurs in brisk major-key `4/4` resolving immediately up a fourth to `C4`, whereas *Ebb* sustains each hummed tone for 2.0 seconds with 1.6 seconds of rest over slow A-minor/Dorian harmony without resolving to `C4`, leaving zero audible likeness.

6. **Candidate F (`RISM 850816260/incipits/1.1.1`, 19th-century Italian concerto opening in `2/4` Largo)**
   - **Verdict:** unlike.
   - **Why:** Alongside Candidate S, it is the longest historical database match for *Ebb*'s alto flute, matching the first 7 intervals in transposition (`1–b3–5 | 1–b3–b6 | 1`) before diverging immediately on note 8. It is a public-domain 19th-century orchestral movement in `2/4` with different rhythm, harmony, and instrumentation, confirming only that rising `i -> VI` triads are standard tonal grammar.

---

## 5. What This Check Cannot Show

No search made here can cover several large bodies of music:

- **Modern copyrighted commercial music (roughly 1920s to the present):** RISM Online indexes mostly pre-1900 scores, the Hymn Tune Index covers historical English-language hymnody, Cantus Index covers medieval plainchant, and `abcnotation.com` covers traditional folk repertoire. Contemporary minimalist and post-minimalist chamber works, film and television scores, pop and rock songs, indie video game soundtracks, production-library beds, and commercial jingles are not indexed in any open symbolic melody engine; coverage of that century rests on musical knowledge and web text search.
- **Databases blocked by challenges, offline, or app-gated:** `Musipedia`, `Hymnary.org` melody search, `Folk Tune Finder`, `Traditional Tune Archive`, `Dutch Song Database`, `Themefinder`, `MIT ABC Tune Finder`, `Peachnote`, `FolkWiki`, `ABC Tune Search`, `Hooktheory`, and `Tunepal` could not be searched automatically.
- **Interior passages and accompaniment layers:** Incipit catalogues index piece openings (predominantly lead melodies), so a matching repeating marimba figure or background flute motif appearing partway through a movement would not surface there.
- **Literal spelling limits in `abcnotation.com`:** That search matches literal ABC characters rather than key- or metre-independent intervals, so transpositions or alternate note-length defaults not explicitly queried would be missed.
- **Audio-only, indie, improvised, and non-Western recordings:** Works never transcribed into symbolic notation or searchable web text cannot be checked by these tools.

After this check, anyone can be **very confident** that *Ebb* (in its plain, loop, hum, held, and remade forms) does not copy or closely resemble any well-known minimalist work, concert piece, film or television cue, pop or rock song, game soundtrack, lullaby, hymn, chant, or folk tune.
The plain voice's four notes are too simple and ubiquitous to belong to anyone, the remade first voice parts from every historical incipit by note 6, the marimba's five-pulse broken chords part from every historical incipit by note 8 (plain) or note 7 (remade), and the alto flute's rising triads part from every historical incipit by note 8 (plain) or note 7 (remade).
Overall confidence is **high (about 80 to 85 percent)**, with the unavoidable caveat that no open check can achieve 100 percent certainty against an obscure modern recording, indie release, or stock-library cue without commercial audio-fingerprinting or specialist clearance.

---

## Actionable Summary

**No — nothing in this music needs to be changed before the game is shown to anyone.**
The plain voice's four long hummed tones are far too simple and universal to belong to any one piece (they use only three pitches stepping slowly down over eighteen seconds, a pattern that occurs tens of thousands of times in historical music and even at the very end of one famous traditional song, though at a wholly different speed, harmony, and mood that no listener would confuse).
The remade two-voice variation drops steeply on its sixth note into an original shape found nowhere in the catalogues searched, the wooden flute's rising three-note answers are everyday chord shapes that diverge from every indexed tune as soon as the third chord arrives, and the low marimba's repeating five-pulse broken chords cycling against nine pulses place the piece in the general minimalist family of steady mallet pulses and wordless women's voices from the 1970s onward — a listener familiar with concert or film minimalism will hear the shared style, not any specific piece, and no rights holder has a reasonable basis to object.
I am **about 80 to 85 percent sure overall** — very sure as to well-known minimalist, concert, film, television, pop, rock, game, lullaby, hymn, chant, and folk music, while noting that no open online check can cover obscure modern recordings, stock-library tracks, or melody databases that block automated searching.
