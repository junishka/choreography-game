# Handoff

## What plays
Chapter one, from the hospital training room to the closing card on the stage. Open `dist/index.html`.

- Start part way: `?from=` `training`, `tram`, `street`, `patten`, `shop`, `steps`, `decision`, `weighhouse` or `stage`. Add `&as=restore`, `leave` or `remake` to the last two. Nothing is saved over.
- `?test=shop` starts in the street. `?figure=plain` is the flat figure. The game never drops to it because it is slow.

## Build
`cd play && npm install` (once), then `node build.mjs`. If it fails, the old `dist` stays.

## Keyboard runs
Needs Node with Playwright and its Chromium. Neither is in `package.json`. From `play/tools`:

    mkdir -p /tmp/run
    node drive.cjs '?figure=plain' /tmp/run/ 'Kneel,late,hands,facing.in,Restore' '' 230 1500
    node drive.cjs '?from=stage&as=leave&figure=plain' /tmp/run/ 'Lie on,facing.out' '' 0 300

In order: address, folder for pictures (ending in `/`, or `-` for none), choices to prefer, a state to stop at, milliseconds of reading per word, most seconds to run. It prints each scene and choice, and `errors []` at the end. The runs so far used the flat figure. Only stills were taken of the drawn one.

## Run so far
- Whole chapter, restore: see "Last run" below.
- Leave and remake: from `?from=stage` to the card, no page errors. The decision scene itself was not played with leave or remake.

## Stubbed, weak or not checked
- Not shown, on purpose: lying down and getting up, Pell in the hoist, sitting and standing on the tram, taking a pair out of the bag. The picture holds, and then it is done (`World.cut`).
- The index card is seen since 29 December: Pell holds it out at `# act: card-out`, Berit carries it to the door (`HOLD.card`, `HOLD.offer` and the card branch of `heldThing()` in `handling.js`; `drawPerson()` in `company.js`). At normal size it is a pale card on a pale wall. `rooms.js` has a piece `handbag` that nothing uses.
- `company.js`, `fingers_`: looked at close up on 29 December on the Mac's chip and moved clear of the pole; the hand on the chest was looked at and left (`design/playtest-notes.md`, "Weak Spots Checked Close Up").
- `company.js`, `atWing`: her hand was moved to the curtain's edge on 29 December and looked at in a picture.
- In the restore dance the six used to crowd behind Ambrose (`design/playtest-notes.md`, fault 8). Mended in `danceStage()` without turning the order round: they come on closer together in time, so they are as far apart walking as standing; Noor and Piet come together; Casimir stands until the last count and a bit before it goes down fast. Noor, Piet and Casimir still pass behind Ambrose for about two counts on the way to their places.
- Saving and coming back were tested on 29 December with the painted figure on the Mac's chip, in 33 places, by reload and by close-and-reopen (`design/gemini-review/reloads/report.md`). Every place came back; the faults it found are listed there and in `MAILBOX.md`.
- Not tested since this round: `?test=list`, `?test=count`, touch, sound by ear.

## Next three
1. (Done on 29 December.) Look at the tram hands close up, drawn, and fix the fingers and the chest hand.
2. (Done on 29 December with the painted figure on the Mac's chip: `design/gemini-review/reloads/report.md`.) Reload in the middle of every new scene and check that it resumes (`save()` and `start()` in `main.js`, `saved.js`).
3. (Done on 29 December, both to the closing card with no page errors.) Play `?from=decision` with leave and with remake, drawn, to the end.

## Do not undo
- `LED_BY` in `src/sound.js` belongs to the score. The developer chose that music.
- `src/rooms.js` belongs to the sets, `story/chapter1.ink` and the wording in `src/how.js` to the editor.
- Whatever cannot be shown well is not shown. That came from the developer's playtest.
- In `world.js`, things with `cut: true` are drawn only when somebody is behind them. In `handling.js`, things can be put down as deep as `set.z[1] + .3`.
- On the tram Berit faces the child until she stands (`tramHands`). The eighth pair can only go down on the cross (`kept` in `main.js`).

## Last run

Whole chapter from the plain address, restore, flat figure, arrow keys and space, 230 ms of reading per word, after the merge of `render/gpu-quality`:

    957s end, closing card, 2535 words
    walked by itself []
    errors []

`walked by itself` lists every time she went further than 0.85 m with no direction key held, outside a count, a watched dance or a held picture. It should stay empty.
