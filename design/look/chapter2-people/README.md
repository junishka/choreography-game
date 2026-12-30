# Chapter two's people, painted

## What was wrong

1. **Casimir was Berit's body recoloured.** `PEOPLE2.Casimir` cloned `PEOPLE.berit` with `wear: [1, .97, 1]` and pale-grey hair. Inheriting Berit's `tunic: [.17, -.10]` alongside full sleeves (`wear[0] > .8`) produced a triangular skin keyhole on his chest, Berit's chest shapes, pinched waist and wide hips, Berit's flat mushroom-bob cap with invisible pale fringe strokes, tiny faint brows, dark long sleeves instead of the portrait's soft light-grey short-sleeved practice shirt, and Berit's standing posture instead of the portrait's lean sixties dancer with swept-back silver hair, heavy dark brows, long face, straight nose, and upright carriage.
2. **Every secondary person clashed with the painted three.**
   - **Stage porters (8):** Drawn with dead-flat bright cyan/blue tunics, glowing white snowshoe-like socks, uniform black wire outlines, oversized noses, a black border around the face oval, and a big rectangular beard block on Oskar — visibly a different drawing hand right beside painted Berit, Casimir, and Pell (especially during Oskar's elbow grip and under the `Leave` spotlights).
   - **Store glass:** When Casimir dances count 13 alone behind the studio window (`herring-alone`), `W.through` drew him as the flat grey figure with a blank white head while Berit stood in front of him fully painted.
   - **Square crowd (26):** Drawn flat with harsh black outlines, uniform colours, floating oval heads above narrow coat shoulders, and rigid dome hats. In the Mac's baseline play, Berit was also hard to pick out once the crowd bunched or stopped.
   - **Studio mirror:** Both reflections were flat grey 2D shapes drawn behind painted Berit and Casimir, including a white dot punched inside Berit's reflected head (`before-14-herring-far-side-7.jpg`).
3. **Ambrose's back apron straps (Chapter 1, flagged by Job 1):** In back/three-quarter-back forward leans on the tide steps, the two back strap strokes in `garment()` projected into empty air behind his shirt back as floating wireframe triangles (`review/02-steps-ambrose-straps.jpg`).
4. **Stage frame drops once `main` added `exact` drawing for dancing clips (Round 3):** When Round 2 was merged with `main`'s exact-clip lines (`world.js:16` and `company.js:193`), dancing among the 8 painted porters dropped frames on the 120 Hz Mac chip during `herring-middle`, its wait, and `herring-elbow`.

## What was tried

Four approaches were built, photographed, and measured on the Mac's graphics chip (1440×860 @ 2x, 120 Hz display):

1. **Candidate A1 — 2D painted-hand (`o.hand`) + 2D canvas `multiply` / `ART.wash` / `grain()` for porters and crowd** (`rejected-candidate-a1-2d-multiply.jpg`):
   - *Result:* Visually softened the colours and added wash, but Chrome's 2D canvas-to-canvas `multiply` round-trips collapsed the square to **3.26 fps** (`avgMs 306.32`, `p50Ms 300`). Early crowd geometry also left floating heads / helmet-like dome hats, and short porter sleeves left a triangular notch at the shoulder.
   - *Verdict:* **Rejected** on frame rate and silhouette polish.
2. **Candidate A — Zero-copy 2D painted-hand (`o.hand`) for porters and crowd** (`rejected-candidate-a-flat-porters.jpg`):
   - Replaced canvas-to-canvas `multiply` with JS room-light palette tinting (`litLook`) + a single-pass `source-atop` directional watercolour gradient and cached 256×256 wash/paper-tooth overlay; connected crowd coat collars and fuller shoulders; varied soft wool hats, flat caps and rain brims; added rounded shoulder caps on short porter sleeves.
   - *Result:* Square jumped straight back to **118.4 fps** (`avgMs 8.45`, `p50Ms 8.3`, `over20ms 0`), and the 26-person crowd blended cleanly with Berit and Casimir. However, on stage (`stage-wall-close` and `stage-dance-close`), the 8 flat porters still clearly read as 2D geometric paper-doll cutouts standing and dancing right beside painted Casimir, Berit, and Pell.
   - *Verdict:* **Kept for the 26-person crowd on the square; rejected for the 8 porters on stage.**
3. **Candidate B1 — Uncached 8×/frame shared WebGL2 porter pool (`stepped: false`)** (`rejected-candidate-b1-uncached-pool.jpg`):
   - Put all 8 porters onto **one** shared `createRenderer` (`keep: true`) + **one** shared `Tint` (**2 WebGL2 contexts total** for all 8 porters, keeping total page contexts around 9 — well under Chrome's ~16 limit), with individual proportions, buns, Oskar's beard, scrub-tunic crew necks, and muted socks.
   - *Result:* Visually indistinguishable from Berit, Casimir, and Pell — one single hand across all 11 people on stage. However, calling `poolR.render` + `poolT.draw` 8 times every single frame dropped stage dancing (`herring-restored`) to **38.17 fps** (`p50Ms 25`), and `carry` (`stepped: false`) stretched Wen's hands across a fast turn.
   - *Verdict:* **Rejected** on frame rate and the hand-stretch artifact.
4. **Candidate B (kept, refined in Rounds 2 & 3) — Hybrid one-hand: tight-cropped, foreground-scheduled 2-context WebGL2 porter pool (`stepped: true`, `async: true`) + 1-context cached WebGL2 studio mirror + reused Casimir through store glass + zero-copy painted-hand crowd:**
   - **Casimir:** His own person (`CAST.casimir`, `OUTFITS.casimir`, `PEOPLE.casimir`, `SWEEP`, `carriage()`) in `repo/src/figure.js`. Round 2 added male torso/pelvis/waist/ribcage/shoulder/seat proportions under `WHO.flat`, lightened his practice shirt to match `casimir-portrait.jpg` (`#b0b3b0` heather grey), shortened its sleeves to `wear[0] = .34` (bare forearms) with the button-up shirt collar guarded (`!o.who.tunic`), and kept Berit and all non-back Ambrose reference stills byte-identical (**18/18 PNGs, 0 diffs**).
   - **Store glass (`throughGlass`):** Reuses `w.figs2.Casimir` (`Drawn` + `Tint`, **0 extra WebGL2 contexts**, no edit needed in `chapter2.js`) under bright studio lighting so Casimir dancing count 13 alone behind the glass is the real painted figure.
   - **Studio mirror (`mirror`):** One shared WebGL2 `createRenderer` (**1 context total** for both Berit and Casimir reflections), right-handed Z-reflected + left/right-swapped pose (`mirrorPose`), cached per 12.5 Hz moving / 0.5 Hz still beat at 0.34 alpha under a 0.18 cool glass veil (`async: slot.has` after initial draw).
   - **Stage porters (`paintedPorter`):** One shared WebGL2 `createRenderer` (`keep: true`, `async: true`) + one shared `Tint` (**2 contexts total** for all 8 porters, full `ultra` quality, full resolution, 12.5 Hz while moving, no downgrade or watchdog). Round 3 replaced full-box zoom-scaled caches with tight-cropped (`Safter.held.rect` + 4.5% pad) native-resolution 2D caches, viewport culling, single in-flight PBO scheduling (`finishPoolPend`), foreground-aware yielding (`fgState`), and half-step phase offsets off Berit's 25 Hz exact grid.
   - **Square crowd (`flat` + `o.hand`):** Zero-copy painted-hand 2D with muted cool rainy-evening coats, connected collars and shoulders, varied soft hats, JS room-light tinting, single-pass `source-atop` wash & fine paper tooth, and depth-scaled evening mist.
   - **Ambrose's back apron straps:** Pulled the back strap control points (`garment()`, `repo/src/figure.js:816`) onto Ambrose's back surface with `on: 1, tol: .08` so they hug his shirt back during forward leans without altering front, three-quarter-front, or profile views.

## Round 3 — Stage frame steadiness with `exact` clips

### Where the time actually went

Fine-grained WebGL2 + 2D profiling of the merged baseline (`own/prof-r3.cjs`, 28,017 frames across `?chapter=2&from=porters`) pinpointed four concrete causes (none of them JS CPU time):

1. **2D GPU compositor saturation under camera zoom (`z > 1.0`):** `world.js:150` leaves `g.imageSmoothingQuality = 'high'` set for the whole frame. Every frame `paintedPorter` blitted all 8 full-box `slot.c` canvases (`2.9 m × 2.45 m`, ~78% empty transparent pixels) with bicubic resampling onto non-integer destination rectangles, scaled `slot.c` / `poolT.draw` up with camera zoom `S * k` without viewport culling, and re-invalidated all 8 still porters as `Math.round(S*k/48)` and 8-step `pt` crossed thresholds during zoom/solid ramps. At `decision` (`z = 1.79`, only ~4 PBOs/sec), even empty frames with zero PBOs ran over 20 ms (`49 > 20 ms`, `27` empty) and `gl.getBufferSubData` stalled **37.25 ms avg / 87.4 ms max** waiting behind the saturated 2D GPU queue. At `herring-elbow` (`z = 1.44`), `getBufferSubData` averaged **16.58 ms** (`cws/sub = 2.42`, `58 > 20 ms`).
2. **Synchronous `gl.readPixels` (`readSYNC`) in `poolR`:** `figure.js` fell back to synchronous `readNow` on `w.cut` (`S.take !== f.take`) and still→moving jumps (`Math.abs(S.at - t) > .35`), firing **92** porter `readSYNC` stalls (`4–18.4 ms` each), including 8 consecutive frames at `herring-elbow` onset.
3. **Multi-PBO piling & same-frame finish+start in `poolR`:** Starting a second porter while an earlier porter's PBO had not signaled stacked 3–4 PBOs in one WebGL2 context, and one `poolR.render` call could both finish `S.pending` and start a new `sit() + read` in the same frame.
4. **Foreground collisions & beat alignment:** Porters drew before Berit in Z-order without checking foreground `S.pending` / `readSYNC`, and phase `idx * 0.01` landed Wen (`+0.00`) and Porter2 (`+0.04`) right on Berit's 25 Hz exact grid.

### What fixed it (zero quality or cadence loss)

1. **`async: true` in `repo/src/figure.js:921`** (`jump && !fr.async`): keeps pooled background renderers on the non-blocking PBO path across cuts and still→moving jumps (**92 -> 0** porter `readSYNC` calls; zero effect on Berit, Ambrose, Casimir, or Pell).
2. **Tight-cropped native-resolution porter cache + viewport culling (`chapter2-people.js:163–177, 196, 227–230`):** Crops `slot.c` and `poolT.draw` to `Safter.held.rect` (+4.5% pad) at `poolC`'s native `wPx × px` resolution (with `washAt` shifted to match the crop), skips off-screen porters (`64 px` margin), removes zoom-driven cache invalidation, quantizes `pt` to 3 steps, and blits with `g.imageSmoothingQuality = 'low'` onto integer pixels.
3. **Strict 1-in-flight PBO pipeline (`finishPoolPend`, `chapter2-people.js:147–183`):** Finishes the single pending porter at frame start with `hold: true`, clearing `poolPend` before the Z-order loop picks the oldest-waiting stale porter (`!older`) to start next.
4. **Foreground-aware yielding (`fgState`, `chapter2-people.js:122–146`) & half-step phase (`(idx + 0.5) * 0.01`):** Yields when Berit, Casimir, or Pell are in a synchronous cut/first draw or have ≥2 pending PBOs, soft-yields on a single foreground PBO up to 2 frames so moving porters stay at 12.5 Hz, and shifts all 8 porters' moving beats off Berit's 25 Hz ticks.

### Round 3 stage results (`frames.cjs`, `?chapter=2&from=porters`, 120 Hz Mac chip, two runs each)

| round | main (user ref) | Round 2 merged (baseline, 2 runs) | Round 3 final (2 runs) |
|---|---|---|---|
| `herring-places` (10.3 s) | 121.7 / 121.9 fps | 120.6 (2 >20ms) / 121.1 (0 >20ms) | **121.1 / 122.9 fps, 0 / 0 >20ms, max 10.3 / 11.2 ms** |
| `herring-middle (wait)` (4.5 s) | 121.8 / 122.2 fps, 0 >20ms | 93.2 (31 >20ms, max 57.6) / 113.5 (3 >20ms, max 32.6) | **123.4 / 122.2 fps, 0 / 0 >20ms, max 10.3 / 10.2 ms** |
| `herring-middle` (14.0 s) | 121.4 / 121.6 fps, 0 >20ms | 88.1 (114 >20ms, max 41.8) / 123.3 (0 >20ms) | **123.6 / 123.8 fps, 0 / 0 >20ms, max 10.3 / 10.3 ms** |
| `herring-elbow` (3.2 s) | 123.5 / 122.9 fps, 0 >20ms | 74.6 (43 >20ms, max 42.9) / 109.1 (6 >20ms, max 26.6) | **123.5 / 123.7 fps, 0 / 0 >20ms, max 10.3 / 10.3 ms** |
| `watch` (`herring-restored`, 36.8 s) | 121.5 / 120.1 fps | 120.9 (4 >20ms) / 121.7 (3 >20ms) | **122.4 / 121.4 fps, 1 / 1 >20ms (24.3/24.9 ms cut frame, porters 0.4 ms)** |

Per-porter redraw cadence verified in `prof-r3-fix2.json`: all 8 moving porters run at **12.29–12.58 Hz (`p50 80–81 ms`)** in `herring-middle`, Oskar runs at **12.53 Hz (`p50 80 ms`)** in `herring-elbow`, and moving porters run at **12.50–12.51 Hz (`p50 79–81 ms`)** in `herring-restored`. At `decision` (`z = 1.79`), `getBufferSubData` dropped from **37.25 ms avg (49 > 20 ms)** to **0.63 ms avg (0 > 20 ms)**. Across the entire 29,177-frame profiled run, total frames > 20 ms fell from **314 to 9**, with **0** caused by porters.

## Audit against Job 1's review (`review/both-chapters-gemini.md`)

| Job 1 finding | Status | Evidence / notes |
|---|---|---|
| **Casimir 1:** Chest shapes & Berit's waist/hips (`06-casimir-body-vs-berit.jpg`) | **Mended** | `WHO.flat` removes bust shapes and gives male pelvis, straight waist, square shoulders, lean seat (`repo/src/figure.js:442–450`). Shown in `casimir-body-after.jpg`, `studio-before-after.jpg`, `stage-before-after.jpg`. |
| **Casimir 2:** Triangular skin keyhole (`06-casimir-head-and-keyhole.jpg`) | **Mended** | Negative `uDress.w` (`tunic: [-.088,-.03]`) draws a clean U-scoop neckline (`repo/src/figure.js:86, 89–90`). Shown in `casimir-heads-after.jpg`, `casimir-body-after.jpg`. |
| **Casimir 3:** Pale fringe / white bowl-cut bob (`06-casimir-head-and-keyhole.jpg`) | **Mended** | Fringe off (`fringe: [1,0,1,.022]`), raised hairline (`wear[2]: 1.19`), swept hair volume (`WHO.sweep`) + 8 `SWEEP` wave strokes (`repo/src/figure.js:350–359, 468, 470, 789`). Shown in `casimir-heads-after.jpg`. |
| **Casimir 4:** No dark brows / feminine face | **Mended** | Thick stacked dark straight brows (`browW: 2.05, pale: 0`), leaner skull/jaw/nose, hooded eyes, wry mouth, age lines (`lines: .55`, lines `772, 779–782`). Shown in `casimir-heads-after.jpg`, `square-before-after.jpg` (bench). |
| **Casimir 5:** Wrong practice clothes vs portrait | **Mended** | Light heather-grey shirt (`#b0b3b0`, line 340) with short sleeves (`wear[0]: .34`, line 363) and bare forearms, matching `casimir-portrait.jpg` without Ambrose's button-down collar (`!o.who.tunic`, line 792). Shown in `casimir-body-after.jpg`, `studio-before-after.jpg`, `stage-before-after.jpg`. |
| **Flat 1 (worst):** 8 stage porters (`07`, `13-elbow-grip-closeup.jpg`, `15-endings-leave-and-remake.jpg`) | **Mended** | All 8 painted in full `ultra` quality at 12.5 Hz via the 2-context WebGL2 `PorterPool`, holding steady 122–124 fps with `0 > 20 ms` across stage rounds alongside `main`'s `exact` clips. Shown in `stage-before-after.jpg`, `stage-elbow-and-leave.jpg`, `stage-r3-steady.jpg`. |
| **Flat 2:** Flat Casimir behind store glass (`07-store-window-flat-casimir.jpg`) | **Painted figure: Mended.** **Pane edge crop: Not mended (untouched file).** | `throughGlass()` in `chapter2-people.js` renders real painted Casimir with 0 extra contexts and no line needed in `chapter2.js` (`studio-before-after.jpg`, bottom right). Raised arm clipping the right/top pane edge in `herring-alone` comes from `there` in untouched `repo/play/src/chapter2-sets.js:30`; exact 1-line fix is in `out/notes.md`. |
| **Flat 3:** Square crowd of 26 (`07-square-flat-vs-painted.jpg`) | **Mended** | Zero-copy painted-hand 2D (`o.hand`, collars, varied hats, subdued evening coats, wash, paper tooth, depth mist). Shown in `square-before-after.jpg`; Berit's plum coat reads clearly. Foreground `0.42` fade is in untouched `chapter2.js:161`, softened by our palette. |
| **Flat 4:** Studio mirror — white dot in Berit's head & Casimir double-outline (`07-studio-mirror-coat.jpg`) | **White dot: Mended.** **Opening overlap: Softened (residual in untouched file).** | Painted 1-context WebGL2 mirror removes Berit's white head dot completely (`studio-before-after.jpg`, middle column). Reflection alpha softened (`0.34`, veil `0.18`); residual overlap at opening comes from `at.casimir` near `X(1000)` in untouched `repo/play/src/chapter2-sets.js:24` (optional 1-line offset in `out/notes.md`). |
| **Ambrose straps:** Back apron straps floating off his back (`02-steps-ambrose-straps.jpg`) | **Mended** | Pulled back strap points onto his shirt back with `on: 1, tol: .08` (`repo/src/figure.js:816`). Shown in `ambrose-straps-before-after.jpg`. Only back / 3/4-back Ambrose stills change; 18/18 Berit & front/side Ambrose stills byte-identical. |
| **Out of scope (untouched per prompt):** Tall stretched heads in fast moves (`carry`) & Berit's coat (`hang()`) | **Left untouched** | Both landed on `main` from other writers (`hang()` coat mends + `world.js`/`company.js` `exact` lines) and stay untouched. |

## Why this was kept

- **One hand everywhere:** Studio, mirror, store glass, square, bench, and stage (wall, `herring-middle`, Oskar's elbow grip, `Restore` canon, and `Leave` spotlights) read as one artist's ink-and-wash world, with zero flat grey cutouts beside painted principals.
- **Berit in the crowd is noticeably easier to find:** Keeping the 26 passers-by in muted cool slate/charcoal/olive-grey coats with a subtle evening veil makes Berit's warm plum coat stand out immediately both while moving (`square-crowd-close`) and when stopped at the tram (`after-r2-31-herring-back-stopped`), while Casimir's silver swept hair and dark coat also read cleanly.
- **Full 120 Hz steadiness at top quality without exceeding WebGL2 context limits:** Stage rounds hold 121–124 fps with **0 frames > 20 ms** in two runs each even alongside `main`'s `exact` clip drawing, while the square holds 123 fps (Round 2) and total WebGL2 contexts stay around 9 (well under Chrome's ~16 limit).

## What each picture shows

- `casimir-heads-before.jpg` — Baseline Casimir (`PEOPLE.berit` recoloured) at `0°`, `±35°`, `±85°` (walked wash top, painted bottom) beside `casimir-portrait.jpg`: pale flat bob, thin faint brows, triangular chest keyhole, dark tunic.
- `casimir-heads-after.jpg` — Final `PEOPLE.casimir` at `0°`, `±35°`, `±85°` beside `casimir-portrait.jpg`: swept silver hair with volume and diagonal waves, thick dark straight brows, hooded eyes, long straight nose, wry composed mouth, subtle forehead/cheek lines, light heather-grey scoop-neck practice tee.
- `casimir-body-before.jpg` — Game-size full body before (Berit ref, Casimir studio and coat): Berit's chest/waist/hip silhouette, dark long sleeves, and slouched posture.
- `casimir-body-after.jpg` — Game-size full body after: masculine square shoulders, lean flat torso, straight waist and narrow hips, short-sleeved light heather-grey practice shirt with bare forearms, upright dancer's carriage barefoot indoors, tailored dark coat and shoes outdoors.
- `studio-before-after.jpg` — Before (top) and after (bottom) for studio standing + mirror, studio dancing + mirror (`before-14-herring-far-side-7` white dot in Berit's reflected head fixed in `after-r2-14-herring-far-side-7`), and store through-glass (flat grey blank-head Casimir replaced by real painted Casimir).
- `square-before-after.jpg` — Before (top) and after (bottom) for crowd moving close-up, crowd stopped at the tram (Berit clearly readable in her plum coat), and Casimir & Berit seated on the bench.
- `stage-before-after.jpg` — Before (top) and after (bottom) for the 8 porters by the wall and dancing in canon beside Casimir, Berit, and Pell.
- `stage-elbow-and-leave.jpg` — Before (Job 1 review figs. 13 and 15, top) and Round 2 after (bottom) for painted Oskar holding Berit's elbow (`herring-elbow`) and all 8 painted porters lined up under the `Leave` spotlights.
- `stage-r3-steady.jpg` — Round 3 merged-with-main stage stills (`herring-middle` count 5, `herring-elbow` count 11, `herring-restored` counts 13 and 19): verifies tight-cropped 12.5 Hz painted porters show zero limb/finger clipping, full ink-and-wash fidelity, and smooth motion beside `exact` Berit and Casimir.
- `ambrose-straps-before-after.jpg` — Before (Job 1 review `02-steps-ambrose-straps.jpg`, top left) and after (matching live steps lean in `c1-shop-r2-bout-laying-out.jpg`, top right; 3 close back/lean angles, bottom left; tide-steps entry `c1-shop-r2-place-tide-steps.jpg`, bottom right).
- `rejected-candidate-a-flat-porters.jpg` — Rejected Candidate A (2D painted-hand porters on stage): still reads as flat geometric cutouts next to painted Casimir, Berit, and Pell.
- `rejected-candidate-b1-uncached-pool.jpg` — Rejected Candidate B1 (uncached 8×/frame WebGL2 porter pool, `stepped: false`): 38.17 fps and stretched hands on Wen during a fast turn.
- `rejected-candidate-a1-2d-multiply.jpg` — Rejected Candidate A1 (2D canvas `multiply` + `ART.wash` + `grain`): 3.26 fps on the square plus early crowd floating heads and porter shoulder notches.

## What is not done

- The 26 crowd passers-by and `OLD_MAN` (cake box) remain on the painted-hand 2D walker path (`o.hand`) rather than 26 WebGL2 renderers (which would exceed context and per-frame budgets); keeping them softer keeps Berit easy to spot.
- Store glass pane framing (`there` in untouched `repo/play/src/chapter2-sets.js:30`, where Casimir's raised arm touches the top-right edge during `herring-alone`) and Casimir's studio opening mark (`at.casimir` in untouched `repo/play/src/chapter2-sets.js:24`, sitting close to the mirror's vanishing centre) were not edited; exact one-line adjustments are documented in `out/notes.md`.
- `mirror()` stays on 1 WebGL2 context without a second `Tint` context (matching the pale green mirror with `#d5dad0` ground and a soft glass veil).
- Studio-only 10 s FPS and the `Remake,shut` ending branch were not run separately; `Leave,shut`, Chapter 1 walktests, and square 10 s FPS were verified on Round 2 (Round 3 did not touch crowd/square code and added only an opt-in `fr.async` guard in `src/figure.js` unused by Chapter 1).
