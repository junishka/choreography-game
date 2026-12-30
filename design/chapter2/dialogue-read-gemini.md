# Chapter two dialogue read, by Gemini (G7)

> **Passed on by the Mac chat that has C3, 30 December.** Gemini read `story/chapter2.ink` as it was on main at `908d759`. Its line numbers are that file's. I checked that the six lines it quotes in its five worst places are in the ink as it quotes them, and nothing more: the judgement of each line and every rewrite is Gemini's, unread against play. The ink is the cloud session's to mend.


Read aloud against `repo/story/chapter2.ink` as it stands on main, after `words-mends.md`, the rehearsal rebuild (`watched-and-danced.md`), the walk to the bench, `"Five, six, seven, eight."`, and the new knot `pell_asks`. Every knot, choice, branch and `bark_` function was checked against the two faults in the brief:

- **1:** a thing nobody would say there (what both speakers can see or already know, a stage direction or key prompt in a mouth, or exposition told only for the player).
- **2:** a missing bridge (a cut that left an answer without its question, a turn with no link, a pronoun with no noun, or a thing spoken of before it was brought in).
- **other:** a new contradiction left by a recent mend or rebuild, a slip of voice, or an untrue bark.

Points already mended in `words-mends.md` are not repeated. Where a mend or a later rebuild made a new fault, it is marked below.

## The five worst places first

### 1. Studio: the shortened showing from eight breaks the count exchange (`vold_studio`, lines 58, 62, 68 and 70)

When `herring-warped` was cut from counts 1 to 12 down to counts 8 to 12, four lines stopped fitting together. On line 58 Casimir says `"That's where Herring starts."` and then jumps straight to count 8 with no reason a teacher would give (Fault 1 and 2). On line 62 `EAR: Twelve.` gives no sign where the five counts began (Fault 2). Worst of all, on the HANDS choice (lines 68 and 70), HANDS claim to `"Count it again"` and say `"We ran out at ten, and started again."`, which is impossible on a five-count excerpt (a new fault made by the cut).

**As it is:**

```ink
- Casimir: That's where Herring starts. Stand up, and watch the end, from eight. # dance: herring-warped memory=0.1 at=mirror # music: shoal

It ends in a bow. You don't remember a bow. # music: off

EAR: Twelve.

Your ear is the newest of the parts that talk to you. It only counts.

* [It was thirteen. # say]
    Casimir: You weren't in Herring. Did you buy a ticket?
* [Count it again on your fingers, where he can see. # voice: HANDS # at: casimir # do: hold]
    ~ heed_hands++
    HANDS: Twelve. We ran out at ten, and started again.
```

**As I would have it:**

```ink
- Casimir: That's where Herring starts. I'll spare you the walk. Watch the end, from eight. # dance: herring-warped memory=0.1 at=mirror # music: shoal

It ends in a bow. You don't remember a bow. # music: off

EAR: Eight to twelve.

Your ear is the newest of the parts that talk to you. It only counts.

* [It was thirteen. # say]
    Casimir: You weren't in Herring. Did you buy a ticket?
* [Count it out on your fingers, where he can see. # voice: HANDS # at: casimir # do: hold]
    ~ heed_hands++
    HANDS: Eight to twelve. We had the other hand waiting.
```

---

### 2. Bench: the envelope arrives on both branches with a gap (`bench`, lines 302, 304 and 311)

Both branches stumble right after Ambrose's shoes. If the player skipped the envelope in the store (line 304), Berit asks `"What's that you've got there?"` when neither the text nor the figure shows him holding anything yet (`# act: envelope-out` does not fire until line 308, Fault 2). If the player saw the envelope in the store (line 302), Berit changes the subject without a link to her earlier wait (`"You'd like to see if he mentions it."`), and mend 8 on line 311 (`"HANDS: Ours. He went back for it."`) made a new fault: he walked straight out of the studio door backwards while she watched, so stating as fact that he went back into the store clashes with what the player just saw.

**As it is:**

```ink
{ c02_saw_envelope:
    Berit: What's in the envelope with my name on it? # aim: Ask Casimir about the envelope.
- else:
    Berit: What's that you've got there? # aim: Find out what Casimir is holding.
}

// NEW: act envelope-out
Casimir: A year's work abroad. The director gave it to me for you, the morning after. # act: envelope-out

{ c02_saw_envelope:
    HANDS: Ours. He went back for it.
- else:
    It's an envelope, gone yellow and still stuck down. Your name is on it.
}
```

**As I would have it:**

```ink
{ c02_saw_envelope:
    Berit: You never mentioned the envelope with my name on it. What's in it? # aim: Ask Casimir about the envelope.
- else:
    His hand goes into his coat, and stops there.
    Berit: What's that you've got there? # aim: Find out what Casimir is holding.
}

// NEW: act envelope-out
Casimir: A year's work abroad. The director gave it to me for you, the morning after. # act: envelope-out

{ c02_saw_envelope:
    HANDS: Ours. He must have gone back for it.
- else:
    It's an envelope, gone yellow and still stuck down. Your name is on it.
}
```

---

### 3. Square: asking what both can see, and the dangling `"So"` after the trams leave (`square`, lines 229, 231 and 240)

On line 229 Casimir asks `"What are they all looking at?"` when both of them are standing facing the old man with the cake box crossing in front of them (Fault 1: a feed line asking what both speakers can see). Asking `"Why aren't they getting on?"` fits Casimir's impatience and prepares `"She's very slow."` in Restore, with two words added to Berit's reply on line 231 so it answers him cleanly. Then, when `herring-far-side` moved from the studio to the square, line 240 was left starting with a dangling `"So"` right after the bow exchange and the departure of both trams, with no bridge saying why they are suddenly dancing counts 7 to 10 in the empty street (Fault 2, new from the move).

**As it is:**

```ink
Casimir: What are they all looking at?

Berit: Whoever's last. That's your thirteenth count, Casimir. You all got across, and then you looked back for the one who hadn't.

Casimir: I put a bow there.

Berit: You did. It's a good bow.

Casimir: It's a very good bow. # beat

// Counts 7 to 10: up, down, the turn with the knee, the kick. The one piece she has not had: the way over and the way back she has run with the crowd. The square empties first, so that there is room for the kick
Casimir: So there's only the far side. Up on seven, down on eight, turn on nine, and kick. # act: tram-goes # learn: herring-far-side kind=phrase with=casimir at=square # aim: Learn the far side. Up, down, turn, and kick.
```

**As I would have it:**

```ink
Casimir: Why aren't they getting on?

Berit: Waiting for whoever's last. That's your thirteenth count, Casimir. You all got across, and then you looked back for the one who hadn't.

Casimir: I put a bow there.

Berit: You did. It's a good bow.

Casimir: It's a very good bow. # beat

// Counts 7 to 10: up, down, the turn with the knee, the kick. The one piece she has not had: the way over and the way back she has run with the crowd. The square empties first, so that there is room for the kick
Casimir: The square is ours now. Only the far side left. Up on seven, down on eight, turn on nine, and kick. # act: tram-goes # learn: herring-far-side kind=phrase with=casimir at=square # aim: Learn the far side. Up, down, turn, and kick.
```

---

### 4. Stage: the new knot `pell_asks` leaves `"From the top"` vague and puts interface text in Berit's mouth (`pell_asks`, lines 427 and 435)

Casimir already said `"From the top, then."` on the square to mean count 1 of Herring. When Pell asks `"From the top, Lome? Or Herring once more?"` on line 427, a player is not told until after choosing it that `"From the top"` starts back at Ambrose's part (Fault 2). On line 435, `+ [That will do. Go on. # say]` prints `"Go on."` as Berit's spoken reply to Pell (Fault 1: nobody answers an either-or rehearsal question with `"Go on."`, which is button wording).

**As it is:**

```ink
Pell: {From the top, Lome? Or Herring once more?|Again? From the top, or Herring?|The tea's cold. From the top, or Herring?|From the top, or Herring?} # music: off # aim: Answer Pell.

+ [From the top. # say]
    {The porters stand back to the wall and look at you.|The porters stand back to the wall. Wen has a pencil.|The porters stand back to the wall.} # learn: from-the-top kind=top at=bare-stage # aim: Dance all of it, from the beginning to the end of Herring.
    ++ [Go on. # learned]
+ [Herring once more. # say]
    Wen: {Places. I've written them down.|Same places.} # learn: herring-again kind=phrase at=bare-stage # aim: Dance Herring once more, with the porters round you.
    ++ [Go on. # learned]
+ [That will do. Go on. # say]
    -> herring_decision
```

**As I would have it:**

```ink
Pell: {From the top, Lome, Ambrose's part and all? Or Herring once more?|Again? From the top, or Herring?|The tea's cold. From the top, or Herring?|From the top, or Herring?} # music: off # aim: Answer Pell.

+ [From the top. # say]
    {The porters step back to the wall and look at you.|The porters step back to the wall. Wen has a pencil.|The porters step back to the wall.} # learn: from-the-top kind=top at=bare-stage # aim: Dance all of it, from the beginning to the end of Herring.
    ++ [Go on. # learned]
+ [Herring once more. # say]
    Wen: {Places. I've written them down.|Same places.} # learn: herring-again kind=phrase at=bare-stage # aim: Dance Herring once more, with the porters round you.
    ++ [Go on. # learned]
+ [Neither. That will do. # say]
    -> herring_decision
```

---

### 5. Stage: unannounced chalk marks, and `"Five, six, seven, eight."` lost `"with me"` (`porters`, lines 384 and 394)

Right after Oskar says `"That'll be me."`, line 384 describes him and lights up four chalk numbers on the floor with no word from Berit telling the porters she is going to place them (Fault 2). Ten lines later, when `"One, two, three. Now with me."` was replaced by `"Five, six, seven, eight."` on line 394, the cue to follow her was lost: Berit steps onto her mark and calls four numbers at eight hospital porters without telling them to move on her count (Fault 2, made by the count-in mend; a real teacher gives the cue before `"Five, six, seven, eight."`, never after).

**As it is:**

```ink
Oskar: That'll be me.

// NEW: the kind place, with people instead of shoes. Each of the three follows her to a number chalked on the floor, and the eight end as a loose shoal round the mark that is hers
Oskar is the size of a door, and he's afraid of being in the way. # learn: herring-places kind=place with=wen # aim: Lead Wen, Mags and Oskar each to a chalk mark. The others go with them.

+ [Go on. # learned]
~ c02_stage = "middle"

- Casimir: And you, Berit? Where do you go?

* [Stand on the mark that's left, in the middle of them. # at: bare-stage]

// NEW: the phrase, in the middle of the porters. She counts three and they do it with her, not well. It goes wrong by itself after count six, and they go on without her
- Berit: Five, six, seven, eight. # learn: herring-middle kind=phrase with=wen at=bare-stage # aim: Hold the count for the porters. Dance Herring in the middle of them.
```

**As I would have it:**

```ink
Oskar: That'll be me.

// NEW: the kind place, with people instead of shoes. Each of the three follows her to a number chalked on the floor, and the eight end as a loose shoal round the mark that is hers
Oskar is the size of a door, and he's afraid of being in the way.
Berit: Not if I place you. Follow me to your marks. # learn: herring-places kind=place with=wen # aim: Lead Wen, Mags and Oskar each to a chalk mark. The others go with them.

+ [Go on. # learned]
~ c02_stage = "middle"

- Casimir: And you, Berit? Where do you go?

* [Stand on the mark that's left, in the middle of them. # at: bare-stage]

// NEW: the phrase, in the middle of the porters. She counts three and they do it with her, not well. It goes wrong by itself after count six, and they go on without her
- Berit: With me, on my count. Five, six, seven, eight. # learn: herring-middle kind=phrase with=wen at=bare-stage # aim: Hold the count for the porters. Dance Herring in the middle of them.
```

---

## Full table of mends

Every line number is from `repo/story/chapter2.ink`. Every `# ...` tag, variable, choice mark, gather mark and id is kept verbatim. No rewritten line contains a dash.

| Line | As it is | Fault | Rewrite |
|---:|---|---|---|
| 42 | `Casimir: Ambrose is modest. I had mine out when I was small.` | 2 | `Casimir: Ambrose kept his modesty. I had mine taken out when I was small.` |
| 53 | `Casimir: Down for two. Then up, and down, and up. # learn: herring-rise kind=rise with=casimir at=mirror # aim: Get up off the floor with Casimir. Down for two, up, down, up.` | 1 | `Casimir: Stay low for two. Then up, fold down, and up. # learn: herring-rise kind=rise with=casimir at=mirror # aim: Get up off the floor with Casimir. Down for two, up, down, up.` |
| 58 | `- Casimir: That's where Herring starts. Stand up, and watch the end, from eight. # dance: herring-warped memory=0.1 at=mirror # music: shoal` | 1, 2 | `- Casimir: That's where Herring starts. I'll spare you the walk. Watch the end, from eight. # dance: herring-warped memory=0.1 at=mirror # music: shoal` |
| 62 | `EAR: Twelve.` | 2 | `EAR: Eight to twelve.` |
| 68 | `* [Count it again on your fingers, where he can see. # voice: HANDS # at: casimir # do: hold]` | other (new fault from 8 to 12 cut) | `* [Count it out on your fingers, where he can see. # voice: HANDS # at: casimir # do: hold]` |
| 70 | `    HANDS: Twelve. We ran out at ten, and started again.` | other (new fault from 8 to 12 cut) | `    HANDS: Eight to twelve. We had the other hand waiting.` |
| 74 | `- Casimir: I put Herring into Shoal, the one I'm famous for. It's been twelve in eleven countries.` | 1 | `- Casimir: I put Herring into Shoal. It's been twelve in eleven countries.` |
| 80 | `Casimir: Turn in for two, walk for four, and stop on six.` | 2 | `Casimir: From one. Turn in for two, walk for four, and stop on six.` |
| 91 | `Casimir: Then it's only the far side, and back again, and the bow. Fetch me a dry shirt first. They're in the store, behind the mirror.` | 2 (new fault from moving far side) | `Casimir: After six, it's four counts on the far side, the way back, and the bow. Fetch me a dry shirt first. They're in the store, behind the mirror.` |
| 125 | `So he bought for thirteen dancers, and then he cut one. # aim: Look at one more thing.` | 2 (new fault from mend 2: untrue before or without the poster) | `A whole box of them, and he still stopped at twelve. # aim: Look at one more thing.` |
| 186 | `Casimir: It's my mother. Get your coat. I'll walk you to your tram, and you can be wrong on the way.` | 2 | `Casimir: It's my mother. Get your coat. That's enough for tonight. I'll walk you to your tram, and you can argue on the way.` |
| 209 | `Berit: Then watch them now. In the middle, with me. # learn: herring-over kind=flock with=casimir # aim: Cross the square with the crowd. Stay in among them.` | 2 | `Berit: Then watch them now. Into the middle of them, with me. # learn: herring-over kind=flock with=casimir # aim: Cross the square with the crowd. Stay in among them.` |
| 219 | `Casimir: Backwards, Berit! That's how the way back goes. You look at where you've been. # learn: herring-back kind=flock with=casimir # aim: Run back with the crowd. When they all stop, take your hands off the keys.` | 1 (left after mend 15) | `Casimir: Backwards, Berit. That's the way back in Herring. Keep looking where you've been. # learn: herring-back kind=flock with=casimir # aim: Run back with the crowd. When they all stop, take your hands off the keys.` |
| 229 | `Casimir: What are they all looking at?` | 1 | `Casimir: Why aren't they getting on?` |
| 231 | `Berit: Whoever's last. That's your thirteenth count, Casimir. You all got across, and then you looked back for the one who hadn't.` | 2 (answers 229) | `Berit: Waiting for whoever's last. That's your thirteenth count, Casimir. You all got across, and then you looked back for the one who hadn't.` |
| 240 | `Casimir: So there's only the far side. Up on seven, down on eight, turn on nine, and kick. # act: tram-goes # learn: herring-far-side kind=phrase with=casimir at=square # aim: Learn the far side. Up, down, turn, and kick.` | 2 (new fault from moving far side) | `Casimir: The square is ours now. Only the far side left. Up on seven, down on eight, turn on nine, and kick. # act: tram-goes # learn: herring-far-side kind=phrase with=casimir at=square # aim: Learn the far side. Up, down, turn, and kick.` |
| 252 | `- The seven of them used to start together, and there was always somebody still on the way. # act: to-bench # aim: none` | 2 (new fault after canon cut) | `- In Inward, the other seven started together, and there was always somebody still on the way. # act: to-bench # aim: none` |
| 262 | `The last tram has gone without you both. Casimir walks to the bench and sits down. # act: to-bench # aim: Go and sit down next to Casimir.` | 1 (new fault from walk to bench: repeats on-screen walk begun on 252) | `The last tram has gone without you both. Casimir isn't walking any further. # act: to-bench # aim: Go and sit down next to Casimir.` |
| 295 | `Berit: Ambrose thinks it was his fault. He thinks he put my shoes out pointing the wrong way.` | 2 | `Berit: Ambrose thinks it was his fault, too. He thinks he put my shoes out pointing the wrong way.` |
| 302 | `    Berit: What's in the envelope with my name on it? # aim: Ask Casimir about the envelope.` | 2 | `    Berit: You never mentioned the envelope with my name on it. What's in it? # aim: Ask Casimir about the envelope.` |
| 304 | `    Berit: What's that you've got there? # aim: Find out what Casimir is holding.` | 2 | `    His hand goes into his coat, and stops there.`<br>`    Berit: What's that you've got there? # aim: Find out what Casimir is holding.` |
| 311 | `    HANDS: Ours. He went back for it.` | other (new fault from mend 8) | `    HANDS: Ours. He must have gone back for it.` |
| 343 | `Berit: Sunday, at the Weighhouse. Bring a dry shirt. # pace: walk # aim: Go home, and get some people for Sunday.` | 2 (left after mend 9) | `Berit: Sunday, at the Weighhouse. I'll find you a crowd. Bring a dry shirt. # pace: walk # aim: Go home, and get some people for Sunday.` |
| 370 | `    Berit: Odile made this dance. She used to say that eight counts are for people who want to get home.` | 2 | `    Berit: Not twelve. Odile made this dance, and she hated tidy counts. She said eight is for people who want to get home.` |
| 384 | `Oskar is the size of a door, and he's afraid of being in the way. # learn: herring-places kind=place with=wen # aim: Lead Wen, Mags and Oskar each to a chalk mark. The others go with them.` | 2 | `Oskar is the size of a door, and he's afraid of being in the way.`<br>`Berit: Not if I place you. Follow me to your marks. # learn: herring-places kind=place with=wen # aim: Lead Wen, Mags and Oskar each to a chalk mark. The others go with them.` |
| 394 | `- Berit: Five, six, seven, eight. # learn: herring-middle kind=phrase with=wen at=bare-stage # aim: Hold the count for the porters. Dance Herring in the middle of them.` | 2 (new fault from count-in mend) | `- Berit: With me, on my count. Five, six, seven, eight. # learn: herring-middle kind=phrase with=wen at=bare-stage # aim: Hold the count for the porters. Dance Herring in the middle of them.` |
| 427 | `Pell: {From the top, Lome? Or Herring once more?\|Again? From the top, or Herring?\|The tea's cold. From the top, or Herring?\|From the top, or Herring?} # music: off # aim: Answer Pell.` | 2 | `Pell: {From the top, Lome, Ambrose's part and all? Or Herring once more?\|Again? From the top, or Herring?\|The tea's cold. From the top, or Herring?\|From the top, or Herring?} # music: off # aim: Answer Pell.` |
| 430 | `    {The porters stand back to the wall and look at you.\|The porters stand back to the wall. Wen has a pencil.\|The porters stand back to the wall.} # learn: from-the-top kind=top at=bare-stage # aim: Dance all of it, from the beginning to the end of Herring.` | other (awkward phrasing) | `    {The porters step back to the wall and look at you.\|The porters step back to the wall. Wen has a pencil.\|The porters step back to the wall.} # learn: from-the-top kind=top at=bare-stage # aim: Dance all of it, from the beginning to the end of Herring.` |
| 435 | `+ [That will do. Go on. # say]` | 1 | `+ [Neither. That will do. # say]` |
| 462 | `    Berit: You're in the middle. And it goes in the programme.` | 2 | `    Berit: You're in the middle. And where you got Shoal goes in the programme.` |
| 528 | `It's moving, a little. # act: curtain-moves # beat` | 2 | `The curtain is moving, a little. # act: curtain-moves # beat` |
| 542 | `    SPINE: Shoulders. Thank you.` | other (voice) | `    SPINE: One's shoulders. Thank you.` |
| 559 | `    Casimir: In a minute. Dance first, laundry afterwards.` | 1, 2 | `    Casimir: Not in the store. Dance first, snoop afterwards.` |
| 569 | `    Casimir: Down is the floor. Up is up.` | 1 | `    Casimir: Stay low for two, then up, fold down, and up.` |
| 605 | `    { c02_stage == "bench": Casimir: Stay a minute. I haven't told you my part. \| Casimir: Not yet. We're in the middle of something. }` | 2, other | `    { c02_stage == "bench": Casimir: Don't go yet. We haven't finished talking. \| Casimir: Not yet. We're in the middle of something. }` |
| 635 | `    EAR: You had the first ten.` | other (untrue on counts 1 to 10) | `    EAR: Wait for the count. Thirteen.` |
| 657 | `    Mags: I was a bus driver. Then a baker. Then a wife. This is my fourth.` | 1, 2 | `    Mags: Bus driver, baker, wife, porter. I wasn't counting on dancer as well.` |
| 663 | `    Pell: He used to call the show from there as well. From the stage.` | 2 | `    Pell: Casimir used to try calling the show too. From out on the stage.` |
| 669 | `    Wen: That one's taken. I've written it down.` | other (new fault: Wen is placed first) | `    Wen: I'm on one. I've written it down.` |
| 671 | `    Mags: Not there, love. I'd hit the big one.` | other (Oskar is placed after Mags) | `    Mags: Not this one, love. You put me on three.` |
| 675 | `    Casimir: One of them at each number. It isn't surgery.` | other (new fault: shoal shares numbers and leaves 2 empty) | `    Casimir: Stand them on their numbers. It isn't surgery.` |

### Brief reasons for lines not in the top five

- **Line 42:** `"modest"` is an adjective, so `"mine"` has no noun to hold onto; `"had mine out"` also leans on a British medical idiom.
- **Line 53:** They are already sitting on the floor; `"Down for two"` reads like keyboard arrow instructions put in Casimir's mouth.
- **Line 74:** `"the one I'm famous for"` tells the player what `"eleven countries"` already shows, in words Casimir would not use to Berit.
- **Line 80:** After showing from count 8, Casimir needs `"From one."` to bring her back to the start of the phrase.
- **Line 91:** Moving `herring-far-side` to the square left a dangling `"Then"` right after `"Somebody has to."`, and `"the far side"` has not yet been named.
- **Line 125:** Mend 2 (`"for thirteen dancers"`) still assumes the player saw the poster first and clashes with Casimir asking for his own dry shirt.
- **Line 186:** The studio lesson stops mid-phrase with no turn, and `"you can be wrong"` contradicts his admission two lines earlier.
- **Line 209:** `"In the middle"` has no noun after `"Then watch them now."`.
- **Line 219:** After mend 15, `"That's how the way back goes."` can still read as how commuters run for trams, and `"You look at where you've been."` sounds like a theme put in his mouth mid-run.
- **Line 252:** After the watched canon was cut, `"The seven of them"` appears with no noun in this chapter (the poster had twelve).
- **Line 262:** Casimir began walking to the bench on line 252; repeating `"Casimir walks to the bench and sits down."` narrates the picture and falls behind if he is already seated.
- **Line 295:** Adding `"too"` links Ambrose's guilt to Casimir's instead of dropping a new topic cold.
- **Line 343:** Mend 9 added Sunday, but nothing in Berit's line explains `"get some people for Sunday"` in the aim bar right beside it.
- **Line 370:** Jumping from twelve versus thirteen straight to `"eight counts"` leaves non-dancers guessing why eight matters.
- **Line 430:** `"stand back to the wall"` is stiff; `"step back to the wall"` matches the walk in `top.js`.
- **Line 462:** In spoken dialogue, `"And it goes in the programme."` leaves `"it"` pointing back past `"think about it"`.
- **Line 528:** `"It's"` is cut off from `"the second curtain"` by `"That's where you stood, that night."`.
- **Line 542:** SPINE uses `"one"` and `"one's"` in its inspections.
- **Line 559:** Before line 91, nobody has mentioned shirts or laundry.
- **Line 569:** `"Down is the floor. Up is up."` is pure arrow-key wording nobody would say on a studio floor.
- **Line 605:** `"my part"` sounds like Herring (already taught) and stays untrue after he has finished his opening-night story while the envelope is still in hand.
- **Line 635:** In `phrase.js`, `off2` only fires on counts 1 to 10, so `"You had the first ten."` is always untrue when heard (including misses at 4 or 5).
- **Line 657:** Mags recites her character biography unprompted to her own colleague, with no noun for `"fourth"` and a counting slip between porter and dancer.
- **Line 663:** `"He"` has no noun, and `"from there"` first reads as Pell's prompt desk.
- **Lines 669, 671 and 675:** All three belong to the older placement order. Wen goes first (no mark is taken yet), Mags goes before Oskar (and may be tried on Wen's mark), and several porters share each number while mark 2 stays empty for Berit.

---

## Word count

Spoken and narrated words only (excluding `# ...` tags, speaker labels and ink syntax; contractions counted as one word):

- **Across all 41 mends in the file** (every mandatory line, every conditional branch and every bark together): **77 words added** on lines that grow, **18 words taken away** on lines that shrink, for a net change of **+59 words** (484 words become 543).
- **Main mandatory path:** +50 added, 12 taken away, net **+38 words**.
- **Conditional and optional branches:** HANDS +0, shirts +0, envelope seen +6, envelope skipped +9, SPINE +3, from the top +0, Restore +3 (sum across all mutually exclusive branches: +21).
- **Asides (`bark_` functions):** +6 added, 6 taken away, net **0 words**.
- **Single playthrough path (excluding barks):** **+44 words** minimum to **+53 words** maximum, well inside the brief's limit of about sixty more.

---

## Jokes: what works at once, and what needs a second look

### Jokes that work at once

- **Line 31:** `SPINE: A whole wall of mirror. One is forty-four from end to end.`
- **Lines 87 and 89:** `You look at the mirror the whole way over.` / `Somebody has to.`
- **Lines 93 and 95:** `You want me to fetch you a shirt?` / `I want you not to see me out of breath.`
- **Line 133:** `SPINE: One looks for Odile's name on it. One looks twice.`
- **Line 154:** `EAR: And one.`
- **Lines 166 to 170:** `I was stretching.` / `On the count?` / `I'm very well trained.`
- **Line 178:** `It was a small poster.`
- **Line 189:** `He goes to the door backwards. He has had practice.` (Mend 5 made this land cleanly.)
- **Lines 204 and 206:** `Did you watch them?` / `There was a very good shop window.`
- **Lines 233 to 237:** `I put a bow there.` / `You did. It's a good bow.` / `It's a very good bow.`
- **Line 244:** `KNEE: That kick goes on the timesheet.`
- **Lines 274 and 275:** `And what does the knee say?` / `It doesn't say anything.`
- **Line 278:** `Ambrose was looking at shoes. It feels longer.`
- **Lines 289 and 293:** `"That's nice." Then you asked me if I'd seen your other sock.` / `I've always thought it was very brave, about the sock.`
- **Line 297:** `They were pointing in, at the stage. Straight at me. I took it personally.`
- **Lines 330 and 331:** `What am I supposed to do with it?` / `What you've been doing.`
- **Lines 356 and 358:** `Mags: Is there a certificate?` / `Pell: There's tea.`
- **Lines 376 and 377:** `EAR: I like this one.` / `Casimir: It's a figure of speech, twelve.`
- **Line 381:** `Oskar: That'll be me.`
- **Line 430 (second run):** `Wen has a pencil.`
- **Line 457:** `You could at least pretend to think about it.`
- **Lines 463 and 464:** `In small letters?` / `The same size as your name.`
- **Lines 479 and 480:** `Slower?` / `How's your breath?`
- **Line 500:** `It's beautiful. I'd hoped that it would be worse.`
- **Line 506:** `It's the best thing I've made for six years, and one of them has a hole in his sock.`
- **Barks that land at once:** lines 546 (`Slower. I can't see myself.`), 551 (`That's a design feature.`), 577 (`Go when I go. Everybody does.`), 585 (`Sequins. We don't ask.`), 589 (`One of them is holding the door open.`), 617 (`Now I'm in front. It's a habit.`), 633 (`That's twelve. One more. I can't believe I'm saying it.`), 655 (`How do you spell herring?`), 667 (`Are we running? Nobody said running.`), 673 (`Is it the one at the back? It's usually the one at the back.`), and 675 (`It isn't surgery.`).

### Jokes that need the reader to go back

- **Line 42 (`Ambrose is modest. I had mine out when I was small.`):** Does **not** work at once for every reader. `"modest"` is an adjective, so `"mine"` has no noun (`modesty`) to catch onto and briefly clashes with `"his"` (his dance) on line 40; `"had mine out"` also relies on a British surgical idiom (tonsils or appendix) that makes non-native English readers pause. Mended in the table.
- **Line 67 (`You weren't in Herring. Did you buy a ticket?`):** Mend 3 gave it its surface ground, so the tease works much better now, though the full joke (buying a ticket to *Shoal*) only arrives seven lines later on line 74.
- **Line 323 (`I steamed it open once. I thought that it might be for me.`):** Kept in `words-mends.md` on purpose as a vanity joke, so left out of the table. Still, five lines after `"The director gave it to me for you"`, a reader pauses to check whether they misread whose name was on the front before accepting the joke.
- **Line 327 (`I'd have had to find the other sock.`):** Kept in `words-mends.md`, so left untouched. It asks the reader to reach back thirty-eight lines to line 289 and lands a shade flatter than the first telling.
- **Lines 337 to 341 (`No, I've put the last count back.` / `She says she wondered where it had gone.`):** Mend 9 saved the payoff, though line 337 still hangs for a beat before line 341 explains that his mother noticed the missing count in *Shoal*.
- **Line 371 (`Mags: What time does it finish, then?`):** Great line, currently blunted because line 370 jumps straight to `"eight counts"` without a bridge. With line 370 mended, Mags lands at once.
- **Line 559 (`Dance first, laundry afterwards.`):** Fails on first play because shirts have not been mentioned yet. Mended in the table.
- **Line 609 (`You're in front. That's mine. That's very good.`):** Two quick shifts in one short bark (`"That's mine."` means the front place, followed at once by a wry compliment). Funny once parsed, a fraction compressed while moving in the crowd; left in place as a Casimir quirk.
- **Line 657 (`I was a bus driver. Then a baker. Then a wife. This is my fourth.`):** Makes the reader count backwards (`"fourth"` has no noun, and dancing would be her fifth after portering). Mended in the table.
- **Line 663 (`He used to call the show from there as well. From the stage.`):** Makes the reader go back twice, once for `"He"` and once because `"from there"` reads as the prompt desk. Mended in the table.

---

## What I was not sure of

- **How the envelope got from the store shelf to the bench (line 311):** Softening mend 8 to `"HANDS: Ours. He must have gone back for it."` stops HANDS claiming something Berit did not see, yet Casimir still walks straight out of the studio door backwards on line 189 without re-entering the store. If that physical seam matters, it would take a small staging change rather than a word mend alone.
- **Timing of `# act: envelope-out` (lines 304 and 308):** Adding `"His hand goes into his coat, and stops there."` before line 304 fits the current tag placement cleanly without moving any tag. If you would rather move `# act: envelope-out` up onto that new line so the yellow envelope appears in his hand before Berit asks, check how it looks on the seated bench animation.
- **Line 665 (`Pell: Porters first, Lome.`):** If a player presses space on an inactive stage spot during `herring_decision` (`c02_stage == "decide"`), Pell still says `"Porters first, Lome."` after the porters have finished. I left line 665 out of the table so as not to introduce a new variable check, though a `c02_stage == "decide"` branch (`Pell: Decide first, Lome.`), like lines 561 and 605, would close that edge case cleanly.
- **Line 583 (`BREATH: he can't see us, and he's fixing his hair`):** In `chapter2.js`, Casimir behind the frosted glass stands idle rather than lifting a hand to his hair before `herring-alone` starts. Without seeing the painted store room live, I cannot tell whether that reads as a small joke through dim glass or as a clash with the picture.
- **Line 635 (`EAR: You had the first ten.`) against the open Mac patch:** `MAILBOX.md` notes a pending patch for this bark firing on a miss at 4 or 5. If `phrase.js` is also being changed so `off2` only fires after count 10, keep one mend or the other rather than applying both blindly.
- **Rhythm of line 42 (`had mine taken out` versus `had mine out`):** `"Ambrose kept his modesty. I had mine taken out when I was small."` fixes both the missing noun and the British idiom for non-native readers. If you prefer the drier snap of `"had mine out"`, `"Ambrose kept his modesty. I had mine out when I was small."` still removes the main hitch on its own.
