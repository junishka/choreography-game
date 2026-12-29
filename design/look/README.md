# Sitting, her head and her coat at a walk, and the hands on the tram

The developer, after playing chapter one on `e9b0fb1`: "Things still look little off, especially sitting, and walking the head and coat, but I'm not sure how much it can get better." And to the Mac: "the hand is not rendering correctly in tram, especially the other girl's do we need the scene".

Each of the four below: what was wrong, what was done, and the same moment before and after. The pictures are cut from the game at its own pixels, which is twice what a player sees on a laptop; before is on the left, or on top.

The work was done twice. `gemini-review.md` is an outside eye on the first attempt, from the pictures alone (its picture names are of that attempt, and are not kept here). It was right that three of the five changes had made something worse; what it found and what was done about it is under "Second pass" in each part. The pictures here are of the second pass, which it has not seen.

## Sitting

`sitting-before-after.jpg`, `coat-seated-four-sides.jpg`

- **Her coat lay along the top of her thighs like a board**, ran on past her knees as a flap, and its back hung down through the seat (the game cut that part off). The coat's strands were lifted on to the thigh from every side and went along it for their whole length. Now, with both thighs level, whatever she sits on holds the coat up just under them, the sides hang down the outside of the thigh, and the front falls at the knee. `hang()` in `src/figure.js`.
- **She had one leg.** Her feet were square together, so the far leg was exactly behind the near one. The far foot is now tucked back a hand's width under the seat. `'berit-chair'` in `play/src/body.js`; the child sits by the same pose.
- Second pass: I had first put the far foot forward. On the tram that took it past the pole, where it lay among the child's feet with no leg to it. Neither foot now goes further forward than it did.

Still off: her lap is a flat-topped block with a square corner at the knee. Cloth over two thighs would dip between them and round the knee. That is a limit of how the coat is made (a tube of 27 strands hung from the hips); I would not spend more on it before the developer has seen this.

## Her head at a walk

`walking-before-after.jpg`, `walking-2-before-after.jpg`

The tracked walk nods her head at every step. Measured from the poses the game hands the renderer: the head went from 18 to 43 degrees forward of the neck and the face from 20 to 43 degrees down, against 17 and 7 standing still. At her size on the street that read as a hung head, and it came level only when she stopped. At a walk the neck and head are now set on the chest as they are when she stands, with a fifth of the nod left in: 16 to 20 degrees and 8 to 13 down. `finish()` in `play/src/body.js`.

Not changed, and the outside eye named it first: **she walks leaning back about 8 degrees from the hips**, with the head forward of it. That is in the tracked walk. It may be how the dancer walked on to the floor; on a street it reads as a strut. Straightening it is one line beside the head's, and I have left it for the developer to say.

Cannot get much better: her face at a walk. On the street she is about 200 pixels tall and her head 28; a chin and a jaw are two or three pixels.

## Her coat at a walk

Same pictures, and `coat-stride-four-sides.jpg` (one stride from four sides: as it was on top, now below).

- **The hem split between her legs** like a divided skirt, because the front of the coat went along each thigh separately. It now hangs from the hips, and goes along a thigh only as far as that thigh is raised.
- **The thigh behind her came through the cloth** at every stride. The back of the coat could sag in front of the leg behind her, and was then pushed further in front of it. Upright, the coat now goes round both legs at once and no part of it hangs between them.
- Second pass, three things the outside eye found in the first: the knee and shin behind her still came through (a slanting leg is wider, cut level, than it is thick, and the coat had been kept clear of the thickness only); the hem closed in under her knees like a pod when she stopped (it now hangs straight from its widest place); and a hand at her hip was half swallowed, because the coat no longer clung to the thigh (the cloth now gives way to a hand).

- Third pass (`walking-3-before-after.jpg`, `coat-level-hem-four-sides.jpg`). The outside eye looked at the second pass ([`gemini-review-2.md`](gemini-review-2.md)) and still saw the knee behind her through the back of the coat on a full stride, and a front that curled under. It was right, and the cause was one thing: **the hem was not level**. A strand lying out over a thigh ended higher than one hanging straight, so the back had a notch with her knee in it and the sides hung below the front; and she leans back as she walks, which tipped the whole hem up at the front. Each ring of the cloth is now put at the height it would have hanging straight from the middle of her hips, and then kept outside her legs at that height. The coat is an A-line with a level hem from every side, the back lies on the calf behind her, and both legs come out from under it.
- Fourth pass, the same day (`coat-steps-kicked-heel.jpg`: ten moments on the steps and the quay, main on top). On the steps she takes long quick strides and her heel comes up behind her. The level hem had to go out round that foot, and **the back of the coat trailed out to her heel like a board**: the first three passes had only been looked at on the street. Where a shin is nearly level the hem is now let ride up as it did before, and the foot comes out under it. The walk on the street is the same pixel for pixel, and so is she seated.

The outside eye's third look ([`gemini-review-3.md`](gemini-review-3.md)) came back while that was being done. What it says of the coat, checked against the pictures, and not yet mended:

- **The lowest ring kicks out.** Where the calf behind her pushes only the bottom of the coat, the back goes straight down and then out at a corner, like a fin (`walking-3-before-after.jpg`, fifth moment walking left). The push wants spreading up over two or three rings.
- **The hem is too level.** A ruled line is right for a drawing of a coat on a hanger. It asks for 4 to 7 pixels of sway at a player's size: a little higher over the knee that is forward, a little lower behind the leg that is back.
- **A speck of trouser shows through the back of the coat** at one moment of the stride, seen from her other side. The cloth is drawn flat from strand to strand, and where a leg has pushed two strands far apart the flat between them cuts the leg. I tried keeping the middle of each flat outside her legs: it moved the whole walk and did not remove the speck, so it is not in.
- **She leans back.** With the coat level, the outside eye now names her backward lean as the first thing that gives her away. That is the developer's to say (above).

Still off: the level hem is as straight as a ruled line, which is tidy and a little stiff; at the first step from standing the front of the hem bunches for a moment; and the coat is one flat colour with a few pen lines, so it reads as heavy felt more than as cloth. The wash that was tried (`design/faces/README.md`) is the answer to the second: the light one is on in the game since the later push of 29 December, at the developer's word.

## The hands on the tram

`tram-hands-she-walks-before-after.jpg`, `tram-hands-child-copies-before-after.jpg`, `tram-hands-close-before-after.jpg`

- **The child's hand came out of her stomach.** She is drawn with a body 1.3 times as thick as Berit's on the same skeleton, whose shoulders are no wider, so her whole arm was inside her body. A thick body now has its arms on the outside of it (`src/figure.js`). Ambrose is thick too: his upper arms show a little more than they did, and nothing else about him changes.
- **The two walking fingers were hidden.** The hand was held with its palm towards her body, so we saw it from the little finger and the two folded fingers were in front of the two that walk. The back of the hand is now to us, palm towards her other knee. `fingers_()` in `play/src/company.js`, one vector.
- **Berit's hand began each walk inside the front of her coat.** It starts 7 cm further along her thigh. Same function, one number.
- Second pass, three things. With the coat now lying over her lap her hand is put 15 mm higher, on the coat. **Both fingers were bent up in the middle of every step**, so half the time the hand was a fist in the air, which is what the outside eye saw as a claw: one of the two is now always down, as a foot is at a walk, and the other swings. And her walk ends where it always did, 28 cm along her thigh; I had let it run on past her reach. `tram-hands-four-steps.jpg` is four moments of one count, at four times a player's size.
- Mended earlier (`c38590e`): a hole through a half-closed hand, and hooks where the pen went round folded fingers.

- Third look, not in the game: the outside eye saw that in the middle of a count the finger that is down does not touch, and that her near foot is on the far side of the pole. Both hold. `tram-fingers-tried.jpg` and `tram-feet-tried.jpg` are numbers tried in a copy and sent through the mailbox on 29 December, because `company.js` and `body.js` were then in the cloud session's hands. The outside eye then looked at them ([`gemini-review-3.md`](gemini-review-3.md)): the feet are better and should go in, at 270 and 190; the finger numbers are worse than the game (the hover goes, and so does the walk: it reads as a hand lying on her lap) and should not. The cause on main is that the index finger is about 15 mm short of her lap when it is the one standing, so the hand has to come down on to the index's step and up on the middle's.
- Fourth pass, in the game (`tram-fingers-walk.jpg`, main on top). Two causes, and the second was the larger. With her feet moved back under the seat her knees came down, so her lap is lower than the height the hand was set at: on main, after the feet went in, both fingers walked on air at every moment. The hand now goes down with her thigh, by as much as the thigh has dropped at the place along it where the hand is (`fall` in `fingers_()`, `play/src/company.js`; the child's too, and the pat). And her hand comes down 15 mm on to the index finger's step and up again on the middle's (`dip`), the middle finger bending by as much so that it does not go into her lap; her hand no longer bobs in mid-step, the child's still does. The swinging finger lifts as far as it did. From `?from=tram` by keyboard: one finger is on her lap at each of the four moments of a count, no errors.

All of it in `fingers_()` is five small things: `palm: [-.3, -.3, -side]` (was `[-1, -.3, 0]`); her `tip` runs `.17 + .11 * u` (was `.12 + .16 * u`); her `top` is `+ .13` (was `+ .115`); and the first two numbers of `fing` are `a ? .05 : .05 + .5 * lift` and `a ? .05 + .5 * lift : .05` (were `a ? .52 - .42 * f : .04 + .44 * lift` and the reverse).

What it cannot do: a hand is about 55 pixels of the page. A player now sees an arm, a hand held over a lap, and fingers stepping along it; on Berit two fingers can be told apart in some moments, on the child one. If the scene has to show two fingers walking plainly, the view has to come nearer to the two laps for that bout, which is in `play/src/world.js`.

## Checked

The whole chapter by keyboard on the build of this push; the numbers are in the mailbox entry of the same push.

## The neck when she folds over (29 December)

`folded-neck-before-after.jpg`: the seated fold of the danced passage, her above and him below, main on top. Seen first by the developer in a picture from the steps, and named by the cloud session: "a round patch of skin stands above her back like a ball".

- **Cause.** The base of the neck is a ball that sits on top of the chest, and the collar is a ring round it that leans 35 hundredths of the way after the neck. Upright that ring covers the ball. With the neck folded 90 degrees forward over the chest, as when she sits and folds over her feet, the ring leans away forward and the ball comes out behind it at the top of her back: skin on him, and on her skin with the shirt beside it, because what is the open throat of her coat when she is upright is the back of her neck when she is folded.
- **Mend** (`NAPE` and the lines that use it in `buildBody()`, `uNape` and `uFold` in the figure's shader, `src/figure.js`). How far the neck leans forward from the chest is measured; from 52 degrees the mend comes in and by 62 it is whole. Folded, the base of the neck goes 30 mm down into the shoulders and 20 mm forward, so the neck comes out of the front of the shoulders and not the top; the collar stays round the base of the neck; the line where cloth stops on the neck turns to go round the neck; and the throat of a coat or of a V neck is closed on the side that is now her nape.
- **What it leaves alone.** She stands at 22 degrees, sits on the tram at 22 (the child at 32), walks at 12 or less. Below 52 every number is multiplied by exactly one or added to exactly nought, so the pictures are the same to the pixel: checked on 22 poses (standing, the walk, the tram, the balance, the turn, both arms up, seated looking up; her, him and the child), each from two sides, no pixel different. Of the whole dance, about one frame in nine has the neck further forward than 52 degrees: the fold in the passage, and the floor work near the end of the dance on the stage, which gets the same mend (looked at on five of those moments from four sides: the ball goes there too, a standing bow with the head right down is unchanged to the eye).
- **Not mended, seen while looking** (all in the danced passage, all from the side or from behind, where the player's camera is not): with her head thrown right back (5.7 to 5.9 counts in) the back of her neck is shirt-blue between hair and coat; the straps of his apron are drawn as lines that stand off his back when he is folded; squatting with her knees wide, her thighs come out through the sides of the coat. The knee that shows through her coat on the way down (5.5) is with Gemini.

## A knee through her coat (29 December, Gemini's patch)

On the way down into the squat of the danced passage (5.5 counts in) a dark patch of knee showed through her coat from every side; in the wide step at 2.6 counts a smaller patch showed at the back of the hem. Gemini found the cause and wrote the mend; the Mac chat drew and checked it. `knee-through-coat-before-after.jpg`: main above, mended below.

- **Cause.** Every point of the coat was outside her legs, but the coat is drawn as flat pieces between neighbouring strands, and nothing looked at those. With her knees wide the two strands either side of a knee were pushed round it by the nearest way, 13 to 18 cm apart, and the straight piece between them cut 32 mm into the knee.
- **Mend** (`CHORD` beside `KICK`, and ten lines in `hang()`, `src/figure.js`): where a piece between two strands comes inside a leg, both strands step outward until it is clear, at most six steps; only while she is on her legs (`lv` above .15).
- **Checked by the Mac chat:** the knee is covered from four sides at 5.5; of 22 other poses drawn before and after from two sides, 21 are the same to the pixel and one differs, the wide step at 2.6, where the patch at the hem is now covered. Gemini measured 0.02 to 0.04 ms a call.
- **Not mended:** squatting and sitting with her knees wide (5.7 to 5.9) her thighs still come out through the sides of the coat. Gemini tried wrapping the coat over them; it stretched into a tent a metre wide and moved other poses. It needs a coat that opens in front below the hips.

## Her knees in the bow (29 December)

At the low point of the bow that opens the dance (frames 228 to 249, the shop round) both her thighs and knees came out of the coat, and the skirt hung behind them like a bag. `bow-coat-before-after.jpg` is frame 240 from three sides, before above and after below; `bow-knees-covered-in-the-shop.jpg` is the shop: before, and after at 3.1 and 3.5 counts into the five.

**Why.** Folded right over, her back is uppermost and the front of the coat at her hips is in the crease under her, below the thighs. The front strands began there, fell between the thighs and were pushed out behind them. The back strands began on top of her, were let straight down through her hips and were pushed up again into a heap.

**The mend** is in `hang()` in `src/figure.js`, with its numbers in `LAP`. In this one case the skirt is laid, not settled:
- **The front** goes straight across from the top of one thigh to the top of the other, round each thigh to its outer side and straight down from there, and at the knees round them and down. Each strand keeps its place across, each row its distance along. The first row lies close by her hips.
- **The back** goes over her seat and hangs behind her.
- **The hem** is level, at the height the front reaches from the lower knee.
- **Lines of the cloth** from one point to the next are kept off her legs too, not only the points.

**When.** All of these at once: both thighs raised, not seated, no knee above the hips, hips well above the ankles (so not on the way to the floor or on it), and folded forward. Outside that nothing changes. In the tracked dance that is frames 228 to 249 and, in later chapters, short stretches about 1545, 1926, 2025 to 2073, 2754 to 2781, 2949 to 2994, 3072 to 3087 and 3180.

**Checked.** The 22 other poses of the sameness check are identical to the pixel (0 differing pixels in six sets). The steps passage is not touched: 897 to 909 draw as before. The shop round by keyboard on the chip: taken as a five, errors 0, 60 frames a second. Looked at in the shop at 2.2, 2.7, 3.1, 3.5, 3.9 and 4.4 counts into the five, on the build with both of them out in the middle of the floor.

**Not mended, seen on the way.** Upright with her knees wide (1161, 1737) the thighs still come through the sides of the coat; a first try that used this lay there put a knee through it, so it is left as it was. From behind, in the bow, the back of the lower knee shows under the hem.

