# Chapter five dialogue read, by Gemini (G8)

Read aloud against `repo/story/chapter5.ink` as it stands on main, against `story/bible.md`, `HANDOFF.md`, `design/chapter5/plan.md`, `design/chapter5/pictures.md`, and `design/chapter5/words.md`. Every knot, choice, branch and `bark_` function was checked against the two faults in G7's brief:

- **1:** a thing nobody would say there (what both speakers can see or already know, a stage direction or key prompt in a mouth, or exposition told only for the player).
- **2:** a missing bridge (a cut that left an answer without its question, a turn with no link, a pronoun with no noun, an unannounced jump of time or arrival, or a thing spoken of before it was brought in).
- **other:** a contradiction with the room, the dance or an earlier choice, a broken `# say` choice, a wrong stage guard in a bark, or an untrue error bark.

---

## The five worst places first

### 1. Midwives' room: the exam bed breaks the discovery and puts Ebb's counts in Sunniva's mouth (`midwives_room`, lines 196, 209, 225, 231 and 243)

This is the hinge of the chapter, where Sunniva examines the knee and discovers she has breathed backwards in Ebb for twenty years. Five lines pull against each other here. On line 196 Sunniva says `"I can't explain Ebb standing up."`, when Ebb is danced standing up, she does not yet know how Ebb works (`"I can never get out of that bit."`), and her real reason for putting Berit on the examination bed is her half of the swap (checking the knee on line 213). Putting the knee back into line 196 also gives KNEE's final line (`"She's got cold hands."`, line 198) something to answer. On line 209 she speaks Ebb's exact counts (`"In for four. And out for five"`) aloud before her penny has dropped: those numbers are there only so the player knows the rhythm, and it is hard to believe a dancer who performed Ebb in nines would count four and five aloud and not notice. On line 225 `"In Ebb, when you go down, you breathe in."` sounds like a rule of the dance rather than a description of what Sunniva just did; on line 231 `"Which way round do you teach it?"` leaves `"it"` pointing back to `"Ebb"`. Keep plain midwife speech on the bed (keeping `"And out."` for line 223), and bring `"Five out"` and `"Four in"` in on line 243, once she actually remembers Ebb and begins teaching it.

**As it is:**

```ink
Sunniva: I can't explain Ebb standing up. Lie on the bed, on your side. I'll have your back.

KNEE: She's got cold hands.

* [Lie down. # at: exam-bed # do: lie]

- Sunniva: You're holding yourself up.

Berit: I'm lying down.

Sunniva: You're lying down and holding yourself up. There's a bed under you. It's paid for.

// NEW: learn kind=breathe. Nothing moves but her back, and each long breath out lets her further down into Sunniva's hands
Sunniva: In for four. And out for five, and let me have you. # learn: ebb-held kind=breathe with=sunniva # aim: Lie still and breathe with Sunniva. Let go for longer than you hold.

+ [Go on. # learned]

- One of her hands has gone to your knee. It bends it, and straightens it, and stops.

Sunniva: Hm.

Berit: What's "hm"?

Sunniva: Later.

Berit: Then say the other thing again. What you said when I got heavy.

Sunniva: "And out." I say it forty times a night.

Berit: In Ebb, when you go down, you breathe in.

* [Show her. Go down on one breath in. # voice: BREATH # at: exam-bed # do: hold]
    ~ heed_breath++
    You sit up, take a big breath in, and try to curl over it. You can't. There's somebody in there already.
    BREATH: and there's no room, is there, you have to let it out first
* [Which way round do you teach it? # say]
    Sunniva: Out when it hurts. In when it lets go of you. Everybody gets it the wrong way round. They're frightened.

// NEW: act palm-wall
- She puts her hand flat on the wall, and waits. # act: palm-wall # beat

Sunniva: Oh, for heaven's sake.

Sunniva: Get up. Get up, quick, before that bell goes.
~ c05_stage = "learn"

// NEW: pulses 1 to 9
Sunniva: Out, and you go over low, and back. In, and it turns you round. # learn: ebb-one kind=phrase with=sunniva at=lino # aim: Learn the first breath with Sunniva. Out for five, and in for four.
```

**As I would have it:**

```ink
Sunniva: My turn. Lie on the bed, on your side, and I'll look at that knee.

KNEE: She's got cold hands.

* [Lie down. # at: exam-bed # do: lie]

- Sunniva: You're holding yourself up.

Berit: I'm lying down.

Sunniva: You're lying down and holding yourself up. There's a bed under you. It's paid for.

// NEW: learn kind=breathe. Nothing moves but her back, and each long breath out lets her further down into Sunniva's hands
Sunniva: Breathe in. And out, longer, and let me have you. # learn: ebb-held kind=breathe with=sunniva # aim: Lie still and breathe with Sunniva. Let go for longer than you hold.

+ [Go on. # learned]

- One of her hands has gone to your knee. It bends it, and straightens it, and stops.

Sunniva: Hm.

Berit: What's "hm"?

Sunniva: Later.

Berit: Then say the other thing again. What you said when I got heavy.

Sunniva: "And out." I say it forty times a night.

Berit: Just now, in Ebb, you breathed in to go down.

* [Show her. Go down on one breath in. # voice: BREATH # at: exam-bed # do: hold]
    ~ heed_breath++
    You sit up, take a big breath in, and try to curl over it. You can't. There's somebody in there already.
    BREATH: and there's no room, is there, you have to let it out first
* [Which way round do you teach breathing? # say]
    Sunniva: Out when it hurts. In when it lets go of you. Everybody gets it the wrong way round. They're frightened.

// NEW: act palm-wall
- She puts her hand flat on the wall, and waits. # act: palm-wall # beat

Sunniva: Oh, for heaven's sake.

Sunniva: Get up. Get up, quick, before that bell goes.
~ c05_stage = "learn"

// NEW: pulses 1 to 9
Sunniva: Five out, and you go over low, and back. Four in, and it turns you round. # learn: ebb-one kind=phrase with=sunniva at=lino # aim: Learn the first breath with Sunniva. Out for five, and in for four.
```

---

### 2. Corridor: `# say` puts a third-person menu prompt in Berit's mouth at the gap in the photographs (`corridor`, line 395)

Line 395 carries `# say`, which prints the chosen text on the page as Berit's spoken line (`Berit: Ask her about the gap in the photographs.`), followed at once by `Sunniva: Yes.` At the quietest, most private moment in the chapter, Berit speaks a choice prompt aloud in the third person (Fault 1 and a tag mismatch) and leaves Sunniva's `"Yes."` with no question to answer (Fault 2). Keeping `# say` and turning the choice into a five-word question lets the restraint stand and matches `"you don't ask her twice"` on line 397.

**As it is:**

```ink
* [Ask her about the gap in the photographs. # say]
    Sunniva: Yes. # beat
    She doesn't say anything else, and you don't ask her twice.
* [Leave the gap in the photographs alone. # at: corridor-wall # do: sit]
    You nearly ask. She looks at you as if she'd heard it, and she pats your knee. # beat
```

**As I would have it:**

```ink
* [That gap in the photographs? # say]
    Sunniva: Yes. # beat
    She doesn't say anything else, and you don't ask her twice.
* [Leave the gap in the photographs alone. # at: corridor-wall # do: sit]
    You nearly ask. She looks at you as if she'd heard it, and she pats your knee. # beat
```

---

### 3. Corridor: breath four jumps without a bridge, puts the key release in Berit's mouth, and reverses who was on the floor (`corridor`, lines 289, 296 and 302)

Three faults land inside fourteen lines at the hardest round of the chapter. On line 289 Berit jumps straight from Sunniva's joke about her shoulder to `"You run on the breath in?"` with no turn and no sign of how she knows (Sunniva has not danced breath 4 and has to check herself on line 291, Fault 2). On line 296 `"And at the top I let go of all of it."` has no noun for `"the top"` or `"all of it"`: it is keyboard instruction (`let go of everything`, all three held keys) dressed up as speech (Fault 1). Then, straight after Berit has been the one down on her hands on the corridor lino while Sunniva stayed up because of her shoulder, Berit asks Sunniva `"What does it look like from there?"` on line 302 (Fault 1 and contradiction). Asking what the other dancers looked like from down there fixes the reversal and sharpens `"Lino."` into a better joke.

**As it is:**

```ink
Sunniva: Two thousand babies. They all come out on the same side.

Berit: You run on the breath in?

Sunniva: Do I? # beat

Sunniva: I do. It's as if somebody had opened a window.

// NEW: pulses 24 to 45. Everything is let go of at the top of the jump
Berit: And at the top I let go of all of it. # learn: ebb-four kind=phrase with=sunniva at=corridor-floor # aim: Run and jump on the breath in. At the top of the jump, let go of everything.

+ [Go on. # learned]

- Sunniva: You see? You're on your hands with nothing in you, and it still isn't over.

Berit: What does it look like from there?

Sunniva: Lino. # beat
```

**As I would have it:**

```ink
Sunniva: Two thousand babies. They all come out on the same side.

Berit: Wait. Down on the out, so you run on the breath in?

Sunniva: Do I? # beat

Sunniva: I do. It's as if somebody had opened a window.

// NEW: pulses 24 to 45. Everything is let go of at the top of the jump
Berit: And at the top of the jump, I breathe out and drop. # learn: ebb-four kind=phrase with=sunniva at=corridor-floor # aim: Run and jump on the breath in. At the top of the jump, let go of everything.

+ [Go on. # learned]

- Sunniva: You see? You're on your hands with nothing in you, and it still isn't over.

Berit: What did the others look like from down there?

Sunniva: Lino. # beat
```

---

### 4. Maternity corridor: the bed-pushing rule is put in Berit's mouth with no bridge (`maternity`, line 71)

Right after `"Eleven years. There are two lifts. It's not hard."`, Berit says `"Out when you push, Sunniva. In when it's rolling."` Nobody has mentioned breathing yet, so `"Out"` and `"In"` have no noun (Fault 2). Worse, Sunniva is at the front pulling backwards rather than pushing, and `"In when it's rolling"` is the game's bed mechanic rather than real manual handling (Fault 1; the same key-prompt habit shows up in the `ebb-bed` barks on lines 735 and 741). Letting Berit react to Sunniva hunching her shoulders before they move Ines fits her job (`"You're the one who teaches it."`) and sets up `"You held your breath the whole way."` four lines later, while `# aim:` does the interface's own job.

**As it is:**

```ink
Berit: How long have you been hiding from me?

Sunniva: Eleven years. There are two lifts. It's not hard. # beat

// NEW: learn kind=bed. The bed rolls only on the breath out
Berit: Out when you push, Sunniva. In when it's rolling. # learn: ebb-bed kind=bed with=sunniva # aim: Push the bed with Sunniva. It only moves when you breathe out.

+ [Go on. # learned]

- Berit: You held your breath the whole way.
```

**As I would have it:**

```ink
Berit: How long have you been hiding from me?

Sunniva: Eleven years. There are two lifts. It's not hard. # beat

// NEW: learn kind=bed. The bed rolls only on the breath out
Berit: Drop your shoulders and breathe out as we move her, Sunniva. # learn: ebb-bed kind=bed with=sunniva # aim: Push the bed with Sunniva. It only moves when you breathe out.

+ [Go on. # learned]

- Berit: You held your breath the whole way.
```

---

### 5. Lift hall: Sunniva arrives unannounced in the text and acts surprised by her own offer (`six` and `sunniva_asks`, lines 457, 464 and 467)

Sunniva was last seen three floors up in maternity. Line 457 says `"The lift has come, and gone, and nobody got into it."` without mentioning that Sunniva got out of it, so she appears in the text on line 464 out of nowhere (Fault 2). Then on line 464 she offers `"From the top, or this once more?"` (leaving `"From the top"` vague on first asking, as in chapter two's `pell_asks`), and three lines later on line 467 she responds to Berit accepting her own offer with surprise: `"All of it, from Ambrose on?"` (Fault 1 and contradiction). Bringing Sunniva out of the lift on line 457, naming Ambrose's part on line 464, and removing the surprised question on line 467 fixes all three in one pass.

**As it is:**

```ink
The lift has come, and gone, and nobody got into it. # beat
-> sunniva_asks

// ------------------------------------------------------------------
// Sunniva asks what Pell asks in chapter two and Noor in chapter three, and again after every run. She has her coat over one arm: she walks in from the lift during ebb-six
=== sunniva_asks ===
~ c05_stage = "asks"
Sunniva: {I'm off shift, and I'm not tired. From the top, or this once more?|Again? From the top, or just mine?|You've gone a good colour. Again?|Again?} # music: off # aim: Answer Sunniva.

+ [From the top. # say]
    Sunniva: {All of it, from Ambrose on? Go on. I'll mind the coats.|Out before you start.} # learn: ebb-top kind=top with=sunniva at=hall-floor # aim: Dance all of it, from the beginning to the end of Ebb.
```

**As I would have it:**

```ink
The lift came and went. Sunniva got out, and nobody got in. # beat
-> sunniva_asks

// ------------------------------------------------------------------
// Sunniva asks what Pell asks in chapter two and Noor in chapter three, and again after every run. She has her coat over one arm: she walks in from the lift during ebb-six
=== sunniva_asks ===
~ c05_stage = "asks"
Sunniva: {I'm off shift, and I'm not tired. From Ambrose's part, or mine once more?|Again? From the top, or just mine?|You've gone a good colour. Again?|Again?} # music: off # aim: Answer Sunniva.

+ [From the top. # say]
    Sunniva: {Right from Ambrose, then. I'll mind the coats.|Out before you start.} # learn: ebb-top kind=top with=sunniva at=hall-floor # aim: Dance all of it, from the beginning to the end of Ebb.
```

---

## Answers to the three questions

### 1. Is Sunniva a particular person or a type? What does she want from Berit, and does she talk like nobody else in the game?

**Mostly a particular person, with a few patches where she slips into a brisk nurse type or a mouthpiece for the chapter's theme.**

What makes her solid and particular is concrete and hers alone: dodging Berit for eleven years by taking the other lift (`"There are two lifts. It's not hard."`), wearing down one arm of her armchair while the seat stays new, the worn-out right shoulder (`"Two thousand babies. They all come out on the same side."`), eating the wrong peppermint tin of her mother's back pills and sleeping till four thinking it was grief, throwing up round the back at rehearsals (`"I was very punctual."`), and answering the gap on the baby wall with one word (`"Yes."`) rather than a speech. None of that is transparent or vague.

Where she blurs toward a type is in a run of clean thematic aphorisms through the middle of the chapter: line 112 (`"It's one woman, breathing. There are six people round her, and none of them looks."`), line 256 (`"Everybody rushes that one. They think that if it's stopped, it's over."`), line 300 (`"You're on your hands with nothing in you, and it still isn't over."`), and line 315 (`"They breathe in first. Everybody only hears the yell."`). One or two of those land well; stacked together, they make her sound slightly too aware of her own metaphor. Line 112 is the clear cut (mended in the table), and line 256 improves when turned back onto herself (`"I always rushed that one."`).

**What she wants from Berit:** in the first half, her want is concrete and drives the scenes well. She wants to examine Berit's knee, and underneath it to learn whether she did permanent harm on opening night. Line 196 (`"I can't explain Ebb standing up"`) currently hides that want at the exact moment she should claim her half of the swap; mending line 196 restores it. After the peppermint tin clears her guilt (line 375), her want goes quiet while she serves as the chapter's rehearsal prompt (`sunniva_asks`, `"I'm off shift, and I'm not tired."`), and then pivots sharply on line 515 to a second want (`"Tell me I needn't."`). That second want is prepared by the bad shoulder and the crossed-off shifts (if the player inspected the menu), and `"I want to hear what it sounds like."` is sharp, though coming straight off `"I'm off shift, and I'm not tired"` makes the shift from energetic colleague to exhausted woman asking to be excused feel slightly sudden.

**Does she talk like nobody else in the game?** Almost, though she shares more ground with Noor and Pell than Casimir or Piet do. Like Noor, she speaks in short practical orders (`"Take that end."`, `"Last door along, and don't bump her."`, `"Get up."`, `"Sit down a minute."`) and one-word deflections (`"It's a tin."`, `"Lino."`, `"Yes."`). Like Pell and Berit, she uses the game's house understatement (`"I'd have spilled the tea."`, `"The other one's retiring."`). What sets her apart when she is at her best is bossy bedside warmth: Noor keeps people at rope's length and Pell keeps them at the prompt desk, while Sunniva puts her hands straight on your back and orders you to rest (`"There's a bed under you. It's paid for."`, `"Ring if you want me, and ring if you don't."`, `"You've gone a good colour."`, `"Oh, for heaven's sake."`). Notice too that `plan.md` says the bell cuts her sentences off and she picks them up later; in the ink that happens only once (lines 131 and 184). Her voice works well once the player-facing explanations (lines 112, 209, 751) are stripped out of her mouth.

### 2. Odile Rask appears at the end. Does it earn its place, or does it steal the finale's?

**It half earns its place, and it steals from both Chapter 5's ending and Chapter 8's finale. As written, it tries to do too much in one crowded lift lobby.**

**What earns its place in Chapter 5:**
- Moving Odile off page 1 was right so that the chapter opens with Sunniva.
- Chapter 6 needs Berit to know two things: the knee was never hurt, and Odile never cancelled Inward (`"Ten o'clock tomorrow... Nobody came."`). Putting Odile's refusal (`"Right for what? ... Ask somebody who has to do it."`) straight before Sunniva's decision is tight dramaturgy: Berit tries once more to hand authority back to her choreographer, is turned down to her face, and has to decide for Sunniva thirty seconds later.

**What steals from Chapter 5 and Chapter 8:**
- **It steals Chapter 5's ending from Sunniva.** Chapters 1 to 4 all end on their own dancer before a quiet final beat for Berit alone. Here, the instant Odile speaks on line 495, the legendary choreographer built up for four chapters takes over the room. Sunniva, right after her own decision and showing, is pushed to the margin (`"Well, not me. I'm off shift."`) while forty-five lines dump three series-wide revelations on the way into a lift.
- **It spends Chapter 8's signature ear-witnessing trick three chapters early.** Both `bible.md` (line 466) and `outline-eight.md` (line 594) save a defining image for the finale: Odile sitting in the wing during the performance, unable to see, calling who is landing and asking what is happening in an empty light. Having Odile sit through Sunniva's showing and call all three forms by ear (lines 556, 562 to 564, 569) uses that exact payoff up in a hospital lobby at six in the morning.
- **Line 617 (`"I didn't make that one. I saw it."`) plus the shutting lift doors steals Chapter 8's staircase reveal and feels like a serial cliffhanger.** `"Ten o'clock tomorrow"` and `"The way you do it when you're by yourself"` belong in Chapter 5 to power Chapter 6 and 7. Pushing on to `"I saw it."` and slamming the lift doors on `"Where did you see it?"` undercuts the game's dry restraint and borrows straight from Chapter 8's back-stairs scene.
- **The staging exposes the game's loop.** Odile has to arrive two hours early for an eight o'clock eye clinic and sit silent with her back turned through `ebb-six` and as many runs of `From the top`, `Ebb once more`, and `by heart` as the player chooses, speaking only when the player exits `sunniva_asks`.

**Recommendation for the developer:** keep `"Right for what?"`, `"Ten o'clock tomorrow"`, and `"The way you do it when you're by yourself"` in Chapter 5 (or at the start of Chapter 6), because the middle act needs them. Cut Odile staying to judge Sunniva's showing by ear (save that for the wing in Chapter 8), cut `"I didn't make that one. I saw it."` and the lift-door cliffhanger (save the staircase for Chapter 8), and let Odile either cross paths with Berit briefly *after* Sunniva's showing or have a short, separate waiting-room coda of her own so Sunniva keeps her own chapter's close. Because the developer has not yet ruled on cutting Odile, the table below mends lines 495 to 624 as the script currently stands.

### 3. The breath (out for five, in for four) is taught in words before it is played. Is any of that teaching said only so that the player knows it?

**Yes. Four places put gameplay instructions or pulse counts into mouths solely for the player, while the rest of the teaching earns its place as real speech.**

**Said only (or mainly) so that the player knows it:**
1. **Line 71 (`Berit: Out when you push, Sunniva. In when it's rolling.`):** The clearest offender. Before they move the bed, Berit recites the `ebb-bed` rule to a midwife who is pulling the front end backwards, with no noun (`breath`) yet spoken. Real hospital beds do not crawl on an in-breath; `# aim:` already explains the mechanic, so Berit should only speak to Sunniva locking her shoulders.
2. **Line 209 (`Sunniva: In for four. And out for five, and let me have you.`):** Saying the exact numbers `four` and `five` aloud before Sunniva has realised she is doing Ebb's rhythm exists only to prime the player for `ebb-held`, and undermines her shock on line 237. On the bed she should stay in plain midwife voice (`"Breathe in. And out, longer"`), and introduce `"Five out"` and `"Four in"` on line 243 once she remembers Ebb and starts teaching it.
3. **Line 296 (`Berit: And at the top I let go of all of it.`):** `"all of it"` is thinly disguised wording for releasing all three held keyboard keys at the apex of the jump (`# aim: At the top of the jump, let go of everything.`). A dancer in a corridor would say `"at the top of the jump, I breathe out and drop."`
4. **The barks on lines 735, 741 and 751 (`ebb-bed` and `ebb-four`):** Line 735 (`"Don't hold it. It stops when you hold it."`) blurs breath, bed and space bar; line 741 (`"Let go, and lean."`) tells someone moving a labouring patient to let go of a rolling hospital bed; line 751 (`"Let go. All of it. That's right."`) repeats the three-key prompt on a mistake bark.

**Teaching that earns its place as real speech:**
- **Lines 243, 250, 277 and 281 (`ebb-one` to `ebb-four`):** Once Sunniva has her realisation, she is teaching Ebb breath by breath to someone who never danced it. Talking through where the weight and breath go is natural studio talk (needing only `"the breath in"` for `"the in"` on line 277 and a short bridge on line 289).
- **Lines 433 to 435 (`Wen: How many?` / `Berit: Out for five, and in for four...`):** Wen always asks for the count, so Berit answering with five and four is completely motivated. Only the last clause (`"When I go low, you go low."`) fails because the porters have their backs turned and cannot see her go low (`"When I breathe out, you go low."`).
- **Barks on lines 765 and 805:** `"Out's five. In's four. The rest is only where you happen to be."` and `"You don't have to do the out. You only have to stop doing the in."` both sound like real bodywork and dance coaching while still guiding the player's hand.

---

## Full table of mends

Every line number is from `repo/story/chapter5.ink`. Every `# ...` tag, variable, choice mark, gather mark and id is kept verbatim. No rewritten line contains a dash.

| Line | As it is | Fault | Rewrite |
|---:|---|---|---|
| 71 | `Berit: Out when you push, Sunniva. In when it's rolling. # learn: ebb-bed kind=bed with=sunniva # aim: Push the bed with Sunniva. It only moves when you breathe out.` | 1, 2 | `Berit: Drop your shoulders and breathe out as we move her, Sunniva. # learn: ebb-bed kind=bed with=sunniva # aim: Push the bed with Sunniva. It only moves when you breathe out.` |
| 93 | `Sunniva: Not that chair. That one's mine. # scene: midwives-room # way: In at the lit door. # aim: Get Sunniva to show you Ebb. # act: sideways` | other | `Sunniva: Not the armchair. That one's mine. # scene: midwives-room # way: In at the lit door. # aim: Get Sunniva to show you Ebb. # act: sideways` |
| 108 | `    Sunniva: Ebb first.` | 2 | `    Sunniva: Ebb first, then the knee.` |
| 112 | `Sunniva: It's one woman, breathing. There are six people round her, and none of them looks. Mind the lamp. # act: sunniva-up` | 1, 2 | `Sunniva: If it was, I will. Don't stare. Six of them round me, and nobody looked. Mind the lamp. # act: sunniva-up` |
| 196 | `Sunniva: I can't explain Ebb standing up. Lie on the bed, on your side. I'll have your back.` | 1, other | `Sunniva: My turn. Lie on the bed, on your side, and I'll look at that knee.` |
| 209 | `Sunniva: In for four. And out for five, and let me have you. # learn: ebb-held kind=breathe with=sunniva # aim: Lie still and breathe with Sunniva. Let go for longer than you hold.` | 1, other | `Sunniva: Breathe in. And out, longer, and let me have you. # learn: ebb-held kind=breathe with=sunniva # aim: Lie still and breathe with Sunniva. Let go for longer than you hold.` |
| 225 | `Berit: In Ebb, when you go down, you breathe in.` | 2 | `Berit: Just now, in Ebb, you breathed in to go down.` |
| 231 | `* [Which way round do you teach it? # say]` | 2 | `* [Which way round do you teach breathing? # say]` |
| 243 | `Sunniva: Out, and you go over low, and back. In, and it turns you round. # learn: ebb-one kind=phrase with=sunniva at=lino # aim: Learn the first breath with Sunniva. Out for five, and in for four.` | 2 (pairs with 209) | `Sunniva: Five out, and you go over low, and back. Four in, and it turns you round. # learn: ebb-one kind=phrase with=sunniva at=lino # aim: Learn the first breath with Sunniva. Out for five, and in for four.` |
| 256 | `Sunniva: Everybody rushes that one. They think that if it's stopped, it's over. # beat` | 1 | `Sunniva: I always rushed that one. You think that if it's stopped, it's over. # beat` |
| 260 | `Sunniva: Four again. The next bit runs, and there's no room for it in here. I'll see you in the corridor. # act: sunniva-out # aim: Go out to the corridor.` | 2 | `Sunniva: Four again. The next bit runs. No room in here. Meet me in the corridor once she's settled. # act: sunniva-out # aim: Go out to the corridor.` |
| 277 | `Sunniva: This time you sit back, right down, till there's nothing left. And the in walks you out of it. # learn: ebb-three kind=phrase with=sunniva at=corridor-floor # aim: Learn the third breath. Sit back on the out, and let the in carry you up.` | 1 | `Sunniva: This time you sit back, right down, till there's nothing left. And the breath in walks you out of it. # learn: ebb-three kind=phrase with=sunniva at=corridor-floor # aim: Learn the third breath. Sit back on the out, and let the in carry you up.` |
| 289 | `Berit: You run on the breath in?` | 2 | `Berit: Wait. Down on the out, so you run on the breath in?` |
| 296 | `Berit: And at the top I let go of all of it. # learn: ebb-four kind=phrase with=sunniva at=corridor-floor # aim: Run and jump on the breath in. At the top of the jump, let go of everything.` | 1 | `Berit: And at the top of the jump, I breathe out and drop. # learn: ebb-four kind=phrase with=sunniva at=corridor-floor # aim: Run and jump on the breath in. At the top of the jump, let go of everything.` |
| 302 | `Berit: What does it look like from there?` | 1, other | `Berit: What did the others look like from down there?` |
| 339 | `- She takes a peppermint tin out of her pocket. It has tape round it, and on the tape it says NO. # act: tin-out # aim: Find out what is in Sunniva's tin.` | 2, other | `-`<br>`{ c05_tin:`<br>`    She takes that taped tin out of her pocket. # act: tin-out # aim: Find out what is in Sunniva's tin.`<br>`- else:`<br>`    She takes a peppermint tin out of her pocket. It has tape round it, and on the tape it says NO. # act: tin-out # aim: Find out what is in Sunniva's tin.`<br>`}` |
| 390 | `- Sunniva: You say that as if it was worse.` | 2 | `- Sunniva: You say that as if it was worse than the knee.` |
| 395 | `* [Ask her about the gap in the photographs. # say]` | 1, 2, other | `* [That gap in the photographs? # say]` |
| 406 | `Sunniva: In this place? Go and stand by the lifts. # aim: Go down to the lifts.` | 2 | `Sunniva: In this place? Go and stand by the lifts at six. # aim: Go down to the lifts.` |
| 417 | `Six people are waiting for the lifts, and they've all got their backs to you. # scene: lift-hall # way: Down in the hall, at six in the morning. # music: off # aim: Get the porters to help you with Ebb.` | other | `Six porters are waiting for the lifts, and they've all got their backs to you. # scene: lift-hall # way: Down in the hall, at six in the morning. # music: off # aim: Get the porters to help you with Ebb.` |
| 435 | `Berit: Out for five, and in for four. I'll do it behind you, and you'll hear me. When I go low, you go low.` | 1, other | `Berit: Out for five, and in for four. I'll do it behind you, and you'll hear me. When I breathe out, you go low.` |
| 449 | `- Berit: Five, six, seven, eight. # act: backs # learn: ebb-six kind=phrase writes=sure_ebb most=0.9 with=wen at=hall-floor # aim: Dance Ebb for the porters. They breathe when you breathe.` | 2 | `- Berit: On my breath. Five, six, seven, eight. # act: backs # learn: ebb-six kind=phrase writes=sure_ebb most=0.9 with=wen at=hall-floor # aim: Dance Ebb for the porters. They breathe when you breathe.` |
| 457 | `The lift has come, and gone, and nobody got into it. # beat` | 2 | `The lift came and went. Sunniva got out, and nobody got in. # beat` |
| 464 | `Sunniva: {I'm off shift, and I'm not tired. From the top, or this once more?\|Again? From the top, or just mine?\|You've gone a good colour. Again?\|Again?} # music: off # aim: Answer Sunniva.` | 2 | `Sunniva: {I'm off shift, and I'm not tired. From Ambrose's part, or mine once more?\|Again? From the top, or just mine?\|You've gone a good colour. Again?\|Again?} # music: off # aim: Answer Sunniva.` |
| 467 | `    Sunniva: {All of it, from Ambrose on? Go on. I'll mind the coats.\|Out before you start.} # learn: ebb-top kind=top with=sunniva at=hall-floor # aim: Dance all of it, from the beginning to the end of Ebb.` | 1, other | `    Sunniva: {Right from Ambrose, then. I'll mind the coats.\|Out before you start.} # learn: ebb-top kind=top with=sunniva at=hall-floor # aim: Dance all of it, from the beginning to the end of Ebb.` |
| 495 | `Odile: That's a dancer, or a very careful burglar. # act: odile-speaks # aim: Find out who is in the wheelchair.` | 2 | `Odile: Those landings. That's a dancer, or a very careful burglar. # act: odile-speaks # aim: Find out who is in the wheelchair.` |
| 505 | `* [Am I doing it right? # say]` | 2 | `* [You heard us. Am I doing it right? # say]` |
| 536 | `    Sunniva: And if somebody asks who it was for?` | 2 | `    Sunniva: And if somebody asks who the empty space is for?` |
| 554 | `    The porters turn their backs. She lets go, and for five there's nobody in that uniform at all. # act: places-ebb # dance: ebb-restored memory=0.1 at=hall-floor # music: ebb-certain # aim: Watch Ebb, as it was.` | 2 | `    The porters turn their backs. She lets go, and for five breaths there's nobody in that uniform at all. # act: places-ebb # dance: ebb-restored memory=0.1 at=hall-floor # music: ebb-certain # aim: Watch Ebb, as it was.` |
| 556 | `    Odile: Who was that? One hand came down before the other.` | 1, other | `    Odile: Sunniva. One hand came down before the other.` |
| 579 | `Berit: It was a pity that you cancelled it, Odile. # aim: Ask Odile why she stopped Inward.` | 2 | `Berit: Seeing that, it was a pity you cancelled Inward, Odile. # aim: Ask Odile why she stopped Inward.` |
| 597 | `* [Why didn't you ask us? # say]` | 2 | `* [Why didn't you ring us? # say]` |
| 605 | `Berit: "Take it inward."` | 2 | `Berit: I tried. "Take it inward."` |
| 622 | `- Oskar: Mind your fingers. # act: lift-goes # beat` | 2 | `- The doors are shutting.`<br>`Oskar: Mind your fingers. # act: lift-goes # beat` |
| 624 | `Sunniva: Somebody will have to tell the others that. # aim: Go home.` | 2 | `Sunniva: Somebody has to tell the others about ten o'clock. And the knee. # aim: Go home.` |
| 661 | `    HANDS: Two teas. The cups are still warm in the rack.` | other | `    HANDS: Still warm under the spout. Two wet rings on the tray.` |
| 669 | `    {c05_stage == "night":Five of them, folded, and one that somebody has parked very badly.\|There are five of them. The sixth is by the lifts, with a coat in it.}` | other | `    Five of them, folded{c05_stage == "night":, and one that somebody has parked very badly.\|. The sixth is in use.}` |
| 685 | `    - "end": Sunniva: Ask her. She won't bite. She hasn't had breakfast.` | 2 | `    - "end": Sunniva: Ask her. She won't bite. Though she hasn't had breakfast.` |
| 686 | `    - else: Mags: Oi. You've left us standing here backwards.` | other | `    - "asks": Sunniva: Wait. Again, or not?`<br>`    - else: Mags: Oi. You've left us standing here backwards.` |
| 689 | `    Mags: Leave that. We're concentrating.` | other | `    { c05_stage:`<br>`    - "night": HANDS: The other lift.`<br>`    - "six": Mags: Leave that. We're concentrating.`<br>`    - else: Sunniva: Leave that.`<br>`    }` |
| 693 | `    EAR: Five out. That was four.` | other | `    EAR: Five out, four in. Nine.` |
| 728 | `    - "bed": Sunniva: Not that way. That's the lift, and I'm not in it.` | other | `    - "bed": HANDS: That's the lift back down. We only just came up.` |
| 733 | `    Sunniva: Leave that. Look at me.` | other | `    { c05_stage == "bed":`<br>`        HANDS: Not now.`<br>`    - else:`<br>`        Sunniva: Leave that. Look at me.`<br>`    }` |
| 735 | `    Berit: Don't hold it. It stops when you hold it.` | 1 | `    Berit: Don't hold your breath. The bed stops when you brace.` |
| 741 | `    Berit: Let go, and lean. It wants to roll.` | 1 | `    Berit: Breathe out, and lean. It wants to roll.` |
| 747 | `    Sunniva waits, right down there, with her hand flat on the floor.` | other | `    Sunniva waits, low in her knees, with her hand flat on the wall.` |
| 749 | `    Sunniva: Sit on it, as if there was a chair. There isn't one.` | 2 | `    Sunniva: Sit back, as if there was a chair. There isn't one.` |
| 751 | `    Sunniva: Let go. All of it. That's right.` | 1, other | `    Sunniva: Empty out at the top. Don't hold it back.` |
| 757 | `    Sunniva: Run while it's coming in. Let go when it's full.` | 2 | `    Sunniva: Run on the breath in. Empty out at the top.` |
| 797 | `    Sunniva: You've seen that one.` | other | `    { c05_stage == "things":`<br>`        HANDS: Seen that one.`<br>`    - else:`<br>`        Sunniva: Leave that.`<br>`    }` |
| 813 | `    Sunniva: Let go first. Then see where you land.` | other | `    Sunniva: Breathe out first. Then go low with it.` |

### Brief reasons for lines not in the top five

- **Line 93:** `pictures.md` gives `midwives-room` only one armchair (and the examination bed), so `"Not that chair."` sounds as if there are two chairs.
- **Line 108:** On the second choice branch, Sunniva's `"Ebb first."` drops the swap, leaving Berit's shared `"All right, a swap."` on line 110 without its return cue.
- **Line 112:** Sunniva recites what Ebb is to Berit, who watched it every day from the side, while ignoring Berit's demand on line 110. Framing the six non-lookers as her discomfort at being stared at answers line 110 and still tells the player.
- **Line 256:** Ebb was Sunniva's solo, so `"Everybody rushes that one."` sounds detached; making it her own habit keeps her particular.
- **Line 260:** Sunniva leaves to answer patient four, and the next line opens at ten past three with Sunniva already back barefoot in the corridor; `"once she's settled"` bridges patient four and the gap of time.
- **Line 277:** `"the in"` as a bare noun reads like compressed shorthand; `"the breath in"` matches line 289.
- **Line 339:** If `c05_tin` is true, Berit already examined the tin on the shelf and talked about it on lines 189 and 190, so introducing `"a peppermint tin... on the tape it says NO"` treats it as unseen.
- **Line 390:** Twenty lines after the knee and tablets, `"worse"` hangs on both branches without saying worse than what.
- **Line 406:** Bridges the jump from half past three in maternity to six in the morning with six porters on shift at the lifts.
- **Line 417:** There are seven people waiting by the lifts (six porters plus Odile in her wheelchair); `"Six porters"` matches the scene and `# aim:`.
- **Line 435:** With their backs turned, the porters cannot see when Berit goes low; they go low when they hear her breathe out.
- **Line 449:** Same fault as chapter two's stage rehearsal: calling `"Five, six, seven, eight."` to hospital porters needs a short teacher cue first.
- **Line 495:** Written originally for Berit walking alone into an empty training room; after a full rehearsal with six porters, `"Those landings."` anchors `"a very careful burglar"`.
- **Line 505:** Berit skips past Odile's remark on `"two good knees"` and drops `"it"` with no spoken noun; `"You heard us."` bridges both.
- **Line 536:** On `saw_wall == false` (half of players), `"who it was for"` points to `"the light"` and puzzles the reader; `"who the empty space is for"` reads cleanly on both paths while keeping the echo of the gap on the wall.
- **Line 554:** `"for five"` leaves the reader briefly guessing between five seconds, pulses, or breaths.
- **Line 556:** Sunniva was arguing about her shoulder five feet from Odile twenty seconds earlier, and Odile's defining trait is naming dancers by their landings; asking `"Who was that?"` breaks both.
- **Line 579:** Changes subject cold after Sunniva's showing and leaves `"it"` pointing to Ebb rather than Inward.
- **Line 597:** Nobody was at the theatre to ask; `"ring us"` matches Odile's `"I might have rung somebody."` on line 596 and `"Why didn't you?"` on line 598.
- **Line 605:** Quoting `"Take it inward."` leaves `"Did you use my note, at least?"` unanswered; `"I tried."` answers it and fits chapter one.
- **Line 622:** Nothing in the text says the lift doors are closing between `"Where did you see it?"` and `"Mind your fingers."`.
- **Line 624:** Thirty lines of solo talk separate `"Ten o'clock tomorrow"` from `"tell the others that"`, so `"that"` points to `"I saw it."` instead of ten o'clock and the knee.
- **Line 661:** Sunniva took both cups with her into the lift (and left them on the maternity window sill), so warm cups cannot still be sitting in a drinks-machine rack; also fires at six in the morning.
- **Line 669:** Calling Odile sitting in the wheelchair `"a coat in it"` clashes before and after she speaks, and `"by the lifts"` becomes untrue once she goes up in `"end"`.
- **Line 685:** `"She won't bite. She hasn't had breakfast."` reverses the usual logic; `"Though"` makes the undercut land at once.
- **Line 686:** During `c05_stage == "asks"`, `ebb-six` is over and Sunniva is waiting for an answer, so Mags should not say the porters are still standing backwards.
- **Line 689:** No `c05_stage` guard, so Mags speaks in the empty hall at ten to one at night (five hours before she arrives) and after the porters leave in `"end"`.
- **Line 693:** Untrue whenever `off2` fires on a pulse other than four, or on holding too long at the top.
- **Lines 728 and 733:** `c05_stage == "bed"` begins before Sunniva comes out of the ward door on line 54, so both barks can make her speak through a closed door ten metres away.
- **Lines 735 and 741:** Disguised space-bar wording; nobody tells a colleague pushing a hospital bed with a patient in labour to `"Let go"` or `"Don't hold it"`.
- **Line 747:** Breath 3 is a deep squat at 1.02 m head height, not on the floor, and Sunniva avoids putting weight on her hands; her palm flat on the wall keeps her signature habit and fits the pose.
- **Line 749:** `"Sit on it"` has no noun for `"it"`.
- **Line 751:** `"All of it"` is three-key wording, and `"That's right."` contradicts an `off1` error bark.
- **Line 757:** `"it"` has no noun and `"Let go"` leans on the key prompt.
- **Line 797:** Fires during `c05_stage == "things"` while Sunniva is out of the room with patient four, and is untrue for the two unexamined objects once she returns.
- **Line 813:** `ebb-one` is breath 1 (low left, low right, two turns) with no jump or landing; `"see where you land"` belongs to breath 4 and 5.

---

## Word count

Spoken and narrated words only (excluding `# ...` tags, speaker labels and ink syntax; contractions counted as one word):

- **Across all 51 mends in the file** (every mandatory line, every conditional branch and every bark together): **74 words added** on lines that grow, **28 words taken away** on lines that shrink, for a net change of **+46 words** (538 words become 584).
- **Main mandatory path:** +41 added, 6 taken away, net **+35 words**.
- **Conditional and optional branches:** +15 added, 9 taken away, net **+6 words** (on a playthrough where `c05_tin` is true, line 339 takes 12 words away; where false, it adds 0).
- **Asides (`bark_` functions):** +18 added, 13 taken away, net **+5 words**.
- **Single playthrough path (excluding barks):** **+15 words** minimum to **+40 words** maximum (**+19 to +40** without taking the optional `"From the top"` run), comfortably inside the limit of about sixty more.
- **Checked on `words.cjs`'s standard paths** (in a scratch copy, `repo/` untouched): Restore 1819 becomes 1838 (**+19**), Leave 1800 becomes 1822 (**+22**), Remake 1820 becomes 1840 (**+20**).

---

## Jokes: what works at once, and what needs a second look

### Jokes that work at once

- **Lines 29 to 36:** `Sunniva: Oh, no.` / `Hold the door!` / `I can't. I've got my hands full.` / `HANDS: She did that with her elbow.`
- **Lines 62 and 64:** `Ines: Is this a bad time?` / `Sunniva: This is Ines. She's having a baby, so it's a very good time.`
- **Lines 66 and 68:** `How long have you been hiding from me?` / `Eleven years. There are two lifts. It's not hard.`
- **Lines 75 to 79:** `You held your breath the whole way.` / `I did not.` / `Ines: You did, you know.`
- **Line 82:** `Ring if you want me, and ring if you don't.`
- **Line 97:** `Piet rang. He talked for an hour, and he didn't say sorry once.`
- **Line 104:** `You go down the steps like a table.`
- **Line 125:** `It looked like somebody putting down heavy shopping.`
- **Line 172:** `SIT DOWN SOMETIMES. PELL.`
- **Line 182:** `Ice. She wanted ice. Where was I?`
- **Line 198:** `KNEE: She's got cold hands.` (Lands even harder once line 196 names the knee.)
- **Lines 202 to 206:** `You're holding yourself up.` / `I'm lying down.` / `You're lying down and holding yourself up. There's a bed under you. It's paid for.`
- **Lines 272 and 274:** `There's a jump in it.` / `Then jump quietly.`
- **Line 287:** `Two thousand babies. They all come out on the same side.`
- **Lines 343 to 377:** The whole peppermint-tin run: `"They were very nice."`, Sunniva's delayed `"What do you mean, they were very nice?"` four lines later, `"I finished it that night, to cheer myself up."` / `"How did you sleep?"` / `"Till four the next afternoon. I thought it was grief."`, and `HANDS: Have one. They're still good.` The sharpest comedy in the chapter.
- **Line 385:** `Nobody has a contraction for four minutes and ten seconds.`
- **Line 406:** `In this place? Go and stand by the lifts.`
- **Lines 419 to 429:** `If that's Berit, we're on the clock.` / `Nobody else stands behind people and looks at their feet.` / `One lift's stuck, and the other one's thinking about it. I've got a lady here for Eyes, at eight.` / `It's six.` / `She doesn't like to be late.`
- **Lines 443 and 446:** `Wen: Like cows in the rain.` / `Mags: This one I like.`
- **Line 457:** `The lift has come, and gone, and nobody got into it.`
- **Lines 471 to 473:** `I never saw the rest of it. I was always round the back, being sick.` / `At rehearsals?` / `I was very punctual.`
- **Line 529:** `I've told two thousand women that they could do it. It's a horrible thing to say to somebody.`
- **Line 557:** `Sunniva: The other one's retiring.`
- **Lines 562 to 564:** `Odile: Who's dancing?` / `Berit: Nobody.` / `Odile: It's very well attended.`
- **Line 593:** `Sunniva: I was asleep. I'd had the wrong tin.`
- **Lines 626 and 628:** `Yes.` / `Well, not me. I'm off shift.`
- **Barks that land at once:** lines 656 (`under Laundry`), 660 (`They all come out of one pipe`), 665 (`BACK IN FIVE MINUTES. It has gone brown at the edges`), 671 (`Not the stairs`), 699 (`I'm still in. Am I meant to be in?`), 737 (`It's the brakes. It's not me`), 745 (`Something's holding on. It might be us`), 749 (`as if there was a chair. There isn't one`), 773 (`The seat looks new`), 779 and 781 (`It's a hat. It isn't a hat.` / `It's a womb. Everybody tries it on. Don't.`), 786 (`We don't need a lie-down`), 788 (`Not that one. There's a biscuit tin`), 791 (`Nobody's having anything for five minutes`), 801 (`We're not holding anything. All right. We are`), and 807 (`You're holding your breath. I should know`).

### Jokes that need the reader to go back

- **Lines 131 and 184 (`Don't touch the.` / `"Don't touch the."`):** With a full stop and no dash, and the call bell already rung on line 128, a first-time reader may briefly think a word was missed on line 131 before realising Sunniva walked out mid-sentence. Line 184 saves the joke when Berit quotes it back, so it pays off on the return rather than at once.
- **Line 229 (`You can't. There's somebody in there already.`):** A dry comparison between full lungs and a pregnant belly, though `"somebody"` makes a reader blink for a beat before smiling. Kept untouched as it fits the room and rewards the pause.
- **Lines 302 and 304 (`What does it look like from there?` / `Lino.`):** Great punchline, currently tripped up because Berit was the one just down on her hands while Sunniva stayed upright. Mended in the table so `"Lino."` lands straight away.
- **Line 495 (`That's a dancer, or a very careful burglar.`):** Transplanted from an empty-room entrance; after a rehearsal with six porters, the reader has to think back to Berit's quiet jump to see why `"burglar"` fits. Mended in the table with `"Those landings."`.
- **Line 661 (`Two teas. The cups are still warm in the rack.`):** Makes the reader look back at line 27 wondering why warm cups are still sitting in a rack when Sunniva took both cups into the lift. Mended in the table.
- **Line 685 (`Ask her. She won't bite. She hasn't had breakfast.`):** Reverses the usual reason somebody will not bite (hungry people bite more, not less), so the reader pauses to see whether it is backwards or an ironic undercut. Mended in the table with `"Though"`.

---

## What I was not sure of

- **The two cups of tea and the lift's direction (line 27, line 661 and line 717):** Line 27 says `"The lift comes down by itself, and opens."` with Sunniva holding two cups of tea, and line 717 puts those two untouched cups on the maternity corridor window sill. If she bought them from the lobby drinks machine to take upstairs, the lift did not come down; if she brought them down from maternity (where the midwives' room already has a hot kettle), it is unclear why she carried two teas down to the empty ground floor and straight back up untouched. Mending line 661 removes the impossible warm cups in the rack, though line 27's `"comes down"` may still want checking against `# act: lift-opens`.
- **Line 131 (`Don't touch the.`) without a dash:** Keeping the full stop obeys the no-dash rule and matches line 184's quote. If playtesters read line 131 as an editing slip rather than an interrupted exit, moving `# act: call-bell` onto line 131 or adding a short beat (`The door shuts behind her.`) would make the cut unmistakable.
- **Line 107 (`She puts her hand flat on the wall, and it's a moment before she speaks.`):** Line 235 has `# act: palm-wall`, whereas line 107 has no `# act:` tag, and line 93 put Sunniva sitting sideways in the armchair. Worth checking in the engine whether she can reach a wall from that chair or puts her hand on the chair arm instead.
- **Line 632 (`* [Go out with her. # at: front-door]`) into `way_out` line 640 (`# by: rail-end # until: Walk to the front door.`):** If choosing line 632 already walks Berit to `front-door` on the far left, she is already past `rail-end` and at the front door before `way_out` starts. That is a spot layout question rather than a dialogue fault, so both lines are left as written.
- **Line 725 (`Nineteen pairs, outside nineteen doors. They all point home.`):** A lovely echo of Ambrose's pattens, though `pictures.md` shows only two wide ward doors in the thirteen-metre picture, and a player may briefly wonder which way `"home"` is from an indoor hospital corridor.
- **Berit's shoes at six in the morning (lines 262 and 495):** Berit takes her shoes off on line 262 to dance in the corridor and nothing puts them back on before `six`, while `plan.md` notes only that Sunniva is barefoot from page 5. Line 495's mend uses `"Those landings."` rather than `"Bare feet."` so it works either way.
- **Whether Odile stays at the end of Chapter 5:** Because the developer has not yet approved Odile's appearance here, the table mends `odile` and `ten_o_clock` as written. If the developer agrees with Question 2 and trims or moves Odile, lines 556, 562 to 564, 569, and 617 to 622 would be cut or relocated rather than patched.
