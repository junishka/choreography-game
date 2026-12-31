# Handoff

For whoever works on this while the cloud session is paused. Written 2026-12-29.

## What this is

Marking, a browser game made as a gift for one friend. The player is Berit Lome, 44, once a dancer, who rebuilds a dance called Inward that was cancelled on its opening night twenty years ago and now lives only in the seven people who danced it. She walks to each of them, learns their section by counting, and decides what to do with it. Chapter one is the only chapter written. The story is in `story/bible.md` and `story/chapter1.ink`.

The developer is a contemporary dancer. The friend likes contemporary art and dance, liked Disco Elysium, and is listening to a lot of minimal music. The developer wants it hand-made in feeling, playable and not only read, and never repetitive.

## Run and build

```bash
cd play
```

```bash
npm install
```

```bash
node build.mjs
```

```bash
open dist/index.html
```

On the developer's Mac `play/node_modules` was not installed and nothing was to be downloaded. There, copy `play src score story motion build.py` into a scratch folder (leave out `play/dist`); beside `play/build.mjs` in it, write a copy in which `from 'esbuild'` is replaced by the full path of an esbuild already on the machine (`/Users/jun/chesscrossing/node_modules/esbuild/lib/main.js`); run that copy with `node` from the scratch `play/`; copy the scratch `play/dist/` back over this one.

The other pages are built too: `python3 build.py motion/motion.json index.html`, the same with `cg.html --cg`, and `node build.mjs` in `shell/` for `shell/dist/dance.html`.

In the page, `window.MARKING` gives `world` (her body is `world.b`, Ambrose is `world.amb`, the running count is `world.bout`), `tale`, `line`, `choices` and `gate`.

The build replaces `play/dist` only if it succeeds. Useful addresses, all listed in `play/README.md`: `?from=training`, `tram`, `street`, `shop`, `steps`, `decision`, `weighhouse`, `stage` start at one place; `?test=shop` starts at the street and never saves; `?figure=plain` draws the flat figure; `?quality=` picks the figure's level in the dance page (`index.html`), not in the game.

Commit `d674546` is the last build of the shop slice alone. Main now holds the whole chapter; no person has played it yet.

## Rules that hold

- The branch `render/gpu-quality` is merged. Main holds everything, and work goes on there.
- Top quality only: no automatic quality choice by the game, no frame-rate watchdog, no fallback to a lower level. `?figure=plain` by address is for testing.
- Top quality is not photographic: **the hand must show** (the developer, 31 December: "imperfection as artistic hallmark"). A line that wobbles, a wash that misses its outline, two eyes that are not quite a pair are the look, not faults to mend. Who a person is comes from their portrait; how they are drawn comes from the game: a face is drawn with the same few lines and flat washes as a hand or a foot. Where a mend would make something more exact and less drawn, choose drawn. This does not loosen the body's rules: nothing through anything, feet on the floor, hands on what they hold.
- She moves only while the player holds a direction key. Nothing may walk her anywhere. The exceptions are in `play/README.md` under "Hands".
- Do not download footage, models or programs without asking the developer. The build's one dependency, esbuild, is the exception where npm works.
- `play/dist/`, `index.html`, `cg.html` and `shell/dist/dance.html` are built, never edited or merged by hand. Rebuild them after any change to `play/src/`, `src/`, `score/`, `story/` or `motion/`.
- The repository stays private. The dancing comes from broadcast footage and must be replaced by the developer's own filming before anything is public.
- No real artist, choreographer or composer is named in the game, in its text, pictures or sound, or in any request sent to a picture or music generator, and no particular work is imitated. The music must be original. `art-direction.md` is the one place that discusses the influences by name, as analysis of what to learn from them; it is not material for the game.
- Text follows the section "Plain telling" in `story/bible.md`. The player can always answer where am I, who is this, what am I trying to do. No line exists only to inform.
- The pictures in `art-sources/generated/full/` are fixed. The text bends to them. What each picture contains is in `design/chapter1-pictures.md`.
- `play/src/tuning.js` is not to be changed.
- The decision at the end of the shop is held, not clicked, and cannot be undone.
- Push to `main`, no pull requests. Pull before every push. Make small edits in shared files; do not rewrite a file somebody else is in.
- **The figures are moving to the modelled figure (decided by the developer, 31 December), so nothing more is spent on how the painted figure looks.** The modelled figure is driven by the same tracked joints. What carries over, and is still worth every care: the story and its words, the pictures and their fitting (floor lines, spots, cut-outs), the key play, timing and rehearsals, every pose and where hands and held things are, the checks. What will be remade, and gets no more polish: how people, faces, clothes, coats and held or worn things are drawn flat, and the flat light. On the painted figure, mend only what breaks play or reading on the pages people are playing now (chapters one and two); leave faults of look.

## Where each part stands

| Part | State | Notes |
|---|---|---|
| Rooms | Done | All eight places of chapter one, from the developer's pictures. `play/src/rooms.js`, `play/src/shop-gen.js`, `tools/sets/`. |
| Figure and motion | Done | Quality levels merged. Motion is the second tracking pass with `tools/motion/gemx/settle.py`. |
| Handling | Done | `play/src/handling.js`. Hard actions are hidden behind a held picture. |
| Flow of the whole chapter | Plays whole, not played by a person | Training room to a closing card with "Begin again". One scripted keyboard run on the restore ending took 16 minutes with no page errors, on foot, on the flat figure. Leave and remake ran clean from `?from=stage`. `play/HANDOFF.md` |
| Text | Done, unread by a person | All of chapter one is rewritten to the rules, about 2,500 words of story on a typical path. The ink compiles and 1,500 random walks reach the end. A transcript of one path is `story/check/transcript.txt`. `story/HANDOFF.md` |
| Music | In the game, unheard | See below and `score/HANDOFF.md` |

If one of those three notes is missing, the agent ran out of time before writing it. Read the folder's `README.md` and the last commits.

## The music decision

The developer listened and chose the outside musician's piece for Laying Out (`design/gemini-music/answer.md`, parts 2 and 3). They lean to the sound of its second sketch (`design/gemini-music/sketch/laying-out-sketch-v2.mp3`) over the same notes on piano (`score/preview/g-laying-out-piano.mp3`), with some doubt. Done so far: the sketch's own sound is the game's default (`'band'` on line 5 of `play/src/sound.js`; `'piano'` gives the same notes with the piano on the tune), and the old tape in the shop stays a piano. `play/dist` is built with it and replayed through the shop without page errors. Nobody has listened to it in the game. Previews as the game plays them are in `score/preview/`, ending in BAND or PIANO. Still to do: `score/README.md` and two sentences in `story/bible.md` describe the old chords; the six other sections are written but unbalanced and never rendered with the band. The count stays as it is: 150 pulses a minute, a count is 0.8 s, Laying Out is eleven counts.

Each of the other six sections has its own count (13, 12, 12, 9, a pulse with no count, 5) and the whole is 625 pulses. The outside answer writes all seven phrases in elevens, so they have to be refitted, not copied.

## The branch's two checks

Both were done on main with the merge, by script, on the flat figure.

- **A count waits at its tape.** In the shop and on the steps she stays where she is. Space away from the tape starts nothing. Walked to the tape and let go, she settles on it, and holding space begins the count.
- **The lean waits beside Ambrose.** Walked away from him, space and Down do nothing. Within about 70 cm of her place, `settle()` takes the last half step and turns her. In the story she is already beside him when it begins, because the held picture in which the coat goes down leaves her there.
- **The chapter on foot.** Every place was reached with the arrow keys. On the steps the lamp and Ambrose stood 9 cm apart, so one could hardly be chosen; `apart()` in `play/src/world.js` now picks them half a metre apart. Number keys, Tab and clicks move her nowhere.
- One exception to top quality is left in `src/figure.js` (`BASE`): a browser with no graphics chip behind it starts at `standard`. Both sides had it. A real graphics chip always gets the top level.

## Added on the Mac on 29 December

- **The room's light on a figure is put on by the graphics card** (`play/src/tint.js`, used by `among()` in `play/src/world.js`). The three 2D-canvas passes it replaces held a visible Chrome window to 4 frames a second in the shop on the developer's laptop; with it the shop stands at 116 and walks at 85. The old passes are kept in `among()` and run when `MARKING.world.byHand = true` or WebGL2 cannot be had: the same picture made the slow way, to compare, not a lower quality.
- **The band's room in the music** (`bandRoom()` in `score/score.js`) is resampled to the rate the machine plays at. The takes are decoded at 44100 Hz before there is an audio context, and a convolver refuses that buffer on a machine playing at 48000 Hz: every note of the band threw and did not sound.
- **`play/check/walk-test.mjs`** plays the game in headless Chrome on the Mac's graphics chip with real key presses, from the street (`?test=shop`) or from the training room (`?from=training`), and lists every time she moves with no direction held, the page's errors and the frame times by place. `SHOTS=1` keeps pictures, `TINT=1` compares the light done both ways, `AUDIO=1` records what the game plays. `WINDOW=1000x900` and `SCALE=2` set the page's size and its pixels to one; `RELOAD_AT=tram-door` closes and opens the page when a choice at that place is offered and sees whether she can go on; `COUNT_TAP=1` taps an arrow once a count has begun; `END_SPACE=1` taps space on the closing card. `PLAY_COUNT=1` plays both counts through, three rounds each, as somebody would who has understood them. `CONSOLE=1` counts what the browser itself writes to the console (the graphics card's warnings among them). `COUNT_ESC=before|between` (with `PLAY_COUNT=1`) pauses with Esc for four seconds before the first hold of a count or between its two holds, and keeps what the count read before and after and where in the music's eleven she then set off. `FEET=1` logs every sound the game asks for on a count, with how far ahead it was asked and how long the loudspeakers need, and every sound made during the watched dance with the dance's count. `FINALE=skip` presses M at the sixth count of the watched dance, `FINALE=pause` presses Esc there for three seconds, `FINALE=hide` puts another tab in front of the game there for five seconds, `FINALE=mute` stops the sound for three seconds while the picture goes on, `FINALE=reload` closes and opens the page there, presses nothing for four seconds (`RELOAD_QUIET` seconds) and then space (`FINALE_AT=-1.2` does any of these while they stand waiting for the music instead), `FINALE=watch` presses nothing and with `SHOTS=1` keeps a picture of the stage as the dance leaves it; `OVERLAP=1` presses space on the stage while she is still walking up to a cross; `BLUR=1` holds Down at a cross and takes the window's focus away. `&as=leave` or `&as=remake` on a `?from=stage` address plays those endings. Play every one of these before pushing a change to the final dance: it was once pushed after the restore ending alone had been played, and the leave ending, M and Esc were all broken.
- **The final dance is on its music's count** (`danceStage()` in `play/src/company.js`, `place()` in `play/src/sound.js`). It ran on its own clock, 0.63 to 1.23 of a count behind the music. Now it waits for its music's first note, begins with it, stays within 0.02 of a count of it and ends when the music's count does. It follows only the cue its own line asks for, by name (the leave ending has none, and the placing's music is still sounding under it), by the music's running count (which a pause does not begin again), never by a jump, and not at all once M has skipped it. Two things are left: after M the stage is wrong (`design/gemini-review/README.md`, last section, with pictures), and a cue that starts late makes the dance stand and wait for it.
- **A frame that throws no longer stops the game** (`frame()` in `play/src/main.js` asks for the next frame first). What showed the need: a room that is only a picture drawn before its picture was decoded, on taking up a save.
- **Gemini's reports** on the code, on a first reading of the chapter, and on the joins in the motion are in `design/gemini-review/`, with what was checked and what was done. Read `README.md` there first.
- **`src/figure.js`** follows outlines and hangs cloth in about half the time for the same drawing, and no longer starts a software renderer at a lower level.
- The notes of the Mac branch before the merge, with Antigravity's first findings, are in `HANDOFF-mac.md`.
- **A playtest of the whole chapter in a real Chrome window on the chip** is in `design/playtest-notes.md` (Gemini through the Antigravity command line, checked before it was pushed). With it came: a save that keeps the page's lines, the other people's poses and Ambrose having left the stage; the tape and the tram's pulse playing on until the story stops them; sound starting on a click; `drawLoose()` in place of a method that `Company` was hiding; the tram fingers, Pell lying from the first frame, and the hand at the curtain. In that window the merged build holds 8.3 ms a frame in every place.
- `play/tools/lib.cjs` takes `BROWSER_WS=ws://host:port/path` to drive a browser that is already running, such as a Chrome on the graphics chip started with Playwright's `launchServer`.
- **The index card is seen.** Pell holds it out at the card line (`# act: card-out`), Berit takes it and carries it to the door, with a thin ink edge so that it reads against the wall (`HOLD.card`, `HOLD.offer` and the card branch of `heldThing()` in `play/src/handling.js`; `drawPerson()` and `companyStep()` in `play/src/company.js`).
- **Reloads with the painted figure** were played on the chip in 33 places, by reload and by close-and-reopen, with the three decisions and with pause: `design/gemini-review/reloads/report.md`. Every place came back and nothing stuck. What it found and what was checked of it is at the top of that file.
- **The tram's close view is kept** when the window changes size and when a saved game is opened there (`size()` in `play/src/world.js`). **A remark about the open stage no longer shows behind the curtain** (`atWing()` in `company.js`, `zones()` in `world.js`). **The closing card has the page's own focus ring** (`play/src/style.css`).

### Where the to-do list stands, from the Mac chat that ran it through Antigravity (29 December)

Each task went to Gemini through the Antigravity command line, in a real Chrome on the Mac's chip, on a copy of main; each result was checked before it was pushed.

- **Done:** 1 (the playtest), 4 (the tune), and of 2 and 6: the tram hands, the hand at the curtain, both other endings to the closing card, the index card, reloads in every place.
- **Found by the reload run and mended by the cloud session** (`MAILBOX.md`, 29 December 06:55 UTC, and the answer of the same morning): a pause now stops the music's count and it goes on from there, and a hold cut by a pause is dropped without a verdict; an old picture card no longer comes back at the foot of the page; a reloaded closing card shows the painted pair; the part chosen on the tram is kept; the arrival line in Patten Row is said at once. Tested with the flat figure only. Still open from that run: the child's hands at the tram door, and the first frames after a reopening.
- **Open, in the pictures:** the chalk figures crowd in the restore ending (`design/playtest-notes.md`, fault 8: the cause is known, the first mend was refused because of the story); cloth and arm faults of the drawn figure (fault 7).
- **Done on 29 December, evening, the faces job the developer gave this chat ("Run it through Gemini"):** finer faces where the view moves in, in `src/figure.js` only. Berit has a mouth in a profile, a brow and an eye with a lid; Ambrose has lower brows and one mouth under the moustache; the fine marks fade in with the size of the head. Gemini's larger picture when the view moves in was not taken (it stuttered in every move in). Write-up, pictures and its two reports: `design/faces/README.md`, "Finer faces, by Gemini". **Left from it:** where a head turns fast towards us in the dance on the stage the face smears for a frame or two; main did it before this (`design/faces/turn-smear-main-and-finer.jpg`), and it is in the renderer, which the other Mac chat has.
- **Needs a person:** the sound by ear (nobody has listened in any of these runs; the browser was muted), the band's line-up against the family of one well-known ensemble work (`design/tune-check/README.md`), band or piano.
- **Not done:** Safari (it cannot be driven this way; the developer expects the player to use Chrome and dropped the Safari check on 29 December, so nobody is to run or wait for one), touch (left on purpose: the player has a keyboard), `?test=list` and `?test=count`.

## Added from the cloud on 29 December

- **Saving.** The game saves at every line and reopens where it was closed: the place, the poses, the last lines on the page, the rounds of a count already done, the pairs already set down, the decision once made (never offered again), and the closing card. How it works is in `play/README.md` under "Saving" (`play/src/saved.js`). Tested with the flat figure: 214 reloads, one at every line and offer, gave the same lines and choices as a run without reloads. Not yet run with the painted figure on a graphics chip.
- **The text after the outside cold reading** (`design/gemini-review/first-reading.md`). A chosen line is now printed on the page as Berit's or as an act; she is named before she speaks; the three jumps of place and time each have a carrying line; the calendar and the pairs on the stage agree with the rest. About 2,630 words on a typical path.
- **Music timing.** A footstep in a count is asked for from the scheduled count, so it is heard on the heard beat. In the shop the count joins the running tape at its next eleven, and the page counts down to it ("The tape comes round in four."). The final dance's cue starts at the end of an eleven. Measured offline only: see `score/HANDOFF.md` for what to measure again from a recording.
- **Left open:** `# at: coat` has no place in the set; a round, lean or tram count that was not finished starts again after a reopening; `?from=` addresses write a save over the one that was there (the reload tests rely on it; a player never uses them); Ambrose's steps and the steps in the final dance are still one output latency late; a long body-voice strip can still cover its neighbour.

## Decided by the developer on 29 December, late

- **Length and shape.** Not five hours. One full chapter for each dancer and then a finale: Ambrose (done), Casimir, Noor, Piet, Sunniva, Hedda, Emeric, the night at the Weighhouse. Eight chapters, about two and a half hours. A night or two may be added later if more is wanted. The eighteen-chapter outline in `story/` has not been cut to this yet.
- **The player will use Chrome** on a MacBook.
- **The people must not be vague at the moments that matter.** The developer: "at time they are too transparent and vague, which is some sort of style like sometime but especially when dancing or in important moments things get blurry and vague seems to decrease the engagement". So: at a dance and at a decision the people are solid, near and particular. Chalk and sketch are for small remembered moments only. In hand: solid remembered dancers, a nearer view, faces on the figures, portraits on the page. See `MAILBOX.md` of that date.

## Inward is the tracked dance, in its own order (29 December)

The developer, a dancer, on seeing a tracked passage from the middle of the dance shown at the end of chapter one: "that's not beginnign or sitting part of the dance, why can't we connect story to dance".

So the rule, for every chapter from here on:

- The dance in `motion/motion.json` is Inward. Each chapter teaches and shows the passage that stands at its place in the real dance, and the last chapter plays the dance from its first frame to its last. `design/dance-score/README.md` is the dance written out passage by passage; `design/dance-score/mapping.md` gives each chapter its frames and the separate moves inside them.
- Where the story's words and the body disagree, the words change. `mapping.md` says where, chapter by chapter. Nothing in the story has been changed for it yet.
- Chapter one is built this way since 29 December, and what the player dances runs from frame 161 to 980 in order: the shop's five (161 to 280), its arm folding by itself (281 to 396), on the steps the middle round `laying-out-arms` (five, 397 to 516; four, 517 to 612; five, 613 to 732), and then `laying-out`: two counts held (frames 717 to 764), five (765 to 884), four (885 to 980), danced by Berit and Ambrose from the frames through `play/src/passage.js`. The developer's words for it: "Change to five and four".
- Chapter one is frames 0 to 980 and chapter two 981 to 1589 (30 December). Chapter one ends sitting on the steps, and its end dance (`play/src/remembered.js`) stops there too. Chapter two begins with getting up, 981 to 1164, five counts in Casimir's studio (`herring-rise`, `play/src/rise.js`), and then Herring, 1165 to 1589, thirteen counts of which Casimir's version keeps twelve. Plans: `design/chapter2/plan.md`, `design/chapter2/pictures.md`; the story is `story/chapter2.ink`.
- The footage is a solo and is somebody else's dancing, a stand-in. When the developer films Inward, the score and the mapping are made again from that film and the story is cut to it.
- **Done:** the shop round danced 0:24 to 0:29. It became the dance's quiet opening, frames 161 to 280, and the end dance started at the first frame. The whole job is written out for Gemini in `MAILBOX.md` under the cloud session, 29 December. The developer: "sequence-wise, obviously this has to be chronologically quiter opening".
- **Danced twice, watched little** (the developer, 30 December: "it's fair you dance at least twice, with dancer and in the rehearsal, I like learning and practicing part"; and of chapter two, "so many scenes are repeting the same dance"). In every chapter the player dances the chapter's phrase at least twice: learning it beside its dancer, and again in the rehearsal. A dance that is only watched shows what is new in it and no more: never the whole phrase before she has learned it, and after a decision only the part the decision changed.
- **By heart** (the developer, 30 December: "especially spinning, maneuvering is quite complicated, it's good, I enjoy the challenge but I have 0 time to see the actual dance"). Once a section has been danced with its keys, whoever is with her can always be asked for it once more by heart: one key held and nothing to read, the picture near, so that the player sees the dance. Let go, and she and the music wait. The keys of the learning rounds stay as hard as they are. It is `play/src/heart.js`; chapter two has it at Pell's question and chapter three at Noor's.
- **The strip is beside the dancer** (the first player, 30 December: she "cannot see dancing because she is busy looking at the strip"; the developer: "when they dance maybe we can bring strip closer to dancer so she can see dancing and strip together?" and "I also think the strip could be longer, to have better anticiaption of waht is coming"). In every round it lies on the floor under her feet, goes with her slowly, and shows at least a whole phrase ahead, rolling. Over her head only where there is no floor under her. While she is still walking to her cross only the words are there, so that the cross and the arrows can be seen, and the picture goes with her. `play/src/beside.js` and `play/src/roll.js`; a new round gets both by having a `strip()`.
- **The dance can be watched again** (the first player, 30 December). Every chapter's closing card has "Watch the dance again": its last showing as it was decided, and back to the card. `play/src/again.js`; a chapter gives it its showing.
- **Always gradual** (the developer, 30 December: "in the studio, we can do, getting up and walking to Herring, but the full practice comes from the street? it always has to be gradual"). Each place adds one piece of the chapter's phrase. The whole comes together only in the last place it is learned in, and is practised again at the rehearsal. People who dance together at a rehearsal move together unless the story needs somebody off the count ("Im not sure if everybody has to move the same in different timing that seems odd").
- **The rehearsal is her teaching** (the developer, 30 December: "in the rehersal from now on of course we can add some formation and group work, but essentially protagonist teaching them, by holding the count and teaching them, not every doing move perfectly all at the different time"). In every chapter's rehearsal Berit holds the count and the others take the phrase from her: together, on her count, as learners, smaller and a shade late, getting better. She may arrange them (formation, group work). Nobody but her dances it perfectly, and nobody dances it perfectly at a different time.
- **From the top** (the developer, 30 December: "in the rehearsal, shouldn't we give option to practice from the top? basically if you are in chapter 2, you can practice from chapter 1 move all the way to chapter 2 moves"). From chapter two on, every rehearsal offers, as a choice and never as a duty, one run from the dance's first frame to the end of this chapter's stretch, each chapter's part with the keys it was learned with, in order, nothing skipped. Late costs a wait, never a restart. It is how the player keeps what the last chapter asks for without a strip. **Pell asks it,** after the practice of the chapter's piece (the developer: "pell always can ask do you wanna take it from the top or the piece one more time?"): three answers, from the top, the piece once more, or go on. Either practice may be taken more than once; he asks again after each. Where Pell is not at the rehearsal, whoever is with her asks it, in their own voice (the developer: "If there is no pell, whoever is with her can ask").
- **People talk as they would, where they are** (the developer, 30 December, a contemporary dancer: "nobody say face the glass in the studio because that's default, unless it is stated"; "who says one two three ever in dance studio? isn't it always 5 6 7 8"; "to make the dialogue simpler I think you did omit some context and bridges, at times it sounds choppy"). Three things follow. Nobody says what both of them can see or already know only so that the player hears it. A dancer counts people in with "five, six, seven, eight", whatever the phrase's own length. And a cut never leaves an answer without its question: when a line goes, the lines on each side are read aloud together and mended.
- **The teacher is in the middle** (the developer, 30 December: "when they start from the ground, caisimir should be at the rather center, the teacher"). Whoever is teaching her a part stands or sits in the middle of the floor and of the picture, and she beside them; and the same when she teaches.
- **The strip never leaves the player guessing** (the developer, 30 December, of the lost count: "the strip changes to just numbers 7777 8888 whatever and I cannot follow anymore"). When the story takes the keys away, the strip says so in words.
- **Nobody vanishes** (the developer, 29 and 30 December: "the animation where poeple leave and they dance is abrupt"; "could they walk to the bench after dance, instead of changing scene"; "in the rehersal when people disappear, let them walk away naturally"). Inside one place nobody disappears, appears or is put somewhere else behind a held picture. They walk there in sight, at a natural pace, and what follows waits for them or begins while the last of them is on the way. Berit is still walked by the player: where she has to be somewhere, the story offers it as a choice with a place. A cut is for a change of place or of day, and the book then says where and when (`# way:`).
- **A remade section sounds made again, not turned down** (the developer, 30 December, on hearing `herring-remade`: "Could we have little more melody? It sounds quiet, like toned down"; "Yes make it the rule"). Every remade cue is a variation with its own tune, as full as the restored one. It is in `story/bible.md` under the endings, and it wins over the older rows of the cue table.
- **The keys get harder chapter by chapter, one new thing at a time** (the developer, 30 December: "for the key it should be gradually more challenging in the upcoming chapters"; the friend, of chapter one: "the gameplay is clear", and what she loved most was matching the rhythm with Ambrose). Each chapter opens with a round as plain as the chapter before, adds one new thing, and ends on its hardest. Being late costs a wait, never a restart, in every chapter. The ladder: **1** one key, held by the count. **2** arrows that mean a direction, holds and taps in one phrase, a crowd to keep in. **3** two keys at once: one held while another is tapped (a duet: her and a partner's hand). **4** the other half of the duet: answering, coming in off the partner's count. **5** the speed changes under her: slower, quicker, shorter windows. **6** part of the strip is not shown: by ear and by memory. **7** long holds and exact stillness, everything so far in one phrase. **8** the whole dance, with no strip for what was learned.
- **No gaps inside a chapter.** What the player dances in a chapter runs through that chapter's frames in order with nothing skipped (the developer, 29 December: "seriously follow the choreography from the beginning chronologically and implement it chapter by chapter"). Chapter one: 161 to 396 in the shop, 397 to 716 in a third round being built, 717 to 980 on the quay. The 130 seconds are shared roughly evenly: chapters four to eight take about eleven seconds each.

## From the developer's first whole play of chapter one, 29 December

- **Something new to learn each time.** The developer: "I think too many repetition in the count with very little dance moves", and then, more exactly: "the problem is not too many counts per se, but not many new dance moves to learn". Counting is welcome; doing one move over again is not. So, for chapters 2 to 8: each section of Inward is taught as a phrase of several different moves, added one at a time, and no round is asked for twice unless something in it is new (a move, a partner, a speed, a place). This is the cloud session's reading of those two sentences; `story/outline-eight.md` gives each chapter one new thing for the hands, and that one thing has to open out into several moves when the chapter is built.
- **Chapter one stays the simplest**: walking seven and going down for four, three good rounds in all and no two alike. It is where counting itself is learned.
- **The moves have to come from filmed dancing.** What moves in the game now is placeholder walking and kneeling. The developer is a dancer and will film; `motion/FILMING.md` says how, `story/dance-list.md` says what (its chapter numbers are still the old ones).
- Also from that play, each with its answer in `MAILBOX.md` of the same date: too much text to read all of it; the knee speaks far more than the other four parts; the opening read like a second chapter; sitting, the head and the coat still look a little off.

## To do, in order

1. (Done on 29 December, by Gemini in a real Chrome on the chip: `design/playtest-notes.md`, with pictures. Its small fixes are in. What it found and did not fix is listed there, worst first; the index card, touch, and the two page-layout faults are the ones a first player meets. Nobody listened to the sound.) Play chapter one from the plain address to the end, on the Mac, in a real browser with the console open. Note every place it stalls, throws, shows the wrong aim or the wrong page, or looks wrong. Then each ending once from `?from=stage`. Fix what is small. Write the rest in `design/playtest-notes.md`. Weak or unchecked by the last run: the finger close-up on the tram, the hand on the chest, the grip on the curtain, the index card (never seen), resuming a save in the new scenes, sound, touch, and speed on a real graphics chip. The lobby's aim line was checked only by `?from=`, not in the full run.
2. (Mostly done on 29 December; what is left is under "Where the to-do list stands" above and in `play/HANDOFF.md`.) Finish what `play/HANDOFF.md` lists.
3. Finish the music as `score/HANDOFF.md` lists. Render the shop tape, learning it and the wrong count as the game plays them into `score/preview/`, for both arrangements, so the developer can confirm by ear.
4. (Done on 29 December as far as open searches go: `design/tune-check/`. Nothing found that needs a change. Left: the developer's ear on the band's line-up, see that folder's README; `score/README.md` and `score/HANDOFF.md` still say nobody has checked.) Check the chosen tune against existing music. Its four chords are a common loop; the question is the tune's first notes over them and the low figure.
5. (A first reading by Gemini is in `design/gemini-review/first-reading.md`; acting on it is still to do.) Read the whole chapter as a player who knows nothing, from a transcript of one path. List where you lose who is speaking, where you are, or what you are meant to do, and where two lines in a row only inform. Fix under the rules. The developer's own words on an earlier version were that the conversation was hard to follow and the story a little dense to read continuously.
6. On the Mac's graphics chip. Done: the look and speed of the top quality level with several figures on screen (a page of 3024 by 1720 pixels holds 59 to 60 frames a second in every place, see `MAILBOX.md`); the joins between the two trackings (`design/gemini-review/motion-joins.md`: fifteen of them, two worth repairing, at 37.2 and 123.0 s). The two repairs are made (`tools/motion/gemx/README.md`, "What settling does"; pictures in `design/gemini-review/joins/repair_*.png`). Gemini has listened to a whole run twice (`design/gemini-review/listening.md`). Resuming a saved game in every place was played with the painted figure on 29 December (`design/gemini-review/reloads/report.md`); the faults it found are open. Still to do: Safari; a person's ears and hands.

## Pictures the developer could make

Write each request by the rules in `design/ai-art-request.md`. In order of use:

- The tide steps with the row of pattens removed.
- The tide steps at high tide.
- The lobby with the pass door open.
- The training room without the hoist, bed, wheelchair and chairs.
- The stage without the desk, stool and tape cross.
- Patten Row 3000 pixels wide.

## Left alone for now

- Chapters two to eighteen. They wait until chapter one plays well start to finish.
- `shell/` except `shell/dist/dance.html`.
- The developer's own filming. The list is `story/dance-list.md`, with twelve handling takes added.
