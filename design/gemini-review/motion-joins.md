# Motion-Capture Join Audit (`tree/motion/motion.json`)

## Executive Summary

- **There are 15 intra-shot joins between the first and second trackings, not 4.** The four times supplied (`30.0`, `64.6`, `69.3`, `114.3 s`) are only the *entries* into the four longest floor-work intervals. Deriving every transition from `to_game.py`, `shots.json`, `settle.py`, `README.md`, and rigid-cluster residuals in `motion.json` reveals:
  - **1 footage-start join (`J01`, frames `88–97`, `2.93–3.23 s`, measured)** where the 88 untracked opening frames cross-fade into GEM-X via `to_game.py`'s linear-position `RAMP = 10`.
  - **14 floor-work joins (`J02`–`J15`, inferred to `±1` frame)** across the 8 first-pass floor-work intervals (`30.0–35.3`, `36.3–37.2`, `64.6–67.6`, `69.3–72.4`, `72.8–74.4`, `76.0–76.9`, `100.6–101.3`, `114.3–123.0 s`). Two of those intervals (`72.8 s` = frame `2183` and `76.0 s` = frame `2280`) begin directly on camera cuts, so they have exits (`J10`, `J11`) but no intra-shot entry joins.
- **By speed, acceleration, and jerk alone, the joins do not stand out from the rest of the dance.** The 10 worst non-join, non-cut moments in `motion.json` reach **152–302 m/s²** and **2,939–11,321 m/s³** (all inside pure 2nd-pass fast spins or near-straight-leg knee IK snaps). By contrast, 14 of the 15 joins stay at **17.5–103.3 m/s²** inside their blend windows; the sole higher join (`J07`, `165.9 m/s²` at `lToe` frame `2022`) is a genuine foot plant into a 230° stand-up spin.
- **Where joins *do* stand out is in non-acceleration artifacts** (static posture/depth morphs, bone-length shrinkage, and head/hip facing snaps):
  - **11 of 15 joins are `invisible`** (`J02`, `J04`, `J06`, `J07`, `J08`, `J09`, `J10`, `J11`, `J12`, `J13`, plus the subtle `J14` is borderline).
  - **4 joins are `visible to a careful eye` in the game's front view** (`J15`, `J05`, `J03`, `J01`, plus mild seat-rebound at `J14`); **1 of them (`J15`, `123.00 s`) is `plainly visible` from a side/three-quarter view** because her motionless crossed left foot glides **22.5 cm forward in depth** over 12 frames while she sits still on the floor.
  - **Only 2 joins genuinely merit repair (`J15` and `J05`)**, with `J01` and `J03` optional low-effort polishes. All analysis code and intermediate data are reproducible via `out/analyze_joins.py` and `out/metrics.json`.

---

## 1. Decoding `tree/motion/motion.json` and Verification

### How the game decodes the file

Two files in `tree/` read `tree/motion/motion.json`:

1. **Dance renderer — `tree/src/figure.js` (`prepareClip`, lines 248–310):**
   - Metadata: `version = 2`, `fps = 30`, `unit = "mm"`, `frameCount = 3905`, `joints` (32 names: 24 primary body joints followed by 8 v2 detail landmarks `lThumb`, `lIndex`, `lPinky`, `rThumb`, `rIndex`, `rPinky`, `lEar`, `rEar`).
   - `data`: base64 string (999,680 chars) decoded to 749,760 bytes = `3905 × 32 × 3` little-endian signed 16-bit integers (`DataView.getInt16(i * 2, true)` / NumPy `<i2`), divided by `1000` to obtain **metres** (`Float32Array`, shape `(3905, 32, 3)`). Axes (`body.js` line 1): `+x` audience right, `+y` up (floor `y = 0`), `+z` toward the audience.
   - `segments`: 7 half-open shot ranges `[start, end)`: `[0, 1165)`, `[1165, 1302)`, `[1302, 2183)`, `[2183, 2280)`, `[2280, 2828)`, `[2828, 2933)`, `[2933, 3905)`. Camera cuts are at frames `1165, 1302, 2183, 2280, 2828, 2933`. Every filter and Catmull-Rom interpolation in `prepareClip` is strictly clamped within each segment (never across cuts).
   - `confidence`: base64 → 3,905 `uint8` bytes ÷ `255` → `[0, 1]` per frame (used in `page.js` only when `?hide=1`).
   - `handConfidence`: base64 → `3905 × 2` `uint8` bytes (`[left, right]`), mapped through `0.12 + 0.88 * smoothstep(40, 100, h)` and per-segment Gaussian-smoothed (`σ = 2.5`) into hand-roll trust weights.
   - `fingers`: base64 → `3905 × 4` `uint8` bytes (`[lCurl, lSpread, rCurl, rSpread]`), where `255` means missing and `0..254` scales by `÷ 254` to `[0, 1]`; unknown frames hold nearest known values inside each segment (`σ = 1.6`), weighted by availability (`σ = 3.5`).
   - `point`: base64 → `3905 × 2` `uint8` bytes (`[lPoint, rPoint]`), decoded identically (`255` = missing, `0..254 ÷ 254`).
   - **Renderer post-processing (`prepareClip` lines 253–271):** Before rendering, `figure.js` applies per-segment (1) pelvis Gaussian de-jitter (`σ = 2.0` on `x, z`; `σ = 1.2` on `y`) shifted uniformly onto all joints, (2) all-joint Gaussian smoothing (`σ = 0.8`), (3) adaptive smoothing (`σ = 2.2`, weight `1/(1 + (d/0.014)^4)` smoothed by `σ = 1.5`, 90% blend — heavily smoothing jitter `< 1.4 cm` while preserving large rapid moves), (4) short-bone angular smoothing (`Wrist→Hand` `σ = 2.5`, `head→nose` `σ = 2.0`, `Ankle→Heel/Toe` `σ = 1.2`), and (5) at `pose(t)` sampling time, Catmull-Rom interpolation followed by strict bone-length clamping along `CHAIN` (shoulders, hips, upper arms, forearms, hands, thighs, shins, neck→head, head→nose — **not** `pelvis→spine`, `spine→chest`, or `chest→neck`).

2. **Walking game — `tree/body.js` (`Motion`, lines 7–11):**
   - Decodes `data` identically (`atob` → `Uint8Array` → `Int16Array` in mm; linear frame interpolation in `at(sec)`; converts to metres in `joint()` via `/ 1000`), with **no** `prepareClip` smoothing.
   - Uses only three fixed slices of `motion.json`: `SLOW` (`frames 103–138`, `3.43–4.60 s`), `LOOP` (`frames 1260–1296`, `42.00–43.20 s`), and `berit-sit` (`127.0–128.6 s`, `frames 3810–3858`). **Measured:** none of these three slices overlaps any of the 15 joins (`SLOW` starts 6 frames after `J01` ends; `LOOP` is inside pure 2nd-pass Segment 1; `berit-sit` starts 120 frames after `J15`).

### Verification of decoded geometry (all values **measured**)

| Check | Raw `motion.json` (`<i2 / 1000`) | After `figure.js` `prepareClip` | Reference / sanity check |
|---|---:|---:|---|
| Frame 0 `head` y / lowest foot y (`lToe`/`rToe`) | `1.450 m` / `0.010 m` | `1.452 m` / `0.010 m` | Slight standing crouch; `head` is head centre (`+0.12 m` to crown in `figure.js` line 310 ⇒ `~1.57 m` crown) |
| Frame 0 `head` above lowest foot | **`1.440 m`** | **`1.441 m`** | `pelvis y = 0.830 m` (`restPose` upright pelvis `0.93 m`, head `1.57 m`) |
| Frame 1260 (`LOOP` start) `head` above lowest foot | **`1.468 m`** | — | `pelvis y = 0.849 m` (mid-stride walk) |
| Standing frames (`lowest foot < 3 cm`, `n = 3280`) `head` above foot | median `1.365 m`, 95th pct `1.550 m`, max **`1.633 m`** | — | Crown at max standing `≈ 1.75 m` (matches `figure.js` `tall = 1.68 m`, human `1.6–1.8 m`) |
| Median limb lengths (`lUpperArm / lForearm / lThigh / lShin`) | `0.2650 / 0.2450 / 0.4020 / 0.3920 m` | `0.2645 / 0.2442 / 0.4016 / 0.3916 m` | Matches `body.js` line 14 (`265 / 244 / 401 / 392 mm`) within `1 mm` |
| Median spine segments (`pelvis→spine`, `spine→chest`) | `0.2300 m`, `0.2300 m` | — | Exact match to `to_game.py` `LS = 0.23 m` |
| Global coordinate bounds (`x`, `y`, `z`) | `x ∈ [-3.286, +3.185]`, `y ∈ [0.001, 2.117]`, `z ∈ [-1.278, +1.233] m` | — | Fits stage width and floor `y ≥ 0` |
| Auxiliary tracks (`confidence`, `handConfidence`, `fingers`, `point`) | `conf` med `0.980` (`[0, 1]`); `hConf` med `99` (`[0, 255]`); `fingers` `65.0%` known; `point` `69.0%` known | — | All lengths match `N`, `2N`, `4N`, `2N` exactly |

---

## 2. Where the Joins Really Are

### Derivation method (combining pipeline rules and direct data signatures)

1. **Footage-start join (`J01`, measured — exact frames `88–97`):**
   - `shots.json` and `to_game.py` (`OFFSET = 1.85 s`, `PICS = 25`, `FPS = 30`, `RAMP = 10`) show that shots 2–7 snap to their exact segment edges (gaps `≤ 1` frame, absorbed by `to_game.py` lines 83–84), whereas **shot 1** begins at picture `27` ⇒ `f0 = ceil((27/25 + 1.85)*30) = 88` (`2.93 s`). Frames `0–87` (`0.00–2.90 s`) are unmodified 1st-pass frames (`kept`).
   - `to_game.py` line 124 applies a 10-frame smoothstep **linear-position** cross-fade on frames `88–97` (`k = 0.50` at **frame 92 = `3.07 s`**), and `settle.py` line 64 adds a 6-frame linear fade over `88–93`.
   - **Directly measured in `motion.json`:** Linear position blending between differently oriented bones shortens those bones. Across all 3,905 frames, **only frames `89–95`** exhibit bone-length contraction `> 2.5 mm` (`rForearm` shrinks `9.7 mm`, `lWrist→lHand` shrinks `11.5 mm`, `chest→neck` shrinks `6.6 mm`, peaking at frames `91–93`).

2. **Floor-work joins (`J02`–`J15`, inferred to `±1` frame, corroborated by measured rigidity residuals):**
   - `settle.py` (`floats`, lines 25–30) triggers `need > 0` whenever the 1st pass has weight on a hand (`min(Wrist, Hand, Index, Pinky)_y < 0.05 m`) or pelvis (`pelvis_y < 0.24 m`) *and* the 2nd pass hovers above it (`hand_y > 0.05 m` or `pelvis_y(b) - pelvis_y(a) > 0.03 m`), then dilates/closes per segment with `maximum_filter1d(..., 31)` → `minimum_filter1d(..., 19)` (net outward dilation of **`15 - 9 = 6` frames** at each step edge, bridging gaps `≤ 30` frames) and smooths with Gaussian `σ = 2.5` frames (`5%–95%` transition width = `8.2` frames ≈ `±4` frames; `1%–99%` = `11.6` frames ≈ `±6` frames).
   - `README.md` line 28 preserves `settle.py`'s exact printed `fl > 0.5` intervals rounded to `0.1 s`: `30.0–35.3`, `36.3–37.2`, `64.6–67.6`, `69.3–72.4`, `72.8–74.4`, `76.0–76.9`, `100.6–101.3`, and `114.3–123.0 s`.
   - **Direct independent confirmation in `motion.json` (measured):** In `to_game.py` (`build()`), both passes share exact rigid hand constants (`Thumb` at `(42, 45, ±16) mm` and `Index` at `(4, 30, 0) mm` in the `(Wrist→Hand, Index–Pinky)` frame) and exact ear–nose orthogonality (`dot(lEar - rEar, nose - head) = 0`). Inside pure 1st-pass frames (`fl = 1`), `calm()` computes `rough(da)/rough(db) = 1 ⇒ k = 0` (zero smoothing), so our measured rigidity residuals (`handErr` and `earErr = 100·|dot|`) sit at pure `int16` rounding noise (`≤ 1.8 mm` / `≤ 1.8`). Across every blend transition (`0 < fl < 1`) and in smoothed 2nd-pass frames, independent unit-vector averaging breaks cluster rigidity, spiking `handErr` and/or `earErr` right at the predicted blend centres (e.g., `earErr = 19.83` at `f1058` / `J03`, `15.62` at `f1115` / `J05`; `handErr` rising sharply from `< 1.6 mm` across `f3428–3432` / `J14` and `f3689–3694` / `J15`).
   - **Why `72.8 s` (`f2183`) and `76.0 s` (`f2280`) are NOT intra-shot joins:** In Segment 3 (`2183–2280`), `pelvis_y < 0.24 m` starts at `f2196` (13 frames after cut `2183`), which is within `maximum_filter1d`'s 15-frame half-width; with `mode='nearest'` edge padding, `fl = 1.0` floods all the way to `f2183`. In Segment 4 (`2280–2828`), `pelvis_y = 17.5 cm < 24 cm` right at `f2280`, so `fl = 1.0` starts at the cut. Both cuts therefore enter pure 1st pass directly and only have exit joins (`J10`, `J11`).

### Complete list of all 15 joins

| Join | Centre frame | Time (s) | Blend window (frames, 1–99% / RAMP) | Blend time (s) | Direction | Seg | Mechanism & corroboration | Certainty |
|---|---:|---:|---|---:|---|---:|---|---|
| **J01** | **92** | **3.07** | `88–97` (50% at 92) | `2.93–3.23` | `1st → 2nd` | 0 | Footage start (`to_game.py` `RAMP=10`); bones shrink on `89–95` | **Measured** (exact) |
| **J02** | **899** | **29.97** | `893–905` | `29.77–30.17` | `2nd → 1st` | 0 | Floor 1 IN (`pelvis_y < 24 cm` at `905`, `−6f = 899`); user's "30.0 s" | **Inferred** (`±1 f`) |
| **J03** | **1059** | **35.30** | `1053–1065` | `35.10–35.50` | `1st → 2nd` | 0 | Floor 1 OUT (hands `< 5 cm` end `1053`, `+6f = 1059`); `earErr = 19.83` at `1058` | **Inferred** (`±1 f`) |
| **J04** | **1089** | **36.30** | `1083–1095` | `36.10–36.50` | `2nd → 1st` | 0 | Floor 2 IN (`lHand < 5 cm` at `1095`, `−6f = 1089`); `handErr = 7.21 mm` at `1089–1090` | **Inferred** (`±1 f`) |
| **J05** | **1116** | **37.20** | `1110–1122` | `37.00–37.40` | `1st → 2nd` | 0 | Floor 2 OUT (README `37.2 s` ⇒ `1115–1117`); `earErr = 15.62` at `1115` | **Inferred** (`±1 f`) |
| **J06** | **1939** | **64.63** | `1933–1945` | `64.43–64.83` | `2nd → 1st` | 2 | Floor 3 IN (`rHand ≤ 5 cm` at `1945`, `−6f = 1939`); user's "64.6 s"; `earErr` peak `1939` | **Inferred** (`±1 f`) |
| **J07** | **2028** | **67.60** | `2022–2034` | `67.40–67.80` | `1st → 2nd` | 2 | Floor 3 OUT (`rHand < 5 cm` end `2022`, `+6f = 2028`); `handErr` jumps `2026–2033` | **Inferred** (`±1 f`) |
| **J08** | **2080** | **69.33** | `2074–2086` | `69.13–69.53` | `2nd → 1st` | 2 | Floor 4 IN (`pelvis_y < 24 cm` at `2086`, `−6f = 2080`); user's "69.3 s"; pure 1st from `2083` | **Inferred** (`±1 f`) |
| **J09** | **2172** | **72.40** | `2166–2178` | `72.20–72.60` | `1st → 2nd` | 2 | Floor 4 OUT (`lHand < 5 cm` end `2166`, `+6f = 2172`), 11 f before cut `2183` | **Inferred** (`±1 f`) |
| **J10** | **2232** | **74.40** | `2226–2238` | `74.20–74.60` | `1st → 2nd` | 3 | Floor 5 OUT (`rHand < 5 cm` end `2226`, `+6f = 2232`); `handErr` jumps `2227–2232` | **Inferred** (`±1 f`) |
| **J11** | **2306** | **76.87** | `2300–2312` | `76.67–77.07` | `1st → 2nd` | 4 | Floor 6 OUT (`pelvis_y < 24 cm` end `2300`, `+6f = 2306`) | **Inferred** (`±1 f`) |
| **J12** | **3019** | **100.63** | `3013–3025` | `100.43–100.83` | `2nd → 1st` | 6 | Floor 7 IN (`rHand < 5 cm` at `3025`, `−6f = 3019`); pure 1st `3022–3036` | **Inferred** (`±1 f`) |
| **J13** | **3039** | **101.30** | `3033–3045` | `101.10–101.50` | `1st → 2nd` | 6 | Floor 7 OUT (`rHand < 5 cm` end `3033`, `+6f = 3039`); `handErr = 6.54 mm` at `3039` | **Inferred** (`±1 f`) |
| **J14** | **3429** | **114.30** | `3423–3435` | `114.10–114.50` | `2nd → 1st` | 6 | Floor 8 IN (README `114.3 s` ⇒ `3428–3430`); user's "114.3 s"; `handErr/earErr` peak `3429–3431` | **Inferred** (`±1 f`) |
| **J15** | **3690** | **123.00** | `3684–3696` | `122.80–123.20` | `1st → 2nd` | 6 | Floor 8 OUT (README `123.0 s` ⇒ `3689–3691`); pure 1st ends `3688`, `handErr` jumps `3690–3694` | **Inferred** (`±1 f`) |

**Camera cuts excluded from joins (`segments`, measured):** frame `1165` (`38.83 s`, pelvis jump `195.1 cm`), `1302` (`43.40 s`, `22.2 cm`), `2183` (`72.77 s`, `24.5 cm`, enters 1st pass), `2280` (`76.00 s`, `182.7 cm`, enters 1st pass), `2828` (`94.27 s`, `57.9 cm`), and `2933` (`97.77 s`, `95.0 cm`).

**Sub-threshold candidate checked (`f2990–2992`, `99.67–99.73 s`):** `lHand` briefly dips to `2.6 cm` for 3 frames, but this interval is absent from `README.md`'s `fl > 0.5` list (meaning `fl` was either `0` or a partial blend `≤ 0.5`). Measured kinematics over `f2984–2998` are unremarkable (`maxA = 42.8 m/s²` at `rIndex`, `1.8×` 2-sec median; `fig24 = 39.2 m/s²`; mild `earErr = 3.52`).

---

## 3. Per-Join Measurements (Blend Zone & `±20` Frames vs 2-Second Neighbourhood)

### Metric definitions (all values **measured** on raw decoded `motion.json`; post-`prepareClip` column also **measured**)

- **Per-segment finite differences** (never crossing camera cuts, `fps = 30`):
  - Speed `V[f] = ||P[f] − P[f−1]|| · 30` (m/s)
  - Acceleration `A[f] = ||P[f+1] − 2P[f] + P[f−1]|| · 30²` (m/s²) — matches `full_metrics.py` & `walk_seam.py`
  - Jerk `J[f] = ||P[f+1] − 3P[f] + 3P[f−1] − P[f−2]|| · 30³` (m/s³)
- **2-second neighbourhood baseline:** Per-joint **median** over `[f0 − 30, f0 + 30]` clipped to the same segment (`J09` clips right edge at `2182`; `J11` clips left edge at `2280`). Because ratios blow up when a planted foot has a `0.0` median, the "Max A Ratio" column restricts to joints with `2s median A ≥ 1.0 m/s²`.
- **All 32 vs Primary 24 joints:** Hand-tip landmarks (`Thumb/Index/Pinky`) often lead raw acceleration during wrist roll even though `figure.js` does not render their raw coordinates (only deriving DP-smoothed palm roll from them). Both the worst of all 32 joints and the worst primary-24 body joint are reported.
- **Pop vs slide:** `pop` = full-width-at-half-maximum `≤ 2` frames *and* (`≤ 2` consecutive frames `> 2×` median or peak-to-neighbour sharpness `≥ 1.8`); `slide` = builds over `≥ 3` frames.

### Table 3A: Per-Join Speed, Acceleration, Jerk, Pop/Slide & Post-`prepareClip` Survival

| Join | Blend worst joint (all 32 / prim 24) @ frame | Peak `V` (m/s, `×`2s med) | Peak `A` (m/s², `×`2s med) | Peak `J` (m/s³, `×`2s med) | Highest `A` multiple (prim 24, med `≥1`) | Excess shape (`>2×` run, FWHM) | Larger peak elsewhere in `±20` (if any) | Post-`prepareClip` blend max `A` (prim 24) |
|---|---|---:|---:|---:|---|---|---|---|
| **J01** | `rKnee` @ `96` *(same 24)* | `0.87` (`3.4×`) | `17.5` (`6.5×`, med `2.7`) | `761` (`7.8×`) | `lHeel` @ `94`: `7.1×` (`15.5/2.2`) | **slide** (`4f`, FWHM `2f`) | `lToe` @ `81` (`37.9`, step pre-join) | `16.1` (`lToe` @ `95`, `16.6×`) |
| **J02** | `lPinky` / `lHand` @ `905` | `6.25` (`2.6×`) / `5.95` (`2.4×`) | `67.0` (`3.3×`) / `60.8` (`2.9×`) | `928` (`2.2×`) / `839` (`2.0×`) | `lKnee` @ `904`: **`10.3×`** (`50.8/4.9`, `J=1905`, `17.6×`) | **slide** (`8f`, FWHM `9f`) | `lPinky` @ `909` (`77.8`, hands reaching floor) | `55.4` (`lWrist` @ `905`, `3.0×`) |
| **J03** | `lToe` @ `1059` *(same 24)* | `3.94` (`2.8×`) | `55.5` (`3.1×`, med `18.2`) | `283` (`1.0×`) | `lKnee` @ `1056`: `4.4×` (`51.5/11.8`) | **slide** (`4f`, FWHM `4f`) | `lElbow` @ `1052` (`181.3`, `10.4×`, `J=10208`, 1st-pass push-off) | `50.2` (`lToe` @ `1059`, `3.4×`) |
| **J04** | `lPinky` / `lHand` @ `1089` | `6.00` (`2.6×`) / `6.07` (`2.6×`) | `84.6` (`2.6×`) / `78.0` (`2.5×`) | `2,177` (`3.3×`) / `2,110` (`3.3×`) | `lToe` @ `1086`: `5.0×` (`30.2/6.1`, **pop** `2f`) | **slide** (`4f`, FWHM `7f`) | `rKnee` @ `1108` (`84.8`, `11.3×`, inside 1st pass) | `61.6` (`lWrist` @ `1089`, `2.5×`) |
| **J05** | `rKnee` @ `1110` *(same 24)* | `4.73` (`2.9×`) | `95.7` (`5.7×`, med `16.7`) | `2,973` (`8.7×`) | `rKnee` @ `1110`: `5.7×` (`95.7/16.7`) | **slide** (`6f`, FWHM `5f`) | Same (`rKnee` @ `1110`); `rToe` max `V=8.35` @ `1122` | `75.2` (`rKnee` @ `1110`, `4.7×`) |
| **J06** | `lPinky` / `lWrist` @ `1934` | `6.18` (`1.6×`) / `5.62` (`1.7×`) | `81.5` (`1.8×`) / `79.0` (`1.9×`) | `592` (`1.0×`) / `593` (`1.0×`) | `rElbow` @ `1944`: `3.0×` (`50.7/17.1`, **pop** `1f`) | **slide** (broad, `<2×` med) | `rKnee` @ `1959` (`209.3`, `9.0×`, `J=7959`, 1st pass) | `73.3` (`lHand` @ `1934`, `2.0×`) |
| **J07** | `lToe` @ `2022` *(same 24)* | `6.90` (`230×`, med `0.03`) | **`165.9`** (`65.2×`, med `2.5`) | **`7,651`** (`52.6×`) | `lToe` @ `2022`: **`65.2×`** (`165.9/2.5`, foot plant) | **slide** (`24f`, FWHM `3f`) | `lIndex` @ `2038` (`231.8`, `3.9×`, 2nd-pass spin); `rIndex` @ `2032` (`157.3`) | **`145.6`** (`rHand` @ `2032`, `5.1×`) |
| **J08** | `lAnkle` @ `2074` *(same 24)* | `3.75` (`4.9×`) | `103.3` (`8.8×`, med `11.8`) | `5,039` (`21.7×`) | `lAnkle` @ `2074`: `8.8×` (`103.3/11.8`) | **slide** (`4f`, FWHM `4f`) | `rIndex` @ `2063` (`133.1`, `4.5×`, 2nd pass) | `73.0` (`lHand` @ `2084`, `1.6×`) |
| **J09** | `rPinky` @ `2171` / `lHand` @ `2178` | `6.25` (`3.9×`) / `5.86` (`2.5×`) | `94.1` (`4.5×`) / `92.6` (`2.9×`) | `1,744` (`2.9×`) / `1,847` (`2.6×`) | `rToe` @ `2169`: `8.5×` (`19.4/2.3`) | **slide** (`8f`, FWHM `8f`) | `lKnee` @ `2154` (`131.7`, `7.6×`, 1st pass) | `78.4` (`rHand` @ `2171`, `5.1×`) |
| **J10** | `rIndex` / `rHand` @ `2235` | `4.57` (`2.8×`) / `4.62` (`2.7×`) | `96.8` (`3.4×`) / `92.5` (`3.4×`) | `1,436` (`3.2×`) / `1,365` (`3.3×`) | `lHand` @ `2233`: `4.3×` (`91.9/21.6`) | **slide** (`5f`, FWHM `15f`) | `lHand` @ `2244` (`100.8`, `4.7×`, 2nd pass) | `86.9` (`lHand` @ `2233`, `5.5×`) |
| **J11** | `lToe` @ `2302` *(same 24)* | `6.17` (`16.5×`) | `67.7` (`8.6×`, med `7.8`) | `3,700` (`20.9×`) | `lToe` @ `2302`: `8.6×` (`67.7/7.8`) | **slide** (`5f`, FWHM `4f`) | `rToe` @ `2288` (`124.0`, `43.6×`, 1st pass) | `29.8` (`lHeel` @ `2302`, `3.7×`) |
| **J12** | `rPinky` / `rHand` @ `3022` | `6.51` (`2.6×`) / `6.53` (`2.5×`) | `86.9` (`4.1×`) / `83.4` (`4.0×`) | `1,507` (`3.2×`) / `1,579` (`3.6×`) | `rToe` @ `3020`: `4.4×` (`20.6/4.7`) | **slide** (`5f`, FWHM `3f`) | Same (`rPinky` @ `3022`); `rKnee` max `J=3451` @ `3011` | `65.8` (`rWrist` @ `3022`, `3.8×`) |
| **J13** | `lIndex` / `lHand` @ `3043` | `6.17` (`2.4×`) / `5.85` (`2.3×`) | `61.1` (`2.8×`) / `57.5` (`2.6×`) | `1,297` (`3.6×`) / `1,170` (`3.3×`) | `rToe` @ `3040`: `4.0×` (`18.9/4.7`) | **slide** (`8f`, FWHM `10f`) | `lHand` @ `3046` (`101.4`, `4.5×`, `J=4968`, 2nd pass) | `52.6` (`lHand` @ `3045`, `2.5×`) |
| **J14** | `lIndex` / `lHand` @ `3434` | `4.03` (`3.6×`) / `3.98` (`3.9×`) | `42.2` (`3.7×`) / `39.5` (`3.9×`) | `1,342` (`4.5×`) / `1,261` (`4.4×`) | `lToe` @ `3429`: `9.7×` (`19.4/2.0`, **pop** `1f`) | **pop** (`2f`, FWHM `2f`) | `lKnee` @ `3410` (`44.8`, `6.8×`, standing drop) | `27.7` (`lHand` @ `3430`, `3.5×`) |
| **J15** | `lHand` @ `3695` *(same 24)* | `0.85` (`1.4×`) | `22.5` (`3.4×`, med `6.6`) | `942` (`4.3×`) | `lToe` @ `3691`: `5.1×` (`9.1/1.8`, `slide` `5f`) | **slide** (`1f >2×`, FWHM `3f`, sharp `1.92`) | Same (`lHand` @ `3695`) | `5.4` (`lToe` @ `3690`, **`18.1×`** med `0.3`) |

*Note on `J01` speed/accel ratios:* Because both feet are completely motionless (`0.0 mm/frame`) during `f62–94`, `lToe` has `2s median V = 0.0` and `A = 0.0`, so `lToe`'s raw acceleration ratio is undefined; its actual values (`V = 1.36 m/s`, `A = 15.6 m/s²`) are gentle step-initiation figures.

### Table 3B: Limb-Length Variation Over `±20` Frames (mm, raw `motion.json`, **measured**)

Every `settle.py` join (`J02`–`J15`) blends **bone directions** and rescales each bone back to `b`'s length, so limb lengths stay constant to **`int16` 1 mm rounding noise (`≤ 3.2 mm` peak-to-peak across 41 frames)**. **Only `J01`** exhibits real limb shrinkage (`rForearm −9.7 mm / −4.0%`, `lForearm −7.2 mm / −2.9%`, `lWrist→lHand −11.5 mm / −15.3%`, `chest→neck −6.6 mm / −4.7%`) caused by `to_game.py`'s linear-position `RAMP`. In `figure.js`, `CHAIN` restores **all** upper arm, forearm, wrist-hand, thigh, and shin lengths to **`0.00 mm` variation** (`pelvis→spine`, `spine→chest`, and `chest→neck` are not in `figure.js`'s `CHAIN`).

| Join | Upper arm L/R Δ (mm) | Forearm L/R Δ (mm) | Thigh L/R Δ (mm) | Shin L/R Δ (mm) | Spine lower/upper Δ (mm) | Trunk chord (`pelvis→chest`) flex Δ (mm) | Extra bones / notes |
|---|---:|---:|---:|---:|---:|---:|---|
| **J01** | `3.1 / 4.1` | **`7.6 / 10.6`** | `4.1 / 1.9` | `1.4 / 2.5` | `2.9 / 2.7` | `45.9` | **`lWrist→lHand` Δ `12.4 mm`, `chest→neck` Δ `7.7 mm`** (linear-blend shrinkage; cured for limbs by `figure.js` `CHAIN`) |
| **J02** | `1.9 / 2.1` | `2.3 / 2.4` | `2.0 / 1.5` | `1.2 / 1.0` | `2.4 / 2.4` | `25.7` | Rounding noise only (`≤ 2.4 mm`) |
| **J03** | `2.4 / 2.8` | `2.0 / 3.1` | `1.6 / 1.9` | `1.3 / 0.9` | `2.6 / 1.6` | `50.8` | Rounding noise only (`≤ 3.1 mm`) |
| **J04** | `2.2 / 2.7` | `2.6 / 2.7` | `1.5 / 1.5` | `1.3 / 1.1` | `2.4 / 1.9` | `61.8` | Rounding noise only (`≤ 2.7 mm`) |
| **J05** | `2.3 / 2.4` | `2.6 / 2.7` | `1.8 / 1.3` | `1.5 / 1.1` | `2.2 / 2.6` | `47.9` | Rounding noise only (`≤ 2.7 mm`) |
| **J06** | `2.9 / 2.0` | `2.4 / 2.3` | `1.8 / 1.7` | `1.1 / 1.0` | `2.1 / 2.0` | `23.7` | Rounding noise only (`≤ 2.9 mm`) |
| **J07** | `2.5 / 2.3` | `2.0 / 1.6` | `1.6 / 2.0` | `1.5 / 1.1` | `1.9 / 2.1` | `57.3` | Rounding noise only (`≤ 2.5 mm`) |
| **J08** | `2.3 / 1.8` | `1.9 / 2.1` | `1.5 / 1.7` | `1.1 / 1.2` | `2.2 / 1.6` | `20.5` | Rounding noise only (`≤ 2.3 mm`) |
| **J09** | `2.7 / 1.8` | `2.1 / 2.7` | `1.6 / 1.7` | `1.1 / 0.8` | `2.2 / 2.2` | `55.0` | Rounding noise only (`≤ 2.7 mm`) |
| **J10** | `2.4 / 2.3` | `2.3 / 2.7` | `1.6 / 1.9` | `1.3 / 1.7` | `2.2 / 2.3` | `61.4` | Rounding noise only (`≤ 2.7 mm`) |
| **J11** | `2.4 / 1.7` | `2.2 / 1.8` | `1.5 / 1.7` | `1.3 / 1.4` | `2.1 / 2.4` | `47.0` | Rounding noise only (`≤ 2.4 mm`) |
| **J12** | `2.4 / 2.5` | `2.4 / 2.9` | `1.6 / 1.6` | `1.1 / 1.0` | `2.0 / 3.0` | `61.2` | Rounding noise only (`≤ 3.0 mm`) |
| **J13** | `2.0 / 2.3` | `1.9 / 2.9` | `1.6 / 1.2` | `1.0 / 1.4` | `2.0 / 3.0` | `58.7` | Rounding noise only (`≤ 3.0 mm`) |
| **J14** | `1.9 / 3.2` | `2.5 / 2.7` | `1.6 / 1.6` | `1.4 / 1.1` | `1.9 / 2.7` | `56.2` | Rounding noise only (`≤ 3.2 mm`) |
| **J15** | `2.8 / 2.6` | `3.1 / 2.6` | `1.5 / 1.9` | `1.4 / 1.8` | `2.6 / 2.8` | `36.2` | Rounding noise only (`≤ 3.1 mm`) |

### Table 3C: Floor Contact, Hand Heights, Pelvis Ground Motion, & Orientation / Rigidity Residuals (**measured**)

| Join | Lowest foot `y` blend / `±20` (cm) | Max low-foot slide `<3cm` in blend (cm/s, joint@f) | L hand `y` blend / `±20` (cm) | R hand `y` blend / `±20` (cm) | Pelvis `v_xz` blend / 2s med (m/s) | Pelvis `a_xz` blend / 2s med (m/s²) | Pelvis net `xz` blend (cm) & `y` blend (cm) | Max rot `hd/ear/sh/hip` (`°/f`) | Rigidity `handErr` (mm) / `earErr` |
|---|---:|---|---:|---:|---:|---:|---|---|---|
| **J01** | `1.0–1.0` / `1.0–1.4` | `135.0` (`lHeel@97`, step start) | `69.9–71.0` / `69.6–72.4` | `69.5–71.4` / `66.6–72.4` | `0.35 / 0.24` | `5.4 / 1.8` | `4.7 cm` · `y 83.0–85.7` | `2.7 / 2.7 / 2.3 / 2.2` | `7.92` / `0.82` |
| **J02** | `1.0–7.3` / `0.9–7.3` | `209.4` (`rToe@897`, leg tuck) | `90.3–173.7` / `1.0–176.0` | `90.2–178.3` / `0.9–189.2` | `0.63 / 0.13` | `5.7 / 2.0` | `10.6 cm` · `y 20.8–82.6` | `4.5 / 4.6 / 5.2 / 4.6` | `1.81` / `1.57` |
| **J03** | `1.0–1.5` / `0.9–5.1` | `153.5` (`lToe@1063`, landing) | `4.2–126.6` / `0.8–136.9` | `4.0–131.9` / `0.8–140.4` | `0.96 / 0.43` | `13.3 / 4.0` | `34.4 cm` · `y 26.3–49.6` | `11.5 / 15.3 / 5.8 / 5.1` | `4.76` / **`19.83`** |
| **J04** | `1.0–4.3` / `0.9–5.6` | `93.1` (`rToe@1090`) | `3.6–88.0` / `0.9–134.8` | `13.9–51.9` / `2.2–137.1` | `0.54 / 0.58` | `7.2 / 5.8` | `7.5 cm` · `y 26.2–44.7` | `17.5 / 11.7 / 11.5 / 6.9` | `7.21` / `1.69` |
| **J05** | `1.0–5.0` / `0.9–5.6` | `807.4` (`rToe@1110`, floor sweep) | `4.5–24.9` / `0.9–66.4` | `2.6–34.6` / `2.2–70.3` | `1.56 / 0.64` | `14.1 / 7.2` | `43.2 cm` · `y 45.1–50.1` | **`20.3 / 35.8 / 14.4 / 20.8`** | `4.03` / **`15.62`** |
| **J06** | `0.9–1.0` / `0.9–1.4` | `262.0` (`rToe@1941`, `lToe=0`) | `62.0–124.5` / `2.4–183.5` | `5.0–149.3` / `2.4–157.5` | `1.85 / 0.68` | `10.9 / 5.8` | `40.8 cm` · `y 31.3–53.8` | `19.8 / 18.5 / 19.0 / 12.0` | `6.70` / `2.59` |
| **J07** | `0.9–1.0` / `0.9–2.7` | `690.0` (`lToe@2022`, plant; `0` on `2025–35`) | `29.1–93.8` / `1.8–141.9` | `2.7–143.6` / `2.3–143.6` | `1.81 / 0.96` | `23.1 / 10.5` | `20.3 cm` · `y 43.0–80.1` | `11.7 / 11.0 / 19.0 / 15.5` | **`32.93`** / `1.44` |
| **J08** | `0.9–1.0` / `0.9–3.6` | `444.1` (`lToe@2074`, pivot; `0` from `2076`) | `31.9–110.2` / `2.4–169.7` | `11.7–159.2` / `2.3–159.2` | `1.70 / 0.85` | `18.9 / 7.4` | `43.2 cm` · `y 22.6–67.9` | `25.6 / 23.8 / 16.0 / 14.6` | `10.66` / `1.55` |
| **J09** | `0.9–2.4` / `0.9–2.4` | `215.5` (`rToe@2167`; `0` from `2173`) | `4.8–165.8` / `2.3–180.7` | `6.6–173.5` / `2.0–182.0` | `1.71 / 0.91` | `9.9 / 7.7` | `27.0 cm` · `y 54.1–86.8` | `30.9 / 33.6 / 20.6 / 19.3` | `5.73` / `3.53` |
| **J10** | `2.0–6.8` / `1.0–7.5` | `214.8` (`rToe@2226`, seated shift) | `20.8–114.5` / `5.7–114.5` | `1.7–44.6` / `1.0–111.4` | `0.13 / 0.08` | `2.5 / 0.9` | `1.9 cm` · `y 14.1–18.4` | `14.6 / 6.3 / 5.7 / 1.6` | `7.52` / `1.60` |
| **J11** | `0.9–4.5` / `0.9–4.5` | `616.9` (`lToe@2302`, glides `~50 cm` on `2305–13`) | `12.6–40.5` / `9.0–60.8` | `5.5–36.4` / `1.1–90.6` | `0.96 / 0.28` | `8.0 / 2.7` | `28.7 cm` · `y 22.4–52.7` | `12.2 / 13.0 / 3.8 / 4.8` | `2.31` / `0.84` |
| **J12** | `0.9–1.0` / `0.9–1.1` | `103.4` (`rToe@3019`, `lToe=0`) | `10.1–160.6` / `5.0–176.0` | `4.6–150.3` / `2.3–173.0` | `1.02 / 0.52` | `13.6 / 6.0` | `13.0 cm` · `y 57.2–75.7` | `11.9 / 8.3 / 6.3 / 9.8` | `3.55` / `1.41` |
| **J13** | `0.9–1.0` / `0.9–1.0` | `288.0` (`rToe@3045`, `1.0 m` lunge sweep) | `40.4–155.1` / `5.0–155.1` | `4.9–135.1` / `2.3–172.2` | `0.97 / 0.43` | `10.9 / 5.2` | `20.7 cm` · `y 75.2–84.9` | `10.3 / 7.4 / 7.0 / 8.0` | `6.54` / `3.93` |
| **J14** | `1.0–6.4` / `0.9–7.8` | `15.0` (`rToe@3435`) | `18.7–101.5` / `4.4–114.3` | `18.2–79.4` / `4.6–90.7` | `0.78 / 0.18` | `9.0 / 2.0` | `5.3 cm` · `y 11.1–53.0` (`+5.9 cm` rebound) | `10.8 / 8.2 / 5.5 / 2.8` | `5.72` / `2.23` |
| **J15** | `5.5–8.0` / `5.5–8.0` | `0.0` (crossed feet `>5.5 cm`; **`lToe` glides `22.5 cm` in `+z` at `102 cm/s`**) | `20.0–34.7` / `14.7–56.1` | `27.1–34.9` / `24.4–52.2` | `0.12 / 0.03` (`4.0×`) | `2.0 / 0.0` | **`3.2 cm` drift while seated** · `y 16.8–17.7` | `4.4 / 4.4 / 1.4 / 1.4` | `7.49` / `2.10` |

### Key physical findings behind the numbers

- **No join drops a resting hand off the floor:** Because `settle.py` dilates the floor trigger outward by `±6` frames before smoothing (`σ = 2.5`), every floor-work entry (`J02, J04, J06, J08, J12, J14`) completes `fl → 1` *before* the hand or seat bears full weight, and every exit (`J03, J05, J07, J09, J10, J11, J13`) begins *after* the hand is already lifting cleanly away from the floor.
- **`J15` (`123.00 s`) is a pure seated-depth morph (measured):** For 25 frames before `J15` (`f3665–3689`), `lToe` is stationary at `(+151.3, 8.0, +2.0 cm)`. For 25 frames after (`f3701–3725`), `lToe` is stationary again at `(+156.0, 6.0, +25.1 cm)`. Exclusively during the 12-frame blend (`f3689–3701`), `lToe` glides `+22.5 cm` in `+z` (`+4.7 cm` in `x`), `rToe` rises `+5.0 cm` and moves `+6.7 cm` in `+z`, and the seated pelvis drifts `-2.9 cm` in `x` and `-1.9 cm` in `z`. Because the dancer is sitting still while gently raising her torso/arms, this morph has tiny raw acceleration (`22.5 m/s²`) yet produces an `18.1×` post-`prepareClip` `lToe` spike and a clear leg shift in `join_15_123.00s.png`.
- **`J05` (`37.20 s`) has the sharpest orientation disagreement (measured):** In 1st pass (`f1112`), her chest was twisted `+53.2°` ahead of her hips and her ear line lagged her body turn. During the 8-frame blend (`f1110–1117`), `earErr` hits `15.62` (#2 in the whole dance), `ear` whips `35.8°/frame` (`1,075°/s`, `>200°` in 7 frames — exceeding `figure.js`'s `20°/frame` DP head-roll cap!), and `hips` snap `94°` in 5 frames to untwist `+53° → −1°`.
- **`J03` (`35.30 s`) has the largest ear–nose warp (`earErr = 19.83`, `11.4°` off-orthogonal, #1 in the dance):** Between `f1055` and `f1062` her ear line swings `+67°` (`15.3°/frame`) and immediately turns back `−27°`, indicating a 1st-vs-2nd-pass head-yaw disagreement during the rise.
- **`J07` (`67.60 s`) looks alarming in raw numbers but is real spin choreography (inferred from continuous trajectories):** `lToe`'s `165.9 m/s²` (`65.2×`) at `f2022` is a hard foot plant (`690 → 348 → 107 → 3 cm/s`), after which both feet lock at `0.0 cm/s` for 11 frames (`f2025–2035`). The `rHand` `155.9 m/s²` (`f2032`) and `lHand` `231.8 m/s²` (`f2038`, pure 2nd pass) belong to one continuous, accelerating 230° stand-up pirouette (`join_07_67.60s.png`).
- **`J11` (`76.87 s`) and `J13` (`101.30 s`) low-foot slides are continuous sweeps, not join kinks (measured):** At `J11`, `lToe` is already moving `178 → 336 cm/s` at `f2296–2300` (inside 1st pass) and decelerates monotonically to `0` at `f2314` with `A ≤ 19 m/s²` across `f2304–2312`. At `J13`, `rToe` sweeps a continuous `1.00 m` arc (`x = −25 → −124 cm`, `f3039–3055`) along `y = 1.0–2.4 cm` while `lToe` remains pinned at `0.0 cm/s`.
- **`J14` (`114.30 s`) has a subtle `+5.9 cm` sit-down rebound (measured):** While dropping at `-2.34 m/s`, `pelvis_y` bottoms out at `11.1 cm` (`f3430`, blend centre) and lifts `+5.9 cm` back up to `17.0 cm` over 5 frames (`f3431–3435`) before settling at `16.3 cm`.

---

## 4. Comparison: 10 Worst Non-Join, Non-Cut Moments in the Whole Dance

To test whether the joins stand out, every frame within `±3` frames of a camera cut and `±20` frames of any of the 15 joins was excluded, and the top 10 non-overlapping peaks (separated by `≥ 15` frames) were ranked by maximum single-joint acceleration across all 32 joints (**measured**; ranking by primary-24 acceleration selects the exact same 10 frames).

| Rank | Frame (time s) | Seg / Pass | Worst joint (all 32 / prim 24) | `V` (m/s, `×`2s) | `A` (m/s², `×`2s) | `J` (m/s³, `×`2s) | Shape (`>2×` run, FWHM) | Post-`prepareClip` `A` (prim 24) | Max limb Δ `±20` (mm) | Foot `y` (cm) & slide (cm/s) | L / R hand `y` (cm) | Pelvis `v_xz` / `a_xz` (vs 2s med) | Physical cause (**inferred**) |
|---:|---:|---|---|---:|---:|---:|---|---:|---:|---:|---:|---|---|
| **1** | **2355** (`78.50`) | 4 / `2nd` | `lThumb` / `lHand` | `8.83` (`2.8×`) | **`302.0`** (`17.8×`) / `276.6` (`15.1×`) | **`11,321`** (`30.8×`) | slide (`20f`, FWHM `3f`) | `121.9` (`lWrist`) | `2.7` | `1.0–1.6` · `408.1` | `120–174` / `93–148` | `1.29/1.11` · `2.5/3.2` | Fast arm whip / tracker jitter (shoulders steady `≤1.7°/f`; cut >55% by `prepareClip`) |
| **2** | **2873** (`95.77`) | 5 / `2nd` | `rPinky` / `rHand` | `4.57` (`1.9×`) | **`299.0`** (`8.0×`) / `292.9` (`7.9×`) | **`11,128`** (`10.7×`) | **pop** (`3f`, FWHM `1f`, sharp `2.93`) | `118.6` (`rWrist`) | `3.6` | `1.0–2.0` · `306.5` | `86–133` / `82–135` | `2.87/1.26` · `8.5/5.8` | 1-frame 2nd-pass right-arm pop (`handErr = 30.2 mm`; cut 60% by `prepareClip`) |
| **3** | **2527** (`84.23`) | 4 / `2nd` | `lIndex` / `lHand` | `13.21` (`3.4×`) | **`235.9`** (`4.2×`) / `234.9` (`4.3×`) | `7,833` (`5.5×`) | slide (`4f`, FWHM `4f`) | `244.4` (`lHand`) | `2.7` | `1.0–1.7` · `225.7` | `116–130` / `109–118` | `1.17/0.73` · `22.6/7.3` | Real high-speed spin (`sh 26°/f`, `780°/s`); survives `prepareClip` |
| **4** | **1456** (`48.53`) | 2 / `2nd` | `lIndex` / `lHand` | `12.36` (`2.5×`) | **`232.5`** (`5.1×`) / `226.7` (`5.0×`) | `5,405` (`7.0×`) | slide (`6f`, FWHM `4f`) | `204.7` (`lHand`) | `2.6` | `1.0–4.1` · `3.0` | `64–97` / `84–86` | `0.87/0.51` · `11.8/5.7` | Real fast spinning arm fling (`sh 16°/f`, feet planted) |
| **5** | **1876** (`62.53`) | 2 / `2nd` | `lIndex` / `lHand` | `12.05` (`2.5×`) | **`222.9`** (`3.5×`) / `219.2` (`3.4×`) | `5,278` (`5.5×`) | slide (`6f`, FWHM `10f`) | `170.3` (`lWrist`) | `2.8` | `0.9–1.2` · `201.0` | `116–136` / `132–142` | `0.84/0.62` · `10.8/7.0` | Real fast spin (`sh 25°/f`; `handErr = 32.0 mm`) |
| **6** | **2412** (`80.40`) | 4 / `2nd` | `rKnee` *(same 24)* | `5.57` (`3.7×`) | **`208.9`** (`13.1×`) | `7,791` (`15.2×`) | slide (`8f`, FWHM `2f`) | `97.4` (`rToe`) | `2.5` | `12.1–43.5` · `0.0` | `180–203` / `165–193` | `1.64/1.47` · `31.8/7.0` | Jump + near-straight-leg knee IK snap (`hip–ankle 75.6 cm / 79.4 cm`) |
| **7** | **1192** (`39.73`) | 1 / `2nd` | `rKnee` *(same 24)* | `5.72` (`5.6×`) | **`172.8`** (`15.7×`) | `7,850` (`28.3×`) | slide (`6f`, FWHM `3f`) | `93.4` (`lHand`) | `2.2` | `1.0–1.0` · `146.5` | `96–138` / `100–106` | `0.96/0.51` · `4.8/4.5` | Near-straight-leg knee IK snap during foot pinning (`hip–ankle 74.6 cm`) |
| **8** | **1637** (`54.57`) | 2 / `2nd` | `lIndex` / `lHand` | `9.76` (`3.9×`) | **`171.9`** (`7.2×`) / `171.4` (`7.3×`) | `4,490` (`6.6×`) | slide (`9f`, FWHM `5f`) | `156.4` (`lHand`) | `2.7` | `1.4–2.2` · `122.2` | `99–121` / `100–107` | `1.26/0.74` · `17.2/6.9` | Real fast spin (`sh 21°/f`) |
| **9** | **1262** (`42.07`) | 1 / `2nd` | `lKnee` *(same 24)* | `1.73` (`1.6×`) | **`169.4`** (`19.4×`) | `4,654` (`15.7×`) | slide (`4f`, FWHM `2f`) | `49.3` (`lKnee`) | `2.3` | `1.0–1.0` · `0.0` | `67–73` / `68–69` | `1.32/1.21` · `5.4/3.7` | Near-straight-leg knee IK snap (`hip–ankle 77.8 cm` — **inside `body.js` `LOOP` 1260–1296**) |
| **10** | **828** (`27.60`) | 0 / `2nd` | `rIndex` / `rHand` | `10.19` (`3.7×`) | **`152.2`** (`6.0×`) / `150.9` (`5.6×`) | `2,939` (`6.8×`) | slide (`12f`, FWHM `10f`) | `134.9` (`rHand`) | `2.8` | `1.0–1.1` · `162.1` | `118–119` / `111–154` | `1.05/0.77` · `13.4/4.0` | Real fast spin (`sh 22°/f`) |

*(Two additional pure 1st-pass spikes fall inside Step 3's `±20` join shoulders rather than in the table above: `f1959`, `+20` after `J06`, `rKnee A = 209.3 m/s²`, `J = 7,959 m/s³`; and `f1052`, `−7` before `J03`, `lElbow A = 181.3 m/s²`, `J = 10,208 m/s³`.)*

### Do the joins stand out?

- **On raw kinematics (speed, acceleration, jerk, pelvis acceleration): No.** Every one of the 10 non-join peaks (`152–302 m/s²`, `pelvis a_xz` up to `34.8 m/s²` at `f2414`) is larger than 14 of the 15 joins (`17.5–103.3 m/s²`), and even the single exception (`J07`, `165.9 m/s²` at `lToe`) sits below #1–#9 and is real foot-plant/spin motion. In fact, `2nd`-pass tracking/IK pops (`f2355`, `f2873`, `f2412`, `f1192`, `f1262`) are far sharper than any `settle.py` join.
- **On geometry, orientation, and stillness: Yes, selectively.** Three joins exhibit unmistakable signatures that do **not** occur as cleanly elsewhere:
  1. `J01` is the **only** location in the 3,905-frame file where bones contract by `6–12 mm`.
  2. `J03` (`earErr = 19.83`) and `J05` (`earErr = 15.62`) hold the **#1 and #2 largest ear–nose orthogonality warps** in the entire dance, with `J05` combining a `>200°` head-ear flip and `94°` hip untwist snap.
  3. `J15` produces a **`22.5 cm` depth glide of a motionless crossed foot** (`18.1×` post-`prepareClip` `lToe` median) during a quiet seated pose.

---

## 5. Stick-Figure Strips Around Every Join

Each PNG strip in `out/` renders **Front (`x, y`)** on the top row and **Side (`z, y`, `+z` toward audience to the right)** on the bottom row for exact frame offsets **`-6, -3, -1, 0, +1, +3, +6`** around each join centre `f0`. All 7 panels share a **fixed world floor line (`y = 0`) and fixed horizontal reference line (dotted)** so body shifts, height changes, and foot/hand glides are directly visible. Colour encodes the tracking share: **Orange** = 1st pass (`≥ 95%`), **Purple** = Blend zone (`5–95%`, exact `% 1st` shown), **Blue** = 2nd pass (`≤ 5%`); solid lines = trunk and right limbs, dashed/lighter lines = left limbs, black tick = nose gaze, black dot = pelvis.

- **J01 (`f92`, `3.07 s`, `1st → 2nd`, footage start):** ![J01](joins/join_01_3.07s.png)
- **J02 (`f899`, `29.97 s`, `2nd → 1st`, floor 1 IN):** (strip not kept in the repository: `join_02_29.97s.png`, made again by `joins/analyze_joins.py`)
- **J03 (`f1059`, `35.30 s`, `1st → 2nd`, floor 1 OUT):** ![J03](joins/join_03_35.30s.png)
- **J04 (`f1089`, `36.30 s`, `2nd → 1st`, floor 2 IN):** (strip not kept in the repository: `join_04_36.30s.png`, made again by `joins/analyze_joins.py`)
- **J05 (`f1116`, `37.20 s`, `1st → 2nd`, floor 2 OUT):** ![J05](joins/join_05_37.20s.png)
- **J06 (`f1939`, `64.63 s`, `2nd → 1st`, floor 3 IN):** (strip not kept in the repository: `join_06_64.63s.png`, made again by `joins/analyze_joins.py`)
- **J07 (`f2028`, `67.60 s`, `1st → 2nd`, floor 3 OUT):** (strip not kept in the repository: `join_07_67.60s.png`, made again by `joins/analyze_joins.py`)
- **J08 (`f2080`, `69.33 s`, `2nd → 1st`, floor 4 IN):** (strip not kept in the repository: `join_08_69.33s.png`, made again by `joins/analyze_joins.py`)
- **J09 (`f2172`, `72.40 s`, `1st → 2nd`, floor 4 OUT):** (strip not kept in the repository: `join_09_72.40s.png`, made again by `joins/analyze_joins.py`)
- **J10 (`f2232`, `74.40 s`, `1st → 2nd`, floor 5 OUT):** (strip not kept in the repository: `join_10_74.40s.png`, made again by `joins/analyze_joins.py`)
- **J11 (`f2306`, `76.87 s`, `1st → 2nd`, floor 6 OUT):** (strip not kept in the repository: `join_11_76.87s.png`, made again by `joins/analyze_joins.py`)
- **J12 (`f3019`, `100.63 s`, `2nd → 1st`, floor 7 IN):** (strip not kept in the repository: `join_12_100.63s.png`, made again by `joins/analyze_joins.py`)
- **J13 (`f3039`, `101.30 s`, `1st → 2nd`, floor 7 OUT):** (strip not kept in the repository: `join_13_101.30s.png`, made again by `joins/analyze_joins.py`)
- **J14 (`f3429`, `114.30 s`, `2nd → 1st`, floor 8 IN):** ![J14](joins/join_14_114.30s.png)
- **J15 (`f3690`, `123.00 s`, `1st → 2nd`, floor 8 OUT):** ![J15](joins/join_15_123.00s.png)

---

## 6. Verdicts and Smallest Repairs

Verdicts are evaluated for a viewer watching the browser game (`figure.js`, fixed front audience camera, `prepareClip` smoothing + `CHAIN` length clamping, 12.5 Hz hand-drawn stroke cadence), explicitly noting where raw 3D / side-view inspection is harsher (**inferred** perceptual ratings grounded in **measured** kinematics and strip inspection).

| Join | Frame (s) | Verdict | Evidence | Needs work? | Smallest repair |
|---|---:|---|---|---|---|
| **J01** | `92` (`3.07`) | **Visible to a careful eye** *(raw/side; near-invisible in front `figure.js`)* | Measured limb shrinkage on `89–95` (`rForearm −9.7 mm`, `lWrist→lHand −11.5 mm`, `chest→neck −6.6 mm`) + quiet standing posture straighten (`pelvis_y +2.7 cm`, `chest_z +5.2 cm`, `head_z −4.6 cm` over 10 f). `figure.js` `CHAIN` cures arm/hand lengths; front camera foreshortens the `z` shift. | Optional polish | In `to_game.py` line 124, blend **bone directions** (like `settle.py`) instead of raw positions and lengthen `RAMP` from `10` to `15` frames (`frames 88–102`, stopping cleanly before `body.js` `SLOW` at `f103`). |
| **J02** | `899` (`29.97`) | **Invisible** | Smooth vertical descent into sit (`lHand 60.8 m/s²`, `2.9×`; `fig24 55.4`), zero limb change (`≤2.4 mm`), tiny rigidity residual (`handErr 1.81 mm`, `earErr 1.57`), clean strip. | No | — |
| **J03** | `1059` (`35.30`) | **Visible to a careful eye** *(head only; body invisible)* | Mild limb kinematics (`lToe 55.5 m/s²`, `3.1×`; `fig24 50.2`), feet clean, **but** `#1` dance-wide `earErr = 19.83` (`11.4°` warp) as ear line swings `+67°` (`15.3°/f`) then reverses `−27°` mid-rise. Partially hidden by downward gaze and `figure.js` DP roll smoothing. | Optional polish | Blend head rotation via SLERP (rather than independent `nose`/`Ear` vectors) or widen head cross-fade over `frames 1051–1067` (`σ = 4.0`). |
| **J04** | `1089` (`36.30`) | **Invisible** | Smooth dive to left hand (`lHand 78.0 m/s²`, `2.5×`; `fig24 61.6`), pelvis speed below 2s median (`0.54` vs `0.58 m/s`), limbs `≤2.7 mm`, clean strip. | No | — |
| **J05** | `1116` (`37.20`) | **Visible to a careful eye** *(worst intra-action kink)* | `#2` dance-wide `earErr = 15.62`; ear line whips `35.8°/f` (`1,075°/s`, `>200°` in 7 f — exceeding `figure.js`'s `20°/f` DP head-roll limit) while hips snap `94°` in 5 f to untwist `+53° → −1°`; `rKnee 95.7 m/s²` (`5.7×`, `fig24 75.2`). Partially masked by fast low floor crawl/turn. | **Yes (#2 priority)** | Delay and widen exit cross-fade over **`frames 1110–1130`** (`σ = 4.5–5.0`, ~0.6 s) so the blend finishes *after* the hips complete their turn, and SLERP head/pelvis facing. |
| **J06** | `1939` (`64.63`) | **Invisible** | Fast lunge dive (`lWrist 79.0 m/s²`, only `1.9×` median; `fig24 73.3`), left foot glued at `0.0 cm/s`, limbs `≤2.9 mm`, smooth strip. | No | — |
| **J07** | `2028` (`67.60`) | **Invisible** *(fast spin masks `handErr`)* | High raw numbers (`lToe 165.9 m/s²` @ `2022`, `rHand 155.9 m/s²` @ `2032`, `fig24 145.6`, `handErr 32.9 mm`) are a real foot plant (both feet lock `0.0 cm/s` on `2025–2035`) plus a continuous 230° stand-up pirouette (`join_07_67.60s.png`); `figure.js` DP-smooths palm roll. | No | — *(if desired, SLERP hand clusters in `settle.py` to remove `handErr` everywhere).* |
| **J08** | `2080` (`69.33`) | **Invisible** | Repeat of J06 dive; leading-edge pivot (`lAnkle 103.3 m/s²` @ `2074`, `fig24 73.0`, `1.6×` median), left foot locks `0.0 cm/s` from `2076`, smooth strip. | No | — |
| **J09** | `2172` (`72.40`) | **Invisible** | Clean rise into fast turn (`lHand 92.6 m/s²`, `2.9×`; `fig24 78.4`); head/shoulders/hips rotate in lockstep (`earErr ≤ 3.53`), 0.37 s before camera cut `2183`. | No | — |
| **J10** | `2232` (`74.40`) | **Invisible** | Seated pelvis stable (`net 1.9 cm`, `v_xz ≤ 0.13 m/s`); smooth wide arm arcs (`rHand 92.5 m/s²`, `3.4×`; `fig24 86.9`), limbs `≤2.7 mm`, clean strip. | No | — |
| **J11** | `2306` (`76.87`) | **Invisible** *(join itself)* | Blend core (`f2304–2312`) is ultra-calm (`12–19 m/s²`, `fig24 29.8`, `earErr 0.84`). The long `~50 cm` left-foot floor glide (`f2305–2313`) begins smoothly at `f2296` inside pure 1st pass with no kink at `f2306`. | No | — |
| **J12** | `3019` (`100.63`) | **Invisible** | Clean forward fold to touch floor (`rHand 83.4 m/s²`, `4.0×`; `fig24 65.8`), left foot glued at `0.0 cm/s`, limbs `≤3.0 mm`, smooth strip. | No | — |
| **J13** | `3039` (`101.30`) | **Invisible** | Clean rise out of hand touch (`lHand 57.5 m/s²`, `2.6×`; `fig24 52.6`), left foot glued `0.0 cm/s`; right-foot floor sweep is a continuous `1.00 m` lunge (`f3039–3055`). | No | — |
| **J14** | `3429` (`114.30`) | **Visible to a careful eye** *(very mild)* | Fast sit-down (`pelvis_y` drops at `-2.34 m/s`) bottoms at `11.1 cm` (`f3430`) and rebounds `+5.9 cm` to `17.0 cm` over 5 frames (`f3431–3435`) with a brief 2-frame `lHand` pop (`39.5 m/s²`, `3.9×`; `fig24 27.7`). Reads plausibly like settling onto the floor. | Optional polish | Start `J14`'s lead-in ~5 frames earlier (`frames 3418–3436`, `σ = 4.0`) to damp the `5.9 cm` seat rebound. |
| **J15** | `3690` (`123.00`) | **Plainly visible** *(side/3/4 view)* / **Visible to a careful eye** *(front game view)* | **Unmistakable static-pose morph:** while seated still, `lToe` is frozen before (`f3665–3689`) and after (`f3701–3725`) yet glides **`+22.5 cm` in `+z` and `+4.7 cm` in `x`** (`102 cm/s`, `18.1×` `fig24` `lToe` median), `rToe` lifts `+5.0 cm`, and `pelvis` drifts `3.2 cm` exclusively during the 12-frame blend (`join_15_123.00s.png`). | **Yes (#1 priority)** | Widen the `J15` exit cross-fade to a 2.0-second ramp across **`frames 3670–3730`** (`122.3–124.3 s`, `σ ≈ 15` or 60-frame smoothstep) to fold the depth shift into her slow torso uncurl while finishing `2.7 s` before `body.js`'s `berit-sit` slice (`127.0–128.6 s`). |

---

## 7. What Could Not Be Checked & Uncertainty Summary

- **Exact `measured` vs `inferred` boundary:**
  - **Measured directly from `tree/motion/motion.json` and code:** all decoded joint coordinates, bone lengths, velocities, accelerations, jerks, 2-second medians, foot/hand heights, pelvis displacements, angular steps, `handErr`/`earErr` rigidity residuals, post-`prepareClip` position kinematics, camera cut boundaries, and `J01`'s exact frame span (`88–97`).
  - **Inferred:** `J02`–`J15`'s exact centre frames (`±1` frame, from combining `settle.py`'s rule, `README.md`'s 0.1 s intervals, and measured `handErr`/`earErr` transitions); the split between real choreography vs tracking-pass delta at each join; and live perceptual visibility in the browser renderer.
- **Items that could not be checked:**
  1. **Original pre-settle files (`motion.before-gemx.json` and `motion.gemx.json`) are not in `tree/`** (`README.md` line 12). Without both source tracks, `settle.py`'s `floats(a, b, ix)` could not be re-evaluated directly, so: (a) `J02`–`J15` centres carry `±1` frame uncertainty; (b) we could not confirm whether any **sub-0.5 partial blend** (`0 < fl ≤ 0.5`) occurred without being printed in `README.md` (specifically around `f2990–2992`, `99.7 s`, where `lHand` touched `2.6 cm` for 3 frames — kinematically benign either way); and (c) we could not directly measure the pure `b − a` pose gap at each join.
  2. **Original dance footage (`~/marking-tracking/`) is absent:** We could not verify ground-truth contact against video (e.g., whether her left foot truly slid on the floor at `J11` / right foot at `J13`, or which tracking matched her real crossed-leg depth at `J15`).
  3. **No live WebGL2 browser playback:** We ported `prepareClip`'s exact position filter and `CHAIN` clamping (`figure.js` lines 253–271) and visually inspected all 15 static stick-figure strips, but did not execute `figure.js`'s WebGL2 shaders, DP limb-roll solver (`TW`), cloth simulation, or 12.5 Hz charcoal/oil stroke renewal in a live browser, nor `body.js`'s runtime foot-locking IK.
  4. **Per-step foot-pinning blends (`k` in `settle.py` lines 48–62):** `settle.py` blends planted feet to the 1st pass on every footstep throughout the dance, not only at the 15 whole-body joins. Individual footstep blends were not catalogued as joins, though the Step 4 whole-dance scan surfaced the worst resulting near-straight-leg knee IK pops (`f2412`, `f1192`, and `f1262` inside `body.js`'s `LOOP`).
