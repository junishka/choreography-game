# Hand-off, 29 December 2026

Written by the Claude session that was working here, for whoever carries on while it is out of quota (Antigravity first). Everything below is committed and pushed on the branch `render/gpu-quality` (commit `5676abc` when this was written).

## Where things stand

- **Branch `render/gpu-quality`** holds all of `main` up to `a8ab91b`, plus: the dance re-tracked with NVIDIA GEM-X (`motion/motion.json`), the figure renderer with quality levels (`src/figure.js`, top level by default), the walk without the jolt and the slow carrying walk (`play/src/body.js`), no frame-rate check, and no automatic walking (`play/src/main.js`, `play/src/how.js`).
- **`main`** belongs to a separate cloud session, which keeps committing to it and copies its files into this folder. `main` has moved on since the merge (it is at `0e545d7` or later). It has none of the items above.
- **Another local session** is working on why the shop room draws slowly. It owns `play/src/world.js`, `drawn.js`, `art.js`, `sets.js`, `shop-gen.js`, `handling.js` and `src/`. It had changed nothing when this was written.

## Rules

1. Never commit to, merge into or push `main`. Do not push at all; leave pushing to the owner.
2. Work only on `render/gpu-quality`. Do not switch branches in this folder.
3. Top quality only: no automatic quality selection, no frame-rate watchdogs, no lower-quality fallbacks.
4. She moves only while the player holds a direction key. Nothing may walk her anywhere. The allowed exceptions are listed in `play/README.md` under "Hands".
5. Do not edit the files the shop-speed session owns (listed above).
6. Do not download anything. The repository is private and stays private.
7. `play/dist/` is built, never edited by hand. Rebuild it after any change to `play/src/`, `src/`, `score/` or `story/`.

## How to build and run

`play/node_modules` is not installed. To build: copy `play src score story motion build.py` into a scratch folder (leave out `play/dist`); beside `play/build.mjs` there, write a copy in which `from 'esbuild'` is replaced by `from '/Users/jun/chesscrossing/node_modules/esbuild/lib/main.js'`; run that copy with `node` from the scratch `play/`; delete the copy; then copy the scratch `play/dist/` over this repository's `play/dist/`. With unchanged source this reproduces the committed `play/dist/` byte for byte, so check that first.

To run: serve this folder over http (`python3 -m http.server 8000`) and open `play/dist/index.html?test=shop` (always from the beginning, nothing saved). In the page, `window.MARKING` gives `world` (her body is `world.b`, Ambrose is `world.amb`, the running dance or count is `world.bout`), `tale` (the ink story: `tale.ink.ChoosePathString('the_tape')` then `MARKING.debugPull()` jumps to a knot), `line`, `choices` and `gate`. Keys are read from `keydown`/`keyup` events on `window`.

## For Antigravity

### 1. The two dance starts (not yet checked)

The last commit removed every automatic walk. Two places used to walk her into position and now wait for the player. Neither was tested before the quota ran out.

- **A count** (`laying-out-tape`, knot `the_tape`, in the shop; later `laying-out` on the steps). Expected: when the count begins she stays where she is; the slip at the top says to walk to the tape; a pencilled hint by her feet says "go to the tape"; pressing space away from the tape starts nothing and moves her nowhere; once the player has walked her to within 45 cm of the tape and let go, she settles on it, the hint becomes "hold", and holding space starts the count.
- **The lean** (`ambrose-down`, knot `tide_steps`, on the steps). Expected: she is not walked to Ambrose; the slip says to walk up to him; once she is within 70 cm of the place 92 cm to his right and no direction is held, `settle()` in `play/src/main.js` takes the last half step and turns her to face him; only then does holding space (or the Down key) lower them both.

Read `play/src/main.js` (`learn`, `stage`, `beside`, `settle`, `down`, `hints`, `howTo`), `play/src/bout.js` and the part of `play/src/world.js` named `boutMove`. Decide by reading, and by playing if you can open a browser, whether both starts work and whether a player can ever be left unable to begin. Fix what is wrong in `play/src/main.js` or `play/src/how.js` only, and rebuild.

### 2. Can the chapter still be finished on foot?

Go through `story/chapter1.ink`. For every choice with an `# at:` tag, every `# until:` line and every scene change, check that a player with only the arrow keys and space can get there and do it: the place is inside the room's `bounds`, nothing needed a click, a number key or Tab, and no instruction in `play/src/how.js` or in the ink still tells the player to press a number or click to go somewhere. List anything that fails, with file and line.

### 3. Write down what you found

Add a section "Results" at the end of this file: what you checked, what you changed, what is still open. If you changed source and the rebuild succeeded, commit on `render/gpu-quality` with a message that says what and why. If you are unsure of a change, leave it uncommitted and describe it.

## Left for later (not for Antigravity)

- Merging the newer `main` commits into the branch. The files that need merging by hand are `src/figure.js` and `play/src/body.js`, `world.js`, `drawn.js`, `main.js`; `play/dist/` and `index.html` are rebuilt, not merged.
- Telling the cloud session to take this branch's changes, or its next copy into this folder will put the old `play/` files back.
- The motion comes from a competition broadcast. It has to be replaced by the owner's own filmed dancing before anything is public.
