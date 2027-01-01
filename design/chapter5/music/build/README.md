# Version V built into the score

The developer chose V on 1 January ("Build V"). Gemini (Neon XHigh, through the Antigravity command line, in the conversation that built chapter three's horn and chapter four's T) built it in two passes; the second mended two faults found from here. This folder is what came back and what was checked.

## Files

- `gemini-answer.md`: its report, with the second pass first: what it built, each cue's options, its own tables and numbers, what it listened to, the game-side lines one by one. Paths beginning `repo/`, `before-score/` and `out/` are those of the scratch folder the job ran in.
- `renders/`: nine cues rendered from this build's engine from here (the stage form, the stage form with the hold on her hands, the remade form, the learning cue slowly, one nine round by itself, the corridor hum, the lying down, the run from the top whole, and a learning round with three waits).
- `measured-from-the-mac/`: `chkV.py` (the built notes against `../versions5.json`), `jobs-from-the-mac.json` (the render jobs), `drive5-probe.cjs` (chapter five's driver with a recorder: after each wait, how far her place is from the music's; copy it into `play/tools/` to run it).

## What there is now

- **Cues, each saying `pulses: 45`:** `learn-ebb` (goes round; `from` any pulse; rate .75 and 1; `loop: 9` makes one nine go round by itself), `ebb-certain` (`hold42: 3` holds three pulses before pulse 42 for the stage showing, where she stays on her hands), `ebb-remade` (its own tempo map, 21.6 s), `ebb-held` (new: the low hum alone, one nine round and round), `top-ebb` and `heart-ebb` (a stretch `ebb` after `mooring-piet`). `ebb-hum` is the corridor form and does not say 45, as before.
- **Takes:** 63 added to `score/samples/band-company.js` (hum 17, low hum 2, second voice 3, alto flute 32, low marimba 9), 1.19 MB. The game's one bundle carries them in every chapter.
- **The music waits with her.** `wait()` and `go()` now work at the grain of a pulse for Ebb's cues and stretch, with silence (no vamp). `go({ by: 'pulse', at })` goes on from the pulse named: a breath she had not begun starts again whole when she begins it; a tone she was in the middle of is taken up where it was.
- **Ebb keeps 36 pulses in the whole tune**; the whole-tune cues are untouched and the piece is still 625.
- **The breath is not touched** (`play/src/chapter5-air.js`).

## The game's side: for the cloud session to merge, redo or refuse

Five files, as few lines as would do. Gemini's copy was older than main; two lines were ported by hand from here onto the newer code (marked).

- `chapter5-phrase.js`: a round may `follow` a cue it did not start (the run from the top); a one-breath round asks `loop: 9`; when she hangs in a round the score is told to wait, and when she goes on it is told the pulse she is in (`at`), or the first pulse of the breath if she had not begun it; `beat()` compares her place with the music's whole place, no longer only the fraction of a pulse, and she is never moved backwards; a finished, skipped or left round never leaves the score waiting.
- `chapter5-bed.js`: `ebb-held` asks for the cue `ebb-held` (ported by hand: main had added `wait:` on the same line).
- `chapter5.js`: `ebb-heart` asks for `heart-ebb`.
- `chapter5-top.js`: `read()` goes on giving a place when the music passes from his half into the stretch `ebb`; `finish()` clears a wait left at that seam and hands the cue to the inner round to follow (ported by hand: `follow` only when the cue is `top-ebb`, since main's `full5` is now true for `top-mooring-piet` too).
- `chapter5-watched.js`: the two stage showings stay with their cue's clock to the end (`ebb-restored` asks `hold42: 3`; `ebb-remade` follows the tempo map).

## Checked from here, 1 January, on this branch as it stands (main at `6741071` with the build on it)

- **Notes:** every built form equals V in `versions5.json` pulse by pulse: stage 64 of 64, with the hold 64 of 64, remade 72 of 72, by heart 64 of 64, the learning cue twice round at both rates 128 of 128, and the Ebb part of the run from the top 64 of 64, beginning at 81.29 s.
- **The hum at the sketch's levels:** the voice's four tones are within 0.4 dB of `sketch/ebb-V.mp3` each (first pass: up to 2.4 dB off, and in another order of loudness); the stage form is 0.2 dB from `mooring-noor-certain`; the remade form within 0.5 dB of its sketch nine by nine; in the run from the top Ebb is 0.8 dB under Piet's half (sketch 0.7). Nothing clips (peak 0.57, in the earlier sections).
- **Nothing else moved:** 61 of the 63 old render jobs have the same notes and the same sound within 2e-5; the two that changed are the old `ebb-certain` and `ebb-hum`, rewritten on purpose. The run from the top is the same to 2.4e-7 up to the last pulse of Piet's half. All 231 old takes are unchanged; `band.js`, `chapter1.js` and `company.js` are the same files.
- **Waits in the renders:** six waits of 3 s (full, empty, and in the fifth nine, at both rates): silence, then the next note, nothing struck twice; an early cancel is the same sound as no wait (2.4e-7).
- **In the game, flat, windowless, once each:**
  - chapter five whole with `TOP=1 LATE=1`, Restore: 398 s to the card, `walked by itself []`, `errors []`. **After every one of 24 waits her place and the music's are within 0.04 of a pulse** (first pass: the music one whole pulse ahead after each wait, five pulses ahead after six);
  - the remade showing from `ebb-decision`: 45 s to the card, clean;
  - chapter six's run from the top (`reeds-top`) and chapter seven's (`holding-top`): both to their end, clean (the known `hand30` hang in seven).
- **Gemini's own, not repeated here:** a whole play without late keys; the start from each of pulses 0, 9, 14, 23; memory at .3, .6 and .9; the `'piano'` arrangement.

## Not checked

- **Nobody but Gemini has listened to the built cues.** The developer chose the sketch by ear; the build matches it in notes and levels, not yet by anybody's ear.
- **The breath against the music.** The game's own breath (`chapter5-air.js`) now sounds with music for the first time; its level against the hum, in the fifth nine and in the lying down, has not been heard.
- **Picture against sound:** the stage showing's hold on her hands, and the two showings following the music's clock, were played but not watched.
- **By heart (`HEART=1`) and press-once (`PRESS=1`)** were not played.
- **A two-frame step at the seam** from his half into Ebb in the run from the top (`big` 2 at frame 2560 in the driver's line); not compared with main.
