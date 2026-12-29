# Gemini's reviews, 29 December

Eight reports written by Gemini (Antigravity in print mode, `gemini-4-neon-xhigh`) on the Mac, each working alone in a copy of the repository with one written request. They are kept as Gemini wrote them. Paths that begin `tree/` or `code/` are the repository's own paths. The first four copies were of the merged source just before `16518df`, the last two of `cdb7490`, so a few line numbers have moved.

Gemini reads and measures well and is sure of itself in both. Nothing here was acted on until it had been checked against the code or the running game. What was checked, and how, is below.

| Report | Asked for | Read it if |
|---|---|---|
| [code-review.md](code-review.md) | A pre-release read of `play/src/`, `score/score.js` and the merge: anything that walks her without a key, anything left of a quality switch, the room light on the card, the band's room, places a player can get stuck | you work in `play/src/` |
| [first-reading.md](first-reading.md) | A cold first reading of chapter one from `story/check/transcript.txt` and twelve pictures of the game, then again with `bible.md` "Plain telling" and the ink open | you work on the text |
| [motion-joins.md](motion-joins.md) | Where the two trackings of the dance are joined in `motion/motion.json`, and whether any join shows | you work on the motion |
| [listening.md](listening.md) | Listening to, and measuring, a recording of everything the game played during one scripted run of the chapter, against the previews in `score/preview/` and a log of the game's clocks | you work on the music |
| [listening-2.md](listening-2.md) | The same on a second recording, from `cdb7490`, in which both counts are played through for three rounds each (`PLAY_COUNT=1`) | you work on the music |
| [fix-review.md](fix-review.md) | An attempt to refute the fixes pushed at `cdb7490`, patch in hand | you touch the final dance, the stage or saving |
| [dance-review.md](dance-review.md) | The same on the patch that answers it, before that was pushed, with the cloud session's coming change to the dance's cue beside it | you touch the final dance or its music |

## The code review: what held up

Checked by running the game in headless Chrome with real key presses (`play/check/walk-test.mjs`, which gained four options for this: `RELOAD_AT`, `COUNT_TAP`, `END_SPACE`, `WINDOW`), or by reading the code where a run could not show it.

| # | Finding | Checked | Result |
|---|---|---|---|
| 1 | A save taken up at the tram door seats her again, and she cannot reach the door | run: reloaded at the door, held Right for 2.5 s | Real: she did not move. Fixed in `start()` and `standOnTram()`; now she walks 3.3 m |
| 2 | M on the tram with no sound clock never finishes | read | Real, though it needs the sound to be blocked. `Fingers.mark()` now starts the clock as `down()` does |
| 3 | In a narrow window the two outer crosses on the stage cannot be reached | run at 1000 by 900 | Real: she stopped at 6.72 m, Casimir's cross is at 7.39 m, and only M went on. Now the picture goes with her when the row does not fit; all four pairs placed |
| 4 | One tap of an arrow after a count has begun ends the count and the story goes on | run | Real. The clause is gone from `boutMove()`; M is the way out and is on the page |
| 5 | Number keys act on placed and held choices; a click on a line finishes a hold | read | The number-key part is fixed: a number takes only the answer that shows that number. Clicks are left as they are (the README says a click presses the thing she is standing at): yours to decide |
| 6 | On the stage, walking with space held sets the pair down wherever she is; letting go early still walks her to the cross | read | Real. Letting go stops her, walking off lets go, and the pair goes down only on the cross |
| 7 | The band's room: gain when resampled, one-channel take, a start past the end | read, and the arithmetic | Real (0.7 dB loud at 48000 Hz). Fixed. Its points 4 and 5 (21 microseconds at the tail; marimba attacks in Safari) not acted on |
| 8 | Eight WebGL contexts, no handling of a lost one | read | True as counted. Not changed: under every browser's limit, and nothing has lost a context in any run. Worth a look before Safari |
| 9 | The slip "Keep space held down here" could never show | read | Real. It now shows when she stands at a thing that has to be held, until she has held one |
| 10 | `# at: coat` has no place; `# away` answers take a number | read | True. Not changed: story and sets |
| 11 | Down held while seated or lying folds her into a kneel | read | Real. Fixed |
| 12 | In the lean, hands join from the wrong side of Ambrose | read | Real. Hands join once she has been stood beside him. The `walkTo` in `startBout` is left (it is cancelled at once) |
| 13 | Slips that say "hold" in press-once mode; the dance's first slip flashing after the last dancer | read | The flash is fixed. The wording is not changed: `how.js` |
| 14 | `src/figure.js` still lowers quality for a software renderer | read | Real. Coming with the faster figure code |
| 15 | The tinter resizing its canvas every frame for a small figure | read | Real for figures under about 128 pixels. Fixed. Its other points not acted on |
| 16 | The next pair is not in her hands if she reaches the next cross within two seconds | read | Real. Fixed in `Place.down()`. The save not keeping Pell's pose or who is sitting: not changed |
| 17 | Space on the closing card begins the chapter again | run | Real: one tap and the card was gone with the save. The card is now what is attended to, not the button. Pause and timers, the travel line in the shop, click places on the tram: not changed |

Found while testing number 1, not in the report: a room that is only a picture (training room, tram, lobby, stage) threw in `render()` if it was drawn before its picture had been decoded, and the frame loop stopped for good. It happens on a second visit, when the fonts are already there and the save is taken up at once. Both ends are fixed: the room draws bare paper until its picture is in, and a frame that throws no longer stops the next one.

## The first reading

Not checked line by line: it is a reader's report, and that is its use. Two cautions. The pictures it was given came from the scripted play-through, which goes through each scene in seconds, so some "picture against text" notes (Ambrose standing while the line says he is down, who is where on the steps) are the script's doing and not the game's. Its list of contradictions of fact inside the chapter (section 10) was not verified.

## The joins

Spot-checked three of its measurements against `motion/motion.json`, all three right: the forearm, hand and neck are at their shortest of the whole dance at frames 92 and 93 (J01); the hip line turns about 90 degrees in five frames at 1112 to 1117 (J05); and the left toe moves 18 cm in depth across frames 3684 to 3696 while the pelvis moves under 4 cm (J15; Gemini says 22.5 cm). Its verdict: eleven of fifteen joins cannot be seen, and two are worth repairing, J15 at 123.0 s and J05 at 37.2 s. Neither is in a part of the dance the walking game takes from the capture (her two walks, frames 103 to 138 and 1260 to 1296 in `body.js`, and by the report a sit at 3810 to 3858); they show only where the whole dance is played. Five of the fifteen picture strips are kept in `joins/`; `joins/analyze_joins.py` makes them all.

**Both are repaired** (`tools/motion/gemx/settle.py`, the three tables at its top; `tools/motion/gemx/README.md` says what each does). Before and after, from the front and from above: [`joins/repair_37.20s.png`](joins/repair_37.20s.png), [`joins/repair_123.00s.png`](joins/repair_123.00s.png).

- **J05, 37.2 s.** Gemini's reading was that the two passes disagree about a turn. Frame by frame it is narrower than that: inside the stretch the first pass holds, its hips stand still for four frames (1108 to 1111) and then turn 130 degrees in seven, and its ears turn the other way from her body from frame 1103; the second pass turns steadily, 8 to 13 degrees a frame. The rule handed back exactly across the snap. Now she is handed back at frames 1105 to 1115 and her head at 1099 to 1105. Most turn in one frame, before and after: hips 21 and 14 degrees, ear line 39 and 12 (the second pass alone: 13 and 13). Her left hand, which the first pass has on the floor, stays within 5 cm of it through the hand-back.
- **J15, 123.0 s.** She sits still to the end, and the passes put her crossed left foot 20 cm apart, so the rule's third of a second slid it at a metre a second. The first try handed all of her back over three seconds; that mixed two different timings of her arms rising, so only the legs are handed back slowly (frames 3706 to 3796) and everything above the hips is as it was, to the tenth of a millimetre. Left toe, most speed: 103 cm/s before, 28 after (the first pass alone: 23).

With the tables empty the script writes the earlier file byte for byte. Frames changed: 1095 to 1130 and 3679 to 3801. The three stretches the walking game takes are identical. Not repaired: J03 at 35.3 s, where the ear line also turns fast (Gemini passed it; it is noted for whoever looks next).

## The listening

The recording was made by `walk-test.mjs` with `AUDIO=1` from the build of `16518df`: after the band's room was mended, before its level was scaled and before the final dance was put on the music's count. The script does not read and marks each count with M after three steps, so scenes are short and no count is played through.

What it found, in short: the band sounds wherever it should and matches the previews (the final dance correlates 0.97 to 0.98 with `stage-1-restored-BAND.mp3`, loudness within 1 LU); nothing clips (peak -9.6 dBFS), clicks or drops out; the room was about 0.7 dB wet, as the arithmetic said, and is now scaled. It recommends keeping the band, and says plainly that it is a matter of taste. It could not name a well-known piece the tune is close to, and could not search for one.

Checked here:

- **Footsteps in a count sound 75 to 105 ms after the music's beat.** Read in `score/score.js`: `clock()` gives the count as it leaves the loudspeakers (`heard()` takes the output latency off), and `sound()` starts a footstep at `ctx.currentTime + .005`. So a footstep asked for when the heard count crosses a beat sounds one output latency after that beat, and the picture is with the beat. The lag is the machine's output latency: about 80 ms in this recording, more on wireless headphones. Not changed: it is a decision about the score.
- **The final dance's footsteps 270 to 308 ms late.** That was the dance on its own clock. The dance now follows the music's count to within 0.02 of a count, which leaves it the same one-latency lag as the counts.
- **In the shop nothing but the cassette piano is heard**, and holding space to begin the count starts the tape again from its first bar, cutting the tune off. True of this recording. Whether the band is heard in the shop after a count played through was not covered, because the script does not play one through.

## The second listening

The recording is `walk-test.mjs` with `AUDIO=1 PLAY_COUNT=1` on the build of `cdb7490`: 411 seconds, the shop's count played for three rounds (space let go after 7.10 to 7.12 counts each time) and the steps' count for three (7 and 4), the restore ending. Gemini was given the log of the game's own clocks beside it.

What it found, in short. The shop is one piano on a cassette from switch to fade, and the tune does come in under her second and third rounds; nothing of the band is heard there (the cloud session says that is the design). On the steps it is the band, and it clears round by round: hiss down 11 dB, 4 LU louder, 5 dB more bass from the first round to the third. Every footstep in both counts is 63 to 86 ms after the music's beat, the same for all 42 of them, which is the machine's output latency. In the final dance all eight patten landings are now 62 to 97 ms after their count (they were 261 to 291). Nothing clips, clicks or drops out. The room on the band is within a tenth of a decibel of the preview's.

Checked here:

- **The walk that opens the final dance is still 190 to 250 ms late**, while the landings are right. Read in `danceStage()`: the two of them are walked by `clamp((target - x) * 6, -1, 1)`, a pull toward a place that moves with the count, and a pull of that strength trails a steadily moving target by about a sixth of a second. The landings are set off by the count itself. Not changed: it is the dance's making, and the cloud session has the file.
- **A cassette switch sounds outdoors on the tide steps** (264.8 s in the recording). It is the "somebody, before every start" of `startCue()` in `score/score.js`: one of gasp, chair, thump, switch or page by a hash, and here the hash chose the switch for `laying-out-certain` on the steps. The cue then lasted 1.4 s only because the script reads ten lines in that time.
- **Footsteps keep the last cue's room and tape after the music stops.** `applyTone()` says so on purpose ("after a stop, the room and the tape stay as they were"). The effect Gemini measured: seventy seconds of walking in the shop and out on the stone steps sound boxed in the cassette's filter, and the walk from the tram to the shop keeps the tram's long room.
- **The shop tape is 2.3 LU quieter in the game than in its preview**, the final dance 0.4. Not traced.
- Its one change: make the cassette one-speaker narrow. Measured, the shop's cassette piano is 8 dB wider in stereo than the band in its room, so leaving the shop for the band does not open out. A matter for the score's author.

Not checked: its bar-by-bar table for the steps, the wow and flutter figures, the reverb time.

## The review of the fixes, and the review of the answer

`fix-review.md` found three faults in the change that put the final dance on the music's count, which had been pushed after the restore ending alone was played: the leave ending ended at once (it has no music of its own and followed the placing's), M no longer skipped, and Esc sent the dance back to its start. All three were true and are answered in `danceStage()` (`play/src/company.js`) with `place()` (`play/src/sound.js`). `dance-review.md` then read that answer before it was pushed and found five more things, all true, all changed before the push:

- the dance's music was told from the placing's by how long ago it was asked for, which a pause or a slow frame could fool: it is now told by its name;
- a pause can leave the music three and a half counts on, not two and a half (what was already scheduled is played too), which was past the point where the dance jumped to the music; and a jump in the restore ending leaves walks unwalked and pairs set down in the wrong place: the dance now never jumps, and catches up over up to four and a half counts;
- if the music began inside the half-second picture cut, by more than four tenths of a count, the dance started a count late and hurried: the allowance is now one and two tenths;
- on the stage, space pressed while still walking up to the pair that two of them share was dropped when she crossed from one's cross to the other's;
- Down held at a cross when the window lost its focus: she finished the step and set the pair down with nothing held (`blur` in `play/src/main.js` cleared the keys but no key-up came for Down).

Played after the changes, by `walk-test.mjs` on the Mac's chip, two at a time: restore twice (the dance waits 0.8 to 1.0 s for its music's first note, then is within 0.02 of a count of it to the end, count 27.01), remake (waits 1.3 s, within 0.02, ends at 19.01), leave (follows nothing, 17.3 s, ends at 20.02), M at the sixth count of restore and of leave (over on the next frame), Esc for three seconds at the sixth count of restore (the count stands still, the music comes back 1.0 to 1.2 counts on, the dance has caught it two seconds later and never goes back), space pressed a tenth of a second before the arrow is let go at three crosses (all placed, the shared pair too), Down held and the focus lost (not placed; on the build before, placed), the tram closed and opened at its door (standing, walks). No errors, 60 frames a second.

Left, and said in `MAILBOX.md`:

- **After M the stage is wrong** ([watched](stage/after-the-dance-watched.jpg), [skipped](stage/after-the-dance-skipped.jpg)). `skip()` puts the dance at its end in one frame, and the restore ending moves its people by walking: skipped, the six chalk figures kneel two metres left of their crosses, one of them behind the curtain, and Ambrose's and Berit's pairs are never set down. It was so before any of this.
- With the dance's cue made to wait for the end of the eleven (the cloud session's work in progress), the dance, which now waits for its music, would stand still for up to 8.4 seconds, 4 on average.
- The walk that opens the restore ending lands a fifth of a second after the count (see the second listening).
- `offer()` saves "seated" before a reopened tram stands her up (the cloud session has the saving).

## The third listening

[`listening-3.md`](listening-3.md). Gemini heard and measured a recording of one whole play of `62a5e5c` (the saving, the music's timing, the dance's cue on the bar, and the mended final dance together), with both counts played through. What I checked of it, and how:

| Gemini's finding | Checked |
|---|---|
| The footsteps of both counts are on the beat now: shop +1 ms (3 either way), steps 4 ms early against the band as heard. They were 63 to 86 ms late | In the game, not in the sound: `FEET=1` in `walk-test.mjs` logs every sound asked for on a count. 42 of 42 were asked 101 to 118 ms before their count while the loudspeakers needed 68 to 84. None can be late |
| In the shop the tape plays on through the press; nothing starts again; the tune is under her from the first round | Not checked beyond the log: the count joined at the tape's count 11 and the rounds were taken as 7, 7, 7 |
| Her first step sounds on the second count of the tape's eleven, not the first | Read in `boutMove()` (`world.js`): `on > (this.lastHeard \|\| 0)` first holds at `on = 1`, so nothing sounds at `B.start`. It was so before the join; the join makes it heard, because the eleven's first count now comes 0.8 s before her first step |
| The dance's cue comes in on the bar with no gap, no doubled chord and no click | Not checked by ear. Loudness with `ffmpeg`: the eleven they stand through is -28.6 LUFS (it is the seventh eleven of the placing's music, the quiet one), the dance's first eleven -20.8, the eleven before the quiet one -19.8 |
| The tram's music is 5.5 LU louder than in the second recording | `ffmpeg`, 31.3 to 49.0 s of both recordings: -20.6 against -26.4 LUFS. `BAND_CUES` in `score/score.js` gained `'pulse-lost': { level: .6 }` in `9b4b0eb`; `score/HANDOFF.md` says the tram was meant to come to -23.8 |
| A tape switch clicks alone in silence at 275.16 s, the largest jump in the file | The samples: a peak of -16.8 dBFS at 275.158 s with nothing within four seconds of it. The cause is read, not run: the line after the steps' count asks for `laying-out-certain`, which now waits for its bar (275.6 s here); the script read on to `# music: off` before that; `startCue()` had already put the "somebody, before every start" on the feet's strip for 0.44 s before the bar, and taking the cue off does not take that back |
| The eight pattens of the final dance are still one output latency late (74 to 92 ms) | In the game: each is made as the dance's count passes its mark (10.89, 12.60, 19.02, 20.52 ... 26.52 in two runs), with nothing asked ahead |
| **The walk that opens the restore ending has moved 71 ms later (261 to 315 ms late), because the dance now starts from rest** | **Not so.** Logged in the game in two runs (`FEET=1`, `results.danced`). Berit's seven steps are one to a count, but where in the count they fall is different every run: asked at 0.04 of a count before the count in one run, 0.08 to 0.15 before it in the other, and (from Gemini's times, less the latency) about 0.14 to 0.21 after it in the recorded one. `place()` in `body.js` does not set the stride's phase, so she starts the dance with whatever stride she was left in. Ambrose's steps are 1.06 and 1.2 counts apart (asked at counts 0.46, 1.19, 2.25, 3.44, 4.50, 5.71, 6.77, the same in both runs), so his cross the beat. Both then sound one output latency after they are asked |

Not checked at all: the stereo widths, the breath at the press, the levels of the small sounds, and everything Gemini only heard.

Two more ways of spoiling the final dance were played after this report, with new switches in `walk-test.mjs`: another tab in front of the game for five seconds at the sixth count (`FINALE=hide`: the picture and the sound both stop, the music is half a count on when the game comes back and the dance is with it again within a second), and the sound stopped for three seconds while the picture goes on (`FINALE=mute`: the dance goes on alone, is 3.7 counts ahead when the sound comes back, and moves at half speed for about six seconds until the music has caught it; it does not go back or jump). Both end at count 27 with no errors.

## The second code review

[`code-review-2.md`](code-review-2.md). Gemini read one day's changes to the saving, the music's timing and the stage (`cdb7490` to `86a3fe8`) and listed 26 faults. Its ground was the code only; it ran the music engine in Node and traced the rest. Every finding was then checked on the Mac before anything was changed: the engine on a stub clock, and everything a player can do in headless Chrome with real key and mouse events (flat figure for the agents' runs, the painted one for mine). The drivers are in [`code-review-2-scripts/`](code-review-2-scripts/) as they were run (their paths are the scratch folder's).

Gemini's arithmetic was right nearly everywhere. What it could not know was whether a player can reach a fault: four of its faults are real in the engine and cannot happen in the chapter. Several of its proposed fixes were wrong or incomplete; the table says which.

| # | Gemini's finding | Checked | Now |
|---|---|---|---|
| 1 | The count freezes for good if the tape is taken off while space is held in the countdown | Freezes as it says when the tape is taken off by a console call. No story line can take it off during a count, and Esc lets go of the hold first. With the sound stopped by force the countdown froze and came back | Not reachable. Left |
| 2 | Reopened one or two seconds after M in the placing: the chalk is back but the placing still wants the first dancer | Run: M, reopened 1.5 s later. The slip asks for Hedda, space at five crosses does nothing, only M again gets out | **Still there** (`Place.kept()`). Its fix is sound |
| 3 | Reopened in the final dance: silent, then music from the start against a running dance | Mine, found the same morning by `FINALE=reload` | Mended in `c16efbe` |
| 4 | A pause while a cue waits for its bar: the old eleven loses its end, or the new cue starts while paused | Engine: paused at 2.0 and resumed at 7.0, steps 30 to 43 of the old eleven are lost; paused at 6.0, the new cue's first sounds start during the pause. The "three seconds of hiss" is only the faint room air | The pause was rewritten in `3eee4af` (the count stands still). In the browser afterwards: paused in the wait and at count six, dance and music within 0.02 of a count. Not listened to |
| 5 | After a pause the count restarts from nought, so the shop's seven joins off the bar | Browser, before: paused 4 s at the tape's count 4.6, the count read 0.13 afterwards and she set off at once at the music's 7.67. On the steps, paused between the seven and the four, the four waited 5.5 s. In later rounds by the engine: 16 s, and 29 s on the tram | Mended in `3eee4af`. Browser, after: she joins at 0.02 of the eleven; the steps' count goes on from 7.12 |
| 6 | M pressed while space is held in the countdown: she stands, and letting go ends the count with no steps | Run, both builds: space at 12.6, M at 14.2, let go at 15.8: marked at once, no steps. Wider than it says: M with nothing pressed first stands silent about 8 s until the tape's eleven; on the steps M while holding and then letting go leaves her standing | **Still there** (`Count.mark()`). Its fix is half right: `down()` sets `join` again, and `mark()` calls `down()` and `up()` itself |
| 7, 9, 26, 1(a) | A cue asked while a bar cue waits; `freeze: 0` read as not frozen; a take with no `at`; the same cue asked again with `from: 0` | All four real in the engine. None reachable: after every bar cue the story's next music tag is `off`, bar cues only follow `learn-laying-out` or silence, all 60 takes have an `at`, and the game passes `from: 0` only for the learning and tape cues | Left. Its fix for 7 is incomplete (the old layer keeps its `fadeUntil`); for 9 and 26 sound |
| 8 | A pause clears the keys without letting Down go: she sets a pair down with nothing held | Run on `c671eaa`: Down held on a cross, Esc, the window left, Esc: the pair is set down. Its second case is wrong in mechanism (the hold went on being counted by the page's clock) | Mended in `3eee4af` |
| 10 a | Pressing a held line with the mouse and dragging off walks her to the thing | Run: 0.4 m to the stove | **Mended here** (`feet()`): dragged off is let go, and nothing is done |
| 10 b | Letting go after the hold is complete: she finishes the half step and the choice is made | Run: chosen 0.45 s later after 0.4 m. The hold was complete and the half step is one of the allowed ones. Its fix would throw away a finished decision | Left as it is |
| 10 c | A half step broken with an arrow leaves the choice armed: one tap makes the decision later | Run: held at the stove, broke the step with left, walked off, came back, tapped for 60 ms: the decision was made | **Mended here** (`step()`, `holding()`): the choice is forgotten when its step is broken. Same run: nothing chosen |
| 11 | With 250 ms of output latency the seventh footstep is heard after she has let go | The arithmetic is right. A sound must be sent before it can be heard on the count; it is the seventh step of a seven | By design. Left |
| 12 | A tab hidden during the dance's wait: the dance comes in a count late and hurries | Browser: one frame of dance before the sound is back, then 0.94 of a count behind at the bar and half as fast again for two counts | **Mended here** (`danceStage()`): they stand while the music cannot be read. Within 0.02 from the first count. (My first version also held after M for ten seconds; the reload agent caught it before it was pushed) |
| 13 | `# hold: none` is not acted on: a thing taken in the shop is carried to the stage | Run: the green kneeler taken during the decision was still in her hand on the stage. Not a dead end | **Still there** (`show()`). Its fix is sound |
| 14 | Looked-at things lose their colour after a reopening | Run: only with `?art=drawn`, for about as long as `since` (23 s) | **Still there**, not in the default art |
| 15 | "That was too short. Keep holding." printed falsely; "comes round in two" stuck | Run, both builds: letting go in the countdown prints it; "in two" stays until 1.5 counts after she has set off | **Still there** (`numbers()`). Its fix is sound |
| 16 | The walk-away line cannot be chosen under `?test=list` | Run. The test page only | Still there |
| 17 | An old card comes back at the foot of the page | Run on `c671eaa` | Mended in `3eee4af` |
| 18 | The tide rises again at every reopening; the tape's place alternates wrongly | Run: tide 1, 2, 3 over two reopenings (drawn art only). The second half shows on the steps instead: after two missed rounds a reopening moves her start from z 1.4 to 0.9 | **Still there** (`Count.take()`) |
| 19 | Reopened in the four seconds after M on the tram: right answers refused "until seven rounds" | Run: a right five is called "That was five. It will do for now", and that one hold ends it | **Still there**, smaller than it says |
| 20 | The index card jumps into her hand across the room | Run: 3.65 m from Pell, the card is in her hand with no cut. Its fix is wrong: without the tag Pell goes on holding the card out and she leaves without it | **Still there** |
| 21 | A save in the half second after choosing keeps a mixed state | Run, reopened 0.1 to 0.3 s after choosing: she stands through the lying lines; Pell still on the floor; the kneeler stays wrapped though the story says opened. Deferring the save does not help (the save on leaving writes the same) | **Still there** |
| 22 | Ambrose missing from his own shop | Run: only with `?art=gen`, and until a line sends him to the bench | Still there, not in the default art |
| 23 | Six small ones after a reopening | a: holding Up no longer stands her, a tap does; its fix is unsound (scripted sitting sets `want.sit` too). b: Pell stands at 0.6 instead of 2.6. c: the chalk figures are gone after the dance in restore and remake; its fix is wrong (alphas and poses need saving). d: the decision's line is held until she walks right. e: the blur restarts and settles in a second. f: the stage's camera slides 0.8 m in a second | **Still there**, all six |
| 24 | `sound.place()` gives the name asked for, not the cue playing | Only `sound.cue()` calls `score.cue()`, and both sides compare asked names | Not a fault |
| 25 | The driver's line has no strip on the picture | Run. Dropping the prefix is sound; a position alone is not (the strip needs a body with a head) | **Still there** |
| 7.5 | Walked off during the kneeler's text: "walk away" is chosen while she stands | Run: 1.9 m off, standing, tapping through: chosen, and the choices never shown | **Mended here** (`step()`): only while she is walked away from it. Standing 1.9 m off: not chosen; walked back: not chosen; walked away: chosen at 1.32 m |

Found by the checking, not by Gemini:

- **Lying down failed in ordinary play** when only one arrow had been used since the page was opened, paused or left: she lay for one frame and was stood up (`K.left !== K.right` with one of them never pressed). Mended in `World.update()`; run in the training room and on the stage, one arrow and both.
- Reopening writes one save with no count in it before the round is taken up again; the next save, half a second later, has it. Only a crash in that gap would lose rounds. Left.
- Under `?test=list` the choices show number keys that do nothing.

Not checked at all: anything by ear (the pause's last notes, the join after a pause), a touch screen, and the two findings that need other art than the default beyond what the table says.

## The review of the mends

[`mends-review.md`](mends-review.md). Gemini was given its own 26 findings back with the code as it stood at `170a4b1` (the pause rewritten in `3eee4af`, the dance's wait, the renderer's read-back) and asked which were mended and how the mends could be broken. Its table of the 26 is of that morning's code: most of what it calls "still there" has been mended since, in `56288b2` and `9453ab3`. Its eleven attempts on the mends:

| | Gemini's attempt | Checked | Now |
|---|---|---|---|
| B1 | While paused, a line clicked in the page's column still acts on the game | Browser, on `9453ab3`: paused beside the stove, the "Leave it empty" line clicked: a walk is set, and 1.5 s after going on she has walked 0.38 m to the stove with nothing pressed | **Mended here** (`pause()`): the picture and the page are `inert` while stopped. Same run: nothing happens |
| B2 | Down held, M, then Esc on the lean, the tram's hands or the steps' count: the pause lets Down go and that cuts the marked count short | Not run. Its numbers are from the bout code on a stub, before `9453ab3` changed what M does | For the cloud session |
| B3 | Esc pressed again before the sound has come back: the gate opens while paused | Not run (engine on a stub, 30 to 80 ms resume) | For the cloud session |
| B4 | Esc and another tab within 50 ms: the music runs on about 1.3 counts while paused | Not run | For the cloud session |
| B5 | The first frames after going on: a pause shorter than a quarter of a second reads a count 0.3 ahead, then back | Not run | For the cloud session |
| B6 | Paused in the middle of the shop's first walk, the next hold waits for the tape again; a pause while the child's hands answer wipes the verdict; a footstep already sent sounds after going on | Not run | For the cloud session |
| B7 | M in the dance's wait hangs for ten seconds | True of `170a4b1`, which was never pushed: the reload agent had found it the same hour | Mended before the push (`!F.over`) |
| B8 | The music taken off during the wait: the dancers stand ten seconds | Needs a console call; the story's line stands through the wait | Mended anyway: they stand only while their cue is still the one asked for |
| B9 | No sound at all on the machine: a reopened dance stands ten seconds for nothing; a cue that never starts after that, twenty | Read: `shut` did not ask whether there is a score | The first half mended (`!!this.sound.score`). The second left: a cue asked for starts |
| B10 | A new store of a different size for every drawing may churn memory on other graphics drivers | A guess, as it says. Measured only in Chrome on the M2: no warnings, 60 frames a second, reading back 0.85 ms. It is right that the test page tried a store of one size and the game uses the rectangle's | Left. Not measured on any other browser or card |
| B11 | The sync object is not deleted when the wait fails; a canvas 0 pixels wide; a context handed in from outside | Read | The first mended. The other two cannot happen in the game |

What it found clean, by running the code on stubs: the leave ending does not wait; a key within ten seconds of reopening brings the dance in with the music; no state of `danceStage()` stands for ever; a rectangle of no area cannot come out of `sit()`; a window resized between the read and the read-back drops the pending read.

## The pause, by ear

[`listen-pause.md`](listen-pause.md) (Neon XHigh) and [`listen-pause-carbon.md`](listen-pause-carbon.md) (Carbon High): the same six recordings given to both, each working alone. The recordings are what the game sent to the loudspeakers on `9453ab3` with the mends of `c287fa1`, made with `AUDIO=1` in `walk-test.mjs`: Esc for four seconds before the first hold in the shop, Esc between the seven and the four on the steps, Esc for three seconds at count six of the final dance, Esc while the dancers stand waiting, another tab in front for five seconds in that wait, and the dance with nothing done to it. The recorder stands still while the sound is stopped, so the stopped seconds are not in the files: what was judged is how the sound goes out, how it comes back, and whether everything is still together afterwards.

Both came to the same three things to mend, in a different order. Lines are `score/score.js` at `c957edf`.

| | What both heard and measured | Checked | Now |
|---|---|---|---|
| The pause itself, four times | Out in 56 to 80 ms, back within about 0.2 s, no click at either end, the music goes on from the same place; afterwards within 5 to 10 ms of the dance that was not interrupted, bar by bar; her steps on the counts as before (shop +16 to +21 ms, steps -34 ms, no drift). The first note after going on is about 4 dB soft | Agrees with the game's own clocks in the same runs (the dance within 0.02 of a count of its music) | Sound. The soft first note is the 100 ms the gate takes to open in `unpause()` (line 1175); both suggest 25 to 40 ms |
| Another tab in front | The sound takes 0.43 s to go out while the music's clock runs on, and comes back slowly: one note of the wait is never heard and the next is 5 to 6 dB soft, a hole of about a second. Every change of tab would eat 0.4 s of music | Read: `onVisibility()` glides the gate shut and waits 420 ms before `ctx.suspend()` (lines 1362 to 1364), and opens it over 250 ms | **For the cloud session.** The pause's own 50 ms would do |
| Her footsteps and the cassette | While the tape plays her steps go through the cassette's tone and sit about 19 dB under the piano, nearly lost; after the tape stops they stay thin and dull for the rest of the shop, 39 seconds in the recording | Read: the feet's strip goes into the sum before `this.tape` (line 663), and `applyTone()` keeps the last cue's tape after a stop, on purpose, for the room (line 1002) | **For the cloud session.** Both suggest sending the room's own sounds round the tape, or letting the tape go when no cue is playing |
| A sound with nothing after it | On the steps, about 2 s after the band has stopped, a breath or a page out of silence and then 14 s of nothing. A sharp switch double-click 0.44 s before the dance's band comes in, and before the closing organ | Read: `startCue` plays one of the people's sounds before every cue that has `people` (line 1064); the silent cue `left` has `people: 1`, and `switch` is in the list for cues that are not a tape (line 1065) | **For the cloud session: meant or not?** The comment on `left` says the room is still on, so the breath may be wanted; the switch before live players reads as a fault to both |
| The second note of the dance | Weak in two of the four dances, there in the other two | Not checked. The two give different causes: the marimba and the organ cancelling, or the memory not yet settled when the dance begins | For the cloud session, small |
| The four on the steps | No footsteps on counts 8 to 11 in any round, only a sound at the press and one at the letting go | Not checked against the story (in the text the four is the going down) | A question for the cloud session |
| Two differences in timing | The press for the four 0.38 s later after the pause; the fade after the dance 0.3 to 0.5 s earlier in two runs | Mine: the test script's own waits before it presses | Not faults of the game |

Not judged by either: what the loudspeakers do during the stopped seconds themselves; Esc while a count is being held (neither recording has it); anything on a machine other than this one.
