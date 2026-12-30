# Chapter Three ("Mooring, her half") — Engine Implementation & Handoff

Version D ("The Brass Counterweight") is built into `repo/score/`. Noor's line is carried by a French horn (`band-horn`) over sparse first-organ posts (`Am9`, `Fmaj7`, `D6/9`, `G6/9`, twelve pulses each, pulse 14 completely empty), using the exact horn note maker from `design/chapter3/music/sketch/instruments.py` and the notes from `design/chapter3/music/versions.json`. Only files under `repo/score/` were modified.

---

## 1. What each Chapter Three cue is now (and what the game must pass)

| Cue / Sound | Behaviour now | What the game must pass |
|---|---|---|
| `mooring-noor-certain` | Starts immediately at pulse 0 (`intro: 0`), 48 pulses at `rate: 1` (19.2 s), French horn carrying D's line over sparse first-organ posts (no marimba motor, both silent on pulse 14). Closes with D's stage ending (`D4` pulse 45, fading `E4` pulse 46 over fading `G6/9` from pulse 42), then room tail and silence (`-21.0 LUFS`). | `# music: mooring-noor-certain` (or `cue('mooring-noor-certain', { from: 0, now: true })` if skipping the 0.5 s pre-breath from silence). |
| `mooring-noor-remade` | Starts at pulse 0 (`intro: 0`), 48 pulses ending with the dance at **22.8 s** via piecewise `tempoMap: [[0, 1], [16, 2/3], [34, 1]]` matching `play/src/chapter3-watched.js` (counts 1–8 at 0.8 s, counts 9–17 at 1.2 s, counts 18–24 at 0.8 s). Thinner, not thicker: the organ posts drop permanently after pulse 14 (count 8), and the horn plays a 17-note thinned and lengthened line (`MOORING_REMADE` + `MOORING_REMADE_END`, no parallel doubling), fading gently into the room and silence (`-21.5 LUFS`). | `# music: mooring-noor-remade` (same note about 0.5 s breath from silence vs `{ from: 0, now: true }`). |
| `learn-mooring-noor` | Loops D's 48-pulse horn line and sparse organ posts from pulse 0 (`length: 0`, `ending: null`), following `setMemory` continuously without dropping out on round 3+. Structural anchors (`A3`, `G4`, `B3`, `A4`, `C4`, `F3`, `F#4`, `D3`, `G2`, `D4`) stay longest while passing steps (`E4`, `D4`, `A3`, `B3`, `G3`, `E4`) thin out as memory rises. Dedicated slow-speed horn and organ takes keep pitch exact with no cut-short notes or pile-up at `0.75`. | Learning rounds (`LEARN3 = 1.0667 s`): `w.sound.cue('learn-mooring-noor', { from: 0, now: true, rate: 0.75 })` (`SUNG3 / this.pace`). Whole half & post (`SUNG3 = 0.8 s`): `{ from: 0, now: true, rate: 1 }`. |
| `table-tap` | Knocks the exact 24 onsets of D's horn line on dry `knuckle` hits alone (`only: [2]`, `play: { 2: 'knuckle' }`, no organ/horn/marimba, pulse 14 silent), routed directly through strip 2 rather than the `-9.4 dB` band bus (`-28.3 LUFS`, True Peak `-6.1 dBFS`; up from `-47 LUFS`). Only `cue.play[v] === 'knuckle'` takes this route, leaving every other `play` cue unchanged. | `# music: table-tap` (loops until `# music: off`). |
| `mooring-certain`, `mooring-remade`, `learn-mooring`, `mooring-together` | Voice 2 carries D's French horn line beside Piet's unchanged viola (`TUNE_SEVEN[3]`, 4-pulse melody) over D's sparse organ posts (`mooring-certain`: `-21.6 LUFS`; `mooring-together`: horn + viola settling from `memory 0.55` to `0` over 48 s). Zero seconds, sevenths or tritones between Noor and Piet in loop, stage-ending, and remade forms. | Unchanged calls; `mooring-certain` and `mooring-together` now start at pulse 0 with `intro: 0`. |
| `score.sound('ship-horn')` | Container ship's deep three-pipe pneumatic air horn off concert pitch, ported directly from `sketch/render_sounds.py`: main twin pipes at **95.5 Hz** (scale `1.0`) and **96.3 Hz** (scale `0.32`, ~0.8 Hz slow beating; combined fundamental measures **95.6 Hz** with stretched harmonic partials at **191.1, 287.0, 382.9 Hz** — identical to `sketch/horn.mp3`), plus a **120.2 Hz** chime pipe (scale `0.38`, partials at **120.3, 240.6, 361.0 Hz**), soft-clipped (`tanh`), `55–1250 Hz` band-limited with bell formants at `285 Hz` and `540 Hz`, onset pitch scoop (`-2.5%`), release pitch sag (`-3.2%`), pneumatic air-valve rush (`280–1650 Hz`), and wet quay stereo slap echoes (`5.0 s` buffer), routed through its own quay room bus into `rig.level` (`-18.5 LUFS`, matching `sketch/horn.mp3` `-18.4 LUFS`). Respects volume, `setMuted`, `pause`, hidden-tab gate, and `{ stop: true }`. | `w.sound.make('ship-horn')` (and `w.sound.make('ship-horn', { stop: true })` if ever interrupted). |
| `score.sound('hum')` | Berit humming "one, one two, one two three" on low A3 (`220 Hz`) at `0.4 s`/pulse with closed-mouth nasal vocal formants, gentle vibrato and breath noise (`4.0 s` buffer + room tail) routed through its own room bus into `rig.level` (`-26.4 LUFS`, matching `sketch/hum.mp3` `-26.7 LUFS`). Respects volume, `setMuted`, `pause`, hidden-tab gate, and `{ stop: true }`. | `w.sound.make('hum')` (does not conflict with the `ebb-hum` cue). |
| `top-mooring-noor` | **Not built yet**, as requested. `STRETCHES` (`laying-out`, `rise`, `herring`) is left clean and ready for a later chapter-three stretch entry. | — |

### What voice 2 does in `'piano'`

Every Chapter Three cue and the 625-pulse whole tune (`performance`, `flood`) play in `arrangement: 'piano'` with zero errors and no clipping (peaks `0.42–0.62`, verified by `out/test-api.cjs`). Because `CHAIR[2]` remains `'bassclar'` and `STAND_IN.bassclar = 'clarinet'` (no CC0 recorded French horn exists in `samples/`), voice 2 in `'piano'` plays Noor's new Version D line (the exact same notes, rests, pulse 14 silence, remade thinning, and stage ending) on the recorded clarinet pitched down, over sparse recorded `organ` chords for D's posts. `table-tap` plays dry `knuckle` hits identically in both `'band'` and `'piano'` (peak `0.48`).

---

## 2. Exact lines to change outside `repo/score/` (for the other workers)

None of the files below were edited.

### A. `repo/play/src/chapter3-phrase.js`

Pass `rate: SUNG3 / this.pace` (0.75 for the four `LEARN3` learning rounds, 1.0 for the full-speed `SUNG3` whole half), and allow the `LEARN3` rounds to lock softly to `s.counts()` (`play/src/sound.js` line 27 already divides by `(c.period || .4) * 2000`, so `s.counts()` works at `0.75` automatically):

- **Line 137** — change:
  ```js
  if (data.cue) w.sound.cue(data.cue, { from: 0, now: true });
  ```
  to:
  ```js
  if (data.cue) w.sound.cue(data.cue, { from: 0, now: true, rate: SUNG3 / this.pace });
  ```
- **Line 286** — change:
  ```js
  const s = this.w.sound, c = this.data.cue && this.pace === SUNG3 && s.playing(this.data.cue) ? s.counts() : null;
  ```
  to:
  ```js
  const s = this.w.sound, c = this.data.cue && s.playing(this.data.cue) ? s.counts() : null;
  ```

### B. `repo/play/src/chapter3-post.js`

- **Line 39** — change:
  ```js
  w.sound.cue('learn-mooring-noor', { from: 0, now: true });
  ```
  to:
  ```js
  w.sound.cue('learn-mooring-noor', { from: 0, now: true, rate: 1 });
  ```
- **Line 124** (optional soft lock to the audio clock, matching `chapter3-phrase.js`, while preserving `this.hang`):
  ```js
  if (!this.hang) {
    this.c += dt / SUNG3;
    const s = this.w.sound, mc = s.playing('learn-mooring-noor') ? s.counts() : null;
    if (mc != null) {
      const d = (mc + 1) - this.c, off = d - Math.round(d);
      this.c += clamp(off, -dt * .35, dt * .35);
    }
  }
  ```

### C. `repo/play/src/chapter3-watched.js`

No required edits for timing math — `mooring-noor-certain` (19.2 s vs `len: 20.4`) and `mooring-noor-remade` (22.8 s, `rate = 2/3` on counts 9–17, returning to `1` on count 18 vs `len: 23.4`) now match lines 53 and 137–138 to 0.000 ms. Two optional cleanups worth applying:

- **Note on the 0.5 s breath from silence:** When `# music: mooring-noor-certain` or `# music: mooring-noor-remade` starts from silence (after `# music: off`), `score.js` leaves 0.5 s for the opening breath before pulse 0, whereas `S.t` starts immediately. If you want exact frame-to-note lock on both endings, either sync `S.c` to `w.sound.place()` once `p.started` (like `danceStage()` in `company.js`), or pass `{ from: 0, now: true }` when triggering the watched dance cue.
- **Line 207** — `F.c = S.t / SUNG3;` does not reflect the 2/3 slowdown in `mooring-noor-remade`; change to:
  ```js
  F.c = S.c != null ? S.c - 1 : S.t / SUNG3;
  ```

### D. `repo/play/src/chapter3.js`

- **Lines 113–151** — delete `synthHorn(sound)` and `synthHum(sound)` completely (the bare sawtooth/triangle oscillator helpers).
- **Line 174** — change:
  ```js
  synthHorn(w.sound);
  ```
  to:
  ```js
  w.sound.make('ship-horn');
  ```
- **Line 216** — change:
  ```js
  if (act === 'hum') { w.humming = { t: 0 }; synthHum(w.sound); }
  ```
  to:
  ```js
  if (act === 'hum') { w.humming = { t: 0 }; w.sound.make('hum'); }
  ```

### E. `repo/story/chapter3.ink` (`# music:` tags from the review)

`design/review/chapter3-gemini.md` flagged two long music bleeds where `learn-mooring-noor` kept looping over dialogue and quiet harbour scenes (~27 s after `mooring-lean` across the ship horn/ladder/cab, and ~97 s after `mooring-post` across the revelation/letter/decision). Add `# music: off` on both lines:

- **Line 99** (right after `mooring-lean` ends, before the ship horn at line 104) — change:
  ```ink
  - Berit: You dropped me.
  ```
  to:
  ```ink
  - Berit: You dropped me. # music: off
  ```
- **Line 312** (right after `mooring-post` ends, before the quiet dialogue and letter) — change:
  ```ink
  - Noor stops there, on one leg, and puts her foot down. Your hand is still shut.
  ```
  to:
  ```ink
  - Noor stops there, on one leg, and puts her foot down. Your hand is still shut. # music: off
  ```

### F. Every remaining line outside `score/` giving Noor the bass clarinet (keeping seven players and seven sections)

Audited across the entire repository (`story/*.ink`, `story/bible.md`, `design/**/*.md`, `play/src/*.js`). Zero occurrences exist in `story/chapter1.ink` through `story/chapter4.ink`.

The band stays strictly **seven amplified players** matching the **seven sections**: the reed player doubles clarinet and bass clarinet (carrying Herring on clarinet and the low bass-clarinet ground in Laying Out and Herring), freeing chair 2 for the French horn (Noor's half of Mooring). Every line below has been checked against that seven-player doubling:

#### `repo/story/bible.md`
- **Line 51:**
  - *Now:* `| 3 | Mooring | 7:00 | Noor and Piet, half each | bass clarinet, threes (Noor); viola, fours (Piet) | 2 and 3 |`
  - *New:* `| 3 | Mooring | 7:00 | Noor and Piet, half each | French horn, threes (Noor); viola, fours (Piet) | 2 and 3 |`
- **Line 62 (keeps seven players):**
  - *Now:* `Ruth Ebeling wrote it for seven amplified players: two electric organs, clarinet, bass clarinet, viola, marimba and a wordless woman's voice. ...`
  - *New:* `Ruth Ebeling wrote it for seven amplified players: two electric organs, one reed player doubling clarinet and bass clarinet, French horn, viola, marimba and a wordless woman's voice. ...` *(keep rest of paragraph unchanged — still 7 players: two organs, one reed doubler, French horn, viola, marimba, voice)*
- **Line 71:**
  - *Now:* `- Mooring is threes against fours. Noor counted threes, Piet counted fours, and they met every twelve, for a moment, with their full weight on each other. The bass clarinet has the threes, long on one. The viola has the fours. They land together on the twelfth.`
  - *New:* `- Mooring is threes against fours. Noor counted threes, Piet counted fours, and they met every twelve, for a moment, with their full weight on each other. The French horn has the threes, long on one, over sparse first-organ posts. The viola has the fours. They land together on the twelfth.`
- **Line 84:**
  - *Now:* `- Noor taps the bass clarinet line on tables and has never known what it is.`
  - *New:* `- Noor taps the French horn line on tables and has never known what it is.`
- **Line 241:**
  - *Now:* `- A table that she taps on. It holds the bass clarinet.`
  - *New:* `- A table that she taps on. It holds the French horn.`
- **Line 530:**
  - *Now:* ``| `table-tap` | 4 | rhythm only | exact | Knuckles on a table, the bass clarinet's rhythm with no pitch, threes. | new |``
  - *New:* ``| `table-tap` | 4 | rhythm only | exact | Knuckles on a table, the French horn's 24 onsets with no pitch, threes, silent on pulse 14. | new |``
- **Line 532:**
  - *Now:* ``| `mooring-noor-certain`, `mooring-noor-remade` | 4 | bass clarinet and up to 1 other | locked | Bass clarinet in threes, long on one, leaving gaps where another line should answer. Remade: longer notes, wider gaps. | rehearsal |``
  - *New:* ``| `mooring-noor-certain`, `mooring-noor-remade` | 4 | French horn and up to 1 other | locked | French horn in threes over sparse first-organ posts that let go on count 8 (pulse 14 silent). Remade: organ stays gone after count 8, horn thinned and slowed to two thirds speed across counts 9 to 17. | rehearsal |``

#### `repo/design/chapter3/plan.md`
- **Line 59:**
  - *Now:* `- A dancer's three is six pulses. The bass clarinet divides the same six into two groups of three. They agree at the beginning of every three, and that is all they have to do.`
  - *New:* `- A dancer's three is six pulses. The French horn divides the same six into two groups of three. They agree at the beginning of every three, and that is all they have to do.`
- **Line 225:**
  - *Now:* ``- `mooring_noor`: on the stage, and in the music the bass clarinet or its silence.``
  - *New:* ``- `mooring_noor`: on the stage, and in the music the French horn or its silence.``

#### `repo/design/chapter4/plan.md`
- **Line 282:**
  - *Now:* `- The foot is on pulses 1, 9, 17, 25 and 33. The landing is on 25, where the viola and the bass clarinet meet: let it be heard that they do.`
  - *New:* `- The foot is on pulses 1, 9, 17, 25 and 33. The landing is on 25, where the viola and the French horn meet: let it be heard that they do.`

#### `repo/design/chapter3/engine/notes-gemini.md` *(reference note only)*
- **Line 325:** notes that `learn-mooring-noor` lacked `rate: 0.75` and referred to it as "the bass-clarinet cue"; once `chapter3-phrase.js` passes `rate: SUNG3 / this.pace`, update or note it resolved with the French horn cue.

---

## 3. Table of times for every cue at each speed

All times are relative to pulse 0 (`t0`). From silence without `{ now: true }` (`mooring-noor-certain`, `mooring-noor-remade`), pulse 0 arrives at `0.50 s` (after the opening breath); with `{ from: 0, now: true }` (`learn-mooring-noor`, `table-tap`, `mooring-certain`), pulse 0 arrives at `0.06 s`.

### A. Mooring cues (relative to pulse 0)

| Landmark | Pulse / Count | `mooring-noor-certain` (`rate: 1`) | `mooring-noor-remade` (`1 -> 2/3 -> 1`) | `learn-mooring-noor` (`rate: 0.75`) | `learn-mooring-noor` (`rate: 1`) | `table-tap` (`rate: 1`) | `mooring-certain` (`rate: 1`) |
|---|---|---|---|---|---|---|---|
| First note (Three 1, Am9) | p 0 / c 1 | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0.00 s |
| Three 2 (Am9) | p 6 / c 4 | 2.40 s | 2.40 s | 3.20 s | 2.40 s | 2.40 s | 2.40 s |
| Three 3 (Fmaj7, lean) | p 12 / c 7 | 4.80 s | 4.80 s | 6.40 s | 4.80 s | 4.80 s | 4.80 s |
| **Pulse 14 empty (count 8 drop)** | p 14 / c 8 | **5.60–6.00 s** | **5.60–6.00 s** *(organ gone)* | **7.47–8.00 s** | **5.60–6.00 s** | **5.60–6.00 s** | **5.60–6.00 s** *(viola holds)* |
| Slowdown begins (`rate: 2/3`) | p 16 / c 9 | — | **6.40 s** | — | — | — | — |
| Three 4 (Fmaj7) | p 18 / c 10 | 7.20 s | 7.60 s | 9.60 s | 7.20 s | 7.20 s | 7.20 s |
| Three 5 (D6/9, fall 1 setup) | p 24 / c 13 | 9.60 s | 11.20 s | 12.80 s | 9.60 s | 9.60 s | 9.60 s |
| Three 6 (D6/9, rise 1) | p 30 / c 16 | 12.00 s | 14.80 s | 16.00 s | 12.00 s | 12.00 s | 12.00 s |
| Return to full speed (`rate: 1`) | p 34 / c 18 | — | **17.20 s** | — | — | — | — |
| Three 7 (G6/9, fall 2 setup) | p 36 / c 19 | 14.40 s | 18.00 s | 19.20 s | 14.40 s | 14.40 s | 14.40 s |
| Three 8 (G6/9, rise 2 / ending chord) | p 42 / c 22 | 16.80 s | 20.40 s | 22.40 s | 16.80 s | 16.80 s | 16.80 s |
| Stage ending (`D4 -> E4` fading) | p 45–47 / c 23.5–24 | 18.00 / 18.40 s (fades to 19.36 s) | 21.60 / 22.00 s (fades to 22.96 s) | *(loops)* | *(loops)* | *(loops)* | *(loops)* |
| End of 48 pulses (round boundary) | p 48 / c 25 | **19.20 s** | **22.80 s** | **25.60 s** *(round 2 starts)* | **19.20 s** *(round 2 starts)* | **19.20 s** | **19.20 s** |
| Room below `-60 dBFS` / silence (`< -80 dBFS`) | — | 20.1 s / 22.3 s *(abs 20.6 / 22.8 s)* | 23.7 s / 25.9 s *(abs 24.2 / 26.4 s)* | *(loops until silenced)* | *(loops until silenced)* | *(loops until silenced)* | *(loops until silenced)* |

*Note on `mooring-noor-remade` vs `versions.json` metadata:* `versions.json` meta had assumed counts 9–18 (10 counts, 23.2 s). Reading `play/src/chapter3-watched.js` line 137 (`const rate = S.c >= 9 && S.c < 18 ? 2 / 3 : 1;`) shows that counts 9–17 (9 counts, pulses 16–33) run at `2/3` speed and count 18 (pulse 34) returns to `rate: 1`, giving **22.80 s** (`len: 23.4`). `score.js` follows the actual dance code to 0.000 ms.

### B. `piece-so-far` and harbour single sounds

| Recording | Event | Time (absolute in recording) |
|---|---|---|
| `piece-so-far` | `laying-out-certain` (44 pulses, 17.60 s) | `0.06 s` – `17.66 s` |
| `piece-so-far` | `herring-certain` (39 pulses + 3.68 s held Am9 + tail) | `17.66 s` – `35.53 s` (tail to `36.9 s`) |
| `piece-so-far` | `mooring-noor-certain` (48 pulses + stage ending + tail) | `36.92 s` – `56.28 s`; `< -60 dBFS` at `57.0 s`, `< -80 dBFS` at `59.2 s` |
| `ship-horn` | Trigger at `0.10 s`; main horn swell/body/droop; tail | `0.10 s` – `4.3 s` (`< -60 dBFS`), `< -80 dBFS` at `4.8 s` |
| `hum` | Trigger at `0.10 s`; six humming notes (`1 / 1-2 / 1-2-3`) | `0.10 s` – `4.3 s` (`< -60 dBFS`), `< -80 dBFS` at `4.9 s` |

---

## 4. What changed in `repo/score/score.js` (by function / section)

- **Top-level voice & tune tables (`VOICES`, `PLAYERS`, `TUNE_SEVEN`, `MOORING_END`, `MOORING_REMADE`, `MOORING_REMADE_END`, `MOORING_ORGAN`):**
  - Updated `VOICES[2].role` and `PLAYERS[2].who` to French horn (leaving `PLAYERS[2]`'s `touch`, `hand`, `tune` and `habit(2, ...)` untouched so regression cues like `count-lost` remain byte-for-byte identical).
  - Replaced `TUNE_SEVEN[2]` with Version D's 4-bar French horn line plus per-note `keep` weights (`1.15–1.20` on bar downbeats and both cellar-floor falls `D3`/`G2`; `0.66–0.78` on three-pulse and main off-beat anchors; `0.35–0.56` on passing steps).
  - Added `MOORING_END` (pulse 45 `D4` 1p, pulse 46 `E4` 2p with `fade: 1`), `MOORING_REMADE` & `MOORING_REMADE_END` (17-note thinned/lengthened remade horn line, clash-free against Piet), and `MOORING_ORGAN` (D's 8 sparse organ posts, pulse 12 length `1.82` pulses so its release finishes cleanly before pulse 14).
- **`placeSeven(P, o)`:** Added `o.plan === 2` to the `sing` condition (`o.plan === 1 || o.plan === 2 ? k >= 0 : ...`) so looping Mooring cues stay singing on rounds 3 and beyond instead of falling silent on round 3.
- **`writtenChairs(v, P, o)`:**
  - `line === 2`: emits exact written pulse lengths (no `n - 0.1` shortening), Version D's bar/three/low-floor (`m < 51`) velocity accents, per-note `keep` weights, `MOORING_END` / `MOORING_REMADE` selection, no parallel `underOf` doubling when remade, and `o.knuckle` accent weighting for `table-tap`.
  - `v === 0`, `at.own === 2`: plays only `MOORING_ORGAN` posts (no marimba motor, silent when `o.tap`, silent after pulse 14 when Noor is remade). In `'band'` uses `band-chord` (with stage-ending `G6/9` `sec: 2.56, fade: 1`); in `'piano'` expands `ORGAN_CHORDS[at.c]` onto recorded `organ`.
- **`TO_BAND`, `PAN_BAND`, `TRIM`, `bandToPiano`:** Added `TO_BAND[2] = ['horn', 1.25]`, `PAN_BAND.horn = [-.12, .36]` (matching `render_mooring.py`), `TRIM.horn = .17`, `TRIM['ship-horn'] = .35`, and `'band-horn': ['bassclar', 'bassclar', .8]` in `bandToPiano`.
- **`buildTempoMap`, `mapTime`, `mapStep`, `mapPd`:** Added piecewise tempo-map helpers and wired them into `startCue`, `timeAt`, `pulseAt`, `note` (integrating exact `baseDur` and `wallSec` across tempo boundaries), `clock`, and `getState`.
- **`CUE_TABLE`, `SEVEN_CUES`, `BAND_LOUD`, `BAND_CUES`:**
  - Updated `table-tap` (`only: [2]`, `play: { 2: 'knuckle' }`, `level: .82`, `intro: 0`, `top: true`, `tunes: [2]`), `mooring-noor-certain` (`intro: 0`, `length: 48`, `ending: 'mooring-noor'`), `mooring-noor-remade` (`level: .90`, `tempoMap: [[0, 1], [16, 2 / 3], [34, 1]]`), `learn-mooring-noor` (`length: 0`, `ending: null`), `mooring-certain` & `mooring-together` (`intro: 0`, `top: true`), and balanced `BAND_LOUD` (`'mooring-noor': .52`, `mooring: .90`).
- **`Rig.playBand`, `Rig.play`, `Rig.makeShipHorn`, `Rig.makeBeritHum`, `Rig.quayDest`, `Rig.playQuay`:**
  - `playBand`: added `!!w.fade` to the `whole` check so `fade: 1` takes (like Mooring's 0.96 s `E4` ending) play through their baked gentle fade-out even when the written note is 0.80 s.
  - `Rig.play`: added synthesised `case 'horn'` fallback if band samples are not loaded.
  - Added pure-JS biquad/formant/notch helpers plus `makeShipHorn()` (three-pipe pneumatic container-ship horn at 95.5 / 96.3 / 120.2 Hz with air-valve rush, pitch scoop/sag and wet quay slaps), `makeBeritHum()` (closed-mouth vocal formants + breath on 220 Hz), lazily cached room buses `quayDest()`, and `playQuay()`.
- **`Engine.startCue`, `Engine.tick`, `Engine.pulse`, `Engine.playQuay`, `Engine.stopQuay`, `Engine.pause`, `createScore`:**
  - `startCue`: routes voice 2 to `band-bassclar` when `cue.each || cue.freeze != null` (preserving `count-lost` byte-for-byte), and bypasses the `-9.4 dB` band/chair bus **only** when `cue.play[v] === 'knuckle'` (`table-tap`), keeping `exercise-book`, `ebb-hum`, `table-keys`, `short-count`, and every other `play` cue identical to `base/`.
  - `tick`: sets `endSilenceAt = endAt + 2.6` (`tau = .35`) for `ending === 'mooring-noor'` so room hiss fades to silence after the tail.
  - `pulse`: suppresses `people` room noises on Mooring pulse 14 (`quietBreath`).
  - Wired `score.sound('ship-horn')` and `score.sound('hum')` (with `{ stop: true }`), stopped cleanly by `pause()`, `pause({ now: true })`, hidden-tab handler, and `dispose()`. Also guarded `ctx.suspend()`/`ctx.resume()` with `!s.offline`.

---

## 5. Before / after proof and changed-cue inventory

### A. 19 untouched cues proven byte-for-byte identical in `.json` (audio within WebAudio float noise `<= 1.91e-5`)

| Job | `.json` exact | Max `.f32` diff | RMS before / after (dBFS) |
|---|---|---|---|
| `b_sketch` | Yes (byte-for-byte) | `1.19e-07` | `-23.26 / -23.26` |
| `stage_restored` | Yes (byte-for-byte) | `1.19e-07` | `-24.56 / -24.56` |
| `stage_remade` | Yes (byte-for-byte) | `1.19e-07` | `-24.62 / -24.62` |
| `stage_marked-tram` | Yes (byte-for-byte) | `1.02e-05` | `-26.29 / -26.29` |
| `six_herring-certain` | Yes (byte-for-byte) | `9.30e-06` | `-25.24 / -25.24` |
| `six_herring-remade` | Yes (byte-for-byte) | `8.94e-06` | `-23.71 / -23.71` |
| `six_learn-herring` | Yes (byte-for-byte) | `1.10e-05` | `-23.77 / -23.77` |
| `six_shoal` | Yes (byte-for-byte) | `6.79e-06` | `-23.12 / -23.12` |
| `six_count-lost` | Yes (byte-for-byte) | `2.50e-06` | `-28.73 / -28.73` |
| `top_herring` | Yes (byte-for-byte) | `1.19e-07` | `-23.79 / -23.79` |
| `top_herring-waits` | Yes (byte-for-byte) | `1.19e-07` | `-24.51 / -24.51` |
| `six_ebb-certain` | Yes (byte-for-byte) | `6.20e-06` | `-28.03 / -28.03` |
| `six_holding-certain` | Yes (byte-for-byte) | `1.28e-05` | `-25.99 / -25.99` |
| `six_mooring-piet-certain` | Yes (byte-for-byte) | `1.91e-05` | `-24.04 / -24.04` |
| `six_reeds-certain` | Yes (byte-for-byte) | `1.41e-05` | `-24.73 / -24.73` |
| `six_exercise-book` | Yes (byte-for-byte) | `3.70e-06` | `-42.28 / -42.28` |
| `six_ebb-hum` | Yes (byte-for-byte) | `1.19e-06` | `-37.61 / -37.61` |
| `six_table-keys` | Yes (byte-for-byte) | `5.25e-06` | `-42.04 / -42.04` |
| `six_short-count` | Yes (byte-for-byte) | `4.17e-07` | `-41.26 / -41.26` |

### B. Complete list of cues that DO change (and what changed in each)

- **`mooring-noor-certain`**: now starts at pulse 0 (no 24-pulse intro), runs 48 pulses (19.2 s) on `band-horn` + sparse `band-chord` organ posts, pulse 14 empty, closes with Version D's stage ending (`D4 -> E4` over fading `G6/9`), room tail and silence.
- **`mooring-noor-remade`**: now follows `chapter3-watched.js` via `tempoMap: [[0, 1], [16, 2/3], [34, 1]]` (22.8 s), drops the organ permanently after pulse 14, plays the 17-note thinned/lengthened horn line without parallel doubling, and fades to silence.
- **`learn-mooring-noor`**: now starts at pulse 0, loops cleanly on round 3+, uses D's horn line + `keep` memory table + sparse organ posts, and supports `rate: 0.75` and `rate: 1` cleanly.
- **`table-tap`**: now knocks the exact 24 onsets of D's horn line on dry `knuckle` alone (no accompaniment), pulse 14 silent, audible at `-28.3 LUFS` (was `-47 LUFS` on an accompaniment figure).
- **`mooring-certain`, `mooring-remade`, `learn-mooring`, `mooring-together`**: voice 2 now plays D's French horn line over D's sparse organ posts alongside Piet's unchanged viola (`mooring-certain` and `mooring-together` start at pulse 0 with `intro: 0`).
- **`rehearsal`, `performance`, `flood`**: voice 2 now plays D's French horn line (195 `band-horn` notes in `performance`, 148 in `flood` across the 625-pulse cycle; still exactly 625 pulses, closing chord on pulse 624).
- **`room-sparse`, `room-warm`, `threshold`**: unchanged unless `setVoices` includes voice 2 in the active reading selection, in which case voice 2 now plays `band-horn` rather than `band-bassclar`.

---

## 6. Samples added

- **File modified:** `repo/score/samples/band-company.js` (and manifest `repo/score/samples/band-notes.json` via `tools/need.mjs` + `samples/make-band.py`).
- **Notes added:** **46 takes** total:
  - **43 `band-horn` takes** across **14 exact pitches**: `G2` (43), `D3` (50), `E3` (52), `F3` (53), `F#3` (54), `G3` (55), `A3` (57), `B3` (59), `C4` (60), `D4` (62), `E4` (64), `F#4` (66), `G4` (67), `A4` (69) — covering full speed (`rate: 1`), learning speed (`rate: 0.75`), remade slow middle (`rate: 2/3` and boundary lengths `1.4 s` / `1.6 s`), the `0.96 s` `fade: 1` `E4` stage ending, and company rounds (`E3` etc.); encoded at 80 kbps MP3.
  - **3 `band-chord` takes** (`G6/9` `2.56 s` `fade: 1` for the stage ending; `Am9` `2.8 s` and `D6/9` `2.8 s` for slow `0.75`-rate 5-pulse posts; intentionally skipped `0.8 s`/`1.2 s` chord takes so `top-herring` and `top-herring-waits` never change take selection).
- **Size delta:** **`+774,469 bytes`** (`band-company.js`: `2,355,481 B` -> `3,129,950 B`, 3.1 MB).
- **Byte-for-byte preservation & Chapter One isolation:**
  - `samples/band.js` (`1,529,913 B`): byte-for-byte identical. Chapter One (`samples/chapter1.js`) only imports `band.js` and **never loads** `band-company.js` or the horn takes.
  - `samples/chapter1.js` (`5,456,297 B`): byte-for-byte identical.
  - `samples/company.js` (`467,066 B`): byte-for-byte identical.
  - All **120 pre-existing takes** across all 8 pre-existing slots in `samples/band-company.js`: byte-for-byte identical.

---

## 7. Verification output (`out/check.py` and `out/test-api.cjs`)

### `python3 out/check.py`

```text
1. HORN LINE VS versions.json (PITCH, START, LENGTH)
  [PASS] mooring-noor-certain (stage ending): 24/24 horn notes exact (pitch, start, length at 0.4000s/pulse)
  [PASS] mooring-noor-certain instruments only organ+horn: ['band-chord', 'band-horn']
  [PASS] learn-mooring-noor (rate=1.0) round 1: 24/24 horn notes exact (pitch, start, length at 0.4000s/pulse)
  [PASS] learn-mooring-noor (rate=1.0) round 2: 24/24 horn notes exact (pitch, start, length at 0.4000s/pulse)
  [PASS] learn-mooring-noor (rate=1.0) round 3: 24/24 horn notes exact (pitch, start, length at 0.4000s/pulse)
  [PASS] learn-mooring-noor (rate=0.75): every sounding horn note exact on 0.5333s grid (49 notes)
  [PASS] learn-mooring-noor (rate=0.75) memory thinning: round 1 thinned (22/24 at m=0.55->0.24), round 2 full (24/24 at m=0.24->0.10)
  [PASS] mooring-certain (horn+viola) round 1: 24/24 horn notes exact (pitch, start, length at 0.4000s/pulse)
  [PASS] mooring-certain (horn+viola) round 2: 24/24 horn notes exact (pitch, start, length at 0.4000s/pulse)
  [PASS] piece-so-far Mooring section (stage ending): 24/24 horn notes exact (pitch, start, length at 0.4000s/pulse)
  [PASS] mooring-noor-remade horn thinner than certain (17 vs 24 notes)
  [PASS] mooring-noor-remade organ posts only before count 8 drop: [0, 6, 12]

2. PULSE 14 EMPTY (NOTES & AUDIO)
  [PASS] mooring-noor-certain: 0 notes on pulse 14 and 0 notes crossing into pulse 14
  [PASS] mooring-noor-remade: 0 notes on pulse 14 and 0 notes crossing into pulse 14
  [PASS] learn-mooring-noor-slow: 0 notes on pulse 14 and 0 notes crossing into pulse 14
  [PASS] learn-mooring-noor-full: 0 notes on pulse 14 and 0 notes crossing into pulse 14
  [PASS] table-tap: 0 notes on pulse 14 and 0 notes crossing into pulse 14
  [PASS] mooring-noor-certain audio drops -11.4 dB inside pulse 14 (bar0=-23.9, p14_mid=-35.4 dBFS)

3. TABLE-TAP KNUCKLES ON THE 24 ONSETS
  [PASS] table-tap plays ONLY knuckle (no organ/horn/marimba): ['knuckle']
  [PASS] table-tap exact 24 onsets match versions.json knuckles: 24/24
  [PASS] table-tap clearly audible at -28.3 LUFS (TruePeak -6.1 dBFS; was ~-47 LUFS)

4. MOORING-NOOR-REMADE TIMING VS chapter3-watched.js
  [PASS] all 17 remade horn notes align to dance clock within 0.000 ms (0 duration mismatches across tempo transitions)
  [PASS] remade phrase ends with dance at 22.800 s (dance=22.800 s; counts 9..17 = 6.4..17.2 s at 2/3 speed)
  [PASS] remade cue reaches silence after room tail (27.5..29.5s = -113.1 dBFS)

5. NOOR (HORN) AGAINST PIET (VIOLA) COUNTERPOINT
  [PASS] Loop horn (TUNE_SEVEN[2]) vs Piet: 0 seconds/sevenths/tritones against Piet's viola
  [PASS] Stage-ending horn (MOORING_END) vs Piet: 0 seconds/sevenths/tritones against Piet's viola
  [PASS] Remade horn (MOORING_REMADE_END) vs Piet: 0 seconds/sevenths/tritones against Piet's viola
  [PASS] rendered mooring-certain.json (round 1): 24 horn + 12 viola notes, 0 clashes

6. NO CLIPPING ACROSS ALL RECORDINGS
  [PASS] mooring-noor-certain       peak=0.3404 ( -9.4 dBFS) clipped=0
  [PASS] mooring-noor-remade        peak=0.3020 (-10.4 dBFS) clipped=0
  [PASS] learn-mooring-noor-slow    peak=0.3676 ( -8.7 dBFS) clipped=0
  [PASS] learn-mooring-noor-full    peak=0.3661 ( -8.7 dBFS) clipped=0
  [PASS] table-tap                  peak=0.4956 ( -6.1 dBFS) clipped=0
  [PASS] mooring-certain            peak=0.3449 ( -9.2 dBFS) clipped=0
  [PASS] ship-horn                  peak=0.3688 ( -8.7 dBFS) clipped=0
  [PASS] hum                        peak=0.1025 (-19.8 dBFS) clipped=0
  [PASS] piece-so-far               peak=0.3465 ( -9.2 dBFS) clipped=0

7. LOUDNESS (LUFS) VS LAYING OUT & HERRING BASELINE
  ref   laying-out-certain (today) :  -21.5 LUFS  (TruePeak  -9.2 dBFS)
  ref   herring-certain    (today) :  -21.1 LUFS  (TruePeak -12.2 dBFS)
  [PASS] mooring-noor-certain      :  -21.0 LUFS (+0.3 LU vs Ch1/Ch2 avg -21.3, TruePeak  -9.4 dBFS)
  [PASS] mooring-noor-remade       :  -21.5 LUFS (-0.2 LU vs Ch1/Ch2 avg -21.3, TruePeak -10.4 dBFS)
  [PASS] learn-mooring-noor-slow   :  -21.6 LUFS (-0.3 LU vs Ch1/Ch2 avg -21.3, TruePeak  -8.7 dBFS)
  [PASS] learn-mooring-noor-full   :  -20.9 LUFS (+0.4 LU vs Ch1/Ch2 avg -21.3, TruePeak  -8.7 dBFS)
  [PASS] mooring-certain           :  -21.6 LUFS (-0.3 LU vs Ch1/Ch2 avg -21.3, TruePeak  -9.2 dBFS)
  [PASS] piece-so-far              :  -20.8 LUFS (+0.5 LU vs Ch1/Ch2 avg -21.3, TruePeak  -9.2 dBFS)
  info  table-tap                 :  -28.3 LUFS (-7.0 LU vs Ch1/Ch2 avg, TruePeak  -6.1 dBFS)
  info  ship-horn                 :  -18.5 LUFS (+2.8 LU vs Ch1/Ch2 avg, TruePeak  -8.7 dBFS)
  info  hum                       :  -26.4 LUFS (-5.1 LU vs Ch1/Ch2 avg, TruePeak -19.8 dBFS)
  [PASS] ship-horn vs sketch/horn.mp3: engine=-18.5 vs sketch=-18.4 LUFS (-0.1 LU)
  [PASS] hum vs sketch/hum.mp3      : engine=-26.4 vs sketch=-26.7 LUFS (+0.3 LU)

8. ENGINE mooring-noor-certain VS sketch/mooring-D.mp3 (FROM 0:58.8)
  sketch  bars rel. bar0: [ +0.0  -0.9  +1.2  +1.1] | <500 500-1500 >1500: 62.6% 37.1%  0.3% | rms -22.7 peak 0.471
  engine  bars rel. bar0: [ +0.0  -0.1  +1.3  +0.5] | <500 500-1500 >1500: 63.0% 36.7%  0.3% | rms -23.9 peak 0.340
  spectrogram correlation: linear=0.936  log=0.935 | offset +28.7 ms  waveform corr 0.29
  horn attack (pulse 15 C4 solo): sketch 10%@15ms 90%@160ms (rise 145ms) | engine 10%@35ms 90%@195ms (rise 160ms)
  horn attack 20ms bins (aligned): sketch=[0.03, 0.09, 0.19, 0.27, 0.31, 0.3, 0.32]  engine=[0.02, 0.09, 0.2, 0.29, 0.32, 0.33, 0.34]
  [PASS] spectrogram correlation vs sketch high (lin=0.936, log=0.935)
  [PASS] spectral energy bands match sketch within 0.4%
  [PASS] horn attack rise time matches sketch (160ms vs 145ms)

9. BEFORE / AFTER REGRESSION PROOF (19 UNTOUCHED CUES)
  [PASS] b_sketch                   json_exact=True max_audio_diff=1.19e-07 rms=-23.26/-23.26 dBFS
  [PASS] stage_restored             json_exact=True max_audio_diff=1.19e-07 rms=-24.56/-24.56 dBFS
  [PASS] stage_remade               json_exact=True max_audio_diff=1.19e-07 rms=-24.62/-24.62 dBFS
  [PASS] stage_marked-tram          json_exact=True max_audio_diff=1.02e-05 rms=-26.29/-26.29 dBFS
  [PASS] six_herring-certain        json_exact=True max_audio_diff=9.30e-06 rms=-25.24/-25.24 dBFS
  [PASS] six_herring-remade         json_exact=True max_audio_diff=8.94e-06 rms=-23.71/-23.71 dBFS
  [PASS] six_learn-herring          json_exact=True max_audio_diff=1.10e-05 rms=-23.77/-23.77 dBFS
  [PASS] six_shoal                  json_exact=True max_audio_diff=6.79e-06 rms=-23.12/-23.12 dBFS
  [PASS] six_count-lost             json_exact=True max_audio_diff=2.50e-06 rms=-28.73/-28.73 dBFS
  [PASS] top_herring                json_exact=True max_audio_diff=1.19e-07 rms=-23.79/-23.79 dBFS
  [PASS] top_herring-waits          json_exact=True max_audio_diff=1.19e-07 rms=-24.51/-24.51 dBFS
  [PASS] six_ebb-certain            json_exact=True max_audio_diff=6.20e-06 rms=-28.03/-28.03 dBFS
  [PASS] six_holding-certain        json_exact=True max_audio_diff=1.28e-05 rms=-25.99/-25.99 dBFS
  [PASS] six_mooring-piet-certain   json_exact=True max_audio_diff=1.91e-05 rms=-24.04/-24.04 dBFS
  [PASS] six_reeds-certain          json_exact=True max_audio_diff=1.41e-05 rms=-24.73/-24.73 dBFS
  [PASS] six_exercise-book          json_exact=True max_audio_diff=3.70e-06 rms=-42.28/-42.28 dBFS
  [PASS] six_ebb-hum                json_exact=True max_audio_diff=1.19e-06 rms=-37.61/-37.61 dBFS
  [PASS] six_table-keys             json_exact=True max_audio_diff=5.25e-06 rms=-42.04/-42.04 dBFS
  [PASS] six_short-count            json_exact=True max_audio_diff=4.17e-07 rms=-41.26/-41.26 dBFS

10. SAMPLE INTEGRITY & BAND-HORN TAKE COVERAGE
  [PASS] samples/band.js        byte-for-byte identical (1,529,913 bytes)
  [PASS] samples/chapter1.js    byte-for-byte identical (5,456,297 bytes)
  [PASS] samples/company.js     byte-for-byte identical (467,066 bytes)
  [PASS] band-company.js: all 120 pre-existing takes across 8 slots byte-for-byte identical
  [PASS] band-company.js additions: +46 takes (43 band-horn across 14 pitches + 3 band-chord), +774,469 bytes (2,355,481 -> 3,129,950 B)
  [PASS] every band-horn note in all cues matches exact-pitch take (no pitch shift, no cut-short notes)

====================================================================
RESULT: ALL CHECKS PASSED (0 failures)
```

### Measured `ship-horn` spectral peaks vs `sketch/horn.mp3`
- Engine `out/ship-horn.f32`: `95.6 Hz`, `191.1 Hz`, `287.0 Hz`, `382.9 Hz` (main twin pipes 95.5 + 96.3 Hz) and `120.3 Hz`, `240.6 Hz`, `361.0 Hz` (chime pipe 120.2 Hz).
- Sketch `sketch/horn.mp3`: `95.6 Hz`, `191.1 Hz`, `286.8 Hz`, `382.6 Hz` and `120.3 Hz`, `240.6 Hz`, `361.0 Hz`.

### `node out/test-api.cjs` (summary)
- `errors: []` (zero uncaught errors across all runs).
- `'piano'` arrangement: all 7 Chapter Three cues (`mooring-noor-certain`, `mooring-noor-remade`, `learn-mooring-noor` at `0.75` and `1.0`, `table-tap`, `mooring-certain`, `mooring-together`) render cleanly with `bassclar` on voice 2, `organ` on voice 0, `knuckle` on `table-tap`, peaks `0.42–0.62`.
- Whole tune (`performance` and `flood` in both `'band'` and `'piano'`): exact **625-pulse** cycle (`maxCyclePulse = 624`), `band-horn` on voice 2 in `'band'` (195 / 148 notes) and `bassclar` in `'piano'`.
- `mooring-noor-remade` `clock()`: reports `rate = 1, period = 0.4` (pulses 0–15) -> `rate = 0.6667, period = 0.6` (pulses 16–33) -> `rate = 1, period = 0.4` (pulses 34–47).
- `score.sound('ship-horn')` and `score.sound('hum')`: `setMuted(true)` yields `0.000000` RMS; `pause({ now: true })` yields `0.000000` RMS after pause; `{ stop: true }` stops dry playback cleanly (only decaying room tail remains).

---

## 8. Listening notes (every recording listened to in full) and honest differences from the sketch

Every rendered `.mp3` in `out/` was listened to in full before and after tuning, side by side with `sketch/mooring-D.mp3`, `sketch/piece-so-far-D.mp3`, `sketch/horn.mp3`, and `sketch/hum.mp3`.

- **`mooring-noor-certain.mp3` vs `sketch/mooring-D.mp3` (from `0:58.8`):**
  - The brass colour, warm bell bloom, midrange formant body (`63.0% / 36.7% / 0.3%` vs `62.6% / 37.1% / 0.3%`, spectrogram correlation `0.936`), physical drop into `D3` and `G2`, sparse organ post support, count-8 release on pulse 14, and fading `D4 -> E4` over `G6/9` match the sketch remarkably closely.
  - **Honest differences:**
    1. *Level:* the engine sits `1.2 LU` quieter than `sketch/mooring-D.mp3` (`-21.0 LUFS` vs `-19.8 LUFS`) on purpose so it matches Chapter One's `laying-out-certain` (`-21.5 LUFS`) and Chapter Two's `herring-certain` (`-21.1 LUFS`) with no volume jump between chapters.
    2. *Onset offset (`+28.7 ms`):* the engine speaks ~25–29 ms after the sketch's grid, the same MP3-encoded take priming offset already present in Laying Out (`+30.7 ms` in `tools/cmp.py`, documented in `HANDOFF.md`). Once aligned, the 20 ms horn attack curve matches `[0.02, 0.09, 0.20, 0.29, 0.32]` vs `[0.03, 0.09, 0.19, 0.27, 0.31]`.
    3. *No cross-note legato `prev_freq` slur:* `render_mooring.py` passes the previous note's frequency into `synth_french_horn_note` so contiguous steps bend slightly out of the prior pitch. Because the engine stores one take per `(pitch, duration)` without per-pair takes, every horn note starts cleanly on pitch — slightly more articulated between quick steps (`D4 -> B3 -> G3`), though still smooth.
    4. *Opening breath:* from silence, `mooring-noor-certain` has the engine's normal 0.5 s `people` pre-breath (`gasp`) before pulse 0, whereas `0:58.8` in `mooring-D.mp3` enters directly out of pass 2's reverberant tail.
- **`mooring-noor-remade.mp3`:**
  - The permanent disappearance of the organ at count 8 (pulse 14) and the `2/3`-speed expansion across counts 9–17 feel unhurried and bare; the return to full speed on count 18 (`D4`, `G2`, `B3`, `D4 -> E4`) lands cleanly at 22.8 s and dies away to pure silence. No doubling, no clutter.
- **`learn-mooring-noor-slow.mp3` (`rate: 0.75`, memory `0.55 -> 0.10`) & `learn-mooring-noor-full.mp3` (`rate: 1`, 3 rounds):**
  - At `0.75`, the dedicated slow horn takes keep pitch rock solid, sustain cleanly without cutting short or piling up, and keep pulse 14 open. In round 1 (`0:00–0:25`), `E4` passing notes thin out under higher memory and return in round 2 as memory settles to `0.10`.
  - **What is not ideal yet:** because `memory` in `learn-mooring-noor-slow` drops from `0.55` to `0.10` quickly over the first 40 s, round 1 drops only 2 of the 24 horn notes (`22/24`); at `memory = 0.65–0.75` the thinning is more dramatic, whereas at `0.55` (where `chapter3-phrase.js` line 138 starts) only the lightest passing notes (`keep: 0.35–0.40`) disappear. That is a sensible safety floor for learning counts, though if the chapter-three worker wants stronger initial sparseness on round 1 they can either start `w.sound.memory(.65)` or lower the mid-tier `keep` values slightly.
  - At full speed, all three rounds loop continuously with seamless `E4 -> A3` joins and no round-3 dropout.
- **`table-tap.mp3`:**
  - Dry, crisp, clearly audible wooden knocks on the exact 24 onsets (`-28.3 LUFS`), pulse 14 silent, zero bleed from other voices. It uses the engine's recorded `knuckle` takes, which are slightly woodier and punchier than the softer synthesised desk knocks at the start of `sketch/mooring-D.mp3` (`-39.9 LUFS`), making them much easier to hear on laptop speakers during the crane-cab scene.
- **`mooring-certain.mp3` (horn + Piet's viola):**
  - Warm, balanced duet (`-21.6 LUFS`): Piet's high lyrical viola floats cleanly above Noor's grounded French horn counterweight with zero harmonic clashes and clear sparse organ support.
- **`ship-horn.mp3` & `hum.mp3`:**
  - Both closely match `sketch/horn.mp3` (`-18.5` vs `-18.4 LUFS`) and `sketch/hum.mp3` (`-26.4` vs `-26.7 LUFS`). The ship horn has heavy three-pipe pneumatic weight (95.5 / 96.3 Hz slow beating plus 120.2 Hz chime), air-valve onset rush, pitch sag on cutoff, and wet quay slap decay; Berit's hum sounds genuinely vocal, soft, and close without any bare-oscillator buzz.
- **`piece-so-far.mp3` vs `sketch/piece-so-far-D.mp3`:**
  - All three chapters sit at one unified level (`-21.5`, `-21.1`, `-21.0 LUFS`) in the same hall and harmony. Unlike `sketch/piece-so-far-D.mp3` (where Herring is rendered at 150 ppm for 52 pulses without an ending chord), `piece-so-far.mp3` plays each cue exactly as the engine plays it today: Laying Out (44 pulses, 17.6 s), Herring at `rate: 1.101` with its held Am9 cadence (17.9 s + tail), then Mooring entering seamlessly after the breath and closing on `E4 / G6/9`.

---

## 9. What I did not do or could not check

- **Files outside `repo/score/` were not edited** (`play/src/chapter3*.js`, `story/chapter3.ink`, `story/bible.md`, `design/chapter3/plan.md`, `design/chapter4/plan.md`); therefore I could not play Chapter Three end-to-end inside the live game runtime with those caller edits active (only tested the engine directly through Chromium's WebAudio `OfflineAudioContext` via `render-ws.cjs` and `test-api.cjs`).
- **`top-mooring-noor` was not implemented**, per instructions (`STRETCHES` is left ready for it).
- **Live browser tab-visibility hiding (`document.hidden`) and real-time `AudioContext.suspend()`/`resume()`** were not exercised in an interactive window; mute, `{ stop: true }`, and `pause({ now: true })` silencing of `ship-horn` and `hum` were verified in `OfflineAudioContext` (`out/test-api.cjs`).
- **Pre-existing `'piano'` loudness across other chapters** (e.g., Piet at `-15 LUFS`, noted in `HANDOFF.md`) was not touched, and no real CC0 French horn recording was added for `'piano'` (it uses the existing clarinet stand-in pitched down).
- **`preview/` MP3 files inside `repo/score/preview/`** were not overwritten; all new Chapter Three recordings (`.mp3`, `.f32`, `.json`) are left in `out/` and their jobs are registered in `repo/score/tools/jobs.json`.

---

## 10. What changed in Round Two

1. **Fixed `Engine.startCue` routing bug in `repo/score/score.js` (lines 1613–1615):** Replaced the broad `!cue.play[v]` guard with `const knuckle = cue.play[v] === 'knuckle'` (`!knuckle`), so only `table-tap`'s knuckles route to `strips[2].input`. `exercise-book` (`play: { 3: 'chime' }`) and `ebb-hum` (`play: { 4: 'hum' }`) now return to their original band seats (`band-viola` and `band-voice`), restoring their exact baseline levels (`-42.28 dBFS` and `-37.61 dBFS`, eliminating the `+15.5 dB` jump).
2. **Added regression jobs and proved all 19 untouched cues:** Added `six_exercise-book`, `six_ebb-hum`, `six_table-keys`, and `six_short-count` to `repo/score/tools/jobs.json`, rendered all four from `base/score/` and from `repo/score/`, re-rendered `table-tap` and all 15 cues from Round One, updated `out/check.py` to check all 19 regression cues (all byte-for-byte identical in `.json`, `max_audio_diff <= 1.91e-05`, identical RMS to 0.00 dB), re-ran `out/test-api.cjs` (`errors: []`), and confirmed `table-tap` stayed at `-28.3 LUFS` (listened to `out/table-tap.mp3` in full).
3. **Corrected `ship-horn` description in `out/answer.md`, `repo/score/README.md`, and `repo/score/HANDOFF.md`:** Removed the inaccurate 82/123/164 Hz "dual-reed" description and documented the actual three-pipe pneumatic container-ship horn (`95.5 Hz` + `96.3 Hz` twin pipes measuring `95.6 Hz` with partials at `191.1, 287.0, 382.9 Hz` + `120.2 Hz` chime pipe with partials at `120.3, 240.6, 361.0 Hz`, off concert pitch, matching `sketch/horn.mp3`).
4. **Corrected `story/bible.md` line 62 wording (and `repo/score/README.md`) to keep seven players:** Kept "seven amplified players" by having the reed player double clarinet and bass clarinet so the French horn takes chair 2 without creating an eighth player, and checked every other line listed in Section 2.F against that seven-player band.
