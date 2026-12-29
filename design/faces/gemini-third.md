# Wash & Tram-Hands Visual Review

*Coordinate convention:* every pixel box is `[x1, y1, x2, y2]` (`left, top, right, bottom`) in that file's native pixel dimensions (`2904×1708` for `flat/`, `wash/`, and `tram-hands/frame-after-*`; `1800×1800` for `figures/whole-*`; `1420×820` for `figures/heads-*`; `1400×788` for `rooms/*`; `1440×1212` for `tram-hands/tram-hands-*3.jpg`; `1200×1800` for `tram-hands/near-*.jpg`). "Player's size" refers to the whole frame halved to `1452×854`.

---

## Executive Verdict

- **Do not ship the wash as built.** It modestly reduces the flat-sticker cutout look on large mid/dark garments (Berit's plum coat in shadow, Ambrose's olive apron), but the wrong kind of mark (small-scale isotropic cloud noise) turns clothes **felt-like, suede-like, or grimy**, while applying a dark-colour wash plus grazing-edge and floor darkening uniformly onto pale surfaces turns **Berit's faces bruised/muddy, Berit's bare shins and bare feet mud-brown, Ambrose's white hair/beard smoky grey, and Berit's white stage rehearsal suit soiled**.
- **Cut the tram-hands scene as a played moment** unless you adopt one of the framing/posing fixes below. Even after the mend, at player's size neither person reads as walking two fingers on a knee — and for an anatomical reason the mend cannot fix: both hands are seen from their **ulnar (pinky/ring) side**, so the curled fingers sit directly in front of the camera and block the walking fingers behind them.

---

## 1. The Wash, Scene by Scene (`flat/` vs `wash/`)

### 1.1 `bout-tram-hands.jpg` (tram)
- **Child (`[655, 580, 1020, 1270]`): Worse.**
  - *What changed:* In `wash/bout-tram-hands.jpg` `[670, 725, 860, 1070]`, the child's ochre coat drops `-6.7` mean luminance and fills with heavy ~20–35 px dark-mustard sponge blotches. Her blue trousers `[780, 960, 975, 1185]` take on cloudy slate-grey smudges, and her tiny visible hand `[835, 910, 895, 990]` turns muddy tan-brown.
  - *Dirty / felt-like:* **Strongly felt-like and dirty.** Next to the smooth, crisp cream wall and calmly washed seats, the ochre coat looks like damp felt or a stained dishcloth.
- **Berit (`[995, 440, 1465, 1345]`): Mixed on coat, worse overall.**
  - *Better:* Her plum coat back and sleeve `[1230, 580, 1460, 1055]` sit slightly deeper against the bright sunlit bay than the flat slab in `flat/bout-tram-hands.jpg`.
  - *Worse:* Her cheek and jaw `[1215, 515, 1320, 605]` drop `-11.7` luminance (contrast std `49.7 → 39.7`), leaving a glaring brownish-plum smudge across the lower cheek/jaw `[1245, 550, 1315, 605]`. Her bare shin `[1060, 1110, 1120, 1255]` drops `-14.7` luminance and turns dark brown-plum down its right edge above the boot. Her plum coat back `[1325, 760, 1460, 1045]` reads as suede/velvet mottle rather than watercolour.
- **Faces at player's size (`1452×854`):**
  - *Child (`[355, 310, 455, 410]` halved):* Still reads as a small downcast profile, though the jawline looks subtly smudged.
  - *Berit (`[590, 220, 690, 320]` halved):* Eye, nose, and mouth still read, **but** the brown bruise-like patch across her cheek and neck is clearly visible even at half size.

### 1.2 `place-patten-row.jpg` (street)
- **Berit (`[1690, 903, 1816, 1322]` in `wash/`): Slightly better on coat, worse on head/shins.**
  - *Note:* Berit has walked a fraction further and turned slightly further away between the `flat/` capture (`[1665, 903, 1795, 1322]`) and `wash/` capture (`[1690, 903, 1816, 1322]`).
  - *Better:* At this small distance (`~63×210 px` at player's size) inside the dark brick archway, the darker plum wash across her coat `[1695, 955, 1815, 1230]` pulls her figure down (`-3.8` mean luminance) into the archway shadow so she pops less like a flat sticker than in `flat/place-patten-row.jpg`. The noise blobs are small enough here not to read loudly as felt.
  - *Worse:* Her bare shins `[1735, 1230, 1795, 1285]` turn noticeably muddy brown on their shaded edge, and her sliver of cheek/neck `[1715, 915, 1770, 965]` darkens into dull tan against the dark archway.
- **Face at player's size (`[842, 447, 902, 507]` halved):** Barely reads — turned largely away in the `wash/` frame, the remaining ~12 px face sliver loses value separation against the shadowed archway because the wash darkens the skin toward the background tone.

### 1.3 `place-tull-shop.jpg` (shop)
- **Berit (`[440, 744, 656, 1551]`): The same overall (slight value gain traded for felt texture and dirty skin).**
  - *Better:* In `flat/place-tull-shop.jpg`, her broad plum back `[455, 830, 620, 1365]` is a large foreground cutout. The wash's mild tonal shading along the left edge and under the collar softens the flat-paper cutout slightly.
  - *Worse / felt-like:* Standing this large in the foreground, her entire plum coat `[455, 830, 620, 1365]` reads unmistakably as **felted wool / damp suede** covered in uniform 20–30 px blotches — especially jarring right beside the crisp painted coat on the hook `[445, 690, 555, 860]`. Her hanging right hand `[595, 1110, 655, 1215]` and bare calves `[500, 1370, 575, 1485]` turn bruised brown along their shaded rims.
- **Ambrose (`[1802, 664, 2060, 1463]`): Slightly better on apron/shirt, worse on beard and forearms.**
  - *Better:* Behind the busy, richly washed workbench, his olive apron `[1815, 825, 1995, 1125]` and cream shirt `[1815, 760, 2005, 950]` sit slightly better in the dim shop interior than the flat fills in `flat/place-tull-shop.jpg`.
  - *Worse / dirty:* His apron `[1825, 850, 1990, 1120]` and shirt sleeves `[1815, 785, 1890, 945]` take on a grimy, dusty concrete mottle. His white beard `[1890, 715, 1970, 780]` turns dingy grey-beige on its lower right side, dulling his silhouette against his shirt. His forearms `[1845, 945, 1945, 1115]` and `[1985, 945, 2025, 1120]` take on harsh 3D-cylinder tube shading.
- **Faces at player's size:**
  - *Berit (`[240, 367, 310, 437]` halved):* Facing away; head silhouette reads fine, cheek/jaw edge is mildly muddied.
  - *Ambrose (`[930, 327, 1000, 397]` halved):* **Reads well** — eyes, brows, nose, and mouth remain clear (the cleanest washed face in the set), though his beard is visibly greyed at the chin.

### 1.4 `bout-ambrose-down.jpg` (a lean on the steps)
- **Ambrose (`[750, 810, 945, 1360]`): Worse.**
  - *What changed:* His pale cream shirt `[755, 875, 870, 1015]` develops prominent dirty grey-brown clouds `[760, 895, 850, 995]`, looking visibly stained/sweat-mottled against the clean painted brick terrace. His olive apron `[770, 980, 910, 1245]` turns noisy/concrete-textured `[780, 1020, 905, 1235]`. The back/lower half of his white hair `[785, 815, 845, 880]` turns smoky grey and his neck `[800, 865, 845, 895]` turns muddy brown.
- **Berit (`[905, 885, 1130, 1355]`): Slightly better on coat, clearly worse on face, hands, and ankles.**
  - *Better:* Her plum coat `[945, 960, 1125, 1270]` drops slightly in value on the back/underarm and integrates a touch better against the brick house and dusk pavement — though the lower skirt `[1015, 1110, 1115, 1265]` reads slightly felted.
  - *Worse:* Her face `[995, 915, 1060, 975]` drops `-10.5` luminance (std `39.5 → 32.1`), turning her downward cheek/jaw murky brown. Her clasped hands `[905, 1025, 955, 1065]` look smudged, and her bare shins `[1005, 1255, 1110, 1325]` get dark brown streaks down the back edge.
- **Faces at player's size:**
  - *Ambrose (`[382, 400, 442, 460]` halved):* Turned away; hair/beard read as greyed/dingy.
  - *Berit (`[492, 435, 552, 495]` halved):* **Degraded.** At ~28 px wide, the muddy dark wash swallows the delicate contrast around her eye and nose, making her face look shadowed and dirty compared to crisp `flat/bout-ambrose-down.jpg`.

### 1.5 `bout-laying-out.jpg` (steps)
- **Ambrose (`[725, 835, 935, 1360]`): Worse.**
  - *What changed:* Exact same failure as `bout-ambrose-down.jpg`, amplified because his shirt is more open to view: `[745, 910, 845, 1045]` drops `-5.2` luminance into patchy brown-grey grime (`[755, 935, 830, 1025]`), and his wide swinging apron `[765, 985, 930, 1265]` looks like wet mottled cement/felt (`[775, 1090, 915, 1255]`). White hair/beard `[780, 840, 840, 915]` go dingy grey along the nape and chin.
- **Berit (`[960, 895, 1125, 1360]`): Slightly better on coat, significantly worse on face.**
  - *Better:* Her coat torso/back `[1015, 965, 1125, 1260]` sits marginally calmer in value against the street than `flat/`.
  - *Worse:* Her profile face `[995, 920, 1055, 975]` drops `-9.1` luminance (std `40.9 → 34.7`); in `flat/` her warm clean peach face pops crisply against the dark doorframe behind her, while in `wash/` her entire cheek, jaw, and neck `[1005, 930, 1050, 975]` turn dark bruised brown. Her coat's forward knee/thigh `[980, 1135, 1060, 1245]` also looks felted/splotchy, and her bare shins `[990, 1255, 1095, 1320]` turn muddy along the back edge.
- **Faces at player's size:**
  - *Ambrose (`[380, 410, 440, 470]` halved):* Head/beard read, visibly soiled grey at nape/jaw.
  - *Berit (`[490, 442, 550, 502]` halved):* **Clearly worse.** The clean, expressive profile from `flat/` dulls into a dark, bruised brown smudge at player's size.

### 1.6 `finale-watch.jpg` (stage — Berit in near-white rehearsal clothes)
- **Ambrose (`[745, 860, 915, 1500]`): Clearly worse.**
  - *Dirty / mildewed:* His beige shirt `[755, 945, 875, 1145]` drops `-7.8` luminance and fills with greasy, mildewed grey-tan clouds `[760, 960, 865, 1135]`, glaringly dirty right in front of the clean painted grey radiator `[720, 1015, 955, 1275]`. His beard `[825, 905, 865, 955]` and back of skull `[780, 865, 835, 935]` turn smoky grey.
  - *Lost crispness:* In `flat/finale-watch.jpg`, Ambrose has crisp hand-drawn highlight and fold accents on his neck `[825, 935, 845, 955]`, sleeve `[775, 1005, 815, 1050]`, chest/belly `[820, 1010, 855, 1125]`, and trouser knee `[790, 1320, 835, 1365]`; all of these are gone in `wash/finale-watch.jpg`, replaced by cloudy grey-brown noise.
- **Berit (`[1340, 980, 1475, 1585]`): Much worse — the worst scene for the wash.**
  - *Dirty / soiled white clothes:* Her near-white rehearsal top and leggings `[1345, 1065, 1465, 1520]` turn into **marbled, sweat-stained, mouldy cotton** (`[1365, 1085, 1455, 1265]` torso; `[1355, 1270, 1450, 1495]` legs).
  - *Bruised face:* Her face `[1355, 1005, 1420, 1065]` drops `-10.6` luminance (jaw `[1398, 1052]` goes from RGB `[211, 167, 130]` to `[186, 141, 108]`), turning her cheek, chin, and neck charcoal-smudged right above her bright white collar.
  - *Mud-caked bare feet:* Her bare feet `[1360, 1525, 1445, 1580]` are crushed by the floor-darkening + shade term: at `[1435, 1565]`, skin drops **-76.1 luminance** (`[210, 166, 129]` → `[131, 89, 65]`), making her bare feet look caked in dark mud sticking directly out of stark white ankle cuffs (`[231, 222, 205]`).
- **Faces at player's size:**
  - *Ambrose (`[385, 427, 445, 487]` halved):* Tiny profile eye/nose still read, but his white hair/beard look distinctly sooty.
  - *Berit (`[667, 487, 727, 547]` halved):* **Fails cleanly.** Even at half size her face looks visibly dirty/bruised against her bright white top, ruining the serene tone of the finale.

---

## 2. How Strong (`figures/whole-flat.jpg` vs `light`, `as-built`, `strong`, and `heads-both-wash.jpg`)

Evaluating each of the four wash components separately from `figures/whole-flat.jpg`, `whole-wash-light.jpg`, `whole-wash-as-built.jpg`, `whole-wash-strong.jpg`, and `heads-both-wash.jpg`:

| Component | Best strength in `figures/` | Verdict & pixel evidence |
|---|---|---|
| **1. Directional shade** *(side turned from light, shaded with person's dark colour)* | **`light`** (on dark/mid cloth you could go halfway between `light` and `as-built`, **never** above `light` on skin/white/hair) | At `as-built`, mixing the character's dark colour into light surfaces already crushes Berit's face (`whole-wash-as-built.jpg` `[410, 90, 480, 160]`, mean `-16.7` L; `heads-both-wash.jpg` `[445, 150, 680, 395]`) into a bruised cheek/neck and drops Ambrose's white beard (`[415, 1020, 480, 1090]`) by `-24.2` L into dingy grey. At `strong`, Berit's face (`-24.8` L) looks bruised/charred and Ambrose's beard (`-35.6` L) looks like shaded 3D grey clay. `light` gives readable form turn on coat/apron without destroying faces (`-10.1` L) — and even `light` needs a **warm translucent skin/white tint** instead of dark plum/olive-brown. |
| **2. Unevenness** *(mottle)* | **`light` at most** (and change its scale) | At `as-built`, the ~15–30 px isotropic Perlin clouds already read as **felt/suede** on Berit's coat (`whole-wash-as-built.jpg` `[355, 220, 540, 695]` & `[1255, 220, 1465, 695]`) and **stained/grimy cloth** on Ambrose's shirt and apron (`[325, 1110, 545, 1615]`, `[1255, 1120, 1435, 1345]`). At `strong`, every garment looks overtly mildewed/sponged. Only `light` stays quiet enough not to look dirty — though the real fix is making the blobs 4–6× wider (see Section 3). |
| **3. Darkening towards the floor** | **None — DROP IT** | It fails on its own premise *and* introduces the worst visual bug in the set. On both flared garments, the upward-tilting A-line normals catch the directional light and **overpower** the floor gradient, making the lower skirt/apron **brighter than flat** (`whole-wash-as-built.jpg` Berit lower coat `[380, 520, 520, 680]`: **`+4.8` L**; Ambrose lower apron `[350, 1450, 520, 1600]`: **`+6.6` L**; in `strong`, `+7.7` L and `+10.2` L!). Meanwhile, below the hem it hammers bare skin: Berit's shins (`[405, 725, 495, 815]` front, `[1320, 725, 1410, 815]` back) drop up to **`-62` L** into muddy brown ankles, and her bare feet in `wash/finale-watch.jpg` `[1360, 1525, 1445, 1580]` drop **`-76` L**. Grounding belongs in the **cast shadow on the floor**, not darkening ankles and feet. |
| **4. Pigment at the edge** | **DROP IT** | **Primary candidate to drop.** The figures already have thick 4–7 px black ink outlines. Inside a heavy ink outline, a fuzzy grazing-angle dark rim does not read as a crisp watercolour drying edge; it reads as **3D cylindrical CGI shading**. Worse, on thin curved parts — necks (`whole-wash-as-built.jpg` `[420, 145, 480, 200]`), wrists/hands (`[325, 450, 380, 535]`, `[455, 455, 515, 540]`), forearms (`[495, 1220, 540, 1280]`), shins (`[405, 725, 495, 815]`), and small spherical heads (`heads-both-wash.jpg` `[0, 448, 1419, 799]`) — grazing angles span almost the entire width, piling up dark mud on the exact parts that should stay cleanest. |

**Summary on dropping:** **Drop both edge pigment and floor darkening.** Keep only **directional shade** (at `light`, and muted/warm-tinted on skin and whites) plus a **much broader, `light`-strength unevenness**.

---

## 3. Against the Rooms

Comparing the washed figures directly against the painted objects inches away in the same frame:

1. **Shop — Coat on the hook vs Berit & Ambrose (`rooms/tull-shop.jpg` `[210, 310, 310, 540]` and `wash/place-tull-shop.jpg` `[445, 690, 555, 860]` vs Berit `[440, 744, 656, 1551]` & Ambrose `[1802, 664, 2060, 1463]`):**
   - The painted ochre coat on the hook is built from **clean, open warm highlights on the ridges** and **broad, directional vertical shadow strokes tucked strictly into the folds**, with zero fine-grain noise.
   - Berit's plum coat inches away is an uncreased slab covered in **uniform, isotropic 20–30 px spongy blotches** — it looks like felted cloth or suede, not paint. Ambrose's apron/shirt look like dusty concrete beside the cleanly glazed wood planks and cardboard/plastic bins.
2. **Tram — Painted seats vs Child & Berit (`wash/bout-tram-hands.jpg` `[1570, 680, 2020, 1180]` & `[1120, 700, 1560, 1300]` vs Child `[655, 580, 1020, 1270]` & Berit `[995, 440, 1465, 1345]`):**
   - Every plane of the painted tram seats (blue cushion, grey moulding, backrest, pedestal) uses **one broad, smooth, translucent gradient wash per surface** with subtle elongated vertical brush drag and crisp contact shading inside corners.
   - Right beside them, the child's ochre coat `[670, 725, 860, 1070]` is turbulent, lumpy brown-yellow cloud noise, and Berit's back `[1260, 610, 1460, 1055]` is speckled suede.
3. **Stage — Painted bricks, radiator & floorboards vs Ambrose & Berit (`wash/finale-watch.jpg` `[960, 860, 1280, 1480]` vs Ambrose `[745, 860, 915, 1500]` & Berit `[1340, 980, 1475, 1585]`):**
   - Every painted brick, radiator fin (`[720, 1015, 955, 1275]`), and floorboard is painted with **broad, luminous flat-to-graded translucent washes** whose tonal shifts happen **across large structural units** (brick to brick, lamp glow to room corner), keeping highlights clean and paper-warm.
   - Directly in front of that crisp radiator and brick wall, Ambrose's shirt `[755, 945, 875, 1145]` looks mildewed/greasy and Berit's white suit `[1345, 1065, 1465, 1520]` looks marbled with grey smoke.

- **Same family or different kind of mark?** **A different kind of mark.** The rooms (and the chosen portraits `portraits/berit.jpg` and `portraits/ambrose.jpg`) use **broad, low-frequency, transparent directional washes** that leave lit planes clean and luminous. The figure wash uses **high-frequency isotropic procedural cloud noise + smooth 3D-cylinder Fresnel darkening**, which reads as **sponge-dabbed felt / airbrushed 3D shading**.
- **The ONE change that would bring it nearest:** **Replace the small-scale isotropic Perlin mottle with a very low-frequency (4–6× wider, garment-sized, gently stretched vertically like a downward brush stroke) transparent wash** — so each garment gets one or two wide, soft value shifts with clean open lit areas instead of dozens of 20 px felt blobs.

---

## 4. The Tram Hands (`tram-hands/`)

### Would a player see fingers walking on a knee, on either person, at player's size?
**No — on neither person.**

Even knowing the exact sentence (*"They are doing the dance small, on your knee, with fingers for feet"*) and staring directly at the halved frames (`frame-after-walking.jpg` and `frame-after-child-copies.jpg` scaled to `1452×854`):
- **While Berit walks (`frame-after-walking.jpg` `[1225, 820, 1285, 935]`, only `30×58 px` at player's size):** Berit's hand reads as a shapeless beige mitten/lump pressed against her belly/hip, with **zero** visible walking fingers and nowhere near her knee.
- **When the child copies (`frame-after-child-copies.jpg`):**
  - **Child (`[870, 870, 940, 960]`, `35×45 px` at player's size):** Reads as an unoutlined peach potato/mitten/stump resting on her blue thigh. **Zero** fingers read — not even one split.
  - **Berit (`[1145, 820, 1235, 945]`, `45×62 px` at player's size):** In this single frame (`copy3`), two microscopic peach prongs (`[1150, 900, 1182, 942]`, only **`16×21 px` at player's size**) briefly straddle downward, **but** they blend peach-on-cream into the beige tram wall with no outer outline, their tips vanish behind her flat plum coat-hem bar, and the bulky unoutlined curled-finger blob right beside them (`[1175, 875, 1225, 935]`) with a pinhole dot inside (`[1199, 892, 1203, 897]`) overpowers them. Without zooming in 3×, a player whose eyes are also watching the `1 2 3 4 5` counter at the top of the screen (`[445, 30, 1680, 260]`) will not see fingers walking.

### Plainly why not (from `near-berit-after.jpg` and `near-child-after.jpg`)
Both characters fall into the **exact same mirrored anatomical trap** because we view them in pure side profile from the aisle:

1. **The wrong fingers face the camera on BOTH hands:**
   - **Berit** faces left, so the near hand is her **left hand** seen from its **left (ulnar/outer) side**. On a hand walking on index + middle fingers, the ulnar side is the **curled pinky and ring finger**! In `near-berit-after.jpg` `[820, 860, 975, 1020]` (`walk3`) and `[695, 1470, 820, 1625]` (`copy3`), the bulky curled pinky and ring finger sit directly in front of the camera, dominating the silhouette while hiding/dwarfing the **index and middle fingers** on the far side (`[820, 955, 920, 1055]` in `walk3`; `[615, 1545, 760, 1685]` in `copy3`).
   - **The child** faces right, so the near hand is her **right hand** seen from its **right (ulnar/outer) side**. Once again, her **curled pinky and ring finger** sit squarely toward the camera (`near-child-after.jpg` `[855, 740, 1090, 1020]` in `copy2`; `[910, 1340, 1140, 1615]` in `copy3`, curling left toward her belly), while her **middle and index fingers** (`[1000, 1420, 1140, 1615]`) sit behind the bulk of the hand and knuckles.
2. **What hides what (clipping, burial, and staging):**
   - **Berit `walk1` (`near-berit-after.jpg` `[890, 220, 1015, 445]`):** Her entire hand is buried **inside her plum coat torso**; only a sliver of skin clips through the coat front.
   - **Berit `walk3` (`near-berit-after.jpg` `[815, 680, 1005, 1060]`):** Her wrist clips straight out of the plum coat front without a sleeve cuff (`[880, 740, 995, 895]`); her index and middle fingers sit edge-on with **no visible stride gap** (`[820, 955, 920, 1055]`), and the whole hand is parked back at her **hip/upper thigh** (`frame-after-walking.jpg` `[1225, 820, 1285, 935]`), not her knee.
   - **Berit `copy3` (`near-berit-after.jpg` `[615, 1545, 760, 1690]`):** Even when the index and middle fingers finally spread, their lower tips clip beneath the flat horizontal plum coat-hem bar (`[600, 1650, 910, 1695]`), never cleanly touching a visible knee.
   - **Child `walk3`, `copy2`, `copy3` (`near-child-after.jpg` `[800, 140, 1065, 415]`, `[855, 740, 1090, 1020]`, `[910, 1340, 1140, 1615]`):** Even with the camera brought right up to her hand, her index and middle fingers are pressed parallel (no stride separation) AND **sunk past the knuckles straight into her blue trouser thigh** (`y > 1580` in `copy3`). There are literally no visible fingertips above her leg in the 3D scene!
   - **Pole obstruction & zero figure-ground contrast:** The brass tram stanchion (`frame-after-walking.jpg` `[1030, 550, 1080, 1455]`) cuts directly between the two laps and **hides Berit's knee** (`[1035, 915, 1080, 1070]`). Meanwhile, both pale peach hands sit directly against the pale cream tram wall (`RGB ~208, 185, 154`) — and because the mend stripped their outer ink contours, the hands melt right into the wall.

### Three ways a painter or film-maker would make this readable (cheapest first)
1. **Cheapest — Film-maker's cut-in close-up camera + swap/turn the hands (reusing the existing 3D renderer):**
   During the counting beat, cut or push the camera into a tight two-shot of the two knees (you already have this zoom capability in `near-*.jpg`, just framed slightly wider to show both knees clear of the brass pole). At the same time: switch to **Berit's right hand and the child's left hand** (or pronate/turn the wrists ~35° toward the camera) so the **index and middle fingers face the lens** while the curled pinky/ring hide behind the palm; lift both hands cleanly *above* the coat hem and blue thigh with an exaggerated scissors stride; and restore thin crisp ink lines on the two walking fingers.
2. **Second — Painter's 2D watercolour inset card (best match to the art style):**
   Keep the tender wide shot of Berit and the child watching each other, and drop a **small torn-paper watercolour insert** (matching the top prompt strip and `portraits/*.jpg`) in the blank tram window/wall space or right above the counting numbers, cycling 3–4 crisp hand-drawn 2D watercolour frames of Berit's two fingers stepping on plum cloth beside the child's small fingers stepping on blue denim, synced to the `1 2 3 4 5` beats. Zero 3D finger-mesh wrestling, zero clipping, 100% readable at player's size.
3. **Most work — Re-stage the wide shot itself for silhouette readability:**
   Shift both seats one bay right (or move the brass stanchion `[1030, 550, 1080, 1455]` out from between their knees), rotate both characters ~25° toward camera so the **radial (index/middle) finger side** faces out, raise the camera eye-line slightly so the pale hands silhouette **against dark plum coat and dark blue trousers** instead of the pale beige wall, exaggerate hand/finger scale and stride lift (~1.5×), and echo each finger step with faint hand-drawn chalk/ink beat ticks right above each knee (echoing the dance ghosts already used in `finale-watch.jpg`).

### Worth keeping as a played moment if none of these is done?
**No — cut the played timing/holding bout.** Right now, the player stares at `[1 2 3 4 5]` at the very top of the screen (`frame-after-walking.jpg` `[905, 155, 1235, 235]`) to avoid getting *"That was four. Try for five."* (`frame-after-child-copies.jpg` `[825, 240, 1295, 285]`), and even when they look down at the laps, the promised finger-dance does not visually happen. Without visible walking fingers, the mechanic is just an arbitrary hold-space bar interrupting a lovely beat. Keep the writing and the quiet seated tableau if you want the story moment, and drop the played hold-and-release counting game (the existing `mark it, and skip the counting [M]` button already concedes the friction).

---

## 5. Anything Broken (Faults Introduced by the Wash or the Mend)

### Faults introduced by the **wash**
1. **Bare feet crushed to mud-brown beneath white leggings:** `wash/finale-watch.jpg` `[1360, 1525, 1445, 1580]` — floor darkening + shade drops Berit's bare feet by up to **`-76.1` luminance** (`[210, 166, 129]` → `[131, 89, 65]` at `[1435, 1565]`), creating a harsh brown-mud cutoff right below white ankle cuffs (`[231, 222, 205]`).
2. **Bare shins turned brown-plum right below dark trouser cuffs:** `figures/whole-wash-as-built.jpg` `[405, 720, 495, 815]` (front, up to **`-62` L** on left calf/ankle) and `[1320, 720, 1410, 815]` (back); also visible in `wash/bout-tram-hands.jpg` `[1060, 1110, 1120, 1255]`, `wash/place-tull-shop.jpg` `[500, 1370, 575, 1485]`, `wash/bout-ambrose-down.jpg` `[1005, 1255, 1110, 1325]`, `wash/bout-laying-out.jpg` `[990, 1255, 1095, 1320]`.
3. **Inverted "darker towards the floor" gradient on flared garments:** `figures/whole-wash-as-built.jpg` `[380, 520, 520, 680]` (Berit lower coat: **`+4.8` L brighter** than flat while mid-waist above is darker) and `[350, 1450, 520, 1600]` (Ambrose lower apron: **`+6.6` L brighter** than flat), worsening to `+7.7` L and `+10.2` L in `figures/whole-wash-strong.jpg`.
4. **Bruised / charcoal-smudged faces and necks:**
   - `figures/heads-both-wash.jpg` `[7, 130, 325, 395]` (`-90°`), `[445, 140, 685, 395]` (`-50°`), `[790, 155, 1020, 395]` (`0°`) — muddy brown cheek/jaw/neck blotches on Berit.
   - `wash/bout-tram-hands.jpg` `[1215, 515, 1320, 605]` (`-11.7` L cheek/jaw smear).
   - `wash/bout-ambrose-down.jpg` `[995, 915, 1060, 975]` (`-10.5` L).
   - `wash/bout-laying-out.jpg` `[995, 920, 1055, 975]` (`-9.1` L).
   - `wash/finale-watch.jpg` `[1355, 1005, 1420, 1065]` (`-10.6` L; jaw `[1398, 1052]` drops `-25` L).
5. **White hair, white beard, and near-white clothes turned smoky / soiled / mildewed:**
   - `figures/heads-both-wash.jpg` `[40, 460, 330, 775]`, `[400, 460, 690, 780]`, `[765, 460, 1030, 780]` — grey-brown smudges across Ambrose's white hair and beard.
   - `figures/whole-wash-as-built.jpg` `[415, 1020, 480, 1090]` (beard `-24.2` L) and `[1315, 960, 1415, 1075]` (back of skull).
   - `wash/finale-watch.jpg` `[1345, 1065, 1465, 1520]` (Berit's white rehearsal suit marbled with grey-tan clouds) and `[755, 945, 875, 1145]` (Ambrose's cream shirt mildewed/stained).
   - `wash/bout-tram-hands.jpg` `[670, 725, 860, 1070]` (child's ochre coat turned heavy dirty felt).
6. **Loss of crisp painted highlight/crease accents in `finale-watch`:** `wash/finale-watch.jpg` `[770, 935, 860, 1370]` — the light/dark crease strokes visible on Ambrose's neck, sleeve, chest, belly, and trouser knee in `flat/finale-watch.jpg` `[770, 935, 860, 1370]` disappear completely under the wash.

### Faults introduced by the **mend** (`tram-hands/`)
7. **Unfilled pinhole still left through Berit's `copy3` hand:** The mend shrunk the gap from below but failed to close it — a bright wall-coloured pinhole still punches straight through the middle of Berit's hand at:
   - `tram-hands/near-berit-after.jpg` `[136, 1509, 151, 1531]` (game-res left column) and `[745, 1498, 767, 1530]` (near right column),
   - `tram-hands/tram-hands-copy3.jpg` `[883, 756, 887, 764]` (bottom half),
   - `tram-hands/frame-after-child-copies.jpg` `[1199, 892, 1203, 897]`.
8. **Missing outer ink silhouettes on both hands (melting flesh into the cream wall):** Stopping the pen going round folded fingers also stripped the outer contour of the hands, leaving raw unoutlined peach blobs against the cream wall:
   - `tram-hands/near-berit-after.jpg` `[260, 875, 345, 1005]` (`walk3` right edge) and `[115, 1465, 200, 1620]` (`copy3` right edge); `tram-hands/tram-hands-walk3.jpg` `[950, 740, 1030, 860]`.
   - `tram-hands/near-child-after.jpg` `[185, 200, 405, 385]` (`walk3`), `[275, 735, 410, 960]` (`copy2`), `[315, 1340, 440, 1595]` (`copy3`); `tram-hands/tram-hands-copy3.jpg` `[240, 765, 355, 905]`.
9. **Broken sleeve-edge outline and floating black hook on the child (`copy3`):** In `tram-hands/near-child-before.jpg` `[205, 1385, 305, 1445]`, a black stroke bridged the yellow coat opening to the wrist; the mend erased that upper bridge (`tram-hands/near-child-after.jpg` `[210, 1385, 305, 1440]`), leaving the sleeve opening raw and leaving a disconnected curved black hook hanging along the air gap at `[195, 1410, 295, 1555]` (also visible in `tram-hands/tram-hands-copy3.jpg` `[205, 795, 260, 875]`).
10. **Stray floating black ink specks beside Berit's unoutlined `copy3` hand:** `tram-hands/near-berit-after.jpg` `[165, 1465, 185, 1560]` and `tram-hands/tram-hands-copy3.jpg` `[912, 770, 926, 825]`.

*(Pre-existing geometry/outline issues already present in `flat/` or `before` — not introduced by the wash or mend, noted so they aren't misattributed: thick outline offset gaps on Berit's forehead/legs in `whole-flat.jpg` `[395, 70, 515, 875]`, Berit's coat-tail clipping over the tram seat in `flat/bout-tram-hands.jpg` `[980, 965, 1075, 1065]`, and the small inner-arm contour sliver on Ambrose's left forearm in `wash/place-tull-shop.jpg` `[1992, 1012, 2005, 1046]` from a slight arm-rotation shift between captures.)*

---

## 6. Three Changes to Make Next, in Order

1. **Strip the wash down to two clean components and protect skin/whites:**
   - **Drop** both *edge pigment* and *floor darkening* completely.
   - Set *directional shade* to **`light`** strength, and switch it from mixing the character's dark coat/apron colour universally to a **luminance-aware / material-aware warm translucent glaze** (heavily attenuated — ≤30% strength, warm peachy-umber on skin and pale warm grey-blue on white hair/beard/clothes, matching `portraits/berit.jpg` and `portraits/ambrose.jpg`) so faces, bare feet, bare shins, white beards, and Berit's finale rehearsal clothes never bruise, brown, or soil.
2. **Replace the fine felt-mottle noise with a broad, room-family watercolour wash:**
   - Scale the unevenness noise **4–6× larger** (1–2 broad washes per garment instead of 20–30 px sponge blobs), stretch it gently vertically like a downward brush stroke, keep it at **`light`** strength, and bias it so **lit planes stay clean and luminous** like the hanging coat in `rooms/tull-shop.jpg`, the seats in `rooms/tram-nine.jpg`, and the bricks in `finale-watch.jpg`.
3. **Decide on `bout-tram-hands` — either add a 2D watercolour inset (or close-up with flipped/lifted hands), or cut the played counting bout:**
   - Do not spend more time patching 3D folded-finger outlines at 35 px wide in the wide shot; the ulnar-side viewing angle, knee clipping, and brass pole make it structurally unreadable. Either drop in a small **2D hand-painted watercolour inset card** (3–4 frames per hand, synced to `1 2 3 4 5`) or cut to a **tight knee close-up with the radial/index-middle side turned toward the camera** — and if neither is worth the effort, keep the prose and cut the played timing mechanic.
