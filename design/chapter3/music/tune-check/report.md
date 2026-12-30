# Musical Originality Check: Mooring, Her Half (Version D)

## 1. Exact Reading of the Score and Listening Check

### Tempo, Metre, Key, and Scope

The section runs on the score's base clock of 150 pulses a minute (0.4 seconds per pulse).
Each dance count is two pulses (0.8 seconds, or 75 counts a minute).
The dance counts in threes of two-pulse counts, giving eight bars of 6 pulses each (48 pulses total, 19.2 seconds per round).
In standard notation, each 6-pulse bar is slow `3/4` at 75 quarter notes a minute, with eighth-note pulses (or a slow compound `6/8` pulse feel where notes group in `2+1` and `2+1` eighths).

The four-chord loop (`Am9`, `Fmaj7`, `D6/9`, `G6/9`, 12 pulses or two bars each) is common property and was checked in the earlier report, as was the unchanged 12-note chapter-four viola part (`piet_viola_for_chapter_four`).
Neither is re-checked here.

The judged key is **A minor with a Dorian raised sixth (`F#`) on the third chord (`D6/9`)**.
Bars 1 to 4 (`Am9` and `Fmaj7`) sit in A natural minor (Aeolian).
Bars 5 to 8 (`D6/9` and `G6/9`) shift to A Dorian by raising `F` to `F#`.
All scale degrees below use A as `1`: `1 = A`, `2 = B`, `b3 = C`, `4 = D`, `5 = E`, `b6 = F`, `nat6 = F#`, `b7 = G`.
For key-independent checking, relative-major degrees (C as `1`) are `6, 3, 5, 7, 3, 5, 6, 1, 4, 6, #4, 2, 6, 2, #4, 6, 7, 2, 7, 5, 5, 7, 2, 3`.
Parsons code uses `*` for the first note, `U` for up, `D` for down, and `R` for repeat.

### The French Horn Line (`mooring-D.json`, 24 Notes)

- **MIDI numbers:** `57, 64, 67, 59, 64, 67, 69, 60, 53, 57, 66, 62, 57, 50, 54, 57, 59, 62, 59, 55, 43, 59, 62, 64`
- **Note names:** `A3, E4, G4 | B3, E4, G4 | A4, C4 | F3, A3 | F#4, D4, A3, D3 | F#3, A3, B3 | D4, B3, G3, G2 | B3, D4, E4`
- **Scale degrees (A minor / Dorian):** `1, 5, b7 | 2, 5, b7 | 1, b3 | b6, 1 | nat6, 4, 1, 4 | nat6, 1, 2 | 4, 2, b7, b7 | 2, 4, 5`
- **Solfege (la-based minor):** `la, mi, so | ti, mi, so | la, do | fa, la | fi, re, la, re | fi, la, ti | re, ti, so, so | ti, re, mi`
- **Solfege (do-based minor):** `do, so, te | re, so, te | do, me | le, do | la, fa, do, fa | la, do, re | fa, re, te, te | re, fa, so`
- **Intervals (23 intervals in semitones):** `+7, +3, -8, +5, +3, +2, -9, -7, +4, +9, -4, -5, -7, +4, +3, +2, +3, -3, -4, -12, +16, +3, +2`
- **Parsons code (24 notes):** `*UUDUUUDDUUDDDUUUUDDDUUU`
- **Range:** `G2` (MIDI 43) to `A4` (MIDI 69), a span of 26 semitones (two octaves plus a major second).

#### Note-by-Note Rhythm in Pulses (0-Indexed, 48 Pulses Total)

| Bar | Chord | Start pulse | Length (pulses) | Rest after (pulses) | Note | MIDI | Scale degree | Interval from prior |
|---|---|---:|---:|---:|---|---:|---|---:|
| 1 | `Am9` | 0 | 2 | 0 | `A3` | 57 | `1` | — |
| 1 | `Am9` | 2 | 1 | 0 | `E4` | 64 | `5` | `+7` |
| 1 | `Am9` | 3 | 2 | 1 | `G4` | 67 | `b7` | `+3` |
| 2 | `Am9` | 6 | 2 | 0 | `B3` | 59 | `2` | `-8` |
| 2 | `Am9` | 8 | 1 | 0 | `E4` | 64 | `5` | `+5` |
| 2 | `Am9` | 9 | 2 | 1 | `G4` | 67 | `b7` | `+3` |
| 3 | `Fmaj7` | 12 | 2 | 1 | `A4` | 69 | `1` | `+2` |
| 3 | `Fmaj7` | 15 | 2 | 1 | `C4` | 60 | `b3` | `-9` |
| 4 | `Fmaj7` | 18 | 2 | 1 | `F3` | 53 | `b6` | `-7` |
| 4 | `Fmaj7` | 21 | 2 | 1 | `A3` | 57 | `1` | `+4` |
| 5 | `D6/9` | 24 | 2 | 0 | `F#4` | 66 | `nat6` | `+9` |
| 5 | `D6/9` | 26 | 1 | 0 | `D4` | 62 | `4` | `-4` |
| 5 | `D6/9` | 27 | 1 | 0 | `A3` | 57 | `1` | `-5` |
| 5 | `D6/9` | 28 | 2 | 0 | `D3` | 50 | `4` | `-7` |
| 6 | `D6/9` | 30 | 2 | 1 | `F#3` | 54 | `nat6` | `+4` |
| 6 | `D6/9` | 33 | 2 | 0 | `A3` | 57 | `1` | `+3` |
| 6 | `D6/9` | 35 | 1 | 0 | `B3` | 59 | `2` | `+2` |
| 7 | `G6/9` | 36 | 2 | 0 | `D4` | 62 | `4` | `+3` |
| 7 | `G6/9` | 38 | 1 | 0 | `B3` | 59 | `2` | `-3` |
| 7 | `G6/9` | 39 | 1 | 0 | `G3` | 55 | `b7` | `-4` |
| 7 | `G6/9` | 40 | 2 | 0 | `G2` | 43 | `b7` | `-12` |
| 8 | `G6/9` | 42 | 2 | 1 | `B3` | 59 | `2` | `+16` |
| 8 | `G6/9` | 45 | 2 | 0 | `D4` | 62 | `4` | `+3` |
| 8 | `G6/9` | 47 | 1 | 0 | `E4` | 64 | `5` | `+2` |

- **Pulse rhythm summary (`r` = rest):** `2, 1, 2, r1 | 2, 1, 2, r1 | 2, r1, 2, r1 | 2, r1, 2, r1 | 2, 1, 1, 2 | 2, r1, 2, 1 | 2, 1, 1, 2 | 2, r1, 2, 1`.
- **Knuckles track:** All 24 onset pulses (`0, 2, 3, 6, 8, 9, 12, 15, 18, 21, 24, 26, 27, 28, 30, 33, 35, 36, 38, 39, 40, 42, 45, 47`) match the horn starts exactly.
- **Organ accompaniment and dropouts:** The quiet organ plays chords on every barline: `Am9` (`A3, C4, E4, B4`) at pulses `0` and `6` (length 5 each); `Fmaj7` (`F3, A3, C4, E4`) at pulse `12` (length 2 only, stopping before pulse 14) and pulse `18` (length 5); `D6/9` (`D3, F#3, A3, B3, E4`) at pulse `24` (length 3 only, dropping out before `A3` and the low `D3` fall) and pulse `30` (length 5); `G6/9` (`G3, B3, D4, E4, A4`) at pulse `36` (length 3 only, dropping out before `G3` and the low `G2` fall) and pulse `42` (length 5).
- **Stage ending (`replace_from_pulse: 42`):** The pitches stay `B3, D4, E4` (`2, 4, 5`; intervals `+3, +2`; Parsons `*UU`), but the rhythm changes from `2, r1, 2, 1` to `2, r1, 1, 2` (`B3` at 42 for 2, rest at 44, `D4` at 45 for 1, `E4` at 46 for 2), while the organ holds `G6/9` for all 6 pulses (`42..47`).

### Listening Verification of Both Recordings

What is heard in both MP3 files matches `mooring-D.json` accurately in pitch, octave, rhythm, harmony, and form.

- **`mooring-D.mp3` (89.0 seconds):**
  - `0:00.0–0:19.2`: 24 wood knocks match every onset in `knuckles` on the 0.4-second pulse grid.
  - `0:20.4–1:18.0`: Three full 19.2-second passes of the French horn and organ (`0:20.4`, `0:39.6`, `0:58.8`). All 24 horn pitches match the JSON note for note, including the high `A4` peak at pulse 12 and the low drops to `D3` (pulse 28) and `G2` (pulse 40). Passes 1 and 2 play the looping bar 8 (`D4` length 2, `E4` length 1); pass 3 plays `stage_ending` (`D4` length 1 at pulse 45, `E4` length 2 at pulses 46–47 over the 6-pulse organ chord).
  - One detail to clarify about pulse 12: `A4` has written duration 2 pulses (0.8 s, the same length as the other quarter notes), not an extra-long hold, but because the organ stops with it after pulse 13 and pulse 14 is silent in both instruments, `A4` rings into real silence before `C4` enters bare on pulse 15. The organ dropouts under the two low falls (`D3` at pulse 28 and `G2` at pulse 40) are likewise clearly heard.
  - `1:20.4–1:26.8`: The opening two bars only (`A3-E4-G4, B3-E4-G4` over `Am9`, 6 notes, 12 pulses) play at three-quarters speed (~0.533 s per pulse, ~56.25 counts/min). It begins 0.4 seconds after `1:20.0` and stops before pulse 12's `A4`.
- **`piece-so-far-D.mp3` (60.0 seconds):**
  - Plays section 1 (*Laying Out*, `0:00.0–0:17.6`, 44 pulses) and section 2 (*Herring*, `0:17.6–0:38.4`, 52 pulses), then enters *Mooring, her half* cleanly at `0:38.4`.
  - From `0:38.4` to `0:57.6` (plus decay to `1:00.0`), it plays one pass of `mooring-D.json` note for note, finishing with `stage_ending` (`D4` at `0:56.4` for 1 pulse, `E4` at `0:56.8` for 2 pulses).

---

## 2. Comparisons from Musical Knowledge

Every existing piece below is given a neutral label only; real titles, creators, years, and sources are kept in `names.md`.

### Key Structural Features Tested

1. **Opening two bars and pulse 12 peak:** `A3-E4-G4 | B3-E4-G4 | A4` (`1-5-b7 | 2-5-b7 | 1`) in `2-1-2-r1` rhythm over static `Am9` moving to `Fmaj7` with silence on pulse 14 and a bare drop to `C4-F3-A3`. Its most recognizable trait is keeping the top dyad (`E4-G4`) fixed while stepping the low note up from `A3` to `B3`.
2. **Colour:** Solo French horn over quiet held organ chords in slow `3/4` (`75` counts/min).
3. **The two falls:** Descending major-triad arpeggios down into the low horn register — `F#4-D4-A3-D3` (`nat6-4-1-4`) at pulse 28 and `D4-B3-G3-G2` (`4-2-b7-b7`) at pulse 40 — both left exposed by organ dropouts.
4. **The stage ending (pulses 42–47):** `B3 (2), r(1), D4 (1), E4 (2)` (`2-4-5`, intervals `+3, +2`) over a sustained `G6/9` chord, ending unresolved on the sixth of `G` (the fifth of A minor).

### Film and Television Music

- **Candidate A (2014 science-fiction film score main theme in A minor for pipe organ and horns in `3/4`):**
  This is the single strongest modern colour and structural likeness.
  It shares A minor, slow `3/4` metre, organ-and-horn timbre, and a two-bar opening lift where the lower note steps up from `A` to `B` against a repeated upper `E` (`A-E-A-E | B-E-B-E | C-E-C-E | D-E`).
  Comparing note by note, however, only the first **2 opening notes** agree consecutively (`1, 5`, `A -> E`) before *Mooring* climbs up a minor third to `G4` (`b7`) in a syncopated `2-1-2-r1` rhythm while Candidate A rocks back to `A` in steady pulses (`0` notes match past note 2 in rhythm).
  Harmony differs (`Fmaj7-G6-Am-Em` Aeolian vs `Am9-Fmaj7-D6/9-G6/9` with Dorian `F#`), and from bar 3 onward (high `A4` peak, silence, bare `C4-F3-A3`, and plunging `D3`/`G2` triad drops) the two lines have nothing in common.
  A listener may feel the same modern organ-and-brass sound world, not the same tune.

- **Candidate C (1977 space-opera film cue for solo French horn over held chords in G minor, `4/4`):**
  This is the most famous solo French horn theme over quiet chords in film music, and it also brightens minor harmony with a Dorian major `IV` chord.
  Transposed to A minor, it opens `E | A-B-C-D-C-E` (`5 | 1-2-b3-4-b3-5`).
  It agrees on **0 opening notes** in scale degree or rhythm, runs in `4/4` rather than `3/4`, and moves mainly by step rather than wide fifths, minor thirds, and octave-plus drops.

- **Candidate Q (2001 fantasy film main theme in E minor, `3/8`):**
  It opens `B | E-G-F# | E-B | A | F#` (`5 | 1-b3-2 | 1-5 | 4 | 2`) in triple time.
  Against *Mooring*'s Bar 1 (`A3-E4-G4`, `+7, +3`), **0 opening notes** agree.
  Against Bar 2 (`B3-E4-G4`, `+5, +3`), the 3 pitches agree in rising order (a broken E-minor triad from its fifth), but in a different rhythm (`2-1-2` vs `1-3-1`) and diverging at once on the next note (`A4` up a tone vs `F#` down a semitone), in a different key and texture.

- **Candidate R (2002 space-opera film love theme in D minor, `6/8`, featuring horn and strings):**
  Opens `1-2-b3-5-4-b3-2-b3-1` (`D-E-F-A-G-F-E-F-D`) over `Dm-Bb-Gm-A`.
  Agrees on only **1 opening note** (`1`), with different contour, rhythm, and harmony.

- **Candidate S (2001–2003 fantasy film trilogy horn themes in D minor / Dorian, `4/4`):**
  One theme opens `1-2-b3-5-4-b3-1` (**1 opening note**); the brass fanfare theme opens `1-5-4-b3-4-5` (**2 opening notes**, `1-5`, then falls to `4` instead of rising to `b7`).
  Both are in `4/4` with different rhythms and harmonies.

- **Candidate T (2011 fantasy television main title in C minor, `3/4` or `6/8`, cello and horns):**
  Opens `5-1-b3-4-5-1-b3-4-2` (`G-C-Eb-F-G-C-Eb-F-D`) over `Cm-Gm/Bb-Ab-Eb`.
  Shares minor triple metre and brooding brass colour, but agrees on **0 opening notes** in scale degree or rhythm.

- **Candidate U (1993 science-fiction television theme in A minor, `4/4`):**
  Opens `A-E-D-E-G-E | A-E-D-E-A-E` (`1-5-4-5-b7-5`) in even quarter notes.
  Agrees on the first **2 opening notes** (`1-5`), then falls to `4` instead of climbing to `b7`, in `4/4` with completely different rhythm, sound, and harmony.

- **Candidate V (1981 British period television theme for solo brass and strings in C major, `4/4`; and 1979 British espionage television closing theme for voice, solo trumpet, and organ):**
  Both are famous television pairings of lonely solo brass with strings or organ.
  Neither is in `3/4` A minor, and both agree on **0 opening notes** in scale degree, rhythm, or harmony.

- **Candidate W (1972 crime film waltz for solo trumpet in C minor, `3/4`):**
  Opens `5-1-b3-2-1-b3-1-2-1-b6-b7-5` in `3/4` minor with solo brass.
  Agrees on **0 opening notes** in scale degree or rhythm.

### Concert Music

- **Candidate D (1842 Romantic concert nocturne for solo French horn over held low winds in E major, `3/4`):**
  One of the classic concert models for a quiet solo French horn over held chords in slow `3/4`.
  It opens `B3-G#4 | F#4-E4 | E4-D#4-E4 | B3` (`5-3 | 2-1 | 1-7-1 | 5`) in bright E major.
  Agrees on **0 opening notes** in scale degree or rhythm, with wholly different harmony and mood.

- **Candidate E (1943 British concert song-cycle prologue and epilogue for solo natural horn, free metre):**
  Played on open natural harmonics (`1, 5, 1, 3, 5, b7, 1`) with sweeping triad drops into the low register.
  It is a strong idiomatic cousin for *Mooring*'s open fifths, flat seventh (`b7`), and plunging major-triad falls (`F#4-D4-A3-D3` and `D4-B3-G3-G2`), which are classic horn-call writing.
  However, it has no organ, no `3/4` pulse, no chord loop, and **0 matching opening melody phrase**.

- **Candidate G (1888 Romantic symphony slow movement for solo French horn over sustained low strings in D major, `12/8`):**
  Famous solo horn over organ-like warm low strings in slow triple subdivisions.
  In D major (`5-3-2-1...` lyrical arch from a low dominant pickup), it agrees on **0 opening notes** in scale degree, rhythm, or harmony.

- **Candidate H (1899/1910 French orchestral miniature for solo French horn over quiet held chords in G major, `4/4`):**
  Opens `3-4-5-2-3-1` (`B-C-D-A-B-G`) in `4/4` major.
  Agrees on **0 opening notes** in scale degree, rhythm, or metre.

- **Candidate I (1914–16 British orchestral suite slow movement opening with solo French horn in E-flat major, `4/4`):**
  Opens with a quiet solo horn rising a fifth before moving by half step (`C-G-Ab-Db` sounding against E-flat/modal woodwind chords) in slow `4/4`.
  Agrees on at most **2 opening intervals** (a single rising fifth), then parts immediately on note 3 (`+1` vs `+3`), with different metre, key, and continuation.

- **Candidate J (1874 French concert romance for solo French horn and organ or orchestra in F major, `3/4`):**
  Directly pairs solo horn with organ or orchestra in `3/4`.
  Opens with a flowing F-major triad line (`5-1-3-2-1`), agreeing on **0 opening notes** in scale degree, rhythm, or harmony.

- **Candidate K (1943 British symphony opening with modal horns over a held low C pedal):**
  Uses quiet modal horn calls (`D-G-B` / `D-A-F#`) suspended over a static low note.
  Shares the open modal horn colour, but agrees on **0 opening notes** in scale degree, rhythm, or chord progression.

- **Candidate L (1902 late-Romantic symphony scherzo with solo horn obligato in D major, `3/4`) and Candidate M (1874 late-Romantic symphony opening for solo horn over tremolo in E-flat major, `2/2`):**
  Candidate L uses wide `3/4` descending D-major horn arpeggios (`A-F#-D-A`) analogous to *Mooring*'s Bar 5 fall (`F#4-D4-A3-D3`), which is a standard horn triad figure rather than a specific melodic match (**0 opening notes** match *Mooring* Bar 1).
  Candidate M opens with falling fifths (`1-5-1-5-b6-5`), agreeing on **0 opening intervals**.

- **Candidate N (1958 neo-Baroque adagio for pipe organ and strings in G minor, `3/4`):**
  Pairs pipe organ with slow minor `3/4` melancholy.
  Its melody (`5-1-2-b3-2-1-7-1`) agrees on **0 opening notes** in scale degree, rhythm, or chord loop.

### Minimal Music

- **Candidate O (1982 minimalist film score for organ and low brass in D minor and A minor, `4/4`):**
  Shares the stark organ-and-brass palette in minor keys, but moves in `4/4` block progressions (`Dm-C-Bb-A` / `Am-C-F-G`) with **0 melodic overlap**.
- **Candidate P (2011 ambient chamber work for slow solo French horn over quiet held drones):**
  Shares the hushed solo-horn-over-held-chords atmosphere, with **0 melodic or rhythmic overlap**.

### Pop and Rock Songs

- **Candidate X (1964 British rock ballad in A minor, `6/8`, with organ):**
  Shares A minor, triple subdivisions (`6/8`), organ colour, and an `Am / F / D` chord palette including the Dorian `D` chord.
  Its opening melody (`A-C-D-E-A-G-E`, `1-b3-4-5-1-b7-5`) agrees on only **1 opening note** (`1`) before climbing stepwise instead of leaping `1-5-b7`, and the rhythm and phrase shape are completely different.
- **Candidate Y (1975 progressive-rock suite opening in G minor, `6/8`, organ/synth pad and sparse motif):**
  Shares slow triple minor organ-pad atmosphere and Dorian colour, but its four-note motif (`b3-b7-1-nat6`) agrees on **0 opening notes**.
- **Candidate Z (1969 British rock song with solo French horn introduction in C major, `4/4`):**
  Famous solo horn pop opening (`5-6-5-3-5-6-1`), agreeing on **0 opening notes** in scale degree, metre, or harmony.
- **Candidate AA (2012 indie pop-rock track returned by web search for `"A E G" "B E G" "A"`):**
  Only an unrelated major-key descending-bass chord accompaniment (`C-E-G / B-E-G / A-E-G`) in `4/4`; **0 melodic resemblance**.

### Folk Tunes and Hymns

- **Candidate F (traditional Irish `9/8` slip jig in E minor, found in `abcnotation.com`):**
  Opens `B2E G2E F3 | B2E G2E FED` (`5-1-b3-1-2`).
  Shares **0 opening notes** with Bar 1 (`A3-E4-G4`), but matches **Bar 2** (`B3 (2), E4 (1), G4 (2)`) on 3 pitches and `2-1-2` rhythm before diverging immediately on note 4 (`E` vs `A4`), in a fast `9/8` dance rather than slow `3/4`.
- **Candidate AB (traditional English `6/8` ritual dance in E minor, found in `abcnotation.com`):**
  Opens `B2 e G2 e | B2 e G2 e`, touching `B-E-G` in `6/8` but leaping *down* from `E` to `G` rather than up, with **0 opening match** to Bar 1.
- **Candidate AC (traditional English Dorian ballad in `3/4` and 16th-century English Dorian air in `6/8`):**
  Both share Dorian minor colour and triple metre, but open `1-1-5-5-2-b3-2-1` and `1-b3-4-5-nat6-5-4-2` respectively (**1 opening note** each).
- **Hymns:** Neither well-known minor/modal hymns nor the 17,500+ English-language hymns searched in the Hymn Tune Index below match *Mooring*'s `1-5-b7 | 2-5-b7 | 1` opening.

### Brass Band Music and Advertising

- **Candidate AD (1928 British brass-band suite slow movement in F minor):**
  Quiet minor-key brass melody using rising fifths; different metre, chord structure, and melody (**0 opening match** beyond an isolated fifth).
- **Candidate AE (1893 symphony slow movement famous in a 1973 British television bread commercial for solo brass, `4/4` major) and Candidate AF (1899 British orchestral variation common in brass bands and advertising, `3/4` E-flat major):**
  Both are iconic solo-brass/chorale sounds in public memory, and both agree on **0 opening notes** in scale degree, rhythm, or minor/Dorian harmony.
- **Candidate AG (traditional military bugle calls built on open major triads):**
  Loosely related only to the open major-triad idiom of *Mooring*'s two falls (`F#4-D4-A3-D3` and `D4-B3-G3-G2`) and the three-note rising ending (`B3-D4-E4`); **0 opening notes** agree and neither call uses `2-4-5` (`m3 + M2`) as its closing cadence.

### Game Music

- **Candidate AH (2011 action role-playing game boss theme in A minor, `3/4`, for piano):**
  Shares A minor and `3/4`, opening `E-A-B | E-A-B | C-B-A` (`5-1-2 | 5-1-2 | b3-2-1`) in steady quarter notes.
  Agrees on **0 opening notes** in scale degree or rhythm.
- **Candidate AI (2002 and 2011 fantasy role-playing game orchestral themes featuring horns):**
  The `3/4` minor theme opens `1-2-b3 | b3-4-5 | 5-b7-4 | b3-2-1` (**1 opening note**); the A-minor solo horn theme is in `4/4` with a lyrical stepwise arc (**0 matching opening phrase**).
- **Candidate AJ (2019 narrative role-playing game opening cue for solo horn over ambient chords):**
  Lonely horn colour over held harmony, but in D major / B minor (`1-3-5-6`) in `4/4` (**0 opening notes**).
- **Candidate AK (1998 adventure game `3/4` minor ocarina waltz and 2001 role-playing game `3/4` minor piano theme):**
  Open `1-b3-1` and `1-b3-5-1` respectively (**1 opening note** each).

### Note on the Stage Ending (`B3, r, D4, E4`)

The three-note stage ending (`B3` for 2, rest 1, `D4` for 1, `E4` for 2 over held `G6/9`; intervals `+3, +2`, degrees `2-4-5`) is a brief, generic pentatonic rising turn.
It does not quote any recognizable cadence, fanfare, jingle, or chime.

---

## 3. Database and Web Searches

Every query sent, its exact text or URL, where it went, and its one-line result is recorded in `queries.md`.

### Web Searches

Targeted web searches were run for:
- Note names and scientific pitch strings (`"A E G B E G A"`, `"A E G" "B E G" "A"`, `"A3 E4 G4"`, `"B3 E4 G4"`, `"F#4 D4 A3 D3"`, `"D4 B3 G3 G2"`, `"F# D A D" "D B G G"`, `"B D E"`).
- Solfege and scale degrees across minor and relative modes (`"la mi so ti mi so la"`, `"do so te re so te do"`, `"1 5 b7 2 5 b7 1"`, `"6 3 5 7 3 5 6"`, `"1 5 7 2 5 7 1"`, `"4 1 3 5 1 3 4"`).
- Parsons code (`"UUDUUUDDUUDD"`, `"*UUDUUUDDUUD"`, `"UUDUUUD"`).
- Solo French horn and organ slow triple-metre repertoire and factual verification of specific candidates.

No web search found a melody matching *Mooring, her half*.
`"A E G" "B E G" "A"` returned only Candidate AA (an unrelated chord-accompaniment transcription).
`"F# D A D" "D B G G"` returned only generic open-tuning arpeggios and fiddle-tune chord tags.

### Open Incipit and Melody Databases Searched via `curl`

Six open endpoints answered automated requests cleanly:

1. **RISM Online (`https://rism.online/search`, JSON-LD Plaine and Easie incipit search, over 1.5 million historical incipits):**
   - **Full 24-note line (intervals and contour):** `0` hits each.
   - **First 10 notes (intervals):** `0` hits; **(contour):** `37` hits (e.g., `RISM 464112084/incipits/1.1.1`, an anonymous 19th-century B-flat major `6/8` folksong matching up/down direction only with different intervals); **first 14 notes (contour):** `0` hits.
   - **First 7 notes, crossing into pulse 12 `A4` (`A3-E4-G4-B3-E4-G4-A4`, intervals):** `0` hits.
   - **First 6 notes, Bars 1–2 (`A3-E4-G4-B3-E4-G4`, intervals):** `1` hit — **Candidate B** (`RISM 402000484/incipits/1.5.1`), a 19th-century Swiss solo piano study in D major `6/8` (`{8'DFA}.../{'EB''D'FB''D}{C'AGAGE}`), where the transposed 6-note sequence occurs in brisk `6/8` eighth notes in bar 4 and immediately drops a semitone on note 7. **Exact pitches (6 notes):** `0` hits.
   - **First 4 notes (`A3-E4-G4-B3`, intervals):** `43` hits (such as `RISM 410006533/incipits/1.1.1`, a 20th-century Swiss clarinet piece in `3/4` that diverges immediately on note 5); **exact pitches (4 notes):** `1` hit (`RISM 455021484/incipits/1.1.1`, an 18th-century German organ piece in A minor `4/4` that matches mid-phrase across a clef change and diverges on note 5).
   - **Bars 2–3 (`B3-E4-G4-A4-C4`, intervals):** `11` hits (e.g., `RISM 858000130/incipits/1.37.1`, an 18th-century Italian accompanied recitative in `4/4`); adding `F3-A3` (7 notes) returned `0` hits.
   - **Bar 3–4 (`A4-C4-F3-A3`, intervals):** `46` hits (a standard descending/ascending F-major triad); adding `F#4` (5 notes) returned `0` hits.
   - **Bar 5 fall (`F#4-D4-A3-D3`, intervals):** `570` hits (standard descending major triad); **Bars 5–6 (`F#4-D4-A3-D3-F#3-A3-B3`, 7 notes, intervals):** `1` hit (`RISM 1001229548/incipits/1.1.1`, a 19th-century German flute study in G major `2/4` in rapid running figuration); extending into Bar 7 (10 notes) returned `0` hits.
   - **Bar 7 fall (`D4-B3-G3-G2`, intervals):** `641` hits (standard descending triad + octave drop); extending through Bar 8 (`D4-B3-G3-G2-B3-D4-E4`, 7 notes) returned `0` hits; the 4-note jump-and-ending (`G2-B3-D4-E4`, intervals) returned `26` hits (all unrelated arpeggios).

2. **The Hymn Tune Index (`https://hymntune.library.illinois.edu/api/tunes/`, over 17,500 English-language hymn tunes indexed by scale-degree incipit and Parsons code):**
   - **Scale-degree incipit (`choice=8`):** Opening 6 notes across all five plausible tonal readings (`157257`, `635735`, `261361`, `413513`, `524624`), opening 7 notes (`1572571`), and the `D6/9` (`6414612`) and `G6/9` (`4277245`) phrases all returned `0` hits.
   - **Opening 4 notes (`1572`, starts-with):** `1` hit (`HTI 7987`), which drops *down* to `5` instead of rising and diverges immediately.
   - **Parsons code (`choice=10`, spaced in 5-character groups):** `*UUDUU U` (7 notes) returned `128` hits; `*UUDUU UDDUU` (11 notes) returned `2` hits (`HTI 908` and `HTI 685`, major-key stepwise/triadic tunes sharing only up/down direction); `*UUDUU UDDUU D` (12 notes) returned `1` hit; `*UUDUU UDDUU DD` (13 notes) returned `0` hits.

3. **Cantus Index (`https://cantusindex.org/searchmelody` and `/searchmelody-con`, Volpiano chant melody search):**
   - Opening 4 notes (`1-a-e-g-b`), 6 notes (`1-a-e-g-b-e-g`), 7 notes (`1-a-e-g-b-e-g-h`), and 10 notes (`1-h-m-o-j-m-o-p-k-f-h`), all searched transposed anywhere in a chant, returned `0` melodies and `0` network concordances.
   - Sanity check on the generic Bar 7 descending triad (`1-d-b-9-9`) returned `799` melodies and `28,804` network concordances, confirming the endpoint worked normally.

4. **Dutch Song Database (`https://www.liederenbank.nl/searchmusic/piano.php`, ranked melodic similarity across historical and folk songs):**
   - Queried with LilyPond notation and rhythm for the opening 6, 7, and 10 notes, plus the `D6/9` and `G6/9` phrases.
   - This engine always returns a ranked nearest-neighbour list even when no close match exists; the top-ranked entries (`NLB137529`, `NLB204244`, `NLB4897`, all 17th- and 18th-century Dutch songs and variations) are musically unrelated distant neighbours.

5. **`abcnotation.com` (`https://abcnotation.com/searchTunes`, ~830,000 folk and traditional ABC files, literal string search):**
   - 6- and 7-note opening strings across keys (`"AegBeg"`, `"AegBega"`, `"AEGBEGA"`, `"A,EGB,EG"`, `"A2 E G2 B2 E G2"`, `"DAcEAc"`, `"EBdFBd"`, `"GdfAdf"`, `"CGBDGB"`) all returned `0` exact matches.
   - Short 3-note cells with rhythm (`"A2 E G2"`: 24 hits; `"A2EG2"`: 6 hits; `"B2 E G2"`: 45 hits, including Candidate AB; `"B2EG2"`: 18 hits, including Candidate F; `"D2 A c2"`: 9 hits; `"E2 B d2"`: 22 hits; `"G2 d f2"`: 12 hits) matched only generic 3-note fragments in unrelated dances and airs.
   - The descending `D` triad (`"fdAD"`: 3,039 hits; `"f d A D"`: 14 hits; `"f2 d A D2"`: 1 hit) and `G` triad (`"dBGG"`: 270 hits; `"d2 B G G,2"`: 0 exact hits; `"d B G G,"`: 0 exact hits) confirm that isolated 4-note major triads are commonplace while the full line is absent.
   - The 3-note bar-8 cell (`"B2 d2 e"`: 304 hits) is a generic stepwise/triadic fragment in unrelated folk dances.

6. **The Session (`https://thesession.org/tunes/search`, JSON API):**
   - Returned `2` title matches for `A E G B E G`; its public API searches titles and metadata only, not melody notes.

### Sites That Could Not Be Searched

Per instructions, every site returning a JavaScript, cookie, or puzzle challenge was stopped immediately without attempting to bypass it.

- **Blocked by automated challenges:**
  - `Musipedia` (`https://www.musipedia.org/`): HTTP 403 Cloudflare JavaScript/cookie challenge.
  - `Hymnary.org` (`https://hymnary.org/`): HTTP 403 Bunny Shield challenge.
  - `Folk Tune Finder` (`https://www.folktunefinder.com/`): HTTP 403 Cloudflare JavaScript/cookie challenge.
  - `Traditional Tune Archive` (`https://tunearch.org/`): HTTP 403 Cloudflare JavaScript/cookie challenge.
- **Requires browser session, cookies, or interactive client-side app (no open stateless GET melody endpoint):**
  - `ABC Tune Search` (`https://www.abctunesearch.com/`): CSRF-token and cookie-gated POST form.
  - `Hooktheory` (`https://www.hooktheory.com/trends`): client-side JavaScript web app without an open GET melody endpoint.
  - `Tunepal` (`https://tunepal.org/`): client-side AngularJS web app without an open stateless melody GET endpoint.
- **Offline, unreachable, or returning server errors:**
  - `Themefinder` (`https://www.themefinder.org/` and `http://www.themefinder.org/`): connection timed out.
  - `MIT ABC Tune Finder` (`http://trillian.mit.edu/~jc/cgi/abc/tunefind`): HTTP 500 Internal Server Error.
  - `Peachnote` (`https://www.peachnote.com/rest/api/v0/ngramCounts`): HTTP 500 Server Error.
  - `FolkWiki` (`https://www.folkwiki.se/`): connection refused.

---

## 4. Verdicts on the Nearest Six Candidates

1. **Candidate A (2014 science-fiction film score main theme in A minor for pipe organ and horns in `3/4`)**
   - **Verdict:** a family likeness only.
   - **Why:** This is the nearest modern colour and structural echo a listener might notice. Both pieces sit in A minor, move in slow `3/4`, pair organ chords with horns, and step a lower voice from `A` to `B` against a repeated `E` across the first two bars. Note for note, however, they agree on only 2 consecutive opening notes (`A -> E`) before *Mooring* rises to `G4` in a syncopated `2-1-2-r1` rhythm while Candidate A oscillates back to `A` in steady pulses; their chord progressions, Dorian `F#` turn, silences, and low-register drops are completely different.

2. **Candidate B (`RISM 402000484/incipits/1.5.1`, 19th-century Swiss piano study in D major, `6/8`)**
   - **Verdict:** unlike.
   - **Why:** It is the sole match across more than 1.5 million RISM incipits for the exact 6-note opening interval sequence (`+7, +3, -8, +5, +3`). Even so, the match happens mid-phrase in bar 4 of a brisk D-major solo piano study in steady `6/8` eighth notes, turns down by a semitone on note 7 instead of rising to `A4`, shares none of the harmony, colour, or form, and is in the public domain.

3. **Candidate C (1977 space-opera film score cue for solo French horn over held chords in G minor, `4/4`)**
   - **Verdict:** a family likeness only.
   - **Why:** It is the best-known film example of a lonely solo French horn over quiet sustained chords with a minor-to-Dorian-major-`IV` lift. Melodically and rhythmically it is wholly distinct, sharing 0 opening notes in scale degree or rhythm and moving in `4/4` stepwise phrasing rather than `3/4` leaping calls and deep falls.

4. **Candidate D (1842 Romantic concert nocturne for solo French horn over held low winds in E major, `3/4`)**
   - **Verdict:** a family likeness only.
   - **Why:** It is the textbook concert model for a quiet solo French horn singing over held low chords in slow `3/4`. Beyond that texture and metre, it is in bright E major, opens `5-3-2-1-1-7-1-5` (0 opening notes in common), and has none of *Mooring*'s modal ambiguity, silences, or low-register drops.

5. **Candidate E (1943 British concert song-cycle prologue and epilogue for solo natural horn, free metre)**
   - **Verdict:** a family likeness only.
   - **Why:** Its valveless open-harmonic writing produces the same flat-seventh colour and plunging major-triad drops into the low register heard in *Mooring*'s bars 5 and 7 (`F#4-D4-A3-D3` and `D4-B3-G3-G2`). That likeness reflects shared horn idiom rather than shared melody: Candidate E has no organ, no `3/4` pulse, no chord cycle, and 0 matching opening melody phrase.

6. **Candidate F (traditional Irish `9/8` slip jig in E minor, from `abcnotation.com` search `"B2EG2"`)**
   - **Verdict:** unlike.
   - **Why:** It is the closest folk-index hit on rhythm and pitch combined, matching Bar 2 (`B3-E4-G4`, `2-1-2`) on 3 notes. It does not match Bar 1 (`A3-E4-G4`) at all, splits immediately on the 4th note, runs as a brisk `9/8` dance in E minor, and is traditional public-domain material.

---

## 5. What This Check Cannot Show

No search done here can cover several large bodies of music:

- **Modern copyrighted commercial catalogues (roughly 1920s to the present):** RISM Online covers mostly pre-1900 scores, the Hymn Tune Index covers historical English-language hymnody, Cantus Index covers medieval chant, the Dutch Song Database covers mainly Dutch historical and folk repertoire, and `abcnotation.com` covers traditional folk tunes. Modern film and television cues, contemporary concert and minimalist scores, pop and rock songs, video game soundtracks, modern brass-band contest pieces, production-library tracks, and advertising jingles are not indexed in any open symbolic melody search engine.
- **Databases blocked by challenges or offline:** Crowdsourced pop and classical melodies behind `Musipedia`, modern hymnody behind `Hymnary.org`, contour folk search behind `Folk Tune Finder` and `Traditional Tune Archive`, classical theme indexes at `Themefinder` and `Peachnote`, and interactive apps (`Hooktheory`, `ABC Tune Search`, `Tunepal`) could not be searched automatically.
- **Mid-piece themes, choruses, and B-sections:** Incipit indexes such as RISM and the Hymn Tune Index index only openings, so a matching theme starting halfway through a work would not show up.
- **Literal spelling limits in `abcnotation.com`:** That index matches exact ABC letter and rhythm spelling rather than key- or metre-independent intervals, so tunes written in different note-length defaults or transpositions not explicitly queried would be missed.
- **Un-notated, improvised, indie, and non-Western recordings:** Audio-only releases never transcribed into symbolic notation cannot be searched by note symbols or web text.

After this check, anyone can be **very confident** that *Mooring, her half* does not reproduce any well-known concert horn solo, film or television theme, pop or rock song, video game theme, hymn tune, medieval chant, or standard folk tune.
Across more than 1.5 million historical incipits, 17,500+ hymn tunes, medieval chant networks, the Dutch Song Database, and ~830,000 ABC folk files, zero pieces match more than 6 opening intervals (and the lone 6-note hit is an unrelated fast 19th-century piano study).
Overall confidence is **high (about 80 to 85 percent)**, with the unavoidable caveat that no open check can achieve 100 percent certainty against an obscure modern recording, indie release, or stock library cue without commercial audio-fingerprinting or a specialist musicologist clearance.

---

## Actionable Summary

**No — nothing in this music needs to be changed before the game is shown to anyone.**
Neither the horn's opening two bars, the high note followed by silence, the two low drops, the three-note stage ending, nor the slow horn-and-organ sound matches an existing published piece closely enough for a listener to say "that is X" or for a rights holder to make a reasonable objection.
The nearest echo is a broad mood and instrument likeness to a well-known 2014 science-fiction film score that uses organ and horns in slow three-time in the same key, yet the two melodies part company after just two notes and follow completely different chords, rhythms, and shapes.
I am **about 80 to 85 percent sure overall** — very sure regarding famous film, television, concert, pop, game, hymn, and folk music, while keeping in mind that no open online check can cover obscure modern recordings, stock library music, or databases that block automated searching.
