# Musical Originality Check: Herring (Remade B) and Mooring, Her Half (Remade A)

This report checks two newly chosen game cues against existing published music.
Both sit on the score's shared four-chord loop (`Am9`, `Fmaj7`, `D6/9`, `G6/9`), which is common property and was already checked in an earlier report.
The earlier report also checked the general French-horn-and-organ sound world and the restored form of *Mooring, her half*.
Those points are not repeated here.
Every existing piece in this file is referred to only by a neutral label (`Candidate H1`, `Candidate M1`, and so on) or by a database identifier number.
The key mapping each label to its real title, creator, year, and source lives outside this file in `names.md`.

---

# Part I: Herring, Remade B

## 1. Exact Reading of the Score and Listening Check

### Tempo, Metre, Key, and Texture

*Herring, remade B* runs at a pulse of `0.545` seconds (`110.1` pulses a minute, two thirds the speed of the restored *Herring*).
Each bar holds **13 pulses**, grouped `3 + 3 + 3 + 3 + 1`, with the thirteenth pulse (`12`, `25`, `38`) left empty as a breath.
The cue consists of three 13-pulse bars followed by a closing resolving chord on pulse `39` (`3.68` seconds sounding, `21.26` seconds to the final chord).
In standard notation, each 13-pulse bar reads as four compound triple groups (`2 + 1` in eighth-note pulses, like `12/8`) plus one silent eighth-note rest (`13/8`).

The chords follow the shared loop across the three bars: `Am9` (pulses `0–12`), `Fmaj7` (pulses `13–25`), `D6/9` (pulses `26–31`), `G6/9` (pulses `32–38`), and closing `Am9` (pulse `39`).
The judged key is **A minor with a Dorian raised sixth (`F#`) on `D6/9`**.
All A-minor scale degrees below take `A` as `1`: `1 = A`, `2 = B`, `b3 = C`, `4 = D`, `5 = E`, `b6 = F`, `nat6 = F#`, `b7 = G`.
Relative C-major degrees (`1 = C`) are also given for key-independent comparison.
Parsons code uses `*` for the first note, `U` for up, `D` for down, and `R` for repeat.

Under the melody, three accompaniment parts run cleanly across the bars:
- **Bass clarinet (15 notes):** `A2` (0), `E2` (3), `G2` (6), `E2` (9) | `F2` (13), `C3` (15), `F2` (16), `A2` (19), `F2` (22), `C3` (24) | `D2` (26), `D2` (29), `G2` (32), `G2` (35) | `A2` (39).
- **Marimba (37 notes):** rolling broken-chord arpeggios, one note on every pulse except the three empty thirteenth pulses (`12`, `25`, `38`): `A3 E4 A4 | E4 G4 B4 | G3 E4 G4 | E4 A4 E4` (bar 1), `F3 C4 A4 | F3 C4 E4 | A3 E4 A4 | F3 C4 A4` (bar 2), `D3 A3 F#4 | D4 A4 D4 | G3 B3 D4 | G3 D4 G4` (bar 3), and `A3` on pulse `39`.
- **Organ (6 sustained chords + final chord):** `C4-E4-G4` (pulses `0` and `6`), `A3-C4` (pulses `13` and `19`), `F#3-A3-B3` (pulse `26`), `B3-D4-E4` (pulse `32`), plus closing `A3` chord at pulse `39`.

---

### A. Composite Top-Sounding Melody (As a Listener Hears It, 25 Notes)

The tune passes continuously between viola and clarinet, with the clarinet taking the upper voice whenever both play together.

- **MIDI numbers:** `72, 76, 79, 76, 72, 71, 76, 79, 77, 76, 72, 69, 72, 76, 77, 76, 69, 74, 74, 78, 76, 74, 74, 71, 69`
- **Note names:** `C5, E5, G5, E5, C5, B4, E5, G5 | F5, E5, C5, A4, C5, E5, F5, E5 | A4, D5, D5, F#5, E5, D5, D5, B4 | A4`
- **Scale degrees (A minor / Dorian):** `b3, 5, b7, 5, b3, 2, 5, b7 | b6, 5, b3, 1, b3, 5, b6, 5 | 1, 4, 4, nat6, 5, 4, 4, 2 | 1`
- **Scale degrees (relative C major):** `1, 3, 5, 3, 1, 7, 3, 5 | 4, 3, 1, 6, 1, 3, 4, 3 | 6, 2, 2, #4, 3, 2, 2, 7 | 6`
- **Solfege (la-based minor):** `do, mi, so, mi, do, ti, mi, so | fa, mi, do, la, do, mi, fa, mi | la, re, re, fi, mi, re, re, ti | la`
- **Solfege (do-based minor):** `me, so, te, so, me, re, so, te | le, so, me, do, me, so, le, so | do, fa, fa, la, so, fa, fa, re | do`
- **Intervals (24 intervals in semitones):** `+4, +3, -3, -4, -1, +5, +3, -2, -1, -4, -3, +3, +4, +1, -1, -7, +5, 0, +4, -2, -2, 0, -3, -2`
- **Parsons code (25 notes):** `*UUDDDUUDDDDUUUDDURUDDRDD`
- **Range:** `A4` (MIDI 69) to `G5` (MIDI 79), a span of 10 semitones (minor seventh).
- **Pulse rhythm (`r` = rest):** `2, 1, 2, 1, 2, 1, 2, 1, r1 | 2, 1, 2, 1, 2, 1, 2, 1, r1 | 2, 1, 2, 1, 2, 1, 2, 1, r1 | 7` (closing chord `3.68` s).

#### Note-by-Note Table (Composite Top Melody, 0-Indexed Pulses)

| Bar | Chord | Pulse | Len (pulses) | Rest after | Top note | Player (lower voice if duet) | MIDI | Deg (Am) | Interval |
|---|---|---:|---:|---:|---|---|---:|---|---:|
| 1 | `Am9` | 0 | 2 | 0 | `C5` | viola | 72 | `b3` | — |
| 1 | `Am9` | 2 | 1 | 0 | `E5` | viola | 76 | `5` | `+4` |
| 1 | `Am9` | 3 | 2 | 0 | `G5` | clarinet (viola `B4` held 3p) | 79 | `b7` | `+3` |
| 1 | `Am9` | 5 | 1 | 0 | `E5` | clarinet (viola `B4` holds) | 76 | `5` | `-3` |
| 1 | `Am9` | 6 | 2 | 0 | `C5` | viola | 72 | `b3` | `-4` |
| 1 | `Am9` | 8 | 1 | 0 | `B4` | viola | 71 | `2` | `-1` |
| 1 | `Am9` | 9 | 2 | 0 | `E5` | clarinet (viola `A4`) | 76 | `5` | `+5` |
| 1 | `Am9` | 11 | 1 | 1 | `G5` | clarinet (viola `B4`) | 79 | `b7` | `+3` |
| 2 | `Fmaj7` | 13 | 2 | 0 | `F5` | clarinet (viola `A4` held 3p) | 77 | `b6` | `-2` |
| 2 | `Fmaj7` | 15 | 1 | 0 | `E5` | clarinet (viola `A4` holds) | 76 | `5` | `-1` |
| 2 | `Fmaj7` | 16 | 2 | 0 | `C5` | viola | 72 | `b3` | `-4` |
| 2 | `Fmaj7` | 18 | 1 | 0 | `A4` | viola | 69 | `1` | `-3` |
| 2 | `Fmaj7` | 19 | 2 | 0 | `C5` | clarinet | 72 | `b3` | `+3` |
| 2 | `Fmaj7` | 21 | 1 | 0 | `E5` | clarinet | 76 | `5` | `+4` |
| 2 | `Fmaj7` | 22 | 2 | 0 | `F5` | clarinet (viola `A4`) | 77 | `b6` | `+1` |
| 2 | `Fmaj7` | 24 | 1 | 1 | `E5` | clarinet (viola `C5`) | 76 | `5` | `-1` |
| 3 | `D6/9` | 26 | 2 | 0 | `A4` | viola | 69 | `1` | `-7` |
| 3 | `D6/9` | 28 | 1 | 0 | `D5` | viola | 74 | `4` | `+5` |
| 3 | `D6/9` | 29 | 2 | 0 | `D5` | clarinet (viola `A4` held 3p) | 74 | `4` | `0` |
| 3 | `D6/9` | 31 | 1 | 0 | `F#5` | clarinet (viola `A4` holds) | 78 | `nat6` | `+4` |
| 3 | `G6/9` | 32 | 2 | 0 | `E5` | clarinet (viola `B4`) | 76 | `5` | `-2` |
| 3 | `G6/9` | 34 | 1 | 0 | `D5` | clarinet (viola `G4`) | 74 | `4` | `-2` |
| 3 | `G6/9` | 35 | 2 | 0 | `D5` | clarinet (viola `G4`) | 74 | `4` | `0` |
| 3 | `G6/9` | 37 | 1 | 1 | `B4` | clarinet (viola `E4`) | 71 | `2` | `-3` |
| End | `Am9` | 39 | 7 | — | `A4` | clarinet (viola `C4`) | 69 | `1` | `-2` |

---

### B. Viola Part Alone (20 Notes)

- **MIDI numbers:** `72, 76, 71, 72, 71, 69, 71, 69, 72, 69, 69, 72, 69, 74, 69, 71, 67, 67, 64, 60`
- **Note names:** `C5, E5, B4, C5, B4, A4, B4 | A4, C5, A4, A4, C5 | A4, D5, A4, B4, G4, G4, E4 | C4`
- **Scale degrees (A minor / Dorian):** `b3, 5, 2, b3, 2, 1, 2 | 1, b3, 1, 1, b3 | 1, 4, 1, 2, b7, b7, 5 | b3`
- **Scale degrees (relative C major):** `1, 3, 7, 1, 7, 6, 7 | 6, 1, 6, 6, 1 | 6, 2, 6, 7, 5, 5, 3 | 1`
- **Solfege (la-based minor):** `do, mi, ti, do, ti, la, ti | la, do, la, la, do | la, re, la, ti, so, so, mi | do`
- **Intervals (19 intervals in semitones):** `+4, -5, +1, -1, -2, +2, -2, +3, -3, 0, +3, -3, +5, -5, +2, -4, 0, -3, -4`
- **Parsons code (20 notes):** `*UDUDDUDUDRUDUDUDRDD`
- **Range:** `C4` (MIDI 60) to `E5` (MIDI 76), a span of 16 semitones.
- **Onset pulses:** `0, 2, 3, 6, 8, 9, 11 | 13, 16, 18, 22, 24 | 26, 28, 29, 32, 34, 35, 37 | 39`.
- **Pulse rhythm (`r` = rest):** `2, 1, 3, 2, 1, 2, 1, r1 | 3, 2, 1, r3, 2, 1, r1 | 2, 1, 3, 2, 1, 2, 1, r1 | 7`.

### C. Clarinet Part Alone (17 Notes)

- **MIDI numbers:** `79, 76, 76, 79, 77, 76, 72, 76, 77, 76, 74, 78, 76, 74, 74, 71, 69`
- **Note names:** `G5, E5, E5, G5 | F5, E5, C5, E5, F5, E5 | D5, F#5, E5, D5, D5, B4 | A4`
- **Scale degrees (A minor / Dorian):** `b7, 5, 5, b7 | b6, 5, b3, 5, b6, 5 | 4, nat6, 5, 4, 4, 2 | 1`
- **Scale degrees (relative C major):** `5, 3, 3, 5 | 4, 3, 1, 3, 4, 3 | 2, #4, 3, 2, 2, 7 | 6`
- **Solfege (la-based minor):** `so, mi, mi, so | fa, mi, do, mi, fa, mi | re, fi, mi, re, re, ti | la`
- **Intervals (16 intervals in semitones):** `-3, 0, +3, -2, -1, -4, +4, +1, -1, -2, +4, -2, -2, 0, -3, -2`
- **Parsons code (17 notes):** `*DRUDDDUUDDUDDRDD`
- **Range:** `A4` (MIDI 69) to `G5` (MIDI 79), a span of 10 semitones.
- **Onset pulses:** `3, 5, 9, 11 | 13, 15, 19, 21, 22, 24 | 29, 31, 32, 34, 35, 37 | 39`.
- **Pulse rhythm (`r` = rest):** `r3, 2, 1, r3, 2, 1, r1 | 2, 1, r3, 2, 1, 2, 1, r1 | r3, 2, 1, 2, 1, 2, 1, r1 | 7`.

### Listening Verification (`herring-remade-B.mp3` and `herring-restored.mp3`)

What is heard in `herring-remade-B.mp3` (`31.0` seconds total) matches `notes.json` accurately in pitch, octave, instrument handoff, rhythm, harmony, and form.
After a `0.5`-second room and breath lead-in, pulse `0` begins at `0:00.5` with viola `C5-E5` answered by clarinet `G5-E5` over viola `B4`.
The three empty thirteenth pulses (`12` at `0:07.0`, `25` at `0:14.1`, `38` at `0:21.2`) are clearly audible as clean breaths across the whole ensemble before the next bar starts.
The continuous marimba pulse, walking bass clarinet, and quiet organ chords match the JSON events exactly, and the final `Am9` chord lands at `0:21.8` (`0.5 + 39 * 0.545 = 21.76` seconds) and holds for roughly `3.7` seconds before fading into room silence.
Comparing against `herring-restored.mp3` (`24.0` seconds total, brisker `0.363`-second pulse), the remade cue uses an entirely new melody in `2 + 1` lilt passed between viola and clarinet rather than the restored cue's steady three-pulse single-clarinet line (`C5-D5-E5-G5 | E5-D5-C5 | D5-B4-A4-E5`).

---

## 2. Comparisons from Musical Knowledge (Herring, Remade B)

### Key Features Tested

1. **Opening bar (`C5-E5-G5-E5-C5-B4-E5-G5`):** An ascending and descending C-major triad (`1-3-5-3-1` in C, `b3-5-b7-5-b3` in A minor) over `Am9`, dipping a semitone to `B4` and leaping up `E5-G5` in steady `2-1` compound rhythm.
   A plain up-and-down major triad (`C-E-G-E-C`) is one of the most common five-note figures in Western music (over 10,000 matches in RISM alone) and proves nothing on its own; the test is whether the continuation (`B4-E5-G5 | F5-E5-C5-A4`) and rhythm match.
2. **Bar 2 (`F5-E5-C5-A4-C5-E5-F5-E5`):** A descending `Fmaj7` arpeggio (`F-E-C-A`) answered by a climbing `C-E-F-E` sigh.
3. **Bar 3 (`A4-D5-D5-F#5-E5-D5-D5-B4 -> A4`):** A Dorian lift to `F#5` over `D6/9`, then clarinet and viola descending together in parallel sixths/thirds over `G6/9` to `A4/C4`.
4. **Metre and ensemble:** 13-pulse bars (`3 + 3 + 3 + 3 + 1`, empty 13th) for viola, clarinet, bass clarinet, marimba, and organ.

### Concert Music (Including Clarinet-and-Viola Repertoire)

- **Candidate H2 (1786 Classical trio for clarinet, viola, and piano, first movement in E♭ major, `6/8` *Andante*):**
  The canonical concert model for intimate clarinet-and-viola conversational dialogue in compound triple time (`6/8`).
  However, it is in bright E♭ major, opens with a halting bass gesture and a distinctive five-note turn ornament, shares **0 opening notes** in scale degree or rhythm, has no odd 13-pulse bar, and follows Classical tonic-dominant harmony rather than an `Am9-Fmaj7-D6/9-G6/9` loop.
- **Candidate H7 (1910 late-Romantic German chamber work for clarinet, viola, and piano, first piece in A minor, `4/4`):**
  Shares the exact pairing of clarinet and viola in A minor.
  It runs in solemn `4/4` rather than `13/8`, opens with a lyrical Romantic phrase in `4/4` over piano chords, and agrees on **0 opening notes** in scale degree or rhythm.
- **Candidate H8 (1941 British chamber duet for viola and clarinet in shifting metres):**
  The best-known standalone duet for viola and clarinet.
  Its shifting `2/4` and `3/4` 20th-century modal idiom has **0 melodic, rhythmic, or harmonic overlap** with *Herring, remade B*.
- **Candidate H3 (1893 French chamber miniature in G minor, `6/8`, with continuous rolling arpeggios):**
  A classic concert model for a melancholic minor-key `6/8` `long-short` (`2 + 1`) tune floating over continuous arpeggios.
  Transposed to A minor, it opens `E | A-C-E-D-C-B-A` (`5 | 1-b3-5-4-b3-2-1`), agreeing on **0 opening notes** with `C5-E5-G5-E5-C5-B4`, using regular `6/8` without a silent 13th pulse, and following functional minor harmony.
- **Candidate H10 (mid-18th-century Baroque flute sonata slow movement in G minor, `6/8`):**
  Another textbook `6/8` minor `long-short` lilt over broken chords.
  Transposed to A minor, it opens `C-E-A-G#` (`b3-5-1-#7`): **2 opening notes** (`b3-5`) agree before it leaps to the tonic `A` and falls a semitone to `G#`, parting at once on note 3.
- **Candidate H9 (1938 Hungarian chamber trio for violin, clarinet, and piano with a `13/8` third-movement trio):**
  A notable concert work featuring clarinet in `13/8` time.
  Its Bulgarian-rhythm subdivision is fast `3 + 2 + 3 + 2 + 3`, wholly modernist and percussive, with **0 melodic or harmonic resemblance**.
- **Candidate H11 (1936 Russian symphonic fairy tale main character theme in C major, `4/4`):**
  Uses a rising C-major triad (`C-E-G`) with bright winds and strings.
  It runs in brisk `4/4`, climbs to `A` (`C-E-G-F#-G-A-G-E-C`) rather than dropping immediately from `G` to `E-C-B`, and agrees on at most **3 pitches** (`C-E-G`) in wholly different rhythm and harmony.

### Minimal Music

- **Candidate H12 (1976 American minimalist ensemble work for marimbas, clarinets, bass clarinets, strings, and voices):**
  Shares the exact chamber-minimalist sound palette of steady pulsing marimba paired with clarinet, bass clarinet, and bowed strings.
  It is built on slowly pulsing harmonic cycles in `4/4` / free-breath durations with **0 melodic resemblance**.
- **Candidate H13 (1993 British minimalist film score piano piece in A minor, `6/8`):**
  Shares A minor, compound triple subdivisions, and a repeating `Am-F` opening harmony.
  Its melody revolves around stepwise `A-B-C-B-A-B-C-B-A-E` in driving sixteenth notes, agreeing on **0 opening notes**.

### Film and Television Music

- **Candidate H14 (2001 French film score waltz in A minor, `3/4`):**
  Shares A minor, wistful triple lilt, and chamber intimacy.
  Its melody descends stepwise (`E-D-C-B-A`) over `Dm-Am-F-C`, agreeing on **0 opening notes**.
- **Candidate H15 (2004 Japanese animated film score waltz in G minor, `3/4`):**
  Shares wistful minor-key triple chamber charm.
  Transposed to A minor, it opens `E-A-C-E | E-D-C-B-C` (`5-1-b3-5 | 5-4-b3-2-b3`), agreeing on **0 opening notes**.
- **Candidate H16 (2016 American science-fiction television main title built on a `4/4` C-major-seventh synthesizer arpeggio):**
  Opens `C-E-G-B-C-B-G-E` in steady sixteenth notes.
  It agrees on only **3 pitches** (`C-E-G`) before continuing up to `B` and `C` in `4/4` synthesizer pulse, with **0 rhythmic or harmonic match**.

### Pop and Rock Songs

- **Candidate H1 (1981 British new-wave rock song in `13/8` with harpsichord):**
  The most famous published pop or rock song built on a recurring 13-pulse lilt (`3 + 3 + 3 + 4`, three waltz groups plus an extended tail) with a gentle, archaic chamber timbre.
  Melodically and harmonically it is completely separate: **0 opening notes** agree in scale degree or rhythm, its fourth group is filled (`4` beats) rather than `3 + 1` with an empty thirteenth breath, and its chords and descending harpsichord riff are unrelated.
- **Candidate H17 (1973 British progressive-rock instrumental opening in A minor, `15/8`):**
  Shares A minor, odd metre (`15/8`), and a cycling mallet/keyboard pulse, but its oscillating high-`E` ostinato (`E-A-E-B-E-G-A-E-C...`) agrees on **0 opening notes**.
- **Candidate H18 (1991 American heavy-rock ballad opening in E minor, `6/8`):**
  Built on a slow minor `6/8` open arpeggio (`1-b3-5-1-5-b3`).
  Agrees on **0 opening notes** (`b3-5-b7-5-b3` vs `1-b3-5-1-5-b3`) and different rhythm and harmony.

### Folk Tunes and Hymns

- **Candidate H6 (traditional English folk song in C major, `3/4`, `VWML SBG/1/1/501`):**
  Found in `abcnotation.com` (`"cegecB"`).
  It contains the 6-note pitch sequence `C-E-G-E-C-B` in bar 7 in steady eighth notes (`c e g e c B`), then falls stepwise `A-B-c-A-G-E-C-G` in bright C major `3/4`.
  Its opening is completely different (`G-c-e | c2-c-B-A/B/c/A | G-E-C2`), giving **0 opening notes** in common.
- **Candidate H20 (anonymous Central European `3/4` dance in F major, from `abcnotation.com` `"cegecB"`):**
  The only other folk-index match for `"cegecB"`, occurring mid-piece inside a bright F-major `3/4` dance; **0 opening match**.
- **Candidate H19 (traditional Irish `12/8` slide in A Lydian, `thesession.org/tunes/13940`):**
  Found in `abcnotation.com` (`"f2 e c2 A"`).
  Its B-part bar 6 has `F#5(2)-E5(1)-C#5(2)-A4(1)` (matching Bar 2's rhythm and letter names on 4 notes, though in A major/Lydian with `F#` and `C#`), while its opening (`cBA | E2 c cBA`) shares **0 notes**.
- **Candidate H24 and Candidate H25 (`HTI 9386`, 1803 minor hymn; `HTI 8271`, 1800 major hymn):**
  Among over 17,500 English-language hymns, only 3 tunes start `1-3-5-3-1-7` in major/relative-major spelling, and all resolve straight back up `7 -> 1` (`1-3-5-3-1-D7-U1-2`) instead of leaping `7 -> 3 -> 5` (`B4-E5-G5`).
  Zero hymns match Bar 1 (8 notes) in either A minor or C major.

### Game Music

- **Candidate H4 (1998 Japanese adventure video game waltz in D minor, `3/4`):**
  Returned by web search for `"F5 E5 C5 A4"`.
  In its third and fourth bars (`E5-F5-E5-F5-E5-C5-A4`), it passes through the four pitches `F5-E5-C5-A4`, matching the first 4 pitches of *Herring, remade B*'s Bar 2 (`F5(2)-E5(1)-C5(2)-A4(1)`).
  However, **0 opening notes** agree (Candidate H4 opens `D4-F4-D5 | D4-F4-D5`), the key (D minor vs A minor/Dorian), metre (fast driving `3/4` vs slow 13-pulse `3+3+3+3+1`), rhythm (`1-1-1-4` vs `2-1-2-1`), harmony (`Dm-Em-F-Em` vs `Fmaj7`), and texture are completely different.
  Because `F-E-C-A` simply spells a descending `Fmaj7` arpeggio (`1-7-5-3` of F), this 4-note mid-phrase overlap is coincidental.
- **Candidate H22 (1995 Japanese role-playing video game field waltz in A minor, `3/4`):**
  Shares A minor and a gentle triple-time nostalgia, opening `E-G-A-B-C-B-A-E` (**0 opening notes** match).
- **Candidate H23 (2017 Australian action-adventure video game town waltz in C minor, `3/4`):**
  Shares wistful minor triple-time chamber mood, opening `C-G-C-D-Eb-D-C-G` (**0 opening notes** match).

### Brass Band Music and Advertising

- No standard brass-band march, test piece, or lyrical air uses a 13-pulse `3 + 3 + 3 + 3 + 1` bar or matches *Herring, remade B*'s opening or individual viola/clarinet lines.
- **Candidate H27 (1929 three-note American broadcast network chime)** and **Candidate H28 (1994 four-note computer-processor advertising jingle):**
  Generic short major-triad / fourth-and-fifth brand tags sharing at most 2–3 isolated chord tones, with **0 melodic, rhythmic, or harmonic likeness**.

---

## 3. Database and Web Searches (Herring, Remade B)

Every query, URL, and one-line result is logged in `queries.md`.

### Web Searches

Queries were sent for the composite top line (`"C E G E C B E G"`, `"F E C A C E F E"`, `"F5 E5 C5 A4"`, `"A D D F# E D D B A"`), scale degrees (`"1 3 5 3 1 7 3 5"`), solfege (`"do mi so mi do ti mi so"`), Parsons code (`"UUDDDUUDDDDU"`), and the individual viola (`"C E B C B A B A"`) and clarinet (`"G E E G F E C E"`) lines.
No web search found a melody matching *Herring, remade B*'s opening or either player's individual line.
Only `"F5 E5 C5 A4"` returned a real piece — Candidate H4, matching 4 descending `Fmaj7` notes mid-phrase in an unrelated D-minor `3/4` game waltz.

### Open Incipit and Melody Databases Searched via `curl`

1. **RISM Online (`https://rism.online/search`, over 2.58 million incipits):**
   - **Full 25-note top melody (intervals and contour):** `0` hits each.
   - **First 12 notes (contour):** `0` hits.
   - **First 10 notes (intervals):** `0` hits.
   - **Bar 1, 8 notes (`C5-E5-G5-E5-C5-B4-E5-G5`, intervals and exact pitches):** `0` hits each.
   - **First 7 notes (`C5-E5-G5-E5-C5-B4-E5`, intervals):** `3` hits only — two settings of **Candidate H5** (`RISM 250005697/incipits/1.1.2` and `RISM 1001362232/incipits/1.1.2`, where the 7-note match sits inside a `4/4` chorale **bass line** in steady quarter notes and diverges immediately on note 8) and **Candidate H21** (`RISM 1001222206/incipits/1.7.1`, a rapid `4/4` piano bass accompaniment in G major).
   - **First 6 notes (`C5-E5-G5-E5-C5-B4`, intervals):** `617` hits; **first 5 notes (`C5-E5-G5-E5-C5`, intervals):** `10,113` hits (confirming how commonplace a plain major triad up-and-down is, and how sharply the `B4 -> E5 -> G5` turn separates *Herring, remade B* from the repertoire).
   - **Bar 2 (`F5-E5-C5-A4-C5-E5-F5-E5`, 8 notes, intervals):** `13` hits (for example **Candidate H26**, `RISM 852002584/incipits/1.1.1`, an unrelated G-major `4/4` choral bass); adding the next note `A4` (9 notes) drops to `0` hits. The 4-note cell `F5-E5-C5-A4` alone has `3,837` hits.
   - **Bar 3 + close (`A4-D5-D5-F#5-E5-D5-D5-B4-A4`, 9 notes, intervals):** `0` hits.
   - **Viola part alone:** Bar 1 (7 notes `C5-E5-B4-C5-B4-A4-B4`, intervals) has `21` hits; extending to 10 notes drops to `0` hits.
   - **Clarinet part alone:** First 6 notes (`G5-E5-E5-G5-F5-E5`, intervals) has `929` hits; extending to 10 notes drops to `0` hits.
2. **The Hymn Tune Index (`https://hymntune.library.illinois.edu/api/tunes/`, over 17,500 historical English-language hymns):**
   - **Bar 1 (8 notes):** `0` hits in both C-major (`13531735`) and A-minor (`35753257`) degrees.
   - **First 6 notes:** `0` hits in A minor (`357532`); `3` hits in C major (`135317`, including `HTI 9386` and `HTI 8271`), all resolving `7 -> 1` immediately instead of leaping to `3-5`.
   - **Viola opening (`3523212`) and clarinet opening (`755765`):** `0` hits each.
   - **Parsons code:** `*UUDDD UUDDD` (11 notes) returned `33` contour-only hits; `*UUDDD UUDDD DU` (13 notes) returned `4` contour-only hits (`HTI 9592`, `HTI 16545`, `HTI 4863`, all stepwise/unrelated melodies).
3. **Cantus Index (`https://cantusindex.org/searchmelody` and `/searchmelody-con`, transposed anywhere):**
   - Bar 1 (8 notes), first 6 notes, Bar 2 (8 notes), and Bar 1 network concordances all returned `0` melodies.
   - Viola Bar 1 (7 notes, `1-k-m-j-k-j-h-j`) returned `13` chants (for example `mSCH162`, unrelated melismatic chant fragments).
4. **Dutch Song Database (`https://www.liederenbank.nl/searchmusic/piano.php`):**
   - Queried with LilyPond notation and rhythm for Bar 1, Bar 2, viola Bar 1, and clarinet opening.
   - This ranked nearest-neighbour engine always returns 30 songs; the top results (`NLB204187`, `NLB167382`, `NLB195846`, `NLB184334`, `NLB175756`) are all unrelated historical Dutch songs and dances.
5. **`abcnotation.com` (`https://abcnotation.com/searchTunes`, ~830,000 folk ABC files):**
   - Exact Bar 1 strings with rhythm (`"c2 e g2 e c2 B"`, `"C2 E G2 E C2 B,"`, `"c2eg2ec2B"`) and viola opening (`"c2 e B3 c2 B"`) returned `0` exact matches.
   - Plain 6-note `"cegecB"` returned `2` exact hits only — **Candidate H6** and **Candidate H20** — both mid-tune in unrelated `3/4` major-key folk pieces.
   - Short 4-note cells (`"c2 e g2 e"`: `20` exact hits; `"f2 e c2 A"`: `7` exact hits including **Candidate H19**; `"d2 f e2 d"`: `31` exact hits) show only generic 4-note folk figures.
6. **The Session (`https://thesession.org/tunes/search`, JSON API):**
   - Confirmed to search tune titles and metadata only, not melody notes.

### Sites That Could Not Be Searched

Every site answering with a challenge or error was stopped immediately with no attempt to bypass it:
- **Blocked by automated challenges:** `Musipedia` (`HTTP 403` Cloudflare challenge), `Folk Tune Finder` (`HTTP 403` Cloudflare challenge), `Traditional Tune Archive` (`HTTP 403` Cloudflare challenge), `Hymnary.org` melody search (`/melody/search` returned `HTTP 403` BunnyCDN `cdn-challenge: true`).
- **Session/cookie-gated or client-side JS apps without an open stateless GET melody endpoint:** `ABC Tune Search`, `Tunepal`, `Hooktheory`.
- **Offline or returning server errors:** `Themefinder` (both HTTPS and HTTP timed out), `MIT ABC Tune Finder` (`HTTP 500`), `Peachnote` (`HTTP 500`), `FolkWiki` (connection refused).

---

## 4. Verdicts on the Nearest Six Candidates (Herring, Remade B)

1. **Candidate H1 (1981 British new-wave rock song in `13/8` with harpsichord)**
   - **Verdict:** a family likeness only.
   - **Why:** It is the best-known published piece using a repeating 13-pulse lilt (`3 + 3 + 3 + 4`) with an intimate, slightly archaic timbre. Melodically and harmonically it has **0 opening notes** in common, fills its tail rather than leaving pulse 13 empty, and uses a completely different chord cycle and instrument set.
2. **Candidate H2 (1786 Classical trio for clarinet, viola, and piano, first movement in E♭ major, `6/8`)**
   - **Verdict:** a family likeness only.
   - **Why:** It is the canonical model for clarinet and viola passing a gentle tune back and forth in compound triple time (`6/8`). Beyond that shared ensemble colour and lilt, it is in bright E♭ major, has **0 matching opening notes**, no 13-pulse metre, and wholly different harmony.
3. **Candidate H3 (1893 French chamber miniature in G minor, `6/8`, with rolling arpeggios)**
   - **Verdict:** a family likeness only.
   - **Why:** It represents the classic minor-key `6/8` `long-short` (`2 + 1`) melodic idiom over continuous arpeggios. It shares **0 opening notes** (`5-1-b3-5-4-b3-2-1` vs `b3-5-b7-5-b3-2-5-b7`), lacks the silent thirteenth pulse, and follows functional minor harmony.
4. **Candidate H4 (1998 Japanese adventure video game waltz in D minor, `3/4`)**
   - **Verdict:** unlike.
   - **Why:** Found via web search for Bar 2's `F5-E5-C5-A4`, those 4 pitches match only a descending `Fmaj7` arpeggio mid-phrase in a fast driving D-minor `3/4` waltz. The openings share **0 notes**, and the key, metre, rhythm, chords, and texture are completely different.
5. **Candidate H5 (`RISM 250005697/incipits/1.1.2` and `1001362232/incipits/1.1.2`, 18th/19th-century bass settings of a 16th-century German chorale)**
   - **Verdict:** unlike.
   - **Why:** These are the tightest interval matches across 2.58 million RISM incipits (7 opening notes `C-E-G-E-C-B-E`). Yet the match occurs inside a steady `4/4` quarter-note **bass line** (not the chorale melody), splits immediately on note 8, shares none of the rhythm, metre, or harmony, and is centuries in the public domain.
6. **Candidate H6 (traditional English folk song in C major, `3/4`, `VWML SBG/1/1/501`)**
   - **Verdict:** unlike.
   - **Why:** One of only two `abcnotation.com` matches for the 6-note opening pitch string (`c-e-g-e-c-B`), occurring mid-tune in bar 7 in steady eighth notes inside a bright C-major `3/4` song. Its opening is completely unrelated and it is traditional public-domain material.

---

## 5. What This Check Cannot Show (Herring, Remade B)

No open search can cover several major bodies of music:
- **Modern copyrighted catalogues (roughly 1920s to the present):** Open symbolic melody indexes cover historical manuscripts (RISM), pre-1820 English hymns (HTI), medieval chant (Cantus), Dutch historical/folk songs (Liederenbank), and traditional folk ABC files (`abcnotation.com`). Modern film, television, indie game, pop, minimalist, contemporary chamber, and stock library music is not indexed in any open melody database.
- **Blocked or offline databases:** `Musipedia`, `Hymnary.org` melody search, `Folk Tune Finder`, `Traditional Tune Archive`, `Themefinder`, `Peachnote`, `MIT ABC Tune Finder`, `FolkWiki`, and interactive apps (`Hooktheory`, `ABC Tune Search`, `Tunepal`) could not be queried automatically.
- **Mid-piece themes and literal spelling limits:** Incipit indexes check openings only, and `abcnotation.com` matches exact ABC letter/rhythm spellings rather than transposition-invariant intervals.
- **Audio-only or un-notated recordings:** Music never transcribed into text or symbolic notation cannot be found by note search.

After this check, confidence is **high (about 80 to 85 percent)** that *Herring, remade B* does not resemble any well-known concert, clarinet-and-viola, minimalist, film, television, pop, game, hymn, or folk piece closely enough to be mistaken for it or raise a reasonable rights objection.

---
---

# Part II: Mooring, Her Half, Remade A

## 1. Exact Reading of the Score and Listening Check

### Tempo, Metre, Key, and Scope

*Mooring, her half, remade A* runs for **48 pulses** across eight 6-pulse bars (three two-pulse dance counts per bar, slow `3/4` or compound `6/8` feel).
It uses a piecewise tempo map:
- **Pulses `0–15`:** `0.4` seconds per pulse (`150` pulses/min, `75` counts/min).
- **Pulses `16–33`:** slows to **two thirds speed**, `0.6` seconds per pulse (`100` pulses/min, `50` counts/min).
- **Pulses `34–47`:** returns to full speed, `0.4` seconds per pulse.
Total written duration to pulse `48` is `22.8` seconds.

The implied four-chord loop (`Am9`, `Fmaj7`, `D6/9`, `G6/9`, 12 pulses each) is unchanged from the earlier report.
The quiet organ plays only three chords — `Am9` at pulse `0` (`2.0` s), `Am9` at pulse `6` (`2.0` s), and a brief `Fmaj7` at pulse `12` (`0.73` s) — and drops out permanently before silent pulse `14`, leaving the French horn completely alone for the remaining 33 pulses.
The judged key is **A minor with a Dorian raised sixth (`F#`) on `D6/9`** (pulses `24–35`).

Compared with the restored *Mooring, her half* already cleared in the earlier report:
- **New stretches checked closely here:** the opening 9 notes (pulses `0–13`), the slow stretch across `Fmaj7` (pulses `15–23`, 6 notes), the reshaped Bar 6 link (pulses `30–35`), and the new 5-note close (pulses `42–47`).
- **Carried over unchanged from the earlier report:** the Bar 5 descending `D` triad (`F#4-D4-A3-D3`, pulses `24–29`), the Bar 7 descending `G` triad (`D4-B3-G3-G2`, pulses `36–41`), the silent pulse `14`, the shared four-chord loop, and the general horn-and-organ colour of the first three chords.

### The French Horn Line (`mooring_noor_remade_A`, 32 Notes)

- **MIDI numbers:** `64, 67, 69, 67, 59, 64, 67, 64, 69, 60, 65, 64, 60, 57, 60, 66, 62, 57, 50, 54, 57, 59, 57, 62, 59, 55, 43, 59, 64, 62, 59, 64`
- **Note names:** `E4, G4, A4, G4 | B3, E4, G4, E4 | A4, C4, F4 | E4, C4, A3, C4 | F#4, D4, A3, D3 | F#3, A3, B3, A3 | D4, B3, G3, G2 | B3, E4, D4, B3, E4`
- **Scale degrees (A minor / Dorian):** `5, b7, 1, b7 | 2, 5, b7, 5 | 1, b3, b6 | 5, b3, 1, b3 | nat6, 4, 1, 4 | nat6, 1, 2, 1 | 4, 2, b7, b7 | 2, 5, 4, 2, 5`
- **Scale degrees (relative C major):** `3, 5, 6, 5 | 7, 3, 5, 3 | 6, 1, 4 | 3, 1, 6, 1 | #4, 2, 6, 2 | #4, 6, 7, 6 | 2, 7, 5, 5 | 7, 3, 2, 7, 3`
- **Solfege (la-based minor):** `mi, so, la, so | ti, mi, so, mi | la, do, fa | mi, do, la, do | fi, re, la, re | fi, la, ti, la | re, ti, so, so | ti, mi, re, ti, mi`
- **Solfege (do-based minor):** `so, te, do, te | re, so, te, so | do, me, le | so, me, do, me | la, fa, do, fa | la, do, re, do | fa, re, te, te | re, so, fa, re, so`
- **Intervals (31 intervals in semitones):** `+3, +2, -2, -8, +5, +3, -3, +5, -9, +5, -1, -4, -3, +3, +6, -4, -5, -7, +4, +3, +2, -2, +5, -3, -4, -12, +16, +5, -2, -3, +5`
- **Parsons code (32 notes):** `*UUDDUUDUDUDDDUUDDDUUUDUDDDUUDDU`
- **Range:** `G2` (MIDI 43) to `A4` (MIDI 69), a span of 26 semitones (two octaves plus a major second).
- **Pulse rhythm (`r` = rest):** `2, 1, 2, 1 | 2, 1, 2, 1 | 2, r1, 1, 2 | 1, 2, 2, 1 | 2, 1, 1, 2 | 1, 1, 2, 2 | 2, 1, 1, 2 | 1, 1, 1, 1, 2`.

#### Key Stretches Isolated
- **Opening (9 notes, pulses `0–13`):** `E4, G4, A4, G4 | B3, E4, G4, E4 | A4` | Am degrees `5, b7, 1, b7 | 2, 5, b7, 5 | 1` | Em degrees `1, b3, 4, b3 | 5, 1, b3, 1 | 4` | Intervals `+3, +2, -2, -8, +5, +3, -3, +5` | Parsons `*UUDDUUDU` | Rhythm `2, 1, 2, 1 | 2, 1, 2, 1 | 2, r1`.
- **Slow-part entry (6 notes, pulses `15–23`):** `C4, F4, E4, C4, A3, C4` | Am degrees `b3, b6, 5, b3, 1, b3` | Local F-major degrees `5, 1, 7, 5, 3, 5` | Intervals `+5, -1, -4, -3, +3` | Parsons `*UDDDU` | Rhythm `1 (0.4 s), 2 (1.2 s), 1 (0.6 s), 2 (1.2 s), 2 (1.2 s), 1 (0.6 s)`.
- **Close (5 notes, pulses `42–47`):** `B3, E4, D4, B3, E4` | Am degrees `2, 5, 4, 2, 5` | Em degrees `5, 1, b7, 5, 1` | Intervals `+5, -2, -3, +5` | Parsons `*UDDU` | Rhythm `1, 1, 1, 1, 2` (at `0.4` s/pulse).

#### Note-by-Note Table (Mooring, Her Half, Remade A, 0-Indexed Pulses)

| Bar | Implied chord | Pulse | Time (s) | Len (pulses) | Secs | Tempo | Note | MIDI | Deg (Am) | Interval |
|---|---|---:|---:|---:|---:|---|---|---:|---|---:|
| 1 | `Am9` (organ) | 0 | 0.00 | 2 | 0.80 | full | `E4` | 64 | `5` | — |
| 1 | `Am9` | 2 | 0.80 | 1 | 0.40 | full | `G4` | 67 | `b7` | `+3` |
| 1 | `Am9` | 3 | 1.20 | 2 | 0.80 | full | `A4` | 69 | `1` | `+2` |
| 1 | `Am9` | 5 | 2.00 | 1 | 0.40 | full | `G4` | 67 | `b7` | `-2` |
| 2 | `Am9` (organ) | 6 | 2.40 | 2 | 0.80 | full | `B3` | 59 | `2` | `-8` |
| 2 | `Am9` | 8 | 3.20 | 1 | 0.40 | full | `E4` | 64 | `5` | `+5` |
| 2 | `Am9` | 9 | 3.60 | 2 | 0.80 | full | `G4` | 67 | `b7` | `+3` |
| 2 | `Am9` | 11 | 4.40 | 1 | 0.40 | full | `E4` | 64 | `5` | `-3` |
| 3 | `Fmaj7` (organ ends) | 12 | 4.80 | 2 (+r1) | 0.80 | full | `A4` | 69 | `1` | `+5` |
| 3 | `Fmaj7` (solo) | 15 | 6.00 | 1 | 0.40 | full | `C4` | 60 | `b3` | `-9` |
| 3 | `Fmaj7` (solo) | 16 | 6.40 | 2 | 1.20 | 2/3 | `F4` | 65 | `b6` | `+5` |
| 4 | `Fmaj7` (solo) | 18 | 7.60 | 1 | 0.60 | 2/3 | `E4` | 64 | `5` | `-1` |
| 4 | `Fmaj7` (solo) | 19 | 8.20 | 2 | 1.20 | 2/3 | `C4` | 60 | `b3` | `-4` |
| 4 | `Fmaj7` (solo) | 21 | 9.40 | 2 | 1.20 | 2/3 | `A3` | 57 | `1` | `-3` |
| 4 | `Fmaj7` (solo) | 23 | 10.60 | 1 | 0.60 | 2/3 | `C4` | 60 | `b3` | `+3` |
| 5 | `D6/9` (solo) | 24 | 11.20 | 2 | 1.20 | 2/3 | `F#4` | 66 | `nat6` | `+6` |
| 5 | `D6/9` (solo) | 26 | 12.40 | 1 | 0.60 | 2/3 | `D4` | 62 | `4` | `-4` |
| 5 | `D6/9` (solo) | 27 | 13.00 | 1 | 0.60 | 2/3 | `A3` | 57 | `1` | `-5` |
| 5 | `D6/9` (solo) | 28 | 13.60 | 2 | 1.20 | 2/3 | `D3` | 50 | `4` | `-7` |
| 6 | `D6/9` (solo) | 30 | 14.80 | 1 | 0.60 | 2/3 | `F#3` | 54 | `nat6` | `+4` |
| 6 | `D6/9` (solo) | 31 | 15.40 | 1 | 0.60 | 2/3 | `A3` | 57 | `1` | `+3` |
| 6 | `D6/9` (solo) | 32 | 16.00 | 2 | 1.20 | 2/3 | `B3` | 59 | `2` | `+2` |
| 6 | `D6/9` (solo) | 34 | 17.20 | 2 | 0.80 | full | `A3` | 57 | `1` | `-2` |
| 7 | `G6/9` (solo) | 36 | 18.00 | 2 | 0.80 | full | `D4` | 62 | `4` | `+5` |
| 7 | `G6/9` (solo) | 38 | 18.80 | 1 | 0.40 | full | `B3` | 59 | `2` | `-3` |
| 7 | `G6/9` (solo) | 39 | 19.20 | 1 | 0.40 | full | `G3` | 55 | `b7` | `-4` |
| 7 | `G6/9` (solo) | 40 | 19.60 | 2 | 0.80 | full | `G2` | 43 | `b7` | `-12` |
| 8 | `G6/9` (solo) | 42 | 20.40 | 1 | 0.40 | full | `B3` | 59 | `2` | `+16` |
| 8 | `G6/9` (solo) | 43 | 20.80 | 1 | 0.40 | full | `E4` | 64 | `5` | `+5` |
| 8 | `G6/9` (solo) | 44 | 21.20 | 1 | 0.40 | full | `D4` | 62 | `4` | `-2` |
| 8 | `G6/9` (solo) | 45 | 21.60 | 1 | 0.40 | full | `B3` | 59 | `2` | `-3` |
| 8 | `G6/9` (solo) | 46 | 22.00 | 2 | 0.80 | full | `E4` | 64 | `5` | `+5` |

### Listening Verification (`mooring-noor-remade-A.mp3` and `mooring-noor-restored.mp3`)

What is heard in `mooring-noor-remade-A.mp3` (`30.0` seconds total) matches `notes.json` note for note across all 32 horn pitches, octaves, durations, and tempo changes.
After a `0.5`-second room lead-in, pulse `0` enters at `0:00.5` with the horn's `E4-G4-A4-G4` over `Am9`.
The organ plays only three times (`0:00.5`, `0:02.9`, and the brief `Fmaj7` at `0:05.3`), leaving pulse `14` (`0:06.1`) cleanly silent before `C4` enters completely bare at `0:06.5`.
The slowdown to two thirds speed (`0.6` s/pulse) enters smoothly on `F4` at `0:06.9`, holds through the `Fmaj7` and `D6/9` stretches, and returns to full speed on `A3` at `0:17.7`.
The final 5-note phrase (`B3-E4-D4-B3-E4`) runs cleanly from `0:20.9` to `0:23.3`, followed by the room tail.
Compared with `mooring-noor-restored.mp3` (`26.0` seconds total, steady `0.4` s/pulse with organ posts throughout), the remade cue keeps the Bar 5 and Bar 7 triad falls and the silent pulse `14`, while replacing the opening, the slow middle, and the closing bar with new, more conjunct and unaccompanied writing.

---

## 2. Comparisons from Musical Knowledge (Mooring, Her Half, Remade A)

### Note on Common Pentatonic and Chord-Tone Building Blocks

Two short cells in *Mooring, her half, remade A* are among the most widespread stock turns in Western and folk music:
- **Opening 4 notes (`E4-G4-A4-G4`, intervals `+3, +2, -2`):** A textbook minor-pentatonic turn (`5-b7-1-b7` in A minor, `1-b3-4-b3` in E minor, `3-5-6-5` in C major). It occurs **26,652 times** in RISM Online alone. Sharing those 4 notes proves nothing unless the continuation (`-8, +5, +3, -3, +5` to `B3-E4-G4-E4-A4`) and rhythm agree.
- **Slow-part entry (`C4-F4-E4-C4-A3-C4`, intervals `+5, -1, -4, -3, +3`):** Literally arpeggiates `Fmaj7` (`5-1-7-5-3-5` in F major).
- **Close (`B3-E4-D4-B3-E4`, intervals `+5, -2, -3, +5`):** A generic 3-pitch pentatonic cadence (`2-5-4-2-5` in A minor, `5-1-b7-5-1` in E minor), occurring **666 times** in RISM Online.

The real test is the longer 8- to 9-note opening, the unusual `-8` drop from `G4` to `B3` into Bar 2, the bare `A4 -> silence -> C4-F4-E4-C4-A3-C4 -> F#4` turn across the tempo change, and the full unaccompanied horn line.

### Concert Music and Solo Horn Calls

- **Candidate M3 (1865 Romantic German chamber work slow movement in E♭ minor, `6/8`, for horn, violin, and piano):**
  One of the great concert models for a hushed, mournful minor-key French horn line in slow `6/8`.
  It opens with a low piano dirge and a stepwise descending semitone motif in the horn, agreeing on **0 opening notes** in scale degree, rhythm, or harmony.
- **Candidate M7 (1895 late-Romantic German symphonic poem opening solo horn call in F major, `6/8`):**
  The most famous solo horn call in `6/8`, opening `5-1-2-#2-3` (`C-F-G-G#-A`) with syncopated playful accents.
  Agrees on **0 opening notes** beyond starting on the fifth (`5`), in bright major with a completely different contour and character.
- **Candidate M8 (1893 Romantic Czech symphony first-movement solo horn call in E minor, `2/4`):**
  Opens `E-G-B-G-E` (`1-b3-5-b3-1`, intervals `+3, +4, -4, -3`).
  Agrees on only **2 opening notes** (`+3`) before leaping a major third instead of a whole tone, in `2/4` with wholly different rhythm and harmony.
- **Candidate M9 (1888 Romantic Russian symphony slow-movement solo horn theme in D major, `12/8`):**
  Famous lyrical solo horn in slow compound time (`12/8`).
  Opens `5 | 3-4-3-2-1` in bright D major, agreeing on **0 opening notes** in scale degree or rhythm.
- **Candidate M10 (1874 Romantic German opera solo horn call in F major, `6/8`):**
  Classic unaccompanied `6/8` solo horn call built on major-triad fanfares (`5-1-3-1-5...`), sharing **0 opening notes** and opposite triumphant character.
- (Other concert horn models — the 1842 Romantic nocturne, the 1943 natural-horn prologue/epilogue, and late-Romantic horn arpeggio falls — were already checked in the earlier report and likewise share **0 opening notes** with Remade A's new `E4-G4-A4-G4 | B3-E4-G4-E4` opening.)

### Minimal Music

- No well-known minimalist solo brass piece matches *Mooring, her half, remade A*'s `6/8` pentatonic opening, mid-piece tempo drop to two thirds speed, or wide two-octave unaccompanied horn line.

### Film and Television Music

- **Candidate M4 (2003 Hollywood adventure film theme in D minor, `6/8` / `3/4`):**
  Famous triple-time minor film theme opening `A-C-D-D | D-E-F-F` (`5-b7-1-1 | 1-2-b3-b3`).
  It agrees on the first **3 opening notes** (`5-b7-1`, `+3, +2`) before repeating the tonic in fast driving march rhythm and climbing stepwise to `F`, with completely different tempo, harmony, rhythm, and Bar 2.
- **Candidate M5 (2001 fantasy film main theme in E minor, `3/8`):**
  Opens `B | E-G-F# | E-B | A | F#` (`5 | 1-b3-2 | 1-5 | 4 | 2`).
  Shares **0 opening notes** with Bar 1 (`E4-G4-A4-G4`), and against Bar 2 (`B3-E4-G4-E4`) matches only the 3 rising notes `B-E-G` in different rhythm (`1-3-1` vs `2-1-2`) before turning down a semitone to `F#` instead of dropping a minor third to `E4`.
- **Candidate M11 (2012 fantasy film vocal and brass theme in A minor/D minor):**
  Transposed to A minor, opens `E-A-B-C-B-A-G-E` (`5-1-2-b3-2-1-b7-5`).
  Leaps a fourth immediately (`5-1` vs `5-b7`), agreeing on only **1 opening note** (`5`).
- **Candidate M12 (2010 animated fantasy film horn theme in E minor/G major):**
  Famous soaring modern horn theme opening `1-5-4-b3-2-1` / `5-b6-b7-5-4-b3` in `4/4`, agreeing on **0 opening notes**.
- **Candidate M13 (1939 American film ballad) and Candidate M14 (1961 American film waltz in F major, `3/4`):**
  Checked against the slow stretch `C4-F4-E4-C4-A3-C4` (`5-1-7-5-3-5` in F). Candidate M13 uses an octave leap into `8-7-5` (`-1, -4`) then rises `6-7-8` (only 3 notes overlap mid-turn); Candidate M14 opens `5 | 2-1 | 7-6-5-4-5-1` (**0 matching phrase**).

### Pop and Rock Songs

- **Candidate M6 (2009 Japanese rock television animation opening theme in E minor, `4/4`):**
  Returned by web search for the slow stretch `"C4 F4 E4 C4 A3 C4"`.
  In simplified letter-note tutorials (transposed from E minor), a fast `4/4` (~140 BPM) transitional rock arpeggio touches `A3-C4-F4-E4-C4-A3-C4` while outlining `Fmaj7` (`5-1-7-5-3-5`).
  It agrees on **0 opening notes** with *Mooring, her half, remade A*, runs nearly three times faster in `4/4` full-band rock rather than unaccompanied slow `3/4` solo horn, and diverges immediately after `C4`.
- **Candidate M22 (2000 contemporary Christian worship ballad in G major, `4/4`):**
  Also surfaced as an unrelated web-search hit for `"C4 F4 E4 C4 A3 C4"`; its actual chorus is in G major `4/4` descending `D-B-G-A-B` with **0 melodic match**.

### Folk Tunes and Hymns

- **Candidate M2 (traditional Irish minor-key ballad and 1906 English hymn adaptation in A minor, `3/4` or `4/4`):**
  The most recognizable A-minor folk and hymn tune using the `E-G-A` pickup (`E-G | A-A-A | A-G-A | C-C-C | D-C-D | E-D-C | A-G-G-E`, `5-b7-1-1-1-b7-1-b3...`).
  It agrees on the first **3 opening notes** (`5-b7-1`) in A minor before repeating `A` three times and climbing to `C-D-E`, with completely different rhythm (`E-G` pickup vs `E4(2)-G4(1)-A4(2)-G4(1)`), harmony, and Bar 2.
- **Candidate M15 (traditional African-American spiritual in A minor, `4/4`):**
  Opens `E-G-A-A-A-G-A-G-E` (`5-b7-1-1-1-b7-1-b7-5`).
  Shares the same 3-note pentatonic opening (`5-b7-1`), then repeats `A` in slow `4/4` instead of falling `A-G-B3` in `6/8`.
- **Candidate M16 (traditional Scottish air in `6/8` with long-short lilt):**
  Shares the gentle `2-1-2-1` `6/8` rocking lilt and pentatonic feel, but opens `5-6-5-1-1 | 2-3-2-5` (**1 opening note** agrees in scale degree).
- **Candidate M17 (traditional English `6/8` ritual dance in E minor, `thesession.org/tunes/13325`):**
  Returned in `abcnotation.com` for Bar 2 (`"B2 e g2 e"`). Opens `e | B2 e G2 e | B2 e E2 G`, leaping *down* from `E` to `G` rather than up, with **0 opening match** to Bar 1.
- **Candidate M18 (2001 Scottish country dance jig in G major, `6/8`) and Candidate M19 (modern Scottish reel in shifting metres, `thesession.org/tunes/7472`):**
  Found in `abcnotation.com` for `"E2 G A2 G"` (4 hits total). Both are fast dance tunes sharing only that generic 4-note cell and **0 match** to Bar 2 or the rest of the horn line.
- **Candidate M23 (`HTI 1154`, 1726 Scottish major hymn) and Candidate M24 (`Cantus mSTA036`, medieval Mode 6 chant):**
  The only hymn/chant hits matching the 6-note `Fmaj7` slow stretch (`5-1-7-5-3-5` in HTI, `1-c-f-e-c-a-c` in Cantus); both occur in unrelated major/Mode-6 contexts with **0 opening match**.

### Game Music

- **Candidate M20 (2011 fantasy role-playing video game solo horn cue in D major/B minor, `4/4`):**
  Famous quiet solo French horn theme over strings, in `4/4` opening stepwise `1-2-3-5-3-2-1` (**0 opening notes** agree).
- **Candidate M21 (2001 science-fiction video game Dorian chant theme):**
  Uses modal E-Dorian vocal/brass lines (`1-2-b3-2-4-b3-2-1`) in `4/4`, agreeing on **0 opening notes**.

### Brass Band Music and Advertising

- No standard brass-band solo, bugle call, or advertising/broadcast jingle matches the opening (`E4-G4-A4-G4 | B3-E4-G4-E4 | A4`), the slow `Fmaj7` stretch, or the 5-note pentatonic close (`B3-E4-D4-B3-E4`).
- **Candidate M26 (1793 traditional British clock-tower chimes)**, **Candidate M27 (1977 five-note science-fiction film tone-call)**, and **Candidate M28 (1994 mobile-phone ringtone from a 1902 Spanish guitar waltz):**
  Checked against the 5-note closing phrase `B3-E4-D4-B3-E4` (`+5, -2, -3, +5`); all have wholly different interval sequences and **0 melodic match**.

---

## 3. Database and Web Searches (Mooring, Her Half, Remade A)

Every query, URL, and one-line result is logged in `queries.md`.

### Web Searches

Queries were sent for the opening (`"E G A G B E G E A"`, `"E G A G" "B E G E"`), scale degrees (`"5 b7 1 b7 2 5 b7 5"`, `"1 b3 4 b3 5 1 b3 1"`, `"3 5 6 5 7 3 5 3 6"`), solfege (`"mi so la so ti mi so mi la"`), Parsons code (`"UUDDUUDUDUDD"`), the slow stretch (`"C F E C A C"`, `"C4 F4 E4 C4 A3 C4"`, `"5 1 7 5 3 5"`), and the close (`"B E D B E"`, `"B3 E4 D4 B3 E4"`).
No web search found a melody matching the opening or closing stretches.
The slow-stretch search returned only Candidate M6 (an unrelated fast `4/4` rock tutorial arpeggiating `Fmaj7`) and Candidate M22 (a false positive in G major `4/4`).

### Open Incipit and Melody Databases Searched via `curl`

1. **RISM Online (`https://rism.online/search`, over 2.58 million incipits):**
   - **Full 32-note line (intervals):** `0` hits.
   - **First 15 notes (contour):** `0` hits; **opening 9 notes (contour):** `30` unrelated directional hits.
   - **Opening 9 notes (`E4-G4-A4-G4-B3-E4-G4-E4-A4`, intervals) and opening 8 notes (`E4-G4-A4-G4-B3-E4-G4-E4`, intervals):** `0` hits each.
   - **Opening 7 notes (`E4-G4-A4-G4-B3-E4-G4`, intervals):** `1` hit only — **Candidate M1** (`RISM 450031641/incipits/1.1.1`), a B♭-major `6/8` *Andante* art song where the transposed 7-note match (`D4-F4-G4-F4-A3-D4-F4`) sits inside the rocking piano accompaniment (`4'F{8,B'DFG}/4F{8,A'DFG}`), crosses a barline, and rises to `G4` on note 8 instead of dropping back to `D4`.
   - **Opening 6 notes (`E4-G4-A4-G4-B3-E4`):** `6` interval hits, `0` exact-pitch hits.
   - **Opening 5 notes (`E4-G4-A4-G4-B3`, intervals):** `75` hits; **opening 4 notes (`E4-G4-A4-G4`, intervals):** `26,652` hits (quantifying how universal this 4-note pentatonic turn is).
   - **Bar 2 into Bar 3 (`B3-E4-G4-E4-A4`, intervals):** `84` hits.
   - **Slow stretch (`C4-F4-E4-C4-A3-C4`, 6 notes, intervals):** `31` hits (for example **Candidate M25**, `RISM 1001347955/incipits/1.1.1`, a G-major `4/4` choral motet); adding either the preceding `A4` or the following `F#4` (7 notes) drops immediately to `0` hits.
   - **Close (`B3-E4-D4-B3-E4`, 5 notes, intervals):** `666` hits (confirming a generic pentatonic turn); adding the preceding low `G2` (6 notes) drops to `0` hits.
2. **The Hymn Tune Index (`https://hymntune.library.illinois.edu/api/tunes/`, over 17,500 historical English-language hymns):**
   - **Opening 8 notes:** `0` hits across A minor (`57172575`), E minor (`13435131`), and C major (`35657353`).
   - **Opening 6 notes:** `0` hits in A minor (`571725`); `2` hits in E minor (`134351`: `HTI 8960` and `HTI 8398`, both major-key tunes leaping *up* to `5` instead of dropping down to `B3`).
   - **Slow stretch (`517535`, contains):** `1` hit (`HTI 1154`, **Candidate M23**, major key, unrelated opening).
   - **Close (`51751`, contains):** `14` generic cadence fragments (`HTI 684`, `HTI 5620`, etc.).
   - **Parsons code:** `*UUDDU UDUDU` (11 notes) returned `2` contour-only hits (`HTI 5474`, `HTI 7827`); `*UUDDU UDUDU DD` (13 notes) returned `1` contour-only hit (`HTI 5474`, major key, completely different intervals).
3. **Cantus Index (`https://cantusindex.org/searchmelody` and `/searchmelody-con`, transposed anywhere):**
   - Opening 9 notes, opening 6 notes, and opening 9-note network concordances all returned `0` melodies.
   - Slow stretch (`1-c-f-e-c-a-c`) returned `1` chant (`mSTA036`, **Candidate M24**, matching mid-chant across repeated pitches); close (`1-b-e-d-b-e`) returned `5` generic chant turns (e.g., `004666m1a`).
4. **Dutch Song Database (`https://www.liederenbank.nl/searchmusic/piano.php`):**
   - Queried with LilyPond notation and rhythm for the opening 9 notes, slow stretch, and close.
   - The top ranked neighbours (`NLB139521`, `NLB70522`, `NLB181017`, `NLB150745`, `NLB177015`) are all unrelated historical Dutch songs and dances.
5. **`abcnotation.com` (`https://abcnotation.com/searchTunes`, ~830,000 folk ABC files):**
   - Opening 6- and 8-note strings (`"E2 G A2 G B2 E"`, `"e2 g a2 g b2 e"`, `"EGAGBEGE"`), slow stretch (`"c f2 e c2 A2 c"`), and close (`"B e d B e"`, `"BEDBE"`) all returned `0` exact matches.
   - The 4-note opening cell `"E2 G A2 G"` returned `4` exact hits (including **Candidate M18** and **Candidate M19**, fast dance tunes diverging at once), and Bar 2 `"B2 e g2 e"` / `"B2 E G2 E"` returned `28` exact hits (including **Candidate M17**, whose melody leaps down instead of up).
6. **The Session (`https://thesession.org/tunes/search`):**
   - Returned `0` title/metadata hits for `E G A G B E G E`.

### Sites That Could Not Be Searched

The same endpoints listed under Part I were blocked by automated challenges (`Musipedia`, `Folk Tune Finder`, `Traditional Tune Archive`, `Hymnary.org` melody search), required browser sessions or client-side apps (`ABC Tune Search`, `Tunepal`, `Hooktheory`), or were offline / returning server errors (`Themefinder`, `MIT ABC Tune Finder`, `Peachnote`, `FolkWiki`).

---

## 4. Verdicts on the Nearest Six Candidates (Mooring, Her Half, Remade A)

1. **Candidate M1 (`RISM 450031641/incipits/1.1.1`, late-19th/early-20th-century German art song in B♭ major, `6/8` *Andante*)**
   - **Verdict:** unlike.
   - **Why:** It is the sole hit across more than 2.58 million RISM incipits for the 7-note opening interval sequence (`+3, +2, -2, -8, +5, +3`). Yet the match lives inside a rocking B♭-major piano accompaniment pattern spanning a barline rather than the vocal melody, turns up to `G4` on note 8 instead of dropping back to `E4`, shares none of the harmony or solo horn character, and is an obscure archival manuscript.
2. **Candidate M2 (traditional Irish minor-key ballad and 1906 English hymn adaptation in A minor, `3/4` or `4/4`)**
   - **Verdict:** a family likeness only.
   - **Why:** It is the best-known A-minor folk and hymn tune opening with the `E-G-A` (`5-b7-1`) pentatonic lift. The two lines part after just 3 notes: Candidate M2 repeats `A` three times and climbs stepwise up to `E`, whereas *Mooring, her half, remade A* falls back to `G4` and drops a minor sixth to `B3` in a `2-1-2-1` compound lilt.
3. **Candidate M3 (1865 Romantic German chamber work slow movement in E♭ minor, `6/8`, for horn, violin, and piano)**
   - **Verdict:** a family likeness only.
   - **Why:** It shares the sombre minor-key `6/8` French horn elegy mood. Melodically and harmonically it has **0 opening notes** in common and follows a stepwise lament over piano chords rather than an unaccompanied two-octave call.
4. **Candidate M4 (2003 Hollywood adventure film theme in D minor, `6/8` / `3/4`)**
   - **Verdict:** unlike.
   - **Why:** Shares the first 3 scale-degree pitches (`5-b7-1`) in triple minor time before immediately repeating the tonic in a brisk, forceful march rhythm. Mood, tempo, rhythm, harmony, and Bar 2 are wholly different.
5. **Candidate M5 (2001 fantasy film main theme in E minor, `3/8`)**
   - **Verdict:** unlike.
   - **Why:** Shares **0 opening notes** with Bar 1 (`E4-G4-A4-G4`), and overlaps Bar 2 (`B3-E4-G4-E4`) only on the 3-note rising E-minor triad `B-E-G` in a different rhythm before turning down a semitone to `F#` instead of dropping to `E4`.
6. **Candidate M6 (2009 Japanese rock television animation opening theme in E minor, `4/4`)**
   - **Verdict:** unlike.
   - **Why:** Surfaced by web search for the slow-part stretch `C4-F4-E4-C4-A3-C4`, where a simplified tutorial arpeggio passes through the same `Fmaj7` chord tones (`5-1-7-5-3-5`). It shares **0 opening notes**, runs nearly three times faster in `4/4` full-band rock rather than bare slow `3/4` solo French horn, and diverges immediately afterward.

---

## 5. What This Check Cannot Show (Mooring, Her Half, Remade A)

The same limits detailed in Part I apply here: open symbolic indexes do not cover copyrighted modern recordings (roughly 1920s to the present — film cues, game scores, pop/rock songs, contemporary chamber solos, brass-band contest works, or production library music), several crowdsourced and folk/hymn sites blocked automated queries or were offline, incipit databases index openings only, `abcnotation.com` matches literal spellings only, and un-notated audio releases cannot be searched symbolically.
Because short pentatonic cells (`E-G-A-G`, `B-E-D-B-E`) and major-seventh arpeggios (`C-F-E-C-A-C`) recur throughout music, isolated 4- to 6-note overlaps can always happen by coincidence mid-piece in unindexed songs, but the complete 32-note solo horn architecture and its 9-note opening are absent from every index searched.

After this check, confidence is **high (about 80 to 85 percent)** that *Mooring, her half, remade A* does not resemble any existing published piece closely enough for a listener to identify it as another work or for a rights holder to make a reasonable objection.

---
---

# Actionable Summary (For a Non-Music-Reader)

### Herring, Remade B

**No — nothing in *Herring, remade B* needs to be changed before the game is shown to anyone.**
Neither the combined tune as heard across viola and clarinet nor either player's individual part matches an existing published piece closely enough for a listener to say "that is X" or for a rights holder to reasonably object.
The closest echoes are broad mood or rhythm cousins — a well-known 1981 rock song that also counts in thirteens, and classic clarinet-and-viola or gentle triple-time chamber pieces — yet the melodies share zero opening notes, and across more than 2.58 million historical music openings and hundreds of thousands of hymns and folk tunes, zero pieces match even the first bar of eight notes.
I am **about 80 to 85 percent sure overall**: very sure for well-known concert, film, television, pop, game, hymn, and folk music, with the usual limit that no open online check can search obscure modern recordings, stock library tracks, or websites that block automated tools.

### Mooring, Her Half, Remade A

**No — nothing in *Mooring, her half, remade A* needs to be changed before the game is shown to anyone.**
Neither its new opening, the bare slow middle section, nor its five-note ending matches an existing published piece closely enough for a listener to say "that is X" or for a rights holder to reasonably object.
The first four notes use a tiny, universal folk turn found in tens of thousands of pieces, and the middle slow stretch walks gently down a standard chord shape, yet once you listen past four notes the melody goes its own way: zero pieces across more than 2.58 million historical openings, 17,500+ hymns, and ~830,000 folk files match its eight-note opening, and its sole seven-note database match is a buried piano accompaniment figure in an obscure German art song.
I am **about 80 to 85 percent sure overall**: very sure for well-known horn solos, film and television music, pop and rock songs, games, hymns, and folk music, with the same unavoidable caveat about obscure modern recordings, stock library music, and challenge-blocked databases.
