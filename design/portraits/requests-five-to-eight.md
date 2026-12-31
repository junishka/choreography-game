# Portrait requests for chapters five to eight

This file lists everybody who speaks in `story/chapter5.ink` to `story/chapter8.ink` (checked with `chapter5-alone.ink` to `chapter8-alone.ink`, which only set earlier state and add no lines of their own). It then gives one ready-to-paste portrait request for every speaker who has no file in `play/art/portraits/`, written in the form and hand of the requests that made the eight settled portraits there.

## Who speaks in chapters five to eight

Lines below count every line prefixed with `Name:` in `chapter5.ink` to `chapter8.ink`, including the three inline branch lines in `chapter8.ink` (lines 387, 390 and 393). Story lines and passing remarks (`bark_` functions) are shown separately as well as in total.

| Speaker | Chapters (5 to 8) | Total lines | Story lines | Passing lines | Portrait in `play/art/portraits/` | Notes |
|---|---|---|---|---|---|---|
| Berit | 5, 6, 7, 8 | 285 | 283 | 2 | Yes (`berit.webp`) | Also 75 player choices tagged `# say` (18 in ch 5, 17 in ch 6, 18 in ch 7, 22 in ch 8) which `play/src/book.js` (line 22) prints as Berit's speech. |
| Emeric | 7, 8 | 134 | 110 | 24 | No | Existing unmade draft in `design/chapter7/pictures.md` (line 53). |
| Sunniva | 5, 8 | 127 | 101 | 26 | Yes (`sunniva.webp`) | Settled. |
| Hedda | 6, 8 | 109 | 89 | 20 | No | Existing unmade draft in `design/chapter6/pictures.md` (line 60). |
| Odile | 5, 8 | 78 | 72 | 6 | Yes (`odile.webp`) | Settled. |
| Pell | 6, 7, 8 | 44 | 38 | 6 | Yes (`pell.webp`) | Settled. |
| Ruth | 6, 8 | 36 | 29 | 7 | No | Existing unmade draft in `design/chapter6/pictures.md` (line 70). |
| Mags | 5, 6, 7, 8 | 32 | 22 | 10 | No | Hospital porter. Also 6 lines in chapter 2. No draft yet. |
| Oskar | 5, 6, 7, 8 | 24 | 18 | 6 | No | Hospital porter. Also 8 lines in chapter 2. No draft yet. |
| Casimir | 6, 8 | 21 | 19 | 2 | Yes (`casimir.webp`) | Settled. Overheard narration in `chapter8.ink` (line 1185) is not counted as a spoken line. |
| Wen | 5, 6, 7, 8 | 15 | 11 | 4 | No | Hospital porter. Also 5 lines in chapter 2. No draft yet. |
| Ambrose | 6, 8 | 10 | 10 | 0 | Yes (`ambrose.webp`) | Settled. |
| Emil | 8 | 8 | 7 | 1 | No | Berit's son. Existing unmade draft in `design/chapter8/pictures.md` (line 76). |
| Noor | 8 | 8 | 8 | 0 | Yes (`noor.webp`) | Settled. |
| Piet | 8 | 7 | 7 | 0 | Yes (`piet.webp`) | Settled. |
| Ines | 5 | 3 | 2 | 1 | No | Woman in labour in the maternity corridor. No draft yet. |
| Child | 8 | 2 | 2 | 0 | No | The girl from Tram Nine (also 3 lines in chapter 1). No draft yet. |
| Control | 7 | 2 | 2 | 0 | No | Radio voice at the sea lock, never seen in person. No draft yet. |

### Voices and silent people excluded from the requests

- **Berit's five body voices** are parts of Berit and do not take portraits in `play/src/book.js`. Their counts in chapters five to eight are: `HANDS` 73 (17 story, 56 passing; ch 5, 6, 7, 8), `EAR` 35 (16 story, 19 passing; ch 5, 6, 7, 8), `BREATH` 32 (11 story, 21 passing; ch 5, 6, 7, 8), `SPINE` 28 (14 story, 14 passing; ch 5, 6, 7, 8), and `KNEE` 21 (15 story, 6 passing; ch 5, 8).
- **Silent people named or present in chapters five to eight:** Marit (second midwife in `chapter5.ink`, lines 81, 82 and 319), the marimba player in the eighth dressing room (`chapter8.ink`, lines 1176 to 1177), and the three unnamed porters. None of them speaks.

## How the old requests work and what the eight portraits show

All eight settled portraits (`ambrose.webp`, `berit.webp`, `casimir.webp`, `noor.webp`, `odile.webp`, `pell.webp`, `piet.webp`, `sunniva.webp`) were inspected at full size alongside the texts that made them (`design/portraits/README.md`, `design/chapter2/pictures.md` to `design/chapter5/pictures.md`, and `design/portraits/candidates/noor/report-gemini.md`).

- **Manner, framing and background:** Every portrait is square (asked for at 1536 by 1536 pixels or more, saved to `design/portraits/<name>.jpg` and `play/art/portraits/<name>.webp` at 800 by 800). Each shows head and shoulders down to mid-chest in three-quarter view facing left, so that on the page it sits on the right looking towards the speaker's words (`play/src/book.js`, line 7). Hand-inked outlines with light hatching and muted watercolour washes sit on warm grained parchment (`#ECE2C6`), with one loose wash of muted colour behind the head fading out well before every edge, and the lower bust fading softly away. The colour of the wash is always left open for the picture maker to choose (`design/portraits/README.md`, line 41).
- **Style paragraph:** Every request below opens with the exact style paragraph from `design/portraits/README.md` (lines 19 and 21), using line 21's opening sentence so that each request works in a fresh conversation and has no long dash.
- **Order of parts:** Following `design/portraits/README.md` (line 41) and all eight settled briefs, every person paragraph runs in the same order: name and age, who the person is and what their life has been, body and bearing, skin, hair, face and eyes, mouth, jewellery and glasses, clothes, hands (if shown) and where they are looking.
- **Reference pictures to attach:** Attach only `ambrose.jpg` and `casimir.jpg` (from `design/portraits/`, or their `.webp` files in `play/art/portraits/`), with the hand-only line that succeeded on Noor's second round (`design/portraits/candidates/noor/report-gemini.md`, line 169). As `design/portraits/README.md` (line 11) records, attaching `berit.jpg` or `pell.jpg` caused the face to clone Berit and the hair to turn into Pell's bun. The one exception is Emil, where `berit.jpg` is attached with `ambrose.jpg` because he is Berit's son (`design/chapter8/pictures.md`, line 74).
- **Room pictures checked:** No painted room picture now in `play/art/` or `art-sources/generated/full/` shows any of the ten speakers. Chapter five's three painted rooms (`lift-hall.jpg`, `maternity-corridor.jpg`, `midwives-room.jpg`) were checked and contain no people. Chapters six, seven and eight have no painted room pictures yet.
- **Existing unmade drafts and strict sourcing:** Four speakers (Hedda, Ruth, Emeric and Emil) already have unmade portrait drafts in `design/chapter6/pictures.md` to `design/chapter8/pictures.md`. Because those drafts have not been settled as portraits and add physical details not present in `bible.md` or the `.ink` files, every ready-to-paste request below states only what the story sources actually establish. Every missing detail (including what those existing drafts proposed) is placed under **Questions for the developer** right below the request so nothing is made up.
- **Automatic loading:** `play/build.mjs` (line 8) and `play/src/book.js` (line 9) pick up any portrait placed at `play/art/portraits/<name>.webp` by the lowercase speaker name.

## Portrait requests

### 1. Hedda Brill (chapters 6 and 8, 109 lines)

- **File:** `design/portraits/hedda.jpg`, then `play/art/portraits/hedda.webp`, 800 by 800.
- **Size:** Square, 1536 by 1536 pixels or more.
- **Attach:** `ambrose.jpg` and `casimir.jpg` only.
- **Wash colour:** Left open.

**Ready to paste:**

> A character portrait for a hand-drawn story game set in the present day in a rainy port city in northern Europe. Match the attached room pictures: hand-inked outlines, muted colour in light watercolour washes, visible paper grain. Head and shoulders, three-quarter view, the face turned towards the left of the picture. Behind the head, a loose wash of one muted colour that you think suits this person, brushed freely and fading out to plain pale parchment (#ECE2C6) well before the edges, so that the picture has no hard border. No scenery, no frame, no text, no signature. Square. A real, particular face with its age shown honestly: not glamorous, not a cartoon, not a caricature.
>
> Hedda Brill, 79. She was a dancer until she was fifty-nine, the oldest in the country who was still paid for it. The young ones could all be thrown about, and she was the one who could stop. For eight years she has had a tremor in her hands, and she says so before anybody else can. Now she earns a little by standing on a wooden box as the model for an evening drawing class, where people look at her hard and do not look at her kindly, and that is what she likes about it. She is tall and carries herself with sharp, unsentimental stillness. Her eyes hardly blink, and they have just found something wrong with what you are doing. She wears lipstick. Her expression is blunt, dry and unsparing, not frail and not sweet. She wears a velvet jacket. Her arms are folded high with her hands tucked out of sight under her arms. Her chin is lifted towards the left, as if she is pointing with it and waiting to say something accurate.
>
> The two attached portrait pictures are from the set she must join: use them for the hand only (the line, the wash, the paper, the framing, the size of the head in the square), not for the face.

**Facts and sources:**

- Name and age, Hedda Brill, 79: `story/bible.md` (line 300), `story/outline-eight.md` (line 419).
- Danced until fifty-nine, oldest in the country still paid for it: `story/bible.md` (line 302), `story/chapter6.ink` (line 36).
- The young ones could be blown about and she was the one who could stop: `story/chapter6.ink` (line 290).
- Eight years of illness causing hand tremor, stated plainly before anybody else can: `story/bible.md` (line 302), `story/chapter6.ink` (lines 55, 57, 306 and 587), `story/outline.md` (line 656). (The medical proper name from `chapter6.ink`, line 57, is reworded as "a tremor in her hands" in the pasted text so no real person's name appears.)
- Model on a wooden box at an evening drawing class, paid to keep still, dislikes kind looks: `story/chapter6.ink` (lines 28, 34, 60 and 79).
- Taller than Berit (her grey solo dress is too long for Berit): `story/chapter6.ink` (line 188).
- Hardly blinks: `story/chapter6.ink` (line 809).
- Wears lipstick: `story/chapter8.ink` (line 636).
- Blunt, dry, unsentimental manner: `story/chapter6.ink` (lines 34, 51, 67, 534 and 589).
- Velvet jacket: `story/chapter6.ink` (lines 28, 148 and 633).
- Arms crossed with hands hidden under her arms: `story/chapter6.ink` (lines 28, 53, 62, 206 and 553).
- Points with her chin: `story/chapter6.ink` (line 64).

**Questions for the developer (existing unmade draft in `design/chapter6/pictures.md`, lines 30 and 60, and `design/chapter6/plan.md`, line 266):**

- **Build:** The bible and ink do not describe her build beyond height. Confirm whether to add the existing draft's "thin and hard and very upright, with a long neck with cords in it, square shoulders" (`chapter6/pictures.md`, line 60).
- **Skin:** Not in bible or ink. Confirm the existing draft's pale, dry, lined skin with deep brackets round the mouth and fine lines above the lip from forty years of cigarettes (`chapter6/pictures.md`, line 60; her twenty-year-old cigarette is in `bible.md`, line 309, and `chapter6.ink`, lines 176 to 182).
- **Hair:** Not in bible or ink. Confirm the existing draft's thick white hair cropped as short as a boy's and slightly crooked over one ear (`chapter6/pictures.md`, lines 30 and 60). This keeps her clear of `pell.webp` (tied back) and `odile.webp` (combed straight back).
- **Face, nose and eyes:** Not in bible or ink. Confirm the existing draft's narrow face, high cheekbones, straight white brows, bright dark eyes, and big high-bridged slightly bent nose (`chapter6/pictures.md`, line 60). Note that `casimir.webp` already has a bump on his nose from an old break; say whether you still want Hedda's nose bent.
- **Lipstick colour and edge:** Only "lipstick" is in the ink (`chapter8.ink`, line 636). Confirm the existing draft's dark red lipstick put on with an unsteady hand so a tiny bit sits outside the line (`chapter6/pictures.md`, line 60).
- **Jacket colour, inner layer, jewellery and glasses:** Only "a velvet jacket" is in the ink (`chapter6.ink`, line 28). Confirm the existing draft's nearly black man's old velvet jacket (rubbed brown, too wide in the shoulders) over a plain grey jumper, with no jewellery and no glasses (`chapter6/pictures.md`, line 60).
- **Crossed arms in a head-and-shoulders crop:** All eight settled portraits fade out around mid-chest. Crossed arms high on the chest sit at or below that lower fade; confirm whether to keep that line in the request or let the wide shoulders and lifted chin carry it alone.

### 2. Ruth Ebeling (chapters 6 and 8, 36 lines)

- **File:** `design/portraits/ruth.jpg`, then `play/art/portraits/ruth.webp`, 800 by 800.
- **Size:** Square, 1536 by 1536 pixels or more.
- **Attach:** `ambrose.jpg` and `casimir.jpg` only.
- **Wash colour:** Left open.

**Ready to paste:**

> A character portrait for a hand-drawn story game set in the present day in a rainy port city in northern Europe. Match the attached room pictures: hand-inked outlines, muted colour in light watercolour washes, visible paper grain. Head and shoulders, three-quarter view, the face turned towards the left of the picture. Behind the head, a loose wash of one muted colour that you think suits this person, brushed freely and fading out to plain pale parchment (#ECE2C6) well before the edges, so that the picture has no hard border. No scenery, no frame, no text, no signature. Square. A real, particular face with its age shown honestly: not glamorous, not a cartoon, not a caricature.
>
> Ruth Ebeling, 77. She wrote music for dancers and played it for them at rehearsals and on an electric organ in an old theatre for most of her life. Now her hands are arthritic, and only two of her fingers still do as they are told, so she has turned her upright piano to face the wall and plays on a keyboard drawn in pencil on the kitchen table. She shares a ground-floor flat with a sharp-tongued former dancer and has never once given way to her. She is mild, dry, patient and exact, and her eyes look a little away because she is listening closely to the time. Her mouth is closed, ready to state a plain number and refuse to admit there is a tune. If a hand shows, the knuckles are swollen from arthritis and two fingers are a little lifted above the rest.
>
> The two attached portrait pictures are from the set she must join: use them for the hand only (the line, the wash, the paper, the framing, the size of the head in the square), not for the face.

**Facts and sources:**

- Name and age, Ruth Ebeling, 77: `story/bible.md` (line 302), `story/outline-eight.md` (line 419).
- Wrote the music for Inward, played rehearsals and first electric organ: `story/bible.md` (lines 23, 64 and 602), `story/chapter1.ink` (line 275), `story/chapter6.ink` (line 92), `story/chapter8.ink` (line 445).
- Arthritic hands, only two fingers still do as they are told: `story/bible.md` (line 302), `story/chapter6.ink` (lines 252, 329 and 385).
- Piano turned to face the wall, keyboard drawn in pencil on the kitchen table: `story/bible.md` (lines 304, 306 and 311), `story/chapter6.ink` (lines 144 to 146, 252 and 734 to 739).
- Shares a ground-floor flat with Hedda and never gives way to her: `story/bible.md` (line 302), `story/chapter6.ink` (lines 92 and 216 to 226), `design/chapter6/plan.md` (line 205).
- Mild, dry, patient, exact, listening closely, insists there is no tune, gives the count 125: `story/bible.md` (lines 64 and 79), `story/chapter1.ink` (line 926), `story/chapter6.ink` (lines 144, 303, 308, 361, 367 to 379, 479 and 777), `story/chapter8.ink` (line 495), `design/chapter6/plan.md` (line 205).

**Questions for the developer (existing unmade draft in `design/chapter6/pictures.md`, lines 66 to 72):**

- **Build:** Not in bible or ink. Confirm the existing draft's broad, soft, low build with round shoulders leaning forward slightly from sixty years at a keyboard (`chapter6/pictures.md`, line 70).
- **Skin:** Not in bible or ink. Confirm the existing draft's dark brown skin, smooth over round cheeks, deeply creased at the eyes, with a few small moles under them (`chapter6/pictures.md`, line 70).
- **Hair:** Not in bible or ink. Confirm the existing draft's thick, tightly curled grey-white hair worn short and round (`chapter6/pictures.md`, line 70).
- **Face, eyes and mouth:** Not in bible or ink. Confirm the existing draft's wide face, broad nose, heavy eyelids, dark brown eyes, and full closed mouth with a very small smile (`chapter6/pictures.md`, line 70).
- **Glasses and pencil:** Not in bible or ink. The existing draft gives her big plain glasses pushed up into her hair and a pencil behind her ear (`chapter6/pictures.md`, line 70). Confirm whether you want both, noting that Wen is the character most tied to a pencil in chapters five to eight and Bruno has pencils behind his ears in `chapter4/pictures.md` (line 87).
- **Clothes (repeats Piet's detail):** Not in bible or ink. The existing draft puts her in a thick mustard-yellow cardigan **with one button in the wrong hole** over a faded blue shirt (`chapter6/pictures.md`, line 70). `play/art/portraits/piet.webp` (from `chapter4/pictures.md`, line 36) already shows a brown cardigan with one button in the wrong hole. Should Ruth's mustard-yellow cardigan be buttoned straight (or changed to another plain top) so the two portraits do not repeat the same detail?
- **Make-up and jewellery:** Not in bible or ink; confirm none.

### 3. Emeric Dahl (chapters 7 and 8, 134 lines)

- **File:** `design/portraits/emeric.jpg`, then `play/art/portraits/emeric.webp`, 800 by 800.
- **Size:** Square, 1536 by 1536 pixels or more.
- **Attach:** `ambrose.jpg` and `casimir.jpg` only.
- **Wash colour:** Left open.

**Ready to paste:**

> A character portrait for a hand-drawn story game set in the present day in a rainy port city in northern Europe. Match the attached room pictures: hand-inked outlines, muted colour in light watercolour washes, visible paper grain. Head and shoulders, three-quarter view, the face turned towards the left of the picture. Behind the head, a loose wash of one muted colour that you think suits this person, brushed freely and fading out to plain pale parchment (#ECE2C6) well before the edges, so that the picture has no hard border. No scenery, no frame, no text, no signature. Square. A real, particular face with its age shown honestly: not glamorous, not a cartoon, not a caricature.
>
> Emeric Dahl, 39. At nineteen he was the youngest dancer in a small company, an apprentice, and he was given the part that is mostly holding still. One night he saw something nobody else saw, and he never told anyone because nobody asked. For eleven years he has worked alone at night as keeper of a sea lock at the edge of the city, opening its gates in the few minutes when the water goes neither in nor out. He grew up as the oldest of five brothers, with one of them always asleep on his arm, and he has spoken quietly and held himself very still ever since. He is tall and calm, carrying his body evenly without stiffness, as if he is careful not to wake somebody. His eyes are steady and attentive, looking at one thing at some distance, taking in only what is really there. His mouth is closed and quiet, waiting until he is sure of the answer. He wears a long yellow coat with a small radio clipped to his chest.
>
> The two attached portrait pictures are from the set he must join: use them for the hand only (the line, the wash, the paper, the framing, the size of the head in the square), not for the face.

**Facts and sources:**

- Name and age, Emeric Dahl, 39: `story/bible.md` (line 325), `story/outline-eight.md` (line 500).
- At nineteen, youngest dancer, apprentice, danced the Holding: `story/bible.md` (lines 111 and 327), `story/chapter7.ink` (line 29).
- Saw what happened that night and never told anyone because nobody asked: `story/bible.md` (line 136), `story/chapter7.ink` (lines 284 and 566).
- Keeper of the sea lock on nights, alone, for eleven years, opening the gates at slack water: `story/bible.md` (lines 327 and 331), `story/chapter7.ink` (lines 27, 197, 233 and 326).
- Oldest of five brothers (four small brothers who slept on his arm; speaks in a whisper): `story/chapter7.ink` (lines 169 to 171 and 768).
- Tall: `story/chapter7.ink` (line 27).
- Calm, still, exact, says only what he has seen: `story/chapter7.ink` (lines 107 to 120, 288, 345 and 501 to 548), `design/chapter7/plan.md` (line 217).
- Long yellow coat: `story/chapter7.ink` (lines 27, 219 and 773).
- Small radio on his chest: `story/chapter7.ink` (line 40).

**Questions for the developer (existing unmade draft in `design/chapter7/pictures.md`, lines 31 and 53, and `design/chapter7/plan.md`, line 305):**

- **Build:** The ink states only that he is tall (`chapter7.ink`, line 27), though his four brothers are "enormous men" (`chapter7.ink`, line 768) and his shoe size is forty-three (`outline.md`, line 657). Confirm the existing draft's broad, sloping heavy shoulders and thick strong neck (`chapter7/pictures.md`, line 53).
- **Skin:** Not in bible or ink. Confirm the existing draft's fair skin, roughened and reddened by wind across the nose and cheekbones, paler round the eyes (`chapter7/pictures.md`, line 53).
- **Hair and beard:** His four brothers have beards in the cabin photograph (`chapter7.ink`, line 768), but the bible and ink do not describe Emeric's own hair or beard. Confirm the existing draft's straight dark-blond hair (a little too long, flattened where a hat has been) and short thick dark-blond beard with some red and the first grey at the chin, trimmed unevenly with scissors (`chapter7/pictures.md`, lines 31 and 53).
- **Nose (repeats Casimir's detail):** Not in bible or ink. The existing draft gives him "a wide nose that was once broken" (`chapter7/pictures.md`, line 53). `play/art/portraits/casimir.webp` (from `chapter2/pictures.md`, line 95) already has a nose that was once broken. Should Emeric have a plain wide nose without a break?
- **Eyes and brows:** Not in bible or ink. Confirm the existing draft's pale thick eyebrows and clear light grey-blue eyes with fine lines at the corners from looking at water (`chapter7/pictures.md`, line 53).
- **Clothes, hat and radio:** Confirm the existing draft's old creased yellow oilskin coat open at the collar over a dark blue knitted jumper with a darn at the neck, and bare head (dark wool hat not worn in the portrait, `chapter7/pictures.md`, line 53; worn outside in line 31). Also confirm whether you want the small radio (`chapter7.ink`, line 40; `chapter7/pictures.md`, line 31) clipped to his chest in the portrait, or left out as `chapter7/pictures.md` (line 53) did.
- **Jewellery and glasses:** Not in bible or ink; confirm none (`chapter7/pictures.md`, line 53).

### 4. Mags (chapters 5, 6, 7 and 8, 32 lines; also 6 lines in chapter 2)

- **File:** `design/portraits/mags.jpg`, then `play/art/portraits/mags.webp`, 800 by 800.
- **Size:** Square, 1536 by 1536 pixels or more.
- **Attach:** `ambrose.jpg` and `casimir.jpg` only.
- **Wash colour:** Left open.

**Ready to paste:**

> A character portrait for a hand-drawn story game set in the present day in a rainy port city in northern Europe. Match the attached room pictures: hand-inked outlines, muted colour in light watercolour washes, visible paper grain. Head and shoulders, three-quarter view, the face turned towards the left of the picture. Behind the head, a loose wash of one muted colour that you think suits this person, brushed freely and fading out to plain pale parchment (#ECE2C6) well before the edges, so that the picture has no hard border. No scenery, no frame, no text, no signature. Square. A real, particular face with its age shown honestly: not glamorous, not a cartoon, not a caricature.
>
> Mags, 56. She is on her fourth career: first a bus driver, then a baker, then a wife, and now a hospital porter. She has done hard physical work all her life, and on Friday evenings she goes to a life-drawing class, where she draws what she really sees instead of tidying it up. She has the steady, practical bearing of somebody who keeps track of the time and looks after the people next to her without fuss. Her eyes are observant and warm, looking straight across towards the left as if she is sizing up a job or a person. Her mouth is dryly amused, ready to laugh first and tell you plain truth straight after. She wears a plain hospital porter's work tunic.
>
> The two attached portrait pictures are from the set she must join: use them for the hand only (the line, the wash, the paper, the framing, the size of the head in the square), not for the face.

**Facts and sources:**

- Name and age, Mags, 56: `story/bible.md` (line 401), `design/chapter6/pictures.md` (line 80).
- Fourth career (bus driver, baker, wife, now hospital porter): `story/bible.md` (line 401), `story/chapter2.ink` (lines 378 and 728), `story/chapter6.ink` (line 444).
- Hard physical work all her life, looks at things properly: `design/chapter6/pictures.md` (line 80).
- Attends Friday evening life-drawing class, keeps time, draws Hedda's moving sleeve faithfully: `story/chapter6.ink` (lines 38 to 46 and 65 to 71).
- Warm, practical, observant, blunt, laughs first: `story/chapter2.ink` (lines 380, 395 and 742), `story/chapter5.ink` (lines 419, 423 and 477), `story/chapter6.ink` (lines 38, 46, 508 and 694), `story/chapter8.ink` (lines 1169 and 1306).
- Hospital porter's work tunic: `design/chapter2/plan.md` (line 271).

**Questions for the developer:**

- **Whether needed:** `design/chapter2/pictures.md` (line 104) and `chapter6/pictures.md` (line 102) put the porters under "Not needed", though Mags speaks 32 lines across chapters five to eight (38 with chapter two). Confirm you want `mags.webp`.
- **Build:** Not stated in any source. Sturdy and broad-shouldered from driving buses, baking and lifting patients, or medium build?
- **Skin tone and lines:** Not stated in any source.
- **Hair:** Not stated in any source. Colour, length and style? (Avoid Berit's dark short blunt fringe, Noor's claw grip, Sunniva's pinned blonde-grey plait, and Pell's grey nape knot.)
- **Face, nose, brows and eyes:** Not stated in any source.
- **Clothes:** She wears a hospital tunic in chapters two, five, seven and eight (`design/chapter2/plan.md`, line 271), and is off shift at the evening class in chapter six (`chapter6.ink`, line 38). Confirm whether the portrait should show the hospital tunic (and what colour: the same slate-blue as Berit's in `berit.webp`, or another shade) or plain everyday clothes.
- **Make-up, glasses and jewellery:** Not stated in any source.

### 5. Oskar (chapters 5, 6, 7 and 8, 24 lines; also 8 lines in chapter 2)

- **File:** `design/portraits/oskar.jpg`, then `play/art/portraits/oskar.webp`, 800 by 800.
- **Size:** Square, 1536 by 1536 pixels or more.
- **Attach:** `ambrose.jpg` and `casimir.jpg` only.
- **Wash colour:** Left open.

**Ready to paste:**

> A character portrait for a hand-drawn story game set in the present day in a rainy port city in northern Europe. Match the attached room pictures: hand-inked outlines, muted colour in light watercolour washes, visible paper grain. Head and shoulders, three-quarter view, the face turned towards the left of the picture. Behind the head, a loose wash of one muted colour that you think suits this person, brushed freely and fading out to plain pale parchment (#ECE2C6) well before the edges, so that the picture has no hard border. No scenery, no frame, no text, no signature. Square. A real, particular face with its age shown honestly: not glamorous, not a cartoon, not a caricature.
>
> Oskar, a hospital porter who moves beds and wheelchairs and is very careful with patients. He is enormous, the size of a door, strong enough to pull eleven people over on a rope and gentle enough to help them all up again. He carries his huge shoulders slightly turned in, as if he is always afraid of being in the way or blocking someone's view. His expression is mild, earnest and a little anxious, looking slightly down towards the left, the way he watches his own feet and checks that he has not bumped anything. He wears a plain hospital porter's work tunic.
>
> The two attached portrait pictures are from the set he must join: use them for the hand only (the line, the wash, the paper, the framing, the size of the head in the square), not for the face.

**Facts and sources:**

- Name and job, hospital porter, pushes wheelchairs and handles patients carefully: `story/bible.md` (line 401), `story/chapter2.ink` (line 378), `story/chapter3.ink` (line 78), `story/chapter5.ink` (lines 425, 448, 601 and 622).
- Enormous, the size of a door, much the biggest porter, a head taller than Berit: `story/bible.md` (line 401), `story/chapter2.ink` (lines 408 and 742), `story/chapter3.ink` (lines 75 and 512), `story/chapter6.ink` (line 482), `story/outline.md` (line 156), `design/chapter2/plan.md` (line 271).
- Pulled eleven people over in the tug-of-war and helped them up: `story/chapter4.ink` (line 238).
- Afraid of being in the way and blocking people's view: `story/chapter2.ink` (lines 408, 730 and 744), `story/chapter7.ink` (line 426).
- Gentle, earnest, nervous, looks at his feet: `story/outline.md` (line 156), `story/chapter6.ink` (lines 427 to 431 and 809), `story/chapter8.ink` (lines 448 and 636).
- Hospital porter's work tunic: `design/chapter2/plan.md` (line 271).

**Questions for the developer:**

- **Whether needed:** Confirm you want `oskar.webp` (24 lines across chapters five to eight, 32 with chapter two).
- **Age:** Not stated in any source. Late twenties or early thirties would separate him cleanly from Ambrose (60), Piet (49) and Emeric (39).
- **Skin tone:** Not stated in any source.
- **Hair and facial hair:** Not stated in any source. Hair colour, cut, and clean-shaven or bearded? (Ambrose has white hair and beard, Piet is clean-shaven with rust-brown hair, and Emeric's draft has dark-blond hair and beard; keep Oskar distinct from all three.)
- **Face, eyes and mouth:** Not stated in any source.
- **Clothes:** What colour is the hospital porter's work tunic (same slate-blue as Berit's in `berit.webp`, or another colour, with or without an undershirt showing at the neck)?
- **Glasses or jewellery:** Not stated in any source.

### 6. Wen (chapters 5, 6, 7 and 8, 15 lines; also 5 lines in chapter 2)

- **File:** `design/portraits/wen.jpg`, then `play/art/portraits/wen.webp`, 800 by 800.
- **Size:** Square, 1536 by 1536 pixels or more.
- **Attach:** `ambrose.jpg` and `casimir.jpg` only.
- **Wash colour:** Left open.

**Ready to paste:**

> A character portrait for a hand-drawn story game set in the present day in a rainy port city in northern Europe. Match the attached room pictures: hand-inked outlines, muted colour in light watercolour washes, visible paper grain. Head and shoulders, three-quarter view, the face turned towards the left of the picture. Behind the head, a loose wash of one muted colour that you think suits this person, brushed freely and fading out to plain pale parchment (#ECE2C6) well before the edges, so that the picture has no hard border. No scenery, no frame, no text, no signature. Square. A real, particular face with its age shown honestly: not glamorous, not a cartoon, not a caricature.
>
> Wen, a newly started hospital porter who writes everything down. From the first day of training Wen has kept a pencil to hand, noting every number and place, even working out sums on the back of a hand when nobody else has checked them. Wen holds an upright, quick posture, alert and already there before you expect it. The eyes are steady and literal, counting quietly while looking towards the left. The mouth is closed and matter-of-fact, dry without trying to be funny. Wen wears a plain hospital porter's work tunic with a pocket for a pencil.
>
> The two attached portrait pictures are from the set this person must join: use them for the hand only (the line, the wash, the paper, the framing, the size of the head in the square), not for the face.

**Facts and sources:**

- Name and job, newly started hospital porter (nine days in at chapter two): `story/bible.md` (line 401), `story/chapter2.ink` (line 378), `story/outline.md` (line 309).
- Writes everything down, underlined "table", carries a pencil, writes on the back of a hand: `story/bible.md` (line 401), `story/chapter1.ink` (line 51), `story/chapter2.ink` (lines 386, 390, 399, 454, 457, 726 and 740), `story/chapter6.ink` (line 441), `story/chapter7.ink` (line 831), `story/chapter8.ink` (lines 76 to 77 and 1335).
- Good at sums and counting, works out 125 fives equal 625 aloud: `story/bible.md` (line 437), `story/chapter5.ink` (line 455), `story/chapter6.ink` (lines 462 and 831), `story/chapter8.ink` (lines 68 to 89).
- Upright, quick bearing ("Upright, and there before you thought"): `story/dance-list.md` (line 121).
- Literal, dryly funny manner: `story/chapter5.ink` (line 443), `story/chapter7.ink` (line 444).
- Hospital porter's work tunic with a pocket: `design/chapter2/plan.md` (line 271), `story/chapter6.ink` (line 441).

**Questions for the developer:**

- **Whether needed:** Confirm you want `wen.webp` (15 lines across chapters five to eight, 20 with chapter two).
- **Sex and gender presentation:** Nowhere in `bible.md`, the `.ink` files, or the design notes is Wen given a pronoun (`he` or `she`). `chapter6.ink` (line 441) says "a pocket" and `chapter8.ink` (line 77) says "a hand". Should Wen be drawn as a woman, a man, or androgynous?
- **Age:** Not stated in any source. Early twenties (fitting a brand-new starter) or older?
- **Build:** Only upright and quick is stated (`dance-list.md`, line 121). Slight, narrow, or medium build?
- **Skin tone, hair, face, eyes and mouth:** None stated in any source.
- **Clothes and pencil:** What colour is the hospital tunic? Should the pencil sit in a chest pocket (note `piet.webp` already has a red pencil in his cardigan pocket, so a plain wooden or yellow pencil in a different pocket, or held in a hand with ink notes on the back of the hand, would avoid repeating Piet)?
- **Glasses or jewellery:** Not stated in any source.

### 7. Emil (chapter 8, 8 lines)

- **File:** `design/portraits/emil.jpg`, then `play/art/portraits/emil.webp`, 800 by 800.
- **Size:** Square, 1536 by 1536 pixels or more.
- **Attach:** `berit.jpg` and `ambrose.jpg` (`design/chapter8/pictures.md`, line 74: he is Berit's son and may resemble her).
- **Wash colour:** Left open.

**Ready to paste:**

> A character portrait for a hand-drawn story game set in the present day in a rainy port city in northern Europe. Match the attached room pictures: hand-inked outlines, muted colour in light watercolour washes, visible paper grain. Head and shoulders, three-quarter view, the face turned towards the left of the picture. Behind the head, a loose wash of one muted colour that you think suits this person, brushed freely and fading out to plain pale parchment (#ECE2C6) well before the edges, so that the picture has no hard border. No scenery, no frame, no text, no signature. Square. A real, particular face with its age shown honestly: not glamorous, not a cartoon, not a caricature.
>
> Emil, 15, a schoolboy who wants to go to sea. His mother teaches hospital porters how to lift people. Last week he found an old bag at the back of a cupboard, and only then learned that she was once a dancer. Tonight he is on the door of an old theatre handing out programmes with her name printed in them, and he is prouder than he would ever let anybody see. He is his mother's son, with the same quiet restraint. His eyes are awake and slightly sideways, looking towards the left at somebody he knows very well as if seeing her anew. His mouth is closed, keeping what he thinks to himself and ready to call a kind act nothing.
>
> The two attached portrait pictures are from the set he must join: use both for the hand (the line, the wash, the paper, the framing, the size of the head in the square), and take only a hint of family likeness from Berit, as he is her son.

**Facts and sources:**

- Name and age, Emil, 15, son of Berit Lome, wants to go to sea: `story/bible.md` (line 144), `story/chapter7.ink` (line 249), `story/chapter8.ink` (line 503).
- Found Berit's old bag in the cupboard last week and learned she had been a dancer: `story/bible.md` (line 144), `story/chapter7.ink` (line 249).
- Handing out programmes on the door on opening night, reading one with her name in it: `story/chapter8.ink` (lines 502 to 513).
- Quiet, dry, understated, puts her wooden shoes out on the dry step and calls it "Nothing": `story/chapter8.ink` (lines 529, 1059 to 1063, 1077 and 1235), `design/chapter8/plan.md` (line 203).
- Mother's appearance for family likeness (warm light-brown skin, dark brown hair, dark eyes): `design/portraits/README.md` (line 25) and `play/art/portraits/berit.webp`.

**Questions for the developer (existing unmade draft in `design/chapter8/pictures.md`, lines 72 to 78):**

- **Build:** Not in bible or ink. Confirm the existing draft's thin, fast-grown build: long neck, big ears, wrists out of his sleeves (`chapter8/pictures.md`, line 76).
- **Skin tone:** Neither the bible, the ink, nor `chapter8/pictures.md` (line 76) states Emil's skin tone, and his father Tomas (`bible.md`, line 144) is never described. Should Emil share Berit's warm light-brown skin (`berit.webp`), or be lighter or darker?
- **Hair and face details:** Not in bible or ink. Confirm the existing draft's likeness to Berit in the brow and the set of the mouth, dark hair wetted and combed for the evening (already sticking up at the back), and a few spots on the chin (`chapter8/pictures.md`, line 76). Also confirm eye colour (dark like Berit's, or different?).
- **Clothes:** Not in bible or ink. Confirm the existing draft's white shirt ironed by himself under a dark jumper belonging to somebody bigger, with no glasses and no jewellery (`chapter8/pictures.md`, line 76).

### 8. Ines (chapter 5, 3 lines)

- **File:** `design/portraits/ines.jpg`, then `play/art/portraits/ines.webp`, 800 by 800.
- **Size:** Square, 1536 by 1536 pixels or more.
- **Attach:** `ambrose.jpg` and `casimir.jpg` only.
- **Wash colour:** Left open.

**Ready to paste:**

> A character portrait for a hand-drawn story game set in the present day in a rainy port city in northern Europe. Match the attached room pictures: hand-inked outlines, muted colour in light watercolour washes, visible paper grain. Head and shoulders, three-quarter view, the face turned towards the left of the picture. Behind the head, a loose wash of one muted colour that you think suits this person, brushed freely and fading out to plain pale parchment (#ECE2C6) well before the edges, so that the picture has no hard border. No scenery, no frame, no text, no signature. Square. A real, particular face with its age shown honestly: not glamorous, not a cartoon, not a caricature.
>
> Ines, a woman in labour on a hospital maternity ward at one o'clock on a winter night. Two older women are arguing quietly while wheeling her along the corridor, and she has better manners than either of them. Her face shows real effort and tiredness, yet her eyes are clear, polite and quietly amused, looking across towards the left as if she has noticed somebody holding her breath. Her mouth is closed with a small, dry patience. She wears plain hospital ward clothes.
>
> The two attached portrait pictures are from the set she must join: use them for the hand only (the line, the wash, the paper, the framing, the size of the head in the square), not for the face.

**Facts and sources:**

- Name and situation, woman in labour on the maternity ward at one o'clock on a winter night, wheeled down the corridor on a hospital bed: `story/chapter5.ink` (lines 27, 53 to 82), `design/chapter5/plan.md` (lines 130, 174 and 254).
- Better manners than Berit and Sunniva, polite, dry and observant even in labour: `story/chapter5.ink` (lines 62, 79 and 748), `design/chapter5/plan.md` (line 192).

**Questions for the developer:**

- **Whether needed:** `design/chapter5/pictures.md` (line 95) marks Ines as not needed, and she has only 3 lines in chapter five. Confirm whether you want `ines.webp`.
- **Age:** Not stated beyond being an adult woman having a baby. Late twenties, early thirties, or another age?
- **Build, skin tone, hair, face and eyes:** None stated in any source.
- **Physical state:** Should she look slightly flushed with damp hair at the temples from labour, or calmer and rested between contractions?
- **Clothes, make-up and jewellery:** The sources say only "a head, two hands and a blanket" in bed (`chapter5/plan.md`, line 254). Confirm a plain pale cotton hospital gown (or her own loose shirt), no make-up and no jewellery, keeping no bed or pillow behind her so the parchment wash matches the rest of the set.

### 9. Child (chapter 8, 2 lines; also 3 lines in chapter 1)

- **File:** `design/portraits/child.jpg`, then `play/art/portraits/child.webp`, 800 by 800.
- **Size:** Square, 1536 by 1536 pixels or more.
- **Attach:** `ambrose.jpg` and `casimir.jpg` only.
- **Wash colour:** Left open.

**Ready to paste:**

> A character portrait for a hand-drawn story game set in the present day in a rainy port city in northern Europe. Match the attached room pictures: hand-inked outlines, muted colour in light watercolour washes, visible paper grain. Head and shoulders, three-quarter view, the face turned towards the left of the picture. Behind the head, a loose wash of one muted colour that you think suits this person, brushed freely and fading out to plain pale parchment (#ECE2C6) well before the edges, so that the picture has no hard border. No scenery, no frame, no text, no signature. Square. A real, particular face with its age shown honestly: not glamorous, not a cartoon, not a caricature.
>
> A young girl who rides the city tram in winter and turns up weeks later at an old theatre to see how a dance ended. She watches strangers closely, copies what their hands do without asking, and tells grown-ups what to write down like a very small director. She holds her head upright and steady. Her eyes are steady, watchful and completely unshy, looking straight towards the left as if waiting for a proper answer to a serious question. Her mouth is closed and matter-of-fact, not coy and not posed. She wears plain winter clothes; if one hand shows near her chest, it wears a knitted mitten that has been mended twice.
>
> The two attached portrait pictures are from the set she must join: use them for the hand only (the line, the wash, the paper, the framing, the size of the head in the square), not for the face.

**Facts and sources:**

- Female child ("her own knee", "She has it now", "her own hand"), met on Tram Nine and seen again in the Weighhouse lobby in chapter eight: `story/chapter1.ink` (lines 156, 160, 852 and 854), `story/chapter8.ink` (lines 1038 to 1045), `design/chapter8/plan.md` (line 178).
- Observant, direct, unshy, copies finger-marking immediately, gives directions like a small director, asks seriously whether the last dancer came: `story/chapter1.ink` (lines 156 to 173 and 854), `story/chapter8.ink` (lines 1039 to 1045).
- Mitten mended twice: `story/chapter1.ink` (line 848).

**Questions for the developer:**

- **Whether needed:** `design/chapter8/pictures.md` (line 88) marks the child as not needed (2 lines in chapter eight, 3 in chapter one). Confirm whether you want `child.webp`.
- **Age:** Not stated in any source. About six, seven or eight years old? (Bruno in chapter four is ten, `chapter4/pictures.md`, line 87.)
- **Build, skin tone, hair colour and style, face and eye colour:** None stated in any source.
- **Clothes and mitten:** The twice-mended mitten belongs to the winter tram ride (`chapter1.ink`, line 848); in chapter eight she is indoors in the theatre lobby (`chapter8.ink`, line 1036). Confirm what winter coat, scarf or jumper colour she wears, and whether the mended mitten should show or be omitted.

### 10. Control (chapter 7, 2 lines; radio voice only)

- **Recommendation:** Leave unmade (no `control.webp`), as `design/chapter7/pictures.md` (line 83) advises. Control is only a voice over the small radio on Emeric's chest (`story/chapter7.ink`, lines 40 to 41, 55 to 57 and 365; `design/chapter7/plan.md`, line 227), and `play/src/book.js` (line 6) displays only the speaker's name when no portrait exists.
- **If a portrait is wanted anyway:** `design/portraits/control.jpg`, then `play/art/portraits/control.webp`, 800 by 800. Square, 1536 by 1536 pixels or more. Attach `ambrose.jpg` and `casimir.jpg` only. Wash colour left open.

**Ready to paste (only if you decide Control should have a human face):**

> A character portrait for a hand-drawn story game set in the present day in a rainy port city in northern Europe. Match the attached room pictures: hand-inked outlines, muted colour in light watercolour washes, visible paper grain. Head and shoulders, three-quarter view, the face turned towards the left of the picture. Behind the head, a loose wash of one muted colour that you think suits this person, brushed freely and fading out to plain pale parchment (#ECE2C6) well before the edges, so that the picture has no hard border. No scenery, no frame, no text, no signature. Square. A real, particular face with its age shown honestly: not glamorous, not a cartoon, not a caricature.
>
> A harbour control operator working the night shift at a desk in town, heard only over a radio by the keeper of the sea lock. Routine, brisk and flat, with one word for everything. An ordinary working expression on a quiet night, eyes level towards the left as if watching a screen, mouth closed after saying received. Plain working clothes for a night shift indoors.
>
> The two attached portrait pictures are from the set this person must join: use them for the hand only (the line, the wash, the paper, the framing, the size of the head in the square), not for the face.

**Facts and sources:**

- Voice over Emeric's chest radio, answering for the sea lock on night shift, one word for everything ("Received."): `story/chapter7.ink` (lines 40 to 41, 55 to 57 and 365), `design/chapter7/plan.md` (line 227).
- Harbour lock control sits at a desk in town: `story/chapter7.ink` (line 212).

**Questions for the developer:**

- **Portrait or no portrait:** Should Control stay without a portrait so it remains a disembodied radio voice (`design/chapter7/pictures.md`, line 83)?
- **If yes, human or object:** Should it be a human operator (in which case sex, age, build, skin tone, hair, face, eyes, clothes and whether they wear a headset must all be chosen, since zero physical details exist in the sources), or a small picture of the handheld radio itself?

## What I was not sure of

- **Status of the four existing drafts in `design/`.** Hedda (`chapter6/pictures.md`, line 60), Ruth (`chapter6/pictures.md`, line 70), Emeric (`chapter7/pictures.md`, line 53) and Emil (`chapter8/pictures.md`, line 76) already had unmade portrait paragraphs written in the design folder. I was not sure whether you already consider their invented visual details settled, so I kept only bible and ink facts inside the pasted requests and moved every extra detail from those drafts into the questions beneath each request. That also surfaced two small clashes with the eight settled portraits: Ruth's misbuttoned cardigan repeats `piet.webp` (cardigan button in the wrong hole), and Emeric's once-broken nose repeats `casimir.webp`.
- **Lean requests versus full descriptions in the picture maker.** `design/portraits/README.md` (lines 55 to 65) found that shorter descriptions which left hair, face and clothes open came back softer and less particular than full descriptions. For Mags, Oskar, Wen, Ines, Child and Control (and partly Ruth), the bible and ink state very little about hair, skin or face. Pasting those requests before answering the questions underneath may give softer faces; once you pick the answers, fold those sentences into the middle of each pasted paragraph before generating.
- **Which minor speakers deserve portraits.** Prior design notes mark the porters, Ines, Child and Control as not needed (`chapter2/pictures.md`, line 104; `chapter5/pictures.md`, line 95; `chapter6/pictures.md`, line 102; `chapter7/pictures.md`, line 83; `chapter8/pictures.md`, line 88). Yet Mags (32 lines), Oskar (24 lines) and Wen (15 lines) speak across every chapter from five to eight (and chapter two), so giving those three portraits is much more useful than giving them to Ines (3 lines), Child (2 lines) or Control (2 lines).
- **Control as a portrait.** Control is never seen anywhere in the game and has no physical description at all. I included a bare request in case every speaker is wanted, while recommending no file for `control.webp`.
- **The medical name of Hedda's illness.** `bible.md` (line 302), `chapter6.ink` (line 57) and `chapter6/pictures.md` (line 60) name her illness by its usual medical eponym. Because the job rules forbid naming any real person inside a request, I wrote "a tremor in her hands" in the pasted block instead. If you prefer the clinical name in your own paste, it is on line 57 of `story/chapter6.ink`.
- **The opening phrase of the style paragraph.** `design/portraits/README.md` (line 19) has a long dash in its first sentence (`above` followed by a dash and `essentially`), while line 21 gives the fresh-conversation opening without any dash (`A character portrait for a hand-drawn story game set in the present day in a rainy port city in northern Europe.`). I used line 21 so that every request has no dashes and works in a fresh conversation. Also, keeping the exact second sentence (`Match the attached room pictures: ...`) alongside the closing sentence about the two attached portraits follows the exact prompt that succeeded for `noor.webp` (`design/portraits/candidates/noor/report-gemini.md`, lines 165 to 169).
- **Counting Berit's `# say` choices and Casimir's overheard line.** In `chapter5.ink` to `chapter8.ink`, Berit has 285 lines written with `Berit:` plus 75 choices tagged `# say` that print on the page as her speech (`play/src/book.js`, line 22). `chapter8.ink` (line 1185) also has one narrated line overhearing Casimir on the telephone (`Somebody on the telephone says: Yes, Mama. Row F.`). Both are noted in the table so the counts are clear either way.
