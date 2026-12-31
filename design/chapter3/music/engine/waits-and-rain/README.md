# Two mends in the score: a late return in the run from the top, and the rain on the square

31 December. Gemini (Antigravity, `gemini-4-neon-xhigh`) made both in `score/score.js`; the Mac chat that runs things through Antigravity briefed it, measured the result on its own renders and in the game, and filed this. `gemini-answer.md` is its full answer with its tables.

## What was wrong

1. **The run from the top (`top-mooring-noor`, `top-herring`).** When she is late the music waits and comes back on the next count. `wait()` ended the notes held across the wait, and `go()` did not take them up again, so a count with no new note of its own came back nearly empty. The earlier listening found two such places (Mooring's counts 3 and 6, 0.8 s of near silence). Measured here on all 75 counts of `top-mooring-noor`: **31 returns were more than 6 dB under the music as it plays with no wait**, the worst in Mooring (down to 31 dB under), eight in Herring, fourteen in Laying Out. A `go()` that came before the hold had begun still cut the held notes.
2. **The rain on the square (chapter two).** `learn-herring-rain` is cut in 0.42 s when a round ends, and the rain was cut with it; the rain of `rain-square` then came up slowly. In the game's own recording the rain fell to nothing (40 to 51 dB down) for about a second after each of the two rounds and stayed more than 2 dB under for about ten seconds in all. Going into a round it dipped 6 dB.

## What changed

- **Held notes are taken up again.** At the count the music comes back on, every sustained note that would be sounding there in a performance with no wait starts again softly (0.04 s) from the same place in the same recorded note, for the rest of its written length. Struck notes (marimba, piano) are not struck again. A `go()` before the hold has begun leaves the held notes alone. The clock the game reads is not changed.
- **A bed that goes on, goes on.** The room's hum, the tram, the rain and the air of a room with people are each on their own bus. When the next cue asks for one that is already sounding, it is handed over as it is; one the next cue does not ask for leaves with the old cue. This is by what the cues ask for, not by cue name.

## Measured on the Mac (`measured-from-the-mac.py`, `jobs.json`)

Renders of main before the mend and of the mended score, in a windowless Chrome.

- **75 late returns in `top-mooring-noor`** (wait in the count before, back one count late), level after the return against the same count with no wait: more than 6 dB under in the first 0.4 s, **31 before, 4 after**; over the first 0.8 s the worst is **2.1 dB under** (before: 30 dB). The four left are Mooring's counts 8, 11, 17 and 23, where the horn has a written rest and only the ring of the note before is missing.
- **A go before the hold begins** (three places): before, up to 0.27 of full scale away from the unwaited music; after, sample for sample the same as no wait.
- **A long wait** (four or five counts, three places): back within 1.3 dB of the unwaited count (before: 14 to 18 dB under).
- **The rain, 6 to 10 kHz, 100 ms windows:** going in, coming out, a round begun again, and `rain-square` asked for while it plays: lowest **-1.4 dB**, highest +0.6 (before: -25 dB). `learn-herring-rain` to `off` fades as before.
- **Everything else:** 178 cases rendered on both scores. 121 have the same notes and the same sound within 1e-4. Six where one cue follows another differ only in the room's air, 41 dB under the music (it carries across now). The rest are the wait and rain cases above. No recorded note was added or changed.

## In the game (flat figure, windowless Chrome, sound recorded)

- **Chapter three, `?from=noor-asks`, her half once more and from the top, late on purpose (nine waits):** Mooring's count 3 comes back at -24 dB and count 6 at -26 dB (before: -46 and -47); Laying Out's count 3 at -23 dB (before: -33). `walked by itself []`, `errors []`, the dance on the music's count throughout.
- **Chapter two, `?from=square`, the two rounds on the square:** the rain stays within 1.1 dB of its steady level from the first round's start to after the second (before: 51 dB down, 107 windows more than 2 dB under). `walked by itself []`, `errors []`.

## Seen once, and not the mend

In one of three late plays on the joined build the horn's note on Mooring's count 5 did not sound on the count she came back on. The game sets the music's memory to .6 while a late key is being told, the score forgets its lightest notes first, and that note's `keep` is .38; main does the same without the mend. Rendered at 24 slightly different timings with memory at 0, the note is always there. Left as it is and put to the cloud session in the mailbox.

## To hear (`heard/`)

`game-mooring-count-3-late-before.mp3` and `-after.mp3` (nine seconds of the game's own sound round the return), `game-square-rain-leaving-a-round-before.mp3` and `-after.mp3`, and the same two places as plain renders (`render-*`).

## Not checked

- Nobody but Gemini has listened; it heard the renders, not the game.
- `go({ by: 'pulse' })` was rendered without error and not measured; the game does not use it.
- The hum and the tram carrying from one cue to the next go by the same lines as the rain and were not measured apart.
- The `piano` arrangement plays a late return without error; nobody has heard it.
