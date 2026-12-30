# Chapter 3 — Mooring (Noor's Half): Round One

> **Audio files actually listened to:**
> - Existing chapter and reference renders: `now/learn.mp3`, `now/certain.mp3`, `now/remade.mp3`, `now/tap.mp3`, `out/ref_laying-out-certain.mp3`, `out/ref_herring-certain.mp3`, `repo/score/preview/4-mooring-two-together.mp3`, `repo/score/preview/5-whole-tune-BAND.mp3`.
> - My own sketches (listened to on the first render, refined by ear, and listened to again in full on the final render): `out/sketch/mooring-A.mp3`, `out/sketch/mooring-B.mp3`, `out/sketch/mooring-C.mp3`, `out/sketch/piece-so-far-A.mp3`, `out/sketch/piece-so-far-B.mp3`, `out/sketch/piece-so-far-C.mp3`, `out/sketch/horn.mp3`, `out/sketch/hum.mp3`.

---

## 1. What I Hear Now

Listening straight through `now/certain.mp3`, `now/learn.mp3`, `now/remade.mp3`, and `now/tap.mp3` beside `out/ref_laying-out-certain.mp3`, `out/ref_herring-certain.mp3`, `repo/score/preview/5-whole-tune-BAND.mp3`, and the 24-count dance table in `design/chapter3/plan.md`:

1. **`mooring-noor-certain` (`now/certain.mp3`, 20.2 s) misses the entire first half of the dance and cuts off before the second half finishes.**
   - Because `CUE_TABLE['mooring-noor-certain']` in `score.js` sets neither `top: true` nor `intro: 0`, the engine inserts a default `intro: 2` — twenty-four pulses (`9.6 s`) of `D6/9` and `G6/9` accompaniment with no melody at all.
   - The dance starts on count 1 at pulse 0 and lasts 48 pulses (`19.2 s`). That means Noor reaches, kicks, turns, steps, springs, lunges, **leans on count 7, pulls her hand away on count 8**, balances on one leg, and starts spinning into the first fall before her bass clarinet tune even begins (`t = 10.1 s`, pulse 24).
   - Her melody then plays only `Am9` (`E4–G4–A4`), `Fmaj7` (`G4–E4`), and three notes of `D6/9` (`F#4–D4–A3`) before `# music: off` cuts it off mid-phrase at `20.2 s` — never reaching `G6/9` or an ending.
2. **The present line (`TUNE_SEVEN[2]`) has zero rests, no felt threes, and leaves no room for Piet.**
   - `E4(3), G4(3), A4(6) | G4(6), E4(6) | F#4(3), D4(3), A3(3), B3(3) | B3(3), G4(6), B4(3)` fills all 48 pulses wall-to-wall with long, heavy legato sustain. On `Fmaj7`, two 6-pulse slabs (`G4` — which is not even in `FIELDS_SEVEN[1]` `Fmaj7 = {F, A, C, E}` — and `E4`) erase the three-pulse grouping altogether.
   - Underneath it, `voice 0` strikes an octave-doubled low `band-bassclar` pedal plus organ chords every 3 pulses AND a relentless 1-pulse organ arpeggio on all 48 pulses. Instead of sounding like half of a duet with empty sockets for the viola, it sounds congested, sleepy, and completely full.
   - In `5-whole-tune-BAND.mp3` (at `0:38.4`), the moment Herring's crisp clarinet hands over to Noor, the music drops into a thick, motionless organ-and-reed slog with none of the air or physical pulse that makes `ref_laying-out-certain.mp3` and `ref_herring-certain.mp3` feel alive.
   - Nothing in it acknowledges count 7 (the lean), count 8 (the hand going), or the two falls and recoveries (counts 13–24).
3. **`learn-mooring-noor` (`now/learn.mp3`, memory 0.55, 39.4 s) is at the wrong speed and does not line up with the stage cue.**
   - It runs at full speed (`rate: 1`, `0.8 s`/count) instead of three-quarters speed (`rate: 0.75`, `1.067 s`/count), so it plays out of tempo with the four slow learning bouts (`LEARN3` in `chapter3-phrase.js`).
   - Unlike `certain.mp3`, it sets `intro: 0`, so the player learns a cue that starts on `Am9` and then watches a stage cue that starts on a 9.6-second `D6/9–G6/9` intro.
   - At `memory = 0.55`, all 24 bass clarinet melody notes across two cycles remain intact (`24/24`) and merely drift slightly flat (`-9` cents) while the organ arpeggio drops random notes — it sounds out of tune rather than half-remembered.
4. **`mooring-noor-remade` (`now/remade.mp3`, 23.8 s) does the opposite of the story and the bible.**
   - It has the same 9.6-second empty intro, then applies `score.js`'s generic `remade` doubling (`underOf`): a second simultaneous bass clarinet plays a third or fourth underneath Noor's line (`E4+C4`, `G4+E4`, `A4+E4`, `G4+E4`). That makes the texture thicker, muddier, and busier (`voices.py` median clarity drops from `+15.9 dB` to `+2.0 dB`) — the exact opposite of "longer notes, wider gaps" and of dancing alone on a rope tied to an iron bollard.
   - It stays at `rate: 1` while the remade dance slows to two-thirds speed from count 9 to count 18 (`23 s`), so body and music drift completely apart after count 8.
5. **`table-tap` (`now/tap.mp3`) knocks the wrong rhythm and is far too quiet.**
   - Because `CUE_TABLE['table-tap']` sets `tunes: []`, `score.js` routes voice 2's generic background `2+1` accompaniment figure (`0, 2, 3, 5, 6, 8, 9, 11...`) to the knuckle sound. That undifferentiated mechanical pulse bears no relation to the bass clarinet's actual melody (`0, 3, 6, 12, 18...`), has no trace of the lean or the two falls, and sits at **`-46.7 LUFS`** (peak `0.07`), more than 25 dB quieter than the band.
6. **The non-musical sounds in `repo/play/src/chapter3.js` (`synthHorn`, `synthHum`) bypass the score engine and sound synthetic.**
   - `synthHorn` runs three raw sawtooth oscillators in exact integer ratios (`82, 123, 164 Hz`) through one static `260 Hz` low-pass filter straight to `ctx.destination` — a flat electronic chord with no air valve blast, no pitch pressure scoop, and no harbour reflection.
   - `synthHum` plays six short `220 Hz` triangle-wave beeps (`[0, 0.6, 1.0, 1.6, 2.0, 2.4] s`, lasting only `2.78 s`, off the `0.4 s` pulse grid) straight to `ctx.destination` — an electronic ping rather than a woman humming quietly with her mouth closed.
7. *(Note on `repo/score/preview/4-mooring-two-together.mp3`: that older preview uses the superseded `Dm7` piano arrangement, not the band or the `Am9–Fmaj7–D6/9–G6/9` cycle.)*

---

## 2. Mooring, Her Half — Three Versions

All three versions share the required clock (`150` pulses/minute, `0.4 s` per pulse, `2` pulses per dance count, `48` pulses = `19.2 s` full speed, `0.75` speed while learning, no introduction), use the bass clarinet in threes ("long on one") plus at most one recovered instrument from chapters 1 and 2, and make **zero seconds, sevenths, or tritones** against Piet's existing viola line (`TUNE_SEVEN[3]`). Every table below covers pulses `0` to `47` (`48.0` pulses total) with explicit `rest` rows and matches `out/versions.json` note-for-note.

Dance-count mapping used in every table: count `c` (`1..24`) spans pulses `2(c-1)` and `2(c-1)+1`. Specifically:
- Threes 1–2 (counts 1–6, pulses `0–11`): reach, kick, turn | step, spring, long lunge.
- Three 3 (counts 7–9, pulses `12–17`): **the lean (7, pulses 12–13)**, **hand gone (8, pulses 14–15)**, stay (9, pulses 16–17).
- Three 4 (counts 10–12, pulses `18–23`): leg rises behind, up on one foot, foot down & spin begins.
- Threes 5–6 (counts 13–18, pulses `24–35`): **first fall** (spin, drop, **both hands down at 15 / pulses 28–29**) | leg up, over arm, **springs up (18)**.
- Threes 7–8 (counts 19–24, pulses `36–47`): **second fall** (spin, down, **lower crouch at 21 / pulses 40–41**) | over arm, **knee on floor (23)**, **up to bent stand, arms high (24)**.

---

### Version A — "The Counterweight"

**Concept:** Bass clarinet + sparse **First Organ** (the post), keeping the four chords (`Am9 | Fmaj7 | D6/9 | G6/9`). Noor's bass clarinet carries the entire melodic and bass weight across its full dark-to-singing range (`G2–A4`) — no second bass clarinet underneath it, no busy organ arpeggios. The organ holds quiet wooden chord-posts that literally release when the hand lets go at count 8 and step back during floor contact so her low plunges hit bare room air.

#### Bass Clarinet (Version A) — 48 pulses

<!-- TABLE:A:bass_clarinet -->
| Start | Length | Count | Note | Chord | Dance & Role |
|---:|---:|---|---|---|----|
| 0 | 2 | 1 | `A3` | `Am9` | Reach — picks up Herring's closing `A4` an octave lower, long on one |
| 2 | 1 | 2 | `E4` | `Am9` | Kick — upward fifth step |
| 3 | 2 | 2–3 | `G4` | `Am9` | Turn — leans across count 2 into 3 |
| 5 | 1 | 3 | `rest` | `Am9` | Breath (leaves space for Piet's `D5`) |
| 6 | 2 | 4 | `B3` | `Am9` | Low step to left |
| 8 | 1 | 5 | `E4` | `Am9` | Spring |
| 9 | 2 | 5–6 | `G4` | `Am9` | Long step out into lunge |
| 11 | 1 | 6 | `rest` | `Am9` | Breath before wrist meets hand |
| 12 | 2 | 7 | `A4` | `Fmaj7` | **The lean** — highest suspended note, the solo's `A` |
| 14 | 1 | 8 | `rest` | `Fmaj7` | **The hand is gone** — both bass clarinet and organ cut to empty air |
| 15 | 2 | 8–9 | `C4` | `Fmaj7` | **She stays** — catches her own weight softly, unaccompanied |
| 17 | 1 | 9 | `rest` | `Fmaj7` | Breath |
| 18 | 2 | 10 | `F3` | `Fmaj7` | Right leg rises behind her |
| 20 | 1 | 11 | `rest` | `Fmaj7` | Up on ball of foot (open socket for Piet's `A4`) |
| 21 | 2 | 11–12 | `A3` | `Fmaj7` | Balanced, gathering |
| 23 | 1 | 12 | `rest` | `Fmaj7` | Foot comes down, spin launches |
| 24 | 2 | 13 | `F#4` | `D6/9` | **First fall** — spin opens on `D6/9`'s `F#4` |
| 26 | 1 | 14 | `D4` | `D6/9` | Still spinning, dropping |
| 27 | 1 | 14 | `A3` | `D6/9` | Deep lunge |
| 28 | 2 | 15 | `D3` | `D6/9` | **Both hands down** — dark low floor landing |
| 30 | 2 | 16 | `F#3` | `D6/9` | On her hands, left leg up behind |
| 32 | 1 | 17 | `rest` | `D6/9` | Turns over her own arm (open socket for Piet's `E5`) |
| 33 | 2 | 17–18 | `A3` | `D6/9` | Crouch, gathering to rise |
| 35 | 1 | 18 | `B3` | `D6/9` | **Springs up** into second spin |
| 36 | 2 | 19 | `D4` | `G6/9` | **Second fall** — spins again, starting lower than Fall 1 |
| 38 | 1 | 20 | `B3` | `G6/9` | Goes down |
| 39 | 1 | 20 | `G3` | `G6/9` | Dropping lower |
| 40 | 2 | 21 | `G2` | `G6/9` | **Lower crouch** — deepest cellar note on the floor |
| 42 | 2 | 22 | `B3` | `G6/9` | Hauls up over her arm |
| 44 | 1 | 23 | `rest` | `G6/9` | **Left knee on floor** (open socket for Piet's `G5`) |
| 45 | 2 | 23–24 | `D4` | `G6/9` | Turns in crouch and rises |
| 47 | 1 | 24 | `E4` | `G6/9` | Both arms high — pickup back to `A3` at pulse 0 |

#### First Organ (Version A) — 48 pulses

<!-- TABLE:A:organ -->
| Start | Length | Count | Notes | Chord | Role |
|---:|---:|---|---|---|----|
| 0 | 5 | 1–3 | `A3, C4, E4, B4` | `Am9` | Warm post chord, breathes on pulse 5 |
| 5 | 1 | 3 | `rest` | `Am9` | Open breath |
| 6 | 5 | 4–6 | `A3, C4, E4, B4` | `Am9` | Softer continuation, breathes on pulse 11 |
| 11 | 1 | 6 | `rest` | `Am9` | Open breath |
| 12 | 2 | 7 | `F3, A3, C4, E4` | `Fmaj7` | **Holds her wrist during the lean — releases before pulse 14** |
| 14 | 4 | 8–9 | `rest` | `Fmaj7` | **Post gone — organ silent through counts 8 and 9** |
| 18 | 5 | 10–12 | `F3, A3, C4, E4` | `Fmaj7` | Steals back quietly as she balances on one foot |
| 23 | 1 | 12 | `rest` | `Fmaj7` | Breath before spin |
| 24 | 3 | 13–14 | `D3, F#3, A3, B3, E4` | `D6/9` | Supports top of spin, then steps back |
| 27 | 3 | 14–15 | `rest` | `D6/9` | **Bare air while hands hit the floor (`D3`)** |
| 30 | 5 | 16–18 | `D3, F#3, A3, B3, E4` | `D6/9` | Supports recovery and spring |
| 35 | 1 | 18 | `rest` | `D6/9` | Open launch |
| 36 | 3 | 19–20 | `G3, B3, D4, E4, A4` | `G6/9` | Supports top of second spin |
| 39 | 3 | 20–21 | `rest` | `G6/9` | **Bare air while she sinks to lower crouch (`G2`)** |
| 42 | 5 | 22–24 | `G3, B3, D4, E4, A4` | `G6/9` | Supports final rise, breathes on pulse 47 |
| 47 | 1 | 24 | `rest` | `G6/9` | Open breath into loop |

- **Knuckle rhythm (24 knocks, exact bass clarinet onsets):** `[0, 2, 3 | 6, 8, 9 | 12, 15 | 18, 21 | 24, 26, 27, 28 | 30, 33, 35 | 36, 38, 39, 40 | 42, 45, 47]`. Two clear `long-short, long-(rest)` threes going out; sudden halving to bare long pulses across the lean and stay (`12, 15, 18, 21`); then an unmistakable accelerating four-knock tumble landing heavy on `28` and `40` for the two falls.
- **Loop vs. stage ending:** Looping, pulse `47` (`E4`, 1 pulse) resolves down a fifth (or up a fourth) straight into pulse `0` (`A3`) as `G6/9` turns to `Am9`. On the stage (one-shot), pulses `42–47` replace the final pickup with `[42, 2, B3], [44, 1, rest], [45, 1, D4], [46, 2, E4]` fading naturally into the room over a held `G6/9` organ chord (`42–48`, `fade_out`) — standing open and unfinished on count 24 with both arms high, ready for Piet's half.
- **At 7–8 and at the two falls:** At count 7 (`12–13`), bass clarinet suspends high `A4` over the organ's `Fmaj7`. At count 8 (`14`), **both instruments drop to total silence** for one full pulse right where the wrist leaves the hand; on `15`, she catches herself alone on `C4` without the organ. On both falls (`24–29`, `36–41`), the organ steps back and the bass clarinet dives into its dark lower register (`D3` on count 15, then a fifth lower to `G2` on count 21), climbing back up as she springs up and rises.
- **Binding to Laying Out, Herring, and Piet:** Uses the exact four chords (`Am9–Fmaj7–D6/9–G6/9`), Laying Out's exact `ORG_CHORD_*` voicings on First Organ, and opens on `A3` right off Herring's closing `A4` across the empty 13th pulse. Hands off `E4` (or `D4→E4`) cleanly into Piet's `Am9` opening (`C5`), and fits **all 48 pulses of Piet's existing viola line (`TUNE_SEVEN[3]`)** with zero seconds, sevenths, or tritones, leaving open sockets on Piet's inner entries at pulses `20` (`A4`), `32` (`E5`), and `44` (`G5`) while staying well below his register (`G2–A4` under `A4–G5`).
- **Remade version (rope tied to bollard, counts 9–18 at two-thirds speed = 23.2 s):** The standalone Chapter 3 cue `mooring-noor-remade` SHOULD follow the body's two-thirds slowdown across counts 9–18 (`pulses 16–35` at `rate = 2/3`, `0.6 s`/pulse = `1.2 s`/count, returning to `rate = 1` at pulse 36 for `23.2 s` total). Keeping `rate = 1` while the dance stretches 10 counts would end the music at `19.2 s` right as she begins Fall 2 and sever both falls from the score. In `mooring-noor-remade`, the First Organ drops out permanently after pulse `14` (she dropped the rope — nobody is holding the other end), and the bass clarinet thins its inner pickups (`2, 8, 26, 27, 35, 38, 39` omitted) while lengthening the structural anchors by 1 pulse (`24 F#4` len 3, `28 D3` len 2, `30 F#3` len 3, `36 D4` len 3, `40 G2` len 2) — delivering the bible's "longer notes, wider gaps" and the scene's safe loneliness. In the full-company finale (`performance` / `flood`), where the 150-pulse clock cannot bend, `'remade'` keeps `rate = 1` and applies only the sparser, lengthened note pattern.
- **Memory decay (`setMemory` rising in `learn-mooring-noor`):**
  - *Lost first (`keep 0.35–0.45`):* Organ upper notes and short bass-clarinet pickups (`2 E4`, `8 E4`, `35 B3`, `47 E4`).
  - *Lost second (`keep 0.60–0.75`):* Inner fall/recovery steps (`26 D4`, `27 A3`, `38 B3`, `39 G3`, `15 C4`, `18 F3`, `30 F#3`, `42 B3`) and inner organ strikes (`6, 18, 30, 42`).
  - *Never lost (`keep >= 1.1`):* The four 12-pulse downbeats (`0 A3`, `12 A4`, `24 F#4`, `36 D4`), the two floor landings (`28 D3`, `40 G2`), the lean's `Fmaj7` organ hold (`12`), and the closing rise (`45 D4`).

---

### Version B — "The Count Held Upright"

**Concept:** Bass clarinet + dry rosewood **Marimba** (no organ pad at all), keeping the four chords (`Am9 | Fmaj7 | D6/9 | G6/9`). Where Version A follows Noor's body down to the floor, Version B dramatizes her stubborn refusal to admit she falls: the bass clarinet stays taut and upright in its singing middle-upper voice (`A3–B4`), leaving wide silences — including a stark **three-pulse total silence (`15–17`) after the lean** — and rebounding *upward* off the floor during the two falls while the marimba drops to a single bare low wooden bar (`D3`, `G3`) on floor contact.

#### Bass Clarinet (Version B) — 48 pulses

<!-- TABLE:B:bass_clarinet -->
| Start | Length | Count | Note | Chord | Dance & Role |
|---:|---:|---|---|---|----|
| 0 | 3 | 1–2 | `E4` | `Am9` | Reach, kick — long 3-pulse opening, echoes Laying Out's `E5` an octave lower |
| 3 | 2 | 2–3 | `A3` | `Am9` | Turn — grounded fifth drop |
| 5 | 1 | 3 | `rest` | `Am9` | Breath |
| 6 | 3 | 4–5 | `G4` | `Am9` | Step, spring — wide upward leap |
| 9 | 2 | 5–6 | `E4` | `Am9` | Long step into lunge |
| 11 | 1 | 6 | `rest` | `Am9` | Breath before the lean |
| 12 | 3 | 7–8 | `A4` | `Fmaj7` | **The lean** — held bare and unaccompanied straight past the start of count 8 |
| 15 | 3 | 8–9 | `rest` | `Fmaj7` | **Three full pulses of total silence** (both voices empty; Piet's `C5` fills 16) |
| 18 | 3 | 10–11 | `F4` | `Fmaj7` | Leg rises, balance on one foot |
| 21 | 2 | 11–12 | `E4` | `Fmaj7` | Taut semitone step down as foot touches |
| 23 | 1 | 12 | `rest` | `Fmaj7` | Breath into spin |
| 24 | 2 | 13 | `F#4` | `D6/9` | **First fall** — spin |
| 26 | 1 | 14 | `rest` | `D6/9` | Dropping |
| 27 | 1 | 14 | `D4` | `D6/9` | Clipped step into lunge |
| 28 | 1 | 15 | `rest` | `D6/9` | **Hands hit floor** — bass clarinet silent while marimba strikes bare `D3` |
| 29 | 1 | 15 | `A4` | `D6/9` | Off-pulse upward rebound off the floor |
| 30 | 2 | 16 | `B4` | `D6/9` | High, defiant — left leg up behind |
| 32 | 1 | 17 | `rest` | `D6/9` | Over her arm (Piet's `E5` enters here) |
| 33 | 2 | 17–18 | `A4` | `D6/9` | Crouch, gathering |
| 35 | 1 | 18 | `rest` | `D6/9` | Springs up |
| 36 | 2 | 19 | `G4` | `G6/9` | **Second fall** — spin again |
| 38 | 1 | 20 | `rest` | `G6/9` | Going down |
| 39 | 1 | 20 | `D4` | `G6/9` | Clipped step down |
| 40 | 1 | 21 | `rest` | `G6/9` | **Lower crouch** — bass clarinet silent while marimba strikes bare `G3` |
| 41 | 1 | 21 | `G4` | `G6/9` | Upward rebound off the belt |
| 42 | 2 | 22 | `A4` | `G6/9` | Over her arm, climbing |
| 44 | 1 | 23 | `rest` | `G6/9` | Left knee on floor (Piet's `G5` enters here) |
| 45 | 2 | 23–24 | `B4` | `G6/9` | Turns and rises, arms high |
| 47 | 1 | 24 | `D4` | `G6/9` | Crisp whole-step pickup `D4 -> E4` back into pulse 0 |

#### Marimba (Version B) — 48 pulses

<!-- TABLE:B:marimba -->
| Start | Length | Count | Note | Chord | Role |
|---:|---:|---|---|---|----|
| 0 | 1 | 1 | `A3` | `Am9` | Dry rosewood three-pulse floor, re-grouping Laying Out's wood |
| 1 | 1 | 1 | `E4` | `Am9` | Pulse 2 |
| 2 | 1 | 2 | `rest` | `Am9` | Open pulse 3 |
| 3 | 1 | 2 | `A3` | `Am9` | Second three |
| 4 | 1 | 3 | `E4` | `Am9` | Pulse 2 |
| 5 | 1 | 3 | `rest` | `Am9` | Open pulse 3 |
| 6 | 1 | 4 | `A3` | `Am9` | Third three |
| 7 | 1 | 4 | `B4` | `Am9` | Upper shimmer |
| 8 | 1 | 5 | `E4` | `Am9` | Spring |
| 9 | 1 | 5 | `A3` | `Am9` | Fourth three |
| 10 | 1 | 6 | `B4` | `Am9` | Long step out |
| 11 | 1 | 6 | `rest` | `Am9` | Breath into the lean |
| 12 | 6 | 7–9 | `rest` | `Fmaj7` | **Marimba completely silent across the entire lean and release** |
| 18 | 1 | 10 | `F3` | `Fmaj7` | Quietly returns as leg rises |
| 19 | 1 | 10 | `C4` | `Fmaj7` | Pulse 2 |
| 20 | 1 | 11 | `rest` | `Fmaj7` | Open pulse 3 |
| 21 | 1 | 11 | `A3` | `Fmaj7` | Balance |
| 22 | 1 | 12 | `C4` | `Fmaj7` | Foot down |
| 23 | 1 | 12 | `rest` | `Fmaj7` | Breath into spin |
| 24 | 1 | 13 | `D3` | `D6/9` | Spin downbeat |
| 25 | 1 | 13 | `A3` | `D6/9` | Spin |
| 26 | 1 | 14 | `F#4` | `D6/9` | Bright `F#4` spark |
| 27 | 1 | 14 | `rest` | `D6/9` | Dropping |
| 28 | 1 | 15 | `D3` | `D6/9` | **Bare low wooden floor strike (both hands down)** |
| 29 | 1 | 15 | `rest` | `D6/9` | Open air for bass clarinet's `A4` rebound |
| 30 | 1 | 16 | `D3` | `D6/9` | Leg up |
| 31 | 1 | 16 | `F#4` | `D6/9` | Leg up |
| 32 | 1 | 17 | `rest` | `D6/9` | Over arm |
| 33 | 1 | 17 | `D3` | `D6/9` | Crouch |
| 34 | 1 | 18 | `E4` | `D6/9` | Rising |
| 35 | 1 | 18 | `F#4` | `D6/9` | Spring up |
| 36 | 1 | 19 | `G3` | `G6/9` | Second spin |
| 37 | 1 | 19 | `D4` | `G6/9` | Spin |
| 38 | 1 | 20 | `B4` | `G6/9` | Down |
| 39 | 1 | 20 | `rest` | `G6/9` | Dropping |
| 40 | 1 | 21 | `G3` | `G6/9` | **Bare low wooden floor strike (lower crouch)** |
| 41 | 1 | 21 | `rest` | `G6/9` | Open air for bass clarinet's `G4` rebound |
| 42 | 1 | 22 | `D4` | `G6/9` | Over arm |
| 43 | 1 | 22 | `E4` | `G6/9` | Over arm |
| 44 | 1 | 23 | `rest` | `G6/9` | Knee on floor |
| 45 | 1 | 23 | `G3` | `G6/9` | Turning to stand |
| 46 | 1 | 24 | `D4` | `G6/9` | Rising |
| 47 | 1 | 24 | `G4` | `G6/9` | Loop turnaround into `Am9` |

- **Knuckle rhythm (18 knocks, exact bass clarinet onsets):** `[0, 3 | 6, 9 | 12 | 18, 21 | 24, 27, 29 | 30, 33 | 36, 39, 41 | 42, 45, 47]`. Wide, austere `3+2` threes; a dramatic 6-pulse gap from `12` to `18` across the lean; then clipped off-beat rebounds (`27, _, 29` and `39, _, 41`) marking both falls.
- **Loop vs. stage ending:** Looping, pulse `47` (`D4` over marimba `G4`) steps straight up to pulse `0` (`E4`). On the stage, omit pulse `47`'s pickups: bass clarinet holds `[45, 3, B4]` with soft `fade_out` over a bare open fifth in marimba (`[45, 1, G3], [46, 1, D4]`, silent on `47`), arms high and unresolved.
- **At 7–8 and at the two falls:** The marimba drops out completely for 6 full pulses (`12–17`); the bass clarinet hangs bare on `A4` (`12–14`) right across count 7 and the break of count 8, then plunges into **three full pulses of dead room silence (`15–17`)**. During both falls (`27–29`, `39–41`), the bass clarinet clips short, leaves a 1-pulse hole right on floor contact (`28`, `40`) for a single bare low marimba strike (`D3`, `G3`), and rebounds *upward* (`A4→B4`, `G4→A4`) — refusing to sink.
- **Binding to Laying Out, Herring, and Piet:** Directly carries Laying Out's rosewood marimba timbre (re-grouped from elevens into threes) and opens on `E4` (echoing Laying Out's `E5` while stepping smoothly off Herring's `A4`). Fits **all 48 pulses of Piet's existing viola line (`TUNE_SEVEN[3]`)** with zero seconds, sevenths, or tritones, leaving 5 of Piet's 12 entries (`16, 28, 32, 40, 44`) in complete bass-clarinet rests — most strikingly Piet's `C5` at pulse `16` entering right inside Noor's 3-pulse silence!
- **Remade version:** Same structural choice as Version A: in the standalone Chapter 3 cue `mooring-noor-remade`, follow the two-thirds slowdown across counts 9–18 (`pulses 16–35` at `rate = 2/3`), silence the marimba completely after pulse `11` (except for the two solitary floor knocks at `28` and `40`), and omit the clipped pre-fall notes (`27, 39`) so only long suspended bass clarinet tones answer the two bare floor strikes.
- **Memory decay (`setMemory` rising):**
  - *Lost first (`keep 0.35–0.45`):* Off-downbeat marimba bars (`1, 4, 7, 8, 10, 19, 22, 25, 26, 31, 34, 35, 37, 38, 43, 46, 47`) and bass clarinet pickup `47 D4`.
  - *Lost second (`keep 0.60–0.75`):* Secondary bass clarinet notes (`3 A3`, `9 E4`, `21 E4`, `27 D4`, `33 A4`, `39 D4`, `42 A4`) and marimba pulses `3, 6, 9, 18, 21, 30, 33, 42`.
  - *Never lost (`keep >= 1.1`):* Bass clarinet downbeats (`0 E4`, `12 A4`, `24 F#4`, `36 G4`), the two bare floor marimba strikes (`28 D3`, `40 G3`) and their bass-clarinet rebounds (`29 A4`, `41 G4`), and the final stand (`45 B4`).

---

### Version C — "The Turning Bollard" (Own Harmony)

**Concept:** Leaves the four-chord cycle for a **Mooring-specific descending counterweight harmony**: **`Am9` (0–11) → `Am7/G` (12–23) → `D6/9/F#` (24–35) → `Em11` (36–47)** (`A2 → G2 → F#2 → E2`). Instrumentation: **Bass Clarinet** (playing a dark compound line of both post-roots and boat-melody in rocking `1.5`-pulse tidal sways, `E2–C4`) + quiet distant **Clarinet** (Casimir's instrument from Chapter 2, acting as the ghost partner). The clarinet answers gently in Noor's empty gaps during the way out (`4–5`, `10–11`), holds a pale `E5` hand-to-wrist on count 7 (`12–13`), and then **vanishes at count 8 (`pulse 14`) and does not return for the rest of the phrase**, leaving Noor completely alone through both falls.

#### Bass Clarinet (Version C) — 48 pulses

<!-- TABLE:C:bass_clarinet -->
| Start | Length | Count | Note | Chord | Dance & Role |
|---:|---:|---|---|---|----|
| 0 | 1.5 | 1 | `A2` | `Am9` | Reach — deep post anchor on one |
| 1.5 | 1.5 | 1–2 | `E3` | `Am9` | Kick — heavy tidal 1.5-pulse sway upward |
| 3 | 1 | 2 | `A3` | `Am9` | Turn |
| 4 | 2 | 3 | `rest` | `Am9` | Gap — distant clarinet answers (`B4`) |
| 6 | 1.5 | 4 | `A2` | `Am9` | Step — post anchor |
| 7.5 | 1.5 | 4–5 | `G3` | `Am9` | Spring — widens the reach |
| 9 | 1 | 5 | `C4` | `Am9` | Long step out |
| 10 | 2 | 6 | `rest` | `Am9` | Gap — distant clarinet extends its hand (`C5`) |
| 12 | 2 | 7 | `G2` | `Am7/G` | **The lean** — rocking halts; bass slips down to `G2` under held clarinet `E5` |
| 14 | 1 | 8 | `G3` | `Am7/G` | **The hand is gone** — clarinet vanishes permanently; Noor snaps up an octave alone |
| 15 | 2 | 8–9 | `C4` | `Am7/G` | **She stays** — steadies herself alone |
| 17 | 1 | 9 | `rest` | `Am7/G` | Breath |
| 18 | 1.5 | 10 | `G2` | `Am7/G` | Leg rises behind her |
| 19.5 | 1.5 | 10–11 | `E3` | `Am7/G` | Balance |
| 21 | 2 | 11–12 | `A3` | `Am7/G` | Up on ball of foot, foot down |
| 23 | 1 | 12 | `rest` | `Am7/G` | Breath into spin |
| 24 | 1.5 | 13 | `F#2` | `D6/9/F#` | **First fall** — bass slips another half-step lower to `F#2` |
| 25.5 | 1.5 | 13–14 | `D3` | `D6/9/F#` | Spin |
| 27 | 1.5 | 14–15 | `A3` | `D6/9/F#` | Drops into deep lunge (heavy 1.5+1.5 weight shift) |
| 28.5 | 1.5 | 15 | `F#3` | `D6/9/F#` | **Both hands down** — off-pulse weight catch right as hands touch belt |
| 30 | 3 | 16–17 | `A2` | `D6/9/F#` | On hands, leg up, over arm — deep 3-pulse anchor |
| 33 | 1.5 | 17–18 | `E3` | `D6/9/F#` | Crouch, hauling up |
| 34.5 | 1.5 | 18 | `B3` | `D6/9/F#` | **Springs up** |
| 36 | 1.5 | 19 | `B2` | `Em11` | **Second fall** — spin again |
| 37.5 | 1.5 | 19–20 | `D3` | `Em11` | Goes down |
| 39 | 1.5 | 20–21 | `G2` | `Em11` | Sinking lower |
| 40.5 | 1.5 | 21 | `E2` | `Em11` | **Lower crouch** — sinks all the way to `E2`, lowest note in the piece |
| 42 | 3 | 22–23 | `B2` | `Em11` | Over arm and down onto left knee — deep 3-pulse hold |
| 45 | 1.5 | 23–24 | `E3` | `Em11` | Turns and rises |
| 46.5 | 1.5 | 24 | `G3` | `Em11` | Arms high — steps cleanly up to `A2/A3` on loop |

#### Clarinet (Version C) — 48 pulses

<!-- TABLE:C:clarinet -->
| Start | Length | Count | Note | Chord | Role |
|---:|---:|---|---|---|----|
| 0 | 4 | 1–2 | `rest` | `Am9` | Waits at the post |
| 4 | 2 | 3 | `B4` | `Am9` | Quiet distant answer in Noor's gap |
| 6 | 4 | 4–5 | `rest` | `Am9` | Waits |
| 10 | 2 | 6 | `C5` | `Am9` | Steps up, reaching out toward her wrist |
| 12 | 2 | 7 | `E5` | `Am7/G` | **Held hand-to-wrist across the lean, fading out into pulse 14** |
| 14 | 34 | 8–24 | `rest` | `Am7/G–Em11` | **Gone for the rest of the phrase — Noor dances counts 8–24 completely alone** |

- **Knuckle rhythm (26 knocks, exact bass clarinet onsets):** `[0, 1.5, 3 | 6, 7.5, 9 | 12, 14, 15 | 18, 19.5, 21 | 24, 25.5, 27, 28.5 | 30, 33, 34.5 | 36, 37.5, 39, 40.5 | 42, 45, 46.5]`. Heavy, tidal `1.5 + 1.5` rocking knocks (0.6 s apart, 2-against-3 across every musical three) that flatten briefly on the lean (`12, 14, 15`) and turn into deliberate 3-pulse holds plus 1.5-pulse rises across both recoveries.
- **Loop vs. stage ending:** Looping, `Em11` (`G3` at `46.5`, rooted in `E2`) resolves with strong gravitational pull straight back up to `Am9` (`A2` at `0`), and the distant clarinet reappears at pulse `4` as the post returns. On the stage, pulses `45–47` change to `[45, 1.5, E3], [46.5, 1.5, B3]` (`fade_out`), ending open on the bare fifth of `Em11` alone in the hall.
- **At 7–8 and at the two falls:** On count 7 (`12–13`), the rocking stops and bass clarinet holds `G2` while the ghost clarinet holds `E5`. On count 8 (`14`), the clarinet cuts out permanently and Noor snaps up an octave (`G2 → G3 → C4`) on her own. Through Fall 1 (`24–29`) and Fall 2 (`36–41`), the bass walks step by step down to `F#2` and then to `E2` (the lowest note of the whole work), catching both floor drops on the heavy `1.5`-pulse off-beats (`28.5`, `40.5`).
- **How Version C stays audibly bound to the rest of the piece, and what becomes of the whole tune and the solo's `A`:**
  - **Audible bindings:** (1) Opens on the exact same `Am9` chord right off Herring's closing `A4`; (2) uses Chapter 2's clarinet directly as the quiet ghost partner (`B4 → C5 → E5`, recalling Herring's rising clarinet opening); (3) keeps Laying Out's exact `F#` colour on Cycle 3, now inverted into the bass (`D6/9/F#`); (4) keeps the exact `150` pulses/minute clock and band sounds.
  - **What becomes of the solo's `A` and the 625-pulse whole tune:** **`A` belongs to all four chords (`Am9`, `Am7/G`, `D6/9/F#`, `Em11`)**, so the solo's single held note `A` stays completely unbroken across all 625 pulses! In the whole tune (`performance` / `flood`), Mooring (Noor) becomes the one passage where the ground walks downward (`A→G→F#→E`) instead of turning `A→F→D→G`, cadencing powerfully (`Em11 → Am9`) into Piet's half, where the four-chord cycle resumes (or mirrors upward). Even better, **every single note of Piet's existing viola line (`TUNE_SEVEN[3]`) fits Version C cleanly**: zero seconds, sevenths, or tritones against Noor's bass clarinet, and all 9 of Piet's notes across `Am7/G`, `D6/9/F#`, and `Em11` are core chord tones (his only non-chord tone is `D5` on pulses `4–7` over `Am9`, the exact same 11th passing tone he already plays over standard `Am9`).
- **Remade version:** In `mooring-noor-remade`, take counts 9–18 (`pulses 16–35`) at `rate = 2/3` (`23.2 s` total), omit the ghost clarinet completely from pulse `0` onward (the bollard is iron, not a partner — nobody ever answers in the gaps), and drop the `1.5`-pulse inner rocks (`1.5, 7.5, 19.5, 25.5, 37.5`), holding the low anchor roots (`A2, G2, F#2, E2`) for full 3-pulse spans before the floor landings.
- **Memory decay (`setMemory` rising):**
  - *Lost first (`keep 0.35–0.45`):* The ghost clarinet answers (`4 B4`, `10 C5`) and the off-pulse inner rocks (`1.5 E3`, `7.5 G3`, `19.5 E3`, `25.5 D3`, `37.5 D3`).
  - *Lost second (`keep 0.60–0.75`):* Secondary upper steps (`3 A3`, `9 C4`, `15 C4`, `21 A3`, `27 A3`, `33 E3`, `34.5 B3`, `39 G2`, `45 E3`, `46.5 G3`) and the lean clarinet `12 E5`.
  - *Never lost (`keep >= 1.1`):* The four descending counterweight roots (`0 A2`, `12 G2`, `24 F#2`, `36 B2`), the count-8 snap (`14 G3`), the two floor landings (`28.5 F#3`, `40.5 E2`), and the two 3-pulse floor anchors (`30 A2`, `42 B2`).

---

## 3. Audio Sketches & Timestamps

All sketches are rendered by `out/sketch/render_mooring.py` (runnable directly from inside `out/sketch/`), reading every note, chord, and knuckle pulse from `out/versions.json` and calling the band's own note makers and stereo wooden room (`rt60 = 1.85 s`) from `repo/design/gemini-music/sketch/render_laying_out_v2.py`. Loudness is calibrated to match `out/ref_laying-out-certain.mp3` (`-19.5 LUFS`) within `0.5 dB` with zero clipping.

### Layout of `out/sketch/mooring-A.mp3`, `mooring-B.mp3`, `mooring-C.mp3` (`89.0 s` each)

| Time (s) | Timestamp | Section | Pulses / Speed |
|---:|---|---|---|
| `0.0 s` | `0:00.0` | **Knuckles alone** (full 48-pulse rhythm of Noor's line) | 48 pulses at `150`/min (`19.2 s`), followed by `1.2 s` silence |
| `20.4 s` | `0:20.4` | **Whole half, full speed — Pass 1** | 48 pulses at `150`/min (`19.2 s`) |
| `39.6 s` | `0:39.6` | **Whole half, full speed — Pass 2 (no break, loop join heard)** | 48 pulses at `150`/min (`19.2 s`) |
| `58.8 s` | `0:58.8` | **Whole half, full speed — Pass 3 with stage ending** | 48 pulses at `150`/min (`19.2 s` + `2.4 s` room decay) |
| `80.4 s` | `1:20.4` | **First two threes at learning speed (pitch unchanged)** | 12 pulses at `112.5`/min (`rate = 0.75`, `6.4 s` + `2.2 s` tail) |

### Layout of `out/sketch/piece-so-far-A.mp3`, `piece-so-far-B.mp3`, `piece-so-far-C.mp3` (`60.0 s` each)

All three sections run end-to-end with zero break at `150` pulses/minute (`0.4 s`/pulse), exactly as in the whole tune:

| Time (s) | Timestamp | Section | Length |
|---:|---|---|---|
| `0.0 s` | `0:00.0` | **1. Laying Out** (`5+6` phrase, `FIGURE`, `ORG_5_6`, `BASS_5_6`, `TUNE_SEVEN[0]`, Viola & Voice) | 44 pulses (`17.6 s`) |
| `17.6 s` | `0:17.6` | **2. Herring** (`TUNE_SEVEN[1]` Clarinet + full band lifting on every 13th pulse) | 52 pulses (`20.8 s`) |
| `38.4 s` | `0:38.4` | **3. Mooring, Noor's half** (Version A, B, or C with stage ending + `2.4 s` room decay) | 48 pulses (`19.2 s` + tail) |

### Refinements Made After Listening to the First Render
After listening straight through all eight first-pass MP3s, I made four specific ear adjustments and re-rendered:
1. **Version A:** Lifted First Organ gain (`0.56 → 0.72`) so the wooden post clearly holds her through count 7 and its sudden release at count 8 (`0:25.2`) is unmistakably felt.
2. **Version B:** Pulled the marimba bed back ~2 dB (`0.64 → 0.50`) while keeping the two bare floor-contact hits (`D3` at pulse 28, `G3` at pulse 40) crisp at `0.62`, so Noor's bass clarinet clearly leads.
3. **Version C:** Pushed the ghost clarinet slightly further back (`gain 0.54 → 0.40`, `wet 0.46 → 0.52`, pan `+0.28`) so it sounds genuinely across the belt from Noor, and nudged C's relative level in `piece-so-far-C.mp3` (`1.10 → 1.18`) so the transition from Herring's full band into C's bare low `A2` stays weighty and present.
4. **Non-musical sounds:** Lowered `horn.mp3` from `-14.3` to `-18.4 LUFS` so it feels near and weighty without blowing past the band; softened and warmed `hum.mp3` drastically (removing noisy breath puffs, pulling upper formants below `1050 Hz` with a closed-mouth `820 Hz` notch, lowering integrated loudness from `-16.9` to `-26.7 LUFS`) so it genuinely reads as a quiet, closed-lips human hum under her breath.

---

## 4. The Two Sounds That Are Not Music

Both are rendered by `out/sketch/render_sounds.py` (runnable from inside `out/sketch/`).

### 1. Ship's Horn (`out/sketch/horn.mp3`, `5.0 s`, `-18.4 LUFS`, peak `-7.2 dBFS`)
- **Pitch & relation to the music:** Primary diaphragm fundamental at **`95.5 Hz`** (roughly 45 cents flat of `G2`, halfway between `F#2` and `G2`), paired with a slightly beating twin diaphragm (`96.3 Hz`) and a softer secondary ship chime horn at **`120.2 Hz`** (~a narrow, slightly rough major third above). **It is deliberately NOT tuned to the band's `A = 440` pitch grid.** A container ship arriving on the east quay belongs to the working harbour, not to Ruth's score; putting it just off concert pitch keeps it unmistakably real and external while its deep low-mid chest (`95–540 Hz`) still sits naturally inside the chapter's dark night-quay register.
- **Length & envelope:** Valve opens at `0.08 s` with a quick compressed-air rush (`0.16 s`) and a `+42`-cent pitch scoop as diaphragm pressure builds; holds a heavy, slightly unsteady `2.34 s` blast; valve closes at `2.42 s` with a `-55`-cent pressure sag over `0.34 s`; followed by `~2.2 s` of wet concrete-wall slap reflections and low water-surface decay (`5.0 s` total).
- **How it is made:** Multi-partial brass diaphragm pipes (`1st–9th` slightly stretched partials blooming into soft `tanh` saturation), band-passed compressed-air throat noise (`280–1650 Hz`), two warm horn-bell resonances (`285 Hz` and `540 Hz`), panned slightly off-centre left toward the harbour water and convolved with a custom stereo quay/water reflection IR (`2.6 s`).

### 2. Berit Humming on the Way Home (`out/sketch/hum.mp3`, `4.0 s`, `-26.7 LUFS`, peak `-20.5 dBFS`)
- **Pitch & why it is not the tune:** One single steady pitch, **`A3` (`220 Hz`)** — one octave below Chapter 1's `short-count` (`A4`, `440 Hz`), sitting in the relaxed, effortless low-middle register of a forty-four-year-old woman humming to herself with her mouth shut. There is **no melody and no interval motion**: only natural human pitch inflection (`~15–20` cents gentle settle on entry, tiny organic drift, faint drop at breath release).
- **Rhythm & length (`4.0 s`):** Locked strictly to the solo's `150` pulses/minute clock (`0.4 s` per pulse, matching `SHORT` in `score.js`):
  - `0.12–0.52 s`: **"one"** (`1` pulse), then `1` pulse rest (`0.52–0.92 s`);
  - `0.92–1.72 s`: **"one, two"** (`2` pulses, connected closed-mouth chest-pulse articulation), then `1` pulse rest (`1.72–2.12 s`);
  - `2.12–3.32 s`: **"one, two, three"** (`3` pulses, fading softly into cool night air through `4.00 s`).
- **How it is made:** Soft closed-lips glottal spectrum (steeply tilted `1st–5th` harmonics), subtle nostril airflow (`500–1600 Hz`, very quiet), shaped through a broad low nasal murmur resonance (`255 Hz`), a closed-mouth oral-cavity antiformant notch (`820 Hz`, the acoustic hallmark that makes closed-mouth `"mm"` sound distinct from open singing or a bare oscillator), and a `1050 Hz` warm low-pass filter, kept close and nearly dry with only a faint outdoor quay reflection and quiet `-26.7 LUFS` level ("under her breath").

---

## 5. Recommendation for the Game & What It Asks of `score/score.js`

### Which version to put in the game: **Version A ("The Counterweight")**

Version A is the right version to build into the game:
1. **It keeps the four-chord spine (`Am9 | Fmaj7 | D6/9 | G6/9`) intact**, so `mooring-together`, `performance`, `flood`, and Piet's half lock together with zero disruption to the shared harmony.
2. **It gives the player the clearest, most physical map across all three scenes of Chapter 3:**
   - In the cab (`table-tap`), its 24-knock rhythm (`2+1` stepping, open lean halt, accelerating four-knock falls) is instantly knockable and unmistakable when the bass clarinet arrives on the quay.
   - During the learning bouts (`rate = 0.75`), every note lands on an integer pulse (clean against the 2-pulse key strip) and the First Organ's abrupt silence on count 8 (`pulse 14`) gives the player an audible cue right where Noor's wrist leaves the hand.
   - In Chapter 4 (`mooring-together` and `performance`), Noor's wide low-to-middle register (`G2–A4`) stays cleanly beneath Piet's singing viola (`A4–G5`) while leaving open rests at Piet's entries (`20, 32, 44`).
3. *(If the developer later wants Mooring to step outside the four-chord cycle altogether, Version C proves how a descending `A→G→F#→E` counterweight bass and vanishing ghost clarinet can carry the whole story while still preserving the solo's `A` and Piet's existing viola notes.)*

### What Version A asks of `score/score.js` and `make-band.py`

1. **New note lengths from `samples/make-band.py` (`band-notes.json` → `band-company.js`):**
   - **`band-bassclar`:** **Zero new pitches** — all 13 MIDI pitches (`43 G2` through `69 A4`) already exist in `band-notes.json`! Add clean 1-pulse (`2` steps) and 2-pulse (`4` steps) takes where not already verbatim — `(43, 4), (60, 4), (62, 4), (64, 2), (66, 4), (67, 4), (69, 4)` — plus `6`-step takes for `43, 50, 53, 54, 60` so `rate = 0.75` and `rate = 2/3` slow notes sustain without stretching, and one stage-ending `fade: 1` take for `64` (`E4`, `4.4` steps).
   - **`band-chord`:** All four chords already exist at `8, 12, 16` steps. Add shorter sparse-post lengths: `10` steps (`5` pulses) for chords `0, 1, 2, 3`; **`4` steps (`2` pulses)** for chord `1` (`Fmaj7`, so it releases crisply before pulse 14); **`6` steps (`3` pulses)** for chords `2` and `3` (`D6/9`, `G6/9`, releasing before the floor drops); and **`12` steps with `fade: 1`** for chord `3` (`G6/9` stage ending).
2. **Replace `TUNE_SEVEN[2]` and add per-note `keep` weights:**
   - Replace `TUNE_SEVEN[2]` with Version A's 48-pulse note/rest list (including explicit `[0, 1]` rests — `writtenChairs` already handles `m === 0` rests).
   - Extend `TUNE_SEVEN[2]` entries from `[midi, pulses]` to `[midi, pulses, keep]` (matching `TUNE_SEVEN[0]`) so `setMemory` drops pickups first, inner fall steps second, and never drops pulses `0, 12, 24, 28, 36, 40, 45`.
3. **Mooring-specific sparse accompaniment in `writtenChairs` (`at.own === 2`):**
   - Replace the generic `GROUPING[2] = [3,3,3,3]` dense organ arpeggio + duplicate low bass-clarinet pedal with Version A's 8 sparse `band-chord` posts (`[0,5], [6,5], [12,2], [18,5], [24,3], [30,5], [36,3], [42,5]`).
4. **Fix cue definitions in `CUE_TABLE`:**
   - `'mooring-noor-certain'`: add `top: true, intro: 0, length: 48` (with a stage-ending bar override on pulses `42–47` when `length: 48` is set so it stops cleanly on count 24 with `fade: 1` instead of looping or being chopped off).
   - `'learn-mooring-noor'`: set `rate: 0.75, top: true, intro: 0` (and pass `{ rate: 1 }` from `chapter3-phrase.js` for the full-speed `mooring-noor` bout while the four learning bouts run at `0.75`).
   - `'table-tap'`: change `tunes: []` to `tunes: [2]`, add `intro: 0, top: true`, route `TUNE_SEVEN[2]`'s onsets (with downbeat/floor accents) to `'knuckle'`, and lift `'table-tap'` level / `TRIM.knuckle` by ~+18 dB so it sits cleanly near `-26` to `-28 LUFS` instead of `-46.7 LUFS`.
5. **New engine capability needed for `mooring-noor-remade` — piecewise `tempoMap`:**
   - `score.js` currently assumes one constant `l.pd` per cue (`timeAt`/`pulseAt` are linear). To follow Noor's rope dance slowing to two-thirds speed across counts 9–18 (`pulses 16–35`) and returning to full speed on count 19 (`pulse 36`), add a small piecewise-linear `tempoMap` (e.g. `[[0, 1], [16, 2/3], [36, 1]]`) to `Engine.timeAt` and `Engine.pulseAt`, plus a Mooring-specific `remade` branch in `writtenChairs` (replacing the generic `underOf` parallel doubling) that drops the organ after pulse `14` and lengthens/thins the bass clarinet line.
6. **Route `ship-horn` and `hum` through `score.sound()`:**
   - Add `'ship-horn'` and `'hum-solo'` synthesised buffers (or packed takes) inside `Rig` in `score.js` (mirroring `'phone'`, `'tram-door'`, `'tram-leave'`), removing the raw oscillators wired straight to `ctx.destination` in `chapter3.js` so both sounds obey `volume`, `muted` (`V`), `pause()`, and tab-hide.

---

## Checks (`out/check.py`)

```text
=== 1. TIMING & 48-PULSE COVERAGE (versions.json) ===
PASS Version A (The Counterweight): 48 pulse chords defined
PASS Version A: knuckles matches bass_clarinet onsets exactly (24 knocks)
PASS Version A/bass_clarinet: sums to 48.0 pulses, 0 gaps, 0 overlaps (24 note events, 8.0 pulses rest)
PASS Version A/organ: sums to 48.0 pulses, 0 gaps, 0 overlaps (36 note events, 15.0 pulses rest)
PASS Version A/bass_clarinet stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps
PASS Version A/organ stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps
PASS Version B (The Count Held Upright): 48 pulse chords defined
PASS Version B: knuckles matches bass_clarinet onsets exactly (18 knocks)
PASS Version B/bass_clarinet: sums to 48.0 pulses, 0 gaps, 0 overlaps (18 note events, 13.0 pulses rest)
PASS Version B/marimba: sums to 48.0 pulses, 0 gaps, 0 overlaps (31 note events, 17.0 pulses rest)
PASS Version B/bass_clarinet stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps
PASS Version B/marimba stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps
PASS Version C (The Turning Bollard): 48 pulse chords defined
PASS Version C: knuckles matches bass_clarinet onsets exactly (26 knocks)
PASS Version C/bass_clarinet: sums to 48.0 pulses, 0 gaps, 0 overlaps (26 note events, 6.0 pulses rest)
PASS Version C/clarinet: sums to 48.0 pulses, 0 gaps, 0 overlaps (3 note events, 42.0 pulses rest)
PASS Version C/bass_clarinet stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps
PASS Version C/clarinet stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps

=== 2. NOTES AGAINST CHORDS ===
PASS Version A: 68/68 notes belong to the named chord on every sounding pulse
PASS Version B: 52/52 notes belong to the named chord on every sounding pulse
PASS Version C: 31/31 notes belong to the named chord on every sounding pulse

=== 3. NOOR'S BASS CLARINET AGAINST PIET'S VIOLA (TUNE_SEVEN[3]) ===
PASS Version A (loop): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M3:6, M6:8, P1/P8:18, P4:14, P5:16, m3:12, m6:6 | Piet entries in Noor's rests: 3/12
PASS Version A (stage_ending): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M3:6, M6:8, P1/P8:18, P4:12, P5:16, m3:14, m6:6 | Piet entries in Noor's rests: 3/12
PASS Version B (loop): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M3:2, M6:6, P1/P8:8, P4:8, P5:30, m3:2, m6:14 | Piet entries in Noor's rests: 5/12
PASS Version B (stage_ending): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M3:2, M6:6, P1/P8:8, P4:6, P5:30, m3:2, m6:16 | Piet entries in Noor's rests: 5/12
PASS Version C (loop): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M3:4, M6:14, P1/P8:24, P4:17, P5:5, m3:11, m6:9 | Piet entries in Noor's rests: 1/12
PASS Version C (stage_ending): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): M3:4, M6:14, P1/P8:21, P4:17, P5:5, m3:11, m6:12 | Piet entries in Noor's rests: 1/12
NOTE Version C harmony vs Piet's existing viola: 4 non-chord tones: [(4, 'D5', 'Am9'), (5, 'D5', 'Am9'), (6, 'D5', 'Am9'), (7, 'D5', 'Am9')]

=== 4. ANSWER.MD TABLE CROSS-CHECK ===
PASS answer.md table A/bass_clarinet: 32 rows, sum=48.0, 0 gaps, exact match to versions.json (24 notes)
PASS answer.md table A/organ: 16 rows, sum=48.0, 0 gaps, exact match to versions.json (36 notes)
PASS answer.md table B/bass_clarinet: 29 rows, sum=48.0, 0 gaps, exact match to versions.json (18 notes)
PASS answer.md table B/marimba: 43 rows, sum=48.0, 0 gaps, exact match to versions.json (31 notes)
PASS answer.md table C/bass_clarinet: 30 rows, sum=48.0, 0 gaps, exact match to versions.json (26 notes)
PASS answer.md table C/clarinet: 6 rows, sum=48.0, 0 gaps, exact match to versions.json (3 notes)

=== 5. CLIPPING & LOUDNESS AGAINST LAYING-OUT-CERTAIN ===
REF  ref_b_certain.f32        | dur=112.0s | LUFS=-19.30 | peak=0.433 | clipped=0
REF  ref_laying-out-certain.mp3 | dur=112.0s | LUFS=-19.50 | peak=0.420 | clipped=0
PASS mooring-A.mp3          | dur= 89.0s | LUFS=-19.80 (vs f32 -0.50 dB, vs mp3 -0.30 dB) | peak=0.359 (-8.89 dBFS) | clipped=0
PASS mooring-B.mp3          | dur= 89.0s | LUFS=-19.90 (vs f32 -0.60 dB, vs mp3 -0.40 dB) | peak=0.340 (-9.38 dBFS) | clipped=0
PASS mooring-C.mp3          | dur= 89.0s | LUFS=-19.90 (vs f32 -0.60 dB, vs mp3 -0.40 dB) | peak=0.366 (-8.74 dBFS) | clipped=0
PASS piece-so-far-A.mp3     | dur= 60.0s | LUFS=-19.90 (vs f32 -0.60 dB, vs mp3 -0.40 dB) | peak=0.414 (-7.67 dBFS) | clipped=0
PASS piece-so-far-B.mp3     | dur= 60.0s | LUFS=-19.80 (vs f32 -0.50 dB, vs mp3 -0.30 dB) | peak=0.417 (-7.60 dBFS) | clipped=0
PASS piece-so-far-C.mp3     | dur= 60.0s | LUFS=-19.90 (vs f32 -0.60 dB, vs mp3 -0.40 dB) | peak=0.408 (-7.79 dBFS) | clipped=0
PASS horn.mp3               | dur=  5.0s | LUFS=-18.40 | peak=0.437 (-7.18 dBFS) | clipped=0 (non-musical sound)
PASS hum.mp3                | dur=  4.0s | LUFS=-26.70 | peak=0.095 (-20.48 dBFS) | clipped=0 (non-musical sound)

=== SUMMARY ===
ALL CHECKS PASSED
```

---

## What I Did Not Do or Could Not Check

- **Did not modify anything under `repo/`** (read-only in round one): none of the proposed `score.js`, `make-band.py`, or `chapter3.js` changes were built into the game yet, so the proposed Mooring cues have not been rendered through the live browser WebAudio scheduler (`render-ws.cjs`) or tested inside interactive gameplay bouts (`mooring-lean`, `mooring-post`, `mooring-noor-remade`) for live visual-frame synchronization.
- **Did not render separate standalone audio files for `mooring-noor-remade` (23.2 s) or `learn-mooring-noor` under varying `setMemory` curves** beyond the requested layout's 12-pulse learning-speed excerpt (`rate = 0.75`); their exact behaviour is specified in full in Section 2 and Section 5.
- **Did not render a simultaneous duet preview of Noor + Piet (`mooring-together`)**: counterpoint against Piet's viola (`TUNE_SEVEN[3]`) was verified mathematically at every 0.5-pulse step by `out/check.py` (0 seconds, 0 sevenths, 0 tritones across all three versions), not auditioned with both lines sounding simultaneously.
- **Originality check:** Every melody, rhythm, and accompaniment pattern was written fresh for this dance and checked by ear against my own knowledge, without querying any external melody index (offline environment).
