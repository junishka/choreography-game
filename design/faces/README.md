# The walking figures, made to look like their portraits

Asked for in `MAILBOX.md` on 29 December: the developer found the people "too transparent and vague", then chose a painted portrait of each (`design/portraits/berit.jpg`, `ambrose.jpg`) and ruled that the figures follow the portraits. All of it is in `src/figure.js`; how to change a face or a colour is in `src/README.md` under "Who they are and what they wear" and "Faces".

## What changed

- **Skin has a colour of its own.** The walked figure's skin used to be the colour of the room's ground. Now Berit is warm light brown and Ambrose ruddy, in every room, from the portraits.
- **Eyes that are open.** The old upper lid curved downward, so both people looked asleep. Now a lid that arches and an iris under it; Ambrose's lids are lower.
- **A profile.** The nose and the chin stand off the face, and the mouth is drawn from the side. She is seen from the side most of the time, and from there her face was one smooth bulge.
- **A finer pen for the face** than for the body's outline, and a line for the jaw from the front.
- **Berit's hair and clothes.** A dark-brown crop with a fringe from a parting on her left, the brow bare round to the temple. Under the plum coat, which is now open at the throat, the slate-blue tunic of the portrait: short sleeves, a V at the neck, worn over the hips. With the coat off that is what she dances in.
- **Ambrose.** Whiter hair against ruddier skin, so that he no longer looks bald; brows, moustache and beard strokes a shade of the hair instead of ink; a greener apron; no ink line where white hair meets skin (it read as a headband).
- **The dancing paint.** On a face the light and dark tones are nearer the middle one, and the dark is kept for the far side and under the jaw.

## The pictures

All at the game's own pixels; a player sees them at half this size on a laptop with two pixels to the point. Before is the build of `c287fa1`, on the left.

- `tram-before-after.jpg`, `street-before-after.jpg`, `shop-before-after.jpg`, `lean-before-after.jpg`, `steps-before-after.jpg`, `final-dance-before-after.jpg`: the same moments of the chapter.
- `heads-before.jpg`: the heads at the start. `heads-berit-after.jpg`, `heads-ambrose-after.jpg`: now, cut out of the figure as the game draws it (a picture 1161 pixels high for 2.45 m) and enlarged twice; top row walking, bottom row dancing.

## What Gemini said

Three reviews by Gemini (Neon XHigh), from the pictures alone.

[`gemini-first.md`](gemini-first.md), of the faces before the portraits were chosen. (The room pictures it was given were empty files, my mistake; it judged the rooms from the game frames.) Taken from it: the profile, the jaw line, the mouth from the side, Ambrose's moustache and brows out of charcoal, softer tones on a face in the dancing paint, skin colours that tell the two apart.

[`gemini-second.md`](gemini-second.md), of the figures after the first push (`34dd159`) against the portraits. It found the skin, the tunic and the dancing paint mended, and a player able to tell the two apart by hair and clothes but not yet by face. Taken from it, in the push after: Ambrose's beard short and full on the jaw instead of hanging from the chin, his moustache nearly the beard's white, brown-grey brows, a squarer hairline, ruddier skin; Berit's jaw line only from in front, the nose's line left to the outline from three quarters round, a smaller smile, the back of her hair less of a dome; her coat lighter and her tunic greyer, as in the portrait; no patch of tunic on her thigh when she sits in her coat.

Not taken from either: anything about how a head is turned in a scene (that is the pose, in `play/src/`); an ink outline bound to the fill (the gaps it sees at the crown are the pen's own looseness); the near-white rehearsal clothes, which the story chose.

## The wash, tried twice

The developer asked to try it, saw the pictures, and on 29 December said the light one can stay on. It is in `src/figure.js`, and the game asks for it in `play/src/drawn.js` (`wash: true` in `Drawn.ground()`); without that word the tone is flat. Pictures in `wash/`, flat on the left.

- **First, heavy** (`first-heavy-*.jpg`): shade away from the light, small blotches, darker towards the floor, pigment at the edge. [`gemini-third.md`](gemini-third.md) is Gemini on it, and it was right on every count I could check in the pictures: the blotches made cloth look like felt, the shade bruised faces and greyed Ambrose's white beard, the floor term turned bare shins and feet brown, and the white rehearsal suit looked soiled. Not kept.
- **Second, light** (`second-light-sheet.jpg`, `second-light-street.jpg`): one or two broad changes down a garment, a light shade that spares skin and anything pale, nothing towards the floor or at the edge. It does no harm that I can find and takes a little of the cut-out look off a coat. It is also slight: at the game's size (the street picture is enlarged twice) a player may not notice it. And since `e9b0fb1` the two of them are in the full paint at every played moment, so the flat tone is seen only while she walks about.

## The hands on the tram

The developer: "the hand is not rendering correctly in tram, especially the other girl's". Three separate things, found by taking the poses the game hands the renderer and drawing them large.

1. **Mine, mended.** A half-closed hand had a hole through it (the hollow inside folded fingers, and the gap between thumb and first finger, seen end on), and the pen went round every folded finger, which made nested hooks. `tram-hands-flat-before-after.jpg`: before on top. `src/README.md`, "Hands".
2. **The child's arm is inside her body** (`tram-child-arm.jpg`). She is a small Berit with a torso 1.3 times as thick, and her hands are placed 9 cm either side of the middle of her lap, so the forearm runs through the thick body and only the hand comes out, at the stomach. That is what reads as wrong. It is placing, in `play/src/company.js` (`rest()` and `fingers_()` in `tramHands`), not drawing.
3. **Two fingers walking cannot be read at this size from this side.** A hand is about 55 pixels of the page. The hand that walks is the one nearest us, seen from the little-finger side, so the two folded fingers are in front of the two that walk. And Berit's hand starts each walk at her hip, under the front of her coat. `tram-hands-now.jpg` is the build of this push: tidy, and still a hand on a lap and not a dance.

## Finer faces, by Gemini (29 December, evening)

The developer asked the Mac chat that runs things through Antigravity to "run it through Gemini". The faces above were in by then, so Gemini (Neon XHigh) was given what was left: the faces where the view moves in, to be mended in the code and proved with pictures and frame counts. Its two reports are [`gemini-finer-first.md`](gemini-finer-first.md) and [`gemini-finer-second.md`](gemini-finer-second.md); the paths in them point into a scratch folder that is gone. What was taken is only in `src/figure.js`: `FACE`, `FRINGE`, `PEOPLE` (face and fringe), `features()` and the face's pen in `strokesFor()`.

**Taken.** Pictures at the game's own pixels enlarged three times, main (`f2a26b3`) on the left of each pair:

- `finer-berit-before-after.jpg`: on the tram seated and with her head down, at the lean on the steps, in the shop from far, at the decision, and watching. Her mouth is now drawn in a profile (it lay out at the lips and was hidden in every side view; it is laid on the cheek now), her brow shows under the fringe, and her eye is an eye with a lid and no longer a blot.
- `finer-ambrose-before-after.jpg`: top row, in the shop from far and at the decision twice; bottom left, in the last dance. Brows lower and warmer, heavier lids, a line under each eye, a moustache with one mouth line under it where there was an equals sign, a line on the forehead and a crease between the brows. Bottom middle and right, the child on the tram: she gets a brow and a mouth too.
- `finer-dance-page.jpg`: the same change on the dance page (`index.html`), six moments.
- The fine marks fade in with the size of the head instead of switching on (`finer-fade-in.jpg`, Gemini's sheet: one pose at seventeen picture heights from 1008 to 1264). Nothing at Patten Row's size, a third on the tide steps, nearly all on the stage, all in the shop and on the tram.
- A face's pen no longer thickens with a thick body's outline, so Ambrose's features are as fine as hers.

**Not taken: a larger picture when the view moves in.** Gemini's first round also made a figure's picture larger whenever the view is nearer than the picture was sized for (`Drawn.draw()` in `play/src/drawn.js`). Faces were sharper, and the steady frame rate held. But each change of size is a new canvas, an exact drawing and a coat hung afresh: at the lean on the steps, three runs each on the chip, main had no frame over 20 ms in two runs and two in the third, and the change had three or four every time, three of them in a row in the middle of the move in (about 16, 25 and 25 ms, once 33). A stutter in every move in was too much to pay for a face enlarged 1.16 to 1.23 times. `play/src/drawn.js` is as it was.

**Sent back once.** The short line between Berit's brows read as a mole at these sizes (her portrait has none; it is gone), and the fine marks switched on at one head size, which on the stage would have flickered as somebody walked up it.

**Checked on the chip by the Mac chat** (by keyboard, 1440 by 860, two pixels to the point). Main moved twice while this was checked, so each run names its build. On the build that was pushed (`c38ac36`, with the neck mend under it): the tram, and from the steps to the closing card in 228 s with rounds 5+4 and 5+4, `errors []`, `walked by itself []` in both. On the same face change one main earlier (`f2a26b3`): the whole chapter to the closing card in 404 s, rounds 5, 6, 5, 5+4, 5+4, `errors []`, `walked by itself []`; `rules.cjs` problems 0 with the same output as main; `walks.mjs` 1500 of 1500; the dance page opens with no errors. The whole chapter was not played on the pushed build. Two mains earlier (`01e5117`), walking in the shop on a 120 Hz screen, six runs each turn about: frames over 12.5 ms, main 66 of 22,126 and this 102 of 22,129; over 25 ms, two each. Single runs ranged from 0 to 36 on main and 8 to 43 here, and this was the higher in five pairs of six, so there may be a cost of about one late frame more in six hundred. A drawing costs the same in both (hers 3.8 to 4.8 ms, his made at once 8 to 11).

**Found on the way, not from this change and not mended** (`turn-smear-main-and-finer.jpg`: five frames in a row of the dance on the stage, main above; her, then him). Where a head turns fast towards us, the renderer's kept drawing is stretched for a frame or two before the next one is made, and the face smears: an eye becomes a smudge, the hairline gets a corner. Main does it at the same frames. It is easier to meet since the dance is the real frames. The same recorded calls replayed on both builds is how it was told apart from this change.

**Small and left:** from close, Ambrose's forehead line and the crease between his brows can meet in a small cross. Nobody listened to the sound; nothing here touches it.

## What this does not do

- The head is still small: about 120 pixels high, because a figure's picture is capped at 1500 pixels for 2.45 m. Where the view comes nearer than the picture was sized for (the tram, the lean and the count on the steps) the face is that picture enlarged, up to 1.23 times; making the picture larger there was tried and not taken (above).
- Pell has no figure. The six dancers are chalk outlines without features; `PEOPLE.dancer` has the plain face.
- The child on the tram and the chalk dancers are drawn in `play/src/` and still take the room's colour for skin.
- While she walks the cloth is one tone, laid as the light wash (above); it has no folds or shading of its own.
- Checked in Chrome on an M2 only.
