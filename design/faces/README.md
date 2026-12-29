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

Two reviews by Gemini (Neon XHigh), from the pictures alone.

[`gemini-first.md`](gemini-first.md), of the faces before the portraits were chosen. (The room pictures it was given were empty files, my mistake; it judged the rooms from the game frames.) Taken from it: the profile, the jaw line, the mouth from the side, Ambrose's moustache and brows out of charcoal, softer tones on a face in the dancing paint, skin colours that tell the two apart.

[`gemini-second.md`](gemini-second.md), of the figures after the first push (`34dd159`) against the portraits. It found the skin, the tunic and the dancing paint mended, and a player able to tell the two apart by hair and clothes but not yet by face. Taken from it, in the push after: Ambrose's beard short and full on the jaw instead of hanging from the chin, his moustache nearly the beard's white, brown-grey brows, a squarer hairline, ruddier skin; Berit's jaw line only from in front, the nose's line left to the outline from three quarters round, a smaller smile, the back of her hair less of a dome; her coat lighter and her tunic greyer, as in the portrait; no patch of tunic on her thigh when she sits in her coat.

Not taken from either: anything about how a head is turned in a scene (that is the pose, in `play/src/`); a soft watercolour wash and paper grain on the whole figure in place of flat colour, which both reviews ask for and which is a change of the game's look, so the developer's to decide; an ink outline bound to the fill (the gaps it sees at the crown are the pen's own looseness); the near-white rehearsal clothes, which the story chose.

## What this does not do

- The head is still small: about 120 pixels high, because a figure's picture is capped at 1500 pixels for 2.45 m. A face that carries a scene needs the view to come nearer, which is being built in `play/src/`.
- Pell has no figure. The six dancers are chalk outlines without features; `PEOPLE.dancer` has the plain face.
- The child on the tram and the chalk dancers are drawn in `play/src/` and still take the room's colour for skin.
- The cloth is flat colour. The room paintings have a wash and paper grain in them; the figures do not.
- Checked in Chrome on an M2 only.
