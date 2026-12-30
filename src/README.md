# The drawn figure

`figure.js` turns a skeleton into a drawing. It has no clock, touches no DOM and makes no requests. `dances.js` says what each dance id needs (whose body, ground, view, doubt). `page.js` and `page.html` are the standalone page: a clip, a clock and some keys. `cg.html` is the earlier painted look, kept for comparison.

    python3 build.py motion/motion.json index.html
    python3 build.py motion/motion.json cg.html --cg

## Drawing

    import { createRenderer, prepareClip, frame, place, stand } from './figure.js';
    const R = createRenderer(canvas);            // or a WebGL2 context; {transparent: true} to lay it over something
    const clip = prepareClip(motion);            // parsed motion.json, 24 or 32 joints
    R.resize(...R.best(cssWidth, cssHeight));    // about twice the CSS size, also on ordinary screens: the marks have hard edges
    R.setStage({ ground: '#6f5140', lines: ['floor', 'centre', 'wings'], tape: [{ x: 0, z: .2, turn: 8 }], dim: 1 });
    R.render({ time, camera, figures: [{ id: 'berit', pose: clip.sample(time), person: 'berit', look: 'drawn', memory: 0 }] });

Call `render` every frame with your own time. Marks are renewed `cadence` times a second (12.5), and the drawing in between is carried by the bones, so movement stays smooth. At a walk the feet cross faster than that: pass `cadence: 25, marks: 12.5` to take the pose twice as often without the line trembling twice as often. Add `stepped: true` to hold each drawing still instead. A body that has not moved for .4 s is redrawn every two seconds. `sync: true` gives a finished still and is slow. `wait: true` puts off to the next call whatever this call would have finished or made at once, for a page that has several renderers and does not want two new drawings in one frame; a first drawing, and the one after a cut or a long gap, are made all the same. `soon: true` beside `sync: true` gives the same drawing without waiting for the card: it is shown a call or two later, and the one before it stands until then. `keep: true` holds cached figures whose ids are not in this call's `figures` list, so one shared renderer can draw several people one at a time without throwing the others away. `async: true` uses the non-blocking pixel-buffer readback even on a first drawing or after a cut or long gap (`jump`), so a pooled background renderer never stalls the main thread with a synchronous readback. The return value counts marks, figures and redraws.

`setStage`: `ground` is one colour, or two that meet at an edge; `lines` any of floor, centre, wings; `tape`; `board` (the border colour); `shadow: false`; `dim` 0 to 1; `transparent: true`; `wash: true` (see The wash, below).

### A figure

| field | |
|---|---|
| `id` | keep it the same from frame to frame |
| `pose` | `clip.sample(t)`, or `{ q }`: 24 or 32 joints in metres, +x audience right, +y up, +z to the audience. `roll` and `fingers` are worked out if missing |
| `person` | a name in `PEOPLE`, or an object of the same shape |
| `look` | `drawn`, `oil`, `red` |
| `memory` | 0 certain, 1 gone. Over the whole body |
| `doubt` | `{ part: { level, kind, dir } }`. Parts: torso, head, lArm, lHand, rArm, rHand, lLeg, rLeg, lFoot, rFoot. Kinds: absent, overworked, wiped (`dir` in degrees), contradicted |
| `echoes` | up to three other poses, for contradicted parts |
| `paint` | 0 is outline with one flat tone, 1 is painted. Anything between is partly painted |
| `style: 'line'` | outline only, cheap. Also `weight`, `ink`, `bare` (no face or hands), `alpha` |
| `take` | change it at a camera cut, so nothing is carried over |
| `hold` | keep the last drawing as it is |
| `nib` | how heavy the contour and every line in it are, 1 as designed. The illustrated rooms use .66 |
| `outfit` | `'street'`, `'steps'`, `'dance'`, `'rehearsal'` (Berit), `'shop'`, `'dance'` (Ambrose), `'dance'`, `'street'` (Casimir), or `{ coat, apron, shoes }`. `coat` runs from 1 (on) through off the shoulders, off the arms and hanging from the nearer hand, to 0 (gone: put a coat where it went). Left out, Berit is in `dance`, Ambrose in `shop`, Casimir in `dance` |

`contradicted`, `wiped` and `overworked` are drawn, not filtered: where the part was a few drawings ago, as an outline; the contour gone over again; a stroke of rag with a hard edge; a patch left as bare ground. Nothing fades out. At `paint` 0 skin is the colour of the ground, so whatever stands behind a walking figure does not show through it.

### Where things stand

- `clip.at(t0, { x, z, facing })` gives a sampler whose pose at `t0` stands at that spot, in metres, turned that way: 0 to the audience, 90 to audience right. Leave out what should not change.
- `place({ x, y, height }, feet, aspect, from)` gives the camera in which somebody standing at `feet` has their feet at `x, y` of the picture (0 to 1, from the top left) and is `height` of it tall.
- `frame({ ...clip.extent(from, to), aspect, from })` gives a still camera that holds a whole passage. `from` is `rowD` or `floor`.

To take over from a walking figure: `clip.at` with its spot and facing, `place` with its feet and height, `paint` 0, then raise `paint` over a second or so.

## Who they are and what they wear

`CAST` in `figure.js` holds every colour, and `OUTFITS` what is on. The flat figure in `play/` and any drawing by hand take theirs from there. Since 29 December the painted portraits in `design/portraits/` decide how the two of them look, and where a portrait and a figure differ the figure is changed. The colours below were taken from the portraits:

| | Berit | Ambrose | Casimir |
|---|---|---|---|
| Body | 44, narrow, long arms | 60, large, a head taller | sixties, lean, upright dancer's carriage (`carriage: 1`, `flat: 1`) |
| Hair | a short dark-brown crop with a heavy fringe pushed to her right, the tops of the ears covered, the nape clear, `#40312a`. It was up that night twenty years ago and has not been since: no bun | white and thick, short white beard and a moustache, `#e8e1d2` | silver-grey hair swept back off a high forehead, fullest above the brow and falling away behind, ears clear with grey at the temples, darker grey roots/sides and bright silver waves on top (`sweep: 1`, `SWEEP`), base `#a6aaa9` |
| Skin | warm light brown, `#cf9f7c`, lit `#ecd0b2` | ruddy, `#c48466`, lit `#e6bb9b` | weathered warm tan, `#c19676`, lit `#e8ccb3`, shadow `#7b553f` |
| Face | level brows, dark eyes looking a little down and to one side, one corner of the mouth lifted | heavy grey-brown brows, small eyes under low lids, the mouth under the moustache | heavy dark brows low over deep-set hooded eyes and sloping down outwards, orbital socket and cheekbone-hollow shading, long straight nose, lean jaw, narrow mouth with a slight amused set, nasolabial and close-range forehead/cheek lines (`lines: .72`) |
| Over | plum coat to just below the knee, open at the throat, two pockets, `#8a6166`, lining `#a98188` | grey-green apron, bib and one pocket, tied behind, `#837e67` | long dark tailored coat out of doors (`OUTFITS.casimir.street`), `#2b303a` |
| Under | a hospital's grey-blue tunic, `#8a949d`: short sleeves, a V at the neck, worn over the hips; navy trousers that stop at the shin, `#3b4250`. What she works in and what she dances in | oatmeal shirt rolled to the elbow, `#c9bb9c`; dark trousers, `#434036` | soft light heather-grey short-sleeved scoop-neck practice shirt (`tunic: [-.088, -.03]`, `wear[0] = .34`), `#b0b3b0`; dark slate practice trousers to the ankle, `#555a60` |
| Feet | plain dark shoes, `#352c27` | the same | barefoot indoors; dark shoes `#332d29` out of doors |

- Street and shop: coat and shoes. She keeps them on for whatever she dances there.
- Tide steps: the coat comes off when it goes down on the stone, and stays off until she leaves. If the kneeler goes down instead, she hangs it on the railing. Shoes stay on: it is wet stone.
- Barefoot: only on a stage, and in anything remembered from that night. Never in the street, the shop or on the steps.
- Ambrose is never without shoes, and only a stage takes his apron off.

Coat and apron are cloth of their own, hung from chest, waist and hips, pushed out by the thighs and stopped by the floor. They are not painted on the legs.


### Faces

Skin has the person's own colour. Until 29 December the walked figure's skin was the colour of the room's ground (the paper showing through), and that was a large part of why the people looked vague; in the flat paint it is now one tone between `flesh[2]` and `flesh[1]`, nearer the second, and in the dancing paint a face keeps its light and dark nearer the middle tone than the body does, so that it is not a mask of patches.

A face is a few strokes of a finer pen than the body's: the brow, the upper lid, the iris, the far side of the nose, the mouth, the line of the jaw. The nose and the chin are shapes of their own on the head, so they show in profile, which is how she is seen most of the time. Which strokes are drawn depends on how far the head is turned: the line of the nose within about 50 degrees of facing us and the whole mouth within about 60 (further round, the outline has the nose, and the mouth is one short line on the cheek below it, laid on the skin and not out at the lips, so that it stays in a profile), the jaw line only from nearly in front (from three quarters it read as a second chin). They are in `features()`, placed in the head's own frame (across, up, forward, in metres from the middle of the skull), so they turn with the head and are left out where the head hides them. In the game a head is between 86 and 153 pixels of its own picture (a quarter of a metre at the head's depth, the number `features()` goes by: 86 on Patten Row, 103 on the tide steps, 116 to 126 on the stage, about 150 in the shop, the lobby and the tram), so those are the sizes to judge them at. The fine marks (the line under the eye, the wing of the nostril, the crease between Ambrose's brows and the line on his forehead) fade in with that number: nothing at 88, full from 128, weight and opacity together, so that nothing switches on or off as somebody walks up the stage. The face's pen does not thicken with a thick body's outline (`fw`), and a moustache has one mouth line under it, not two.

What tells one person from another is in `PEOPLE`:

- `face`: `brow` (three points on one side), `browW` (its weight), `pale` (for white hair: brows this much of the hair's colour, one number or one for each of red, green and blue, and not ink), `lid` (weight of the upper lid) and `arch` (how high it arches: under 1 for heavy lids), `iris` (its radius) and `gaze` (how far it is off centre), `mouth` (from her right to her left), `under` and `frown` (0 for none; Berit has no `frown`, since at these sizes it read as a mole), `tache`. Anything left out comes from `FACE`.
- `fringe`: `[height on the brow in the middle, how much higher towards her left, the height below which an ear shows, how much higher the hair stops in front of the ear than behind it]`. The guide paints hair or skin by these, so the fringe is a change of colour on the skull and not a shape of its own. `temple` says how far round the side of the head the bare brow goes: at 1 there is hair from the corner of the eye to the ear, and seen from the side that hides the whole face.
- White hair gets no ink line where it meets the skin inside the head (it read as a headband); dark hair does. With white hair the moustache and the strokes of the beard are a shade of the hair too.
- `tunic`: `[how deep the neck is, where the hem lies]`, for a top with a colour of its own (`shirt` in `CAST`) that has no collar and is worn outside the trousers. Positive depth is a V-neck; negative depth is a rounded scoop or crew neckline (`SH.guide` `uDress.w < 0`), which also shows subtle collarbones in `features()`. The hem is measured along the thigh, so it stays put when sitting. `open`: `[half the width, the depth]` of the coat's opening at the throat, where the tunic and the skin show.
- `sweep`, `flat`, `carriage`, `lines`: added for Casimir (and `flat` reused for male porters). `sweep` sculpts a lower front-to-back elongated skull, lean angular jaw, straighter nose, tapered nape, and swept-back hair volume fullest over the forehead and falling away behind, with pixel-masked dark-grey roots/sides, bright silver wave crests, and directional strand strokes (`SWEEP`) on hair pixels plus orbital socket, cheekbone highlight/hollow, nose-plane, lip, and under-jaw shading on skin pixels scaled in head metres; `flat` removes the female chest shapes, narrows the pelvis/seat, straightens the waist, and squares the upper shoulders; `carriage` lifts chest, shoulders and chin slightly and straightens bent standing knees in `render()` when upright; `lines` adds nasolabial folds and close-range forehead/cheek/crow's-feet lines and holds the narrow mouth line solid.

`design/faces/` has the pictures from before and after, and what was judged from them.

### The wash

On in the game since 29 December: the developer chose it from pictures (`design/faces/wash/`), and `Drawn.ground()` in `play/src/drawn.js` asks for it, so Berit, Ambrose, the child and Pell have it whenever they are in one tone. `setStage({ wash: true })` turns it on, or `wash: [shade, uneven, floor, edge]` with four strengths of your own; without it the walked figure's tone is flat as before, and drawn for drawn the same. The dance page does not ask for it.

With it the walked figure's one tone is laid as a wash (`WASH` in `figure.js`):

- a little darker on the side turned from the light, with that person's own darker tone, and less on skin, on a face least of all, and on anything pale (white hair, the rehearsal clothes), which only cool slightly;
- uneven the way a broad wet brush leaves it: one or two slow changes down the length of a garment, which stay put on the figure, and a trace of the paper's grain. Less of it on the lit side.

Two more strengths exist and are at nothing: darker towards the floor (the guide keeps each point's height above the floor for it, in a channel that was spare) and pigment at the edge. A first, heavier wash had all four and small blotches; in the pictures it made cloth look like felt, faces bruised, bare feet muddy and white clothes dirty, so it was cut back to this.

Nothing in it changes from frame to frame except with the pose. The dancing paint is untouched. Played side by side with the flat tone in the game it costs no frames.

### The coat on a body that sits or walks

The coat is a tube of strands pinned from chest to hip and free below (`hang()`). How it falls:

- **Upright on her legs, it goes round both of them at once.** At each height it is kept outside the shape of one leg, the other, and the straight band from one to the other, and each strand is pushed out the way it faces (the back backwards, the front forwards), never by the nearest way. Before, the back of the coat could sag in front of the leg behind her, and that thigh came through the cloth at every stride. A leg that slants is longer along the slant, cut level, than it is thick; the shape allows for that, or the knee and shin behind her come through.
- **It goes along a thigh only as far as that thigh is raised.** At a walk it hangs from the hips and a thigh pushes it out. Before, the front went along each thigh at any angle, so the hem split between her legs like a divided skirt.
- **It does not tuck in under itself.** Below its widest place it hangs straight down. Before, the hem closed in under her knees like a pod when she stopped.
- **Its hem is level.** A strand that lies out over a thigh ends higher than one that hangs straight, and she leans back a little as she walks, which tips the hip ring. So each ring of the cloth is put at the height it would have hanging straight from the middle of her hips, and only then kept outside her legs at that height. The back of the coat then lies on the calf behind her and the front hangs from the knee in front. **Not where a heel is kicked up behind her**, as it is at every stride on the steps and the quay: level, the cloth had to go out round that foot and trailed behind her like a board. `KICK` is how level a shin has to be before the hem is let ride up as it did, with the foot coming out under it; at a walk on the flat no shin gets that far, and the same frames come out pixel for pixel. Before, the hem had a notch at the back with the knee behind her in it, and curled under at the front; from in front it was tipped up and showed the inside of the back.
- **A hand hanging at her side is outside it.** The cloth gives way to the hand as far as her legs let it. Before, a hand by her hip was half swallowed.
- **Seated (both thighs level), what she sits on holds it up**: a level just under the thighs, as far forward as the knees. The sides hang down the outside of the thigh and are not lifted on to the lap, and the front falls at the knee. Before, the coat lay along the top of her thighs like a board, went on past the knee, and its back hung down through the seat. A hand that rests on her lap has to be put on the coat, about 15 mm above the thigh, or its fingers are inside the cloth and only their pen lines show.

The first five are for a body upright on its legs, and fade out as a thigh comes up level; the apron has none of them. Seated, and with the coat carried, nothing in a drawing changes with the level hem (the same poses come out pixel for pixel); standing still the hem moves by a few millimetres.

### Arms on a thick body

The skeleton's shoulders are no wider for a thick person (`girth[0]` over 1.06), so the upper arm used to lie inside the chest, and a hand on the lap came out of the stomach. The shoulder is now set outwards with the girth, and an elbow that would be inside the body is put at its side. Berit and the dancers are not thick, and are drawn as before.

### Hands

A hand is a palm, four fingers of three joints and a thumb, closed by `pose.fingers`. Two more shapes fill what would otherwise be holes to look through: the hollow inside folded fingers, and the gap between the thumb and the first finger when they meet. Both are next to nothing in an open hand. The pen goes round each finger and its tip. Of fingers folded right in, only the outer two get a line (the first and the little finger, which are the outline of the fist), and a lighter one; before, all the folded fingers of a half-closed hand were gone round, and came out as nested hooks.

## Added in this round

`rehearsal` is for dark boards: long sleeves and long trousers, nearly white (`CAST.berit.rehearsal`). As an object, `{ dress: 'rehearsal' }`. In `dances.js` a dance or its partner may carry `outfit`. The folds in the coat are places on the cloth (`coatFolds`), so they go with the stride and the turn. When the legs pass each other the figure is redrawn sooner than the beat, at most every 30 ms.

All earlier names work as before. New: `CAST`, `OUTFITS`, the `outfit` field, `pairs` in `setStage` (`[{ x, z, turn }]`, pattens standing with nobody in them), and in `dances.js` `pairs` and `partner` (`{ person, apart, late }`: a second body half a turn round, `late` seconds behind). `PEOPLE` entries may carry `shirt`, `over`, `shoe`, `beard`, `hem`; one without them is drawn as before.

## How much of the machine to use

`createRenderer(canvas, { quality })` and `R.setQuality(q)` take a level from `QUALITY`, by number or name. A renderer starts at `ultra`. `standard` is the picture everything here was first tuned on (the body seen at 440 rows before it is drawn, on a canvas of at most 2560 by 1440), and a renderer with no graphics card behind it (SwiftShader, llvmpipe: a headless browser taking stills) starts there instead. `R.card` is the name of the card.

| level | canvas up to | body seen at | |
|---|---|---|---|
| `low` | 1920 x 1080 | 440 rows | the same drawing on fewer pixels |
| `standard` | 2560 x 1440 | 440 rows | what a software renderer gets |
| `high` | 3840 x 2160 | 587 rows | |
| `ultra` | 4096 x 2400 | 880 rows | the default: fingers, toes and the profile of the face are followed more closely |

A level is a ceiling. The body is never seen at more rows than the canvas has, so a small canvas (one figure laid into a scene) gets a guide to match: 440, 587 or 733 rows on the way to 880. `R.guideRows` says what is in use. A level that is not one (a misspelt name) changes nothing.

`R.best(cssWidth, cssHeight)` gives the canvas size the current level wants; pass it to `R.resize`. Changing level throws the drawing away and makes it again, so do it between passages, not during one. Lengths that were counted in guide pixels scale with the level, so the marks keep their number and length; given the same pose, `standard` draws exactly what it drew before levels existed.

Only the rectangle the figure stands in is read back from the graphics card and searched for contours, so a redraw costs about a millisecond of script on a laptop. Pass `{ now: () => performance.now() }` to get `stats.ms` (`sit`, `read`, `trace`, `put`) for the last `render`.

Nothing is measured and nothing steps down by itself: the level changes only when a host asks (`quality` in the query, the key `q`, or the message below).

## Inside a frame

The page tells its parent `{marking:'ready'}`, `{marking:'failed', reason}` and `{marking:'done', token}`. It listens for:

- `{marking:'play', token, id, memory, from, to, empty, look, place, at, paint, past, time}`. `place` and `at` are as above. `past` is how many earlier viewings show underneath; left out, the page counts them. With `time` present the page stops using its own clock.
- `{marking:'time', value}`: seconds since `from`.
- `{marking:'memory', value}` for everything, or with `part` for one part.
- `{marking:'paint', value}`, `{marking:'stop'}`.
- `{marking:'quality', value}`: a level, by name or number.

## Several figures

One painted figure costs about 9 draw calls at each renewal and 3 on other frames. A line figure costs about 2 at a renewal and 1 otherwise. Line figures take turns, so eight people are not all renewed in the same frame. Paint one or two and keep the others in line. `red` is the lightest painted look and `oil` the heaviest.

## Keys on the standalone page

`l` look, `q` quality, `c` cadence (60, 25, 12.5, 8), `s` stepped, `n` next dance id, `d` figures, space. Query: `quality` (a level), `look`, `cadence`, `stepped=1`, `dance`, `memory`, `person`, `ground`, `group`, `t`, `paused=1`, `zoom`, `target` (a joint name), `debug=1`, `hide=1` (smear where tracking was poor; off otherwise).
