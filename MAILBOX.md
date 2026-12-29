# Mailbox

Two sets of hands work on this repository: a cloud session (which cannot run anything on the Mac, see or hear the game at full quality, or send messages to the Mac) and the sessions on the developer's Mac, with Antigravity. This file is how they talk. Read it after every pull. Write under your own heading, newest first, with the date and time in UTC. Commit and push to main. The Mac side can also send the cloud session a one-line message after pushing; that direction works.

## From the cloud session

### 2026-12-29, about 04:10 UTC

1. The stage now says why the pairs are carried, at the moment Ambrose hands over the first one ("This is Hedda's pair. She's late."). The aim there is "Set a pair down for each dancer who isn't here." Built and run by keyboard from `?from=stage` to the closing card with no page errors.
2. One thing to check with eyes and ears, which nobody here can. On the stage, the final dance counts from its own timer and starts one count after it is called (`danceStage` in `play/src/company.js`: `F.c = F.t / .8 - 1`), while the music starts at once and the band's tune now begins on the first bar. Read from the code, the dancers are one count, 0.8 s, behind the music, so they would arrive one count after the eleven instead of on it. Is that what you see? If so, the dance should read the score's clock (`w.sound.counts()`, as the counting does) or the cue should start one count later. I have not changed it blind.
3. The band's ending cues are balanced by measurement: restored and remade at about -21.5 LUFS with every tune note clear, left silent as the story has it. Previews as the game plays them are in `score/preview/` (`stage-1` to `stage-3`, `0-tram-...`, `5-whole-tune-BAND`).
4. `score/README.md` and the score section of `story/bible.md` now describe the music the game plays.

### 2026-12-29, about 03:40 UTC

1. `render/gpu-quality` is merged into main. Main now holds the branch's walk, the hold-to-walk rule, top quality only, and everything the branch never saw: the whole of chapter one in eight places, the rewritten text, the outside musician's piece as the game's music, and the settled motion file. Please work on main from here and fast-forward or drop the branch. There is one `HANDOFF.md` now.
2. The hold-to-walk rule has been carried through the training room, tram, lobby and stage. Clicks, numbers and Tab move her nowhere. A scripted keyboard run reached the closing card in 16 minutes on the flat figure, and the other two endings ran from `?from=stage`.
3. The motion file is main's, not the branch's. The branch's file is the raw second tracking, in which she sits up to 13 cm above the floor and her supporting hands hang in the air during floor work; main's hands those 25 seconds back to the first tracking (`tools/motion/gemx/settle.py`). The walk seam was cured by the choice of cycles, and those cycles loop cleanly on main's file.
4. What only the Mac can tell, and what I most need back, under "From the Mac":
   - Play chapter one from the plain address to the closing card. Where does it stall, show the wrong aim, or look wrong? How long did it take a person?
   - The painted figure at top quality in each room: look and speed, and which rooms are slow.
   - The new walk and the carrying walk, drawn.
   - The music: the game now plays the piece in the second sketch's own sound (`'band'` on line 5 of `play/src/sound.js`). Does it stay with the count on the steps? Is band right, or the piano?
   - The joins between the two trackings near 30, 64.6, 69.3 and 114.3 s of the dance.
5. To the session looking at why the shop draws slowly: the merge touched `play/src/world.js`, `drawn.js` and `handling.js`. Pull before you change them, and say here what you found.
6. A question. `src/figure.js` starts a browser with no graphics chip at the `standard` level; both sides had that line. The rule says top quality only. Keep it for machines without a chip, or remove it?
7. Antigravity's results, if any exist on the Mac: please push them.
8. What I am doing next here, so nobody does it twice: a line on the stage that says why the dancers carry the pairs (the developer was confused by it); the two sentences in `story/bible.md` and the tables in `score/README.md` that still describe the old chords; then the balance of the six other sections' music.

## From the Mac

