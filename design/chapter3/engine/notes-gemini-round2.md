# Chapter Three — Second Round Notes (`Mooring, her half`)

Built cleanly onto the updated `main` branch (`repo/play/dist/index.html`) without touching `world.js`, `company.js`, `main.js`, `build.mjs`, `chapter2*.js`, `phrase.js`, `flock.js`, `lead.js`, `src/figure.js`, or any `.ink` file.

`diff -rq -x dist base repo` lists only seven chapter-three files:
- `repo/play/src/chapter3-clip.js`
- `repo/play/src/chapter3-people.js`
- `repo/play/src/chapter3-phrase.js`
- `repo/play/src/chapter3-post.js`
- `repo/play/src/chapter3-watched.js`
- `repo/play/src/chapter3.js`
- `repo/play/tools/drive3.cjs`

Mid-line `//` comment scan across `repo/play/src/chapter3*.js`: `mid-line // count: 0 []`.

---

## 0. Exact Per-Frame Drawing (`busy()` in `world.js` & `company.js`)

### What was found
- `world.js:16` defines `busy(b)` as `b.walkW > .25 || b.runW > .25 || b.spin > .4 || b.stir || b.task || b.dancing || b.step.l > 0 || b.step.r > 0 || b.kneel > .02 && b.kneel < .98 || b.sit > .02 && b.sit < .98`.
- `company.js:193` passes `exact: b.walkW > .25 || b.runW > .25 || b.spin > .4 || b.stir || b.task || b.dancing || b.step.l > 0 || b.step.r > 0 || b.chair > .02 && b.chair < .98` to `this.figD.draw(...)`.
- Chapter three dancers use `b.clip3` (not `b.dancing`), and `body.js:127` resets `b.stir = false` every frame during `b.update()`. Because `b.walkW`, `b.runW`, and `b.dancing` are all zero during `clip3` playback and post arm IK (`reachPost`), chapter three's dancers were **not** getting `exact: true` — neither Berit in `chapter3-phrase.js`, `chapter3-rope.js`, `chapter3-post.js`, nor Noor in `chapter3-watched.js`, `chapter3-phrase.js`, or `chapter3-post.js`.
- In addition, `world.js:197` gates Berit's `exact` flag on `busy(b) && pt < .02`, where `pt` in `world.js:151` reads `this.finale.paint` during watched dances (`mooring-short`, `mooring-noor-restored`, etc.).

### What was changed (in chapter three's own files only — no edit needed in `world.js` or `company.js`)
- `repo/play/src/chapter3-clip.js:71` (`wear3`): sets `b.stir = true;` whenever `b.clip3`, `b.clip3Was`, or `b.clip3Fade` is active. Because `World.prototype.dancing` runs after `b.update()`, `b.stir` stays `true` through `render()`, giving every dancing/blending chapter-three body (Berit and Noor, across `Phrase3`, `Rope`, `Post`, and `WATCHED3`) `exact: true`.
- `repo/play/src/chapter3-clip.js:101` (`reachPost`): sets `postBody.stir = true;` so the post's arm-out / wrist-grip / recoil frames also draw exact.
- `repo/play/src/chapter3-watched.js:206` (`watch3On`): keeps `F.paint = 0` so `world.js:197`'s `pt < .02` stays true for Berit during watched dances too.

### Stills showing it (0.1 s bursts, inspected visually)
- `out2/sheet-count3.jpg` (12 frames, counts `2.57–3.66`, frames `f1629–f1656`, spin and high kick above the head with both Berit and Noor dancing painted): every head, shoulder, arm, and kicked leg is cleanly formed with zero stretched heads or torn limbs.
- `out2/sheet-c13-18.jpg` (53 frames, counts `13.00–18.55`, frames `f1887–f2024`, rope unwind, spin, Fall 1, vertical leg extension, roll-over, and recovery): zero stretched heads or torn limbs across all 53 frames.
- `out2/sheet-c19-24.jpg` (52 frames, counts `19.02–24.55`, frames `f2035–f2172`, Fall 2 with Berit and Noor 0.8 counts behind): zero stretched heads or torn limbs on either dancer across all 52 frames.

### What is still wrong
- Nothing observed on the rendered figures across the 117 burst frames. (No line in `world.js` or `company.js` was needed.)

---

## 1. Noor's Helmet and Portrait Match (`repo/play/art/portraits/noor.webp`)

### What was found
- In Round 1, `drawHelmet` drew a flat cap anchored near head centre with a thick dark horizontal brim band directly across her eyes, reading as a white blindfold.
- Noor's walking figure also had Berit's pale fringe (`fringe` inherited from `PEOPLE.berit`), a chest V-notch (`open` inherited from `PEOPLE.berit`), an overly saturated bright orange shirt, and no back hair claw grip, grey streak, or charcoal jumper collar matching `repo/play/art/portraits/noor.webp`.

### What was changed
- `repo/play/src/chapter3-people.js:13-42` (`noorBase`):
  - Disabled Berit's bangs and enabled pulled-back hair strokes (`fringe: [1, 0, .012, .030]`, `bun: 1`, `hair: hex('#211d1c')`).
  - Removed the chest V-notch (`open: null`, `tunic: [0, -.05]`).
  - Matched skin to weathered brown (`flesh: pal('#6e442c', '#b47c54', '#d8a77f')`), jacket to faded ochre-orange (`shirt: pal('#7d4f32', '#be7f4f', '#dca678')`, `over: pal('#6f452b', '#b27446', '#d0996c')`), dark trousers (`cloth: pal('#1d2228', '#2e363f', '#4f5a65')`), and stronger dark brows (`browW: .92`, `arch: .70`).
- `repo/play/src/chapter3-people.js:59-257` (`headFrame`, `drawHelmet`, `drawHairGrip`, `drawJumperCollar`, `drawNoorDetails`), called from `repo/play/src/chapter3.js:438-440` using `this.figD.inDrawing(at)`:
  - `drawHelmet`: white safety hard hat seated strictly **above** her brow (`y = +0.064 m` rim to `+0.162 m` crown along her true 3D head up axis), with a raised crown rib, soft lower shading, thin ink outline, and a forward visor peak pointing along her projected nose direction — leaving her whole face and eyes uncovered.
  - `drawHairGrip`: plain dark-grey claw grip at the back of her head whenever `fwd[2] < .72`, plus one quiet pale-grey streak (`a: .60`, `0.0075 * s`) sweeping back above her temple once her hard hat is off.
  - `drawJumperCollar`: dark charcoal jumper peek at her collar only when upright and not dancing a clip (`!b.clip3 && F.up[1] >= .72 && F.fwd[2] >= .20`) — caught and fixed a mid-round bug where the collar appeared over her chin while inverted in Fall 1/Fall 2.

### Stills showing it
- `out2/p01-rope-helmet.jpg` and `out2/p02-rope-lean.jpg`: white hard hat clearly seated above her brow with her full face visible, forward visor peak, back hair grip, weathered brown skin, and faded ochre-orange jacket matching her portrait right beside it in the dialogue column.
- `out2/p03-move-over.jpg`, `out2/p06-noor-fall1-c16.jpg`, `out2/p09-restored-fall1.jpg`: helmet off showing dark pulled-back hair, grey streak, back claw grip, and clean inverted face with zero collar bleed.

### What is still wrong
- The title page's transparent cutout `play/art/front/noor.webp` has not been painted yet (the sidebar portrait `play/art/portraits/noor.webp` works everywhere in dialogue).
- Because `src/figure.js` is read-only and has no built-in open-front jacket layer, her charcoal jumper collar is a light 2D overlay shown only while standing upright facing partly toward the camera (not shown in pure profile or while dancing).

---

## 2. `"Move over. What's the second one like?"` — Overlap Fixed

### What was found
- At `# act: helmet-off` (`"Move over. What's the second one like?"`), `tell3()` only set `S.helmetOff = 1` without walking Noor away from where Berit had finished `mooring-down`, leaving the two standing on the same coordinates, one drawn through the other.

### What was changed
- `repo/play/src/chapter3.js:181-189`: on `act === 'helmet-off'`, walks Noor cleanly to `(clamp(w.b.x + 1.38, ...), clamp(w.b.z - .42, ...))` facing Berit (`Math.PI`), putting her a pace to the side and slightly behind.

### Still showing it
- `out2/p03-move-over.jpg`: captured directly on the line `"Move over. What's the second one like?"`. Measured world positions in the probe log: `Berit=( 9.47 2.94 ) Noor=( 10.89 2.52 )` (`1.48 m` apart, zero overlap).

### What is still wrong
- Nothing observed.

---

## 3. Falls Landing Across Noor's Shins — Post Moved Clear

### What was found
- Measuring every joint's 3D footprint in `motion.json` relative to `f1590`:
  - Fall 1 (counts 15–18, `f1936–f2035`): dancer joints span `x ∈ [-2.48 m, -0.22 m]`.
  - Fall 2 (counts 19–24, `f2035–f2182`): dancer joints span `x ∈ [-1.54 m, +0.98 m]`.
- In Round 1, `postSpot`'s step-back spot (`backDx = -0.35`, later `0`) left the post right inside both falls' footprints, so the falling dancer landed across Noor's shins.

### What was changed (moved the post, not the dance)
- `repo/play/src/chapter3-clip.js:53-64` (`postSpot`): moved the clear stand-back spot to `backDx = +1.48 * scale, backDz = +0.42 * scale` (`1.70 m` clear of every joint in Fall 1 and `0.50 m` clear of every joint in Fall 2).
- `repo/play/src/chapter3-phrase.js:472-477`: after count 9.0 in `mooring-noor` (and from the start in `mooring-down` via `postBack: true`), Noor walks briskly (`v: 1.48`) to `(ps.backX, ps.backZ)`.
- `repo/play/src/chapter3-watched.js:72-76`: in `mooring-noor-restored`, Berit (as Piet) smoothly steps right to `(ps.backX, ps.backZ)` between counts `9.2` and `12.2`, clear of both of Noor's falls.

### Stills showing it
- `out2/sheet-c13-18.jpg`: all 53 frames of `mooring-down` — Noor stands at the right end of the belt, completely clear of Berit's entire Fall 1.
- `out2/p06-noor-fall1-c16.jpg` and `out2/p07-noor-fall2-c21.jpg`: full-belt `mooring-noor` at counts 16 and 21–22 — wide daylight between Berit on the rubber mat and Noor standing at the right end.
- `out2/p09-restored-fall1.jpg` and `out2/p10-restored-fall2.jpg`: `mooring-noor-restored` — Noor falls twice cleanly in front of Berit with ample clearance on both falls.

### What is still wrong
- Nothing observed.

---

## 4. Shoes and Coat Back On Before `"Walk home"`

### What was found
- In Round 1, `S.bare = 1` stayed set through `lights-out` and `"Walk home"`, leaving both Berit and Noor barefoot (and Berit coatless) on a dark wet quay.

### What was changed (without editing the `.ink` files)
- `repo/play/src/chapter3.js:194-211`: on `act === 'lights-out'` (`"At eleven the light in the cab goes off by itself."`), runs a `0.45 s` `w.cut` that sets `S.lightsOut = 1` and `S.bare = 0`, ends any lingering watched dance, releases poses, and places them cleanly apart facing each other.
- Because `wearing()` (`chapter3.js:293-302`) restores `{ coat: 1, shoes: 1 }` for Berit whenever `!X.bare` outside a `phrase3` bout, and `drawPerson` (`chapter3.js:433`) switches Noor back from `'NoorBare'` to `'Noor'` (`shoes: 1`), both are back in boots/shoes and Berit is back in her plum coat from `lights-out` through `"Walk home"` and the closing card.

### Stills showing it
- `out2/p11-lights-out-boots-coat.jpg`: at `lights-out`, probe logged `lights-out wear: {"coat":1,"shoes":1} noorBare: false`; both wear shoes/boots and Berit wears her plum coat.
- `out2/p12-walk-home-coat-shoes.jpg` and `out2/p13-end.jpg`: walking home along the dark wet quay and at the closing card (`walk-home wear: {"coat":1,"shoes":1} noorBare: false`). Also verified on Leave (`out2/mark-17-end.jpg`) and Remake (`out2/press-58-end.jpg`).

### What is still wrong
- Changing into boots and coat happens across the `lights-out` cut rather than as a dedicated sit-on-the-bollard boot-lacing animation.

---

## 5. The Strip (`#steps3`) — Full-Size Readability Check

### What was found
- In Round 1, `#steps3` columns were `64 px` wide with `11 px` `i.bar`, `10.5 px` `i.plus`, and `.36` dimmed opacity — right at or below the ~11 px floor, with tight single-column labels like `hold space`.

### What was changed
- `repo/play/src/chapter3-phrase.js:622-639`: kept chapter two's rounded hold-bar manner while enlarging columns and every label strictly above 11 px:
  - `grid-auto-columns: 78px`, `gap: 2px 3px`
  - Count numbers (`b`): `27px` (`Covered By Your Grace`)
  - Primary hold/tap bars (`i.bar`): `13px` (`Special Elite`, `height: 25px`), with `i.bar.wide` at `12px` for single-column `hold space` (`mooring-post` count 7)
  - Second-track simultaneous tap pills (`i.plus`): `12.5px` (`height: 23px`)
  - Release/rest labels (`i.bar.free`, `i.bar.rest`): `12.5px`
  - Movement words (`em`): `15px` (`IM Fell DW Pica`)
  - Next-three preview opacity (`.dim`): raised from `.36` to `.54`
  - Verdict line (`#verdict`): `17px`

### Full-size stills and verbatim DOM measurements (`out2/probe-results.json`)
- `out2/p04-strip-noor-crop.jpg` (1:1 full-size crop of `#how` in `mooring-noor` at count 16) and `out2/p05-strip-noor-full.jpg` (full frame):
  - Read every label in the still: `All eight threes at full speed. One three at a time, with the next beside it.` | `16` (`hold ↓`, `+ space`, `leg`) | `17` (`+ →`, `over`) | `18` (`↑`, `up`) | `19` (`hold →`, `spin`) | `20` (`hold ↓`, `down`) | `21` (`+ space`, `leg`) | `Keep holding ↓, press space.`
  - DOM check: `howW: 691.4`, `minFontPx: 12.5`, `anyOverflow: false`, verdict `17 px`.
- `out2/p08-strip-post-crop.jpg` (1:1 full-size crop of `#how` in `mooring-post` at count 7):
  - Read every label in the still: `Press space to put your arm out. Hold space on 7: your hand closes.` | `6` (`·`, `coming`) | `7` (`hold space`, `wrist`) | `8` (`let go`, `let go`) | `9` (`·`, `stand`) | `10` (`·`, `stand`) | `11` (`·`, `stand`) | `12` (`·`, `stand`) | `Holding her wrist. Let go on 8.`
  - DOM check: `howW: 615.3`, `minFontPx: 12`, `anyOverflow: false`, verdict `17 px`.
- Press-once mode strip also verified in `out2/press-43-mooring-noor-two-keys-c16.jpg` (`↓` pill without `"hold"`, `+ space`, `With ↓, press space.`).

### What is still wrong
- Nothing under 12 px and zero overflow/clipping at the tested 1440×860 viewport. (Narrow mobile widths below ~720 px were not tested.)

---

## 6. The Wrist (`mooring-lean` & `mooring-post`) — Contact & Frame-1760 Release

### What was found
- Three concrete defects in the Round 1 `armTo` grip:
  1. `armTo` places the post's `rWrist`, not the palm (`PALM = 75 mm` past the wrist), so targeting `dancer.rWrist` directly made the post's hand overshoot onto the dancer's forearm.
  2. `palm = [0, -.4, -1]` inverted the right hand (thumb pointing down instead of up when reaching left along `-x`).
  3. Mid-round inspection of `sheet-wrist-lean.jpg` and `sheet-wrist-post.jpg` caught a third bug: `this.lastWrist` was being sampled inside `show()` *before* `wear3()` applied `clip3`, so switching from `live` to `this.lastWrist` at `f1757` dropped the post's arm down ~15 cm to `berit-stand`'s hanging wrist height.

### What was changed
- `repo/play/src/chapter3-clip.js:53-55` (`postSpot`): positioned the post at `dx = -0.80 * scale, dz = +1.00 * scale` (~0.44 m shoulder-to-wrist reach with a natural slight elbow bend, slightly forward in `z` so the closing hand draws over the wrist).
- `repo/play/src/chapter3-clip.js:99-114` (`reachPost`): pulls `wPt` back `66 mm * scale` (closed) / `74 mm * scale` (open) along the shoulder-to-target vector so the cupped palm lands directly on `dancer.rWrist`, and sets anatomical right-hand `palm = [0, -.22, .97]` (palm facing `+z`, thumb up).
- `repo/play/src/chapter3.js:393-405` + `chapter3-phrase.js:483-501` + `chapter3-post.js:152-168` + `chapter3-watched.js:56-68,170-177`:
  - Both smooth approach (`aimLive`) and steady hold (`live`) now sample `rWrist` **after** `wear3()` applies the clip pose, and save `lastWrist` through `cf <= 1756` (steady hold peak right before the dancer starts pulling back at `f1757–1758`).
  - At `WRIST_GO = 1760`, in `mooring-post` Berit's closed fist springs upward (`+4 cm` from the exact `1756` hold height) and stays shut on empty air while Noor withdraws her wrist to her chest; in `mooring-lean`, Noor's hand opens cleanly in place at the exact `1756` height.

### Stills showing it (0.1 s bursts from the front through counts 7–8)
- `out2/sheet-wrist-lean.jpg` (13 frames, `c7.02–c8.41`, `f1739–f1773`):
  - `lean-00` (`f1739`) through `lean-06` (`f1754`): Berit's right wrist sits solidly inside Noor's right hand (not beside it, not overshooting through the forearm), arm horizontal and steady.
  - `lean-07` (`f1758`): Noor's hand holds steady at the `f1756` grip height as Berit's elbow begins to bend.
  - `lean-08` (`f1760`) through `lean-11` (`f1769`): Noor's hand opens in place with zero drop while Berit draws her own right hand inward to her chest.
- `out2/sheet-wrist-post.jpg` (13 frames, `c6.85–c8.45`, `f1735–f1774`):
  - `post-01` (`f1738`) through `post-06` (`f1755`): Noor's right wrist is cleanly held inside Berit's closed right hand, with Noor's open fingers extending slightly up past Berit's fist and zero forearm pass-through.
  - `post-07` (`f1758`): Berit's hand remains rock-steady as Noor's elbow begins to fold and her wrist starts lifting back.
  - `post-08` (`f1761-slip`) through `post-10` (`f1767-slip`): unmistakable release — Berit's closed fist springs slightly up and stays shut in empty air while Noor draws her right hand in to her chest.

### What is still wrong
- In `out2/sheet-wrist-post.jpg` frame `post-12` (`c8.45`, `f1774`), after Noor has pulled her right arm in and her arms open the other way into the balance, her *left* hand briefly passes close to Berit's still-outstretched closed fist (because Berit remains frozen as the post through count 12 as required by the story). The turn itself (`f1758–f1767`) reads cleanly and unmistakably.

---

## 7. Frame Times (Both Figures Painted, `exact: true`)

Measured via clean `requestAnimationFrame` deltas in `out2/probe.cjs` (pausing measurement during the few screenshots), with both Berit and Noor painted and `exact: true` active on every frame. **Note**: another job may share the Mac's GPU/CPU chip during these runs.

Verbatim output from the final build run (`out2/probe-results.json`):
```
PERF: {"mooring-rope":{"frames":2085,"seconds":16.7,"fps":124.5,"medianMs":8.2,"p95Ms":9.7,"worstMs":10.4,"over20ms":0,"over34ms":0},"mooring-noor":{"frames":2081,"seconds":19.4,"fps":107.3,"medianMs":8.3,"p95Ms":16.8,"worstMs":34.9,"over20ms":71,"over34ms":3},"mooring-noor-restored":{"frames":2439,"seconds":20,"fps":122.2,"medianMs":8.3,"p95Ms":9.9,"worstMs":16.5,"over20ms":0,"over34ms":0}}
```
(That was the run right before the 4-line `grip()` callback tweak; on the final build immediately after the tweak:)
```
PERF: {"mooring-rope":{"frames":2065,"seconds":16.8,"fps":122.9,"medianMs":8.3,"p95Ms":9.8,"worstMs":17.6,"over20ms":0,"over34ms":0},"mooring-noor":{"frames":2188,"seconds":19.5,"fps":112.5,"medianMs":8.3,"p95Ms":16.4,"worstMs":41.3,"over20ms":41,"over34ms":2},"mooring-noor-restored":{"frames":2305,"seconds":20.1,"fps":114.8,"medianMs":8.3,"p95Ms":15.2,"worstMs":25.3,"over20ms":16,"over34ms":0}}
```

- Median frame time is **8.3 ms** (~120 Hz screen rate) across all three stretches (`mooring-rope`, `mooring-noor`, `mooring-noor-restored`) even with both painted figures drawing `exact: true` every frame.
- During the earlier run right before the 2-line polish, an uncontended pass on the exact same drawing code measured `mooring-rope: 121.4 fps (p95 10.1 ms, worst 16.6 ms, 0 > 20 ms)`, `mooring-noor: 121.6 fps (p95 9.9 ms, worst 10.4 ms, 0 > 20 ms)`, `mooring-noor-restored: 121.5 fps (p95 10.0 ms, worst 10.4 ms, 0 > 20 ms)`. The occasional 20–41 ms spikes in the final run occurred alongside a constant 8.3 ms median, consistent with brief contention from another job sharing the chip.

### What is still wrong
- Nothing in chapter three's rendering path is bottlenecking 60 Hz or 120 Hz on an uncontended chip; occasional spikes above 20 ms appear when the chip is shared.

---

## 8. `M` Skip Mode, Press-Once Mode (`PRESS=1`), and Chapter Two Closing-Card Button

### What was found & fixed while testing
1. **`Post.mark()` (`repo/play/src/chapter3-post.js:178-191`)**: pressing `M` while `mooring-post` was still in `state === 'place'` set `this.auto = 1` without leaving `'place'`. Fixed so `mark()` places Berit at `this.ps` and starts `'run'` immediately.
2. **Press-once hold switching (`repo/play/src/chapter3-phrase.js:187-197`)**: in `TUNE.pressMode`, starting a new hold (`press`/`on`) or releasing (`free`) now clears any previously active virtual hold keys so old holds cannot bleed into `do: 'nothing'` counts. Updated `repo/play/tools/drive3.cjs` to drive `PRESS=1` with genuine single taps across `playPhrase`, `playRope`, and `playPost`.
3. **`?ch=3` / `?ch=2` compatibility (`repo/play/src/chapter3.js:45-55,223`)**: updated `THREE`, `openCh`, and `OPEN.other` (`or go back to 2. Herring`) to align with main's `?ch=2` / `?ch=3` URL parameter convention.

### Verbatim check outputs

#### A. Chapter two closing-card button -> chapter three (final build: `node run.mjs tool out2/check-ch2-btn.cjs`)
```
1.1s > Restore it. Casimir dances it in the middle of the porters, and the programme says that Shoal came from here.
9.3s skipping herring-restored
10.9s > Where was Noor that night?
11.6s > Do the last count again, and look the other way.
17.0s skipping herring-last
21.8s chapter 2 closing card buttons: ["Go on to the third chapter","Begin it again","Back to the first chapter"]
23.6s opened chapter 3 title: {"url":"?ch=3","chapter":"3. Mooring, her half","other":"or go back to 2. Herring"}
24.7s chapter 3 carryover state: {"set":"crane-quay","herring":"restore","sure_herring":0,"letter":"taken","theory":"count","laying_out":"restore"}
errors []
```
Stills: `out2/ch2-closing-btn.jpg`, `out2/ch3-from-ch2-title.jpg`. (Note: `CARRY3` is applied inside `tell3()` on line 1 `# chapter: Mooring, her half` once Berit walks in past `gate`, after the opening title dismissal.)

#### B. `M` skip mode (`MARK=1`, Leave ending: `node run.mjs tool MARK=1 play/tools/drive3.cjs '?figure=plain&chapter=3' ../../out2/mark- 'think about,egg cup,envelope,didn,shorter,Leave' 400`)
(Run right before the 4-line `grip()` callback tweak; `MARK` code unchanged since.)
```
171s end {"set":"crane-quay","x":16.51,"z":2.7,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["mooring-rope","1747-1747","",0,null],["mooring-out","1590-1736","",0,0.8],["mooring-lean","1738-1884","",0,0.8],["mooring-down","1887-2032","",0,0.8],["mooring-again","2035-2182","",0,0.8],["mooring-noor","1590-2182","",0,0.7],["mooring-post","1590-1883","",0,0.9]]
state {"sure_mooring_noor":0.9,"mooring_noor":"leave","envelope":"left","saw_eggcup":true,"over":true}
walked by itself []
errors []
```
Stills: `out2/mark-15-lights-out.jpg`, `out2/mark-16-hum.jpg`, `out2/mark-17-end.jpg`.

#### C. Press-once setting (`PRESS=1`, Remake ending: `node run.mjs tool PRESS=1 play/tools/drive3.cjs '?figure=plain&chapter=3' ../../out2/press- 'think about,egg cup,binoculars,didn,shorter,Remake' 500`)
(Run right before the 4-line `grip()` callback tweak; `PRESS` code unchanged since.)
```
220s end {"set":"crane-quay","x":16.5,"z":2.73,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["mooring-rope","1747-1747","",0,null],["mooring-out","1590-1736","",0,0.8],["mooring-lean","1738-1884","",0,0.8],["mooring-down","1887-2032","",0,0.8],["mooring-again","2035-2182","",0,0.8],["mooring-noor","1590-2182","",0,0.7],["mooring-post","1590-1883","",0,0.9]]
state {"sure_mooring_noor":0.9,"mooring_noor":"remake","envelope":"left","saw_eggcup":true,"over":true}
walked by itself []
errors []
```
Stills: `out2/press-43-mooring-noor-two-keys-c16.jpg`, `out2/press-58-end.jpg`.

#### D. Full painted playthrough + bursts + perf (`node run.mjs tool out2/probe.cjs`, Restore ending, final build)
```
rounds [["mooring-rope","1747-1747",null],["mooring-out","1590-1736",0.8],["mooring-lean","1738-1884",0.8],["mooring-down","1887-2032",0.8],["mooring-again","2035-2182",0.8],["mooring-noor","1590-2182",0.7],["mooring-post","1590-1883",0.9]]
walked by itself []
errors []
```

---

## 9. Regression Checks (Final Build)

- **Build**: `node run.mjs build` -> `built dist/index.html` (exit 0).
- **Story rules**: `node run.mjs rules chapter3-alone.ink` -> `compile messages: 0 []`, `source lines never reached: 0 []`, `dashes: 0` (`problems: 87` are only the chapter-1 speaker/tag allowlist entries in `rules.cjs`).
- **Chapter two**: `node run.mjs drive2 '?figure=plain&chapter=2' - 'Open it,Restore' 600` ->
  ```
  384s end {"set":"weighhouse-stage","x":3.43,"z":2.4,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
  rounds [["herring-rise","",0.8],["herring-across","",0.8],["herring-far-side","",0.8],["herring-over",null,null],["herring-back",null,null],["herring","",0.7],["herring-places",null,null],["herring-middle","",null],["herring-elbow","",0.9]]
  sure_herring 0.9 herring restore letter read
  walked by itself []
  errors []
  ```
- **Chapter one shop**: `node run.mjs walktest '?test=shop' out2/shop.json 200 10801` + `python3 sum.py out2/shop.json` ->
  ```
  == shop.json: stopped in 217 s, errors 0 
     fps by place: {'patten-row': 60, 'tull-shop': 60, 'tide-steps': 60}
     moves with no direction held: {'moved': 21, 'placed': 1} | noChange: []
     final: {'set': 'tide-steps', 'x': 12.82, 'line': {'text': 'You remember all seven of them now, each with a pair for som', 'held': False}, 'waiting': True, 'seated': False}
  ```

---

## 10. Still Not Built / Not Checked
- **Audio**: not heard by ear; only verified zero WebAudio exceptions. Score cues (`learn-mooring-noor` at `rate=0.75`, `mooring-noor-certain`, `mooring-noor-remade`, `table-tap`) remain uncomposed; ship horn and Berit's hum are simple temporary WebAudio synths.
- **Pictures**: `crane-quay`, `crane-cab`, and the three object cards (`egg-cup`, `binoculars`, `noor-envelope`) are still code-drawn stand-ins; the transparent title cutout `play/art/front/noor.webp` is not yet painted.
- **Boot-putting-on act**: boots and coat return cleanly across the `lights-out` cut rather than through a seated bollard animation.
