# A modelled figure, tried

What she is modelled in: WebGL2 written by hand, no engine and nothing downloaded. Her body is 51 rounded pieces melted into one another on the tracked joints, turned once into a skin of small faces when the page loads and pulled back onto the melted form in every pose, so that elbows and armpits do not pinch; head, hair, hands and shoes are shaped the same way and keep their shape; the coat below the waist is a cloth of 57 by 23 points that hangs, swings and is pushed by her legs. 254,215 faces in all.
What lights her, and the ink and the washes: one light, on the side the square's nearest lamp stands and brought round to her front; it lays at most three flat colours of each stuff (lit, shade, cast shade) with a brushed edge between them, the paper showing through. The ink is laid where one part ends in front of another and in real creases, heavier on the side away from the light, never even. A brushed shadow lies on the stones.
What it costs: about 1.3 to 1.9 ms of the graphics chip a frame at the size the game shows her, 1.8 to 2.1 ms nearer, and 0.2 to 0.35 ms of the processor. Her coat is worked out once at load here; worked out as she goes it is 5.2 ms of the processor for each of 60 steps a second. The page's own files are 98 KB.

## To open it

It has to be served, from the root of the repository:

    python3 -m http.server 8000 --bind 127.0.0.1

and then http://127.0.0.1:8000/design/trials/modelled-figure/index.html. It takes about seven seconds to be ready: the body is made in 1.4, and the rest is mostly the coat's whole fall being worked out.

Herring, tracked frames 1165 to 1589, on the square. Left, today's figure, by the game's own code (`World.drawBerit`). Right, the same joints modelled. Space stops and starts, the arrow keys go a frame at a time, and with one over the other the line between them can be dragged. `?near&s=2.6&y=1.25` looks at her face. Stills are in `stills/`.

No file of the game is changed. The page takes from the game what is listed at the end.

## The files

- `skeleton.js`: from the joints to a frame for each bone, with the turn of the limbs worked out (see below).
- `shape.js`: the pieces, and head, hair, hand and shoe.
- `coat.js`: the cloth.
- `model.js`: the skins, and what each corner hangs on.
- `ink.js`: the drawing, on the graphics chip.
- `page.js`, `index.html`: the page and today's figure beside it.

## What today's figure really is

It is not a flat drawing. `src/figure.js` already builds her from about 120 rounded pieces on the graphics chip, reads the result back, finds the contours and draws them as strokes, with one tone inside. So the question was never "2D or an engine". What changes here is that she has light and shade, that the cloth is a cloth, that nothing is read back, and that she is new at every frame of the screen and not 25 times a second.

## The costs, and how far to trust them

An M2 Max, a window of 1440 by 860 on a Retina screen. All night other work was at the same chip (it stood at 75 to 99 per cent), so these are the best and the middle of 24 short runs of 21 drawings each.

| | best | middle |
|---|---|---|
| modelled, as near as the game (1408 by 1280 dots) | 1.3 ms | 1.9 ms |
| modelled, nearer (1760 by 1600) | 1.8 ms | 2.1 ms |
| modelled at half that size | 1.0 ms | 1.3 to 1.6 ms |
| at a quarter | 0.9 ms | 1.3 ms |
| at a quarter with an eighth of the faces | 0.4 ms | 0.6 to 1.0 ms |

A whole new drawing of today's figure, made at once and waited for, took 11 to 19 ms averaged over the dance in the quieter runs, and far more when the chip was shared, because it is read back and waits for everybody else's work. The game asks for one 25 times a second and does not usually wait, so that is not its cost per frame. A fair figure for today's needs a quiet machine; I did not get one.

The page shows its own numbers live. "The graphics chip busy" reads high there (4.5 ms for the modelled one alone, 13 to 17 with both): between pictures the chip rests and runs slowly, and it counts other programs' work too. "Measure without a pause" is the better number.

## The game's fullest scenes: an estimate, not measured

The square has forty people, twenty-six of them in the picture. Twenty of these figures as they are, small, would be about 20 ms: too much. The table says why: at a small size it is no longer the dots that cost but the faces, and the seven passes started again for each person. So:

- a body with an eighth of the faces for anybody small, which nobody would see;
- everybody drawn into one picture, with the light, the ink and the washes done once for all of them and not once each;
- people of one build drawn together in one call;
- no cloth for the crowd: a coat that follows the legs by rule, or a few falls worked out beforehand.

With that I expect 4 to 7 ms for the square and about 3 to 5 for ten on the stage at full quality. Ten coats worked out as they go would be 50 ms of the processor in this plain form. That has to move to the graphics chip or be cut hard, and it is the real work in the whole idea.

## What would have to be built

- **Painted people today, each needing a build, a head, hair and clothes:** Berit, Ambrose, Casimir (`src/figure.js`), Pell and the child (`play/src/company.js`), Noor (`chapter3-people.js`): six. `body.js` holds one skeleton for all; how broad and tall each is stands with the person.
- **The flat ones:** eight porters and the old man (`chapter2-people.js`), the seven as they were (six in `company.js`, young Ambrose in `chapter2-people.js`), and the passers-by, made by rule from 8 coats, 5 skins, 5 hair colours, 3 kinds of hat and a bag.
- **Clothes:** Berit's coat, her tunic and trousers without it, the white rehearsal clothes; Ambrose's apron; Casimir's long coat and practice clothes; Pell's coat; the child's; the porters' tunics and socks; Noor's jacket, boots and hard hat; bare feet for most. Only the coats and the apron need cloth.
- **Heads:** six faces that can be told from one another.
- **Hands that hold:** lamp, bag, rope, tape, another hand. Here there is one open hand.
- Sitting, lying, kneeling: the cloth has only met this one dance.

## What the tracked joints do not give

- **The turn of forearm and thigh about their own length.** Two joints say where a bone points, not how it is rolled. Here it is worked out from the bend of the knee and elbow and from the hand, and smoothed. Where a leg is straight it is a guess: the shin turns by up to 87 degrees in one frame (1186), which does not show on a round trouser leg and would on a shin with a crease.
- **The curve of the spine.** Pelvis, spine, chest and neck, four points: a back that arches or rounds is three straight pieces, softened.
- **The shoulder blades.** With an arm straight up the shoulder should rise with it. It does so only as far as the joint does.
- **Fingers.** Thumb, first and little finger have one point each. Here two of them say which way the palm faces and no more: her hand is always the same open hand.
- **The face.** Nothing at all. She has one look throughout.

Today's figure hides most of this: with one flat tone nobody can see how a forearm is rolled, and an outline is right from every side. Light and shade show it. That is the price of volume.

## What is worse than today's figure, or not good yet

- The light is not honest. The nearest lamp is four metres behind her; lit strictly she would be all shade. It has been brought to her front, and the shadow on the stones goes with it. It should fall towards us.
- That shadow runs a long way to the right and is thin when she stands on one leg.
- The coat falls through itself. There is nothing to stop one fold passing through another; at 1481 it crumples at the hip and at 1542 a thigh shows at the side. In a deep bend it stands out behind her.
- When a leg goes up the coat opens and slides off it (1476, 1514). Today's stays over the leg. That is a choice for whoever paints her.
- Small black specks at the collar and in the crook of the elbow, where two surfaces are nearly the same.
- The fringe is still too even, and the hair does not move.
- The shoes are plain and a little long.
- The pen is heavier than in today's figure. It matches the square's own lines; it may be too much in a room.
- Her coat is a little lighter and pinker than today's in the lit wash.
- The waist, where the cloth is sewn to the body, shows in some bends as a step.
- She has only been seen on this one picture, in this one light, in this one dance.

## What the page takes from outside this folder

    motion/motion.json
    play/art/chapter2/tram-terminus.jpg
    play/art/gen/box-wash.webp
    play/fonts/specialelite-normal-latin.woff2
    play/fonts/imfelldwpica-normal-latin.woff2
    src/figure.js
    play/src/: art.js barks.js body.js bout.js chapter2-sets.js clip.js company.js
               draw.js drawn.js figure.js handling.js passage.js remembered.js
               sets.js tint.js tuning.js world.js

2.1 MB together, half of it the motion.
