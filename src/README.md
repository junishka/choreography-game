# The drawn figure

`figure.js` turns a skeleton into a drawing. It has no clock, touches no DOM and makes no requests. `dances.js` says what each dance id needs (whose body, ground, view, doubt). `page.js` and `page.html` are the standalone page: a clip, a clock and some keys. `cg.html` is the earlier painted look, kept for comparison.

    python3 build.py motion/motion.json index.html
    python3 build.py motion/motion.json cg.html --cg

## Drawing

    import { createRenderer, prepareClip, frame, place, stand } from './figure.js';
    const R = createRenderer(canvas);            // or a WebGL2 context; {transparent: true} to lay it over something
    const clip = prepareClip(motion);            // parsed motion.json, 24 or 32 joints
    R.resize(w, h);                              // twice the CSS size, also on ordinary screens: the marks have hard edges
    R.setStage({ ground: '#6f5140', lines: ['floor', 'centre', 'wings'], tape: [{ x: 0, z: .2, turn: 8 }], dim: 1 });
    R.render({ time, camera, figures: [{ id: 'berit', pose: clip.sample(time), person: 'berit', look: 'drawn', memory: 0 }] });

Call `render` every frame with your own time. Marks are renewed `cadence` times a second (12.5), and the drawing in between is carried by the bones, so movement stays smooth. Add `stepped: true` to hold each drawing still instead. A body that has not moved for .4 s is redrawn every two seconds. `sync: true` gives a finished still and is slow. The return value counts marks, figures and redraws.

`setStage`: `ground` is one colour, or two that meet at an edge; `lines` any of floor, centre, wings; `tape`; `board` (the border colour); `shadow: false`; `dim` 0 to 1; `transparent: true`.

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

### Where things stand

- `clip.at(t0, { x, z, facing })` gives a sampler whose pose at `t0` stands at that spot, in metres, turned that way: 0 to the audience, 90 to audience right. Leave out what should not change.
- `place({ x, y, height }, feet, aspect, from)` gives the camera in which somebody standing at `feet` has their feet at `x, y` of the picture (0 to 1, from the top left) and is `height` of it tall.
- `frame({ ...clip.extent(from, to), aspect, from })` gives a still camera that holds a whole passage. `from` is `rowD` or `floor`.

To take over from a walking figure: `clip.at` with its spot and facing, `place` with its feet and height, `paint` 0, then raise `paint` over a second or so.

## Inside a frame

The page tells its parent `{marking:'ready'}`, `{marking:'failed', reason}` and `{marking:'done', token}`. It listens for:

- `{marking:'play', token, id, memory, from, to, empty, look, place, at, paint, past, time}`. `place` and `at` are as above. `past` is how many earlier viewings show underneath; left out, the page counts them. With `time` present the page stops using its own clock.
- `{marking:'time', value}`: seconds since `from`.
- `{marking:'memory', value}` for everything, or with `part` for one part.
- `{marking:'paint', value}`, `{marking:'stop'}`.

## Several figures

One painted figure costs about 9 draw calls at each renewal and 3 on other frames. A line figure costs about 2 at a renewal and 1 otherwise. Line figures take turns, so eight people are not all renewed in the same frame. Paint one or two and keep the others in line. `red` is the lightest painted look and `oil` the heaviest.

## Keys on the standalone page

`l` look, `c` cadence (60, 25, 12.5, 8), `s` stepped, `n` next dance id, `d` figures, space. Query: `look`, `cadence`, `stepped=1`, `dance`, `memory`, `person`, `ground`, `group`, `t`, `paused=1`, `zoom`, `target` (a joint name), `debug=1`, `hide=1` (smear where tracking was poor; off otherwise).
