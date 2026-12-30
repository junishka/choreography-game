# Chapter three's music in the engine: the French horn

The developer chose version D on 30 December ("okay, lets go with french horn then"). Gemini (Antigravity, Neon XHigh) built it into `score/` in two rounds; the Mac chat that runs things through Antigravity checked it and landed it.

- `gemini-answer.md`: Gemini's whole answer after the second round. Section 2 has the lines for the files outside `score/`.
- `check.py`, `test-api.cjs`: Gemini's own checks.
- `measured-from-the-mac.py`: the Mac's measurements of the rendered cues (run where the renders are, in `new/`).
- `drive3-sampling.cjs`: `play/tools/drive3.cjs` with a sampler that writes, four times a second, the round's or the dance's clock against `score.clock()`.
- `lines-for-the-game.patch`: the lines in `play/src/` that were tested in a scratch copy. Not applied on main: those files have their holders. `git apply` takes it on `529e449`.

## What was measured from the Mac

- 30 cues that do not use Noor's line (chapters one and two, Piet's, the room, the knuckle and chime cues) have the same notes as before and the same sound to 2e-5. The first round failed this for `exercise-book` and `ebb-hum` (15.5 dB louder, one routing line); the second round mended it.
- `mooring-noor-certain` and `learn-mooring-noor` (rate 1 and 0.75, two rounds each): the horn's starts and pitches are version D's 24 notes, lengths as written, pulse 14 empty, organ on pulses 0, 6, 12, 18, 24, 30, 36, 42. The horn sounds at the written pitch at both speeds (A4 at 440 Hz).
- `mooring-noor-certain`: starts on pulse 0, 19.2 s, stage ending D4 to E4, silent (under -100 dB) 4 s after the end, peak 0.34.
- `mooring-noor-remade`: 17 horn notes, every one on the remade dance's own clock (counts 9 to 17 at two thirds), no organ after pulse 14, no clash with Piet's viola line, 22.8 s.
- `table-tap`: knuckles alone, on the 24 onsets.
- The 120 older recorded notes in `band-company.js` are unchanged; `band.js`, `chapter1.js` and `company.js` are unchanged, so chapter one does not load the horn.
- `'piano'` arrangement plays the cue without error (clarinet and organ).
- The ship's horn and the hum: same strongest partials and levels as `../sketch/horn.mp3` and `../sketch/hum.mp3`.

## In the game (flat figure, by keyboard, headless Chrome on the chip)

- Main's play files on the new score: chapter three whole with Restore, and from `?from=mooring-decision` with Remake; chapter two from `?from=herring-decision` with Restore. All to the end, `walked by itself []`, `errors []`.
- With `lines-for-the-game.patch`: chapter three whole, Restore and Remake, same result. The learning rounds' clock sits on the music's counts within 0.03 of a count at both speeds (before: the learning rounds went at 1.067 s a count over music at 0.8). The two stage dances sit within 0.03 s of their music from the first count to the last (before: the dance 0.3 to 0.36 s ahead of the music all the way). `ship-horn` and `hum` are asked for once each and the score answers.
- Tried and worse: beginning the stage cue again with `now: true` when the dance begins put the dance 0.52 s ahead.

## Not checked

- Nobody but Gemini has listened. The developer's ear is the test.
- The two `# music: off` lines for `story/chapter3.ink` are Gemini's proposal and were not played.
- A round still begins wherever the music is: the round's count 1 does not fall on the horn line's first note (in the runs it began on pulse 2 or 8). Chapters one and two work the same way.

## Heard by Gemini, and a third round

`heard/gemini-heard.md`: Gemini listened to `heard/c3-restore.mp3` and `heard/c3-remake.mp3`, everything the game sent to the loudspeakers while chapter three was played by keyboard with `lines-for-the-game.patch` and the two `# music: off` lines applied in a scratch copy (timelines beside them). Those two recordings are of the second-round score.

Its one point against the score: when `learn-mooring-noor` began again at a round, the old layer went on starting notes under the new for about two seconds. Measured from the Mac and true (three old notes after the call; at a change of rate, two horns at two speeds). The third round (`gemini-answer-round3.md`) gives that cue alone a `cut`: the old layer starts nothing after the call and is let go in 0.42 s, the new one speaks 0.06 s after the call (it took 0.5 to 0.6 s), and `cue('off')` lets it go as quickly. Measured from the Mac: no old note after the call in four cases; `learn-herring` and `learn-laying-out` begun again, and `learn-herring` and `table-tap` stopped, are the same as before in notes and sound; 46 uninterrupted cues are the same as the second round. `heard/c3-restore-after-the-mend.mp3` is the chapter recorded again on the third round; nobody has listened to it.
