# Chapter eight dialogue read, by Gemini (G19)

Read aloud against `repo/story/chapter8.ink` and `repo/story/chapter8-alone.ink` as they stand on main, against `story/bible.md`, `story/outline-eight.md`, `HANDOFF.md`, `design/chapter8/plan.md`, `design/chapter8/pictures.md`, `design/chapter8/words.md`, `design/chapter8/music-request.md`, and `story/chapter1.ink` to `chapter7.ink`. Every knot, choice, branch and `bark_` function was checked against G7's faults:

- **1:** a thing nobody would say there (what both speakers can see or already know, a stage direction or interface prompt in a mouth, a dance narrated before it is played, or someone speaking from a place they are not).
- **2:** a missing bridge (a cut that left an answer without its question, a subject change with no turn, a pronoun with no noun, or a payoff that assumes a branch the player did not take).
- **other:** a contradiction with the picture, the dance, the clock, an earlier chapter or another branch of chapter eight, a voice slip, or an untrue aside.

---

## The five worst places first

### 1. Stage (`who_says`): Sunniva rounds on Emeric when nobody said he saw her, branch three dances what Berit then says she hasn't got, and Casimir hears `"a hum"` nobody named (`who_says`, lines 39, 42, 47 to 49, 60 and 132)

Right on the opening page, the three branches leak across one another. On branch one (`"I did my solo that night."`, the default path in `words.md`), neither Berit nor Emeric mentions that Emeric saw her, yet on line 62 Sunniva turns on him out of nowhere (`"You saw that, Emeric, and you never told us?"`) (Fault 2). On branch two (`"You tell them, Emeric."`), `"In there"` on line 42 has no noun, and neither branch two nor branch three tells the room that her eyes were shut before line 130 (`"I had my eyes shut."`) (Fault 2). On branch three (`"Show them."`), line 47 has Berit smoothly performing the start of her solo (`"Your hand turns over. Then it does that again, and one thing more."`), which clashes seventy lines later with lines 124 and 126 (`"You stand there, and nothing comes."` / `"I haven't got it."`), while line 48 lets Noor jump from a silent turning hand straight to `"That's what you were humming!"` with no bridge naming the repeating pattern (Fault 2 and other). On line 60 Noor says `"In three colours."`, whereas `chapter4.ink` has white chalk on a blackboard and red and blue exercise books. Finally, on line 132 Noor says only `"I know what it sounds like."`, yet on line 138 Casimir sums it up as `"a hum"`, a word spoken in this room only on branch three (Fault 2).

**As it is:**

```ink
* [I did my solo that night. All of it. # say]
    ~ who_told = "berit"
    Ambrose: When?
    Berit: While you were waiting for it. Behind that curtain, very small, with my eyes shut.
* [You tell them, Emeric. # say]
    ~ who_told = "emeric"
    Emeric: She did her solo that night. In there, with one hand. I saw the hand.
    Ambrose: When?
    Emeric: While we were waiting for it.
* [Show them. Stand behind the second curtain, and put one hand out. # at: stage-right-wing # do: hold]
    ~ who_told = "shown"
    Your hand turns over. Then it does that again, and one thing more.
    Noor: That's what you were humming!
    Emeric: That's what she did, that night. All of it. We were waiting for it, and she was in there doing it.
```

*(And lines 58 to 62, and 132 to 138:)*

```ink
Piet: I drew diagrams!

Noor: He did. In three colours.

Sunniva: You saw that, Emeric, and you never told us? I've delivered two thousand babies because of that night!
```

```ink
Noor: I know what it sounds like.

Piet: I know what it looks like on your mouth.

Emeric: I've got one hand and one foot.

Casimir: So that's a hum, a mouth, a hand and a foot. Has nobody seen the whole thing?
```

**As I would have it:**

```ink
* [I did my solo that night. All of it. # say]
    ~ who_told = "berit"
    Ambrose: When?
    Berit: While you were waiting for it. Behind that curtain, very small, with my eyes shut. Emeric saw me from the floor.
* [You tell them, Emeric. # say]
    ~ who_told = "emeric"
    Emeric: She did her solo that night. Behind that curtain, eyes shut, with one hand. I saw it from the floor.
    Ambrose: When?
    Emeric: While we were waiting for it.
* [Show them. Stand behind the second curtain, and put one hand out. # at: stage-right-wing # do: hold]
    ~ who_told = "shown"
    You turn your wrist the way Emeric described it. One small move, then again with one more.
    Noor: One bit, then one more. That's what you were humming!
    Emeric: That's what she did, that night, with her eyes shut. All of it, while we were waiting.
```

*(And lines 58 to 62, and 132 to 138:)*

```ink
Piet: I drew diagrams!

Noor: He did. In red and blue.

Sunniva: You saw that, Emeric, and you never told us? I've delivered two thousand babies because of that night!
```

```ink
Noor: I know the hum of it.

Piet: I know what it looks like on your mouth.

Emeric: I've got one hand and one foot.

Casimir: So that's a hum, a mouth, a hand and a foot. Has nobody seen the whole thing?
```

---

### 2. Back stairs (`back_stairs`): Odile hears Berit skip a step she has not reached, asks where her own choreography put Berit, and Berit jumps to an unmentioned coat (`back_stairs`, lines 157, 219, 229 and 263)

The chapter's central reveal opens on a physical impossibility. Berit enters from the stage door on the ground floor and is still `"At the bottom, by the bathroom."` on line 169 (`pictures.md` line 40 puts the flight of wooden stairs rising up from the stone ground floor to Odile's landing). She does not climb the stairs until line 269 (`* [Go up and give her your arm.]`), yet Odile's opening line 157 says `"You still miss out the fourth step."`, as if Berit had just climbed past it (Fault 1 and other). Having Odile tell Berit to stay at the bottom or she will only miss out the fourth step keeps `"It squeaks."`, `"I paid for it."`, `"At the bottom, by the bathroom."` and line 272 (`"She treads on the fourth step on purpose."`) all physically true. Lower in the scene, line 219 (`"That was a sleeve. That was the other one."`) reads at a glance as if a nearly blind woman on a landing saw Berit's arms; adding `"I heard"` grounds it in her ear. Line 229 leaps straight from `"Where did you get that?"` to `"I've got a letter for you."` with no turn and no mention of the coat needed by `# at: coat` on line 233 (Fault 2). Finally, line 263 has the choreographer who staged *Inward* ask `"Where did you stand, that night?"` only so the player hears it (Fault 1); asking whether Berit kept the same wing turns it into a real question.

**As it is:**

```ink
Odile: That's you. You still miss out the fourth step. # scene: back-stairs # way: The back stairs, behind the stage. # aim: Find out where Odile saw your solo.

Berit: It squeaks.

Odile: I know it squeaks. I paid for it.
```

*(And lines 219 to 233, and 263 to 267:)*

```ink
- Odile: There. That was a sleeve. That was the other one.

Berit: And then it stops.

Odile: That's about when he used to come out.

Berit: So where do I get the rest of it?

Odile: Where did you get that? # beat

Berit: I've got a letter for you. It's twenty years late. # aim: Give Odile your letter.

Odile: Read it to me. I can't see it.

* [Read it out. # at: coat # do: hold]
```

```ink
- Odile: Where did you stand, that night?

Berit: On the right, behind the second curtain.

Odile: Put a chair there for me on Friday. I'd like to hear it from where you were. # aim: Help Odile down the stairs.
```

**As I would have it:**

```ink
Odile: That's you. Stay down there. Come up and you'll only miss out the fourth step. # scene: back-stairs # way: The back stairs, behind the stage. # aim: Find out where Odile saw your solo.

Berit: It squeaks.

Odile: I know it squeaks. I paid for it.
```

*(And lines 219 to 233, and 263 to 267:)*

```ink
- Odile: There. I heard a sleeve. And the other one.

Berit: And then it stops.

Odile: That's about when he used to come out.

Berit: So where do I get the rest of it?

Odile: Where did you get that? # beat

Berit: All right. I've got a letter for you in my coat, twenty years late. # aim: Give Odile your letter.

Odile: Read it to me. I can't see it.

* [Read it out. # at: coat # do: hold]
```

```ink
- Odile: Still the same wing as that night?

Berit: On the right, behind the second curtain.

Odile: Put a chair there for me on Friday. I'd like to hear it from where you were. # aim: Help Odile down the stairs.
```

---

### 3. Stage (`alone` and `friday`): sitting down to fold up with no bridge, asking EAR what chapter seven already answered, and calling `"Five, six, seven, eight."` into an uncounted `add` round (`alone`, lines 281 and 350; `friday`, lines 450 and 473)

Four distinct seams weaken the two solo-learning scenes. First, on Wednesday night Berit walks onto the bare stage and immediately chooses `* [Sit down in the middle, and fold up.]` (line 285): nothing in chapters one to seven, nor on the back stairs (where she danced standing up), has ever told the player that the solo starts folded on the floor where the Holding stops (Fault 2). Second, on line 350 Berit asks `"Ear? What was that little count, the one that finished?"` as if EAR had not already told her in `chapter7.ink` lines 507 and 517 (`"That's my little one. It went up. ... And it came back down, and it finished. I did say."`). Reframing the question to `"Who was keeping it?"` removes the repeat and lets `"You."` / `"I thought you knew."` land cleanly on chapter eight's own rule that nobody counts her in. Third, on Friday at five (line 450), `"Sit down, everybody, and fold up."` forgets seventy-nine-year-old Hedda (who needed a chair in chapter six) and Ambrose's replaced hip (especially on Leave or Remake). Fourth, on line 473 Berit launches thirteen people who have never seen the solo straight into `inward-all` with `"Five, six, seven, eight."` without telling them to watch and follow her one move more each time (Fault 2), and calling a count-in clashes with an `add` round whose `# aim:` and `off3` aside (line 1337) explicitly wait in silence until the player presses the first key.

**As it is:**

```ink
There's nobody in the building. You've checked twice. # scene: weighhouse-stage # way: Wednesday night, at half past eleven. Pell has lent you the key. # music: off # act: lamp-lit # aim: Find the rest of your solo.

SPINE: One is alone. One has been looking forward to it.

* [Sit down in the middle, and fold up. # at: bare-stage # do: sit]
```

*(And lines 350 to 357, and 450 to 473:)*

```ink
Berit: Ear? What was that little count, the one that finished?

EAR: You. # beat

EAR: I thought you knew.

EAR: One more each time. Then one less each time. I won't say it out loud. # learn: inward kind=add writes=sure_inward most=0.7 at=bare-stage # aim: Dance your whole solo. Go up, one more each time, and then come down again.
```

```ink
Berit: Sit down, everybody, and fold up. You've got as far as the Holding. I'd like you to have the next bit.
```

```ink
Berit: Five, six, seven, eight. # act: all-fold # learn: inward-all kind=add writes=sure_inward most=0.9 with=wen at=bare-stage # aim: Teach everybody your solo. They start when you start. One more each time.
```

**As I would have it:**

```ink
There's nobody in the building. You've checked twice. Start where the Holding stops. # scene: weighhouse-stage # way: Wednesday night, at half past eleven. Pell has lent you the key. # music: off # act: lamp-lit # aim: Find the rest of your solo.

SPINE: One is alone. One has been looking forward to it.

* [Sit down in the middle, and fold up. # at: bare-stage # do: sit]
```

*(And lines 350 to 357, and 450 to 473:)*

```ink
Berit: Ear? That little count that finished. Who was keeping it?

EAR: You. # beat

EAR: I thought you knew.

EAR: One more each time. Then one less each time. I won't say it out loud. # learn: inward kind=add writes=sure_inward most=0.7 at=bare-stage # aim: Dance your whole solo. Go up, one more each time, and then come down again.
```

```ink
Berit: Sit down, floor or chair, and fold up. You've got as far as the Holding. I'd like you to have the next bit.
```

```ink
Berit: Watch me, and follow along. One thing more each time, when I start. # act: all-fold # learn: inward-all kind=add writes=sure_inward most=0.9 with=wen at=bare-stage # aim: Teach everybody your solo. They start when you start. One more each time.
```

---

### 4. Wing and performance (`wing`, `night` and `solo`): `"it"` points at the lamp, dances are told before they are played, and `"The seven"` stand on stage while Piet sits in row D (`wing`, lines 704 and 707; `night`, lines 745, 746, 775, 787, 850, 852, 862, 876 and 878; `solo`, line 894)

In `wing`, on the `"Stand there with her, and look at the lamp."` branch, Pell's `"Tonight it stays up till you tell me."` (line 704) follows `"There's nothing the matter with it."` (the lamp), making `"it"` point to the lamp instead of the curtain (Fault 2). Three lines later, line 707 narrates the red lamp turning on before `# act: cue-red` on line 710 actually turns it on. Once the show begins, `# dance:` and `# learn:` sit on the opening line of each section, so lines 787, 850, 852 and 878 narrate the ends of Noor's falls, Hedda's raised hand and Emeric's head turn *before* the player dances or watches them (Fault 1). Meanwhile, line 745 (`"They're not putting them down."`) clashes three lines later with the eighth pair sitting on the cross; line 775 (`"He gets to thirteen."`) lost `"counting under his breath"` from chapter two (Fault 2); and line 876 (`"The seven stand along the wall."`) contradicts `mooring_piet == "leave"`, where Piet sits in row D with sandwiches until line 1006.

**As it is:**

```ink
* [Stand there with her, and look at the lamp. # at: cue-lamp # do: stand]
    ~ pell = "let_be"
    You both look at the lamp. There's nothing the matter with it. # beat
    Pell: Thank you.

- Pell: Tonight it stays up till you tell me.

Pell goes round to the desk, on the far side. Then the lamp over your head comes on, red. # act: pell-crosses # beat

Pell: Standing by? # act: cue-red # aim: Answer Pell.
```

*(And in `night` and `solo`:)*

```ink
    Noor leans out on {mooring_piet == "leave":Oskar|Piet}, and lets go, and falls down twice. She gets up twice. # dance: mooring-noor-restored memory=0.1 at=bare-stage # learn: night-mooring-noor kind=night with=noor at=stage-right-wing # aim: Mooring, her half.
```

```ink
    The wind comes for Hedda, five times. Then she puts up her left hand. # dance: reeds-restored memory=0.1 at=bare-stage # learn: night-reeds kind=night with=hedda at=stage-right-wing # aim: Reeds, with Hedda. Wait for the wind.
```

```ink
    It's still, and then it isn't, and nobody makes a sound until she says so.
```

```ink
    The music stops dead, and a light comes on over the bare boards. The seven stand along the wall. # dance: holding-left memory=1 at=bare-stage # learn: night-holding kind=night with=emeric at=stage-right-wing # aim: The Holding, by yourself. Don't let go of anything until the next thing's got it.
- else:
    Seven people run, and stop, and go down. The five goes round, and Emeric turns his head. # dance: holding-remade memory=0.1 at=bare-stage # learn: night-holding kind=night with=emeric at=stage-right-wing # aim: The Holding. Don't let go of anything until the next thing's got it.
```

```ink
- else:
    He looks straight at you. # beat
```

**As I would have it:**

```ink
* [Stand there with her, and look at the lamp. # at: cue-lamp # do: stand]
    ~ pell = "let_be"
    You both look at the lamp. There's nothing the matter with it. # beat
    Pell: Thank you.

- Pell: Tonight the curtain stays up till you tell me.

Pell goes round to the desk, on the far side. # act: pell-crosses # beat

Pell: Standing by? # act: cue-red # aim: Answer Pell.
```

*(And in `night` and `solo`:)*

```ink
    Noor takes {mooring_piet == "leave":Oskar|Piet} by the wrist, and leans out. # dance: mooring-noor-restored memory=0.1 at=bare-stage # learn: night-mooring-noor kind=night with=noor at=stage-right-wing # aim: Mooring, her half.
```

```ink
    Hedda stands beside her chair, waiting for the wind. # dance: reeds-restored memory=0.1 at=bare-stage # learn: night-reeds kind=night with=hedda at=stage-right-wing # aim: Reeds, with Hedda. Wait for the wind.
```

```ink
    Her left hand goes up. It's still, and then it isn't, and nobody makes a sound until she says so.
```

```ink
    The music stops dead, and a light comes on over the bare boards. Emeric and the porters stand along the wall. # dance: holding-left memory=1 at=bare-stage # learn: night-holding kind=night with=emeric at=stage-right-wing # aim: The Holding, by yourself. Don't let go of anything until the next thing's got it.
- else:
    Seven people run, and stop, and go down, and the five goes round. # dance: holding-remade memory=0.1 at=bare-stage # learn: night-holding kind=night with=emeric at=stage-right-wing # aim: The Holding. Don't let go of anything until the next thing's got it.
```

```ink
- else:
    Emeric turns his head, and looks straight at you. # beat
```

---

### 5. Flood and lobby (`flood` and `lobby`): `"nearly a tune"` over total silence, `"to get his"` without a noun, the tram child misquoting chapter one, and a tide still `"coming up"` after high water (`flood`, lines 999 and 1006; `lobby`, lines 1039 and 1059)

On line 999, if the player left five, six or all seven sections empty (`c08_lefts == 7`), the Flood is mostly or wholly silent, yet Oskar still says `"That's nearly a tune."` Turning his line into a question (`"Was there a tune in that?"`) holds for any number of missing parts from one to seven and calls back his Friday question (`"Ruth, is there a tune in this?"`, line 493). On line 1006, `"Piet climbs up out of row D, to get his."` places `"his"` three lines before `"shoes"` on line 1009, with no noun for 250 lines (Fault 2). In `lobby`, line 1039 (`"The shoes were for somebody who was late."`) assumes the player took the first branch on the tram in `chapter1.ink` lines 168 to 173; half of players chose `"I've forgotten. I'm on my way to ask a man."` and never said those words. Referring instead to `"The shoes you showed me on your knee."` (which happens on every chapter-one path, `chapter1.ink` line 164) works for both branches. Finally, on line 1059 Emil says `"The water's coming up."` at ten past nine, clashing with high water at nine (line 446) and EAR's `"It turned at nine. It's going out."` (line 1239).

**As it is:**

```ink
- else:
    Oskar: That's nearly a tune.
    Ruth: It's got some holes in it. You'll have to hum those.
}

~ c08_stage = "shoes"
{ mooring_piet == "leave":
    // NEW: act piet-climbs. He comes out of row D, up the steps at the front of the stage, with a sandwich in his pocket
    Piet climbs up out of row D, to get his. # act: piet-climbs
}
// NEW: act pairs-up. One after another, all seven pick up a pair and stand with it. Emeric waits by the last one
The seven pick up their shoes, one pair after another. Then there's only one pair left, and Emeric's standing next to it. # act: pairs-up # aim: Go and get your shoes.
```

*(And in `lobby`:)*

```ink
Child: You're the lady from the tram. The shoes were for somebody who was late. Did she come?
```

```ink
Emil: The water's coming up. I'm going on ahead. # act: emil-ahead # aim: Go home.
```

**As I would have it:**

```ink
- else:
    Oskar: Was there a tune in that?
    Ruth: It's got some holes in it. You'll have to hum those.
}

~ c08_stage = "shoes"
{ mooring_piet == "leave":
    // NEW: act piet-climbs. He comes out of row D, up the steps at the front of the stage, with a sandwich in his pocket
    Piet climbs up out of row D, to get his shoes. # act: piet-climbs
}
// NEW: act pairs-up. One after another, all seven pick up a pair and stand with it. Emeric waits by the last one
The seven pick up their shoes, one pair after another. Then there's only one pair left, and Emeric's standing next to it. # act: pairs-up # aim: Go and get your shoes.
```

*(And in `lobby`:)*

```ink
Child: You're the lady from the tram. The shoes you showed me on your knee. Did she come?
```

```ink
Emil: The water's up. I'm going on ahead. # act: emil-ahead # aim: Go home.
```

---

## Answers to the five questions

### (1) Does the ending earn itself?

**Yes, mostly, and at its best moments extraordinarily well.** The emotional core (Pell's confession, KNEE's peace, deciding alone, Odile's `"Ten o'clock tomorrow."`, and her own flooded street at ten) pays off patient groundwork laid from chapter one. Two parts arrive under-prepared: **the Flood** (with its hidden tune) and **Emil**, who had one unnamed line in chapter seven. Below is what chapters one to seven set down for each payoff, and where nothing did.

#### Odile's `"Here."` (`back_stairs`, lines 153 to 274)
- **What chapters one to seven set down:**
  - `chapter5.ink` lines 603 to 622: Odile supplies the missing half of her opening-night note (`"Take it inward."` / `"The way you do it when you're by yourself."`), says `"I didn't make that one. I saw it."` (line 617), Berit asks `"Where did you see it?"` (line 619), and the lift doors shut on Oskar's `"Sorry, it's shutting. Mind your fingers."` (line 622).
  - `chapter1.ink` line 108 and `chapter2.ink` line 83: Berit's old habit of standing at the back doing everyone's part with her fingers.
  - `chapter3.ink` line 215 (Noor's `"a little bit, and then the same bit and a bit more"`), `chapter4.ink` line 182 (Piet's `"one, and then one, two"`), `chapter6.ink` line 386 (Ruth's `"up to twenty-five, and down again to one"`), and `chapter7.ink` line 501 (Emeric's `"One small thing. Then the same thing, and one more."`): the additive pattern she accidentally invented while waiting.
  - `chapter5.ink` lines 501, 556 and 569: Odile's near-blindness and exact ear for landings and footsteps.
  - `chapter7.ink` lines 257 to 265: Berit's unsent letter (`"I can do it when nobody's looking, and I don't think that's what you need."`), which Odile answers directly on line 239 (`"It was exactly what I needed."`).
- **What nothing set down:**
  - **Nothing set down the back stairs, the fourth squeaking step, or the single bathroom Casimir hogged.** As a surprise location `"Here."` works fine, though Casimir's hair joke arrives fresh here.
  - **Nothing set down Odile's presence in the Weighhouse on Sunday or how an eighty-three-year-old woman pushed in a wheelchair in `chapter5.ink` (lines 416, 425, 601) climbed to the third landing alone.** Nor does the physical scene support her hearing Berit miss the fourth step before Berit climbs it (mended in the table).
- **Verdict:** **Earns itself on the emotional and mystery line.** It pays off chapter five's exact cut-off question and chapter seven's letter cleanly.

#### The solo relearned alone (`alone` and `inward_decision`, lines 277 to 440)
- **What chapters one to seven set down:**
  - `chapter1.ink` line 125 (`Pell: The middle was your solo. I'll ask for that last, and you can say no to my face.`).
  - `chapter1.ink` lines 744 to 770: EAR's `"little one, from that night"` that `"went up, and it came back down, and it finished."`, and her hands starting small (`One. / One, two. / One, two, three.`).
  - `chapter6.ink` lines 386 to 395 (Ruth's gas bill and EAR's 625 sum) and `chapter7.ink` lines 497 to 541 (Emeric's account of the wing, and HANDS admitting `"One of us was."` on line 525).
  - **KNEE's peace** (lines 294 to 331) is the most thoroughly set-down beat in the game: `chapter1.ink` lines 65 to 69, 177 to 183, 565, 570 to 572, 733; `chapter2.ink` line 289; `chapter4.ink` line 493 (`"Don't look at me."`); `chapter5.ink` lines 101, 198, 213 to 215, 325 to 336 (Sunniva's examination and KNEE going mute); and KNEE's complete silence across all of `chapter6.ink` and `chapter7.ink`.
  - **Deciding alone** (`"Nobody answers. There's only you."`, line 410): set down by the whole seven-chapter escalation from Ambrose wanting to be told (`chapter1.ink` line 610) through Noor's `"It's not my piece."` (`chapter3.ink` line 423), Casimir's `"Who says what's right in here? You?"` and Hedda's `"Who does say?"` (`chapter6.ink` lines 536 and 549), and Emeric's `"May I stop now?"` (`chapter7.ink` line 589), culminating in `"I do."` (`chapter8.ink` line 111).
- **What nothing set down:**
  - **Nothing set down that the solo is danced sitting down, folded over crossed legs, beginning out of the Holding's floor fold.** In `chapter7.ink` lines 493, 509 and 533 Emeric saw her standing behind the curtain; on `back_stairs` line 212 she dances standing up. Line 281 needs the bridge (`"Start where the Holding stops."`).
  - **Nothing in chapters one to seven set down the tram-stop origin of the knee lie** (`line 306: To Pell, at the tram stop.`; that was in `bible.md` line 117 only). It works as KNEE's own revelation once `"That night"` anchors which tram stop.
  - **EAR's reveal (`"What was that little count?"` / `"You."`) was half-spent in `chapter7.ink` lines 507 and 517**, where EAR already told her the little count was her solo. Reframing line 350 to `"Who was keeping it?"` makes the payoff fresh.
- **Verdict:** **Earns itself completely.** KNEE's return, looking along her arm at the second curtain and then round to the six hundred seats, and deciding with nobody to answer are the dramatic high point of the script.

#### Teaching all thirteen (`friday`, lines 442 to 496)
- **What chapters one to seven set down:**
  - The rehearsal-as-teaching pattern in `chapter2.ink` lines 378 to 432, `chapter5.ink` lines 417 to 455, `chapter6.ink` lines 419 to 462, and `chapter7.ink` lines 384 to 446.
  - Berit's reversal of `chapter1.ink` line 108: she once kept everyone else's part, and now makes sure she is not the only one keeping hers (`"If I'd gone under a tram, that would have been that."`, line 454).
  - `chapter5.ink` lines 605 to 611 (Odile's two-half note), paid off on lines 466 to 470 (`"It's half of one."`).
  - `chapter7.ink` lines 598 to 602 (Emeric's promise), paid off on lines 485 to 491 when `holding == "restore"` and `inward == "leave"`.
  - `chapter1.ink` line 926 (optional bark: `"if you want a tune, go home and whistle"`), echoed by Ruth's flat `"No."` on line 495.
- **What nothing set down:**
  - **Nothing set down all seven dancers and six porters working together before Friday at five, and nothing set down how anyone rehearsed the Flood.** Jumping straight from Sunday afternoon to two hours before curtain leaves the twenty-one-minute backwards finale completely unrehearsed.
  - **Nothing explains where two of chapter two's eight porters went** (`chapter2.ink` line 367 has eight; `chapter5.ink` line 417, `chapter6.ink` line 406, `chapter7.ink` line 294 and `chapter8.ink` line 445 have six; already logged as open in `MAILBOX.md`).
  - **Ambrose's hip (`chapter1.ink` lines 393, 612, 693) and Hedda's Parkinson's (`chapter6.ink` lines 408, 596) were set down as real limits**, so line 450 asking all thirteen to sit and fold up on the floor forgets them unless a chair is offered.
- **Verdict:** **Earns itself thematically, especially on Leave, though it arrives tight against curtain time and leaves the Flood unrehearsed.**

#### The evening with every part as decided (`the_half`, `wing`, `night`, `solo`, `flood` and `lobby`, lines 499 to 1067)
- **What chapters one to seven set down:**
  - **All seven earlier section decisions and their specific images:** `chapter1.ink` lines 616 to 635, 691 to 718, 762 (hip, bench height, eighth pair facing); `chapter2.ink` lines 489 to 536 (programme type size, Mags slow on thirteen, counting in the dark, hole in the sock); `chapter3.ink` lines 435 to 483 (falling twice, twenty-four-count arm, rope); `chapter4.ink` lines 383 to 447 (not saying sorry, row D, slack rope, reaching to air) plus the two egg cups (`chapter3.ink` line 159, `chapter4.ink` line 130); `chapter5.ink` lines 206, 221, 521 to 570 (bad shoulder, one hand down before the other, looking at the empty light, hands on Berit's back, being heavy); `chapter6.ink` lines 55, 69, 425 to 433, 561 to 613 (Oskar frightened of Hedda, shaking hand, sleeves moving, leading everyone); `chapter7.ink` lines 595 to 643 (the book, arms with nothing to hold, head turn).
  - **Pell's confession and `"Go."` (`wing`):** richly set down in `chapter1.ink` lines 726 to 742 (seam, worn drape, `"Standing by?"` with nobody saying go), `chapter4.ink` lines 469 to 486 (rubbed-out report and `"Fuses."`), `chapter6.ink` line 379 (Ruth watching for a foot), and `chapter7.ink` lines 533 to 550 and 814 (left foot under the falling curtain, Pell freezing at her desk, `"a rubber that has hardly been used"`).
  - **Lobby callbacks:** the scale at nought (`chapter1.ink` lines 648, 1027 to 1036); the tram child (`chapter1.ink` lines 156 to 173, though line 1039 wrongly assumes branch one); Hedda's cigarette (`chapter6.ink` lines 176 to 182 optional, line 365 mandatory); Odile's `"It's had its night."` / `"Ten o'clock tomorrow."` and Sunniva sleeping till four (`chapter5.ink` lines 371 to 375, 583 to 593); Casimir's sock joke (`chapter2.ink` line 303); `kept_programme` (`chapter1.ink` lines 371 to 381); Emeric's `"Have you got it?"` / `"I've got it."` (`chapter7.ink` lines 43 to 45, 98 to 100, 359, 438, 576 to 578); the marimba player crying (`chapter6.ink` line 249).
- **What nothing set down:**
  - **The Flood (`lines 980 to 1001`):** in all of chapters one to seven, `"the Flood"` is named **only once**, in passing (`chapter6.ink` line 220: `"How else do you get to the Flood, at the end?"`). Nothing before `chapter8.ink` line 101 explains that it runs the evening backwards or ends by picking up shoes.
  - **The hidden tune (`lines 995 to 1001`):** nothing on the mandatory path of chapters one to seven sets up that Ruth hid a tune across the seven sections (`chapter1.ink` line 926 is an optional bark in Ambrose's shop).
  - **Emil as a character (`lines 503 to 530` and `1059 to 1063`):** only one unnamed line in seven chapters (`chapter7.ink` line 249: `"My son found it on Thursday, at the back of a cupboard. He's fifteen."`).
  - **The audience leaving three hundred pairs of pattens on the lobby scale (`lines 672 and 1036`):** never mentioned earlier, though chapter one sets up both pattens and the scale so cleanly that combining them earns itself on sight.
- **Verdict:** **Mostly earns itself thoroughly.** The dressing rooms, Pell's confession, `"Go."`, the stage callbacks, `"Curtain, Pell."` and Odile's `"Ten o'clock tomorrow."` all pay off seven chapters with precision. Only the Flood and the hidden tune feel slightly thin in setup.

#### Her street at high water (`home`, lines 1070 to 1102)
- **What chapters one to seven set down:**
  - `chapter1.ink` lines 235 to 237 (high water up through the drains, pattens for wet streets), lines 466 to 468 (`"Every house with somebody still out has put a pair of pattens on the tide steps. Laying Out was made from this."`), line 342 (`"your old size"`, setting up `"half a size too small"` on line 1018), and lines 639 to 641 (`"Then take these pattens home. Size thirty-eight."`).
  - All five closing voice lines: `chapter5.ink` lines 325 to 336 and 640 (KNEE healed, no handrail; also `chapter2.ink` line 572 and `chapter5.ink` line 671 on stairs); `chapter7.ink` line 265 (SPINE dropping `"one"` for `"I"`); `chapter5.ink` line 223 (Sunniva's `"And out."`); `chapter1.ink` line 154 and `chapter7.ink` line 525 (HANDS claiming the dance); `chapter1.ink` lines 752 and 760 (EAR's twenty-year `"big one"` finally closed).
- **What nothing set down:**
  - **Nothing set down Berit's own street, that it floods, that her flat has stairs, or any earlier domestic scene with Emil** (cut from chapter seven).
- **Verdict:** **Earns itself completely.** Because chapter one made putting pattens on a dry step the plain civic grammar of the whole game, Emil rushing ahead wordlessly (`"Nothing."`), setting her size thirty-eight pattens pointing home, and snapping his bedroom light off (`bark` line 1235) lands with full force even without a flat scene, and leaving the outgrown eighth pair on the step closes the circle from Ambrose's shop window without a wasted word.

---

### (2) Is anything told that should be played, and is anything played that words would do better?

#### Told in words that the hands should do
1. **`ebb == "remake"` during the performance (`night`, lines 831 and 844):** Line 831 says `"Sunniva puts her hands flat on your back, and walks you on."`, and line 844 says `"You're back in the wing before you notice that you've been on."` That breaks the rule that nothing walks Berit without a held direction key (`HANDOFF.md` line 43), and it quietly invalidates `go_on`'s comment (line 910) that crossing the seam for her solo is `"the first time in the game that she crosses that line with somebody watching"`. If Berit goes on for remade Ebb, the player should walk her over the seam with the arrow (`* [Go on with Sunniva.]`) and walk her back to the wing afterwards.
2. **Pre-narrating the dances in `night` (`lines 787, 850, 852 and 878`):** Because `# dance:` and `# learn:` sit on the opening line of each section, those four lines tell the ends of Noor's falls, Hedda's hand and sleeves, and Emeric's head turn before the player's hands play them. Mended in the table so the opening line sets up only the start, and the hands and eyes discover the rest.
3. **Leaving the middle of the stage on `inward == "restore"` before `flood` (lines 931 and 985):** On Restore, the player walks Berit out to `solo-place` in the middle of the stage, dances her solo, and then line 985 starts the Flood straight away while line 993 has her hear Odile speaking `"under her breath"` in the wing. Either the player needs a short walk back to the wing (`* [Step back to Odile.]`) or line 993 needs to fit a Berit still out on stage.
4. **Helping Odile down the back stairs (`back_stairs`, lines 269 to 272):** Small point, optional, yet walking Odile down at her slow pace with a held arrow key (hearing the fourth step squeak under her foot) would feel truer to `"She moves only while the player holds a direction key"` than `# act: stairs-down` taking her down automatically.
5. **The Flood is told as already known rather than rehearsed:** Watching the thirty-second Flood on the night (`line 985`) is **right**, because after five minutes of continuous key play the hands have earned thirty seconds of watching the company answer her. What feels told rather than shown is how thirteen people know a backwards overlapping Flood without a single run-through on Friday; one short line on Friday acknowledging that the seven ran the Flood between Wednesday and Friday (or remember it from twenty years ago) would close the gap without adding another rehearsal round.

#### Played with the hands that words (or watching) would do better
1. **`inward-left` (`sit_down`, lines 935 to 950), the biggest design fault in the chapter:** If the player chooses **Leave** for the solo (`"I've done it. They can have the light."` / `BREATH: and we can sit down`), line 938 still makes them play the full fifty-second, forty-four-key-change `add` memory sequence (`learn: inward-night kind=add`) over an empty pool of light, with `# aim: Tell Odile the solo, with your hands.` and full `inward-solo` music (`music-request.md` line 40). That fails on three counts: you cannot tell a nearly blind woman a dance with silent hands; playing full music breaks the game's rule that every Left section is silence (`bible.md` line 452); and Berit then waits fifty seconds after `"What's happening?"` before speaking her present-tense description (`"There's a woman folded up on the floor... And now she's looking at them."`, lines 942 to 946) *after* the solo is already over. `outline-eight.md` line 610 had this right: **words would do this far better.** Sitting beside Odile over a silent empty light, holding space (or pressing once per five) to *speak* those lines aloud to Odile while the light holds, honours both Leave and Odile's blindness.
2. **Playing full unprompted keys during Left sections in `night` (`lines 728, 762, 789, 801, 829, 852 and 876`):** Marking every **Restored** and **Remade** part small in the wing with no strip, reading the dancers on stage, is a superb finale mechanic. Playing **Left** sections with full chapter keys and no strip is not: when both dancer and music are gone (`laying-out-left`, `mooring-piet-left`, `reeds-left`, `holding-left`), there is no foot to count two after, no wind to wait for, and no beat to hold. `plan.md` line 135 calls left Holding `"nothing. The hardest thing in the game, and nobody is told so"`, which in practice turns the quiet dignity of Leave into blind guesswork until `off3` concedes `"You've stopped to look."` On Left sections, let the player watch the empty light and silence, or hold space by heart if they wish to mark quietly in the dark.
3. **Round 3 (`inward-open`, line 334) repeating the entire climb right before Round 4 (`inward`, line 357):** In `plan.md` lines 93 to 98, Round 1 does 3 fives, Round 2 does 6, Round 3 climbs all the way from 1 (`1 / 1,2 / 1,2,3 / 1,2,3,4 / 1,2,3,4,5` = 15 fives), and fourteen lines later Round 4 climbs the exact same 15 fives again before coming down (25 fives), followed by 25 on Friday and 25 on the night. That makes the player repeat Five 1 thirty-seven times across one chapter, rubbing against `HANDOFF.md` line 152 (`"never repetitive"`). Starting Round 3 on pass four (`1,2,3,4 / 1,2,3,4,5` = 9 fives, adding only the two new fives as chapters five and six do in their middle rounds) keeps `"always gradual"` intact and saves ten repeated passes.

---

### (3) Does every earlier decision of the player's show in the evening, on every branch, and can the player tell which choice made which difference?

#### The eight section decisions
- **Yes, all eight show on every branch** across the dressing rooms (at least three of six doors visited, all twenty-one bespoke forms written), on stage (each of the eight has its own `# dance:` id, opening line and aftermath exchange), and in the Flood (every Left among the first seven is named in reverse order by `c08_gaps()` and shifts Oskar and Ruth's exchange).
- **Strong cross-decision links that do show:** `holding == "restore" && inward == "leave"` triggers Emeric's promise callback on Friday (lines 485 to 491); `mooring_piet == "leave"` puts Oskar in as Noor's post (line 787), puts Piet in row D stopping his sandwich during remade solo (line 974), and brings Piet up from row D for his shoes (line 1006); `mooring_noor == "leave" && mooring_piet == "restore"` has Noor reach out her hand beside Berit in the wing (line 812).
- **Where branches slip or flatten:**
  - **Mooring's nine combined forms (`chapter4.ink` lines 413 to 446) are flattened to mostly independent halves.** When both halves are Remade (`mooring_noor == "remake"` and `mooring_piet == "remake"`), chapter four promised one rope across the whole stage from her hand to his (`chapter4.ink` line 441); chapter eight loses that joint rope, having Noor tie `"my rope"` to the radiator (line 603) and Piet measure `"my rope"` (line 611), then playing them as two separate ropes (lines 791 and 803). Likewise, line 803 (`"Then a rope goes slack"`) gives identical wording whether Noor was Restored, Left or Remade, dropping whether Noor dropped the far end or Piet let it fall off the wall bars himself. And when `mooring_noor == "leave"` and `mooring_piet == "restore"`, Oskar stands as Noor's post (line 789) even though Piet is restored and on stage.
  - **All-Leave Flood (`c08_lefts == 7`):** line 985 (`"Then they all set off"`), line 993 (`"Odile says who's landing... It's Oskar."`) and line 999 (`"That's nearly a tune."`) break when nothing was danced and no instrument plays. Line 999 is mended in the table; lines 985 and 993 need a plan decision on what a seven-Left Flood shows.
  - **Ambrose's dressing-room aside (`line 1183`):** says `"Wood on wood. He's lining them up."` even on `laying_out == "leave"` when Ambrose has already set all eight pairs out on stage (mended in the table).

#### Other earlier choices from `state.ink`
- **Show clearly:**
  - `facing` (ch1, eighth pair in/out/his): lines 749 to 756 and bark line 1278 (though line 1279 contradicts `chapter1.ink` line 762; mended).
  - `kept_programme` (ch1): lines 509 to 513 (Emil found it in her coat vs Pell showed him).
  - `sum_done` (ch6): lines 81 to 85 (EAR's aside after Wen's sum).
  - `credit` (ch8): lines 516 to 523 (programme card) and the closing card.
  - `knee_peace` (ch8): lines 916 to 920 (`teased` vs `thanked`/`quiet`), **on `inward == "restore"` only**; it never shows on Leave or Remake.
  - `heed_knee` / `heed_spine` / `heed_breath` / `heed_hands` / `heed_ear`: lines 1085 to 1096 (the parting voice on her street).
- **Do not show in chapter eight at all:**
  - `ebb_backs` (`ring` vs `line`, ch5) and `holding_shape` (`close` vs `scattered`, ch7): saved in `state.ink` lines 71 and 73, never read in `chapter8.ink` or mentioned in `plan.md` for the stage performance.
  - `emeric` (`angry` vs `thanked` vs `quiet`, ch7): set in `chapter8-alone.ink` line 16, never read in `chapter8.ink`; line 697 even has Pell say `"You've said that to seven people."` if Berit was angry at Emeric or silent.
  - `saw_cigarette` (ch6) and `saw_shirt` (ch2): saved in `state.ink` lines 76 and 80, never read in `chapter8.ink`; lines 1048 and 1205 assume she saw both.
  - Chapter one's tram choice (`For somebody who's late` vs `I've forgotten`, `chapter1.ink` lines 168 to 173): not saved in `state.ink`, and line 1039 assumes branch one (mended in the table).
  - `who_told` (ch8, lines 37 to 46) and `pell` (ch8, lines 696 to 700): written in `chapter8.ink`, never read.
  - `letter`, `envelope`, `report_early`, `theory`: set in `chapter8-alone.ink` as dead stand-ins; never read in `chapter8.ink` (which is fine for `letter` and `envelope`, already paid off in chapters three and four).
  - `sure_*`: never read (`memory=0.1` is fixed on every restored/remade dance in `night` and `solo`), consistent with `plan.md` line 149's decision not to grade the evening.

#### Can the player tell which choice made which difference?
- **For the eight section decisions, `facing`, `kept_programme`, `credit`, `sum_done` and Emeric's promise: yes, unmistakably.** Every callback names the exact physical thing chosen earlier (bench height, `"Shoal came from here"`, darned sock, row D sandwiches, strapped shoulder, sleeves moving, `"Till she comes on"`, `"where you put it"`, `"in your coat"`).
- **Three places where the link is opaque:**
  1. **The parting voice (`c08_loudest()`, lines 1085 to 1096):** Every Restore decision adds `heed_spine++`, every Leave adds `heed_breath++`, and every Remake adds `heed_hands++`, while KNEE gets zero points from decisions (max 8 across the game against 13 Spine, 14 Breath and 19 Hands) and EAR gets at most 2. A player who chose mostly Restores or Remakes gets SPINE or HANDS without necessarily realising their eight stage decisions drove it rather than their body-voice answers. That feels natural rather than broken, so it needs no explanation, only awareness.
  2. **The porters' door aside (`bark_dressing_rooms`, lines 1168 to 1172):** `inward == "leave"` changes Mags's `"Shut the door, love."` to `"In or out, love."`, a difference so tiny that no player could connect it to leaving the solo empty.
  3. **Restore vs Remake inside the Flood:** `c08_gaps()` explicitly names every Left section in words (line 990), making Left choices crystal clear; Restore vs Remake differences inside the thirty-second Flood have no text cues and will depend entirely on visual and musical legibility in `flood`.

---

### (4) Which of the plan's inventions earn their place, and which should go

1. **Opening on the same Sunday at two (`plan.md` line 238): earns its place.** Picks straight up from `chapter7.ink` line 294 (`"Everybody else comes at two."`) and `chapter6.ink` line 637 (`"He'll be here next Sunday."`), keeping `"Me."` live in the air.
2. **Learning the solo on the back stairs first, small, standing, eyes shut (`plan.md` line 240; `inward-stairs`): earns its place.** Turns `"Here."` straight into play. Only the fourth-step entry line and Odile's climb to the third landing need tightening.
3. **The solo as five fives on one spot (`frames 3612 to 3904`, sitting, looking at the second curtain and then to the front) instead of collecting pieces in five places (`plan.md` lines 15 to 58 and 239): earns its place completely.** Honours the real tracked frames, gives KNEE its line (`"You stay folded. I'll do the arms."`), and turns the head turn from stage right to the six hundred seats into the best choreographic image in the game. Only needs the sitting bridge (line 281) and trimming Round 3 (`inward-open`) so the player does not climb 1 to 5 twice in a row.
4. **The `add` mechanic (no count-in, music following player tempo from 0.85 to 1.15, only the newest five shown, no `"wrong"`, `plan.md` lines 63 to 88): earns its place completely.** It is the exact mechanical payoff to `"Then who says?"` / `"I do."` Check the reversed-frame fold back (`plan.md` line 61) early in motion, and drop `"Five, six, seven, eight."` from Friday's `inward-all` so the spoken line matches the open start.
5. **Shortening the solo to 50 s (125 pulses, one-fifth of 625) and the Flood to 30 s (`plan.md` lines 58 to 60, 163 and 245): earns its place.** Preserves exact proportion without stalling the finale.
6. **Placing the KNEE conversation between Round 2 and Round 3 (`plan.md` line 242): earns its place.** It grows naturally out of sitting with her left knee folded under her.
7. **Friday at five, teaching the solo to all thirteen (`plan.md` lines 97, 174 and 241): earns its place, with two adjustments.** Obeys `"Danced twice"` and `"The rehearsal is her teaching"`, and lands hard on Leave. Give Hedda and Ambrose chairs (line 450), drop the conflicting `"Five, six, seven, eight."` (line 473), and add one line explaining how the company got the Flood back.
8. **Playing the whole evening from the wing without a strip (`night`, `plan.md` lines 124 to 149 and 243): keep for Restored and Remade parts; cut or simplify for Left parts and `inward-left`.**
   - **Keep:** marking Restored and Remade parts small in the wing by reading the dancers on stage, with zero penalty if you hold space or watch, is a triumphant callback to `chapter1.ink` line 108.
   - **Should go (1): full unprompted chapter keys on Left sections (`plan.md` lines 128 to 135).** Asking for unprompted off-beat or wind keys against an empty silent stage (`holding-left` as `"nothing. The hardest thing in the game"`) fights the meaning of Leave. Make Left sections watched stillness (or optional space held to mark by heart).
   - **Should go (2): `inward-left` played as the 50 s `add` key sequence with full `inward-solo` music (`plan.md` line 136; `music-request.md` line 40).** Replace with speaking the solo aloud to Odile on a held key over a silent empty light (`outline-eight.md` line 610).
9. **Walking home along `own-street` instead of Patten Row, with Emil going ahead to put out her size thirty-eight pattens, and leaving the eighth pair on the dry step as the closing card (`plan.md` lines 230 to 234 and 244): earns its place completely.** The finest invention in the chapter, along with the post-game programme menu and the eighth pair finally gone from Ambrose's shop window.
10. **Small dressing-room, wing and lobby inventions (`Oskar putting on Hedda's lipstick`, `one kettle and two egg cups`, `the thirteenth shirt on the hook`, `the marimba player's box of tissues`, `the comb on the bar`): all earn their place.** Only **Oskar and Ruth talking aloud about the tune during the Flood before the curtain comes in (`lines 995 to 1001`)** feels slightly misplaced on a live stage; keeping the joke as a quiet exchange in the lobby or whispered in the wing would sit more cleanly with three hundred people watching.

---

### (5) The last page: as it is, and as I would have it

The last page (`home`, lines 1070 to 1102) is fifty-seven words and almost every one of them is right. Do not name Emil on line 1077 (`"Somebody has put them out for you"` lets the player put it together with `"Nothing."` and the bedroom light going off on line 1235). Do not touch `"You go in."` on line 1100. Do not touch `BREATH: And out.` on line 1091: breaking BREATH's no-capital, no-full-stop rule for the very first time in the game both quotes Sunniva (`chapter5.ink` line 223) and lets BREATH finish a sentence at last, matching SPINE dropping `"one"` on line 1089.

I would change **one word** on the last page (line 1082: `"the other pair"` to `"the eighth pair"`, zero words added), because on the `"Yes."` branch in `lobby` the eighth pair has not been mentioned since line 1018, and naming `"the eighth pair"` ties the closing-card step straight back to Ambrose's window in chapter one. Alongside it, on the same street's early-door aside (line 1241), change `"not in socks"` to `"not in those shoes"`, since she walked home from the Weighhouse in ordinary shoes and pattens strap over shoes.

**As it is (`home`, lines 1070 to 1102):**

```ink
=== home ===
~ c08_stage = "street"

// NEW: scene own-street. One lit window over a door at the far end, and a dry step at the near end with one pair of pattens on it
Your street's under water, up to the ankle. Your own pattens are at home, in the hall. # scene: own-street # way: Your street, at ten o'clock. # music: water # aim: Get home with dry feet.

// NEW: act step-seen. The view comes in to the step
There's a pair on the dry step. Size thirty-eight. Somebody has put them out for you, pointing home. # act: step-seen # beat

* [Put them on. # at: dry-step # do: sit]

// NEW: act old-pair-down. She leaves the eighth pair where hers were
- You leave the other pair on the step, in case there's somebody still out. # act: old-pair-down # until: Walk home. # aim: Walk home.

// NEW: by, a line that waits until she has got that far. The voice that was followed most says it, or EAR if it is close
{ c08_loudest():
- "knee":
    KNEE: Stairs next. I'll do those. # by: halfway-home
- "spine":
    SPINE: I'm tired. It's very nice. # by: halfway-home
- "breath":
    BREATH: And out. # by: halfway-home
- "hands":
    HANDS: That was us, you know. # by: halfway-home
- else:
    EAR: That's the big one closed. # by: halfway-home
}

* [Go in. # at: own-door]

- You go in. # act: door-shuts

->->
```

**As I would have it:**

```ink
=== home ===
~ c08_stage = "street"

// NEW: scene own-street. One lit window over a door at the far end, and a dry step at the near end with one pair of pattens on it
Your street's under water, up to the ankle. Your own pattens are at home, in the hall. # scene: own-street # way: Your street, at ten o'clock. # music: water # aim: Get home with dry feet.

// NEW: act step-seen. The view comes in to the step
There's a pair on the dry step. Size thirty-eight. Somebody has put them out for you, pointing home. # act: step-seen # beat

* [Put them on. # at: dry-step # do: sit]

// NEW: act old-pair-down. She leaves the eighth pair where hers were
- You leave the eighth pair on the step, in case there's somebody still out. # act: old-pair-down # until: Walk home. # aim: Walk home.

// NEW: by, a line that waits until she has got that far. The voice that was followed most says it, or EAR if it is close
{ c08_loudest():
- "knee":
    KNEE: Stairs next. I'll do those. # by: halfway-home
- "spine":
    SPINE: I'm tired. It's very nice. # by: halfway-home
- "breath":
    BREATH: And out. # by: halfway-home
- "hands":
    HANDS: That was us, you know. # by: halfway-home
- else:
    EAR: That's the big one closed. # by: halfway-home
}

* [Go in. # at: own-door]

- You go in. # act: door-shuts

->->
```

---

## Full table of mends

Every line number is from `repo/story/chapter8.ink`. Every `# ...` tag, variable, choice mark, gather mark and id is kept verbatim. No rewritten line contains a dash in its spoken or narrated text.

| Line | As it is | Fault | Rewrite |
|---:|---|---|---|
| 39 | `    Berit: While you were waiting for it. Behind that curtain, very small, with my eyes shut.` | 2 | `    Berit: While you were waiting for it. Behind that curtain, very small, with my eyes shut. Emeric saw me from the floor.` |
| 42 | `    Emeric: She did her solo that night. In there, with one hand. I saw the hand.` | 2 | `    Emeric: She did her solo that night. Behind that curtain, eyes shut, with one hand. I saw it from the floor.` |
| 47 | `    Your hand turns over. Then it does that again, and one thing more.` | 2, other | `    You turn your wrist the way Emeric described it. One small move, then again with one more.` |
| 48 | `    Noor: That's what you were humming!` | 2 | `    Noor: One bit, then one more. That's what you were humming!` |
| 49 | `    Emeric: That's what she did, that night. All of it. We were waiting for it, and she was in there doing it.` | 2 | `    Emeric: That's what she did, that night, with her eyes shut. All of it, while we were waiting.` |
| 60 | `Noor: He did. In three colours.` | other (clashes with chapter 4) | `Noor: He did. In red and blue.` |
| 82 | `    EAR: We did. We were being tactful.` | other (voice) | `    EAR: I did. On the gas bill.` |
| 132 | `Noor: I know what it sounds like.` | 2 (pairs with 138) | `Noor: I know the hum of it.` |
| 157 | `Odile: That's you. You still miss out the fourth step. # scene: back-stairs # way: The back stairs, behind the stage. # aim: Find out where Odile saw your solo.` | 1, other (clashes with place) | `Odile: That's you. Stay down there. Come up and you'll only miss out the fourth step. # scene: back-stairs # way: The back stairs, behind the stage. # aim: Find out where Odile saw your solo.` |
| 219 | `- Odile: There. That was a sleeve. That was the other one.` | other (Odile's sight) | `- Odile: There. I heard a sleeve. And the other one.` |
| 229 | `Berit: I've got a letter for you. It's twenty years late. # aim: Give Odile your letter.` | 2 | `Berit: All right. I've got a letter for you in my coat, twenty years late. # aim: Give Odile your letter.` |
| 263 | `- Odile: Where did you stand, that night?` | 1 | `- Odile: Still the same wing as that night?` |
| 281 | `There's nobody in the building. You've checked twice. # scene: weighhouse-stage # way: Wednesday night, at half past eleven. Pell has lent you the key. # music: off # act: lamp-lit # aim: Find the rest of your solo.` | 2 | `There's nobody in the building. You've checked twice. Start where the Holding stops. # scene: weighhouse-stage # way: Wednesday night, at half past eleven. Pell has lent you the key. # music: off # act: lamp-lit # aim: Find the rest of your solo.` |
| 306 | `KNEE: You said I did. To Pell, at the tram stop.` | 2 | `KNEE: You said I did. That night, to Pell, at the tram stop.` |
| 350 | `Berit: Ear? What was that little count, the one that finished?` | 1, other (repeats chapter 7) | `Berit: Ear? That little count that finished. Who was keeping it?` |
| 377 | `    {c08_stage == "alone":You walk to where Ambrose begins.\|The porters go to their places. They don't have to look for them.} # learn: inward-top kind=top at=bare-stage # aim: Dance all of it, from the first step to the last.` | other (clashes with solo top run) | `    {c08_stage == "alone":You walk to where Ambrose begins.\|Everybody steps back to the wall. Nobody has to be told.} # learn: inward-top kind=top at=bare-stage # aim: Dance all of it, from the first step to the last.` |
| 382 | `        That's all eight parts, and they were all in one person. # beat` | other (seven parts, eight dancers) | `        That's all eight of them, and they were all in one person. # beat` |
| 390 | `    {c08_stage == "alone":BREATH: and we only have to watch\|Pell: No counting.} # learn: inward-heart kind=heart at=bare-stage # aim: Dance your solo by heart. Hold space, and watch.` | 1 | `    {c08_stage == "alone":BREATH: and we don't have to count, just let it go\|Pell: No counting.} # learn: inward-heart kind=heart at=bare-stage # aim: Dance your solo by heart. Hold space, and watch.` |
| 393 | `    {c08_stage == "alone":SPINE: I shall enjoy this.\|Pell: Then I'm not doing anything. I'm only standing here.} # learn: inward-top-heart kind=heart at=bare-stage # aim: Dance all of it by heart. Hold space, and watch.` | 1 | `    {c08_stage == "alone":SPINE: I shall enjoy this.\|Pell: Then I'll shut the book.} # learn: inward-top-heart kind=heart at=bare-stage # aim: Dance all of it by heart. Hold space, and watch.` |
| 424 | `    Berit: No. But this time they'll all know what it is.` | 2 | `    Berit: No. But the rest of us will know what's in it.` |
| 450 | `Berit: Sit down, everybody, and fold up. You've got as far as the Holding. I'd like you to have the next bit.` | other (Hedda and Ambrose) | `Berit: Sit down, floor or chair, and fold up. You've got as far as the Holding. I'd like you to have the next bit.` |
| 473 | `Berit: Five, six, seven, eight. # act: all-fold # learn: inward-all kind=add writes=sure_inward most=0.9 with=wen at=bare-stage # aim: Teach everybody your solo. They start when you start. One more each time.` | 2, other (clashes with `add`) | `Berit: Watch me, and follow along. One thing more each time, when I start. # act: all-fold # learn: inward-all kind=add writes=sure_inward most=0.9 with=wen at=bare-stage # aim: Teach everybody your solo. They start when you start. One more each time.` |
| 603 | `    Noor: I've tied my rope to that radiator. I've had a word with the radiator.` | 2 | `    Noor: I've tied my rope to the stage radiator. I've had a word with it.` |
| 657 | `    Emeric: I'm holding the door for people. It's something to do with my arms.` | 1 | `    Emeric: I've been holding the front door for people. It's something to do with my arms.` |
| 704 | `- Pell: Tonight it stays up till you tell me.` | 2 | `- Pell: Tonight the curtain stays up till you tell me.` |
| 707 | `Pell goes round to the desk, on the far side. Then the lamp over your head comes on, red. # act: pell-crosses # beat` | other (before `cue-red`) | `Pell goes round to the desk, on the far side. # act: pell-crosses # beat` |
| 745 | `    Odile: They're not putting them down.` | other (clashes with 751) | `    Odile: Nobody's going down to the floor.` |
| 746 | `    Berit: They're passing them along.` | 2 (pairs with 745) | `    Berit: They're passing them along, at bench height.` |
| 775 | `    Casimir's next to you with his arms folded. He gets to thirteen. # beat` | 2 | `    Casimir's next to you with his arms folded, counting under his breath. He gets to thirteen. # beat` |
| 787 | `    Noor leans out on {mooring_piet == "leave":Oskar\|Piet}, and lets go, and falls down twice. She gets up twice. # dance: mooring-noor-restored memory=0.1 at=bare-stage # learn: night-mooring-noor kind=night with=noor at=stage-right-wing # aim: Mooring, her half.` | 1 | `    Noor takes {mooring_piet == "leave":Oskar\|Piet} by the wrist, and leans out. # dance: mooring-noor-restored memory=0.1 at=bare-stage # learn: night-mooring-noor kind=night with=noor at=stage-right-wing # aim: Mooring, her half.` |
| 850 | `    The wind comes for Hedda, five times. Then she puts up her left hand. # dance: reeds-restored memory=0.1 at=bare-stage # learn: night-reeds kind=night with=hedda at=stage-right-wing # aim: Reeds, with Hedda. Wait for the wind.` | 1 | `    Hedda stands beside her chair, waiting for the wind. # dance: reeds-restored memory=0.1 at=bare-stage # learn: night-reeds kind=night with=hedda at=stage-right-wing # aim: Reeds, with Hedda. Wait for the wind.` |
| 852 | `    The band stops for as long as five winds. Hedda stands there, and only her sleeves move. # dance: reeds-left memory=1 at=bare-stage # learn: night-reeds kind=night with=hedda at=stage-right-wing # aim: Reeds. Go, where Hedda doesn't.` | 1 | `    The band stops. Hedda stands there with her hands tucked away. # dance: reeds-left memory=1 at=bare-stage # learn: night-reeds kind=night with=hedda at=stage-right-wing # aim: Reeds. Go, where Hedda doesn't.` |
| 862 | `    It's still, and then it isn't, and nobody makes a sound until she says so.` | 2 (pairs with 850) | `    Her left hand goes up. It's still, and then it isn't, and nobody makes a sound until she says so.` |
| 876 | `    The music stops dead, and a light comes on over the bare boards. The seven stand along the wall. # dance: holding-left memory=1 at=bare-stage # learn: night-holding kind=night with=emeric at=stage-right-wing # aim: The Holding, by yourself. Don't let go of anything until the next thing's got it.` | other (Piet in row D) | `    The music stops dead, and a light comes on over the bare boards. Emeric and the porters stand along the wall. # dance: holding-left memory=1 at=bare-stage # learn: night-holding kind=night with=emeric at=stage-right-wing # aim: The Holding, by yourself. Don't let go of anything until the next thing's got it.` |
| 878 | `    Seven people run, and stop, and go down. The five goes round, and Emeric turns his head. # dance: holding-remade memory=0.1 at=bare-stage # learn: night-holding kind=night with=emeric at=stage-right-wing # aim: The Holding. Don't let go of anything until the next thing's got it.` | 1 | `    Seven people run, and stop, and go down, and the five goes round. # dance: holding-remade memory=0.1 at=bare-stage # learn: night-holding kind=night with=emeric at=stage-right-wing # aim: The Holding. Don't let go of anything until the next thing's got it.` |
| 894 | `    He looks straight at you. # beat` | 2 (pairs with 878) | `    Emeric turns his head, and looks straight at you. # beat` |
| 999 | `    Oskar: That's nearly a tune.` | other (untrue on all-Leave) | `    Oskar: Was there a tune in that?` |
| 1006 | `    Piet climbs up out of row D, to get his. # act: piet-climbs` | 2 | `    Piet climbs up out of row D, to get his shoes. # act: piet-climbs` |
| 1039 | `Child: You're the lady from the tram. The shoes were for somebody who was late. Did she come?` | other (clashes with chapter 1) | `Child: You're the lady from the tram. The shoes you showed me on your knee. Did she come?` |
| 1059 | `Emil: The water's coming up. I'm going on ahead. # act: emil-ahead # aim: Go home.` | other (clashes with high water at nine) | `Emil: The water's up. I'm going on ahead. # act: emil-ahead # aim: Go home.` |
| 1082 | `- You leave the other pair on the step, in case there's somebody still out. # act: old-pair-down # until: Walk home. # aim: Walk home.` | 2 | `- You leave the eighth pair on the step, in case there's somebody still out. # act: old-pair-down # until: Walk home. # aim: Walk home.` |
| 1138 | `    HANDS: That one squeaks.` | other (voice) | `    EAR: Fourth. Squeaks.` |
| 1142 | `    There's a comb on the shelf inside. It's been there for twenty years, and it's a good one.` | other (clashes with picture) | `    There's a comb on the shelf beside it. It's been there for twenty years, and it's a good one.` |
| 1160 | `    HANDS: Stay folded. Then the back. Then us.` | other (clashes with standing) | `    HANDS: Head first. Then the back. Then us.` |
| 1183 | `    HANDS: Wood on wood. He's lining them up.` | other (untrue on Leave) | `    { laying_out == "leave": HANDS: Quiet in there. Already set out. \| HANDS: Wood on wood. He's lining them up. }` |
| 1191 | `    Emil: Mum. You've got about half an hour.` | other (Emil left; wrong time) | `    HANDS: Leave that. They're waiting for their notes.` |
| 1197 | `    HANDS: Our foot knows this bit.` | other (voice) | `    KNEE: Left foot knows this seam.` |
| 1211 | `    Pell: Leave that, Lome. It's working.` | other (spoils 677; Pell across stage) | `    { c08_stage == "wing": Pell: Leave that, Lome. \| HANDS: Leave that. Watch the stage. }` |
| 1223 | `    EAR: It's still yours. There's no hurry.` | other (voice) | `    EAR: Still yours. No clock.` |
| 1241 | `    BREATH: not in socks, it's freezing, look on the step` | other (not in socks) | `    BREATH: not in those shoes, it's freezing, look on the step` |
| 1279 | `        You still haven't looked which way he put them.` | other (clashes with chapter 1) | `        You know which way he put them. Not yet.` |
| 1300 | `        SPINE: Not yet. We've only just begun.` | other (voice) | `        SPINE: Not yet. One has only just begun.` |
| 1325 | `    EAR: One less, this time.` | other (wrong on climb) | `    EAR: Wrong one. Count the bars.` |
| 1339 | `    Emeric: Head. Then hand. I know that far.` | other (clashes with chapter 7 and 483) | `    Emeric: Fold, up, then the hand. I know the hand.` |

### Brief reasons for lines not in the top five

- **Line 82:** EAR never uses `"We"` (`"We"` is HANDS) and has no adjectives or sense of social tact; `"I did. On the gas bill."` keeps EAR's voice and recalls `chapter6.ink` line 388.
- **Line 306:** No earlier chapter mentioned Pell following Berit to a tram stop on opening night; adding `"That night"` stops it colliding with chapter one's tram.
- **Line 377:** On Friday, `From the top` is Berit dancing the whole piece alone (matching line 382 `"all in one person"` and chapters two and seven), so everyone steps back to the wall rather than taking dance places.
- **Line 382:** Chapters three, five and six number Mooring as the third part, Ebb fourth, Reeds fifth, Holding sixth and Solo seventh, with the Flood eighth (and absent here); `"all eight of them"` matches `chapter7.ink` line 461 (`"That's seven people"`).
- **Line 390:** Alone on a dark stage with no mirror, Berit cannot `"watch"` herself dance; `"watch"` leaked from `# aim:`.
- **Line 393:** `"I'm not doing anything. I'm only standing here."` is flat filler for Pell; `"Then I'll shut the book."` fits her prompt-book habit from chapters six and seven.
- **Line 424:** `"they'll"` follows `"They can have the light."` (the audience), who have never seen the solo; `"the rest of us"` points to the company and sets up Friday's teaching on Leave.
- **Line 603:** In the dressing-room corridor, `"that radiator"` has no referent; she means the radiator up on the stage.
- **Line 657:** Emeric is behind his dressing-room door at Berit's knock, not holding the front door at that moment.
- **Lines 745 and 746:** `"They're not putting them down."` clashes three lines later with the eighth pair sitting on the cross; `"Nobody's going down to the floor."` / `"at bench height"` stays true and recalls Ambrose's bench.
- **Line 775:** Missing `"counting under his breath"` from `chapter2.ink` line 529 left `"He gets to thirteen."` hanging.
- **Line 1082:** Naming `"the eighth pair"` removes `"the other pair"`'s slight vagueness on the `"Yes."` branch in `lobby` and connects the closing step straight to Ambrose's window.
- **Line 1138:** HANDS is tactile, not sound under a foot; EAR hears and counts steps (and KNEE must stay quiet until line 296).
- **Line 1142:** `pictures.md` line 40 places the shelf and comb beside the shut bathroom door outside, not inside.
- **Line 1160:** On the back stairs Berit stands by the bathroom door (`plan.md` line 93), and Five 1 lifts the head rather than staying folded.
- **Line 1183:** On `laying_out == "leave"`, Ambrose has already set all the pairs out on stage (line 570).
- **Line 1191:** Emil leaves the corridor and goes upstairs on line 532 before she visits any doors, and Pell later calls quarter of an hour and five minutes.
- **Line 1197:** KNEE is awake again in the wing and `chapter1.ink` line 726 gave the seam to her left foot, not HANDS.
- **Line 1211:** `"It's working."` spoils line 677 (`"Is it broken?"`), and during `"night"` and `"shoes"` Pell is across the stage at her prompt desk.
- **Line 1223:** `"There's no hurry."` is BREATH's comforting tone, not dry bookkeeper EAR.
- **Line 1241:** She walked home through Vessen at ten in ordinary shoes, not socks, and pattens strap over shoes.
- **Line 1279:** `chapter1.ink` line 762 already said `"From here you can see quite well which way he set the eighth pair. You don't say."`
- **Line 1300:** SPINE never says `"We've"` (`"We"` is HANDS); it uses `"One"` or `"I"`.
- **Line 1325:** `"One less, this time."` is false and misleading throughout the entire first half of `inward`, where passes climb from one to five by adding one more.
- **Line 1339:** In `chapter7.ink` line 493 Emeric saw only her foot and free hand under his arm (`"The rest of you is curtain."`), and on line 483 here he says `"I only ever had the hand."`

---

## Word count

Spoken and narrated words only (excluding `# ...` tags, speaker labels and ink syntax; contractions counted as one word):

- **Across all 54 mends in the file** (41 story lines and 13 asides, counting all branches of conditionals): **96 words added** on lines that grow, **47 words taken away** on lines that shrink, for a net change of **+49 words** (561 words become 610).
- **Story lines (41 lines, all branches):** +81 added, 44 taken away, net **+37 words** (468 become 505).
- **Asides (`bark_` functions, 13 lines):** +15 added, 3 taken away, net **+12 words** (93 become 105, chiefly from the two new conditionals on lines 1183 and 1211).
- **Single playthrough path (`words.cjs` method, excluding barks and optional `asks` loops):** **+14 words** minimum to **+43 words** maximum, well inside the limit of about sixty more. On `words.cjs`'s default paths (checked on a temporary copy with `later.cjs` passing 1,000 of 1,000 walks and 0 unreached lines), Restore goes from 2,300 to 2,319 (**+19**), Leave from 2,293 to 2,313 (**+20**), and Remake from 2,283 to 2,302 (**+19**).

---

## What I was not sure of

- **Whether to keep `"Five, six, seven, eight."` on line 473 (`friday`):** `plan.md` line 102 explicitly designates line 473 as `"The one count-in of the chapter"`, yet `inward-all` uses `kind=add`, whose `# aim:` and `off3` aside (line 1337) wait indefinitely for the player's first key. Calling `"Five, six, seven, eight."` and then freezing until the player presses space breaks dance studio logic. If the developer wants `"Five, six, seven, eight."` kept, put it at the end of line 473 and have `inward-all` start straight after eight rather than waiting.
- **How Odile reaches the third landing (`lines 146 and 156`) against `pictures.md` line 40:** `chapter8.ink` puts an eighty-three-year-old woman (wheeled by Oskar in chapter five) up on `"the third landing"`, whereas `pictures.md` line 40 draws a single flight rising from the stone floor to one landing in the upper middle of the frame. Calling it `"the half landing"` or `"the first landing"` on line 146 would match both the drawing and her legs, and make hearing Berit's sleeves more plausible.
- **The Flood on `inward == "restore"` (line 993) and on all-Leave (`c08_lefts == 7`, lines 985 and 993):** On Restore, Berit never walks back off the middle of the stage after her solo, so hearing Odile speak `"under her breath"` in the wing over a full-band Flood (line 993) needs either a player walk back to the wing before `flood` or a Restore variant of line 993. And if a player Left all seven earlier sections, `flood` needs a plan decision on what plays on stage when nobody has a dance to reverse and Oskar never lands.
- **Oskar and Ruth talking aloud before the curtain comes in (`lines 995 to 1001`):** Having Oskar call out `"That's a tune!"` and Ruth answer across a live stage with the curtain still up and three hundred people watching sits a hair oddly against the chapter's otherwise strict stage realism; moving the two lines into `lobby` (right after `shoe-hunt`) or noting that Oskar leans over to Ruth at the organ would keep the joke clean without breaking the curtain.
- **Ten names in the programme on `credit == "company"` (line 522):** Ten names counts the eight dancers plus Odile and Ruth (putting Hedda Brill first alphabetically by surname), leaving out Pell and the six porters. Worth checking whether Berit would really leave Pell and her own six porters off `"Put everybody in."`
- **`saw_cigarette` (line 1048) and `saw_shirt` (line 1205):** Both variables exist in `state.ink` and are written in chapters six and two, yet `chapter8.ink` assumes both were seen (`"a cigarette that's twenty years old"` and `"Casimir's brought the thirteenth one"`). Because `later.cjs` does not vary `saw_cigarette` in `CHAPTERS[8].from`, adding a conditional on line 1048 would trip `later.cjs` until `later.cjs` includes it; either add `saw_cigarette` to `later.cjs` or soften line 1048 to `"a cigarette gone brown with age"`.
- **The porters' door aside (`bark_dressing_rooms`, lines 1168 to 1172):** It is not clear why `inward == "leave"` changes Mags from `"Shut the door, love."` to `"In or out, love."`, and no player can read that as a callback to leaving the solo empty.
- **The `"inward-again"` round on Friday (`asks`, line 387):** `plan.md` line 111 describes `inward-again` as `"round 4 again"` (Wednesday alone), yet `asks` reuses `inward-again` on Friday right after Mags says `"Good. I was pointing at a radiator."`, implying all thirteen dance it again with her. Note for the builder that `inward-again` needs to check whether it is Wednesday or Friday.
- **The printer on the telephone on Sunday afternoon (`line 246`):** Slightly brisk for a Sunday at two, though easy to read as a local printer doing a rush job before demolition week. Left untouched.
- **Dead stand-ins in `repo/story/chapter8-alone.ink`:** Lines 8, 10, 12, 16 and 17 set `letter`, `envelope`, `report_early`, `emeric` and `theory`, none of which `chapter8.ink` reads; meanwhile `sum_done` and `heed_*` are absent from the stand-ins (so `words.cjs` always runs `sum_done = false` and ends on `EAR`). Harmless, since `later.cjs` overrides them, worth tidying when chapter eight is built.
