# Chapter Four Music: Mooring, Piet Sorley’s Half — Round Two (Versions S and T)

Round one’s files (`P`, `Q`, `R`, `answer.md`, and all sixteen round-one audio files under `out4/sketch/`) remain untouched and reproduce byte-for-byte. Round two adds **Versions S and T** to `out4/versions.json`, extends `out4/sketch/render_mooring4.py` and `out4/check.py`, and leaves six new sketches under `out4/sketch/`:
- `mooring-piet-S.mp3`, `mooring-piet-remade-S.mp3`, `piece-so-far-4-S.mp3`
- `mooring-piet-T.mp3`, `mooring-piet-remade-T.mp3`, `piece-so-far-4-T.mp3`

Both versions restore the continuous pulse that Laying Out (`62/68` pulses) and Herring (`36/38` pulses) stand on: **35 of 36 pulses** carry a fresh note attack in the unfinished stage forms (`alone`, `together_empty`, `remade`), and **36 of 36 pulses** in `loop` and `together_wrist`. Neither acts out the dance: there is no drop-out for the leap, no low slam on the landing, no dramatic pause on the fold, and no lingering stage hold at the end.

---

## 1. How S and T Differ Structurally

| Aspect | **Version S** (*Additive Cell: Three Against Four*) | **Version T** (*Phased Cycles: Six Against Eight*) |
|---|---|---|
| **Instruments** | Remade solo **viola** + **classroom chime bars** (+ **French horn** in `together`) | Remade solo **viola** + **thumb-plucked pit cello** (+ **French horn** in `together`) |
| **How the pattern is built** | **Additive growth of a 4-pulse viola cell** (`0 → 2 → 2' → 3 → 3' → 4 → 4 → 4' → 3`) over a steady **3-pulse** chime-bar clock | **Two complete cycles of different length running out of phase:** a full **8-pulse** viola figure (`4 + 4`) against a continuous **6-pulse** plucked-cello wave |
| **Harmony (36 pulses)** | `Am9 (1–12) \| Fmaj7 (13–24) \| D6/9 (25–36)` (3 twelves; `G6/9` is the 12-pulse fourth twelve in the 625-pulse whole piece) | `Am9 (1–12) \| Fmaj7 (13–24) \| D6/9 (25–30) \| G6/9 (31–36)` (all 4 chords; `D6/9` and `G6/9` double to `12 + 12` in the 625-pulse whole piece) |
| **Arithmetic at pulse 25 (`LAND`)** | Chime (`3`), viola (`4`), bare foot (`8`), horn (`8`), and chord (`12`) align on beat 1 simultaneously **for the first and only time** (`1 + LCM(3, 4, 8) = 25`) | Plucked cello (`6`), viola’s second four (`25`), bare foot (`8`), horn (`6`), and `D6/9` align on beat 1 simultaneously at `25` |
| **Horn figure (`together`)** | Strict **8-pulse** rising-fifth foot figure (`+0` len 2, `+3` len 1 → `1,4 \| 9,12 \| 17,20 \| 25,28 \| 33,36`) | Strict **6-pulse** falling-fifth pickup-downbeat figure (`+0` len 1, `+5` len 1 → `1 \| 6,7 \| 12,13 \| 18,19 \| 24,25 \| 30,31 \| 36`) |
| **Empty hand vs caught wrist (`35–36`)** | Empty: viola and chime both stop one pulse short on `35`. Wrist: horn lands `A3` (+ chime `D5`) on `36`, completing his missing fourth pulse | Empty: viola ends its cycle on `35` and cello stops one pulse short on `35`. Wrist: cello completes `D3` and horn lands `D4` on `36` |

---

## 2. Version S — *Additive Cell (Three Against Four)*

### The Figures on Their Own, and How They Change

1. **Classroom Chime Bars — 3-pulse rocking clock (`1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34`):**
   - Base 3-pulse cell: **`[High (1), Low (1), Mid (1)]`**, struck quietly on every pulse (`damped=True` so each 150-ppm pulse ticks crisply without cross-chord blur).
   - How it changes at each twelve (one step of voice-leading at a time):
     - `Am9 (1–12)`: **`E5, A4, C5`** (×4) — enters softly on pulse `1` an octave above Noor’s closing `E4`.
     - `Fmaj7 (13–24)`: **`F5, A4, C5`** (×4) — only the top note moves up a semitone (`E5 → F5`).
     - `D6/9 (25–36)`: **`F#5, A4, D5`** (×4) — top note climbs again (`F5 → F#5`) and third rises (`C5 → D5`). On stage alone (`alone` / `together_empty`), the 12th cycle plays `F#5 (34), A4 (35)` and **stops one note short of `D5 (36)`**.

2. **Solo Viola — 4-pulse additive cell (`1 + 2 + 1` singing arch) starting on pulse `5`:**
   - *(Revision note from auditioning:* my first draft of S gave the viola four equal 1-pulse notes `[1+1+1+1]` once full, which sounded square and mechanical against the 1-pulse chime bars by the third bar. Rebuilding the full 4-pulse cell as a vocal **`[1 + 2 + 1]`** arch — short step, singing 2-pulse bloom, short cap — kept the exact same additive count while making the fours immediately hummable and rhythmically alive against the 3-pulse chimes.*)
   - How the cell grows bar by bar (every bar is 4 pulses):
     - **Bar 0 (`1–4`, `Am9`, listening):** `· · · ·` — **0 pulses filled** (viola has not entered yet).
     - **Bar 1 (`5–8`, `Am9`):** `E4—— · ·` — **2 pulses filled** (1 held note; `7–8` still unfilled).
     - **Bar 2 (`9–12`, `Am9`):** `E4 A4 · ·` — **2 pulses filled** (split into a rising fourth `E4 → A4`; **`11–12` fold** sits naturally inside the two pulses not yet added while the chime clock ticks straight through!).
     - **Bar 3 (`13–16`, `Fmaj7`):** `F4 A4—— ·` — **3 pulses filled** (the held middle bloom appears; `16` still open).
     - **Bar 4 (`17–20`, `Fmaj7`):** `F4 C5—— ·` — **3 pulses filled** (the held note shifts up a third `A4 → C5`).
     - **Bar 5 (`21–24`, `Fmaj7`):** `F4 C5—— A4` — **all 4 pulses filled for the first time** (runs straight through `low` and `jump` with zero drop-out).
     - **Bar 6 (`25–28`, `D6/9` — `LCM(3, 4, 8) = 25`):** `F#4 A4—— D5` — **all 4 pulses filled**, arriving on beat 1 of the chime (3), viola (4), bare foot (8), horn (8), and `D6/9` (12) simultaneously.
     - **Bar 7 (`29–32`, `D6/9`):** `F#4 B4—— D5` — **all 4 pulses filled**, one note nudged higher (`A4 → B4`).
     - **Bar 8 (`33–36`, `D6/9`):** `F#4 A4—— [· / D5]` — **cut back to 3 pulses on stage** (stopping one pulse short on `35`; completed by `D5 (36)` in `loop`, or answered on `36` by Noor’s horn `A3` + chime `D5` in `together_wrist`).

3. **French Horn (`together`) — strict 8-pulse rising-fifth foot figure (`+0` len 2, `+3` len 1):**
   - Runs strictly on every bare foot (`1, 9, 17, 25, 33`) with its fifth answering 3 pulses later (`4, 12, 20, 28, 36`): `A3 → E4` (`1,4`), `A3 → E4` (`9,12`), `F3 → C4` (`17,20`), `D3 → A3` (`25,28`), `D3 → [A3]` (`33,36`).
   - In `together_wrist`, the final `+3` lands on pulse `36` (`A3`), supplying the missing fourth pulse of Piet’s final bar. In `together_empty`, she stops after `33–34` (`D3`), leaving both lines one note short.

#### Version S — Certain (`alone` / `loop`) & Together (`together_wrist`)

| Pulses | Len | Chord | Her Foot | His Count & Action | Viola (4-pulse additive) | Chime Bars (3-pulse clock) | Horn (`together_wrist`, 8-pulse) |
|---|---|---|---|---|---|---|---|
| 1 | 1 | Am9 | **foot** (1) | (foot) listening | — | E5 (1) | A3 (2, 1–2) |
| 2 | 1 | Am9 | | (foot) listening | — | A4 (1) | *(held A3)* |
| 3 | 1 | Am9 | | (two) listening | — | C5 (1) | — |
| 4 | 1 | Am9 | | (two) listening | — | E5 (1) | E4 (1) |
| 5–6 | 2 | Am9 | | 1: sit | E4 (2) | A4 (1) [5], C5 (1) [6] | — |
| 7–8 | 2 | Am9 | | 2: bow | — | E5 (1) [7], A4 (1) [8] | — |
| 9 | 1 | Am9 | **foot** (9) | 3: arm | E4 (1) | C5 (1) | A3 (2, 9–10) |
| 10 | 1 | Am9 | | 3: arm | A4 (1) | E5 (1) | *(held A3)* |
| 11 | 1 | Am9 | | 4: fold | — | A4 (1) | — |
| 12 | 1 | Am9 | | 4: fold | — | C5 (1) | E4 (1) |
| 13 | 1 | Fmaj7 | | 5: hands (2nd 12) | F4 (1) | F5 (1) | — |
| 14–15 | 2 | Fmaj7 | | 5–6: hands → up | A4 (2) | A4 (1) [14], C5 (1) [15] | — |
| 16 | 1 | Fmaj7 | | 6: up | — | F5 (1) | — |
| 17 | 1 | Fmaj7 | **foot** (17) | 7: run | F4 (1) | A4 (1) | F3 (2, 17–18) |
| 18–19 | 2 | Fmaj7 | | 7–8: run | C5 (2) | C5 (1) [18], F5 (1) [19] | *(held F3 [18])*, — [19] |
| 20 | 1 | Fmaj7 | | 8: run | — | A4 (1) | C4 (1) |
| 21 | 1 | Fmaj7 | | 9: low | F4 (1) | C5 (1) | — |
| 22–23 | 2 | Fmaj7 | | 9–10: low → jump | C5 (2) | F5 (1) [22], A4 (1) [23] | — |
| 24 | 1 | Fmaj7 | | 10: jump | A4 (1) | C5 (1) | — |
| 25 | 1 | D6/9 | **foot** (25) | 11: **LAND** (`LCM=25`) | F#4 (1) | F#5 (1) | D3 (2, 25–26) |
| 26–27 | 2 | D6/9 | | 11–12: land → on | A4 (2) | A4 (1) [26], D5 (1) [27] | *(held D3 [26])*, — [27] |
| 28 | 1 | D6/9 | | 12: on | D5 (1) | F#5 (1) | A3 (1) |
| 29 | 1 | D6/9 | | 13: arms up | F#4 (1) | A4 (1) | — |
| 30–31 | 2 | D6/9 | | 13–14: arms → leg | B4 (2) | D5 (1) [30], F#5 (1) [31] | — |
| 32 | 1 | D6/9 | | 14: leg flick back | D5 (1) | A4 (1) | — |
| 33 | 1 | D6/9 | **foot** (33) | 15: spin | F#4 (1) | D5 (1) | D3 (2, 33–34) |
| 34–35 | 2 | D6/9 | | 15–16: spin | A4 (2) | F#5 (1) [34], A4 (1) [35] | *(held D3 [34])*, — [35] |
| 36 | 1 | D6/9 | | 16: stop, hand out | *(loop: D5 [1] / stage: —)* | *(alone & empty: — / loop & wrist: D5 [1])* | *(wrist: A3 [1] / empty: —)* |

- **Loop (`36 → 1`):** In `loop`, pulse `36` completes both viola (`D5`) and chime (`D5`), stepping smoothly up one whole tone onto pulse `1`’s `E5` chime and bare foot (`D6/9 → Am9`).
- **Remade form (`mooring-piet-remade-S`):** Uses two brand-new inverted figures: a **climbing** 3-pulse chime clock (`A4, C5, E5` → `A4, C5, F5` → `A4, D5, F#5`) and a **descending** `[2 + 1 + 1]` 4-pulse additive viola cell (`C5——` → `E5 C5` → `C5—— F4` → `C5—— A4` → `C5—— A4 F4` → `D5—— A4 F#4` → `B4—— A4 F#4` → `D5—— A4 ·`), with `rope.mp3` on pulse `1`, pulses `29–36` at `2/3` speed (`0.6 s`/pulse), and both instruments stopping one note short on `35` (empty hand).

#### Version S — Remade Variation (`mooring-piet-remade-S`)

| Pulses | Len | Chord | Speed | His Count & Action | Viola (Descending `[2+1+1]` additive) | Chime Bars (Climbing 3-pulse) |
|---|---|---|---|---|---|---|
| 1–4 | 4 | Am9 | 1× | (rope falls, two) | — | A4 (1), C5 (1), E5 (1), A4 (1) |
| 5–6 | 2 | Am9 | 1× | 1: sit | C5 (2) | C5 (1) [5], E5 (1) [6] |
| 7–8 | 2 | Am9 | 1× | 2: bow | — | A4 (1) [7], C5 (1) [8] |
| 9 | 1 | Am9 | 1× | 3: arm | E5 (1) | E5 (1) |
| 10 | 1 | Am9 | 1× | 3: arm | C5 (1) | A4 (1) |
| 11–12 | 2 | Am9 | 1× | 4: fold | — | C5 (1) [11], E5 (1) [12] |
| 13–14 | 2 | Fmaj7 | 1× | 5: hands | C5 (2) | A4 (1) [13], C5 (1) [14] |
| 15 | 1 | Fmaj7 | 1× | 6: up | F4 (1) | F5 (1) |
| 16 | 1 | Fmaj7 | 1× | 6: up | — | A4 (1) |
| 17–18 | 2 | Fmaj7 | 1× | 7: run | C5 (2) | C5 (1) [17], F5 (1) [18] |
| 19 | 1 | Fmaj7 | 1× | 8: run | A4 (1) | A4 (1) |
| 20 | 1 | Fmaj7 | 1× | 8: run | — | C5 (1) |
| 21–22 | 2 | Fmaj7 | 1× | 9: low | C5 (2) | F5 (1) [21], A4 (1) [22] |
| 23 | 1 | Fmaj7 | 1× | 10: jump | A4 (1) | C5 (1) |
| 24 | 1 | Fmaj7 | 1× | 10: jump | F4 (1) | F5 (1) |
| 25–26 | 2 | D6/9 | 1× | 11: **LAND** | D5 (2) | A4 (1) [25], D5 (1) [26] |
| 27 | 1 | D6/9 | 1× | 12: on | A4 (1) | F#5 (1) |
| 28 | 1 | D6/9 | 1× | 12: on | F#4 (1) | A4 (1) |
| 29–30 | 2 | D6/9 | **2/3×** | 13: arms (`1.2 s`) | B4 (2) | D5 (1) [29], F#5 (1) [30] |
| 31 | 1 | D6/9 | **2/3×** | 14: leg (`0.6 s`) | A4 (1) | A4 (1) |
| 32 | 1 | D6/9 | **2/3×** | 14: leg (`0.6 s`) | F#4 (1) | D5 (1) |
| 33–34 | 2 | D6/9 | **2/3×** | 15: spin (`1.2 s`) | D5 (2) | F#5 (1) [33], A4 (1) [34] |
| 35 | 1 | D6/9 | **2/3×** | 16: spin (`0.6 s`) | A4 (1) | D5 (1) |
| 36 | 1 | D6/9 | **2/3×** | 16: stop, empty | — *(one short)* | — *(one short)* |

- **Memory failure (`setMemory` drop order in S):**
  - *Drops first (`keep 0.28–0.56`):* chime beat 2 (`A4`, `keep 0.28`) and beat 3 (`C5/D5`, `keep 0.44`), plus the viola’s late-added 4th-pulse caps (`A4` at 24, `D5` at 32, `D5` at 28).
  - *Drops next (`keep 0.64–0.90`):* inner chime cycle-starts (`4, 7, 10, 16, 19, 22, 28, 31, 34`, `keep 0.78`) and the viola’s held peaks (`C5` at 22, `B4` at 30, `C5` at 18, `A4` at 14, `A4` at 10, `A4` at 26, `D5` at 36).
  - *Never drops (`keep >= 0.98`):* chime harmonic downbeats (`1, 13, 25`), and every 4-pulse viola cell head (`5, 9, 13, 17, 21, 25, 29, 33`) plus `34–35` (`A4`) — so even at high memory loss, the player still hears the 3-bar harmonic clock and Piet’s exact four-pulse pulse grid.
- **Engine takes (`make-band.py`):** Only **6** chime-bar takes (`A4, C5, D5, E5, F5, F#5`), **0** new horn takes (all 5 pitches `D3, F3, A3, C4, E4` already exist in `band-notes.json`), and **12** remade solo viola takes across 8 pitches (`E4–E5`).

---

## 3. Version T — *Phased Cycles (Six Against Eight)*

### The Figures on Their Own, and How They Change

1. **Thumb-Plucked Pit Cello — continuous 6-pulse walking wave (`1, 7, 13, 19, 25, 31`):**
   - Base 6-pulse cycle: **`[Root, 3rd, 5th, 3rd, Root, 5th]`**, plucked steadily on every pulse (`damped=True` for crisp left-hand finger clarity), NEVER dropping out on the fold (`11–12`) or jump (`23–24`):
     - `Am9 (1–6, 7–12)`: **`A2, C3, E3, C3, A2, E2`** (×2)
     - `Fmaj7 (13–18, 19–24)`: **`F2, A2, C3, A2, F2, C3`** (×2)
     - `D6/9 (25–30)`: **`D2, F#2, A2, F#2, D2, A2`** (×1)
     - `G6/9 (31–36)`: **`G2, B2, D3, B2, G2, [D3]`** (×1 — completes `D3` on `36` in `loop` and `together_wrist`, stops one note short on `35` in `alone` and `together_empty`).

2. **Solo Viola — full 8-pulse repeating figure (`4 + 4`: `[2 + 1 + 1 | 2 + 1 + rest]`), cycling 4 times (`5–12, 13–20, 21–28, 29–36`):**
   - Unlike S, the viola enters with its **complete** 8-pulse four-count figure right on pulse `5` (offset by 4 pulses from pulse `1`, so it phases continuously against the 6-pulse cello!). Every cycle shares the exact same `2 + 1 + 1 | 2 + 1 + rest` hook (making his fours instantly clear and leaving the 8th pulse — `12, 20, 28, 36` — open as a built-in pattern breath, so the **fold on `12`** and the **empty hand on `36`** occur purely by position in the cycle!):
     - **Cycle 1 (`5–12`, `Am9`):** `C4—— A3 C4 | E4—— C4 ·` (baseline hook; off-phase with cello beat 5 of 6).
     - **Cycle 2 (`13–20`, `Fmaj7`):** `C4—— A3 C4 | F4—— C4 ·` (**only one note moves:** peak nudges up a semitone `E4 → F4`; aligns with cello beat 1 at `13`, without her foot).
     - **Cycle 3 (`21–28`, `Fmaj7 → D6/9`):** `F4—— C4 F4 | A4—— F#4 ·` (first half lifts a fourth while off-phase through `low` and `jump`; **second half arrives on `25` (`A4`) simultaneously with cello beat 1 (`D2`), bare foot (`25`), horn (`D3`), and `D6/9`**!).
     - **Cycle 4 (`29–36`, `D6/9 → G6/9`):** `F#4—— D4 G4 | B4—— G4 ·` (top note climbs once more to `B4` across the turn into `G6/9`, ending cleanly on `35` with `36` open).
   - Notice the four peaks across the 36 pulses: **`E4 → F4 → A4 → B4`** — one repeating figure that never turns stagnant across multiple passes.

3. **French Horn (`together`) — sparse 6-pulse falling-fifth pickup figure (`+0` len 1, rest 4, `+5` len 1):**
   - Strikes on pulse `1` (`E4`, catching Noor’s closing `E4` from Chapter 3 directly across the seam!), then pairs across every 6-pulse boundary: `6→7` (`E4 → A3`), `12→13` (`E4 → A3`), `18→19` (`C4 → F3`), **`24→25` (`A3 → D3`, stepping directly into the pulse-25 convergence!)**, `30→31` (`D4 → G3`), and in `together_wrist` lands on **`36` (`D4`)** alongside cello `D3`, completing the 36th pulse. In `together_empty`, she stops after `31` (`G3`), leaving `36` empty.

#### Version T — Certain (`alone` / `loop`) & Together (`together_wrist`)

| Pulses | Len | Chord | Her Foot | His Count & Action | Viola (8-pulse `4+4` figure) | Plucked Cello (6-pulse wave) | Horn (`together_wrist`, 6-pulse) |
|---|---|---|---|---|---|---|---|
| 1 | 1 | Am9 | **foot** (1) | (foot) listening | — | A2 (1) | E4 (1) |
| 2–4 | 3 | Am9 | | (foot, two) | — | C3 (1), E3 (1), C3 (1) | — |
| 5 | 1 | Am9 | | 1: sit | C4 (2, 5–6) | A2 (1) | — |
| 6 | 1 | Am9 | | 1: sit | *(held C4)* | E2 (1) | E4 (1) |
| 7 | 1 | Am9 | | 2: bow | A3 (1) | A2 (1) | A3 (1) |
| 8 | 1 | Am9 | | 2: bow | C4 (1) | C3 (1) | — |
| 9–10 | 2 | Am9 | **foot** (9) | 3: arm | E4 (2) | E3 (1) [9], C3 (1) [10] | — |
| 11 | 1 | Am9 | | 4: fold | C4 (1) | A2 (1) | — |
| 12 | 1 | Am9 | | 4: fold (cycle breath) | — | E2 (1) | E4 (1) |
| 13 | 1 | Fmaj7 | | 5: hands (2nd 12) | C4 (2, 13–14) | F2 (1) | A3 (1) |
| 14 | 1 | Fmaj7 | | 5: hands | *(held C4)* | A2 (1) | — |
| 15 | 1 | Fmaj7 | | 6: up | A3 (1) | C3 (1) | — |
| 16 | 1 | Fmaj7 | | 6: up | C4 (1) | A2 (1) | — |
| 17 | 1 | Fmaj7 | **foot** (17) | 7: run | F4 (2, 17–18) | F2 (1) | — |
| 18 | 1 | Fmaj7 | | 7: run | *(held F4)* | C3 (1) | C4 (1) |
| 19 | 1 | Fmaj7 | | 8: run | C4 (1) | F2 (1) | F3 (1) |
| 20 | 1 | Fmaj7 | | 8: run (cycle breath) | — | A2 (1) | — |
| 21–22 | 2 | Fmaj7 | | 9: low | F4 (2) | C3 (1) [21], A2 (1) [22] | — |
| 23 | 1 | Fmaj7 | | 10: jump | C4 (1) | F2 (1) | — |
| 24 | 1 | Fmaj7 | | 10: jump | F4 (1) | C3 (1) | A3 (1) |
| 25 | 1 | D6/9 | **foot** (25) | 11: **LAND** (aligned) | A4 (2, 25–26) | D2 (1) | D3 (1) |
| 26 | 1 | D6/9 | | 11: land | *(held A4)* | F#2 (1) | — |
| 27 | 1 | D6/9 | | 12: on | F#4 (1) | A2 (1) | — |
| 28 | 1 | D6/9 | | 12: on (cycle breath) | — | F#2 (1) | — |
| 29 | 1 | D6/9 | | 13: arms up | F#4 (2, 29–30) | D2 (1) | — |
| 30 | 1 | D6/9 | | 13: arms up | *(held F#4)* | A2 (1) | D4 (1) |
| 31 | 1 | G6/9 | | 14: leg flick back | D4 (1) | G2 (1) | G3 (1) |
| 32 | 1 | G6/9 | | 14: leg flick back | G4 (1) | B2 (1) | — |
| 33–34 | 2 | G6/9 | **foot** (33) | 15: spin | B4 (2) | D3 (1) [33], B2 (1) [34] | — |
| 35 | 1 | G6/9 | | 16: spin | G4 (1) | G2 (1) | — |
| 36 | 1 | G6/9 | | 16: stop, hand out | — *(cycle breath)* | *(alone & empty: — / loop & wrist: D3 [1])* | *(wrist: D4 [1] / empty: —)* |

- **Loop (`36 → 1`):** In `loop`, cello completes `D3 (36)` and drops cleanly into `A2 (1)` (`G6/9 → Am9`) right on her bare foot without breaking stride.
- **Remade form (`mooring-piet-remade-T`):** Uses two completely new figures: an **inverted descending** 6-pulse cello wave (`E3, C3, A2, C3, E3, A2` → `C3, A2, F2...` → `A2, F#2, D2...` → `D3, B2, G2, B2, D3`, stopping one short on `35`) against a **reversed-rhythm** 8-pulse viola figure (`[1 + 1 + 2 | 1 + 2 + rest]` — short-short-long instead of long-short-short!), starting with `rope.mp3` on pulse `1` and taking pulses `29–36` at `2/3` speed (`0.6 s`/pulse).

#### Version T — Remade Variation (`mooring-piet-remade-T`)

| Pulses | Len | Chord | Speed | His Count & Action | Viola (Reversed `[1+1+2 \| 1+2+·]`) | Plucked Cello (Descending 6-pulse) |
|---|---|---|---|---|---|---|
| 1–4 | 4 | Am9 | 1× | (rope falls, two) | — | E3 (1), C3 (1), A2 (1), C3 (1) |
| 5 | 1 | Am9 | 1× | 1: sit | E4 (1) | E3 (1) |
| 6 | 1 | Am9 | 1× | 1: sit | C4 (1) | A2 (1) |
| 7–8 | 2 | Am9 | 1× | 2: bow | A3 (2) | E3 (1) [7], C3 (1) [8] |
| 9 | 1 | Am9 | 1× | 3: arm | C4 (1) | A2 (1) |
| 10–11 | 2 | Am9 | 1× | 3–4: arm → fold | E4 (2) | C3 (1) [10], E3 (1) [11] |
| 12 | 1 | Am9 | 1× | 4: fold | — | A2 (1) |
| 13 | 1 | Fmaj7 | 1× | 5: hands | F4 (1) | C3 (1) |
| 14 | 1 | Fmaj7 | 1× | 5: hands | C4 (1) | A2 (1) |
| 15–16 | 2 | Fmaj7 | 1× | 6: up | A3 (2) | F2 (1) [15], A2 (1) [16] |
| 17 | 1 | Fmaj7 | 1× | 7: run | C4 (1) | C3 (1) |
| 18–19 | 2 | Fmaj7 | 1× | 7–8: run | F4 (2) | F2 (1) [18], C3 (1) [19] |
| 20 | 1 | Fmaj7 | 1× | 8: run | — | A2 (1) |
| 21 | 1 | Fmaj7 | 1× | 9: low | A4 (1) | F2 (1) |
| 22 | 1 | Fmaj7 | 1× | 9: low | F4 (1) | A2 (1) |
| 23–24 | 2 | Fmaj7 | 1× | 10: jump | C4 (2) | C3 (1) [23], F2 (1) [24] |
| 25 | 1 | D6/9 | 1× | 11: **LAND** | F#4 (1) | A2 (1) |
| 26–27 | 2 | D6/9 | 1× | 11–12: land → on | A4 (2) | F#2 (1) [26], D2 (1) [27] |
| 28 | 1 | D6/9 | 1× | 12: on | — | F#2 (1) |
| 29 | 1 | D6/9 | **2/3×** | 13: arms (`0.6 s`) | A4 (1) | A2 (1) |
| 30 | 1 | D6/9 | **2/3×** | 13: arms (`0.6 s`) | F#4 (1) | D2 (1) |
| 31–32 | 2 | G6/9 | **2/3×** | 14: leg (`1.2 s`) | D4 (2) | D3 (1) [31], B2 (1) [32] |
| 33 | 1 | G6/9 | **2/3×** | 15: spin (`0.6 s`) | G4 (1) | G2 (1) |
| 34–35 | 2 | G6/9 | **2/3×** | 15–16: spin (`1.2 s`) | B4 (2) | B2 (1) [34], D3 (1) [35] |
| 36 | 1 | G6/9 | **2/3×** | 16: stop, empty | — *(cycle breath)* | — *(one short)* |

- **Memory failure (`setMemory` drop order in T):**
  - *Drops first (`keep 0.30–0.58`):* cello off-beats (steps 2, 4, 6 of each 6-pulse wave, `keep 0.30`, then steps 3 & 5, `keep 0.52`), and the viola’s short pickup steps (`F4` at 24, `C4` at 16, `C4` at 8, `G4` at 32, `C4` at 23, `C4` at 19, `A3` at 15).
  - *Drops next (`keep 0.62–0.88`):* cello mid-bar roots (`7, 19`, `keep 0.88`) and viola inner steps (`D4` at 31, `A3` at 7, `F#4` at 27, `C4` at 11).
  - *Never drops (`keep >= 1.00`):* cello harmonic pillars (`1, 13, 25, 31`), every 4-pulse downbeat of Piet’s viola (`5, 9, 13, 17, 21, 25, 29, 33`), and his final `G4 (35)` — preserving both the four-chord ground and every four-pulse anchor of his dance.
- **Engine takes (`make-band.py`):** **10** single-pitch plucked-cello takes (`D2, E2, F2, F#2, G2, A2, B2, C3, D3, E3`), **1** new horn take (`D3`, 1-pulse — or cut from the existing 2-pulse `D3`), and **16** remade solo viola takes across 9 pitches (`A3–B4`).

---

## 4. Short, Honest Answers to (a), (b), and (c)

### (a) Following Noor’s half (`24/47` pulses) in the run from the top, without changing her half
Noor’s half is the spacious pause in the middle of the piece — open brass over sparse organ posts — after two continuous-pulse chapters (Laying Out `62/68`, Herring `36/38`). When Piet’s continuous pulse comes straight back in at `66.8956 s` (pulse `1`), the danger is a sudden mechanical jolt. The right way to cross that seam without touching a note of Noor’s half is **twofold**:
1. **Start the steady pulse quietly and in one instrument alone during pulses `1–4`**, holding Piet’s viola back until pulse `5`. That way, pulses `1–4` act simultaneously as Piet’s two counts of listening *and* as the motor waking quietly back up out of Noor’s room tail.
2. **Anchor pulse `1` onto Noor’s exact closing pitch (`E4`)**: in **T** (`piece-so-far-4-T.mp3`), Noor’s horn gently re-touches `E4` right on her bare foot at `66.90 s` while the low plucked cello begins its warm `A2, C3, E3, C3` pulse underneath — so the continuous pulse emerges *below* her closing note without jumping register. In **S** (`piece-so-far-4-S.mp3`), the chime bar catches her `E4` an octave higher (`E5`) over her horn `A3`, which is clear and linked in pitch, though noticeably brighter at the seam than T’s dark cello floor.

### (b) Does this manner serve the chapter worse than P and Q in any way? Should one of P or Q stay a candidate?
**Yes — there is one real trade-off the developer should hear clearly before choosing.** In **Q** (round one), taking the plucked cello completely away on pulses `23–24` (`jump`) and slamming it back on low `D2` at pulse `25` (`LAND`) produces an immediate, physical stomach-drop of gravity that directly mirrors Piet’s body leaving and hitting the floor; and cutting everything to silence on pulse `12` (`fold`) makes his closed eyes viscerally lonely. In **S** and **T**, refusing those gestures means pulse `12` and pulses `23–25` feel **architectural rather than theatrical** — you feel the landing as a lock clicking into place rather than as a floor hitting your feet.

Even so, hearing `piece-so-far-4-T.mp3` and `piece-so-far-4-S.mp3` straight after Laying Out and Herring makes the larger truth obvious: **S and T belong unmistakably to the same piece as chapters one and two**, whereas P and Q sounded like a different kind of score arriving halfway through the work. If the developer still wants one round-one candidate kept on the table purely to weigh dramatic gravity against piece-wide unity, **keep Version Q** (not P): Q has the strongest physical floor contrast, visits all four chords, and shares T’s exact cello-and-viola colour.

### (c) Which of S and T I would put in the game
**Version T (*Phased Cycles: Six Against Eight*).**
- **Why T wins over S:**
  1. **The seam in `piece-so-far-4-T.mp3` is far more natural:** coming out of Noor’s warm low-mid French horn at `66.90 s`, T’s dark thumb-plucked cello wakes the pulse gently underneath her re-touched `E4`, whereas S’s high steel chime bar (`E5`) jumps abruptly up in brightness.
  2. **Warmer, more hummable, less tiring on repeat:** T’s viola stays in its richest middle-low register (`A3–B4`) with an instantly singable `2 + 1 + 1 | 2 + 1 + ·` figure whose peak climbs steadily (`E4 → F4 → A4 → B4`) across all four cycles; even on the second full pass (`0:40–1:09`), the 6-against-8 phasing stays alive and warm. By contrast, S’s 3-pulse chime bar pattern (`E5–A4–C5` × 4) — though clean and genuinely improved after changing S’s viola from `1+1+1+1` to `1+2+1` — still feels slightly more exposed and bright on repeated learning loops.
  3. **All four chords return inside the 36 pulses:** T visits `Am9, Fmaj7, D6/9, G6/9`, lifting into `G6/9` as he spins back toward her and turning cleanly `G6/9 → Am9` both on the learning loop and into Ebb, whereas S withholds `G6/9` until the 625-pulse coda.

---

## 5. Verification (`out4/check.py` Output)

```text
=== 1. VERSIONS.JSON: 36-PULSE SUMS, NEW-NOTE PULSE COUNT, CHORDS, COUNTERPOINT ===
  P.alone          | new_notes=22/36 | chime_bars=21+15r=36, viola=32+4r=36                     | chord_err=0 | lead_horn=0 | all_pair=0
  P.loop           | new_notes=22/36 | chime_bars=21+15r=36, viola=32+4r=36                     | chord_err=0 | lead_horn=0 | all_pair=0
  P.together_wrist | new_notes=22/36 | chime_bars=21+15r=36, horn=14+22r=36, viola=32+4r=36     | chord_err=0 | lead_horn=0 | all_pair=0
  P.together_empty | new_notes=22/36 | chime_bars=21+15r=36, horn=12+24r=36, viola=32+4r=36     | chord_err=0 | lead_horn=0 | all_pair=0
  P.remade         | new_notes=19/36 | chime_bars=18+18r=36, viola=32+4r=36                     | chord_err=0 | lead_horn=0 | all_pair=0
  Q.alone          | new_notes=22/36 | pizz_cello=29+7r=36, viola=31+5r=36                      | chord_err=0 | lead_horn=0 | all_pair=0
  Q.loop           | new_notes=22/36 | pizz_cello=31+5r=36, viola=31+5r=36                      | chord_err=0 | lead_horn=0 | all_pair=0
  Q.together_wrist | new_notes=22/36 | horn=14+22r=36, pizz_cello=31+5r=36, viola=31+5r=36      | chord_err=0 | lead_horn=0 | all_pair=0
  Q.together_empty | new_notes=22/36 | horn=12+24r=36, pizz_cello=29+7r=36, viola=31+5r=36      | chord_err=0 | lead_horn=0 | all_pair=0
  Q.remade         | new_notes=19/36 | pizz_cello=29+7r=36, viola=32+4r=36                      | chord_err=0 | lead_horn=0 | all_pair=0
  R.alone          | new_notes=24/36 | guitar=31+5r=36, guitar_bass=29+7r=36, viola=6+30r=36    | chord_err=0 | lead_horn=0 | all_pair=0
  R.loop           | new_notes=24/36 | guitar=31+5r=36, guitar_bass=31+5r=36, viola=6+30r=36    | chord_err=0 | lead_horn=0 | all_pair=0
  R.together_wrist | new_notes=25/36 | guitar=31+5r=36, guitar_bass=31+5r=36, horn=12+24r=36, viola=7+29r=36 | chord_err=0 | lead_horn=0 | all_pair=0
  R.together_empty | new_notes=25/36 | guitar=31+5r=36, guitar_bass=29+7r=36, horn=10+26r=36, viola=6+30r=36 | chord_err=0 | lead_horn=0 | all_pair=0
  R.remade         | new_notes=21/36 | guitar=32+4r=36, guitar_bass=30+6r=36, viola=4+32r=36    | chord_err=0 | lead_horn=0 | all_pair=0
  S.alone          | new_notes=35/36 | chime_bars=35+1r=36, viola=25+11r=36                     | chord_err=0 | lead_horn=0 | all_pair=0
  S.loop           | new_notes=36/36 | chime_bars=36+0r=36, viola=26+10r=36                     | chord_err=0 | lead_horn=0 | all_pair=0
  S.together_wrist | new_notes=36/36 | chime_bars=36+0r=36, horn=15+21r=36, viola=25+11r=36     | chord_err=0 | lead_horn=0 | all_pair=0
  S.together_empty | new_notes=35/36 | chime_bars=35+1r=36, horn=14+22r=36, viola=25+11r=36     | chord_err=0 | lead_horn=0 | all_pair=0
  S.remade         | new_notes=35/36 | chime_bars=35+1r=36, viola=25+11r=36                     | chord_err=0 | lead_horn=0 | all_pair=0
  T.alone          | new_notes=35/36 | pizz_cello=35+1r=36, viola=28+8r=36                      | chord_err=0 | lead_horn=0 | all_pair=0
  T.loop           | new_notes=36/36 | pizz_cello=36+0r=36, viola=28+8r=36                      | chord_err=0 | lead_horn=0 | all_pair=0
  T.together_wrist | new_notes=36/36 | horn=12+24r=36, pizz_cello=36+0r=36, viola=28+8r=36      | chord_err=0 | lead_horn=0 | all_pair=0
  T.together_empty | new_notes=35/36 | horn=11+25r=36, pizz_cello=35+1r=36, viola=28+8r=36      | chord_err=0 | lead_horn=0 | all_pair=0
  T.remade         | new_notes=35/36 | pizz_cello=35+1r=36, viola=28+8r=36                      | chord_err=0 | lead_horn=0 | all_pair=0

=== 2. MARKDOWN PULSE TABLES (MUST SUM TO 36 WITH NO GAPS) ===
  [PASS] answer.md: Version P — Certain (`alone` / `loop`) & Together (`together_wrist`) | rows=23 | sum=36.0
  [PASS] answer.md: Version P — Remade Variation (`mooring-piet-remade-P`)      | rows=20 | sum=36.0
  [PASS] answer.md: Version Q — Certain (`alone` / `loop`) & Together (`together_wrist`) | rows=24 | sum=36.0
  [PASS] answer.md: Version Q — Remade Variation (`mooring-piet-remade-Q`)      | rows=21 | sum=36.0
  [PASS] answer.md: Version R — Certain (`alone` / `loop`) & Together (`together_wrist`) | rows=27 | sum=36.0
  [PASS] answer.md: Version R — Remade Variation (`mooring-piet-remade-R`)      | rows=22 | sum=36.0
  [PASS] answer-2.md: Version S — Certain (`alone` / `loop`) & Together (`together_wrist`) | rows=28 | sum=36.0
  [PASS] answer-2.md: Version S — Remade Variation (`mooring-piet-remade-S`)    | rows=24 | sum=36.0
  [PASS] answer-2.md: Version T — Certain (`alone` / `loop`) & Together (`together_wrist`) | rows=31 | sum=36.0
  [PASS] answer-2.md: Version T — Remade Variation (`mooring-piet-remade-T`)    | rows=25 | sum=36.0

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
  [PASS] mooring-piet-S.mp3             | dur= 81.5s | LUFS=-21.00 (+0.00 dB) | peak=0.518 ( -5.72 dBFS) | clipped=0
  [PASS] mooring-piet-T.mp3             | dur= 81.5s | LUFS=-21.00 (+0.00 dB) | peak=0.465 ( -6.66 dBFS) | clipped=0
  [PASS] mooring-piet-remade-P.mp3      | dur= 19.5s | LUFS=-21.00 (+0.00 dB) | peak=0.310 (-10.18 dBFS) | clipped=0
  [PASS] mooring-piet-remade-Q.mp3      | dur= 19.5s | LUFS=-21.10 (-0.10 dB) | peak=0.387 ( -8.24 dBFS) | clipped=0
  [PASS] mooring-piet-remade-R.mp3      | dur= 19.5s | LUFS=-21.00 (+0.00 dB) | peak=0.363 ( -8.80 dBFS) | clipped=0
  [PASS] mooring-piet-remade-S.mp3      | dur= 19.5s | LUFS=-21.00 (+0.00 dB) | peak=0.254 (-11.90 dBFS) | clipped=0
  [PASS] mooring-piet-remade-T.mp3      | dur= 19.5s | LUFS=-21.10 (-0.10 dB) | peak=0.326 ( -9.74 dBFS) | clipped=0
  [PASS] piece-so-far-4-P.mp3           | dur= 85.9s | LUFS=-20.80 (+0.20 dB) | peak=0.415 ( -7.63 dBFS) | clipped=0
         section RMS dB -> Laying Out=-22.83 | Herring=-24.20 | Noor=-22.90 | Piet=-22.85
  [PASS] piece-so-far-4-Q.mp3           | dur= 85.9s | LUFS=-20.90 (+0.10 dB) | peak=0.415 ( -7.63 dBFS) | clipped=0
         section RMS dB -> Laying Out=-22.83 | Herring=-24.20 | Noor=-22.90 | Piet=-22.84
  [PASS] piece-so-far-4-R.mp3           | dur= 85.9s | LUFS=-20.80 (+0.20 dB) | peak=0.440 ( -7.13 dBFS) | clipped=0
         section RMS dB -> Laying Out=-22.83 | Herring=-24.20 | Noor=-22.90 | Piet=-22.84
  [PASS] piece-so-far-4-S.mp3           | dur= 85.9s | LUFS=-20.80 (+0.20 dB) | peak=0.491 ( -6.18 dBFS) | clipped=0
         section RMS dB -> Laying Out=-22.83 | Herring=-24.20 | Noor=-22.90 | Piet=-22.85
  [PASS] piece-so-far-4-T.mp3           | dur= 85.9s | LUFS=-20.90 (+0.10 dB) | peak=0.456 ( -6.83 dBFS) | clipped=0
         section RMS dB -> Laying Out=-22.83 | Herring=-24.20 | Noor=-22.90 | Piet=-22.84
  [SFX ] rope.mp3                       | dur=  4.6s | LUFS=-29.40 (-8.40 dB) | peak=0.303 (-10.36 dBFS) | clipped=0
  [PASS] SFX balance: rope.mp3 (-29.40 LUFS) is 2.40 dB softer than foot.mp3 (-27.00 LUFS)

=== SUMMARY ===
ALL CHECKS PASSED (0 errors).
```

---

## 6. Audio Files Actually Listened To (in Full)

- **Round two sketches (`out4/sketch/`):** `mooring-piet-S.mp3`, `mooring-piet-remade-S.mp3`, `piece-so-far-4-S.mp3` (listened in full to the first `1+1+1+1` draft, caught its square/mechanical feel on repeat, rebuilt S’s viola to `1+2+1` and S-remade to `2+1+1`, and re-listened to all three in full); `mooring-piet-T.mp3`, `mooring-piet-remade-T.mp3`, `piece-so-far-4-T.mp3` (listened in full before and after low-horn `F3/D3/G3` acoustic leveling).
- **Direct side-by-side comparisons re-listened in this round:** `mooring-piet-Q.mp3`, plus `mooring-piet-P.mp3` and `now4/ref-from-the-top-to-the-end-of-her-half.mp3` (heard directly inside `piece-so-far-4-S.mp3` and `piece-so-far-4-T.mp3` as well as in round one).

---

## 7. What I Did Not Do or Am Not Sure Of

1. **Nothing was built into `repo/` or rendered through the browser engine (`render-ws.cjs`):** `repo/` and `out/` remain untouched; all sketches were rendered directly from `out4/versions.json` via `out4/sketch/render_mooring4.py`. Re-running `render_mooring4.py P remade` confirmed the exact round-one SHA-256 checksum byte-for-byte.
2. **Damping on 1-pulse chime bars and plucked cello in `score.js`:** In `render_mooring4.py`, S and T use `damped=True` for their rapid 150-ppm 1-pulse companion cycles (`chime_bars` in S, `pizz_cello` in T) so notes do not blur across `Fmaj7 → D6/9`. When built into `make-band.py`, those 6 chime-bar takes (S) or 10 plucked-cello takes (T) should be baked with that crisp `0.4 s` damped decay (or given a quick release envelope in `score.js`) rather than long `2 s` ringing tails.
3. **Remade 2/3 slowdown feel on a steady 1-pulse pattern:** I listened to both `mooring-piet-remade-S.mp3` and `mooring-piet-remade-T.mp3` in full and verified exact timings (`11.2 s` at `1×` + `4.8 s` at `2/3×` = `16.0 s`), where slowing the continuous 1-pulse pattern down by a third on pulses `29–36` sounds poised and weighty — though I could not test it live beside the running canvas animation in a browser.
4. **Live `setMemory` curve:** I assigned per-note `keep` thresholds in `versions.json` so weak inner pattern pulses fall away before four-pulse viola anchors and chord roots, but have not auditioned the game engine’s live `setMemory` ramp on a 36-pulse loop.
