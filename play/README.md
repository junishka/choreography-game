# Marking, first playable slice

Patten Row, Ambrose's shop, the tide steps. She walks, handles things, and learns eleven counts of Laying Out by holding and letting go.

    npm install        # once, for esbuild
    node build.mjs     # reads ../story, ../motion, ../score, ../src/figure.js
    open dist/index.html

No server is needed, and nothing is fetched at run time.

| Address | What it is |
|---|---|
| `dist/index.html` | the slice, from the street to the decision; saves as it goes |
| `?test=count` | one key, one cue, one figure. No story, no set (risk test 1) |
| `?test=shop` | the slice, always from the beginning, never saved. Esc shows what the player did unasked |
| `?test=list` | the same text as a list of choices, nothing to walk (risk test 2) |
| `&figure=plain` | the flat stand-in figure, for quick tests. A machine that cannot draw the figure (no WebGL2, or the renderer fails) gets it too. The game does not watch its own speed: slow frames never make the drawn figure coarser or flat |

## Hands

Arrows or A and D go, and Shift runs. She goes only while a direction is held: nothing walks her anywhere, not a click, a number key, Tab, or the start of a dance. The one exception is the last half step that stands her squarely at a thing she has just been told to touch. Space touches; keeping it turns a thing over, or does what has to be held. In a dance, hold and let go. Down kept for half a second kneels, longer sits; tapped, Up and Down change depth. A click goes on with the text, and presses the thing she is standing at. M marks it, C is Pell's card, N hides or shows the count, L looks at something optional nearby, a number key takes an answer that has no place in the room, Esc stops.

## The counting rule

- Hold: she starts on the next count (a press up to a quarter of a count late still catches the one just gone). A count is 0.8 s.
- Let go: the phrase was as long as the nearest whole count, so there is half a count either side. The same window as `score.measure`. We work it out in `sound.js`/`bout.js` because `measure` always waits for the next count, and the second hold has to run straight on from the first.
- 7 then 4, or 5 then 6, is a round that somebody really danced, and counts. Any other pair adds nothing, or 0.04 once if it is done twice alike. Under 2.5 counts is a stumble and is not judged.
- Three true rounds end it (`rounds` in `bout.js`), each worth a third of 0.8. After five rounds that were nobody's, the scene goes on with the figure as uncertain as she left it.

**No two rounds are alike.** What changes is a list in `src/bout.js`, one entry a round; `World.change()` carries each out. Keep it that way: add a round by adding a change.

## Where things are

A set with a `look` draws her with a line a third thinner; `look: { nib: 1 }` gives the full weight back. A set with `dress: 'rehearsal'` puts her in the light clothes for the dark stage, barefoot and without the coat.

`tuning.js` every number worth arguing about. `sets.js` the places, their spots and things. `body.js` how she moves. `drawn.js` puts `../src/figure.js` into the scene. `figure.js` is the flat stand-in: the same two people, dressed from `CAST` in `../src/figure.js`, so change a colour there and both change. What she has on is `World.wearing()`. `world.js` what is where and what is painted. `bout.js` learning: one engine, a class per kind (`Count`, and a small `Lean`). `barks.js` where a passing remark is set off (the words are in the ink). `how.js` the first-time instructions. `story.js`, `book.js`, `sound.js` are the seams to ink, the page and the score.

`main.js` no longer matches any story line by its text. A gesture that belongs to a line is an `# act:` tag on it: `pole-out`, `pole-down`, `coat-down`, `kneeler-down`, `joris-set`, `sit`, `stand`. Rewrite the words as you like and keep the tag.

## Handling things, and putting a filmed take in

`src/handling.js` is everything she does with her hands: where she stands for a thing (`STAND`), where it is gripped in the picture (`GRIP`), how it is carried (`HOLD`), and `lift`, `drop`, `turnOver`. A thing changes place at one moment only, when the hand closes or opens. What couldn't be made convincing is not shown: `cut()` holds the picture for a moment, and then it has been done (the coat, the pad, sitting down, the pole leaned away).

To use filmed movement instead, put the footage through `../motion` as usual and add a line to `TAKES` at the top of `src/handling.js`:

    export const TAKES = {
      'berit-set-floor': { from: 131.2, grip: 132.1, to: 133.4, turn: 90 },
    };

Seconds of `motion.json`. `grip` is when the hand closes or lets go, `turn` the degrees that make her face the thing. The hands are still led to the thing itself, so the take needn't match its height exactly. Take the line out and the coded action is back.

| Name | Replaces |
|---|---|
| `berit-take-waist`, `berit-take-high`, `berit-take-floor` | `lift()`, by how high the thing is |
| `berit-set-waist`, `berit-set-floor` | `drop()` |
| `berit-turn-over` | `turnOver()`, for a pair |

These six are a matter of a name. The other handling takes in `../story/dance-list.md` need a few lines each: call `this.take_('berit-boots')` where the action is built, and hand its `clip` and `len` to `b.do()`, as `lift()` does. The coat also needs the figure to be able to draw it half off.

## What tells the player what to do

- **The aim**, at the top of the book, always. `# aim: text` on a line sets it, `# aim: none` clears it. `# until: text` is the aim while a line waits for her to walk somewhere. Where the player is free to choose, the ink function `aim_now()` may say it from the state ("Look at two more things in the shop.").
- **The slip**, at the top of the picture: one sentence for each kind of thing done with the hands, the first time only. The words are in `src/how.js`, and `howTo()` in `main.js` says when.
- **The numbers**, on the same slip during a count. A number is lit for exactly as long as letting go would be judged as that number. Under them is how the last round went. N hides them.
- **Everything that can be chosen now** is at the foot of the page, near or far. A far one is dimmer and shows `← →`: it says where to go, and is taken with space once she has walked there. An answer with no place in the room has a number key.
- **A decision** is held for 1.8 s and fills its line as it goes. Letting go early only tries it. It can be held only where she is standing: nothing walks her to it.
- **Too early**: the shop door, or a thing touched while Ambrose is waiting, makes him say what is still to do. That is `bark_tull_shop("shop-door" or "thing", "early")`, by `c01_stage`.

- **Speech** is lettered beside whoever says it, and the page keeps the record (`letter()` and `placeStrip()` in `main.js`). Narration stays on the page.
- **Lines that arrive by themselves**: any line with `# auto`, and the last line before a choice. Space still hurries them.
- **Optional looks**: a spot with no choice on it is offered with the L key when she is near, if its bark has a `name` (what the page offers) and a `look` (what is said). Once each. Nothing depends on them.

The slice starts at the knot `slice_opening`, which stands in for the two scenes it doesn't play.

## Putting real drawings in

Put PNGs in `play/art/` with an `art.json`, and build. Anything missing keeps its stand-in.

    { "tull-shop-line":   { "file": "shop-line.png" },
      "tull-shop-colour": { "file": "shop-colour.png" },
      "berit-walk":       { "file": "berit-walk.png", "n": 12, "rows": 2, "height": 1.9, "foot": 0.96 } }

**The illustrated places** are the default. `python3 -I ../tools/sets/gen.py` cuts them from `../art-sources/generated/full/`, then `python3 -I ../tools/sets/cut.py`, then build. Staging (where she walks, what is where) is in `src/shop-gen.js`, in pixels of a picture 2000 wide. `tall` is metres of picture above and below the foot of the wall: it fills the frame top to bottom and the view follows her. A new picture under the same name replaces the old one; if things in it moved, move the numbers. `python3 -I ../tools/sets/lift.py full.jpg cleared.jpg outdir` cuts whatever the first picture has and the second has not.

**The places drawn in code** are at `?art=drawn` (`node ../tools/sets/draw.mjs`), the first flat room at `?art=gen`, museum cuttings over the illustrated shop at `?art=box+cut`.

**To replace any one drawing**: find its id in `art/art.json`, print its `-line` file, trace, scan, clear the paper to transparent, save it in `art/`, and give the entry your file's name with `"keep": true` so that no tool writes over it. `px` is pixels to a metre, `x` and `y` where its hanging or standing point is from the top left corner, in metres. An id without `-line` or `-colour` is one finished picture used in place of both, and gets the thin shadow of a paper edge (`"shade": false` for none; `"tape": "top"`, `"foot"` or `"pin"` for what holds it). In the illustrated places the id starts with `box/`.

**Berit** (art direction 3.16): one strip per action, transparent, equal cells, feet on the same line.

| id | drawings |
|---|---|
| `berit-walk` | 12, one full cycle, starting as the left foot lands |
| `berit-run` | 8, the same |
| `berit-stand` | 3 of the same pose, for breathing |
| `berit-kneel`, `berit-sit`, `berit-handle` | 1 to 3 |

`rows: 2` means a second row facing left; do not mirror her, the good hip is on one side. `height` is the cell's height in metres, `foot` how far down it her soles are. `ambrose-stand` works the same way. Drawings replace her only while she walks: the dance is still `../src/figure.js`, so draw her from its proportions and colours (`CAST.berit` and the table in `../src/README.md`) or she will be two women.
