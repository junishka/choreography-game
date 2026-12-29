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

Arrows or A and D go, Shift or a double click runs, a click goes to a place. Space touches; keeping it turns a thing over, or does what has to be held. In a dance, hold and let go. Down kept for half a second kneels, longer sits; tapped, Up and Down change depth. Tab walks to the next thing. M marks it, C is Pell's card, N shows the count, Esc stops.

## The counting rule

- Hold: she starts on the next count (a press up to a quarter of a count late still catches the one just gone). A count is 0.8 s.
- Let go: the phrase was as long as the nearest whole count, so there is half a count either side. The same window as `score.measure`. We work it out in `sound.js`/`bout.js` because `measure` always waits for the next count, and the second hold has to run straight on from the first.
- 7 then 4, or 5 then 6, is a round that somebody really danced: 0.2 surer. Any other pair adds nothing, or 0.04 once if it is done twice alike. Under 2.5 counts is a stumble and is not judged.
- At 0.8, one more true round after a true one ends it. After five rounds that were nobody's, the scene goes on with the figure as uncertain as she left it.

**No two rounds are alike.** What changes is a list in `src/bout.js`, one entry a round; `World.change()` carries each out. Keep it that way: add a round by adding a change.

## Where things are

`tuning.js` every number worth arguing about. `sets.js` the places, their spots and things. `body.js` how she moves. `drawn.js` puts `../src/figure.js` into the scene. `figure.js` is the flat stand-in: the same two people, dressed from `CAST` in `../src/figure.js`, so change a colour there and both change. What she has on is `World.wearing()`. `world.js` what is where and what is painted. `bout.js` learning: one engine, a class per kind (`Count`, and a small `Lean`). `barks.js` where a passing remark is set off (the words are in the ink). `story.js`, `book.js`, `sound.js` are the seams to ink, the page and the score.

Seven places in `main.js` match story lines by their text, because no tag says it: "Your coat goes down", "The kneeler goes down" (her coat comes off on both), "He hangs the pair", "leans the pole", "You sit down on the step", "He sets Joris", "It holds." If one is rewritten, the words still play and only the matching gesture is lost.

## Putting real drawings in

Put PNGs in `play/art/` with an `art.json`, and build. Anything missing keeps its stand-in.

    { "tull-shop-line":   { "file": "shop-line.png" },
      "tull-shop-colour": { "file": "shop-colour.png" },
      "berit-walk":       { "file": "berit-walk.png", "n": 12, "rows": 2, "height": 1.9, "foot": 0.96 } }

**The shop, twice** (and later `tide-steps`). Outline only on transparent paper, then the same drawing in colour, in register. The picture is 10.5 m wide and its top edge is 3.4 m above the floor line at the back wall: 300 pixels a metre is 3150 wide and about 1200 high. Keep things where `box` in `sets.js` has them, or move the boxes. A thing's box is cut from the colour drawing once it has been handled. The bench, boots and hanging soles stay as separate stand-in pieces, because people pass in front of and behind them. The route has been tried with test cards, and not with a real scan.

**Berit** (art direction 3.16): one strip per action, transparent, equal cells, feet on the same line.

| id | drawings |
|---|---|
| `berit-walk` | 12, one full cycle, starting as the left foot lands |
| `berit-run` | 8, the same |
| `berit-stand` | 3 of the same pose, for breathing |
| `berit-kneel`, `berit-sit`, `berit-handle` | 1 to 3 |

`rows: 2` means a second row facing left; do not mirror her, the good hip is on one side. `height` is the cell's height in metres, `foot` how far down it her soles are. `ambrose-stand` works the same way. Drawings replace her only while she walks: the dance is still `../src/figure.js`, so draw her from its proportions and colours (`CAST.berit` and the table in `../src/README.md`) or she will be two women.
