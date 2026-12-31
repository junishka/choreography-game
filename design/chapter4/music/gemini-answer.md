# Chapter Four Music: Mooring, Piet Sorley’s Half (Round One)

All deliverables live under `out4/`:
- `out4/answer.md` (this report)
- `out4/versions.json` (exact 1-based pulse tables for versions P, Q, and R across `alone`, `loop`, `together_wrist`, `together_empty`, and `remade`)
- `out4/sketch/` (all nine musical sketches, solo instrument auditions, `foot.mp3`, `rope.mp3`, and the Python programs that read `versions.json` and render them)
- `out4/check.py` (verification suite)

---

## 1. What I Hear Now (in `now4/` against the Dance)

I listened in full to all seven files in `now4/` (`learn-first-four-slow.mp3`, `learn-whole-half-full-speed.mp3`, `stage-piet-certain.mp3`, `stage-together.mp3`, `stage-piet-remade.mp3`, `ref-noor-certain.mp3`, and `ref-from-the-top-to-the-end-of-her-half.mp3`). Measured levels and what each file does against the 36-pulse dance:

| Recording (`now4/`) | Measured | What it does and where it fails the dance |
|---|---|---|
| `ref-noor-certain.mp3` | `24.0 s`, `-21.00 LUFS` (RMS `-24.38 dB`) | Reference level for Chapter 4. French horn and sparse first-organ posts breathe cleanly; her closing `D4 → E4` (`G6/9`) stands upright with room around it. |
| `ref-from-the-top-to-the-end-of-her-half.mp3` | `72.0 s`, `-20.60 LUFS` (Noor section RMS `-22.64 dB`) | Plays Laying Out (`0:00.06`), rise + Herring (`0:17.6`), and Noor’s Mooring (`0:47.70`) without a break; her last horn `E4` finishes at **`66.8956 s`** (pulse 170). Piet’s half then has no music at all. |
| `stage-piet-certain.mp3` | `17.5 s`, `-24.00 LUFS` (`-3.0 dB` under Noor) | Opens with **24 pulses (`9.6 s`) of empty `D6/9–G6/9` organ-arpeggio and bass-clarinet introduction** from Laying Out’s textures. The viola does not even play its first note until `9.66 s` — **after Piet has already landed on pulse 25**. It then plays five identical 4-pulse viola slabs (`C5, D5, E5, E5, C5`) until `# music: off` chops it mid-note around `15 s`. No 36-pulse shape, no foot stillness, no jump, no landing, no ending. |
| `stage-piet-remade.mp3` | `20.0 s`, `-21.80 LUFS` | Same `9.6 s` empty introduction, then the same flat 4-pulse viola slabs thickened with generic parallel harmony notes (`underOf`) underneath. It sounds muddier and heavier rather than newly composed, ignores the `2/3`-speed slowdown across pulses `29–36`, has no falling rope, and gets cut off at `17 s`. |
| `stage-together.mp3` | `18.5 s`, **`-17.20 LUFS`** (`+3.8 dB` louder than Noor; `+6.8 dB` louder than `stage-piet-certain`) | Layers Noor’s entire busy 48-pulse French horn solo directly on top of Piet’s 48-pulse viola slabs with zero accompaniment and no bare foot. Because Noor is dancing nothing here — she is a stationary post putting down one bare foot every eight pulses — having her horn leap around at full volume fights Piet’s line and swamps the mix, before cutting off abruptly at `15 s`. |
| `learn-first-four-slow.mp3` | `28.0 s`, `-20.20 LUFS` | Loops a 48-pulse cue (not 36) at `0.75` speed with a dense organ-and-bass-clarinet arpeggio cluttering the floor. At `memory = 0.55`, the viola keeps all twelve 4-pulse slabs and merely bends notes slightly flat, so nothing thins out structurally to help a learner hear his anchors. |
| `learn-whole-half-full-speed.mp3` | `24.0 s`, `-19.80 LUFS` | Asks for `from: 44` because `Round4` inherits Chapter 3’s `% 48` count-in formula (`chapter3-phrase.js`). That drops the player mid-phrase onto a high `G5` of `G6/9` with no bare foot and no two-count stillness, then locks into the same 48-pulse grid that drifts out of phase with his 36-pulse dance after the very first round. |

**Plain verdict:** Nothing in Chapter 4 today knows that Piet’s dance is 36 pulses long, that Noor’s bare foot opens pulse 1 and governs pulses `1, 9, 17, 25, 33`, that Piet waits two counts before sitting on pulse 5, that he folds into listening darkness at `11–12`, that he leaves the floor on `23–24` and lands with her foot on `25`, or that his hand ends outstretched behind him on `36`.

---

## 2. Three Versions of Piet’s Half: P, Q, and R

All three versions share the game’s exact clock (`150` pulses/minute, `0.4 s`/pulse, `36` pulses = `14.4 s`), start with no introduction on pulse `1` (Noor’s bare foot), hold back Piet’s melody until pulse `5` (his count 1, `sit`), use only tones inside the piece’s `FIELDS_SEVEN` chords (`Am9`, `Fmaj7`, `D6/9`, `G6/9`), make **zero seconds, sevenths, or tritones** between Piet’s lead and Noor’s horn (and across all simultaneous instruments), and include a freshly composed **remade** variation with its own tune and pulses `29–36` at `2/3` speed (`0.6 s`/pulse = `4.8 s`; `16.0 s` danced).

All pulse numbers below are **1-based (`1` to `36`)**. `—` marks a rest. Every table sums strictly to `36` pulses with no gaps.

---

### Version P — *Red and Blue Squares*
**Lead:** Remade single-player solo **viola** (`A3–E5`) — Piet’s bible instrument leading for the first time.  
**New colour:** **Classroom wooden-box chime bars** (`A4–G5`) — tuned steel bars on individual hollow wooden boxes, directly echoing the school classroom where a child plays his line in `exercise-book`. Bright, light-footed, spare bell-wood points answering in his spaces.  
**Harmony (36 pulses):** `Am9 (1–12) | Fmaj7 (13–24) | D6/9 (25–36)` — three full twelves. The fourth chord (`G6/9`) is **withheld** because the dance stops with his hand still held out behind him.  
**The other 12 pulses (keeping 625):** In the full 625-pulse piece (`performance` / `round`), pulses `37–48` supply the missing **`G6/9`** twelve as a quiet held-wrist coda where both dancers stand still together before handing `A` smoothly into Ebb’s `Am9` (`44 + 52 + 48 + 48 + 36 + 44 + 40 = 312`; `312 × 2 + 1 = 625`).

#### Version P — Certain (`alone` / `loop`) & Together (`together_wrist`)

| Pulses | Len | Chord | Her Foot | His Count & Action | Viola (Lead) | Chime Bars | Horn (`together_wrist`) |
|---|---|---|---|---|---|---|---|
| 1–2 | 2 | Am9 | **foot** (1) | (foot) listening | — | E5 (4, rings 1–4) | A3 (2) |
| 3–4 | 2 | Am9 | | (two) folded, still | — | *(ringing E5)* | — |
| 5–6 | 2 | Am9 | | 1: sit | E4 (2) | — | — |
| 7–8 | 2 | Am9 | | 2: bow | C4 (2) | — | — |
| 9 | 1 | Am9 | **foot** (9) | 3: arm | B3 (1) | G5 (2, rings 9–10) | E4 (2, held 9–10) |
| 10 | 1 | Am9 | | 3: arm | C4 (1) | *(ringing G5)* | *(held E4)* |
| 11–12 | 2 | Am9 | | 4: fold (eyes shut) | A3 (2, soft) | — | — |
| 13–14 | 2 | Fmaj7 | | 5: hands (2nd 12) | C4 (2) | A4 (2) | — |
| 15–16 | 2 | Fmaj7 | | 6: up | F4 (2) | — | — |
| 17 | 1 | Fmaj7 | **foot** (17) | 7: run | E4 (1) | C5 (2, rings 17–18) | A3 (2, held 17–18) |
| 18 | 1 | Fmaj7 | | 7: run | C4 (1) | *(ringing C5)* | *(held A3)* |
| 19–20 | 2 | Fmaj7 | | 8: run | A4 (2) | — | — |
| 21–22 | 2 | Fmaj7 | | 9: low | F4 (2) | C5 (2) | — |
| 23 | 1 | Fmaj7 | | 10: jump (airborne) | C5 (1) | — | — |
| 24 | 1 | Fmaj7 | | 10: jump (peak) | E5 (1) | — | — |
| 25–26 | 2 | D6/9 | **foot** (25) | 11: **LAND** (3rd 12) | A4 (2, strong) | D5 (2, strong) | D4 (4, held 25–28) |
| 27–28 | 2 | D6/9 | | 12: on | F#4 (2) | B4 (2) | *(held D4)* |
| 29–30 | 2 | D6/9 | | 13: arms up | B4 (2) | F#5 (2) | — |
| 31–32 | 2 | D6/9 | | 14: leg flick back | A4 (2) | — | — |
| 33 | 1 | D6/9 | **foot** (33) | 15: spin | F#4 (1) | D5 (2, rings 33–34) | D4 (2, held 33–34) |
| 34 | 1 | D6/9 | | 15: spin | A4 (1) | *(ringing D5)* | *(held D4)* |
| 35 | 1 | D6/9 | | 16: spin | B4 (1) | D5 (1) | B3 (1) |
| 36 | 1 | D6/9 | | 16: stop, hand out | E5 (1, stage fade) | — | A3 (1, stage fade) |

- **Wrist caught vs empty hand (`35–36`):** In `alone` (and `together_empty`), chime drops out on `36` and there is no horn on `35–36`; the viola steps `B4 (35) → E5 (36, fade)` and stops unanswered high in empty air. In `together_wrist`, Noor’s horn steps warmly down `D4 (33–34) → B3 (35) → A3 (36, held fade)` directly beneath the viola’s `E5`, locking his outstretched hand into a deep, resonant `A3–E5` open twelfth.
- **Key moments:**
  - *Pulses 1–4 (`foot, two`):* Noor’s bare foot lands on `1`; a single chime bar strikes **`E5`** (catching Noor’s closing `E4` from Chapter 3 an octave higher) and rings across `1–4` while the viola waits completely silent. In `together`, Noor’s horn anchors a quiet `A3` (`1–2`) beneath the chime.
  - *Pulses 11–12 (`fold`):* The chime bars fall silent; the viola settles softly onto its lower `A3` (`loudness 0.72`), closing down into dark stillness before tipping onto his hands on `13`.
  - *Pulses 23–26 (`jump` and `LAND`):* Chime bars disappear on `23–24` while the viola leaps weightlessly upward `C5 (23) → E5 (24)`. On pulse `25` (`LAND`), the viola plunges a fifth onto a strong singing **`A4`**, the chime strikes **`D5`**, Noor’s bare foot slaps the boards, and in `together` Noor’s horn arrives on **`D4`** (held through `28`) — a radiant, unmistakable open-fifth meeting (`D4–A4–D5`).
  - *Pulses 35–36:* Rising spin `B4 → E5`, hanging bare alone or caught by horn `B3 → A3`.
- **Loop (`36 → 1`) and stage ending:** In `loop`, pulse `36` (`E5`, no fade-out) flows directly into pulse `1`’s bare foot and `E5` chime bar, turning the high `E5` into a seamless pivot across `D6/9 → Am9`. On stage, `E5` fades naturally into the hall (alone) or holds warmly over horn `A3` (together).
- **Run from the top (`top-mooring-piet`) and handoff to Ebb:** Noor’s half ends at `66.8956 s` on `E4` (`G6/9`). Pulse `1` immediately answers her `E4` with the `E5` chime bar, bare foot, and horn `A3` on `Am9` — keeping `E` ringing straight across the seam before Piet’s viola enters on that exact `E4` at pulse `5`. At the end, the `A3–E5` open twelfth (or the 625-pulse `G6/9` coda) hands `A` straight to Ebb’s opening voice (`A5–G5` in `Am9`).

#### Version P — Remade Variation (`mooring-piet-remade-P`)
Completely new tune (rising from low `A3` through `E4–G4` instead of descending `E4–C4–B3–A3`, climbing into `F4–A4–C5` on `Fmaj7`, dropping to solitary root `D4` on `25`, then unfolding into a broad, aching `2/3`-speed ending over `29–36` that stops bare on `D5`). Falling rope (`rope.mp3`) strikes on pulse `1`; chime bar enters quietly a pulse late (`2`) answering the rope’s ripple.

| Pulses | Len | Chord | Speed | His Count & Action | Viola (Remade Lead) | Chime Bars (Remade) |
|---|---|---|---|---|---|---|
| 1 | 1 | Am9 | 1× | (rope falls) | — | — |
| 2–4 | 3 | Am9 | 1× | (two) listening | — | A4 (3, rings 2–4) |
| 5–6 | 2 | Am9 | 1× | 1: sit | A3 (2) | — |
| 7–8 | 2 | Am9 | 1× | 2: bow | E4 (2) | C5 (2) |
| 9–10 | 2 | Am9 | 1× | 3: arm | G4 (2) | — |
| 11–12 | 2 | Am9 | 1× | 4: fold | E4 (2, soft) | — |
| 13–14 | 2 | Fmaj7 | 1× | 5: hands | F4 (2) | C5 (2) |
| 15 | 1 | Fmaj7 | 1× | 6: up | A4 (1) | — |
| 16 | 1 | Fmaj7 | 1× | 6: up | C5 (1) | — |
| 17–18 | 2 | Fmaj7 | 1× | 7: run | A4 (2) | E5 (2) |
| 19–20 | 2 | Fmaj7 | 1× | 8: run | E4 (2) | — |
| 21–22 | 2 | Fmaj7 | 1× | 9: low | C4 (2) | A4 (2) |
| 23–24 | 2 | Fmaj7 | 1× | 10: jump | A4 (2) | — |
| 25–26 | 2 | D6/9 | 1× | 11: **LAND** | D4 (2, strong) | A4 (2, strong) |
| 27–28 | 2 | D6/9 | 1× | 12: on | E4 (2) | — |
| 29–30 | 2 | D6/9 | **2/3×** | 13: arms up (`1.2 s`) | F#4 (2) | D5 (2) |
| 31–32 | 2 | D6/9 | **2/3×** | 14: leg flick (`1.2 s`) | B4 (2) | — |
| 33–34 | 2 | D6/9 | **2/3×** | 15: spin (`1.2 s`) | A4 (2) | D5 (2) |
| 35 | 1 | D6/9 | **2/3×** | 16: spin (`0.6 s`) | F#4 (1) | B4 (1) |
| 36 | 1 | D6/9 | **2/3×** | 16: stop, hand empty | D5 (1, stage fade) | — |

- **Memory failure (`setMemory` drop order in P):**
  - *Drops first (`keep 0.28–0.56`):* off-beat 1-pulse passing steps in the viola (`C4` at 10, `C4` at 18, `A4` at 34, `B3` at 9, `E5` at 24) and inner chime points (`D5` at 35, `B4` at 27, `G5` at 9, `C5` at 21, `C5` at 17).
  - *Drops next (`keep 0.60–0.88`):* mid-phrase motion (`C4` at 7, `F4` at 15, `A4` at 19, `F4` at 21, `F#4` at 27, `A4` at 31, `C5` at 23, `B4` at 35) and structural chimes (`F#5` at 29, `A4` at 13).
  - *Never drops (`keep >= 0.95`):* the five structural anchors a dancer counts from — chime `E5` (1), viola `E4` (5, sit), `A3` (11, fold), `C4` (13, hands), **`A4` + chime `D5` (25, LAND)**, `B4` (29, arms), and `E5` (36, hand out).

---

### Version Q — *The Weight of the Floor*
**Lead:** Remade single-player solo **viola** (`F3–B4`) — earthier, darker on its C and G strings, carved out by wider deliberate silences.  
**New colour:** **Thumb-plucked acoustic pit cello** (`D2–D3`) — a warm, dark, fleshy wooden bass throb played over the fingerboard (never heard in Chapters 1–3). It acts as physical floor gravity: steady under his steps, vanishing on pulse `12` (`fold`) and completely vanishing on pulses `23–24` (`jump` in mid-air) so that when it slams back on deep `D2` at pulse `25`, the listener feels his weight hit the hall floor.  
**Harmony (36 pulses):** `Am9 (1–12) | Fmaj7 (13–24) | D6/9 (25–30) | G6/9 (31–36)` — visits **all four chords** of the piece by splitting the third twelve into `6 + 6`, so landing sits in grounded `D6/9` and turning back toward her lifts into bright open `G6/9`.  
**The other 12 pulses (keeping 625):** In the full 625-pulse piece, `D6/9` and `G6/9` expand from `6 + 6` back out to their full `12 + 12`, restoring all 48 pulses of Piet’s phrase (`312` half, `625` whole).

#### Version Q — Certain (`alone` / `loop`) & Together (`together_wrist`)

| Pulses | Len | Chord | Her Foot | His Count & Action | Viola (Lead) | Plucked Cello | Horn (`together_wrist`) |
|---|---|---|---|---|---|---|---|
| 1–2 | 2 | Am9 | **foot** (1) | (foot) listening | — | A2 (2) | E4 (2) |
| 3–4 | 2 | Am9 | | (two) empty hall | — | — | — |
| 5–6 | 2 | Am9 | | 1: sit | A3 (2) | A2 (2) | — |
| 7 | 1 | Am9 | | 2: bow | C4 (1) | E2 (2, rings 7–8) | — |
| 8 | 1 | Am9 | | 2: bow | G3 (1) | *(ringing E2)* | — |
| 9–10 | 2 | Am9 | **foot** (9) | 3: arm | E4 (2) | A2 (2) | A3 (2) |
| 11 | 1 | Am9 | | 4: fold | B3 (1, soft) | E2 (1, soft) | — |
| 12 | 1 | Am9 | | 4: fold (total dark) | — | — | — |
| 13–14 | 2 | Fmaj7 | | 5: hands (2nd 12) | A3 (2) | F2 (2) | — |
| 15–16 | 2 | Fmaj7 | | 6: up | C4 (2) | C3 (2) | — |
| 17 | 1 | Fmaj7 | **foot** (17) | 7: run | F4 (1) | A2 (2, rings 17–18) | C4 (2, held 17–18) |
| 18 | 1 | Fmaj7 | | 7: run | E4 (1) | *(ringing A2)* | *(held C4)* |
| 19–20 | 2 | Fmaj7 | | 8: run | C4 (2) | F2 (2) | — |
| 21–22 | 2 | Fmaj7 | | 9: low | A3 (2) | C3 (2) | — |
| 23 | 1 | Fmaj7 | | 10: jump (no floor!) | E4 (1) | — | — |
| 24 | 1 | Fmaj7 | | 10: jump (peak) | A4 (1) | — | — |
| 25–26 | 2 | D6/9 | **foot** (25) | 11: **LAND** (3rd 12) | F#4 (2, strong) | D2 (2, strong) | D4 (2, strong) |
| 27–28 | 2 | D6/9 | | 12: on | E4 (2) | A2 (2) | A3 (2) |
| 29–30 | 2 | D6/9 | | 13: arms up | A4 (2) | D3 (2) | — |
| 31–32 | 2 | G6/9 | | 14: leg flick back | G4 (2) | G2 (2) | — |
| 33 | 1 | G6/9 | **foot** (33) | 15: spin | E4 (1) | B2 (2, rings 33–34) | B3 (2, held 33–34) |
| 34 | 1 | G6/9 | | 15: spin | G4 (1) | *(ringing B2)* | *(held B3)* |
| 35 | 1 | G6/9 | | 16: spin | A4 (1) | *(alone: — / loop & wrist: D3 [1])* | D4 (1) |
| 36 | 1 | G6/9 | | 16: stop, hand out | B4 (1, stage fade) | *(alone: — / loop & wrist: G2 [1])* | G3 (1, stage fade) |

- **Wrist caught vs empty hand (`35–36`):** In `alone` (and `together_empty`), both the cello and the horn fall completely silent after pulse `34`; the viola spins up `A4 (35) → B4 (36, fade)` floating weightlessly with no floor beneath him. In `together_wrist`, Noor’s horn steps firmly `B3 (33–34) → D4 (35) → G3 (36, held fade)` while the cello walks `D3 (35) → G2 (36)`, planting a warm, solid `G2–G3–B4` grip directly under his reaching hand.
- **Key moments:**
  - *Pulses 1–4 (`foot, two`):* Bare foot (`1`) + deep wooden cello `A2` (`1–2`), plus horn `E4` (`1–2`) in `together`, followed by **two pulses (`3–4`) of stark hall silence** while he counts two.
  - *Pulses 11–12 (`fold`):* Soft `B3` + `E2` on `11`, then **complete silence in every instrument on pulse `12`** — the sudden dark of his folded arms.
  - *Pulses 23–26 (`jump` and `LAND`):* On `23–24`, the plucked cello **drops out completely** — the floor vanishes under the viola’s open-fifth leap `E4 (23) → A4 (24)`. On pulse `25` (`LAND`), everything locks on the same downbeat: deep cello **`D2`**, bare foot, viola **`F#4`**, and Noor’s horn **`D4`** — a huge, glowing `D2–D4–F#4` triad that resolves calmly on `27–28` (`A2–A3–E4`).
  - *Pulses 35–36:* Rising `A4 → B4` over `G6/9` — unsupported alone, caught cleanly by `G2–G3` together.
- **Loop (`36 → 1`) and stage ending:** In `loop`, cello walks `D3 (35) → G2 (36)` directly into `A2 (1)` alongside the bare foot (`G6/9 → Am9`), giving the learning rounds a crisp, danceable turn-around without hesitation. On stage, pulse `36` holds and breathes out.
- **Run from the top (`top-mooring-piet`) and handoff to Ebb:** Noor ends at `66.8956 s` on `E4` (`G6/9`). On pulse `1`, her horn immediately **re-strikes that exact `E4`** right over her bare foot and the deep plucked cello **`A2`** (`Am9`), binding her last note directly to his first pulse before dropping into silence for pulses `3–4`. At the end, `G6/9` (`G2–G3–B4`) turns into Ebb’s `Am9` (`A`) along the exact `G6/9 → Am9` seam used everywhere in the piece.

#### Version Q — Remade Variation (`mooring-piet-remade-Q`)
Completely new tune: opens high on the viola’s A-string (`E4–G4–C4–A3`) instead of low `A3`, drops all the way down to the dark C-string `F3` crouch (`21–22`), lands heavily on low `A3` over `D2` (`25`), and opens out across the `2/3`-speed final eight pulses (`29–36`) into a tender solitary climb ending bare on **`A4`** (the piece’s own tonic, unanswered). Falling rope lands on pulse `1`; plucked cello answers quietly on pulse `3` (`E2`) as the trailing coils settle.

| Pulses | Len | Chord | Speed | His Count & Action | Viola (Remade Lead) | Plucked Cello (Remade) |
|---|---|---|---|---|---|---|
| 1–2 | 2 | Am9 | 1× | (rope falls) | — | — |
| 3–4 | 2 | Am9 | 1× | (two) coils settle | — | E2 (2) |
| 5–6 | 2 | Am9 | 1× | 1: sit | E4 (2) | A2 (2) |
| 7–8 | 2 | Am9 | 1× | 2: bow | G4 (2) | C3 (2) |
| 9–10 | 2 | Am9 | 1× | 3: arm | C4 (2) | A2 (2) |
| 11 | 1 | Am9 | 1× | 4: fold | A3 (2, soft, 11–12) | E2 (1, soft) |
| 12 | 1 | Am9 | 1× | 4: fold | *(held A3)* | — |
| 13–14 | 2 | Fmaj7 | 1× | 5: hands | C4 (2) | F2 (2) |
| 15 | 1 | Fmaj7 | 1× | 6: up | E4 (1) | A2 (1) |
| 16 | 1 | Fmaj7 | 1× | 6: up | A4 (1) | F2 (1) |
| 17–18 | 2 | Fmaj7 | 1× | 7: run | F4 (2) | C3 (2) |
| 19–20 | 2 | Fmaj7 | 1× | 8: run | C4 (2) | A2 (2) |
| 21–22 | 2 | Fmaj7 | 1× | 9: low (deep) | F3 (2) | C3 (2) |
| 23–24 | 2 | Fmaj7 | 1× | 10: jump (no floor!) | C4 (2) | — |
| 25–26 | 2 | D6/9 | 1× | 11: **LAND** | A3 (2, strong) | D2 (2, strong) |
| 27–28 | 2 | D6/9 | 1× | 12: on | F#4 (2) | D3 (2) |
| 29–30 | 2 | D6/9 | **2/3×** | 13: arms up (`1.2 s`) | E4 (2) | B2 (2) |
| 31–32 | 2 | G6/9 | **2/3×** | 14: leg flick (`1.2 s`) | D4 (2) | G2 (2) |
| 33–34 | 2 | G6/9 | **2/3×** | 15: spin (`1.2 s`) | G4 (2) | B2 (2) |
| 35 | 1 | G6/9 | **2/3×** | 16: spin (`0.6 s`) | E4 (1) | — |
| 36 | 1 | G6/9 | **2/3×** | 16: stop, hand empty | A4 (1, stage fade) | — |

- **Memory failure (`setMemory` drop order in Q):**
  - *Drops first (`keep 0.30–0.58`):* cello off-beat walking fifths (`E2` at 11, `D3` at 35, `E2` at 7, `F2` at 19, `B2` at 33, `C3` at 15, `A2` at 27) and quick viola connecting pulses (`E4` at 18, `G4` at 34, `G3` at 8, `E4` at 33, `A4` at 24, `F4` at 17).
  - *Drops next (`keep 0.62–0.92`):* mid-phrase steps (`C4` at 7, `A4` at 35, `E4` at 23, `C4` at 19, `C4` at 15, `E4` at 27, `G4` at 31, `E4` at 9, `A3` at 21) and secondary cello roots (`A2` at 9, `G2` at 31, `D3` at 29, `A2` at 5).
  - *Never drops (`keep >= 0.95`):* cello `A2` (1, foot), viola `A3` (5, sit), `B3` (11, fold), viola `A3` + cello `F2` (13, hands), **viola `F#4` + cello `D2` (25, LAND)**, viola `A4` (29, arms), and viola `B4` (36, hand out).

---

### Version R — *Hands Behind His Back*
**Lead (new instrument taking Piet’s line):** **Fingerpicked nylon-string acoustic guitar** (`G2–B4`, thumb bass and treble melody inside one pair of hands — an intimate, solitary solo colour never heard in Chapters 1–3).  
**Companion:** **Quiet bowed solo viola** (`C4–B4`), hushed and sparse — breathing only at three structural hinges (`11–12` fold, `17–18` foot, `25–26` landing, plus `36` wrist).  
**What the story loses when guitar takes his line:** In `story/bible.md`, `score/README.md`, and `score/score.js` (`VOICES[3]`), the viola is Piet’s own voice among the seven players of the pit band; every dancer owns one chair. Giving Piet’s melody to a guitar means the viola never leads any chapter of the game (it stays an inner accompaniment voice in Laying Out, Herring remade, and here), and `story/bible.md` ("Piet’s is the viola, in fours") plus `score/README.md` and `score/score.js` (`VOICES[3]`) would have to be revised — or framed as the viola player putting down the bow to double on pit guitar while only touching the viola at the landing.  
**Harmony (36 pulses):** `Am9 (1–12) | D6/9 (13–24) | G6/9 (25–36)` — skips `Fmaj7` so tipping onto his hands (`13`) steps straight from dark `Am9` into open `D6/9` daylight, and landing (`25`) arrives directly in open `G6/9`.  
**The other 12 pulses (keeping 625):** In the 625-pulse whole tune, **`Fmaj7`** is restored as 12 pulses between `Am9` and `D6/9`, where Noor’s horn recalls her lean while Piet stays folded listening (`48` pulses total, preserving `625`).

#### Version R — Certain (`alone` / `loop`) & Together (`together_wrist`)

| Pulses | Len | Chord | Her Foot | His Count & Action | Guitar Lead | Guitar Thumb Bass | Quiet Viola | Horn (`together_wrist`) |
|---|---|---|---|---|---|---|---|---|
| 1 | 1 | Am9 | **foot** (1) | (foot) listening | — | — | — | E4 (2, held 1–2) |
| 2 | 1 | Am9 | | (foot) count one | — | A2 (1) | — | *(held E4)* |
| 3 | 1 | Am9 | | (two) count two | — | E3 (1) | — | — |
| 4 | 1 | Am9 | | (two) breath | — | — | — | — |
| 5–6 | 2 | Am9 | | 1: sit | E4 (2) | A2 (2) | — | — |
| 7 | 1 | Am9 | | 2: bow | C4 (1) | E3 (2, 7–8) | — | — |
| 8 | 1 | Am9 | | 2: bow | B3 (1) | *(ringing E3)* | — | — |
| 9–10 | 2 | Am9 | **foot** (9) | 3: arm | A3 (2) | A2 (2) | — | E4 (2) |
| 11 | 1 | Am9 | | 4: fold | C4 (1, soft) | A2 (1, soft) | E4 (2, soft 11–12) | — |
| 12 | 1 | Am9 | | 4: fold (dark) | — | — | *(held E4)* | — |
| 13–14 | 2 | D6/9 | | 5: hands (2nd 12) | F#4 (2) | D3 (2) | — | — |
| 15 | 1 | D6/9 | | 6: up | A4 (1) | D3 (2, 15–16) | — | — |
| 16 | 1 | D6/9 | | 6: up | F#4 (1) | *(ringing D3)* | — | — |
| 17–18 | 2 | D6/9 | **foot** (17) | 7: run | D4 (2) | A2 (2) | A4 (2, soft) | D4 (2) |
| 19 | 1 | D6/9 | | 8: run | E4 (1) | A2 (2, 19–20) | — | — |
| 20 | 1 | D6/9 | | 8: run | F#4 (1) | *(ringing A2)* | — | — |
| 21–22 | 2 | D6/9 | | 9: low | D4 (2) | D3 (2) | — | — |
| 23 | 1 | D6/9 | | 10: jump (no bass) | F#4 (1) | — | — | — |
| 24 | 1 | D6/9 | | 10: jump (peak) | A4 (1) | — | — | — |
| 25–26 | 2 | G6/9 | **foot** (25) | 11: **LAND** (3rd 12) | D4 (2, strong) | G2 (2, strong) | B4 (2, swell) | G4 (2, strong) |
| 27–28 | 2 | G6/9 | | 12: on | E4 (2) | B2 (2) | — | — |
| 29–30 | 2 | G6/9 | | 13: arms up | B4 (2) | G2 (2) | — | — |
| 31–32 | 2 | G6/9 | | 14: leg flick back | G4 (2) | D3 (2) | — | — |
| 33 | 1 | G6/9 | **foot** (33) | 15: spin | E4 (1) | B2 (2, 33–34) | — | B3 (2, held 33–34) |
| 34 | 1 | G6/9 | | 15: spin | G4 (1) | *(ringing B2)* | — | *(held B3)* |
| 35 | 1 | G6/9 | | 16: spin | A4 (1) | *(alone: — / loop & wrist: D3 [1])* | — | D4 (1) |
| 36 | 1 | G6/9 | | 16: stop, hand out | B4 (1, stage fade) | *(alone: — / loop & wrist: G2 [1])* | *(wrist: D4 [1])* | G4 (1, stage fade) |

- **Wrist caught vs empty hand (`35–36`):** In `alone` (and `together_empty`), guitar thumb bass, viola, and horn are all silent after pulse `34`, leaving the nylon treble string’s `B4` ringing alone in mid-air. In `together_wrist`, Noor’s horn steps `D4 (35) → G4 (36, held fade)`, the quiet viola enters on `D4 (36, held fade)`, and guitar bass locks `D3 (35) → G2 (36)`, turning his bare `B4` into a glowing open `G2–D4–G4–B4` hold.
- **Key moments:**
  - *Pulses 1–4 (`foot, two`):* Bare foot on `1` (with horn `E4` in `together`); the guitarist’s own thumb quietly plucks `A2 (2) → E3 (3)` and rests on `4` — counting his own two in the dark before entering on `E4` at pulse `5`.
  - *Pulses 11–12 (`fold`):* Guitar pauses completely on `12` while the quiet bowed viola enters for the first time with a soft sustained `E4` across `11–12`.
  - *Pulses 23–26 (`jump` and `LAND`):* Guitar thumb drops out on `23–24` while exposed treble strings climb `F#4 (23) → A4 (24)`. On pulse `25` (`LAND`), guitar drops a fifth to `D4` over open `G2`, the viola swells warmly onto `B4`, the bare foot lands, and Noor’s horn meets them cleanly on `G4` (`G2–D4–G4–B4`).
  - *Pulses 35–36:* Fretted treble `A4 → B4`, bare alone or held by `G2–D4–G4`.
- **Loop (`36 → 1`) and stage ending:** In `loop`, thumb bass `D3 (35) → G2 (36)` resolves naturally across `G6/9 → Am9` into the bare foot on `1` and `A2` on `2`. On stage, treble `B4` rings naturally into the hall (alone) or blends into horn `G4` + viola `D4` (together).
- **Run from the top (`top-mooring-piet`) and handoff to Ebb:** Noor’s closing `E4` (`G6/9`, `66.8956 s`) flows straight into her bare foot and horn `E4` on pulse `1`, answered immediately by the intimate guitar thumb `A2–E3` and guitar melody starting on `E4` (inverting Noor’s rising `A3–E4–G4` into a descending `E4–C4–B3–A3`). At the end, `G6/9` resolves directly into Ebb’s `Am9`.

#### Version R — Remade Variation (`mooring-piet-remade-R`)
Completely new rising fingerpicked tune (`A3–C4–E4–G4–E4` on `Am9`, open triad climb `A3–D4–F#4–B4–A4` on `D6/9`, grounded `G4–B4` landing on `G6/9`, then a gentle `2/3`-speed circling tune `E4–G4–D4–G4–E4` stopping bare on `E4`, echoing Noor’s pitch from across the empty stage). Falling rope lands on pulse `1`; guitar thumb answers softly on `3–4` (`E3 → A2`).

| Pulses | Len | Chord | Speed | His Count & Action | Guitar Remade Lead | Guitar Bass (Remade) | Quiet Viola (Remade) |
|---|---|---|---|---|---|---|---|
| 1–2 | 2 | Am9 | 1× | (rope falls) | — | — | — |
| 3 | 1 | Am9 | 1× | (two) coils settle | — | E3 (1) | — |
| 4 | 1 | Am9 | 1× | (two) breath | — | A2 (1) | — |
| 5 | 1 | Am9 | 1× | 1: sit | A3 (1) | A2 (2, 5–6) | — |
| 6 | 1 | Am9 | 1× | 1: sit | C4 (1) | *(ringing A2)* | — |
| 7–8 | 2 | Am9 | 1× | 2: bow | E4 (2) | A2 (2) | — |
| 9–10 | 2 | Am9 | 1× | 3: arm | G4 (2) | E3 (2) | — |
| 11–12 | 2 | Am9 | 1× | 4: fold | E4 (2, soft) | A2 (2, soft) | C4 (2, soft) |
| 13–14 | 2 | D6/9 | 1× | 5: hands | A3 (2) | D3 (2) | — |
| 15 | 1 | D6/9 | 1× | 6: up | D4 (1) | D3 (2, 15–16) | — |
| 16 | 1 | D6/9 | 1× | 6: up | F#4 (1) | *(ringing D3)* | — |
| 17–18 | 2 | D6/9 | 1× | 7: run | B4 (2) | D3 (2) | — |
| 19–20 | 2 | D6/9 | 1× | 8: run | A4 (2) | D3 (2) | — |
| 21–22 | 2 | D6/9 | 1× | 9: low | E4 (2) | A2 (2) | — |
| 23–24 | 2 | D6/9 | 1× | 10: jump (no bass) | B4 (2) | — | — |
| 25–26 | 2 | G6/9 | 1× | 11: **LAND** | G4 (2, strong) | G2 (2, strong) | D4 (2, swell) |
| 27–28 | 2 | G6/9 | 1× | 12: on | B4 (2) | G2 (2) | — |
| 29–30 | 2 | G6/9 | **2/3×** | 13: arms up (`1.2 s`) | E4 (2) | B2 (2) | — |
| 31–32 | 2 | G6/9 | **2/3×** | 14: leg flick (`1.2 s`) | G4 (2) | D3 (2) | — |
| 33–34 | 2 | G6/9 | **2/3×** | 15: spin (`1.2 s`) | D4 (2) | G2 (2) | — |
| 35 | 1 | G6/9 | **2/3×** | 16: spin (`0.6 s`) | G4 (1) | — | — |
| 36 | 1 | G6/9 | **2/3×** | 16: stop, hand empty | E4 (1, stage fade) | — | — |

- **Memory failure (`setMemory` drop order in R):**
  - *Drops first (`keep 0.28–0.56`):* off-beat thumb bass pulses (`A2` at 11, `D3` at 35, `A2` at 19, `E3` at 7, `D3` at 15, `B2` at 33, `E3` at 3, `B2` at 27, `D3` at 21, `A2` at 17), quiet viola `A4` at 17, and fast treble passing notes (`G4` at 34, `F#4` at 16, `B3` at 8, `F#4` at 20, `E4` at 19, `E4` at 33, `A4` at 24).
  - *Drops next (`keep 0.58–0.92`):* secondary treble & bass steps (`C4` at 7, `F#4` at 23, `A4` at 35, `A4` at 15, `E4` at 27, `G4` at 31, `D4` at 17, `D4` at 21, `A3` at 9, `C4` at 11, viola `E4` at 11, thumb `A2` at 5).
  - *Never drops (`keep >= 0.95`):* guitar thumb `A2` (2), melody `E4` (5, sit), melody `F#4` + bass `D3` (13, hands), **melody `D4` + bass `G2` + viola `B4` (25, LAND)**, melody `B4` (29, arms), and melody `B4` (36, hand out).

---

## 3. The Sketches as Sound

All nine musical sketches live in `out4/sketch/` and are rendered strictly from `out4/versions.json` by `out4/sketch/render_mooring4.py` (which imports `out4/sketch/instruments4.py`).

### Main Comparison Sketches (`mooring-piet-P.mp3`, `-Q.mp3`, `-R.mp3`, `81.5 s` each)
Every version follows the exact comparison layout requested:

| From | Ends (danced) | What plays |
|---|---|---|
| `0:00.0` | `0:14.4` (+ tail) | His half alone on the stage (`alone`), no foot, no horn, empty-hand ending on pulse 36 |
| `0:20.0` | `0:34.4` (+ tail) | The same with Noor (`together_wrist`): her bare foot (`1, 9, 17, 25, 33`), the French horn, and her hand catching his wrist on `35–36` |
| `0:40.0` | `1:08.8` (+ tail) | Twice round without a break (`loop × 2`, `72` pulses = `28.8 s`, join `36 → 1` at `0:54.4`), as in the learning rounds |
| `1:12.0` | `1:18.4` (+ tail) | Pulses `1` to `12` at learning speed (`rate = 0.75`, `0.5333 s`/pulse = `6.4 s`, exact pitch preserved, bare foot on `1` and `9`) |

### Remade Sketches (`mooring-piet-remade-P.mp3`, `-Q.mp3`, `-R.mp3`, `19.5 s` each)
- `0:00.0`: Pulse `1` — falling braided rope (`rope.mp3`), no introduction.
- `0:00.0` to `0:11.2`: Pulses `1–28` at full speed (`0.4 s`/pulse).
- `0:11.2` to `0:16.0`: Pulses `29–36` at `2/3` speed (`0.6 s`/pulse = `4.8 s`), ending on pulse `36` (`15.4 s` onset, `16.0 s` end + natural hall fade), hand empty.

### Piece So Far (`piece-so-far-4-P.mp3`, `-Q.mp3`, `-R.mp3`, `85.9 s` each)
`now4/ref-from-the-top-to-the-end-of-her-half.f32` is preserved verbatim from `0:00` through `72.0 s` (including Noor’s natural hall tail past pulse 170), and Piet’s half (`together_wrist`, calibrated within `0.06 dB` of Noor’s section RMS in the same room) is added straight on without a break at pulse 170:
- `0:00.06`: Laying Out
- `0:17.6`: Rise and Herring
- `0:47.70`: Mooring — Noor’s half (French horn + organ posts)
- **`1:06.90` (`66.8956 s`):** Mooring — Piet’s half begins straight on with Noor’s bare foot on pulse `1`, reaching pulse `36` at `1:21.30` and holding the caught-wrist ending cleanly out to `1:25.9`.

### Programs and Relative Paths (runnable from inside `out4/sketch/`)
- `out4/sketch/instruments4.py`: reads `../../repo/design/gemini-music/sketch/render_laying_out_v2.py` (for the band’s room IR, filters, note-frequency helper, and existing `K.synth_viola_note`).
- `out4/sketch/render_instruments4.py`: renders all solo auditions (`instrument-viola.mp3`, `instrument-viola-remade.mp3`, `instrument-chime-bars.mp3`, `instrument-pizz-cello.mp3`, `instrument-guitar.mp3`, `foot.mp3`, `rope.mp3`).
- `out4/sketch/render_mooring4.py`: reads `../versions.json` and `../../now4/ref-from-the-top-to-the-end-of-her-half.f32` and renders all nine musical sketches (`python3 render_mooring4.py`). Uses only `python3`, `numpy`, `scipy`, and `ffmpeg`.

---

## 4. The Band’s Viola Alone, and Each New Instrument Alone

Every instrument was rendered solo (single notes across its working range, then a short phrase mixing 1-, 2-, and 4-pulse notes) and audited by ear before composing.

1. **The band’s existing viola — `out4/sketch/instrument-viola.mp3` (Honest verdict: DOES NOT HOLD solo; needs remaking)**
   - *What I heard:* On sustained middle notes (`C3, G3, D4, A4`), `K.synth_viola_note` has a pleasant warm pad tone, which worked fine tucked quietly under Laying Out and Herring. Exposed at the front on Piet’s phrase (`0:10–0:19`), however, **it fails as a solo voice** for three clear reasons: (a) its `240 ms` cosine swell swallows `1`-pulse (`0.4 s`) and `2`-pulse (`0.8 s`) notes, making athletic steps sound like a slow squeezebox or soft string pad rather than horsehair biting a string; (b) its dual-oscillator `±5`-cent detuning sounds like a chorus/section rather than one player in a small pit; and (c) `E5–G5` turns thin and slightly reedy.
   - **Remade single-player solo viola — `out4/sketch/instrument-viola-remade.mp3`:** Built in `instruments4.py` (`synth_viola_remade_note`) using a single Helmholtz bowed string (zero chorus detuning), bow-point comb weighting (`beta ≈ 0.105`), fast articulated bow attacks (`36 ms` on 1-pulse notes, `56 ms` on 2-pulse notes, `88 ms` on long notes), subtle rosin stick-slip attack scrape and continuous micro-roughness, late-onset single-player vibrato (zero vibrato on 1-pulse notes), and viola spruce/maple wood resonances (`A0 ~232 Hz`, `B1- ~385 Hz`, `B1+ ~505 Hz`, characteristic dark hollow viola dip at `850 Hz`, warm bridge hill at `2250 Hz`).
   - *How near it came:* Dramatically closer to a real solo viola — every short note speaks cleanly right on the pulse, and low `C3–G3` plus mid `D4–A4` have genuine bowed-wood body. Honestly, on long exposed upper notes (`E5–G5`) a real player’s bow-change pressure and left-hand portamento would still carry slightly more human grit than a fixed single-note synth take, though inside the room and beside cello/chime/horn it holds up convincingly. All three versions (P, Q, R) use this remade solo viola.

2. **Classroom wooden-box chime bars — `out4/sketch/instrument-chime-bars.mp3` (used in Version P)**
   - *How it is made:* Pure steel-bar modal model (`1.0`, `2.756`, and `5.404` free-free bar modes with rapid upper-mode decay + soft octave wooden-box resonance, hollow pine-box thump at `420–1350 Hz`, soft rubber-tipped beater transient, fixed wooden-box coloration around `620 Hz`). Fits a small pit band (the percussionist doubles on it beside the marimba) and connects straight to the classroom chime bars in `exercise-book`.
   - *How near it came:* **Very close (strongest of the new builds).** Immediately recognizable as wooden-box steel chime bars rather than marimba or synthesizer; clean, warm, and singing across `C4–G5`.

3. **Thumb-plucked acoustic pit cello — `out4/sketch/instrument-pizz-cello.mp3` (used in Version Q)**
   - *How it is made:* My first waveguide draft sounded too bright and bass-guitar-like on `D2–A2`, so I rebuilt it from scratch as an acoustic modal plucked cello (`synth_pizz_cello_note`): thick fingerpad pluck over the fingerboard (`p_pos ≈ 0.24`), genuine downward pitch relaxation (`+9.5 cents` settling over `42 ms` as string tension releases), steep upper-harmonic damping so bright overtones vanish within `50–110 ms` leaving a round dark woody bloom (`0.52–1.38 s`), fleshy fingerboard thud, and fixed cello body modes (`A0 ~66 Hz`, `B1- ~128 Hz`, `B1+ ~182 Hz`, nasal `620 Hz` dip). Fits a pit band of seven cleanly (the viola player or a pit string double).
   - *How near it came:* **Very close.** Warm, fat, dark wooden acoustic pizzicato with zero electric twang. The only honest limitation is that real stopped high notes (`A3`) have slightly drier wooden knock variance from note to note than a single deterministic modal model, though in Q’s actual `D2–D3` range it sounds genuinely like a real cello in the pit.

4. **Fingerpicked nylon-string acoustic guitar — `out4/sketch/instrument-guitar.mp3` (used in Version R)**
   - *How it is made:* Fractional-delay waveguide with two coupled string polarizations (`0.4 cents` split), warm finger-flesh comb excitation (extra lowpass warming below `155 Hz` so wound nylon bass strings `E2–D3` never twang like steel strings), spruce soundboard resonances (`102, 206, 410 Hz`), and clean fretted damping on treble melody changes.
   - *How near it came:* **Close and genuinely acoustic.** Mid and upper notes (`G3–A4`) sound distinctly like nylon strings under bare fingers; honestly, the very lowest open `E2` alone still shows a faint trace of waveguide uniformity compared to a microphone in front of a wooden soundbox, though in R’s working range (`G2–B4`) it blends warmly into the band’s room.

---

## 5. The Bare Foot and the Falling Rope

### Critique of what the game does today
In `repo/play/src/chapter4-people.js` (`noise4`), the foot uses a falling sine sweep (`128 → 54 Hz` over `0.22 s`) plus two static noise bursts routed straight to `c.destination`, and the rope uses three static bandpass bursts also routed straight to `c.destination`. That creates two problems:
1. A `128 → 54 Hz` sine sweep reads to the ear as a muffled **floor tom / drum**, not a bare sole hitting wooden boards — and it carries a pitched thump that fights low bass notes.
2. Bypassing `score` puts the foot and rope in a dry space outside the band’s room, and ignores the score’s master bus, pause, and mute.

### Design of `out4/sketch/foot.mp3` (Noor’s bare foot)
- **What it should be against the music:** Crisp, physical, flat, and short (`~0.24 s` dry impulse + hall echo). Loud enough to cut unmistakably through the full band on pulses `1, 9, 17, 25, 33` (in the sketches, peak around `-4.3 dBFS`, mixed prominently on pulse `25` where it meets Piet’s landing).
- **Pitch:** **No musical pitch at all — and it must NOT relate to the piece’s chords.** Noor’s foot is a real body in a school hall, not a tuned percussion note; if it carried a fixed pitch (say `A` or `D`), it would sound like a drum and clash on the other chords. Instead, `synth_bare_foot` pairs:
  1. Two micro-staggered flat skin-on-varnished-wood slaps (`0 ms` and `5.5 ms`, `520–4400 Hz`, `7.5–9.5 ms` decay — forefoot and heel landing flat together, separating a bare foot from any heeled shoe or soft sneaker);
  2. Heavily damped broadband hollow floorboard thud (`62–195 Hz` noise + `210–540 Hz` pine board knock, `11–17 ms` decay — dry wood weight with zero ringing drum tone);
  3. Sent into the same school-hall room IR (`ws = 0.30`) so the floor belongs to the same air as the band.

### Design of `out4/sketch/rope.mp3` (Falling 9 m braided rope — remade forms)
- **What it should be against the bare foot:** Softer (`-29.40 LUFS`, **`2.4 dB` quieter in LUFS and `6.1 dB` softer in peak** than `foot.mp3`), duller, heavier-fibrous, and stretched out over **`~0.55 s`** instead of a single crisp snap — because a 9-metre braided hemp rope dropped from waist height does not land all at once.
- **How it is made:** Zero sine-wave pitch. Seven staggered, unevenly spaced dull wood-and-hemp coil impacts across `0.000 s` to `0.495 s` (near coil strikes → heavy middle sag drops at `0.132 s` → trailing coils ripple and flop), layered with a continuous dry braided-hemp slither (`620–2600 Hz`) settling across the varnished floorboards, routed into the same hall IR.

Both `foot.mp3` and `rope.mp3` are generated by the exact same `synth_bare_foot` and `synth_falling_rope` functions used directly inside all nine sketches.

---

## 6. Recommendation, Whole-Piece Colour Map, and Engine Asks

### Which version to put in the game: **Version Q (*The Weight of the Floor*)**
1. **It keeps Piet’s bible instrument (viola) at the front for the first time**, honouring the story’s seven-chair band while delivering a genuine, unmistakable new acoustic colour never heard in Chapters 1–3 (**thumb-plucked acoustic pit cello**).
2. **Gravity is physical in the music itself:** you hear the cello floor hold him up, drop away into total silence on pulse `12` (`fold`), disappear completely while he hangs in mid-air on `23–24` (`jump`), and slam back on deep `D2` at pulse `25` (`LAND`) on the exact millisecond Noor’s bare foot, Noor’s horn `D4`, and Piet’s viola `F#4` lock together.
3. **Harmony and seam:** Visiting all four chords (`Am9 | Fmaj7 | D6/9 [6] | G6/9 [6]`) gives his turn back toward her (`31–36`) a bright lift into `G6/9`, makes the `36 → 1` learning loop effortless, and lets Noor’s closing `E4` at `66.90 s` join directly into her horn re-striking `E4` over the bare foot and cello `A2` (`piece-so-far-4-Q.mp3`).
4. **Remade integrity:** `mooring-piet-remade-Q.mp3` is a genuinely new, haunting tune whose `2/3`-speed ending floats into empty air on the piece’s own tonic `A4`.

**Honest second choice & ranking:** **Version P (*Red and Blue Squares*)** is a strong runner-up — its classroom wooden-box chime bars tie beautifully into `exercise-book`, and its `E5` chime seam at `66.90 s` is striking — though without a low floor it makes the jump-to-landing impact lighter than Q, and withholding `G6/9` leaves the stage form less cyclical. **Version R (*Hands Behind His Back*)** is genuinely intimate and distinct, and cleanly demonstrates a new plucked solo colour, but taking the lead off the viola breaks the story’s chair-per-dancer structure and softens the physical athletic leap compared to Q.

### Updated Whole-Piece Colour Table (Chapters 1–3 Built and Fixed)

| Section (Chapter) | Built / Open | What leads | Heard here for the first time | Held back until later |
|---|---|---|---|---|
| **Laying Out** (Ch 1) | Built | Marimba + First organ + Bass clarinet (brief viola/voice colours) | The wood-and-reed pit foundation (and Ruth’s upright piano on tape only) | Solo clarinet, French horn, solo viola, plucked cello, solo voice, bright second organ |
| **Herring** (Ch 2) | Built | Clarinet (answered by viola in remade) | Singing wooden reed clarinet at the front | French horn, solo foreground viola, plucked cello, wordless voice lead, second organ |
| **Mooring — Noor** (Ch 3) | Built (Version D) | French horn + sparse first-organ posts | Warm brass French horn alone at the front; wide rhythmic space | Solo bowed viola lead, plucked cello (or chime bars), voice lead, second organ |
| **Mooring — Piet** (Ch 4 — **Version Q**) | **This round** | **Remade solo viola + thumb-plucked pit cello** (with Noor’s horn & bare foot in `together`) | **Single-player solo viola leading + thumb-plucked acoustic cello floor** | Wordless voice at the front, dry solo marimba pulse, bright second organ & low pedal hold |
| **Ebb** (Ch 5) | Open | Wordless voice (nines: 5 out, 4 inbreath) + gentle clarinet shadow | Human wordless voice carrying the tune alone | Unaccompanied marimba pulse, bright second organ |
| **Reeds** (Ch 6) | Open | Marimba (continuous pulse, no counts) + dry wood / light viola double | Stripped-back bare rosewood pulse without keyboard pad | Bright second organ + deep held pedal |
| **The Holding** (Ch 7) | Open | Second organ (brighter stop) + deep held pedal, then whole pit gathering | Bright second organ stop & long immovable bass pedal | Soloist’s naked single `A` |
| **The Solo** (End) | Open | Single unadorned `A` (1…25…1 over 625 pulses) | Complete stillness of one pitch across all moving chords | — |

### What Version Q Asks of `score/score.js`, `make-band.py`, and the Game’s Files

1. **`repo/score/samples/make-band.py` & `band-notes.json`:**
   - Replace `K.synth_viola_note` with `synth_viola_remade_note` (from `out4/sketch/instruments4.py`) for Chapter 4’s solo viola, and **exempt `viola` from line 124’s `steps < 4` skip** (`if brights == [1.0] and inst not in ('marimba', 'viola') ...`) so `1`-pulse notes get their crisp `36 ms` bow attack and zero vibrato instead of being sliced from slower sustained takes. Version Q needs **19 viola takes across 12 pitches** (`F3` to `B4`, covering 1-pulse, 2-pulse, and stage-ending fade takes on `A4` and `B4`). *(If Version P is chosen instead: 19 viola takes across 13 pitches `A3–E5`, 7 single-pitch chime-bar takes `A4–G5`, and 2 horn takes `A3` fade + `D4` 4-pulse. If Version R is chosen: 14 guitar pitches / 27 takes, 6 viola takes `C4–B4`, and 1 horn take `G4` fade.)*
   - Add `synth_pizz_cello_note` (`band-pizz`) with **8 single-pitch natural-decay takes** (`D2, E2, F2, G2, A2, B2, C3, D3`, like marimba — tiny byte footprint!).
   - Add **1 new French horn take** (`G3`, MIDI `55`, `fade: 1` for the wrist-caught ending; all 6 other horn takes used by Q — `A3, B3, C4, D4, E4` — are already in `band-notes.json`!).
   - Bake `foot` (3 micro-variations, `0.24 s` each) and `rope` (2 micro-variations, `0.78 s` each) into `band-company.js` (or trigger them inside `score.js` through the shared band room IR and master bus) so `chapter4-people.js` stops bypassing `score` directly to `c.destination`.

2. **`repo/score/score.js` — Stretch, Cues, and `tempoMap`:**
   - Add the Chapter 4 stretch to `STRETCHES`:
     ```js
     'mooring-piet': { id: 'mooring-piet', counts: 18, unit: 2, rate: 1, tail: 0, plan: 'mooring-piet' },
     ```
     (`18` counts = 2 counts of foot/stillness + 16 counts of Piet’s dance = **36 pulses = `14.4 s`**).
   - Add piece-so-far cues:
     - `'top-mooring-piet'`: `stretches: ['laying-out', 'rise', 'herring', 'mooring-noor', 'mooring-piet'], ending: 'mooring-piet'`
     - `'heart-mooring-piet'`: `stretches: ['mooring-piet'], ending: 'mooring-piet'`
   - Fix `mooring-piet-certain`, `mooring-together`, `learn-mooring-piet`, and `mooring-piet-remade` in `CUE_TABLE`:
     - Set `intro: 0`, `length: 36` (loop period `36` pulses, NOT `48`!).
     - Remove the empty `24`-pulse intro (`intro: 2` chords) and replace Laying Out’s organ/bass-clarinet accompaniment with Version Q’s sparse plucked cello + solo viola tables.
     - Use the engine’s existing `tempoMap` support on `mooring-piet-remade`: `tempoMap: [[0, 1], [28, 2 / 3]]` (0-based pulse `28` = 1-based pulse `29`, playing pulses `29–36` in `4.8 s`, total `16.0 s` danced!).
     - Support an ending option (`ending: 'wrist' | 'empty'`) on `mooring-piet-certain` / `mooring-together` so when Noor’s half was remade (rope falls on pulse 1, then she walks in to take his wrist at the end) the cue can play the rope on pulse 1 and still sound the `35–36` wrist catch without duplicating a whole extra cue.

3. **Exact `from` values for every Chapter 4 learning round (`play/src/chapter4-rounds.js` & `chapter4-top.js`):**
   - Today `Round4` inherits `Round.cue(lead)` from `chapter3-phrase.js` line 267: `from: (2 * ((this.c0 || 1) - 1 - lead) + 48) % 48`, which wraps mod `48` and ignores the 4-pulse foot opening before Piet’s count 1.
   - On a **36-pulse** cue starting at 0-based pulse `0` (= 1-based pulse `1`, Noor’s bare foot), Piet’s count `n` (`1..16`) falls at 0-based pulse `2 * (n + 1)` (`4, 6, 8, ..., 34`). Overriding `Round4.cue(lead)` to use:
     ```js
     from: (2 * ((this.c0 || 1) + 1 - lead) + 36) % 36
     ```
     (and changing `% 48` to `% 36` in `HisHeart4`, `chapter4-top.js` line 42) aligns every single learning round squarely onto Noor’s bare foot:

   | Round (`chapter4-rounds.js`) | His counts (`c0`) | Lead-in (`lead`) | 0-based `from` | 1-based pulse landed on | What the player hears before moving |
   |---|---|---|---|---|---|
   | Round 1: `mooring-sit` (classroom, `0.75×`) | `1–4` (`c0 = 1`) | `4` counts (8 pulses) | **`32`** (`cue(0)` idle: `0`) | Pulse **`33`** (foot) | Foot on 33, pulses 33–36, foot on 1, two counts listening (1–4) → sits on pulse 5! |
   | Round 2: `mooring-wait` (Bruno’s plank) | `5–8` (`c0 = 5`) | *(silent)* | — | — | **Keep silent (no music):** see recommendation below. |
   | Round 3: `mooring-leap` (hall, `0.75×`) | `7–12` (`c0 = 7`) | `4` counts (8 pulses) | **`8`** | Pulse **`9`** (foot) | Foot on 9, fold 11–12, hands 13–14, up 15–16 → runs on pulse 17 (her foot!), jumps 23–24, **lands on 25 with her foot**! |
   | Round 4: `mooring-back` (hall, `0.75×`) | `13–16` (`c0 = 13`) | `2` counts (4 pulses) | **`24`** | Pulse **`25`** (foot) | Landing foot on 25 + two counts (25–28) → arms fly up on pulse 29! |
   | Round 5: `mooring-piet` (full, `1.0×`) | `1–16` (`c0 = 1`) | `2` counts (4 pulses) | **`0`** | Pulse **`1`** (foot) | First bare foot on pulse 1 + two counts listening (1–4) → sits on pulse 5! |

4. **Should Round 2 (`mooring-wait`, his counts 5–8 off Bruno’s plank) have music?**
   - **No — keep Round 2 completely silent (plank jump and room air only).** In the story, Piet is folded in the dark of his own arms learning to trust weight and impact strictly by ear from a boy jumping off a wooden plank; stripping the band away for that one round lets the player share his dark focus, and makes the viola and plucked cello returning in Round 3 (`mooring-leap`) hit with real emotional force right before the landing on pulse `25`.

5. **Anything `score.js` cannot do yet:**
   - Currently `writtenChairs` assumes a 4-bar chord cycle of equal bar lengths (`BARS[plan] * 4 = 48`), whereas Piet’s Chapter 4 cue is **36 pulses** (`12 + 12 + 6 + 6` in Q, or `12 + 12 + 12` in P and R). Like `HERRING_REMADE` (`writtenHerringRemade`), Piet’s section wants a dedicated 36-pulse writer (`writtenMooringPiet`) in `score.js` that maps 0-based pulses `0..35` directly, switches cleanly between `alone`, `together`, `loop`, and `remade`, and schedules the baked `foot` / `rope` samples through the shared room bus.
   - `make-band.py` needs the 1-line `viola` exemption on line 124 so short 1-pulse solo viola notes are baked with their crisp attack rather than sliced from longer takes.

---

## Verification (`out4/check.py` Output)

```text
=== 1. VERSIONS.JSON: 36-PULSE SUMS, CHORDS, AND COUNTERPOINT ===
  P.alone          | chime_bars=21+15r=36, viola=32+4r=36                     | chord_err=0 | lead_horn_clash=0 | all_pair_clash=0
  P.loop           | chime_bars=21+15r=36, viola=32+4r=36                     | chord_err=0 | lead_horn_clash=0 | all_pair_clash=0
  P.together_wrist | chime_bars=21+15r=36, horn=14+22r=36, viola=32+4r=36     | chord_err=0 | lead_horn_clash=0 | all_pair_clash=0
  P.together_empty | chime_bars=21+15r=36, horn=12+24r=36, viola=32+4r=36     | chord_err=0 | lead_horn_clash=0 | all_pair_clash=0
  P.remade         | chime_bars=18+18r=36, viola=32+4r=36                     | chord_err=0 | lead_horn_clash=0 | all_pair_clash=0
  Q.alone          | pizz_cello=29+7r=36, viola=31+5r=36                      | chord_err=0 | lead_horn_clash=0 | all_pair_clash=0
  Q.loop           | pizz_cello=31+5r=36, viola=31+5r=36                      | chord_err=0 | lead_horn_clash=0 | all_pair_clash=0
  Q.together_wrist | horn=14+22r=36, pizz_cello=31+5r=36, viola=31+5r=36      | chord_err=0 | lead_horn_clash=0 | all_pair_clash=0
  Q.together_empty | horn=12+24r=36, pizz_cello=29+7r=36, viola=31+5r=36      | chord_err=0 | lead_horn_clash=0 | all_pair_clash=0
  Q.remade         | pizz_cello=29+7r=36, viola=32+4r=36                      | chord_err=0 | lead_horn_clash=0 | all_pair_clash=0
  R.alone          | guitar=31+5r=36, guitar_bass=29+7r=36, viola=6+30r=36    | chord_err=0 | lead_horn_clash=0 | all_pair_clash=0
  R.loop           | guitar=31+5r=36, guitar_bass=31+5r=36, viola=6+30r=36    | chord_err=0 | lead_horn_clash=0 | all_pair_clash=0
  R.together_wrist | guitar=31+5r=36, guitar_bass=31+5r=36, horn=12+24r=36, viola=7+29r=36 | chord_err=0 | lead_horn_clash=0 | all_pair_clash=0
  R.together_empty | guitar=31+5r=36, guitar_bass=29+7r=36, horn=10+26r=36, viola=6+30r=36 | chord_err=0 | lead_horn_clash=0 | all_pair_clash=0
  R.remade         | guitar=32+4r=36, guitar_bass=30+6r=36, viola=4+32r=36    | chord_err=0 | lead_horn_clash=0 | all_pair_clash=0

=== 2. ANSWER.MD PULSE TABLES (MUST SUM TO 36 WITH NO GAPS) ===
  [PASS] Version P — Certain (`alone` / `loop`) & Together (`together_wrist`) | rows=23 | sum=36.0
  [PASS] Version P — Remade Variation (`mooring-piet-remade-P`)     | rows=20 | sum=36.0
  [PASS] Version Q — Certain (`alone` / `loop`) & Together (`together_wrist`) | rows=24 | sum=36.0
  [PASS] Version Q — Remade Variation (`mooring-piet-remade-Q`)     | rows=21 | sum=36.0
  [PASS] Version R — Certain (`alone` / `loop`) & Together (`together_wrist`) | rows=27 | sum=36.0
  [PASS] Version R — Remade Variation (`mooring-piet-remade-R`)     | rows=22 | sum=36.0

=== 3. AUDIO CHECKS: CLIPPING & LOUDNESS VS REF-NOOR-CERTAIN ===
  Reference now4/ref-noor-certain.f32 : -21.00 LUFS (target window: -23.00 to -19.00 LUFS)
  [SFX ] foot.mp3                       | dur=  4.6s | LUFS=-27.00 (-6.00 dB) | peak=0.611 ( -4.28 dBFS) | clipped=0
  [PASS] instrument-chime-bars.mp3      | dur= 20.5s | LUFS=-21.10 (-0.10 dB) | peak=0.330 ( -9.64 dBFS) | clipped=0
  [PASS] instrument-guitar.mp3          | dur= 21.0s | LUFS=-21.10 (-0.10 dB) | peak=0.390 ( -8.17 dBFS) | clipped=0
  [PASS] instrument-pizz-cello.mp3      | dur= 20.5s | LUFS=-21.10 (-0.10 dB) | peak=0.342 ( -9.31 dBFS) | clipped=0
  [PASS] instrument-viola-remade.mp3    | dur= 21.0s | LUFS=-21.00 (+0.00 dB) | peak=0.322 ( -9.84 dBFS) | clipped=0
  [PASS] instrument-viola.mp3           | dur= 21.0s | LUFS=-21.10 (-0.10 dB) | peak=0.361 ( -8.85 dBFS) | clipped=0
  [PASS] mooring-piet-P.mp3             | dur= 81.5s | LUFS=-21.10 (-0.10 dB) | peak=0.436 ( -7.21 dBFS) | clipped=0
  [PASS] mooring-piet-Q.mp3             | dur= 81.5s | LUFS=-21.00 (+0.00 dB) | peak=0.435 ( -7.23 dBFS) | clipped=0
  [PASS] mooring-piet-R.mp3             | dur= 81.5s | LUFS=-21.00 (+0.00 dB) | peak=0.362 ( -8.83 dBFS) | clipped=0
  [PASS] mooring-piet-remade-P.mp3      | dur= 19.5s | LUFS=-21.00 (+0.00 dB) | peak=0.310 (-10.18 dBFS) | clipped=0
  [PASS] mooring-piet-remade-Q.mp3      | dur= 19.5s | LUFS=-21.10 (-0.10 dB) | peak=0.387 ( -8.24 dBFS) | clipped=0
  [PASS] mooring-piet-remade-R.mp3      | dur= 19.5s | LUFS=-21.00 (+0.00 dB) | peak=0.363 ( -8.80 dBFS) | clipped=0
  [PASS] piece-so-far-4-P.mp3           | dur= 85.9s | LUFS=-20.80 (+0.20 dB) | peak=0.415 ( -7.63 dBFS) | clipped=0
         section RMS dB -> Laying Out=-22.83 | Herring=-24.20 | Noor=-22.90 | Piet=-22.85
  [PASS] piece-so-far-4-Q.mp3           | dur= 85.9s | LUFS=-20.90 (+0.10 dB) | peak=0.415 ( -7.63 dBFS) | clipped=0
         section RMS dB -> Laying Out=-22.83 | Herring=-24.20 | Noor=-22.90 | Piet=-22.84
  [PASS] piece-so-far-4-R.mp3           | dur= 85.9s | LUFS=-20.80 (+0.20 dB) | peak=0.440 ( -7.13 dBFS) | clipped=0
         section RMS dB -> Laying Out=-22.83 | Herring=-24.20 | Noor=-22.90 | Piet=-22.84
  [SFX ] rope.mp3                       | dur=  4.6s | LUFS=-29.40 (-8.40 dB) | peak=0.303 (-10.36 dBFS) | clipped=0
  [PASS] SFX balance: rope.mp3 (-29.40 LUFS) is 2.40 dB softer than foot.mp3 (-27.00 LUFS)

=== SUMMARY ===
ALL CHECKS PASSED (0 errors).
```

---

## Audio Files Actually Listened To (in Full)

- **Existing game renders (`now4/`):** `learn-first-four-slow.mp3`, `learn-whole-half-full-speed.mp3`, `stage-piet-certain.mp3`, `stage-together.mp3`, `stage-piet-remade.mp3`, `ref-noor-certain.mp3`, `ref-from-the-top-to-the-end-of-her-half.mp3`.
- **Solo auditions (`out4/sketch/`):** `instrument-viola.mp3`, `instrument-viola-remade.mp3` (listened before and after bridge-sheen refinement), `instrument-chime-bars.mp3` (listened before and after micro-refinement), `instrument-pizz-cello.mp3` (listened to first waveguide draft, rejected as too electric, rebuilt as modal cello, and re-listened in full), `instrument-guitar.mp3` (listened before and after bass-string warming), `foot.mp3` (listened to first drum-like draft, rebuilt without drum sine, and re-listened twice), `rope.mp3` (listened to first draft, rebuilt as 7-coil cascade and softened, and re-listened twice).
- **All nine musical sketches (`out4/sketch/`), listened in full both before and after final foot/balance/guitar-damping polish:** `mooring-piet-P.mp3`, `mooring-piet-remade-P.mp3`, `piece-so-far-4-P.mp3`, `mooring-piet-Q.mp3`, `mooring-piet-remade-Q.mp3`, `piece-so-far-4-Q.mp3`, `mooring-piet-R.mp3`, `mooring-piet-remade-R.mp3`, `piece-so-far-4-R.mp3`.

---

## What I Did Not Do or Am Not Sure Of

1. **Nothing was built into `repo/` or rendered through the browser engine (`render-ws.cjs`):** per the rules of this round, `repo/` and `out/` were left untouched; all sketches were synthesized directly in Python from `out4/versions.json` using the game’s exact band room IR and French horn maker, and `piece-so-far-4-*.mp3` joins directly onto `now4/ref-from-the-top-to-the-end-of-her-half.f32`. Once the developer chooses a version, the engine build will verify exact `setMemory` degradation behaviour live in Web Audio (especially checking how `score.js`’s micro-detuning and drop curve interact with `keep` values on 36 pulses).
2. **Solo viola on the highest exposed notes (`E5–G5`):** `instrument-viola-remade.mp3` is far closer to a real solo viola than the game’s existing `K.synth_viola_note`, especially on short `1`- and `2`-pulse notes, but on long exposed high notes above `D5` a real bow still carries richer bow-hair expression than a synthesized single-note take. Version Q deliberately keeps Piet’s viola in its strongest, most convincing acoustic register (`F3–B4`).
3. **Remade form when Noor’s half was remade (rope on pulse 1 + wrist catch at pulse 36):** `out4/versions.json` captures `alone`, `loop`, `together_wrist`, `together_empty`, and `remade`, and `mooring-piet-P/Q/R.mp3` audition `alone` (`0:00`) beside `together_wrist` (`0:20`). I did not render a separate MP3 specifically for the mixed branch where Noor’s rope falls on pulse 1 and she still walks in to catch Piet’s wrist on pulse 36 — in code, that branch simply combines `rope_pulses: [1]` with the `together_wrist` `35–36` ending.
4. **Live `2/3` speed feel against the chapter’s actual canvas animation:** I checked the exact math (`11.2 s + 4.8 s = 16.0 s`) and listened to all three remade sketches in full, but did not play them side by side with the running game animation in a browser.
