# The count she comes back on speaks in full

31 December. A mend in `score/score.js` by Gemini (Neon XHigh, the engine conversation, its round 7), measured and played from the Mac before it was pushed.

## What was wrong

In the run from the top the game asks for the cue with `memory: 'follow'` and sets memory to .6 while a late key is being told to the player. So when the music came back after a wait, the score was still forgetting, and it could drop a written note on the very count that tells her she is back. Heard once in three plays the day before: the horn's E4 on Mooring's count 5. The owner of the game's side was asked and answered: "The count she comes back on should always speak in full; make the score keep every note on that one count. The thinning after a late key is meant for the counts that follow, not for the one that tells her she is back."

## What changed

Three lines in two places.

- `Engine.go()`: when a hold was really reached, the wait remembers where its return count ends (`w.returnEnd`: one count of the stretch the music resumes in, 2 or 3 pulses).
- `Engine.note()`: a note of a stretch cue that falls inside a finished wait's return count is played as with memory 0: not dropped, not dimmed, not detuned, not late. That covers new notes and the held notes taken up again. The quiet pulse during the hold is not touched.

From the next count on, forgetting works as before. Cues without stretches are not touched.

## Measured from here

`jobs.json` (166 cases) and `measured-from-the-mac.py`. Every count of `top-mooring-noor` she can come back on (75), with the wait in the count before, back one count late, memory set to .6 just before the wait and left there.

| | before | after |
|---|---|---|
| returns that lose a written note on the count she comes back on | 26 of 75 | 0 of 75 |
| the same returns at memory 0 | 0 | 0 |
| returns that lose a note on the count after (meant) | 48 | 48 |
| 0.8 s from the first note of the return, against the same return at memory 0: lowest | -5.8 dB | -1.6 dB |
| the same, returns more than 3 dB under | 3 | 0 |

The notes on the return count are those of memory 0 in pitch, place and loudness. What is left under memory 0 in level (up to 1.6 dB) is the quiet pulse of the hold dying away, which memory still thins.

Nothing else moved: the 75 late returns at memory 0, twelve cases with no wait at memory .3, .6 and .9 (`top-mooring-noor`, `top-herring`, `learn-mooring-noor`, `learn-laying-out`) and three early cancels have the same notes before and after (91 cases); where the sound was compared (16 cases) the largest difference is 1e-5 of full scale, which is what two renders of one engine differ by. A `go()` before the hold is reached is still the same as no wait to the sample (1e-7) at three places.

Gemini's own tables (`gemini-answer.md`) cover `top-herring` as well and three chances per place: 0 of 225 and 0 of 153 runs differ after; before, 109 and 104 did.

## In the game

On the build with this mend, flat figure, windowless Chrome, sound recorded: chapter three from `noor-asks` with late keys in the run from the top, twice (nine waits each), and chapter four from its whole-half round to its card with late keys. All `walked by itself []`, `errors []`, steps back 0. Back on Mooring's count 5 the horn's E4 is there in both plays (54 and 50 dB at its pitch in the first 0.4 s; the play that lost it the day before had 36).

## Not checked

- Nobody has listened; the measure is of notes and levels.
- `heart-herring` and `heart-mooring-noor` were not rendered apart: they are the same code with one stretch.
- The modelled figure was not used in these plays.
