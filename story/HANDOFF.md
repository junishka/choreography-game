# Handoff: the text of chapter one

Chapter 1 is `chapter1.ink`. Chapters 2 to 18 exist only as plans, in `outline.md`.

The five-hour plan of eighteen chapters was dropped on 29 December 2026.
The game is now eight chapters, one for each dancer and then the night at the Weighhouse, about two and a half hours, and the plan is `outline-eight.md`.
`outline.md` and "The five-hour structure" in `bible.md` are kept for reference; the handmade rules and the tags in `outline.md` still hold.

## Where it stands

All of chapter 1 is rewritten to the rules: `training_room`, `commission`, `tram`, `patten_row`, `the_tape`, `shop`, `shop_done`, `tide_steps`, `the_question`, `decision`, `weighhouse`, and the `bark_` functions at the end. A whole path is about 2,500 words of story. No knot is waiting to be done.

`slice_opening` is only for `?test=shop` and `?from=street`. It says in short what the first two scenes play out, and the chapter never passes through it.

No person has read or played the new training room, tram, lobby or stage. Only scripts have. The outline and bible may still describe small things that the rewrite removed.

## Ids

| Before | Now |
|---|---|
| `skeleton` | gone. Pell walks to `whiteboard`, and "Why me?" is an ordinary question with no place |
| "stand and talk her up" at `poster` | at `whiteboard`. `poster` is only for looking at |
| `wall-switches` | not used by the text |
| `training-door` (a question) | the way out to the tram |
| new | `tram-door`, to get off |
| `seats`, `row-d`, `wheel-seat` | gone |

Only looked at or remarked on: `bed`, `smocks`, `wheelchair`, `chairs`, `cabinet`, `basin` (training room); `driver-door`, `window` (tram); `scale`, `notice`, `bar`, `box-office` (lobby); `prompt-desk`, `bricked-door`, `radiator`, `work-light` (stage).

## What the pictures forced

`../design/chapter1-pictures.md` lists what each picture has.

- No porters: they have just gone off for their break, and Pell is the one still on the floor.
- No skeleton, and the poster is only coloured panels, so those jokes are gone.
- GOODS INWARD is over the street door, outside.
- The theatre seats are where the player is, so Ambrose waits by Pell's desk and not in row C.
- The eighth pair goes on the whole pale cross by the curtain. The pink crosses are the other dancers' places.

## Checking it

From the project folder, with Node:

    cd play && npm install && node build.mjs    # compiles the ink too, and keeps the old dist if it fails
    node ../story/check/rules.cjs               # tags, speakers, dashes, remarks over eight words, 1,000 random paths
    node ../story/check/walks.mjs               # 1,500 random walks over the built game
    node ../story/check/transcript.mjs          # writes story/check/transcript.txt, one whole path with aims and word counts

`rules.cjs` should say `compile messages: 0`, `problems: 0`, `source lines never reached: 0` and no bark problems, and then the same of each later chapter (`later.cjs`), and end with exit code 0. A remark is asked for at every stage of its chapter that the ink names, so one that is said only while she is looking round the shop is not called empty. `slice_opening` is left out: the chapter never goes through it.

`play-through.cjs` plays the game in a browser from what is on the screen. It needs Playwright, and the full path of a dist folder: `node story/check/play-through.cjs /full/path/play/dist`. Its count of how long things take is not a player's.

Never tested: sound, narrow screens, coming back to a saved game, the drawn figure over a whole chapter.

## What I would have done next

1. Have somebody who has never seen it play the training room and the tram, and ask them afterwards who Berit is, what Inward was and what Pell wants. Fix only what they couldn't say.
2. Read `transcript.txt` aloud for facts told twice between the training room and the shop, and for lines that only inform.
3. Walk up to everything on the stage and in the lobby and check that each remark is heard where it should be. Then bring the chapter 1 parts of `outline.md` and `bible.md` into line with the text.

## What a second writer must keep

- The section **Plain telling** in `bible.md`. It wins over everything else in the story files.
- Every variable, and what each choice sets. Later chapters read them; the ledger is in `outline.md`.
- Every tag. The game acts on them, and the words can change freely around them. The table is in `outline.md`, "Tags for play".
- In the shop, nobody says that the missing four counts go down to the floor. That is found on the steps.
- Ruth's line about going home to whistle. Nothing says flatly that the music has no tune, unless somebody is repeating Ruth.
- The last three lines of the chapter, exactly.
- The instructions for the hands are in `play/src/how.js`, not in the ink. If an interaction changes, change its sentence there.
