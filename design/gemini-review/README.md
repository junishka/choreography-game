# Gemini's reviews, 29 December

Three reports written by Gemini (Antigravity in print mode, `gemini-4-neon-xhigh`) on the Mac, each working alone in a copy of the repository with one written request. They are kept as Gemini wrote them. Paths that begin `tree/` are the repository's own paths. The copies were of the merged source just before `16518df`, so a few line numbers have moved.

Gemini reads and measures well and is sure of itself in both. Nothing here was acted on until it had been checked against the code or the running game. What was checked, and how, is below.

| Report | Asked for | Read it if |
|---|---|---|
| [code-review.md](code-review.md) | A pre-release read of `play/src/`, `score/score.js` and the merge: anything that walks her without a key, anything left of a quality switch, the room light on the card, the band's room, places a player can get stuck | you work in `play/src/` |
| [first-reading.md](first-reading.md) | A cold first reading of chapter one from `story/check/transcript.txt` and twelve pictures of the game, then again with `bible.md` "Plain telling" and the ink open | you work on the text |
| [motion-joins.md](motion-joins.md) | Where the two trackings of the dance are joined in `motion/motion.json`, and whether any join shows | you work on the motion |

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
