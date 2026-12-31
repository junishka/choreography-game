# A modelled figure, tried

**Since the last push the page has changed.** The right picture is now the figure the game draws behind `?figure=modelled`, from the game's own files (`play/src/modelled/`), with her coat moving as she goes. The left one is today's figure, the first trial, or the looks pass as it was handed over; those two are made only when they are asked for, which takes about twelve seconds. Everything from "To open it" on describes those two, and is kept as the record.

- **It opens as the developer chose:** the coat slides off a raised leg, after-wash on, no rain, no tremble in the line. Those are no longer switches; "Coat on" and "After-wash" are.
- **From the address:** `?at=square` or `quay`, `&left=today`, `first` or `looks`, `&coat=0`, `&after=0`, `&f=1476&play=0` for one still frame, `&near`, `&s=3&x=0&y=1.2` to go close. After a jump she first dances the three seconds before that frame, unseen, so that the coat hangs as it would have.
- **What is new in her:** sleeves that are tubes of cloth with an open cuff; a neck with the slope of muscle to the shoulders and a round neckline; one weight of line along one run of an outline; the head, hair and face made from the portraits (`play/art/portraits/`); the after-wash as a stroke along the way the hand, the foot or the hem has gone.
- **Newer still:** the heads once more against the portraits (a narrower jaw with no line round it on the lit side, a fringe swept over in locks, single hairs that break the outline, grey in Noor's waves, her jumper a grey-brown knit); the plum of the coat never lighter than a pale plum; the coat comes down within a few frames after the high kick, and hangs right when it is hung afresh in the middle of a movement.
- **Files here now:** `page.js` and `index.html`, the page; `before.js`, which loads the older code below for the left picture. The rest is that older code, untouched.

The older part of this folder holds two things: the first trial (the next three paragraphs, and everything from "What today's figure really is" on) and a second pass over her looks, which has its own section below.

What she is modelled in: WebGL2 written by hand, no engine and nothing downloaded. Her body is 51 rounded pieces melted into one another on the tracked joints, turned once into a skin of small faces when the page loads and pulled back onto the melted form in every pose, so that elbows and armpits do not pinch; head, hair, hands and shoes are shaped the same way and keep their shape; the coat below the waist is a cloth of 57 by 23 points that hangs, swings and is pushed by her legs. 254,215 faces in all (281,459 with the new look).
What lights her, and the ink and the washes: one light, on the side the square's nearest lamp stands and brought round to her front; it lays at most three flat colours of each stuff (lit, shade, cast shade) with a brushed edge between them, the paper showing through. The ink is laid where one part ends in front of another and in real creases, heavier on the side away from the light, never even. A brushed shadow lies on the stones.
What it costs: about 1.3 to 1.9 ms of the graphics chip a frame at the size the game shows her, 1.8 to 2.1 ms nearer, and 0.2 to 0.35 ms of the processor. Her coat is worked out once at load here; worked out as she goes it is 5.2 ms of the processor for each of 60 steps a second. The page's own files were 98 KB; with the looks pass they are 164 KB.

## To open it

It has to be served, from the root of the repository:

    python3 -m http.server 8000 --bind 127.0.0.1

and then http://127.0.0.1:8000/design/trials/modelled-figure/index.html. It takes about ten seconds to be ready: the body is made in 1.5 to 3, and the rest is mostly the coat's whole fall being worked out, now three times over (as it was, staying over a leg, sliding off it), each in a thread of its own.

Herring, tracked frames 1165 to 1589, on the square. Left, today's figure, by the game's own code (`World.drawBerit`). Right, the same joints modelled. Space stops and starts, the arrow keys go a frame at a time, and with one over the other the line between them can be dragged. `?near&s=2.6&y=1.25` looks at her face; `?at=quay`, `?look=none`, `?look=new,rain`, `?look=light,pen`, `?leg=off` and `?left=first` set the switches from the address. Stills of the first trial are in `stills/`, of the new look in `stills/looks/`.

No file of the game is changed. The page takes from the game what is listed at the end.

## The files

- `skeleton.js`: from the joints to a frame for each bone, with the turn of the limbs worked out (see below).
- `shape.js`: the pieces, and head, hair, hand and shoe.
- `coat.js`: the cloth.
- `model.js`: the skins, and what each corner hangs on.
- `ink.js`: the drawing, on the graphics chip.
- `places.js`: the two places, their lamps, the colours taken from each picture, and the light on her where she stands.
- `look.js`: the washes, the pen, the shadow and the reflection of the new look, and at its top what is fixed to what.
- `wool.js`: the coat of the new look, built on `coat.js`. `fall.js`: works a coat's whole fall out in a thread of its own.
- `alive.js`: hair that lags, eyes, blinking, fingers.
- `page.js`, `index.html`: the page and today's figure beside it.

## The looks pass

The aim was that she should look painted by the hand that painted the place. Ten switches, and one over all of them ("As it was / New look"). With every switch off the figure is the first trial's to within 2 parts in 255 on a couple of dozen dots of 2.8 million.

Look first at `stills/looks/contact-sheet-square.jpg` and `contact-sheet-quay.jpg` (today, first trial, new look, the same six frames), then `switches-1250.jpg` (one switch after another laid on top of the last).

### What each switch does

| switch | | what it does |
|---|---|---|
| Light | on | The lamps are the `air` facts of the light branch. Most of her is in the picture's own cool shade; the side a lamp is on has a narrow edge left almost as bare paper; her shadow falls towards us. The warm and the cool are sampled from the painting itself, within two metres of where she stands, every 40 pixels along it. |
| Colour | on | The pigment gathers inside the edge of each wash, settles in the pits of the paper and dries unevenly. Edges are soft where a form turns and hard where a shadow is cast. A dry brush is dragged down the shade side of the coat. The colour sits a hair to one side of its line. |
| Pen | on | Finer. It thins and is lost on the side of the light, and carries weight in the shade and under chin, hem and soles. A fold starts heavy where the cloth is pinched and dies out. |
| Coat | on | A new cloth: it is kept from passing through itself, follows the hips, meets the body at the waist without the step, and has a thickness, a stitched hem and a clean collar. Two ways with a raised leg: **stays over it** (what the page opens with) or **slides off it**. |
| Hair, eyes, hands | on | Twenty locks that lag and swing on a turn; eyes that go a fifth of a second ahead of the head, and a blink about every three seconds and on quick turns; hands that open on a reach and curl a little at rest. |
| Ground | on | A dim, broken reflection on wet stone, and the shadow darkest right at the sole. On the quay under the crane the ground is dry by the light branch's own numbers, so there is only the shadow there. |
| Foot bends | on | On the ball of her foot the toes stay flat on the floor and the heel is up, as far as the heel and toe joints say. I found this clearly better: before, she stood on the very tip of a stiff shoe. |
| Hand in the line | off | The pen redrawn with another small tremble twenty times a second. |
| Rain on her | off | Beads of rain on hair and shoulders, short strokes where drops strike her outside the crane's legs, a darker wet patch under each foot. |
| After-wash | off | On the few quickest moments, a pale wash where an arm or the hem has just been, gone in a fifth of a second. |

### What is fixed to what

- **To the paper**, so that she passes over it: the grain, the pigment that settles in it, the breaks in her shadow and in her reflection.
- **To her**, so that it goes with the cloth or the skin: the dry brush, the uneven drying, the wandering edge between two washes, where the pen thins and breaks.
- **To neither:** the slip between colour and line, one number for the whole figure in every frame.

Tested by holding her still while the clock ran: at three frames on the square and three on the quay the picture stayed the same from one screen frame to the next (at most two dots changed, by 3 in 255). In frames taken one after another as she moves, the streaks and edges travel with the cloth. I looked at such rows of stills and not at the page playing before my eyes; that is worth a minute of yours.

### Which side the light is on

A lamp's place on the plan of the square is not where it stands in the picture. The painting draws together towards its middle, so at frame 1215 the middle lamp is 1.4 metres to her left on the plan and plainly to her right on the paper. The edge of light and the shadow now follow the paper: the shadow runs on from the lamp's foot through hers. **The light branch's `light.js` takes the side from the plan** (`toward` and `away` come straight from `L.x - at.x`), so on the square, for somebody who stands between a lamp and where that lamp seems to be, it will light the wrong side. `seen()` in `places.js` is the correction, one line.

### What I would turn on

The first seven, with the coat staying over the leg. Of the others:

- **Hand in the line: no.** In stills the line looks a little more drawn. One after another the whole outline changes at once, twenty times a second, against a painted place whose lines never move. It sets her apart from the picture, which is the opposite of what this pass is for.
- **Rain: perhaps, on the quay, for a scene where she has just come in from the rain.** Near to, it is right on the hair. As near as the game shows her it can hardly be seen, and in the light of a lamp the beads can be taken for dust.
- **After-wash: no.** It is too much where it can be seen and nothing where it cannot. At the quickest moments the hand goes 10 to 20 centimetres between two screen frames, so what is left is separate pale hands and not a stroke. It would have to be painted along the path. I left her feet out of it for that reason: they left a row of shoes.

### What it costs

Milliseconds for one whole picture of her, asked for and waited for, processor and graphics chip together; every sixth frame of the dance, the best of five rounds. "Measure each switch" on the page does it again. An M2 Max, other work on the chip at the same time.

| | square, as near as the game | square, nearer | quay, as near as the game |
|---|---|---|---|
| as it was | 3.03 | 3.02 | 2.40 |
| light alone | +0.70 | +0.83 | +0.44 |
| colour alone | +0.57 | +0.63 | +0.52 |
| pen alone | +0.36 | +0.30 | +0.28 |
| coat alone | +0.46 | +0.54 | +0.47 |
| hair, eyes, hands alone | +0.39 | +0.47 | +0.39 |
| ground alone | +0.67 | +0.77 | +0.56 |
| foot bends alone | +0.40 | +0.41 | +0.39 |
| hand in the line alone | -0.07 | +0.07 | -0.04 |
| rain alone | +0.57 | +0.61 | +0.44 |
| after-wash alone | +1.05 | +1.23 | +0.79 |
| **the new look, all seven** | **3.82** | **3.79** | **2.86** |

The new look is about 0.5 to 0.8 ms dearer than the first trial. The single numbers add up to far more than that because the first switch to go on, whichever it is, brings in the second set of programs that all of them share (about 0.3 to 0.4 ms: that is all that the foot costs). These numbers are higher than the first trial's in the table further down because they are taken differently: there the chip alone, here everything. They cannot be compared with "today's" on the page: its measure swings between 1 and 7 ms from one try to the next.

With both figures side by side the page ran at 43 to 45 pictures a second on this busy machine.

The coat is the dear one, and not for the chip: worked out as she goes it is 7.4 ms of the processor for each of 60 steps a second, where the first trial's was 5.1. Here it is worked out once at load. Before it goes into a chapter it has to move to the graphics chip, take larger steps, or be worked out beforehand for each dance.

### What is still not good

- **A high kick is a close thing for the cloth.** Sliding off, the coat fell on different sides of her leg when the same dance was worked out for two places a few metres apart; only rounding differed. Staying over the leg it does not do this. Here both places use one fall. In a game that works it out as it goes, "slides off" will not fall the same way twice, and sometimes bunches at the hip like shorts (1476, 1480).
- The cloth still passes through itself in small places: in 30 of the 425 frames, down from 96, worst around 1471; a leg comes through in 1, down from 30. In deep bends the hem still stands up to 15 centimetres behind her (18 before).
- At 1429 the skirt stands out to the side like a wing, at 1470 there is a dark slit beside the waist, at 1519 a corner of the hem rolls up.
- A sharply bent elbow has a small knot of ink in its crook (1390), and the line where the collar meets the neck trembles when seen very near.
- The hands open and close only a little. The three tracked points of a hand keep almost the same distances through the whole dance (first to little finger 59 to 62 mm), so they cannot say when a hand opens. I used the recording's own `fingers` channel instead, as today's figure does, and added the spread on a reach by rule.
- Her face has one expression. I took the shading off its lower half: in this light an honest shade there read as stubble.
- The light has no colour from windows or from a passing tram. `air` has the tram's; the trial has no tram.
- Both pictures are dark ones. By day, or in a room, nothing here has been tried.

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
- **Fingers.** Thumb, first and little finger have one point each. Two of them say which way the palm faces and no more. In the first trial her hand was always the same open hand; the looks pass takes the fingers from the recording's own channel.
- **The face.** Nothing at all. She has one look throughout; the eyes and the blinking are by rule.

Today's figure hides most of this: with one flat tone nobody can see how a forearm is rolled, and an outline is right from every side. Light and shade show it. That is the price of volume.

## What was worse than today's figure in the first trial

Of what I listed then, the looks pass has dealt with the dishonest light and the thin shadow, most of the coat's faults, the black specks, the hair, the heavy pen and the step at the waist. What is left of them is under "What is still not good" above. These stand as they were:

- The shoes are plain and a little long.
- She has only been seen in this one dance.

## What the page takes from outside this folder

    motion/motion.json
    play/art/chapter2/tram-terminus.jpg
    play/art/chapter3/crane-quay.jpg
    play/art/gen/box-wash.webp
    play/fonts/specialelite-normal-latin.woff2
    play/fonts/imfelldwpica-normal-latin.woff2
    src/figure.js
    play/src/: art.js barks.js body.js bout.js chapter2-sets.js chapter3-sets.js clip.js
               company.js draw.js drawn.js figure.js handling.js passage.js remembered.js
               sets.js tint.js tuning.js world.js

2.5 MB together, half of it the motion.
