# Chapter seven dialogue read, by Gemini (G13)

Read aloud against `repo/story/chapter7.ink` as it stands on main, against `story/bible.md`, `HANDOFF.md`, `design/chapter7/plan.md`, `design/chapter7/pictures.md`, `design/chapter7/words.md`, and `story/chapter1.ink` to `chapter6.ink`. Every knot, choice, branch and `bark_` function was checked against the faults in G7's brief:

- **1:** a thing nobody would say there (what both speakers can see or already know, a stage direction or key prompt in a mouth, a character-sheet motto, or exposition told only for the player).
- **2:** a missing bridge (a cut that left an answer without its question, a turn with no link, a pronoun with no noun, an unintroduced room object or person, or a punchline with no setup).
- **other:** a contradiction with the room, the dance, the clock, the bible or an earlier chapter, a recycled joke from chapter six, a slip of voice, or an untrue aside.

---

## The five worst places first

### 1. Stage (`curtain`): the climax reverses Berit's foot and Emeric's head turn, flips `"other hand"` mid-exchange, drops an unnamed `"line on the floor"`, and lets Emeric read Ruth's mind (`curtain`, lines 515, 525, 533, 546 and 548)

This is the turn the whole seven-chapter mystery leads to, and five seams show in thirty-five lines. On line 515 `"holding on to that"` points back twenty-two lines to `"curtain"` on line 493 when he is face down on the floor and cannot point (Fault 2). On lines 519 and 525 the exact phrase `"other hand"` means two opposite hands four lines apart: line 519 calls the free hand `"your other hand"`, and line 525 calls the curtain hand `"the other hand"`, while on the `"I'd have known."` branch `"the other hand"` has no recent noun at all (Fault 2). On line 533 `"over that line on the floor"` refers to a line nobody has named in this chapter, which also leaves line 631 (`"Your left foot is on the line."`) hanging (Fault 2). Worst of all, lines 546 and 548 put Berit's foot coming out over the line *before* Emeric turns his head and *before* Ruth lifts her hands, contradicting both `chapter6.ink` line 377 (where Ruth watched the curtain specifically for a foot as her cue and saw none) and `bible.md` lines 112 and 113 (where the drape swings first, Emeric turns, the band stops, the curtain falls, and six seconds later the bare left foot lands under it). Line 548 then breaks Emeric's own strict rule (`plan.md` line 216: `"He says what he has seen and never what he supposes"`) by letting him narrate what Ruth thought and why Pell brought the curtain in (Fault 1). Having Emeric turn when the curtain swings, and speak only of what he saw and heard from the floor, mends all five faults at once and makes Pell freezing at her desk on line 550 hit harder.

**As it is:**

```ink
Emeric: You did your solo, Berit. You did all of it, in there, holding on to that. # beat

EAR: And it came back down, and it finished. I did say.

* [Look at your other hand. # voice: HANDS # at: stage-right-wing # do: hold]
    ~ heed_hands++
    It hangs there. It looks like somebody who has been asked a question.
* [I'd have known. # say]
    Emeric: You didn't know that we'd sat down.

- HANDS: We said that we were only holding on. That was the other hand. # beat

Berit: I had my eyes shut. I always did, for the count. That's why I never saw you on the floor.

Emeric: Yes.

Berit: And then what? I just stood here?

Emeric: No. Then you let go of the curtain, and it swung. Your left foot came out, over that line on the floor.

Berit: Which way was it pointing?

Emeric: At me.

Berit: So I was coming on.

Emeric: You'd finished it, and you were coming on to do it. # beat
~ theory = "danced"

Berit: Then why did the curtain come down?

Emeric: That was me. I'd seen your foot, and I wanted to see your face. So I turned my head.

Emeric: Nobody moves in the Holding. Ruth saw me move, and she thought that it was over, and she took her hands off. And when it went quiet, Pell brought the curtain in.
```

**As I would have it:**

```ink
Emeric: You did your solo, Berit. All of it, in there, holding on to the curtain. # beat

EAR: And it came back down, and it finished. I did say.

* [Look at your other hand. # voice: HANDS # at: stage-right-wing # do: hold]
    ~ heed_hands++
    It hangs there. It looks like somebody who has been asked a question.
* [I'd have known. # say]
    Emeric: You didn't know that we'd sat down.

- HANDS: We said that we were only holding on. That was the hand on the curtain. # beat

Berit: I had my eyes shut. I always did, for the count. That's why I never saw you on the floor.

Emeric: Yes.

Berit: And then what? I just stood here?

Emeric: No. Then you let go of the curtain, and it swung. A moment later your left foot came out, past the tape line into the light.

Berit: Which way was it pointing?

Emeric: At me.

Berit: So I was coming on.

Emeric: You'd finished it, and you were coming on to do it. # beat
~ theory = "danced"

Berit: Then why did the curtain come down?

Emeric: That was me. When the curtain swung, I wanted to see your face. So I turned my head.

Emeric: Nobody moves in the Holding. Ruth was looking my way, and the music stopped. Then the curtain came in, just as your foot came out.
```

---

### 2. Sea lock (`slack` and `bark_sea_lock`): keyboard hands in Emeric's mouth on the floor, and walking off shift at half past three (`slack`, lines 326, 333, 365 and 375, and `bark_sea_lock`, line 746)

In `holding-stay` (`plan.md` lines 24 and 85 to 90), both dancers are folded face down with both forearms lying still on the boards, and nothing moves. Only the player's hands on the keyboard swap between space and Down. Putting `"One, and you change hands."` into Emeric's mouth on line 333 (and `"When the five comes round, change hands."` on bark line 746) is pure keyboard wording that contradicts what the bodies on the floor are doing (Fault 1; the `# aim:` already carries the interface prompt). On line 326 `"I press this, the gates open"` narrates what she can see him doing on `# act: gates-open` (Fault 1). On line 365 `"She's yours"` leaves `"She"` with no noun right after Berit's line (Fault 2). Then at the scene's close, line 375 offers `* [Pick up your bag, and go with him. # at: lock-path]` (under line 372's `# aim: Go to the Weighhouse with Emeric.`): it is roughly 3:40 in the morning, Emeric has said twice (`lines 296 and 363`) that nobody relieves him until six, and the Weighhouse rehearsal is not until ten. He cannot walk off his post with her now.

**As it is:**

```ink
// NEW: act gates-open. He presses a button, and the two gates begin to open by themselves. It takes the whole of the next round
Emeric: There. It isn't going out any more, and it isn't coming in. I press this, the gates open, and nobody's allowed to touch anything. # act: gates-open

Berit: So what do you do?

Emeric: This.

// NEW: pulses 14 to 30. Fourteen of them without a move
Emeric: One, and you change hands. Nothing else moves. Not even if it itches. # learn: holding-stay kind=phrase with=emeric at=lock-boards # aim: Fold over, and stay. Change hands each time the five comes round, and touch no other key.
```

*(And at the end of `slack` and in `bark_sea_lock`:)*

```ink
Berit: Who takes over from you, at six?

Emeric: A camera. I say, "She's yours," and Control says, "Received."

Berit: That's not the same.

Emeric: No.

// NEW: act log-written. He has the book with him, on the rail
He writes the time in his book. Then he thinks about it, and under SEEN he puts: "Berit Lome." # act: log-written # object: log-seen # aim: Go to the Weighhouse with Emeric.

// The bag has stood by the door since bag-out
* [Pick up your bag, and go with him. # at: lock-path]
```

```ink
- what == "holding-stay" && how == "help":
    Emeric: When the five comes round, change hands. Then leave it alone.
```

**As I would have it:**

```ink
// NEW: act gates-open. He presses a button, and the two gates begin to open by themselves. It takes the whole of the next round
Emeric: There. It isn't going out any more, and it isn't coming in. Once the gates start moving, nobody's allowed to touch anything. # act: gates-open

Berit: So what do you do?

Emeric: This.

// NEW: pulses 14 to 30. Fourteen of them without a move
Emeric: On one of each five, you take the hold up again. Nothing else moves. Not even if it itches. # learn: holding-stay kind=phrase with=emeric at=lock-boards # aim: Fold over, and stay. Change hands each time the five comes round, and touch no other key.
```

*(And at the end of `slack` and in `bark_sea_lock`:)*

```ink
Berit: Who takes over from you, at six?

Emeric: A camera. I say, "Lock's yours," and Control says, "Received."

Berit: That's not the same.

Emeric: No.

// NEW: act log-written. He has the book with him, on the rail
He writes the time in his book. Then he thinks about it, and under SEEN he puts: "Berit Lome." # act: log-written # object: log-seen # aim: Go to the Weighhouse with Emeric.

// The bag has stood by the door since bag-out
* [Pick up your bag, and leave him to his shift. # at: lock-path]
```

```ink
- what == "holding-stay" && how == "help":
    Emeric: When the five comes round, take it up again. Then leave it alone.
```

---

### 3. Lock cabin (`back_again`): unguarded `"eleven left shoes"`, an abrupt question about her bag, and no reason she carried it to a sea lock at twenty past two (`lock_cabin`, lines 231, 233, 239 and 249)

The cabin offers four objects (`lock-log`, `left-pattens`, `board-notice`, `lock-screen`), and the player only inspects two (`c07_objects >= 2`). Unlike chapters two, three, five and six, chapter seven keeps no variable for whether the player looked at `left-pattens`. Half of all players never inspect the shelf, yet on line 231 Berit asks `"Why have you got eleven left shoes?"` knowing both the count and the foot (Fault 2). Pointing to the visible shelf without naming eleven, and letting Emeric say `"Eleven so far."` on line 233, works cleanly on both paths and sets up the eleven right shoes on line 395. Right after `"He'd be nice to me."`, Emeric abruptly asks `"What's in your bag?"` (line 239, Fault 2), and Berit's answer on line 249 never explains why she hauled an unopened twenty-year-old bag from the back of her hall cupboard out to a sea lock at 2:20 in the morning (a seam left by cutting the flat scene), while telling another Weighhouse dancer that it is `"a bag with a theatre's name on it"` (Fault 1).

**As it is:**

```ink
// NEW: act emeric-back
Emeric: Forty minutes. # act: emeric-back # aim: Talk to Emeric while the tide goes out.

Berit: Why have you got eleven left shoes?

Emeric: Ambrose sends me one every New Year. He says that I can have the right ones when I come and see him.

Berit: Why don't you go?

Emeric: He'd be nice to me. # beat

Emeric: What's in your bag?

Berit: I don't know. It's what I had with me that night. I left it behind, and Pell sent it on.

Emeric: And you've never looked?

Berit: I've been busy.

Emeric: For twenty years.

Berit: My son found it on Thursday, at the back of a cupboard. He's fifteen. He wanted to know why I had a bag with a theatre's name on it. # aim: Open your old bag.
```

**As I would have it:**

```ink
// NEW: act emeric-back
Emeric: Forty minutes. # act: emeric-back # aim: Talk to Emeric while the tide goes out.

Berit: That row of wooden shoes on your shelf. Why are they all for the left foot?

Emeric: Ambrose sends me one every New Year. Eleven so far. He says I can have the right ones when I come and see him.

Berit: Why don't you go?

Emeric: He'd be nice to me. # beat

Emeric: That's a Weighhouse bag. What's in it?

Berit: I don't know. It's what I had with me that night. I left it behind, and Pell sent it on.

Emeric: And you've never looked?

Berit: I've been busy.

Emeric: For twenty years.

Berit: My son found it on Thursday, at the back of a cupboard. He's fifteen, and he asked what the Weighhouse was. I brought it out so I wouldn't open it in front of him. # aim: Open your old bag.
```

---

### 4. Stage (`stage_`): unannounced porters, a joke recycled from chapter six, `"Five, six, seven, eight."` with no cue, and an un-set-up `"available"` punchline (`stage_`, lines 408, 418, 424, 426, 432 and 446)

Four faults pile up across forty lines of the rehearsal. First, nobody has mentioned that the six porters are on the stage before Berit suddenly says `"Right, everybody."` on line 410 and Mags replies on line 412 (Fault 2). Second, Berit tells them `"One thing doesn't let go till the next one's got it. Then you're on the floor"` (line 418) and then calls `"Five, six, seven, eight."` (line 432) without telling six hospital porters who have never seen the Holding that there is a run and a bow in it, or that they are to watch her and go on her count (Fault 2, the same fault as G7's fifth worst place). Third, lines 424 and 426 (`* [Stand close. An arm's length from each other. # say]` / `Oskar: My arm, or Wen's?`) repeat almost verbatim the choice and joke from the previous chapter (`chapter6.ink` lines 441 and 442: `* [Stand an arm's length apart. # say]` / `Oskar: Whose arm?`). Fourth, on line 446 Mags answers `"I was not. I was available."` (and repeats `"available"` on line 464): that word comes from `bible.md` line 338 (`"The weight stays available."`), never appears anywhere in `chapter7.ink`, and leaves the punchline hanging with no setup (Fault 2). Calling back to Berit's line 422 (`"Listening for somebody."`) makes Mags land at once.

**As it is:**

```ink
Emeric doesn't say anything. He's looking at the second curtain. # aim: Teach the porters the Holding.

Berit: Right, everybody. What do you say when you hand over a patient?

Mags: "Have you got him?"

Oskar: "I've got him."

Wen: And if he hasn't got him, you don't let go.

Berit: That's all this is. One thing doesn't let go till the next one's got it. Then you're on the floor, and you keep it there.

Mags: On the floor doing what?

Berit: Listening for somebody.

* [Stand close. An arm's length from each other. # say]
    ~ holding_shape = "close"
    Oskar: My arm, or Wen's?
* [Spread out, all over the stage. # say]
    ~ holding_shape = "scattered"
    Mags: That's a mercy. I've had onions.

// NEW: act places-learn. They walk to where they stand
- Berit: Five, six, seven, eight. # act: places-learn # learn: holding-six kind=phrase writes=sure_holding most=0.9 with=wen at=bare-stage # aim: Teach the porters the Holding. Hold the count for them, all the way to the end.

+ [Go on. # learned]

- Nobody gets up. They're waiting for you to say it. # beat

Berit: I've got it. Up you get.

Oskar: I kept thinking that somebody was going to come in.

Emeric: Yes. That's right.

Wen: Mags was asleep.

Mags: I was not. I was available. # beat
```

**As I would have it:**

```ink
Emeric doesn't say anything. He's looking at the second curtain. Along the wall, six porters are waiting in their socks. # aim: Teach the porters the Holding.

Berit: Right, everybody. What do you say when you hand over a patient?

Mags: "Have you got him?"

Oskar: "I've got him."

Wen: And if he hasn't got him, you don't let go.

Berit: That's all this is. A leg, a run, a bow, and one move doesn't let go till the next has it. Then you're down on the floor, holding.

Mags: On the floor doing what?

Berit: Listening for somebody.

* [Stand close. Two rows, right behind me. # say]
    ~ holding_shape = "close"
    Oskar: Put me at the back, then, so Wen can see.
* [Spread out, all over the stage. # say]
    ~ holding_shape = "scattered"
    Mags: That's a mercy. I've had onions.

// NEW: act places-learn. They walk to where they stand
- Berit: Watch me, and go on my count. Five, six, seven, eight. # act: places-learn # learn: holding-six kind=phrase writes=sure_holding most=0.9 with=wen at=bare-stage # aim: Teach the porters the Holding. Hold the count for them, all the way to the end.

+ [Go on. # learned]

- Nobody gets up. They're waiting for you to say it. # beat

Berit: I've got it. Up you get.

Oskar: I kept thinking that somebody was going to come in.

Emeric: Yes. That's right.

Wen: Mags was asleep.

Mags: I was not. I was listening. # beat
```

---

### 5. Stage (`pell_asks_again`): vague Emeric on by heart, Pell's vanishing pencil, `"Seven parts"`, and `"available"` again (`pell_asks_again`, lines 461, 464, 467 and 470, against line 484)

Every branch of `pell_asks_again` has a snag. On line 461 Pell calls the run `"Seven parts"`, which clashes with chapters three, five and six numbering Mooring as the third part, Ebb as the fourth and Reeds as the fifth (six parts carried by seven dancers). On line 464 Mags repeats the un-set-up `"available"`. On line 467 Emeric says `"You don't have to look after it. It knows the way."`: that is interface-mode talk about not watching the strip dressed up as vague poeticism, directly against Emeric's literal voice and his whole rule of never letting go of a hold (Fault 1 and voice). On line 470 Pell says `"Then I'll put my pencil down."` / `"My pencil's down."`, and then four lines later, on line 484, `"Pell stays at the desk and looks for a pencil."` Giving Pell her stopwatch on line 470 keeps the pencil business clean for lines 484 and 550.

**As it is:**

```ink
    { c07_tops:
    - 1: Pell: That's everything there is, up to you.
    - 2: Pell: Seven parts, and you never once looked at the book.
    }
+ [The Holding once more. # say]
    Mags: {I'll be available again, shall I?|Down we go.} # learn: holding-again kind=phrase writes=sure_holding most=0.9 with=wen at=bare-stage # aim: Dance the Holding once more, with the porters.
    ++ [Go on. # learned]
+ [The Holding, by heart. # say]
    Emeric: {You don't have to look after it. It knows the way.|It knows the way.} # learn: holding-heart kind=heart with=emeric at=bare-stage # aim: Dance the Holding by heart. Hold space, and watch.
    ++ [Go on. # learned]
+ {c07_tops > 0} [All of it, by heart. # say]
    Pell: {Then I'll put my pencil down.|My pencil's down.} # learn: holding-top-heart kind=heart with=emeric at=bare-stage # aim: Dance all of it by heart. Hold space, and watch.
    ++ [Go on. # learned]
+ [That'll do. # say]
    -> curtain

- -> pell_asks_again

// ------------------------------------------------------------------
=== curtain ===
~ c07_stage = "curtain"

// NEW: act porters-tea. All six walk off to the lobby. Pell stays at the desk
Pell: Tea, in the lobby. Ten minutes. # act: porters-tea # aim: Ask Emeric what he saw that night.

The porters go. Pell stays at the desk and looks for a pencil.
```

**As I would have it:**

```ink
    { c07_tops:
    - 1: Pell: That's everything there is, up to you.
    - 2: Pell: All seven of them, and you never once looked at the book.
    }
+ [The Holding once more. # say]
    Mags: {I'll go and listen again, shall I?|Down we go.} # learn: holding-again kind=phrase writes=sure_holding most=0.9 with=wen at=bare-stage # aim: Dance the Holding once more, with the porters.
    ++ [Go on. # learned]
+ [The Holding, by heart. # say]
    Emeric: {Go on, then. You've got it.|You've got it.} # learn: holding-heart kind=heart with=emeric at=bare-stage # aim: Dance the Holding by heart. Hold space, and watch.
    ++ [Go on. # learned]
+ {c07_tops > 0} [All of it, by heart. # say]
    Pell: {Then I'll put the stopwatch down.|The stopwatch is down.} # learn: holding-top-heart kind=heart with=emeric at=bare-stage # aim: Dance all of it by heart. Hold space, and watch.
    ++ [Go on. # learned]
+ [That'll do. # say]
    -> curtain

- -> pell_asks_again

// ------------------------------------------------------------------
=== curtain ===
~ c07_stage = "curtain"

// NEW: act porters-tea. All six walk off to the lobby. Pell stays at the desk
Pell: Tea, in the lobby. Ten minutes. # act: porters-tea # aim: Ask Emeric what he saw that night.

The porters go. Pell stays at the desk and looks for a pencil.
```

---

## Answers to the four questions

### 1. Emeric: particular person or type, what he wants, and how he talks

- **Particular person or type?** Mostly a solid, particular person, and one of the least blurry figures in the game. He stays grounded in small concrete habits: holding a broken-motor wheel for ten minutes without saying hello; staying bowed to his own knees until she says `"I've got it."` (lines 94 to 103); turning all of himself feet first for a passing ship (line 348); whispering out of an old habit from sleeping brothers; sliding Casimir's coat under Hedda on the tour bus (line 175); keeping a second stool with the price still on it (lines 159 to 163 and 762); logging `"One seal."` and `"Berit Lome."` (lines 197 and 372); avoiding Ambrose because `"He'd be nice to me."` (line 237); refusing to tell what he saw over a table because `"I'll start making bits up."` (line 288); and ending up minding Oskar's tea on Pell's stool in Leave (line 635). He slips into a vague literary type (the wise, gentle night-watchman) in only five places, all mended in the table: declaring his own bio rule on line 118 (`"I only say what I've seen."`), playing Socratic inquisitor about his own run on line 273 (`"How long was the run?"`), stating the chapter's theme aloud on line 345 (`"That's what it's for. It isn't waiting. You leave room, and you listen for who's coming."`), speaking vague lyricism on line 467 (`"You don't have to look after it. It knows the way."`), and reading Ruth's and Pell's minds from the floor on line 548.
- **What he wants from Berit.** Two concrete things, both plain on the page. First, to be relieved by a real person saying `"I've got it."` rather than Control answering `"Received."` (lines 43, 57, 98, 359, 365, 576 and 589: `"I've done it every night since. May I stop now?"`), made urgent because a camera takes his night shift next month. Second, to hand back what belongs to her cleanly, only when she asks, and only in the place where it happened (lines 281, 286 and 288). That gives him a clearer, less transparent want than Sunniva or Noor.
- **Does he talk like nobody else in the game?** Yes, with a small caveat. Ambrose is warm and anecdotal; Casimir is grand and epigrammatic; Noor is brisk and combative; Piet is self-deprecating and over-explains; Sunniva talks in dry midwife's orders; Hedda is tart and imperious; Ruth is deadpan and argumentative; Pell is procedural. Emeric sits apart from all of them: quiet, slow, literal, flatly factual, with zero performance and zero defensiveness (`"Casimir was next to me. I could see his ear."`, `"At me."`, `"You were there."`, `"It's ten past three. It is the morning."`). The only risk is that short two-word exchanges (`"I've been busy."` / `"For twenty years."`, `"That's not the same."` / `"No."`) can occasionally echo the spare ping-pong house style used in chapters five and six; trimming the redundant loops in Question 2 keeps his economy sounding like Emeric rather than a habit of the script.

---

### 2. What can go, by line (about 2,232 words against chapter five's 1,819)

Chapter seven runs about 410 words heavier than chapter five (`sea-lock` 768, `lock-cabin` 528, `weighhouse-stage` 936 in `words.md`) because it carries both the bag reveal from the cut flat scene and the full opening-night reveal, plus a Weighhouse rehearsal. Roughly **310 to 345 words** can come out cleanly without losing a single scene, joke or reveal, bringing a path right down to **about 1,900 words** (even after the short bridges added in the table below). Do not touch `door` (lines 653 to 664): that close earns every word.

**Clean cuts that cost nothing (~315 words on a path):**

- **Lines 69 to 71 (`sea_lock`, -21 words):** `Berit: Pell rang you up about the dance, and you put the telephone down.` / `Emeric: The gates were opening. I needed the hand.` Cut whole. Pell and Emeric play this exact exchange far better on stage (lines 386 to 390: `"They've had a month to shut."`); spending the joke at the lock steals Pell's entrance.
- **Picture-repeating narration (~60 words on Restore or Remake, ~52 on Leave):**
  - **Line 27 (-7w):** cut `"A tall man in a yellow coat is"` (the opening picture shows him); start `"He's holding an iron wheel with both hands. He doesn't turn round."`
  - **Line 53 (-6w):** `"He puts a pin through the wheel, and it stays where it is."` -> `"He drops a pin through the wheel."` (`# act: wheel-pin` shows it stay).
  - **Line 88 (-11w, in table):** cut the blow-by-blow recitation of `holding-short`.
  - **Line 103 (-3w):** cut `"He wasn't joking."` (explains the joke after `# act: emeric-up` lands it).
  - **Line 299 (-7w):** cut `"You put the letter in your pocket."` (`# act: letter-pocket` shows it); keep `"A buzzer goes off over the door."`
  - **Line 337 (-10w):** cut `"The gates are open, and you didn't hear them stop."` (visible behind them, and lines 341 to 343 already cover what she heard).
  - **Line 491 (-6w in table, or -13w):** cut `"His leg goes up, and just misses your curtain. Then he's gone, and he goes"` to `"He folds down on the floor five steps away from you."`
  - **Lines 629 and 640 (-8w on Restore or Remake):** cut `"Seven people run, and stop, and go down."` while the player watches the third showing of the same run; keep `"After that there's only the five, going round."` / `"Only the five goes round."`
- **Lines 75 to 79 (`sea_lock`, -10 words):** fold `"Yes."` / `"All of it?"` and tighten line 79 to `"Every night. I'm sorry. Ambrose writes that the others all had to look for theirs."`
- **Line 145 (`sea_lock`, -14 words):** cut `HANDS: One of us is on our back, and it's staying there. We've been told.` Adds nothing new and dilutes HANDS' real confession on line 525.
- **Lines 165, 167 and 173 (`lock_cabin`, -16 words):** trim the feed lines `"Who are we going to wake up?"` / `"Nobody. Why?"` and `"How do you do that?"`, going straight from `"You're whispering."` into the younger-brothers and tour-bus story (keeping Hedda and Casimir's coat on lines 175 and 177).
- **Lines 241 to 247 (`lock_cabin`, -14 words):** repeats the exact closing exchange of `chapter6.ink` (lines 648 to 658: Pell asking about the bag in the cupboard, `"I've never opened it."`, `"Not in twenty years?"`). Tighten lines 241 to 247 to one line: `"I don't know. Pell sent it round after that night, and I've never opened it."`
- **Lines 267 to 271 (`lock_cabin`, -13 words):** `"I wasn't ill, and I wasn't frightened."` repeats `chapter6.ink` line 397, and `"To do what?"` / `"Not to come on."` is a two-line feed. Tighten to `"So I'd already made up my mind not to go on."`
- **Lines 326 to 330 (`slack`, -14 words):** cut the two-line feed `"So what do you do?"` / `"This."` by closing line 326 with `"Once the gates start moving, nobody's allowed to touch anything. So I do this."`
- **Line 345 (`slack`, -16 words whole, or -6w in table):** cutting line 345 altogether lets Berit's concrete `"Water. You. Somebody on the other side, walking about."` carry the meaning without spelling it out.
- **Lines 367 to 369 (`slack`, -5 words):** cut `Berit: That's not the same.` / `Emeric: No.` Line 365 (`Control says, "Received."`) says it harder in silence.
- **Lines 402 to 406 (`stage_`, -36 words):** Pell's `"All seven down. Good."` (line 400) already settles the stand-or-sit argument, and SPINE's line 406 repeats Berit's line 113. If Pell's line 404 is kept, cutting line 406 alone still saves 10 words.
- **Lines 410 to 416 (`stage_`, -29 words):** repeats the patient-handover explanation Berit already gave Emeric on lines 61 to 67. Start straight on line 418 (`"Hand it over like a patient. One move doesn't let go till the next has it..."`), which still sets up the porters waiting for `"I've got it."` on line 436.
- **Lines 503 to 507, 515, 527 to 529, 548 and 568 to 570 (`curtain`, -63 words):** the climax repeats itself:
  - **Lines 503 and 505 (-19w):** cut the double explanation of what she did every day (`Berit: That's my solo. I always marked the start to catch the count.` / `Emeric: That night you caught it, and you didn't stop.`).
  - **Line 507 (-7w):** cut `EAR: That's my little one. It went up.`, which is echoed ten lines later by EAR's sharper line 517 (`"I did say."`).
  - **Line 515 (-12w net):** fold `"holding on to the curtain"` into line 513 and cut line 515, which restates lines 505 and 513 a third time.
  - **Lines 527 and 529 (-10w):** cut `"That's why I never saw you on the floor."` (states the obvious) and `Emeric: Yes.`
  - **Line 548 (-7w, in table):** stops Emeric reading Ruth's and Pell's minds.
  - **Lines 568 and 570 (-8w):** cut the throat-clearing feed `"There's another thing, and I'm not sorry about that one."` / `"What is it?"` to `"I'm sorry about my head. Not about the rest."`

**Optional deeper cut if a shorter chapter is wanted (~50 to 70 more words):** cut the whispering and brothers detour (`lines 165 to 177`) altogether, leaving the brothers in the photograph bark (line 768). I would not take this cut unless needed: Hedda asleep on the tour bus with Casimir's coat is one of the best particular details in the chapter.

---

### 3. Does changing the bible (five steps away and saying her name, not an arm's length) contradict `bible.md` or chapters one to six?

Nothing in `chapter1.ink` to `chapter6.ink` mentions Emeric's distance from the curtain or touching her sleeve: Emeric is named only once before chapter seven, in `repo/story/chapter1.ink` line 118 (putting the telephone down gently with water heard), which agrees cleanly with chapter seven.

However, **the bible itself directly contradicts chapter seven in several places**, and **two wider consequences of the same measured-frames revision (putting all seven dancers face down on the floor five steps away, and triggering Emeric's head turn on Berit's foot) directly contradict chapters three, four and six:**

**Direct contradictions in `repo/story/bible.md`:**

- **`repo/story/bible.md`, line 111:** `"Emeric, nineteen, is nearest to the wing, an arm's length from her, and he can see her."` Contradicts five steps away (3.4 m) and seeing only her foot and free hand under his arm.
- **`repo/story/bible.md`, line 136:** `"His guilt is that he could have touched her sleeve at any point and did not want it to stop."` Contradicts `"I could have said your name, quietly, any time I liked."` (`chapter7.ink` line 572).
- **`repo/story/bible.md`, line 335:** `"- A window with an arm's length of dark behind it."` Cabin motif built on the old distance.
- **`repo/story/bible.md`, line 338:** describes the Holding as standing still (`"It looks like nothing"`, `"The knees are not locked"`, `"the attention is outward and to the right"`), contradicting the run, turn, bow, round, sit and folding face down on the floor.
- **`repo/story/bible.md`, lines 112 and 113:** at `20:00:00` Berit lets go of the drape, Emeric sees the drape move and turns his head, Ruth stops the band, Pell brings the curtain in, and *six seconds later* (`20:00:06`) Berit steps out with her bare left foot under the falling curtain. `chapter7.ink` lines 533, 546 and 548 reverse that sequence, bringing Berit's foot out *before* Emeric turns his head and before Ruth stops playing.
- **`repo/story/bible.md`, lines 332, 334, 342, 348, 504 and 505:** other unrevised chapter-seven details (`black-cloth`, single patten sent each year rather than eleven left ones, lock-wing reveal with his hands rather than Weighhouse stage, and the 4:10 Remake).

**Contradictions in `repo/story/chapter1.ink` to `chapter6.ink`:**

- **`repo/story/chapter3.ink`, lines 225 and 500** (`"When it was time for you to come on, I had my back to you."` / `"Piet was. I was looking at him, and he was looking straight past me, at you."`) **and `repo/story/chapter4.ink`, lines 27 and 170 to 182** (`"Piet Sorley danced the other half of Mooring, and he was looking straight at you that night."` / `"Sixty-one. And then I lost it. ... I looked at you. Your lips were moving. You were counting too, and I got yours mixed up with mine. ... Not fives. It was one, and then one, two."`): **these directly contradict chapter seven's folded-on-the-floor Holding and sightline.** `chapter7.ink` lines 107, 400, 548 and 630 state that all seven dancers were folded over with their faces on the oiled boards (`"All seven down. Good."`, `"Nobody moves in the Holding."`, `"Nobody looks up."`), and even Emeric, the nearest at five steps away, sees only her left foot and free hand under his arm (`"The rest of you is curtain."`, line 493). `plan.md` line 242 argues that Piet looked `"from another side"`, but that does not reconcile Noor looking at Piet while Piet looks straight past her at Berit (`chapter3.ink` line 500), nor Piet looking up after sixty-one fives (more than two minutes into the floor stay, when nobody moves) and lip-reading `"one, and then one, two"` from further away across the stage while somehow missing her shut eyes and dancing hand.
- **`repo/story/chapter6.ink`, line 377** (`"I was watching your curtain for a foot, that night, because a foot was my cue. Nothing was looking for anything."`) **and line 369** (`"A hundred and twenty-five times. Then I took my hands off. One too soon, I've always thought."`): **line 377 directly contradicts `chapter7.ink` lines 533, 546 and 548.** If Berit's left foot came out over the line *before* Emeric turned his head (`"I'd seen your foot, and I wanted to see your face. So I turned my head."`) and *before* Ruth lifted her hands, Ruth would have seen the exact cue she was watching for instead of stopping the band. The table mends on lines 533, 546 and 548 fix this contradiction in chapter seven without touching chapter six (see also "What I was not sure of" on line 369).
- **Smaller seams across earlier chapters:**
  - `repo/story/chapter1.ink` line 1071 calls the bricked-up doorway `"where the carts came in."`; `chapter7.ink` line 808 calls it `"the way out to the river."` (reconciled in the table).
  - `repo/story/chapter6.ink` line 441 and 442 (`"Stand an arm's length apart."` / `Oskar: Whose arm?`) is repeated on `chapter7.ink` lines 424 and 426 (mended in the table).
  - `repo/story/chapter6.ink` line 631 has Hedda promise Casimir `"He'll be here next Sunday."`, yet Casimir is absent from the Weighhouse stage on Sunday at ten in `chapter7.ink` line 384.
  - **What does not contradict:** `repo/story/chapter1.ink` line 557 (Ambrose saying `"I stood"`) and `repo/story/chapter2.ink` lines 284 and 291 (Casimir saying `"We stood there"`) are deliberately accounted for by Pell on `chapter7.ink` lines 400 and 404. `repo/story/chapter4.ink` line 469 (`show-report`) quotes two lines from Pell's page and leaves room for `"All seven down. Good."` unless the painted card itself leaves no space.

---

### 4. Which inventions in `plan.md` earn their place

Treating the chapter as an unapproved draft, here is each invention listed in `repo/design/chapter7/plan.md` (Section 9 and the surrounding design):

1. **Opening at the sea lock instead of Berit's flat; Emil reduced to one mention; the bag brought to the lock (`plan.md` line 274): half earns its place.** Opening straight on Emeric at the wheel obeys the chapter-opening rule and saves a room picture and a late-game sub-plot with Emil. Carrying an unopened twenty-year-old bag out to a sea lock at 2:20 AM does not yet earn its place in the draft because nothing motivates it; with the line 249 mend (`"I brought it out so I wouldn't open it in front of him."`) it holds together, provided the developer is happy losing Emil on screen.
2. **Telling what Emeric saw on the Weighhouse stage instead of between two sheds (`plan.md` line 275): earns its place completely.** It reuses the painted stage, obeys the rehearsal-as-teaching rule, gives Emeric an honest reason to refuse over a table (`"I'll start making bits up."`), puts Berit behind her real curtain for `"Me."`, and lets Pell overhear and freeze at her desk (`line 550`), setting up chapter eight cleanly.
3. **Five steps away and saying her name, not an arm's length and touching her sleeve (`plan.md` lines 33 and 276): earns its place, with the chapters three and four cost noted.** The measured frames move 3.4 m right; seeing only her left foot and free hand under his arm is sharper and stranger than watching her whole body; and `"I could have said your name, quietly, any time I liked."` is at least as strong as touching a sleeve. It only needs the earlier chapters' sightline contradiction (Question 3) settled.
4. **Dropping the cut square of black cloth (`plan.md` line 277): earns its place.** Once the reveal is on the Weighhouse stage, the real second curtain does all the work and the cabin loses a redundant prop.
5. **The overlapping relay keys instead of "press nothing" (`plan.md` line 278): earns its place in design, pending the MacBook keyboard test.** "Press nothing" would break `HANDOFF.md`'s difficulty ladder; the relay unifies the wheel, lifting patients, and the Holding under one clear rule while keeping fourteen pulses of floor stillness. It still waits on whether the MacBook keyboard registers space plus two arrows (`plan.md` line 91), and `"change hands"` must come out of Emeric's mouth (`lines 333 and 746`).
6. **Remake as Emeric turning his head as Berit's sign to come, rather than a 4:10 hold (`plan.md` line 279): earns its place.** Watching a 4:10 hold in chapter seven would stall play; turning his opening-night error into the intentional cue of the remade dance is brief (16 s), dramatic, gives the score a clear variation, and carries a real cost.
7. **Telling the solo rather than showing it (`plan.md` line 240): earns its place.** Holding every frame after 3611 back for chapter eight keeps chapter seven inside "watched little" and turns `"Me."` into a genuine landing.
8. **The measured-frames Holding (run, turn, bow, round, sit, fold) and the "did they stand or sit?" dispute (`plan.md` lines 28 and 230): earns its place as a sharp rescue of the footage, once chapters three and four are reconciled.** Turning everyone else's `"we stood"` into a collective false memory fits the game's core idea well.
9. **Emeric's whispering, four brothers sleeping on his arm, and Hedda on the tour bus with Casimir's coat (`plan.md` line 218): earns its place.** It is the most concrete piece of character history in the chapter and anchors why Odile gave the Holding to an apprentice.
10. **Control on the radio, the eleven left and eleven right pattens, and the Water Board camera notice (`plan.md` lines 215, 224 and 226): all three earn their place.** `"Received."` is the right deadpan foil to `"I've got it."`; the Water Board notice gives `"May I stop now?"` immediate weight; and Ambrose's eleven single shoes (`"He'd be nice to me."` / `"He got tired of waiting."`) beat the bible's vague version once line 231 stops assuming the player inspected the shelf.

---

## Full table of mends

Every line number is from `repo/story/chapter7.ink`. Every `# ...` tag, variable, choice mark, gather mark and id is kept verbatim. No rewritten line contains a dash in its spoken or narrated text.

| Line | As it is | Fault | Rewrite |
|---:|---|---|---|
| 48 | `- Emeric: Then it's yours. One hand on, before the other one comes off. # learn: holding-wheel kind=wheel with=emeric # aim: Turn the wheel hand over hand. Press the next arrow before you let go of the last one.` | 1, 2 | `- Emeric: Then wind it round till the pin goes in. One hand on, before the other one comes off. # learn: holding-wheel kind=wheel with=emeric # aim: Turn the wheel hand over hand. Press the next arrow before you let go of the last one.` |
| 88 | `- One leg goes up, and he runs, and turns, and stops dead. Then he bows, and he doesn't come up. # dance: holding-short memory=0.1 at=lock-boards` | 1 | `- He stops dead, bows low, and doesn't come up. # dance: holding-short memory=0.1 at=lock-boards` |
| 105 | `Berit: Ambrose says that you all stood there for ten minutes that night. Casimir says that you stood there for ninety seconds.` | 2 | `Berit: You weren't standing still at all. Ambrose says you all stood for ten minutes that night. Casimir says ninety seconds.` |
| 118 | `    Emeric: I only say what I've seen. I didn't see you looking.` | 1 | `    Emeric: You might have been there. I didn't see you looking.` |
| 124 | `Emeric: Ask me when you can do it. Come over here, on the boards, out of the wind.` | other (clashes with picture) | `Emeric: Ask me when you can do it. Come over here, on the boards. They're swept.` |
| 128 | `Emeric: Leg, and run, and turn. It's the same as the wheel. Nothing stops until the next thing has started. # learn: holding-go kind=phrase with=emeric at=lock-boards # aim: Learn the first five with Emeric. Leg, run, and turn, with no gap between them.` | 1 | `Emeric: Right leg up, run into it, and turn. It's the same as the wheel. Nothing stops until the next thing has started. # learn: holding-go kind=phrase with=emeric at=lock-boards # aim: Learn the first five with Emeric. Leg, run, and turn, with no gap between them.` |
| 171 | `Emeric: Oh. I've got four small brothers. They all went to sleep on my arm, and then I had to get the arm out.` | 2, other | `Emeric: Oh. Four younger brothers. Somebody was always asleep on my arm, so I kept quiet, and learned how to get the arm out.` |
| 231 | `Berit: Why have you got eleven left shoes?` | 2 | `Berit: That row of wooden shoes on your shelf. Why are they all for the left foot?` |
| 233 | `Emeric: Ambrose sends me one every New Year. He says that I can have the right ones when I come and see him.` | 2 (pairs with 231) | `Emeric: Ambrose sends me one every New Year. Eleven so far. He says I can have the right ones when I come and see him.` |
| 239 | `Emeric: What's in your bag?` | 2 | `Emeric: That's a Weighhouse bag. What's in it?` |
| 249 | `Berit: My son found it on Thursday, at the back of a cupboard. He's fifteen. He wanted to know why I had a bag with a theatre's name on it. # aim: Open your old bag.` | 1, 2 | `Berit: My son found it on Thursday, at the back of a cupboard. He's fifteen, and he asked what the Weighhouse was. I brought it out so I wouldn't open it in front of him. # aim: Open your old bag.` |
| 273 | `Emeric: It doesn't say that. It says the end of the run. How long was the run?` | 1 | `Emeric: It doesn't say that. It says the end of the run. Twelve nights.` |
| 275 | `Berit: Twelve nights.` | 2 (answers 273) | `Berit: I know.` |
| 288 | `- Emeric: I'll tell you on that stage, where I saw it from. If I tell you sitting here with a cup of tea, I'll start making bits up.` | 2 | `- Emeric: I'll tell you on that stage, where I saw it from. If I tell you sitting at a table, I'll start making bits up.` |
| 294 | `Berit: Ten o'clock, then. I've got the porters.` | 2 | `Berit: Ten o'clock, then, at the Weighhouse. I've got six porters coming to learn it.` |
| 302 | `Emeric: That's the tide, nearly. There's time to learn the next bit. # act: emeric-out # aim: Go out to the boards again.` | 2 | `Emeric: That's slack water, nearly. There's just time for the next bit. # act: emeric-out # aim: Go out to the boards again.` |
| 326 | `Emeric: There. It isn't going out any more, and it isn't coming in. I press this, the gates open, and nobody's allowed to touch anything. # act: gates-open` | 1 | `Emeric: There. It isn't going out any more, and it isn't coming in. Once the gates start moving, nobody's allowed to touch anything. # act: gates-open` |
| 333 | `Emeric: One, and you change hands. Nothing else moves. Not even if it itches. # learn: holding-stay kind=phrase with=emeric at=lock-boards # aim: Fold over, and stay. Change hands each time the five comes round, and touch no other key.` | 1 | `Emeric: On one of each five, you take the hold up again. Nothing else moves. Not even if it itches. # learn: holding-stay kind=phrase with=emeric at=lock-boards # aim: Fold over, and stay. Change hands each time the five comes round, and touch no other key.` |
| 345 | `Emeric: That's what it's for. It isn't waiting. You leave room, and you listen for who's coming.` | 1 | `Emeric: That's why it isn't dull. You're listening for who's coming.` |
| 365 | `Emeric: A camera. I say, "She's yours," and Control says, "Received."` | 2 | `Emeric: A camera. I say, "Lock's yours," and Control says, "Received."` |
| 375 | `* [Pick up your bag, and go with him. # at: lock-path]` | other (on shift till six) | `* [Pick up your bag, and leave him to his shift. # at: lock-path]` |
| 395 | `It's a laundry bag, and it knocks. There are eleven pattens in it, and they're all for the right foot. # beat` | 2 | `It's a laundry bag, and it knocks. Emeric opens the neck. Eleven pattens, all for the right foot. # beat` |
| 408 | `Emeric doesn't say anything. He's looking at the second curtain. # aim: Teach the porters the Holding.` | 2 | `Emeric doesn't say anything. He's looking at the second curtain. Along the wall, six porters are waiting in their socks. # aim: Teach the porters the Holding.` |
| 418 | `Berit: That's all this is. One thing doesn't let go till the next one's got it. Then you're on the floor, and you keep it there.` | 2 | `Berit: That's all this is. A leg, a run, a bow, and one move doesn't let go till the next has it. Then you're down on the floor, holding.` |
| 424 | `* [Stand close. An arm's length from each other. # say]` | other (repeats chapter 6) | `* [Stand close. Two rows, right behind me. # say]` |
| 426 | `    Oskar: My arm, or Wen's?` | other (repeats chapter 6) | `    Oskar: Put me at the back, then, so Wen can see.` |
| 432 | `- Berit: Five, six, seven, eight. # act: places-learn # learn: holding-six kind=phrase writes=sure_holding most=0.9 with=wen at=bare-stage # aim: Teach the porters the Holding. Hold the count for them, all the way to the end.` | 2 | `- Berit: Watch me, and go on my count. Five, six, seven, eight. # act: places-learn # learn: holding-six kind=phrase writes=sure_holding most=0.9 with=wen at=bare-stage # aim: Teach the porters the Holding. Hold the count for them, all the way to the end.` |
| 446 | `Mags: I was not. I was available. # beat` | 2 | `Mags: I was not. I was listening. # beat` |
| 461 | `    - 2: Pell: Seven parts, and you never once looked at the book.` | other (six parts, seven dancers) | `    - 2: Pell: All seven of them, and you never once looked at the book.` |
| 464 | `    Mags: {I'll be available again, shall I?\|Down we go.} # learn: holding-again kind=phrase writes=sure_holding most=0.9 with=wen at=bare-stage # aim: Dance the Holding once more, with the porters.` | 2 (pairs with 446) | `    Mags: {I'll go and listen again, shall I?\|Down we go.} # learn: holding-again kind=phrase writes=sure_holding most=0.9 with=wen at=bare-stage # aim: Dance the Holding once more, with the porters.` |
| 467 | `    Emeric: {You don't have to look after it. It knows the way.\|It knows the way.} # learn: holding-heart kind=heart with=emeric at=bare-stage # aim: Dance the Holding by heart. Hold space, and watch.` | 1, other (voice) | `    Emeric: {Go on, then. You've got it.\|You've got it.} # learn: holding-heart kind=heart with=emeric at=bare-stage # aim: Dance the Holding by heart. Hold space, and watch.` |
| 470 | `    Pell: {Then I'll put my pencil down.\|My pencil's down.} # learn: holding-top-heart kind=heart with=emeric at=bare-stage # aim: Dance all of it by heart. Hold space, and watch.` | other (clashes with 484) | `    Pell: {Then I'll put the stopwatch down.\|The stopwatch is down.} # learn: holding-top-heart kind=heart with=emeric at=bare-stage # aim: Dance all of it by heart. Hold space, and watch.` |
| 491 | `- His leg goes up, and just misses your curtain. Then he's gone, and he goes down on the floor five steps away from you. # dance: holding-place memory=0.1 at=bare-stage` | 1 | `- His leg just misses your curtain. Then he folds down on the floor five steps away from you. # dance: holding-place memory=0.1 at=bare-stage` |
| 515 | `Emeric: You did your solo, Berit. You did all of it, in there, holding on to that. # beat` | 2 | `Emeric: You did your solo, Berit. All of it, in there, holding on to the curtain. # beat` |
| 525 | `- HANDS: We said that we were only holding on. That was the other hand. # beat` | 2 | `- HANDS: We said that we were only holding on. That was the hand on the curtain. # beat` |
| 533 | `Emeric: No. Then you let go of the curtain, and it swung. Your left foot came out, over that line on the floor.` | 2 | `Emeric: No. Then you let go of the curtain, and it swung. A moment later your left foot came out, past the tape line into the light.` |
| 546 | `Emeric: That was me. I'd seen your foot, and I wanted to see your face. So I turned my head.` | other (contradicts chapter 6 and bible) | `Emeric: That was me. When the curtain swung, I wanted to see your face. So I turned my head.` |
| 548 | `Emeric: Nobody moves in the Holding. Ruth saw me move, and she thought that it was over, and she took her hands off. And when it went quiet, Pell brought the curtain in.` | 1, other | `Emeric: Nobody moves in the Holding. Ruth was looking my way, and the music stopped. Then the curtain came in, just as your foot came out.` |
| 556 | `    Emeric: I heard. I'm sorry.` | 2 | `    Emeric: Ambrose wrote. I'm sorry.` |
| 606 | `    Berit: Yes. The light comes on, and nobody's there. You sit on a chair.` | other (clashes with 635) | `    Berit: Yes. The light comes on, and nobody's there. You sit on a stool.` |
| 617 | `    Emeric: It was the only part where nobody moved. We'd lose that.` | other (clashes with first fifteen pulses) | `    Emeric: At the end, nobody moved. We'd lose that.` |
| 621 | `- The porters come back with their tea, and Pell sends them to their places. # act: places-holding # aim: Go back behind the second curtain, and watch.` | other (untrue on Leave) | `- The porters come back with their tea, and Pell waves them to where they're wanted. # act: places-holding # aim: Go back behind the second curtain, and watch.` |
| 682 | `        The green one's on. Out past the wall, something big has started its engine.` | other (untrue after ship passes) | `        The green one's on. The lock is open to the harbour.` |
| 699 | `    - "wheel": HANDS: The other way. He's got both hands full.` | other (untrue after wheel is pinned) | `    - "wheel": HANDS: The other way. He's waiting for us.` |
| 704 | `    Emeric: In a minute. Do this first, while you're warm.` | other (untrue on arrival and in slack) | `    Emeric: Not in there. Finish out here first.` |
| 746 | `    Emeric: When the five comes round, change hands. Then leave it alone.` | 1 | `    Emeric: When the five comes round, take it up again. Then leave it alone.` |
| 750 | `    EAR: It's all right. It's still on that five.` | other (voice) | `    EAR: Same five. Still waiting.` |
| 778 | `    SPINE: Not yet.` | other (voice) | `    SPINE: One is not ready for that.` |
| 782 | `    - else: Emeric: Drink that first. There's nothing out there yet.` | 2 | `    - else: Emeric: Stay in the warm. The tide isn't ready yet.` |
| 785 | `    Emeric: You've seen that one. It doesn't do anything else.` | other (Emeric outside; untrue on skipped objects) | `    { c07_stage == "things": HANDS: We've looked at that one. \| HANDS: Leave that for now. }` |
| 798 | `    SPINE: It was the one part where nothing happened.` | other (voice and first fifteen pulses) | `    SPINE: One's stillness at the end was the point of it.` |
| 808 | `    Pell: That was the way out to the river. Odile said it let ideas out.` | other (clashes with chapter 1) | `    Pell: That's where the carts came in from the river. Odile said it let ideas out.` |
| 817 | `    - "curtain": Pell: He's come a long way to say something, Lome.` | 1, other | `    - "curtain": Pell: Not yet, Lome. He wants you behind the curtain.` |
| 823 | `    Pell: Leave that. They're waiting for you.` | other (untrue when porters are at tea or at end) | `    Pell: Leave that. { c07_stage == "curtain" \|\| c07_stage == "decide": Emeric is waiting for you. \| { c07_stage == "end": Answer me first. \| They're waiting for you. } }` |

### Brief reasons for lines not in the top five

- **Line 48:** Nobody has told Berit to turn the wheel, only to hold it while he answers the radio; `"One hand on, before the other one comes off."` makes physical sense only once he asks her to wind it to the pin.
- **Line 88:** Narrates `holding-short` step by step while the player watches it and steals Berit's surprise on line 90 (`"There's a run in it."`).
- **Line 105:** Twenty lines after `"There isn't any standing still in it."`, Berit switches from his bow back to opening night without a link.
- **Line 118:** `"I only say what I've seen."` puts `plan.md`'s character rule straight into Emeric's mouth as a motto.
- **Line 124:** Open boards flush with a flat stone quay are not `"out of the wind"`, and `pictures.md` briefs a windless night. `"They're swept."` fits both the picture and line 693.
- **Line 128:** `"Leg, and run, and turn."` reads straight off the strip labels (`leg`, `run`, `turn`) rather than how a dancer calls a start.
- **Line 171:** Emeric is thirty-nine and the cabin photograph (line 768) shows four enormous bearded men, so `"four small brothers"` in present tense clashes; the line also leaps from whispering to sliding his arm out without linking them.
- **Lines 273 and 275:** Emeric danced in the same twelve-night run, so asking Berit `"How long was the run?"` is a feed line spoken only for the player.
- **Line 288:** Nobody ever poured or brought out a cup of tea after `"Don't let the kettle boil over."` on line 180.
- **Line 294:** Berit has never told Emeric that her hospital porters are rehearsing with her at the Weighhouse.
- **Line 302:** `"nearly"` and `"There's time"` sit loosely together; `"slack water"` also honours `bible.md` line 592.
- **Line 345:** Sounds like a statement of the game's theme rather than Emeric's dry answer to `"I thought that it'd be dull."`
- **Line 395:** Names the contents of a closed laundry bag before anyone opens it.
- **Line 491:** Narrates `holding-place` blow by blow while the player watches him cross the stage.
- **Line 556:** `"I heard."` leaves a small gap about how a solitary lock keeper heard what came out in chapter five and six; `"Ambrose wrote."` ties straight back to line 79.
- **Line 606:** Calls it `"a chair"`, whereas line 635 sits him on `"Pell's stool"`.
- **Line 617:** `"the only part where nobody moved"` clashes with the leg, run, turn, bow, round and sit of pulses 1 to 15 and Emeric's own line 83.
- **Line 621:** Untrue on Leave, where the floor stays empty and the porters remain by the wall with their cups (`plan.md` line 207 and lines 634 and 635).
- **Line 682:** `c07_stage == "slack"` still holds on line 375 after the ship has already passed through on line 348.
- **Line 699:** `c07_stage` stays `"wheel"` through line 85, long after Emeric pinned the wheel and freed both hands on line 53.
- **Line 704:** `"while you're warm"` is untrue on cold arrival during `"wheel"`, and `"In a minute."` is untrue during `"slack"` when they are not going back inside.
- **Line 750:** `"It's all right."` is BREATH's comforting tone, not EAR's dry bookkeeper voice.
- **Line 778:** Two-word bluntness is KNEE's voice, not SPINE's formal `"one"`.
- **Line 782:** `"Drink that first."` refers to tea that was never poured, and `"nothing out there"` is vague for the lock boards.
- **Line 785:** During `"things"`, Emeric is outside reading the water gauge and cannot speak inside the cabin; during `"bag"`, `"You've seen that one."` is untrue for the two objects skipped.
- **Line 798:** Same clash with pulses 1 to 15 as line 617, and drops SPINE's `"one"`.
- **Line 808:** Reconciles the bricked-up doorway with Pell's line in `chapter1.ink` line 1071 (`"where the carts came in"`).
- **Line 817:** Nobody has told Pell that Emeric came to say something, and he works at the city's own lock.
- **Line 823:** `"They're waiting for you."` is untrue during `"curtain"` and `"decide"`, when the porters are at tea in the lobby, and during `"end"`, when Pell is waiting for Berit's answer.

---

## Word count

Spoken and narrated words only (excluding `# ...` tags, speaker labels and ink syntax; contractions counted as one word):

- **Across all 54 mends in the file** (42 story lines and 12 asides, counting all branches of conditionals): **104 words added** on lines that grow, **66 words taken away** on lines that shrink, for a net change of **+38 words** (713 words become 751).
- **Main mandatory path (31 lines):** +68 added, 45 taken away, net **+23 words**.
- **Conditional and optional story branches (10 lines: 118, 424, 426, 461, 464, 467, 470, 556, 606, 617):** +10 added, 11 taken away, net **-1 word**.
- **Non-spoken choice (line 375):** +2 words (not counted in `words.cjs`).
- **Asides (`bark_` functions, 12 lines):** +24 added, 10 taken away, net **+14 words** (chiefly from the three conditional clauses on line 823).
- **Single playthrough path (`words.cjs` method, excluding barks and optional `pell_asks_again` loops):** **+19 words** minimum (line 118, Spread out, Remake) to **+28 words** maximum (line 119, Stand close, Restore or Leave), well inside the limit of about sixty more. On `words.cjs`'s default paths, Restore goes from 2,232 to 2,259 (+27), Leave from 2,230 to 2,257 (+27), and Remake from 2,234 to 2,258 (+24).

---

## Jokes: what works at once, and what needs a second look

### Jokes that work at once

- **Lines 55 to 57 and 365:** `Control: Received.` (deadpan foil to `"I've got it."`).
- **Lines 94 to 103:** `He's saying it to his own knees.` / `Not till somebody's got it.` / `He comes up.`
- **Line 111:** `Emeric: Casimir was next to me. I could see his ear.`
- **Lines 159 to 163 and bark line 762:** `Sit on that one. Nobody's sat on it yet.` / `Somebody might have come.` / `It still has the price on it.`
- **Line 175:** `On the tour bus Hedda went to sleep on me, and I got out from under her with Casimir's coat.`
- **Lines 197, 372 and 559:** `For last night it says: "One seal."` / `under SEEN he puts: "Berit Lome."` / `Since then it's mostly been seals.`
- **Line 199:** `SPINE: One approves of a ruled line.`
- **Line 237:** `Emeric: He'd be nice to me.`
- **Line 255:** `HANDS: We folded that jumper. We never fold anything.`
- **Line 292:** `Emeric: It's ten past three. It is the morning.`
- **Lines 348 to 352:** `Emeric turns round to look at it, all of him, feet first.` / `Have you hurt your neck?` / `No.`
- **Lines 393 and 395:** `Pell: Ambrose left you this. He got tired of waiting.` (and the laundry bag of eleven right pattens).
- **Line 429:** `Mags: That's a mercy. I've had onions.`
- **Line 517:** `EAR: And it came back down, and it finished. I did say.`
- **Line 521:** `It hangs there. It looks like somebody who has been asked a question.`
- **Line 523:** `Emeric: You didn't know that we'd sat down.`
- **Line 635:** `In the end he looks after Oskar's tea.`
- **Barks that work at once:** lines 677 (`Don't run there. I'd have to write it down.`), 689 (`wound up by somebody who had all night`), 701 (`The last tram went at one. You may as well learn it.`), 728 (`He could do this till Tuesday.`), 732 (`You've spilled the glass.`), 740 (`That was an itch.`), 744 (`We only wanted to see what the other one was doing.`), 804 (`it's on, somebody's paid for it, it's nearly warm`), 814 (`a rubber that has hardly been used`), 825 (`Have you still got it? I've still got it.`), 829 (`Six people stay exactly where they are, and don't mention it.`), 831 (`I wrote it on my hand.`), and 833 (`Was that us or you?`).

### Jokes that need the reader to go back

- **Lines 446 and 464 (`I was not. I was available.` / `I'll be available again, shall I?`):** Does not land on first reading because `"available"` comes from `bible.md` line 338 and was never spoken in the scene. Mended in the table.
- **Line 426 (`Oskar: My arm, or Wen's?`):** Funny on its own, but makes a player who just finished chapter six pause because `chapter6.ink` lines 441 and 442 already ran the exact same `"arm's length"` / `"Whose arm?"` exchange with Oskar. Mended in the table.
- **Line 768 (`Four enormous men with beards, on a beach. The one in the middle is asleep.`):** Currently makes the reader go back to line 171 (`"I've got four small brothers."`) to work out why small brothers are enormous men with beards. With line 171 mended to `"Four younger brothers."`, the photograph lands at once.
- **Lines 386 to 390 (`Pell: They've had a month to shut.`):** Still good, but blunted because lines 69 to 71 already spent `"The gates were opening."` as Emeric's answer to the exact same complaint. Cutting lines 69 to 71 (Question 2) gives Pell's line its full snap.
- **Line 143 (`It's only so slow that nobody says anything.`):** Dry, but `"nobody says anything"` is slightly elliptical and makes a reader pause for a beat to parse it as `"nobody remarks on it"`. Left untouched in the table as a quiet Emeric quirk.
- **Line 742 (`Emeric: That was a boat. You looked.`):** Slight pause during `holding-stay` because the gates are still opening, `ship-through` has not happened yet (line 348), and on a wrong key the figure twitches a hand or shoulder rather than looking up (`plan.md` line 114).

---

## What I was not sure of

- **`# aim:` on line 372 (`Go to the Weighhouse with Emeric.`):** Keeping every `# ...` tag verbatim leaves line 372's aim out of step with the line 375 mend (`leave him to his shift`). If you take line 375, update line 372's `# aim:` to `Go home, and meet Emeric at the Weighhouse at ten.`, and note in `plan.md` line 205 that they meet at the Weighhouse at ten rather than leaving the lock together at 3:40 AM.
- **Whether to add `c07_pattens` in `lock_cabin` (lines 205 and 231):** The table mends on lines 231 and 233 work cleanly on both paths without adding any variable. If you are happy adding `VAR c07_pattens = false` (as chapters two, three, five and six do for their optional objects), a two-branch question on line 231 would be tighter on the path where she did inspect the shelf.
- **Brief stage-guard windows after `# act: emeric-in`, `# act: emeric-out` and before `# act: gates-open`:** On line 302 Emeric walks out of the cabin while `c07_stage` is still `"bag"`, so `lock-window` (line 775) can still voice him inside an empty cabin before she clicks `cabin-out`. Similarly, on line 148 he goes inside while `c07_stage` is `"learn"` (`lock-edge` line 677 and `thing` line 706), and `c07_stage = "slack"` starts at line 310 before `gates-open` (line 326), making `lock-lamps` (line 682) say the green lamp is on during `holding-round`. Closing those wants stage updates rather than line rewrites alone.
- **How the logbook reaches the lock rail (line 372):** `pictures.md` places the big ledger open on the cabin table, and on line 219 Emeric writes the gauge reading on his hand outside, yet line 371's comment has him carrying the ledger on the rail after three outdoor dance rounds. Either add a beat of him picking it up at the door, or move `# act: log-written` to the cabin doorway.
- **Wind and bag lettering against `pictures.md`:** `pictures.md` lines 17 and 29 brief a windless night and line 63 briefs a blank luggage label with no lettering, while `chapter7.ink` had wind on lines 124 and 313 (`# way: Out on the lock again. The wind has dropped.`) and `"a bag with a theatre's name on it"` on line 249. Since the pictures are not made yet, decide which side bends. If the bag ends up with no visible Weighhouse name on it, soften line 239 from `"That's a Weighhouse bag."` to `"I recognise that bag. What's in it?"`.
- **Reconciling `chapter3.ink` (line 500) and `chapter4.ink` (lines 170 to 182) with the floor-folded Holding:** Putting all seven dancers face down on the boards clashes directly with Noor looking at Piet and Piet looking past her at Berit's lips after sixty-one fives. Either chapters three and four bend (not easy without losing Piet's count of sixty-one), or the Holding's stage blocking leaves Piet upright or angled differently before folding, which `chapter7.ink` line 400 (`"All seven down. Good."`) currently rules out.
- **Ruth's memory in `chapter6.ink` line 369:** The mends on lines 533, 546 and 548 fix the direct contradiction with `chapter6.ink` line 377 (Ruth watching the curtain for a foot) and `bible.md` lines 112 and 113. Ruth still says on `chapter6.ink` line 369 only `"A hundred and twenty-five times. Then I took my hands off. One too soon, I've always thought."` without mentioning seeing anyone move; it is a small call whether she simply never connected her stopping to Emeric's head, or whether one phrase belongs in chapter six.
- **Line 143 (`It's only so slow that nobody says anything.`):** Kept as written for Emeric's dryness, though `"nobody notices"` is plainer for a non-native reader if `"nobody says anything"` reads too obliquely.
