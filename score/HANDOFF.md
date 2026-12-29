# Score: where it stands

## What plays now
- The engine is `score/score.js`. The game picks its arrangement in one line, `LED_BY` in `play/src/sound.js` (line 5). It is now `'band'`.
  - `'band'`: the outside musician's second sketch in its own sounds. The developer leans this way ("v2's own sound than piano... I guess?"). Not yet confirmed.
  - `'piano'`: the same notes with the recorded piano on the tune. This was the developer's earlier choice.
  - `'old-piano'`, `'old-organ'`: what the game played before. Nobody chose them.
- `play/dist` has not been rebuilt since the round below. Build it before judging anything in the game.
- The shop tape is Ruth's piano on a cassette in both arrangements, on purpose.

## After the listening: what was mended
- **Steps in a count.** They are asked for one output delay early, to be heard on the count: `ahead()` and `on` in `play/src/sound.js`, `latency()` and `heardAt` in `score.js`. The knocks on the tram do the same. In the game in headless Chromium, with the browser made to report 80 and then 250 ms of delay, every counted step was scheduled within 6 ms of its count.
- **The shop.** Holding space no longer starts the tape again. The count begins at the tape's next eleven, so the player may hold for up to 8.8 s before the first step. Letting go before that costs nothing.
- **Placing to dance.** The dance's cue waits for the end of the eleven that is playing. The dancers stand ready meanwhile, up to 8.8 s, and then go with the music (within 0.02 of a count).
- **Levels.** Pattens are 6 dB lower, knocks about 4, steps on wet stone about 7. The tape is up 1.4 dB, the tram and the short count 2.2: -23.2, -23.8 and -24.3 LUFS against about -21 for the dance.
- **The room** has the right strength whichever context decodes it. In browsers that take the encoder's silence off, the first 4 ms of the marimba are no longer cut. The 21 microseconds at the room's end were left alone.
- **Not mended:** Ambrose's steps beside her, and the steps and pattens in the final dance, are set off by the picture, so they are still heard one output delay late.
- **To measure again on the Mac** with `AUDIO=1 node play/check/walk-test.mjs`: steps against the beat in both counts (the delay there is real), the tape running on through the press, no more than five counts of A minor nine on end going into the dance, the patten against the tape. The script holds space in the shop for 2.6 s, often less than the wait for the eleven; it has to hold until `B.now() - B.start` passes the count it wants.

## How far each has got
- **Band, Laying Out: working.** Its notes are made by the sketch's own program (`samples/make-band.py`), one per pitch and length, and played with the sketch's room, panning and bar-by-bar loudness. `tools/cmp.py` compares it with the sketch over the same 52.8 seconds.
  Pulse 0.41 (sketch 0.42); below 500 Hz 47% (sketch 50%); 500 to 1500 Hz 49% (47%); range 12.0 dB (13.7); each eleven within 1 dB; spectra correlate 0.945. It speaks about 20 ms later than the sketch; the cause is not known.
- **G on piano, Laying Out: working.** Every note of the chosen render is there in both divisions, and its frequency bands are within about 1 dB.
- Both have now run in the game. An outside listener heard the band on the Mac (`design/gemini-review/listening.md`): it matches the previews.

## The stage at the end of chapter one
- The dances last 27 counts (restored) and 19 (remade). The band used to open with 22 counts without the tune, so remade never reached it. The tune now starts at once in `laying-out-certain` and `laying-out-remade`.
- Measured with the band: restored -21.5 LUFS, remade -21.6; every tune note is louder than the notes near it; no eleven of the first six is more than 2.5 dB from the one before. The viola sits under the clarinet, as in the sketch. 
- If Laying Out is left, the stage has no music. That is on purpose.
- The dance reads the music's own count (`danceStage` in `play/src/company.js`).

## The other six sections
- All six phrases are in the new chords (`TUNE_SEVEN` in `score.js`), each cut to its section's own count. The whole is still 625 pulses.
- With the band each has now been rendered and roughly balanced (`TO_BAND`, `BAND_LOUD`). Their `-certain` cues are between -20.7 and -22.8 LUFS, except Ebb at -25.8; every tune note comes through in all six.
- The whole tune is at -21.9 LUFS. Weakest places: Ebb the first time is about 5 dB quieter than its neighbours, and the second time 10 of its 14 tune notes come through.
- With `'piano'` several of these cues are still too loud (Piet about -15). Nobody has worked on that.
- Chapter one does not play them.

## Render and measure
Needs node with playwright, and python with numpy and ffmpeg. `make-band.py` needs scipy too.

    cd score/tools
    node render.cjs ../score.js /tmp/out_ jobs.json b_sketch b_wrong    # makes /tmp/out_b_sketch.f32 and .json
    python3 cmp.py /tmp/out_b_sketch.f32                                # against the sketch
    python3 voices.py /tmp/out_b_wrong.f32                              # loudness, jumps, and which instrument is buried
    ffmpeg -f f32le -ar 44100 -ac 2 -i /tmp/out_b_wrong.f32 -b:a 192k x.mp3

In `jobs.json`, `b_` is the band, `p_` the piano, `stage_` the end of chapter one and the tram, `six_` the later sections. `b_sketch` is laid out like the sketch, for `cmp.py`. `b_whole` and `p_whole` are the whole tune and take minutes. If the score needs a note or a length it did not need before, run `node need.mjs`, then `python3 ../samples/make-band.py`.

## Next
1. Rebuild the game, play chapter one through, and have the developer confirm band or piano by ear (`preview/`, names ending BAND or PIANO).
2. Decide whether waiting up to 8.8 s in the shop is too long for a player. The other choice is to begin on the tape's next chord, at most 4.8 s away (`join` in `play/src/bout.js`).

## Do not undo
- 150 pulses to the minute, a count of two pulses, elevens as 5+6 or 7+4, 625 pulses in all. The dance and the bouts read this clock.
- The cue names and the functions of `score.js`. `play/src` depends on them.
- The notes of Laying Out (`FIGURE`, `TUNE_SEVEN[0]`, `FIELDS_SEVEN`): they are what the developer heard and chose.
- `'piano'` as the other arrangement, one line away.
- The recordings are CC0 and credited in `CREDITS.md`. Add nothing that is not. No real composer or piece is named, quoted or imitated anywhere. Nobody has searched whether the tune resembles an existing one; the four-chord loop itself is common property.
