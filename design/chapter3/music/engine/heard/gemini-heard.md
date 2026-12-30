# Listening Notes: Chapter Three in the Game (`c3-restore.mp3` & `c3-remake.mp3`)

Listened in full to `c3-restore.mp3` (212.3 s) and `c3-remake.mp3` (55.0 s), plus focused re-listens of every round boundary, stop, cab knock, stage dance, and ending, set beside `sketch/mooring-D.mp3`, `sketch/horn.mp3`, `sketch/hum.mp3`, and the Chapter One and Two previews in `repo/score/preview/`. Sound only; no picture.

---

## 1. The learning rounds (`39.5–59.4 s` on the quay, `101.9–156.8 s` on the floor)

- **Horn colour at `rate: 0.75`:** It still reads unmistakably as a French horn. The slow takes (`0.533 s`, `1.067 s`) keep their warm conical bloom and pitch stability; nothing sounds stretched, synthetic, or woodwind-like.
- **Threes:** The line reads clearly in threes at both `0.75` and `1.0`. The bar/three weight and the pulse-14 gap after `A4` (`46.9 s`, `58.6 s`, `109.3 s`, `122.1 s`, `129.9 s`, `150.5 s`) hold the count cleanly.
- **Clicks and dropouts:** None. No abrupt hard cuts, no clicks at round starts/stops, and no note dropouts on the full-speed round (`124.3–144.8 s`).
- **Pile-ups on every restart (serious issue):** Because `learn-mooring-noor` keeps `fade: 2.5 s` and the outgoing layer keeps playing notes while fading out, every back-to-back restart from `from: 0, now: true` smears two copies of the cue over each other for 1.5 to 2 seconds:
  - `51.17 s` (`mooring-out` -> `mooring-lean`, both `0.75`): mild thickness as old `Fmaj7`/`A3` overlaps new `Am9`/`A3` until ~`52.7 s`.
  - `114.67 s` (`mooring-down` -> `mooring-again`, both `0.75`): `mooring-down` has just reached Bar 2 (`D6/9`, `F#4`), so `F#4 / D6/9` clashes against the new `A3–E4–G4 / Am9` from `114.7` to `116.2 s`.
  - `124.34 s` (`mooring-again` at `0.75` -> `mooring-noor` at `1.0`): **the worst clash in the recording.** Two horns at two different speeds (`0.75` and `1.0`) and two different chords (`Fmaj7` and `Am9`) run on top of each other from `124.3` to `126.1 s`.
  - `144.87 s` (`mooring-noor` -> `mooring-post`, both `1.0`): `mooring-noor` has wrapped into Round 2, so two out-of-phase `Am9` horns overlap from `144.9` to `146.4 s`.
- **Repetition fatigue:** Yes, it gets tiring. Between `39.5 s` and `156.8 s` the exact same opening (`A3–E4–G4 / B3–E4–G4 / A4`) starts over from pulse 0 **six times** (`39.5`, `51.2`, `101.9`, `114.7`, `124.3`, `144.9 s`). Five of those six runs last only 8 to 13 seconds, so the player hears Bars 0–1 over and over and only hears Bars 2–3 (`D6/9`, `G6/9`) once during `mooring-noor` (`124.3–144.8 s`). Even the two fall bouts (`mooring-down`, `mooring-again`) play the Bar 0–1 opening rather than the fall bars.

---

## 2. The stops (`59.40 s` and `156.80 s`)

- **Stop 1 at "You dropped me." (`59.40 s`):** Not quite clear of what follows. `learn-mooring-noor` has just struck `C4` at `59.3 s` (`-23.4 dBFS`), `cue('off')` fades over `2.5 s`, and `ship-horn` fires only `0.31 s` later (`59.71 s`). You can hear the fading French horn `C4` (`-28.6` to `-32.7 dBFS`) lingering under the first `0.4 s` of the ship horn's opening rush (`59.7–60.1 s`). No click, just cramped. Once the ship horn clears (`~64.3 s`), the long quiet stretch up the ladder and into the cab (`64.5–83.3 s`, `-45.6 LUFS` quiet steps/room) feels right.
- **Stop 2 after `mooring-post` / before the decision (`156.80 s`):** Clean and well judged. The horn and organ decay smoothly from `-23.9 dBFS` (`156.75 s`) to `-55.7 dBFS` (`158.0 s`) and `-63.2 dBFS` (`158.25 s`) with zero click. The ~15 seconds of near-silence (`158–172.8 s`, `-55.5 LUFS`) before the stage dance give genuine relief after the learning stretch.

---

## 3. The ship's horn (`59.71–64.2 s`)

- **Level:** `-19.1 LUFS` (`TruePeak -9.8 dBFS`), roughly `+3 LU` above the learning horn (`-22.2` to `-23.1 LUFS`) and `+2 LU` above the stage dance (`-21.2 LUFS`). Strong enough to interrupt the quay without clipping or startling.
- **Character:** Sounds convincingly like a heavy harbour container ship — deep off-concert-pitch pneumatic pipes with slow beating, air-valve onset rush, downward pitch sag on release, and damp quay slap echoes. Very close to `sketch/horn.mp3`.
- **Clearance from the music:** Clear after `60.1 s`; slightly stepped on during its first `0.4 s` (`59.7–60.1 s`) by the still-fading French horn `C4` from Stop 1.

---

## 4. The cab (`83.30–93.78 s`, `table-tap`)

- Fine. The knuckles enter cleanly after a brief quiet pre-start sound (`83.3 s`), speak from `83.8` to `93.8 s` in unmistakable dry wooden threes (with pulse 14 open at `89.4–89.8 s`), and stop cleanly at `93.78 s`.
- Measured at `-28.6 LUFS` (`TruePeak -6.9 dBFS`) against `-45.6 LUFS` cab quiet (`+17 dB` above the room). Immediately legible and not harsh.

---

## 5. The stage dances, knuckles, and hum

### Restored (`172.83–194.83 s` in `c3-restore.mp3`)
- **Start from silence:** A very faint, natural pre-breath (`-53.5 dBFS` at `172.9 s`), `0.5 s` before pulse 0 at `173.3 s`. Not too loud and not too long.
- **Count 8 (pulse 14, `178.9–179.3 s`):** Drops cleanly by `-19 dB` (`-21` to `-40.4 dBFS`). Completely open and unmistakable.
- **Ending and silence after (`191.3–195.0 s`):** `D4 -> E4` fades smoothly over `G6/9`; the room tail decays to `-70.8 dBFS` by `193.9 s`, already silent before `cue off` fires at `194.83 s`. No cutoff. Fine as is.
- **Floor-fall knocks (`185.2–191.8 s`):** The four pairs of `make knuckle` hits are audible under `D3` and `G2`, mostly cushioned by the organ and full-speed horn.

### Remade (`9.46–34.77 s` in `c3-remake.mp3`)
- **Start from silence:** Same quiet `0.5 s` breath (`-54.3 dBFS` at `9.4 s`, pulse 0 at `9.85–9.95 s`). Works well.
- **Count 8 and organ's absence (`15.4–15.8 s` onward):** Pulse 14 drops `-20.5 dB` to `-42.4 dBFS`, and the organ never returns. The bareness reads immediately and fits the rope-on-a-bollard mood.
- **Slow stretch (`16.4–27.2 s`):** The lone horn expanding to `2/3` speed holds its tone and weight well, with no cut-short notes or gaps. One subtle level quirk: because the long sustained notes integrate louder than the shorter opening notes, the bare slow stretch (`16.35–27.15 s`, `-21.0 LUFS`) actually measures `+1.4 LU` fuller than the opening organ+horn bars (`9.95–15.55 s`, `-22.4 LUFS`), though the whole remade dance (`-21.8 LUFS`) is still `0.6 LU` quieter than restored (`-21.2 LUFS`).
- **Ending (`31.9–34.8 s`):** The bare `D4 -> E4` resolution fades smoothly to `-72.4 dBFS` by `34.1 s` and `-84.3 dBFS` by `34.7 s`, cleanly finished before `cue off` (`34.77 s`).
- **Knuckles during the remade falls (`23.88–31.61 s`):** Four dry wooden double-knocks (`23.88/24.13`, `26.83/27.03`, `29.58/29.81`, `31.53/31.61 s`, peaks `-10.4` to `-12.4 dBFS`, matching the horn's own peak height of `-11` to `-13 dBFS`). With the organ gone and the horn slowed and exposed, they stick out noticeably — and because they use the exact same `knuckle` sample as the cab's `table-tap`, they sound like someone knocking on wood during a dance rather than hands or knees meeting a quay belt.
- **The hum at the end (`46.39 s` in `c3-remake.mp3`, `203.23 s` in `c3-restore.mp3`):** `-26.1 / -26.5 LUFS` (`TruePeak -20.1 dBFS`, matching `sketch/hum.mp3` `-26.7 LUFS`), sitting clearly above the quiet walk-home footsteps (`-38.3` / `-51.4 LUFS`). Soft, genuinely vocal, and a clean close. Fine as is.

---

## 6. Levels through the chapter & clipping

- **Clipping:** Zero clipped samples in both files (`c3-restore.mp3` peak `0.4509` / `-6.9 dBFS`; `c3-remake.mp3` peak `0.3195` / `-9.9 dBFS`).

| Section | Time | Integrated LUFS | RMS (dBFS) | True Peak (dBFS) |
|---|---|---:|---:|---:|
| Opening walk (`c3-restore`) | `0.0–6.3 s` | `-51.6` | `-58.0` | `-30.5` |
| Rope bout footsteps (`c3-restore`) | `6.3–24.0 s` | `-43.4` | `-47.2` | `-23.5` |
| `mooring-short` footsteps (`c3-restore`) | `29.0–38.0 s` | `-39.2` | `-46.5` | `-18.9` |
| Learn rounds 1–6 (`c3-restore`) | `39.5–59.4`, `101.9–156.8 s` | `-23.1` to `-22.1` | `-25.8` to `-24.6` | `-11.7` to `-9.5` |
| Ship's horn (`c3-restore`) | `59.7–64.2 s` | `-19.1` | `-22.6` | `-9.8` |
| Ladder & cab room (`c3-restore`) | `64.5–83.3 s` | `-45.6` | `-51.4` | `-25.3` |
| Cab `table-tap` (`c3-restore`) | `83.3–93.8 s` | `-28.6` | `-33.2` | `-6.9` |
| Pre-decision silence (`c3-restore`) | `158.0–172.8 s` | `-55.5` | `-63.8` | `-31.6` |
| Restored stage dance (`c3-restore`) | `172.8–194.8 s` | `-21.2` | `-24.1` | `-8.8` |
| Remade stage dance (`c3-remake`) | `9.5–34.8 s` | `-21.8` | `-24.7` | `-9.9` |
| Walk home footsteps (`c3-restore` / `c3-remake`) | `195–203 s` / `35.5–46.3 s` | `-51.4` / `-38.3` | `-57.5` / `-42.6` | `-30.4` / `-22.6` |
| Berit's hum (`c3-restore` / `c3-remake`) | `203.2–208.2 s` / `46.4–51.4 s` | `-26.5` / `-26.1` | `-30.5` / `-31.1` | `-20.1` / `-20.1` |

Overall levels through the chapter are well balanced: no jarring jumps between learning rounds (`-22.4`), stage dances (`-21.2` / `-21.8`), ship horn (`-19.1`), cab knocks (`-28.6`), and closing hum (`-26.3`). The only small oddities are the wood-knock peaks during the remade falls (`-10.4 dBFS` peaks matching the horn) and the bare slow stretch of remade measuring slightly louder (`-21.0 LUFS`) than its organ+horn opening (`-22.4 LUFS`).

---

## 7. The one-piece question

Heard directly beside `repo/score/preview/stage-1-restored-BAND.mp3` (`-21.1 LUFS`) and `stage-herring-restored-BAND.mp3` (`-21.4 LUFS`), **yes — Chapter Three belongs to the same piece.** The loudness sits at the exact same floor (`-21.2 LUFS`), the wooden room decay and first-organ voice are shared, the four chords (`Am9`, `Fmaj7`, `D6/9`, `G6/9`) bind the harmony straight onto Chapters One and Two, and the French horn brings a fresh, grounded brass colour without stepping outside the small-pit sound world.

---

## 8. What to change (most serious first), and what could not be judged

1. **Eliminate the 1.5–2 s crossfade clashes when `learn-mooring-noor` restarts (`51.2`, `114.7`, `124.3`, `144.9 s`) — `score/` (`score.js`) and game (`play/src/chapter3-phrase.js`, `chapter3-post.js`).**
   - This is the clearest defect in the recordings, worst at `124.34 s` where `rate: 0.75` (`Fmaj7`) and `rate: 1` (`Am9`) collide simultaneously. In `score.js`, give `learn-mooring-noor` a short `fade` (about `0.35–0.5 s`) and stop `old` from scheduling new pulses when a `{ now: true }` cue replaces it (especially on a rate change).
2. **Stop restarting `learn-mooring-noor` from pulse 0 six times in a row — game (`play/src/chapter3-phrase.js`, `chapter3-post.js`).**
   - Keep `learn-mooring-noor` running continuously across consecutive same-speed bouts (`mooring-out -> mooring-lean` and `mooring-down -> mooring-again`), or start the two fall bouts (`mooring-down`, `mooring-again`) on Bar 2 / Bar 3 (`from: 24` / `from: 36`) so the player hears the falls' own chords instead of `Am9 -> Fmaj7` six times.
3. **Clear the fading horn before the ship's horn enters (`59.40 -> 59.71 s`) — `story/chapter3.ink` / `play/src/chapter3.js` (or `score.js`).**
   - Either add a brief ~`0.6–0.8 s` pause between `# music: off` on `"You dropped me."` and `# act: ship-horn`, or let `ship-horn` (or `off` on `"You dropped me."`) use a faster `silence(0.35)` fade so the ship horn enters into clean silence instead of over a dying `C4`.
4. **Replace or soften the `'knuckle'` floor-hit sound during Noor's falls (`23.9–31.6 s` in remade, `185.2–191.8 s` in restored) — game (`play/src/chapter3-clip.js` line 129, and `score/` if a dedicated damped palm/body thud is wanted).**
   - Using `knuckle` (`level * .65`) for hands/knees hitting the quay belt sounds like wooden table knocks right over the bare slow remade horn and confuses the cab's `table-tap` motif. A softer `foot` (`wet`/`stone`) or `thump`, or cutting the level to around `level * .25`, would keep the physical contact without sounding like knocking on wood.
5. **Minor: gently ease the bare slow middle of `mooring-noor-remade` by ~`1 dB` — `score/` (`score.js`).**
   - Optional: currently the bare slow stretch (`-21.0 LUFS`) sits slightly fuller than the opening with organ (`-22.4 LUFS`); trimming `MOORING_REMADE` notes after pulse 14 by ~10% would make the post-count-8 stretch feel quieter as well as sparser.

**What is fine as it stands:** Horn sound at `0.75` and `1.0`, the threes, `table-tap` in the cab, Stop 2 and the silence before the decision, both stage-dance openings/count-8 drops/endings/silences, the ship's horn timbre and level, Berit's hum, and the loudness/sonic continuity with Chapters One and Two.

**Unsure / could not judge without the picture:**
- Whether the `0.5 s` pre-breath before `mooring-noor-certain` (`172.83 -> 173.31 s`) and `mooring-noor-remade` (`9.46 -> 9.95 s`) feels well timed to Noor's first movement or slightly hesitant.
- Whether the exact moments of the floor-fall knocks (`185.2–191.8 s`, `23.9–31.6 s`) and the `mooring-post` wrist catch/slip (`151.35`, `152.12 s`) align cleanly with the animation frames.
- How much of the `59.40 -> 59.71 s` overlap and short cab `table-tap` duration (`10.5 s`) is due to brisk keyboard test pacing rather than typical player reading speed (a slower reader pausing on `"You dropped me."` would give the `2.5 s` fade time to clear naturally, and would hear a full 19.2 s round of `table-tap` in the cab).
