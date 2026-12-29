# Response to the Request

> *Note on the audio files:* I listened all the way through both files currently provided — `audio/4-eleven-both-ways.mp3` (75 s) and `audio/1-build-one-to-seven.mp3` (151 s). Part 1 below covers what I hear in this old music and why a listener pulls away from it. Because the new `A` and `B` Laying Out attempts (and the new whole-tune render) have not arrived yet, I have left the `A` vs. `B` comparison out and will answer it once those files are here.

---

## 1. What I Hear in the Old Music

Both player complaints — *"why has the music no tune?"* and *"the style isn't quite working"* — are completely fair. Listening straight through `audio/4-eleven-both-ways.mp3` and `audio/1-build-one-to-seven.mp3`, the problems fall into five plain areas:

### Tune
There is no tune in either track.
- In `audio/4-eleven-both-ways.mp3`, the lone organ repeats a bare ascending five-note scale figure (`D4–E4–F#4–A4` and `D4–E4–F#4/E4–A4–B4`) at one slow count per note (`0.8 s`). It never arches, never breathes, never answers itself, and never lands on a cadence. It sounds like an arpeggiator locked in "up" mode rather than something a dancer would carry in her head twenty years later.
- In `audio/1-build-one-to-seven.mp3`, seven voices enter one by one roughly every 20 seconds, and **not one of them steps forward with a singable melody**. Around 0:21 a reed/clarinet voice adds a busier eighth-note ostinato; around 0:38, 0:55, 1:10, 1:30, and 1:50 further layers pile on, but every single voice is just another short repeating pattern or sustained chord tone circling the same narrow pitch pool (`D, E, F#, A, B`, and later `C, E, F#, A`). After two and a half minutes there is not a single phrase a player could hum back.
- **On the 5+6 vs. 7+4 division in `4-eleven-both-ways.mp3`:** it is barely audible. The first four bars (0:00–0:35) step slowly through a `5+6` climb over a static `D` pedal; around 0:35 a soft low pulse enters underneath; around 0:53 the grouping nudges into `7+4`. Because the chord never changes, the organ sustains uniformly across counts, and the pitch contour is almost identical on both sides of the switch, a listener who isn't counting aloud with a finger on the table simply hears the same plodding line briefly stumble rather than two unmistakable physical dance counts.

### Harmony
The harmony is almost completely frozen.
- `4-eleven-both-ways.mp3` sits on **one single harmony** (an open `D` major / `D6/9` drone over a `D2` pedal) for all 75 seconds — not one chord change.
- `1-build-one-to-seven.mp3` sits on that same `D` pedal for the entire first 70 seconds (eight bars), then makes **one single harmonic move** around 1:10 — dropping the bass from `D` down to `C` while keeping nearly the same upper notes (`C–E–F#–A`, a static `C` Lydian wash) — and remains frozen on that one chord for the remaining 75 seconds until the track stops.
- Two harmonic slabs across two and a half minutes is ambient drone music, not minimalist dance music. Repeating figures stay alive in minimalism because a moving chord cycle keeps re-lighting the same notes from new angles; here the scenery never turns.

### Tone
All seven voices are synthetic in the same flat, mid-heavy way and do not read as seven distinct human memories.
- Almost all spectral energy in both files lives in a narrow band below `1 kHz` (roughly 93–99% of the energy sits in `50–1000 Hz`, with virtually no crisp transient definition or upper air).
- The opening organ has a stiff, uniform on/off envelope — no wooden pipe speech, no key-release breath, no dynamic phrasing.
- As the remaining voices enter in `1-build-one-to-seven.mp3`, they share the exact same nasal, boxed-in middle register (`D4–A5`). The clarinet ostinato sounds pinched rather than woody; the marimba lacks resonant rosewood snap; the viola and wordless voice blur into the organ sustain as one dense harmonium-like thicket. Instead of seven distinct players in a room, the ear hears one increasingly fuzzy synthetic pad.

### Space
There is almost no breathing room, no dynamic contour, and no registral separation.
- Across the entire 151 seconds of `1-build-one-to-seven.mp3`, the overall loudness barely moves at all (only ~3–4 dB difference between the lone opening organ and all seven voices playing together). Adding six musicians doesn't feel like a cancelled dance piece blooming back to life; it feels like the middle frequencies quietly filling up with fog.
- Nobody leaves rests for anyone else. No voice drops out to open a pocket of silence, no upper shimmer contrasts against a clean low anchor, and the endings (`~1:10` in the first file, `~2:25` in the second) simply switch off rather than resolving into the room.

### Sameness (why "the style isn't quite working")
Good minimalist dance music earns its repetition through **kinetic pulse** and **slow transformation**: a tactile motor you feel in your feet, interlocking patterns with real accents, and harmonic turns that make a familiar figure suddenly ache or lift. Here, the 150-pulse-per-minute motor is completely unfelt at the start (the organ moves in sluggish 0.8-second blobs), and once the faster voices arrive they churn continuously over a static bass without ever opening into melody, silence, or harmonic arrival. The result is listener fatigue within 40 seconds rather than hypnotic pull.

---

## 2. Laying Out (Ready for Code)

### Timing & Notation Conventions
- **Pulse:** `150` pulses/minute (`1 pulse = 0.4 s`).
- **Count:** `1 count = 2 pulses = 0.8 s`.
- **Bar:** `11 counts = 22 pulses = 8.8 s`.
- **Pitch names:** Standard scientific pitch notation (`A2`, `E4`, `C5`, etc.; `rest` indicates silence). Every pitch in the core cycle is natural (key of **A natural minor / C major**, with warm 9ths and 6ths) so it is clean to type straight into `score/score.js`.
- **Lengths:** Given in **counts** (`0.5` = 1 pulse = `0.4 s`; `1.0` = 2 pulses = `0.8 s`; `1.5` = 3 pulses = `1.2 s`; `2.0` = `1.6 s`; `3.0` = `2.4 s`). Every bar sums to exactly **`11.0` counts**.

### Why Both Divisions Are Immediately Audible
The cycle has **four chords across two bars** (two chords per 11-count bar). Every bar moves from an inward minor chord into an open major chord **right on the division boundary**:
- **True `5 + 6`:** `Am9` (`5 counts`) → `Fmaj7` (`6 counts`) in Bar 1; `Dm9` (`5 counts`) → `G6/9` (`6 counts`) in Bar 2. The harmony opens into light on **count 6**, giving the light a generous 6 counts against 5 counts of shadow. Internal sub-grouping: **`3 + 2 | 3 + 3`**.
- **Misremembered `7 + 4`:** `Am9` (`7 counts`) → `Fmaj7` (`4 counts`) in Bar 1; `Dm9` (`7 counts`) → `G6/9` (`4 counts`) in Bar 2. The minor chord lingers two full counts past where the ear expects it to turn, and the major chord arrives late on **count 8**, cut short to 4 counts. Internal sub-grouping: **`3 + 2 + 2 | 2 + 2`**.

The player does not need to count to hear the difference: the **bass**, **chord change**, **pulse accents**, and **1-count landing notes** all turn together on count 6 in `5 + 6` and on count 8 in `7 + 4`.

---

### 2.1 Four-Chord Cycle and Bass

| Cycle Bar | Slot | Chord | Bass Note | Voicing Notes (for Organ / Pad) | Length in `5 + 6` (counts) | Start Count (`5 + 6`) | Length in `7 + 4` (counts) | Start Count (`7 + 4`) |
|---|---|---|---|---|---:|---:|---:|---:|
| Bar 1 | 1 | `Am9` | `A2` | `A3, C4, E4, G4, B4` | `5.0` | `1.0` | `7.0` | `1.0` |
| Bar 1 | 2 | `Fmaj7` | `F2` | `F3, A3, C4, E4` | `6.0` | `6.0` | `4.0` | `8.0` |
| Bar 2 | 3 | `Dm9` | `D2` | `D3, F3, A3, C4, E4` | `5.0` | `1.0` | `7.0` | `1.0` |
| Bar 2 | 4 | `G6/9` | `G2` | `G3, B3, D4, E4, A4` | `6.0` | `6.0` | `4.0` | `8.0` |

#### Bass Part (Bass Clarinet / Organ Pedal) — `5 + 6` (`3 + 2 | 3 + 3`)

| Bar | Start Count | Note | Length (counts) | Role / Accent |
|---|---:|---|---:|---|
| Bar 1 (`Am9`) | `1.0` | `A2` | `3.0` | Downbeat anchor |
| Bar 1 (`Am9`) | `4.0` | `A2` | `2.0` | Secondary step (`3 + 2`) |
| Bar 1 (`Fmaj7`) | `6.0` | `F2` | `3.0` | **Division split — chord turn** |
| Bar 1 (`Fmaj7`) | `9.0` | `F2` | `3.0` | Secondary step (`3 + 3`) |
| Bar 2 (`Dm9`) | `1.0` | `D2` | `3.0` | Downbeat anchor |
| Bar 2 (`Dm9`) | `4.0` | `D2` | `2.0` | Secondary step (`3 + 2`) |
| Bar 2 (`G6/9`) | `6.0` | `G2` | `3.0` | **Division split — chord turn** |
| Bar 2 (`G6/9`) | `9.0` | `G2` | `3.0` | Secondary step (`3 + 3`) |

#### Bass Part (Bass Clarinet / Organ Pedal) — `7 + 4` (`3 + 2 + 2 | 2 + 2`)

| Bar | Start Count | Note | Length (counts) | Role / Accent |
|---|---:|---|---:|---|
| Bar 1 (`Am9`) | `1.0` | `A2` | `3.0` | Downbeat anchor |
| Bar 1 (`Am9`) | `4.0` | `A2` | `2.0` | First continuation |
| Bar 1 (`Am9`) | `6.0` | `A2` | `2.0` | **Holds `A2` where `5+6` turned!** |
| Bar 1 (`Fmaj7`) | `8.0` | `F2` | `2.0` | **Late division split — chord turn** |
| Bar 1 (`Fmaj7`) | `10.0` | `F2` | `2.0` | Clipped turnaround (`2 + 2`) |
| Bar 2 (`Dm9`) | `1.0` | `D2` | `3.0` | Downbeat anchor |
| Bar 2 (`Dm9`) | `4.0` | `D2` | `2.0` | First continuation |
| Bar 2 (`Dm9`) | `6.0` | `D2` | `2.0` | **Holds `D2` where `5+6` turned!** |
| Bar 2 (`G6/9`) | `8.0` | `G2` | `2.0` | **Late division split — chord turn** |
| Bar 2 (`G6/9`) | `10.0` | `G2` | `2.0` | Clipped turnaround (`2 + 2`) |

---

### 2.2 Eleven-Count Figure — Divided `5 + 6` (Organ 1 & Marimba)

Each pulse is `0.5` counts (`0.4 s`), with a `1.0`-count landing note at the end of each division (`count 5.0` and `count 11.0`) so the dance step breathes clearly without breaking the 150-pulse motor.

#### Bar 1 (`Am9` for `5.0` counts | `Fmaj7` for `6.0` counts) — Total: `11.0` counts

| Step | Start Count | Note | Length (counts) | Chord | Sub-group |
|---:|---:|---|---:|---|---|
| 1 | `1.0` | `A3` | `0.5` | `Am9` | 5-count half (`3`) |
| 2 | `1.5` | `E4` | `0.5` | `Am9` | 5-count half (`3`) |
| 3 | `2.0` | `B4` | `0.5` | `Am9` | 5-count half (`3`) |
| 4 | `2.5` | `C5` | `0.5` | `Am9` | 5-count half (`3`) |
| 5 | `3.0` | `B4` | `0.5` | `Am9` | 5-count half (`3`) |
| 6 | `3.5` | `E4` | `0.5` | `Am9` | 5-count half (`3`) |
| 7 | `4.0` | `A3` | `0.5` | `Am9` | 5-count half (`2`) |
| 8 | `4.5` | `E4` | `0.5` | `Am9` | 5-count half (`2`) |
| 9 | `5.0` | `C5` | `1.0` | `Am9` | 5-count landing |
| 10 | `6.0` | `F3` | `0.5` | `Fmaj7` | **6-count half (`3`)** |
| 11 | `6.5` | `C4` | `0.5` | `Fmaj7` | 6-count half (`3`) |
| 12 | `7.0` | `A4` | `0.5` | `Fmaj7` | 6-count half (`3`) |
| 13 | `7.5` | `C5` | `0.5` | `Fmaj7` | 6-count half (`3`) |
| 14 | `8.0` | `A4` | `0.5` | `Fmaj7` | 6-count half (`3`) |
| 15 | `8.5` | `E4` | `0.5` | `Fmaj7` | 6-count half (`3`) |
| 16 | `9.0` | `F3` | `0.5` | `Fmaj7` | 6-count half (`3`) |
| 17 | `9.5` | `C4` | `0.5` | `Fmaj7` | 6-count half (`3`) |
| 18 | `10.0` | `E4` | `0.5` | `Fmaj7` | 6-count half (`3`) |
| 19 | `10.5` | `A4` | `0.5` | `Fmaj7` | 6-count half (`3`) |
| 20 | `11.0` | `E4` | `1.0` | `Fmaj7` | 6-count landing |

#### Bar 2 (`Dm9` for `5.0` counts | `G6/9` for `6.0` counts) — Total: `11.0` counts

| Step | Start Count | Note | Length (counts) | Chord | Sub-group |
|---:|---:|---|---:|---|---|
| 1 | `1.0` | `D3` | `0.5` | `Dm9` | 5-count half (`3`) |
| 2 | `1.5` | `A3` | `0.5` | `Dm9` | 5-count half (`3`) |
| 3 | `2.0` | `F4` | `0.5` | `Dm9` | 5-count half (`3`) |
| 4 | `2.5` | `A4` | `0.5` | `Dm9` | 5-count half (`3`) |
| 5 | `3.0` | `F4` | `0.5` | `Dm9` | 5-count half (`3`) |
| 6 | `3.5` | `E4` | `0.5` | `Dm9` | 5-count half (`3`) |
| 7 | `4.0` | `D3` | `0.5` | `Dm9` | 5-count half (`2`) |
| 8 | `4.5` | `A3` | `0.5` | `Dm9` | 5-count half (`2`) |
| 9 | `5.0` | `F4` | `1.0` | `Dm9` | 5-count landing |
| 10 | `6.0` | `G3` | `0.5` | `G6/9` | **6-count half (`3`)** |
| 11 | `6.5` | `D4` | `0.5` | `G6/9` | 6-count half (`3`) |
| 12 | `7.0` | `A4` | `0.5` | `G6/9` | 6-count half (`3`) |
| 13 | `7.5` | `B4` | `0.5` | `G6/9` | 6-count half (`3`) |
| 14 | `8.0` | `A4` | `0.5` | `G6/9` | 6-count half (`3`) |
| 15 | `8.5` | `E4` | `0.5` | `G6/9` | 6-count half (`3`) |
| 16 | `9.0` | `G3` | `0.5` | `G6/9` | 6-count half (`3`) |
| 17 | `9.5` | `D4` | `0.5` | `G6/9` | 6-count half (`3`) |
| 18 | `10.0` | `G4` | `0.5` | `G6/9` | 6-count half (`3`) |
| 19 | `10.5` | `E4` | `0.5` | `G6/9` | 6-count half (`3`) |
| 20 | `11.0` | `D4` | `1.0` | `G6/9` | 6-count landing |

---

### 2.3 Eleven-Count Figure — Divided `7 + 4` (Misremembered Version)

Instead of landing on count 5 and opening to the major chord on count 6, the figure pushes straight through counts 4–5 and re-strikes the minor chord a third time on count 6, landing on count 7 (`7.0` counts total). The major chord then enters late on **count 8** for a brisk `2 + 2` turnaround (`4.0` counts total).

#### Bar 1 (`Am9` for `7.0` counts | `Fmaj7` for `4.0` counts) — Total: `11.0` counts

| Step | Start Count | Note | Length (counts) | Chord | Sub-group |
|---:|---:|---|---:|---|---|
| 1 | `1.0` | `A3` | `0.5` | `Am9` | 7-count half (`3`) |
| 2 | `1.5` | `E4` | `0.5` | `Am9` | 7-count half (`3`) |
| 3 | `2.0` | `B4` | `0.5` | `Am9` | 7-count half (`3`) |
| 4 | `2.5` | `C5` | `0.5` | `Am9` | 7-count half (`3`) |
| 5 | `3.0` | `B4` | `0.5` | `Am9` | 7-count half (`3`) |
| 6 | `3.5` | `E4` | `0.5` | `Am9` | 7-count half (`3`) |
| 7 | `4.0` | `A3` | `0.5` | `Am9` | 7-count half (`2`) |
| 8 | `4.5` | `E4` | `0.5` | `Am9` | 7-count half (`2`) |
| 9 | `5.0` | `A4` | `0.5` | `Am9` | 7-count half (`2`) |
| 10 | `5.5` | `E4` | `0.5` | `Am9` | 7-count half (`2`) |
| 11 | `6.0` | `A3` | `0.5` | `Am9` | **Stays on `Am9` (`2`)** |
| 12 | `6.5` | `E4` | `0.5` | `Am9` | 7-count half (`2`) |
| 13 | `7.0` | `C5` | `1.0` | `Am9` | 7-count landing |
| 14 | `8.0` | `F3` | `0.5` | `Fmaj7` | **Late 4-count half (`2`)** |
| 15 | `8.5` | `C4` | `0.5` | `Fmaj7` | 4-count half (`2`) |
| 16 | `9.0` | `A4` | `0.5` | `Fmaj7` | 4-count half (`2`) |
| 17 | `9.5` | `E4` | `0.5` | `Fmaj7` | 4-count half (`2`) |
| 18 | `10.0` | `F3` | `0.5` | `Fmaj7` | 4-count half (`2`) |
| 19 | `10.5` | `C4` | `0.5` | `Fmaj7` | 4-count half (`2`) |
| 20 | `11.0` | `A4` | `1.0` | `Fmaj7` | 4-count landing |

#### Bar 2 (`Dm9` for `7.0` counts | `G6/9` for `4.0` counts) — Total: `11.0` counts

| Step | Start Count | Note | Length (counts) | Chord | Sub-group |
|---:|---:|---|---:|---|---|
| 1 | `1.0` | `D3` | `0.5` | `Dm9` | 7-count half (`3`) |
| 2 | `1.5` | `A3` | `0.5` | `Dm9` | 7-count half (`3`) |
| 3 | `2.0` | `F4` | `0.5` | `Dm9` | 7-count half (`3`) |
| 4 | `2.5` | `A4` | `0.5` | `Dm9` | 7-count half (`3`) |
| 5 | `3.0` | `F4` | `0.5` | `Dm9` | 7-count half (`3`) |
| 6 | `3.5` | `E4` | `0.5` | `Dm9` | 7-count half (`3`) |
| 7 | `4.0` | `D3` | `0.5` | `Dm9` | 7-count half (`2`) |
| 8 | `4.5` | `A3` | `0.5` | `Dm9` | 7-count half (`2`) |
| 9 | `5.0` | `F4` | `0.5` | `Dm9` | 7-count half (`2`) |
| 10 | `5.5` | `A3` | `0.5` | `Dm9` | 7-count half (`2`) |
| 11 | `6.0` | `D3` | `0.5` | `Dm9` | **Stays on `Dm9` (`2`)** |
| 12 | `6.5` | `A3` | `0.5` | `Dm9` | 7-count half (`2`) |
| 13 | `7.0` | `F4` | `1.0` | `Dm9` | 7-count landing |
| 14 | `8.0` | `G3` | `0.5` | `G6/9` | **Late 4-count half (`2`)** |
| 15 | `8.5` | `D4` | `0.5` | `G6/9` | 4-count half (`2`) |
| 16 | `9.0` | `B4` | `0.5` | `G6/9` | 4-count half (`2`) |
| 17 | `9.5` | `E4` | `0.5` | `G6/9` | 4-count half (`2`) |
| 18 | `10.0` | `G3` | `0.5` | `G6/9` | 4-count half (`2`) |
| 19 | `10.5` | `D4` | `0.5` | `G6/9` | 4-count half (`2`) |
| 20 | `11.0` | `G4` | `1.0` | `G6/9` | 4-count landing |

---

### 2.4 Slow Tune Over the Top (Laying Out — Phrase 1)

This two-bar tune sits cleanly above the figure (`A4–F5`, mostly `C5–F5`), leaves a 1-count breath at the start and end of each bar so the downbeat bass and pulse can speak, and is designed to work seamlessly over **both `5 + 6` and `7 + 4`**:
- In **`5 + 6`**, the long `E5` on Bar 1 count 6 blooms as the warm major 7th of `Fmaj7`, and the long `D5` on Bar 2 count 6 opens cleanly as the bright 5th of `G6/9`.
- In **`7 + 4`**, those exact same sustained notes (`E5` and `D5`) are caught hovering over the lingering minor chords (`Am9` and `Dm9`) for counts 6 and 7 until the major chords finally swell underneath on count 8 — re-colouring the tune from underneath without changing a single melody note.

| Bar | Start Count | Note | Length (counts) | Harmonic Colour (`5 + 6` / `7 + 4`) |
|---|---:|---|---:|---|
| Bar 1 | `1.0` | `rest` | `1.0` | Downbeat floor breathes |
| Bar 1 | `2.0` | `E5` | `1.5` | 5th of `Am9` (signature opening call) |
| Bar 1 | `3.5` | `C5` | `0.5` | Minor 3rd drop |
| Bar 1 | `4.0` | `B4` | `1.0` | 9th of `Am9` (tender lean) |
| Bar 1 | `5.0` | `C5` | `1.0` | Steps back up into the split |
| Bar 1 | `6.0` | `E5` | `3.0` | Maj7 of `Fmaj7` (`5+6`) / held 5th of `Am9` until `Fmaj7` enters at `8.0` (`7+4`) |
| Bar 1 | `9.0` | `C5` | `1.0` | 5th of `Fmaj7` |
| Bar 1 | `10.0` | `A4` | `1.0` | 3rd of `Fmaj7` |
| Bar 1 | `11.0` | `rest` | `1.0` | Breath |
| Bar 2 | `1.0` | `rest` | `1.0` | Downbeat floor breathes |
| Bar 2 | `2.0` | `F5` | `1.5` | Minor 3rd of `Dm9` (semitone lift from Bar 1's `E5`) |
| Bar 2 | `3.5` | `E5` | `0.5` | 9th of `Dm9` |
| Bar 2 | `4.0` | `D5` | `1.0` | Root of `Dm9` |
| Bar 2 | `5.0` | `C5` | `1.0` | 7th of `Dm9` |
| Bar 2 | `6.0` | `D5` | `2.5` | 5th of `G6/9` (`5+6`) / held root of `Dm9` until `G6/9` enters at `8.0` (`7+4`) |
| Bar 2 | `8.5` | `E5` | `0.5` | 6th of `G6/9` (bright flick) |
| Bar 2 | `9.0` | `B4` | `2.0` | 3rd of `G6/9` (open horizon — invites Phrase 2 or loops cleanly) |
| Bar 2 | `11.0` | `rest` | `1.0` | Breath |

*(Bar 1 sum = `11.0` counts; Bar 2 sum = `11.0` counts; total = `22.0` counts = `17.6 s`.)*

---

## 3. One Long Tune in Seven Phrases

All seven phrases share the same two-bar, four-chord cycle (`Am9 → Fmaj7 | Dm9 → G6/9`, `22.0` counts = `17.6 s` per phrase). That gives `score/score.js` a major structural advantage: **any subset of recovered sections can be active in any order without ever clashing with the chords.** While sections are still missing, their two-bar slots remain open instrumental water over the repeating figure, leaving the player hearing fragments of a larger song; only when all seven sections are back do Phrases 1–7 join end-to-end into one unbroken **14-bar (`154`-count, `123.2 s`)** melody.

The overall melodic arch across the seven phrases:
1. **Phrase 1 — Laying Out** (`A4–F5`): Sets the dotted-step motif and pauses open on `B4`.
2. **Phrase 2** (`A4–G5`): Resolves `B4 → C5`, lifts to `G5`, and curves warmly down to `A4`.
3. **Phrase 3** (`D4–B4`): Drops into intimate low water (`E4–D4`), then climbs steadily back out to `B4`.
4. **Phrase 4** (`A4–G5`): Long bowed suspensions (`E5` and `D5` held across counts 5–7) that bridge both `5 + 6` and the misremembered `7 + 4`, opening up to `G5`.
5. **Phrase 5** (`A4–G5`): Buoyant, dancing syncopation from the rehearsal floor, cresting at `G5`.
6. **Phrase 6** (`B4–A5`): The **sole `A5` summit** of the entire tune — wide, luminous vocal arches descending gently to `B4`.
7. **Phrase 7** (`G4–E5`): Recalls Phrase 1's opening (`E5–C5–B4`) and bends it homeward to `A4`, closing the circle.

---

### Phrase 1 — Section 1: **Laying Out** *(LAYING OUT'S PHRASE)*
*Identical to Section 2.4 above. Owning section: Organ 1 (sung by Clarinet in ensemble, or upper manual / solo voice when heard alone).*

| Bar | Start Count | Note | Length (counts) |
|---|---:|---|---:|
| Bar 1 (`Am9 → Fmaj7`) | `1.0` | `rest` | `1.0` |
| Bar 1 | `2.0` | `E5` | `1.5` |
| Bar 1 | `3.5` | `C5` | `0.5` |
| Bar 1 | `4.0` | `B4` | `1.0` |
| Bar 1 | `5.0` | `C5` | `1.0` |
| Bar 1 | `6.0` | `E5` | `3.0` |
| Bar 1 | `9.0` | `C5` | `1.0` |
| Bar 1 | `10.0` | `A4` | `1.0` |
| Bar 1 | `11.0` | `rest` | `1.0` |
| Bar 2 (`Dm9 → G6/9`) | `1.0` | `rest` | `1.0` |
| Bar 2 | `2.0` | `F5` | `1.5` |
| Bar 2 | `3.5` | `E5` | `0.5` |
| Bar 2 | `4.0` | `D5` | `1.0` |
| Bar 2 | `5.0` | `C5` | `1.0` |
| Bar 2 | `6.0` | `D5` | `2.5` |
| Bar 2 | `8.5` | `E5` | `0.5` |
| Bar 2 | `9.0` | `B4` | `2.0` |
| Bar 2 | `11.0` | `rest` | `1.0` |

### Phrase 2 — Section 2 *(Clarinet's section — Answering Step)*
*Picks up Phrase 1's open `B4` with a tender half-step resolution to `C5`, climbs to `G5`, and settles on `A4`.*

| Bar | Start Count | Note | Length (counts) |
|---|---:|---|---:|
| Bar 3 (`Am9 → Fmaj7`) | `1.0` | `C5` | `2.0` |
| Bar 3 | `3.0` | `D5` | `1.0` |
| Bar 3 | `4.0` | `E5` | `1.0` |
| Bar 3 | `5.0` | `G5` | `1.0` |
| Bar 3 | `6.0` | `E5` | `2.0` |
| Bar 3 | `8.0` | `D5` | `1.0` |
| Bar 3 | `9.0` | `C5` | `2.0` |
| Bar 3 | `11.0` | `rest` | `1.0` |
| Bar 4 (`Dm9 → G6/9`) | `1.0` | `D5` | `1.5` |
| Bar 4 | `2.5` | `C5` | `0.5` |
| Bar 4 | `3.0` | `A4` | `1.0` |
| Bar 4 | `4.0` | `C5` | `1.0` |
| Bar 4 | `5.0` | `E5` | `1.0` |
| Bar 4 | `6.0` | `D5` | `2.5` |
| Bar 4 | `8.5` | `B4` | `0.5` |
| Bar 4 | `9.0` | `A4` | `2.0` |
| Bar 4 | `11.0` | `rest` | `1.0` |

### Phrase 3 — Section 3 *(Bass Clarinet's section — Low Water)*
*Dips warmly into the low chest register (`D4–B4`, ideal for Viola or Bass Clarinet's singing clarion/upper-chalumeau), creating vertical contrast before rising back out to `B4`.*

| Bar | Start Count | Note | Length (counts) |
|---|---:|---|---:|
| Bar 5 (`Am9 → Fmaj7`) | `1.0` | `rest` | `1.0` |
| Bar 5 | `2.0` | `E4` | `2.0` |
| Bar 5 | `4.0` | `G4` | `1.0` |
| Bar 5 | `5.0` | `A4` | `1.0` |
| Bar 5 | `6.0` | `A4` | `2.0` |
| Bar 5 | `8.0` | `G4` | `1.0` |
| Bar 5 | `9.0` | `E4` | `2.0` |
| Bar 5 | `11.0` | `rest` | `1.0` |
| Bar 6 (`Dm9 → G6/9`) | `1.0` | `rest` | `1.0` |
| Bar 6 | `2.0` | `F4` | `1.5` |
| Bar 6 | `3.5` | `E4` | `0.5` |
| Bar 6 | `4.0` | `D4` | `1.0` |
| Bar 6 | `5.0` | `F4` | `1.0` |
| Bar 6 | `6.0` | `G4` | `2.5` |
| Bar 6 | `8.5` | `A4` | `0.5` |
| Bar 6 | `9.0` | `B4` | `2.0` |
| Bar 6 | `11.0` | `rest` | `1.0` |

### Phrase 4 — Section 4 *(Viola's section — The Wrong Count)*
*Long, aching bowed suspensions (`E5` and `D5` held from count 5.0 to count 8.0) built to pull across both `5 + 6` and the misremembered `7 + 4` division, lifting on `G5` at the close.*

| Bar | Start Count | Note | Length (counts) |
|---|---:|---|---:|
| Bar 7 (`Am9 → Fmaj7`) | `1.0` | `C5` | `2.0` |
| Bar 7 | `3.0` | `D5` | `1.0` |
| Bar 7 | `4.0` | `B4` | `1.0` |
| Bar 7 | `5.0` | `E5` | `3.0` |
| Bar 7 | `8.0` | `C5` | `1.5` |
| Bar 7 | `9.5` | `A4` | `0.5` |
| Bar 7 | `10.0` | `C5` | `1.0` |
| Bar 7 | `11.0` | `rest` | `1.0` |
| Bar 8 (`Dm9 → G6/9`) | `1.0` | `D5` | `2.0` |
| Bar 8 | `3.0` | `F5` | `1.0` |
| Bar 8 | `4.0` | `E5` | `1.0` |
| Bar 8 | `5.0` | `D5` | `3.0` |
| Bar 8 | `8.0` | `E5` | `2.0` |
| Bar 8 | `10.0` | `G5` | `1.0` |
| Bar 8 | `11.0` | `rest` | `1.0` |

### Phrase 5 — Section 5 *(Marimba's section — Turning Out)*
*Lighter, kinetic, and buoyant — springing off Phrase 4's `G5` with dancing dotted-eighth figures and returning to `G5` to launch the climax.*

| Bar | Start Count | Note | Length (counts) |
|---|---:|---|---:|
| Bar 9 (`Am9 → Fmaj7`) | `1.0` | `G5` | `1.5` |
| Bar 9 | `2.5` | `E5` | `0.5` |
| Bar 9 | `3.0` | `C5` | `1.0` |
| Bar 9 | `4.0` | `D5` | `1.0` |
| Bar 9 | `5.0` | `E5` | `1.0` |
| Bar 9 | `6.0` | `G5` | `1.5` |
| Bar 9 | `7.5` | `E5` | `0.5` |
| Bar 9 | `8.0` | `C5` | `1.0` |
| Bar 9 | `9.0` | `A4` | `2.0` |
| Bar 9 | `11.0` | `rest` | `1.0` |
| Bar 10 (`Dm9 → G6/9`) | `1.0` | `F5` | `1.5` |
| Bar 10 | `2.5` | `E5` | `0.5` |
| Bar 10 | `3.0` | `D5` | `1.0` |
| Bar 10 | `4.0` | `C5` | `1.0` |
| Bar 10 | `5.0` | `A4` | `1.0` |
| Bar 10 | `6.0` | `B4` | `1.5` |
| Bar 10 | `7.5` | `D5` | `0.5` |
| Bar 10 | `8.0` | `E5` | `1.0` |
| Bar 10 | `9.0` | `G5` | `2.0` |
| Bar 10 | `11.0` | `rest` | `1.0` |

### Phrase 6 — Section 6 *(Wordless Voice's section — Opening Night)*
*The emotional summit of the entire tune: broad, unhurried vocal arches reaching the piece's only `A5`, then easing gently back down to `B4`.*

| Bar | Start Count | Note | Length (counts) |
|---|---:|---|---:|
| Bar 11 (`Am9 → Fmaj7`) | `1.0` | `A5` | `2.5` |
| Bar 11 | `3.5` | `G5` | `0.5` |
| Bar 11 | `4.0` | `E5` | `2.0` |
| Bar 11 | `6.0` | `A5` | `2.5` |
| Bar 11 | `8.5` | `G5` | `0.5` |
| Bar 11 | `9.0` | `E5` | `2.0` |
| Bar 11 | `11.0` | `rest` | `1.0` |
| Bar 12 (`Dm9 → G6/9`) | `1.0` | `F5` | `2.0` |
| Bar 12 | `3.0` | `E5` | `1.0` |
| Bar 12 | `4.0` | `D5` | `2.0` |
| Bar 12 | `6.0` | `E5` | `2.0` |
| Bar 12 | `8.0` | `D5` | `1.0` |
| Bar 12 | `9.0` | `B4` | `2.0` |
| Bar 12 | `11.0` | `rest` | `1.0` |

### Phrase 7 — Section 7 *(Organ 2's section — Clearing the Floor)*
*Recalls Phrase 1's opening (`E5–C5–B4`), turns inward to `A4` instead of leaping away, and settles softly home.*

| Bar | Start Count | Note | Length (counts) |
|---|---:|---|---:|
| Bar 13 (`Am9 → Fmaj7`) | `1.0` | `rest` | `1.0` |
| Bar 13 | `2.0` | `E5` | `1.5` |
| Bar 13 | `3.5` | `C5` | `0.5` |
| Bar 13 | `4.0` | `B4` | `1.0` |
| Bar 13 | `5.0` | `A4` | `1.0` |
| Bar 13 | `6.0` | `C5` | `3.0` |
| Bar 13 | `9.0` | `A4` | `2.0` |
| Bar 13 | `11.0` | `rest` | `1.0` |
| Bar 14 (`Dm9 → G6/9`) | `1.0` | `rest` | `1.0` |
| Bar 14 | `2.0` | `D5` | `2.0` |
| Bar 14 | `4.0` | `C5` | `1.0` |
| Bar 14 | `5.0` | `A4` | `1.0` |
| Bar 14 | `6.0` | `B4` | `2.0` |
| Bar 14 | `8.0` | `G4` | `1.0` |
| Bar 14 | `9.0` | `A4` | `2.0` |
| Bar 14 | `11.0` | `rest` | `1.0` |

---

## 4. Three-Minute Arrangement

Total length: **20 full 11-count bars (`176.0 s = 2:56`) + a 4-count closing `Am9` resolution and room tail ≈ `3:02`.**

### Voice Roles and Registral Separation (Preventing Midrange Mud)

| Voice | Stereo Position | Primary Register | Musical Role |
|---|---|---|---|
| **Rehearsal-Tape Piano** | Center (narrow, band-limited) | `A2–E5` | Framed memory — opens the piece from the old cassette, flashes once during the `7+4` slip, and closes the final chord. |
| **Organ 1** | Left (`-0.28`) | `D3–C5` | Warm 8'+4' wooden flute pipe stop carrying the 11-count figure (thins to quiet guide-tones whenever Marimba takes lead pulse). |
| **Bass Clarinet** | Center-left (`-0.06`) | `D2–G2` (chalumeau); `D4–B4` (clarion solo) | Velvety dancing bass (`3+2` / `3+3` in `5+6`, `3+2+2` / `2+2` in `7+4`); shadows Phrase 3 in its singing register. |
| **Clarinet** | Center-right (`+0.08`) | `A4–G5` | Primary singing woodwind lead (Phrases 1, 2, 5, and unison with Voice on Phrase 7); warm harmony a 3rd/6th below at the summit. |
| **Viola** | Far left (`-0.40`) | `A3–G5` | Dark bowed inner harmonies (`C4–A3–B3`), deep lyric lead on Phrase 3, and solo bowed suspensions on Phrase 4 (`7+4`). |
| **Marimba** | Right (`+0.34`) | `D3–C5` | Tactile rosewood pulse motor; interlocks with Organ 1 on the 11-count figure and plays exposed *pianissimo* after the late stop. |
| **Wordless Voice** | Mid-right (`+0.22`) | `A4–A5` | Airy mezzo-soprano `"oo/oh"` harmonic blooms, radiant soloist on Phrase 6's `A5` climax, and hushed solo reprise of Phrase 1. |
| **Organ 2** | Wide stereo (`±0.45`) | `E5–B5` (soft 8'+2' flute) | High, translucent sunlit chord halos entering only for the growth into the summit so all seven voices never fight the same octave. |

### Bar-by-Bar Timeline (`0:00 – 3:02`)

| Bars | Time | Division | Tune Phrase | Active Voices & Roles | Dynamic Shape |
|---|---|---|---|---|---|
| **1–2** | `0:00 – 0:17.6` | `5 + 6` | *(Prologue)* | **Rehearsal-Tape Piano** alone in Bar 1 (faint, warm mono chord outline of `Am9–Fmaj7`). In Bar 2, **Organ 1** fades gently in on the `5+6` figure while Piano dissolves away. | **Quiet (`pp → p`)** — stepping out of the tape into the room. |
| **3–4** | `0:17.6 – 0:35.2` | `5 + 6` | **Phrase 1 (Laying Out)** | **Organ 1** carries the `5+6` figure cleanly. **Clarinet** enters on Bar 3 count 2 with **Phrase 1**, completely unobstructed. **Bass Clarinet** slips in softly at Bar 4 (`D2`, `G2`), grounding the floor on the answering half of the tune. | **Intimate & clear (`mp`)** — the listener learns the tune immediately. |
| **5–6** | `0:35.2 – 0:52.8` | `5 + 6` | **Phrase 2** | **Bass Clarinet** plays the full `3+2` / `3+3` bass line. **Clarinet** continues into **Phrase 2**. **Viola** enters softly with sustained low inner thirds (`C4–A3`, `A3–B3`). | **Growing (`mp → mf`)** — warmth and depth fill in. |
| **7–8** | `0:52.8 – 1:10.4` | `5 + 6` | **Phrase 3** | **Marimba** enters crisply on the `5+6` figure, waking the 150-pulse dance motor. **Organ 1** drops back to soft guide-tones so Marimba sparkles. **Viola** takes the low-water **Phrase 3** (shadowed softly by **Bass Clarinet** in its upper register). **Clarinet rests** for two full bars. | **Buoyant & focused (`mf`)** — kinetic lift, open top register. |
| **9–10** | `1:10.4 – 1:28.0` | **`7 + 4`** | **Phrase 4** | **QUIET TURN / MEMORY SLIP.** **Marimba drops out** cleanly at Bar 9 beat 1. **Organ 1** and **Bass Clarinet** switch unmistakably to **`7 + 4`** (chords turning late on count 8). **Viola** sings **Phrase 4** alone, its held `E5` and `D5` suspensions pulling across counts 5–7. On Bar 10 count 8, the **Rehearsal-Tape Piano** touches a single ghostly `G6/9` chord as the late turn lands. | **Quiet & suspended (`p`)** — stark contrast; the wrong count feels physical. |
| **11–12** | `1:28.0 – 1:45.6` | **`5 + 6`** | **Phrase 5** | **RECOVERY.** **Marimba** bursts back in on Bar 11 beat 1, snapping the floor back to generous `5 + 6`. **Clarinet** returns brightly with dancing **Phrase 5**. **Wordless Voice** enters softly on warm sustained halos (`A4–C5–E5`). **Organ 2** begins a slow, distant high shimmer (`E5–B5`). | **Growing steadily (`mf → f`)** — joy and momentum return. |
| **13–14** | `1:45.6 – 2:03.2` | `5 + 6` | **Phrase 6** | **THE SUMMIT — ALL SEVEN VOICES.** **Bass Clarinet** + **Organ 1** pedal anchor the bass; **Organ 1** + **Marimba** interlock the `5+6` figure left/right; **Viola** plays a flowing inner counter-line; **Clarinet** shadows a 3rd/6th below the tune; **Organ 2** glows high above; **Wordless Voice** takes **Phrase 6**, hitting the piece's sole `A5` climax. | **Fullest bloom (`f`, wide dynamic headroom)** — radiant, never congested. |
| **15–16** | `2:03.2 – 2:20.8` | `5 + 6` | **Phrase 7** | **Wordless Voice** and **Clarinet** share **Phrase 7** in warm unison, bringing the 14-bar song home to `A4`. Through Bar 16, **Organ 2** fades out and **Marimba** softens. | **Warm descent (`f → mf`)** — completion and exhale. |
| **17–18** | `2:20.8 – 2:38.4` | `5 + 6` | **Phrase 1 Reprise** | **THE STOP.** On Bar 17 count 1, **Organ 1, Organ 2, Bass Clarinet, Viola, and Clarinet ALL STOP CLEANLY**, leaving a sudden pocket of open room air. **Marimba alone** plays the `5+6` figure *pianissimo* (footsteps on an empty stage) while **Wordless Voice** sings **Phrase 1 (Laying Out)** bare and tender. In Bar 18, **Viola** and **Bass Clarinet** steal back in *pp* for the last `Dm9 → G6/9` turn. | **Hushed & exposed (`pp → p`)** — the emotional heart of the piece. |
| **19–20** | `2:38.4 – 2:56.0` | `5 + 6` | *(Coda echo)* | **Organ 1** rejoins softly for one last pass of the `5+6` figure; **Clarinet** echoes only the 4-note opening sigh (`E5–C5–B4–C5`) in Bar 19 and falls silent. In Bar 20 voices peel away one by one: **Marimba** stops after count 5 (`Dm9`); **Viola** fades out at count 8; **Organ 1** slows and softens through count 11. | **Dissolving (`p → ppp`)** — dancers leaving the hall. |
| **End** | `2:56.0 – 3:02.0` | — | *(Final chord)* | On Bar 21 beat 1 (`2:56.0`), **Rehearsal-Tape Piano**, **Organ 1**, and **Bass Clarinet** sound one final calm **`Am9`** (`A2, A3, E4, B4, C5`) for `4.0` counts (`3.2 s`) and let the room reverb decay cleanly to silence by `3:02`. | **Stillness (`pp → silence`)**. |

### Practical Notes for `score/score.js`
- **Dynamic leveling:** Never compress seven voices down to the same loudness as one voice. Allow roughly **10–12 dB of real dynamic rise** between solo Laying Out (Bars 3–4) and the seven-voice summit (Bars 13–14).
- **Worn-down / fading state:** Because the figure and tune are cleanly separated in pitch range and rhythm, "wearing down" a recovered section works naturally in code by (a) thinning `0.5`-count off-pulses in Organ 1/Marimba while keeping counts 1 and 6 (or 1 and 8), (b) slightly narrowing the low-pass filter toward the rehearsal-tape piano colour, and (c) letting individual melody notes drop to rests while the bass cycle continues.

---

## 5. Audio Sketch (`sketch/laying-out-sketch.wav` & `.mp3`)

The synthesis script lives at `sketch/render_laying_out.py` and renders two stereo files at `44.1 kHz` with zero external samples:
- `sketch/laying-out-sketch.wav` (`60.8 s`, 16-bit PCM stereo, peak `-1.50 dBFS`)
- `sketch/laying-out-sketch.mp3` (`60.8 s`, 192 kbps stereo)

### What the Sketch Shows
- **Exact tempo and meter:** Locked to `150` pulses/minute (`0.4 s` per pulse, `0.8 s` per count, `8.8 s` per 11-count bar).
- **The four-chord cycle and `5 + 6` figure clearly first (`0:00 – 0:17.6`, Bars 1–2):** Organ 1 (left), Marimba (right), and Bass Clarinet (center) play the exact `5 + 6` tables from Part 2 without melody so the chord turns on count 6 and the `3+2 | 3+3` pulse motor are completely transparent.
- **Laying Out's slow tune over `5 + 6` (`0:17.6 – 0:35.2`, Bars 3–4):** Clarinet sings the exact Phrase 1 melody from Section 2.4 clearly above the figure, warmed by low Viola inner thirds and a soft Wordless Voice bloom on the long `E5` (`Fmaj7`) and `D5` (`G6/9`) arrivals.
- **The misremembered `7 + 4` division with the tune over top (`0:35.2 – 0:52.8`, Bars 5–6):** Organ 1, Marimba, Bass Clarinet, and Viola switch cleanly to the exact `7 + 4` tables from Section 2.3. You hear `A2`/`Am9` strike a third time at count 6 (`0:39.2`) underneath the Clarinet's held `E5` before `Fmaj7` drops late at count 8 (`0:40.8`), and the same late shift on `Dm9 → G6/9` in Bar 6 (`0:48.0` → `0:49.6`).
- **Room space, register separation, and a real ending (`0:52.8 – 1:00.8`):** A synthesized wooden-hall stereo impulse response gives front-to-back depth, and the final `Am9` resolution (`A4` on Clarinet) tapers naturally into room decay rather than cutting off abruptly.

### What the Sketch Does Not Show
- **Phrases 2 through 7 of the full tune:** Only Laying Out's phrase (**Phrase 1**) is rendered here, repeated once over `5 + 6` and once over `7 + 4`. The full 14-bar seven-phrase melodic arc belongs to the full piece in Part 3.
- **The full three-minute form and dramatic stops:** The sketch does not include the Rehearsal-Tape Piano prologue/epilogue, Organ 2's upper-register shimmer, the seven-voice summit on Phrase 6's `A5`, or the exposed stop-and-reprise at Bar 17 from Part 4.
- **Browser WebAudio engine constraints or interactive wear/thinning:** The sketch is an offline Python/SciPy reference render (`44.1 kHz` convolution reverb and additive/formant synthesis) intended as a musical target for pitch, balance, phrasing, and groove when tuning the live browser synthesis in `score/score.js`.
