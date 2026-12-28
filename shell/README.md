# The shell

Pell's prompt book: the part of "Marking" that shows the script, takes choices and keeps the player's place. It runs alone as a complete text game, or it is mounted by the play runtime and driven from outside. Everything on screen is type, drawn lines or flat paper. Nothing is requested from the network.

## Build and run

    npm install                      # esbuild, once
    node build.mjs                   # writes dist/
    npm run serve                    # or open dist/index.html directly; file:// works

`dist/` is static. The build takes `../story/marking.ink`, `../index.html` (the drawn dances) and `../score/score.js` when they are there.

| Option | |
|---|---|
| `--story file.ink` or `file.json` | another script. `story/test.ink` uses every convention, `story/world.ink` the tags for walking about |
| `--out dir` | somewhere other than `dist/` |
| `--renderer page.html`, `--no-renderer` | another dance page, or the rough stand-in figure |
| `--score module.js`, `--no-score` | another score, or silence |
| `--panel-demo` | also writes `panel.html?layout=beside`, `below` or `page`, with a throwaway world attached |

It prints a note for unknown tags, and for scenes, dances or voices that `src/config.js` doesn't list (they get a stable default). If the script doesn't compile it says where and leaves `dist/` alone.

## What the script can say

A plain line is narration. `Name: line` is somebody speaking. An all-capitals name is a body voice, written by hand on the left-hand page. The tag contract is in `../design/game-design.md`. This is what the shell does with it; a tag it doesn't know is passed on as an event and otherwise ignored.

| Tag | In the shell |
|---|---|
| `# chapter:`, `# scene:` | heading page; new page and new paper |
| `# music: id` or `off` | `score.cue(id)`, `score.silence()` |
| `# object: id` | a space, and `made/objects/id.png` on the left page if there is one |
| `# beat` | after its line: a held pause, with Pell's pause mark |
| `# dance: id memory=n [from= to= at=]` | after its line: "stand by", then the player's press is the go |
| `# voice: NAME` on a choice | the voice writes its name across from it |
| `# decision` on choices | the three panels. Which one is which comes from the first word: Restore, Leave, Remake |
| `# try: section` | says which section the next decision is about; event for the world |
| `# at:`, `# near:`, `# away`, `# do:` on a choice | with a world, not shown: the world takes them. Without one, ordinary choices |
| `# learn:` then `# learned` | with a world, the bout. Without one, two choices: until it's sure (1), or nearly (.5) |
| `# pace:`, `# hold:`, `# move:`, `# tide:`, `# light:` | events for the world |

Remarks live in one Ink function for each scene, `bark_tide_steps(what, how)` for `tide-steps`. Alone, the shell uses only the ones for `how == "try"`, which it writes under the decision's drawings.

## Mounting it

    import { createShell } from './marking-shell.js';     // and link marking-shell.css, with fonts/ and made/ beside it
    const shell = createShell({ mount: element, story, score, scoreVoices, rendererUrl: 'dance.html', layout: 'below', world: true });

Options: `mount`, `story` (compiled Ink), `layout` (`page`, `beside`, `below`), `world`, `score`, `scoreVoices` (the ids in the order `setVoices` wants), `stage` (your own) or `rendererUrl`, `saveKey`, `autoStart`. Attach listeners in the same task: a saved game resumes just after. One shell to a page.

With `world: true` the book is shut, and the scene has the whole screen and the keyboard, whenever `state().waiting` is `world` or `learn`. It opens for talk, and always takes the full width for a decision. Draw into `shell.worldElement`, which lies under the book.

| Call | |
|---|---|
| `state()` | `{ mode, busy, paused, scene, waiting, wantsInput }`. `waiting`: `world`, `learn`, `both`, `player` or `null`. When `wantsInput` is true, space and enter belong to the book |
| `choices()` | `[{ index, text, at, do, near, away, learned, voice, decision, tags }]` |
| `choose(index)`, `choose({ at })`, `choose({ near })`, `choose({ tag: 'at: door' })` | takes one; false if it can't now |
| `setPlaces([ids])` | what is in this scene. A choice whose `at` isn't listed is shown as an ordinary one. Say it at each `scene` event |
| `learned(v)`, `learned(null)` | ends a bout: writes the variable (never lower, never above `most`), then takes the choice. `lesson` is the current one |
| `openDecision([ids tried])` | when the three have been tried on the floor: opens the page. Untried ones are drawn fainter |
| `say('KNEE: Mind.')` | a line over whatever is going on. If the book is shut you get an `aside` event to letter it yourself, and it is in the book later |
| `bark(what, how)` | calls the scene's remark function and says what comes back; false if nothing did |
| `setVariable`, `getVariable`, `story` | Ink |
| `pause()`, `resume()` | also holds a dance |
| `advance()` | the same as a press; use it when she steps onto the tape and that is the go |
| `setWorldState(o)`, `worldState` | yours, kept in the save |
| `setLayout`, `setWorld`, `openMenu`, `exportCode`, `importCode`, `restart`, `destroy`, `prefs`, `version`, `score`, `stage` | |
| `idleAfter` | milliseconds before the idle hand starts, 12000 |

`on(type, f)` returns a function that stops listening. `*` hears all of them as `f(type, detail)`: `tag`, `scene`, `chapter`, `object`, `music`, `beat`, `dance`, `danceend`, `line`, `aside`, `choices`, `chosen`, `decision`, `learn`, `try`, `pace`, `hold`, `move`, `tide`, `light`, `idle`, `prefs`, `state`, `save`, `restored`, `end`.

`dance` carries `with(o)`. Call it in the listener to hand the renderer a starting place: `d.with({ place, at: { x, z, facing }, paint })`.

With a world attached, M is left to the world (marking a bout) and doesn't mute.

## What the dance page must do

`src/stage.js` has the adapter: `play({ id, memory, from, to, clock }) -> Promise`, `setMemory(m, part)`, `stop()`. The real page is `../index.html` in a frame.

- It says `{marking:'ready'}`, or `{marking:'failed'}` if it can't draw. After a failure, or 15 seconds, the stand-in figure is used.
- It is sent `{marking:'play', token, id, memory, from, to, empty, time, ...}`, then `{marking:'time', value}` on every frame, in seconds since the passage began. It must not use a clock of its own.
- It answers `{marking:'done', token}` at the end. It obeys `memory` and `stop`.
- `empty: true` means the lit stage and nobody on it. Ids ending in `-left` get it unless `config.js` says otherwise.

Time comes from `score.clock()` (`(pulse + phase) * 0.4`) while a cue is sounding, and from the wall when it isn't.

`DANCES` in `src/config.js` says which seconds of the film each id means. **They are provisional: chosen for length, not matched to the choreography.** A tag's own `from=` and `to=` win.

## What the score must do

`unlock()`, `cue(id)`, `silence()`, `setMemory(m)`, `setMuted(b)`, `setVolume(0..1)`, `setVoices(array)`, `getState()`, `clock()`. `danceStart(d)` and `danceEnd()` are called if they exist. Nothing is called until the first key or click, and then everything that should be sounding is replayed. `setVoices` follows the decisions: restored `true`, remade `'remade'`, left `'still'`, not yet found `false`. `clock()` is the clock for a dance, and with `getState()` gives the counts at its foot. `setTape(0)` is called when a save from after `inward-wing` is loaded. For cue options such as `from` and `now`, call the score itself: `shell.score.impl`.

## Keeping the place

After every line and choice the whole Ink state and the book are written to `localStorage`. "Take your place with you" copies the same thing as a code of about 3,000 characters. If the browser won't keep anything, the menu says so.

The story's version is a hash of its structure without its words. Correcting prose keeps old saves. Changing knots, choices or variables makes them unusable: the player is told that the script has been revised and starts again.

## Dropping in real things

Put scans in `made/` and build. Each replaces its stand-in, and nothing else needs changing. Marks are used as masks, so they want a transparent ground; the shell colours them.

| Files | Replaces |
|---|---|
| `made/hands/KNEE-1.woff2`, `KNEE-2`, `KNEE-3` (and SPINE, BREATH, HANDS, EAR; `.otf` and `.ttf` work) | the voice's lettering. With several cuts, each letter takes the next one every time it comes round, so no two in a line match. Colour and size stay in `config.js` |
| `made/marks/underline-01.png`, `-02`... Also `ring`, `tick`, `arrow`, `strike`, `bracket`, `hold`, `rule` | drawn marks, used in turn. Crop close. `arrow` points down, `bracket` is the left one |
| `made/title.png` | the title on its tape |
| `made/tape.png` | the strip of tape |
| `made/lamp.png` | the lamp on the opening |
| `made/paper-typing.jpg`, `paper-exercise`, `paper-sugar`, `paper-brown` | paper. It must tile. Which scene uses which is `stock` in `config.js`. Text needs 4.5 to 1 against its darkest ordinary patch |
| `made/figures/1.png` to `25.png` | the counts under a dance; light pencil, since the ground is dark |
| `made/decisions/laying_out-restore.png`, `-leave`, `-remake` | a decision's three drawings, all the same size |
| `made/objects/<object id>.png` | a small drawing on the left page |
| `made/idle/0.png` to `25.png`, `open.png` | the idle hand, 2 to 1, transparent |

Not wired yet: thread, the marks left by lifted tape, and real rubbings out.

## Type and licences

All in `fonts/` with their licence texts, and copied to `dist/fonts/`. Courier Prime (script), IM Fell DW Pica and EB Garamond (the printed setting), and as stand-ins for handwriting Covered By Your Grace, La Belle Aurore, Nothing You Could Do, Over the Rainbow, Annie Use Your Telescope, Waiting for the Sunrise: SIL Open Font License. `fonts/fetch.mjs` fetched them. inkjs is MIT, in `vendor/inkjs/`. Papers, marks and drawings are made by the code in `src/`.
