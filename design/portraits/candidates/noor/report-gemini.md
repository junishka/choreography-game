# Noor Haddix — Candidate Portrait Report

Four independent candidate portraits for Noor Haddix (Chapter 3) were generated and saved under `out/candidates/`. None has been copied or promoted as chosen; the developer selects.

---

## Summary of Files, Pixel Sizes, and Reference Pictures

All four candidates came back as **1024 × 1024 px JPEG** (`JFIF 1.01`, baseline, 300 DPI), which is the largest square output the image generator provides (`AspectRatio: "1:1"`; the generator exposes no resolution/dimension parameter). For comparison, the settled portraits in `settled/` are `berit.jpg` (2000 × 2000), `pell.jpg` (2000 × 2000), `ambrose.jpg` (2000 × 2000), and `casimir.jpg` (800 × 800). While 1024 × 1024 is smaller than the `1536` px target noted in `README-portraits.md`, it exceeds the `800 × 800` `.webp` size specified for `play/art/portraits/noor.webp` in `noor.md`.

### Reference pictures used (and tool cap)

**Yes — reference pictures from `settled/` were attached directly to every request**, instructed as hand-only references (line, wash, paper, framing, head size), not for the face.

However, the image generator enforces a hard maximum of **3** input images per call (`maxItems: got 4, want 3` on the initial attempt of Try 1). Rather than stitching composites (which risks split-frame or multi-person artifacts), each try attached 3 untouched originals from `settled/`, rotating which one was omitted so that every settled portrait was used 3 times across the 4 tries:

| Try | Candidate file | Pixel size & format | File size | Reference images attached (`settled/`) | Omitted due to 3-image cap | Disqualified? |
|---|---|---|---|---|---|---|
| 1 | `out/candidates/noor-1.jpg` | 1024 × 1024 JPEG | 768 KB | `berit.jpg`, `ambrose.jpg`, `casimir.jpg` | `pell.jpg` | No |
| 2 | `out/candidates/noor-2.jpg` | 1024 × 1024 JPEG | 799 KB | `pell.jpg`, `ambrose.jpg`, `casimir.jpg` | `berit.jpg` | No |
| 3 | `out/candidates/noor-3.jpg` | 1024 × 1024 JPEG | 790 KB | `pell.jpg`, `ambrose.jpg`, `berit.jpg` | `casimir.jpg` | No |
| 4 | `out/candidates/noor-4.jpg` | 1024 × 1024 JPEG | 778 KB | `casimir.jpg`, `pell.jpg`, `berit.jpg` | `ambrose.jpg` | No |

### Capacity errors and retries

- **Tries 1, 2, and 3:** Succeeded on the first valid call (Try 1 failed argument validation once when 4 paths were passed, then succeeded immediately with 3 paths).
- **Try 4 (`noor-4.jpg`):** Hit repeated server capacity errors (`HTTP 503 UNAVAILABLE: No capacity available for model gemini-nano-banana-3 on the server`):
  - Initial call + immediate retry: both failed with HTTP 503.
  - Waited 25 seconds → retried → HTTP 503.
  - Waited 45 seconds → retried → HTTP 503.
  - Waited 60 seconds → retried → succeeded cleanly with no refusal.

---

## Exact Words of the Request

Every request consisted of the style paragraph from `README-portraits.md` ("The style paragraph, as the developer gave it") **word for word**, followed immediately by Noor's quoted paragraph from `noor.md` **word for word**, followed by a single hand-only reference instruction. Nothing named an artist, studio, film, game, existing work, or real person.

### Sent verbatim on Try 1 (`noor-1.jpg`)

> A character portrait for the game set you made above—essentially a real-life character in that world. Match the attached room pictures: hand-inked outlines, muted colour in light watercolour washes, visible paper grain. Head and shoulders, three-quarter view, the face turned towards the left of the picture. Behind the head, a loose wash of one muted colour that you think suits this person, brushed freely and fading out to plain pale parchment (#ECE2C6) well before the edges, so that the picture has no hard border. No scenery, no frame, no text, no signature. Square. A real, particular face with its age shown honestly: not glamorous, not a cartoon, not a caricature.
>
> Noor Haddix, 48. At twenty-eight she was a dancer in a small company, half of a couple on the stage and at home. She stopped, and learned to drive a crane, and for nineteen years she has sat alone in a glass box forty metres above a harbour, putting down other people's boxes exactly where they belong. She likes it. She will tell you so before you ask. She is small and square and strong: a short neck, wide level shoulders, forearms like a rower's. She stands as if the ground might move and it wouldn't bother her. Brown skin, warm and weathered, darker over the nose and cheekbones where the glare off the water catches her, with pale creases at the corners of the eyes from looking down into the sun. Nearly black hair, wiry, with a grey streak she hasn't noticed, pulled back anyhow and held with a big plain grip, and flattened round the head where a helmet has been. A broad face with strong cheekbones, a short straight nose, thick straight eyebrows, one of them with a small scar through it. Dark, level eyes that measure how far away you are. The mouth is wide and firmly shut, and it is the only part of her that is about to laugh. No jewellery, no make-up. She wears a heavy orange work jacket, faded at the seams, open over a dark wool jumper with a hole at the neck, and a pair of thick leather gloves is pushed through the shoulder strap. She looks down and a little to the side, at the exact place where she wants something to be put.
>
> The four attached portrait pictures are the set she must join: use them for the hand only (the line, the wash, the paper, the framing, the size of the head in the square), not for the face.

### Sent verbatim on Tries 2, 3, and 4 (`noor-2.jpg`, `noor-3.jpg`, `noor-4.jpg`)

Identical character-for-character except removing the word "four" from the final reference line to accurately match the 3-image attachment cap:

> A character portrait for the game set you made above—essentially a real-life character in that world. Match the attached room pictures: hand-inked outlines, muted colour in light watercolour washes, visible paper grain. Head and shoulders, three-quarter view, the face turned towards the left of the picture. Behind the head, a loose wash of one muted colour that you think suits this person, brushed freely and fading out to plain pale parchment (#ECE2C6) well before the edges, so that the picture has no hard border. No scenery, no frame, no text, no signature. Square. A real, particular face with its age shown honestly: not glamorous, not a cartoon, not a caricature.
>
> Noor Haddix, 48. At twenty-eight she was a dancer in a small company, half of a couple on the stage and at home. She stopped, and learned to drive a crane, and for nineteen years she has sat alone in a glass box forty metres above a harbour, putting down other people's boxes exactly where they belong. She likes it. She will tell you so before you ask. She is small and square and strong: a short neck, wide level shoulders, forearms like a rower's. She stands as if the ground might move and it wouldn't bother her. Brown skin, warm and weathered, darker over the nose and cheekbones where the glare off the water catches her, with pale creases at the corners of the eyes from looking down into the sun. Nearly black hair, wiry, with a grey streak she hasn't noticed, pulled back anyhow and held with a big plain grip, and flattened round the head where a helmet has been. A broad face with strong cheekbones, a short straight nose, thick straight eyebrows, one of them with a small scar through it. Dark, level eyes that measure how far away you are. The mouth is wide and firmly shut, and it is the only part of her that is about to laugh. No jewellery, no make-up. She wears a heavy orange work jacket, faded at the seams, open over a dark wool jumper with a hole at the neck, and a pair of thick leather gloves is pushed through the shoulder strap. She looks down and a little to the side, at the exact place where she wants something to be put.
>
> The attached portrait pictures are the set she must join: use them for the hand only (the line, the wash, the paper, the framing, the size of the head in the square), not for the face.

---

## Per-Try Inspection and Harsh Critique

All four candidates were inspected at full resolution beside `settled/berit.jpg`, `settled/pell.jpg`, `settled/ambrose.jpg`, and `settled/casimir.jpg`, in a uniform 2 × 4 comparison sheet, and in corner crops to check for hidden watermarks or text.

**Shared checks across all four:**
- **Disqualification check (lettering, watermark, second person):** All four pass cleanly. No text, no signature, no watermark, no second person.
- **Criterion (2) — Background:** All four sit on clean, grained warm parchment (`#E9D9BF`–`#EADAC0`, matching the settled portraits' `#E7D8BD`–`#E9DBC1` corner tone almost identically) with only a loose watercolour wash behind the head fading out well before every edge. No frame, no scenery, no helmet, no crane.
- **Criterion (3) — Hand, head size, and light:** All four match the settled ink-line weight, fine directional hatching, light watercolour washes, faded bottom bust edge, head scale (~45–47% of square height, matching Berit ~47%, Pell ~44%, Ambrose ~46%, Casimir ~51%), and soft overcast daylight from the left.
- **Criterion (4) — Realistic, not glamorous, not a cartoon, not too young:** All four pass — plain, unglamorous, no make-up, no jewellery, honest lines and skin texture.
- **Shared weakness across all four:** Every try rendered "a pair of thick leather gloves is pushed through the shoulder strap" with bulky fingers hanging straight down over her left chest/shoulder; at small dialogue-portrait size this can momentarily read like a disembodied hand resting on her shoulder. None clearly shows hair "flattened round the head where a helmet has been."

---

### Try 1 — `out/candidates/noor-1.jpg` (1024 × 1024 JPEG)

- **What is in it:** Three-quarter head-and-shoulders portrait facing left on warm parchment (`#EADAC0`) against a muted grey-green wash. Woman ~48 with light-to-medium warm tan skin, darker shading on the cheekbones, fine crow's-feet, and a small neat vertical scar cutting through her left eyebrow (viewer's right). Nearly black hair with a prominent grey streak swept back loosely and fastened at the back with a clearly visible plain beige claw grip, stray wisps around the ears and nape. Faded brick-orange work jacket with buttoned chest pockets and left shoulder epaulette, open over a dark charcoal knit wool jumper with a frayed collar and a distinct hole below the neck rib; tan leather gloves tucked through the left shoulder strap.
- **Faults against the brief:**
  1. **Heavy Berit face-clone and wash-clone (Criteria 1 & 3):** Because `berit.jpg` was first in `ImagePaths`, `noor-1` directly echoes Berit's facial proportions (nose, eye shape, lips, oval jaw, neck length) and even traces **Berit's exact grey-green wash colour and wash outline**. Placed beside Berit in Chapter 3 dialogue, they look like sisters or the same woman aged four years.
  2. **Not square/broad enough and skin too light (Criterion 1):** Her face is oval rather than broad with strong cheekbones, her neck is medium rather than short and strong, her brows are somewhat thin/arched rather than thick and straight, and her skin tone is barely darker than Berit's "warm light-brown skin" rather than clearly weathered brown skin.
  3. **Gaze and expression off-brief (Criterion 1):** She looks horizontally/past the viewer to the left rather than *down and a little to the side*, and her expression inherits Berit's quiet reserve rather than Noor's sturdy, unbothered "I'm fine and I'll tell you so."
  4. **Grey streak slightly loud:** The silver sweep along the temple is conspicuous rather than "a grey streak she hasn't noticed."

---

### Try 2 — `out/candidates/noor-2.jpg` (1024 × 1024 JPEG)

- **What is in it:** Three-quarter head-and-shoulders portrait facing left on warm parchment (`#E9DABF`) against a muted slate-teal/blue-grey wash. Broad-faced, sturdy woman with visibly deeper weathered warm-brown skin (noticeably sun-darkened over the nose bridge and cheekbones, with pale creases around the outer eyes), thick straight dark eyebrows, a scar slicing through the left eyebrow and continuing upward into her forehead, and dark wiry hair with a wide silver-grey streak pulled back into a messy low bun. Her neck is shorter and stronger, shoulders squarer; her eyes look distinctly downward and to the left, with a wide, firmly shut, grounded mouth. She wears a heavy faded orange work jacket open over a rough dark knit jumper with frayed collar and neck hole, and a bulky pair of weathered tan leather gloves pushed through the left shoulder strap.
- **Faults against the brief:**
  1. **No hair grip (major Criterion 1 fault):** Instead of "held with a big plain grip," her hair is tied in a loose bun/knot that clearly leaked from `pell.jpg`. This directly conflicts with both the portrait brief and `noor.md`'s walking-figure specification ("black hair in a grip").
  2. **Reads slightly older than 48 (Criteria 1 & 4):** Heavier nasolabial lines, deeper forehead creases, and a thick white-grey streak push her perceived age toward ~54–58 rather than 48 (still plausible for heavy sun/harbour weathering, and not younger than her age, but noticeably older than the brief states).
  3. **Eyebrow scar overshoots (Criterion 1):** The scar doesn't stop at "a small scar through" the eyebrow — it climbs well up onto the forehead like a long cut.
  4. **Mouth slightly too grave (Criterion 1):** She nails the steady, measuring, unbothered crane-driver presence ("fine and will tell you so"), and is the only try whose eyes genuinely look downward and aside, though her firmly closed mouth lacks the subtle hint that it is "about to laugh."
  5. **Gloves extra bulky:** The gloves tucked under the strap are the largest of the four, with five prominent fingers hanging straight down her upper chest and tall cuffs sticking up behind her collar.
  6. **Wash hue repeats Ambrose/Casimir:** The muted slate-blue/teal wash contrasts the orange jacket nicely, though it sits in the same blue-grey family already used by Ambrose and Casimir (and its halo silhouette loosely follows Ambrose's).

---

### Try 3 — `out/candidates/noor-3.jpg` (1024 × 1024 JPEG)

- **What is in it:** Three-quarter head-and-shoulders portrait facing left on warm parchment (`#E9D9BF`) against a muted terracotta/burnt-peach wash. Woman ~48 with light-to-medium warm tan skin, a neat small diagonal scar through her left eyebrow, dark hair with a white-grey streak pulled back into a messy low bun (no visible grip). Heavy faded orange work jacket with tan leather gloves tucked through the shoulder strap, open over a dark knit jumper with a frayed neckline and triangular hole below the collar.
- **Faults against the brief:**
  1. **No hair grip (major Criterion 1 fault):** Like `noor-2`, her hair is in a Pell-style bun with no clip or grip at all.
  2. **Strong Berit face-clone (Criteria 1 & 3):** Because `berit.jpg` was attached, her eyes, nose, lips, chin, oval head, and expression closely mirror Berit's portrait (along with Berit's wash silhouette), failing to establish Noor as a distinct, square-built, broad-faced person.
  3. **Poor wash colour choice (Criterion 3):** The terracotta/peach wash is too close in hue to both the orange work jacket and her tanned cheeks, flattening figure-ground separation compared to the other four portraits in the set.
  4. **Skin, brows, build, and gaze miss the brief (Criterion 1):** Skin is too light (close to Berit's), brows are too arched/neat, neck and face too oval/narrow, and her eyes look level rather than down and to the side.

---

### Try 4 — `out/candidates/noor-4.jpg` (1024 × 1024 JPEG)

- **What is in it:** Three-quarter head-and-shoulders portrait facing left on warm parchment (`#EADAC0`) against a cool muted slate-blue wash. Woman ~48 with warm medium-brown skin (a touch richer across the nose and cheekbones than `noor-1` and `noor-3`, though still lighter than `noor-2`), dark wiry hair with a restrained grey streak swept back and held by a plain dark-charcoal claw grip at the back of the head. Subtle small scar through the outer part of her left eyebrow. Faded orange work jacket open over a dark charcoal wool jumper with small frayed holes along the neck rib; weathered tan leather gloves tucked cleanly through the left shoulder strap.
- **Faults against the brief:**
  1. **Still visibly inherits Berit's face and wash outline (Criteria 1 & 3):** Although slightly warmer-skinned than `noor-1`, attaching `berit.jpg` again caused the generator to reuse Berit's oval face geometry, nose, eye spacing, lips, slender neck, and background wash silhouette. Next to `berit.jpg`, she still reads too close to a sibling rather than a wholly separate body and face.
  2. **Build, brows, and skin still shy of the brief (Criterion 1):** Not broad/square/short-necked enough ("small and square and strong: a short neck, wide level shoulders"), eyebrows are medium-arched rather than thick and straight, and skin tone is warm tan rather than deeply weathered brown.
  3. **Gaze misses the brief (Criterion 1):** Eyes look level to the left rather than down and a little to the side.
  4. **Eyebrow scar very faint:** Realistic and cleanly confined to the brow, but subtle enough to nearly vanish at smaller in-game display sizes.

---

## Order of Preference and Why

1. **`out/candidates/noor-2.jpg` (1st)**
   - **Why first:** Viewed side-by-side with the four settled portraits, `noor-2` is the **only candidate that genuinely reads as a distinct fifth human being** rather than a variation on Berit. Omitting `berit.jpg` freed the generator to actually draw Noor's body and face from the brief: broad face, strong cheekbones and jaw, short strong neck, wide sturdy shoulders, genuinely weathered brown skin darkened across the nose and cheekbones, thick straight brows, eyes clearly looking **down and a little to the side**, and an unbothered, grounded presence that says she is fine and will tell you so. The slate-teal wash also separates cleanly against the orange jacket.
   - **What you give up with it:** It **misses the hair grip** (drawing Pell's bun instead), pushes her age a few years past 48 (~54–58 with a heavy grey streak), runs the eyebrow scar too high up the forehead, and has the chunkiest gloves on the shoulder.

2. **`out/candidates/noor-4.jpg` (2nd)**
   - **Why second:** If strict fidelity to every literal prop and exact age (48) outweighs facial distinctiveness from Berit, `noor-4` is the best literal match: it has the **plain dark hair grip**, honest age 48, neat brow scar (not climbing the forehead), holed dark jumper, faded orange jacket, the tidiest leather gloves of the four, a muted grey-blue wash that contrasts the orange jacket and differs from Berit's grey-green, warmer skin than `noor-1` and `noor-3`, and a faint closed-mouth warmth.
   - **Why below `noor-2`:** Its fatal artistic flaw is Berit-bleed — side by side with `berit.jpg`, the shared facial geometry, nose, lips, oval silhouette, and copied wash shape make Noor look too much like Berit's older sister, and it misses the square/broad build and downward gaze.

3. **`out/candidates/noor-1.jpg` (3rd)**
   - **Why third:** Like `noor-4`, it checks every explicit prop box (its beige claw grip and jumper hole are very legible, and the brow scar reads more clearly than `noor-4`'s). However, it suffers the **strongest duplication of Berit**: lighter skin close to Berit's, the same oval face and reserve, AND the exact same grey-green wash hue and outline as Berit.

4. **`out/candidates/noor-3.jpg` (4th)**
   - **Why last:** Combines the worst faults of the set — Berit's cloned face/build/wash-shape, Pell's bun (no hair grip), level gaze, and a warm terracotta/peach wash that merges into the orange jacket and skin instead of setting her head cleanly off the page.

---

## Diagnostic Note for the Developer

Comparing all four tries makes the reference-leakage pattern unmistakable:
- Every try that attached `berit.jpg` (`noor-1`, `noor-3`, `noor-4`) copied Berit's face structure and background wash outline.
- Every try that attached `pell.jpg` alongside a weaker clip signal (`noor-2`, `noor-3`) drifted into Pell's low bun instead of a hair grip.

None of the four candidates is faultless as-is (`noor-2` nails the woman and independence from Berit but drops the grip and ages slightly past 48; `noor-4` nails the props and age 48 but borrows too much of Berit's face). If the developer wants a follow-up round later, passing only the male portraits (`ambrose.jpg`, `casimir.jpg`) for the hand would likely eliminate both the Berit face-clone and the Pell bun-leak in one move.

---

## Second round

Four additional independent candidate portraits (`out/candidates/noor-5.jpg` through `out/candidates/noor-8.jpg`) were generated using **only** `settled/ambrose.jpg` and `settled/casimir.jpg` as hand-only references. None has been copied or promoted as chosen; the developer selects.

### Files, Pixel Sizes, References, and Capacity Log

All four came back as **1024 × 1024 px JPEG** (`JFIF 1.01`, baseline, 300 DPI), the largest square size the generator provides (`AspectRatio: "1:1"`).

| Try | Candidate file | Pixel size & format | File size | Reference images attached (`settled/`) | Capacity errors / retries | Disqualified? |
|---|---|---|---|---|---|---|
| 5 | `out/candidates/noor-5.jpg` | 1024 × 1024 JPEG | 826 KB | `ambrose.jpg`, `casimir.jpg` | None (succeeded 1st attempt) | No |
| 6 | `out/candidates/noor-6.jpg` | 1024 × 1024 JPEG | 823 KB | `ambrose.jpg`, `casimir.jpg` | None (succeeded 1st attempt) | No |
| 7 | `out/candidates/noor-7.jpg` | 1024 × 1024 JPEG | 788 KB | `ambrose.jpg`, `casimir.jpg` | None (succeeded 1st attempt) | No |
| 8 | `out/candidates/noor-8.jpg` | 1024 × 1024 JPEG | 835 KB | `ambrose.jpg`, `casimir.jpg` | None (succeeded 1st attempt) | No |

### Exact Words of the Second-Round Request

Sent verbatim on all four tries (`noor-5.jpg` through `noor-8.jpg`)—same style paragraph from `README-portraits.md` word for word, same Noor paragraph from `noor.md` word for word, changing only the closing reference line to specify two pictures:

> A character portrait for the game set you made above—essentially a real-life character in that world. Match the attached room pictures: hand-inked outlines, muted colour in light watercolour washes, visible paper grain. Head and shoulders, three-quarter view, the face turned towards the left of the picture. Behind the head, a loose wash of one muted colour that you think suits this person, brushed freely and fading out to plain pale parchment (#ECE2C6) well before the edges, so that the picture has no hard border. No scenery, no frame, no text, no signature. Square. A real, particular face with its age shown honestly: not glamorous, not a cartoon, not a caricature.
>
> Noor Haddix, 48. At twenty-eight she was a dancer in a small company, half of a couple on the stage and at home. She stopped, and learned to drive a crane, and for nineteen years she has sat alone in a glass box forty metres above a harbour, putting down other people's boxes exactly where they belong. She likes it. She will tell you so before you ask. She is small and square and strong: a short neck, wide level shoulders, forearms like a rower's. She stands as if the ground might move and it wouldn't bother her. Brown skin, warm and weathered, darker over the nose and cheekbones where the glare off the water catches her, with pale creases at the corners of the eyes from looking down into the sun. Nearly black hair, wiry, with a grey streak she hasn't noticed, pulled back anyhow and held with a big plain grip, and flattened round the head where a helmet has been. A broad face with strong cheekbones, a short straight nose, thick straight eyebrows, one of them with a small scar through it. Dark, level eyes that measure how far away you are. The mouth is wide and firmly shut, and it is the only part of her that is about to laugh. No jewellery, no make-up. She wears a heavy orange work jacket, faded at the seams, open over a dark wool jumper with a hole at the neck, and a pair of thick leather gloves is pushed through the shoulder strap. She looks down and a little to the side, at the exact place where she wants something to be put.
>
> The two attached portrait pictures are from the set she must join: use them for the hand only (the line, the wash, the paper, the framing, the size of the head in the square), not for the face.

### Shared Inspection Across Tries 5–8 (Beside All Four Settled Portraits and Tries 1–4)

All eight Noor candidates were opened side by side with `settled/berit.jpg`, `settled/pell.jpg`, `settled/ambrose.jpg`, and `settled/casimir.jpg` (at full resolution, in a 3 × 4 comparison grid, and in corner crops).

- **Disqualification check:** All four pass cleanly—no text, no signature, no watermark, no frame, no scenery, no helmet, no crane, no second person.
- **Hypothesis confirmed:** Omitting `berit.jpg` and `pell.jpg` cleanly broke **both** round-one leaks on every single try. None of `noor-5`–`noor-8` resembles Berit, and all four replace Pell's bun with a **visible big plain claw grip** holding messy pulled-back hair.
- **Head size, lighting, paper, and hand:** Every one of `noor-5`–`noor-8` matches the settled four in ink-line weight, directional hatching, light watercolour washes, soft left-side overcast daylight, grained warm parchment (`#E9DABF`–`#EBDCBF` vs settled `#E7D8BD`–`#E9DBC1`), and head height (~45.5–47% of the square, matching Berit ~47%, Pell ~44%, Ambrose ~46%, Casimir ~51%).
- **Wash separation vs set-level repetition (shared fault):** In all four new tries, the generator chose a cool muted slate-blue/grey-blue wash that **sets her head off cleanly from the faded orange jacket**. However, all four also closely echo **`settled/ambrose.jpg`'s exact blue-grey hue and brushstroke silhouette** (the same upper-left sweep, right dome, and right-side brush flick near ear level), meaning three of five characters (Ambrose, Casimir, Noor) end up in the same cool blue-grey wash family rather than giving Noor a distinct wash colour of her own.
- **Helmet-flattened hair:** Still only weakly hinted (best in `noor-6`'s flatter upper crown); none strongly shows a ring/band of helmet flattening.

---

### Per-Try Harsh Critique (Tries 5–8)

#### Try 5 — `out/candidates/noor-5.jpg` (1024 × 1024 JPEG)

- **What is in it:** Three-quarter head-and-shoulders portrait facing left on warm parchment (`#EBDCBF`) against a muted blue-grey wash. Broad-faced, square-jawed woman with warm weathered brown skin darkened over nose and cheekbones, pale outer-eye creases, thick straight dark eyebrows with a neat small diagonal scar cutting through her left eyebrow, short straight nose, short sturdy neck, wide level shoulders. Wiry nearly black hair pulled back anyhow and clamped by a big plain dark charcoal claw grip, with a bright silver-white streak sweeping back from the front hairline. Dark eyes looking distinctly downward and to the left; wide, firmly closed mouth. Heavy faded orange work jacket with metal snaps, open over a dark charcoal knit wool jumper with a frayed collar and clear hole below the neckline; tan leather gloves pushed through the left shoulder strap.
- **Faults against the brief:**
  1. **Age edges slightly past 48 (~49–52):** Heavier forehead creases and deeper under-eye shadows make her read a touch older and more tired than 48 (clearly younger than `noor-2`, but a notch older than `noor-6`, `noor-7`, and `noor-8`).
  2. **Grey streak too loud at the front:** Still clearly a black head with one streak (not a grey head), yet the broad, bright silver wave right at the front hairline is too conspicuous to fit "a grey streak she hasn't noticed."
  3. **Expression misses the hidden laugh:** Her downward measuring gaze is excellent, but her mouth is the most solemn and flat of the second round—missing "the only part of her that is about to laugh" and reading slightly weary rather than quietly pleased with her work.
  4. **Dangling glove fingers:** Four bulky leather fingers hang straight down her left chest under the shoulder strap, mildly resembling a stray hand resting on her shoulder at small dialogue scale.
  5. **Wash silhouette echoes Ambrose:** Cool blue-grey wash cleanly separates her head from the orange jacket, but closely mirrors Ambrose's hue and halo shape.

#### Try 6 — `out/candidates/noor-6.jpg` (1024 × 1024 JPEG)

- **What is in it:** Three-quarter head-and-shoulders portrait facing left on warm parchment (`#EBDCBE`) against a muted slate-blue wash. Broad, square-built woman squarely at **48** with rich, warm weathered brown skin (clearly sun-darkened across the nose bridge and cheekbones, with pale creases at the outer corners of the eyes), short strong neck, wide level shoulders, thick straight dark eyebrows, short straight nose. Wiry nearly black hair—slightly flattened over the upper crown—pulled back anyhow and held with a big plain dark charcoal claw grip (no bun), with a single modest grey streak running back from the upper temple. Dark, level eyes looking clearly **down and slightly to the left**; wide firmly shut mouth carrying the faintest dry lift of quiet amusement. Heavy faded orange work jacket open over a dark charcoal knit wool jumper with frayed collar notches and a small neck slit; thick worn leather gloves pushed **cuff-forward, fingers pointing back** through the left shoulder strap.
- **Faults against the brief:**
  1. **Eyebrow scar extends slightly above the brow:** Cuts cleanly through the left eyebrow, but a faint pale scratch continues a few millimetres above the brow hairline into the lower forehead (minor—far smaller than `noor-2`'s forehead gash—yet slightly taller than strictly inside the eyebrow).
  2. **Jumper hole is modest:** Rather than one obvious open hole below the neck rib, it shows a frayed notch right on the collar edge plus a tiny horizontal split slightly lower down (still faithful to "a hole at the neck," just subtler than `noor-5` or `noor-8`).
  3. **Wash repeats Ambrose's blue-grey family:** Sets her head off sharply from the orange jacket, but again stays in Ambrose/Casimir's cool blue-grey wash hue and echoes Ambrose's brush outline.
  4. **Distinctive strength vs all other seven:** The **only** candidate in either round where the leather gloves tucked under the shoulder strap read cleanly and naturally as stowed work gloves rather than a distracting disembodied hand reaching down her chest, and the **best** match to "a grey streak she hasn't noticed" (genuinely subtle single streak on a black head) alongside honest age 48, square build, deep weathered brown skin, big plain grip, downward gaze, and sturdy self-possession.

#### Try 7 — `out/candidates/noor-7.jpg` (1024 × 1024 JPEG)

- **What is in it:** Three-quarter head-and-shoulders portrait facing left on warm parchment (`#E9DABF`) against a muted blue-grey wash. Woman squarely at **48** with warm weathered brown skin across the nose and cheekbones, pale outer-eye creases, thick straight dark eyebrows with a neat small scar strictly confined to the outer left brow, short straight nose, short sturdy neck, wide level shoulders. Wiry nearly black hair pulled back loosely and held with a big plain matte taupe-grey claw grip (no bun), with one grey streak sweeping back from the front-top. Wide, firmly closed mouth with a warm, dry hint of being about to laugh; dark eyes looking to the left. Heavy faded orange work jacket (with snap pockets and visible inner zipper) open over a ribbed slate-grey knit jumper with a clear small hole below the collar rib; weathered tan leather gloves pushed through the left shoulder strap.
- **Faults against the brief:**
  1. **Gaze is too level:** Her eyes look mostly straight across to the left rather than clearly *down* and a little to the side (less downward than `noor-6` and `noor-5`).
  2. **Jumper is mid slate-grey, not dark wool:** The ribbed jumper is noticeably lighter and bluer than "a dark wool jumper," and its slate-grey colour blends somewhat into the cool blue-grey background wash behind her head.
  3. **Jawline slightly softer than `noor-6`/`noor-5`:** Still completely distinct from Berit and broad across the cheekbones, though slightly less square and stocky in the lower face than `noor-6` and `noor-5`.
  4. **Dangling glove fingers:** Four bulky leather fingers hang straight down her left shoulder/chest under the strap.
  5. **Wash silhouette echoes Ambrose:** Sets her head off well from the orange jacket, while repeating Ambrose's blue-grey wash family and outline.

#### Try 8 — `out/candidates/noor-8.jpg` (1024 × 1024 JPEG)

- **What is in it:** Three-quarter head-and-shoulders portrait facing left on warm parchment (`#EBDCBF`) against a muted blue-grey wash. Broad-faced, square-jawed woman squarely at **48** with warm weathered brown skin darkened across nose and cheekbones, pale outer-eye creases, thick straight dark eyebrows with a small diagonal scar through the left brow (and a tiny faint mark just above it), short straight nose, short strong neck, wide level shoulders. Wiry nearly black hair held back with a big plain light-grey claw grip (no bun), with a distinct grey streak sweeping back from the upper hairline plus scattered grey hairs along the side. Dark eyes angled slightly down-left; wide, firmly closed mouth with quiet self-assurance. Heavy faded orange work jacket open over a dark navy-charcoal wool jumper with a frayed collar and clear oval hole below the neck rib; tan leather gloves pushed through the left shoulder strap.
- **Faults against the brief:**
  1. **Clumsy double-splayed gloves (worst prop fault in Round 2):** The pair of leather gloves is drawn with four fingers sticking **up and back** behind the shoulder strap AND four fingers hanging **straight down** her chest in front of the strap—reading immediately like two awkward disembodied hands tangled on her shoulder.
  2. **Grey spreading slightly beyond one streak:** Still a black head rather than a grey head, but scattered silver threads fan across the upper side/temple more broadly than in `noor-6`.
  3. **Gaze only slightly downward:** Less clearly looking down at a target spot than `noor-6` or `noor-5`.
  4. **Wash silhouette echoes Ambrose:** Cool blue-grey wash cleanly separates her head from the orange jacket, while again repeating Ambrose's hue and outline.

---

### Single Order of Preference Over All Eight (`noor-1` to `noor-8`)

Every second-round candidate (`noor-5`–`noor-8`) outperforms every first-round candidate (`noor-1`–`noor-4`) because removing `berit.jpg` and `pell.jpg` eliminated both the Berit face-clone and the Pell bun-leak while preserving the exact hand, paper, light, and head size of the settled four.

1. **`out/candidates/noor-6.jpg` (1st overall)**
   - Strongest overall hit across every criterion in order: unambiguously 48 (not older, not younger), genuinely small/square/strong with a broad face, short strong neck, and deep warm weathered brown skin; completely distinct from Berit; wiry nearly black hair held by a big plain dark claw grip (no bun) with the most believable single unnoticed grey streak; downward-and-aside measuring eyes paired with a wide closed mouth that looks ready to laugh; cool slate-blue wash setting her head off cleanly from the faded orange jacket; exact settled head size (~46%) and soft left daylight; and the **only** portrait of the eight whose shoulder-strap gloves look natural rather than like dangling fingers on her chest. Minor faults only (scar extends a few millimetres above the brow; subtle collar-edge hole; Ambrose-family wash hue).

2. **`out/candidates/noor-7.jpg` (2nd overall)**
   - Dead-on age 48, completely distinct from Berit, clear big plain grip (no bun), single restrained grey streak, cleanest brow-confined scar, clear jumper hole, and the liveliest "she likes it / fine and will tell you so" expression in the mouth across all eight. Ranks behind `noor-6` because her gaze stays mostly level instead of looking down, her jumper is mid slate-grey rather than dark wool, her jaw is slightly less square, and four bulky glove fingers dangle down her chest.

3. **`out/candidates/noor-5.jpg` (3rd overall)**
   - Matches `noor-6` on square/strong build, distinct broad face, downward-and-aside gaze, true dark wool jumper with clear neck hole, big plain dark grip, and neat brow-confined scar. Ranks behind `noor-6` and `noor-7` because she reads slightly older and more tired (~49–52), her bright front white-grey wave is too conspicuous to have gone unnoticed, her closed mouth looks solemn rather than about to laugh, and four chunky glove fingers hang down her chest.

4. **`out/candidates/noor-8.jpg` (4th overall)**
   - Nails age 48, broad square build, warm weathered brown skin, big plain grip (no bun), dark jumper with clear hole, and calm self-possessed expression. Drops to 4th because of the badly distracting reversed-pair gloves (four fingers splaying upward AND four fingers hanging downward from the shoulder strap), slightly wider grey scatter along the temple, and less downward gaze than `noor-6`/`noor-5`.

5. **`out/candidates/noor-2.jpg` (5th overall — highest of Round 1)**
   - The only Round 1 portrait free of Berit's face, with strong weathered brown skin, sturdy build, thick straight brows, and downward gaze. Outclassed by all four Round 2 tries because it drops the hair grip for Pell's bun, ages her past 48 (~54–58 with a thick grey sweep), sends the eyebrow scar high up the forehead, and has oversized 5-finger dangling gloves.

6. **`out/candidates/noor-4.jpg` (6th overall)**
   - Best literal prop checklist of Round 1 (age 48, dark claw grip, neat scar, tidiest Round 1 gloves, cool slate-blue wash), but visibly clones Berit's oval face geometry and wash outline, lacks the broad/square build, and looks level rather than downward.

7. **`out/candidates/noor-1.jpg` (7th overall)**
   - Hits the explicit props at age 48 (clear beige grip, clean scar, clear jumper hole), but suffers the heaviest Berit duplication—borrowing Berit's face, lighter skin tone, AND exact grey-green wash colour and shape—with a level gaze.

8. **`out/candidates/noor-3.jpg` (8th overall)**
   - Weakest of all eight: combines Berit's cloned face/build/wash-silhouette with Pell's bun (no hair grip), a level gaze, and a warm terracotta/peach wash that merges into the orange jacket and skin instead of setting her head off.
