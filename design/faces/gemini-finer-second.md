# Marking (Chapter One): Faces Round 2 Report

All captures taken on today's `main` picture sizes (`play/src/drawn.js` untouched), `1440x860` CSS pixels, `deviceScaleFactor: 2`, Apple M2 Max GPU, quality `3` (`ultra`), painted figures throughout. Round 2 pictures live in `out/round2/`.

**Sound:** Nobody listened to the sound.

---

## 1. What Changed in `src/figure.js` (Against Round 1 / `tree` Base for B, C, D)

Only `src/figure.js` was edited (`play/src/drawn.js` is unchanged from `main`, and `play/dist/app.js` was rebuilt with `node build.mjs`). Full diff against `main` is in `out/faces-2.patch`.

### B. Smooth ramp for near-view face detail (`features()`)

- **Old (round 1 on `tree`):**
  ```js
  const near=.25/((cam.z-head.P[2])*cam.tan)*T.h/2>120,fa={...FACE,...o.who.face},P=a=>h(a[0],a[1],a[2]),fr=o.who.fringe?.[0]<1,fw=1/Math.max(1,o.who.line);
  const nM=nrm(add(F,head.L,sL*.8)),soft=k=>o.who.hair.map((v,i)=>Math.min(1,v*(k[i]??k))),tap=u=>.72+.28*Math.sin(u*Math.PI);
  ...
  if(fa.under&&near)line3(o,[h(s*.020,-.0075,.0815),h(s*.032,-.0098,.0765),h(s*.043,-.0072,.0685)],n,{...E(103+s,.36*fw),press:tap,g:1,face:.25},fa.under);}
  if(near)line3(o,[h(sL*.004,-.0255,.098),h(sL*.013,-.0235,.092),h(sL*.0145,-.0185,.090)],nM,{...E(39,.40*fw),tol:.055,face:.05},.54);
  ...
  if(fa.frown&&near){line3(o,[h(.0040,.030,.0905),h(.0030,.020,.0915)],F,{...E(108,.40*fw),g:1},fa.frown);if(fa.tache)line3(o,[h(-.026,.042,.081),h(0,.0435,.088),h(.026,.042,.081)],F,{...E(107,.34*fw),c:soft(.48),g:1,press:tap},.38);}
  ```
- **New:**
  ```js
  const near=sstep(88,128,.25/((cam.z-head.P[2])*cam.tan)*T.h/2),fa={...FACE,...o.who.face},P=a=>h(a[0],a[1],a[2]),fr=o.who.fringe?.[0]<1,fw=1/Math.max(1,o.who.line); /* a thick body's bolder outline does not thicken the face's fine pen; near ramps fine face marks in smoothly with head size */
  const nM=nrm(add(F,head.L,sL*.8)),soft=k=>o.who.hair.map((v,i)=>Math.min(1,v*(k[i]??k))),tap=u=>.72+.28*Math.sin(u*Math.PI),nd=(id,w)=>({...E(id,w),a:S.a*near}),np=.55+.45*near;
  ...
  if(fa.under&&near>.01)line3(o,[h(s*.020,-.0075,.0815),h(s*.032,-.0098,.0765),h(s*.043,-.0072,.0685)],n,{...nd(103+s,.38*fw),press:tap,g:1,face:.25},fa.under*np);}
  if(near>.01)line3(o,[h(sL*.003,-.0260,.098),h(sL*.0125,-.0245,.0925),h(sL*.0155,-.0185,.0895)],nM,{...nd(39,.42*fw),tol:.055,face:.05},.58*np);
  ...
  if(near>.01){if(fa.frown&&fc>.55)line3(o,[h(.0040,.033,.0900),h(.0030,.019,.0915)],F,{...nd(108,.38*fw),c:soft(.44),g:1},fa.frown*np);if(fa.tache)line3(o,[h(-.026,.042,.081),h(0,.0435,.088),h(.026,.042,.081)],F,{...nd(107,.36*fw),c:soft(.48),g:1,press:tap},.40*np);}
  ```
- **Why:** Replaces the `> 120` switch with `sstep(88, 128, headPx)` scaling both stroke alpha (`S.a * near`) and pressure (`0.55 + 0.45 * near`). Scaling alpha as well as pressure prevents charcoal grain peaks from leaving isolated specks near zero. Result: `0.00` on Patten Row (`h25 = 86.5`), `~0.33` on tide steps (`h25 = 103`), `0.78–0.99` across stage depth (`h25 = 116–126`, max step change `0.06` per 16 px height), and `1.00` on shop, lobby, and tram (`147–153`).

### C. Berit's forehead furrow removed (`PEOPLE.berit.face`, `features()`)

- **Old (`PEOPLE.berit.face`):**
  ```js
  under:.42,frown:.34
  ```
- **New (`PEOPLE.berit.face`):**
  ```js
  under:.42
  ```
- **Also in `features()` (Ambrose's `frown` `E(108)`):** Lengthened from `y = .020..030` in stark dark ink to `y = .019..033` in warm dark hair-brown `c: soft(.44)` and gated on `fc > .55`, so Ambrose's crease reads as skin fold in 3/4 view (`06a`, `06b`, `08`) rather than a single dark dot.
- **Why:** `design/portraits/berit.jpg` has no brow furrow; at game head sizes the short vertical mark read as a dark mole on her forehead (`out/mine/06a-shop-decision-berit-3x.png`, `out/round2/base/08-shop-wide-berit-3x.png`).

### D. Small-size face survivability at main's picture sizes (`features()`)

- **Berit profile mouth (`fc <= .45`):**
  - Old: `{...E(37,.56*fw),press:tap,tol:.065},.82`
  - New: `{...E(37,.60*fw),press:tap,tol:.065},.86`
  - Why: At `1008 px` on the lean (`1.23×` enlarged), Berit's profile mouth (`round2/base/04-lean-berit-3x.png`) nearly faded to a faint grey notch; slightly fuller width and pressure keep it crisp on `04-lean` without thickening `09-patten-walk` (`86.5 px`).
- **Ambrose moustache (`fa.tache`):**
  - Old: `c:soft(.80),face:-.05,tol:.06},.78`
  - New: `c:soft(.72),face:-.05,tol:.06},.82`
  - Why: At `1008 px` (`05-steps-count`) and `1168 px` (`07b-stage-restore-c6`), `soft(.80)` nearly vanished into the pale beard; `soft(.72)` keeps it readable as silver-grey across all sizes.
- **Nostril wing (`E(39)`) and under-eye (`E(103+s)`):**
  - Slightly extended the nostril arc (`x = .003..0155`, width `.42*fw`, base pressure `.58`) and nudged under-eye width `.36*fw → .38*fw` so they form coherent soft curves at `1168–1232 px` instead of breaking into 1-pixel specks (`round2/base/07b-stage-restore-c6-berit-3x.png`).

---

## 2. Proof Sheet for Point B

- **17-height continuity sheet (`1008` to `1264` in steps of `16`, both Berit and Ambrose):** `out/round2/sheet-ramp-1008-1264.png`
- **Game-size endpoint sheet (`848`, `1008`, `1136`, `1232`, `1500`):** `out/round2/sheet-ramp-endpoints.png`
- **Result:** Across all 17 heights from `1008` (`h25 = 103.3`, `near = 0.33`) to `1264` (`h25 = 129.6`, `near = 1.00`), no feature pops or switches between any two neighbours. Mean absolute RGB difference on the face between adjacent 16 px steps stays smooth throughout (`berit`: min `6.41`, med `7.73`, max `11.08` at `1040→1056`; `ambrose`: min `5.49`, med `7.31`, max `9.05` at `1248→1264` — pixel-grid resampling only, zero step spike). At `H = 848` (Patten Row), `near = 0.00` leaves zero fine-stroke specks.

---

## 3. Crops for Points C and D (Main's Picture Sizes, One Line Each)

All final crops live in `out/round2/after/` (with baseline round-1-on-main crops in `out/round2/base/` for comparison):

- **`round2/after/01-tram-seated-berit-3x.png` (`1776×1500`, `h25 = 153.1`, `1.103×`):** Brow clear under fringe, open eye, under-eye crease, nostril curve, and profile mouth all read cleanly; slightly softer than at 1792 px but fully legible.
- **`round2/after/02-tram-hands-berit-3x.png` (`1776×1500`, `h25 = 153.1`, `1.103×`):** Brow, eye, nostril, and quiet profile mouth read cleanly in steep downward pitch; under-eye crease breaks lightly on paper grain but still reads as lower-lid shadow.
- **`round2/after/04-lean-berit-3x.png` (`1200×1008`, `h25 = 102.9`, `1.230×`):** Brow under fringe, open eye, and profile mouth now read clearly (improved over `round2/base/04-lean-berit-3x.png`); soft under-eye and nostril hint enter cleanly with no specks (Ambrose is turned away in this pose).
- **`round2/after/05-steps-count-berit-3x.png` (`1200×1008`, `h25 = 102.9`, `1.156×`):** Brow clear of fringe, open eye, and profile mouth all read cleanly; gentle under-eye hint without clutter.
- **`round2/after/05-steps-count-ambrose-3x.png` (`1200×1008`, `h25 = 102.9`, `1.156×`):** Heavy warm brow, clear hooded eye with distinct iris, silver-grey moustache, and dark mouth line all read cleanly, with a subtle under-eye shadow now present.
- **`round2/after/06a-shop-decision-berit-3x.png` (`1776×1500`, `h25 = 153.1`, `0.892×`):** Point C fixed — forehead mole is gone; arched brow clear of fringe, open eye, under-eye line, nostril curve, and composed mouth all read cleanly.
- **`round2/after/06a-shop-decision-ambrose-3x.png` (`1760×1488`, `h25 = 151.8`, `0.814×`):** Heavy low brows, hooded eyes with distinct irises, under-eye bags, soft warm brow furrow, quiet forehead crease, clear silver-grey moustache, and single mouth line all read clearly.
- **`round2/after/06b-shop-decision-near-ambrose-3x.png` (`1760×1488`, `h25 = 151.8`, `0.905×`):** Same features hold cleanly turned left; brow furrow reads as a soft warm crease rather than a dark dot (Berit is turned away in this pose).
- **`round2/after/07b-stage-restore-c6-berit-3x.png` (`1456×1232`, `h25 = 125.7`, `1.006×`):** Brow clear of fringe, open eye, under-eye crease, coherent nostril curve (no longer a 1-pixel speck), and profile mouth all read cleanly.
- **`round2/after/07b-stage-restore-c6-ambrose-3x.png` (`1376×1168`, `h25 = 119.2`, `1.012×`):** Heavy brow, clear eye + iris, ramped under-eye bag and nostril shadow (previously missing at `119.2 <= 120`), silver-grey moustache, and quiet mouth all read clearly.
- **`round2/after/08-shop-wide-berit-3x.png` (`1776×1500`, `h25 = 153.1`, `0.756×`):** Point C fixed — forehead mole is gone; brow, eye, under-eye, nostril, and mouth all read cleanly.
- **`round2/after/08-shop-wide-ambrose-3x.png` (`1760×1488`, `h25 = 151.8`, `0.690×`):** Full portrait likeness reads cleanly at wide distance with clear moustache, single mouth, soft brow furrow, and under-eye bags.
- **`round2/after/09-patten-walk-berit-3x.png` (`1008×848`, `h25 = 86.5`, `0.696×`, walking):** Brow under fringe, open eye, and profile mouth all read cleanly while walking; `near = 0.00` leaves zero specks or clutter.

---

## 4. Anything That Got Worse

- Nothing got worse relative to `round2/base` at main's picture sizes.
- Compared with round 1's larger canvases, `04-lean`, `05-steps-count`, and `01/02-tram` carry main's `1.10×–1.23×` canvas enlargement (accepted per Point A to avoid the ~70 ms zoom-in resize stutter).
- On `02-tram-hands-berit-3x.png` at steep downward pitch, Berit's under-eye crease still catches charcoal tooth unevenly into two light dashes; leaving it gentle rather than heavy avoids darkening her lower lid.

---

## 5. What Was Not Done

- Did not touch `play/src/drawn.js` (stays identical to `main`, per Point A).
- Did not touch `out/report-1.md` or `out/faces-1.patch`.
- Did not alter any poses, other source files, or standalone root `index.html`.
- Did not re-run frame-rate benchmarks since canvas sizing is unchanged from `main` and `features()` only adjusts stroke weights/alpha on existing strokes.
- **Nobody listened to the sound.**
