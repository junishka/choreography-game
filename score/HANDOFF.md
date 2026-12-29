# Score: where it stands

## What plays now
- The engine is `score/score.js`. The game picks its arrangement in one line, `LED_BY` in `play/src/sound.js` (line 5). It is now `'band'`.
  - `'band'`: the outside musician's second sketch in its own sounds. The developer leans this way ("v2's own sound than piano... I guess?"). Not yet confirmed.
  - `'piano'`: the same notes with the recorded piano on the tune. This was the developer's earlier choice.
  - `'old-piano'`, `'old-organ'`: what the game played before. Nobody chose them.
- `play/dist` has NOT been rebuilt, so the built game still plays the old music until it is.
- The shop tape is Ruth's piano on a cassette in both arrangements, on purpose.

## How far each has got
- **Band, Laying Out: working.** Its notes are made by the sketch's own program (`samples/make-band.py`), one per pitch and length, and played with the sketch's room, panning and bar-by-bar loudness. `tools/cmp.py` compares it with the sketch over the same 52.8 seconds.
  Pulse 0.41 (sketch 0.42); below 500 Hz 47% (sketch 50%); 500 to 1500 Hz 49% (47%); range 12.0 dB (13.7); each eleven within 1 dB; spectra correlate 0.945. It speaks about 20 ms later than the sketch; the cause is not known.
- **G on piano, Laying Out: working.** Every note of the chosen render is there in both divisions, and its frequency bands are within about 1 dB.
- **Not done for either:** a run inside the real game. `sound.js` bundles without errors, and that is all that was tried. Nobody has listened to any of this; only measurements were made.

## The other six sections
- All six phrases are written in the new chords (`TUNE_SEVEN` in `score.js`), each cut to its section's own count. The whole is still 625 pulses.
- With `'piano'` the whole tune renders: last full check, 50 of 56 chords and 261 of 287 tune notes came out clearly. Piet's phrase is the weak one (38 of 56). Levels were adjusted again after that and only partly re-measured. Several single-section cues are too loud (Piet about -15 LUFS; Laying Out is about -20).
- With `'band'` the six have their notes (`samples/band-company.js`, `TO_BAND` in `score.js`) but have never been rendered or balanced.
- Chapter one does not play them.

## Render and measure
Needs node with playwright, and python with numpy and ffmpeg. `make-band.py` needs scipy too.

    cd score/tools
    node render.cjs ../score.js /tmp/out_ jobs.json b_wrong p_wrong     # makes /tmp/out_b_wrong.f32 and .json
    python3 cmp.py /tmp/out_b_wrong.f32                                 # against the sketch
    ffmpeg -f f32le -ar 44100 -ac 2 -i /tmp/out_b_wrong.f32 -b:a 192k x.mp3

In `jobs.json`, `b_` is the band and `p_` the piano. `b_whole` and `p_whole` are the whole tune and take minutes. If the score needs a note or a length it did not need before, run `node need.mjs`, then `python3 ../samples/make-band.py`.

## Next three
1. Rebuild the game, play chapter one through the tape, the steps, the wrong count and the decision, and have the developer confirm band or piano by ear (`preview/1-` to `3-`, names ending BAND or PIANO).
2. Bring `score/README.md` up to date. It still describes the old chords and tune. It should give the new ones in note names and say that Laying Out was composed by the outside musician and chosen by the developer by ear. In `story/bible.md`, "The harmony moves perhaps once a minute" and "The chords now move every bar of eleven counts" are now false: they move twice in an eleven.
3. Render and balance the whole tune with the band, then the single-section cues in both.

## Do not undo
- 150 pulses to the minute, a count of two pulses, elevens as 5+6 or 7+4, 625 pulses in all. The dance and the bouts read this clock.
- The cue names and the functions of `score.js`. `play/src` depends on them.
- The notes of Laying Out (`FIGURE`, `TUNE_SEVEN[0]`, `FIELDS_SEVEN`): they are what the developer heard and chose.
- `'piano'` as the other arrangement, one line away.
- The recordings are CC0 and credited in `CREDITS.md`. Add nothing that is not. No real composer or piece is named, quoted or imitated anywhere. Nobody has searched whether the tune resembles an existing one; the four-chord loop itself is common property.
