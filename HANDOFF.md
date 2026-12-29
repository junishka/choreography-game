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

The build replaces `play/dist` only if it succeeds. Useful addresses, all listed in `play/README.md`: `?from=training`, `tram`, `street`, `shop`, `steps`, `decision`, `weighhouse`, `stage` start at one place; `?test=shop` starts at the street and never saves; `?figure=plain` draws the flat figure; `?quality=` picks the figure's level.

Commit `d674546` is the last build of the shop slice alone. Main now holds the whole chapter; no person has played it yet.

## Rules that hold

- The repository stays private. The dancing comes from broadcast footage and must be replaced by the developer's own filming before anything is public.
- No real artist, choreographer or composer is named or imitated, in the game or in any file. The music must be original.
- Text follows the section "Plain telling" in `story/bible.md`. The player can always answer where am I, who is this, what am I trying to do. No line exists only to inform.
- The pictures in `art-sources/generated/full/` are fixed. The text bends to them. What each picture contains is in `design/chapter1-pictures.md`.
- `play/src/tuning.js` is not to be changed.
- The decision at the end of the shop is held, not clicked, and cannot be undone.
- Push to `main`, no pull requests. Pull before every push. Make small edits in shared files; do not rewrite a file somebody else is in.

## Where each part stands

| Part | State | Notes |
|---|---|---|
| Rooms | Done | All eight places of chapter one, from the developer's pictures. `play/src/rooms.js`, `play/src/shop-gen.js`, `tools/sets/`. |
| Figure and motion | Done | Quality levels merged. Motion is the second tracking pass with `tools/motion/gemx/settle.py`. |
| Handling | Done | `play/src/handling.js`. Hard actions are hidden behind a held picture. |
| Flow of the whole chapter | Plays whole, not played by a person | Training room to a closing card with "Begin again". One scripted keyboard run on the restore ending took 17 and a half minutes with no page errors, on the flat figure. Leave and remake ran clean from `?from=stage`. `play/HANDOFF.md` |
| Text | Done, unread by a person | All of chapter one is rewritten to the rules, about 2,500 words of story on a typical path. The ink compiles and 1,500 random walks reach the end. A transcript of one path is `story/check/transcript.txt`. `story/HANDOFF.md` |
| Music | In the game, unheard | See below and `score/HANDOFF.md` |

If one of those three notes is missing, the agent ran out of time before writing it. Read the folder's `README.md` and the last commits.

## The music decision

The developer listened and chose the outside musician's piece for Laying Out (`design/gemini-music/answer.md`, parts 2 and 3). They lean to the sound of its second sketch (`design/gemini-music/sketch/laying-out-sketch-v2.mp3`) over the same notes on piano (`score/preview/g-laying-out-piano.mp3`), with some doubt. Done so far: the sketch's own sound is the game's default (`'band'` on line 5 of `play/src/sound.js`; `'piano'` gives the same notes with the piano on the tune), and the old tape in the shop stays a piano. `play/dist` is built with it and replayed through the shop without page errors. Nobody has listened to it in the game. Previews as the game plays them are in `score/preview/`, ending in BAND or PIANO. Still to do: `score/README.md` and two sentences in `story/bible.md` describe the old chords; the six other sections are written but unbalanced and never rendered with the band. The count stays as it is: 150 pulses a minute, a count is 0.8 s, Laying Out is eleven counts.

Each of the other six sections has its own count (13, 12, 12, 9, a pulse with no count, 5) and the whole is 625 pulses. The outside answer writes all seven phrases in elevens, so they have to be refitted, not copied.

## To do, in order

1. Play chapter one from the plain address to the end, on the Mac, in a real browser with the console open. Note every place it stalls, throws, shows the wrong aim or the wrong page, or looks wrong. Then each ending once from `?from=stage`. Fix what is small. Write the rest in `design/playtest-notes.md`. Weak or unchecked by the last run: the finger close-up on the tram, the hand on the chest, the grip on the curtain, the index card (never seen), resuming a save in the new scenes, sound, touch, and speed on a real graphics chip. The lobby's aim line was checked only by `?from=`, not in the full run.
2. Finish what `play/HANDOFF.md` lists.
3. Finish the music as `score/HANDOFF.md` lists. Render the shop tape, learning it and the wrong count as the game plays them into `score/preview/`, for both arrangements, so the developer can confirm by ear.
4. Check the chosen tune against existing music. Nobody has. Its four chords are a common loop; the question is the tune's first notes over them and the low figure.
5. Read the whole chapter as a player who knows nothing, from a transcript of one path. List where you lose who is speaking, where you are, or what you are meant to do, and where two lines in a row only inform. Fix under the rules. The developer's own words on an earlier version were that the conversation was hard to follow and the story a little dense to read continuously.
6. On the Mac's graphics chip: the look and speed of the top quality level with several figures on screen; the joins between the two trackings near 30, 64.6, 69.3 and 114.3 s of the dance; whether the music stays with the count; resuming a saved game; Safari.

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

## From the Mac branch (`render/gpu-quality`)

Merged with `main` at `c25a6d4` on 29 December. What that branch adds, and what the next merge must not lose:

- **No automatic walking.** She moves only while the player holds a direction. No click, number key, Tab or start of a dance walks her, and neither does leaving the shop or a click while placing the dancers. The exceptions are in `play/README.md` under "Hands". The developer asked for this on 29 December: the walks ran while text was arriving and could not be read. `play/check/walk-test.mjs` plays the game with real keys and lists every time she moves with no direction held.
- **No frame-rate check.** `watch`, `pace` and `effort` are gone from `play/src/main.js` and `play/src/drawn.js`: one decent laptop is the target and the figure stays at the top level.
- **The walk cycles** in `play/src/body.js` (`LOOP` at frame 1260, `SLOW` at 103 for carrying). `tools/motion/gemx/walk_seam.py` measures their loop points; both hold on the settled motion.

- **The room's light on a figure is put on by the graphics card** (`play/src/tint.js`, used by `among()` in `play/src/world.js`). The three 2D-canvas passes it replaces held a visible Chrome window to 4 frames a second in the shop on this laptop. They are kept in `among()` and run when `MARKING.world.byHand = true` or WebGL2 cannot be had: the same picture made the slow way, to compare, not a lower quality. `TINT=1` with `play/check/walk-test.mjs` compares the two in every place.
- **The band's room in the music** (`bandRoom()` in `score/score.js`) is resampled to the rate the machine plays at. The takes are decoded at 44100 Hz before there is an audio context; a convolver refuses that buffer on a machine playing at 48000 Hz, so every note of the band threw and did not sound. Nobody has listened to the result yet.

The notes from that branch, with Antigravity's findings and the checks, are in `HANDOFF-mac.md`.

