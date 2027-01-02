# Chapter eight held against the standard of chapters three to five

Files read: `story/chapter3.ink`, `story/chapter4.ink`, `story/chapter5.ink`, `story/chapter7.ink`, `story/chapter8.ink`, `design/chapter3/words.md`, `design/chapter4/words.md`, `design/chapter5/words.md`, `design/chapter8/words.md`, `design/chapter8/dialogue-read-gemini.md`, `design/chapter8/plan.md`, `design/chapter8/pictures.md`, `design/chapter8/music-request.md`, and `play-src/chapter8*.js`.

Not found in the workspace: `story/chapter1.ink`, `story/chapter2.ink`, `story/chapter6.ink`, `story/bible.md`, and `story/state.ink`. Nothing originating in chapters one, two, or six is counted as unintroduced unless `design/chapter8/dialogue-read-gemini.md` already confirmed its absence across chapters one to seven.

Note on `design/chapter8/words.md`: line 449 still reads `The lobby, at ten past nine. High water.` while `story/chapter8.ink` line 1036 has been updated to `The lobby, at half past eight. Nearly high water.`. All line numbers below are from `story/chapter8.ink` unless another file is named.

### Still open from `design/chapter8/dialogue-read-gemini.md`

Most of the 54 line mends from the earlier read are now in `story/chapter8.ink` and are not repeated here. Still open:
- `inward-left` (`sit_down`, line 938): still plays the 50-second `add` round (`inward-night`) with `inward-solo` music beside a nearly blind woman, stalling her present-tense answer (lines 942–950).
- `friday`, line 473: still calls `"Five, six, seven, eight."` into an uncounted `add` round (`inward-all`).
- `back_stairs`, line 229: `"in my coat"` was added, but the line still ignores Odile's `"Where did you get that?"` (line 227).
- `who_says`, line 146 & `back_stairs`, line 269: still calls it `"the third landing"` against the single-flight drawing (`pictures.md` line 40; `play-src/chapter8-sets.js` lines 44–45), with no account of how wheelchair-bound Odile got up there.
- `asks`, line 390: `BREATH: and we only have to watch` still leaks `# aim:` onto a dark stage with no mirror.
- `alone`, line 334 (`inward-open`): `play-src/chapter8-phrase.js` line 25 still climbs `[1, 2, 3, 4, 5]` right before `inward` (line 357) climbs the same five passes again.
- `noor_piet` (lines 603, 611) & `night` (lines 791, 803): Mooring both-Remade still splits `chapter4.ink` line 493's single shared rope into two `"my rope"` props.
- `night`, Left sections (lines 728, 762, 789, 801, 829, 852, 876): still demand unprompted chapter keys over empty lights.
- `night`, lines 831 & 844 (`ebb == "remake"`): still says Sunniva `"walks you on"` (clashing with `play-src/chapter8-night.js` line 136 `'Walk on with → when you like.'`) and cuts her back off stage without a player walk.
- `flood`, lines 985 & 993: still breaks on all-Leave (`c08_lefts == 7`) and Restore (`inward == "restore"`, Berit still mid-stage), and `play-src/chapter8-night.js` line 140 shows Oskar is not in `ORDER` at all.
- `flood`, lines 995–1001: Oskar and Ruth still talk aloud across the live stage before `"Curtain, Pell."` (line 1022).
- `friday` / `flood`: the Flood is still never rehearsed between Sunday (line 101) and Friday night.
- `the_half`, line 522 (`credit == "company"`): still prints ten names (`play-src/chapter8-words.js` line 7), omitting Pell and all six porters after `"Put everybody in."` (line 258).
- `wing`, line 697: Pell's `"You've said that to seven people."` still ignores `emeric == "angry"` or `"quiet"` (`chapter7.ink` lines 556–566).
- `asks`, line 387 (`inward-again` on Friday): Mags speaks as if dancing again with Berit (`"Good. I was pointing at a radiator."`), while `play-src/chapter8.js` line 137 puts everyone at the wall and `play-src/chapter8-phrase.js` line 28 has no `ring: 1`.
- `bark_dressing_rooms`, lines 1168–1172: Mags's `"In or out, love."` vs `"Shut the door, love."` on `inward == "leave"` remains opaque.
- Note on `bark_own_street`, line 1241 (`not in socks`): dropped as a fault; `lobby` lines 1036 and 1052 leave everyone in socks and `play-src/chapter8.js` line 181 keeps `o.shoes = 0` until `dry-step`.

---

## 1. Scene by scene

- **`who_says` (lines 27–150):** Noor is sure they did the piece that night and Piet is sure they didn't (lines 91–117), and **nothing settles it** — Berit declares `"I do."` (though Wen's sum on the back of a hand, lines 77–89, settles Ruth's timing). Then Hedda and Sunniva are sure Berit has her solo (lines 119–130), and her hands opening and shutting with nothing coming (`line 124`) settle that she doesn't.
- **`back_stairs` (lines 153–274):** Berit is sure she cannot start her solo unless Odile tells her what comes first, while Odile is sure she can if she waits by the bathroom door (lines 204–223); Berit's body moving behind shut eyes and the sound of her sleeves (`inward-stairs`, lines 215–219) settle it. On the letter (lines 229–243), Berit was sure Odile didn't need an unseen dancer and Odile says the opposite, which **nothing settles** beyond Odile's word.
- **`alone` (lines 277–365):** Berit asks why her knee hurt if nothing was wrong and KNEE says it only kept up her opening-night lie (lines 296–326); **nothing settles it** here (chapter five already settled it; the knee staying quietly folded confirms it). For the rest of the knot (lines 334–363), **nobody disagrees** — Berit's own arm, head turn, and return to one supply the solo's shape.
- **`asks` (lines 369–402):** **Nobody disagrees.** (Repeat-dance loop.)
- **`inward_decision` (lines 405–439):** Berit decides alone against her own body voices' doubts (Restore: BREATH says it only worked unseen; Leave: SPINE says nobody will see it; Remake: SPINE says it will look too small, lines 408–433), and **nothing settles it** here — unlike chapters three to five, no preview dance follows.
- **`friday` (lines 442–496):** **Nobody disagrees** (Casimir questions teaching on show day and Mags worries about doing it wrong, lines 452–470; on Restore-Holding/Leave-Solo, Emeric challenges Berit's promise, lines 485–491, answered only in talk; Oskar asks Ruth for a tune, lines 493–495, left open until `flood`).
- **`the_half` (lines 499–663):** Berit insists to Emil she isn't nervous while asking for her other sock (lines 525–529), and **the sock already in her own hand** settles it. At the six dressing-room doors (lines 564–663), **nobody disagrees**, except Noor and Piet each pushing the first cup of tea on the other (lines 613–615), which **nothing settles**.
- **`wing` (lines 666–714):** **Nobody disagrees** (Pell confesses unprompted that the rubbed-out word was Berit's bare foot, lines 681–693; on the `"It wasn't your fault"` branch, Berit absolves her and Pell resists, lines 695–704, and **nothing settles it** until the curtain stays up in `flood`).
- **`night` (lines 718–883):** **Nobody disagrees** across the seven sections — the stage plays back what earlier chapters already settled (with two brief wing contradictions: Odile answering Casimir's `"Nobody noticed."` on left Herring, lines 776–777, and Berit answering Odile's `"Somebody's late."` on left Piet, lines 818–819, both settled only in talk).
- **`solo` (lines 886–977):** **Nobody disagrees** inside the scene; the green cue lamp (line 898) and the chosen solo (her left foot over the seam on Restore, line 914; the curtains rising and the quiet house on Remake, lines 957 and 974; sitting beside Odile on Leave, lines 938–950) settle the doubts from `inward_decision`.
- **`flood` (lines 980–1029):** **Nobody disagrees** on stage; the overlapping backwards **Flood itself** (lines 985–1001) settles Friday's tune question against Ruth, and **the eighth pair being half a size too small** (line 1018) plus **the curtain landing with no foot under it** (line 1025) settle the night's physical threads.
- **`lobby` (lines 1032–1067):** Odile tries to stop at `"It's had its night."` (line 1050), and **the company standing still in their socks waiting** (line 1052) settles it and draws out `"Ten o'clock tomorrow."` (line 1054). On the `"Yes."` branch (lines 1041–1043), the child assumes the last dancer was late and Berit says she started without them — settled in words only.
- **`home` (lines 1070–1102):** **Nobody disagrees.** **The size-thirty-eight pattens on the dry step pointing home** (line 1077) settle Emil's `"Nothing."` from `lobby`, and leaving the eighth pair on the step (line 1082) closes the game.

---

## 2. Does eight stand beside three to five, and does it end the whole?

**Stand beside three to five: No. End the whole: Yes.**

Chapters three to five build almost every scene out of two people sure of opposite things settled by a physical thing; chapter eight reaches that level only in flashes (the bathroom door, the sock in her hand, the socks in the lobby) and elsewhere settles for roll-calls, fact runs, and performance lines that pre-narrate or contradict what is on the screen (`inward-all`, `inward-restored`, `inward-left`, `flood`).
Its ear for character and unannounced comedy still belongs to the same book, especially with Odile, KNEE, and Emil, so the drop is structural rather than tonal.
Even with those seams open, it genuinely ends the whole: `"I do."`, KNEE's truce, deciding alone, `"Curtain, Pell."`, `"Ten o'clock tomorrow."`, and the dry step with the eighth pair close every thread without once explaining what the dance means.

---

## 3. The ten worst lines, worst first

### 1. Line 938 (`solo` / `sit_down`)
- **As it stands:** `- Odile: What's happening? # dance: inward-left memory=1 at=solo-place # music: inward-solo # learn: inward-night kind=add with=odile at=odile-chair # aim: Tell Odile the solo, with your hands. It doesn't start till you do.`
- **Standard broken:** Every line follows from the one before, and nobody says what both can see / physical truth. Odile asks a direct question, and 50 seconds of silent hand-dancing to full `inward-solo` music sit beside a nearly blind woman before Berit finally answers in present tense on line 942 (`"There's a woman folded up on the floor."`) after the solo is already over.
- **Rewrite:** `- Odile: What's happening? # dance: inward-left memory=1 at=solo-place # music: off # aim: Tell Odile what is in the light.` *(Hold a key or advance through lines 942–950 over the silent empty light instead of playing `inward-night`.)*

### 2. Line 477 (`friday`)
- **As it stands:** `- Thirteen people are pointing at the second curtain. Then thirteen heads come round to the front.`
- **Standard broken:** Nobody says what both of them can see — and it contradicts the screen. In `play-src/chapter8-phrase.js` line 27, `inward-all` runs `passes: UP` and ends on pass `1` (`frame8(6) = 3671`), so all thirteen are frozen nearly folded with forearms on the floor, not pointing or turning their heads.
- **Rewrite (ending `inward-all` at the climb peak `[1, 2, 3, 4, 5]`, frame `3904`, as argued in 6a):** `- Thirteen heads have come round from the second curtain, and everybody is looking out at the empty seats.` *(See 6a for the `UP`-kept alternative and the `HELD8` note.)*

### 3. Line 927 (`solo` / `go_on`)
- **As it stands:** `- Your left arm doesn't get as high as it used to. It stays there all the same.`
- **Standard broken:** Every line follows from the one before / nobody says what both can see. In `play-src/chapter8-phrase.js` line 29, `inward-night` runs `passes: UP` and ends at frame `3671`, where `HELD8` (`play-src/chapter8.js` line 115) freezes Berit nearly folded with both forearms on the floor; her left arm is not up and is not staying there.
- **Rewrite:** `- At the top your left arm didn't get as high as it used to. Now you're back down to one, folded in the light.`

### 4. Line 993 (`flood`)
- **As it stands:** `Odile says who's landing, under her breath. She gets one of them wrong. It's Oskar. # beat`
- **Standard broken:** Nothing is used before it is introduced, and screen truth. In `play-src/chapter8-night.js` line 140 (`ORDER`), Oskar never dances or lands in the Flood on any branch; on all-Leave (`c08_lefts == 7`) nobody lands at all; and on Restore (`inward == "restore"`), Berit is still sitting mid-stage six metres from Odile and cannot hear her under her breath.
- **Rewrite:** `{ c08_lefts == 7: Nobody lands. Only the lights go home across the boards. # beat | Odile's head turns with each landing, counting them home, and only once she gets a foot wrong. # beat }`

### 5. Line 473 (`friday`)
- **As it stands:** `Berit: One more each time. Five, six, seven, eight. # act: all-fold # learn: inward-all kind=add writes=sure_inward most=0.9 with=wen at=bare-stage # aim: Teach everybody your solo. They start when you start. One more each time.`
- **Standard broken:** Nothing is used before it is introduced, clipped to a telegram, and every line follows from the one before. `"One more each time."` gives thirteen people who have never danced the solo no usable rule, and calling `"Five, six, seven, eight."` contradicts an uncounted `add` round where everybody freezes in silence until the player's first key (`line 1337`; `play-src/chapter8-phrase.js` line 140).
- **Rewrite:** `Berit: Watch me, and start from the fold each time with one thing more. Don't wait for a count. # act: all-fold # learn: inward-all kind=add writes=sure_inward most=0.9 with=wen at=bare-stage # aim: Teach everybody your solo. They start when you start. One more each time.`

### 6. Line 344 (`alone`)
- **As it stands:** `Berit: I look at where I was. And then I look at them.`
- **Standard broken:** Nobody says what both of them can see (and breaks line 13's own rule: nobody says what the dance means). Lines 338–342 have just shown and stated her hand pointing at the second curtain (`HANDS: That's where we were.`) and her head turning to the six hundred seats; announcing the metaphor aloud to an empty theatre double-tells it and creates a four-line run of pose-facts.
- **Rewrite:** `Berit: It stops there. I'd forgotten it stops there.`

### 7. Line 163 (`back_stairs`)
- **As it stands:** `Berit: You didn't make my solo. You saw it. That's what you told me, and then the doors shut.`
- **Standard broken:** Nobody says what both of them can see (or already know), and every line follows from the one before. Coming straight after Odile's `"I know it squeaks. I paid for it."` (line 161), it drops the stairs cold and recites Odile's own words back to her, repeating Berit's identical recap from 23 lines earlier (`line 140`).
- **Rewrite:** `Berit: The lift shut on us before you finished.`

### 8. Line 799 (`night`, Restore Piet)
- **As it stands:** `Then Piet's in the air. # dance: mooring-piet-restored memory=0.1 at=bare-stage # learn: night-mooring-piet kind=night with=piet at=stage-right-wing # aim: Mooring, his half.`
- **Standard broken:** Nobody says what both of them can see (pre-narrating the dance) and clipped to a telegram. Piet's half begins with him walking on, folding onto the floor for four counts, waiting two counts after Noor's foot, and running; announcing him `"in the air"` before he even reaches the floor tells the climax early and contradicts the opening frames.
- **Rewrite:** `Piet comes on, folds down on the boards, and waits for Noor's foot. # dance: mooring-piet-restored memory=0.1 at=bare-stage # learn: night-mooring-piet kind=night with=piet at=stage-right-wing # aim: Mooring, his half.`

### 9. Line 791 (`night`, Remake Noor)
- **As it stands:** `Noor goes out on her rope, and drops it, and falls down twice by herself. # dance: mooring-noor-remade memory=0.1 at=bare-stage # learn: night-mooring-noor kind=night with=noor at=stage-right-wing # aim: Mooring, her half, on a rope.`
- **Standard broken:** Nobody says what both of them can see. Because `# dance:` and `# learn:` sit on this line, it narrates the entire dance — going out, dropping the rope, and both falls — before a single frame plays on stage. (The same fault hits line 789 on Leave Noor and line 827 on Restore Ebb.)
- **Rewrite:** `Noor picks up the far end of her rope, and takes it out across the boards. # dance: mooring-noor-remade memory=0.1 at=bare-stage # learn: night-mooring-noor kind=night with=noor at=stage-right-wing # aim: Mooring, her half, on a rope.`

### 10. Line 229 (`back_stairs`)
- **As it stands:** `Berit: I've got a letter for you, in my coat. It's twenty years late. # aim: Give Odile your letter.`
- **Standard broken:** Every line follows from the one before. On line 227 Odile turns Berit's question back on her (`"Where did you get that?"`), and Berit ignores it completely and switches subjects to the letter with no concession or hinge.
- **Rewrite:** `Berit: All right. Before I go looking, I've got a letter for you in my coat. Twenty years late. # aim: Give Odile your letter.`

*(Outside the story body, two optional barks also break "nothing clipped to a telegram": line 1243 `KNEE: Leave it. Home.` — out of KNEE's dry, conversational voice from chapters three to five — and line 1223 `EAR: Still yours.` — opaque on a second wrong key in `inward-night`.)*

---

## 4. Four or more lines of facts in a row, and things used before introduction

### Four or more lines of facts in a row
1. **`who_says`, lines 68–79 (through 89):** Six consecutive lines of arithmetic Q&A (`125 × 5 = 625`, `1..25..1 = 625`, Wen working it out on a hand), plus two more factual wrap-up lines on 87 and 89 right after EAR's one-liner.
2. **`who_says`, lines 140–146:** Four lines of plot logistics recapping chapter five's lift doors and routing Berit to Odile on the third landing of the back stairs.
3. **`back_stairs`, lines 169–177:** Five consecutive lines of place-setting and backstory (though Odile's dry humour on lines 171 and 175 keeps them lighter than the other blocks).
4. **`alone`, lines 338–344:** Four straight lines describing where Berit's arm and head are pointing, ending in Berit restating lines 338–342 aloud (`line 344`).
5. **`wing`, lines 681–691 (through 693):** Six lines of uninterrupted factual recap/confession from Pell about the rubbed-out foot and the curtain height (seven including line 693, which finally turns emotional).
6. **`night`, lines 738, 739, 751/753/755, and 760/762/764 (Restore Laying Out into any Herring):** Four uninterrupted factual lines with no choice or dance between them (and Odile's lines 738–739 give a present-tense play-by-play of Ambrose going down and getting up *after* `laying-out-restored` has already finished).
7. **`solo` (`go_on`, Restore) into `flood`, lines 927, 929, 931, and 985 (continuing on 988/990 and 993):** Four unbroken lines of stage narration before `flood` starts, and six across `flood` with zero dialogue between KNEE (line 917/919) and Oskar (line 996/999). *(Note also Restore Ebb into Restore Reeds, lines 827, 839, 850, 862: four straight narration lines with no speech, separated only by the two dances.)*

### Things used before they are introduced
- **Odile at the Weighhouse on Sunday and `"the third landing"` (`who_says`, lines 142 and 146; `back_stairs`, line 269):** In `chapter5.ink` (lines 461, 535, 639), Odile is 83, nearly blind, and wheeled by Oskar; nothing in chapters three to five, seven (or one to seven per `dialogue-read-gemini.md` line 406) sets up her presence here or how she climbed three flights, and `pictures.md` line 40 / `play-src/chapter8-sets.js` line 44 draw only one flight to a single landing.
- **Pell at the tram stop on opening night (`alone`, line 306):** `KNEE: You said I did. That night, to Pell, at the tram stop.` Never introduced in chapters three to five, seven (and confirmed absent from chapters one to seven in `dialogue-read-gemini.md` line 418; it existed only in `bible.md`, not found here).
- **The additive rule for the thirteen on stage (`friday`, line 473):** Berit calls `"One more each time."` to thirteen people who have never been told the solo restarts from the fold and adds one move per pass.
- **Oskar standing in as Noor's post (`night`, lines 787 and 789):** On `mooring_noor == "restore" && mooring_piet == "leave"` (line 787), nothing in chapters three, four, or eight — not even `noor_piet` (line 599) — ever tells the player Oskar is standing in for Piet. On `mooring_noor == "leave"` (line 789), Oskar's stand-in is mentioned only behind optional `door-noor-piet` (line 601), which players need not visit (`{c08_doors >= 3}`, line 549).
- **Piet's sandwiches in row D (`solo` / `stand_there`, line 974):** `chapter4.ink` line 448 introduced row D, not sandwiches. Sandwiches appear only behind optional `door-noor-piet` (line 609), so players who visit three other doors meet `"stopped eating a sandwich"` unintroduced.
- **The company knowing the backwards Flood (`flood`, line 985) and Ruth's hidden tune (`lines 995–1001`):** Ambrose introduces the idea of the Flood on line 101 (`"I'd forgotten that there was an end."`), and Oskar asks about a tune on line 493, but nothing explains how all thirteen learned the overlapping backwards finale without a rehearsal (and per `dialogue-read-gemini.md` line 442, nothing on the mandatory path of chapters one to seven ever hinted Ruth hid a tune across the seven sections).
- **Oskar landing in the Flood (`flood`, line 993):** Not merely unintroduced — `play-src/chapter8-night.js` line 140 (`ORDER`) omits Oskar from the Flood entirely.
- **Checked and not counted (chapters 1, 2, 6 not found):** Friday as show night (`line 113`), `"six hundred seats"` (`line 342`), `"the half"` (`line 532`, explained in optional bark `line 1181` and implied by `line 556`), Ruth, Hedda, Casimir, the marimba, the thirteenth shirt, the lobby scale, the tram child, and size thirty-eight pattens — chapters one, two, and six are **not found** in the workspace (and `dialogue-read-gemini.md` confirms most of these were set down there).

---

## 5. What should on no account be changed: the five best moments

1. **Odile on the back stairs (`back_stairs`, lines 183–223 and 272):** `"It went on for weeks. He had a lot of hair."`, `"I taught it to you as if I'd made it. You said that it felt quite natural."`, `"You'd do it like me, and I've seen me. ... Wait for the bathroom."`, Odile hearing the sleeves move, and `"She treads on the fourth step on purpose."` Sharp, unsentimental, funny without winking, and settled by Berit's body moving in the dark.
2. **KNEE's truce (`alone`, lines 296–331, aside from the unintroduced `"tram stop"` detail on 306):** `"I know. I was there."`, `"I was nearest. So I kept it up. Somebody had to."`, `"Twenty years. No holidays."`, `"Once. On the ferry. Nobody saw."`, `"It's warm, and it's only a knee."`, and `"You stay folded. I'll do the arms."` / `"I can do that."` Pays off five chapters cleanly and leads straight into `"Got you."` on line 919.
3. **Deciding alone and walking off in the dark (`inward_decision`, lines 408–437):** `"Nobody answers. There's only you."`, the exact cost of each branch (`"I know. They'll be looking."` / `"I'll come."`, `"Then nobody will ever have seen it."`, `"They'll never know how big it was."`), and `"You put the lamp out with your foot, and walk off in the dark, without counting the steps."` / `"EAR: Fourteen."`
4. **Waiting in socks for the other half (`lobby`, lines 1050–1056):** Odile trying to stop at `"Well. It's had its night."`, the whole company refusing to move in their socks until she gives them `"Ten o'clock tomorrow."`, and Sunniva's `"I'll set two alarms."` A textbook chapter-three-to-five moment where bodies settle it without a speech.
5. **Her street at high water (`home`, lines 1074–1100, set up by Emil's `"Nothing."` on lines 1059–1063 and his `"It's in your hand."` on line 529):** Size thirty-eight pattens waiting on the dry step pointing home, leaving the half-size-too-small eighth pair behind in case somebody is still out, the single closing voice line, and `"You go in."` Fifty-seven words, not one wasted.

---

## 6. Two open calls

### (a) After `inward-all` (`friday`, lines 472–483)

**What the code actually does:**
- `play-src/chapter8-phrase.js` line 20 defines `UP = [1, 2, 3, 4, 5, 4, 3, 2, 1]`, and line 27 sets `'inward-all': { passes: UP, pace: SUNG8, keys: 0, ring: 1, keeps: 1 }`.
- Because the ninth and last pass of `UP` is `1`, `this.to` is `6` (line 40) and `B.f` ends at `frame8(6) = 3671` (`play-src/chapter8-clip.js` line 11). At frame `3671` (`design/chapter8/plan.md` line 19), the dancer is still folded over crossed legs (leaning 57 degrees) with forearms on the floor and only the head slightly lifted (`0.25` to `0.45 m`).
- `play-src/chapter8.js` lines 115 (`HELD8`), 216 (`endBout`), and 222 hold Berit and all thirteen in `ringed8` frozen at `3671` across lines 477 and 479 (`"Thirteen people are pointing..."` and `"Who are we looking at?"`). Line 137 even sets a dead `w.look8 = 1` that nothing reads.
- **Pass math note:** ending `inward-all` literally *one* pass earlier (`[1, 2, 3, 4, 5, 4, 3, 2]`) still does **not** make lines 477–481 true — that stops on Five 2 (`frame8(11) = 3729`: back unrolled, arms lifted, still no pointing and no front look). To end with arms pointing at the curtain (Five 4, frames `3788–3845`) and heads coming round to the front (Five 5, frames `3846–3904`), `inward-all` must end at the top of the climb: `passes: [1, 2, 3, 4, 5]` (cutting the whole descending half of `UP` — four sub-passes earlier, matching the two-row `up` / `down` table in `plan.md` lines 56–57), which ends at `frame8(26) = 3904`. (Also fix `play-src/chapter8.js` line 216 so `B.auto` uses `frame8(B.to)` instead of hardcoding `3671`.)

**My view: end the dance at the top of the climb (`passes: [1, 2, 3, 4, 5]`, frame `3904`) so the words and stage image are true.**
1. `story/chapter8.ink` itself was written for the climb: line 472's comment says `pulses 1 to 25` and line 473's `# aim:` says only `One more each time.` (never `"and down again"`).
2. `"Oskar: Who are we looking at?"` / `"Berit: Whoever's come."` (lines 479–481) and Mags's `"I was pointing at a radiator."` (line 387) are the emotional payoff of Friday rehearsal, and they only work if thirteen people are actually facing out into six hundred empty seats — not folded over their shins.
3. Playing all nine passes (`UP`, 25 fives) on Wednesday (`inward`), Friday (`inward-all`), and Friday night (`inward-night`) repeats the full pyramid three times in quick succession. Stopping `inward-all` at `[1, 2, 3, 4, 5]` teaches all five moves, trims ten redundant fives, and saves the full up-and-down symmetry for Berit alone and the performance.

**Lines if the dance ends at the peak (`passes: [1, 2, 3, 4, 5]`, frame `3904`):**
*(Note: after `finish()`'s 1.3 s delay on `chapter8-phrase.js` line 110, all thirteen including lagging Oskar at `+0.52 s` have already reached `3904`, heads already turned front, so perfect tense is truer to the held frame than present progressive; update `HELD8` in `play-src/chapter8.js` line 115 if the opening of line 477 changes.)*
- **Line 473:** `Berit: Watch me, and start from the fold each time with one thing more. Don't wait for a count. # act: all-fold # learn: inward-all kind=add writes=sure_inward most=0.9 with=wen at=bare-stage # aim: Teach everybody your solo. They start when you start. One more each time.`
- **Line 477:** `- Thirteen heads have come round from the second curtain, and everybody is looking out at the empty seats.`
- **Line 479:** `Oskar: Who are we looking at?` *(keep)*
- **Line 481:** `Berit: Whoever's come.` *(keep)*
- **Line 483:** `Emeric: I only ever had the hand. # beat` *(keep)*

**Lines if `inward-all` keeps `passes: UP` (ending nearly folded at frame `3671`):**
*(Drop `keeps: 1` or adjust `HELD8` so they are held in / settle out of the final fold honestly.)*
- **Line 473:** `Berit: Watch me. One thing more each time, up to five, and then one less till we're back where we started. Don't wait for a count. # act: all-fold # learn: inward-all kind=add writes=sure_inward most=0.9 with=wen at=bare-stage # aim: Teach everybody your solo. They start when you start. Up to five, and down again.`
- **Line 477:** `- Thirteen people come back down to one with you, folded over their knees, and nobody lifts a head.`
- **Line 479:** `Oskar: In the middle there, when we looked round. Who were we looking at?`
- **Line 481:** `Berit: Whoever's come.` *(keep)*
- **Line 483:** `Emeric: I only ever had the hand. # beat` *(keep)*

---

### (b) The restored night solo (`solo` / `go_on`, lines 922–932)

**What the page says against what is seen:**
- `story/chapter8.ink` lines 927–931 say:
  - `927`: `- Your left arm doesn't get as high as it used to. It stays there all the same.`
  - `929`: `You look along the other one, at the second curtain. There's nobody behind it but an old lady in a coat.`
  - `931`: `Then you look round to the front, and they're all there. # beat`
- In `play-src/chapter8-phrase.js` line 29, `'inward-night'` uses `passes: UP` (`[1, 2, 3, 4, 5, 4, 3, 2, 1]`) with `keeps: 1` (active for `inward-restored` on line 48). When the ninth pass (`1`) ends, `B.f = frame8(6) = 3671`.
- `finish()` waits `2.2 s` (`chapter8-phrase.js` line 110) and `HELD8` (`chapter8.js` lines 115, 216, 222) keeps Berit frozen at frame `3671` across all three lines 927–931: **folded over her crossed legs, both forearms on the floor, head just lifted from `0.25` to `0.45 m`**. Neither arm is raised (left arm peaked four passes earlier in Pass 5, and `chapter8-phrase.js` line 44 plays raw `scale: 1` frames with no reduction on Berit's arm anyway); she is not pointing along her right arm at the curtain (Five 4, last seen in Pass 6); and her head is not turning from the curtain to the front (Five 5, last seen in Pass 5, roughly twenty seconds earlier).

**My view: the words must give way, not the dance.**
1. Unlike Friday rehearsal, the performance solo **cannot** drop the way down. The entire mystery and score rest on going up and coming all the way back down to one with nothing left over (`chapter7.ink` lines 517 and 521; `chapter8.ink` lines 74, 79, 357, 361, 922; `design/chapter8/music-request.md` lines 31 and 40). Cutting `4, 3, 2, 1` off the night itself would break Wen's 625 proof and leave the solo open instead of folded back into the posture out of which the Flood begins.
2. What IS seen at frame `3671` (`plan.md` line 19) is her head coming up out of the last fold (`0.25` to `0.45 m`), face lifting, nothing left over. Rewriting lines 927–931 around coming back down to one — putting the high left arm in past tense (`At the top`) and anchoring Odile and the house in her head lifting out of the final fold — keeps every emotional beat of lines 927–931 while making the screen and the page agree to the millimetre. (Update `HELD8` in `play-src/chapter8.js` line 115 to match the new line openings, or clear `keeps` on `inward-night` so she settles upright on the floor to look out.)

**Lines as I would have them (words give way, dance keeps `passes: UP`):**
- **Line 927:** `- At the top your left arm didn't get as high as it used to. Now you're back down to one, folded in the light.`
- **Line 929:** `Your head comes up. Behind the second curtain there's nobody left but an old lady in a coat.`
- **Line 931:** `And out in front, they're all there. # beat`

*(If, against this view, the dance were instead stopped at Pass 5 `[1, 2, 3, 4, 5]`, frame `3904`, lines 927–931 would still need past tense on 929–931 because `finish()`'s 2.2 s wait holds frame `3904` with the head already turned front:)*
- **Line 927:** `- Your left arm doesn't get as high as it used to. It stays there all the same.` *(keep)*
- **Line 929:** `When you looked along the other one, at the second curtain, there was nobody behind it but an old lady in a coat.`
- **Line 931:** `Now you're looking straight out at the front, and they're all there. # beat`
