# Candidate Remade Variations: Herring and Mooring (Noor's Half)

All work in `repo/score/` is strictly additive on top of round three (`out/score-round3.js`): no existing cue, note, timing, or existing band sample take was changed. The eight stage recordings are in `out/remade/`:

- `herring-restored.mp3`, `herring-remade-now.mp3`, `herring-remade-A.mp3`, `herring-remade-B.mp3`
- `mooring-noor-restored.mp3`, `mooring-noor-remade-now.mp3`, `mooring-noor-remade-A.mp3`, `mooring-noor-remade-B.mp3`

---

## 1. Instruments of Chapter Two and Assessment of Today's Remade Cues

### What Chapter Two plays (`herring-certain` and `learn-herring`)
- **`herring-certain`** (`106` notes): `band-clarinet` (12), `band-viola` (7), `band-bassclar` (13), `band-marimba` (37), `band-organ` (36), and `band-chord` (1, on the pulse 39 Am9 resolution).
- **`learn-herring`** (`187` notes over 30 s): `band-clarinet` (21), `band-bassclar` (24), `band-organ` (142).
- **`herring-remade`** (present cue, `110` notes): `band-clarinet` (24), `band-bassclar` (13), `band-organ` (72), `band-chord` (1). Viola and marimba were dropped, and the clarinet melody is the exact 11-note certain line slowed to `rate: 0.734` with a quiet parallel lower chord tone pasted under every note.
- Neither chapter two cue uses French horn (`band-horn`), voice (`band-voice`), or second organ (`band-organ2`). Both `herring-remade-a` and `herring-remade-b` use strictly the `herring-certain` instrument set (`band-clarinet`, `band-viola`, `band-bassclar`, `band-marimba`, `band-organ`, `band-chord`) in the same room and on the same four chords (`Am9`, `Fmaj7`, `D6/9`, `G6/9`, resolving to `Am9`).

### Honest assessment of `mooring-noor-remade` against the new rule
By the developer's rule ("a remade section is a variation with its own tune, never the certain one with notes taken out"), **today's `mooring-noor-remade` does NOT pass**. `MOORING_REMADE` in `score.js` literally takes Noor's 24-note certain horn tune (`TUNE_SEVEN[2]`) and deletes seven passing notes (leaving 17 notes, stretching the notes before the deletions to fill the gaps) while removing the first organ after count 8. Heard beside `mooring-noor-restored.mp3`, it sounds thinned out and paused rather than re-composed—especially on bars 2 and 3, where deleting the descending passing notes leaves bare one-pulse holes right before both floor drops (`D3` and `G2`). Therefore, two full original variations (`mooring-noor-remade-a` and `mooring-noor-remade-b`) were written and rendered alongside it.

---

## 2. Herring Remade Variations (`herring-remade-a` and `herring-remade-b`)

Both preserve everything the story and dance depend on: `rate: 0.734` (`0.5450 s`/pulse, `1.6349 s`/3-pulse count), `length: 40` pulses (3 bars of 13 + resolving pulse 39), empty thirteenth counts on pulses `12`, `25`, and `38` (zero note onsets and zero note bleed into them, plus room-noise suppression via `ending: 'herring'`), last Am9 chord onset at `21.75 s` grid / `21.77 s` heard (identical to `herring-remade-now`'s `21.78 s`, lasting `3.68 s` with `fade: 1`), and clean silence at `26.56–26.60 s`.

Note on the first-organ voicing in both Herring variations: `ORG_PADS_PURE_F` uses the exact `herring-certain` organ triads on `Am9` (`C4-E4-G4`), `D6/9` (`F#3-A3-B3`), and `G6/9` (`B3-D4-E4`), and an open `A3-C4` fifth-less dyad over `F2` bass on `Fmaj7` so that clarinet `F5` and `E5` sing cleanly above with zero minor-9th rub against an organ `E4`.

### Version A: `herring-remade-a` — "The Turning Song"

**The idea:** The clarinet carries a full, singing `2+1` lyrical variation built from Herring's rising arch, turning gently inside each three-pulse count instead of marching in flat three-pulse blocks. Underneath, a sustained viola counter-line, a swaying `1-.-3` marimba lilt (striking pulses 1 and 3 of each three while leaving pulse 2 open), breathing organ triads, and a grounded bass clarinet keep the whole ensemble present and warm right up to every silent thirteenth.

**How it stands to `herring-certain`:**
- *Kept:* Clarinet as the unbroken lead singer; the 13-pulse frame (`3+3+3+3+1`) with empty pulses `12, 25, 38`; the four-chord progression (`Am9`, `Fmaj7`, `D6/9`–`G6/9`) and pulse-39 `Am9` ending (`A4` clarinet, `C4` viola, `A2` bass clarinet, `A3` marimba, `Am9` organ chord); Herring's opening `C5 -> E5 -> G5` climb in bar 0, its `E5 -> C5` descent in bar 1, and its `D5 -> B4 -> A4 -> B4 -> A4` cadence in bar 2.
- *New:* Replaces the 11-note block melody with a 23-note (+ final `A4`) `2+1` hummable variation that peaks on `G5` then dips warmly to `B4-C5-E5` in bar 0, lifts to a tender `F5` sigh and falls to `A4` before returning through `C5-E5-C5` in bar 1, and reaches up to `F#5` over `D6/9` before turning home over `G6/9`. Adds an original melodic viola counter-line (`E4-G4-E4-A4 | A4-E4-C4-A4 | A4-E4-D4-G4-D4 -> C4`), a bass-clarinet dip to `E2` on pulse 6, and a swaying `1-.-3` marimba pattern.

**Notes by pulse and player (`rate: 0.734`, `0.5450 s`/pulse, grid starts at `0.50 s`):**

| Pulse | Grid | Chord | Clarinet (lead) | Viola | Bass Clarinet | Marimba | Organ (`band-organ` / `band-chord`) |
|---:|---:|---|---|---|---|---|---|
| 0 | 0.50 s | Am9 | C5 (1.92p) | E4 (2.8p) | A2 (2.8p) | A3 | C4, E4, G4 (2.7p) |
| 2 | 1.59 s | Am9 | E5 (0.94p) | — | — | E4 | — |
| 3 | 2.13 s | Am9 | G5 (1.92p) | G4 (2.8p) | A2 (2.8p) | G4 | C4, E4, G4 (2.7p) |
| 5 | 3.22 s | Am9 | E5 (0.94p) | — | — | E4 | — |
| 6 | 3.77 s | Am9 | B4 (1.92p) | E4 (2.8p) | E2 (2.8p) | G3 | C4, E4, G4 (2.7p) |
| 8 | 4.86 s | Am9 | C5 (0.94p) | — | — | C4 | — |
| 9 | 5.40 s | Am9 | E5 (2.85p) | A4 (2.8p) | A2 (2.8p) | A3 | C4, E4, G4 (2.7p) |
| 11 | 6.49 s | Am9 | — | — | — | E4 | — |
| **12** | **7.04 s** | **Am9** | *(empty 13th)* | *(empty)* | *(empty)* | *(empty)* | *(empty)* |
| 13 | 7.58 s | Fmaj7 | E5 (1.92p) | A4 (2.8p) | F2 (2.8p) | A3 | A3, C4 (2.7p) |
| 15 | 8.67 s | Fmaj7 | F5 (0.94p) | — | — | C4 | — |
| 16 | 9.22 s | Fmaj7 | E5 (1.92p) | E4 (1.9p) | F2 (2.8p) | A3 | A3, C4 (2.7p) |
| 18 | 10.31 s | Fmaj7 | C5 (0.94p) | C4 (0.95p) | — | C4 | — |
| 19 | 10.85 s | Fmaj7 | A4 (1.92p) | C4 (2.8p) | F2 (2.8p) | F3 | A3, C4 (2.7p) |
| 21 | 11.94 s | Fmaj7 | C5 (0.94p) | — | — | C4 | — |
| 22 | 12.49 s | Fmaj7 | E5 (1.92p) | A4 (2.8p) | F2 (2.8p) | A3 | A3, C4 (2.7p) |
| 24 | 13.58 s | Fmaj7 | C5 (0.94p) | — | — | C4 | — |
| **25** | **14.12 s** | **Fmaj7** | *(empty 13th)* | *(empty)* | *(empty)* | *(empty)* | *(empty)* |
| 26 | 14.67 s | D6/9 | D5 (1.92p) | A4 (2.8p) | D2 (2.8p) | D3 | F#3, A3, B3 (2.7p) |
| 28 | 15.76 s | D6/9 | F#5 (0.94p) | — | — | A3 | — |
| 29 | 16.30 s | D6/9 | E5 (1.92p) | E4 (1.9p) | D2 (2.8p) | B3 | F#3, A3, B3 (2.7p) |
| 31 | 17.39 s | D6/9 | B4 (0.94p) | D4 (0.95p) | — | F#4 | — |
| 32 | 17.94 s | G6/9 | D5 (1.92p) | G4 (2.8p) | G2 (2.8p) | G3 | B3, D4, E4 (2.7p) |
| 34 | 19.03 s | G6/9 | B4 (0.94p) | — | — | D4 | — |
| 35 | 19.57 s | G6/9 | A4 (1.92p) | D4 (2.8p) | G2 (2.8p) | D4 | B3, D4, E4 (2.7p) |
| 37 | 20.66 s | G6/9 | B4 (0.94p) | — | — | G4 | — |
| **38** | **21.21 s** | **G6/9** | *(empty 13th)* | *(empty)* | *(empty)* | *(empty)* | *(empty)* |
| **39** | **21.75 s** | **Am9** | **A4 (3.68 s fade)** | **C4 (3.68 s fade)** | **A2 (3.68 s fade)** | **A3** | **Am9 chord (3.68 s fade)** |

---

### Version B: `herring-remade-b` — "The Answered Line"

**The idea:** Instead of one player carrying the tune alone, the viola and clarinet share Herring's remade melody as an equal call-and-response duet, trading phrases across each bar and joining in glowing harmony for every cadence. Beneath them, a continuous one-pulse marimba arpeggio, a walking bass clarinet (`A2-E2-G2-E2`, `F2-C3-F2-A2-F2-C3`, `D2-G2`), and lighter half-bar organ posts give the slow thirteen an airy, living ensemble pulse.

**How it stands to `herring-certain`:**
- *Kept:* Exact `0.734` speed, 39-pulse three-bar form, empty thirteenth pulses `12, 25, 38`, the four chords (`Am9`, `Fmaj7`, `D6/9`–`G6/9`) and the pulse-39 `Am9` ending, plus Herring's melodic landmarks (`C5-E5-G5` in bar 0, `E5-C5` in bar 1, `D5-B4` into `A4` in bar 2) and continuous 1-pulse marimba motion.
- *New:* Hands the melody back and forth between viola and clarinet (viola opens `C5-E5`, clarinet answers `G5-E5`; clarinet opens bar 1 `F5-E5`, viola answers `C5-A4`, clarinet replies `C5-E5`; viola opens bar 2 `A4-D5`, clarinet answers `D5-F#5`, and both descend together in parallel sixths/fourths across `G6/9`). Replaces static root drones with a walking bass clarinet and thins the organ to half-bar posts so the dialogue and marimba arpeggio shine through cleanly.

**Notes by pulse and player (`rate: 0.734`, `0.5450 s`/pulse, grid starts at `0.50 s`):**

| Pulse | Grid | Chord | Clarinet (duet) | Viola (duet) | Bass Clarinet | Marimba | Organ (`band-organ` / `band-chord`) |
|---:|---:|---|---|---|---|---|---|
| 0 | 0.50 s | Am9 | — | C5 (1.92p) | A2 (2.75p) | A3 | C4, E4, G4 (3.2p) |
| 1 | 1.04 s | Am9 | — | — | — | E4 | — |
| 2 | 1.59 s | Am9 | — | E5 (0.94p) | — | A4 | — |
| 3 | 2.13 s | Am9 | G5 (1.92p) | B4 (2.75p) | E2 (2.75p) | E4 | — |
| 4 | 2.68 s | Am9 | — | — | — | G4 | — |
| 5 | 3.22 s | Am9 | E5 (0.94p) | — | — | B4 | — |
| 6 | 3.77 s | Am9 | — | C5 (1.92p) | G2 (2.75p) | G3 | C4, E4, G4 (3.2p) |
| 7 | 4.31 s | Am9 | — | — | — | E4 | — |
| 8 | 4.86 s | Am9 | — | B4 (0.94p) | — | G4 | — |
| 9 | 5.40 s | Am9 | E5 (1.92p) | A4 (1.92p) | E2 (2.75p) | E4 | — |
| 10 | 5.95 s | Am9 | — | — | — | A4 | — |
| 11 | 6.49 s | Am9 | G5 (0.94p) | B4 (0.94p) | — | E4 | — |
| **12** | **7.04 s** | **Am9** | *(empty 13th)* | *(empty)* | *(empty)* | *(empty)* | *(empty)* |
| 13 | 7.58 s | Fmaj7 | F5 (1.92p) | A4 (2.75p) | F2 (1.9p) | F3 | A3, C4 (3.2p) |
| 14 | 8.13 s | Fmaj7 | — | — | — | C4 | — |
| 15 | 8.67 s | Fmaj7 | E5 (0.94p) | — | C3 (0.95p) | A4 | — |
| 16 | 9.22 s | Fmaj7 | — | C5 (1.92p) | F2 (2.75p) | F3 | — |
| 17 | 9.76 s | Fmaj7 | — | — | — | C4 | — |
| 18 | 10.31 s | Fmaj7 | — | A4 (0.94p) | — | E4 | — |
| 19 | 10.85 s | Fmaj7 | C5 (1.92p) | — | A2 (2.75p) | A3 | A3, C4 (3.2p) |
| 20 | 11.40 s | Fmaj7 | — | — | — | E4 | — |
| 21 | 11.94 s | Fmaj7 | E5 (0.94p) | — | — | A4 | — |
| 22 | 12.49 s | Fmaj7 | F5 (1.92p) | A4 (1.92p) | F2 (1.9p) | F3 | — |
| 23 | 13.03 s | Fmaj7 | — | — | — | C4 | — |
| 24 | 13.58 s | Fmaj7 | E5 (0.94p) | C5 (0.94p) | C3 (0.95p) | A4 | — |
| **25** | **14.12 s** | **Fmaj7** | *(empty 13th)* | *(empty)* | *(empty)* | *(empty)* | *(empty)* |
| 26 | 14.67 s | D6/9 | — | A4 (1.92p) | D2 (2.75p) | D3 | F#3, A3, B3 (3.2p) |
| 27 | 15.21 s | D6/9 | — | — | — | A3 | — |
| 28 | 15.76 s | D6/9 | — | D5 (0.94p) | — | F#4 | — |
| 29 | 16.30 s | D6/9 | D5 (1.92p) | A4 (2.75p) | D2 (2.75p) | D4 | — |
| 30 | 16.85 s | D6/9 | — | — | — | A4 | — |
| 31 | 17.39 s | D6/9 | F#5 (0.94p) | — | — | D4 | — |
| 32 | 17.94 s | G6/9 | E5 (1.92p) | B4 (1.92p) | G2 (2.75p) | G3 | B3, D4, E4 (3.2p) |
| 33 | 18.48 s | G6/9 | — | — | — | B3 | — |
| 34 | 19.03 s | G6/9 | D5 (0.94p) | G4 (0.94p) | — | D4 | — |
| 35 | 19.57 s | G6/9 | D5 (1.92p) | G4 (1.92p) | G2 (2.75p) | G3 | — |
| 36 | 20.12 s | G6/9 | — | — | — | D4 | — |
| 37 | 20.66 s | G6/9 | B4 (0.94p) | E4 (0.94p) | — | G4 | — |
| **38** | **21.21 s** | **G6/9** | *(empty 13th)* | *(empty)* | *(empty)* | *(empty)* | *(empty)* |
| **39** | **21.75 s** | **Am9** | **A4 (3.68 s fade)** | **C4 (3.68 s fade)** | **A2 (3.68 s fade)** | **A3** | **Am9 chord (3.68 s fade)** |

---

## 3. Mooring (Noor's Half) Remade Variations (`mooring-noor-remade-a` and `mooring-noor-remade-b`)

Both keep the exact remade dance tempo map (`tempoMap: [[0, 1], [16, 2/3], [34, 1]]`: `0.40 s`/pulse for pulses `0–15`, `0.60 s`/pulse for counts 9–17 on pulses `16–33`, and `0.40 s`/pulse from count 18 on pulses `34–47`, `22.8 s` musical span, last note onset at `22.50 s`, silence at `25.64 s`), keep count 8 (pulse `14`, `6.10–6.50 s`) completely silent across both instruments (organ releases cleanly at `6.03 s`, zero room-noise events on pulse `14`), use French horn and first organ only, and have **zero clashes** (zero seconds, sevenths, or tritones) against Piet's unchanged viola line (`TUNE_SEVEN[3]`).

### Version A: `mooring-noor-remade-a` — "The Rope Song"

**The idea:** The first organ stands under counts 1 to 7 (`0, 6, 12`) and lets go permanently on count 8, keeping Noor wholly alone with the rope; instead of thinning out, her unaccompanied French horn opens into a full, continuous 32-note singing melody that carries the slow two-thirds stretch on its own breath. It lifts onto `F4` as the tempo bends, keeps both iconic low floor drops (`D3` at pulse 28 and `G2` at pulse 40), and climbs through a complete arch (`B3-E4-D4-B3-E4`) to the close.

**How it stands to `mooring-noor-certain`:**
- *Kept:* First-organ dock posts on counts 1–7 (`0, 6, 12`) releasing before count 8; silent pulse `14`; the four chords (`Am9`, `Fmaj7`, `D6/9`, `G6/9`); the `A4` peak on pulse `12`, the `F#4 -> D4 -> A3 -> D3` floor-drop shape in bar 2, the `D4 -> B3 -> G3 -> G2` floor-drop shape in bar 3, and the fading `E4` close on pulse `46`; strict consonance with Piet's viola.
- *New:* Replaces the gapped, stop-start `2+1+2+rest` pattern (and the 17-note thinned remade) with a flowing, uninterrupted 32-note singing line: opens higher and warmer (`E4-G4-A4-G4 | B3-E4-G4-E4`), rises into the slow stretch (`C4-F4-E4-C4-A3-C4`) instead of dropping to a bare `F3`, connects smoothly out of `D3` through `F#3-A3-B3-A3` across the return to full speed at pulse `34`, and closes with a singing `B3-E4-D4-B3-E4` turn.

**Notes by pulse and player (`tempoMap: [[0,1],[16,2/3],[34,1]]`, grid starts at `0.50 s`):**

| Pulse | Grid | Rate | Chord | French Horn | First Organ (`band-chord`) |
|---:|---:|---:|---|---|---|
| 0 | 0.50 s | 1 | Am9 | E4 (2p, 0.80 s) | Am9 (5p, 2.00 s) |
| 2 | 1.30 s | 1 | Am9 | G4 (1p, 0.40 s) | — |
| 3 | 1.70 s | 1 | Am9 | A4 (2p, 0.80 s) | — |
| 5 | 2.50 s | 1 | Am9 | G4 (1p, 0.40 s) | — |
| 6 | 2.90 s | 1 | Am9 | B3 (2p, 0.80 s) | Am9 (5p, 2.00 s) |
| 8 | 3.70 s | 1 | Am9 | E4 (1p, 0.40 s) | — |
| 9 | 4.10 s | 1 | Am9 | G4 (2p, 0.80 s) | — |
| 11 | 4.90 s | 1 | Am9 | E4 (1p, 0.40 s) | — |
| 12 | 5.30 s | 1 | Fmaj7 | A4 (2p, 0.80 s) | Fmaj7 (1.82p, 0.73 s) |
| **14** | **6.10 s** | **1** | **Fmaj7** | *(silent count 8)* | *(organ lets go permanently)* |
| 15 | 6.50 s | 1 | Fmaj7 | C4 (1p, 0.40 s) | — |
| 16 | 6.90 s | 2/3 | Fmaj7 | F4 (2p, 1.20 s) | — |
| 18 | 8.10 s | 2/3 | Fmaj7 | E4 (1p, 0.60 s) | — |
| 19 | 8.70 s | 2/3 | Fmaj7 | C4 (2p, 1.20 s) | — |
| 21 | 9.90 s | 2/3 | Fmaj7 | A3 (2p, 1.20 s) | — |
| 23 | 11.10 s | 2/3 | Fmaj7 | C4 (1p, 0.60 s) | — |
| 24 | 11.70 s | 2/3 | D6/9 | F#4 (2p, 1.20 s) | — |
| 26 | 12.90 s | 2/3 | D6/9 | D4 (1p, 0.60 s) | — |
| 27 | 13.50 s | 2/3 | D6/9 | A3 (1p, 0.60 s) | — |
| 28 | 14.10 s | 2/3 | D6/9 | D3 (2p, 1.20 s) | — |
| 30 | 15.30 s | 2/3 | D6/9 | F#3 (1p, 0.60 s) | — |
| 31 | 15.90 s | 2/3 | D6/9 | A3 (1p, 0.60 s) | — |
| 32 | 16.50 s | 2/3 | D6/9 | B3 (2p, 1.20 s) | — |
| 34 | 17.70 s | 1 | D6/9 | A3 (2p, 0.80 s) | — |
| 36 | 18.50 s | 1 | G6/9 | D4 (2p, 0.80 s) | — |
| 38 | 19.30 s | 1 | G6/9 | B3 (1p, 0.40 s) | — |
| 39 | 19.70 s | 1 | G6/9 | G3 (1p, 0.40 s) | — |
| 40 | 20.10 s | 1 | G6/9 | G2 (2p, 0.80 s) | — |
| 42 | 20.90 s | 1 | G6/9 | B3 (1p, 0.40 s) | — |
| 43 | 21.30 s | 1 | G6/9 | E4 (1p, 0.40 s) | — |
| 44 | 21.70 s | 1 | G6/9 | D4 (1p, 0.40 s) | — |
| 45 | 22.10 s | 1 | G6/9 | B3 (1p, 0.40 s) | — |
| **46** | **22.50 s** | **1** | **G6/9** | **E4 (2p, 0.96 s fade)** | — |

---

### Version B: `mooring-noor-remade-b` — "The Counter-Post"

**The idea:** The French horn takes a broader, deeper, two-pulse arch that holds `C4` straight across the slow-down bend (pulses 15–17) before settling into its warm low register (`F3-A3-F3`, `A3-F#4-D3-F#3-B3-E4`, `D4-G3-G2-B3-D4-G4-E4`). During the slow two-thirds stretch (pulses 18–35), the first organ abandons its heavy chords and enters as a single quiet upper pipe melody (`A4-E4-C5 | D5-B4`, stepping out completely on both floor drops `28` and `40`, then `A4-E4-B4`) in two-part counterpoint with the horn before gathering the final bar in warm `G6/9` chords.

**How it stands to `mooring-noor-certain`:**
- *Kept:* Opening `A3` upward sweep and `B3-E4-G4` answer in bar 0; `A4` peak at pulse 12 and silent count 8 (pulse 14); both bare floor drops (`D3` at 28, `G2` at 40) with the organ out of the way; the closing fading `G6/9` organ chord on pulse 42 (`sec: 2.56, fade: 1`) and fading `E4` horn on pulse 46; strict consonance with Piet's viola (both horn and organ counter-voice).
- *New:* Broadens the horn into a stately, mostly two-pulse measured variation (`A3-C4-E4-G4`, long 3-pulse `C4` across the tempo bend, low `F3-A3-F3` foundation, upward `A3-F#4` leap before `D3`, climbing `B3-E4` into bar 3, and a `B3-D4-G4-E4` close). Turns the first organ from block dock-posts into a single-note melodic counter-voice floating above the horn across counts 10–18 (`A4-E4-C5 | D5-B4 | A4-E4-B4`).

**Notes by pulse and player (`tempoMap: [[0,1],[16,2/3],[34,1]]`, grid starts at `0.50 s`):**

| Pulse | Grid | Rate | Chord | French Horn | First Organ (`band-chord` / single `band-organ`) |
|---:|---:|---:|---|---|---|
| 0 | 0.50 s | 1 | Am9 | A3 (2p, 0.80 s) | Am9 chord (5p, 2.00 s) |
| 2 | 1.30 s | 1 | Am9 | C4 (1p, 0.40 s) | — |
| 3 | 1.70 s | 1 | Am9 | E4 (1p, 0.40 s) | — |
| 4 | 2.10 s | 1 | Am9 | G4 (2p, 0.80 s) | — |
| 6 | 2.90 s | 1 | Am9 | B3 (2p, 0.80 s) | Am9 chord (5p, 2.00 s) |
| 8 | 3.70 s | 1 | Am9 | E4 (2p, 0.80 s) | — |
| 10 | 4.50 s | 1 | Am9 | G4 (2p, 0.80 s) | — |
| 12 | 5.30 s | 1 | Fmaj7 | A4 (2p, 0.80 s) | Fmaj7 chord (1.82p, 0.73 s) |
| **14** | **6.10 s** | **1** | **Fmaj7** | *(silent count 8)* | *(silent count 8)* |
| 15 | 6.50 s | 1->2/3 | Fmaj7 | C4 (3p, 1.60 s) | — |
| 18 | 8.10 s | 2/3 | Fmaj7 | F3 (2p, 1.20 s) | A4 single pipe (1.92p, 1.15 s) |
| 20 | 9.30 s | 2/3 | Fmaj7 | A3 (2p, 1.20 s) | E4 single pipe (1.92p, 1.15 s) |
| 22 | 10.50 s | 2/3 | Fmaj7 | F3 (2p, 1.20 s) | C5 single pipe (1.92p, 1.15 s) |
| 24 | 11.70 s | 2/3 | D6/9 | A3 (2p, 1.20 s) | D5 single pipe (1.92p, 1.15 s) |
| 26 | 12.90 s | 2/3 | D6/9 | F#4 (2p, 1.20 s) | B4 single pipe (1.92p, 1.15 s) |
| 28 | 14.10 s | 2/3 | D6/9 | D3 (2p, 1.20 s) | *(silent on floor drop)* |
| 30 | 15.30 s | 2/3 | D6/9 | F#3 (2p, 1.20 s) | A4 single pipe (1.92p, 1.15 s) |
| 32 | 16.50 s | 2/3 | D6/9 | B3 (2p, 1.20 s) | E4 single pipe (1.92p, 1.15 s) |
| 34 | 17.70 s | 1 | D6/9 | E4 (2p, 0.80 s) | B4 single pipe (1.92p, 0.77 s) |
| 36 | 18.50 s | 1 | G6/9 | D4 (2p, 0.80 s) | G6/9 chord (3p, 1.20 s) |
| 38 | 19.30 s | 1 | G6/9 | G3 (2p, 0.80 s) | — |
| 40 | 20.10 s | 1 | G6/9 | G2 (2p, 0.80 s) | *(silent on floor drop)* |
| 42 | 20.90 s | 1 | G6/9 | B3 (2p, 0.80 s) | **G6/9 chord (2.56 s fade)** |
| 44 | 21.70 s | 1 | G6/9 | D4 (1p, 0.40 s) | — |
| 45 | 22.10 s | 1 | G6/9 | G4 (1p, 0.40 s) | — |
| **46** | **22.50 s** | **1** | **G6/9** | **E4 (2p, 0.96 s fade)** | *(fading from pulse 42)* |

---

## 4. Measurements and Verification (`out/remade/check_remade.py`)

### Loudness, peaks, and timings (stage renders, `'band'`, `volume: 0.8`)

| Recording | Full LUFS | Active Phrase LUFS | Body LUFS | True Peak | Sample Peak | First Note | Last Onset | End of Last Note | Silence (< -60 dB) | Notes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `herring-restored` | -21.10 | -21.00 | -20.40 | -12.20 dBFS | 0.245 (-12.2 dB) | 0.49 s | 14.69 s | 18.37 s | 19.66 s | 106 |
| `herring-remade-now` | -19.80 | -19.80 | -19.40 | -11.20 dBFS | 0.276 (-11.2 dB) | 0.49 s | 21.78 s | 25.46 s | 26.56 s | 110 |
| **`herring-remade-A`** | **-21.10** | **-21.10** | **-20.70** | **-10.60 dBFS** | **0.295 (-10.6 dB)** | **0.50 s** | **21.77 s** | **25.45 s** | **26.56 s** | **110** |
| **`herring-remade-B`** | **-21.10** | **-21.10** | **-20.70** | **-9.40 dBFS** | **0.338 (-9.4 dB)** | **0.50 s** | **21.77 s** | **25.45 s** | **26.60 s** | **106** |
| `mooring-noor-restored` | -21.10 | -20.90 | -20.90 | -9.40 dBFS | 0.340 (-9.4 dB) | 0.50 s | 18.90 s | 19.86 s | 22.43 s | 32 |
| `mooring-noor-remade-now` | -21.50 | -21.40 | -21.40 | -10.40 dBFS | 0.302 (-10.4 dB) | 0.50 s | 22.50 s | 23.30 s | 25.64 s | 20 |
| **`mooring-noor-remade-A`** | **-21.00** | **-21.00** | **-20.90** | **-9.60 dBFS** | **0.331 (-9.6 dB)** | **0.50 s** | **22.50 s** | **23.30 s** | **25.64 s** | **35** |
| **`mooring-noor-remade-B`** | **-20.90** | **-20.90** | **-20.80** | **-10.20 dBFS** | **0.310 (-10.2 dB)** | **0.50 s** | **22.50 s** | **23.46 s** | **25.64 s** | **38** |

Every new cue sits within `0.1–0.2 LUFS` of its restored counterpart (and `herring-remade-A/B` also match `herring-remade-now`'s exact `21.77 s` last chord and `26.56 s` silence without its muddy over-compression of continuous organ pads; `mooring-noor-remade-A/B` sit `+0.5` to `+0.6 LUFS` fuller than `mooring-noor-remade-now` and match `mooring-noor-restored`'s `-21.1 LUFS` and `22.50 s` last note / `25.64 s` silence). Zero clipping anywhere (highest peak `-9.4 dBFS`).

### Harmonic, empty-pulse, clash, and `'piano'` arrangement checks
```
herring-remade-A:      insts=['band-bassclar', 'band-chord', 'band-clarinet', 'band-marimba', 'band-organ', 'band-viola'] | bad_empty=0 | bad_chord=0 | mel_clashes=0 | harsh_rubs=0
herring-remade-B:      insts=['band-bassclar', 'band-chord', 'band-clarinet', 'band-marimba', 'band-organ', 'band-viola'] | bad_empty=0 | bad_chord=0 | mel_clashes=0 | harsh_rubs=0
mooring-noor-remade-A: insts=['band-chord', 'band-horn'] | bad_p14=0 | bad_chord=0 | piet_clashes=0 | horn_vs_orgVoice_clashes=0
mooring-noor-remade-B: insts=['band-chord', 'band-horn', 'band-organ'] | bad_p14=0 | bad_chord=0 | piet_clashes=0 | horn_vs_orgVoice_clashes=0
```
- **Empty pulses:** `0` onsets and `0` note bleed into pulses `12, 25, 38` for Herring A/B, and `0` onsets and `0` bleed into pulse `14` for Mooring A/B.
- **Chord membership:** `0` out-of-chord notes across all four cues.
- **Clashes:** `0` melodic clashes (seconds, major sevenths, tritones) across clarinet/viola/marimba in Herring A/B, `0` harsh rubs (minor seconds, minor ninths, tritones) across all instruments including organ and bass, and `0` clashes (seconds, sevenths, tritones) between Mooring A/B (both horn and B's single-pipe organ line) and Piet's viola line `TUNE_SEVEN[3]`.
- **`'piano'` arrangement smoke check:** All four cues render cleanly in `'piano'` with zero errors, zero NaNs, and zero clipping (`piano_herring-remade-A`: 112 notes, peak `0.396`; `piano_herring-remade-B`: 108 notes, peak `0.460`; `piano_mooring-noor-remade-A`: 44 notes, peak `0.336`; `piano_mooring-noor-remade-B`: 55 notes, peak `0.379`).

---

## 5. Listening Notes, Recommendations, and Limits

### What I heard (all eight MP3s heard in full)
- **`herring-restored.mp3` vs `herring-remade-now.mp3`:** Hearing them side by side immediately confirms the developer's ear. `herring-restored` is brisk, woody, and full of air; `herring-remade-now` strips away viola and marimba and drags the exact 11-note clarinet tune over a dense organ drone with a parallel lower clarinet shadow—it sounds turned down and sleepy rather than remade.
- **`herring-remade-A.mp3`:** Immediately reads as Herring remade in the same room and by the same hand. The `2+1` clarinet line (`C5-E5-G5-E5-B4-C5-E5`, lifting to `F5` in bar 1 and `F#5` in bar 2) is warm and genuinely hummable; after lifting the marimba velocities by ~15% and smoothing the viola descent in bar 1 (`A4-E4-C4-A4`), the swaying `1-.-3` pulse sits clearly under the sustained strings and organ. Every thirteenth count opens a clean, resonant breath before the next bar, and the pulse-39 Am9 chord settles naturally.
- **`herring-remade-B.mp3`:** Sounds strikingly alive and genuinely different from Version A. The viola opening (`C5-E5`) answered from above by the clarinet (`G5-E5`) over the continuous marimba arpeggio and walking bass clarinet feels like a real conversation between two players; the bar-1 exchange (`F5-E5` clarinet -> `C5-A4` viola -> `C5-E5` clarinet -> both together) and the bar-2 climax (`A4-D5` viola -> `D5-F#5` clarinet -> parallel sixths/fourths down `G6/9`) give the slow thirteen real forward motion. Raising its cue level to `1.08` brought it to `-21.1 LUFS` right beside `herring-restored` with both lead voices balanced as equals.
- **`mooring-noor-restored.mp3` vs `mooring-noor-remade-now.mp3`:** `mooring-noor-remade-now` clearly breaks the rule—after count 8 it sounds like `mooring-noor-restored` with notes punched out, leaving dry holes before both low drops.
- **`mooring-noor-remade-A.mp3`:** After tuning its cue level from `1.0` to `0.85` (`-21.0 LUFS`), the transition across silent count 8 (`6.10–6.50 s`) feels seamless and moving: the organ truly lets go and stays gone, yet the moment the solo horn enters `C4 -> F4 -> E4 -> C4 -> A3 -> C4` into the slow two-thirds stretch, the music *opens out* instead of dropping in energy. Both floor drops (`D3` at `14.1 s` and `G2` at `20.1 s`) land with full brass weight, and the closing `B3-E4-D4-B3-E4` turn finishes cleanly into the room.
- **`mooring-noor-remade-B.mp3`:** After trimming cue level to `0.82` (`-20.9 LUFS`) and easing the single-pipe organ line by ~8%, the horn unambiguously stays the lead voice with its broader, deeper arch while the single upper organ pipe (`A4-E4-C5 | D5-B4 | A4-E4-B4`) floats cleanly above it in quiet counterpoint—vanishing on both floor drops and gathering the close into the warm fading `G6/9` chord.

### Which I would choose and why
- **For Herring: choose `herring-remade-b` ("The Answered Line").** Casimir's restored Herring is a driven, level clarinet line carried forward in single blocks; remaking it as an equal call-and-response duet between viola and clarinet—where neither player carries the thirteen alone, the bass walks, and the marimba shimmers across every pulse—feels unmistakably *made again* rather than slowed down. (If the developer prefers the clarinet alone to remain the unbroken lead voice from pulse 0 to pulse 39, `herring-remade-a` is the stronger choice and is just as full and hummable.)
- **For Mooring (Noor): choose `mooring-noor-remade-a` ("The Rope Song").** Chapter three's remade story specifically asks for the post to let go on count 8 and stay gone while Noor holds the rope alone. `mooring-noor-remade-a` honours that dramatic bareness completely while obeying the new musical rule—turning her solo horn into a full, singing 32-note melody that never sounds thin or turned down. (`mooring-noor-remade-b` is offered in case the developer prefers a warmer, less solitary close with the first organ answering as a single upper voice during the slow stretch and returning on the final `G6/9` chords.)

### What I could not judge
- I heard all eight cues standalone from silence, not with the live stage choreography on screen (how the `2+1` clarinet lilt of Herring A or the viola/clarinet handoffs of Herring B read against the dancers' steps on counts 1–13, or whether Mooring B's organ return at count 19 conflicts with the visual staging of Noor alone with the rope).
- I did not test the transition into these cues from the preceding decision scenes inside the live game.

---

## 6. Samples Added and Zero-Regression Proof

### Samples added (`samples/band-company.js`)
- `samples/band.js` (`60` takes, `1,529,913` bytes): **unchanged** (`SHA-256: 5f2450b9000a...`). Chapter one does not load the new takes.
- `samples/band-company.js`: all `166` pre-existing takes (`3,129,950` bytes before round four) verified **byte-for-byte identical**. Appended **12** non-colliding takes (`+212,614` bytes -> `3,342,564` bytes, `178` takes total):
  - `band-clarinet+` (+1): `F5` (MIDI `77`, `1.20 s`)
  - `band-viola+` (+2): `G4` (`67`, `1.60 s`), `B4` (`71`, `1.60 s`)
  - `band-bassclar+` (+2): `E2` (`40`, `1.80 s`), `C3` (`48`, `1.20 s`)
  - `band-organ+` (+4): `A4` (`69`, `1.20 s`), `B4` (`71`, `1.20 s`), `C5` (`72`, `1.20 s`), `D5` (`74`, `1.20 s`)
  - `band-horn+` (+3): `F4` (`65`, `1.20 s`), `E4` (`64`, `0.80 s`), `G4` (`67`, `0.40 s`)

### Zero-regression proof against `out/score-round3.js` (33/33 passed)
All 19 baseline regression cues, all 6 horn cues, and all 8 round-three begun-again and uninterrupted cases were rendered from the updated `repo/score/score.js` + updated `samples/band-company.js` and compared against the untouched round-three baselines (`out/r3after_*` and `out/mooring-certain`):

| Group | Cue | Notes `.json` | Max Audio Diff | RMS Diff | Status |
|---|---|---|---:|---:|---|
| 19 baseline | `b_sketch` | IDENTICAL | 2.38e-07 | 2.11e-08 | PASS |
| 19 baseline | `stage_restored` | IDENTICAL | 1.19e-07 | 2.00e-08 | PASS |
| 19 baseline | `stage_remade` | IDENTICAL | 1.19e-07 | 1.94e-08 | PASS |
| 19 baseline | `stage_marked-tram` | IDENTICAL | 7.99e-06 | 1.26e-07 | PASS |
| 19 baseline | `six_herring-certain` | IDENTICAL | 9.89e-06 | 3.39e-07 | PASS |
| 19 baseline | `six_herring-remade` | IDENTICAL | 1.10e-05 | 5.11e-07 | PASS |
| 19 baseline | `six_learn-herring` | IDENTICAL | 1.10e-05 | 2.61e-07 | PASS |
| 19 baseline | `six_shoal` | IDENTICAL | 6.44e-06 | 2.55e-08 | PASS |
| 19 baseline | `six_count-lost` | IDENTICAL | 2.15e-06 | 5.05e-08 | PASS |
| 19 baseline | `top_herring` | IDENTICAL | 1.19e-07 | 2.05e-08 | PASS |
| 19 baseline | `top_herring-waits` | IDENTICAL | 1.19e-07 | 2.01e-08 | PASS |
| 19 baseline | `six_ebb-certain` | IDENTICAL | 8.05e-06 | 1.14e-07 | PASS |
| 19 baseline | `six_holding-certain` | IDENTICAL | 1.59e-05 | 8.28e-08 | PASS |
| 19 baseline | `six_mooring-piet-certain` | IDENTICAL | 4.35e-06 | 1.08e-07 | PASS |
| 19 baseline | `six_reeds-certain` | IDENTICAL | 1.31e-05 | 1.23e-07 | PASS |
| 19 baseline | `six_exercise-book` | IDENTICAL | 3.93e-06 | 4.20e-08 | PASS |
| 19 baseline | `six_ebb-hum` | IDENTICAL | 2.62e-06 | 3.55e-08 | PASS |
| 19 baseline | `six_table-keys` | IDENTICAL | 4.41e-06 | 5.66e-08 | PASS |
| 19 baseline | `six_short-count` | IDENTICAL | 4.17e-07 | 6.66e-09 | PASS |
| Horn cues | `six_mooring-noor-certain` | IDENTICAL | 1.19e-07 | 3.53e-09 | PASS |
| Horn cues | `six_mooring-noor-remade` | IDENTICAL | 0.00e+00 | 0.00e+00 | PASS |
| Horn cues | `six_learn-mooring-noor-slow` | IDENTICAL | 1.28e-05 | 5.32e-07 | PASS |
| Horn cues | `six_learn-mooring-noor-full` | IDENTICAL | 1.19e-07 | 3.79e-09 | PASS |
| Horn cues | `six_table-tap` | IDENTICAL | 1.10e-05 | 3.92e-07 | PASS |
| Horn cues | `six_mooring-certain` | IDENTICAL | 1.08e-05 | 5.18e-07 | PASS |
| Round 3 cases | `r3_restart_075` | IDENTICAL | 5.36e-06 | 2.70e-08 | PASS |
| Round 3 cases | `r3_restart_075_to_1` | IDENTICAL | 7.15e-06 | 2.28e-08 | PASS |
| Round 3 cases | `r3_off_82` | IDENTICAL | 4.65e-06 | 1.76e-08 | PASS |
| Round 3 cases | `r3_to_certain` | IDENTICAL | 7.15e-06 | 1.49e-08 | PASS |
| Round 3 cases | `r3_reg_herring_restart` | IDENTICAL | 1.07e-05 | 2.87e-07 | PASS |
| Round 3 cases | `r3_reg_laying_restart` | IDENTICAL | 8.64e-06 | 4.09e-07 | PASS |
| Round 3 cases | `r3_reg_learn_unint_075` | IDENTICAL | 7.15e-06 | 2.27e-08 | PASS |
| Round 3 cases | `r3_reg_learn_unint_1` | IDENTICAL | 1.19e-07 | 3.86e-09 | PASS |

---

## 7. Audit of the Other Five Remade Cues (as played by the engine today)

- **`laying-out-remade`:** **Partly (ground remade, tune unchanged)** — shifts the accompaniment to `7+4` and stops the marimba figure on the last four counts (`p >= 14`) to hold the chord (`still`), which keeps the story's `7+4` held four, but the clarinet tune (`TUNE_SEVEN[0]`) is note-for-note identical to `laying-out-certain` rather than a new melodic variation.
- **`mooring-piet-remade`:** **No** — plays the exact same `TUNE_SEVEN[3]` viola line and accompaniment as `mooring-piet-certain` with only a quiet parallel lower chord tone (`underOf`, `vel 0.45`) glued beneath every melody note.
- **`ebb-remade`:** **No** — plays the exact same `TUNE_SEVEN[4]` vocal line and accompaniment as `ebb-certain` with a quiet parallel lower voice (`underOf`) on the same onsets (neither "two voices, one a breath behind" nor a new melodic variation).
- **`reeds-remade`:** **No** — plays the exact same `TUNE_SEVEN[5]` marimba tune and accompaniment as `reeds-certain` with a parallel lower note (`underOf`) on every hit; in `'band'` it neither starts from one note and spreads nor varies the tune.
- **`the-holding-remade` (`holding-remade`):** **No** — plays the exact same `TUNE_SEVEN[6]` second-organ line as `holding-certain` with a quiet parallel lower chord tone (`underOf`) underneath (the slow-rising pedal in legacy `writtenAt` is bypassed in `'band'`), with no new melodic variation.
