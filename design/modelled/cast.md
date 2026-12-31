# Cast sheet for Marking

This sheet sets out every seen person in the game so a modeller can build each body and outfit without guessing. Recurring people come first: Berit Lome, Pell, Oskar and the six porters, Noor Haddix, and Piet Sorley. Next come Sunniva Krall, Hedda Brill, Ruth Ebeling, Emeric Dahl, and Odile Rask. After them come Ambrose Tull and Casimir Vold (both recur across three chapters) and every other person seen on screen.

All heights beside Berit use her base height in code: `1.68 m` (`scale: 1.0`, `src/figure.js`, line 407; `play/src/world.js`, line 23). Where a source disagrees with another, the rule followed here is: the portrait wins for the face, and the room picture wins for clothes in that room, unless the ink script says otherwise. No room painting in chapters one to five contains any painted people, so live scene clothes come from the ink scripts, the portraits, and the code.

## Berit Lome

### Age, build, and height beside Berit

* Age 44 in the present day (`story/bible.md`, line 7; `story/chapter2.ink`, line 41; `story/chapter8.ink`, line 30). Seen in memory or spoken of at age 24 on opening night (`story/chapter1.ink`, line 188).
* Base reference height: `1.68 m`, `scale: 1.0` (`src/figure.js`, line 407; `play/src/world.js`, line 23).
* Build: narrow head (`SLIM = 0.945` in `play/src/modelled/shape.js`, line 99), long neck, low wide shoulders, strong back from twenty years of lifting work (`design/portraits/README.md`, line 25).

### Hair and face

* From `play/art/portraits/berit.webp` (wins for the face; also matched in `play/art/front/berit.webp` and `design/review/modelled-body/faces-beside-portraits.jpg`): very dark brown hair in a short close crop with a slightly uneven pointed fringe swept from her left to her right above the brows. Her ears show in full and the nape is cut short. No grey hair shows.
* Oval narrow face, warm fair to light brown skin with soft pink on the cheeks, thin softly arched dark brows, steady dark brown eyes, fine lines at the outer eye corners and one line between the brows, straight nose, closed mouth with a faint lift at the left corner. No make up and no jewellery.

### Clothes scene by scene and footwear

Berit has three distinct wardrobes across the game, plus an unresolved performance outfit in chapter eight. Already built as a modelled body in coat and tunic (`play/src/modelled/people.js`, lines 29 and 33; `play/src/modelled/shape.js`, lines 30 and 31; `design/review/modelled-body/coat-live-beside-trial.jpg` and `arms-coat-off-before-after.jpg`).

* **Street and coat look:** muted dusty plum wool coat (`#8a6166`, dark `#523239`, light `#a98188`, `src/figure.js`, line 337; `play/art/portraits/berit.webp`), mid calf length, broad notched lapels, buttonhole on right lapel, buttoned below the V opening, worn over her slate blue cotton V neck hospital work tunic (`#8a949d`, short sleeves ending above the elbow) and cropped mid calf dark slate navy trousers (`#3b4250`, `wear[1]: 0.74` in `src/figure.js`, line 388; `modelled/model.js`, line 58). Dark brown soft ankle boots (`#352c27`, `ankleBoot` in `play/src/modelled/shape.js`, line 179).
* **Hospital work look (coat off):** slate blue short sleeved V neck tunic, cropped dark slate navy trousers, dark brown ankle boots or bare feet as noted below.
* **Rehearsal whites:** washed off white long sleeved top (`#f6f5f1`, `wear[0]: 0.86`) and long off white trousers (`#f3f1eb`, `wear[1]: 0.97`), bare feet (`shoes: 0`). Defined in `src/figure.js`, line 338, and triggered whenever `set.dress` is `'rehearsal'` (`play/src/rooms.js`, line 38; `play/src/world.js`, line 110).

Scene by scene across all eight chapters:

* **Chapter 1, `training-room`:** coat off, shoes on (slate blue tunic, cropped dark trousers, dark boots). Triggered by `this.set.id === 'training-room'` (`play/src/world.js`, line 110).
* **Chapter 1, `tram-nine`, `patten-row`, `tull-shop`:** coat on, shoes on (`play/src/world.js`, line 110; `tull-shop` in `play/src/sets.js`, line 18, has no `indoors` flag, so her plum coat stays on inside Ambrose's shop).
* **Chapter 1, `tide-steps`:** arrives with coat on, shoes on. If Berit did not open the green kneeler in the shop, she lays her plum coat on the stone at `story/chapter1.ink`, line 499 (`# act: coat-down`, handled at `play/src/main.js`, line 69, setting `this.coat.on`, which gives `coat: 0, shoes: 1` in `world.js`, line 110). If she opened the kneeler (`chapter1.ink`, line 497), her coat stays on. Shoes stay on throughout.
* **Chapter 1, `patten-row` (walk home):** coat on, shoes on in code (`world.js`, line 110). In ink (`story/chapter1.ink`, lines 639 to 641), Ambrose gives her size 38 wooden pattens to walk home through the flood; code does not swap her boots for pattens.
* **Chapter 1, `weighhouse-lobby`:** coat on, shoes on (`world.js`, line 110).
* **Chapter 1, `weighhouse-stage`:** rehearsal whites, coat off, bare feet (`rooms.js`, line 38; `world.js`, line 110).
* **Chapter 2, `vold-street`:** coat on, shoes on (`world.js`, line 110).
* **Chapter 2, `vold-studio`:** enters with coat on, shoes on. Coat comes off at `story/chapter2.ink`, line 44 (`# act: coat-off`, handled in `play/src/chapter2.js`, lines 82 and 128, setting `o.coat = 0`), shoes stay on (`o.shoes = 1`). Coat goes back on at `chapter2.ink`, lines 200 to 203 (`# act: out-backwards`, `chapter2.js`, line 83).
* **Chapter 2, `vold-store`:** coat off, shoes on (`chapter2.js`, lines 124 and 128).
* **Chapter 2, `tram-terminus` and `weighhouse-lobby`:** coat on, shoes on (`world.js`, line 110).
* **Chapter 2, `weighhouse-stage`:** rehearsal whites, coat off, bare feet (`rooms.js`, line 38; `world.js`, line 110).
* **Chapter 3, `dock-road` and `long-quay` (going):** coat on, boots on (`play/src/chapter3.js`, line 283).
* **Chapter 3, `crane-quay` (visit 1):** enters with coat on, boots on. At `story/chapter3.ink`, line 108 (`# act: coat-off`, `chapter3.js`, lines 173 and 283; `play/src/chapter3-coat.js`, lines 26 to 48; shown in `design/review/modelled-body/in-the-game/coat-comes-off-in-sight.jpg`), she takes off her plum coat in sight and folds it on the stones behind the belt. Slate blue tunic, cropped trousers, boots stay on (`o.coat = 0, o.shoes = 1`). Coat goes back on before climbing up (`chapter3.js`, line 267).
* **Chapter 3, `crane-cab`:** coat on, boots on (`chapter3.js`, line 267; shown in `design/review/modelled-body/in-the-game/places.jpg`).
* **Chapter 3, `crane-quay` (visit 2):** enters with coat on, boots on. On Noor's line "Boots off, then." (`story/chapter3.ink`, line 292; `chapter3.js`, lines 152 and 282; shown in `design/review/modelled-body/in-the-game/boots-off-in-sight.jpg`), Berit takes off her coat and her boots (`o.coat = 0, o.shoes = 0`), leaving her in slate blue tunic, cropped trousers, and bare feet. On `# act: lights-out` (`chapter3.ink`, line 495; `chapter3.js`, lines 177 to 185), boots and coat go back on (`o.coat = 1, o.shoes = 1`).
* **Chapter 3, `long-quay` (home):** coat on, boots on (`chapter3.js`, line 283; `places.jpg`).
* **Chapter 4, `piet-classroom`:** enters with coat on, boots on. At `story/chapter4.ink`, lines 38 to 40 ("Of course. That's Bruno.", `play/src/chapter4.js`, lines 146 and 266), coat comes off (`X.coatOff = 1`, `o.coat = 0, o.shoes = 1`). Boots stay on in the classroom (`chapter4.js`, line 267; `design/review/modelled-four/chapter-four-whole-modelled.jpg`, panels 01 to 10).
* **Chapter 4, `school-hall`:** enters with coat already off and boots on (`chapter4.js`, lines 239 and 266 to 267). On Bruno's "Shoes off in the hall!" (`story/chapter4.ink`, line 270; `chapter4.js`, line 147), `X.bare = 1` strips her boots off (`o.coat = 0, o.shoes = 0`; `chapter-four-whole-modelled.jpg`, panels 12 to 31). On "Put your coat on." / "Don't look at me." (`chapter4.ink`, lines 491 to 493; `chapter4.js`, line 148), coat and boots go back on (`o.coat = 1, o.shoes = 1`).
* **Chapter 5, `lift-hall` (night), `maternity-corridor` (visit 1), `midwives-room`:** coat off, shoes on (`play/src/chapter5.js`, line 164 sets `o.coat = 0` across all of chapter five; she is on shift at Vessen General).
* **Chapter 5, `maternity-corridor` (visit 2, ten past three):** at `story/chapter5.ink`, line 262 ("Take your shoes off, and go out.", `chapter5.js`, line 68), `X.bare = 1` makes her barefoot (`o.coat = 0, o.shoes = 0`).
* **Chapter 5, `lift-hall` (six in the morning):** `chapter5.js`, line 68, never clears `X.bare`, so coming from the corridor leaves her barefoot (`o.coat = 0, o.shoes = 0`) in the morning hall and out the front door (`chapter5.ink`, line 632). Starting via `?from=six` starts with shoes on because `X.bare` is unset. Coat is off in both cases.
* **Chapter 6, `life-class`, `brill-hall`, `brill-kitchen`:** coat off, shoes on throughout (`play/src/chapter6.js`, line 150 forces `o.coat = 0; o.shoes = 1` in all three rooms, even though she walks in out of a wet Friday evening and hangs coats on pegs at `chapter6.ink`, line 110).
* **Chapter 6, `weighhouse-stage`:** rehearsal whites, coat off, bare feet (`rooms.js`, line 38; `world.js`, line 110, because `mine(this)` in `chapter6.js`, line 150 excludes the stage).
* **Chapter 7, `sea-lock` and `lock-cabin`:** coat on, boots on throughout (`play/src/chapter7.js`, line 153 forces `o.coat = 1; o.shoes = 1` both outdoors on the lock and inside the warm cabin).
* **Chapter 7, `weighhouse-stage`:** rehearsal whites, coat off, bare feet (`rooms.js`, line 38; `world.js`, line 110).
* **Chapter 8 (unbuilt in code, ink only):**
  * `weighhouse-stage` (Sunday 2 p.m.): "in her socks" (`story/chapter8.ink`, line 30). Top and trousers not stated.
  * `back-stairs` (Sunday): has her coat with the letter in its pocket (`chapter8.ink`, lines 229 and 233; `design/chapter8/plan.md`, line 195). Footwear not stated.
  * `weighhouse-stage` (Wednesday night alone) and `weighhouse-stage` (Friday 5 p.m.): clothes and footwear not stated in ink (`rooms.js`, line 38 would give rehearsal whites and bare feet unless changed).
  * `dressing-rooms` (Friday 6:55 p.m.): putting on socks ("Have you seen my other sock?" / "It's in your hand.", `chapter8.ink`, lines 527 to 529). Performance clothes not stated in ink (in `story/chapter6.ink`, lines 188 and 346, her opening night solo costume was a plain grey dress, now duplicated in Hedda's kitchen).
  * `weighhouse-wings` (Friday 7:25 p.m. and performance): socks by continuity from line 529 and line 1052, though opening night was a bare left foot (`chapter8.ink`, line 685).
  * `weighhouse-lobby` (Friday 9:10 p.m.): in socks (`chapter8.ink`, line 1052). Coat not stated.
  * `own-street` (Friday 10 p.m.): arrives in socks (`chapter8.ink`, line 1241: "not in socks, it's freezing"), sits on the dry step and puts on her own size 38 pattens (`chapter8.ink`, lines 1077 to 1082). Coat not stated.

### What she carries, and when

* **Chapter 1:** Pell's index card (`chapter1.ink`, line 139, `# hold: index-card`; `main.js`, line 68); in `tull-shop` she handles the boathook, eighth pair of pattens, wooden last, programme stuffing, and green kneeler (`sets.js`, lines 23 to 28 and 71); on `tide-steps` she carries her folded plum coat if she lays it down (`chapter1.ink`, line 499), and Ambrose gives her size 38 pattens for the walk home (`chapter1.ink`, line 639); on `weighhouse-stage` she holds the eighth pair of pattens until setting it on the cross (`main.js`, lines 68 and 85). A brown leather satchel sits on the seat in `art-sources/generated/full/tram.jpg`.
* **Chapter 2:** carries a bag into Casimir's studio (`chapter2.ink`, line 44: "Give me the coat. And the bag"); looks at Casimir's yellowed envelope on the shelf in `vold-store` (`chapter2.ink`, line 151) and may take it on `tram-terminus` (`chapter2.ink`, lines 322 and 339).
* **Chapter 3:** in `crane-cab` she lifts and looks through Noor's black binoculars on a black strap (`play/src/modelled/things.js`, lines 13 to 25; `design/review/modelled-body/binoculars-before-after.jpg`); on `crane-quay` she carries her folded coat over her forearm when taking it off (`modelled/coat.js`, lines 10 to 14), holds the thick pale mooring rope, and may take Noor's stamped square envelope (`modelled/index.js`, lines 35 to 37; `modelled/things.js`, lines 38 to 40).
* **Chapter 4:** may hand Noor's envelope to Piet (`chapter4.js`, line 156); handles chalk egg cup and exercise books in `piet-classroom`.
* **Chapter 5:** pushes the head end of Ines's hospital bed in `maternity-corridor` (`chapter5.ink`, line 56); picks up the taped peppermint tin in `midwives-room` (`chapter5.ink`, line 189).
* **Chapter 6:** holds a drawing board and pencil in `life-class` (`chapter6.ink`, lines 34 and 44); unrolls white floor tape in `brill-hall` (`chapter6.ink`, line 113); may fold the gas bill into her pocket in `brill-kitchen` (`chapter6.ink`, line 396).
* **Chapter 7:** carries her old faded dark green canvas shoulder bag (containing a rolled grey towel with hairpins, a folded rust red jumper, and an unsealed letter to Odile) across `sea-lock`, into `lock-cabin`, back out onto `sea-lock`, and to `weighhouse-stage` beside Pell's desk (`chapter7.ink`, lines 33 to 34, 150, 158, 375, and 383; `design/chapter7/pictures.md`, line 63; `chapter7.js`, lines 91, 94, 102, 109, and 258 to 260). Puts the letter to Odile in her coat pocket (`chapter7.js`, line 101).
* **Chapter 8:** carries the letter in her coat pocket on `back-stairs` (`chapter8.ink`, lines 229 and 233); holds her second sock in `dressing-rooms` (`chapter8.ink`, lines 527 to 529); picks up the eighth pair of pattens at the end of the Flood (`chapter8.ink`, line 1018, `# act: pair-in-hand`) and carries them through `weighhouse-lobby` to `own-street`, where she leaves them on the dry step and puts on her own size 38 pair (`chapter8.ink`, lines 1077 to 1082).

### How she stands and moves

* The dancer shows only in carriage: long neck, shoulders low and wide, level chin, settled weight, nothing decorative (`design/portraits/README.md`, line 25).
* Practical, dry, observant: looks slightly down as if watching another person's feet (`design/portraits/README.md`, line 25; `chapter5.ink`, line 423).
* In warm up at 44, her left shoulder will not go flat on the floor and her leg is a foot and a half lower than at 24 (`chapter1.ink`, lines 659 to 660). She marks phrases quietly with her fingers on her knee (`chapter1.ink`, line 152) or on the crane cab sill (`chapter3.ink`, lines 255 and 259).
* On opening night at 24, she stood behind the stage right curtain with eyes shut, one hand on the drape edge, marking her solo at half size with wrist tilts and small foot turns (`story/bible.md`, line 110; `chapter8.ink`, lines 39 and 47).

### Where the sources disagree

* **Hair covering ears:** `design/portraits/README.md`, line 25, asks for "a short blunt crop that covers the tops of the ears", whereas `play/art/portraits/berit.webp` and modelled Berit (`play/src/modelled/shape.js`, line 109) leave the whole ear uncovered. **The portrait wins** for the head and hair.
* **Bag colour and material:** `art-sources/generated/full/tram.jpg` shows a brown leather satchel on the seat, whereas `story/chapter7.ink`, line 33, and `design/chapter7/pictures.md`, line 63, describe an old dark green canvas shoulder bag (`chapter7.js`, line 259, draws a dark olive green strap). **The ink wins** for chapter seven's twenty year old dance bag (it came out of her hall cupboard in chapter seven, so the brown leather tram bag can remain her everyday hospital work bag).
* **Coat and shoes in chapters 1, 2, 5, 6, 7, and 8:**
  * In `chapter1.ink`, line 641, she walks home on `patten-row` in size 38 pattens; `world.js`, line 110, keeps her in boots. **The ink wins** for that walk.
  * In `chapter2.ink`, line 44, Casimir takes her coat and bag in `vold-studio` while he dances barefoot; `chapter2.js`, line 128, keeps Berit's shoes on (`o.shoes = 1`).
  * In `chapter5.js`, lines 68 and 164, Berit never puts her shoes back on after `maternity-corridor` visit 2 and has no coat for the 6 a.m. winter exit (`chapter5.ink`, line 632). **Story logic and ink win** on shoes going back on before leaving the hospital, unless the developer wants barefoot morning dancing on lino.
  * In `chapter6.js`, line 150, `o.coat = 0` keeps her coat off even arriving from winter rain (`chapter6.ink`, lines 28, 79, and 92), while `chapter7.js`, line 153, keeps `o.coat = 1` on inside the warm lock cabin (`chapter7.ink`, lines 159 and 288).
  * On `weighhouse-stage`, `rooms.js`, line 38, and `world.js`, line 110, put Berit in rehearsal whites with bare feet, whereas `chapter8.ink`, lines 30, 527 to 529, 1052, and 1241, puts Berit in socks on Sunday, on Friday night, in the lobby, and on her street. **The ink wins** for chapter eight's socks; the developer must decide between rehearsal whites, hospital clothes, or the grey solo dress for Friday night.

### What no source says (ask the developer)

* What Berit wears on stage for Friday night's performance in chapter eight: rehearsal whites (`src/figure.js`, line 338), the grey solo dress mentioned in `chapter6.ink`, line 188, or her hospital tunic and trousers.
* Colour and cut of her socks in chapter eight (and whether bare feet stay for chapters 1, 2, 6, and 7 on `weighhouse-stage`).
* Whether Berit should remove her shoes in Casimir's studio (chapter two), put boots back on before leaving Vessen General (chapter five), wear her plum coat arriving in chapter six, and take it off inside the warm lock cabin (chapter seven).
* Whether her size 38 pattens should be modelled on her feet for the walk home at the end of chapter one and chapter eight.
* Whether 24 year old Berit is ever shown on screen (if so, how her hair, face, and grey solo dress differ from Berit at 44).

## Pell

### Age, build, and height beside Berit

* Age 74 (`story/bible.md`, line 178; `design/portraits/README.md`, line 31; "a woman of seventy or so" in `story/chapter1.ink`, line 29).
* Height beside Berit: `scale: 0.97` (`play/src/company.js`, line 31; `play/src/chapter4-people.js`, line 27), about `1.63 m` (5 cm shorter than Berit).
* Build: small, upright, spare, "built like a bird" (`design/portraits/README.md`, line 31).

### Hair and face

* From `play/art/portraits/pell.webp` (wins for the face): silver grey hair with dark strands underneath, combed neatly straight back from a high brow into a low neat bun at the nape, with a couple of fine loose strands at the temple.
* Narrow bony face, pale lined skin with deep creases across forehead, cheeks, and around the mouth, sharp pale blue grey eyes under straight thin brows, firm closed unsentimental mouth. In the portrait her right hand is raised near her lower lip, lean and veined, with nails bitten short (`bible.md`, line 178; `chapter1.ink`, line 45).

### Clothes scene by scene and footwear

* Portrait (`play/art/portraits/pell.webp`) and brief (`design/portraits/README.md`, line 31): plain black ribbed crew neck jumper under a worn dark charcoal black tailored work jacket with notched lapels and ribbed jumper cuff showing at the wrist, plus a silver mechanical stopwatch hanging on a thin dark braided cord round her neck.
* Code (`play/src/company.js`, line 31; `play/src/chapter4-people.js`, line 27): all black (`cloth: '#3f4347'`, `over: '#393836'` in `company.js`; `tone: '#33363a'`, `under: '#26282b'`, `shoe: '#1f1e1d'` in `chapter4-people.js`).
* **Chapter 1, `training-room` and `weighhouse-stage`:** black work jacket (`coat: 1` in `company.js`, line 31), black trousers, black shoes (`shoes: 1`). Never takes her shoes off.
* **Chapter 2, `weighhouse-stage`:** same black work clothes and black shoes (`company.js`, line 31).
* **Chapter 4, `school-hall`:** black work jacket over black jumper, dark trousers, black shoes (`chapter4-people.js`, line 27). Explicitly stays shod when everyone else goes barefoot on Bruno's line (`chapter4-people.js`, line 89: `P.name !== 'Pell'`; confirmed in `design/review/modelled-four/chapter-four-whole-modelled.jpg`, panels 12 to 31).
* **Chapter 6, `weighhouse-stage` and Chapter 7, `weighhouse-stage`:** same black stage manager clothes and black shoes (`company.js`, line 31).
* **Chapter 8, `weighhouse-stage` (Sunday 2 p.m. and Friday 5 p.m.), `weighhouse-wings` (Friday 7:25 p.m.), `weighhouse-lobby` (Friday 9:10 p.m.):** ink makes no change to her clothes. In `weighhouse-lobby`, the staging comment puts "Pell and six of the seven by the foot of the scale" (`chapter8.ink`, line 1047) and line 1052 says "They all stand there in their socks", which implies Pell too is in socks unless she stays in her black shoes as stage manager.

### What she carries, and when

* **Always (per portrait and chapter four code):** a round silver mechanical stopwatch on a cord round her neck (`play/art/portraits/pell.webp`; `play/src/chapter4-people.js`, line 4).
* **Chapter 1, `training-room`:** holds out the index card of seven names and addresses (`chapter1.ink`, line 123, `# act: card-out`; `main.js`, line 68). On `weighhouse-stage`, brings tea (`chapter1.ink`, line 656).
* **Chapter 4, `school-hall`:** brings her bag (`chapter4.ink`, line 465) and pulls out the twenty year old folded show report (`chapter4.ink`, line 469, `# act: report-out`; `chapter4.js`, line 170).
* **Chapter 7, `weighhouse-stage`:** brings Ambrose's laundry bag with eleven right foot pattens (`chapter7.ink`, line 393) and holds the show report page from her desk (`chapter7.ink`, line 399; `chapter7.js`, line 111).
* **Chapter 8, `weighhouse-wings`:** stands on a small ladder or on tiptoe touching the cue lamp (`chapter8.ink`, lines 674 to 675), then crosses to her prompt desk (`chapter8.ink`, line 707).

### How she stands and moves

* Small, exact, unhurried, upright, takes up little room and misses nothing (`design/portraits/README.md`, line 31).
* In chapter one (`chapter1.ink`, lines 29 to 61), lies flat on the lino as a dead weight waiting to be lifted, then gets up briskly (or rises turning in the hoist).
* Bites the nails of her right hand because the left held the stopwatch (`bible.md`, line 178; `chapter1.ink`, line 45). Sits at the prompt desk on stage or on the hall bench; walks cleanly to her mark and leaves without fuss.

### Where the sources disagree

* **Jacket versus coat:** `play/src/company.js`, line 31, sets `outfit: { coat: 1 }` (long coat), whereas `play/src/chapter4-people.js`, line 27, sets `coat: 0` (jacket length) and `play/art/portraits/pell.webp` shows a tailored black work jacket over a black crew neck jumper. **The portrait wins** for the black work jacket over a black ribbed jumper; whether she wears a heavier black overcoat outdoors is not shown.
* **Stopwatch on her neck versus on Sunniva's wall:** `play/art/portraits/pell.webp`, `design/portraits/README.md`, line 31, and `play/src/chapter4-people.js`, line 4, give Pell a mechanical stopwatch hanging on a cord round her neck. In `story/chapter5.ink`, line 172, and `play/art/chapter5/midwives-room.jpg`, Pell gave Sunniva a good mechanical stopwatch scratched "SIT DOWN SOMETIMES. PELL." that hangs on a hook in the midwives' room (`bible.md`, line 284). Neither contradicts the other if Pell owns a second stopwatch, as `pell.webp` shows one on her chest; **the portrait wins** for Pell wearing a mechanical stopwatch on a cord.
* **Socks in chapter eight lobby:** `chapter8.ink`, lines 1047 and 1052, groups Pell with the people standing in their socks, whereas `chapter4-people.js`, line 89, kept Pell strictly in shoes.

### What no source says (ask the developer)

* Style of Pell's black shoes (flat lace ups, boots, or soft stage shoes) and cut of her black trousers.
* What Pell's bag looks like in chapter four (`chapter4.ink`, line 465).
* Whether Pell wears a black overcoat on arrival in `training-room`, `school-hall`, and `weighhouse-lobby`, or only her black work jacket everywhere.
* Whether Pell takes her shoes off in chapter eight's lobby (`chapter8.ink`, line 1052) or stays in black shoes as stage manager.

## Oskar and the six porters

### Group overview: count, ages, builds, and heights beside Berit

* The porters are Berit's manual handling trainees from Vessen General. Three are named (**Oskar**, **Wen**, **Mags**) and the rest are unnamed (`Porter1` to `Porter5` in `play/src/chapter2-people.js`, lines 39 to 42; reduced to `Porter1` to `Porter3` from chapter five onwards because two found a course with a certificate, `story/chapter5.ink`, line 417; `play/src/chapter5-people.js`, line 21).
* Exact ages are given only for **Mags: 56** (`design/chapter6/pictures.md`, line 80: a woman of fifty six who has done hard work all her life). No source states the ages of Oskar, Wen, or the unnamed porters.
* All porter heights and builds come from `play/src/chapter2-people.js`, lines 15 to 33 and 39 to 40, relative to Berit (`1.68 m`, `scale: 1.0`):
  * **Oskar:** `scale: 1.15` (about `1.93 m`), `bulk: 1.42`, heavy belly (`belly: 0.48`), thick neck (`neck: 1.22`). Described in ink as "the size of a door" (`story/chapter2.ink`, line 408; `story/chapter3.ink`, line 75).
  * **Wen:** `scale: 0.93` (about `1.56 m`), `bulk: 0.92`, slight build (`belly: 0`).
  * **Mags:** `scale: 0.95` (about `1.60 m`), `bulk: 1.22`, sturdy rounded build (`belly: 0.18`).
  * **Porter 1:** `scale: 1.02` (about `1.71 m`), `bulk: 1.0`.
  * **Porter 2:** `scale: 0.98` (about `1.65 m`), `bulk: 1.12`.
  * **Porter 3:** `scale: 1.06` (about `1.78 m`), `bulk: 1.05`.
  * **Porter 4 (chapter two only):** `scale: 0.96` (about `1.61 m`), `bulk: 0.95`.
  * **Porter 5 (chapter two only):** `scale: 1.0` (`1.68 m`), `bulk: 1.2` (`belly: 0.18`).

### Hair and faces

None of the porters has a portrait (`design/chapter2/pictures.md`, line 104; `design/chapter5/pictures.md`, line 95; `design/chapter6/pictures.md`, line 102; `design/chapter7/pictures.md`, line 83). All visual features below come only from `play/src/chapter2-people.js`, lines 22 to 30 and 39 to 40:

* **Oskar:** warm tan skin (`#d09f7e`), short dark brown hair (`#463325`), full beard and moustache (`beard: true`, `tache: 1`), heavy dark brows.
* **Wen:** warm olive tan skin (`#d5ae86`), short near black hair (`#24201f`), clean shaven.
* **Mags:** fair rosy skin (`#deb699`), light warm brown hair (`#ad7d54`) pulled back in a grip (`hair: 'grip'`, `bun: 1`), pale brows.
* **Porter 1:** medium dark brown skin (`#8c5f44`), short near black hair (`#221c1a`).
* **Porter 2:** fair skin (`#e1baa0`), auburn brown hair (`#87482d`) in a grip (`hair: 'grip'`), pale brows.
* **Porter 3:** warm medium brown skin (`#c4936e`), short dark brown hair (`#302521`).
* **Porter 4 (chapter two only):** dark brown skin (`#744e3b`), near black hair (`#1e1918`) in a grip (`hair: 'grip'`).
* **Porter 5 (chapter two only):** fair skin (`#dfbda2`), short grey hair (`#7d776f`), pale brows.

### Clothes scene by scene and footwear

* Base hospital porter uniform in `play/src/chapter2-people.js`, lines 18, 23, 26 to 31, and 35 to 40: short sleeved cotton hospital tunic (`wear[0]: 0.28`), either muted sage green (`#768f88`: Oskar, Mags, Porter 1, Porter 4) or dusty slate blue (`#748799`: Wen, Porter 2, Porter 3, Porter 5), over long dark slate grey trousers (`#38424b`, `wear[1]: 0.98`), no coat (`coat: 0`).
* **Chapter 2, `weighhouse-stage`:** all eight porters wear their hospital tunics, dark trousers, and **grey socks** (`chapter2.ink`, line 378: "in their socks"; `chapter2-people.js`, lines 18, 35, and 39 to 40: `sock: 1`, tones `#97948e` to `#afa99d`), having left their hospital clogs in the lobby (`chapter2.ink`, line 366).
* **Chapter 5, `lift-hall` (six in the morning):** the six remaining porters (`Wen`, `Mags`, `Oskar`, `Porter1` to `Porter3`) are on hospital shift pushing Odile's wheelchair (`chapter5.ink`, lines 417 to 425). Code (`play/src/chapter5-people.js`, line 25) reuses `PEOPLE2[n]` unchanged, so they wear the same hospital tunics, dark trousers, and **socks** even on the hospital floor.
* **Chapter 6, `life-class` (Mags only):** Mags sits at an easel on her Friday evening off (`chapter6.ink`, lines 38 to 42). Code (`play/src/chapter6-people.js`, line 27) reuses `PEOPLE2.Mags` unchanged, so Mags still appears in her sage green hospital tunic and socks at an evening art class!
* **Chapter 6, `weighhouse-stage` (Sunday):** all six porters in hospital tunics, dark trousers, and **socks** (`chapter6.ink`, line 419: "on the stage in their socks").
* **Chapter 7, `weighhouse-stage` (Sunday):** all six porters in hospital tunics, dark trousers, and **socks** (`play/src/chapter7-people.js`, line 16, reusing `PEOPLE2[n]`).
* **Chapter 8, `weighhouse-stage` (Sunday 2 p.m. and Friday 5 p.m.), `dressing-rooms`, `weighhouse-wings`, `weighhouse-lobby`:** Oskar, Wen, and Mags attend Sunday (`chapter8.ink`, line 29); all six porters attend Friday rehearsal and dance in the performance (`chapter8.ink`, lines 445 and 1024). Ink specifies socks for the company and lobby (`chapter8.ink`, line 1052), and does not specify whether the porters change out of hospital tunics for Friday night.

### What they carry, and when

* **Wen:** carries a pencil and writes counts down (`chapter2.ink`, line 386; `chapter6.ink`, line 441: "puts the pencil away" in a pocket; `chapter8.ink`, lines 76 to 77: sits on steps with pencil doing sums on the back of a hand). In `chapter7.js`, line 115, holds a paper teacup (`cup7`) when returning from tea.
* **Mags:** holds a drawing board, charcoal or soft pencil, and her finished drawing of Hedda in chapter six (`chapter6.ink`, line 69; `chapter6.js`, line 212, `sheet6`, which she gives Hedda on Sunday); holds a teacup in chapter seven (`chapter7.js`, line 115).
* **Oskar:** pushes Odile's wheelchair and sets its brake in chapter five (`chapter5.ink`, lines 425 and 448; `chapter5.js`, lines 98 and 236); holds a teacup in chapter seven (`chapter7.js`, line 115); holds Hedda's lipstick in chapter eight while applying it for her (`chapter8.ink`, line 636).
* **All six porters:** carry paper teacups back onto stage in chapter seven (`chapter7.js`, line 115, `# act: places-holding`).

### How they stand and move

* Ordinary working bodies trained in lifting patients: grounded, attentive, practical, slightly late and smaller than Berit when following her lead in Herring, Ebb, Reeds, and the Holding (`chapter2.ink`, line 417; `chapter6.ink`, line 451).
* **Oskar:** careful with his huge size, "afraid of being in the way" (`chapter2.ink`, line 408), gentle enough to push Odile's chair slowly and apply Hedda's lipstick while holding his breath (`chapter8.ink`, line 636).
* **Wen:** observant, methodical, counts and checks sums (`chapter2.ink`, line 386; `chapter8.ink`, lines 76 to 79).
* **Mags:** practical, warm, blunt, former bus driver on her fourth career (`bible.md`, line 401; `chapter6.ink`, line 444).

### Where the sources disagree

* **Eight porters versus six:** `story/bible.md`, line 401, `story/chapter2.ink`, lines 367, 378, and 706, and `play/src/chapter2-people.js`, line 42, have **eight** porters (`Wen`, `Mags`, `Oskar`, `Porter1` to `Porter5`). Chapters five to eight (`chapter5.ink`, line 417; `chapter6.ink`, line 406; `chapter7.ink`, line 294; `chapter8.ink`, line 445; `chapter5-people.js`, line 21) have **six**, explaining that two left for a course with a certificate. The story explains the drop, so six is canon from chapter five on, while chapter two has eight.
* **Socks on hospital shift and at evening art class:** `play/src/chapter5-people.js`, line 25, and `play/src/chapter6-people.js`, line 27, reuse `PEOPLE2[n]` unchanged, leaving all six porters in socks on the hospital floor in chapter five and leaving Mags in her hospital tunic and socks at Friday evening life class in chapter six. **Ink and story logic win**: on hospital duty in chapter five they should wear hospital clogs (as noted in `chapter2.ink`, line 366), and Mags at Friday art class should wear outdoor evening clothes and shoes.
* **Oskar's height versus Piet's:** `play/src/chapter2-people.js`, line 39, puts Oskar at `scale: 1.15` (`1.93 m`), taller than Piet's `scale: 1.143` (`1.92 m`, `chapter4-people.js`, line 24), even though `design/chapter4/pictures.md`, lines 36 and 38, calls Piet "the biggest man in any room" and "the tallest of all". Because Oskar is "the size of a door" (`chapter2.ink`, line 408), the developer must settle whether Oskar is wider only or also taller than Piet.

### What no source says (ask the developer)

* Ages, gender details, and faces for Oskar, Wen, and Porters 1 to 5 (only Mags has a stated age of 56; none has a portrait brief).
* What Mags wears to Friday evening life class in chapter six (street clothes and shoes rather than hospital tunic and socks).
* What colour and style of hospital clogs the porters wear on shift in chapter five (and leave in the lobby in chapter two).
* Whether the six porters perform on Friday night in chapter eight in hospital tunics or plain rehearsal clothes, and whether Oskar is meant to be shorter than Piet's `1.92 m`.

## Noor Haddix

### Age, build, and height beside Berit

* Age 48 in the present day (`story/bible.md`, line 233; `design/chapter3/pictures.md`, line 38; `play/src/chapter3-people.js`, line 1); age 28 on opening night (`bible.md`, line 235).
* Height beside Berit: `scale: 0.94` (`play/src/company.js`, line 39; `play/src/chapter3-people.js`, lines 45 to 46; `play/src/chapter4-people.js`, line 26; `play/src/modelled/people.js`, line 34), about `1.58 m` (10 cm shorter than Berit).
* Build: small, square, strong, short neck, wide level shoulders, strong forearms (`design/chapter3/pictures.md`, line 38; `modelled/shape.js`, line 32, `WEAR.jacket` wider than Berit's coat and tunic).

### Hair and face

* From `play/art/portraits/noor.webp` (wins for the face; also in `play/art/front/noor.webp` and modelled in `design/review/modelled-body/faces-beside-portraits.jpg`): thick wiry very dark brown to nearly black hair with clear silver grey streaks at the brow and temples, pulled back off the face into a large dark grey plastic claw grip at the back of the head, with loose curling strands at the temples and nape.
* Broad face with strong cheekbones, sun weathered warm medium brown skin, horizontal forehead lines, thick dark nearly straight brows with a **clear diagonal pale scar cutting across her left eyebrow**, steady dark brown eyes with heavy lids and crow's feet, full straight nose, wide firmly shut level mouth, strong jaw. No make up and no jewellery.

### Clothes scene by scene and footwear

Already built as a modelled body (`play/src/modelled/people.js`, lines 30 and 34; `play/src/modelled/model.js`, lines 68 to 74; shown in `design/review/modelled-body/in-the-game/hat.jpg` and `places.jpg`).

* **Work outfit:** faded rusty terracotta orange heavy work jacket (`#c95d32`, dark `#8a3318`, light `#ec9460` in `modelled/people.js`, line 30; `noor.webp`), worn open, hip length (`HEM = 0.950`), collared with buttoned cuffs and two buttoned chest flap pockets (no reflective strips). Underneath: worn dark charcoal grey knitted crew neck jumper (`#65574a` in `modelled/people.js`, line 30; snags and small holes at the ribbed neckline in `noor.webp`). Long dark slate blue denim or work trousers (`#3b4450`, `wear[1]: 0.96`). Heavy dark brown lace up work boots with thick soles and toe caps (`#33271d`, `bootShape` in `modelled/shape.js`, line 184). White ribbed safety hard hat (`hatShape` in `modelled/shape.js`, line 158) with peak and inner strap harness.
* **Chapter 1 (remembered at 28 on `weighhouse-stage`):** dusty rose top (`#cf918c`) and plum trousers (`#7f4d58`), bare feet, hair in a grip (`play/src/company.js`, line 46).
* **Chapter 3, `crane-quay` (visit 1):** orange jacket, dark jumper, dark trousers, heavy boots, white hard hat on. Takes hard hat off at `story/chapter3.ink`, line 84 (`# act: helmet-off`, `play/src/chapter3-hat.js`, lines 19 to 26 and 41 to 45; `modelled/hat.js`, lines 14 to 28) and puts it on the crate or bollard; puts hat back on at `# act: ship-horn` (`chapter3.ink`, line 130; `chapter3.js`, line 174). Boots stay on throughout visit 1.
* **Chapter 3, `crane-cab`:** orange jacket, dark jumper, dark trousers, heavy boots, white hard hat **on** (`chapter3.js`, line 267; `places.jpg`, middle row).
* **Chapter 3, `crane-quay` (visit 2):** enters in orange jacket, dark jumper, dark trousers, heavy boots, white hard hat on. At `chapter3.ink`, line 290 (`# act: palms`), ink says she takes her gloves off to look at her hands. On "Boots off, then." (`chapter3.ink`, line 292; `chapter3.js`, line 152; `modelled/index.js`, line 47), her boots come off (`X.bare = 1`, bare feet). At `chapter3.ink`, line 308 (`# act: helmet-off`), her hard hat comes off and sits on the bollard or crate. At `# act: lights-out` (`chapter3.ink`, line 495; `chapter3.js`, lines 177 to 185), boots and hard hat go back on.
* **Chapter 4, `school-hall`:** arrives straight from the wet tug of war wearing her orange open work jacket, dark jumper, and dark trousers, **without her hard hat** (`chapter4-people.js`, line 4; `modelled/four.js`, line 26, `helmetOff: 1`). Footwear disagrees between engines: in `chapter4-people.js`, line 89, she keeps her boots on until Bruno's "Shoes off in the hall!" (`chapter4.ink`, line 270; `chapter4.js`, line 147), whereas in `modelled/four.js`, line 26, she is **barefoot from the start** of `school-hall` (`chapter-four-whole-modelled.jpg`, panel 12).
* **Chapter 8 (unbuilt in code, ink only):** `weighhouse-stage` (Sunday 2 p.m. and Friday 5 p.m.), `dressing-rooms` (shared with Piet), `weighhouse-wings`, `weighhouse-lobby` (Friday 9:10 p.m.). Ink does not state her clothes; in the lobby she stands in socks (`chapter8.ink`, line 1052).

### What she carries, and when

* **Chapter 3:** carries her white hard hat in her right hand while moving it to and from the crate or bollard (`chapter3-hat.js`, lines 19 to 26 and 41 to 45; `modelled/hat.js`, line 14); handles the thick mooring rope on `crane-quay`; holds her stamped square envelope in her left hand to offer Berit (`modelled/index.js`, line 46; `modelled/things.js`, line 38).
* **Chapter 4:** if Berit left the envelope in chapter three, Noor carries a folded sheet of paper with her drawing of two people and a wrist across the hall to Piet (`chapter4.ink`, line 254, `# act: note-over`; `chapter4.js`, line 159). Handles the rope in `mooring-noor-remade` or combined remake.
* **Chapter 8:** shares a kettle and two china egg cups with Piet in their dressing room (`chapter8.ink`, line 596); uses a rope tied to the radiator if her half was remade (`chapter8.ink`, line 603).

### How she stands and moves

* Grounded, square, unhurried: "stands as if the ground might move and it wouldn't bother her" (`design/chapter3/pictures.md`, line 38).
* Practical, direct, dry humour; sits leaning to one side in her crane seat (`bible.md`, line 242; `chapter3.ink`, line 685).
* In Mooring, dances weighted counterbalance: reaches, kicks, turns, springs, leans out off a wrist grip until caught, spins down onto rubber belt or boards, rises by one knee, and stamps firmly to mark the fours (`chapter3.ink`, lines 93, 295, and 311; `chapter4.ink`, line 284).

### Where the sources disagree

* **Work gloves (shoulder versus hands versus missing):** `play/art/portraits/noor.webp` and `design/chapter3/pictures.md`, line 38, show thick tan leather gloves tucked under a shoulder strap on her left shoulder. `story/chapter3.ink`, line 290 ("She takes her gloves off, and has a look at her hands."), implies she wears gloves on her hands before that line. Modelled Noor (`play/src/modelled/model.js`, lines 68 to 74; `design/review/modelled-body/in-the-game/hat.jpg` and `places.jpg`) has **no gloves anywhere** (bare hands and bare shoulder). **The portrait wins** for gloves tucked under the left shoulder strap, and **the ink wins** if she pulls them off her hands at line 290 (or the line is mended to match bare hands).
* **High visibility strips:** `story/outline.md`, line 85, lists high visibility workwear (`hi-vis`) under Noor's chapter surfaces, while `play/art/portraits/noor.webp`, `design/chapter3/pictures.md`, line 38, `design/chapter3/plan.md`, line 270, `story/outline-eight.md`, line 235, and modelled Noor (`modelled/ink.js`, lines 88 to 92) show a plain faded rusty orange canvas work jacket with pockets and buttons and **no reflective strips**. **The portrait and modelled figure win.**
* **Shoes on entry to `school-hall` in chapter four:** `play/src/chapter4-people.js`, line 89, keeps Noor shod until Bruno shouts "Shoes off in the hall!" (`chapter4.ink`, line 270), whereas `play/src/modelled/four.js`, line 26, sets modelled Noor barefoot from her very first frame in `school-hall`. **The ink wins**: she came in from the wet yard after a tug of war, so her boots should stay on until Bruno's line.

### What no source says (ask the developer)

* Whether Noor should have the leather gloves added to her modelled shoulder strap (and on her hands before `chapter3.ink`, line 290), or whether line 290 will be edited instead.
* What Noor wears at the Weighhouse in chapter eight (her dock work clothes, rehearsal clothes, or something else, and socks versus bare feet on Friday night).
* Whether her jumper's small neck holes from `noor.webp` should stay when seen close up on stage.

## Piet Sorley

### Age, build, and height beside Berit

* Age 49 in the present day (`story/bible.md`, line 254; `design/chapter4/pictures.md`, line 36; `play/src/chapter4-people.js`, line 2); age 29 on opening night (`bible.md`, line 256).
* Height beside Berit: `1.92 m`, `scale: 1.143` (`1.92 / 1.68` in `play/src/modelled/people.js`, line 35, and `play/src/modelled/four.js`, line 7; `play/src/chapter4-people.js`, lines 2 and 24; `design/chapter4/pictures.md`, line 22). Visibly about a full head taller than Berit (`design/review/modelled-four/chapter-four-whole-modelled.jpg`, panel 02).
* Build: tall, lean yet broad shouldered (`BROAD = 20 mm` wider each shoulder in `modelled/four.js`, line 9; `bulk: 1.24` in `chapter4-people.js`, line 24), long heavy arms, big hands, long straight neck (`design/chapter4/pictures.md`, line 36).

### Hair and face

* From `play/art/portraits/piet.webp` (wins for the face; also in `play/art/front/piet.webp` and modelled in `design/review/modelled-four/piet-head-beside-portrait.jpg`): thick warm mid brown to rust brown hair combed roughly across to his right with stray tufts sticking up at the crown, strongly greying at the temples and short sideburns in front of large ears.
* Long narrow face (`NARROW = 0.935` in `play/src/modelled/piet.js`, line 8), fair reddish skin with freckles on a high wrinkled forehead, thick ragged pale brown brows raised in the middle, wide open round grey blue eyes with bags under them, large long nose with a slight bend, clean shaven with a small missed patch of pale stubble on his lower left jaw, mouth slightly parted showing a hint of upper teeth. No beard and no glasses.

### Clothes scene by scene and footwear

Already built as a modelled body (`play/src/modelled/piet.js`, `play/src/modelled/piet-ink.js`, `play/src/modelled/people.js`, lines 31 and 35; `play/src/modelled/four.js`; shown in `design/review/modelled-four/piet-whole.jpg` and `chapter-four-whole-modelled.jpg`).

* **Teaching and hall outfit:** warm fawn brown knitted V neck wool cardigan (`#8d7259`, dark `#46362a`, light `#c4a988` in `modelled/people.js`, line 31) with ribbed placket and plaited dark brown leather buttons **done up one buttonhole wrong** (left front hangs slightly lower, extra button at top right, empty hole on left, `piet-ink.js`, lines 13 and 20 to 22; `piet.webp`), a white smear of chalk dust on the left upper sleeve (`piet-ink.js`, line 25), and a sharpened red pencil in his left chest pocket (`piet-ink.js`, lines 23 to 24). Underneath: cream off white collared shirt with a thin pale brown check (`#d8cfb6`, `piet-ink.js`, line 7), top button undone, collar points laid over the cardigan (`piet.js`, lines 51 to 58). Long dark brown corduroy trousers (`#4a4038`, `piet-ink.js`, line 61). Dark brown leather shoes (`#5a3422`, `shoeShape` in `modelled/shape.js`, line 173) when shod, or bare feet.
* **Chapter 1 (remembered at 29 on `weighhouse-stage`):** lilac grey top (`#b19cb0`) and dark purple grey trousers (`#61506b`), bare feet, **bearded** (`play/src/company.js`, line 46).
* **Chapter 4, `piet-classroom`:** cardigan, checked shirt, dark corduroy trousers. Footwear disagrees across sources: modelled Piet (`modelled/four.js`, line 25; `chapter-four-whole-modelled.jpg`, panels 01 to 10) is **barefoot from the first frame**; non modelled code (`chapter4-people.js`, line 89) keeps him **in shoes** all through the classroom; `design/chapter4/pictures.md`, line 38, says "barefoot from the first round on".
* **Chapter 4, `school-hall`:** same cardigan, checked shirt, dark corduroys. Modelled Piet (`modelled/four.js`, line 25; `chapter-four-whole-modelled.jpg`, panel 12) is **barefoot from entry**; non modelled code (`chapter4-people.js`, line 89) keeps him shod until Bruno calls "Shoes off in the hall!" (`chapter4.ink`, line 270; `chapter4.js`, line 147).
* **For whoever models Piet (from which line he is barefoot):** he is shod in `piet-classroom` and on entry to `school-hall`, and barefoot from Bruno's line "Shoes off in the hall!" (`story/chapter4.ink`, line 270) onward.
* **For whoever models Piet (which variable says so):** `w.shown.pietBare` (`0` before that line, `1` from it onward in `play/src/chapter4.js`, kept in saved games, and read in `play/src/chapter4-people.js`, line 89).
* **Chapter 8 (unbuilt in code, ink only):** `weighhouse-stage` (Sunday 2 p.m. and Friday 5 p.m.), `dressing-rooms` (shared with Noor), `weighhouse-wings`, performance (on stage or sitting in row D eating sandwiches if his half was left empty, `chapter8.ink`, lines 609, 819, and 974), `weighhouse-lobby` (Friday 9:10 p.m., in socks, `chapter8.ink`, line 1052). Clothes for Sunday and Friday night are not stated in ink.

### What he carries, and when

* **Always (per portrait and modelled body):** sharpened red pencil tucked in the left chest pocket of his cardigan (`piet.webp`; `piet-ink.js`, line 24).
* **Chapter 4, `piet-classroom`:** receives Noor's envelope from Berit if she took it (`chapter4.js`, line 156, `letter4`).
* **Chapter 4, `school-hall`:** holds Noor's marked letter (`chapter4.ink`, line 247; `chapter4.js`, line 158) or receives Noor's drawing note (`chapter4.ink`, line 254; `chapter4.js`, line 159). Holds the far end of the rope in `mooring-piet-remade`.
* **Chapter 8:** shares kettle and two egg cups with Noor in their dressing room (`chapter8.ink`, line 596); if `mooring_piet == "restore"`, he says he has written on his hand not to say sorry (`chapter8.ink`, line 607); if `mooring_piet == "leave"`, carries sandwiches to row D (`chapter8.ink`, lines 609 and 974); if `mooring_piet == "remake"`, uses a measured rope (`chapter8.ink`, line 611).

### How he stands and moves

* Holds his broad shoulders slightly forward as if apologising for taking up room; never quite still, head sits lightly on a long straight neck (`design/chapter4/pictures.md`, lines 36 and 38).
* In chapter four, his eyes track a second late until he learns to land on time (`chapter4.js`, line 304); mouths counts 1 to 16 silently (`chapter4.ink`, line 436).
* In Mooring, sits folded with arms round his head, rises, runs, leaps high with both arms thrown up (`piet-whole.jpg`), lands softly on one leg, then returns to catch Noor's wrist (`chapter3.ink`, line 97; `chapter4.ink`, lines 278 and 301).
* In chapter eight (`chapter8.ink`, line 56), laughs so hard he sits straight down on the stage floor.

### Where the sources disagree

* **Beard at 29 versus no beard at 49:** `play/art/portraits/piet.webp` and `design/chapter4/pictures.md`, lines 36 and 38, explicitly say "No beard" (clean shaven with one missed spot of stubble). Remembered Piet at 29 in `play/src/company.js`, line 46, has `beard: true` and `scale: 1.1` (instead of `1.143`). **The portrait wins** for Piet's clean shaven face and `scale: 1.143`, unless young Piet had a beard at 29 that he later shaved off.
* **Shoes versus bare feet in chapter four:** `play/src/modelled/four.js`, line 25, sets Piet barefoot from the start of both `piet-classroom` and `school-hall`. `play/src/chapter4-people.js`, line 89, tests `w.shown?.pietBare`, which `chapter4.js` never sets, keeping him shod until Bruno's line in `school-hall`. Meanwhile `design/chapter4/pictures.md`, line 38, says "barefoot from the first round on". **The modelled body and plan win for bare feet during all dancing**, while the developer should confirm whether Piet starts `piet-classroom` and `school-hall` in brown leather shoes (`shoeShape` already exists in `modelled/model.js`, line 74) and slips them off before round one and on Bruno's line.
* **Tallest in the cast versus Oskar:** `design/chapter4/pictures.md`, lines 36 and 38, and `play/src/chapter4-people.js`, line 2, call Piet "the biggest man in any room" and "the tallest of all" at `1.92 m` (`scale: 1.143`), yet Oskar is coded at `scale: 1.15` (`1.93 m`) in `play/src/chapter2-people.js`, line 39.
* **Outdoor coat:** Piet walks out to the wet tug of war in the yard and leaves through the hall door in winter, yet no source gives him an outdoor coat.

### What no source says (ask the developer)

* Whether Piet starts `piet-classroom` and `school-hall` wearing his brown shoes (already modelled as `shoeShape`) or barefoot from frame one.
* Whether Piet has an outdoor coat when arriving at the Weighhouse in chapter eight or going out from school.
* What Piet wears on Friday night in chapter eight (cardigan and corduroys, rehearsal clothes, or socks on stage; and whether his cardigan stays misbuttoned).

## Sunniva Krall

### Age, build, and height beside Berit

* Age **51** in `story/bible.md`, line 275, and `design/chapter5/pictures.md`, line 60 (age 31 on opening night, `bible.md`, line 277). Age **55** in `play/src/chapter5-people.js`, line 2 (disagreement noted below).
* Height beside Berit: `scale: 0.93` (`play/src/chapter5-people.js`, line 23; about `1.56 m`, 12 cm shorter than Berit, "the shortest of the seven" in `design/chapter5/pictures.md`, line 62). In chapter one memories (`play/src/company.js`, line 38) she was `scale: 0.96`.
* Build: short, round, solid, deep chest, soft chin, strong forearms (`design/chapter5/pictures.md`, line 60; `girth: [1.34, 1.3]`, `belly: 0.55` in `chapter5-people.js`, line 13). Her right shoulder sits a little lower and closer than her left from old injury (`design/chapter5/pictures.md`, line 60).

### Hair and face

* From `play/art/portraits/sunniva.webp` (wins for the face): pale ash blonde and grey hair, parted softly near the middle, combed back loosely with short stray wisps at the temples and neck, gathered into a thick woven plait coiled and pinned up at the back of the head.
* Round soft face with a soft double chin, very fair skin rosy over the cheeks, light tired shadows beneath calm grey green eyes, thin pale brows, small slightly turned up nose, small soft closed mouth. No make up, no earrings, no rings.

### Clothes scene by scene and footwear

* **Hospital midwife uniform (`play/art/portraits/sunniva.webp`, `design/chapter5/pictures.md`, line 60, and `play/src/chapter5-people.js`, lines 14 to 15 and 39):** loose sage green short sleeved V neck hospital tunic (`#5b8473` in code) worn over a plain cream off white round neck undershirt showing at the V (in portrait), left breast pocket holding a clipped blue ballpoint pen and a round silver fob watch pinned upside down above the pocket on a short silver chain and bar (`sunniva.webp`; `chapter5-people.js`, line 39). Matching sage green uniform trousers (`#4f7568`, full length `wear[1]: 0.98`). Pale cream white hospital clogs (`#e6e0cf`, `chapter5-people.js`, lines 2 and 14).
* **Chapter 1 (remembered at 31 on `weighhouse-stage`):** pale sage top (`#9db394`), darker green grey trousers (`#5f7a6a`), bare feet, **red brown hair** (`#ad6442`) in a grip (`play/src/company.js`, line 45).
* **Chapter 5, `lift-hall` (night, 12:50 a.m.), `maternity-corridor` (visit 1, 1 a.m.), `midwives-room`:** green midwife tunic over cream undershirt, fob watch and blue pen, green trousers, **white clogs on** (`chapter5-people.js`, line 15, `shoes: 1`).
* **Chapter 5, `maternity-corridor` (visit 2, ten past three):** same uniform, **barefoot** (`SunnivaBare`, `shoes: 0`, triggered when `X.bare = 1` at `play/src/chapter5.js`, lines 68 and 257; `design/chapter5/pictures.md`, line 62).
* **Chapter 5, `lift-hall` (six in the morning, off shift):** comes down in the lift in her green midwife uniform carrying her warm brown wool coat (`#7b6a4e`, `chapter5.js`, line 279) over her left arm (`chapter5.js`, lines 122 to 123 and 214) because her worn right shoulder "won't go into a coat" (`chapter5.ink`, line 513). In code (`chapter5.js`, lines 68 and 257), because `X.bare` is never reset after the corridor, she stays **barefoot** in the morning hall and at the hospital front door (`chapter5.ink`, line 630).
* **Chapter 8 (unbuilt in code, ink only):** `weighhouse-stage` (Sunday 2 p.m. and Friday 5 p.m.), `dressing-rooms`, `weighhouse-wings`, `weighhouse-lobby` (Friday 9:10 p.m., in socks, `chapter8.ink`, line 1052). On Friday night, if `ebb == "restore"`, her right shoulder is strapped (`chapter8.ink`, line 621: "I've strapped the shoulder."). Her Sunday and Friday clothes (out of uniform, now retired) are not stated in ink.

### What she carries, and when

* **Always on shift:** silver fob watch pinned upside down and blue ballpoint pen in her left chest pocket (`sunniva.webp`).
* **Chapter 5, `lift-hall` (night):** a steaming paper cup of tea in each hand (`chapter5.ink`, line 27; `chapter5.js`, lines 175, 213, and 278, `cups5`).
* **Chapter 5, `maternity-corridor` (visit 1):** pulls the foot end of Ines's hospital bed backwards (`chapter5.ink`, line 54; `chapter5.js`, line 134).
* **Chapter 5, `maternity-corridor` (visit 2):** takes the round pale green peppermint tin taped "NO" out of her uniform pocket and tears the tape open (`chapter5.ink`, line 339; `chapter5.js`, lines 108, 211, and 280, `tin5` and `tin5-open`).
* **Chapter 5, `lift-hall` (6 a.m.):** carries her brown outdoor coat draped over her left arm (`chapter5.js`, lines 122, 214, and 279, `coat5`), putting it down if dancing.
* **Chapter 8, `dressing-rooms`:** if `ebb == "remake"`, holds a hot cup in both hands for an hour to warm them (`chapter8.ink`, line 629).

### How she stands and moves

* Solid, unhurried, attentive: takes up the room she needs, eyes find you before her head finishes turning (`design/chapter5/pictures.md`, line 60).
* Sits sideways in the midwives' armchair with both legs draped over one arm (`chapter5.ink`, lines 92 to 93; `bible.md`, line 285).
* Right arm will only lift as high as her ear (`chapter5.ink`, line 285; `chapter5.js`, line 209); presses her palm flat on the wall (`chapter5.js`, line 210); rests both hands calmly on Berit's back and knee while examining her (`chapter5.ink`, lines 206 to 230).
* In Ebb, moves on deep five count out breaths (hollowing the belly, rounding the spine, folding) and four count in breaths (refilling and rising), with a run, jump, and landing on her hands (`bible.md`, line 288; `chapter5.ink`, lines 250, 277, and 281).

### Where the sources disagree

* **Age 51 versus 55:** `story/bible.md`, line 275, `design/chapter5/pictures.md`, line 60, and `design/chapter5/plan.md`, line 184, give **51** (31 on opening night). `play/src/chapter5-people.js`, line 2, says **55**. **The bible and portrait brief win (51)** because twenty years before 51 matches 31 across the timeline.
* **Remembered hair colour and height:** in chapter one memories (`play/src/company.js`, lines 38 and 45), Sunniva has red brown hair (`#ad6442`) in a grip and `scale: 0.96`. `play/art/portraits/sunniva.webp`, `design/chapter5/pictures.md`, lines 60 and 62, and `chapter5-people.js`, lines 14, 23, and 38, give her pale blonde grey hair in a pinned up plait and `scale: 0.93`. **The portrait wins** (`design/chapter5/pictures.md`, line 62, explicitly orders the chapter one memory to be updated to match the portrait).
* **Undershirt and blue pen:** `play/art/portraits/sunniva.webp` shows a cream round neck undershirt beneath the V neck and a blue pen clipped next to the fob watch. `play/src/chapter5-people.js`, lines 14 and 39, omits both. **The portrait wins.**
* **Barefoot at six in the morning:** `play/src/chapter5.js`, lines 68 and 257, leaves `X.bare = 1` when moving from `maternity-corridor` to `lift-hall` at 6 a.m., so Sunniva comes down off shift barefoot and walks to the front door barefoot. **Story logic says she should have shoes on** when coming down off shift to go home, unless she slips clogs off again only to dance.

### What no source says (ask the developer)

* What Sunniva wears in chapter eight after retiring from the hospital (both Sunday afternoon and Friday performance night).
* Whether her shoulder strapping in `chapter8.ink`, line 621 (`ebb == "restore"`), is visible over or under her sleeve.
* Whether she wears her white clogs or street shoes in the 6 a.m. lift hall when coming down off shift with her brown coat over her arm.

## Hedda Brill

### Age, build, and height beside Berit

* Age 79 in the present day (`story/bible.md`, line 300; `design/chapter6/pictures.md`, line 60; `play/src/chapter6-people.js`, line 2); age 59 on opening night (`chapter6.ink`, line 36).
* Height beside Berit: `scale: 1.0` (`1.68 m`, same height as Berit, `play/src/chapter6-people.js`, line 25). In chapter one memories (`play/src/company.js`, line 39) she was `scale: 0.98`.
* Build: thin, hard, very upright, long corded neck, square shoulders, slender limbs (`design/chapter6/pictures.md`, line 60; `girth: [1.02, 0.84]`, `belly: 0` in `chapter6-people.js`, line 13).

### Hair and face

* **No portrait exists yet** (`play/art/portraits/` has no `hedda.webp`). All details come from `design/chapter6/pictures.md`, line 60, and `play/src/chapter6-people.js`, lines 2, 14 to 15, and 60:
* Thick white hair (`#eeebe2`), cropped as short as a boy's, slightly crooked over one ear because she cuts it herself.
* Narrow face, high cheekbones, big high bridged slightly bent nose, pale dry deeply lined skin with deep brackets round the mouth and fine smoker's lines above the upper lip. Bright dark eyes under straight white brows, looking sharply at you. Dark red lipstick (`#8f1f27`), put on with an unsteady hand so a tiny bit strays outside the lip line; closed mouth with one corner lower than the other. No jewellery, no glasses.

### Clothes scene by scene and footwear

* **Main outfit (`story/chapter6.ink`, lines 28 and 62; `design/chapter6/pictures.md`, line 60; `design/chapter6/plan.md`, line 266; `play/src/chapter6-people.js`, lines 2, 14 to 15, and 61):** a man's old near black velvet jacket (`#2b2630`, rubbed slightly brownish, too wide in the shoulders, with **darned elbows** in `#4d4552` / `#8d8393`), worn over a plain grey jumper, dark charcoal trousers (`#33363b`), and soft flat dark shoes (`#38332f`, `shoes: 1`).
* **Chapter 1 (remembered at 59 on `weighhouse-stage`):** **yellow dress or top** (`#dabc76`) and warm ochre lower garment (`#977b43`), pale hair (`#cfcbc2`) in a grip, bare feet (`play/src/company.js`, line 45).
* **Chapter 6, `life-class`, `brill-hall`, `brill-kitchen`, and `weighhouse-stage` (Sunday):** wears her near black velvet jacket with darned elbows, grey jumper, dark trousers, and soft flat dark shoes throughout all four scenes (`chapter6-people.js`, lines 14 to 15). Never takes her shoes off in chapter six.
* **Chapter 8 (unbuilt in code, ink only):** `weighhouse-stage` (Sunday 2 p.m. and Friday 5 p.m.), `dressing-rooms` (Friday 6:55 p.m.: Oskar puts on her lipstick at `chapter8.ink`, line 636; if `reeds == "remake"`, she has had her nails done at `chapter8.ink`, line 645), `weighhouse-wings`, performance, and outside on the street steps of `weighhouse-lobby` smoking her twenty year old cigarette (`chapter8.ink`, lines 1047 to 1048). Footwear and stage costume for Friday night are not stated in ink (in `chapter6.ink`, lines 188 and 346, Hedda made a grey solo dress in her own size; whether she wears her velvet jacket or something else for Reeds is unstated).

### What she carries, and when

* **Chapter 6:** carries a mobile telephone in her pocket whose pill alarm rings in `brill-kitchen` (`chapter6.ink`, lines 148 to 149; `design/chapter6/plan.md`, line 268). Takes Mags's drawing of her on Sunday (`chapter6.ink`, lines 639 to 640).
* **Chapter 8:** in `dressing-rooms`, lipstick (held by Oskar, `chapter8.ink`, line 636); on the lobby steps at 9:10 p.m., holds the twenty year old brown spotted cigarette (`chapter8.ink`, line 1048).

### How she stands and moves

* Very upright, chin lifted (points at things with her chin rather than her hands, `chapter6.ink`, line 64; `design/chapter6/pictures.md`, line 60).
* **Resting pose:** arms crossed high across her chest with both hands tucked completely out of sight inside her opposite sleeves (`chapter6.ink`, lines 28, 53, and 62; `chapter6-people.js`, lines 30 to 40 and 59).
* Has had Parkinson's for eight years (`bible.md`, line 302; `chapter6.ink`, line 57). Freezes mid stride on wet lino where floor tape stops, feet stuck while her upper body leans forward (`chapter6.ink`, lines 97 to 98); steps briskly over white tape strips (`chapter6.ink`, line 95).
* Tremor of four to six cycles per second (`chapter6-people.js`, line 42). When hands are tucked away, her left sleeve visibly moves (`chapter6.ink`, line 55). In `reeds-restored`, holds a chair back with her right hand, leans smoothly into five winds (head going no lower than `1.1 m`, `chapter6-watched.js`, line 16), lifts each foot in turn, and holds her left hand up beside her head where it stays still and then begins to shake (`chapter6-watched.js`, lines 27 to 29). In `reeds-remade`, sits on a chair in the middle with her left hand raised as the cue for the whole group (`chapter6-watched.js`, lines 43 to 52).

### Where the sources disagree

* **Which side has the worse tremor:** `story/outline-eight.md`, line 456, says Parkinson's is "worse on the right side", and `play/src/chapter6-people.js`, lines 2, 30, and 47, explains that her right hand is the worse one tucked under her left arm, making the **left sleeve** move. Yet in every live scene where a hand comes out (`chapter6.ink`, lines 303 to 308 and 596; `chapter8.ink`, lines 850, 862, and 868; `chapter6-watched.js`, lines 27 to 29), it is her **right hand** that steadies her on the chair back and her **left hand** that rises and shakes. **The ink scripts win** for which hand shakes in the air (left hand) and which steadies her (right hand); keeping both hands tucked away makes the left sleeve shake either way.
* **Remembered look at 59:** `play/src/company.js`, lines 39 and 45, gives remembered Hedda a yellow dress (`#dabc76`), pale hair in a grip, and `scale: 0.98`, whereas `design/chapter6/plan.md`, line 266, states she must be remade to match her portrait twenty years younger (`scale: 1.0`, cropped hair). **Her portrait brief and chapter six win.**
* **Outdoor coat in rain:** in `chapter6.ink`, lines 79 to 92, Hedda walks home from evening school in winter rain wearing only her velvet jacket (no outdoor coat shown in code or ink).

### What no source says (ask the developer)

* Her portrait is not painted yet (`play/art/portraits/hedda.webp` is missing).
* Whether Hedda owns an outdoor coat for the walk from `life-class` to `brill-hall`, or goes out in the heavy velvet jacket alone.
* Exact shade of her grey jumper (only visible at the V neck in `chapter6-people.js`, line 14, which sets `shirt` and `over` to the same near black `#2b2630`, hiding the grey jumper!).
* What she wears on Friday night in chapter eight, and whether she stays in soft flat shoes throughout chapter eight (including the lobby steps).

## Ruth Ebeling

### Age, build, and height beside Berit

* Age 77 (`story/bible.md`, line 302; `design/chapter6/pictures.md`, line 70; `play/src/chapter6-people.js`, line 3).
* Height beside Berit: `scale: 0.93` (`play/src/chapter6-people.js`, line 25; about `1.56 m`, 12 cm shorter than Berit, same scale as Sunniva).
* Build: broad, soft, low, round shoulders leaning slightly forward from sixty years at a keyboard (`design/chapter6/pictures.md`, line 70; `girth: [1.42, 1.3]`, `belly: 0.7` in `chapter6-people.js`, line 18).

### Hair and face

* **No portrait exists yet** (`play/art/portraits/` has no `ruth.webp`). All details come from `design/chapter6/pictures.md`, line 70, and `play/src/chapter6-people.js`, lines 3, 19 to 20, and 64 to 66:
* Thick tightly curled grey white hair (`#c9c6bf`), worn short and round, slightly flat at the back from resting against a chair. Big plain dark framed glasses pushed up into her hair and forgotten there (`chapter6-people.js`, line 64). A wooden pencil tucked behind one ear (`chapter6-people.js`, line 65).
* Wide face, dark brown skin (`#6e4735` mid tone, `#3b241b` dark, `#9c705a` light), smooth over round cheeks, deeply creased round the eyes with a few small moles beneath them. Heavy eyelids, dark brown eyes looking softly away while listening, broad nose, full closed mouth with a small private smile.

### Clothes scene by scene and footwear

* **Main outfit (`design/chapter6/pictures.md`, line 70; `play/src/chapter6-people.js`, lines 3, 19 to 20, and 64 to 66):** thick mustard yellow cardigan (`#b0822f`, dark `#6b4d17`, light `#d6ad5c`) with **one button in the wrong hole**, worn over a faded light blue shirt (`#7d94a8` visible at the chest opening, `chapter6-people.js`, line 66), dark slate grey trousers (`#454c56`), and brown flat shoes (`#5b463a`, `shoes: 1`). Glasses pushed up into her hair; pencil behind one ear.
* **Chapter 6, `brill-kitchen` and `weighhouse-stage` (Sunday):** mustard cardigan, faded blue shirt, dark trousers, brown shoes (`chapter6-people.js`, lines 19 to 20). Shoes stay on in both scenes.
* **Chapter 8 (unbuilt in code, ink only):** `weighhouse-stage` (Sunday 2 p.m. and Friday 5 p.m.), conducting or playing with the band on Friday night (`chapter8.ink`, lines 70 and 445), and holding a match for Hedda on the street steps outside `weighhouse-lobby` at 9:10 p.m. (`chapter8.ink`, line 1048). Clothes and footwear for Friday night are not stated in ink.

### What she carries, and when

* **Always (per brief and code):** big plain glasses pushed up into her hair, and a pencil tucked behind one ear (`design/chapter6/pictures.md`, line 70; `chapter6-people.js`, lines 64 to 65).
* **Chapter 6, `brill-kitchen`:** gives Berit the gas bill (`chapter6.ink`, line 397); taps out the rhythm on the pencilled kitchen table keyboard (`chapter6.ink`, lines 120 and 252).
* **Chapter 8, `weighhouse-lobby` (steps):** holds a lit match for Hedda's cigarette (`chapter8.ink`, line 1048).

### How she stands and moves

* Mostly sitting, settled firmly in her chair (`design/chapter6/pictures.md`, line 70; `design/chapter6/plan.md`, line 266; `chapter6.js`, line 170).
* Arthritic hands: knuckles swollen, fingers bent to one side, only two fingers still do as they are told, resting flat with two fingers slightly lifted (`bible.md`, line 302; `design/chapter6/pictures.md`, line 70). Patient, exact, still while listening.

### Where the sources disagree

* **Misbuttoned cardigan detail:** both Ruth (`design/chapter6/pictures.md`, line 70: a thick mustard yellow cardigan with one button in the wrong hole) and Piet (`design/chapter4/pictures.md`, line 36: "a brown wool cardigan with leather buttons, one of them in the wrong hole") are given the exact same misbuttoned cardigan trait in their portrait briefs. Not a contradiction in itself, but worth flagging to the developer so it does not look accidental when both are modelled.
* **Outdoor clothes:** Ruth comes to `weighhouse-stage` on Sunday and stands on the street steps on a freezing winter night in chapter eight (`chapter8.ink`, line 1048), yet no source gives her a coat.

### What no source says (ask the developer)

* Her portrait is not painted yet (`play/art/portraits/ruth.webp` is missing).
* Whether Ruth keeps her misbuttoned cardigan trait or changes it so she does not echo Piet's cardigan.
* Style of her shoes, cut of her trousers or skirt, and whether she wears an outdoor coat on Sunday at the Weighhouse and on the steps in chapter eight.
* Which two fingers of her hands still move cleanly when she plays the table keyboard (important if hands are seen close up).

## Emeric Dahl

### Age, build, and height beside Berit

* Age 39 in the present day (`story/bible.md`, line 325; `design/chapter7/pictures.md`, line 53; `play/src/chapter7-people.js`, line 2); age 19 on opening night (`bible.md`, line 111).
* Height beside Berit: `scale: 1.13` (`play/src/chapter7-people.js`, line 16; about `1.90 m`, same height as Ambrose and 2 cm shorter than Piet). In chapter one memories (`play/src/company.js`, line 38) at age 19 he was `scale: 1.08` (`bulk: 0.92`, slight boy).
* Build: very tall and broad, heavy sloping shoulders, thick strong neck, solid torso (`design/chapter7/pictures.md`, line 53; `girth: [1.42, 1.34]`, `belly: 0.28`, `neck: 1.3` in `chapter7-people.js`, line 10).

### Hair and face

* **No portrait exists yet** (`play/art/portraits/` has no `emeric.webp`). All details come from `design/chapter7/pictures.md`, line 53, and `play/src/chapter7-people.js`, lines 2 and 11 to 12:
* Straight dark blond hair (`#a5743f`), a little too long, flattened where a wool hat has been. Short thick beard, dark blond with a hint of red and first grey at the chin, trimmed slightly unevenly with scissors.
* Broad calm face, fair skin roughened and reddened by wind across nose and cheekbones and paler round the eyes, wide nose that was once broken, thick pale brows, wide open clear light grey blue eyes with fine corner lines from looking at water, soft closed mouth. No jewellery and no glasses.

### Clothes scene by scene and footwear

* **Lock keeper outdoor outfit (`story/chapter7.ink`, lines 27 and 40; `design/chapter7/pictures.md`, lines 53 and 55; `design/chapter7/plan.md`, line 305; `play/src/chapter7-people.js`, lines 2, 10 to 12, and 26 to 31):** long old creased yellow oilskin coat (`#c8992e`, dark `#7f5a18`, light `#e9c767`), noticeably **too short in the sleeves** (`wear[0]: 0.74`), worn open at the collar over a dark navy blue knitted jumper with a darn at the neck (`#24324c`), dark charcoal trousers (`#363c42`), heavy dark boots (`#2b2f31`, `shoes: 1`), a dark slate wool beanie hat pulled down to the ears with a turned up ribbed edge (`#252a33` / `#343b47`, `chapter7-people.js`, lines 26 to 29), and a small black radio with aerial and glowing red transmit light clipped on his left chest (`chapter7.ink`, line 40; `chapter7-people.js`, line 31).
* **Stage indoor outfit (`EmericIn`, `chapter7-people.js`, lines 14 and 16):** dark navy blue knitted jumper (`#24324c`, darn at the neck), dark trousers, **no coat, no hat, no radio, bare feet** (`coat: 0, shoes: 0`).
* **Chapter 1 (remembered at 19 on `weighhouse-stage`):** pale blue grey top (`#93a4bd`), darker blue grey trousers (`#5a6884`), bare feet, clean shaven, golden fair hair (`#d9a95c`), slight build (`bulk: 0.92`, `scale: 1.08`, `play/src/company.js`, lines 38 and 45).
* **Chapter 7, `sea-lock` (visits 1 and 2) and `lock-cabin`:** yellow oilskin coat, dark wool hat, chest radio, dark trousers, heavy boots (`chapter7-people.js`, lines 10 to 12 and 26 to 31). Code keeps his coat and hat on inside `lock-cabin` as well as out on the lock.
* **Chapter 7, `weighhouse-stage` (Sunday 10 a.m.):** arrives at the edge of the stage in his yellow oilskin coat, dark wool hat, radio, and boots (`chapter7.js`, line 109). Takes coat, hat, and boots off onto Pell's desk (`chapter7.js`, lines 112, 122, and 251) to become `EmericIn` (dark blue jumper, dark trousers, bare feet).
* **Chapter 8 (unbuilt in code, ink only):** `weighhouse-stage` (Sunday 2 p.m., four hours after chapter seven's rehearsal, and Friday 5 p.m.), `dressing-rooms`, `weighhouse-wings`, performance, `weighhouse-lobby` (Friday 9:10 p.m., in socks, `chapter8.ink`, line 1052). Ink does not state whether he wears his dark blue jumper or other clothes on Friday night.

### What he carries, and when

* **Chapter 7, `sea-lock`:** black hand held radio clipped on his chest (`chapter7.ink`, line 40; `chapter7-people.js`, line 31); iron locking pin for the gate wheel (`chapter7.ink`, line 53); thick bound lock logbook and black ballpoint pen out by the rail (`chapter7.ink`, lines 371 to 372; `chapter7.js`, lines 107 and 264, `book7`).
* **Chapter 7, `weighhouse-stage`:** looks into the laundry bag of eleven right foot wooden pattens Pell gives him (`chapter7.ink`, lines 393 to 395).
* **Chapter 8, `dressing-rooms`:** has his lock logbook (`chapter8.ink`, line 653: "I've written it in the book.").

### How he stands and moves

* Holds his large frame quite still without stiffness, "like somebody with a sleeping child on his arm" (`design/chapter7/pictures.md`, line 53). Speaks very quietly (`chapter7.ink`, line 169).
* On the lock, turns the iron wheel smoothly hand over hand without ever letting both hands go (`chapter7.ink`, line 48); waits patiently for "I've got it" before releasing anything (`chapter7.ink`, line 13).
* In the Holding, moves in six slow fives (a leg, a run, a bow, and folding right down onto the floor with face near the boards) and stays completely still listening until the next dancer takes over; in the remade form, turns his head slowly left towards the wing on the final pulse (`chapter7.ink`, lines 107 and 418; `design/chapter7/plan.md`, line 253).

### Where the sources disagree

* **When Emeric takes his coat, hat, and boots off on stage:** `design/chapter7/plan.md`, line 305, says "The hat comes off with the coat, onto Pell's desk, before `holding-place`" (which is later, after the porters go for tea). In code (`play/src/chapter7.js`, lines 112 and 122), `bares(w)` takes coat, hat, and boots off earlier, at `# act: places-learn` (`chapter7.ink`, line 432), right before teaching the porters. **Code (`chapter7.js`) makes better practical sense** because he is already indoors on stage about to rehearse, though the developer should confirm which cue point stays.
* **Hat and coat inside `lock-cabin`:** `play/src/chapter7.js` never removes Emeric's wet yellow oilskin coat or wool hat while he sits in the warm tea smelling cabin (`lock-cabin`), even though `design/chapter7/pictures.md`, line 45, paints a coat hook right beside the cabin door and `design/chapter7/pictures.md`, line 53, notes "A dark wool hat is in his hand or is not seen."
* **Age 19 versus 39 height:** `company.js`, line 38, puts 19 year old Emeric at `scale: 1.08` while 39 year old Emeric is `scale: 1.13` (`chapter7-people.js`, line 16), which works only if he grew 8 cm after 19; otherwise both should share `1.13` with slimmer build at 19.

### What no source says (ask the developer)

* His portrait is not painted yet (`play/art/portraits/emeric.webp` is missing).
* Whether Emeric takes off his wool hat and yellow oilskin coat inside `lock-cabin` (`chapter7.ink`, line 159), and where the chest radio clips if his coat is off.
* Whether his dark blue jumper's sleeves are long or pushed up when dancing `EmericIn`, and what he wears on Friday night in chapter eight (socks versus bare feet).

## Odile Rask

### Age, build, and height beside Berit

* Age 83 (`story/bible.md`, line 17; `story/chapter1.ink`, line 113; `story/chapter5.ink`, line 503; `design/chapter5/pictures.md`, line 70; `play/src/chapter5-people.js`, line 3).
* Height and build **strongly disagree** between sources (see below): `play/src/chapter5-people.js`, lines 3, 18, and 23, makes her small (`scale: 0.92`, about `1.55 m`, shorter than Pell's `0.97`, `girth: [0.88, 0.86]`), whereas `design/chapter5/pictures.md`, lines 70 and 72, describes her as thin and long boned with a long neck and explicitly warns "Pell is small and sharp and all in black, Odile is long and easy".

### Hair and face

* From `play/art/portraits/odile.webp` (wins for the face): fine pure white hair, cut short to just below the ears and upper nape, combed softly back off a high domed forehead, curling lightly outwards behind uncovered ears.
* Long thin spare finely boned face, pale olive skin very finely wrinkled all over with light brown age spots on her left temple and brow, prominent curved nose, dark narrow brows that never went grey, deep set dark brown watchful eyes looking slightly past the viewer as she listens, wide thin amused closed mouth, sinewy lined neck. No glasses and no jewellery.

### Clothes scene by scene and footwear

* **Portrait (`play/art/portraits/odile.webp`) and brief (`design/chapter5/pictures.md`, lines 70 and 72):** heavy, very good dark navy blue wool coat buttoned all the way up to a neat turned down rounded collar, with large dark round four hole buttons down the centre front. **No hat on her head** ("a plain grey felt hat lies in her lap or is not seen").
* **Code (`play/src/chapter5-people.js`, lines 3, 18 to 19, and 41 to 43):** dark navy wool coat (`over: '#27365a'`), dark navy trousers or skirt (`cloth: '#2c3850'`), dark shoes (`shoes: 1`), **plus a grey felt brimmed hat with a dark band placed on her head** (`#73757a` / `#8a8c90` / `#4a4d57`).
* **Chapter 5, `lift-hall` (six in the morning):** sits upright in a hospital wheelchair (`play/src/chapter5-sets.js`, lines 143 to 146: dark slate blue grey seat `#34424a` / `#3f4d55`, grey steel frame and push handles, spoked wheels), wearing her buttoned dark blue coat and dark shoes (hat on head in code, bare headed in portrait).
* **Chapter 8 (unbuilt in code, ink only):**
  * `back-stairs` (Sunday afternoon): on the third landing of the theatre stairs (`chapter8.ink`, lines 156 and 269), standing or sitting without a wheelchair (Berit gives her an arm down the stairs at line 269). Coat and footwear not named; presumably her dark blue coat and flat shoes.
  * `weighhouse-wings` (Friday 7:25 p.m. and performance): sits on a plain wooden chair "in her coat" at the second curtain (`chapter8.ink`, lines 669 to 670).
  * `weighhouse-lobby` (Friday 9:10 p.m.): stands or sits in the middle of the company by the scale (`chapter8.ink`, line 1047). Line 1052 says "They all stand there in their socks", though ink does not explicitly state whether Odile took her shoes off.

### What she carries, and when

* **Chapter 5, `lift-hall`:** arrives in a hospital wheelchair pushed by Oskar (`chapter5.ink`, lines 416 and 425). Portrait brief (`design/chapter5/pictures.md`, line 70) mentions a plain grey felt hat in her lap or unseen.
* **Chapter 8:** no carried object named in ink. (In `design/chapter8/pictures.md`, line 50, a folded walking stick leans outside one of the dressing room doors, though ink never assigns it to Odile or Hedda.)

### How she stands and moves

* Very straight back, not out of pride but because she has never sat any other way (`design/chapter5/pictures.md`, line 70). Long neck held slightly forward as if listening at a door.
* Nearly blind in the centre of her sight, so she looks slightly past people to catch them at the edge of her eye, and turns her ear towards sounds (`bible.md`, line 17; `design/chapter5/pictures.md`, line 70).
* In chapter five (`chapter5.ink`, line 494), sits facing away from Berit and turns only her head, not the wheelchair, when she speaks.
* In chapter eight (`chapter8.ink`, lines 269 to 272), takes Berit's arm on the back stairs and deliberately treads on the squeaky fourth step.

### Where the sources disagree

* **Build and height (long boned versus small):** `play/art/portraits/odile.webp` and `design/chapter5/pictures.md`, lines 70 and 72, make Odile thin and long boned ("Pell is small and sharp and all in black, Odile is long and easy"). `design/chapter5/plan.md`, line 254, and `play/src/chapter5-people.js`, lines 3 and 23, call her "small" and set `scale: 0.92`, making her shorter than Pell (`0.97`). **The portrait and portrait brief win**: Odile should read as longer limbed and taller than Pell (for instance `scale: 1.0` to `1.04`, slender).
* **Grey felt hat on head versus off:** `play/art/portraits/odile.webp` shows Odile bare headed with short white hair, matching `design/chapter5/pictures.md`, line 70 ("a plain grey felt hat lies in her lap or is not seen"). `design/chapter5/plan.md`, line 254, and `play/src/chapter5-people.js`, lines 3 and 41 to 43, place a grey brimmed hat on her head. **The portrait wins** for her head and white hair being seen clearly; if a hat is kept, put it resting in her lap in the wheelchair rather than hiding her white hair.
* **Hair bun versus short white crop:** `play/src/chapter5-people.js`, line 18, sets `bun: 1, crop: 0`, whereas `play/art/portraits/odile.webp` shows short loose brushed back white hair curling slightly at the nape with no bun. **The portrait wins.**

### What no source says (ask the developer)

* Exact height target for Odile beside Berit once `scale: 0.92` is corrected to fit "long and easy" (`design/chapter5/pictures.md`, line 72) beside Pell (`0.97`).
* Whether she wears trousers or a dark wool skirt under her dark blue coat, and the style of her shoes.
* Whether the grey felt hat should be modelled in her lap in chapter five or dropped altogether.
* Whether she uses a walking stick on `back-stairs` in chapter eight, and whether she keeps shoes on in `weighhouse-lobby` (`chapter8.ink`, line 1052).

## Ambrose Tull

*(Note: Ambrose recurs in chapters one, six, and eight, plus a remembered young version in chapter two; he is placed first in this third group following the section order of the brief.)*

### Age, build, and height beside Berit

* Age 60 in the present day (`story/bible.md`, line 184; `design/portraits/README.md`, line 37); age 40 on opening night (`bible.md`, line 186; `chapter1.ink`, line 620).
* Height beside Berit: `scale: 1.13` (`play/src/world.js`, line 23; about `1.90 m`, roughly 22 cm taller than Berit).
* Build: large, heavy, broad sloping shoulders, thick neck, deep chest, belly (`design/portraits/README.md`, line 37; `girth: [1.40, 1.22]`, `belly: 1` in `src/figure.js`, line 389).

### Hair and face

* From `play/art/portraits/ambrose.webp` (wins for the face): thick cream white hair cropped short and lightly brushed across the brow; full neat white beard and moustache covering jaw and chin.
* Broad weathered reddish tan face, heavy creased forehead, thick dark grey brows noticeably darker than his white hair, small tired kind grey blue eyes looking slightly down and away, broad slightly reddened nose, thick neck.

### Clothes scene by scene and footwear

* **Workshop outfit (`play/art/portraits/ambrose.webp`; `src/figure.js`, lines 339, 341, and 389):** oatmeal sand collared cotton work shirt (`#c9bb9c`, top button open, sleeves rolled to mid forearm, `wear[0]: 0.54`), worn under a heavy grey green canvas workshop bib apron (`#837e67`, dark `#565848`, light `#a39e87`, with square box stitching at both bib corners and shoulder straps), dark brown olive long work trousers (`#434036`, `wear[1]: 0.99`), and heavy dark brown shoes or work boots (`#352c27`, `shoes: 1`).
* **Theatre rehearsal outfit (`play/src/world.js`, line 188):** same oatmeal shirt, dark trousers, and dark shoes, **without his apron and without a coat** (`{ coat: 0, apron: 0, shoes: 1 }`).
* **Chapter 1, `tull-shop` and `tide-steps`:** oatmeal work shirt, grey green canvas apron, dark trousers, dark boots (`OUTFITS.ambrose.shop`, `src/figure.js`, line 341). He never puts on the khaki raincoat hanging beside his shop door in `art-sources/generated/full/shop.jpg`, even when stepping out into the dusk on `tide-steps`.
* **Chapter 1, `weighhouse-stage`:** oatmeal work shirt, dark trousers, **apron off, shoes on** (`world.js`, line 188).
* **Chapter 2 (remembered at 40 on `tram-terminus`):** `YOUNG_AMBROSE` (`play/src/chapter2-people.js`, line 46): warm sand top (`#bba578`), olive brown trousers (`#6d6147`), dark brown hair and beard (`#5b4632`), **bare feet** (`shoe: '#e3b795'`).
* **Chapter 6, `weighhouse-stage` (Sunday):** oatmeal shirt, dark trousers, apron off, shoes on (`world.js`, line 188; `chapter6.js`, line 170).
* **Chapter 8 (unbuilt in code, ink only):** `weighhouse-stage` (Sunday 2 p.m. and Friday 5 p.m.), `dressing-rooms` (Friday 6:55 p.m., chalk on hands if `laying_out == "remake"`, `chapter8.ink`, line 573), `weighhouse-wings`, performance, `weighhouse-lobby` (Friday 9:10 p.m., in socks, `chapter8.ink`, line 1052). Stage clothes for Friday night not stated in ink.

### What he carries, and when

* **Chapter 1, `tull-shop` and `tide-steps`:** carries Joris's long wooden boathook with brass hook (`chapter1.ink`, lines 486 to 489; `sets.js`, line 62), Joris's pair of wooden pattens (`chapter1.ink`, line 421), and the green garden kneeler if Berit opened it (`chapter1.ink`, line 497); gives Berit size 38 pattens (`chapter1.ink`, line 639).
* **Chapter 1, `weighhouse-stage`:** brings eight pairs of pattens in a laundry bag (`chapter1.ink`, line 656) and handles individual pairs of pattens during Laying Out (`world.js`, line 188).
* **Chapter 6, `weighhouse-stage`:** sits or stands with his pairs of pattens (`chapter6.ink`, line 418), holds a cup at tea time.
* **Chapter 8:** carries and sets the pattens in Laying Out (or passes them hand to hand in remake, `chapter8.ink`, lines 570 and 746).

### How he stands and moves

* Carries his big frame quietly and gently, "like someone who is careful not to knock things over" (`design/portraits/README.md`, line 37).
* Left hip replaced two years ago (`bible.md`, line 186): avoids going down to the floor until Berit helps him kneel on the stone step; gets up slowly (`chapter1.ink`, lines 491 to 506; `chapter8.ink`, line 568).
* In Laying Out, moves with plain weighted labour (no display): slides a foot through, bows over a bent knee to place a pair of wooden pattens on the floor, rises with one arm straight up, stands on one leg, turns with arms high, and sits to set the pair (`bible.md`, line 198).

### Where the sources disagree

* **Outdoor coat on `tide-steps`:** `art-sources/generated/full/shop.jpg` shows a khaki work coat hanging on a peg right beside Ambrose's shop door, yet neither `chapter1.ink` nor `src/figure.js`, line 341 (`OUTFITS.ambrose`), has him put it on when going outside onto the cold harbour steps. **The ink and code win** (apron and rolled sleeves stay on for continuity on `tide-steps`), though a modeller should note the unused coat in `shop.jpg`.
* **Dance footwear (`OUTFITS.ambrose.dance` versus `world.js`):** `src/figure.js`, line 341, defines `OUTFITS.ambrose.dance` as `{ apron: 0, shoes: 0 }` (barefoot), whereas `play/src/world.js`, line 188, sets `{ coat: 0, apron: 0, shoes: 1 }` on `weighhouse-stage`, keeping Ambrose shod while Berit is barefoot. And `chapter8.ink`, line 1052, has him in socks.

### What no source says (ask the developer)

* Whether Ambrose should be barefoot or in socks when rehearsing Laying Out on `weighhouse-stage` (currently shod in `world.js`, line 188, despite `OUTFITS.ambrose.dance` having `shoes: 0`).
* What Ambrose wears on Friday night in chapter eight (oatmeal shirt and dark trousers, or something else), and whether he ever wears the khaki coat from `shop.jpg` when arriving in winter.

## Casimir Vold

*(Note: Casimir recurs in chapters two, six, and eight, plus a remembered young version in chapter one.)*

### Age, build, and height beside Berit

* Age 46 in the present day (`story/bible.md`, line 208; `design/chapter2/pictures.md`, line 95); age 26 on opening night (`bible.md`, line 210).
* Height beside Berit: `scale: 1.06` (`play/src/chapter2-people.js`, line 38; `play/src/chapter6-people.js`, line 25; about `1.78 m`, 10 cm taller than Berit). In chapter one memories (`play/src/company.js`, line 39) he was `scale: 1.04`.
* Build: long and narrow, lean dancer's carriage, long neck with visible collarbones, high square shoulders (`design/chapter2/pictures.md`, line 95; `girth: [0.94, 0.91]`, `belly: 0`, `carriage: 1` in `src/figure.js`, line 390).

### Hair and face

* From `play/art/portraits/casimir.webp` (wins for the face; also in `play/art/front/casimir.webp`): thick silver grey hair brushed cleanly straight back off a broad forehead in loose waves, darker slate grey at temples and nape.
* Long narrow angular face, light tan well kept skin, high cheekbones, faint forehead lines, strikingly **thick straight near black eyebrows** contrasting sharply with his silver hair, quick dark hazel eyes with tired lines beneath, long straight nose with a small bump high on the bridge, clean shaven with faint jaw shadow, slim mouth slightly parted half smiling. No jewellery.

### Clothes scene by scene and footwear

* **Studio and stage practice outfit (`play/art/portraits/casimir.webp`; `src/figure.js`, lines 340, 341, and 390; `play/src/chapter2-people.js`, line 37):** soft worn mid grey short sleeved cotton practice shirt with a wide stretched round neck (`#b0b3b0`, `wear[0]: 0.34`, damp at the collar in portrait), loose long dark grey practice trousers (`#555a60`, `wear[1]: 0.97`), **bare feet** (`OUTFITS.casimir.dance`: `{ coat: 0, shoes: 0 }`). Matches the twelve dancers shown on `design/chapter2/art/shoal-poster.jpg` and the folded shirts in `design/chapter2/art/thirteen-shirts-front.jpg`.
* **Street outfit (`CasimirOut`, `src/figure.js`, lines 340 and 341; `play/src/chapter2-people.js`, line 44):** long dark slate charcoal overcoat (`#2b303a`, dark `#171a21`, light `#49505e`, `coat: 1`) over his grey practice clothes, dark brown black shoes (`#332d29`, `shoes: 1`).
* **Chapter 1 (remembered at 26 on `weighhouse-stage`):** blue green top (`#9abfbd`), darker teal trousers (`#4a7377`), **dark near black hair** (`#33302f`), bare feet (`play/src/company.js`, line 46).
* **Chapter 2, `vold-studio`:** grey practice shirt, loose dark grey trousers, **barefoot** (`OUTFITS.casimir.dance`).
* **Chapter 2, `tram-terminus`:** long dark overcoat and dark shoes (`CasimirOut`, triggered by `this.set.id === 'tram-terminus'` in `play/src/chapter2.js`, line 171).
* **Chapter 2, `weighhouse-stage`:** grey practice shirt, dark grey trousers, **barefoot** (`chapter2.js`, line 171).
* **Chapter 6, `weighhouse-stage` (Sunday):** ink (`story/chapter6.ink`, line 418) explicitly says "Casimir against the wall with his coat on", meaning `CasimirOut` (dark overcoat and shoes). However, `play/src/chapter6.js`, line 170, spawns plain `Casimir` (no coat, barefoot) despite `chapter6-people.js`, line 25, importing `CasimirOut`!
* **Chapter 8 (unbuilt in code, ink only):** `weighhouse-stage` (Sunday 2 p.m. and Friday 5 p.m.), `dressing-rooms` (Friday 6:55 p.m.: if `herring == "leave"`, doing his hair at `chapter8.ink`, line 586; if `herring == "remake"`, wearing a darned sock at line 590), `weighhouse-wings`, performance, `weighhouse-lobby` (Friday 9:10 p.m., in socks, `chapter8.ink`, line 1052). He brings the thirteenth pinned grey shirt and hangs it on a hook in the wing (`chapter8.ink`, line 1205).

### What he carries, and when

* **Chapter 2, `vold-studio`:** takes Berit's plum coat and bag at `chapter2.ink`, line 44.
* **Chapter 6, `weighhouse-stage`:** holds a paper teacup at tea time (`chapter6.js`, lines 113 and 212, `cup6`), puts it down before walking out (`chapter6.js`, line 114).
* **Chapter 8:** hangs the thirteenth pinned grey shirt on the wing hook (`chapter8.ink`, line 1205); leaves a good comb on the lobby bar (`chapter8.ink`, line 1251).

### How he stands and moves

* Holds himself for the light without thinking: chin slightly lifted, head turned to his better side, dancer's poised carriage (`design/chapter2/pictures.md`, line 95). Walks backwards cleanly to the studio door (`chapter2.ink`, line 203).
* In Herring, starts on the floor and rises in five counts into a wide lunge, then moves in fast light skimming runs, small jumps with no preparation, and sudden shared turns (`bible.md`, line 221). In his distorted version (`Shoal`), he faces front, raises legs higher, squares it to twelve counts, and bows forward with wide spread arms (`shoal-poster.jpg`).

### Where the sources disagree

* **Coat and shoes on Sunday stage in chapter six:** `story/chapter6.ink`, line 418, states "Casimir against the wall with his coat on", and `play/src/chapter6-people.js`, line 25, registers `CasimirOut`. Yet `play/src/chapter6.js`, line 170, spawns `Casimir` (barefoot, coatless). **The ink wins**: Casimir should wear `CasimirOut` (dark overcoat and dark shoes) throughout chapter six's Sunday rehearsal, which fits his mood before walking out.
* **Barefoot versus socks on stage in chapters two and eight:** in `chapter2-people.js`, line 37, and `shoal-poster.jpg`, Casimir dances Herring barefoot; in `chapter8.ink`, lines 590 and 1052, Casimir wears socks (including a darned sock in `herring == "remake"`). **The ink wins for chapter eight** (socks on Friday night and in the lobby).

### What no source says (ask the developer)

* Style and cut of Casimir's dark overcoat (`CasimirOut`: lapel style, length, buttons, whether worn open or buttoned) and his street shoes.
* Whether Casimir wears socks or bare feet for Herring on Friday night across all three endings (`restore`, `leave`, `remake`).

## Bruno

### Age, build, and height beside Berit

* Age 10 (`story/outline-eight.md`, line 283; `design/chapter4/pictures.md`, line 87; `play/src/chapter4-people.js`, line 3).
* Height beside Berit: `1.40 m`, `scale: 0.833` (`play/src/chapter4-people.js`, lines 3 and 25; `design/chapter4/plan.md`, line 266; clearly about a head shorter than Berit in `design/review/modelled-four/chapter-four-whole-modelled.jpg`, panels 05 to 12).
* Build: slim boy (`bulk: 0.9` in `chapter4-people.js`, line 25).

### Hair and face

* **No portrait exists** (`design/chapter4/pictures.md`, line 87: "He has only his name. If one is ever wanted, he is ten, has a pencil behind each ear, and is not impressed.").
* From `play/src/chapter4-people.js`, line 25: warm fair to tan skin (`#d9a883`), short dark brown to near black hair (`#2b2320`).

### Clothes scene by scene and footwear

* From `play/src/chapter4-people.js`, line 25, and visible in `design/review/modelled-four/chapter-four-whole-modelled.jpg`: mid slate blue jumper or top (`#3f6a86`), dark brownish grey trousers (`#57534a`, slightly cropped `cuff: 0.92`), rust red shoes or trainers (`#a8402f`), no coat (`coat: 0`).
* **Chapter 4, `piet-classroom`:** blue jumper, dark trousers, rust red shoes on. Leaves holding his coat (`chapter4.js`, line 155, `coat4`).
* **Chapter 4, `school-hall`:** arrives in blue jumper, dark trousers, rust red shoes on (`chapter-four-whole-modelled.jpg`, panel 12). On his own shout "Shoes off in the hall!" (`chapter4.ink`, line 270; `chapter4.js`, line 147; `chapter4-people.js`, line 89), goes **barefoot** for the rest of the hall scene (`chapter-four-whole-modelled.jpg`, panels 13 to 31), carrying his shoes out at the end (`chapter4.js`, line 169, `shoes4`).

### What he carries, and when

* **Always (per brief):** a pencil behind each ear (`design/chapter4/pictures.md`, line 87).
* **Chapter 4, `piet-classroom`:** brings his coloured number pattern sheet (`pattern4`) to Piet's desk and leaves carrying his outdoor coat (`coat4`, `chapter4.js`, line 155).
* **Chapter 4, `school-hall`:** carries his shoes (`shoes4`) when running out through the middle door (`chapter4.js`, line 169).

### How he stands and moves

* Unimpressed, brisk, direct, runs fast (`v: 1.9` to `2.5` in `chapter4.js`, lines 155 and 169).
* Sits on the see saw plank over its brick finishing his maths pattern (`chapter4-sets.js`, line 73); steps up onto the plank to balance Berit; sits on the hall bench counting aloud cleanly up to thirteen (`chapter4.js`, line 348).

### Where the sources disagree

* **Pencils behind each ear:** `design/chapter4/pictures.md`, line 87, gives Bruno "a pencil behind each ear", whereas `play/src/chapter4-people.js` does not include pencils. **The portrait note wins** if Bruno is modelled.
* **Coat:** `chapter4.js`, line 155, has Bruno carry a coat (`coat4`) out of the classroom, though no source names its colour or style.

### What no source says (ask the developer)

* Exact colour and style of Bruno's coat (`coat4`), jumper (crew neck, hoodie, or school sweatshirt), and trainers, plus whether he wears socks or goes bare skinned on feet in the hall.

## Emil

### Age, build, and height beside Berit

* Age 15, Berit's son (`story/bible.md`, line 144; `story/chapter7.ink`, line 249; `design/chapter8/pictures.md`, line 76; `design/chapter8/plan.md`, line 203).
* Height beside Berit: no exact number in code (chapter eight is unbuilt). `design/chapter8/pictures.md`, line 76, describes him as "thin and has grown quickly: a long neck, big ears, wrists out of his sleeves".

### Hair and face

* **No portrait exists yet** (`play/art/portraits/` has no `emil.webp`, though a full portrait brief exists in `design/chapter8/pictures.md`, lines 72 to 78).
* From `design/chapter8/pictures.md`, line 76: dark hair wetted and combed flat for the evening, already sticking up at the back; a few spots on the chin; big ears; "Something in the brow and the set of the mouth is his mother's" (so Berit's portrait is attached as reference); awake eyes looking slightly sideways; closed mouth keeping quiet. No glasses and no jewellery.

### Clothes scene by scene and footwear

* **Chapter 8 (unbuilt in code, ink and brief only):**
  * `dressing-rooms` (Friday 6:55 p.m.) and `weighhouse-lobby` (Friday 9:10 p.m.): white shirt ironed by himself under a dark jumper belonging to somebody bigger, wrists sticking out of the sleeves (`design/chapter8/pictures.md`, line 76). Trousers, outdoor coat, and shoes are not named in ink; since he goes straight out into the flooded street ahead of Berit (`chapter8.ink`, lines 1059 and 1077), he wears outdoor shoes or boots (and presumably a coat, though none is named).
  * `own-street` (Friday 10 p.m.): not seen directly on the street; only his upstairs bedroom light switching off quickly is seen (`chapter8.ink`, line 1235).

### What he carries, and when

* **Chapter 8:** hands out programmes at the theatre door and brings Berit a printed programme in `dressing-rooms` (`chapter8.ink`, lines 503 and 515 to 522; `design/chapter8/pictures.md`, line 76). Runs home ahead of Berit to fetch her size 38 wooden pattens and set them pointing home on the dry step (`chapter8.ink`, lines 1059 and 1077).

### How he stands and moves

* Awkward fast grown teenage stance, prouder than he will admit (`design/chapter8/pictures.md`, line 76). Brief, understated, slips off quietly ("Nothing", `chapter8.ink`, line 1063).

### Where the sources disagree

* **Portrait brief contradiction with chapter seven:** `design/chapter7/pictures.md`, line 83, lists a portrait of Berit's son under "Not needed", whereas `design/chapter8/pictures.md`, lines 72 to 78, explicitly specifies `emil.webp` because Emil appears on screen in chapter eight. **Chapter eight's brief wins** because Emil is unseen in chapter seven and speaks on screen in chapter eight.

### What no source says (ask the developer)

* His portrait is not painted yet (`play/art/portraits/emil.webp` is missing).
* Exact height beside Berit (still slightly shorter than `1.68 m`, equal, or already taller).
* Colour and style of Emil's trousers, outdoor coat, and shoes for `dressing-rooms` and `weighhouse-lobby`.

## The child on the tram

### Age, build, and height beside Berit

* Exact age not stated in any source (a small girl, "her own knee", `story/chapter1.ink`, line 156).
* Height beside Berit: `scale: 0.66` (`play/src/company.js`, line 32; about `1.11 m`, roughly 57 cm shorter than Berit).
* Build: small compact child proportions (`girth: [1.3, 1.25]` in `company.js`, line 32).

### Hair and face

* **No portrait exists** (`design/chapter8/pictures.md`, line 88: portrait not needed).
* From `play/src/company.js`, line 32: mid brown hair (`#6b4a30`) tied up (`bun: 1, crop: 0`); skin and facial parameters inherited from `PEOPLE.berit`.

### Clothes scene by scene and footwear

* **Chapter 1, `tram-nine`:** ochre mustard long sleeved top (`shirt: '#c08a3c'`, `wear[0]: 1`), dark teal slate long trousers (`cloth: '#5a6d74'`, `wear[1]: 0.97`), dark shoes (`shoes: 1`), no coat (`coat: 0`) (`play/src/company.js`, line 32).
* **Chapter 8, `weighhouse-lobby` (Friday 9:10 p.m.):** returns as part of the audience looking for shoes (`chapter8.ink`, lines 1038 to 1045), so she is in **socks** (`chapter8.ink`, line 1036: "Three hundred people in socks"). Clothes in chapter eight are not specified.

### What she carries, and when

* Carries nothing in chapter one; in chapter eight pats the eighth pair of pattens in Berit's hands (`chapter8.ink`, line 1045).

### How she stands and moves

* Sits on the opposite tram seat watching Berit's fingers, copies the five count dance on her own knee, and adds a small pat afterwards (`chapter1.ink`, lines 156 to 169). Direct, curious, observant.

### Where the sources disagree

* **Winter coat on the tram and in the lobby:** `play/src/company.js`, line 32, sets `coat: 0` on a cold wet winter day when Berit wears her plum wool coat on the tram. No ink line contradicts it, so the developer should decide if she wears a child's coat.

### What no source says (ask the developer)

* Exact age (around five to seven matches `1.11 m`), exact hair style (bun, pigtails, or loose), winter coat, and sock colour for chapter eight's lobby.

## Ines

### Age, build, and height beside Berit

* Pregnant woman in labour in chapter five (`story/chapter5.ink`, lines 62 to 64). No age, height, or build is stated in any source; she is only ever seen lying propped up in a rolling hospital bed (`play/src/chapter5-sets.js`, lines 127 and 137 to 140).

### Hair and face

* **No portrait exists** (`design/chapter5/pictures.md`, line 95: "Portraits of Ines, Marit and the porters. They have only their names.").
* From `play/src/chapter5-sets.js`, lines 137 to 140 (`inesHead`): dark brown to near black hair in a plait (`#2c1d18`), warm brown skin (`#a86f4c`), eyes open and blinking shut calmly.

### Clothes scene by scene and footwear

* **Chapter 5, `maternity-corridor` (visit 1):** only her head, plait, and two bare hands resting on top of the slate blue hospital blanket (`#8fa7ad`) over white pillows (`#f4f0e2`) and sheets (`#ece7d6`) are seen (`design/chapter5/plan.md`, line 254; `play/src/chapter5-sets.js`, lines 134 to 140). Neither gown nor feet are ever visible.

### What she carries, and when

* Nothing.

### How she stands and moves

* Does not stand; lies propped up on pillows breathing steadily as Sunniva and Berit roll her bed along the corridor (`chapter5.ink`, lines 54 to 82; `chapter5-sets.js`, line 134). Calm, wryly amused ("Is this a bad time?", `chapter5.ink`, line 62).

### Where the sources disagree

* None. All sources agree only her head, plait, and hands above the blanket are seen (`design/chapter5/plan.md`, line 254; `chapter5-people.js`, line 5; `chapter5-sets.js`, line 137).

### What no source says (ask the developer)

* Whether a modelled upper torso or hospital gown collar is needed if the camera ever comes nearer to the bed, and her approximate age.

## Marit

### Age, build, and height beside Berit

* Second midwife seen briefly inside the far ward doorway in chapter five (`story/chapter5.ink`, lines 81 to 82; `play/src/chapter5-people.js`, line 4). Age not stated.
* Height beside Berit: `scale: 0.99` (`play/src/chapter5-people.js`, line 24; about `1.66 m`, almost Berit's height), `bulk: 1.05`.

### Hair and face

* **No portrait exists** (`design/chapter5/pictures.md`, line 95).
* From `play/src/chapter5-people.js`, line 24: medium warm brown skin (`#a8775a`), dark brown to near black hair (`#2a2220`) pinned up in a grip (`hair: 'grip'`).

### Clothes scene by scene and footwear

* **Chapter 5, `maternity-corridor` (visit 1, inside far double doorway):** sage green hospital midwife uniform top (`#5b8473`), matching green trousers (`#4f7568`), pale cream white hospital clogs (`#e6e0cf`), no coat (`chapter5-people.js`, line 24).

### What she carries, and when

* Takes hold of the rolling hospital bed from inside the doorway (`chapter5.ink`, line 81; `chapter5.js`, lines 127 and 135).

### How she stands and moves

* Appears for a few seconds inside the open double door, receives the bed smoothly, and steps back out of sight (`chapter5.js`, lines 127 and 135).

### Where the sources disagree

* **Clogs flag:** `play/src/chapter5-people.js`, line 24, gives Marit `shoe: '#e6e0cf'` (cream white clogs) AND sets `sock: 1` (copied from the porter outfit). On a midwife on duty in a hospital ward, they should be **white clogs**, matching Sunniva.

### What no source says (ask the developer)

* Age, face details, and whether she also wears a fob watch and pen on her green midwife tunic.

## The old man with the cake box and the tram terminus crowd

### Age, build, and height beside Berit

* Seen in chapter two on `tram-terminus` (`story/chapter2.ink`, lines 214 and 220 to 254; `design/chapter2/pictures.md`, line 105; `play/src/chapter2-people.js`, lines 49 to 51).
* About twenty five commuters on screen at once (forty mentioned in ink, `chapter2.ink`, line 214; `design/chapter2/pictures.md`, line 43).
* Exact ages not stated (the old man has silver white hair `#d4d0c7`). Builds vary across `bulk: 0.95` to `1.23` (`chapter2-people.js`, line 50). No fixed height numbers beside Berit are declared for `passer` or `OLD_MAN` in `chapter2-people.js`.

### Hair and faces

* **No portraits exist** (`design/chapter2/pictures.md`, line 105).
* **Old man (`OLD_MAN`, `chapter2-people.js`, line 51):** white grey hair (`#d4d0c7`), skin `#cfa184`.
* **Crowd (`passer(i)`, `chapter2-people.js`, lines 49 to 50):** mixed skin tones (`#d9b69a`, `#b58468`, `#cfa184`, `#7f5946`, `#e0bfa6`), mixed hair colours (`#2d2521`, `#654a36`, `#9e9b94`, `#7c563a`, `#211d1c`), some wearing hair in a grip.

### Clothes scene by scene and footwear

* **Chapter 2, `tram-terminus`:** all wear muted cool winter raincoats (`COATS`: slate, dark grey, olive grey, muted taupe, `#3c414a` to `#60615d`, deliberately subdued so Berit's warm plum coat stands out, `chapter2-people.js`, lines 48 to 50), dark trousers (`#31363e`), and dark shoes (`#252324`), some with soft muted winter hats (`HATS`).
* **Old man (`OLD_MAN`, `chapter2-people.js`, line 51):** muted brown grey winter coat (`#655a4c`), darker brown grey soft hat (`#4d443c`), dark trousers (`#31363e`), dark shoes (`#252324`).

### What they carry, and when

* **Old man:** carries a white tied cake box in both hands (`cake: 1`, `chapter2-people.js`, line 51; `chapter2.ink`, lines 238 to 239).
* **Crowd:** roughly half carry muted everyday bags (`BAGS`: brown, olive grey, or slate blue, `chapter2-people.js`, line 49).

### How they stand and move

* Hurrying off one tram across the wet paving to catch the last tram on the far side, parting smoothly around obstacles without crashing (`chapter2.ink`, lines 214 and 220 to 254). The old man moves steadily while keeping his cake box level.

### Where the sources disagree

* **Crowd headcount:** `chapter2.ink`, line 214, says "Forty people", while `design/chapter2/pictures.md`, line 43, plans for about twenty five people on screen at once. That is normal staging compression rather than a visual clash.

### What no source says (ask the developer)

* Exact heights of the old man and commuters beside Berit, and whether background crowd commuters will become modelled bodies or stay simpler silhouettes.

## The five life class pupils

### Age, build, and height beside Berit

* Seen from behind at wooden easels alongside Mags in chapter six, `life-class` (`story/chapter6.ink`, line 28; `play/src/chapter6-people.js`, lines 4 and 22 to 26). No ages stated.
* Heights beside Berit (`chapter6-people.js`, line 26):
  * **Pupil 1:** `scale: 1.0` (`1.68 m`), `bulk: 1.2`.
  * **Pupil 2:** `scale: 1.0` (`1.68 m`), `bulk: 1.05`.
  * **Pupil 3:** `scale: 1.04` (about `1.75 m`), `bulk: 1.05`.
  * **Pupil 4:** `scale: 1.0` (`1.68 m`), `bulk: 1.05`.
  * **Pupil 5:** `scale: 1.03` (about `1.73 m`), `bulk: 1.25`.

### Hair and faces

* **No portraits exist** (`design/chapter6/pictures.md`, line 99). Seen mainly from behind:
  * **Pupil 1:** short dark brown hair (`#3c2c22`), skin `#cfa184`.
  * **Pupil 2:** pale grey blonde hair (`#b9b1a2`) in a grip, fair skin (`#e0bfa6`).
  * **Pupil 3:** short near black hair (`#26201d`), medium dark brown skin (`#7f5946`).
  * **Pupil 4:** warm reddish brown hair (`#7a4a2c`) in a grip, skin `#cfa184`.
  * **Pupil 5:** short mid grey hair (`#8f8a82`), skin `#cfa184`.

### Clothes scene by scene and footwear

* **Chapter 6, `life-class`:** ordinary muted evening jumpers or tops (olive green `#6f7f6a`, terracotta brown `#8a5a4c`, slate blue `#4d5f78`, ochre `#a58d5e`, muted plum grey `#5d5566`), dark slate trousers (`#3a404a`), dark shoes (`#2c2826`), coats off (`coat: 0`) (`chapter6-people.js`, lines 22 and 26).

### What they carry, and when

* Pencils and drawing paper clipped to wooden easel boards (`chapter6.ink`, lines 28 and 34).

### How they stand and move

* Seated at easels drawing Hedda quietly until half past eight, then packing up (`chapter6.ink`, lines 28 and 65).

### Where the sources disagree

* None.

### What no source says (ask the developer)

* Whether the pupils ever turn their faces towards the camera or remain strictly back views at easels.

## The six band musicians and the theatre audience

### Age, build, and height beside Berit

* Seen or implied only in chapter eight (unbuilt in code): six amplified musicians playing beside Ruth (`story/bible.md`, lines 21 and 64; `story/chapter8.ink`, line 445: "Ruth at an electric organ at the side, with six musicians behind her in the dark") and an audience of three hundred in `weighhouse-lobby` (`chapter8.ink`, line 1036). No ages, builds, or heights are specified anywhere.

### Hair and faces

* **No portraits exist** and no faces are described in any source.

### Clothes scene by scene and footwear

* **Six musicians (`weighhouse-stage` Friday 5 p.m. and performance):** placed behind Ruth in the dark at the side of the stage (`chapter8.ink`, line 445); no clothes or footwear are specified in ink or plans.
* **Three hundred audience members (`weighhouse-lobby`, Friday 9:10 p.m.):** explicitly **in their socks** (`chapter8.ink`, line 1036: "Three hundred people in socks are still looking for their own shoes on the big scale"), having left six hundred wooden shoes on the lobby scale (`chapter8.ink`, lines 672 and 1249). Winter coats and everyday clothes are implied by the freezing February or winter night (`chapter8.ink`, line 1241), with no palette specified.

### What they carry, and when

* The seven amplified players (Ruth plus six musicians) comprise two electric organs, one reed player on clarinet and bass clarinet, French horn, viola, marimba, and a wordless woman's voice (`story/bible.md`, line 64). Audience members pick up their wooden pattens from the big scale in the lobby (`chapter8.ink`, line 1036).

### How they stand and move

* Musicians sit or stand at instruments behind Ruth; audience members mill around the big scale in socks looking for their shoes and talking about their feet (`chapter8.ink`, lines 1036 and 1253).

### Where the sources disagree

* None (not yet built in code).

### What no source says (ask the developer)

* Whether the six musicians behind Ruth in the dark on stage (`chapter8.ink`, line 445) are visible modelled figures or left in shadow, and how many distinct audience figures are needed in `weighhouse-lobby` beside the child from the tram.

## Who needs a portrait that has none

### Principal people with finished portrait briefs (portraits needed now)

1. **Hedda Brill** (`play/art/portraits/hedda.webp` missing; brief ready in `design/chapter6/pictures.md`, line 60).
2. **Ruth Ebeling** (`play/art/portraits/ruth.webp` missing; brief ready in `design/chapter6/pictures.md`, line 70).
3. **Emeric Dahl** (`play/art/portraits/emeric.webp` missing; brief ready in `design/chapter7/pictures.md`, line 53).
4. **Emil** (`play/art/portraits/emil.webp` missing; brief ready in `design/chapter8/pictures.md`, line 76).

### Recurring and minor seen people without portraits (marked optional or not needed in briefs)

* **Mags, Oskar, and Wen:** recurring across chapters two, five, six, seven, and eight (`design/chapter6/pictures.md`, line 102, notes Mags has the most to say and portraits are optional "unless you want the porters to have faces"). If modellers are going to sculpt distinct heads for them, small reference portraits or face sheets for Oskar, Mags, and Wen would prevent guessing.
* **Bruno** (`design/chapter4/pictures.md`, line 87: not needed; one line description given), **the child on the tram** (`design/chapter8/pictures.md`, line 88: not needed), **Ines and Marit** (`design/chapter5/pictures.md`, line 95: not needed), **unnamed porters 1 to 5**, **the old man and crowd**, **life class pupils 1 to 5**, and **musicians and audience**: none has a portrait or brief.

## The five disagreements that matter most

1. **Berit's footwear and coat across chapters two, five, six, seven, and eight.**
   On `weighhouse-stage`, `play/src/rooms.js`, line 38, and `play/src/world.js`, line 110, put Berit in off white rehearsal clothes with bare feet, whereas `story/chapter8.ink`, lines 30, 527 to 529, 1052, and 1241, repeatedly puts Berit and the company in socks (and leaves her Friday performance costume unspecified). Meanwhile `play/src/chapter5.js`, lines 68 and 164, leaves Berit barefoot and coatless walking out of the hospital at 6 a.m.; `play/src/chapter6.js`, line 150, forces her coat off even arriving out of Friday night rain; and `play/src/chapter7.js`, line 153, forces her coat on inside the warm lock cabin.
2. **Odile's height, build, and grey felt hat.**
   `play/art/portraits/odile.webp` and `design/chapter5/pictures.md`, lines 70 and 72, make Odile thin, long boned, longer than Pell, and bare headed with loose short white hair ("a plain grey felt hat lies in her lap or is not seen"). `design/chapter5/plan.md`, line 254, and `play/src/chapter5-people.js`, lines 3, 18, 23, and 41 to 43, instead make her small (`scale: 0.92`, shorter than Pell's `0.97`), give her a bun, and put a grey felt hat on her head. **The portrait wins** for her bare white hair and long boned face, and the portrait brief wins for her longer build beside Pell.
3. **Noor's leather work gloves and chapter four bare feet.**
   `play/art/portraits/noor.webp` and `design/chapter3/pictures.md`, line 38, show thick tan leather gloves tucked under a left shoulder strap, and `story/chapter3.ink`, line 290, states "She takes her gloves off, and has a look at her hands." Yet modelled Noor (`play/src/modelled/model.js`, lines 68 to 74; `design/review/modelled-body/in-the-game/hat.jpg`) has bare hands throughout and no gloves on her shoulder. In chapter four's `school-hall`, `play/src/modelled/four.js`, line 26, sets Noor barefoot from the first frame, whereas `play/src/chapter4-people.js`, line 89, and `story/chapter4.ink`, line 270, keep her boots on until Bruno calls "Shoes off in the hall!".
4. **Piet's classroom shoes, remembered beard, and height beside Oskar.**
   Modelled Piet (`play/src/modelled/four.js`, line 25; `design/review/modelled-four/chapter-four-whole-modelled.jpg`) is barefoot from the start of both `piet-classroom` and `school-hall`, whereas `play/src/chapter4-people.js`, line 89, keeps him shod until Bruno's line in the hall (because `pietBare` is never set in `chapter4.js`), and `design/chapter4/pictures.md`, line 38, specifies "barefoot from the first round on". In addition, remembered Piet in `play/src/company.js`, line 46, has a beard (`beard: true`, `scale: 1.1`), clashing with "No beard" in `piet.webp` and `design/chapter4/pictures.md`, line 36, while Oskar's `scale: 1.15` (`chapter2-people.js`, line 39) makes Oskar taller than Piet (`1.143`, `1.92 m`), whom `design/chapter4/pictures.md`, line 38, calls "the tallest of all".
5. **Reused outfits breaking scene logic for the porters, Casimir, and Sunniva.**
   `play/src/chapter5-people.js`, line 25, and `play/src/chapter6-people.js`, line 27, reuse `PEOPLE2` unchanged, leaving all six porters in socks on the hospital floor during their 6 a.m. shift and leaving Mags in her hospital tunic and socks at a Friday evening art class. `play/src/chapter6.js`, line 170, spawns barefoot coatless `Casimir` instead of `CasimirOut`, directly contradicting `story/chapter6.ink`, line 418 ("Casimir against the wall with his coat on"). And `play/src/chapter5.js`, lines 68 and 257, leaves Sunniva barefoot when coming down off shift at 6 a.m. and walking to the front door, while `chapter5-people.js`, line 2, gives her age as 55 against 51 in `bible.md`, line 275, and `design/chapter5/pictures.md`, line 60.
