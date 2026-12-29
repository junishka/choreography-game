# Score: where it stands

## What plays now
- The engine is `score/score.js`. The game picks its arrangement in one line, `LED_BY` in `play/src/sound.js` (line 5). It is now `'band'`.
  - `'band'`: the outside musician's second sketch in its own sounds. The developer leans this way ("v2's own sound than piano... I guess?"). Not yet confirmed.
  - `'piano'`: the same notes with the recorded piano on the tune. This was the developer's earlier choice.
  - `'old-piano'`, `'old-organ'`: what the game played before. Nobody chose them.
- `play/dist` was not rebuilt by this round. Build it before judging anything in the game.
- The shop tape is Ruth's piano on a cassette in both arrangements, on purpose.

## How far each has got
- **Band, Laying Out: working.** Its notes are made by the sketch's own program (`samples/make-band.py`), one per pitch and length, and played with the sketch's room, panning and bar-by-bar loudness. `tools/cmp.py` compares it with the sketch over the same 52.8 seconds.
  Pulse 0.41 (sketch 0.42); below 500 Hz 47% (sketch 50%); 500 to 1500 Hz 49% (47%); range 12.0 dB (13.7); each eleven within 1 dB; spectra correlate 0.945. It speaks about 20 ms later than the sketch; the cause is not known.
- **G on piano, Laying Out: working.** Every note of the chosen render is there in both divisions, and its frequency bands are within about 1 dB.
- **Not done for either:** a run inside the real game. `sound.js` bundles without errors, and that is all that was tried. Nobody has listened to any of this; only measurements were made.

## The stage at the end of chapter one
- The dances last 27 counts (restored) and 19 (remade). The band used to open with 22 counts without the tune, so remade never reached it. The tune now starts at once in `laying-out-certain` and `laying-out-remade`.
- Measured with the band: restored -21.5 LUFS, remade -21.6; every tune note is louder than the notes near it; no eleven of the first six is more than 2.5 dB from the one before. The viola sits under the clarinet, as in the sketch. Her hands at the end (`short-count`): -26.6. The tram: -26.0.
- If Laying Out is left, the stage has no music. That is on purpose.
- Read from the code, not checked in the game: the music's count one comes about 0.5 s after the cue and the dance's about 1.3 s after it, so the stage dance would be one count behind the music. The dance's start is in `startFinale` and `danceStage` in `play/src/company.js`.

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

## Next three
1. Rebuild the game, play chapter one through, and have the developer confirm band or piano by ear (`preview/`, names ending BAND or PIANO).
2. Look at whether the stage dance is one count behind the music, and fix it in `play/src/company.js` if it is.
3. In `story/bible.md`, "The harmony moves perhaps once a minute" and "The chords now move every bar of eleven counts" are false: they move twice in an eleven.

## Do not undo
- 150 pulses to the minute, a count of two pulses, elevens as 5+6 or 7+4, 625 pulses in all. The dance and the bouts read this clock.
- The cue names and the functions of `score.js`. `play/src` depends on them.
- The notes of Laying Out (`FIGURE`, `TUNE_SEVEN[0]`, `FIELDS_SEVEN`): they are what the developer heard and chose.
- `'piano'` as the other arrangement, one line away.
- The recordings are CC0 and credited in `CREDITS.md`. Add nothing that is not. No real composer or piece is named, quoted or imitated anywhere. Nobody has searched whether the tune resembles an existing one; the four-chord loop itself is common property.
