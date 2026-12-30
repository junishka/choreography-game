# Chapter 3 — Mooring (Noor's Half): Round Three (Piano — Version G)

> **Audio files actually listened to in Round Three:**
> - Game upright-piano references: `repo/score/preview/1-shop-tape-ruths-piano-both.mp3`, `repo/score/preview/g-laying-out-piano.mp3`.
> - New Round Three renders (listened to in full, balanced by ear, and listened to again in full on the final render): `out/sketch/instrument-piano.mp3`, `out/sketch/mooring-G.mp3`, `out/sketch/piece-so-far-G.mp3`.
> - Round One and Round Two files (`answer.md`, `answer-2.md`, `mooring-A..F.mp3`, `piece-so-far-A..F.mp3`, `instrument-french-horn/guitar/vibraphone.mp3`, `horn.mp3`, `hum.mp3`) were left untouched.

---

## 1. The Sound: Real Recorded Upright Piano (`repo/score/samples/piano-*.mp3`)

No piano note is synthesised. `out/sketch/piano_sampler.py` builds every note directly from the game's existing CC0 upright piano recordings in `repo/score/samples/piano-*.mp3` (originally from VCSL's Knight upright piano sustains, listed in `repo/score/CREDITS.md`), placed inside the band's wooden theatre room (`rt60 = 1.85 s`, wet send `0.32–0.34`, same `35 Hz` highpass and `1600 Hz +0.9 dB` air shelf as `render_laying_out_v2.py`).

Playback follows `repo/score/score.js` (lines `794–809` and `1571–1585`) verbatim:
- **Front-silence trim & peak levelling:** trims encoder silence to `4 ms` before `1.2%` of peak, then normalises each struck take by peak.
- **Velocity layer:** `vel <= 0.62` selects `piano-<note>-soft.mp3`; `vel > 0.62` selects `piano-<note>.mp3`.
- **Nearest recorded pitch & exact tuning compensation:** matches `score.js`'s ascending-MIDI nearest-neighbour rule (strict `<`, so `±2`-semitone ties pitch UP from the lower recorded note) and applies `rate = 2 ** ((target_midi - sample_midi - cents / 100) / 12)` using the exact per-take `cents` values measured in `repo/score/samples/chapter1.js`.
- **Damper release:** uses `score.js`'s struck felt-damper exponential decay (`shut = 0.085–0.11 s`) when keys/pedal lift, and lets the real string decay ring out undamped on the stage ending.

### Recorded source for every pitch used in Version G (`D2–A4`)

| Pitch (MIDI) | Hand(s) in G | Recorded Source File (MIDI) | Semitone Shift | Measured Offset & Net Repitch |
|---|---|---|---|---|
| `D2` (`38`) | Left | `piano-Cs2.mp3` / `-soft` (`37`) | `+1 st` | soft `-6c` (net `+106c`), loud `-6c` (net `+106c`) |
| `F2` (`41`) | Left | `piano-F2.mp3` / `-soft` (`41`) | `0 st` | soft `+2c` (net `-2c`), loud `+2c` (net `-2c`) |
| `G2` (`43`) | Left / Right | `piano-F2.mp3` / `-soft` (`41`) | `+2 st` | soft `+2c` (net `+198c`), loud `+2c` (net `+198c`) |
| `A2` (`45`) | Left | `piano-A2.mp3` / `-soft` (`45`) | `0 st` | soft `-4c` (net `+4c`), loud `-2c` (net `+2c`) |
| `C3` (`48`) | Left | `piano-Cs3.mp3` / `-soft` (`49`) | `-1 st` | soft `+2c` (net `-102c`), loud `+2c` (net `-102c`) |
| `D3` (`50`) | Left / Right | `piano-Cs3.mp3` / `-soft` (`49`) | `+1 st` | soft `+2c` (net `+98c`), loud `+2c` (net `+98c`) |
| `E3` (`52`) | Left | `piano-F3.mp3` / `-soft` (`53`) | `-1 st` | soft `0c` (net `-100c`), loud `0c` (net `-100c`) |
| `F3` (`53`) | Right | `piano-F3.mp3` / `-soft` (`53`) | `0 st` | soft `0c` (net `0c`), loud `0c` (net `0c`) |
| `F#3` (`54`) | Left / Right | `piano-F3.mp3` / `-soft` (`53`) | `+1 st` | soft `0c` (net `+100c`), loud `0c` (net `+100c`) |
| `G3` (`55`) | Left / Right | `piano-F3.mp3` / `-soft` (`53`) | `+2 st` | soft `0c` (net `+200c`), loud `0c` (net `+200c`) |
| `A3` (`57`) | Left / Right | `piano-A3.mp3` / `-soft` (`57`) | `0 st` | soft `+2c` (net `-2c`), loud `+4c` (net `-4c`) |
| `B3` (`59`) | Left / Right | `piano-A3.mp3` / `-soft` (`57`) | `+2 st` | soft `+2c` (net `+198c`), loud `+4c` (net `+196c`) |
| `C4` (`60`) | Left / Right | `piano-Cs4.mp3` / `-soft` (`61`) | `-1 st` | soft `+4c` (net `-104c`), loud `+6c` (net `-106c`) |
| `D4` (`62`) | Right | `piano-Cs4.mp3` / `-soft` (`61`) | `+1 st` | soft `+4c` (net `+96c`), loud `+6c` (net `+94c`) |
| `E4` (`64`) | Left / Right | `piano-F4.mp3` / `-soft` (`65`) | `-1 st` | soft `+4c` (net `-104c`), loud `+4c` (net `-104c`) |
| `F#4` (`66`) | Right | `piano-F4.mp3` / `-soft` (`65`) | `+1 st` | soft `+4c` (net `+96c`), loud `+4c` (net `+96c`) |
| `G4` (`67`) | Right | `piano-F4.mp3` / `-soft` (`65`) | `+2 st` | soft `+4c` (net `+196c`), loud `+4c` (net `+196c`) |
| `A4` (`69`) | Right | `piano-A4.mp3` / `-soft` (`69`) | `0 st` | soft `+4c` (net `-4c`), loud `+6c` (net `-6c`) |

### Listening check for stretched notes (`out/sketch/instrument-piano.mp3`)
Every pitch in Version G sits within `0` to `±2` semitones of a real recording; **no pitch exceeds 2 semitones.** Listening note-by-note across `instrument-piano.mp3` (`0:00–0:11`):
- All `0`-semitone and `±1`-semitone notes (`D2, F2, A2, C3, D3, E3, F3, F#3, A3, C4, D4, E4, F#4, A4`) sound completely natural, with zero audible stretch.
- On the four **`+2`-semitone** ties (`G2` from `F2`, `G3` from `F3`, `B3` from `A3`, `G4` from `F4`), pitching up by a whole tone speeds the sample by `12.2%`, making the hammer attack slightly tighter and shortening the decay slightly compared with unshifted neighbours (`A3`, `A4`). This is faintly perceptible on isolated sustained **`G3`** (`0:04.0`) and **`G4`** (`0:08.7`), which sound a touch brighter and shorter-lived than `A3`/`A4`, and **`G2`** (`0:01.5`) has a slightly firmer bass-string snap than `D2`. In running phrases (`mooring-G.mp3`), none of them reads as stretched or synthetic.

---

## 2. Version G — *The Upright Counterweight* (Solo Upright Piano, Two Hands)

### Design decisions & every change from Version D (and why no G2 is needed)

1. **No First Organ — the piano's own left hand takes the counterweight role.**
   - Keeping Chapter 1's organ pad underneath a real upright piano blurs the wooden strings, masks the crisp damper-pedal release at count 8, and crowds Chapter 3 with Laying Out's texture. Giving the counterweight anchors to the pianist's left hand (strictly voiced *below* the right hand so two real hands never collide) keeps Mooring stark, solitary, and open for Piet's viola.
2. **Exact itemized changes from Version D (`french_horn` + `organ`):**
   - **Right hand keeps 23 of D's 24 notes verbatim** (`0–13` and `18–47` stay at the exact same pulse, pitch, and length so the developer compares colour, not tune).
   - **Change 1 — Count 7 lean (`pulses 12–13`, `Fmaj7`) — two-step pedaled left hand prevents the piano dying mid-lean:** Measured directly on `piano-A4.mp3`, a single struck `A4` drops over `25 dB` within two pulses (`0.8 s`). In Version D, a brass horn holds `A4` steadily to pulse 14; on a piano, a bare `A4` dies before count 8 arrives. Therefore, while the right hand strikes a bell-clear `A4` on pulse `12`, the left hand sets down a deep, long-ringing `F2–C3–A3` anchor on pulse `12` (held with the sustain pedal through pulse `13`) and softly adds an inner `C4–E4` thumb touch on pulse `13` (soft velocity layer) — keeping the `Fmaj7` halo alive right up to pulse `14` without adding a knock to Noor's right-hand rhythm.
   - **Change 2 — Count 8 ("hand gone") & Count 9 ("she stays"), right hand shifts `C4` from pulse `15` to pulse `16`:** In Version D, pulse `14` is a 1-pulse rest and `C4` enters on `15–16` (resting on `17`). On the upright piano, lifting the sustain pedal dead clean on pulse `14` drops the entire ringing `F2–C3–A3–C4–E4–A4` soundboard into dry air — giving that release **two full pulses of total silence (`14–15`)** makes the missing wrist physically startling. `C4` then lands softly and dryly (unpedaled, left hand still off the keys) right on count 9's downbeat (`pulse 16`, length `2`), bridging straight into `18 F3` so the decaying upright never goes awkwardly dead at pulse `17`. (Against Piet's viola `C5` at `16–19`, `C4` makes a pure octave `P8` — zero clashes.)
   - **Change 3 — First fall (`pulse 28`, count 15, "both hands go down") — bare two-hand octave impact `D2 + D3`:** In D, the organ stayed silent at `27–29`. On piano, the left hand lifts on pulse `27` (leaving right-hand `A3` bare in mid-air) and then drops a single bare hollow sub-bass **`D2`** at pulse `28` directly underneath right-hand **`D3`** — literally both hands hitting the floor together.
   - **Change 4 — Second fall (`pulse 40`, count 21, "goes down lower") — left hand vanishes completely:** Left hand lifts at `39` and stays off the keys through `41`, while the right hand drops all the way into the bass alone onto a heavy, resonant solo **`G2`** (`40–41`), deeper and more solitary than the first fall.
   - **Change 5 — Left-hand open voicings & stage ending (`42–47`):** Replaces D's organ clusters with open upright fifths/tenths (`A2–E3–G3`, `A2–E3–A3`, `F2–C3`, `D2–A2–F#3`, `D2–A2–E3`, `G2–D3–A3`) strictly below the right hand. On the stage ending (`replace_from_pulse: 42`), the left hand gently re-strikes `G2–D3–B3` on pulse `45` under right-hand `D4 (45) → E4 (46)` and holds the sustain pedal down so the real upright strings die away naturally into the hall.
3. **Why only G (no G2):** Because D's line is already built out of crisp `1`- and `2`-pulse notes with clear rests and deep tenor/bass drops (`F3, D3, G2`), once those five piano-specific adaptations are made, G sounds completely idiomatic on the upright piano — warm, weighted, clear at count 8, and seamless after Herring in `piece-so-far-G.mp3`. Writing a separate G2 with a brand-new tune would not clearly improve on G and would make direct comparison against D harder.

- **Sketch layout timestamps (identical to Rounds One & Two):**
  - `mooring-G.mp3` (`89.0 s`): knuckles `0.0 s`, pass 1 `20.4 s`, pass 2 `39.6 s`, pass 3 + stage ending `58.8 s`, learning speed (`rate = 0.75`, first two threes) `80.4 s`.
  - `piece-so-far-G.mp3` (`60.0 s`): Laying Out `0.0 s`, Herring `17.6 s`, Mooring G `38.4 s` (Mooring RMS `-23.83 dB` vs Herring `-23.33 dB` — within `0.50 dB`!).
- **Knuckle rhythm (24 knocks, identical to D except pulse `15 → 16`):** `0, 2, 3 | 6, 8, 9 | 12, 16 | 18, 21 | 24, 26, 27, 28 | 30, 33, 35 | 36, 38, 39, 40 | 42, 45, 47`.

#### Version G — Piano Right Hand (Noor's line, 48 pulses, loop form)

<!-- TABLE:G:piano_right -->
| Pulse | Length | Count | Note | Chord | Dance & Role |
|---|---|---|---|---|---|
| 0 | 2 | 1 | `A3` | `Am9` | Reach — long on one |
| 2 | 1 | 2 | `E4` | `Am9` | Kick pickup |
| 3 | 2 | 2–3 | `G4` | `Am9` | Turn |
| 5 | 1 | 3 | `rest` | `Am9` | Damper lifts before Three 2 |
| 6 | 2 | 4 | `B3` | `Am9` | Step — long on one |
| 8 | 1 | 5 | `E4` | `Am9` | Spring pickup |
| 9 | 2 | 5–6 | `G4` | `Am9` | Long step into lunge |
| 11 | 1 | 6 | `rest` | `Am9` | Pedal clears before lean |
| 12 | 2 | 7 | `A4` | `Fmaj7` | **The lean** — bell-clear top note, pedaled with LH |
| 14 | 2 | 8 | `rest` | `Fmaj7` | **Hand gone** — pedal snaps off, 2 full pulses dry silence |
| 16 | 2 | 9 | `C4` | `Fmaj7` | She stays — dry, soft, solitary note on count 9 |
| 18 | 2 | 10 | `F3` | `Fmaj7` | Leg rises behind her |
| 20 | 1 | 11 | `rest` | `Fmaj7` | Gap where Piet's viola enters (`A4`) |
| 21 | 2 | 11–12 | `A3` | `Fmaj7` | Up on one foot, spin begins |
| 23 | 1 | 12 | `rest` | `Fmaj7` | Pedal lifts before first fall |
| 24 | 2 | 13 | `F#4` | `D6/9` | **First fall** — bright spin peak |
| 26 | 1 | 14 | `D4` | `D6/9` | Dropping into lunge |
| 27 | 1 | 14 | `A3` | `D6/9` | Bare mid-air drop (LH off) |
| 28 | 2 | 15 | `D3` | `D6/9` | Both hands hit floor — rings octave over LH `D2` |
| 30 | 2 | 16 | `F#3` | `D6/9` | On hands, leg rises behind |
| 32 | 1 | 17 | `rest` | `D6/9` | Gap where Piet's viola enters (`E5`) |
| 33 | 2 | 17–18 | `A3` | `D6/9` | Over her arm, springing up |
| 35 | 1 | 18 | `B3` | `D6/9` | Pickup into second spin |
| 36 | 2 | 19 | `D4` | `G6/9` | **Second fall** — spins again |
| 38 | 1 | 20 | `B3` | `G6/9` | Drops |
| 39 | 1 | 20 | `G3` | `G6/9` | Lower (LH gone) |
| 40 | 2 | 21 | `G2` | `G6/9` | Deepest floor landing — heavy solo bass string |
| 42 | 2 | 22 | `B3` | `G6/9` | Over arm again, knee on floor |
| 44 | 1 | 23 | `rest` | `G6/9` | Gap where Piet's viola enters (`G5`) |
| 45 | 2 | 23–24 | `D4` | `G6/9` | Rising to bent stand |
| 47 | 1 | 24 | `E4` | `G6/9` | Loop pickup back to `A3` (pulse 0) |

#### Version G — Piano Left Hand (counterweight anchors, 48 pulses, loop form)

<!-- TABLE:G:piano_left -->
| Pulse | Length | Count | Notes | Chord | Role |
|---|---|---|---|---|---|
| 0 | 5 | 1–3 | `A2, E3, G3` | `Am9` | Warm open upright anchor across Three 1 (below RH `A3`) |
| 5 | 1 | 3 | `rest` | `Am9` | Damper lifts cleanly |
| 6 | 5 | 4–6 | `A2, E3, A3` | `Am9` | Open fifth + octave below RH `B3` |
| 11 | 1 | 6 | `rest` | `Am9` | Clears before lean |
| 12 | 1 | 7 | `F2, C3, A3` | `Fmaj7` | Deep resonant lean counterweight (pedaled through pulse 13) |
| 13 | 1 | 7 | `C4, E4` | `Fmaj7` | Soft inner thumb reinforcement keeping upright alive to pulse 14 |
| 14 | 4 | 8–9 | `rest` | `Fmaj7` | **Pedal snaps off at pulse 14** — silent across counts 8–9 |
| 18 | 5 | 10–12 | `F2, C3` | `Fmaj7` | Bare low upright fifth returning under RH `F3` |
| 23 | 1 | 12 | `rest` | `Fmaj7` | Clears before first fall |
| 24 | 3 | 13–14 | `D2, A2, F#3` | `D6/9` | Wide upright tenth under spin start |
| 27 | 1 | 14 | `rest` | `D6/9` | Brief air release before hands hit |
| 28 | 2 | 15 | `D2` | `D6/9` | Bare hollow sub-bass octave impact with RH `D3` |
| 30 | 5 | 16–18 | `D2, A2, E3` | `D6/9` | Open ninth catching recovery lift (below RH `F#3`) |
| 35 | 1 | 18 | `rest` | `D6/9` | Clears before second spin |
| 36 | 3 | 19–20 | `G2, D3, A3` | `G6/9` | Warm open anchor on second spin |
| 39 | 3 | 20–21 | `rest` | `G6/9` | Off the keys — RH plunges to bare solo `G2` alone |
| 42 | 5 | 22–24 | `G2, D3, A3` | `G6/9` | Returns under recovery stand |
| 47 | 1 | 24 | `rest` | `G6/9` | Clears cleanly for RH `E4 → A3` loop |

- **Way round & stage ending:** In the loop, RH `E4 (47)` falls a fifth to `A3 (0)` while the left hand rests on `47` so the dampers clear before `A2–E3–G3` returns. On the stage (`replace_from_pulse: 42`), RH plays `B3 (42, len 2), rest (44), D4 (45, len 1), E4 (46, len 2, undamped)` over LH `G2–D3–A3 (42, len 3)` → `G2–D3–B3 (45, len 3, undamped)`, letting the upright strings fade naturally into the room as Noor stands with both arms high.
- **Binding to Laying Out and Herring, and handing on to Piet:** Shares the exact `Am9–Fmaj7–D6/9–G6/9` spine, steps right out of Herring's closing `A4` (`0:38.4`) onto resonant `A2–E3–G3–A3`, and keeps **0 seconds, 0 sevenths, and 0 tritones** against Piet's existing viola (`TUNE_SEVEN[3]`, with `3/12` viola entries landing directly inside Noor's rests at `20, 32, 44`). When Piet's bowed viola joins in Chapter 4 (`mooring-together`), upright piano + solo viola gives total timbral separation (percussive wooden decay vs sustained bowed singing).
- **Remade form (rope tied to bollard, 23.2 s):** Follows counts 9–18 (`pulses 16–35`) at `rate = 2/3` via `tempoMap`. After count 8's pedal lift (`pulse 14`), the left hand drops all full chords and strikes only single bare low bass octaves/roots on the downbeats (`18 F2, 24 D2, 28 D2, 30 D2, 36 G2, 42 G2`), held with pedal across the widened slow gaps while the right hand drops the short passing steps (`26, 27, 35, 38, 39`).
- **What is forgotten first (`setMemory`):** First drop the left-hand inner chord tones (`E3, G3, A3, C3, F#3, C4, E4`) leaving only bare bass roots (`A2, F2, D2, G2`), then drop right-hand pickups (`2, 8, 35, 47`) and inner fall steps (`26, 27, 38, 39`). **Never drop** pulses `0 (A3), 12 (A4), 16 (C4), 24 (F#4), 28 (D2+D3), 36 (D4), 40 (G2), 45/46`.

---

## 3. The Story View (My Honest Perspective, Not My Decision)

Listening to `piece-so-far-G.mp3` straight after `1-shop-tape-ruths-piano-both.mp3`, the upright piano does **not** sound completely new — it sounds like **a striking return out of the cassette**. In Chapter 1, the player met this exact upright piano trapped inside a narrow, wobbly, hissing shop tape while Ruth called counts (`tape-laying-out`), and then spent the rest of Chapter 1 and all of Chapter 2 inside the woodwind-organ-marimba band. When the clean, full-room upright piano steps directly out of Herring at `0:38.4`, it feels both freshly bare against the band *and* unmistakably haunted by Ruth's rehearsal room.

The real story cost sits later in **Chapter 6 (Hedda and Ruth's flat)**. As `bible.md` stands, the piano is exclusively Ruth Ebeling's instrument — absent from the seven-piece pit band, heard once on Ambrose's tape, then physically turned to the wall ("It holds Ruth's refusal") until Ruth taps `"a piano part with no piano"` (`table-keys`) on her pencil-drawn kitchen table. If the upright piano steps to the front as Noor's live instrument in Chapter 3 — and then returns across `mooring-together`, `rehearsal`, `performance`, and `flood` — that turned-to-the-wall refusal loses part of its stark contrast, because the player has already heard a live piano answering the band for hours. That tension is only solved if the story embraces it (either admitting an upright piano into the pit as one of the seven — e.g. Chair 0 or Chair 2 doubling — or letting Mooring's piano feel like Ruth's rehearsal instrument bleeding into Noor's solitude before the band takes over in Chapter 4).

### Where Version G stands among all seven versions (A through G)

- **By ear alone, G is at the very top (tied for #1 with D).** Real recorded wooden hammers, strings, and felt dampers carry a physical weight and vulnerability in Mooring — especially the count-8 pedal drop and two-hand `D2+D3` fall — that rivals or beats every synthesised colour in the band, and `piece-so-far-G.mp3` sounds extraordinarily cohesive and moving.
- **For the whole game (music + story + seven-player pit), Version D (French Horn + First Organ) remains my #1 recommendation, with Version G a very close #2** (and **G jumps straight to #1** if the developer decides the emotional pull of a real upright piano — plus zero new sample work — outweighs keeping the piano strictly reserved for Ruth's tape and Chapter 6!).
  - Full ranking across all seven: **1. D** (French Horn + Organ: new brass family, keeps Ruth's piano untouched, pairs warmly with Piet's viola) · **2. G** (Real Upright Piano: best raw acoustic presence & zero new samples, small story trade-off with Ch 1 tape / Ch 6 kitchen) · **3. E** (Bass Clarinet + Nylon Guitar: keeps `bible.md` untouched while adding plucked strings) · **4. F** (Vibraphone + Bass Clarinet: starkest night-harbour atmosphere, lightest new-sample cost) · **5. A** (Bass Clarinet + Organ: best of Round One's all-band palette) · **6. B** (Bass Clarinet + Marimba) · **7. C** (Bass Clarinet + Ghost Clarinet, custom descending harmony).

---

## 4. What Version G Asks of the Game

- **New samples from `repo/score/samples/make-band.py`: ZERO.** Every single one of the 18 pitches (`D2–A4`, soft and loud) already lives in `repo/score/samples/chapter1.js` (`piano`), which is already loaded by `play/src/sound.js` from Chapter 1 onward. **0 KB added to `band-company.js`!**
- **What `score/score.js` needs:**
  1. **Route Mooring (`at.own === 2`) in `'band'` arrangement to the already-loaded `'piano'` slot** (sending `'piano'` through `this.band` — the sketch's own wooden room `B.dry`/`B.wet` at pan `+0.06` RH / `-0.16` LH, wet `0.32–0.34`, rather than the older `SEATS` reverb bus so it sits inside the exact same room as Laying Out and Herring!).
  2. **Add `piano_left` accompaniment table in `writtenChairs`** for `at.own === 2`, with sustain-pedal duration override (`eff_lp = 2` on pulse `12`, snapping off cleanly with `shut = 0.085 s` on pulse `14`, and undamped natural ring on the stage-ending bar `42–47`).
  3. **Same Mooring cue & engine fixes noted in Rounds 1–2:** replace `TUNE_SEVEN[2]` with Version G's right-hand `[midi, pulses, keep]` tuples; add `top: true, intro: 0, length: 48` + stage-ending override to `'mooring-noor-certain'`; set `rate: 0.75, top: true, intro: 0` on `'learn-mooring-noor'`; route `'table-tap'` (`tunes: [2]`) to Noor's 24 right-hand onsets at ~`-27 LUFS`; add piecewise-linear `tempoMap` (`[[0, 1], [16, 2/3], [36, 1]]`) + sparse Mooring `remade` branch for `'mooring-noor-remade'`; route `'ship-horn'` and `'hum-solo'` through `score.sound()`.
- **Repo doc lines if G is chosen (piano carries Noor's line):** `repo/story/bible.md` lines `51, 62, 71, 84, 241, 530, 532` (and reconciling line `62`'s "keeps the piano for Ruth's rehearsal tape"); `repo/score/README.md` lines `15, 146, 165`; `repo/score/score.js` lines `3, 48, 447`; `repo/design/chapter3/plan.md` lines `59, 225`. Zero lines in `chapter1.ink`–`chapter4.ink` need changing.

---

## 5. Checks (`out/check.py`)

```text
=== 1. TIMING & 48-PULSE COVERAGE (versions.json) ===
PASS Version A (The Counterweight, lead=bass_clarinet): 48 pulse chords defined
PASS Version A: knuckles matches bass_clarinet onsets exactly (24 knocks)
PASS Version A/bass_clarinet: sums to 48.0 pulses, 0 gaps, 0 overlaps (24 note events, 8.0 pulses rest)
PASS Version A/organ: sums to 48.0 pulses, 0 gaps, 0 overlaps (36 note events, 15.0 pulses rest)
PASS Version A/bass_clarinet stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps
PASS Version A/organ stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps
PASS Version B (The Count Held Upright, lead=bass_clarinet): 48 pulse chords defined
PASS Version B: knuckles matches bass_clarinet onsets exactly (18 knocks)
PASS Version B/bass_clarinet: sums to 48.0 pulses, 0 gaps, 0 overlaps (18 note events, 13.0 pulses rest)
PASS Version B/marimba: sums to 48.0 pulses, 0 gaps, 0 overlaps (31 note events, 17.0 pulses rest)
PASS Version B/bass_clarinet stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps
PASS Version B/marimba stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps
PASS Version C (The Turning Bollard, lead=bass_clarinet): 48 pulse chords defined
PASS Version C: knuckles matches bass_clarinet onsets exactly (26 knocks)
PASS Version C/bass_clarinet: sums to 48.0 pulses, 0 gaps, 0 overlaps (26 note events, 6.0 pulses rest)
PASS Version C/clarinet: sums to 48.0 pulses, 0 gaps, 0 overlaps (3 note events, 42.0 pulses rest)
PASS Version C/bass_clarinet stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps
PASS Version C/clarinet stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps
PASS Version D (The Brass Counterweight, lead=french_horn): 48 pulse chords defined
PASS Version D: knuckles matches french_horn onsets exactly (24 knocks)
PASS Version D/french_horn: sums to 48.0 pulses, 0 gaps, 0 overlaps (24 note events, 8.0 pulses rest)
PASS Version D/organ: sums to 48.0 pulses, 0 gaps, 0 overlaps (36 note events, 15.0 pulses rest)
PASS Version D/french_horn stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps
PASS Version D/organ stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps
PASS Version E (Rope Over Wood, lead=bass_clarinet): 48 pulse chords defined
PASS Version E: knuckles matches bass_clarinet onsets exactly (22 knocks)
PASS Version E/bass_clarinet: sums to 48.0 pulses, 0 gaps, 0 overlaps (22 note events, 10.0 pulses rest)
PASS Version E/guitar: sums to 48.0 pulses, 0 gaps, 0 overlaps (40 note events, 6.0 pulses rest)
PASS Version E/bass_clarinet stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps
PASS Version E/guitar stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps
PASS Version F (Harbour Light on Steel, lead=vibraphone): 48 pulse chords defined
PASS Version F: knuckles matches vibraphone onsets exactly (22 knocks)
PASS Version F/vibraphone: sums to 48.0 pulses, 0 gaps, 0 overlaps (22 note events, 11.0 pulses rest)
PASS Version F/bass_clarinet: sums to 48.0 pulses, 0 gaps, 0 overlaps (8 note events, 18.0 pulses rest)
PASS Version F/vibraphone stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps
PASS Version F/bass_clarinet stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps
PASS Version G (The Upright Counterweight, lead=piano_right): 48 pulse chords defined
PASS Version G: knuckles matches piano_right onsets exactly (24 knocks)
PASS Version G/piano_right: sums to 48.0 pulses, 0 gaps, 0 overlaps (24 note events, 8.0 pulses rest)
PASS Version G/piano_left: sums to 48.0 pulses, 0 gaps, 0 overlaps (26 note events, 13.0 pulses rest)
PASS Version G/piano_right stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps
PASS Version G/piano_left stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps

=== 2. NOTES AGAINST CHORDS ===
PASS Version A: 68/68 notes belong to the named chord on every sounding pulse
PASS Version B: 52/52 notes belong to the named chord on every sounding pulse
PASS Version C: 31/31 notes belong to the named chord on every sounding pulse
PASS Version D: 68/68 notes belong to the named chord on every sounding pulse
PASS Version E: 67/67 notes belong to the named chord on every sounding pulse
PASS Version F: 34/34 notes belong to the named chord on every sounding pulse
PASS Version G: 59/59 notes belong to the named chord on every sounding pulse

=== 3. NOOR'S LEAD LINE AGAINST PIET'S VIOLA (TUNE_SEVEN[3]) ===
PASS Version A [bass_clarinet] (loop): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M3:6, M6:8, P1/P8:18, P4:14, P5:16, m3:12, m6:6 | Piet entries in Noor's rests: 3/12
PASS Version A [bass_clarinet] (stage_ending): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M3:6, M6:8, P1/P8:18, P4:12, P5:16, m3:14, m6:6 | Piet entries in Noor's rests: 3/12
PASS Version B [bass_clarinet] (loop): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M3:2, M6:6, P1/P8:8, P4:8, P5:30, m3:2, m6:14 | Piet entries in Noor's rests: 5/12
PASS Version B [bass_clarinet] (stage_ending): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M3:2, M6:6, P1/P8:8, P4:6, P5:30, m3:2, m6:16 | Piet entries in Noor's rests: 5/12
PASS Version C [bass_clarinet] (loop): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M3:4, M6:14, P1/P8:24, P4:17, P5:5, m3:11, m6:9 | Piet entries in Noor's rests: 1/12
PASS Version C [bass_clarinet] (stage_ending): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M3:4, M6:14, P1/P8:21, P4:17, P5:5, m3:11, m6:12 | Piet entries in Noor's rests: 1/12
PASS Version D [french_horn] (loop): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M3:6, M6:8, P1/P8:18, P4:14, P5:16, m3:12, m6:6 | Piet entries in Noor's rests: 3/12
PASS Version D [french_horn] (stage_ending): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M3:6, M6:8, P1/P8:18, P4:12, P5:16, m3:14, m6:6 | Piet entries in Noor's rests: 3/12
PASS Version E [bass_clarinet] (loop): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M3:6, M6:12, P1/P8:12, P4:16, P5:14, m3:6, m6:10 | Piet entries in Noor's rests: 3/12
PASS Version E [bass_clarinet] (stage_ending): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M3:6, M6:12, P1/P8:12, P4:14, P5:14, m3:10, m6:8 | Piet entries in Noor's rests: 3/12
PASS Version F [vibraphone] (loop): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M6:8, P1/P8:16, P4:20, P5:16, m3:4, m6:10 | Piet entries in Noor's rests: 3/12
PASS Version F [vibraphone] (stage_ending): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M6:8, P1/P8:14, P4:18, P5:16, m3:4, m6:14 | Piet entries in Noor's rests: 3/12
PASS Version G [piano_right] (loop): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M3:4, M6:8, P1/P8:20, P4:14, P5:16, m3:12, m6:6 | Piet entries in Noor's rests: 3/12
PASS Version G [piano_right] (stage_ending): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M3:4, M6:8, P1/P8:20, P4:12, P5:16, m3:14, m6:6 | Piet entries in Noor's rests: 3/12
NOTE Version C harmony vs Piet's existing viola: 4 non-chord tones: [(4, 'D5', 'Am9'), (5, 'D5', 'Am9'), (6, 'D5', 'Am9'), (7, 'D5', 'Am9')]

=== 4. MARKDOWN TABLE CROSS-CHECK (answer.md, answer-2.md & answer-3.md) ===
PASS answer.md table A/bass_clarinet: 32 rows, sum=48.0, 0 gaps, exact match to versions.json (24 notes)
PASS answer.md table A/organ: 16 rows, sum=48.0, 0 gaps, exact match to versions.json (36 notes)
PASS answer.md table B/bass_clarinet: 29 rows, sum=48.0, 0 gaps, exact match to versions.json (18 notes)
PASS answer.md table B/marimba: 43 rows, sum=48.0, 0 gaps, exact match to versions.json (31 notes)
PASS answer.md table C/bass_clarinet: 30 rows, sum=48.0, 0 gaps, exact match to versions.json (26 notes)
PASS answer.md table C/clarinet: 6 rows, sum=48.0, 0 gaps, exact match to versions.json (3 notes)
PASS answer-2.md table D/french_horn: 32 rows, sum=48.0, 0 gaps, exact match to versions.json (24 notes)
PASS answer-2.md table D/organ: 16 rows, sum=48.0, 0 gaps, exact match to versions.json (36 notes)
PASS answer-2.md table E/bass_clarinet: 31 rows, sum=48.0, 0 gaps, exact match to versions.json (22 notes)
PASS answer-2.md table E/guitar: 43 rows, sum=48.0, 0 gaps, exact match to versions.json (40 notes)
PASS answer-2.md table F/vibraphone: 32 rows, sum=48.0, 0 gaps, exact match to versions.json (22 notes)
PASS answer-2.md table F/bass_clarinet: 16 rows, sum=48.0, 0 gaps, exact match to versions.json (8 notes)
PASS answer-3.md table G/piano_right: 31 rows, sum=48.0, 0 gaps, exact match to versions.json (24 notes)
PASS answer-3.md table G/piano_left: 18 rows, sum=48.0, 0 gaps, exact match to versions.json (26 notes)

=== 5. CLIPPING & LOUDNESS AGAINST LAYING-OUT-CERTAIN ===
REF  ref_b_certain.f32        | dur=112.0s | LUFS=-19.30 | peak=0.433 | clipped=0
REF  ref_laying-out-certain.mp3 | dur=112.0s | LUFS=-19.50 | peak=0.420 | clipped=0
PASS mooring-A.mp3            | dur= 89.0s | LUFS=-19.80 (vs f32 -0.50 dB, vs mp3 -0.30 dB) | peak=0.359 (-8.89 dBFS) | clipped=0
PASS mooring-B.mp3            | dur= 89.0s | LUFS=-19.90 (vs f32 -0.60 dB, vs mp3 -0.40 dB) | peak=0.340 (-9.38 dBFS) | clipped=0
PASS mooring-C.mp3            | dur= 89.0s | LUFS=-19.90 (vs f32 -0.60 dB, vs mp3 -0.40 dB) | peak=0.366 (-8.74 dBFS) | clipped=0
PASS mooring-D.mp3            | dur= 89.0s | LUFS=-19.80 (vs f32 -0.50 dB, vs mp3 -0.30 dB) | peak=0.479 (-6.39 dBFS) | clipped=0
PASS mooring-E.mp3            | dur= 89.0s | LUFS=-19.80 (vs f32 -0.50 dB, vs mp3 -0.30 dB) | peak=0.457 (-6.81 dBFS) | clipped=0
PASS mooring-F.mp3            | dur= 89.0s | LUFS=-19.80 (vs f32 -0.50 dB, vs mp3 -0.30 dB) | peak=0.353 (-9.05 dBFS) | clipped=0
PASS mooring-G.mp3            | dur= 89.0s | LUFS=-19.90 (vs f32 -0.60 dB, vs mp3 -0.40 dB) | peak=0.690 (-3.22 dBFS) | clipped=0
PASS piece-so-far-A.mp3       | dur= 60.0s | LUFS=-19.90 (vs f32 -0.60 dB, vs mp3 -0.40 dB) | peak=0.414 (-7.67 dBFS) | clipped=0
PASS piece-so-far-B.mp3       | dur= 60.0s | LUFS=-19.80 (vs f32 -0.50 dB, vs mp3 -0.30 dB) | peak=0.417 (-7.60 dBFS) | clipped=0
PASS piece-so-far-C.mp3       | dur= 60.0s | LUFS=-19.90 (vs f32 -0.60 dB, vs mp3 -0.40 dB) | peak=0.408 (-7.79 dBFS) | clipped=0
PASS piece-so-far-D.mp3       | dur= 60.0s | LUFS=-19.90 (vs f32 -0.60 dB, vs mp3 -0.40 dB) | peak=0.486 (-6.27 dBFS) | clipped=0
PASS piece-so-far-E.mp3       | dur= 60.0s | LUFS=-19.90 (vs f32 -0.60 dB, vs mp3 -0.40 dB) | peak=0.401 (-7.94 dBFS) | clipped=0
PASS piece-so-far-F.mp3       | dur= 60.0s | LUFS=-19.90 (vs f32 -0.60 dB, vs mp3 -0.40 dB) | peak=0.384 (-8.32 dBFS) | clipped=0
PASS piece-so-far-G.mp3       | dur= 60.0s | LUFS=-19.80 (vs f32 -0.50 dB, vs mp3 -0.30 dB) | peak=0.552 (-5.16 dBFS) | clipped=0

--- Per-section RMS inside piece-so-far-*.mp3 ---
INFO piece-so-far-A.mp3       | LayingOut=-20.61 dB | Herring=-22.81 dB | Mooring=-25.68 dB (vs Herring -2.86 dB)
INFO piece-so-far-B.mp3       | LayingOut=-20.56 dB | Herring=-22.84 dB | Mooring=-26.01 dB (vs Herring -3.16 dB)
INFO piece-so-far-C.mp3       | LayingOut=-21.02 dB | Herring=-23.23 dB | Mooring=-23.39 dB (vs Herring -0.17 dB)
INFO piece-so-far-D.mp3       | LayingOut=-21.69 dB | Herring=-23.93 dB | Mooring=-22.10 dB (vs Herring +1.84 dB)
INFO piece-so-far-E.mp3       | LayingOut=-21.21 dB | Herring=-23.44 dB | Mooring=-23.09 dB (vs Herring +0.35 dB)
INFO piece-so-far-F.mp3       | LayingOut=-21.31 dB | Herring=-23.52 dB | Mooring=-22.55 dB (vs Herring +0.97 dB)
INFO piece-so-far-G.mp3       | LayingOut=-21.11 dB | Herring=-23.33 dB | Mooring=-23.83 dB (vs Herring -0.50 dB)

--- Solo instrument demos & non-musical sounds ---
PASS instrument-french-horn.mp3 | dur= 21.5s | LUFS=-19.90 | peak=0.504 (-5.96 dBFS) | clipped=0 (solo instrument demo)
PASS instrument-guitar.mp3      | dur= 21.5s | LUFS=-19.90 | peak=0.431 (-7.31 dBFS) | clipped=0 (solo instrument demo)
PASS instrument-vibraphone.mp3  | dur= 21.5s | LUFS=-19.80 | peak=0.358 (-8.91 dBFS) | clipped=0 (solo instrument demo)
PASS instrument-piano.mp3       | dur= 23.5s | LUFS=-19.90 | peak=0.658 (-3.63 dBFS) | clipped=0 (solo instrument demo)
PASS horn.mp3                   | dur=  5.0s | LUFS=-18.40 | peak=0.437 (-7.18 dBFS) | clipped=0 (non-musical sound)
PASS hum.mp3                    | dur=  4.0s | LUFS=-26.70 | peak=0.095 (-20.48 dBFS) | clipped=0 (non-musical sound)

=== SUMMARY ===
ALL CHECKS PASSED
```

---

## 6. What I Did Not Do or Could Not Check

- **Did not modify anything under `repo/`** (read-only): did not wire Version G into `score/score.js` or render it through the browser WebAudio engine (`render-ws.cjs`), so `score.js`'s live `AudioBufferSourceNode` linear/cubic resampling and `setTargetAtTime` damper curve were mirrored mathematically in `piano_sampler.py` rather than executed in Chrome.
- **Did not touch any Round One or Round Two audio or markdown files** (`answer.md`, `answer-2.md`, `mooring-A..F.mp3`, `piece-so-far-A..F.mp3`, `instrument-french-horn/guitar/vibraphone.mp3`, `horn.mp3`, `hum.mp3`, or `A..F` inside `versions.json`).
- **Did not write a separate G2 version** because Version G's piano adaptation of D already sits naturally on the real upright piano and lets the developer compare French Horn (D) vs Upright Piano (G) directly on the same tune.
- **Did not render standalone previews for `mooring-noor-remade` (`23.2 s`), `setMemory` decay curves, or a simultaneous piano + Piet viola duet (`mooring-together`)**: counterpoint against Piet's viola (`TUNE_SEVEN[3]`) was checked mathematically across all 96 half-pulses by `out/check.py` (0 seconds, 0 sevenths, 0 tritones).
