# Marking (Chapter One): Faces and Near-View Sharpness Report

Viewport for all captures and measurements: `1440x860` CSS pixels, `deviceScaleFactor: 2` (`stage` canvas `2102x1720` device pixels). GPU: Apple M2 Max (`ANGLE (Apple, ANGLE Metal Renderer: Apple M2 Max, Unspecified Version)`), renderer quality `3` (`ultra`, `880` guide rows). Painted figures throughout (never `&figure=plain`).

**Sound:** Nobody listened to the sound.

---

## 1. Numbers Before and After

The hypothesis to check was whether a figure canvas sized from the wide view (`base = Math.min(1500, round(S * TUNE.zoom * 2.45 * d / 16) * 16)`) is blown up when `world.zoom` moves in.

It is true at four of the close moments, and false at the others:
- Because `TUNE.zoom` is `1.45` and `HIGH` is `2.45 m`, any scene whose near zoom stays at or below `1.45` and does not hit the `1500 px` cap is already oversampled in the wide view (shop watched `1.18x`, shop decision `1.18x–1.31x`, stage counts 12 and 20 at `1.18x`, shop wide `1.00x`).
- Where `world.zoom` exceeds `1.45` (`04-lean` at `1.7825`, `05-steps-count` at `1.6755`, `07b-stage-restore-c6` at `1.4635`), or where the `1500 px` cap clips the base size (`01-tram-seated` and `02-tram-hands` at `zoom = 1.2984`, `S = 260.03`), the figure's picture was indeed smaller than its drawn size on screen (`1.01x` to `1.23x` enlargement at `1440x860`, and up to `1.43x` on the tram at `1728x1117`).
- In addition, `features()` in `src/figure.js` hid fine face marks (`under`, `frown`, nostril wing `E(39)`) whenever the renderer's `0.25 m` head measure in figure pixels was `<= 190 px`. Before this change, that measure peaked at `153.1 px`, so those near-view strokes **never drew anywhere in the game**.

How a room picture is kept behind the figures (`play/src/world.js` line 26, `play/README.md`):
- Each room's ground and line sheets are drawn into a cached `back` layer at scale `fine = clamp((G.px || 0) / S, d, d * 2)`.
- Because the source sheets (`2000x1125` px) have `px/m` between `142.86` (`quay`) and `269.4` (`tull-shop`), `G.px / S` is near `1.0`, so `fine` clamps to `d = 2.0` on every set here (`backPxPerM = 2 * S`).
- When `world.zoom` moves in, the `back` layer is enlarged by `world.zoom` (`1.18x–1.78x` from `back` to screen), and the underlying `2000x1125` room painting is enlarged `1.92x–3.54x` from source art to screen.

### Per-moment measurements (`1440x860`, `d = 2`)

Head pixel counts are shown for the `0.25 m` skull measure used by `features()` (`h25`), followed in parentheses by the figure's own head height (`0.23 m` Berit/Child, `0.26 m` Ambrose). Enlargement is `screenPxPerM / figPxPerM` (values `> 1.00x` mean the figure canvas is upscaled onto the screen).

| Moment (`set`) | `zoom` (`Z`) | `world.S` | Person | `V.S` | Canvas before (`W×H`) | Head fig px before `h25` (own) | Head screen px `h25` (own) | Enl. before | Canvas after (`W×H`) | Head fig px after `h25` (own) | Enl. after | Room art (`src px/m`, `fine`) | Room enl. (`back→scr` / `src→scr`) |
|---|---|---|---|---:|---|---:|---:|---:|---|---:|---:|---|---|
| `01-tram-seated` (`tram-nine`) | `1.2984` (`1.2984`) | `260.03` | Berit | `260.03` | `1776×1500` | `153.1` (`140.8`) | `168.8` (`155.3`) | **1.103×** | `2128×1792` | `182.9` (`168.2`) | `0.923×` | `tram-nine` (`205`, `2`) | `1.298×` / `3.294×` |
| `01-tram-seated` (`tram-nine`) | `1.2984` (`1.2984`) | `260.03` | Child | `260.03` | `1776×1500` | `153.1` (`140.8`) | `168.8` (`155.3`) | **1.103×** | `2128×1792` | `182.9` (`168.2`) | `0.923×` | same | same |
| `02-tram-hands` (`tram-nine`) | `1.2984` (`1.2984`) | `260.03` | Berit | `260.03` | `1776×1500` | `153.1` (`140.8`) | `168.8` (`155.3`) | **1.103×** | `2128×1792` | `182.9` (`168.2`) | `0.923×` | same | same |
| `02-tram-hands` (`tram-nine`) | `1.2984` (`1.2984`) | `260.03` | Child | `260.03` | `1776×1500` | `153.1` (`140.8`) | `168.8` (`155.3`) | **1.103×** | `2128×1792` | `182.9` (`168.2`) | `0.923×` | same | same |
| `03-shop-watched` (`tull-shop`) | `1.1803` (`1.02`) | `259.04` | Berit | `231.44` | `1776×1500` | `153.1` (`140.8`) | `136.6` (`125.7`) | `0.892×` | `1776×1500` | `153.1` (`140.8`) | `0.892×` | `tull-shop` (`269.4`, `2`) | `1.180×` / `2.270×` |
| `03-shop-watched` (`tull-shop`) | `1.1803` (`1.02`) | `259.04` | Ambrose | `202.32` | `1712×1440` | `146.9` (`152.8`) | `119.4` (`124.2`) | `0.813×` | `1712×1440` | `146.9` (`152.8`) | `0.813×` | same | same |
| `04-lean` (`tide-steps`) | `1.7825` (`1.45`) | `141.90` | Berit | `141.90` | `1200×1008` | `102.9` (`94.6`) | `126.5` (`116.4`) | **1.230×** | `1520×1280` | `130.6` (`120.2`) | `0.968×` | `quay` (`142.86`, `2`) | `1.783×` / `3.541×` |
| `04-lean` (`tide-steps`) | `1.7825` (`1.45`) | `141.90` | Ambrose | `141.90` | `1200×1008` | `102.9` (`107.0`) | `126.5` (`131.5`) | **1.230×** | `1520×1280` | `130.6` (`135.8`) | `0.968×` | same | same |
| `05-steps-count` (`tide-steps`) | `1.6755` (`1.45`) | `141.90` | Berit | `141.90` | `1200×1008` | `102.9` (`94.6`) | `118.9` (`109.4`) | **1.156×** | `1520×1280` | `130.6` (`120.2`) | `0.910×` | `quay` (`142.86`, `2`) | `1.675×` / `3.328×` |
| `05-steps-count` (`tide-steps`) | `1.6755` (`1.45`) | `141.90` | Ambrose | `141.90` | `1200×1008` | `102.9` (`107.0`) | `118.9` (`123.6`) | **1.156×** | `1520×1280` | `130.6` (`135.8`) | `0.910×` | same | same |
| `06a-shop-decision` (`tull-shop`) | `1.1802` (`1.02`) | `259.04` | Berit | `231.44` | `1776×1500` | `153.1` (`140.8`) | `136.6` (`125.6`) | `0.892×` | `1776×1500` | `153.1` (`140.8`) | `0.892×` | `tull-shop` (`269.4`, `2`) | `1.180×` / `2.270×` |
| `06a-shop-decision` (`tull-shop`) | `1.1802` (`1.02`) | `259.04` | Ambrose | `209.54` | `1760×1488` | `151.8` (`157.9`) | `123.7` (`128.6`) | `0.814×` | `1760×1488` | `151.8` (`157.9`) | `0.814×` | same | same |
| `06b-shop-decision-near` (`tull-shop`) | `1.3112` (`1.02`) | `259.04` | Berit | `231.44` | `1776×1500` | `153.1` (`140.8`) | `151.7` (`139.6`) | `0.991×` | `1776×1500` | `153.1` (`140.8`) | `0.991×` | `tull-shop` (`269.4`, `2`) | `1.311×` / `2.521×` |
| `06b-shop-decision-near` (`tull-shop`) | `1.3112` (`1.02`) | `259.04` | Ambrose | `209.54` | `1760×1488` | `151.8` (`157.9`) | `137.4` (`142.9`) | `0.905×` | `1760×1488` | `151.8` (`157.9`) | `0.905×` | same | same |
| `07a-stage-watch-before` (`weighhouse-stage`) | `1.0000` (`1.1905`) | `172.84` | Berit | `172.84` | `1456×1232` | `125.7` (`115.7`) | `86.4` (`79.5`) | `0.687×` | `1456×1232` | `125.7` (`115.7`) | `0.687×` | `stage` (`165`, `2`) | `1.000×` / `2.095×` |
| `07a-stage-watch-before` (`weighhouse-stage`) | `1.0000` (`1.1905`) | `172.84` | Ambrose | `164.85` | `1376×1168` | `119.2` (`124.0`) | `82.4` (`85.7`) | `0.692×` | `1376×1168` | `119.2` (`124.0`) | `0.692×` | same | same |
| `07b-stage-restore-c6` (`weighhouse-stage`) | `1.4635` (`1.1905`) | `172.84` | Berit | `172.84` | `1456×1232` | `125.7` (`115.7`) | `126.5` (`116.4`) | **1.006×** | `1520×1280` | `130.6` (`120.2`) | `0.968×` | `stage` (`165`, `2`) | `1.463×` / `3.066×` |
| `07b-stage-restore-c6` (`weighhouse-stage`) | `1.4635` (`1.1905`) | `172.84` | Ambrose | `164.79` | `1376×1168` | `119.2` (`124.0`) | `120.6` (`125.4`) | **1.012×** | `1520×1280` | `130.6` (`135.8`) | `0.923×` | same | same |
| `07c-stage-restore-c12` (`weighhouse-stage`) | `1.1812` (`1.1905`) | `172.84` | Berit | `172.84` | `1456×1232` | `125.7` (`115.7`) | `102.1` (`93.9`) | `0.812×` | `1520×1280` | `130.6` (`120.2`) | `0.782×` | `stage` (`165`, `2`) | `1.181×` / `2.475×` |
| `07c-stage-restore-c12` (`weighhouse-stage`) | `1.1812` (`1.1905`) | `172.84` | Ambrose | `164.79` | `1376×1168` | `119.2` (`124.0`) | `97.3` (`101.2`) | `0.817×` | `1376×1168` | `119.2` (`124.0`) | `0.817×` | same | same |
| `07d-stage-restore-c20` (`weighhouse-stage`) | `1.1812` (`1.1905`) | `172.84` | Berit | `172.84` | `1456×1232` | `125.7` (`115.7`) | `102.1` (`93.9`) | `0.812×` | `1520×1280` | `130.6` (`120.2`) | `0.782×` | `stage` (`165`, `2`) | `1.181×` / `2.475×` |
| `07d-stage-restore-c20` (`weighhouse-stage`) | `1.1812` (`1.1905`) | `172.84` | Ambrose | `164.79` | `1376×1168` | `119.2` (`124.0`) | `97.3` (`101.2`) | `0.817×` | `1376×1168` | `119.2` (`124.0`) | `0.817×` | same | same |
| `08-shop-wide` (`tull-shop`) | `1.0000` (`1.02`) | `259.04` | Berit | `231.44` | `1776×1500` | `153.1` (`140.8`) | `115.7` (`106.5`) | `0.756×` | `1776×1500` | `153.1` (`140.8`) | `0.756×` | `tull-shop` (`269.4`, `2`) | `1.000×` / `1.923×` |
| `08-shop-wide` (`tull-shop`) | `1.0000` (`1.02`) | `259.04` | Ambrose | `209.54` | `1760×1488` | `151.8` (`157.9`) | `104.8` (`109.0`) | `0.690×` | `1760×1488` | `151.8` (`157.9`) | `0.690×` | same | same |

---

## 2. What Read Wrong in the Faces Before (Worst First)

**Portrait test (before):** Covering hair, beard, and clothes with a hand, a player could **not** reliably tell Berit from Ambrose or match either to `design/portraits/berit.jpg` and `design/portraits/ambrose.jpg`. In profile, Berit had no mouth and her right brow was eaten by hair; Ambrose's eye was a heavy dark blot with no mouth or moustache; in 3/4 view, Ambrose had oversized dark eyes and a cartoon `=` double mouth.

**Issues found in `before/` crops (worst first):**

1. **Berit's mouth vanished completely in profile.**
   - Crops: `before/01-tram-seated-berit-3x.png`, `before/02-tram-hands-berit-3x.png`, `before/04-lean-berit-3x.png`, `before/05-steps-count-berit-3x.png`, `before/07b-stage-restore-c6-berit-3x.png`.
   - Cause: In `features()`, the profile mouth branch (`fc <= .45`) placed points at `z = .0925/.0890/.0830`, which sat in empty air in front of the head SDF surface (`z ≈ .084` at `y = -.050`). Because `line3()` had `on: 1`, `seen()` rejected every point over `alpha = 0` background.
2. **Berit's right brow was swallowed by her fringe whenever she faced right.**
   - Crops: `before/05-steps-count-berit-3x.png`, `before/07b-stage-restore-c6-berit-3x.png`, `before/03-shop-watched-berit-3x.png`, `before/06a-shop-decision-berit-3x.png`, `before/08-shop-wide-berit-3x.png`.
   - Cause: `PEOPLE.berit.fringe` (`[.046, .30, .004, .034]`) dropped the hair cap to `y ≈ .031–.037` across her right brow (`x < 0`), colliding with her brow at `y = .0285`.
3. **Ambrose's eye and upper lid merged into a thick dark squint blot in profile and looked heavy in 3/4.**
   - Crops: `before/05-steps-count-ambrose-3x.png`, `before/07b-stage-restore-c6-ambrose-3x.png`, `before/03-shop-watched-ambrose-3x.png`, `before/07c-stage-restore-c12-ambrose-3x.png`, `before/07d-stage-restore-c20-ambrose-3x.png`, `before/06a-shop-decision-ambrose-3x.png`.
   - Cause: `PEOPLE.ambrose.line = 1.35` multiplied `wl` in `strokesFor()`, making Ambrose's face pen 35% heavier than Berit's so his lid (`lid: .6`) fused into his iris.
4. **Ambrose had a harsh `=` double mouth in 3/4 view and no mouth or moustache in profile.**
   - Crops: `before/06a-shop-decision-ambrose-3x.png`, `before/06b-shop-decision-near-ambrose-3x.png`, `before/08-shop-wide-ambrose-3x.png` (double `=` mouth); `before/03-shop-watched-ambrose-3x.png`, `before/05-steps-count-ambrose-3x.png`, `before/07b-stage-restore-c6-ambrose-3x.png` (vanished moustache and mouth).
   - Cause: Line 694 drew a second dark horizontal chin line (`fa.tache ? .5 : .38`) right below the mouth, and the moustache used forward normal `F` and `z = .0985`, which culled and missed the surface in profile.
5. **Near-view face detail (`under`, `frown`, nostril wing) never turned on anywhere in the game.**
   - Crops: all `before/*-3x.png` crops (even `before/01-tram-seated-berit-3x.png` and `before/06a-shop-decision-ambrose-3x.png`).
   - Cause: The `near` threshold in `features()` checked `headFigPx25 > 190`, while the largest head in figure pixels before our mend was `153.1 px`. Neither Berit's quiet under-eye line and inter-brow furrow nor Ambrose's pronounced under-eye bags (`ambrose.jpg`) or nostril shadow ever appeared.
6. **Upscaled softness in the close moments (`1.10x–1.23x`).**
   - Crops: `before/04-lean-berit-3x.png` (`1.230×`), `before/05-steps-count-berit-3x.png` and `before/05-steps-count-ambrose-3x.png` (`1.156×`), `before/01-tram-seated-berit-3x.png` and `before/02-tram-hands-berit-3x.png` (`1.103×`), `before/07b-stage-restore-c6-berit-3x.png` and `before/07b-stage-restore-c6-ambrose-3x.png` (`1.006×–1.012×`).
7. **Portrait proportions mismatch (eyes, brows, age).**
   - Crops: `before/06a-shop-decision-ambrose-3x.png`, `before/08-shop-wide-ambrose-3x.png`, `before/01-tram-seated-berit-3x.png`.
   - Berit's brow was too flat (`browW: .68`, weak arch) and iris too large (`0.0054`) compared to `berit.jpg`'s fine dark arched brow and steady open almond eye. Ambrose's brows were too high and washed out (`pale: [.50, .42, .36]`), his eyes too high-arched (`arch: .7`) for `ambrose.jpg`'s heavy low warm-grey brows and tired hooded eyes, and his forehead and cheek beard lacked quiet age texture.

**Pose issues (not in `figure.js` or `drawn.js`, deliberately left untouched):**
- `04-lean-ambrose-3x.png`: Ambrose is turned away (`headDir z = -0.431`, bowed `-0.712`); his back/side of head is shown by the lean pose.
- `06b-shop-decision-near-berit-3x.png`: Berit turns into the counter toward Ambrose (`headDir z = -0.690`); face is turned away.
- `07a-stage-watch-before-berit-3x.png`: Berit stands facing upstage (`headDir z = -0.861`).
- `07c-stage-restore-c12-berit-3x.png`: Berit is folded face-down on the floor (`clipPose`, `headDir = [0.088, -0.631, -0.771]`).
- `07d-stage-restore-c20-berit-3x.png`: Berit looks away across the stage (`headDir z = -0.452`).
- `02-tram-hands-berit-3x.png`: Berit's steep downward pitch (`headDir y = -0.783`) is the hands-watching pose on the tram.

**Portrait test (after):** Covering hair, beard, and clothes on `after/06a-shop-decision-ambrose-3x.png`, `after/08-shop-wide-ambrose-3x.png`, `after/05-steps-count-ambrose-3x.png`, `after/01-tram-seated-berit-3x.png`, `after/03-shop-watched-berit-3x.png`, and `after/06a-shop-decision-berit-3x.png`, the two faces now separate cleanly: Berit reads as the younger woman with fine dark arched brows, bright open almond eyes, quiet under-eye line, nostril wing, and composed closed mouth; Ambrose reads as the older man with heavy low warm-grey brows, deep-set hooded eyes, pronounced under-eye bags, quiet forehead/inter-brow crease, broad nose shadow, and a single mouth shadow under his silver moustache.

---

## 3. What Changed

Only `play/src/drawn.js` and `src/figure.js` were modified (plus rebuilding `play/dist/app.js` via `node build.mjs`).

### 3.1 `play/src/drawn.js` — `Drawn.draw()`

**Old:**
```js
const S = V.S, px = Math.min(1500, Math.round(S * TUNE.zoom * HIGH * Math.max(1.6, Math.min(2, devicePixelRatio || 1)) / 16) * 16), w = Math.round(px * WIDE / HIGH / 16) * 16; this.R.resize(w, px);
```

**New:**
```js
const S = V.S, d = Math.max(1.6, Math.min(2, devicePixelRatio || 1)), base = Math.min(1500, Math.round(S * TUNE.zoom * HIGH * d / 16) * 16), z = globalThis.MARKING?.world?.zoom || 1, cap = 2304;
let px = base; if (z > 1.03) { const need = S * z * HIGH * d; if (this.lastS && Math.abs(S - this.lastS) > S * .04) this.nearPx = 0; if (need > (this.nearPx || base)) this.nearPx = Math.min(cap, Math.ceil(need / 256) * 256); else if (this.nearPx && need < this.nearPx - 320) this.nearPx = need > base ? Math.min(cap, Math.ceil(need / 256) * 256) : 0; px = Math.max(base, this.nearPx || 0); } else this.nearPx = 0; /* when the view moves in, keep the figure's picture at least as fine as it is shown on screen, stepping in 256 px jumps with hysteresis so the canvas is not resized every frame */
this.lastS = S; const w = Math.round(px * WIDE / HIGH / 16) * 16; this.R.resize(w, px);
```

**Why:** Keeps the figure canvas at least as fine as screen pixels whenever `world.zoom > 1.03`, stepping in `256 px` increments up to `cap = 2304` (which holds `<= 1.0x` enlargement even on the tram at `1728x1117` @ 2x) with `320 px` downward hysteresis and a `> 4%` `S`-change reset so window resizes adapt immediately without resizing every frame during zoom eases.

**Wide-view invariance proof (`drawn.js`-only change, `wide-hashes.json`):**
With `src/figure.js` unchanged and the world frozen at identical poses and timestamps across five wide-view moments (`zoom = 1.0`), SHA-256 hashes of the stage canvas (`toDataURL`) were **bit-for-bit identical in 5 of 5 moments**:
- `1-patten-row-start` (`figB 1008×848`): `4ce15b765c7c48b0` === `4ce15b765c7c48b0`
- `2-patten-row-mid` (`figB 1008×848`): `9555c03fece017fa` === `9555c03fece017fa`
- `3-tull-shop-entry` (`figB 1776×1500`, `figA 1760×1488`): `6f2dd8b897acdb59` === `6f2dd8b897acdb59`
- `4-tull-shop-by-bench` (`figB 1776×1500`, `figA 1760×1488`): `6eeef66b6a1fd274` === `6eeef66b6a1fd274`
- `5-weighhouse-stage-wide` (`figB 1456×1232`, `figA 1424×1200`): `e55e590d7425f991` === `e55e590d7425f991`

### 3.2 `src/figure.js` — `FACE`, `FRINGE`, `PEOPLE`, `features()`, and `strokesFor()`

1. **`FACE` and `FRINGE` (top-level constants):**
   - Old `FACE`: `iris:.0052,gaze:[0,0],mouth:[[-.020,-.050,.083],[-.003,-.0475,.091],[.021,-.051,.083]]`
   - New `FACE`: `iris:.0050,gaze:[0,0],mouth:[[-.020,-.050,.076],[-.003,-.0485,.082],[.020,-.050,.076]]`
   - Old `FRINGE`: 4 strands ending at `y = .040/.044` and wrapping low over the right side (`[-.084,.040,-.004]`).
   - New `FRINGE`: 3 tighter strands lifted clear of the brow (`y = .048/.050`) and stopping above the right temple.
   - Why: Seats default mouth points on the face SDF skin surface and keeps fringe strokes off Berit's right eyebrow.

2. **`PEOPLE.berit` (`fringe`, `face`):**
   - Old: `fringe:[.046,.30,.004,.034],temple:1.3,face:{brow:[[.013,.0245,.087],[.031,.0285,.080],[.051,.0235,.059]],browW:.68,iris:.0054,gaze:[-.0015,-.0008],mouth:[[-.021,-.0512,.082],[-.002,-.0490,.091],[.0215,-.0488,.0825],[.0250,-.0470,.0795]],under:.4,frown:.35}`
   - New: `fringe:[.051,.16,.012,.036],temple:1.3,face:{brow:[[.013,.0235,.087],[.033,.0300,.079],[.051,.0235,.060]],browW:.56,arch:1.08,lid:.58,iris:.0047,gaze:[-.0012,-.0006],mouth:[[-.021,-.0498,.075],[-.002,-.0488,.0815],[.020,-.0490,.076],[.0235,-.0478,.073]],under:.42,frown:.34}`
   - Why: Lifts the fringe slightly above her right brow so both brows stay visible when facing right; refines her brow to a finer dark arch, opens her eye (`arch: 1.08`, crisp iris `0.0047`), and pulls her 3/4 mouth onto the skin surface.

3. **`PEOPLE.ambrose` (`face`):**
   - Old: `face:{brow:[[.012,.0250,.088],[.030,.0265,.082],[.053,.0170,.057]],browW:1.0,pale:[.50,.42,.36],arch:.7,lid:.6,iris:.0044,gaze:[0,-.0012],under:.35,tache:1}`
   - New: `face:{brow:[[.010,.0195,.088],[.029,.0225,.082],[.052,.0145,.058]],browW:1.08,pale:[.44,.36,.30],arch:.55,lid:.58,iris:.0042,gaze:[0,-.0010],under:.54,frown:.32,tache:1}`
   - Why: Lowers and warms his heavy brows, flattens his upper lid (`arch: .55`) for his hooded eyes, deepens his under-eye crease (`under: .54`), and adds a quiet inter-brow furrow (`frown: .32`) matching `ambrose.jpg`.

4. **`features()` (lines 688–706):**
   - **Near threshold:** `> 190` → `> 120` so near-view details (`under`, `frown`, nostril wing, Ambrose's forehead line) actually draw whenever the head is `> 120 px` in figure pixels.
   - **Face pen normalisation:** Added `fw = 1 / Math.max(1, o.who.line)` and tapered pressure `tap = u => .72 + .28 * Math.sin(u * Math.PI)` on brows, lids, under-eye creases, and mouth. Prevents Ambrose's thicker body outline (`line: 1.35`) from bloating his eye/mouth strokes into a blot.
   - **Upper lid outer droop:** `-.004 * (1 - fa.arch)` → `-.007 * (1 - fa.arch)` so Ambrose's hooded outer lid follows `ambrose.jpg`.
   - **Under-eye crease (`E(103+s)`):** Repositioned from `x=.029..0445` to `x=.020..043, y=-.0075..-.0098` with finer `0.36*fw` tapered stroke so it cradles the lower lid naturally.
   - **Nose bridge (`E(36)`) & nostril wing (`E(39)`):** Bridge threshold raised `fc > .7` → `fc > .62` (with slightly tighter points `z=.092..101`, `0.46*fw`) so 3/4 views get clean nose definition without double-outlining Berit at `fc = 0.52`. Nostril wing changed from normal `F` to `nM` (`0.40*fw`, pressure `.54`) so the nostril shadow reads in both profile and 3/4 views.
   - **Mouth & moustache (`E(37)`, `E(38)`):**
     - Profile Berit mouth pulled onto the skin surface (`z = .0820, .0775, .0695`, `x = .002..025`, `0.56*fw`, `press: tap`), restoring her mouth in every profile view.
     - Ambrose moustache moved onto the beard surface (`z = .0925, .0890, .0805`, `x = .002..026`) using per-side normal `nrm(add(F, head.L, s * .75))`, `1.0*fw`, `c: soft(.80)` so it stays visible in profile; added a profile mouth shadow (`fc <= .45`); suppressed the second dark chin line `E(38)` when `fa.tache` is set (`if (!fa.tache)`), removing the `=` double mouth.
   - **Forehead crease, cheek-beard, and brushed-back hair:** Added one subtle forehead crease (`E(107)`, `0.34*fw`, `c: soft(.48)`) for `fa.tache` when `near`, two faint cheek-beard strokes per side (`E(54..57)`, tested on beard pixels `mt === 2`), and one brushed-back hair stroke per side (`E(43±1)`, tested on hair pixels `mt === 2`).
   - **Fringe strokes (`E(50+i)`):** Reduced from `0.5` / `soft(1.45)+.05` / `.7` to `0.45*fw` / `soft(1.26)` / `.55` so highlight marks stay restrained.

5. **`strokesFor()` (`lk === 0` face pen weight):**
   - Old: `features(o,{...S,c:dk,w:2.7*wl},...)`
   - New: `features(o,{...S,c:dk,w:2.6*wl},...)`
   - Why: Slight sharpening of the overall face pen weight once figures render at full near-view resolution.

---

## 4. Frame Rate Before and After (Turn About) and Drawing Cost

**Screen and background load:**
- Screen measured by `requestAnimationFrame` timestamps: **120 Hz** (median rAF gap `7.8–8.3 ms`). Late-frame threshold: **`> 12.5 ms`** (the 60 Hz threshold **`> 25 ms`** is also shown).
- `rAF` stalls (`> 500 ms`): **0** across all six scenarios.
- `pgrep -fl "Google Chrome --headless"` right before the timed stretch showed one other session running: PID `97247` (`Google Chrome --headless=new --remote-debugging-port=9963 --user-data-dir=.../marking-walk-test-9963`). Right after the six stretches finished, `pgrep` returned `none`.

Each scenario flipped `globalThis.__DRAWN_NEW = globalThis.__FACE_NEW` between `old` and `new` every `2.4–5.0 s` in the same page (6 alternating slices for 5 scenarios; 4 slices for `shop-watched` which runs ~11 s). Because each synthetic flip forces a canvas resize on the flip frame (which does not repeat during steady play), the table reports **steady-state** frames (`sinceFlip >= 2`) and **all** frames (including the 1–2 flip-resize frames) side by side.

### Turn-about frame timing (`1440x860`, `d = 2`, 120 Hz screen, late `> 12.5 ms`)

| Scenario (duration) | Mode | Canvas `H` (`B` / `A` or `D`) | Steady frames | Steady late `>12.5 ms` (%) | Steady `>25 ms` | Med / p95 / max (ms) | All late (incl. flip) | Flip-frame max (ms) |
|---|---|---|---:|---:|---:|---|---:|---:|
| `shop-walk` (30 s, wide) | OLD | `1500` / `1488` | `1852` | `1` (`0.05%`) | `0` | `8.3 / 9.0 / 16.6` | `3` | `24.5` |
| `shop-walk` (30 s, wide) | NEW | `1500` / `1488` | `1831` | `6` (`0.33%`) | `0` | `8.3 / 9.2 / 16.7` | `6` | `9.3` |
| `tram-hands` (24 s, `1.30×`) | OLD | `1500` / `1500` | `1530` | `0` (`0.00%`) | `0` | `8.1 / 8.8 / 10.5` | `3` | `24.9` |
| `tram-hands` (24 s, `1.30×`) | NEW | `1792` / `1792` | `1520` | `14` (`0.92%`) | `0` | `8.1 / 8.9 / 24.3` | `17` | `33.2` |
| `lean` (18 s, `1.78×`) | OLD | `1008` / `1008` | `1136` | `2` (`0.18%`) | `0` | `8.2 / 8.7 / 16.7` | `5` | `24.8` |
| `lean` (18 s, `1.78×`) | NEW | `1280` / `1280` | `1144` | `4` (`0.35%`) | `0` | `8.2 / 8.7 / 16.7` | `7` | `25.4` |
| `steps-count` (24 s, `1.68×`) | OLD | `1008` / `1008` | `1572` | `1` (`0.06%`) | `0` | `7.9 / 8.7 / 14.1` | `4` | `24.4` |
| `steps-count` (24 s, `1.68×`) | NEW | `1280` / `1280` | `1562` | `0` (`0.00%`) | `0` | `7.9 / 8.7 / 9.4` | `3` | `22.2` |
| `shop-watched` (9.6 s, `1.18×`) | OLD | `1500` / `1440` | `522` | `58` (`11.11%`) | `1` | `8.3 / 16.7 / 25.1` | `59` | `16.8` |
| `shop-watched` (9.6 s, `1.18×`) | NEW | `1500` / `1440` | `530` | `49` (`9.25%`) | `0` | `8.3 / 16.7 / 24.9` | `50` | `16.3` |
| `stage-dance` (21 s, `1.01–1.46×`) | OLD | `1232` / `1168` | `1289` | `1` (`0.08%`) | `0` | `8.3 / 9.0 / 16.0` | `3` | `33.9` |
| `stage-dance` (21 s, `1.01–1.46×`) | NEW | `1232,1280` / `1168,1280` | `1275` | `3` (`0.24%`) | `0` | `8.3 / 9.0 / 17.1` | `4` | `32.9` |

Notes on frame timing:
- Every scenario holds **60 fps** with **0 steady frames over 25 ms** in the new build (vs 1 in old `shop-watched`), and holds **120 fps** on 99.08%–100.0% of steady frames in five scenarios (and 90.75% new vs 88.89% old in `shop-watched`, where canvas sizes are identical and Ambrose's `exact: busy(a)` readback already takes ~12 ms on 120 Hz).
- In `shop-walk`, slices 1 and 3 of NEW had `0` late frames; all `6` late frames (`12.6–16.7 ms`) occurred in slice 5 while the other session's headless Chrome was active. Likewise in `tram-hands`, slices 1 and 3 of NEW had `0` late frames; all `14` occurred in slice 5.

### Cost of one drawing in milliseconds (`R.stats.ms`, `now: () => performance.now()`)

**In-game turn-about median cost per drawing** (`sit + read + trace + put` from async/mixed gameplay frames):

| Scenario | Mode : `H` | `sit` | `read` | `trace` | `put` | Est. total (ms) | Sync-frame med (ms) |
|---|---|---:|---:|---:|---:|---:|---:|
| `shop-walk` | `old:1500` / `new:1500` | `0.8` / `0.8` | `0.6` / `0.6` | `1.1` / `1.1` | `1.5` / `1.6` | `4.0` / `4.1` | `4.1` / `4.1` |
| `shop-walk` | `old:1488` / `new:1488` | `0.6` / `0.6` | `0.7` / `1.4` | `1.3` / `1.3` | `1.8` / `1.8` | `4.4` / `5.1` | `9.9` / `11.2` |
| `tram-hands` | `old:1500` / `new:1792` | `0.7` / `0.6` | `0.6` / `0.7` | `0.9` / `0.8` | `1.5` / `1.5` | `3.7` / `3.6` | `8.5` / `9.8` |
| `lean` | `old:1008` / `new:1280` | `0.2` / `0.5` | `0.8` / `1.0` | `1.5` / `1.5` | `2.3` / `2.3` | `4.8` / `5.3` | `9.9` / `10.7` |
| `steps-count` | `old:1008` / `new:1280` | `0.4` / `0.4` | `0.6` / `0.6` | `1.1` / `1.1` | `1.9` / `1.9` | `4.0` / `4.0` | `3.7` / `9.0` |
| `shop-watched` | `old:1440` / `new:1440` | `0.6` / `0.5` | `12.6` / `12.2` | `1.3` / `1.4` | `2.2` / `2.4` | `16.7` / `16.5` | `15.5` / `16.1` |
| `stage-dance` | `old:1232` / `new:1280` | `0.2` / `0.1` | `0.8` / `0.8` | `0.9` / `1.0` | `1.6` / `1.7` | `3.5` / `3.6` | `3.7` / `10.4` |

**Controlled per-size drawing cost and resize cost (`draw-costs.json`, single Berit renderer, `880` guide rows across all sizes):**

| Canvas (`W×H`) | Sync draw med (ms) | `sit / read / trace / put` (ms) | Async draw med / p95 (ms) | Resize frame wall (ms) | Resize `sit / read / trace / put` (ms) |
|---|---:|---|---:|---:|---|
| `1200×1008` | `9.5` | `1.2 / 6.8 / 0.8 / 1.3` | `8.8 / 10.1` | `12.8` | `1.3 / 6.4 / 1.0 / 3.2` |
| `1456×1232` | `9.0` | `1.0 / 6.4 / 0.8 / 1.3` | `9.3 / 11.2` | `11.2` | `0.9 / 7.3 / 0.8 / 1.3` |
| `1520×1280` | `8.9` | `1.0 / 6.4 / 0.8 / 1.3` | `9.4 / 10.9` | `11.7` | `1.0 / 7.5 / 0.9 / 1.5` |
| `1776×1500` | `8.5` | `1.0 / 6.1 / 0.8 / 1.3` | `9.1 / 11.3` | `9.5` | `1.0 / 7.1 / 0.8 / 1.4` |
| `2128×1792` | `9.5` | `1.0 / 7.1 / 0.8 / 1.3` | `9.2 / 11.3` | `14.4` | `0.9 / 10.4 / 0.9 / 1.4` |
| `2432×2048` | `9.4` | `1.0 / 6.5 / 0.8 / 1.4` | `9.1 / 10.8` | `15.2` | `1.0 / 11.0 / 0.8 / 1.3` |
| `2720×2304` | `9.0` | `1.0 / 6.4 / 0.8 / 1.3` | `9.2 / 10.5` | `17.8` | `1.0 / 13.1 / 1.1 / 1.8` |

Steady drawing cost is flat from `1008` to `2304` px (`8.5–9.5 ms` sync, `~3.6–5.3 ms` async in game) because `GH` is already capped at `880` guide rows on quality `3`.

**What a resize throws away and what the player sees:**
- Inside `size()` (`src/figure.js:581`), changing canvas dimensions calls `drop()` on all cached figures and clears `figs`: it destroys the held figure textures (`f0`, `f1`, `n0`), any in-flight `PIXEL_PACK_BUFFER` readback and fence, the hanging cloth simulation history (`S.cloth`), and the previous pose history (`S.held`, `S.drawn`), then reallocates all renderer FBOs (`T.line`, `T.s0`, `T.s1`, `T.sh`, `T.disp`, `T.gnd`).
- Because `figs` is empty, the very next `render()` treats the figure as fresh (`jump = true`) and performs a synchronous `sit + readNow + trace + put` immediately (`9.5–17.8 ms` for one figure, `22–34 ms` if two figures step on the same frame).
- On that frame the player never sees a blank/missing figure (it draws synchronously before `drawImage`), but coat/skirt swing resets to rest for one drawing and motion trail resets. Stepping in `256 px` jumps with `320 px` hysteresis limits this to at most one step-up on zoom-in and one step-down on zoom-out.

---

## 5. What Was Played Afterwards and What It Printed

1. **Story rules check (`story/check/rules.cjs`):**
   - `compile messages: 0 []`
   - `scripted | paths 6 | ended 6 | words min/median/max 2403 2547 2600 | choices 31-33`
   - `random | paths 1000 | ended 1000 | words min/median/max 2330 2502 2674 | choices 29-33`
   - `problems: 0 []`, `dashes: 0`
2. **Story walks check (`story/check/walks.mjs`):**
   - `whole-chapter walks 1500, reached the end 1500 warnings 0 []`
3. **Whole chapter played by keyboard from plain address to closing card (`play/tools/drive.cjs` via `out/run-drive.cjs`):**
   - Last lines printed:
     ```
     395s end {"set":"weighhouse-stage","x":1.77,"z":1.45,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true} words 2131
     rounds of the count ["5","6","7","7+4","7+4"]
     walked by itself []
     errors []
     ```
4. **Window resizes while zoomed in and plain-address reload on the tram (`out/resize-reload.cjs`, `d = 2`, 0 errors):**
   - **Tram (`tram-nine`, `zoom = 1.2984`):**
     - `1440×860` initial: `B = 2128×1792` (`0.923×`), `C = 2128×1792` (`0.923×`)
     - `1300×800`: `B = 2128×1792` (`0.859×`), `C = 2128×1792` (`0.859×`)
     - `1440×860` back: `B = 2128×1792` (`0.923×`), `C = 2128×1792` (`0.923×`)
     - `1728×1117`: `B = 2720×2304` (`0.933×`), `C = 2720×2304` (`0.933×`) — screenshot `out/tram-1728.png`
   - **Plain-address reload on the tram (`dist/index.html`, no `?from=`):**
     - Resumed `set = tram-nine`, `seated = true`, `zoom = 1.2984`, `B = 2128×1792` (`0.923×`), `C = 2128×1792` (`0.923×`) within `0.8 s`, `0` errors — screenshot `out/tram-reload.png`.
   - **Last dance (`weighhouse-stage`, restore finale, `zoom = 1.4635`, counts `2.9–5.6`):**
     - `1440×860` initial (`c = 2.9`): `B = 1520×1280` (`0.968×`), `A = 1520×1280` (`0.923×`)
     - `1300×800` (`c = 3.8`): `B = 1520×1280` (`0.901×`), `A = 1520×1280` (`0.859×`)
     - `1440×860` back (`c = 4.7`): `B = 1520×1280` (`0.968×`), `A = 1520×1280` (`0.923×`)
     - `1728×1117` (`c = 5.6`): `B = 2128×1792` (`0.898×`), `A = 1824×1536` (`0.999×`) — screenshot `out/stage-1728.png`.
5. **Pictures and comparison sheets saved in `/private/tmp/claude-501/s/678653877074/scratchpad/run5/out/`:**
   - `before/` and `after/`: 12 full `2×` frames, 24 `1×` head crops, 24 `3×` nearest-neighbor head crops, and `numbers.json` each.
   - Native 1:1 game-pixel before/after sheets: `sheet-tram.png`, `sheet-lean.png`, `sheet-last-dance.png`.
   - Companion 3× nearest-neighbor head comparison sheet: `sheet-faces-3x.png`.

---

## 6. Anything That Got Worse, and Anything Tried and Taken Out

**What got slightly worse or carries a trade-off:**
- Stepping the figure canvas up on zoom-in triggers one resize frame (`11.7–17.8 ms` for one figure, up to `~25–33 ms` if two figures step up on the exact same frame), briefly resetting cloth swing on that one frame.
- On `tram-hands` (`1792 px` vs `1500 px`), steady-state late frames above the 120 Hz `12.5 ms` mark rose from `0` to `14` (`0.92%`, all concentrated in slice 5 while the other headless Chrome session was active; `0` frames exceeded `25 ms`).
- At `1300×800`, our `320 px` downward hysteresis kept `tram` at `1792` and `stage` at `1280` (`0.859×–0.901×` slight oversampling) rather than resizing down and back up on small window adjustments; this is intentional and fast.
- At `07b-stage-restore-c6` (`after/07b-stage-restore-c6-berit-3x.png`), a pale vertical wash streak crosses Berit's hair; checking `07b-stage-restore-c6-ambrose-3x.png` confirmed this is the stage `ART.wash` multiply pattern in `world.js:among()`, not the face strokes.

**Tried and taken out / adjusted before the final patch:**
- **Pass 1 Ambrose brow/lid double-shrink (taken out):** Initially lowered Ambrose's `browW` to `.76` and `lid` to `.46` while also adding `fw = 1 / 1.35`, which double-shrunk his brows and lids. Restored `browW` to `1.08` and `lid` to `.58` and warmed `pale` from `[.50,.42,.36]` to `[.44,.36,.30]` so his heavy brows match `ambrose.jpg`.
- **Pass 1 nose-bridge threshold `fc > .5` (taken out):** Drawing the far-side nose bridge at `fc > .5` created a faint double nose outline on Berit's 3/4 view (`fc = 0.52`). Raised threshold to `fc > .62`, eliminating the double line while keeping the bridge clear in nearer-frontal views.
- **Pass 1 lighter under-eye/nostril pressure and stronger forehead line (adjusted):** In `try1/` crops, lower pressure caused the charcoal brush on under-eye and nostril strokes to break into faint dots, while Ambrose's forehead line read slightly too strong. Raised nostril pressure to `.54` and `under` to `.42/.54`, softened the forehead line to `.34*fw` / `.38`, and extended Berit's profile mouth slightly (`x = .025`, `z = .0695`).
- **Temporary A/B switches and timer:** Removed `globalThis.__DRAWN_NEW`, `globalThis.__DRAWN_CAP`, `globalThis.__FACE_NEW`, `*_OLD` constants, and `now: () => performance.now()` before rebuilding `play/dist/` and generating `faces.patch`.

---

## 7. What Was Not Done and Why

- **Did not change poses or head turns** (`play/src/body.js`, `world.js`, `company.js`): forbidden by brief and belongs to scene choreography.
- **Did not edit `play/src/world.js`:** `play/src/drawn.js` currently reads `globalThis.MARKING?.world?.zoom || 1`. If `world.js` is opened later, passing `zoom` directly on `V` avoids reading the global: in `play/src/world.js` line 27 (`view()`), add `zoom: this.zoom` to the returned view object, and in line 28 (`at(z)`), copy `zoom: V.zoom` onto the returned object, then read `V.zoom || 1` in `play/src/drawn.js` line 18.
- **Did not change room art resolution (`play/art/`):** Room paintings are still enlarged `1.92x–3.54x` from source art in near views; out of scope for this task.
- **Did not rebuild root standalone `index.html`:** Only `play/dist/` was rebuilt via `node build.mjs` as requested for the game.
- **Did not touch any other files** (`tuning.js`, `sound.js`, `story/`, `play/tools/`, etc.).
- **Did not listen to the sound:** All runs ran against the muted browser server; nobody listened to the sound.
