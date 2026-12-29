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

## What this does not do

- The head is still small: about 120 pixels high, because a figure's picture is capped at 1500 pixels for 2.45 m. A face that carries a scene needs the view to come nearer, which is being built in `play/src/`.
- Pell has no figure. The six dancers are chalk outlines without features; `PEOPLE.dancer` has the plain face.
- The child on the tram and the chalk dancers are drawn in `play/src/` and still take the room's colour for skin.
- While she walks the cloth is one tone, laid as the light wash (above); it has no folds or shading of its own.
- Checked in Chrome on an M2 only.
