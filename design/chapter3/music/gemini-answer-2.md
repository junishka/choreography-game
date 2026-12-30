# Chapter 3 — Mooring (Noor's Half): Round Two

> **Audio files actually listened to in Round Two:**
> - Solo instrument prototypes auditioned before writing: `out/sketch/instrument-french-horn.mp3`, `out/sketch/instrument-guitar.mp3`, `out/sketch/instrument-vibraphone.mp3` (all three kept and refined by ear), plus two early scratch prototypes — bowed cello and dry bellows accordion — which were heard alone and rejected before writing.
> - All six Round Two sketches (listened to in full on the first render, balanced by ear, and listened to again in full on the final render): `out/sketch/mooring-D.mp3`, `out/sketch/mooring-E.mp3`, `out/sketch/mooring-F.mp3`, `out/sketch/piece-so-far-D.mp3`, `out/sketch/piece-so-far-E.mp3`, `out/sketch/piece-so-far-F.mp3`.
> - Reference renders from Round One kept unchanged: `out/ref_laying-out-certain.mp3`, `out/ref_herring-certain.mp3`, `out/sketch/mooring-A/B/C.mp3`, `out/sketch/piece-so-far-A/B/C.mp3`.

---

## 1. Loudness Decision From Round One (`piece-so-far`)

Round One's check noted that inside `piece-so-far-A.mp3` and `piece-so-far-B.mp3`, Mooring entered roughly `3 dB` under Herring (`-26 dB` vs `-23 dB` RMS) and `5 dB` under Laying Out (`-20.6 dB` RMS), while C sat level with Herring.

My decision for Round Two: **Mooring should feel sparser and more exposed than Laying Out and Herring, not quieter to the point of disappearing.** Laying Out and Herring put four to five band voices into the room at once; Mooring strips down to two players with wide silences. Dropping `5 dB` in RMS makes the transition at `0:38.4` feel like a volume dip rather than a change of instrumentation. In `piece-so-far-D.mp3`, `piece-so-far-E.mp3`, and `piece-so-far-F.mp3`, Mooring is therefore balanced right alongside Herring (`-22.1` to `-23.1 dB` RMS against Herring's `-23.4` to `-23.9 dB` and Laying Out's `-21.2` to `-21.7 dB`). Round One's A, B, and C files and their rendering parameters remain untouched so A, B, and C reproduce exactly as before.

---

## 2. The New Pit Instruments (Built, Auditioned, and Assessed Honestly)

All new sounds are synthesized in pure Python (`numpy`/`scipy`) inside `out/sketch/instruments.py`, using the exact same `44100 Hz` sample rate, `A=440` tuning, and wooden theatre-hall impulse response (`rt60 = 1.85 s`) as `repo/design/gemini-music/sketch/render_laying_out_v2.py`. No external samples are used.

Every instrument fits the fiction of **seven tired professionals in a small harbour town's theatre pit twenty years ago** without adding an eighth chair:
- In **Version D (French Horn)**, the pit reed player doubles Clarinet and Bass Clarinet (standard theatre-pit doubling), freeing Chair 2 for a **French Horn**.
- In **Version E (Nylon-String Acoustic Guitar)**, the second keyboardist — whose Second Organ does not enter until Chapter 7 — plays **Nylon Guitar** during Mooring, leaving Noor on Bass Clarinet.
- In **Version F (Motor-Off Vibraphone)**, the pit percussionist steps two paces from the rosewood marimba to the **Vibraphone**, while Bass Clarinet anchors the low roots.

### What was auditioned and rejected first
Before writing D, E, and F, I also built and listened to solo demos of two other pit instruments:
1. **Solo bowed cello:** Even after building a 19-mode wooden cello body impulse response and adding bow-pressure jitter and rosin catch, its upper register (`E4–A4`) still read slightly like a smooth synthesized string pad rather than a real bow on gut/steel, and its bowed family sat too close to Piet's viola in Chapter 4. Rejected and removed.
2. **Dry single-reed accordion:** Although harbour-authentic in concept, its sustained chord tone sat too close to Laying Out's wooden First Organ to deliver the fresh contrast the developer asked for. Rejected.

### The three new colours kept (`out/sketch/instrument-<name>.mp3`)

| File | Instrument & Range | How It Is Built (`instruments.py`) | Honest Assessment by Ear |
|---|---|---|---|
| `instrument-french-horn.mp3` (`21.5 s`, `-19.9 LUFS`) | **Warm Pit French Horn** (`G2–A4` concert; written `D3–E5` on Horn in F) | Dynamic lip-reed brass model: breath pressure `p(t)` rises cleanly while a smoothed brightness envelope `p_br(t)` lags ~28 ms behind so upper partials (2nd–6th) bloom *after* the fundamental and fold back before release. Hand-in-bell dark-golden roll-off (`1.38 kHz` knee), conical bell formants (`320 Hz` and `660 Hz`), tight `25 ms` embouchure pitch lock, soft tongued air-puff transient, and mostly straight tone with tiny slow shimmer on long holds. | **Very close (~9/10).** Reads unmistakably as a mellow conical brass horn in a wooden hall, never as a buzzsaw or woodwind. On very short `1`-pulse steps (`0.4 s`) the embouchure transition is slightly cleaner than a tired player's real articulation, and the lowest `G2` is slightly steadier than an exhausted breath, but in the room it blends with the band naturally. |
| `instrument-guitar.mp3` (`21.5 s`, `-19.9 LUFS`) | **Nylon-String Acoustic Guitar** (`F2–F#4`, standard `E2–E4` tuning) | Block-vectorized fractional-delay waveguide (1st-order Thiran allpass for exact `A=440` tuning) with two coupled string polarizations (`0.40`-cent bridge coupling), warm finger-flesh low-pass pluck excitation shaped by a pluck-position comb (`beta = 0.22`), pitch-calibrated nylon loop damping, soft finger-flesh thud transient, fixed spruce soundboard body resonances (`102 Hz` air mode, `206 Hz` top plate, `410 Hz` cross-grain), and a `115 ms` damped release with soft palm-on-string thump. | **Uncannily close (~9.5/10).** Sounds genuinely like a real fingerpicked nylon-string acoustic guitar recorded in the same wooden hall. The wound bass notes (`F2, G2, A2`), spruce body bloom, and palm-muted stop at count 8 sound completely physical. Only a very close listen to repeated identical pitches reveals slightly more uniform finger touch than a live hand. |
| `instrument-vibraphone.mp3` (`21.5 s`, `-19.8 LUFS`) | **Motor-Off Concert Vibraphone** (`F#3–B4`, standard concert range) | Physical modal synthesis of tuned aluminium alloy bars (`1.000`, `3.998`, `9.94` mode ratios with pitch-calibrated long aluminium decay `tau = 1.6–3.8 s`), motor-off subtle acoustic tube beating (`~0.85 Hz`), soft wound-yarn mallet thud (`280–1150 Hz`) plus faint metallic bar kiss (`2.2–5.6 kHz`), and a mechanical `88 ms` felt damper-bar stop (with soft felt contact thud) whenever the player lifts the pedal before a rest. | **Indistinguishable (~9.5–10/10).** Because real aluminium bars truly behave as clean tuned modal resonators, this sounds completely like a real concert vibraphone mic'd in a wooden theatre. The contrast between long liquid sustain and the sharp felt-damper mute on count 8 is startlingly human and physical. |

---

## 3. Mooring, Her Half — Versions D, E, and F

All three versions obey every fixed rule: `150` pulses/minute (`0.4 s`/pulse, `2` pulses/count, `48` pulses = `19.2 s` full speed, `0.75` speed while learning, no introduction), keep the shared four-chord cycle (`Am9 | Fmaj7 | D6/9 | G6/9`, `12` pulses each) so they join Laying Out, Herring, Piet's viola, and the rest of the piece seamlessly, make **zero seconds, zero sevenths, and zero tritones** against Piet's existing viola (`TUNE_SEVEN[3]`), and use **identical sketch layouts** to Round One:

- **`mooring-D.mp3`, `mooring-E.mp3`, `mooring-F.mp3` (`89.0 s` total):**
  - `0.0 s` — Knuckles alone (`48` pulses = `19.2 s`)
  - `20.4 s` — Full-speed Pass 1 (`48` pulses = `19.2 s`)
  - `39.6 s` — Full-speed Pass 2 without a break (`48` pulses = `19.2 s`, loop join audible)
  - `58.8 s` — Full-speed Pass 3 without a break, with stage ending (`48` pulses + `2.4 s` tail)
  - `80.4 s` — First two threes at learning speed (`rate = 0.75`, `12` pulses = `6.4 s` + `2.2 s` tail)
- **`piece-so-far-D.mp3`, `piece-so-far-E.mp3`, `piece-so-far-F.mp3` (`60.0 s` total, all at `150` pulses/min):**
  - `0.0 s` — Laying Out phrase (`44` pulses = `17.6 s`)
  - `17.6 s` — Herring phrase (`52` pulses = `20.8 s`)
  - `38.4 s` — Mooring (`48` pulses = `19.2 s`, stage ending + `2.4 s` room tail)

---

### Version D — *The Brass Counterweight* (French Horn lead + sparse First Organ)

- **Role & note choice:** **New instrument (`french_horn`) carries Noor's line itself.** Keeps **Version A's exact notes, chords (`Am9 | Fmaj7 | D6/9 | G6/9`), organ posts, and 24-knock rhythm** verbatim. Why keep A's notes? Round One's Version A had the strongest physical grammar for the dance — stepping `2+1` threes, high suspended lean on `A4`, organ dropping out on count 8, deep plunges to `D3` and `G2` on the two falls — and its concert range (`G2–A4` = written `D3–E5` on Horn in F) sits dead-center in a pit horn player's richest, most weighted register. Re-voicing A directly onto French Horn lets the developer hear cleanly how warm conical brass changes the whole emotional sky of Chapter 3 without sacrificing a single structural gain.
- **Knuckle rhythm (24 knocks):** `0, 2, 3 | 6, 8, 9 | 12, 15 | 18, 21 | 24, 26, 27, 28 | 30, 33, 35 | 36, 38, 39, 40 | 42, 45, 47`.

#### Version D — French Horn (Noor, 48 pulses, loop form)

<!-- TABLE:D:french_horn -->
| Pulse | Length | Count | Note | Chord | Dance & Role |
|---|---|---|---|---|---|
| 0 | 2 | 1 | `A3` | `Am9` | Reach — long on one |
| 2 | 1 | 2 | `E4` | `Am9` | Kick pickup |
| 3 | 2 | 2–3 | `G4` | `Am9` | Turn |
| 5 | 1 | 3 | `rest` | `Am9` | Breath before Three 2 |
| 6 | 2 | 4 | `B3` | `Am9` | Step — long on one |
| 8 | 1 | 5 | `E4` | `Am9` | Spring pickup |
| 9 | 2 | 5–6 | `G4` | `Am9` | Long step into lunge |
| 11 | 1 | 6 | `rest` | `Am9` | Breath before lean |
| 12 | 2 | 7 | `A4` | `Fmaj7` | **The lean** — high held golden horn, wrist held |
| 14 | 1 | 8 | `rest` | `Fmaj7` | **Hand gone** — organ cuts dead, brief open drop |
| 15 | 2 | 8–9 | `C4` | `Fmaj7` | She stays alone, middle horn bare |
| 17 | 1 | 9 | `rest` | `Fmaj7` | Breath |
| 18 | 2 | 10 | `F3` | `Fmaj7` | Leg rises behind her |
| 20 | 1 | 11 | `rest` | `Fmaj7` | Gap where Piet's viola enters (`A4`) |
| 21 | 2 | 11–12 | `A3` | `Fmaj7` | Up on one foot, spin begins |
| 23 | 1 | 12 | `rest` | `Fmaj7` | Breath into first fall |
| 24 | 2 | 13 | `F#4` | `D6/9` | **First fall** — bright spin peak |
| 26 | 1 | 14 | `D4` | `D6/9` | Dropping into lunge |
| 27 | 1 | 14 | `A3` | `D6/9` | Falling fast (organ gone) |
| 28 | 2 | 15 | `D3` | `D6/9` | Both hands hit the quay — deep brass weight |
| 30 | 2 | 16 | `F#3` | `D6/9` | On hands, leg rises behind |
| 32 | 1 | 17 | `rest` | `D6/9` | Gap where Piet's viola enters (`E5`) |
| 33 | 2 | 17–18 | `A3` | `D6/9` | Over her arm, springing up |
| 35 | 1 | 18 | `B3` | `D6/9` | Lift into second spin |
| 36 | 2 | 19 | `D4` | `G6/9` | **Second fall** — spins again |
| 38 | 1 | 20 | `B3` | `G6/9` | Drops |
| 39 | 1 | 20 | `G3` | `G6/9` | Lower (organ gone) |
| 40 | 2 | 21 | `G2` | `G6/9` | Deepest floor landing — dark low horn |
| 42 | 2 | 22 | `B3` | `G6/9` | Over arm again, knee on floor |
| 44 | 1 | 23 | `rest` | `G6/9` | Gap where Piet's viola enters (`G5`) |
| 45 | 2 | 23–24 | `D4` | `G6/9` | Rising to bent stand |
| 47 | 1 | 24 | `E4` | `G6/9` | Loop pickup back to `A3` (pulse 0) |

#### Version D — First Organ (quiet counterweight posts, 48 pulses, loop form)

<!-- TABLE:D:organ -->
| Pulse | Length | Count | Notes | Chord | Role |
|---|---|---|---|---|---|
| 0 | 5 | 1–3 | `A3, C4, E4, B4` | `Am9` | Warm room anchor across Three 1 |
| 5 | 1 | 3 | `rest` | `Am9` | Releases on breath |
| 6 | 5 | 4–6 | `A3, C4, E4, B4` | `Am9` | Anchor across Three 2 |
| 11 | 1 | 6 | `rest` | `Am9` | Releases before lean |
| 12 | 2 | 7 | `F3, A3, C4, E4` | `Fmaj7` | Holds the lean under horn `A4` |
| 14 | 4 | 8–9 | `rest` | `Fmaj7` | **Drops out dead on count 8** — wrist gone |
| 18 | 5 | 10–12 | `F3, A3, C4, E4` | `Fmaj7` | Returns quietly as leg rises |
| 23 | 1 | 12 | `rest` | `Fmaj7` | Breath before first fall |
| 24 | 3 | 13–14 | `D3, F#3, A3, B3, E4` | `D6/9` | Marks spin start |
| 27 | 3 | 14–15 | `rest` | `D6/9` | Gone during floor contact (`D3`) |
| 30 | 5 | 16–18 | `D3, F#3, A3, B3, E4` | `D6/9` | Catches recovery lift |
| 35 | 1 | 18 | `rest` | `D6/9` | Breath before second fall |
| 36 | 3 | 19–20 | `G3, B3, D4, E4, A4` | `G6/9` | Marks second spin |
| 39 | 3 | 20–21 | `rest` | `G6/9` | Gone during deepest floor drop (`G2`) |
| 42 | 5 | 22–24 | `G3, B3, D4, E4, A4` | `G6/9` | Lifts into final stand |
| 47 | 1 | 24 | `rest` | `G6/9` | Opens space for horn `E4 → A3` loop |

- **Loop join & stage ending:** In the loop, horn `E4` on pulse `47` resolves down a fifth directly to `A3` on pulse `0` while the organ rests on `47` so the downbeat resets cleanly. On the stage (`replace_from_pulse: 42`), the horn plays `B3 (42, len 2), rest (44, len 1), D4 (45, len 1), E4 (46, len 2, fade)` over a sustained `G6/9` organ chord (`42, len 6, fade`), stopping open and tall on count 24 with both arms raised.
- **Counts 7–8 & the two falls:** Count 7 (`12–13`) is the highest horn note (`A4`) braced by the warm `Fmaj7` organ post; on count 8 (`pulse 14`), the organ drops dead silent for four full pulses while the horn takes a one-pulse breath and lands alone on `C4`. On both falls (`24–29` and `36–41`), the organ vanishes three pulses before the bottom while the horn plunges over an octave into dark low brass (`D3` at `28`, `G2` at `40`).
- **Binding to Chapters 1–2 and handing on to Piet & later sections:** Keeps the exact `Am9–Fmaj7–D6/9–G6/9` cycle and Laying Out's exact `ORG_CHORD_*` voicings; enters immediately from Herring's last `A4` (`0:38.4`) onto `A3` an octave lower, turning clarinet brightness into dusk brass warmth. Fits Piet's existing viola (`TUNE_SEVEN[3]`, `A4–G5`) with **0 seconds, 0 sevenths, 0 tritones**; Piet's viola floats cleanly above the horn's darker middle-low register and enters directly inside Noor's rests at pulses `20`, `32`, and `44`. In Chapter 4 (`mooring-together`), French Horn + Viola becomes a warm, uncrowded two-player duet — neither instrument steps on the other's timbre.
- **Remade form (rope tied to bollard, 23.2 s):** Follows the dance slowing to `rate = 2/3` across counts 9–18 (`pulses 16–35`, `23.2 s` total) via a piecewise `tempoMap` in `score.js`. From count 8 (`pulse 14`) onward, the organ does not return at all — the French Horn plays the slow rope middle completely unaccompanied, holding its anchor notes (`C4`, `F3`, `F#4`, `D3`, `F#3`) longer and dropping the short passing pickups (`26, 27, 35, 38, 39`) so the gaps widen like slack rope.
- **What is forgotten first (`setMemory`):** Drop pickups first (`2, 8, 35, 47`), then inner fall steps (`26, 27, 38, 39`) and organ off-posts (`6, 18, 30, 42`), then mid-phrase steps (`3, 9, 15, 21, 33, 45`). **Never drop** the downbeats and floor anchors: pulses `0 (A3), 12 (A4 lean), 24 (F#4), 28 (D3), 36 (D4), 40 (G2), 45/46 (closing lift)`.
- **Exact repo lines that must follow if Version D is chosen (French Horn replaces Bass Clarinet as Noor's voice):**
  - `repo/story/bible.md`: lines `51` (table: `bass clarinet, threes (Noor)` → `French horn, threes (Noor)`), `62` (seven players list: clarinet/bass clarinet doubled by one reed player + French horn, or bass clarinet replaced by French horn), `71` (`The bass clarinet has the threes`), `84` (`Noor taps the bass clarinet line`), `241` (`It holds the bass clarinet`), `530` (`table-tap`), and `532` (`mooring-noor-certain`).
  - `repo/score/README.md`: lines `15` (band table voice 2), `105` (player habits table: add French horn habit — "Breathes a hair early before high leans; low notes bloom late"), `146` (`The other six` table), and `21` (keep note that low roots in Laying Out come from the reed player doubling bass clarinet).
  - `repo/score/score.js`: lines `3` (header comment), `48` (`VOICES[2].role`), `447` (`PLAYERS[2]`).
  - `repo/design/chapter3/plan.md`: lines `59` and `225`.
  - **Written `.ink` chapters (`chapter1.ink` through `chapter4.ink`): ZERO lines need changing** — none of the written chapter scripts ever names "bass clarinet" in dialogue or narration!

---

### Version E — *Rope Over Wood* (Bass Clarinet lead + Nylon-String Acoustic Guitar)

- **Role & note choice:** **Bass Clarinet keeps Noor's line** (zero changes required to `bible.md`'s instrument assignment for Noor!), and the new colour — **Nylon-String Acoustic Guitar** — sits beside it as a warm, tactile plucked counterweight. **Brand-new notes** for both instruments on the shared four-chord cycle (`Am9 | Fmaj7 | D6/9 | G6/9`): Noor's bass clarinet line is redesigned to be wider-breathing (**22 knocks, 10.0 pulses of rest**, including a **full 2-pulse total silence across count 8** at `14–15`) so fingerpicked nylon strings can answer cleanly inside the gaps.
- **Knuckle rhythm (22 knocks):** `0, 3, 4 | 6, 8, 9 | 12, 16 | 18, 21 | 24, 26, 28 | 30, 33 | 36, 38, 39, 40 | 42, 45, 47`.

#### Version E — Bass Clarinet (Noor, 48 pulses, loop form)

<!-- TABLE:E:bass_clarinet -->
| Pulse | Length | Count | Note | Chord | Dance & Role |
|---|---|---|---|---|---|
| 0 | 2 | 1 | `E4` | `Am9` | Reach — open warm reed entry |
| 2 | 1 | 2 | `rest` | `Am9` | Guitar answers (`C4`) |
| 3 | 1 | 2 | `C4` | `Am9` | Quick kick |
| 4 | 2 | 3 | `G3` | `Am9` | Turn settling downward |
| 6 | 2 | 4 | `A3` | `Am9` | Step — long on one |
| 8 | 1 | 5 | `C4` | `Am9` | Spring pickup |
| 9 | 2 | 5–6 | `E4` | `Am9` | Long lunge leaning forward |
| 11 | 1 | 6 | `rest` | `Am9` | Breath into lean |
| 12 | 2 | 7 | `A4` | `Fmaj7` | **The lean** — high singing reed held over `F2–C3` |
| 14 | 2 | 8 | `rest` | `Fmaj7` | **Hand gone** — BOTH instruments completely silent |
| 16 | 2 | 9 | `F3` | `Fmaj7` | She stays alone — bare dark low reed, guitar still mute |
| 18 | 2 | 10 | `A3` | `Fmaj7` | Leg rises behind her |
| 20 | 1 | 11 | `rest` | `Fmaj7` | Gap where Piet's viola enters (`A4`) & guitar answers (`E3`) |
| 21 | 2 | 11–12 | `C4` | `Fmaj7` | Balanced on one foot, spin starts |
| 23 | 1 | 12 | `rest` | `Fmaj7` | Breath into first fall |
| 24 | 2 | 13 | `F#4` | `D6/9` | **First fall** — bright spin peak |
| 26 | 1 | 14 | `D4` | `D6/9` | Dropping |
| 27 | 1 | 14 | `rest` | `D6/9` | Brief air drop right before floor impact |
| 28 | 2 | 15 | `D3` | `D6/9` | Both hands hit floor — low reed + bare open `D3` string |
| 30 | 2 | 16 | `A3` | `D6/9` | Pushing off hands |
| 32 | 1 | 17 | `rest` | `D6/9` | Gap where Piet's viola enters (`E5`) & guitar answers (`E4`) |
| 33 | 2 | 17–18 | `B3` | `D6/9` | Springs upright |
| 35 | 1 | 18 | `rest` | `D6/9` | Breath before second spin |
| 36 | 2 | 19 | `D4` | `G6/9` | **Second fall** — spins again |
| 38 | 1 | 20 | `B3` | `G6/9` | Drops |
| 39 | 1 | 20 | `G3` | `G6/9` | Drops lower (guitar gone) |
| 40 | 2 | 21 | `G2` | `G6/9` | Deepest floor landing — cellar `G2` + bare `G2` string |
| 42 | 2 | 22 | `B3` | `G6/9` | Over arm again, knee on floor |
| 44 | 1 | 23 | `rest` | `G6/9` | Gap where Piet's viola enters (`G5`) |
| 45 | 2 | 23–24 | `D4` | `G6/9` | Rising to bent stand |
| 47 | 1 | 24 | `B3` | `G6/9` | Rising fourth pickup (`B3 → E4`) back to pulse 0 |

#### Version E — Nylon-String Acoustic Guitar (fingerpicked counterweight, 48 pulses, loop form)

<!-- TABLE:E:guitar -->
| Pulse | Length | Count | Note | Chord | Role |
|---|---|---|---|---|---|
| 0 | 1 | 1 | `A2` | `Am9` | Open A-string thumb downbeat |
| 1 | 1 | 1 | `E3` | `Am9` | Fingerpicked fifth |
| 2 | 1 | 2 | `C4` | `Am9` | Answers inside reed's pulse-2 rest |
| 3 | 1 | 2 | `A2` | `Am9` | Thumb pulse on second three |
| 4 | 1 | 3 | `E3` | `Am9` | Middle string |
| 5 | 1 | 3 | `B3` | `Am9` | Warm ninth |
| 6 | 1 | 4 | `A2` | `Am9` | Thumb downbeat |
| 7 | 1 | 4 | `E3` | `Am9` | Middle string |
| 8 | 1 | 5 | `G3` | `Am9` | Warm seventh |
| 9 | 1 | 5 | `A2` | `Am9` | Thumb anchor |
| 10 | 1 | 6 | `E3` | `Am9` | Middle string |
| 11 | 1 | 6 | `B3` | `Am9` | Leads gently into `Fmaj7` |
| 12 | 1 | 7 | `F2` | `Fmaj7` | Low thumb holds under the lean |
| 13 | 1 | 7 | `C3` | `Fmaj7` | Warm fifth — **palm-muted dead at pulse 14** |
| 14 | 4 | 8–9 | `rest` | `Fmaj7` | **Hand gone** — four pulses of muted silence |
| 18 | 1 | 10 | `F2` | `Fmaj7` | Quiet return as leg rises |
| 19 | 1 | 10 | `C3` | `Fmaj7` | Fifth |
| 20 | 1 | 11 | `E3` | `Fmaj7` | Warm seventh answering reed rest |
| 21 | 1 | 11 | `F2` | `Fmaj7` | Thumb anchor |
| 22 | 1 | 12 | `C3` | `Fmaj7` | Fifth |
| 23 | 1 | 12 | `A3` | `Fmaj7` | Leads into `D6/9` |
| 24 | 1 | 13 | `D3` | `D6/9` | Open D-string root on first spin |
| 25 | 1 | 13 | `A3` | `D6/9` | Fifth |
| 26 | 1 | 14 | `F#4` | `D6/9` | Bright third before drop |
| 27 | 1 | 14 | `rest` | `D6/9` | Palm-damped breath before floor hit |
| 28 | 2 | 15 | `D3` | `D6/9` | Bare open `D3` string ringing under floor contact |
| 30 | 1 | 16 | `D3` | `D6/9` | Resumes steady pattern on recovery |
| 31 | 1 | 16 | `A3` | `D6/9` | Fifth |
| 32 | 1 | 17 | `E4` | `D6/9` | Answers inside reed's pulse-32 rest |
| 33 | 1 | 17 | `D3` | `D6/9` | Root |
| 34 | 1 | 18 | `A3` | `D6/9` | Fifth |
| 35 | 1 | 18 | `F#4` | `D6/9` | Bright lift into `G6/9` |
| 36 | 1 | 19 | `G2` | `G6/9` | Low `G2` thumb on second spin |
| 37 | 1 | 19 | `D3` | `G6/9` | Open D fifth |
| 38 | 1 | 20 | `B3` | `G6/9` | Open B third |
| 39 | 1 | 20 | `rest` | `G6/9` | Stops right before deepest drop |
| 40 | 2 | 21 | `G2` | `G6/9` | Bare low `G2` string under floor landing |
| 42 | 1 | 22 | `G2` | `G6/9` | Resumes on recovery |
| 43 | 1 | 22 | `D3` | `G6/9` | Open D fifth |
| 44 | 1 | 23 | `A3` | `G6/9` | Warm ninth answering reed rest |
| 45 | 1 | 23 | `G2` | `G6/9` | Root |
| 46 | 1 | 24 | `D3` | `G6/9` | Fifth |
| 47 | 1 | 24 | `E3` | `G6/9` | Walks cleanly back to `A2` (pulse 0) |

- **Loop join & stage ending:** In the loop, bass clarinet `B3 (47)` climbs a clean fourth straight back to `E4 (0)` while guitar `E3 (47)` steps home to open `A2 (0)`. On the stage (`replace_from_pulse: 45`), bass clarinet climbs `D4 (45, len 1) → E4 (46, len 2, fade)` while guitar plucks an undamped ringing `G2 (45) – D3 (46) – B3 (47)`, leaving a warm open `G6/9` ring under Noor's raised arms.
- **Counts 7–8 & the two falls:** On count 7 (`12–13`), bass clarinet holds high `A4` over warm plucked `F2–C3`; at pulse `14` (count 8), the guitarist lays a palm softly across the strings and the reed goes silent too — **two full pulses (`14–15`) of total empty air** before Noor's bare low `F3` enters alone on count 9 (`16–17`) while the guitar stays quiet until count 10 (`18`). On both falls, the guitar breaks its arpeggio (`27` and `39` rests) and strikes a single bare low bass string (`D3` at `28`, `G2` at `40`) right under Noor's hands on the floor.
- **Binding to Chapters 1–2 and handing on to Piet:** Uses the exact `Am9–Fmaj7–D6/9–G6/9` progression and Laying Out's bass clarinet chair; starts on `E4` (the exact pitch of Laying Out's tune downbeat, an octave down!) while the guitar introduces a completely new plucked-string texture to the band. Fits Piet's existing viola (`TUNE_SEVEN[3]`) with **0 seconds, 0 sevenths, 0 tritones** (`3/12` entries directly in Noor's rests at `20, 32, 44`), and the guitar's low-to-middle nylon strings (`F2–F#4`) sit well underneath Piet's `A4–G5` viola.
- **Remade form (rope tied to bollard, 23.2 s):** Follows `rate = 2/3` across counts 9–18 (`pulses 16–35`) via `tempoMap`. After the count-8 palm mute (`14`), the guitar strips down from 1-pulse arpeggios to single bare thumb roots every 6 pulses (`18 F2, 24 D3, 28 D3, 30 D3, 36 G2, 40 G2, 42 G2`), leaving wide open silence between plucks while the bass clarinet stretches its anchors and drops short pickups (`26, 38, 39`).
- **What is forgotten first (`setMemory`):** First drop guitar's 2nd and 3rd pulses of each three (`1, 2, 4, 5, 7, 8...`), leaving only the thumb downbeats (`0, 3, 6, 9, 12, 18, 24, 28, 30, 36, 40, 42`); next drop bass clarinet pickups (`3, 8, 26, 38, 39, 47`); **never drop** pulses `0 (E4), 12 (A4), 16 (F3), 24 (F#4), 28 (D3), 36 (D4), 40 (G2), 45/46`.
- **Repo doc impact:** **Zero narrative or bible changes to Noor's voice** — `bible.md` already assigns Noor "bass clarinet and up to 1 other"; only `score/README.md` (mentioning the second organist's nylon guitar doubling in Mooring) and `score/score.js` / `samples/make-band.py` need updating.

---

### Version F — *Harbour Light on Steel* (Motor-Off Vibraphone lead + quiet low Bass Clarinet)

- **Role & note choice:** **"The third is yours"** — a second brand-new lead colour (**Motor-Off Concert Vibraphone**, ringing aluminium bars controlled by a foot damper pedal) paired with quiet, deep **Bass Clarinet** roots (`A2, F2, D2, G2` — Laying Out's exact four low anchor notes!). **Brand-new melody and knuckle rhythm** (**22 knocks, 11.0 pulses rest**): long 3-pulse ringing pendulums on Threes 1–2 (`E4`, `G4`), a razor-sharp mechanical damper-pedal stop on count 8 (`pulse 14`), and dry-damped cascading octave falls (`F#4→F#3`, `G4→G3`) rebounding into a luminous ringing `B4` stage stand.
- **Knuckle rhythm (22 knocks):** `0, 3, 4 | 6, 9 | 12, 16 | 18, 21 | 24, 26, 27, 28 | 30, 33 | 36, 38, 39, 40 | 42, 45, 47`.

#### Version F — Motor-Off Vibraphone (Noor, 48 pulses, loop form)

<!-- TABLE:F:vibraphone -->
| Pulse | Length | Count | Note | Chord | Dance & Role |
|---|---|---|---|---|---|
| 0 | 3 | 1–2 | `E4` | `Am9` | Reach — long ringing metal pendulum on one |
| 3 | 1 | 2 | `C4` | `Am9` | Crisp damped kick |
| 4 | 1 | 3 | `A3` | `Am9` | Turn downward |
| 5 | 1 | 3 | `rest` | `Am9` | Damper catches cleanly |
| 6 | 3 | 4–5 | `G4` | `Am9` | Step and spring — wide ringing reach |
| 9 | 2 | 5–6 | `E4` | `Am9` | Long lunge settling |
| 11 | 1 | 6 | `rest` | `Am9` | Damper clears before lean |
| 12 | 2 | 7 | `A4` | `Fmaj7` | **The lean** — high luminous ringing bar |
| 14 | 2 | 8 | `rest` | `Fmaj7` | **Hand gone** — damper snaps shut, BOTH players dead silent |
| 16 | 2 | 9 | `C4` | `Fmaj7` | She stays — one bare ringing bar alone in the dark |
| 18 | 2 | 10 | `F4` | `Fmaj7` | Leg rises behind her |
| 20 | 1 | 11 | `rest` | `Fmaj7` | Gap where Piet's viola enters (`A4`) |
| 21 | 2 | 11–12 | `E4` | `Fmaj7` | Poised on one foot, spin starts |
| 23 | 1 | 12 | `rest` | `Fmaj7` | Damper clears into spin |
| 24 | 2 | 13 | `F#4` | `D6/9` | **First fall** — bright ringing spin peak |
| 26 | 1 | 14 | `B3` | `D6/9` | Dry damped drop |
| 27 | 1 | 14 | `A3` | `D6/9` | Falling (bass clarinet gone) |
| 28 | 1 | 15 | `F#3` | `D6/9` | Both hands hit floor — lowest bar, octave plunge |
| 29 | 1 | 15 | `rest` | `D6/9` | Stillness on the floor |
| 30 | 2 | 16 | `A3` | `D6/9` | Pushing off hands |
| 32 | 1 | 17 | `rest` | `D6/9` | Gap where Piet's viola enters (`E5`) |
| 33 | 2 | 17–18 | `B3` | `D6/9` | Springing up over arm |
| 35 | 1 | 18 | `rest` | `D6/9` | Breath before second spin |
| 36 | 2 | 19 | `G4` | `G6/9` | **Second fall** — higher spin peak |
| 38 | 1 | 20 | `D4` | `G6/9` | Dry drop |
| 39 | 1 | 20 | `B3` | `G6/9` | Lower (bass clarinet gone) |
| 40 | 1 | 21 | `G3` | `G6/9` | Full octave floor drop (`G4 → G3`) |
| 41 | 1 | 21 | `rest` | `G6/9` | Stillness on floor |
| 42 | 2 | 22 | `B3` | `G6/9` | Rising over arm, knee on floor |
| 44 | 1 | 23 | `rest` | `G6/9` | Gap where Piet's viola enters (`G5`) |
| 45 | 2 | 23–24 | `D4` | `G6/9` | Rising to bent stand |
| 47 | 1 | 24 | `G4` | `G6/9` | Open lift turning smoothly down a third to `E4` (pulse 0) |

#### Version F — Bass Clarinet (quiet low Laying Out roots, 48 pulses, loop form)

<!-- TABLE:F:bass_clarinet -->
| Pulse | Length | Count | Note | Chord | Role |
|---|---|---|---|---|---|
| 0 | 5 | 1–3 | `A2` | `Am9` | Warm low woodwind ground across Three 1 |
| 5 | 1 | 3 | `rest` | `Am9` | Breath |
| 6 | 5 | 4–6 | `A2` | `Am9` | Low ground across Three 2 |
| 11 | 1 | 6 | `rest` | `Am9` | Breath before lean |
| 12 | 2 | 7 | `F2` | `Fmaj7` | Deep anchor holding under `A4` lean |
| 14 | 7 | 8–11 | `rest` | `Fmaj7` | **Gone for 7 pulses** — vibraphone hangs utterly bare |
| 21 | 2 | 11–12 | `F2` | `Fmaj7` | Quiet breath before spin |
| 23 | 1 | 12 | `rest` | `Fmaj7` | Breath |
| 24 | 3 | 13–14 | `D2` | `D6/9` | Deep root entering first spin |
| 27 | 3 | 14–15 | `rest` | `D6/9` | Gone during floor contact (`F#3`) |
| 30 | 5 | 16–18 | `D2` | `D6/9` | Catches recovery lift |
| 35 | 1 | 18 | `rest` | `D6/9` | Breath before second spin |
| 36 | 3 | 19–20 | `G2` | `G6/9` | Deep root entering second spin |
| 39 | 3 | 20–21 | `rest` | `G6/9` | Gone during deep floor drop (`G3`) |
| 42 | 5 | 22–24 | `G2` | `G6/9` | Lifts into final stand |
| 47 | 1 | 24 | `rest` | `G6/9` | Opens space for `G4 → E4` loop |

- **Loop join & stage ending:** In the loop, vibraphone `G4 (47)` turns cleanly down a minor third into ringing `E4 (0)` as `A2` re-enters underneath. On the stage (`replace_from_pulse: 42`), vibraphone plays `B3 (42, len 2), rest (44, len 1), D4 (45, len 1), B4 (46, len 2, undamped free ring!)` over a slowly fading low `G2 (42, len 6, fade)` bass clarinet — leaving one cool, shining aluminium note hanging high in the dark hall as Noor stands with both arms raised.
- **Counts 7–8 & the two falls:** Count 7 (`12–13`) holds a shimmering high `A4` over subterranean `F2`; at pulse `14` (count 8), the percussionist lifts the damper pedal and the reed stops — snapping metal and wood to **two full pulses of dead air (`14–15`)**, followed by `C4` and `F4` hanging completely unaccompanied (`bass_clarinet` stays silent for seven pulses, `14–20`). On both falls (`24–29` and `36–41`), the bass clarinet vanishes before impact while the vibraphone drops a full dry-damped octave onto the floor (`F#4 → F#3` at `28`, `G4 → G3` at `40`) followed by a full pulse of floor stillness (`29`, `41`).
- **Binding to Chapters 1–2 and handing on to Piet:** Literally reuses Laying Out's exact four low bass clarinet roots (`A2, F2, D2, G2`) and exact four chords (`Am9–Fmaj7–D6/9–G6/9`), while moving the pit percussionist from dry rosewood marimba (Chapters 1–2) onto ringing metal vibraphone. Fits Piet's existing viola (`TUNE_SEVEN[3]`) with **0 seconds, 0 sevenths, 0 tritones** (`3/12` entries inside Noor's rests at `20, 32, 44`); bowing warm alto viola strings across cool ringing aluminium bars makes `mooring-together` sound genuinely illuminated.
- **Remade form (rope tied to bollard, 23.2 s):** Follows `rate = 2/3` across counts 9–18 (`pulses 16–35`) via `tempoMap`. After pulse `14`, the bass clarinet stays out until pulse `42` (only returning for the final stand), while the vibraphone leaves its damper pedal *down* on its sustained anchors (`16 C4, 18 F4, 24 F#4, 28 F#3, 30 A3`) and drops the quick inner steps (`26, 27, 38, 39`), turning the slow rope stretch into sparse, echoing harbour-steel bells.
- **What is forgotten first (`setMemory`):** Drop vibraphone inner fall steps (`26, 27, 38, 39`) and off-beat pickups (`3, 4, 47`), then bass clarinet's inner posts (`6, 21, 30, 42`); **never drop** pulses `0 (E4), 6 (G4), 12 (A4), 16 (C4), 24 (F#4), 28 (F#3), 36 (G4), 40 (G3), 45/46`.
- **Exact repo lines that must follow if Version F is chosen (Vibraphone takes Noor's lead, Bass Clarinet steps to quiet root post):**
  - `repo/story/bible.md`: lines `51`, `62` (note percussionist doubling marimba & vibraphone), `71`, `84`, `241`, `530`, `532`.
  - `repo/score/README.md`: lines `15`, `108` (marimba/vibraphone player habit), `146`.
  - `repo/score/score.js`: lines `3`, `48`, `447`.
  - `repo/design/chapter3/plan.md`: lines `59`, `225`.
  - **Written `.ink` chapters (`chapter1.ink`–`chapter4.ink`): ZERO lines need changing.**

---

## 4. The Colours of the Whole Piece

One band of seven tired pit players (with natural theatre-pit doubling where needed), one `Am9–Fmaj7–D6/9–G6/9` spine, one wooden hall, and **a distinct front colour in every single chapter** so no chapter ever feels like more of the one before it.

*(Chapters 1 and 2 are already built and chosen by ear; the right-most column notes only what I would hold back in them if asked, without redesigning either section.)*

| Section (Chapter) | What Leads | Heard Here for the First Time | Held Back Until Later | Notes / What I Would Hold Back in Ch 1–2 If Asked |
|---|---|---|---|---|
| **1. Laying Out** (Ch 1, Ambrose, 11s) | **Clarinet** on the tune over **Marimba** figure, **First Organ** chords, and **Bass Clarinet** low roots | The wooden pit band itself: rosewood Marimba, airy First Organ, low Bass Clarinet roots, and singing Clarinet (plus upright piano on Ambrose's cassette) | Mooring's new brass/plucked/metal colour; solo foreground **Viola**; foreground **Wordless Voice**; **Second Organ**; the bare solo pitch `A` | *Already built.* If asked, I would hold back the brief Viola and Wordless Voice blooms in `laying-out-certain` so neither timbre is heard at all until Chapters 4 and 5 (restoring them to Laying Out in `rehearsal`/`performance`/`flood` once Chapters 4 and 5 are recovered). |
| **2. Herring** (Ch 2, Casimir, 13s) | **Clarinet** fast, agile, dry in 13s (`rate = 1.101`) with brisk 1-pulse Marimba motor | Fast, crisp 13-pulse propulsion with the whole band lifting into dead air on the empty 13th pulse (plus the mechanical `shoal` contrast) | Mooring's new colour; foreground **Viola**; **Wordless Voice**; **Second Organ** | *Already built.* If asked, I would hold back the inner Viola line in `herring-certain` and keep First Organ to brief pulse-0 downbeat air only, so Herring stays unmistakably crisp wood-and-reed rather than full-band warmth. |
| **3. Mooring, her half** (Ch 3, Noor, 3s) | **Version D: French Horn** over sparse First Organ *(or **E:** Bass Clarinet + **Nylon Guitar**; or **F:** **Motor-Off Vibraphone** over low Bass Clarinet)* | **An entirely new acoustic family** never touched in Ch 1–2: warm conical **brass** (D), plucked **nylon string** (E), or ringing **pedal-damped metal** (F); plus knuckle knocks (`table-tap`) and deliberate multi-pulse silence on count 8 | Foreground **Viola** (Piet's half); **Wordless Voice**; **Second Organ**; full-band density | Moving outdoors to the night quay strips the 4–5 voice band down to an exposed, weighted two-player counterweight with a colour nobody has heard yet. |
| **4. Mooring, his half** (Ch 4, Piet, 4s) | **Viola** in fours (`A4–G5`), introduced by classroom **chime bars** (`exercise-book`), then locking with Noor in `mooring-together` | **Bowed string** stepping to the front for the first time (solo singing alto Viola), classroom chime bars, and the **first true two-part duet lock** in the score (`3` against `4` meeting every `12`) | **Wordless Voice**; foreground solo **Marimba**; **Second Organ** | Because Ch 3 uses brass (D), nylon guitar (E), or vibraphone (F) — NOT a bowed string — Piet's Viola arrives in Ch 4 with total freshness and interlocks cleanly above Noor's register. |
| **5. Ebb** (Ch 5, Sunniva, 9s) | **Wordless Woman's Voice** (5-pulse exhale, 4-pulse in-breath), introduced by Sunniva's unaccompanied corridor hum (`ebb-hum`) | **The human singing voice** stepping alone to the front (warm open `"oh–ah"` vocal formants breathing with the body, over only the quietest low anchor from Organ / Bass Clarinet / Guitar) | Solo trembling **Marimba**; **Second Organ**; the solo's bare `A` | First chapter where a human throat leads the phrase; everything instrumental steps far back into the room air. |
| **6. Reeds** (Ch 6, Hedda, uncounted pulse) | **Marimba alone** pushed to the front as a fast, fine, uncounted trembling pulse, introduced by Ruth's bare fingertips on wood (`table-keys`) | **Wood percussion as sole protagonist** (reclaiming Marimba from its Ch 1–2 background role and stripping away all melodic sustain so the tremor itself is the lead), with only faint wind/horn echoes on chord turns | **Second Organ**'s unyielding five; the tape coming off | Stark, dry, tactile wood after Ebb's long vocal breath — completely opposite envelope and temperature. |
| **7. The Holding** (Ch 7, Emeric, 5s) | **Second Organ** (`organ2`, brighter, starker upper-stop registration) turning endlessly in place on one 5-pulse figure, with its low pedal creeping up in `holding-remade` | **Second Organ** (held back for six entire chapters so its cold, brighter, unchanging five feels instantly ominous and arrested), and **`inward-wing` removing the cassette tape filter** for the first time | The **whole 625-pulse tune** played end-to-end; all seven colours together | Hearing a completely untouched keyboard colour arrive right when the piece stops developing makes the 80-second / 4:10 wait physically unforgettable. |
| **8. Inward (the Solo) & The Flood** (Ch 8, Berit & everyone) | First: the solo's **single steady note `A`** (`1 → 25 → 1`, `625` pulses, no tape), into which every recovered colour enters one by one between groups 17 and 23 and withdraws; then **The Flood** plays all seven phrases in reverse order | **Unfiltered live pit room (`tape: 0`)**, the bare single-note `A` standing still while all four chords turn beneath it, and **all seven colours sounding as one complete band** for the first time | Nothing held back — every chosen colour returns, and every "Left" decision cuts across the full band as real silence | Because each chapter earned its own distinct lead colour along the way, hearing them enter one by one near group 17 of the solo — and return backwards in the Flood — lets the player recognize every person by ear alone. |

---

## 5. What Each Version Asks of `make-band.py` and `score/score.js`

Verified directly against `repo/score/samples/band-notes.json`:

| Requirement | Version D (`french_horn` + `organ`) | Version E (`bass_clarinet` + `guitar`) | Version F (`vibraphone` + `bass_clarinet`) |
|---|---|---|---|
| **New instrument generator in `make-band.py`** | Add `synth_french_horn_note` (`band-frenchhorn`) | Add `synth_guitar_note` (`band-guitar`) | Add `synth_vibraphone_note` (`band-vibraphone`) |
| **New pitches & takes for the new instrument** | **13 unique pitches** (`G2–A4`, MIDI `43..69`): **14 core takes** (13 `4`-step takes + 1 `E4` stage-ending `fade: 1`), plus 5 optional `6`-step takes for slow `0.75`/`2/3` speeds (**14–19 takes total**, ~140–190 KB). | **12 unique pitches** (`F2–F#4`, MIDI `41..66`): because plucked strings decay naturally and only need WebAudio gain-ramp damping on rests (just like `band-marimba`), **`band-guitar` needs only 12 takes total** (one undamped full-ring take per pitch, ~120 KB). | **12 unique pitches** (`F#3–B4`, MIDI `54..71`): because struck aluminium bars ring naturally and damp via WebAudio gain ramp (`88 ms` release), **`band-vibraphone` needs only 12 takes total** (one undamped full-ring take per pitch, ~110 KB). |
| **New pitches & takes for the existing band partner** | `band-chord` (First Organ): **0 new chords**, **8 new takes** (`10`-step chords `0..3`, `4`-step chord `1`, `6`-step chords `2..3`, `12`-step `fade: 1` chord `3`). | `band-bassclar`: **0 new pitches** (all 11 MIDI pitches `43..69` already exist in `band-notes.json`), **7 new takes** (`4`-step takes for `43, 60, 62, 64, 66, 69` + 1 `E4` `fade: 1` take). | `band-bassclar`: **0 new pitches** (`D2, F2, G2, A2` all exist in `band-notes.json` at `3.4–12.0` steps!), only **1 new take** (`43`, `12.0` steps, `fade: 1` for the stage ending!). |
| **Total new audio takes to pack into `band-company.js`** | **22–27 takes** (~210 KB) | **19 takes** (~175 KB) | **13 takes** (~120 KB — lightest of all six versions) |
| **New capabilities asked of `score/score.js`** | 1. Register `'band-frenchhorn'` in `Rig` / `TO_BAND` / `BAND_LOUD` and replace `TUNE_SEVEN[2]` with `[midi, pulses, keep]` tuples.<br>2. Add `top: true, intro: 0, length: 48` + stage-ending bar override (`pulses 42–47`) on `'mooring-noor-certain'`.<br>3. Set `rate: 0.75, top: true, intro: 0` on `'learn-mooring-noor'`.<br>4. Route `'table-tap'` (`tunes: [2]`) to Noor's lead onsets at ~`-27 LUFS`.<br>5. Add piecewise-linear `tempoMap` (`[[0, 1], [16, 2/3], [36, 1]]`) to `Engine.timeAt`/`pulseAt` + Mooring-specific `remade` branch (replacing `underOf` doubling) so `mooring-noor-remade` follows counts 9–18 at `2/3` speed.<br>6. Route `'ship-horn'` and `'hum-solo'` through `score.sound()`. | Same engine fixes `2–6`, plus:<br>1. Register `'band-guitar'` in `Rig` / `TO_BAND` (playing single full-ring takes per pitch) with a **note-off palm-mute ramp (`115 ms` exponential release)** when followed by a rest (count 8 `pulse 14`, floor breaths `27, 39`), letting adjacent arpeggio notes ring gently across each other.<br>2. Keep `TUNE_SEVEN[2]` on `'band-bassclar'` (`0` bible rewrites). | Same engine fixes `2–6`, plus:<br>1. Register `'band-vibraphone'` in `Rig` / `TO_BAND` (playing single full-ring takes per pitch) with a **mechanical foot-damper pedal release (`88 ms` smooth stop)** on every rest (most crucially pulse `14` / count 8), and undamped free ring on the stage-ending `B4`.<br>2. Route `at.own === 2` low anchor posts to `'band-bassclar'` (`A2, F2, D2, G2`). |

---

## 6. Which of All Six Versions (A through F) I Would Put in the Game, and Why

**My first choice for the game is Version D (*The Brass Counterweight* — French Horn + sparse First Organ).**

Listening to all six `mooring-*.mp3` and `piece-so-far-*.mp3` files back to back makes the answer unmistakable:

1. **It answers the developer's ear directly without losing anything Round One got right.** Versions A, B, and C proved the musical structure, the count-8 drop, and the fall mechanics, but when you play `piece-so-far-A/B/C.mp3` straight through, Chapter 3 still speaks in the same reed-organ-marimba palette as Chapters 1 and 2. The moment Herring lifts at `0:38.4` in `piece-so-far-D.mp3` and the **French Horn** steps into the room, the entire temperature shifts from afternoon town streets to a dark container quay at night — yet because it sits in the same wooden hall, shares the exact `Am9–Fmaj7–D6/9–G6/9` harmony and First Organ anchor, and begins right on `A3` below Herring's final `A4`, nobody doubts for half a second that the same piece is still playing.
2. **It gives every chapter through Chapter 7 its own unrepeated lead family.** Woodwind + marimba/organ (Ch 1–2) → **Conical Brass** (Ch 3, Noor) → **Bowed String** (Ch 4, Piet's Viola) → **Human Voice** (Ch 5, Sunniva) → **Solo Wood Percussion** (Ch 6, Hedda's Marimba) → **Second Organ** (Ch 7, Emeric). When Noor and Piet finally meet in Chapter 4 (`mooring-together`), **French Horn + Viola** is one of the warmest, cleanest, least crowded pairings an acoustic pit band can make.
3. **It preserves Version A's clearest physical dance map.** Every note lands on an integer pulse (clean for the learning strip), its 24-knock cab rhythm (`table-tap`) is immediately recognizable when the horn enters, the organ's abrupt cut on count 8 (`pulse 14`) gives the player a physical cliff right where the wrist leaves, and its octave plunges (`D3`, `G2`) sit squarely in the horn's deepest, weightiest core.

**Clear alternatives depending on the developer's priorities:**
- **Choose Version E (*Rope Over Wood*, Bass Clarinet + Nylon Guitar)** if you want **zero rewrites to `bible.md`** (keeping Noor on Bass Clarinet) while still bringing a completely fresh, deeply human plucked-string colour to the front of Chapter 3 — and at an even smaller bundle footprint (`19` new takes). Its count-8 palm-mute silence (`pulses 14–15`) is extraordinarily tender.
- **Choose Version F (*Harbour Light on Steel*, Motor-Off Vibraphone + low Bass Clarinet)** if you want the **coolest, most nocturnal atmosphere** and the **smallest sample cost of all six versions (`13` takes total)** — its ringing metal bars snapping dead silent under the foot-damper pedal on count 8 give the starkest visual match to floodlights on steel over dark water.

---

## 7. Checks (`out/check.py`)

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

=== 2. NOTES AGAINST CHORDS ===
PASS Version A: 68/68 notes belong to the named chord on every sounding pulse
PASS Version B: 52/52 notes belong to the named chord on every sounding pulse
PASS Version C: 31/31 notes belong to the named chord on every sounding pulse
PASS Version D: 68/68 notes belong to the named chord on every sounding pulse
PASS Version E: 67/67 notes belong to the named chord on every sounding pulse
PASS Version F: 34/34 notes belong to the named chord on every sounding pulse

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
NOTE Version C harmony vs Piet's existing viola: 4 non-chord tones: [(4, 'D5', 'Am9'), (5, 'D5', 'Am9'), (6, 'D5', 'Am9'), (7, 'D5', 'Am9')]

=== 4. MARKDOWN TABLE CROSS-CHECK (answer.md & answer-2.md) ===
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

=== 5. CLIPPING & LOUDNESS AGAINST LAYING-OUT-CERTAIN ===
REF  ref_b_certain.f32        | dur=112.0s | LUFS=-19.30 | peak=0.433 | clipped=0
REF  ref_laying-out-certain.mp3 | dur=112.0s | LUFS=-19.50 | peak=0.420 | clipped=0
PASS mooring-A.mp3            | dur= 89.0s | LUFS=-19.80 (vs f32 -0.50 dB, vs mp3 -0.30 dB) | peak=0.359 (-8.89 dBFS) | clipped=0
PASS mooring-B.mp3            | dur= 89.0s | LUFS=-19.90 (vs f32 -0.60 dB, vs mp3 -0.40 dB) | peak=0.340 (-9.38 dBFS) | clipped=0
PASS mooring-C.mp3            | dur= 89.0s | LUFS=-19.90 (vs f32 -0.60 dB, vs mp3 -0.40 dB) | peak=0.366 (-8.74 dBFS) | clipped=0
PASS mooring-D.mp3            | dur= 89.0s | LUFS=-19.80 (vs f32 -0.50 dB, vs mp3 -0.30 dB) | peak=0.479 (-6.39 dBFS) | clipped=0
PASS mooring-E.mp3            | dur= 89.0s | LUFS=-19.80 (vs f32 -0.50 dB, vs mp3 -0.30 dB) | peak=0.457 (-6.81 dBFS) | clipped=0
PASS mooring-F.mp3            | dur= 89.0s | LUFS=-19.80 (vs f32 -0.50 dB, vs mp3 -0.30 dB) | peak=0.353 (-9.05 dBFS) | clipped=0
PASS piece-so-far-A.mp3       | dur= 60.0s | LUFS=-19.90 (vs f32 -0.60 dB, vs mp3 -0.40 dB) | peak=0.414 (-7.67 dBFS) | clipped=0
PASS piece-so-far-B.mp3       | dur= 60.0s | LUFS=-19.80 (vs f32 -0.50 dB, vs mp3 -0.30 dB) | peak=0.417 (-7.60 dBFS) | clipped=0
PASS piece-so-far-C.mp3       | dur= 60.0s | LUFS=-19.90 (vs f32 -0.60 dB, vs mp3 -0.40 dB) | peak=0.408 (-7.79 dBFS) | clipped=0
PASS piece-so-far-D.mp3       | dur= 60.0s | LUFS=-19.90 (vs f32 -0.60 dB, vs mp3 -0.40 dB) | peak=0.486 (-6.27 dBFS) | clipped=0
PASS piece-so-far-E.mp3       | dur= 60.0s | LUFS=-19.90 (vs f32 -0.60 dB, vs mp3 -0.40 dB) | peak=0.401 (-7.94 dBFS) | clipped=0
PASS piece-so-far-F.mp3       | dur= 60.0s | LUFS=-19.90 (vs f32 -0.60 dB, vs mp3 -0.40 dB) | peak=0.384 (-8.32 dBFS) | clipped=0

--- Per-section RMS inside piece-so-far-*.mp3 ---
INFO piece-so-far-A.mp3       | LayingOut=-20.61 dB | Herring=-22.81 dB | Mooring=-25.68 dB (vs Herring -2.86 dB)
INFO piece-so-far-B.mp3       | LayingOut=-20.56 dB | Herring=-22.84 dB | Mooring=-26.01 dB (vs Herring -3.16 dB)
INFO piece-so-far-C.mp3       | LayingOut=-21.02 dB | Herring=-23.23 dB | Mooring=-23.39 dB (vs Herring -0.17 dB)
INFO piece-so-far-D.mp3       | LayingOut=-21.69 dB | Herring=-23.93 dB | Mooring=-22.10 dB (vs Herring +1.84 dB)
INFO piece-so-far-E.mp3       | LayingOut=-21.21 dB | Herring=-23.44 dB | Mooring=-23.09 dB (vs Herring +0.35 dB)
INFO piece-so-far-F.mp3       | LayingOut=-21.31 dB | Herring=-23.52 dB | Mooring=-22.55 dB (vs Herring +0.97 dB)

--- Solo instrument demos & non-musical sounds ---
PASS instrument-french-horn.mp3 | dur= 21.5s | LUFS=-19.90 | peak=0.504 (-5.96 dBFS) | clipped=0 (solo instrument demo)
PASS instrument-guitar.mp3      | dur= 21.5s | LUFS=-19.90 | peak=0.431 (-7.31 dBFS) | clipped=0 (solo instrument demo)
PASS instrument-vibraphone.mp3  | dur= 21.5s | LUFS=-19.80 | peak=0.358 (-8.91 dBFS) | clipped=0 (solo instrument demo)
PASS horn.mp3                   | dur=  5.0s | LUFS=-18.40 | peak=0.437 (-7.18 dBFS) | clipped=0 (non-musical sound)
PASS hum.mp3                    | dur=  4.0s | LUFS=-26.70 | peak=0.095 (-20.48 dBFS) | clipped=0 (non-musical sound)

=== SUMMARY ===
ALL CHECKS PASSED
```

---

## 8. What I Did Not Do or Could Not Check

- **Did not touch anything under `repo/`** (read-only in Round Two): none of the new instrument synthesizers (`french_horn`, `guitar`, `vibraphone`), `make-band.py` takes, `score.js` `tempoMap` / damper-ramp extensions, or `bible.md` / `README.md` wording updates have been integrated into the game or rendered through the browser WebAudio engine (`render-ws.cjs`).
- **Did not modify any Round One file (`answer.md`, `mooring-A/B/C.mp3`, `piece-so-far-A/B/C.mp3`, `horn.mp3`, `hum.mp3`, or A/B/C inside `versions.json`)**: Round One's outputs remain byte-for-byte untouched, while `render_mooring.py` preserves A, B, and C's exact seeds and gains so re-running A, B, or C produces the same renders.
- **Did not render standalone audio previews for `mooring-noor-remade` (`23.2 s`), `setMemory` degradation curves, or a simultaneous Noor + Piet (`mooring-together`) duet**: Piet's viola (`TUNE_SEVEN[3]`) against D, E, and F was verified mathematically across every 0.5-pulse step by `out/check.py` (0 seconds, 0 sevenths, 0 tritones across all six versions), not auditioned live together.
- **Originality check:** Every new melody, fingerpicking pattern, and damper phrasing in D, E, and F was written fresh for Noor's dance and checked by ear against my own knowledge in this offline environment, without querying any external melody index.
