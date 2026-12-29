# Musical Originality Check: Laying Out and Companion Sections

## 1. Exact Reading of the Score and Listening Check

### Tempo, Metre, and Key

The whole score runs on one clock of 150 pulses a minute (0.4 seconds per pulse).
One count is two pulses (0.8 seconds, or 75 counts a minute).
One bar of *Laying Out* lasts 11 counts, or 22 pulses (8.8 seconds).
The bar is grouped either `5+6` (sub-groups `3+2` and `3+3` counts, chord change at count 6) or `7+4` (sub-groups `3+2+2` and `2+2` counts, chord change at count 8).

The judged key is **A minor with a Dorian raised sixth (F#) on the third chord**.
The first two chords belong to A natural minor (A Aeolian).
The third and fourth chords shift to A Dorian by replacing F natural with F#.
All scale degrees below are given against A as `1`: `1 = A`, `2 = B`, `b3 = C`, `4 = D`, `5 = E`, `b6 = F`, `nat6 = F#`, `b7 = G`.
Parsons code uses `*` for the first note, `U` for up, `D` for down, and `R` for repeat.

### The Four-Chord Loop (`FIELDS_SEVEN`)

The four chords cycle under every section.
In `score/score.js`, `bass` is written one octave above the sounding bass note (`bass - 12`).

| Chord | Written bass (MIDI) | Sounding bass (MIDI) | `fig` pool (MIDI) | `pad` voicing (MIDI) | `'band'` organ chord (`ORGAN_CHORDS`) |
|---|---|---|---|---|---|
| `Am9` | A3 (57) | A2 (45) | E3 A3 C4 E4 G4 B4 (52 57 60 64 67 71) | A3 C4 E4 G4 B4 (57 60 64 67 71) | A3 C4 E4 B4 (57 60 64 71) |
| `Fmaj7` | F3 (53) | F2 (41) | F3 A3 C4 E4 A4 C5 (53 57 60 64 69 72) | F3 A3 C4 E4 (53 57 60 64) | F3 A3 C4 E4 (53 57 60 64) |
| `D6/9` | D3 (50) | D2 (38) | F#3 A3 B3 E4 F#4 A4 (54 57 59 64 66 69) | D3 F#3 A3 B3 E4 (50 54 57 59 64) | D3 F#3 A3 B3 E4 (50 54 57 59 64) |
| `G6/9` | G3 (55) | G2 (43) | G3 B3 D4 E4 A4 B4 (55 59 62 64 69 71) | G3 B3 D4 E4 A4 (55 59 62 64 69) | G3 B3 D4 E4 A4 (55 59 62 64 69) |

### (a) Laying Out Tune (`TUNE_SEVEN[0]`)

The tune uses 10 notes across two 11-count bars.
Its notes and rhythm are identical in both `5+6` and `7+4`.
In `5+6`, note 4 lands directly on the chord change at count 6.
In `7+4`, note 4 starts at count 6 and holds across the late chord change at count 8.

**Bar 1 (over `Am9` then `Fmaj7`)**
- MIDI: `76, 72, 71, 76, 72`
- Note names: `E5, C5, B4, E5, C5`
- Scale degrees (A minor): `5, b3, 2, 5, b3`
- Intervals (semitones): `-4, -1, +5, -4`
- Parsons code: `*DDUD`
- Rhythm (counts, 1-indexed): rest on count 1 (1 count); `E5` at count 2 (2 counts); `C5` at count 4 (1 count); `B4` at count 5 (1 count); `E5` at count 6 (3 counts); `C5` at count 9 (2 counts); rest on count 11 (1 count). Total: 11 counts.

**Bar 2 (over `D6/9` then `G6/9`)**
- MIDI: `78, 76, 74, 76, 71`
- Note names: `F#5, E5, D5, E5, B4`
- Scale degrees (A minor / Dorian): `nat6, 5, 4, 5, 2`
- Intervals (semitones): `-2, -2, +2, -5`
- Parsons code: `*DDUD`
- Rhythm (counts, 1-indexed): rest on count 1 (1 count); `F#5` at count 2 (2 counts); `E5` at count 4 (1 count); `D5` at count 5 (1 count); `E5` at count 6 (3 counts); `B4` at count 9 (2 counts); rest on count 11 (1 count). Total: 11 counts.

**Both Bars Combined (10 notes)**
- Note names: `E5, C5, B4, E5, C5 | F#5, E5, D5, E5, B4`
- Scale degrees (A minor / Dorian): `5, b3, 2, 5, b3 | nat6, 5, 4, 5, 2`
- Intervals (semitones): `-4, -1, +5, -4, +6, -2, -2, +2, -5`
- Parsons code: `*DDUDUDDUD`

### (b) Low Figure (`FIGURE`)

Each bar has 20 notes across 22 pulses (11 counts).
Every note lasts 0.5 counts (1 pulse), except two held notes per bar marked `*`, which last 1.0 count (2 pulses).
In `5+6`, the held notes fall at count 5.0 and count 11.0 (pulses 8 and 20, 0-based).
In `7+4`, the held notes fall at count 7.0 and count 11.0 (pulses 12 and 20, 0-based).
The bass and organ strike again at the start of each sub-group (`GROUPS`): counts `1, 4, 6, 9` in `5+6`, and counts `1, 4, 6, 8, 10` in `7+4`.

**Grouping `5+6` — Bar 1 (`Am9` for 5 counts, `Fmaj7` for 6 counts)**
- Note names: `A3, E4, B4, C5, B4, E4, A3, E4, E4* | F3, C4, A4, C5, A4, E4, F3, C4, E4, A4, E4*`
- MIDI: `57, 64, 71, 72, 71, 64, 57, 64, 64 | 53, 60, 69, 72, 69, 64, 53, 60, 64, 69, 64`
- Scale degrees (A minor): `1, 5, 2, b3, 2, 5, 1, 5, 5 | b6, b3, 1, b3, 1, 5, b6, b3, 5, 1, 5`
- Intervals (semitones): `+7, +7, +1, -1, -7, -7, +7, 0, -11, +7, +9, +3, -3, -5, -11, +7, +4, +5, -5`
- Parsons code: `*UUUDDDURDUUUDDDUUUD`
- Rhythm (counts): eight `0.5`s, one `1.0` | ten `0.5`s, one `1.0`. Total: `5 + 6 = 11` counts.

**Grouping `5+6` — Bar 2 (`D6/9` for 5 counts, `G6/9` for 6 counts)**
- Note names: `D3, A3, F#4, A4, F#4, E4, D3, A3, F#4* | G3, D4, A4, B4, A4, E4, G3, D4, G4, E4, D4*`
- MIDI: `50, 57, 66, 69, 66, 64, 50, 57, 66 | 55, 62, 69, 71, 69, 64, 55, 62, 67, 64, 62`
- Scale degrees (A minor / Dorian): `4, 1, nat6, 1, nat6, 5, 4, 1, nat6 | b7, 4, 1, 2, 1, 5, b7, 4, b7, 5, 4`
- Intervals (semitones): `+7, +9, +3, -3, -2, -14, +7, +9, -11, +7, +7, +2, -2, -5, -9, +7, +5, -3, -2`
- Parsons code: `*UUUDDDUUDUUUDDDUUDD`
- Combined `5+6` Parsons code (40 notes, boundary interval `-14`): `*UUUDDDURDUUUDDDUUUDDUUUDDDUUDUUUDDDUUDD`
- Rhythm (counts): eight `0.5`s, one `1.0` | ten `0.5`s, one `1.0`. Total: `5 + 6 = 11` counts.

**Grouping `7+4` — Bar 1 (`Am9` for 7 counts, `Fmaj7` for 4 counts)**
- Note names: `A3, E4, B4, C5, B4, E4, A3, E4, B4, E4, A3, E4, C5* | F3, C4, A4, E4, F3, C4, A4*`
- MIDI: `57, 64, 71, 72, 71, 64, 57, 64, 71, 64, 57, 64, 72 | 53, 60, 69, 64, 53, 60, 69`
- Scale degrees (A minor): `1, 5, 2, b3, 2, 5, 1, 5, 2, 5, 1, 5, b3 | b6, b3, 1, 5, b6, b3, 1`
- Intervals (semitones): `+7, +7, +1, -1, -7, -7, +7, +7, -7, -7, +7, +8, -19, +7, +9, -5, -11, +7, +9`
- Parsons code: `*UUUDDDUUDDUUDUUDDUU`
- Rhythm (counts): twelve `0.5`s, one `1.0` | six `0.5`s, one `1.0`. Total: `7 + 4 = 11` counts.

**Grouping `7+4` — Bar 2 (`D6/9` for 7 counts, `G6/9` for 4 counts)**
- Note names: `D3, A3, F#4, A4, F#4, E4, D3, A3, F#4, A3, D3, A3, F#4* | G3, D4, B4, E4, G3, D4, G4*`
- MIDI: `50, 57, 66, 69, 66, 64, 50, 57, 66, 57, 50, 57, 66 | 55, 62, 71, 64, 55, 62, 67`
- Scale degrees (A minor / Dorian): `4, 1, nat6, 1, nat6, 5, 4, 1, nat6, 1, 4, 1, nat6 | b7, 4, 2, 5, b7, 4, b7`
- Intervals (semitones): `+7, +9, +3, -3, -2, -14, +7, +9, -9, -7, +7, +9, -11, +7, +9, -7, -9, +7, +5`
- Parsons code: `*UUUDDDUUDDUUDUUDDUU`
- Combined `7+4` Parsons code (40 notes, boundary interval `-19`): `*UUUDDDUUDDUUDUUDDUUDUUUDDDUUDDUUDUUDDUU`
- Rhythm (counts): twelve `0.5`s, one `1.0` | six `0.5`s, one `1.0`. Total: `7 + 4 = 11` counts.

### (c) The Six Other Sections (`TUNE_SEVEN[1..6]`)

Each section cycles through all four chords (`Am9`, `Fmaj7`, `D6/9`, `G6/9`) once in its own pulse count per chord.

**1. Herring (`TUNE_SEVEN[1]`, clarinet, 13 pulses = 6.5 counts per chord)**
- MIDI: `72, 74, 76, 79 | 76, 74, 72 | 74, 71, 69, 76 | 74, 71, 69`
- Note names: `C5, D5, E5, G5 (r) | E5, D5, C5 (r) | D5, B4, A4, E5 (r) | D5, B4, A4 (r)`
- Scale degrees (A minor): `b3, 4, 5, b7 | 5, 4, b3 | 4, 2, 1, 5 | 4, 2, 1`
- Intervals (semitones): `+2, +2, +3, -3, -2, -2, +2, -3, -2, +7, -2, -3, -2`
- Parsons code: `*UUUDDDUDDUDDD`
- Rhythm (counts, `r` = rest): `1.5, 1.5, 1.5, 1.5, r0.5 | 3.0, 1.5, 1.5, r0.5 | 1.5, 1.5, 1.5, 1.5, r0.5 | 3.0, 1.5, 1.5, r0.5`. Total: 26.0 counts (52 pulses).

**2. Mooring — Noor (`TUNE_SEVEN[2]`, bass clarinet, 12 pulses = 6.0 counts per chord)**
- MIDI: `64, 67, 69 | 67, 64 | 66, 62, 57, 59 | 59, 67, 71`
- Note names: `E4, G4, A4 | G4, E4 | F#4, D4, A3, B3 | B3, G4, B4`
- Scale degrees (A minor / Dorian): `5, b7, 1 | b7, 5 | nat6, 4, 1, 2 | 2, b7, 2`
- Intervals (semitones): `+3, +2, -2, -3, +2, -4, -5, +2, 0, +8, +4`
- Parsons code: `*UUDDUDDURUU`
- Rhythm (counts): `1.5, 1.5, 3.0 | 3.0, 3.0 | 1.5, 1.5, 1.5, 1.5 | 1.5, 3.0, 1.5`. Total: 24.0 counts (48 pulses).

**3. Mooring — Piet (`TUNE_SEVEN[3]`, viola, 12 pulses = 6.0 counts per chord)**
- MIDI: `72, 74, 76 | 76, 72, 69 | 74, 78, 76 | 74, 76, 79`
- Note names: `C5, D5, E5 | E5, C5, A4 | D5, F#5, E5 | D5, E5, G5`
- Scale degrees (A minor / Dorian): `b3, 4, 5 | 5, b3, 1 | 4, nat6, 5 | 4, 5, b7`
- Intervals (semitones): `+2, +2, 0, -4, -3, +5, +4, -2, -2, +2, +3`
- Parsons code: `*UURDDUUDDUU`
- Rhythm (counts): twelve equal notes of `2.0` counts each. Total: 24.0 counts (48 pulses).

**4. Ebb (`TUNE_SEVEN[4]`, wordless voice, 9 pulses = 4.5 counts per chord)**
- MIDI: `81, 79 | 76 | 78, 76 | 74, 71`
- Note names: `A5, G5 (r) | E5 (r) | F#5, E5 (r) | D5, B4 (r)`
- Scale degrees (A minor / Dorian): `1, b7 | 5 | nat6, 5 | 4, 2`
- Intervals (semitones): `-2, -3, +2, -2, -2, -3`
- Parsons code: `*DDUDDD`
- Rhythm (counts): `1.5, 1.0, r2.0 | 2.5, r2.0 | 1.5, 1.0, r2.0 | 1.5, 1.0, r2.0`. Total: 18.0 counts (36 pulses).

**5. Reeds (`TUNE_SEVEN[5]`, marimba, 11 pulses = 5.5 counts per chord)**
- MIDI: `72, 76, 79, 76, 72, 71, 72, 76 | 76, 72, 69, 72, 76, 72, 69 | 74, 78, 76, 78, 76, 74, 71, 74 | 76, 74, 71, 74, 76, 74, 71`
- Note names: `C5, E5, G5, E5, C5, B4, C5, E5 | E5, C5, A4, C5, E5, C5, A4 (r) | D5, F#5, E5, F#5, E5, D5, B4, D5 | E5, D5, B4, D5, E5, D5, B4 (r)`
- Scale degrees (A minor / Dorian): `b3, 5, b7, 5, b3, 2, b3, 5 | 5, b3, 1, b3, 5, b3, 1 | 4, nat6, 5, nat6, 5, 4, 2, 4 | 5, 4, 2, 4, 5, 4, 2`
- Intervals (semitones): `+4, +3, -3, -4, -1, +1, +4, 0, -4, -3, +3, +4, -4, -3, +5, +4, -2, +2, -2, -2, -3, +3, +2, -2, -3, +3, +2, -2, -3`
- Parsons code: `*UUDDDUURDDUUDDUUDUDDDUUDDUUDD`
- Rhythm (counts): `0.5, 0.5, 1.0, 0.5, 0.5, 1.0, 0.5, 1.0 | 1.0, 0.5, 0.5, 1.0, 0.5, 0.5, 1.0, r0.5 | 0.5, 0.5, 1.0, 0.5, 0.5, 1.0, 0.5, 1.0 | 1.0, 0.5, 0.5, 1.0, 0.5, 0.5, 1.0, r0.5`. Total: 22.0 counts (44 pulses).

**6. The Holding (`TUNE_SEVEN[6]`, second organ, 10 pulses = 5.0 counts per chord)**
- MIDI: `76, 72, 71 | 72, 69 | 74, 71, 69 | 71, 67, 69`
- Note names: `E5, C5, B4 | C5, A4 | D5, B4, A4 | B4, G4, A4`
- Scale degrees (A minor): `5, b3, 2 | b3, 1 | 4, 2, 1 | 2, b7, 1`
- Intervals (semitones): `-4, -1, +1, -3, +5, -3, -2, +2, -4, +2`
- Parsons code: `*DDUDUDDUDU`
- Rhythm (counts): `2.5, 1.5, 1.0 | 2.5, 2.5 | 2.5, 1.5, 1.0 | 1.5, 1.0, 2.5`. Total: 20.0 counts (40 pulses).

### Listening Verification of the Two Recordings

Both MP3 files match `score/score.js` accurately in pitch, tempo, chord progression, and form.

- **`score/2-learning-it-BAND.mp3` (100.0 seconds, about 11 bars of 8.8 seconds):**
  The recording starts filtered and hazy in `7+4` grouping (bars 0 to 5, from 0:00.5 to 0:53.3).
  During the hazy opening, passing notes of the figure and tune are dropped by the memory filter, and the bass holds `A2` and `D2` late until count 8 (`F2` and `G2` arrive on pulse 14).
  At bar 6 (around 0:53), the piece switches to a quiet tuneless pair in `5+6` (bars 6 to 7), where the bass turns earlier at count 6 (pulse 10) and the crisp marimba figure stands out clearly.
  Bars 8 to 11 bring back the full clarinet melody (`E5-C5-B4-E5-C5 | F#5-E5-D5-E5-B4`) with viola and wordless voice bloom, matching `TUNE_SEVEN[0]` and `FIGURE['5+6']` note for note.
- **`score/5-whole-tune-BAND.mp3` (256.0 seconds):**
  This plays the full `'round'` plan twice through all seven sections (312 pulses = 124.8 seconds per pass, 625 pulses total, plus a decaying final `Am9` chord with a rolled `A3-E4-B4-C5` marimba arpeggio).
  Direct listening and spectral pitch checks confirm the exact opening notes of every section in order: Laying Out, Herring (`C5-D5-E5-G5`), Mooring-Noor (`E4-G4-A4`), Mooring-Piet (`C5-D5-E5`), Ebb (`A5-G5-E5`), Reeds (`C5-E5-G5-E5`), and The Holding (`E5-C5-B4-C5-A4`).
  On the second pass, Noor and Piet play simultaneously as a duet across both Mooring sections, and the clarinet doubles Ebb one octave lower (`A4-G4-E4`), exactly as written in `writtenChairs()` of `score/score.js`.

---

## 2. Comparisons from Musical Knowledge

Every existing piece below is referred to only by a neutral label.
The real titles, creators, years, and sources are kept in `names.md`.

### Pop and Rock Songs

- **Candidate A (1983 pop-rock hit song, muted guitar arpeggio):**
  This is the closest comparison to the **low figure** (`FIGURE`).
  In its second chord (`vi` minor add9, transposed to A minor), the guitar plays `A-E-B-E-C-B-E-B` (`1, 5, 2, 5, b3, 2, 5, 2`) in steady eighth notes.
  Laying Out's `FIGURE` opens `A3-E4-B4-C5-B4-E4` (`1, 5, 2, b3, 2, 5`) in steady pulses.
  They agree on the first **3 notes** (`1, 5, 2`, stacked fifths) in even rhythm and share the same 4-note `Am(add9)` pitch set, then part on note 4 (Candidate A drops back to `5` before hitting `b3`; Laying Out climbs straight to `b3`).
  Harmony differs (Candidate A is a major-key `I-vi-IV-V` loop, not minor `i-bVI-IV-bVII`).
  Metre differs (`4/4` versus `11/4`).
  The vocal melody has zero resemblance to Laying Out's tune.

- **Candidate J (1995 alternative-rock song in A minor, acoustic guitar arpeggio):**
  This opens with a steady eighth-note `Am` broken chord (`A-E-A-B-C-B-A-E`, degrees `1, 5, 1, 2, b3, 2, 1, 5`).
  It agrees with the low figure on only **2 opening notes** (`1, 5`) before diverging to `1` instead of `2`.
  Harmony (`Am-Em-C`) and metre (`4/4`) both differ.
  Its vocal melody does not match Laying Out.

### Minimal Music and Concert Music

- **Candidate B (1993 minimalist film piano piece in A minor, adapted from a 19th-century Scottish folk air):**
  Both pieces sit in A minor, use rolling broken-chord accompaniment, and touch `Am` and `F`.
  Candidate B opens with an `A-E` left-hand pulse and a flowing melody built on `A-B-C-B-A` and `E-C-B-A` cells.
  It agrees with Laying Out's tune on at most **3 consecutive scale degrees** (`5, b3, 2` inside a stepwise descent to `1`), never at the phrase opening and never in the same rhythm (`0` notes agree in rhythm).
  Candidate B uses compound `12/8` polymetre (`3/8` against `2/4`), never uses the Dorian `D6/9` chord or `F#5` lift, and has a continuous running rhythm rather than Laying Out's sparse held notes.

- **Candidate C (2001 minimalist film piano piece in E minor):**
  Both pieces share a restrained chamber-minimalist mood with a sparse melody over a pulsing arpeggio.
  Candidate C's chords are `Em-G-Bm-D` in `4/4` time.
  Its opening right-hand melody starts `2, b3, 2, 1` (`F#-G-F#-E` in E minor), sharing **0 opening notes** in scale degree or rhythm with Laying Out (`5, b3, 2, 5, b3`).
  Its left-hand arpeggio climbs `1-5-1-b3`, agreeing with Laying Out's low figure on only **2 opening notes** (`1, 5`).

- **Candidate F (1988 minimalist solo piano concert piece in E minor):**
  Candidate F moves slowly through `Em-Bm/D-C` in `4/4` with steady triplet accompaniment against duple melody notes.
  Its opening melody rises and hovers on `5-b6-5` and `b3-2-1`, agreeing on **0 opening notes** with Laying Out in scale degree or rhythm.
  Harmony and metre (`4/4`) both differ.

- **Candidate G (1976 minimalist chamber ensemble work for marimba, clarinets, piano, strings, and wordless voices):**
  The ensemble colour of Laying Out (marimba pulse, clarinet, bass clarinet, viola, keyboards, and wordless voice) comes straight from this minimalist chamber family.
  However, Candidate G is built on an 11-chord cycle of pulsing static patterns and phasing rather than a 4-chord minor-Dorian loop or an `11/4` song-like melody.
  There is **0 melodic or rhythmic overlap** at the note level.

- **Candidate Q (1962 jazz quartet piece in `11/4`) and Candidate R (1984 jazz-fusion ensemble piece in `22/8`):**
  These are two of the best-known published works in eleven-beat metre.
  Candidate Q groups `11/4` as `3+3+3+2` over a walking jazz bass in major/blues harmony.
  Candidate R groups `22/8` with Latin-influenced handclap accents and bright major-key diatonic harmony.
  Both share **0 opening notes** in melody, rhythm, or harmony with Laying Out.

### Film, Television, and Advertising Music

- **Candidate D (2010 minimalist orchestral film score cue in A minor / Dorian):**
  Candidate D uses a slow four-chord minor-Dorian loop (`Am-Em-G-D`), including the Dorian major `IV` chord (`D`), and builds slowly from sparse piano to strings.
  Its melody rests on single long roots and fifths (`A`, `E`, `B`, `D`), sharing at most **1 to 2 notes** with Laying Out and **0 notes** of Laying Out's `5-b3-2-5-b3` opening or rhythm.
  Metre (`4/4`) and chord order (`i-v-bVII-IV` vs `i-bVI-IV-bVII`) both differ.

- **Candidate E (2014 minimalist film score cue in A minor for organ and piano):**
  This shares A minor, an organ-and-keyboard texture, and a pulsing ostinato (`A-E-B-E-C-E-D-E`, scale degrees `1, 5, 2, 5, b3, 5, 4, 5`).
  Against Laying Out's low figure (`1, 5, 2, b3, 2, 5`), Candidate E agrees on the first **3 notes** (`1, 5, 2`), then diverges on note 4 by returning to `5`.
  Its chord loop (`Fmaj7-G6-Am-Em` in `3/4` time) has a different order, no Dorian `D` chord, and a completely different melody (**0 matching opening melody notes**).

- **Candidate H (1999 minimalist film piano cue in F minor, widely echoed in television and advertising):**
  Candidate H uses quiet piano dyads and wide slow intervals in `4/4` time (`Fm-Eb-Db-C` / minor modal shifts).
  It shares a sparse contemplative mood common to prestige television and commercials, but agrees on **0 opening notes** in scale degree, rhythm, harmony, or metre.

- **Candidate I (2000 minimalist film string cue in G minor, widely licensed in trailers and advertising):**
  Candidate I cycles minor chords (`Gm-Eb-Cm-D`) in `4/4` with a narrow repeating step figure (`1-2-b3-2-1` / `5-b3-2-1`).
  It agrees on **0 opening notes** of Laying Out's tune and has a different metre, harmony (harmonic minor `V` rather than Dorian `IV-bVII`), and driving ostinato rhythm.
  General advertising music often uses marimba-and-piano beds in `4/4` over `Am-F-C-G`, but none of those stock cues share Laying Out's `11/4` metre or Dorian `F#5` melodic turn.

- **Candidate K (2002 horror film guitar-and-orchestra cue in E minor):**
  Candidate K repeats a slow minor guitar arpeggio in `4/4` (`Em-C-G-B` / pedal bass) using `1-5-b3-2` fragments.
  Its chord loop, harmonic-minor cadence, `4/4` metre, and melody differ completely (**0 matching opening melody notes**).

### Game Music

- **Candidate L (2001 role-playing game solo piano theme in E minor):**
  Candidate L is a widely known slow minor-key game theme in `3/4` time.
  Its opening melody rises through an E-minor triad and falls stepwise (`E-G-B-E-F#-G-F#-E-D`, degrees `1, b3, 5, 1, 2, b3, 2, 1, b7`).
  It agrees on **0 opening notes** in scale degree or rhythm with Laying Out, uses a different chord progression, and stays in `3/4`.

### Folk Tunes and Hymns

- **Candidate M (traditional English Dorian folk ballad in `3/4`):**
  Transposed to A Dorian, Candidate M opens `A-A-E-E-B-C-B-A` (`1, 1, 5, 5, 2, b3, 2, 1`) and later rises to `F#` (`nat6`).
  It shares the Dorian colour (`Am` and `G` / `D`), but agrees on **0 opening notes** with Laying Out in scale degree, rhythm, or metre (`3/4` vs `11/4`).

- **Candidate N (16th-century English Dorian air in `6/8`, also widely sung as a Christmas hymn):**
  Transposed to A Dorian, Candidate N opens `A | C-D-E-F#-E-D-B | G-A-B-C-A` (`1 | b3, 4, 5, nat6, 5, 4, 2`).
  Its Bar 1 opening (`1-b3-4-5`) shares **0 notes** with Laying Out's Bar 1 (`5-b3-2-5-b3`).
  However, its Dorian descent `F#-E-D-B` (`nat6, 5, 4, 2`) closely resembles Laying Out's Bar 2 (`F#5-E5-D5-E5-B4`, `nat6, 5, 4, 5, 2`), sharing 4 of the 5 pitches in order (Laying Out inserts a return to `E5` before `B4`).
  Metre (`6/8` vs `11/4`), rhythm, and phrase opening are completely different.

- **Candidate O (15th-century French modal Advent hymn in Aeolian minor):**
  Transposed to A minor, Candidate O opens `A-C-E-E-E-D-F-E-D-C` (`1, b3, 5, 5, 5, 4, b6, 5, 4, b3`) in free `4/4` chant metre.
  It agrees on **0 opening notes** with Laying Out.
  Its opening climb `1-b3-5` has only a faint three-note contour overlap with section 3 (*Mooring — Piet*, `b3-4-5`).

- **Candidate P (17th-century French minor-key carol used as a hymn in `4/4`):**
  Transposed to A minor, Candidate P opens `A-B-C-D-E-E-E-D-E-F-E-D-C-B-A` (`1, 2, b3, 4, 5, 5, 5, 4, 5, b6, 5, 4, b3, 2, 1`).
  It agrees on **0 opening notes** with Laying Out.
  Its stepwise ascent `1-2-b3-4-5` overlaps briefly with section 1 (*Herring*, `b3-4-5-b7`) only on generic three-note scale motion.

### Brief Assessment of the Six Other Sections from Musical Knowledge

None of the six companion sections (`TUNE_SEVEN[1..6]`) resembles a distinct modern published song closely enough to cause recognition.
- **Herring (`b3-4-5-b7-5-4-b3`)** is a short minor-pentatonic arch over a `13`-pulse bar; the pentatonic climb-and-fall is too generic to identify any single tune, and the `13`-pulse phrasing makes it distinct.
- **Mooring — Noor (`5-b7-1-b7-5-nat6-4-1-2`)** and **Mooring — Piet (`b3-4-5-5-b3-1-4-nat6-5`)** use plain modal triad and scale steps in `12`-pulse bars.
- **Ebb (`1-b7-5-nat6-5-4-2`)** is a brief 7-note descending Dorian sigh separated by long rests across `9`-pulse bars.
- **Reeds** is a rapid marimba arpeggio pattern built directly out of chord tones (`C-E-G`, `A-C-E`, `D-F#-E`, `E-D-B`) in `11`-pulse bars.
- **The Holding (`5-b3-2-b3-1-4-2-1-2-b7-1`)** opens with an 8-note descending minor sequence (`E-C-B-C-A-D-B-A`) that is a standard Baroque harmonic formula, confirmed by the archive searches below.

---

## 3. Database and Web Searches

Every query sent, its exact text or URL, where it went, and its one-line result is recorded in `queries.md`.

### Web Searches

Targeted web searches were run for:
- Laying Out's note names (`"E C B E C" "F# E D"`, `"E5 C5 B4 E5 C5"`).
- Solfege in both la-based and do-based minor (`"mi do ti mi do"`, `"so me re so me"`, `"mi do ti mi do fi mi re"`).
- Scale degrees (`"5 b3 2 5 b3"`, `"5 3 2 5 3 6 5 4 5 2"`, `"3 1 7 3 1"`).
- Parsons code (`"*DDUDUDDUD"`, `"DDUDUDDUD"`).
- Chord loop and metre (`"Am" "F" "D" "G" "11/4"`, `"5+6"`, `"7+4"`, `"Am9 Fmaj7"`, `"i bVI IV bVII"`).
- Low figure (`"A E B C B E"`, `"A3 E4 B4 C5 B4 E4"`).

None of these returned a matching piece.
The chord-loop search confirmed `i-bVI-IV-bVII` as a standard modal vamp.
The `11/4` metre search returned known odd-metre jazz and rock pieces (including Candidates Q and R), none sharing the melody.
The low-figure search returned one unrelated progressive-metal mention of an `Am9` guitar arpeggio.

### Open Incipit and Melody Databases Searched via `curl`

Four databases answered open automated requests cleanly:

1. **RISM Online (`https://rism.online/search`, JSON-LD Plaine and Easie incipit search, over 1.5 million historical incipits):**
   - **Laying Out, both bars (10 notes, intervals):** `0` hits.
   - **Laying Out, first 6 notes crossing into F#5 (intervals):** `0` hits.
   - **Laying Out, Bar 1 only (5 notes, intervals):** `353` hits; **exact pitches (`E5-C5-B4-E5-C5`):** `47` hits.
     All 47 diverge on note 6.
     The closest opening match is **Candidate S** (`RISM 1001385954/incipits/1.1.1`), a late-16th or early-17th-century Dorian vocal madrigal (`2.''E 4C 2'B - / 2.''E 4C 2'B -`), which matches all 5 pitches in Dorian mode before resting and repeating `E-C-B`, then falling to `B-C-D-E`.
     Another exact-pitch match in A minor is **Candidate T** (`RISM 850501785/incipits/1.1.1`), a 1728 choral sacred canticle, where `E5-C5-B4-E5-C5` appears mid-phrase after five opening notes on `A` and diverges on note 6.
   - **Laying Out, F-natural counterfactual (testing `F5` instead of `F#5`):** 6 notes returned `6` hits, led by **Candidate V** (`RISM 211004584/incipits/1.1.1`), a 1709 D-minor sacred cantata (`5-b3-2-5-b3-b6`, diverging on note 7); 7 notes, 8 notes, and 10 notes all returned `0` hits.
   - **Laying Out, Bar 2 alone (5 notes, intervals):** `2,129` hits (a common stepwise turn and falling fourth).
   - **Laying Out, both bars (10 notes, up/down contour `*DDUDUDDUD`):** `22` hits, such as **Candidate W** (`RISM 700006818/incipits/1.1.1`), a 1597 lute song sharing only up/down direction with completely different intervals and rhythm.
   - **Low figure (`FIGURE` Bar 1):** first 6 notes (intervals) returned `0` hits; first 12 notes (contour) returned `0` hits; first 5 notes (intervals) returned `20` hits, notably **Candidate U** (`RISM 1001066559/incipits/1.2.1`), a 1959 harpsichord concerto opening with exact pitches `A3-E4-B4-C5-B4` in fast `3/4` sixteenth notes before diverging to `C5` on note 6.
   - **Six other sections (intervals and contour):**
     - *Herring*: first 10 notes returned `1` hit (**Candidate Y**, `RISM 500052489/incipits/1.1.1`, an 18th-century C-major sacred vocal setting in brisk `4/4` dotted rhythms); all 14 notes returned `0` hits (intervals) and `0` hits (contour).
     - *Mooring — Noor*: first 7 notes returned `6` hits (all unrelated rhythms); all 12 notes returned `0` hits.
     - *Mooring — Piet*: first 8 notes returned `0` hits.
     - *Ebb*: all 7 notes returned `22` hits (a generic 7-note descending minor-pentatonic/Dorian line, all in `2/4`, `3/4`, or `4/4` with different rhythms).
     - *Reeds*: first 8 notes returned `42` hits (a common broken triad); first 11 notes returned `0` hits.
     - *The Holding*: first 8 notes returned `16` hits, including **Candidate Z** (`RISM 450004751/incipits/1.2.1`, `RISM 1001031010/incipits/1.57.1`, and `RISM 806444232/incipits/1.1.1`), confirming the 8-note descending sequence is a common Baroque formula; all 11 notes returned `0` hits (intervals) and `4` hits (contour, all different intervals).

2. **Cantus Index (`https://cantusindex.org/searchmelody` and `/searchmelody-con`, Volpiano chant melody search):**
   - **Laying Out, Bar 1 (5 notes, transposed):** `0` melodies at the opening (`start=1`); `6` melodies (`mSTA145`, `mSTA198`, `mBAR042`, `mBAR007`, and two related entries) and `693` network concordances anywhere inside a chant.
   - **Laying Out, both bars diatonic (10 notes, transposed):** `0` melodies and `0` network concordances.
   - **Low figure (first 6 notes), Herring (first 10 notes), and The Holding (first 8 notes):** `0` melodies each.

3. **abcnotation.com (`https://abcnotation.com/searchTunes`, ~830,000 folk and traditional ABC files, literal string search):**
   - `"ecBec"` (Laying Out Bar 1): `1` hit — **Candidate X**, a 1984 French diatonic accordion waltz in `3/4` C major (unrelated metre, key, and genre; ABC text hidden for copyright).
   - `"fedeB"` (Laying Out Bar 2): `12` hits (short 5-note fragment inside unrelated British and Irish dances and airs).
   - `"e2 cB"` (4 notes with rhythm): `551` hits (generic 4-note cell); `"f2 ed e3"`: `16` hits (unrelated marches and reels).
   - `"11/4"`: `10` hits (none musically related).
   - `"AEBcBE"` (low figure) and `"cdegedc"` (Herring): `0` hits each.
   - `"ecBcA"` (The Holding, first 5 notes): `25` hits (generic 5-note cell in unrelated jigs, reels, and airs).

4. **The Session (`https://thesession.org/tunes/search`, JSON API):**
   - Returned `35` text/title matches for `E C B E C`.
   - Its public API searches tune titles and metadata only, not melody notes.

### Sites That Could Not Be Searched

Per instructions, any site that returned a JavaScript, cookie, or proof-of-work challenge was stopped immediately without trying to bypass it.

- **Blocked by automated challenges or firewall:**
  - `Musipedia` (`https://www.musipedia.org/`): HTTP 403 Cloudflare JavaScript and cookie challenge.
  - `Hymnary.org` (`https://hymnary.org/`): HTTP 403 Bunny Shield JavaScript proof-of-work challenge.
  - `Folk Tune Finder` (`https://www.folktunefinder.com/`): HTTP 403 Cloudflare JavaScript and cookie challenge.
  - `Traditional Tune Archive` (`https://tunearch.org/`): HTTP 403 Cloudflare block.
- **Requires browser session, cookies, or interactive JavaScript (no open GET melody endpoint):**
  - `ABC Tune Search` (`https://www.abctunesearch.com/`): requires session cookie, CSRF token, and JavaScript POST.
  - `Hooktheory` (`https://www.hooktheory.com/trends`): client-side JavaScript app without a public GET melody search.
  - `Trad Tune Explorer` (`https://thesession.tradtuneexplorer.com/`), `Melodiarium` (`https://melodiarium.zti.hu/en/`), and `Global Chant Database` (`http://globalchant.org/search.php`): interactive web forms without open stateless melody search parameters.
- **Offline, unreachable, or returning server errors:**
  - `Themefinder` (`https://www.themefinder.org/` and `http://www.themefinder.org/`): connection timed out; web searches confirm the legacy server is offline.
  - `Dutch Song Database` (`https://www.liederenbank.nl/`): connection refused on port 443.
  - `Tunepal` (`https://tunepal.org/`): connection timed out.
  - `MIT ABC Tune Finder` (`http://trillian.mit.edu/~jc/cgi/abc/tunefind`): returned HTTP 500 Internal Server Error on all 8 contour and music queries.
  - `Peachnote` (`https://www.peachnote.com/rest/api/v0/ngramCounts`): timed out on single-note queries and returned HTTP 500 on chord queries.

---

## 4. Verdicts on the Nearest Six Candidates

1. **Candidate S (`RISM 1001385954/incipits/1.1.1`, late-16th or early-17th-century Dorian vocal madrigal)**
   - **Verdict:** a family likeness only.
   - **Why:** It is the closest melodic incipit found in any database, sharing all 5 exact pitches of Laying Out Bar 1 (`E5-C5-B4-E5-C5`) in Dorian mode with a long-short-medium shape. However, it is a five-voice Renaissance madrigal in `4/4`, breaks after note 3 with a half-rest to repeat `E-C-B` literally, diverges completely on note 6 (`B-C-D-E` instead of lifting to `F#5`), and is over 400 years old in the public domain.

2. **Candidate A (1983 pop-rock hit song, muted guitar arpeggio)**
   - **Verdict:** a family likeness only.
   - **Why:** It is the closest recognizable pop match to the low figure (`FIGURE`). Both arpeggiate a stacked-fifth minor-add9 chord in steady eighth-note pulses and agree on the first 3 notes (`1, 5, 2`). They split on note 4, use different keys, progressions (`I-vi-IV-V` vs `i-bVI-IV-bVII`), metres (`4/4` vs `11/4`), and completely unrelated vocal melodies.

3. **Candidate B (1993 minimalist film piano piece in A minor)**
   - **Verdict:** a family likeness only.
   - **Why:** It shares the A-minor key, minimalist piano-and-arpeggio idiom, and brief `Am-F` gravity. It never agrees on Laying Out's opening melody or rhythm (overlapping by at most 3 common scale degrees `5-b3-2`), runs in fast `12/8` polymetre instead of slow `11/4`, and lacks the Dorian `D6/9` lift.

4. **Candidate E (2014 minimalist film score cue in A minor for organ and piano)**
   - **Verdict:** a family likeness only.
   - **Why:** It shares A minor, organ and keyboard colour, and an even-pulsed `1-5-2` ostinato opening (`A-E-B-E-C-E`). The ostinato diverges on note 4, the chords move in a different order without a Dorian `D` chord, the metre is `3/4`, and the melody does not match Laying Out at all.

5. **Candidate C (2001 minimalist film piano piece in E minor)**
   - **Verdict:** a family likeness only.
   - **Why:** A casual listener could place both in the same quiet European minimalist film family because of the sparse tune over a rolling broken chord. Note for note, however, they share 0 opening melody notes, use different rhythms and chord progressions, and sit in `4/4` versus `11/4`.

6. **Candidate U (`RISM 1001066559/incipits/1.2.1`, 1959 French harpsichord concerto movement)**
   - **Verdict:** unlike.
   - **Why:** It matches the exact first 5 pitches and octaves of Laying Out's low figure (`A3-E4-B4-C5-B4`), the longest exact-pitch match found for `FIGURE`. Even so, it races by in crisp `3/4` sixteenth notes, turns to `C5` instead of `E4` on note 6, has no chord loop or melody resembling Laying Out, and shares only a standard stacked-fifth `Am9` arpeggio.

---

## 5. What This Check Cannot Show

No search made here can cover several large areas of existing music:

- **Copyrighted modern commercial catalogues (roughly 1920s to the present):** RISM Online covers mostly pre-1900 historical scores and manuscripts, Cantus Index covers medieval chant, and `abcnotation.com` covers mostly traditional folk tunes. Modern pop, rock, jazz, minimalist concert scores, film and TV soundtracks, video game soundtracks, production-library tracks, and advertising jingles are not indexed in any open symbolic melody search engine.
- **Databases blocked by bot challenges or offline:** Hymn tunes behind `Hymnary.org`, crowdsourced pop and classical melodies behind `Musipedia`, contour folk indexes behind `Folk Tune Finder` and `Traditional Tune Archive`, and classical theme/score indexes at `Themefinder` and `Peachnote` could not be searched automatically.
- **Mid-piece hooks, choruses, and B-sections:** Incipit databases such as RISM index only the opening bars of movements. A matching melody that starts halfway through a song or film cue would not appear.
- **Un-notated, audio-only, indie, and non-Western music:** Recordings never transcribed into sheet music, ABC files, or PAE notation cannot be found by text or symbol search.
- **Transposed folk tunes in `abcnotation.com`:** That index matches exact ABC letter spelling rather than key-independent intervals or contour, so a folk tune written in a different key or rhythmic notation would not match a literal query.

After this check, anyone can be **highly confident** that *Laying Out* and its six companion sections do not copy a famous song, film theme, game theme, classical theme, medieval chant, or well-known folk tune.
One can also be **moderately to highly confident** that the opening 10-note melody and `11/4` rhythmic framing are legally safe, because the Dorian `F#5` turn after `E5-C5-B4-E5-C5` produced zero matches across more than 1.5 million historical incipits and the odd `5+6` / `7+4` metre separates it cleanly from `4/4` and `3/4` minimalist cousins.
No one can be **100 percent certain** against an obscure modern, indie, library, or commercial track without running an audio-fingerprint clearance or a professional musicologist search across commercial copyright databases.

---

## Actionable Summary

**No — nothing in this music needs to be changed before the game is shown to anyone.**
Neither the main tune of *Laying Out*, its repeating bass-and-marimba pattern, nor any of the six companion tunes matches a real published piece closely enough for a listener to say "that is X" or for a rights holder to raise a solid objection.
The nearest echoes are broad mood likenesses to quiet minimalist film music, a common three-note guitar-style arpeggio shape in the low pattern, and a four-hundred-year-old Renaissance choir opening that matches five notes before going its own way.
I am **about 80 to 85 percent sure overall** — very sure regarding well-known songs, film and game scores, classical works, and traditional tunes, while keeping in mind that no open online search can check obscure modern recordings, stock library music, or databases that block automated access.
