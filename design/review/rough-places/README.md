# Chapter Two: Two Rough Places (`elbow` and `Leaving`)

Painted-figure runs on the Mac graphics chip, before and after. Every image in this folder is under 400 KB.

---

## (a) `elbow` on the stage (`repo/story/chapter2.ink:399`)

### What it was

When `count-lost` ended and `"A hand takes your elbow and goes on walking, so you do too. # act: elbow"` arrived, `tell()` in `repo/play/src/chapter2.js` ran `w.cut(..., .6)`. For 0.6 s the stage froze on the scattered mid-dance frame while the line was already on the page, and then everyone jumped to new positions in one frame:

- **Largest single-frame step:** `3.915 m` (`Porter5`, from `[8.498, 1.450]` to `[4.700, 0.500]`); Casimir's pose jumped `1.863 m`; Oskar jumped `2.469 m`.
- **Berit moved without a key:** `26.3 cm` (`z: 2.363 -> 2.100`, total `26.59 cm`).
- **Oskar's hand vs. Berit's elbow:** `200.3 cm` when the line appeared (frozen behind `w.cut`), `37.1 cm` after the cut while the line stayed on screen (both arms hanging at his sides), then snapped to `3.7 cm` when `herring-elbow` began.

![Before: elbow teleport strip](elbow-before.jpg)

### What it is now

A new module `repo/play/src/elbow.js` (`startElbow`, `elbowOn`, `elbowGrip`), wired into `emptied()`, `tell()`, `enter_`, and `dancing` in `repo/play/src/chapter2.js`, plays the transition live with no `w.cut` and no teleports:

1. `emptied()` holds the `act: elbow` line while Oskar walks from where the count was lost to Berit's left side (`[b.x - 0.5, b.z - 0.12]`, curving behind her if approaching from her right), stands tall beside her, and raises his right hand onto her elbow using the same `armTo` grip geometry as `clip.js:48`.
2. At the same time, the seven other porters (sorted by current `x` so nobody crosses paths) and Casimir walk out of the way to the back wall.
3. The line `"A hand takes your elbow and goes on walking, so you do too."` appears only once Oskar's hand is on her elbow; the remaining porters finish stepping to the wall while the line is read.
4. Berit is never walked or placed by the game; she stays where she stopped. Because her stopping spot (`[6.189, 2.363]`) is inside `herring-elbow`'s bounds and `elbowOn` clears stale `clipShown` once `clipFade` finishes, `herring-elbow` starts in place (`state: 'ready'`) with zero jump.

![After: elbow live walk and grip strip](elbow-after.jpg)

![Side-by-side when the line is read: before (hanging arms after cut) vs. after (hand on elbow)](elbow-at-line-before-and-after.jpg)

### Numbers (painted, `?chapter=2&from=porters`)

| Metric | Before (`el-before`) | After, no screenshots (`el-final-noshot`) | After, with screenshots (`el-final`) | After, `MARK=1` (`el-mark`) |
|---|---:|---:|---:|---:|
| Largest body step between frames (all people, count-lost → end of `herring-elbow`) | `3.915 m` (`Porter5`) | `0.034 m` (`3.4 cm`, Oskar stride) | `0.034 m` (`3.4 cm`, Oskar stride) | `0.081 m` pose (`2.897 m` `b.x` jump in untouched `watched.js` when `M` skipped `count-lost` before `elbow`) |
| Largest pose pelvis step between frames (all people) | `1.863 m` (`Casimir`) | `0.085 m` (`8.5 cm`, Wen) | `0.086 m` (`8.6 cm`, Wen) | `0.081 m` (`8.1 cm`, `Porter4`) |
| Berit move without a key (max / total) | `26.3 cm` / `26.59 cm` | `0.29 cm` / `0.29 cm` (`0.00 cm` during `elbow`; `2.9 mm` rounding on `herring-elbow` frame 1) | `0.29 cm` / `0.29 cm` | `0.29 cm` / `0.29 cm` |
| Oskar right hand to Berit's nearer elbow when line appears | `200.3 cm` (frozen) | `4.3 cm` | `4.9 cm` | `3.0 cm` |
| Oskar right hand to Berit's nearer elbow at end of line | `37.1 cm` (hanging arms) | `5.0 cm` | `4.9 cm` | `2.8 cm` |
| Oskar right hand to Berit's nearer elbow on `herring-elbow` frame 1 | `3.7 cm` (snap) | `5.1 cm` (`state: 'ready'`) | `5.1 cm` (`state: 'ready'`) | `2.9 cm` (`state: 'ready'`) |

---

## (b) The crowd at the tram doors (`Leaving` in `repo/play/src/flock.js`)

### What it was

When `tram-goes` ran `Leaving`, the left tram's rear double door (Door 0) sat off-screen left (`screenX = -153.7 px`) and `flockOn` kept all 26 regular commuters at `x >= 2.2`, so all 27 people (26 + old man) went to Door 1 in a single heap:

- **Door split:** `0` to Door 0, `27` to Door 1.
- **Longest queue (within 2.2 m of door):** `14` at Door 1.
- **Smallest walking pair distance:** `0.008 m` (`0.007 m` in no-shot run) — people overlapped completely, and passed `0.051 m` from Berit and `0.084 m` from Casimir.
- **Timing:** `shutT = 4.10 s`, `goneT = 4.40 s`, `endT = 6.49 s`, old man last (`4.09 s` vs. `3.57 s`).
- **Frame rate (painted, no screenshots):** `120.4 fps` (`avg 8.31 ms`, `p95 9.9 ms`, `max 25.1 ms`).

![Before: crowd piling into one tram door](leaving-before.jpg)

### What it is now

`Leaving` in `repo/play/src/flock.js` (plus `this.leaving?.view?.()` in `near` and door fraction `[.44, .865]` in `emptied()` in `repo/play/src/chapter2.js`):

1. `Leaving.view()` smoothly pans the camera left (no zoom change) so **both open double doors of the left tram** are cleanly inside the picture (`Door 0` at `90.7 px`, `Door 1` at `578.7 px` on 1440x860) while keeping Berit and Casimir on screen. The right tram stays shut as the story requires ("Not this one!").
2. The 26 regular commuters split left-to-right across both visible doors (`12` to Door 0, `14` to Door 1) so nobody crosses paths; the old man (`p.old`) takes Door 1 last behind Berit and Casimir.
3. Staggered departure times, a strict acyclic live-distance queue rank per door (front two enter opposite halves of the wide double doorway 58 cm apart, `qRank >= 2` form a short staggered two-abreast queue), a convex two-stage detour around `{Berit, Casimir}`, rail-clamped one-way personal-space separation, and hurrying speeds (`2.5–3.15 m/s`) for the last stragglers empty the square cleanly in ~5 s before the doors shut and both trams pull out.

![After: crowd splitting cleanly into both visible doors](leaving-after.jpg)

### Numbers (painted, `?chapter=2&from=square`)

| Metric | Before, FPS run (`sq-before-fps`) | Before, shots (`sq-before`) | After, FPS run (`sq-final-fps`) | After, shots (`sq-final`) | After, `MARK=1` (`sq-mark`) |
|---|---:|---:|---:|---:|---:|
| Visible open doors (screen X) | 1 (`-154.5 px`, `353.0 px`) | 1 (`-153.7 px`, `353.8 px`) | **2** (`90.7 px`, `578.7 px`) | **2** (`91.1 px`, `579.1 px`) | **2** (`89.2 px`, `577.2 px`) |
| People per door (`Door 0 / Door 1`) | `0 / 27` | `0 / 27` | **`12 / 15`** | **`12 / 15`** | **`12 / 15`** |
| Longest queue per door (`Door 0 / Door 1`) | `0 / 14` | `0 / 14` | **`4 / 6`** | **`4 / 5`** | **`4 / 5`** |
| Last non-old commuter in (`lastNonOldInT`) | `3.57 s` (`sq-before`) | `3.57 s` | `4.52 s` | `4.55 s` | `4.80 s` |
| Old man in (`oldInT`) / was last | `4.10 s` / yes | `4.09 s` / yes | **`5.00 s` / yes** | **`4.65 s` / yes** | **`5.07 s` / yes** |
| Doors shut / trams leave / scene ends | `4.11 s / 4.41 s / 6.50 s` | `4.10 s / 4.40 s / 6.49 s` | `5.01 s / 5.31 s / 7.40 s` | `4.66 s / 4.97 s / 7.07 s` | `5.08 s / 5.39 s / 7.48 s` |
| Smallest distance between any two walking people | `0.007 m` | `0.008 m` | **`0.458 m`** | **`0.458 m`** | **`0.341 m`** |
| Smallest distance to Berit / Casimir | `0.054 m / 0.088 m` | `0.051 m / 0.084 m` | **`0.420 m / 0.585 m`** | **`0.373 m / 0.576 m`** | `0.253 m* / 0.613 m` |
| Berit move without a key | `0 m` | `0 m` | **`0 m`** | **`0 m`** | **`0 m`** |
| Frame rate (`fps` / `avg ms` / `p95 ms` / `max ms`) | `120.4` / `8.31` / `9.9` / `25.1` | `119.8` / `8.34` / `9.8` / `31.2` | **`119.6` / `8.36` / `9.4` / `25.0`** | **`120.4` / `8.30` / `9.4` / `25.6`** | **`121.3` / `8.25` / `9.6` / `25.5`** |

*\*In `MARK=1`, commuter #24 starts `0.253 m` from Berit at `t = 0.017 s` (left over from skipped `flockOn`) and steps directly away from her.*

---

## How Berit-does-not-move-without-a-key was checked

1. **Full-chapter `drive2` runs (`walked by itself []`):** all three runs (`Restore,shut`, `LATE=1 Leave,shut`, `MARK=1 Restore,shut`) monitor `w.b.x` and `w.b.z` against held keys across the entire chapter and reported `walked by itself []`.
2. **Per-frame instrumentation in `own/measure-elbow.cjs` and `own/measure-leaving.cjs`:** both wrap `World.prototype.update`, track live `keydown`/`keyup` state for movement keys, and measure `hypot(b.x - prev.x, b.z - prev.z)` on every frame where no movement key is held (excluding `Phrase` auto/run phases).
   - During `Leaving`: `maxBeritNoKey = 0 m` across all runs (`sq-final-fps`, `sq-final`, `sq-mark`).
   - During `elbow`: `0.00 cm` while Oskar approaches and holds her elbow (`berit` stays at `[6.189, 2.363]`); on frame 1 of `herring-elbow` (`state: 'ready'`), `Phrase` aligns her pelvis by `0.29 cm` (`2.9 mm`, `[6.189, 2.363] -> [6.191, 2.365]`).
