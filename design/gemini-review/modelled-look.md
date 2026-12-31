# G21: The modelled figure beside the portraits and beside the painted one

Read-only review of the second join (`repo/play/src/modelled/`, `repo/design/review/modelled-body/`), the two portraits (`repo/play/art/portraits/berit.webp`, `noor.webp`), and four live captures taken from this checkout through `node run.mjs draw`:

- `out/game-c3-floor.jpg`: live game at `?figure=modelled&chapter=3&from=floor` (Berit in coat, Noor in jacket and hard hat under the crane, Noor's portrait on the right panel).
- `out/trial-quay-tunic-1250.jpg`: trial page at `?at=quay&f=1250&play=0&coat=0&near` (second-join tunic, bare arms, and neck in stride on the quay).
- `out/trial-quay-kick-1476.jpg`: trial page at `?at=quay&f=1476&play=0&near` (second-join live coat sliding off a high kick on the quay).
- `out/trial-quay-tunic-1476.jpg`: trial page at `?at=quay&f=1476&play=0&coat=0&near` (second-join tunic, bare arms, and neck in the high kick).

---

## 1. Likeness, each head, worst first

### Berit (`berit.webp` against `heads.jpg` rows 1 and 3, `out/game-c3-floor.jpg`, `out/trial-quay-kick-1476.jpg`, `in-the-game/hat-and-binoculars.jpg`)

1. **Hair colour and the light in it — worst fault; huge close up, worse at game distance.**
   - *Portrait:* Warm medium-to-dark chestnut brown (crown median `#504133`, fringe median `#5b493a`, darks `#2b2219`) with a broad, luminous band of warm light-brown/taupe sheen sweeping across the crown and into the fringe (`#8d7a68` to `#b6947b`).
   - *Model:* Near-black / soot-charcoal (`#2e2827`–`#3c332e` in `heads.jpg`; `#141315`–`#262222` under the crane). The crown light shows only as thin, dull brown scratches buried inside a dark cap.
   - *Distance:* Close up you can still detect a hint of brown in the crown scratches. At game distance (`heads.jpg` row 3, `out/game-c3-floor.jpg`, `out/trial-quay-kick-1476.jpg`) the hair collapses into a flat black helmet that loses all warmth and melts straight into the dark river behind her.

2. **Eyes — shader bug turning sclera dark brown, plus droopy shape; huge close up, medium at game distance.**
   - *Portrait:* Clear, calm, open hazel-brown eyes with visible warm-white sclera, a level almond opening that lifts gently at the outer corner, a crisp dark upper lash line, and a bright catchlight.
   - *Model:* In `heads.jpg` row 1 (`same angle`, `front`), the eyes look dead, dark, and sad. There is **no white sclera and no catchlight at all** — the entire eye opening is filled with dark muddy brown because `look.js:68` mixes sclera toward `uCool[9]`, and slot 9 in `BERIT` (`people.js:19`) is `null` (`vec3(0,0,0)`), so both eye whites and catchlights are mixed 66% toward black-tinted skin. On top of that, the upper lid arches steeply in the middle and drops at the outer corner below the inner corner, making her look droopy and meek instead of steady.
   - *Distance:* Glaring close up; medium at game distance (`heads.jpg` row 3), where the oversized dark iris and dark sclera turn her eyes into small sad dark smudges.

3. **Hair shape (fringe, temples, and nape) — very large close up, large at game distance.**
   - *Portrait:* Soft, feathery, airy crop: thin tapered locks swept gently left-to-right across the brow with warm forehead skin peeking between fine strands, gentle crown fullness, soft feathered sideburn, and wispy hair tapering softly at the nape.
   - *Model:* Five chunky, solid black saw-tooth triangles hang stiffly over her brow (`heads.jpg` row 1 `same angle` and `front`), cut off sharply against bare skin. In `side` view, the upper-front crown bulges forward while a blunt vertical black peg drops in front of the ear with an awkward bare temple gap beside it. In `back` view, the nape ends in a flat, square, close-clipped bar that reads like a man's short back-and-sides.
   - *Distance:* Very damaging at game distance (`heads.jpg` row 3, especially `front` and the far-right tunic panel): the jagged black fringe + flat clipped sides + narrow straight lower face read unmistakably as a teenage boy's haircut rather than a 44-year-old woman's soft crop.

4. **Jaw, chin, cheeks, and face shape — large close up, medium-to-large at game distance.**
   - *Portrait:* Feminine heart-to-oval face: warm, prominent, softly rounded cheekbones tapering cleanly into a compact, delicate, rounded chin with a soft jawline.
   - *Model:* In `side` view (`heads.jpg` row 1), the chin and lower mandible hang way too low and bulbous — a long, pouchy, heavy block extending nearly 4 cm below the mouth line. In `front` view, despite narrowing the jaw and dropping the lit-side interior line, heavy dark ink still clamps the chin and rises up her left (shade-side) cheek, where a lumpy pinch appears right under the cheekbone. In `same angle`, the far cheek edge drops nearly straight vertically from temple to jaw instead of curving smoothly around the far cheekbone.
   - *Distance:* Large close up; medium-to-large at game distance (`heads.jpg` row 3 `front` and far-right tunic panel), where the long chin, straight cheek column, and thick neck combine with the hair to make her read boyish.

5. **Brows — medium-large close up, medium at game distance.**
   - *Portrait:* Refined, medium-brown, softly arched eyebrows peaking cleanly two-thirds of the way out and tapering to a fine tail.
   - *Model:* Heavy, flat, near-black ink dashes sitting almost straight across the inner two-thirds of the brow (`heads.jpg` row 1 `same angle`, `front`).
   - *Distance:* Medium-large close up; medium at game distance, where those flat dark bars add to the masculine/boyish read.

6. **Age and skin tone / modelling — medium-large close up, medium at game distance.**
   - *Portrait:* Clearly 44: warm luminous ivory-peach on the lit brow and nose (`#e2c2a2`–`#ebd1b7`), strong rosy-sienna cheek warmth (`#b8815d`–`#dcaf8e`), natural crow's feet, subtle smile folds, and fine under-eye creases.
   - *Model:* Simultaneously reads too young in structure and patchy/dirty in texture close up. The skin is a flatter, cooler putty-tan (`#be9372`–`#ca9f7c`) with blotchy olive-tan paper mottling across her cheek and jaw (`heads.jpg` row 1 `same angle`, `front`, `side`), almost no rosy cheekbone warmth left after the flush was turned down, and dark smudgy eye-socket/forehead shadows. Her nasolabial and mouth-corner lines read as faint disconnected scratches near the mouth in `front` view.
   - *Distance:* Medium-large close up; medium at game distance (once fine age lines fade out, the lack of cheekbone warmth, soft brow arch, and luminous highlight drops her apparent age to early twenties).

7. **Mouth and lips — medium close up, small at game distance.**
   - *Portrait:* Fuller, softly shaped dusty-rose lips (`#b77e64`) with a defined Cupid's bow, a rounded lower lip catching light, and a calm, slightly longer mouth line.
   - *Model:* A thin, pale, flat slit. The lip colour barely separates from beige skin (`heads.jpg` row 1 `same angle`, `front`), and in `side` profile the lips barely project forward out of the flat vertical drop to the chin.
   - *Distance:* Medium close up; small at game distance (reads a little tight/pinched, less prominent than hair and jaw).

8. **Nose — medium close up, small-to-medium at game distance.**
   - *Portrait:* Straight bridge, softly rounded tip, gentle nostril wings, lit warmly along the bridge.
   - *Model:* In `same angle`, a continuous hard black line runs down the far bridge from brow to tip, making the nose look long, sharp, and wedge-like; in `front`, dark brackets pinch the tip; in `side`, the bridge dips abruptly below the brows into a slightly snub-tipped profile.
   - *Distance:* Medium close up; small at game distance (the hard bridge line still sharpens her 3/4 face slightly).

9. **Collar and clothes — small-to-medium with coat, large without coat (at BOTH distances).**
   - *Portrait:* Dusty mauve-plum wool coat (`#80595b`) with structured tailored notched lapels sitting fairly close at the neck, over a muted slate-blue **V-neck** tunic (`#959c9d`).
   - *Model (coat on):* The plum colour and visible blue V-neck inside match well in `heads.jpg`. The main faults are in `side` view, where the back collar stands away from the nape like a stiff thick cowl, and in `front`/`same angle`, where the lapels sit slightly wide and soft around a dark neck groove.
   - *Model (coat off — `heads.jpg` row 3 far right, `necks.jpg` after, `out/trial-quay-tunic-1250.jpg`):* Two glaring faults. First, the slate-blue tunic catches **two bright bleached cream-white spotlight discs** right over her chest (`necks.jpg` `after` top row, `heads.jpg` row 3 far right) and across her belly (`out/trial-quay-tunic-1250.jpg`), making a plain blue tunic look tie-dyed. Second, the neckline switches from the portrait's V-neck (seen inside her coat) to a high round crew-neck T-shirt.
   - *Distance:* Coat collar is small at game distance; the bleached white blotches on the tunic are **large at both distances**.

10. **Forehead — small-to-medium close up, small at game distance.**
    - *Portrait:* Medium height, warm and softly lit where skin shows through the swept fringe.
    - *Model:* Covered on her left by solid black fringe teeth and abruptly bare above her right brow, darkened by a dull band of artificial AO shadow across the upper brow (`ink.js:52`) even where hair does not cover it.
    - *Distance:* Small-to-medium close up; small at game distance (secondary to the fringe shape).

---

### Noor (`noor.webp` against `heads.jpg` rows 2 and 4, `out/game-c3-floor.jpg`, `in-the-game/painted-beside-modelled.jpg`, `in-the-game/hat-and-binoculars.jpg`)

1. **Hair colour, silver-grey streaks, and the light in it — worst fault; huge close up and catastrophic at game distance.**
   - *Portrait:* Charcoal-black hair heavily streaked with bright, luminous silver-grey waves along the front hairline, temples, crown, and swept sides (crown p90 `#958475`, temples `#71624d`–`#dfb697`). Those silver-grey waves are an immediate identifier even at the 96 px portrait size.
   - *Model:* Jet-black (`#1f1e20`–`#2a2828` in `heads.jpg`; `#0d0e11`–`#191a1e` on the quay). Close up, only a few faint, thin dark-grey scratches appear along the crown; there is virtually no visible grey along the temples or front hairline.
   - *Distance:* Huge close up; **catastrophic at game distance** (`heads.jpg` row 4, `out/game-c3-floor.jpg`, `in-the-game/painted-beside-modelled.jpg`), where Noor's hair reads as a solid pitch-black lump with zero grey streak and vanishes into the dark water behind her.

2. **Forehead height and hairline — very large close up, large at game distance.**
   - *Portrait:* Compact, broad, low-to-medium forehead with wavy grey-streaked hair sweeping low across the upper brow and curving softly down at the temples.
   - *Model:* The hairline sits far too high (`y = .0800` + `.004` cap cut, locks starting at `+.009` = `.0890`), creating a tall, bare, egg-like domed forehead (`heads.jpg` row 2 `same angle`, `front`, `side`) that pushes her face down and distorts her head proportions.
   - *Distance:* Very large close up; medium-to-large at game distance (`heads.jpg` row 4 `front` and 3/4 panels visibly show the tall receding brow next to `noor.webp`).

3. **Collar and clothes (jacket colour and collar stiffness) — large close up, huge at game distance.**
   - *Portrait:* Faded warm ochre / dusty light terracotta canvas work jacket (`#cf9568` lit, `#b17049` shade, `#e2b58b` worn edges) with a flat-folded shirt-jacket collar, over a dark charcoal-grey chunky ribbed knit jumper (`#6b5e4d`, darks `#3c3123`).
   - *Model:* Even in `heads.jpg` (neutral light), the jacket is much darker, redder burnt-brick (`#904e2e`, darks `#4d3224`); under the crane (`out/game-c3-floor.jpg`, `in-the-game/painted-beside-modelled.jpg`), cool night tint pushes it into dark chocolate/rust brown (`#4b291b`–`#783a21`). In `side` view (`heads.jpg` row 2), the collar stands too tall and thick behind her neck like a raised hood/cowl rather than a folded canvas collar. The jumper's dark grey-brown colour in `heads.jpg` is much closer now (a clear second-join gain), though on the quay it sinks very dark (`#34302d`–`#1d1b1a`) and its knit lines read as rigid vertical stripes close up.
   - *Distance:* Large close up; **huge at game distance** — in `out/game-c3-floor.jpg` and `heads.jpg` row 4, the dark brown jacket immediately clashes with `noor.webp`'s faded ochre-orange jacket sitting right next to it on the page.

4. **Hair shape (lumpy cap, invisible claw clip, stiff nape pegs) — large close up, medium at game distance.**
   - *Portrait:* Thick, wind-blown, softly loose waves swept back with airy volume at the temples, escaping wispy curls around the ears and nape, and a large matte grey-taupe claw clip visibly clamping a tousled tufted bun (clearly seen even in the 3/4 portrait).
   - *Model:* In `same angle` and `front` (`heads.jpg` row 2), the hair hugs the skull in bumpy, ropey black ridges that read like a tight knit beanie or cornrows rather than loose swept waves. The claw clip is completely invisible from `same angle` (hidden behind the head) and only appears in `back` view (where it reads well, though dark); in `side` view the bun protrudes as a small pointy stub instead of a loose tufted coil. Two stiff straight black twigs hang behind her ears (`same angle`, `side`) instead of soft curled wisps.
   - *Distance:* Large close up; medium at game distance (the pulled-back bun silhouette still separates Noor from Berit cleanly, though the softness and visible clip are lost).

5. **Brows and eyes (plus missing brow scar) — large close up, medium at game distance.**
   - *Portrait:* Thick, heavy, straight-angled dark brows sitting **low** over steady, deep-set, level hooded dark-brown eyes with visible whites and a serious, direct expression — plus a prominent **pale diagonal scar cutting through her left eyebrow**.
   - *Model:* Her brows sit far too high (same height as Berit's), thin out too delicately toward the outer half, and **have no scar** (`ink.js:93` mirrors both brows identically). Her eyes share Berit's droopy outer-corner template with oversized dark irises and muddy grey-beige whites (`uCool[9]` is her shaded hat), giving her a gentle, slightly sleepy expression instead of the portrait's weathered steadiness.
   - *Distance:* Large close up; medium at game distance (the scar won't read at 96 px, but low, thick, strong dark brows would).

6. **Mouth, jaw, and chin — medium-large close up, small-to-medium at game distance.**
   - *Portrait:* Broad, firm, calm **level mouth** with fuller lips (not smiling), sculpted weathered cheekbones, firm broader jaw, and compact rounded chin.
   - *Model:* Noor inherits Berit's upturned smiling mouth (`ink.js:103`, `// shut, and nearly smiling`), so `front` Noor (`heads.jpg` row 2) looks like a warmly smirking auntie instead of the guarded crane driver in `noor.webp`. In `side` profile, her chin is even heavier and more bulbous-hanging than Berit's (`r = .0156`), protruding too far down below a flattened mouth. In `front` view, heavy dark ink under the chin pinches the lower jaw slightly pointy.
   - *Distance:* Medium-large close up; small-to-medium at game distance (the smiling mouth still softens her face too much in `heads.jpg` row 4 `front`).

7. **Nose — medium close up, small at game distance.**
   - *Portrait:* Strong, straight, slightly broader nose with a full rounded tip and warm highlight down the bridge.
   - *Model:* Too sharp/angular along the bridge in `same angle` (heavy dark outline), slightly narrow/pinched at the nostrils in `front`, and dipping too sharply at the bridge root in `side`.
   - *Distance:* Medium close up; small at game distance.

8. **Skin tone and age — medium close up, small at game distance.**
   - *Portrait:* Weathered warm golden-brown / olive-bronze skin with strong tonal range — bright warm gold highlights on forehead, nose, and chin (`#dfb58f`–`#ebccac`), rich burnt-sienna cheeks (`#a46847`), and fine weathered lines.
   - *Model:* Base midtone (`#b37f58`) is actually the closest match on either head, and separates Noor cleanly from Berit at game distance. Close up, it is too matte and flat (lacking bright golden forehead/cheekbone lift and rich terracotta cheek warmth), darkened on the upper forehead by the same artificial AO band (`ink.js:52`), and the three evenly spaced forehead wrinkles (`ink.js:106`) float awkwardly across the overly tall brow.
   - *Distance:* Medium close up; small at game distance.

---

## 2. Where each fault would be mended

Every file, line number, and value below was verified directly in `repo/play/src/modelled/` (and `model.js` / `index.js` where a fault sits outside the five named files).

| Fault | File & line | Current code / value | Change to |
|---|---|---|---|
| **Berit hair too black, no chestnut warmth** | `people.js:19` | Slot `[5]` hair: `hex3(['#241c1a', '#4a3a31', '#7a6353']), bare: .24` | `hex3(['#35261d', '#634c3b', '#95775f']), bare: .32, up: 1.10` |
| **Berit hair crown sheen too dark/faint** | `people.js:19` | Slot `[8]` hair highlight: `hex3(['#4a3a31', '#7d6758', '#a08b7a'])` | `hex3(['#685242', '#9e8570', '#c9b29a'])` |
| **Both heads' hair crushed into dark shade** | `look.js:65` & `look.js:63` | L65: `if(hair>.5){ k*=.30; d*=.75; e*=.25; }` / L63: `m==5?.52` | L65: `if(hair>.5){ k*=.62; d*=.48; e*=.48; }` / L63: `m==5?.44` |
| **Hair sheen & Noor grey streaks too weak in wash** | `look.js:68` | `if(m==5&&t==3) col=mix(col,uOpen[8],mix(.26,.66,smoothstep(.2,.7,T.z))*(1.-C.r));` | `mix(.44,.86,smoothstep(.08,.58,T.z))*(1.-.55*C.r)` |
| **Berit crown sheen too thin/scratchy** | `ink.js:111` | `h=.004+.019*h1(...)`, `h1(vec2(id,17.))>.38` | `h=.010+.026*h1(...)`, threshold `>.24` for a wider horizontal sheen band |
| **Noor hair too jet-black & grey palette too dim** | `people.js:20` | Slot `[5]`: `hex3(['#121112', '#2b292a', '#64605d']), bare: .16`; Slot `[8]`: `hex3(['#6d6862', '#aaa49c', '#dfd9ce'])` | Slot `[5]`: `hex3(['#1b1918', '#383431', '#6b655e']), bare: .22`; Slot `[8]`: `hex3(['#8b857c', '#c6bfb4', '#eee9df']), up: 1.12` |
| **Noor grey streaks barely trigger at brow & temples** | `ink.js:115` | `g<.0030*(...)`, `li>mix(.52,.95,smoothstep(.03,-.05,r.z))+.25*smoothstep(.03,-.01,r.y)` | Widen front wave `g<.0085*(...)`; lower `li` threshold to `mix(.18,.58,smoothstep(.04,-.06,r.z))` and drop the `+.25*...` temple penalty |
| **Berit eye whites & catchlights painted dark brown (`uCool[9]=0`)** | `people.js:19` & `look.js:68` | `people.js:19` slot `[9]` is `null` (so `uCool[9]` is `0,0,0`!); `look.js:68` `vec3 white=mix(uOpen[4],uCool[9],.62); ... if(t==1) col=mix(col,white,.66);` | Give `BERIT` slot `[9]` an off-white palette `{ c: hex3(['#a8a292', '#dcd6c6', '#f4f0e6']), bare: .5, grey: .5, up: 1.18 }` and in `look.js:68` change `uCool[9]` to `uOpen[9]` (`mix(uOpen[4], uOpen[9], .78)` and `mix(col, white, .82)`) so both women get clean light-responsive sclera and catchlights |
| **Droopy outer eyelids & oversized irises (both)** | `ink.js:94-95, 98` | L95 outer lid end `vec2(.0486,.0084)` (lower than inner `.0092`); peak `vec2(.0335,.0170)`; L98 iris `<.0054`, pupil `.0026`, ring `.0053` | Lift outer corner to `vec2(.0482,.0112)` (Berit) / `vec2(.0478,.0108)` (Noor), soften peak to `.0160` (Noor `up_` L94 `-.0005-.0022*N`), shrink iris `<.0044`, pupil `.0021`, ring `.0043` |
| **Berit saw-tooth fringe, blunt sideburn, square nape** | `shape.js:112, 117-118, 121` | L112 deep alternating fringe heights (`.022, .043, .038, .050, .029, .012`) & uniform nape `-.058..-.063`; L117 wide lock radii `.0165–.0190`; L118 uniform nape locks `-.070..-.076`; L121 `front*.1105` | L112 narrow fringe height range to `.034–.046` with finer gaps, soften sideburn (`±1.14` to `-.010`), taper nape higher behind ears (`-.048`) and feathered at centre (`-.072`); L117 reduce fringe lock `r` to `.009–.012`; L118 taper nape lock `r` to `.009`; L121 `front*.104` |
| **Noor forehead way too high** | `shape.js:144, 146, 153` | L144 `lerp(.0800, .0540, step(.12, .85, b))`; L146 `y0 = edge(a) + .009`; L153 `edge(a) + .004 - y` | L144 `lerp(.0660, .0460, step(.12, .85, b))`; L146 `y0 = edge(a) + .002`; L153 `edge(a) - y` (~13 mm lower hairline) |
| **Noor hair lumpy/ropey, dangling twigs, hidden clip** | `shape.js:148-153, 155-156` & `people.js:20` | L148 wave `.0050`, bump `.0030+.0032*sin`; L149 flat `.80`; L152 twigs `l = .044/.050`; L153 `solid(tops, .0017)`, `melt(c, l, .0022)`; L155 grip `s*.024, z=-.128..-.142`; `people.js:20` slot `[10]` `['#3a3b39', '#6a6b67', '#9a9b95']` | L148 wave `.0028`, bump `.0018+.0016*sin`; L149 flat `.58`; L152 shorten `l` to `.024/.026`; L153 soften melts to `.0032` and `.0040`; L150/155 widen bun (`r=.033`) and grip (`s*.030, z=-.122 to -.146, y=.024 to .092`) so it shows in 3/4 view; `people.js:20` slot `[10]` warmer taupe-grey `['#4c4842', '#7d776d', '#ada79b']` |
| **Heavy bulbous hanging chin & straight cheeks (both)** | `shape.js:102-103` & `look.js:34, 37` | `shape.js:102` chin `y=-.0785, r=noor?.0156:.0142`; jaw end `y=-.0765, r=noor?.0142:.0136`; `look.js:34` `g==4?.50`; L37 `smoothstep(-.052,-.084,k.y)` | `shape.js:102` raise chin to `y=noor?-.0735:-.0725`, trim `r=noor?.0136:.0118`; jaw end `y=-.0710, r=noor?.0135:.0120`; L103 lift Berit cheekbones to `[.0330,-.0050,.0620]`/`r=.0195`; `look.js:34` `g==4?.40`; L37 keep jaw line under chin `smoothstep(-.062,-.084,k.y)` |
| **Berit brows too flat/black; Noor brows too high/thin & missing scar** | `ink.js:93` | Berit `(.0104,.0306)->(.0300,.0336)->(.0500,.0288)`, `mix(.0030,.0013,...)`, `.96`; Noor `(.0106,.0286)->(.0310,.0338)->(.0510,.0268)`, `mix(.0036,.0013,...)` | Berit: arch to `(.0104,.0292)->(.0320,.0342)->(.0505,.0282)`, thinner `mix(.0023,.0009,...)`, strength `.72`. Noor: lower to `(.0100,.0255)->(.0305,.0292)->(.0505,.0235)`, fuller tail `mix(.0038,.0021,...)`, and mask left brow (`r.x>0.`) with a diagonal scar notch `smoothstep(.0008,.0018,abs((r.x-.032)*.82-(r.y-.029)*.57))` |
| **Mouth too pale/flat (Berit) & smirking (Noor)** | `shape.js:104-105`, `ink.js:103-104`, `look.js:68` | `shape.js:105` lip `z=.0895/.0885, r=.0046/.0060`; `ink.js:103` upturned corners `-.0514/-.0505` shared by both; `look.js:68` `t==2` `vec3(.88,.73,.71)` | `shape.js:104-105` project lips to `z=.0925/.0915` (`r=.0052/.0066` Berit); `ink.js:103` branch `uWho==1` so Noor's corners sit level at `-.0526` with wider `m.x*.92` and fuller lip mask L104; `look.js:68` deepen lip rose to `vec3(.86,.63,.58)` |
| **Nose bridge line too harsh & root dip too sharp** | `shape.js:104-105` & `look.js:33` | `shape.js:104-105` bridge starts `[0,.0200,.0868/.0860]`; `look.js:33` `g==4?.62*smoothstep(.0085,.0140,dz)` | `shape.js:104-105` start bridge at `[0,.022,.090]` (Noor tip `r=.0112`); `look.js:33` soften self-occlusion to `.42*smoothstep(.0115,.0190,dz)` |
| **Muddy forehead AO shadow (both) & Noor wrinkles too high** | `ink.js:18, 52, 106` | L52 `if(uPart==4) vO=max(vO,.55*smoothstep(.016,.040,aP.y)*step(0.,aP.z));` (`uWho` is not declared in `VS` L18, though `ink.js:165` already passes `uWho`); L106 Noor wrinkles at `y=.0452/.0530/.0605`, `.36` | Add `uWho` to `VS` uniforms at `ink.js:18`, then on L52 apply only to Berit (`uWho==0`) at `.25*smoothstep(.032,.058,aP.y)` (0 on Noor); on L106 lower Noor's creases to `y=.039/.046/.052` at strength `.24` |
| **Flat putty skin, faint cheek warmth, blotchy close-up mottling** | `people.js:19`, `ink.js:107`, `look.js:68, 70` | `people.js:19` Berit skin uses `CAST.berit.flesh` (`#cf9f7c`, `grey:.75`); `ink.js:107` `red=.34*blot(...)`, heavy `under` `.85/.75`; `look.js:68` cheek `vec3(1.06,.76,.70)` `.55`; L70 `(s2.b-.5)*.24*(1.-.5*skin)` | `people.js:19` warm Berit skin to `['#946046','#d8ab89','#f2d8bc']`, `grey:.82`; `ink.js:107` lift `red` to `.55*blot(...)`, ease eye/nose `under` to `.55/.48`; `look.js:68` warmer `vec3(1.04,.78,.66)` at `.65`; L70 reduce face mottling to `1.-.78*face` |
| **Noor jacket dark muddy brown instead of faded ochre-orange** | `people.js:20` | Slot `[1]`: `{ c: n.shirt, bare: .18, glow: .98 }` (inherits dark `#632a17/#9e4724/#c2693e` from `chapter3-people.js:28`, `grey: 0`) | `hex3(['#8b4a26', '#c97c46', '#e6ad7a']), bare: .26, grey: .45, up: 1.08, glow: 1.04` (and build lining slot `[2]` from the same brighter base) |
| **Noor trousers collapse to near-black** | `people.js:20` | Slot `[6]`: `{ c: n.cloth, bare: .18, grey: .6 }` (inherits `#1d2228/#2e363f/#4f5a65`) | `hex3(['#27313d', '#3f4c5c', '#637385']), bare: .26, grey: .55, up: 1.10` |
| **Berit tunic bleached white/cream spots on chest & hip** | `people.js:19` & `shape.js:31, 43` | `people.js:19` slot `[3]`: `{ c: hex3(c.shirt), bare: .5, grey: .55, up: 1.12 }`; `shape.js:31` `bust: .042` | Drop `bare` from `.5` to `.18` and add `glow: .96` (matching the coat's pale-wash clamp); optionally soften `WEAR.tunic.bust` `.042` -> `.036` |
| **Berit tunic crew neck vs portrait V-neck** | `ink.js:77` | Round neckline cut `length(vec2(r.x/.078, ...))` (note: cloud entry of 03:13 allowed a shallow round or small V) | If matching `berit.webp`'s V-neck, replace L77's round cut with a shallow V ending near `y = 1.435` (shallow enough not to expose the long neck) |
| **Standing collar too tall/cowl-like at nape** | `model.js:41` *(outside the 5 listed files)* | `up = lerp(.036, .018, step(.5, .95, b))` | `noor ? lerp(.024, .014, ...) : lerp(.030, .016, ...)` |
| **Lights-out sinks too dark** | `light.js:9` | `out: () => ({ lamps: [], dim: .35, rest: '#8791ad', dark: '#080b11', wet: ..., lift: .24 })` | `dim: .46, dark: '#141923', lift: .38` (and optionally a soft sky fill `s` floor of `.12` in `light.js:28` when `sum === 0` so silhouettes separate from the river) |
| **Fuzzy pen on close-up fingers & faces; lit edges lost on bright quay** | `look.js:36, 88` | L36 `mix(1.,.34,lamp)` & `1.-.88*rim*(1.-under)`; L88 `ink += texelFetch(uInk, q, 0).r * w` (3×3 blur over pen) | L36 keep a minimum lit edge (`mix(1.,.46,lamp)` and `1.-.72*rim*(1.-under)`); L88 sample `uInk` sharper (center pixel `.75` + 4-neighbours `.0625`, instead of blurring it as wide as the wet wash) |

*Could not locate in the five listed files:*
- **Noor's flat 2D hat when lifted off her head:** `index.js:28` hides the modelled hat whenever `w.hat3?.held` is true (`hat: !X.helmetOff && !w.hat3?.held`); the flat 2D drawing lives outside `play/src/modelled/` (not inspected here).
- **The 60 mm hop in Berit's tunic hem waiting for `mooring-down`:** Could not confirm the exact line without reproducing it live; `cloth.js:75, 78–80, 88–90` (short-tail radius clamp, leg side-flip push, and `calm()` smoothing) are the relevant code, not one of the five listed files.

---

## 3. Painted beside modelled in the game

Picture by picture across `in-the-game/painted-beside-modelled.jpg`, `in-the-game/hat-and-binoculars.jpg`, `in-the-game/lights-out.jpg`, `in-the-game/mooring-down-c13.jpg`, `in-the-game/mooring-noor-c11.jpg`, `in-the-game/mooring-post-hold.jpg`, and `out/game-c3-floor.jpg`.

1. **Walking, in her coat (`painted-beside-modelled.jpg` top-left; `out/game-c3-floor.jpg`):**
   - *Where modelled is worse:* Both women's near-black hair merges into the dark river and ship hull behind them. Noor's jacket turns dark muddy brown (`#4b291b`–`#783a21`) instead of the bright warm orange that reads immediately against the quay and crane leg. Noor's trousers collapse into a flat black silhouette with no leg-to-leg separation. The shaded flank of Berit's coat goes cooler violet-dark and opens onto a stark dark-navy trouser wedge, breaking up her silhouette slightly against the dark mat.
   - *Where modelled is better:* Cast shadows and dark sole contact ground both women firmly on the concrete instead of floating over ovals; Berit's coat drapes naturally round her striding knee with a real lapel; Noor's hard hat sits cleanly in 3D and her jacket clearly reads as an open work jacket over a dark jumper; reaching hands have real fingers.

2. **A watched dance: Noor (`painted-beside-modelled.jpg` top-right):**
   - *Where modelled is worse:* Noor's dark brown jacket sinks into the dark river wall, losing the instant readability her bright jacket had against the grey-dark water. Her trousers fuse into flat dark ink with no fold tone, her boots blend into the dark rubber belt, and the soft outer pen makes her raised arms read slightly dimmer against the water.
   - *Where modelled is better:* The torso and sleeves hold real boxy canvas-jacket form instead of a flat stretch; the cast shadow anchors her lunge cleanly to the belt.

3. **A learned round, hands on the ground (`painted-beside-modelled.jpg` row 2 left; `mooring-down-c13.jpg`, `mooring-noor-c11.jpg`):**
   - *Where modelled is worse:* Berit's blue tunic catches a bright bleached cream-white patch across her upper back/shoulder that competes with the bright quay concrete, while her black hair drops into a dark lump near the mat. Her lit back and pale bare arms lose their outline against the light concrete quay wall because the lit-side pen drops out too hard. Her planted hands splay stiffly like thin pale twigs on the mat, and her bare forearms look spindly above the wrists. Noor's jacket is again too brown-dark and her bent trousers merge both legs into one black mass.
   - *Where modelled is better:* Berit's shoulders, back, lifted bare foot, and hanging tunic read with believable weight and 3D turn; Noor's open jacket over charcoal jumper stays true to her portrait even in motion.

4. **The same round, low and turning (`painted-beside-modelled.jpg` row 2 right):**
   - *Where modelled is worse:* Crouching Noor is much darker overall (brown jacket + pitch-black hair disappearing into the curb/water). Berit's cropped dark trousers go flat black across the thighs; her planted right bare foot reads slightly long and pale-flat against the mat, and her tunic catches pale specular-like blotches on her right shoulder blade while staying overly smooth across the bent waist.
   - *Where modelled is better:* Back of Berit's head and neck sit cleanly without distortion; her wide outstretched arms and open hands read clearly with crisp wrist taper; shadows ground both crouches.

5. **The wrist held & the wrist, close (`painted-beside-modelled.jpg` row 3 left & right; `mooring-post-hold.jpg`):**
   - *Where modelled is worse:* In `the wrist, close`, Berit's open hand sticks out stiffly behind Noor's fist like a flat fanned star while Noor's fist reads small and slightly blurred around its fingers (the 3×3 `LAY` blur on `uInk` plus `.62` hand-pen scaling makes fine finger ink look airbrushed/fuzzy). In `the wrist held`, a stark white triangular corner of Berit's tunic hem flashes out at her right hip like a stray white rag; Noor's jacket is dull brown and her trousers flat black; in `mooring-post-hold.jpg`, Berit's head pokes forward on a skinny neck because `calm` is off during rounds.
   - *Where modelled is better:* Noor's fingers genuinely close around Berit's wrist instead of colliding beside it; Noor's jacket cuff opens cleanly round her bare wrist; overall body alignment and stance read with true weight.

6. **The lamp out, walking & both (`painted-beside-modelled.jpg` row 4 left & right; `lights-out.jpg`):**
   - *Where modelled is worse:* **Sharpest drop in readability.** Both women sink far too deep into the dark (`light.js:9` `dim: .35, lift: .24` with zero lamp/sky fill). Noor's trousers (`#101318`), boots, and hair vanish completely into the black rubber mat and dark river, and her jacket sinks to dark espresso (`#331910`); Berit's hair disappears into the river and her shaded coat and shoes merge into the mat.
   - *Where modelled is better:* The modelled figures sit inside the unlit night atmosphere rather than sitting over it like daytime paper cut-outs; the dimming simply overshoots by roughly a quarter.

7. **Binoculars and Noor's hat (`in-the-game/hat-and-binoculars.jpg`):**
   - *Where modelled is worse:* The moment Noor lifts her hat (`the hat, lifted off`, `in her hand`, `put down on the crate`), it snaps from a 3D modelled hat to a sharp black-outlined 2D drawing that looks pasted like a paper sticker onto her modelled hand and dark trousers. In those same panels, Noor's trousers are a flat navy-black mass, her boots read as chunky featureless brown blobs, and her jacket is dull brown. In `from the hook`, Berit's back coat catches an odd pale diagonal glare across her shoulder blade while her nape looks boyish; in `going down again`, the flat 2D binoculars/strap sit visibly pasted over 3D fingers.
   - *Where modelled is better:* The three binocular frames (`at her eyes`, `going down again`) are a huge leap forward — Berit's profile, collar, folded coat sleeves, fingers on the barrels, and warm cab lamp lighting read with genuine presence. Noor's open jacket with pockets over her charcoal jumper (`in her hand`, `put down on the crate`) reads unmistakably like her portrait's clothes.

**What to change first from this comparison:** Warm and brighten Noor's jacket and trousers, un-crush both women's hair colours, and raise lights-out visibility (`people.js:19–20`, `look.js:65`, `light.js:9`). Right now, those four darkness faults hurt game readability on the quay more than anything else.

---

## 4. Body and cloth

Only what can be pointed at directly in a picture:

### Arms thin or thick in the wrong places
- **Coat sleeves (mostly fixed, four small spots left):** In `arms-and-legs.jpg` (`new body` column at `1190`, `1215`, `1250`, `1390`, `1440`, `1514`), the coat sleeve now reads as a clean cloth tube with none of the first trial's bulbous bicep or pinched elbow. Remaining faults:
  - `arms-and-legs.jpg` `1250` right trio (`new body`): the bent front forearm tapers a little too sharply into a tight conical cuff (`shape.js:30` `arm[4] = .0440`).
  - `pen.jpg` `1215, the forearm` (`after`): on the reaching arm (upper right), the open sleeve cuff still has a ragged dark bite/notch on its underside where it meets the wrist.
  - `out/trial-quay-kick-1476.jpg` (right panel): on Berit's raised right arm (pointing up-right), the cloth pinches and bunches slightly right under the back of the armpit/shoulder seam.
  - `arms-and-legs.jpg` `1215` left trio (`new body`): the coat front bulges out forward below the crossed forearm like a rounded belly.
- **Bare arms (coat off — still noticeably thin in places):**
  - `in-the-game/mooring-post-hold.jpg` (Berit on the right): her hanging right bare arm looks stick-thin from the short sleeve all the way to the wrist, and her extended left bare arm narrows sharply at the elbow/forearm right after exiting the wide blocky tunic sleeve (`shape.js:64` elbow `.0320` against `WEAR.tunic.arm` `.0480`).
  - `out/trial-quay-tunic-1476.jpg` (right panel): the extended left bare arm pointing toward her kicking foot reads like a thin uniform rod sticking out of an overhanging boxy short sleeve.
  - `out/trial-quay-tunic-1250.jpg` (right panel): her bent left bare arm looks slightly thin and angular at the elbow below the abrupt horizontal sleeve cut.
  - `in-the-game/painted-beside-modelled.jpg` (`hands on the ground`): both weight-bearing bare arms look slightly spindly just above the wrists.
- **Noor's jacket sleeves:** In `in-the-game/hat-and-binoculars.jpg` (`in her hand`), both hanging jacket sleeves read slightly wide, stiff, and cylindrical at the cuffs compared to her narrower waist.

### The neck with the coat off
- **Standing (`necks.jpg` `after` top row; `heads.jpg` row 3 far right):** The stalk neck is gone; the neck now sits cleanly inside the marked "a third" proportion with a real shoulder slope. Two issues remain: (a) from straight on (`necks.jpg` `after` `standing, front`, `heads.jpg` row 3 far right), the straight vertical sides of the neck are nearly as wide as Berit's narrowed jaw, adding to the boyish read; (b) in `necks.jpg` `after` `1476` (bottom-right panel), stretching her arms wide pulls the tunic neckline away from her right shoulder, opening a **dark hollow triangular gap** behind the collarbone/neck (and a smaller bright notch appears at the collar edge in `necks.jpg` `after` `1358`).
- **In dances and rounds (`calm = 0`):** Because `index.js:19` turns off the forward-head correction (`people.js:34`) during every clip/round, the long forward-poking throat returns whenever she stands or moves inside a round: plainly visible in `in-the-game/mooring-post-hold.jpg` (Berit standing still holding Noor's wrist, head jutting forward on a thin neck), `in-the-game/mooring-down-c13.jpg` (side profile on relevé), `out/trial-quay-tunic-1250.jpg` (right panel), and `out/trial-quay-tunic-1476.jpg` (right panel).

### The coat's hang and its hem
- **Walking and standing (`out/game-c3-floor.jpg`, `coat-live-beside-trial.jpg` bottom row `1200`, `1250`, `1330`, `1400`):** Hangs cleanly and closely tracks the pre-computed 57×23 coat above it; in `1200` (bottom row) the back hem flares slightly further out like a stiff tail than in the top row.
- **High kick (`coat-live-beside-trial.jpg` bottom row `1476`; `out/trial-quay-kick-1476.jpg` right panel; `contact-sheet-quay.jpg` `1440` & `1476`):** Still the coat's worst posture. At `1476`, sliding off the raised leg leaves (a) a sharp pale triangular slit of lining/waist peeking open right at the front hip (`out/trial-quay-kick-1476.jpg`), (b) the upper front skirt wrapping tight round the kicking thigh like a short trouser leg, (c) the rest of the skirt dropping straight down her standing leg like a stiff flat plank, and (d) a pinched fold tucking behind the raised hip (`coat-live-beside-trial.jpg` `1476` bottom row). Similarly at `1440` (`contact-sheet-quay.jpg`), the skirt clings under her bent knee like wrapped shorts while a long triangle hangs straight down.
- **Hem glitches and stiffness (`coat-live-beside-trial.jpg` bottom row; `after-wash.jpg`):**
  - `coat-live-beside-trial.jpg` `1490` bottom row: a small pale triangular tear/clip pokes right through the lower front hem edge near her right shin.
  - `coat-live-beside-trial.jpg` `1525` bottom row: the back hem hangs noticeably higher and juts out stiffer behind her hip than in the top row.
  - `coat-live-beside-trial.jpg` `1565` bottom row: a narrow bright vertical slit opens up the front hem, showing pale lining while the hem holds stiffly clear of her ankles.
  - `after-wash.jpg` `1471` (`now` row): a bright cream-white triangle of inner lining flashes open at the bottom middle of the skirt as the kicking leg rises.

### The tunic
- **Bleached white/cream blotches (worst tunic fault):** Visible across almost every tunic picture — two glaring white spotlight circles on her chest in `necks.jpg` `after` (`standing, front`, `three quarters`) and `heads.jpg` row 3 far right; a large bright cream blotch across her belly and shoulder in `out/trial-quay-tunic-1250.jpg`; a pale vertical strip down her hip in `out/trial-quay-tunic-1476.jpg`; a stark white triangular hem wedge sticking out at her right hip in `in-the-game/painted-beside-modelled.jpg` (`the wrist held`); and pale shoulder/waist flares in `in-the-game/mooring-down-c13.jpg` and `in-the-game/mooring-noor-c11.jpg` (which also shows an odd pale-grey oval wash blotch on the top of her raised dark trouser thigh).
- **Short sleeves and hem hang:** The short sleeve ends in a stiff boxy cylinder (`out/trial-quay-tunic-1250.jpg`, `out/trial-quay-tunic-1476.jpg`, `in-the-game/mooring-post-hold.jpg`) with a sharp width step onto the thin bare upper arm. In `out/trial-quay-tunic-1476.jpg`, the back of the tunic tail drops straight and boxy behind her standing buttock while cutting diagonally across the raised thigh; in `in-the-game/painted-beside-modelled.jpg` (`the same round, low and turning`), the tunic clings smoothly and tightly over her bent back with little folding.

---

## 5. The five things to do first

1. **Un-crush hair colour and light for both women (`people.js:19–20`, `look.js:65,68`, `ink.js:111,115`)**: stop `look.js:65` clamping hair washes, warm Berit to chestnut brown with a wide crown sheen band, and put strong silver-grey waves along Noor's brow and temples.
2. **Fix Berit's black-tainted eye whites (`people.js:19` null slot 9 read by `look.js:68`) and reshape both faces' eyes, brows, mouths, and chins (`ink.js:93–104`, `shape.js:102`)**: restore clean sclera and level eyes, arch Berit's brows, lower/thicken Noor's brows with her left-brow scar and level her mouth, and trim both heavy chins.
3. **Lower Noor's hairline and match her jacket and trousers to her portrait (`shape.js:144,146,153`, `people.js:20`)**: drop her hairline ~13 mm, shift her jacket from muddy brown to faded ochre-orange (`grey: .45`), and lift her near-black trousers so her legs separate on the quay.
4. **Lift lights-out brightness (`light.js:9`) and stop Berit's tunic from bleaching white (`people.js:19` slot 3)**: raise `out` `dim`/`lift` so neither woman vanishes when the lamp goes off, and drop tunic `bare` from `.5` to `.18` (`glow: .96`) to kill the white blotches on her chest, belly, and hip.
5. **Replace Berit's saw-tooth fringe and boxy nape (`shape.js:112,117–118`)**: trade the chunky black triangles and square male nape for fine tapered swept locks and a feathered neckline so she reads as the portrait's woman from every angle.

---

## 6. What I was not sure of, and what I did not look at

### Not sure of
- **Real-time motion at 60 fps:** All observations come from static sheets and four static captures. I could not judge whether the after-wash (invisible in `after-wash.jpg` `1454–1459`, subtle warm streaks in `1468–1471`) reads cleanly in motion, whether fine pen lines or collar seams shimmer while turning, or how natural hair lag and blinking feel live.
- **First-join vs second-join sheets:** Six sheets in `repo/design/review/modelled-body/` (`arms-and-legs.jpg`, `necks.jpg`, `pen.jpg`, `after-wash.jpg`, `contact-sheet-quay.jpg`, `contact-sheet-square.jpg`) still show Berit's first-join jaw and fringe. Our live captures (`out/trial-quay-tunic-1250.jpg`, `out/trial-quay-kick-1476.jpg`, `out/trial-quay-tunic-1476.jpg`) confirmed that the tunic chest blotches, thin bare arms, forward neck during dance frames, and high-kick coat hip slit remain on the second join, but I did not re-shoot all twelve arm poses or the close-up `1476` back-of-neck view from `necks.jpg` on the second join.
- **Daylight and indoor rooms:** Almost every scene viewed is the dark night quay or dusk square; the suggested hair, skin, and jacket lifts should be checked again once daylight or indoor rooms get lamps.
- **Cause of the 60 mm tunic hem hop** noted in `MAILBOX.md` (`05:42 UTC`, waiting for `mooring-down`): not reproduced here, so its exact cause in `cloth.js` is unverified.
- **Intended tunic neckline without the coat:** Whether Berit's tunic is meant to stay a shallow crew neck (`ink.js:77`) or show the shallow V-neck seen under her coat in `berit.webp`.

### Did not look at
- Live gameplay in chapter three's other places (`dock-road`, `long-quay`, `crane-cab` — no lamps entered in `light.js` yet), interactive rounds, "from the top", "by heart", "Watch the dance again", saves/reloads, or sound.
- Chapters one, two, four, five, six, seven, and eight, or the other six portraits in `repo/play/art/portraits/`.
- Older trial stills under `repo/design/trials/modelled-figure/stills/` and `repo/design/review/modelled-arms/`.
- GPU/CPU frame timing benchmarks (the four `out/*.json` captures reported `fps: 61` with `errors: []`, not a controlled quiet-chip benchmark).
- `chapter3-hat.js` or `handling.js` for the flat 2D hat drawn once Noor lifts it off her head.
