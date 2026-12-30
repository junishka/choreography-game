# Chapter two's music for the new rehearsal

Job C1 of the mailbox (cloud session, 30 December 2026, 12:16 UTC). The work on `score/` was done by Gemini (`gemini-4-neon-xhigh`, through the Antigravity command line) in a copy of the repository; `gemini-answer.md` is its answer as it came, written for whoever calls the new cues from `play/src`. This file says what was checked from the Mac before it went to main.

## What there is

- **`top-herring`**: the piece so far as one cue. Laying Out as the developer chose it for 33 counts, a quiet count on F to sit down on, the getting up in five counts of three pulses (two chords, the clarinet climbing), one empty pulse, Herring's thirteen counts, a last chord, the room, silence. Three speeds, no fade and no gap.
- **`score.wait()` and `score.go()`**: after `wait()` the count that is playing finishes, then the tune stops and the band keeps the pulse quietly on its chord for as long as it takes; `go()` goes on from the count where it stopped.
- **`herring-certain` and `herring-remade`**, recut: thirteen counts and a last chord, 14.17 s and 21.25 s, then silence. The game passes nothing.
- Recordings in `score/preview/`: `chapter2-from-the-top-BAND`, `chapter2-from-the-top-three-waits-BAND`, `stage-herring-restored-BAND`, `stage-herring-remade-BAND`.

## Checked from the Mac

`measured-from-the-mac.py` is the program; it reads renders made with `score/tools/render.cjs`.

- **Every other cue is as it was.** Eleven cues rendered from the engine before and after (Laying Out like the sketch, the two stage dances of chapter one, the tram, Mooring, Ebb, the Holding, `learn-herring` at the getting up's speed, `shoal`, `count-lost`, `learn-laying-out`): the notes played are identical in all eleven, and the sound differs by less than 0.00002 of full scale, which is what two renders of the same engine differ by.
- **Laying Out inside `top-herring`** is `laying-out-certain` note for note for its first 33 counts: 103 notes, same time, pitch, instrument, loudness and length.
- **The joins** come at 27.3333 s and 33.4667 s after the first note, and the last chord at 47.6356 s (the dance ends at 47.633).
- **Herring's thirteenth pulses** are empty in all three bars (no note begins there; 14 dB under the bar).
- **The endings**: nothing after 5.5 s from the last chord (under -90 dB).
- **Waiting**, with waits of my own placing, not Gemini's: a wait of 4.15 s asked for in Laying Out held five whole counts (4.0 s), one in the getting up let go by the pulse held two pulses, a `wait()` taken back 20 ms later held nothing, a wait of 30 s held 37 counts; in each case everything after it came exactly that much later and no pulse was lost or played twice. No tune note sounds during a wait. No click (the largest step between samples is the same as with no wait).
- **`memory: 'follow'`**: at a memory of 0.8 the first 20 s play 22 notes in place of 79; set to 0.1, everything after 22 s is complete.
- **In the game**, built with this score, flat figure, by keyboard from `?from=herring-decision`: Restore and Remake both played to the end with `errors []` and nothing walking by itself. The dancers' count stays within 0.01 of the music's in both. In Remake the dance's own quick stretch (frames 1515 to 1535 at full speed, `watched.js`) puts the dancers 0.22 of a count, 0.36 s, ahead of the music for the last two counts.

## Not checked

- **Nobody but Gemini has listened to any of it.**
- `top.js` did not exist when this was made, so `top-herring`, `wait()` and `go()` have not been called by the game, with a real loudspeaker delay or a real late key.
- The `'piano'` arrangement of `top-herring` plays without an error (297 notes); it was not listened to.

## For the developer's ear

- **Herring's tune loses a bar on the stage.** The tune is four bars of thirteen pulses; thirteen counts are three. So in `herring-certain`, `herring-remade` and `top-herring` the third and fourth bars are folded into one (three pulses each of D, B, A, B over two chords), and then the last chord. `learn-herring` still has all four.
- **A wait in the middle of a long note** cuts that note; Gemini heard it in Herring's long E.
- **The organ under the slow remade dance** is a little detached, because its short notes were made for the faster pulse.
