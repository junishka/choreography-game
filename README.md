# Marking

A browser game about a former dancer rebuilding a lost dance piece, "Inward", from seven people's unreliable memories. Private work in progress.

## What is here

| Folder | Contents | Open or run |
|---|---|---|
| `story/` | Story bible, eighteen-chapter outline, filming list, chapter one in Ink | Read `bible.md`, `outline.md`, `dance-list.md` |
| `design/` | Gameplay design | Read `game-design.md` |
| `art-direction.md` | Art direction and the list of handmade assets to make | Read section 2 and 3.16 first |
| `src/`, `index.html` | Painted figure renderer | Open `index.html` in a browser |
| `shell/` | Reading interface that plays the Ink story | Serve `shell/dist/` |
| `play/` | Playable slice: a walkable room and the counting interaction | Serve `play/dist/` when built |
| `score/` | Generative score on Web Audio | Open `score/demo.html` |
| `motion/` | Motion data that drives the figure, and `FILMING.md` | Read `FILMING.md` before filming |
| `tools/motion/` | Scripts that turn dance footage into motion data | See below |
| `shots/` | Stills from the renderer | |

Most pages run from any static file server, for example:

```bash
python3 -m http.server 8000
```

`shell/` and `play/` have `node_modules` left out of the repository. Run `npm install` in each before rebuilding.

## Motion pipeline

`tools/motion/` holds the scripts used to track a dancer in video and export `motion/motion.json`. They need Python with `mediapipe`, `opencv-python-headless`, `scipy` and `numpy`, plus the MediaPipe pose and hand landmarker models, which are not stored here. The scripts were written against one clip and still contain its shot boundaries and some corrections made by eye, so expect to adapt them for new footage.

That first pass is kept as `motion/motion.before-gemx.json`. The `motion/motion.json` the game uses is a second pass over it: NVIDIA GEM-X re-tracks the same footage for depth and turns, and `tools/motion/gemx/to_game.py` lays its poses onto the first pass's skeleton and floor contacts, and `settle.py` steadies them and puts her weight back on the floor. See `tools/motion/gemx/README.md`.

## Before this goes public

`motion/motion.json` was tracked from a competition broadcast that we do not own, and it reproduces that choreography. It is here for the prototype only. Replace it with our own filmed dancing before anything is shown publicly, and keep this repository private until then.

## Status

Planning is done. The renderer, shell, score and playable slice are being built, and nothing has been played end to end yet.
