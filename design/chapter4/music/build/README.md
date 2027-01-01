# Version T built into the score

31 December. The developer chose T ("T sounds great to me"). Gemini (Neon XHigh, the engine conversation) built it into `score/` and made the few changes in `play/src/` that the game needs to play it; [gemini-answer.md](gemini-answer.md) is its report as it wrote it, with the cue options, the tables and the game-side lines one by one. This note is what was checked from the Mac before the branch was pushed, and what was changed after the build.

## What there is now

- **Two new instruments** in the band's file for chapters two and later (`score/samples/band-company.js`): the solo viola (32 takes) and the thumb-plucked cello (25), and one more horn note. Chapter one loads nothing new.
- **The four cues the game asks for, now 36 pulses from Noor's foot** and T's notes: `learn-mooring-piet` (goes round; `post: 'none'` leaves the foot out), `mooring-piet-certain` (alone and one note short by default; `{ post: 'rope', wrist: true }` when Noor's half was remade: the rope on pulse 1, and the cello's D3 completes pulse 36, with no horn, because she has not danced), `mooring-together` (the horn, her five feet, the missing note played on 36; `wrist: false` leaves it short), `mooring-piet-remade` (the rope, the last eight pulses at two thirds of the speed).
- **The run from the top goes on into his half:** a stretch `mooring-piet` of 18 counts, and the cues `top-mooring-piet` and `heart-mooring-piet`, with the waits the other stretches have.
- **Noor's foot and the rope are played by the score,** in the band's room and on its clock: inside the cues, alone on the same 36 (`mooring-foot`), and as single sounds (`bare-foot`, `rope`).
- **Not touched:** the whole-tune cues that still carry his old line on 48 pulses (`mooring-certain`, `rehearsal`, `performance`, `flood`). They wait for the later chapters; Gemini's answer says what they will need so that the whole stays 625.

## Changed from the Mac after the build

One line in `score.js` (`writtenStretch`, the `mooring-noor` plan). Gemini had Noor's half end in the longer run with the loop's last bar (D4 for two pulses, E4 for one). It now ends as it does in chapter three's run and as in the sketch the developer chose (D4 for one pulse, E4 for two, on her last count, the organ's closing chord), and his first pulse comes on the pulse after. With that line `top-mooring-piet` is `top-mooring-noor` to the sample up to his first pulse (largest difference 1.2e-7).

## Checked from the Mac

`measured-from-the-mac.py` on renders made with `jobs-from-the-mac.json`; `takes-unchanged.mjs` for the sample file.

- **The notes are T's.** Every built form against `versions.json`, pulse by pulse: nothing missing and nothing extra in `mooring-piet-certain` (both ways), `mooring-together` (both ways), `mooring-piet-remade`, two rounds of `learn-mooring-piet` at each speed, his half inside the run, and the foot alone. The remade form's last eight pulses are 0.6 s apart.
- **The foot and the rope are on the grid** (0.00 ms off in every render).
- **The rounds' starts:** `learn-mooring-piet` from pulse 4, 12, 20 and 28 at three quarters of the speed begins on the viola's and the cello's notes of that pulse; with `post: 'none'` no foot sounds; at memory .6 the viola keeps 12 of 20 notes, the cello 6 of 36, the foot all 5.
- **The run:** a key that comes just in time changes nothing (same notes as no wait). A late key before his counts 3, 11 and 16: the music stands still for 2 s, comes back with every note of the return count at memory .6 as at memory 0, and thins on the count after.
- **Levels:** the six forms are 0.5 to 0.9 dB over `mooring-noor-certain` by RMS over the danced length; in the run his half is 0.4 dB over hers. No peak over 0.52.
- **The foot is plain in the music:** between 2.5 and 7 kHz the five feet are at -41 to -36 dB and no other pulse is over -48.
- **The foot against the game's old one** (Gemini's render of both, measured here): the new one has the higher peak (0.71 against 0.66) and is 5 dB over the old one when weighted as the ear hears, 10 dB over it between 1 and 4.5 kHz; the old one has 4 dB more under 250 Hz and 3 dB more unweighted. On small speakers the new one is the plainer; on a big system the old one had more thump. The old one in that render is Gemini's copy of `noise4`'s recipe, not the game's own output.
- **Nothing else moved.** Of the 54 cues in the regression set as it was before the build, 52 have the same notes and the same sound within 2e-5; one is `mooring-piet-certain` itself; one (`learn-laying-out` with memory moving) has the same notes and differs by 4e-5, which is what its chance in the sound gives. All 173 takes that were in `band-company.js` are in it unchanged, with 58 added. `band.js`, `chapter1.js` and `company.js` are the same files.
- **Played, flat figure, windowless, once each on the built game:** chapter four from `?from=all` with the run from the top and late keys, to its card; and chapter four whole from its beginning. Results are in the mailbox entry that came with the branch.

## Not checked from here

- **Nobody has listened** but Gemini. `renders/` has the built cues for the developer's ear: the game's own engine, not the sketch.
- **Picture against sound.** The showings now start the cue so that pulse 1 falls where the foot falls, and follow the music's clock. No one has watched that. One thing is known to be off: **the rope's sound is now on pulse 1, 0.8 s in, where the picture lets go of the rope; before, the sound came at 1.15 s, when it reached the floor.** Either the picture lets go about 0.35 s sooner or the sound is asked for later; that is the game side's choice.
- **A hang in the middle of a round:** the music's foot goes on at its own eights while the strip waits; Gemini's answer, section 8.
- The stage showings and `HisHeart4` were driven by Gemini's probe, not again from here. Chapters five to seven were not played; their files are not changed, and `Top5` still asks for `top-mooring-noor` and its own count after it.

## Settled in the game afterwards, 1 January

The two points above about picture against sound, measured in the built game (flat figure, windowless) and changed in `play/src/` only. Nobody has listened yet.

- **The rope** is silent when it is let go of and sounds when it lands. The sound stays on pulse 1; the picture lets go .32 s before it (`OPENS` in `chapter4-watched.js`), so the near end is on the floor within two frames of the sound.
- **A hang:** after any wait the music, and the foot in it, used to be whole counts off for the rest of the round. The rounds now ask `post: 'none'`; Noor's foot is a single `bare-foot` asked for so as to be heard as it lands; and while she hangs, or has not come in, the cue is cut, and begins again on the next pulse she can be on (`hush()`, `again()`, `feet()` in `chapter4-rounds.js`). `score.wait()` answers null for `learn-mooring-piet`: it holds only cues with `stretches` or `ebb45`.
- **From the top and by heart:** the foot in the music had no foot in the picture. Noor lifts and lands hers there too (`lift` in `chapter4-top.js`).
