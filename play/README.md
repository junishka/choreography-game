# Marking, chapter one

A hospital training room, a tram, Patten Row, Ambrose's shop, the tide steps, the Weighhouse. She walks, handles things, and learns Laying Out from its first bow to the sitting down, frames 161 to 980 in order, in three rounds (a five; a five, a four and a five; a five and a four) by holding and letting go.

    npm install        # once, for esbuild
    node build.mjs     # reads ../story, ../motion, ../score, ../src/figure.js
    open dist/index.html

No server is needed, and nothing is fetched at run time.

| Address | What it is |
|---|---|
| `dist/index.html` | chapter one, from the training room to the stage; saves as it goes |
| `?test=count` | one key, one cue, one figure. No story, no set (risk test 1) |
| `?test=shop` | from the street on, always from there, never saved. Esc shows what the player did unasked |
| `?from=name` | starts at one place, with what the player would have by then, and saves from there on, over any save that was there (the reload tests in `check/walk-test.mjs` rely on it): `training`, `tram`, `street`, `patten`, `shop`, `steps`, `decision`, `weighhouse`, `stage`. For the last two add `&as=restore`, `leave` or `remake` |
| `?chapter=4` | chapter four by itself, from the street outside the school. Its `&from=` names are: `school-street`, `classroom`, `wait`, `things`, `school-hall`, `leap`, `back`, `all`, `piet-asks`, `piet-decision`, `report` |
| `?chapter=2`, `?chapter=3` | that chapter by itself. Its `&from=` names are: two: `vold-street`, `studio`, `store`, `square`, `bench`, `lobby`, `porters`, `pell-asks`, `herring-decision`; three: `dock-road`, `long-quay`, `quay`, `cab`, `floor`, `noor-asks`, `mooring-decision`, `quay-home` |
| `?test=list` | the same text as a list of choices, nothing to walk (risk test 2) |
| `&figure=plain` | the flat stand-in figure, for quick tests. A machine that cannot draw the figure (no WebGL2, or the renderer fails) gets it too. The game does not watch its own speed: slow frames never make the drawn figure coarser or flat |

## Hands

Arrows or A and D go, and Shift runs. She goes only while a direction is held: nothing walks her anywhere, not a click, a number key, Tab, or the start of a dance. The exceptions are the last half step that stands her squarely at a thing she has just been told to touch, at the tape of a count or beside Ambrose for the lean, and what is watched and not played: the steps inside a dance, and a passage from one place to the next, where the picture holds and she is there. A held picture may also hide an action, and then she is where that action leaves her: beside the thing she lay down by, on her feet by her seat on the tram, and on the steps beside Ambrose once his coat, or the pad, is down, when his pair is set, when they sit, and wrist to wrist. Space touches; keeping it turns a thing over, or does what has to be held. In a dance, hold and let go. Down kept for half a second kneels, longer sits; tapped, Up and Down change depth. A click goes on with the text, and presses the thing she is standing at. M marks it, C is Pell's card, N hides or shows the count, L looks at something optional nearby, a number key takes an answer that has no place in the room, Esc stops.

## Saving

At every line, twice a second, and as the page goes. A save is the story as it was before the line on the page, and the place as it is now (`save()` in `src/main.js`, `src/saved.js`); opening it says that line again. So what a line does (`show()` in `main.js`) must come out the same done twice, and anything new that lasts belongs in `pack()` and `unpack()`. A count, the tram's fingers and the placing on the stage keep the rounds done (`kept()` and `take()` on each). The end is saved too, and opens on the closing card until she begins again. A save made with another version of the story is dropped, and the chapter begins.

## The counting rule

- The music goes round in eleven. In all three of Ambrose's counts the first two of it are **two for nothing**: nobody presses anything. Then come **five**, and on the steps **four**. A count is 0.8 s. On the slip the two are dots, and only the five and the four have numbers. The middle round goes round twice: two, five, four, and then two, five.
- What is danced is the tracked dance (`OPENING`, `MIDDLE` and `PASSAGE` in `bout.js`, `passage.js`), 24 frames to a count. In the shop (`laying-out-tape`), she stands still in frame 160 for the two counts before it and dances **161 to 280** for the five: sliding a foot through, bowing low over a bending knee with the left hand reaching to set the pair down (around frame 235), and rising empty-handed with that arm straight up. On the steps there are two rounds. The first (`laying-out-arms`) begins where the shop's arm ended, in frame 396, held still for the two; **397 to 516** for the five (arms across, to the side and round the head, then they drop and she swings round and rounds over with her hands at her ribs), **517 to 612** for the four (the hands come slowly down), two more for nothing in which she stays as she is, and **613 to 732** for the last five (the leg goes out behind and she is on one leg). In the second (`laying-out`), she holds the balance for the two (717 to 764), dances the second five with the turn (765 to 884), and goes down for the four (885 to 980). She moves through it only while space is held, stops where she is when it is let go, and goes on from there in the next hold.
- Hold: her five begins on the next third count of the eleven (a press up to half a count late still catches the one just gone). A press before that, or a tap, stands her ready in the two counts, and letting go before the five begins costs nothing. The first press on the steps starts the music.
- Let go: the phrase was as long as the nearest whole count, so there is half a count either side. The same window as `score.measure`. We work it out in `sound.js`/`bout.js` because `measure` always waits for the next count, and the second hold has to run straight on from the first.
- 5 then 4 is a round that counts, and 5, 4 and 5 in the middle round (`layers`; as many holds as it has numbers). The third hold begins on the music's third count, as the first does (`third` in `bout.js`). Anything else adds nothing, or 0.04 once if it is done twice alike. Under 2.5 counts is a stumble and is not judged. The music's own grouping, five and then six, is not taken for a round any more: the asked five begins on the music's third count, so a five and a six from there would run into the next eleven.
- In the shop one true five ends it; her pair goes down at the lowest point of the bow (around frame 235) and she rises with an empty hand, while Ambrose marks it beside her and puts his pair on the bench. On the tide steps one true round of each does (`rounds` in `bout.js`), both with Ambrose; the second writes 0.8. In `laying-out` the pair is set down in the second count of the four, when her hands reach her feet. After the last true round something is watched, with nothing to press, for as many counts as `last` says: in the shop he stops at the bench while the four counts run on (stillness in the dance, 283 to 396), on the steps Hedda dances it all behind her. M skips it. After five rounds that were nobody's (four in the middle round), the scene goes on with the figure as uncertain as she left it.
- Ambrose dances the same frames beside her, smaller (`small` in `passage.js`): in the shop he marks the bow to bench height and stops at the bench; on the steps the lifted leg barely leaves the ground in the balance (`leg` in the passage) and the arms go to the shoulder, while the feet, the turn and the sitting down are the same. While she isn't dancing he shows her the five with the music.

**No two rounds are alike.** What changes is a list in `src/bout.js`, one entry a round; `World.change()` carries each out. Keep it that way: add a round by adding a change (and one to `rounds`, and `good` in `how.js`). Each of the rounds asked today is danced once, because each hold brings a new move.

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

In chapter three the binoculars in the crane cab are taken off their hook, raised, lowered and hung up again with the same `lift`, `drop` and `Body.do()` (`src/chapter3-binoculars.js`). They are `carry` while she has them. In the developer's picture they are twice too large, so that place is always covered, by the same pair at its true size or, while she has it, by the bare wall (`cab-binoculars-hung`, `cab-binoculars-wall`, made by `tools/pictures3.py`). The line with `# object: binoculars`, and its card, wait until they are at her eyes, whatever is pressed; what is said after it, she says with them lowered; then she hangs them up. An arrow held while she has them makes her hang them up first, and then she goes.

They come back late in the chapter, under the crane (`src/chapter3-farbank.js`): Noor hands them over (`# act: glasses-out`, `glasses-take`), the round `far-bank` (`kind=far`) is the look, and `glasses-back` gives them back. Where each thing is in the picture is the table `THINGS` at the top of that file, and its line is `bark_crane_quay("far-...", "look")` in the ink. `w.shown.far` says who has them, `w.far3` is what is not saved. `?chapter=3&from=far-bank` opens there.

| Name | Replaces |
|---|---|
| `berit-take-waist`, `berit-take-high`, `berit-take-floor` | `lift()`, by how high the thing is |
| `berit-set-waist`, `berit-set-floor` | `drop()` |
| `berit-turn-over` | `turnOver()`, for a pair |

These six are a matter of a name. The other handling takes in `../story/dance-list.md` need a few lines each: call `this.take_('berit-boots')` where the action is built, and hand its `clip` and `len` to `b.do()`, as `lift()` does. The coat also needs the figure to be able to draw it half off.

## What tells the player what to do

- **The aim**, at the top of the book, always. `# aim: text` on a line sets it, `# aim: none` clears it. `# until: text` is the aim while a line waits for her to walk somewhere. Where the player is free to choose, the ink function `aim_now()` may say it from the state ("Look at two more things in the shop."). Where one thing alone is on offer and the aim is from before the last choice or round, the offer's own words become the aim (`spent` in `main.js`), so that the page never says something she has done already.
- **The slip**, at the top of the picture (beside her while a round is danced, see "The strip beside the dancer"): one sentence for each kind of thing done with the hands, the first time only. The words are in `src/how.js`, and `howTo()` in `main.js` says when.
- **The numbers**, on the same slip during a count. A number is lit for exactly as long as letting go would be judged as that number. Under them is how the last round went. N hides them.
- **Everything that can be chosen now** is at the foot of the page, near or far. A far one is dimmer and shows the one arrow that leads to it: it is taken with space once she has walked there. An answer with no place in the room has a number key.
- **A decision** is held for 1.8 s and fills its line as it goes. Letting go early only tries it. It can be held only where she is standing: nothing walks her to it.
- **Too early**: the shop door, or a thing touched while Ambrose is waiting, makes him say what is still to do. That is `bark_tull_shop("shop-door" or "thing", "early")`, by `c01_stage`.

- **Which way to go** (`src/whereto.js`, in every chapter). `places()` in `main.js` says where she may walk to now: the choices with `# at:`, a gate, or the cross, tape or number a round waits at. From that come three things, and a new place needs nothing of its own but a name. The slip says the way ("Hold → to walk to the bench."; the names are `PLACES` in `how.js`, and one that isn't listed is "there"), and any sentence in `how.js` or on a round's strip that begins with "Walk" is told with its arrow. A ring is drawn on the floor at the place (not where a cross or a number is drawn already). While the place is out of the picture a slip of paper with an arrow stands at that edge instead. The ring and the paper are help and not a lead: they come only after four seconds of standing still, or a second and a half of walking where there is nothing, and go when she is there. With places both ways both are marked; with more than three, only the nearest on each side, except at a decision. While a line, a dance or a showing is on there is none of it. Nothing is saved and nothing moves the picture.

- **Speech** is lettered beside whoever says it, and the page keeps the record (`letter()` and `placeStrip()` in `main.js`). Narration stays on the page.
- **Lines that arrive by themselves**: any line with `# auto`, and the last line before a choice. Space still hurries them.
- **Optional looks**: a spot with no choice on it is offered with the L key when she is near, if its bark has a `name` (what the page offers) and a `look` (what is said). Once each, unless the spot has `again`. Nothing depends on them. One of them opens a picture of its own: out of the window in Piet's classroom (`src/chapter4-window.js`), a view that is moved with the arrows and left with space. Where each thing is in that picture is the table at the top of the file; what is said of it is under `window-` in `bark_piet_classroom`.

The chapter starts where the ink does, at `training_room`. `?test=shop` and `?from=street` start at the knot `slice_opening`, which says in short what the first two scenes play out.

## The rest of chapter one

`src/company.js` holds everybody who isn't Berit or Ambrose, the seated tram, and the two interactions below. `src/rooms.js` is the four rooms.

**From place to place.** A line with a new `# scene:` holds the picture for two seconds with one clause of travel on a strip of paper, and then she is there. The clauses are `WAYS` in `company.js`; `# way: text` on the line itself comes first.

**`tram-hands` (`kind=count`): what it asks.** She is seated and can't walk. Press and hold space: two fingers of her near hand walk along her own thigh, one step to a count, and the numbers light up. Let go on the last number and the hand goes back to the start. Then the child does the same number of steps on her own knee, and nothing need be pressed. It wants a five and then a six (a six first is taken too, and then it asks for the five). Any other length counts for nothing, the child copies it all the same, and seven phrases end it whatever they were. After both, the child pats the place. A press while the child is still going is kept, and starts when she has finished. M does it once and goes on. About 25 seconds.

**`laying-out-places` (`kind=place`): what it asks.** The arrows walk her about the stage with a pair of pattens in her hands. There are tape crosses for all seven. Walk to the one where a dancer stood, then **hold** space for about three seconds: she goes down as that dancer did and sets the pair, and they stay there, in chalk line. Letting go early stands her up again and loses nothing. The next pair is in her hands a moment later. Four holds, always in this order, and each needs a sentence saying where that person stood, because that is what the player looks for:

| line in `how.js` | who | where |
|---|---|---|
| `place-hedda` | Hedda | the cross next to Ambrose on the right, so that she has her back to him. The cross on his left is the wrong one |
| `place-casimir` | Casimir | the far right, the longest way to come |
| `place-noor` | Noor and Piet | two crosses close together, right of the middle. One hold does both |
| `place-emeric` | Emeric | the far left, the only one still empty: while she looks for it Sunniva turns up by herself, with the `help` bark |

A wrong cross lets her halfway down and no further. Whoever it is shows faintly in the right place for a moment, and the first time for each person there is a bark: `off1` for Hedda, `off2` for Casimir, `off3` for Noor and Piet. Coming near the right cross makes them flicker before anything is pressed. Nothing can be failed. M fills all six. It writes `sure_laying_out`, 0.9 at most.

**Asking a part of herself, on the tram.** Left and right move her attention from knee to back to chest to hands, and her own hand goes there; hold space asks. The line for it is `part` in `how.js`.

**The eighth pair.** `# hold: eighth-pair` puts it in her hands (not shown). A choice at `tape-cross-home` or `tape-cross-wing` with `# do: carry` is made by walking to that side of the cross: she sets it down there, toes that way. Until then it can't be put down anywhere else. At `ambrose` the picture holds and it is done; it is drawn end on, so that nobody can tell.

**The dance on the stage.** `# dance: laying-out-restored`, `-left` or `-remade`, in the scene `weighhouse-stage`, plays `startFinale()`: 22, 17 and 16 seconds. The page waits for it; M ends it. `# dance: inward-marked` starts her hands and nothing else.

**What isn't shown:** lying down and getting up (`# do: lie`), Pell in the hoist, sitting down and standing up on the tram, a pair coming out of the bag, or changing hands before the last choice.

**Pell, the child, and the six who aren't here** are `OTHERS`, `COMPANY` (where each stands, how big) and `REMEMBERED` (clothes, hair, skin, build) at the top of `company.js`. What they look like isn't in the story, so it is a choice made there. The six are solid people in dry pastel (`Pastel` in `figure.js`), never see-through: they are drawn up from the floor and rubbed out the same way. The chalk line (`Chalk`) is kept for one thing, the flicker at a tape cross while she is still looking for where somebody stood.

**The shop round, after the five.** `OPENING.after` (frames 281 to 396) is what the dance does in the four counts after the shop's five: the raised arm folds down over her head. It plays by the music once her five is right, with nothing pressed, in the five counts the round already waits. It is the one place a passage moves her with no key held; she does not leave her spot. Ambrose does the whole five beside her each time the music comes round, out on the open floor, and his pair stays on the bench once it is down.

**The one leg, between the two rounds on the steps.** When `laying-out-arms` is over she and Ambrose are still on one leg (`stay` in `bout.js`, `stays` and `comeDown()` in `world.js`), and `laying-out` begins from there: "Stay up there." Nothing moves, so it is a stillness and not a new exception. An arrow key puts both feet down, and so does a saved game taken up there; then the round begins from the tape as it always did. Each of them carries a pair through both rounds, one patten in each hand, and it goes down only in the last four. Both rounds are measured from the same piece of floor (`at`) and turned the same way (`turn: 160` in the set), so the two are one dance; it also means that the arms are seen from behind.

**The first and last pages.** `src/front.js` and `src/front.css` make the title page (the title, an optional dedication `OPEN.forWhom` in `how.js`, Berit's portrait, eight pairs on a rail) and the line and the eight pairs on the closing card. `src/index.html` carries the paper, the title and a loading line in the page itself, so something is seen before the two scripts have come. Sound: V, or a click on "sound on", turns it off and on anywhere, and it is remembered; every round can be played silent from the lit numbers. With another tab in front the game stops as with Esc, and a round that was being held is dropped. The page asks search engines not to list it.

**The remembered dance (a trial).** On the stage, when `# dance: inward-marked` starts her hands in the wing, the six remembered dancers dance the whole opening tracked passage full size in front of her: frames 0 to 980 of `motion/motion.json`, 32.7 seconds, turned -60 degrees on the floor, three beginning and three following 1.6 s later, 36.3 s with arriving, plus 2 s to go over. Inward is the tracked dance in its own order, and Laying Out is its frames 0 to 980 (`design/dance-score/mapping.md`). Nothing is skipped: standing still, the walk on, the quiet bow and arm fold, the arm gestures, the balance on one leg, the step and turn, and sitting down cross-legged with hands at the feet. It ends with all six sitting, arms open; getting up begins chapter two. While they sit (908 to 980) the tracking is poor, so those shapes are partly guessed. Stills are in `design/dance-score/trial-1.jpg` to `trial-6.jpg`. All of it is in `src/remembered.js`; the seven places where it is called from `world.js` and `company.js` are listed in `design/presence/dance-trial-hooks.md`. After the last line the closing card waits for it, the slip says there is nothing to press, and M ends it. On the tram the same tag does only what it did. The tracked passage is a stand-in from broadcast footage and must be replaced by the developer's own dancing before anything is public.

**Getting up (`kind=rise`, chapter two).** `src/rise.js`, the round `herring-rise`: frames 981 to 1164, five counts of 1.2 s, in Casimir's studio before he shows Herring. Hold down for two, up, down, up; one of the two is always held, and she is still when neither is. A key may change up to 0.4 of a count either side of its number. Late, or let go of, and she hangs in the shape she is in until the right key is down. They sit down for it in sight, on frames 885 to 980: `# act: to-floor` sends Casimir to the middle of the floor as soon as she is out of his way, and she sits down where the choice with `# at: floor` is, walked there by the player. The round begins when both are down. Casimir is a quarter of a count ahead, with his face always to the glass (`glance()`). Both stay in the lunge at the end, and he begins `herring-warped` out of it with no cut (`w.risen` in `watched.js`).

**The bench (chapter two).** `src/chapter2-bench.js`. After Herring nothing is cut: `# act: to-bench` sends Casimir across the square to sit down, and the choice with `# at: bench` is taken by walking there. While it is on offer, an arrow held towards the bench takes her to it across the depth of the square as well as along it, round in front of his feet; let go, she stops. She turns, and sits down where she stands. An arrow gets her up again, and goes on being held. On the bench, a thing within reach is taken sitting down.

**Nobody vanishes (chapter two).** `src/chapter2-walk.js`. Inside one place people walk to where they are needed, in sight. `w.goes(name, { x, z, face, v, free: 1 })` takes somebody straight there across the depth of the floor and round whoever is in the way. A showing in `watched.js` with `walk` sends its people to where they begin and starts when they are there; `# act: places` in the story sends them earlier, while Berit is walked to the side by the player. Skipped with M, a showing ends where the dance would have ended because everybody walks there (`toEnd()`). On the square, if the crowd gets across without her, they wait and the round goes on until the player has brought her over (`late` in `flock.js`).

**From one movement into another (chapter two).** `wearClip()` in `clip.js` takes half a second from any body to any frame of the dance, with `into_()` in `passage.js`: the difference between the two is measured once, at the start, and let go of evenly on top of whatever the dance is doing. Chapter one's `mix()` draws each bone straight across instead, and an arm that has to go half round is then on its other side in one frame. `handOver()` does the same, in a quarter of a second, where somebody goes over from their own steps to `stride()` and back.

**The near view.** At a dance and at a decision the picture moves in until the people are about half its height, or as near as keeps everybody in. `near()` in `world.js` says who is in it (`nearFinale()` in `company.js` for the last dance); size and middle are worked out from that at every frame and nothing is saved, so a resized window or a reopened game has the same view. The same moments turn `solid` up, and then Berit and Ambrose are painted all over.

**Portraits on the page.** Put a picture in `play/art/portraits/`, named after the speaker as the ink writes it, in small letters: `berit.webp`, `pell.webp`, `ambrose.webp`, `casimir.webp`, later `noor.webp` and so on (`.png`, `.jpg` also work; a space in a name becomes `-`). Then `node build.mjs`. Nothing else: a speaker without a picture has only the name, as before.
- Size: square, 800 by 800 pixels, about 100 KB. Keep the large originals in `design/portraits/`.
- Head and shoulders looking to the left, on pale parchment, with the painting ending 8% in from the left, 5% from the right and 4% from the top (`PART` in `book.js`). `portrait()` measures the parchment along the top edge and turns it into the page's own paper, so its exact shade doesn't matter, but the top edge must be bare.
- It is shown (how wide: `face()` in `book.js` and `.face` in `style.css`) where somebody begins to speak, and not again while they go on. Berit's also stands by what the player chooses for her, and larger over the choices at the decision about the dance.

**The beginning.** A new game at the plain address opens on a card, and nothing starts until Begin, space or Enter: words in `OPEN` in `how.js`. A save that is taken up, `?from=` and `?test=` never show it. "Begin again" on the closing card goes back to it, also from a game started with `?from=`.

**The end.** When the ink runs out, the closing card: words in `CLOSE` in `how.js`. All three chapters' cards also have "Watch the dance again".

**The strip beside the dancer** (`src/beside.js`, all three chapters). While a round is danced its counts and keys are on the floor just under her feet, so that the dance and the numbers are seen together. The strip goes sideways with her, slowly, and the picture is held a little higher where the slip needs the room. `beside(B)` every frame that a round has a strip, `unbeside()` when it has none, `joinBeside(World.prototype)` once. A round with `tall()` has it over her head instead (the two in Casimir's studio, and `laying-out-tape` in the shop), because they are danced on the front edge of the picture. In chapter one it is there for the three counts she dances, `laying-out-tape`, `laying-out-arms` and `laying-out` (`numbers` in `main.js`); the fingers on the tram keep theirs at the top, because she is sitting and nothing is danced with the feet.

**By heart** (`src/heart.js`, chapters two and three). What has been danced with its keys, once more with one key held (space) and nothing to read but the counts, seen from near. Let go of, she stands in the shape she is in and the music waits at the end of its count. The rounds are `herring-heart` and `top-heart` in chapter two, `mooring-noor-heart` and `mooring-top-heart` in chapter three; they are answers to Pell's question and to Noor's, and all of it by heart is only offered once all of it has been danced with its keys. Chapter one has none.

**Noor's hat** (`src/chapter3-hat.js`). `# act: helmet-off` takes it off her head, down to her side and to the crate or the bollard; the act `ship-horn` puts it on again. A line with `# learn:` or `# dance:` that comes meanwhile is held back until the hat is down (`hatWait()`, a gate with `quiet`: nothing on the slip, nothing at the foot of the page, and Berit may be walked about), so no slip, cross or dance ever begins with the hat in her hand. A walk begun with `must` is finished: `goes3()` turns down any other for the same person until then. A game saved meanwhile has the hat where it was going. `tools/drive3.cjs` ends with `HAT FAULT` if any of this breaks; `HURRY=1` goes on with every line at once.

**All of it from the top** (`src/top.js`, `src/chapter3-top.js`). `from-the-top` is frames 161 to 1589 in one run, `mooring-top` 161 to 2182, each part with the keys it was learned with. Pell asks for the first after the porters' practice (`pell_asks`), Noor for the second after her half is danced whole (`noor_asks`), and each asks again after every run until she says that will do.

**The dance watched again** (`src/again.js`). `offerAgain(w, card, before, A)` puts the button on a closing card. It is the showing itself, behind a held picture at both ends, and everybody is back afterwards where the chapter left them. Nothing of it is saved and the story hears nothing; M or Esc ends it. In chapters two and three it is the form that was decided on. In chapter one it is what the card comes after, the six remembered dancers seen from the wing (`AGAIN` in `remembered.js`).

**Out of doors, between the rooms** (`src/walks.js` has what they share).

| Scene | Where it is met | Which way she walks | File |
|---|---|---|---|
| `vold-street` | chapter two's first: the street outside Casimir's, from the tram to his door | to the left | `chapter2-street.js` |
| `weighhouse-lobby` | chapter two, Sunday: chapter one's lobby with the porters' eight pairs of clogs in it, before the stage | to the stage door | `chapter2-street.js` |
| `dock-road` | chapter three's first: past the gate hut and along the stacks | to the right | `chapter3-walks.js` |
| `long-quay` | chapter three: past the ship at the next berth to the red crane | to the right | `chapter3-walks.js` |
| `long-quay` again | chapter three's last, at eleven, with the crane's lamp out: the way home | to the left | `chapter3-walks.js` |
| `school-street` | chapter four's first: past the school's railings to the open gate, and in at it while ↑ is held | to the right | `chapter4-walk.js` |
| `hospital-street` | chapter five's first: along the hospital at night to the night entrance, and in at it while ↑ is held | to the right | `chapter5-walk.js` |

A line with `# by: <spot>` waits until she has walked as far as that and then says itself; the humming on the way home is one. Things on the way are looked at with L. A spot with `up` is gone in at with ↑ held (space held, or the mouse on its line, does the same), and let go she stops.

**Names on the voices' slips.** A passing remark by one of the five voices, or by Ambrose, has the name as a small label over the words, in the page's typewriter letters, and the words stay in the voice's own hand and ink (`this.said` in `world.js`).

## Putting real drawings in

Put PNGs in `play/art/` with an `art.json`, and build. Anything missing keeps its stand-in.

    { "tull-shop-line":   { "file": "shop-line.png" },
      "tull-shop-colour": { "file": "shop-colour.png" },
      "berit-walk":       { "file": "berit-walk.png", "n": 12, "rows": 2, "height": 1.9, "foot": 0.96 } }

**The illustrated places** are the default. `python3 -I ../tools/sets/gen.py` cuts them from `../art-sources/generated/full/`, then `python3 -I ../tools/sets/cut.py`, then build. Staging (where she walks, what is where) is in `src/shop-gen.js`, in pixels of a picture 2000 wide. `tall` is metres of picture above and below the foot of the wall: it fills the frame top to bottom and the view follows her. A new picture under the same name replaces the old one; if things in it moved, move the numbers. `python3 -I ../tools/sets/lift.py full.jpg cleared.jpg outdir` cuts whatever the first picture has and the second has not.

**The training room, tram, lobby and stage** are in `src/rooms.js`, each read off its picture: `k` pixels to a metre, `f` the foot of the back wall, `see` the rows that fill the frame. `at` is where the other people are. `things` made with `over()` are cut from the picture and drawn only when somebody is behind them. They have no drawn version and are the same at every `?art=`.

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
