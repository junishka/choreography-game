# Chapter 5 — Ebb (Sunniva Krall's Dance), Round One

All audio sketches, audition files, breath files, programs, and machine-readable note tables live in `/private/tmp/claude-501/s/678653877074/scratchpad/run6/out5/`. Nothing under `repo/` or `now5/` was changed.

---

## A. What Is Heard Now (`now5/`)

Measured and auditioned in full against the 45-pulse dance (five nines of 5 out + 4 in, `18.0 s` at `150` pulses/min, `0.4 s`/pulse) and against `now5/ref-noor-certain.mp3` (`-21.00 LUFS`), `now5/ref-mooring-together.mp3` (`-21.00 LUFS`, ending on pulse 36 with `band-cello D3` + `band-horn D4` over `G6/9`), and `now5/ref-from-the-top-to-the-end-of-his-half.mp3` (`88.0 s`, Piet's last pulse ending at `81.2956 s`).

| Current File (`now5/`) | Length | Integrated LUFS | Peak | Notes | What Is Heard and Where It Fails |
|---|---:|---:|---:|---:|---|
| `ebb-hum.mp3` | `30.0 s` | `-33.10` | `0.068` | `14` | **Wrong way round — it hums the right way round.** Sounds like a thin, shaky high whistle (`B4–A5`) floating over steady flat noise hiss. It holds for 5 pulses and rests for 4 across 36 pulses and finishes cleanly instead of humming 4 pulses, breathing 5, and stopping abruptly mid-phrase when Berit arrives. Too high and remote to sound like a woman quietly humming in a corridor. |
| `learn-ebb-slow.mp3` | `30.0 s` | `-25.80` | `0.219` | `115` | **Wrong length, wrong band balance, wrong voice.** Only 36 pulses (four nines), so `fits5` in `chapter5-phrase.js` already rejects it. The accompaniment is Laying Out's dense organ/bass-clarinet/clarinet arpeggio recycled underneath a high, bright `A5–G5` sustained tone that sounds like a distant reed-organ stop rather than one near person. The synthetic `inbreath` noise swells sound like sudden mechanical whooshes. Sits `4.8 dB` under `ref-noor-certain`. |
| `stage-ebb-certain.mp3` | `26.0 s` | `-24.90` | `0.213` | `230` | **Has a `7.2 s` (18-pulse) empty introduction.** Two full nines of Laying Out arpeggio run before the voice enters, breaking the no-introduction rule and leaving the dancer with no first breath on pulse 1. Still only 36 pulses (no fifth nine), ends cut off mid-arpeggio at 26 s rather than open on a breath in, and sits `3.9 dB` too quiet. |
| `stage-ebb-remade.mp3` | `30.0 s` | `-24.40` | `0.240` | `274` | **Not a variation of its own, and wrong duration.** Repeats the same `7.2 s` empty introduction and the exact same 36-pulse tune thickened with parallel `underOf` chord padding. There are not two voices one pulse apart, nines 2 and 5 are not slowed to two thirds speed (`21.6 s`), and it sits `3.4 dB` too quiet. |

Plain summary: none of the four current cues fit the 45-pulse dance, none put a single near human voice in front, none let the 9-pulse (`5 + 4`) metre stand out as new against the twos, threes, and fours of chapters one through four, and all four are too quiet relative to Mooring.

---

## B. The Voice Alone — and the New Pit Instruments

Every solo audition was rendered into `out5/` at `-21.0 LUFS` in the band's room (`rt60 = 1.85 s`) and listened to in full before writing a note of U, V, or W.

### 1. Existing Band Voice vs. Remade Voice

- **`instrument-voice.mp3`** (`K.synth_voice_note` from `make-band.py` / `render_laying_out_v2.py`: `G3, A3, C4, E4, A4, A5`, then two nines `A3 (3) -> G3 (2)` | `C4 (5)`):
  - **Honest verdict: it does not hold in front.** Alone across 3- and 5-pulse tones, it sounds like a sterile, hollow reed-organ or distant multi-voice vowel pad saying an open "ah/ooh" with strong `800–1200 Hz` harmonic brightness. On `G3–C4` it reads like a harmonium stop; at `E4–A5` it turns piercing and reedy. There is no lip closure, no chest murmur, no breath giving way at the end of a five-pulse exhale, and no sense of one person near you. It had to be remade.

- **`instrument-voice-remade.mp3`** (`synth_voice_remade_note` in `out5/instruments5.py`: `E3, G3, A3, C4, D4, E4`, then two nines `A3 (3) -> G3 (2)` with quiet inhale | `C4 (5)`):
  - **How it is built:** Strictly one vocal tract (zero chorus, zero added periodic vibrato). A single soft harmonic pulse source with natural vocal-fold cycle micro-jitter (`12–55 Hz`), slow non-periodic pitch wander (`±4.8` cents, low-passed at `1.15 Hz`), a gentle `115 ms` onset pitch settle (or `88 ms` step glide on connected notes), and a slight `-7.5`-cent air-pressure sag across the last third of a five-pulse exhale. The crucial physical difference from an open-vowel synth is a **deep closed-mouth oral anti-formant notch** (`-17.5 dB` at `835 Hz` for Sunniva, `940 Hz` for Berit) paired with a warm chest/nasal murmur peak (`248–278 Hz`), pitch-tapered upper nasal damping above `C4`, a `1980 Hz` closed-lip lowpass, dynamic spectral darkening as lung pressure drops, and a quiet pre-phonation nose-air onset. Two subtly distinct tract profiles (`role="sunniva"`, slightly deeper/huskier; `role="berit"`, a hair clearer) separate the two women in `remade`.
  - **Honest verdict on how close it came to a real person:** It **does escape** the machine saying "ooh" and the synthetic organ pad. Across **`E3–C4`** (`E3, G3, A3, C4`), and especially in the quiet corridor hum and low held phrases, it sits remarkably close to one tired woman quietly humming through closed lips (`"mm"`) in a real room — you hear the chest warmth, the closed-mouth murmur, and the air thinning out at the end of five pulses. **Where it still falls short:** on sustained notes above `C4` (`D4–E4` held longer than ~1.5 s), an attentive ear listening in isolation can still hear a slightly smooth, even harmonic texture where a living throat would have irregular tiny soft-tissue shifts, faint lip pressure changes, and subtle breath-to-throat imperfections. Nothing in pure synthesis replaces a single real recording of one woman humming 8–10 pitches dry into a close microphone (which would take ten minutes to record and drop cleanly into the same engine slots); until then, keeping the voice primarily inside **`E3–C4`** (as in Versions V and W, and the lower half of U) is where the remade hum is most convincing.

### 2. Three New Pit-Band Colours (Auditioned Alone First)

Every new instrument is one a small harbour theatre pit of seven could plausibly field with existing chairs doubling (played by a person, with no synthetic or studio sound):

- **`instrument-harp.mp3`** (`synth_harp_note`, `C3–E5` + 3-pulse pattern): Small wooden lever harp. Blends a damped fractional-delay string waveguide (soft flesh-of-finger excitation, zero pick click) with a warm wooden soundboard modal bloom (`1st–4th` harmonics, `11 ms` finger-pad onset, slight pluck-tension pitch settle, spruce box resonances at `155 / 295 / 540 Hz`, lowpass `2450 Hz`). *Honest verdict:* After a second refinement pass removing an initial metallic guitar edge, it reads warmly and unmistakably as a wooden gut-string lever harp with soft overlapping ring.
- **`instrument-alto-flute.mp3`** (`synth_alto_flute_note`, `G3–D5` + breath-in phrases): Wooden low pit alto flute (a standard double for the pit reed player who plays clarinet in Herring and bass clarinet in Laying Out). Hollow fundamental-weighted cylinder, crisp `44 ms` air-jet chiff onset, continuous soft breath halo riding with the air column, slow micro-pitch drift, warm body at `380 Hz`. *Honest verdict:* Very convincing in its low register (`G3–F4`), where the hollow wood and air turbulence blend physically with human breath; slightly thinner above `A4` (only lightly touched in `V.remade`).
- **`instrument-bowed-cello.mp3`** (`synth_bowed_cello_note`, `D2–A3` + 4-pulse walking pattern and fading `A2`): Single bowed pit cello (the Chapter 4 cellist picking up the bow instead of thumb-plucking). Single bowed string with subtle bow-hair rosin bite, authentic wood-cavity resonances (`66 / 126 / 188 / 680 / 1120 Hz`), gentle detaché release so 1-pulse patterns move cleanly without choppy gaps. *Honest verdict:* Warm, mahogany, and unmistakably bowed across `D2–A3` after smoothing low-string rosin buzz on `D2–F2`; slightly drier than a recorded bow change on fast consecutive detaché strokes, which sits naturally inside the room reverb.

---

## C. Three Versions of Ebb: U, V, and W

All three versions share the clock (`150` pulses/min, `0.4 s`/pulse, `0.5333 s`/pulse at `0.75` learning speed), the 45-pulse frame (five nines of `5` out + `4` in, no introduction), the four chords of the piece (`Am9, Fmaj7, D6/9, G6/9`), zero gestures acting out the run, jump, or fall, zero accidental seconds/sevenths/tritones anywhere, and the remade solo voice in front. They differ sharply in **metre arithmetic**, **companion colours**, **voice register and breath rhythm**, **what fills the four pulses of breath in**, and **what happens in the fifth nine**:

| Axis | Version U (*Three Against Nine*) | Version V (*Five Against Nine*) | Version W (*Four Against Nine*) |
|---|---|---|---|
| **Pattern arithmetic** | `3` against `9` (`15` harp cells = `45` pulses; `45/45` pulses active) | `5` against `9` (`LCM(5,9) = 45`; beat 1 walks `+1` pulse per nine across all `45` pulses; `45/45` active) | `4` against `9` (`LCM(4,9) = 36`; completes `9` full cycles at pulse `36`, emptying on `37`; `39/45` active, `36/36` in nines 1–4) |
| **Companions (<= 2)** | Pit lever harp (new) + plucked cello (bridge from Chapter 4 T) | Soft low rosewood marimba (bridge from Laying Out to Reeds) + wooden pit alto flute (new) | Single bowed pit cello (new colour from Chapter 4 cellist) + quiet low clarinet (from Herring) |
| **Voice range & shape** | Mid-low **`A3–E4`**, `3 + 2` cell (`E4-C4 \| C4-A3 \| D4-A3 \| B3-D4`) | Warm low contralto **`G3–C4`**, unbroken `5`-pulse tones (`C4 \| A3 \| A3 \| G3`) | Deepest chest **`E3–B3`**, `2 + 3` cell (`A3-E3 \| F#3-A3 \| A3-F3 \| G3-B3`) |
| **4-pulse breath in (`6–9`, ...)** | Rising `1+1+1+1` plucked cello ending on each chord's upper colour (`G, E, B, E`) | Breathy rising `1+1+2` wooden alto flute (`A-C-E \| A-C-F \| A-D-F# \| G-B-D`) | Quiet `2+2` low clarinet sighs (`C-E \| A-D \| A-C \| B-D`) |
| **Fifth nine (`37–45`)** | **Keeps going, thinned:** voice finishes after 4 chords; harp runs bare `A–E` fifths (`37–41`), then lifts onto open `G6/9` (`42–45`) with plucked cello | **Keeps going to finish its cycle:** 5-pulse marimba must keep turning across `37–45` (`Am9` bare `A–E`) to reach pulse `45`, alto flute rising open to `E4` (`42–45`) | **Completed-cycle emptiness:** `4×9 = 36` just closed, so bowed cello rests on one fading bare `A2` (`37–41`), leaving low clarinet (`G3 -> D4`) + breath open (`42–45`) |
| **Chord plan (5 nines)** | `Am9 \| Fmaj7 \| D6/9 \| G6/9 \| Am9 (37–41) -> G6/9 (42–45)` | `Am9 \| Fmaj7 \| D6/9 \| G6/9 \| Am9` (open on 5th `E4`) | `Am9 \| D6/9 \| Fmaj7 \| G6/9 \| Am9 (37–41) -> G6/9 (42–45)` |

### What Becomes of the Whole Tune's 625 Pulses (Applies to All Three Versions)

In the old whole tune (`score/README.md`), Ebb holds `36` pulses (four nines of `Am9 | Fmaj7 | D6/9 | G6/9`), matching the four sung nines here. Adding Sunniva's fifth nine (`9` pulses, `37–45`) expands Ebb from `36` to `45` pulses (`+9` pulses, bringing the whole tune from `625` to **`634`** pulses — or `634` minus any later trimming in Reeds/Holding). Because the fifth nine stays strictly inside `Am9` (and open `G6/9` on `42–45` in U and W) and contains only tones consonant with the solo's sustained `A` (or open `G6/9` passing into Reeds's `Am9`, where the solo's `A` already stands cleanly over `G6/9` across the entire piece as its 9th — wait: check `A` against `G6/9`: in `G6/9 = {G, A, B, D, E}`, `A` is a chord tone of `G6/9`, and in `Am9 = {A, B, C, E, G}`, `A` is the root!), the solo's single note `A` holds unbroken across all 45 pulses of Ebb just as it did across the original 36.

---

### Version U — *Three Against Nine* (`voice` + `harp` + `pizz_cello`)

- **How the pattern is built:** The lever harp runs a continuous 3-pulse cell (`[root, 5th, 3rd]`, `15` cycles = `45` pulses, new note on `45/45` pulses). Because `3` divides `9` evenly (`3+3+3 = 9`), pulse 1 of the voice aligns with harp beat 1, pulse 4 (the voice's second step) hits harp beat 1 again, and **pulse 6 (where the breath turns IN) falls on harp beat 3**, creating a soft lift right as the plucked cello enters for four rising pulses (`1+1+1+1`), each ending on the chord's upper extension (`G3, E3, B2, E3`) with zero clash against the harp.
- **Follows Piet's half (`81.2956 s`):** Piet's Version T ends on pulse 36 with `band-cello D3` + `band-horn D4` over `G6/9`. Pulse 1 of U resolves `G6/9 -> Am9` directly as the voice steps up a whole tone (`D4 -> E4`), the harp starts on `A3`, and Chapter 4's exact plucked cello re-enters on pulse 6 (`A2-C3-E3-G3`).
- **Hands on to Reeds (Chapter 6):** Pulse 45 rings open on `B3` (harp) + `E3` (plucked cello) over `G6/9` on a breath IN, lifting cleanly into Reeds's `Am9` marimba downbeat.
- **Loop (`45 -> 1`) and single-nine loop (`9 -> 1`):** In `loop`, pulse 45 (`B3` harp + `E3` cello over `G6/9`, damped cleanly on the pulse boundary) wraps directly into pulse 1 (`A3` harp + `E4` voice over `Am9`). Looping Nine 1 alone (`1–9`), pulse 9 (`C4` harp + `G3` cello) lifts directly back into pulse 1 (`A3` harp + `E4` voice).
- **Stage ending (`certain`):** Open on pulse 45 — harp `B3` and plucked cello `E3` ring gently undamped into the room with the final breath IN, leaving the stage open rather than closed on `A`.
- **Memory loss (`setMemory` order):** Drops first: (1) harp beat-3 notes (`keep: 0.34`), (2) plucked cello inner notes `p+1, p+2` (`keep: 0.50`) and harp beat-2 notes (`keep: 0.56`), (3) plucked cello arrival notes (`keep: 0.64–0.72`) and harp beat-1 anchors (`keep: 0.88`). **Never drops:** the voice's `3+2` tones on pulses `1, 4, 10, 13, 19, 22, 28, 31` (`keep >= 1.05`).
- **Corridor hum (`hum` — wrong way round):** Voice alone, quiet (`vel 0.66–0.74`). Nine 1 (`1–4` tone, `5–9` breath): `E4 (2) -> C4 (2)`, silence + breath `5–9`. Nine 2 (`10–12` tone, stopped abruptly mid-phrase after pulse 12): `C4 (2) -> A3 (1)`, silence `13–18`.
- **Lying down (`held`):** Voice alone, very low (`low_held=True`), single nine looping: `A3 (3) -> E3 (2)` (`1–5` out), silence + slow breath `6–9` in.
- **Remade form (`remade`, `21.6 s`):** Nines 2 (`10–18`) and 5 (`37–45`) at `2/3` speed (`0.6 s`/pulse). Brand-new ascending two-voice staggered tune (not U's descending `certain` tune): Sunniva (`voice1`, `1, 10, 19, 28`, `2+3`) climbs `A3-C4 | A3-C4 | F#3-A3 | G3-B3`; Berit (`voice2`, one pulse behind on `2, 11, 20, 29`, `2+2`, finishing together by `6, 15, 24, 33`) echoes `C4-E4 | F3-A3 | A3-D4 | B3-D4`. Harp shifts to a brighter 3-pulse inversion (`[3rd, root, 5th]` in Am9/Fmaj7; `[5th, root, 3rd]` in D6/9/G6/9); plucked cello retains its rising breath-in line.

#### Version U — `certain` (45 Pulses; `loop` identical notes with damped pulse 45)

<!-- TABLE:U:certain -->
| Pulse | Nine | Breath | Chord | voice | harp | pizz_cello |
|---:|---:|---|---|---|---|---|
| 1 | 1 | out 1 | Am9 | E4 (3) | A3 (1) | rest |
| 2 | 1 | out 2 | Am9 | — | E4 (1) | rest |
| 3 | 1 | out 3 | Am9 | — | C4 (1) | rest |
| 4 | 1 | out 4 | Am9 | C4 (2) | A3 (1) | rest |
| 5 | 1 | out 5 | Am9 | — | E4 (1) | rest |
| 6 | 1 | in 1 | Am9 | rest | C4 (1) | A2 (1) |
| 7 | 1 | in 2 | Am9 | rest | A3 (1) | C3 (1) |
| 8 | 1 | in 3 | Am9 | rest | E4 (1) | E3 (1) |
| 9 | 1 | in 4 | Am9 | rest | C4 (1) | G3 (1) |
| 10 | 2 | out 1 | Fmaj7 | C4 (3) | F3 (1) | rest |
| 11 | 2 | out 2 | Fmaj7 | — | C4 (1) | rest |
| 12 | 2 | out 3 | Fmaj7 | — | A3 (1) | rest |
| 13 | 2 | out 4 | Fmaj7 | A3 (2) | F3 (1) | rest |
| 14 | 2 | out 5 | Fmaj7 | — | C4 (1) | rest |
| 15 | 2 | in 1 | Fmaj7 | rest | A3 (1) | F2 (1) |
| 16 | 2 | in 2 | Fmaj7 | rest | F3 (1) | A2 (1) |
| 17 | 2 | in 3 | Fmaj7 | rest | C4 (1) | C3 (1) |
| 18 | 2 | in 4 | Fmaj7 | rest | A3 (1) | E3 (1) |
| 19 | 3 | out 1 | D6/9 | D4 (3) | D3 (1) | rest |
| 20 | 3 | out 2 | D6/9 | — | A3 (1) | rest |
| 21 | 3 | out 3 | D6/9 | — | F#3 (1) | rest |
| 22 | 3 | out 4 | D6/9 | A3 (2) | D3 (1) | rest |
| 23 | 3 | out 5 | D6/9 | — | A3 (1) | rest |
| 24 | 3 | in 1 | D6/9 | rest | F#3 (1) | D2 (1) |
| 25 | 3 | in 2 | D6/9 | rest | D3 (1) | F#2 (1) |
| 26 | 3 | in 3 | D6/9 | rest | A3 (1) | A2 (1) |
| 27 | 3 | in 4 | D6/9 | rest | F#3 (1) | B2 (1) |
| 28 | 4 | out 1 | G6/9 | B3 (3) | G3 (1) | rest |
| 29 | 4 | out 2 | G6/9 | — | D4 (1) | rest |
| 30 | 4 | out 3 | G6/9 | — | B3 (1) | rest |
| 31 | 4 | out 4 | G6/9 | D4 (2) | G3 (1) | rest |
| 32 | 4 | out 5 | G6/9 | — | D4 (1) | rest |
| 33 | 4 | in 1 | G6/9 | rest | B3 (1) | G2 (1) |
| 34 | 4 | in 2 | G6/9 | rest | G3 (1) | B2 (1) |
| 35 | 4 | in 3 | G6/9 | rest | D4 (1) | D3 (1) |
| 36 | 4 | in 4 | G6/9 | rest | B3 (1) | E3 (1) |
| 37 | 5 | out 1 | Am9 | rest | A3 (1) | rest |
| 38 | 5 | out 2 | Am9 | rest | E4 (1) | rest |
| 39 | 5 | out 3 | Am9 | rest | A4 (1) | rest |
| 40 | 5 | out 4 | Am9 | rest | A3 (1) | rest |
| 41 | 5 | out 5 | Am9 | rest | E4 (1) | rest |
| 42 | 5 | in 1 | G6/9 | rest | B3 (1) | G2 (1) |
| 43 | 5 | in 2 | G6/9 | rest | G3 (1) | B2 (1) |
| 44 | 5 | in 3 | G6/9 | rest | D4 (1) | D3 (1) |
| 45 | 5 | in 4 | G6/9 | rest | B3 (1) | E3 (1) |
<!-- /TABLE -->

#### Version U — `remade` (45 Pulses; Nines 2 & 5 at `2/3` speed = `21.6 s`)

<!-- TABLE:U:remade -->
| Pulse | Nine | Breath | Chord | voice1 | voice2 | harp | pizz_cello |
|---:|---:|---|---|---|---|---|---|
| 1 | 1 | out 1 | Am9 | A3 (2) | rest | C4 (1) | rest |
| 2 | 1 | out 2 | Am9 | — | C4 (2) | A3 (1) | rest |
| 3 | 1 | out 3 | Am9 | C4 (3) | — | E4 (1) | rest |
| 4 | 1 | out 4 | Am9 | — | E4 (2) | C4 (1) | rest |
| 5 | 1 | out 5 | Am9 | — | — | A3 (1) | rest |
| 6 | 1 | in 1 | Am9 | rest | rest | E4 (1) | A2 (1) |
| 7 | 1 | in 2 | Am9 | rest | rest | C4 (1) | C3 (1) |
| 8 | 1 | in 3 | Am9 | rest | rest | A3 (1) | E3 (1) |
| 9 | 1 | in 4 | Am9 | rest | rest | E4 (1) | G3 (1) |
| 10 | 2 | out 1 | Fmaj7 | A3 (2) | rest | A3 (1) | rest |
| 11 | 2 | out 2 | Fmaj7 | — | F3 (2) | F3 (1) | rest |
| 12 | 2 | out 3 | Fmaj7 | C4 (3) | — | C4 (1) | rest |
| 13 | 2 | out 4 | Fmaj7 | — | A3 (2) | A3 (1) | rest |
| 14 | 2 | out 5 | Fmaj7 | — | — | F3 (1) | rest |
| 15 | 2 | in 1 | Fmaj7 | rest | rest | C4 (1) | F2 (1) |
| 16 | 2 | in 2 | Fmaj7 | rest | rest | A3 (1) | A2 (1) |
| 17 | 2 | in 3 | Fmaj7 | rest | rest | F3 (1) | C3 (1) |
| 18 | 2 | in 4 | Fmaj7 | rest | rest | C4 (1) | E3 (1) |
| 19 | 3 | out 1 | D6/9 | F#3 (2) | rest | A3 (1) | rest |
| 20 | 3 | out 2 | D6/9 | — | A3 (2) | D3 (1) | rest |
| 21 | 3 | out 3 | D6/9 | A3 (3) | — | F#3 (1) | rest |
| 22 | 3 | out 4 | D6/9 | — | D4 (2) | A3 (1) | rest |
| 23 | 3 | out 5 | D6/9 | — | — | D3 (1) | rest |
| 24 | 3 | in 1 | D6/9 | rest | rest | F#3 (1) | D2 (1) |
| 25 | 3 | in 2 | D6/9 | rest | rest | A3 (1) | F#2 (1) |
| 26 | 3 | in 3 | D6/9 | rest | rest | D3 (1) | A2 (1) |
| 27 | 3 | in 4 | D6/9 | rest | rest | F#3 (1) | B2 (1) |
| 28 | 4 | out 1 | G6/9 | G3 (2) | rest | D4 (1) | rest |
| 29 | 4 | out 2 | G6/9 | — | B3 (2) | G3 (1) | rest |
| 30 | 4 | out 3 | G6/9 | B3 (3) | — | B3 (1) | rest |
| 31 | 4 | out 4 | G6/9 | — | D4 (2) | D4 (1) | rest |
| 32 | 4 | out 5 | G6/9 | — | — | G3 (1) | rest |
| 33 | 4 | in 1 | G6/9 | rest | rest | B3 (1) | G2 (1) |
| 34 | 4 | in 2 | G6/9 | rest | rest | D4 (1) | B2 (1) |
| 35 | 4 | in 3 | G6/9 | rest | rest | G3 (1) | D3 (1) |
| 36 | 4 | in 4 | G6/9 | rest | rest | B3 (1) | E3 (1) |
| 37 | 5 | out 1 | Am9 | rest | rest | A3 (1) | rest |
| 38 | 5 | out 2 | Am9 | rest | rest | E4 (1) | rest |
| 39 | 5 | out 3 | Am9 | rest | rest | A4 (1) | rest |
| 40 | 5 | out 4 | Am9 | rest | rest | A3 (1) | rest |
| 41 | 5 | out 5 | Am9 | rest | rest | E4 (1) | rest |
| 42 | 5 | in 1 | G6/9 | rest | rest | B3 (1) | G2 (1) |
| 43 | 5 | in 2 | G6/9 | rest | rest | G3 (1) | B2 (1) |
| 44 | 5 | in 3 | G6/9 | rest | rest | D4 (1) | D3 (1) |
| 45 | 5 | in 4 | G6/9 | rest | rest | B3 (1) | E3 (1) |
<!-- /TABLE -->

---

### Version V — *Five Against Nine* (`voice` + `marimba` + `alto_flute`)

- **How the pattern is built:** The soft low rosewood marimba runs a strict **5-pulse repeating contour** (`[low, high, mid, low, mid]`, zero consecutive repeated notes anywhere across all 45 pulses) against the **9-pulse breath** (`LCM(5, 9) = 45`, `45/45` pulses active). Watch the arithmetic: beat 1 of the marimba's 5-pulse cycle falls on pulses `1, 6 | 11, 16 | 21, 26 | 31, 36 | 41` — walking forward by **exactly one pulse inside every nine** (`1 -> 2 -> 3 -> 4 -> 5` of the exhale, and `1 -> 2 -> 3 -> 4` of the inhale) and snapping back into exact unison ONLY on pulse 1 of the next round. Above that steady wooden rotation, the voice holds **unbroken 5-pulse low contralto tones** (`C4 | A3 | A3 | G3`, sitting on the piece's still centre `A3` across the shift from `Fmaj7` to `D6/9`), and the wooden pit alto flute fills every 4-pulse breath in with a rising `1+1+2` wind figure (`A-C-E | A-C-F | A-D-F# | G-B-D | A-C-E`).
- **The fifth nine (`37–45`):** The voice finishes after four chords, while the 5-pulse marimba **keeps going through all nine pulses** on bare `A2–E3–A3` open fifths because its 45-pulse rotation has nine pulses left to finish. On `42–45`, the alto flute rises `A3 -> C4 -> E4 (2)`, ending suspended open on the fifth `E4` as the breath comes in.
- **Follows Piet's half (`81.2956 s`):** Out of Piet's final `D3` plucked cello + `D4` horn over `G6/9`, pulse 1 steps quietly down (`D4 -> C4` in the voice, `D3 -> A2` in the low marimba), recalling Laying Out's rosewood from chapter one while introducing both the lone voice and the 5-against-9 metre.
- **Hands on to Reeds (Chapter 6):** Directly hands the marimba — already stripped down to bare `A–E` wood on pulses `37–45` — straight into Reeds's solo marimba opening (`35` pulses, `Am9`), while the alto flute's breathy `E4` prefigures Reeds's five entering winds (`1, 5, 9, 16, 27`).
- **Loop (`45 -> 1`) and single-nine loop (`9 -> 1`):** At pulse 45 (`E3` marimba + `E4` alto flute), beat 5 of marimba cycle 9 drops cleanly by a fifth into beat 1 of cycle 1 (`A2` marimba + `C4` voice). Looping Nine 1 alone (`1–9`), pulse 9 (`A2` marimba + `E4` alto flute) turns cleanly back into `C4` voice + `A2` marimba (hearing the `5+4` cut against the 5-pulse cell).
- **Stage ending (`certain`):** Open on pulse 45 — marimba completes its 9th cycle on `E3` (fifth, not root) beneath alto flute holding open `E4` over the last breath IN.
- **Memory loss (`setMemory` order):** Drops first: (1) marimba inner pulses `pos 2, 5` (`keep: 0.36`), (2) alto flute pickup notes `in 1, in 2` (`keep: 0.48`), (3) marimba `pos 3, 4` (`keep: 0.68`) and alto flute top breath-in hold (`keep: 0.76`), (4) marimba cycle-start anchors `1, 6, 11, 16, 21, 26, 31, 36, 41` (`keep: 0.92`). **Never drops:** the four unbroken 5-pulse voice tones `C4 | A3 | A3 | G3` (`keep: 1.15`).
- **Corridor hum (`hum` — wrong way round):** Voice alone, quiet (`vel 0.70–0.74`). Nine 1: `C4 (4)` (`1–4`), silence + breath (`5–9`). Nine 2: `A3 (3)` (`10–12`), cutting off one pulse before finishing (`13–18` silent).
- **Lying down (`held`):** Voice alone, very low (`low_held=True`), single nine looping: unbroken `G3 (5)` (`1–5` out), silence + slow breath (`6–9` in).
- **Remade form (`remade`, `21.6 s`):** Nines 2 (`10–18`) and 5 (`37–45`) at `2/3` speed. Completely new two-voice moving counterpoint (unlike `certain`'s flat single notes): Sunniva (`voice1`, `1, 10, 19, 28`, `2+3`) moves `E4-C4 | C4-A3 | D4-F#3 | B3-D4` while Berit (`voice2`, one pulse behind on `2, 11, 20, 29`, sustained `4` pulses, finishing together by `6, 15, 24, 33`) anchors beneath on `A3 | F3 | A3 | G3`. Marimba shifts its 5-pulse contour to `[low, mid, high, low, high]`; alto flute lifts an inversion higher (`C-E-A | C-F-A | D-F#-A | B-D-G | C-A-E`, still ending open on `E4`).

#### Version V — `certain` (45 Pulses; `loop` identical notes)

<!-- TABLE:V:certain -->
| Pulse | Nine | Breath | Chord | voice | marimba | alto_flute |
|---:|---:|---|---|---|---|---|
| 1 | 1 | out 1 | Am9 | C4 (5) | A2 (1) | rest |
| 2 | 1 | out 2 | Am9 | — | E3 (1) | rest |
| 3 | 1 | out 3 | Am9 | — | C3 (1) | rest |
| 4 | 1 | out 4 | Am9 | — | A2 (1) | rest |
| 5 | 1 | out 5 | Am9 | — | C3 (1) | rest |
| 6 | 1 | in 1 | Am9 | rest | A2 (1) | A3 (1) |
| 7 | 1 | in 2 | Am9 | rest | E3 (1) | C4 (1) |
| 8 | 1 | in 3 | Am9 | rest | C3 (1) | E4 (2) |
| 9 | 1 | in 4 | Am9 | rest | A2 (1) | — |
| 10 | 2 | out 1 | Fmaj7 | A3 (5) | F3 (1) | rest |
| 11 | 2 | out 2 | Fmaj7 | — | C3 (1) | rest |
| 12 | 2 | out 3 | Fmaj7 | — | A3 (1) | rest |
| 13 | 2 | out 4 | Fmaj7 | — | F3 (1) | rest |
| 14 | 2 | out 5 | Fmaj7 | — | C3 (1) | rest |
| 15 | 2 | in 1 | Fmaj7 | rest | F3 (1) | A3 (1) |
| 16 | 2 | in 2 | Fmaj7 | rest | C3 (1) | C4 (1) |
| 17 | 2 | in 3 | Fmaj7 | rest | A3 (1) | F4 (2) |
| 18 | 2 | in 4 | Fmaj7 | rest | F3 (1) | — |
| 19 | 3 | out 1 | D6/9 | A3 (5) | D3 (1) | rest |
| 20 | 3 | out 2 | D6/9 | — | F#3 (1) | rest |
| 21 | 3 | out 3 | D6/9 | — | D3 (1) | rest |
| 22 | 3 | out 4 | D6/9 | — | A3 (1) | rest |
| 23 | 3 | out 5 | D6/9 | — | F#3 (1) | rest |
| 24 | 3 | in 1 | D6/9 | rest | D3 (1) | A3 (1) |
| 25 | 3 | in 2 | D6/9 | rest | F#3 (1) | D4 (1) |
| 26 | 3 | in 3 | D6/9 | rest | D3 (1) | F#4 (2) |
| 27 | 3 | in 4 | D6/9 | rest | A3 (1) | — |
| 28 | 4 | out 1 | G6/9 | G3 (5) | B2 (1) | rest |
| 29 | 4 | out 2 | G6/9 | — | G2 (1) | rest |
| 30 | 4 | out 3 | G6/9 | — | B2 (1) | rest |
| 31 | 4 | out 4 | G6/9 | — | G2 (1) | rest |
| 32 | 4 | out 5 | G6/9 | — | D3 (1) | rest |
| 33 | 4 | in 1 | G6/9 | rest | B2 (1) | G3 (1) |
| 34 | 4 | in 2 | G6/9 | rest | G2 (1) | B3 (1) |
| 35 | 4 | in 3 | G6/9 | rest | B2 (1) | D4 (2) |
| 36 | 4 | in 4 | G6/9 | rest | G2 (1) | — |
| 37 | 5 | out 1 | Am9 | rest | A3 (1) | rest |
| 38 | 5 | out 2 | Am9 | rest | E3 (1) | rest |
| 39 | 5 | out 3 | Am9 | rest | A2 (1) | rest |
| 40 | 5 | out 4 | Am9 | rest | E3 (1) | rest |
| 41 | 5 | out 5 | Am9 | rest | A2 (1) | rest |
| 42 | 5 | in 1 | Am9 | rest | A3 (1) | A3 (1) |
| 43 | 5 | in 2 | Am9 | rest | E3 (1) | C4 (1) |
| 44 | 5 | in 3 | Am9 | rest | A2 (1) | E4 (2) |
| 45 | 5 | in 4 | Am9 | rest | E3 (1) | — |
<!-- /TABLE -->

#### Version V — `remade` (45 Pulses; Nines 2 & 5 at `2/3` speed = `21.6 s`)

<!-- TABLE:V:remade -->
| Pulse | Nine | Breath | Chord | voice1 | voice2 | marimba | alto_flute |
|---:|---:|---|---|---|---|---|---|
| 1 | 1 | out 1 | Am9 | E4 (2) | rest | A2 (1) | rest |
| 2 | 1 | out 2 | Am9 | — | A3 (4) | C3 (1) | rest |
| 3 | 1 | out 3 | Am9 | C4 (3) | — | E3 (1) | rest |
| 4 | 1 | out 4 | Am9 | — | — | A2 (1) | rest |
| 5 | 1 | out 5 | Am9 | — | — | E3 (1) | rest |
| 6 | 1 | in 1 | Am9 | rest | rest | A2 (1) | C4 (1) |
| 7 | 1 | in 2 | Am9 | rest | rest | C3 (1) | E4 (1) |
| 8 | 1 | in 3 | Am9 | rest | rest | E3 (1) | A4 (2) |
| 9 | 1 | in 4 | Am9 | rest | rest | A2 (1) | — |
| 10 | 2 | out 1 | Fmaj7 | C4 (2) | rest | A3 (1) | rest |
| 11 | 2 | out 2 | Fmaj7 | — | F3 (4) | C3 (1) | rest |
| 12 | 2 | out 3 | Fmaj7 | A3 (3) | — | F3 (1) | rest |
| 13 | 2 | out 4 | Fmaj7 | — | — | A3 (1) | rest |
| 14 | 2 | out 5 | Fmaj7 | — | — | C3 (1) | rest |
| 15 | 2 | in 1 | Fmaj7 | rest | rest | A3 (1) | C4 (1) |
| 16 | 2 | in 2 | Fmaj7 | rest | rest | C3 (1) | F4 (1) |
| 17 | 2 | in 3 | Fmaj7 | rest | rest | F3 (1) | A4 (2) |
| 18 | 2 | in 4 | Fmaj7 | rest | rest | A3 (1) | — |
| 19 | 3 | out 1 | D6/9 | D4 (2) | rest | D3 (1) | rest |
| 20 | 3 | out 2 | D6/9 | — | A3 (4) | A3 (1) | rest |
| 21 | 3 | out 3 | D6/9 | F#3 (3) | — | D3 (1) | rest |
| 22 | 3 | out 4 | D6/9 | — | — | F#3 (1) | rest |
| 23 | 3 | out 5 | D6/9 | — | — | A3 (1) | rest |
| 24 | 3 | in 1 | D6/9 | rest | rest | D3 (1) | D4 (1) |
| 25 | 3 | in 2 | D6/9 | rest | rest | A3 (1) | F#4 (1) |
| 26 | 3 | in 3 | D6/9 | rest | rest | D3 (1) | A4 (2) |
| 27 | 3 | in 4 | D6/9 | rest | rest | F#3 (1) | — |
| 28 | 4 | out 1 | G6/9 | B3 (2) | rest | D3 (1) | rest |
| 29 | 4 | out 2 | G6/9 | — | G3 (4) | G2 (1) | rest |
| 30 | 4 | out 3 | G6/9 | D4 (3) | — | D3 (1) | rest |
| 31 | 4 | out 4 | G6/9 | — | — | G2 (1) | rest |
| 32 | 4 | out 5 | G6/9 | — | — | B2 (1) | rest |
| 33 | 4 | in 1 | G6/9 | rest | rest | D3 (1) | B3 (1) |
| 34 | 4 | in 2 | G6/9 | rest | rest | G2 (1) | D4 (1) |
| 35 | 4 | in 3 | G6/9 | rest | rest | D3 (1) | G4 (2) |
| 36 | 4 | in 4 | G6/9 | rest | rest | G2 (1) | — |
| 37 | 5 | out 1 | Am9 | rest | rest | E3 (1) | rest |
| 38 | 5 | out 2 | Am9 | rest | rest | A3 (1) | rest |
| 39 | 5 | out 3 | Am9 | rest | rest | A2 (1) | rest |
| 40 | 5 | out 4 | Am9 | rest | rest | A3 (1) | rest |
| 41 | 5 | out 5 | Am9 | rest | rest | A2 (1) | rest |
| 42 | 5 | in 1 | Am9 | rest | rest | E3 (1) | C4 (1) |
| 43 | 5 | in 2 | Am9 | rest | rest | A3 (1) | A3 (1) |
| 44 | 5 | in 3 | Am9 | rest | rest | A2 (1) | E4 (2) |
| 45 | 5 | in 4 | Am9 | rest | rest | A3 (1) | — |
<!-- /TABLE -->

---

### Version W — *Four Against Nine* (`voice` + `bowed_cello` + `clarinet`)

- **How the pattern is built:** The single bowed pit cello runs a strict **4-pulse repeating pattern** (`[low, high, mid, high]`, zero consecutive repeated notes) against the **9-pulse breath** across pulses `1–36` (`LCM(4, 9) = 36` — nine full 4-pulse cycles ending right on pulse `36`). The voice sits in the deepest, nearest chest register (**`E3–B3`**) with a `2 + 3` breath-weight cell (`A3-E3 | F#3-A3 | A3-F3 | G3-B3`), and Herring's low clarinet enters quietly in `2 + 2` warm rising sighs on every breath in (`C4-E4 | A3-D4 | A3-C4 | B3-D4 | G3-D4`). Reordering the middle two chords (`Am9 | D6/9 | Fmaj7 | G6/9`) echoes Chapter 4 T's direct `Am9 -> D6/9` move before sinking into `Fmaj7`.
- **The fifth nine (`37–45`) — completed-cycle emptiness:** Because `4 × 9 = 36` has just finished on pulse `36` (the exact pulse count of Ebb in the old 625-pulse tune), the 4-pulse cello pattern stops moving on its own arithmetic — not as a dramatic drop — and lets the bow rest on **one bare open `A2` (`37–41`, fading gently to silence)**. On `42–45`, the cello is silent and ONLY the low clarinet (`G3 (2) -> D4 (2)` over `G6/9`) and the breath carry the last four pulses open. That is why W's new-note pulse count is **`39/45`** (`86.7%`, with **`36/36`** across all four sung nines and only the four fading pulses `38–41` and the clarinet's two `2`-pulse holds `43, 45` without a fresh onset).
- **Follows Piet's half (`81.2956 s`):** Chapter 4's cellist simply lays the bow onto the same cello that just plucked `D3` on pulse 36, stepping down a fourth onto bowed `A2` (`Am9`) as the voice begins on `A3` and drops into `E3`.
- **Hands on to Reeds (Chapter 6):** The lone low clarinet floating open on `G3 -> D4` (`G6/9`) hands the woodwind breath directly toward Reeds's marimba (`Am9`) and its five entering winds.
- **Loop (`45 -> 1`) and single-nine loop (`9 -> 1`):** From pulse 45 (`clarinet D4` over `G6/9`), pulse 1 drops smoothly back to bowed cello `A2` + voice `A3` (`Am9`). Looping Nine 1 alone (`1–9`), pulse 9's softened cello `A2` (`vel 0.72`) acts as a quiet bow-turn pickup into pulse 1's grounded `A2` (`vel 0.84`) while clarinet `E4 (8–9)` settles onto voice `A3`.
- **Stage ending (`certain`):** Open on pulse 45 — lone clarinet `D4` (open fifth above `G3`, `G6/9`) fading gently with the last inhale.
- **Memory loss (`setMemory` order):** Drops first: (1) bowed cello off-pulses `pos 2, 4` (`keep: 0.34`), (2) clarinet first breath-in note (`keep: 0.62`) and cello `pos 3` (`keep: 0.66`), (3) clarinet second breath-in note (`keep: 0.74`) and cello cycle-start anchors (`keep: 0.90`), (4) bare fading `A2` on `37–41` (`keep: 1.00`). **Never drops:** the voice's deep `2+3` exhales (`keep: 1.15`).
- **Corridor hum (`hum` — wrong way round):** Voice alone, quiet (`vel 0.68–0.74`). Nine 1: `A3 (2) -> E3 (2)` (`1–4`), silence + breath (`5–9`). Nine 2: `F#3 (2) -> A3 (1)` (`10–12`), cut off abruptly mid-phrase (`13–18` silent).
- **Lying down (`held`):** Voice alone, deepest chest hum (`low_held=True`), single nine looping: unbroken `E3 (5)` (`1–5` out), silence + slow breath (`6–9` in).
- **Remade form (`remade`, `21.6 s`):** Nines 2 (`10–18`) and 5 (`37–45`) at `2/3` speed. Brand-new upper-voice `3+2` tune in Sunniva (`voice1`, `1, 10, 19, 28`: `C4-A3 | D4-A3 | C4-A3 | D4-B3`) hovering over a deep sustained `4`-pulse second voice one pulse behind in Berit (`voice2`, `2, 11, 20, 29`: `E3 | F#3 | F3 | G3`, finishing together by `6, 15, 24, 33`). Bowed cello shifts to `[low, mid, high, mid]`; low clarinet drops to its lowest warm register (`E3-C4 | F#3-D4 | F3-C4 | G3-D4 | G3-D4`).

#### Version W — `certain` (45 Pulses; `loop` identical notes)

<!-- TABLE:W:certain -->
| Pulse | Nine | Breath | Chord | voice | bowed_cello | clarinet |
|---:|---:|---|---|---|---|---|
| 1 | 1 | out 1 | Am9 | A3 (2) | A2 (1) | rest |
| 2 | 1 | out 2 | Am9 | — | E3 (1) | rest |
| 3 | 1 | out 3 | Am9 | E3 (3) | C3 (1) | rest |
| 4 | 1 | out 4 | Am9 | — | E3 (1) | rest |
| 5 | 1 | out 5 | Am9 | — | A2 (1) | rest |
| 6 | 1 | in 1 | Am9 | rest | E3 (1) | C4 (2) |
| 7 | 1 | in 2 | Am9 | rest | C3 (1) | — |
| 8 | 1 | in 3 | Am9 | rest | E3 (1) | E4 (2) |
| 9 | 1 | in 4 | Am9 | rest | A2 (1) | — |
| 10 | 2 | out 1 | D6/9 | F#3 (2) | D3 (1) | rest |
| 11 | 2 | out 2 | D6/9 | — | F#2 (1) | rest |
| 12 | 2 | out 3 | D6/9 | A3 (3) | D3 (1) | rest |
| 13 | 2 | out 4 | D6/9 | — | D2 (1) | rest |
| 14 | 2 | out 5 | D6/9 | — | D3 (1) | rest |
| 15 | 2 | in 1 | D6/9 | rest | F#2 (1) | A3 (2) |
| 16 | 2 | in 2 | D6/9 | rest | D3 (1) | — |
| 17 | 2 | in 3 | D6/9 | rest | D2 (1) | D4 (2) |
| 18 | 2 | in 4 | D6/9 | rest | D3 (1) | — |
| 19 | 3 | out 1 | Fmaj7 | A3 (2) | A2 (1) | rest |
| 20 | 3 | out 2 | Fmaj7 | — | C3 (1) | rest |
| 21 | 3 | out 3 | Fmaj7 | F3 (3) | F2 (1) | rest |
| 22 | 3 | out 4 | Fmaj7 | — | C3 (1) | rest |
| 23 | 3 | out 5 | Fmaj7 | — | A2 (1) | rest |
| 24 | 3 | in 1 | Fmaj7 | rest | C3 (1) | A3 (2) |
| 25 | 3 | in 2 | Fmaj7 | rest | F2 (1) | — |
| 26 | 3 | in 3 | Fmaj7 | rest | C3 (1) | C4 (2) |
| 27 | 3 | in 4 | Fmaj7 | rest | A2 (1) | — |
| 28 | 4 | out 1 | G6/9 | G3 (2) | D3 (1) | rest |
| 29 | 4 | out 2 | G6/9 | — | G2 (1) | rest |
| 30 | 4 | out 3 | G6/9 | B3 (3) | D3 (1) | rest |
| 31 | 4 | out 4 | G6/9 | — | B2 (1) | rest |
| 32 | 4 | out 5 | G6/9 | — | D3 (1) | rest |
| 33 | 4 | in 1 | G6/9 | rest | G2 (1) | B3 (2) |
| 34 | 4 | in 2 | G6/9 | rest | D3 (1) | — |
| 35 | 4 | in 3 | G6/9 | rest | B2 (1) | D4 (2) |
| 36 | 4 | in 4 | G6/9 | rest | D3 (1) | — |
| 37 | 5 | out 1 | Am9 | rest | A2 (5) | rest |
| 38 | 5 | out 2 | Am9 | rest | — | rest |
| 39 | 5 | out 3 | Am9 | rest | — | rest |
| 40 | 5 | out 4 | Am9 | rest | — | rest |
| 41 | 5 | out 5 | Am9 | rest | — | rest |
| 42 | 5 | in 1 | G6/9 | rest | rest | G3 (2) |
| 43 | 5 | in 2 | G6/9 | rest | rest | — |
| 44 | 5 | in 3 | G6/9 | rest | rest | D4 (2) |
| 45 | 5 | in 4 | G6/9 | rest | rest | — |
<!-- /TABLE -->

#### Version W — `remade` (45 Pulses; Nines 2 & 5 at `2/3` speed = `21.6 s`)

<!-- TABLE:W:remade -->
| Pulse | Nine | Breath | Chord | voice1 | voice2 | bowed_cello | clarinet |
|---:|---:|---|---|---|---|---|---|
| 1 | 1 | out 1 | Am9 | C4 (3) | rest | A2 (1) | rest |
| 2 | 1 | out 2 | Am9 | — | E3 (4) | C3 (1) | rest |
| 3 | 1 | out 3 | Am9 | — | — | E3 (1) | rest |
| 4 | 1 | out 4 | Am9 | A3 (2) | — | C3 (1) | rest |
| 5 | 1 | out 5 | Am9 | — | — | A2 (1) | rest |
| 6 | 1 | in 1 | Am9 | rest | rest | C3 (1) | E3 (2) |
| 7 | 1 | in 2 | Am9 | rest | rest | E3 (1) | — |
| 8 | 1 | in 3 | Am9 | rest | rest | C3 (1) | C4 (2) |
| 9 | 1 | in 4 | Am9 | rest | rest | A2 (1) | — |
| 10 | 2 | out 1 | D6/9 | D4 (3) | rest | F#2 (1) | rest |
| 11 | 2 | out 2 | D6/9 | — | F#3 (4) | D3 (1) | rest |
| 12 | 2 | out 3 | D6/9 | — | — | F#2 (1) | rest |
| 13 | 2 | out 4 | D6/9 | A3 (2) | — | D2 (1) | rest |
| 14 | 2 | out 5 | D6/9 | — | — | F#2 (1) | rest |
| 15 | 2 | in 1 | D6/9 | rest | rest | D3 (1) | F#3 (2) |
| 16 | 2 | in 2 | D6/9 | rest | rest | F#2 (1) | — |
| 17 | 2 | in 3 | D6/9 | rest | rest | D2 (1) | D4 (2) |
| 18 | 2 | in 4 | D6/9 | rest | rest | F#2 (1) | — |
| 19 | 3 | out 1 | Fmaj7 | C4 (3) | rest | C3 (1) | rest |
| 20 | 3 | out 2 | Fmaj7 | — | F3 (4) | A2 (1) | rest |
| 21 | 3 | out 3 | Fmaj7 | — | — | F2 (1) | rest |
| 22 | 3 | out 4 | Fmaj7 | A3 (2) | — | A2 (1) | rest |
| 23 | 3 | out 5 | Fmaj7 | — | — | C3 (1) | rest |
| 24 | 3 | in 1 | Fmaj7 | rest | rest | A2 (1) | F3 (2) |
| 25 | 3 | in 2 | Fmaj7 | rest | rest | F2 (1) | — |
| 26 | 3 | in 3 | Fmaj7 | rest | rest | A2 (1) | C4 (2) |
| 27 | 3 | in 4 | Fmaj7 | rest | rest | C3 (1) | — |
| 28 | 4 | out 1 | G6/9 | D4 (3) | rest | B2 (1) | rest |
| 29 | 4 | out 2 | G6/9 | — | G3 (4) | G2 (1) | rest |
| 30 | 4 | out 3 | G6/9 | — | — | B2 (1) | rest |
| 31 | 4 | out 4 | G6/9 | B3 (2) | — | D3 (1) | rest |
| 32 | 4 | out 5 | G6/9 | — | — | B2 (1) | rest |
| 33 | 4 | in 1 | G6/9 | rest | rest | G2 (1) | G3 (2) |
| 34 | 4 | in 2 | G6/9 | rest | rest | B2 (1) | — |
| 35 | 4 | in 3 | G6/9 | rest | rest | D3 (1) | D4 (2) |
| 36 | 4 | in 4 | G6/9 | rest | rest | B2 (1) | — |
| 37 | 5 | out 1 | Am9 | rest | rest | A2 (5) | rest |
| 38 | 5 | out 2 | Am9 | rest | rest | — | rest |
| 39 | 5 | out 3 | Am9 | rest | rest | — | rest |
| 40 | 5 | out 4 | Am9 | rest | rest | — | rest |
| 41 | 5 | out 5 | Am9 | rest | rest | — | rest |
| 42 | 5 | in 1 | G6/9 | rest | rest | rest | G3 (2) |
| 43 | 5 | in 2 | G6/9 | rest | rest | rest | — |
| 44 | 5 | in 3 | G6/9 | rest | rest | rest | D4 (2) |
| 45 | 5 | in 4 | G6/9 | rest | rest | rest | — |
<!-- /TABLE -->

---

## D. Sketch Layout, Programs, and What Was Heard

All programs run directly from inside `/private/tmp/claude-501/s/678653877074/scratchpad/run6/out5/` using only `python3`, `numpy`, `scipy`, and `ffmpeg` (reading `../repo/design/gemini-music/sketch/render_laying_out_v2.py` and `../now5/ref-from-the-top-to-the-end-of-his-half.f32`):

- `instruments5.py` — remade solo hum (`sunniva` / `berit`), pit lever harp, wooden pit alto flute, single bowed cello, thumb-plucked cello, physical breath makers, and behind-door first breath/cry.
- `build_versions5.py` — builds and self-checks `versions5.json`.
- `render_instruments5.py` — renders the 5 solo instrument auditions and 5 breath/cry files.
- `render_ebb5.py` — reads **every note, breath timing, and tempo map strictly from `versions5.json`** and renders all 9 musical sketches:
  - `ebb-U.mp3`, `ebb-V.mp3`, `ebb-W.mp3` (`92.5 s`, identical timestamps):
    - **`0:00`** (`0.0 s`): all 45 pulses once on stage (`certain`) with breath and open ending (`18.0 s` + tail).
    - **`0:26`** (`26.0 s`): twice round without a break (`loop × 2`, `90` pulses = `36.0 s`; `45 -> 1` join at **`0:44`**).
    - **`1:06`** (`66.0 s`): first nine alone, three times round, at `3/4` learning speed (`27 × 0.5333 s = 14.4 s`; joins at `1:10.8` and `1:15.6`).
    - **`1:24`** (`84.0 s`): corridor `hum` (two nines, wrong way round: `4` tone / `5` breath), stopping abruptly mid-phrase at **`1:28.8`**.
  - `ebb-remade-U.mp3`, `ebb-remade-V.mp3`, `ebb-remade-W.mp3` (`24.8 s`): remade variation on stage (`21.6 s` danced with nines 2 and 5 at `2/3` speed + room tail).
  - `piece-so-far-5-U.mp3`, `piece-so-far-5-V.mp3`, `piece-so-far-5-W.mp3` (`102.5 s`): `now5/ref-from-the-top-to-the-end-of-his-half.f32` verbatim, then Ebb straight on from **`81.3 s`** (`81.2956 s`) in the same room and at the same section RMS (`-23.3 dB` against Laying Out `-23.4`, Herring `-24.0`, Noor `-22.9`, Piet `-22.6`).

### What Was Actually Heard When Auditioning the Rendered Sketches

On the first render pass, the woman's hum sat slightly behind the harp in U and partially blended into the bowed cello in W, and the breath-in air was slightly too shy. After lifting the solo voice `+2.7 dB` (`+2.5 dB` in `remade`), easing the companions beneath her, and raising the breath-in air slightly, every final file was re-rendered and re-listened to in full:

- **`ebb-U.mp3`, `ebb-remade-U.mp3`, `piece-so-far-5-U.mp3`:** Brightest and most open of the three. In `piece-so-far-5-U` at `1:21`, the plucked cello returning on pulse 6 right after Chapter 4 T makes the seam effortless, while the lever harp opens a clear water-like 3-pulse pulse under `E4–C4`. In `ebb-U` the `0:44` join turns smoothly without a hitch, Nine 5 thins cleanly onto bare fifths, and `1:24` cuts off mid-phrase with an eerie room hush. Noticeable honesty: on `E4` the hum sounds slightly less throat-dark than on `C4–A3`, and `3` against `9` feels gentler and less noticeably strange than `5` against `9`.
- **`ebb-V.mp3`, `ebb-remade-V.mp3`, `piece-so-far-5-V.mp3`:** Most unmistakably **this piece** and most genuinely **nine**. You literally hear the low wooden marimba walking one step forward per nine under Sunniva's warm, chest-centred single tones (`C4 | A3 | A3 | G3`), and when the voice stops on pulse 5 the hollow wooden alto flute + real breath draw air back into the room. At `0:44` of `ebb-V`, the 45-pulse rotation snaps back to pulse 1 with audible precision. In `ebb-remade-V`, slowing to `2/3` speed on Nine 2 (`0:03.6–0:09.0`) as Berit's lower hum enters one pulse behind Sunniva's moving upper line feels genuinely new without breaking the piece. In `piece-so-far-5-V` at `1:21`, bringing Laying Out's wood back at low pitch right under a single woman's hum bridges Chapters 1, 4, 5, and 6 at once.
- **`ebb-W.mp3`, `ebb-remade-W.mp3`, `piece-so-far-5-W.mp3`:** Darkest, lowest, and closest to the floor. Sunniva's low `E3` chest hum (`1:24` corridor hum and Nine 1) is the single most human-sounding register of the remade voice. Nine 5 (`0:14.4–0:18.0`) genuinely empties out on its own arithmetic when the 4-pulse bowed cello completes its 9th cycle and rests on fading `A2`, leaving only the quiet clarinet `G3 -> D4` and breath. Honest trade-off: coming immediately after Chapter 4's strings and fours, W's 4-pulse bowed cello contrasts less sharply with Mooring than V's 5-against-9 marimba and alto flute.

---

## E. The Breath and the First Cry

### Critique of `repo/play/src/chapter5-air.js` and Design Against the Music

`chapter5-air.js` currently runs raw browser white noise through a single biquad bandpass filter (`760 -> 420 Hz` on out, `520 -> 940 Hz` on in, dry, no room). Because wide single-band noise lacks pharyngeal/palatal cavity separation and slow organic air-eddy movement, it reads like filtered static hiss when turned up and vanishes completely when turned down.

What the breath should be against our music:
- **Colour:** Narrow, strictly voice-free physical cavity bands — warm pharyngeal air (`290–385 Hz`) + parted-lips murmur (`680–880 Hz`) steeply low-passed (`<= 1850 Hz`) on the 5-pulse **out** (thinning smoothly as lungs empty); then an `82–105 ms` natural lung-reversal hush followed by cooler hollow back-of-palate air (`880–1620 Hz`, low-passed `<= 2280 Hz`) rising upward across the 4-pulse **in** and settling softly at the top. Zero surf-like high-frequency hiss above `2.4 kHz`.
- **Level and room placement:** **Intimately drier than the band (`ws = 0.14` vs `0.28–0.38` for the instruments)**, centred in the same room so the breath clearly belongs to the dancer in front of the pit rather than inside the pit wall. Standalone breath files sit quietly at `-33.0` to `-34.8 LUFS` (near human volume, not loud wind); inside the musical sketches, breath out sits gently underneath the hum (`~-14 dB` below voice), rises softly on the silent fifth nine (`37–41`), and opens audibly beside the companion instrument on every 4-pulse breath in.
- **How it stops and goes on during holds and waits:** Breath is driven by lung-air state, **never** looped blindly on a wall-clock timer:
  1. **Wait empty at bottom (after pulse 5 of out, or the extra 3-pulse empty wait on `ebb-restored` pulse 42):** Exhale decays smoothly to `0` over the last 12% of its span (`~240 ms`), then **complete silence** (no bed hum, no noise floor) until the player initiates inhale — when `in` starts, it begins from `0` after the natural `82 ms` reversal hush, never jumping back mid-envelope.
  2. **Hold full at top (after pulse 4 of in):** Inhale closes softly over its final `18%` (`~280 ms`) into **complete quiet tension** (lungs full, zero air moving); the moment the player releases, `out` begins immediately (`62 ms` lip-parting attack) with full initial warmth.
  3. **In `chapter5-air.js`:** Replace the single biquad with three narrow parallel bandpass filters (`pharynx / oral / palate`, steep lowpass `2100 Hz`), add slow `3–6 Hz` LFO/noise eddy modulation on gain, feed a `0.14` wet send into the score's own convolver room (`score.js`), and tie `air.hold()` / `air.resume()` directly to `score.wait()` / `score.go()`.

### Short Breath and First-Cry Files in `out5/`

- **`breath-berit.mp3`** (`7.8 s`, `-33.5 LUFS`): Berit (44, clear, near) — out over 5 (`2.0 s`), in over 4 (`1.6 s`), twice at full speed. Clear contrast between warm thinning exhale and cooler rising inhale.
- **`breath-held.mp3`** (`11.0 s`, `-33.6 LUFS`): Out 5 -> `1.6 s` empty wait at bottom -> in 4 -> `1.5 s` full hold at top -> out 5 -> in 4. Both silences feel suspended and resume cleanly without clicks.
- **`breath-sunniva.mp3`** (`9.8 s`, `-34.8 LUFS`): Sunniva (51) — lower chest cavity (`290 Hz`), darker lowpass (`1650 Hz`), slower (`2.5 s` out, `2.1 s` in, twice).
- **`breath-six.mp3`** (`8.0 s`, `-33.0 LUFS`): Six porters spread across stereo (`-0.58` to `+0.60`), staggered naturally (`0` to `+145 ms`), low-passed at `1550 Hz` so it reads as six warm chests breathing softly in a hall.
- **`first-breath.mp3`** (`4.4 s`, `-23.4 LUFS`): Behind a closed wooden hospital door — quiet corridor hush, one sudden ragged wet inward gasp (`0.28–0.82 s`), `220 ms` catch at full lungs, then **one** raw, strained, flat newborn cry (`1.04–2.28 s`, coarse vocal-fold roughness, no musical pitch swoop, no sweetness) heavily muffled through door wood (`<650 Hz` main body + faint door-frame leak), followed by a tiny trailing intake catch and silence. *Honest note:* After reworking it from a first draft that sounded too pitched, the gasp-then-raw-cry sequence behind the door reads unsentimentally and physically; a close ear can still detect slight modeled grain in the cry compared to a real recording.

---

## F. Recommendation and What It Asks of the Game

### Choice: **Version V — *Five Against Nine*** (`voice` + `marimba` + `alto_flute`)

Put **Version V** into the game, for six plain reasons heard directly in the audio:
1. **It makes nine (`5 + 4`) genuinely audible for the first time in the piece.** Five against nine (`LCM = 45`) rotates the wooden pulse forward by one step inside every nine and only locks back into pulse 1 at the 45-pulse boundary (`0:44` of `ebb-V.mp3`). Nobody hears twos, threes, or fours disguised as nine.
2. **It keeps the voice in its most human register (`G3–C4`) and gives it physical stillness.** Unbroken 5-pulse low contralto tones (`C4 | A3 | A3 | G3`) sit right inside the remade hum's warmest, least synthetic range and physically mirror one long exhale emptying out.
3. **It connects the entire piece backwards and forwards without adding an extra musician.** Coming out of Mooring Piet's strings at `1:21` of `piece-so-far-5-V.mp3`, the low rosewood marimba recalls Laying Out (chapter one) and hands the exact same instrument straight into Reeds (chapter six, solo marimba in 35 pulses), while the pit reed player simply doubles on wooden alto flute — zero extra chair needed.
4. **The fifth nine (`37–45`) needs no theatrical silence.** The voice finishes after four chords, and the 5-pulse marimba keeps walking through `37–45` on bare `A–E` wood purely because its 45-pulse rotation is not yet done, leaving the stage open on the alto flute's `E4`.
5. **Its remade variation (`ebb-remade-V.mp3`) is a genuine revelation.** Moving from flat single tones to a brand-new two-voice counterpoint one pulse apart (`E-C / A | C-A / F | D-F# / A | B-D / G`) with nines 2 and 5 at `2/3` speed makes the remade dance feel earned and as full as the restored one.
6. **Clean fallbacks:** If the developer wants a completely new plucked-string colour directly after Chapter 4's plucked cello, **U** (*Three Against Nine*) is ready and luminous; if they want the darkest chest register and an emptying fifth nine, **W** (*Four Against Nine*) is ready and complete.

### Exact Asks of `repo/score/` and `repo/play/` for Version V

1. **`repo/score/samples/make-band.py` (new notes to build into `band.js` / `band-company.js`):**
   - **Remade solo voice (`band-voice-ebb` / `band-voice2-ebb`, replacing or supplementing `band-voice` for Ebb):**
     - Sunniva (`role="sunniva"`): `G3, A3, C4` (5-pulse takes for `certain`/`loop` + `G3` low-held 5-pulse take for `ebb-held` + `C4` 4-pulse / `A3` 3-pulse for `ebb-hum`) plus `F#3, A3, B3, C4, D4, E4` (2- and 3-pulse takes for `remade` `voice1`) -> **11 takes** (or 8 pitches stretched across 2–5 pulses).
     - Berit (`role="berit"`, `remade` `voice2`): `F3, G3, A3` (4-pulse takes) -> **3 takes**.
   - **Wooden pit alto flute (`band-altoflute` — NEW instrument):** `G3, A3, B3, C4, D4, E4, F4, F#4` (1- and 2-pulse takes for `certain`/`loop`) plus `G4, A4` (for `remade`) -> **10 pitches**.
   - **Low rosewood marimba (`band-marimba`):** Check if `G2, A2, B2, C3, D3, E3, F3, F#3, A3` are already in `band.js`; add any missing low notes below `C3` (`G2, A2, B2` -> **3 low takes**, softly felt-mallet damped).
2. **`repo/score/score.js`:**
   - Add **`pulses: 45`** on `learn-ebb`, `ebb-certain`, and `ebb-remade` so `fits5()` in `chapter5-phrase.js` recognizes and enables all three cues immediately.
   - Add **`ebb-held`** cue (`pulses: 9`, looping, Sunniva `G3 (5)` low-held solo hum) and bind it to `BEDS5['ebb-held']` in `chapter5-phrase.js`.
   - Update **`ebb-hum`** to the wrong-way-round corridor form (`C4 (4)` on `1–4`, silence `5–9`, `A3 (3)` on `10–12`, abrupt mid-phrase stop — no looping past pulse 12).
   - Add **`tempoMap: [[0, 1], [9, 2/3], [18, 1], [36, 2/3]]`** (0-based pulse indices) on `ebb-remade` so nines 2 and 5 run at two-thirds speed (`21.6 s` exact).
   - Add **single-nine loop option** (`loopPulses: 9`, or `from: 0, to: 9` loop support) for `ebb-one` / `ebb-two` learning rounds, plus clean `from: 0, 9, 14, 23` entry points already called by `chapter5-phrase.js`.
   - Add **`STRETCHES['ebb']`**, **`top-ebb`**, and **`heart-ebb`** in `score.js` (45 pulses seamlessly following Piet's pulse 36 at `81.3 s` in the run from the top, with zero gap).
   - **What the engine cannot do yet:**
     - **Breath waiting with the player:** `score.wait()` / `score.go()` already pauses/resumes the score clock (added in the Chapter 4 build), but `chapter5-phrase.js` (`Phrase5`), `chapter5-top.js` (`Top5.inner5`), and `chapter5-air.js` do not yet wire player holds (holding full at pulse 9 or staying empty at pulse 42) into `score.wait()` / `score.go()` and `air.hold()` / `air.resume()`.
     - **Breath routed into the band's room:** `chapter5-air.js` currently bypasses `score.js`'s room convolver entirely; exposing a light dry/wet room-input bus (`ws = 0.14`) on `score.js` lets `chapter5-air.js` sit physically in front of the pit in the same room.

---

## Verification Output (`check5.py`)

Exact output of running `python3 check5.py` inside `out5/` (covering `versions5.json`, every tagged 45-pulse table in `answer-5.md`, zero clipping, loudness within `±2.0 dB` of `now5/ref-noor-certain.f32`, and section-by-section RMS on `piece-so-far-5-*.mp3`):

```text
=== 1. VERSIONS5.JSON STRUCTURE, VOICE WINDOWS, CHORDS & COUNTERPOINT ===

Version U (Three Against Nine — voice + harp, pizz_cello)
  certain | sum=45/45 | chord_ok=True | clashes=0 | new-note pulses=45/45 (nines 1-4: 36/36)
  loop    | sum=45/45 | chord_ok=True | clashes=0 | new-note pulses=45/45 (nines 1-4: 36/36)
  hum     | sum=18/18 | chord_ok=True | clashes=0 | new-note pulses= 4/18
  held    | sum= 9/ 9 | chord_ok=True | clashes=0 | new-note pulses= 2/ 9
  remade  | sum=45/45 | chord_ok=True | clashes=0 | new-note pulses=45/45 (nines 1-4: 36/36)

Version V (Five Against Nine — voice + marimba, alto_flute)
  certain | sum=45/45 | chord_ok=True | clashes=0 | new-note pulses=45/45 (nines 1-4: 36/36)
  loop    | sum=45/45 | chord_ok=True | clashes=0 | new-note pulses=45/45 (nines 1-4: 36/36)
  hum     | sum=18/18 | chord_ok=True | clashes=0 | new-note pulses= 2/18
  held    | sum= 9/ 9 | chord_ok=True | clashes=0 | new-note pulses= 1/ 9
  remade  | sum=45/45 | chord_ok=True | clashes=0 | new-note pulses=45/45 (nines 1-4: 36/36)

Version W (Four Against Nine — voice + bowed_cello, clarinet)
  certain | sum=45/45 | chord_ok=True | clashes=0 | new-note pulses=39/45 (nines 1-4: 36/36)
  loop    | sum=45/45 | chord_ok=True | clashes=0 | new-note pulses=39/45 (nines 1-4: 36/36)
  hum     | sum=18/18 | chord_ok=True | clashes=0 | new-note pulses= 4/18
  held    | sum= 9/ 9 | chord_ok=True | clashes=0 | new-note pulses= 1/ 9
  remade  | sum=45/45 | chord_ok=True | clashes=0 | new-note pulses=39/45 (nines 1-4: 36/36)

Pulse density reference: Laying Out 62/68 (91.2%), Herring 36/38 (94.7%), Mooring T 35/36 (97.2%)

=== 2. ANSWER-5.MD 45-PULSE TABLE CONSISTENCY ===
  Table U.certain | rows=45 | contiguous 1..45 = True
  Table U.remade  | rows=45 | contiguous 1..45 = True
  Table V.certain | rows=45 | contiguous 1..45 = True
  Table V.remade  | rows=45 | contiguous 1..45 = True
  Table W.certain | rows=45 | contiguous 1..45 = True
  Table W.remade  | rows=45 | contiguous 1..45 = True

=== 3. AUDIO CLIPPING, LOUDNESS VS REF-NOOR-CERTAIN, & PIECE-SO-FAR RMS ===
Reference ../now5/ref-noor-certain.f32 : -21.00 LUFS (rms -24.38 dB)
  breath-berit.mp3             | dur=  7.8s | pk=0.122 (clip=False) | LUFS=-33.50
  breath-held.mp3              | dur= 11.0s | pk=0.103 (clip=False) | LUFS=-33.60
  breath-six.mp3               | dur=  8.0s | pk=0.107 (clip=False) | LUFS=-33.00
  breath-sunniva.mp3           | dur=  9.8s | pk=0.108 (clip=False) | LUFS=-34.80
  ebb-U.mp3                    | dur= 92.5s | pk=0.306 (clip=False) | LUFS=-20.70 | cert=-20.80 (+0.20 dB) | full-ref=+0.30 dB [PASS]
  ebb-V.mp3                    | dur= 92.5s | pk=0.281 (clip=False) | LUFS=-21.20 | cert=-20.80 (+0.20 dB) | full-ref=-0.20 dB [PASS]
  ebb-W.mp3                    | dur= 92.5s | pk=0.373 (clip=False) | LUFS=-20.60 | cert=-20.70 (+0.30 dB) | full-ref=+0.40 dB [PASS]
  ebb-remade-U.mp3             | dur= 24.8s | pk=0.278 (clip=False) | LUFS=-21.10 | diff=-0.10 dB [PASS]
  ebb-remade-V.mp3             | dur= 24.8s | pk=0.359 (clip=False) | LUFS=-21.10 | diff=-0.10 dB [PASS]
  ebb-remade-W.mp3             | dur= 24.8s | pk=0.321 (clip=False) | LUFS=-21.10 | diff=-0.10 dB [PASS]
  first-breath.mp3             | dur=  4.4s | pk=0.217 (clip=False) | LUFS=-23.40
  instrument-alto-flute.mp3    | dur= 14.5s | pk=0.241 (clip=False) | LUFS=-21.00
  instrument-bowed-cello.mp3   | dur= 16.5s | pk=0.345 (clip=False) | LUFS=-21.00
  instrument-harp.mp3          | dur= 17.5s | pk=0.332 (clip=False) | LUFS=-21.10
  instrument-voice-remade.mp3  | dur= 20.5s | pk=0.231 (clip=False) | LUFS=-21.00
  instrument-voice.mp3         | dur= 20.5s | pk=0.286 (clip=False) | LUFS=-21.10
  piece-so-far-5-U.mp3         | dur=102.5s | pk=0.549 (clip=False) | LUFS=-20.90 | RMS LO=-23.4 He=-24.0 No=-22.9 Pi=-22.6 Ebb=-23.3 dB
  piece-so-far-5-V.mp3         | dur=102.5s | pk=0.549 (clip=False) | LUFS=-20.80 | RMS LO=-23.4 He=-24.0 No=-22.9 Pi=-22.6 Ebb=-23.3 dB
  piece-so-far-5-W.mp3         | dur=102.5s | pk=0.549 (clip=False) | LUFS=-20.80 | RMS LO=-23.4 He=-24.0 No=-22.9 Pi=-22.6 Ebb=-23.3 dB

=== SUMMARY ===
ALL CHECKS PASSED (0 errors).
```

---

## Files Actually Listened To (In Full)

Every file below was played and audited in full via audio inspection before finalizing this answer:

1. **Present chapter & references (`now5/`, 7 files):** `ebb-hum.mp3`, `learn-ebb-slow.mp3`, `stage-ebb-certain.mp3`, `stage-ebb-remade.mp3`, `ref-noor-certain.mp3`, `ref-mooring-together.mp3`, `ref-from-the-top-to-the-end-of-his-half.mp3`.
2. **Solo instruments & breaths (`out5/`, 10 files, audited across initial and refined passes):** `instrument-voice.mp3`, `instrument-voice-remade.mp3`, `instrument-harp.mp3`, `instrument-alto-flute.mp3`, `instrument-bowed-cello.mp3`, `breath-berit.mp3`, `breath-held.mp3`, `breath-sunniva.mp3`, `breath-six.mp3`, `first-breath.mp3`.
3. **Final sketches (`out5/`, 9 files, audited on both first pass and post-balance pass):** `ebb-U.mp3`, `ebb-remade-U.mp3`, `piece-so-far-5-U.mp3`, `ebb-V.mp3`, `ebb-remade-V.mp3`, `piece-so-far-5-V.mp3`, `ebb-W.mp3`, `ebb-remade-W.mp3`, `piece-so-far-5-W.mp3`.

---

## What Was Not Done or Could Not Be Checked

- Nothing was built into `repo/score/` or `repo/play/` (read-only round; sketches only).
- The `held` form (`ebb-held`, lying down, single low 9-pulse loop) is fully specified in `versions5.json` and checked by `check5.py`, and its low closed-lip voice timbre was heard in `instrument-voice-remade.mp3` and the corridor hums, but a separate standalone `ebb-held-*.mp3` file was not asked for or rendered.
- `render-ws.cjs` was not run against the live browser WebSocket because `now5/` already contained every current Chapter 5 render and reference `.f32`/`.mp3`/`.json`.
- Interactive hold-full / wait-empty timing (`score.wait()` / `score.go()` coupled to player key-holds in `chapter5-phrase.js` and `chapter5-air.js`) could not be play-tested in the live browser engine; its audio behaviour was tested offline in `breath-held.mp3`.
- The remade voice and newborn behind-door cry are pure `numpy`/`scipy` physical models (per the no-external-samples rule); as noted honestly in Sections B and E, a live 10-minute close-mic recording of one woman humming quietly would still surpass any synthesized vocal tract on long notes above `C4`.
