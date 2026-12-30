# Score: where it stands

## What plays now
- The engine is `score/score.js`. The game picks its arrangement in one line, `LED_BY` in `play/src/sound.js` (line 6). It is now `'band'`, and `play/src/sound.js` loads both `samples/chapter1.js` and `samples/company.js` so chapter two's Herring cues play on the same band (`band-organ`, `band-clarinet`, `band-bassclar`) as chapter one.
  - `'band'`: the outside musician's second sketch in its own sounds. The developer leans this way ("v2's own sound than piano... I guess?"). Not yet confirmed.
  - `'piano'`: the same notes with the recorded piano on the tune. This was the developer's earlier choice.
  - `'old-piano'`, `'old-organ'`: what the game played before. Nobody chose them.
- The shop tape is Ruth's piano on a cassette in both arrangements, on purpose.

## After the listening: what was mended
- **Steps in a count.** They are asked for one output delay early, to be heard on the count: `ahead()` and `on` in `play/src/sound.js`, `latency()` and `heardAt` in `score.js`. The knocks on the tram do the same. In the game in headless Chromium, with the browser made to report 80 and then 250 ms of delay, every counted step was scheduled within 6 ms of its count.
- **The shop.** Holding space no longer starts the tape again. The count begins at the tape's next eleven, so the player may hold for up to 8.8 s before the first step. Letting go before that costs nothing.
- **Placing to dance.** The dance's cue waits for the end of the eleven that is playing. The dancers stand ready meanwhile, up to 8.8 s, and then go with the music (within 0.02 of a count).
- **Levels.** Pattens are 6 dB lower, knocks about 4, steps on wet stone about 7. The tape is up 1.4 dB, the tram and the short count 2.2: -23.2, -23.8 and -24.3 LUFS against about -21 for the dance.
- **The room** has the right strength whichever context decodes it. In browsers that take the encoder's silence off, the first 4 ms of the marimba are no longer cut. The 21 microseconds at the room's end were left alone.
- **Chapter two (Herring) speed, telephone, balance, and chapter one ear fixes (30 December).**
  - Cues now accept a `rate` multiplier (`pd = 0.4 / rate`, default `1`). Chapter one's cues stay at `rate: 1` (0.4 s/pulse, 0.8 s/count) with zero timing change. Chapter two's Herring cues (`shoal`, `herring-certain`, `herring-remade`, `learn-herring`, `count-lost`) run at `rate: 1.101` (0.3633 s/pulse, 1.090 s per 3-pulse count), matching `RATE = 1.101` in `play/src/clip.js` and Herring's captured 32.7-frame count.
  - `playBand` now releases held takes cleanly when `n.dur < take.dur - 0.03` (at `n.dur - 0.035`, `tau = 0.045`) so faster cues do not change pitch, cut tails abruptly, pile up, or bleed into Herring's empty thirteenth pulse; 100% of chapter one's band notes still play whole.
  - `placeSeven` respects `o.square` (12-pulse bars for `shoal`), `shoal` and `herring-certain`/`herring-remade` open with `intro: 0` so the tune starts on count 1, and `BAND_LOUD.shoal = 0.66` balances `shoal` beside Herring and Laying Out.
  - `herring-certain` (`full: true`) now adds native `band-marimba` pulse accompaniment and `band-viola` inner harmony across pulses 0–11 while keeping the 13th pulse (pulse 12) completely empty (`0` notes, `-31` to `-38 dB` reverb breath), matching the body and band richness of `herring-remade` and `laying-out-certain`.
  - `short-count` keeps Chapter 1's exact 0.4 s pulse clock and MIDI 69 (`A4`) notes (`0.0000 ms` timing difference) but swaps out the harsh struck Renaissance reed (`solo`, `-12.2 dB` 3rd harmonic at 1320 Hz) for a soft `band-organ` tone through a `560 Hz` low-pass (`level: 0.4`, `room: 1.05`, `people: 0`, reducing 1–4 kHz harmonic energy by ~14 dB and eliminating the click attack).
  - Fixed cue-cutoff phantom noise burst: `endLayer` now stops any unstarted pre-start `people` sound (`layer.pre`) and future scheduled notes (`n.start >= at - 0.005`), and `'switch'` pre-start clicks are restricted to tape cues (`cue.tape > 0.5`). `applyTone` also glides `setTape` back to `0` when music stops (`this.current` is null) so footsteps after the shop cassette are no longer filtered through cassette EQ.
  - Added synthesised twin-gong studio telephone `'phone'` (`score.sound('phone')` and `{ stop: true }`) routed through its own across-the-room studio path (bypassing cassette `tape`) that damps cleanly when answered and silences completely (including room tail) when paused or hidden, plus `rain-square` cue and `'tram-door'` / `'tram-leave'` single sounds for chapter two's square and bench.
  - Wired the optional `call-five` and `call-six` hooks into `writtenChairs` (pulses 0 and 10 of `tape-laying-out`) so recorded takes of Ruth's voice will play in `'band'` and `'piano'` once recorded and added to `samples/chapter1.js`; no synthetic voice was invented. See `design/review/sound-gemini.md` for full chapter one & two listening findings.
- **Piece so far (`top-herring`) and recut Herring stage cues (30 December).**
  - Added `'top-herring'`, driven by the extensible `STRETCHES` table (`laying-out`, `rise`, `herring`), so chapter two's run from the top plays Laying Out (0 to 27.333 s, 34 counts at `rate: 1` with the developer's exact Laying Out notes through pulse 65, a 2-pulse Fmaj7 seated settle and a 4/30 s breath), the getting up (27.333 to 33.467 s, 5 counts of 3 pulses at `rate: 45/46`, climbing D6/9 to G6/9 with an empty breath pulse before Herring), and Herring (33.467 to 47.636 s, 13 counts at `rate: 1.101`, three empty thirteenth pulses, a resolving Am9 ending chord, room tail and silence) with no break or fade. Supports `{ memory: 'follow' }` and `setMemory()`.
  - Added `score.wait()` and `score.go({ by })`, plus stretch-aware `score.onCount('top-herring' | 'stretch', ...)` and `score.clock()` (`stretch`, `count`, `of`, `countSeconds`, `waiting`, `waitedSeconds`, etc.). After `wait()`, the current count finishes and the band vamps quietly on its chord without advancing the count; `go()` resumes in time on the next count (default) or pulse, shifting all later joins and the ending by the exact time waited.
  - Recut `herring-certain` (13 counts, 39 pulses at `rate: 1.101`, 14.17 s) and `herring-remade` (13 counts, 39 pulses at `rate: 0.734`, 21.25 s) to end with the dance on a cadential third bar (D6/9 to G6/9), a third empty thirteenth pulse, a resolving Am9 chord, the room's tail and silence (with cassette hiss turned off cleanly once the tail finishes). `herring-remade` keeps its dual harmonised clarinets over organ and bass clarinet without marimba or viola, and six longer/fade clarinet takes were appended to `samples/band-company.js` (+176,749 bytes, `samples/band.js` untouched) so its slower 3- and 6-pulse notes sustain whole. `learn-herring`, `shoal` and `count-lost` are untouched.
- **Not mended (files outside score/clip scope):** Ambrose's steps beside her, and the steps and pattens in the final dance, are set off by the picture, so they are still heard one output delay late. `count-lost` still bypasses `toBand()` because of `freeze: 0`. Chapter two story/world lines still need to be applied in the cloud session: `play/src/chapter2.js` (`'fingertip'` → `'phone'` + `{ stop: true }`), `story/chapter2.ink` (`# music: off` after `herring-far-side`, `# music: rain-square` in square/bench, `# music: off` entering porters), and `play/src/flock.js` (`knuckle`/`rail` → `'tram-door'`/`'tram-leave'` and optional crowd footstep cap).
- **Mac `walk-test.mjs` fixed (30 December):** moved `window.__ctxs` and `AUDIO=1` `AudioNode.prototype.connect` hooks to `Page.addScriptToEvaluateOnNewDocument` before `Page.navigate` so `AUDIO=1` on the plain address records from the opening card Space press, including the training room.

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
- Chapter one does not play them. Chapter two plays Herring's cues (`shoal`, `learn-herring`, `count-lost`, recut 13-count `herring-certain` at `rate: 1.101` and `herring-remade` at `rate: 0.734`) and the combined rehearsal run `top-herring`.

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
- Base clock of 150 pulses to the minute (`rate: 1`) for chapter one (a count of two pulses, elevens as 5+6 or 7+4, 625 pulses in all). Chapter one's dance and bouts depend on this clock staying unchanged; per-cue `rate` (`1.101` for Herring) only affects cues that set it.
- The cue names and the functions of `score.js`. `play/src` depends on them.
- The notes of Laying Out (`FIGURE`, `TUNE_SEVEN[0]`, `FIELDS_SEVEN`): they are what the developer heard and chose.
- `'piano'` as the other arrangement, one line away.
- The recordings are CC0 and credited in `CREDITS.md`. Add nothing that is not. No real composer or piece is named, quoted or imitated anywhere. The tune was searched against existing music on 29 December and nothing was found that needs a change (`design/tune-check/`); the four-chord loop itself is common property.
