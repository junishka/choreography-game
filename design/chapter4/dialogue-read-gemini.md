# Chapter four dialogue read, by Gemini (G14)

Read aloud against `repo/story/chapter4.ink` and `repo/story/chapter4-alone.ink` as they stand on main, against `story/bible.md`, `HANDOFF.md`, `design/chapter4/plan.md`, `design/chapter4/pictures.md`, `design/chapter4/words.md`, `play/src/chapter4-sets.js`, `play/src/chapter4-phrase.js`, `play/src/chapter4.js`, and the fixed room and card paintings (`piet-classroom-1.jpg`, `fast-clock-1.jpg`, `school-hall-1.jpg`, `late-drawing-1.jpg`, `chalk-egg-cup-1.jpg`, `chalk-egg-cup-back-1.jpg`, `show-report-1.jpg`). Every knot, choice, branch and `bark_` function was checked against G7's faults and rules:

- **1:** a thing nobody would say there (what both speakers can see or already know, a gameplay cue, count-in or sound effect in a mouth, or exposition told only for the player).
- **2:** a missing bridge (a cut that left an answer without its question, a shift of addressee or subject with no turn, a pronoun with no noun, or an unannounced presence).
- **other:** a sum, clock or calendar slip, a contradiction with a fixed painting or an earlier choice, a body voice out of its manner, a missing stage guard in a bark, a misleading key prompt, or an untrue error bark.

---

## The five worst places first

### 1. Classroom, after round two: gameplay rule repeated, desk called a cupboard, unbridged shift to Bruno, clipped brush-off, and homework recited for the player (`piet_classroom`, lines 98, 105, 109 and 111)

Five lines in fourteen pull the classroom scene out of natural speech and against the fixed painting. On line 98, Berit repeats Piet's line 80 (`"I count two, and I go."`) almost word for word as a prompt for the player, while `# aim:` and `HOW` already give the rule (Fault 1). On line 105, Piet says `"I usually stop at that cupboard."`, which disagrees with `piet-classroom-1.jpg` and `chapter4-sets.js`: the teacher's desk sits directly to the right of the rug and stops round two, while the handprint cupboard stands beyond it against the far right wall. In the same line, `"You see, though? She was two late."` pivots to Bruno without naming him so `"She"` lands unanchored (Fault 2), and calls Berit late right after she followed his own `"count two"` instruction without saying what he means (`"She started two late."`). On line 109, `"That's a plank, Bruno."` is too clipped to answer `"She wasn't late. She was waiting for me."` without a pause (`"not a foot"` makes the brush-off land at once, Fault 2). On line 111, Piet recites the full rule of a pattern Bruno has already been doing all afternoon solely so the player hears the threes and fours (Fault 1).

**As it is:**

```ink
// NEW: counts 5 to 8, and the first time she comes in off somebody else's count
Berit: When he bangs, I count two and I go. # learn: mooring-wait kind=phrase with=bruno at=reading-rug # aim: Stay folded till Bruno's plank bangs. Count two, and then hands, up, and run.

+ [Go on. # learned]
~ c04_stage = "things"

- Berit: You've run out of classroom.

Piet: I usually stop at that cupboard. You see, though? She was two late.

Bruno: She wasn't late. She was waiting for me.

Piet: That's a plank, Bruno. # beat

Piet: Sit down and finish your pattern. Every third square red, and every fourth square blue. Start them both on one.
```

**As I would have it:**

```ink
// NEW: counts 5 to 8, and the first time she comes in off somebody else's count
Berit: Ready when you are, Bruno. Give me a bang. # learn: mooring-wait kind=phrase with=bruno at=reading-rug # aim: Stay folded till Bruno's plank bangs. Count two, and then hands, up, and run.

+ [Go on. # learned]
~ c04_stage = "things"

- Berit: You've run out of classroom.

Piet: I usually stop at the desk. See, Bruno? She started two late.

Bruno: She wasn't late. She was waiting for me.

Piet: That's a plank, Bruno, not a foot. # beat

Piet: Sit down and finish your pattern. All of it. Every third square red, every fourth blue, from one.
```

---

### 2. Classroom opening and objects: fast clock runs backwards, chair contradicts the painting, card left unread, and `"she"` has no noun (`piet_classroom`, lines 29, 138, 143 and 154)

On line 29, Piet gets fast-clock arithmetic backwards: if Berit arrives on time for four and his clock runs fast, the clock makes her look **late**, never early (other; see "The sums and clocks" below for the 4:00 wall clock against the 4:10 card). On line 138, Piet says `"No, she did."` fifty-eight lines after Noor's last mention and straight after private HANDS, leaving `"she"` without a noun, especially when `saw_eggcup` is false (Fault 2). On line 143, `"It's ten minutes fast."` repeats line 29 without naming what the close-up card (`fast-clock-1.jpg`) actually shows: ten past four and a fingerprint on the tip of the long hand. On line 154, `"It's the only big chair, and it faces the window and not the class."` contradicts `piet-classroom-1.jpg` twice: there is a second identical full-sized chair directly under the blackboard, and the chair behind the desk is an ordinary straight-backed wooden chair facing the room with its back to the window. The painting is fixed, so the line bends to it while keeping the crane's light in view through the window behind the desk.

**As it is:**

```ink
Piet: You're early. No, the clock's fast. You're exactly on time, I think.
```
```ink
Piet: I got the one with the chip. No, she did. I've been cross about nothing. # aim: Look at one more thing.
```
```ink
It's ten minutes fast. # object: fast-clock
```
```ink
It's the only big chair, and it faces the window and not the class. A long way off, across the river, there's a crane with a light in it. # object: big-chair
```

**As I would have it:**

```ink
Piet: You're late. No, the clock's fast. You're exactly on time, I think.
```
```ink
Piet: I got the one with the chip. No, Noor did. I've been cross about nothing. # aim: Look at one more thing.
```
```ink
Ten past four, with a fingerprint on the long hand. Ten minutes fast. # object: fast-clock
```
```ink
His chair sits behind the desk, right under the window. Across the river, there's a crane with a light in it. # object: big-chair
```

---

### 3. School hall before `mooring-piet`: Noor says `"Bang."` aloud instead of counting in, Berit appears beside Piet unbridged, and strip words sit in Piet's mouth (`hall`, lines 284, 287 and 336)

On line 336, Noor launches the full sixteen-count run by saying `"All of it, then. Bang."` A dancer putting her own foot down does not call out `"Bang."` as a count-in (Fault 1, and breaks `HANDOFF.md`'s rule: `"A dancer counts people in with 'five, six, seven, eight', whatever the phrase's own length"`). Worse, Berit stepped back to the wall bars on line 314 (`"Now you two."`) to watch Piet and Noor try it, and nobody asks her onto the floor or says she is joining in before `# learn: mooring-piet ... with=piet` puts her dancing beside Piet (Fault 2). Earlier in the same hall sequence, line 284 has Noor reciting `"It was always my foot."` to two people who already know it and calling fours `"the strong ones"` without clearing up threes against fours (Fault 1), while line 287 puts the strip's exact words (`"Run, and run, get low, and go up. When you hear her foot, be on the floor."`) into Piet's mouth (Fault 1).

**As it is:**

```ink
Noor: I'll put my foot down on the strong ones. It was always my foot.

// NEW: a run-up on 7 and 8, then counts 9 to 12
Piet: Run, and run, get low, and go up. When you hear her foot, be on the floor. # learn: mooring-leap kind=phrase with=piet at=hall-floor # aim: Run and jump with Piet. Land when Noor puts her foot down.
```
```ink
Bruno: I'll count. I'll start when she starts.

// NEW: counts 1 to 16 at the dance's own speed, off Noor's foot, with Piet beside her
Noor: All of it, then. Bang. # learn: mooring-piet kind=phrase writes=sure_mooring_piet most=0.9 with=piet at=hall-floor # aim: Dance all of Piet's half beside him. Start two counts after Noor's foot, and land with it.
```

**As I would have it:**

```ink
Noor: I'll mark the fours with my foot. You need it for the landing.

// NEW: a run-up on 7 and 8, then counts 9 to 12
Piet: Two runs, drop low, and jump. Come down when you hear her foot. # learn: mooring-leap kind=phrase with=piet at=hall-floor # aim: Run and jump with Piet. Land when Noor puts her foot down.
```
```ink
Bruno: I'll count. I'll start when she starts.

// NEW: counts 1 to 16 at the dance's own speed, off Noor's foot, with Piet beside her
Berit: I'll do it with you, Piet.
Noor: All of it, then. Five, six, seven, eight. # learn: mooring-piet kind=phrase writes=sure_mooring_piet most=0.9 with=piet at=hall-floor # aim: Dance all of Piet's half beside him. Start two counts after Noor's foot, and land with it.
```

---

### 4. `piet_decision`: Berit promises Noor's foot, wrist and slack rope even when Noor's half was left empty (`piet_decision`, lines 383, 386, 399, 402 and 405)

On every playthrough where `mooring_noor == "leave"`, nobody tells Piet what was decided for Noor in chapter three. On Restore, line 383 offers `"Piet listens for Noor's foot"` and line 386 has Berit promise him `"You wait, and you jump, and she catches you."`, only for line 414 to announce `"Noor isn't dancing hers, so there's no foot."` and line 419 to leave his outstretched hand in empty air (`"and nobody takes it"`). On Remake, line 399 and line 402 promise the rope `"goes slack"` and line 405 has Piet ask `"when she catches my wrist?"`, only for line 440 to tie the far end to the wall bars and make Piet drop his own end. Inline conditionals keep the restore path unchanged word for word while making every `mooring_noor == "leave"` and `"remake"` combination honest before the showing starts.

**As it is:**

```ink
* [Restore it. Piet listens for Noor's foot, and jumps, and never says sorry. # decision # voice: SPINE # at: hall-floor # do: stand]
    ~ mooring_piet = "restore"
    ~ heed_spine++
    Berit: You do it as it was. You wait, and you jump, and she catches you.
```
```ink
* [Remake it. Piet holds one end of a long rope, and goes when it falls slack. # decision # voice: HANDS # at: tug-rope # do: hold]
    ~ mooring_piet = "remake"
    ~ heed_hands++
    Berit: You hold one end of the rope. When it goes slack, you count two, and you go.
    Piet: Then I don't have to listen for her.
    Berit: No.
    Piet: And at the end, when she catches my wrist?
```

**As I would have it:**

```ink
* [Restore it. Piet {mooring_noor == "leave":counts alone|listens for Noor's {mooring_noor == "remake":rope|foot}}, and jumps, and never says sorry. # decision # voice: SPINE # at: hall-floor # do: stand]
    ~ mooring_piet = "restore"
    ~ heed_spine++
    Berit: You do it as it was. You wait, and you jump{mooring_noor == "leave":, with Noor out.|, and she catches you.}
```
```ink
* [Remake it. Piet holds one end of a long rope, and goes when {mooring_noor == "leave":he drops it|it falls slack}. # decision # voice: HANDS # at: tug-rope # do: hold]
    ~ mooring_piet = "remake"
    ~ heed_hands++
    Berit: You hold one end of the rope. {mooring_noor == "leave":Noor's out, so drop it|When it goes slack}, count two, and go.
    Piet: Then I don't have to listen for her.
    Berit: No.
    Piet: And at the end, {mooring_noor == "leave":nobody catches my wrist?|when she catches my wrist?}
```

---

### 5. School hall framing and report: `"nineteen years"`, `"both talking to you"`, and unannounced Bruno and Pell (`hall` and `report`, lines 243, 270, 456, 461 and 463)

Four bridges and one date break the hall's edges. On line 243, `"nineteen years"` disagrees with `story/bible.md` (Noor left Piet the week of opening night, twenty years ago) and with `"twenty years"` in chapter three (line 383) and chapter four itself (line 396); in the same sentence, `"and they're both talking to you"` is untrue before Piet has spoken and never happens at all on the `envelope != "taken"` branch, where Noor walks straight across the hall to Piet on line 254. On line 270, Bruno shouts `"Shoes off in the hall!"` out of thin air without ever having been placed in the hall, interrupting a quiet moment with no visible cue (keeping `Shoes off in the hall!` at the start of Bruno's line preserves `chapter4.js`'s hook). At the exit, line 456 jumps cold from the showing to Noor and Piet opening the wrong doors (adding `"Barefoot"` bridges their flustered rush and sets up Bruno chasing them with the shoes), and lines 461 and 463 jump to Berit asking `"How long did you all wait for me, that night?"` with no addressee after Pell has sat silent and unmentioned for 225 lines since line 235.

**As it is:**

```ink
Noor is at one end of the hall, and Piet's at the other. They haven't been in one room for nineteen years, and they're both talking to you.
```
```ink
Bruno: Shoes off in the hall!
```
```ink
Noor goes out by one door, and Piet goes out by another. One's a cupboard and one's the kitchen. # act: wrong-doors # aim: Ask Pell how long they all waited for you.

// NEW: act right-door
Piet: It's this one. # act: right-door

They get to it together, and Bruno runs after them with the wet shoes.

* [How long did you all wait for me, that night? # say]
```

**As I would have it:**

```ink
Noor is at one end of the hall, and Piet's at the other. They haven't been in one room for twenty years, and neither looks at the other.
```
```ink
From the bench, Bruno eyes their wet boots.
Bruno: Shoes off in the hall!
```
```ink
Barefoot, Noor goes out by one door, and Piet goes out by another. One's a cupboard and one's the kitchen. # act: wrong-doors # aim: Ask Pell how long they all waited for you.

// NEW: act right-door
Piet: It's this one. # act: right-door

They get to it together, Bruno running after with the wet shoes. Pell stays on the bench.

* [Pell, how long did you all wait for me, that night? # say]
```

---

## The sums and clocks

### 1. Sixty-one rounds against half of 4:10

**The arithmetic holds.**

- From `story/bible.md` (lines 71, 76, 77 and 79): the pulse is **150 pulses to the minute** (0.40 seconds a pulse). The Holding is a figure of **five pulses**, so one round lasts **2.0 seconds**.
- **4:10** is **250 seconds**, which is **625 pulses**, or **125 rounds** of five pulses.
- **Half of 4:10** is **2:05** (125 seconds), which is **312.5 pulses**, or **62.5 rounds**.
- **Sixty-one rounds** is **305 pulses**, or **122 seconds** (**2:02**): **1.5 rounds (3 seconds, 7.5 pulses) short of half way**.
- So EAR's line 475 (`"Four minutes ten. Sixty-one doesn't get you half way."`) holds exactly.

**Two hidden subtleties in the same sum:**

1. **Where the additive solo is at round 61 (lines 174 to 182):** the solo counts 1, then 1 to 2, then 1 to 3, up to 25 and back down (`story/bible.md`, line 77). The sum of the first 24 rising phrases is `24 * 25 / 2 = 300 pulses`, which is **60 rounds** of five. So at **round 61 (pulses 301 to 305)**, Berit is already starting her longest phrase (**1 to 25**), not repeating `"one, and then one, two"` (which happens on pulses 1 to 3 in **round 1**, and again in reverse at the very end, pulses 623 to 625). As written, lines 174 to 178 (`"Sixty-one. And then I lost it."` / `"I looked at you. Your lips were moving."`) read as if Piet only looked at her at round 61. Changing `"I looked at you."` to `"I kept looking at you."` on line 178 resolves that cleanly: he watched her lips from the start (`"one, and then one, two"`) while counting fives, and finally lost track at 61.
2. **Written rounds against extra rounds (`story/bible.md`, lines 76, 79, 108 to 111):** The Holding plays **40 rounds** (80 seconds) as written before Berit's solo cue opens, and then **125 extra rounds** (4:10) while everyone waits. Piet says he counted `"round and round till you came on"` (line 170), which works as **61 extra rounds** (2:02 against 2:05). If a player reads him as counting from the start of The Holding, 40 of his 61 rounds were the written section, leaving only **21 extra rounds** (42 seconds, phrase 14). EAR's `"Sixty-one doesn't get you half way"` stays true under both readings, and `plan.md` line 102 confirms 61 extra rounds against 62.5 is the intended sum.

---

### 2. The wall clock (4:00) against the clock card (4:10), and every line that names a time

First, one clarification of cards: the **clock close-up card** (`fast-clock-1.jpg` / `fast-clock-a.jpg`, line 143) is the painting that shows **ten past four (4:10)**, with its glass hinged open and a fingerprint on the tip of the minute hand. The **show report card** (`show-report-a.jpg`, line 469) shows **`Wait: 4:10.`**, which is a duration (four minutes and ten seconds), not a clock time. Meanwhile the **wall clock in the classroom painting** (`piet-classroom-1.jpg`) clearly reads **four o'clock (4:00)**, minute hand straight up on 12 and hour hand on 4.

**Every line in `repo/story/chapter4.ink` that names a time, clock or duration:**

| Line | Text | Status |
|---:|---|---|
| 27 | `# way: Wednesday, four o'clock. School is over.` | Real arrival time set to 4:00. Clashes with the 4:00 wall clock if the clock is 10 minutes fast, and agrees with the 4:10 close-up card. |
| 29 | `Piet: You're early. No, the clock's fast. You're exactly on time, I think.` | **Logically backwards.** A clock that runs fast shows a *later* time than reality. No appointment time lets a fast clock make an on-time arrival look *early*: at 4:00 real time, a 10-minutes-fast clock reads 4:10, so Berit looks **late**. |
| 40 | `Piet: Of course. That's Bruno. His mother comes at four, by which she means half past.` | Consistent with arrival at 3:50 or 4:00 (her horn sounds at line 166 after two dance rounds and two objects). |
| 143 | `It's ten minutes fast. # object: fast-clock` | Matches `fast-clock-1.jpg` (4:10 at 4:00 real time) and disagrees with `story/bible.md` line 265 (`"two counts fast"`, i.e. 1.6 seconds). |
| 145, 149 | `That's so that I'm never late.` / `I'm always early. I sit in the car and worry.` | Consistent with a fast clock. |
| 158 | `Piet: It goes off at eleven.` | Matches `chapter3.ink` (lines 183, 492, 506). |
| 233 | `# way: Saturday, in the school hall, out of the rain.` | Consistent with chapter three (`Tuesday`) and classroom (`Wednesday`). |
| 235 | `Pell: One minute and fifty seconds. I'm only here for the stopwatch.` | Tug-of-war duration; consistent. |
| 243 | `They haven't been in one room for nineteen years` | **Disagrees** with `story/bible.md` (lines 7, 131), `chapter3.ink` (line 383) and `chapter4.ink` (line 396), all **twenty years**. |
| 249 | `it was twelve years late.` | Matches `chapter3.ink` line 169 (`stopped selling twelve years ago`). |
| 396 | `You've been sorry for twenty years.` | Matches bible and chapter three; clashes with line 243 (`nineteen years`). |
| 465 | `Pell: My report's been in my bag for a fortnight, Lome.` | **Holds.** Chapter one opens on Friday (Day 1; `chapter1.ink` lines 733 to 735); chapter two Tuesday (Day 5) and Sunday (Day 10); chapter three Tuesday (Day 12); chapter four Wednesday (Day 13) and Saturday (Day 16). Day 1 to Day 16 is fifteen days, a fortnight. |
| 469, 475 | `"Wait: 4:10."` / `Four minutes ten. Sixty-one doesn't get you half way.` | Duration; holds (see above). |
| 486 | `Pell: This hall wants new ones. Goodnight, Lome.` | Reasonable for a wet winter Saturday afternoon running into dusk after the tug-of-war and four rounds. |
| 594 | `Noor stands with her arm out behind you, and looks at the clock.` | **Disagrees with `school-hall-1.jpg`:** there is no clock anywhere in the school hall painting. |

**Which should give way:**

- **Line 29 must give way under every reading**, because a fast clock cannot turn `"early"` into `"exactly on time"`.
- **`fast-clock-1.jpg` (4:10) cannot be bent to 4:00 in words:** its whole visual joke is the open glass and the fingerprint pushing the minute hand forward to ten past four.
- Between `# way: Wednesday, four o'clock.` (line 27) and the **wall clock in `piet-classroom-1.jpg` (4:00)**, there are two clean ways out:
  1. **Recommended (best fit with `# way:` kept verbatim, and used in the table below):** keep `# way: Wednesday, four o'clock.`, change line 29 to `"You're late. No, the clock's fast. You're exactly on time, I think."`, keep `fast-clock-1.jpg` at 4:10 (line 143: `"Ten past four, with a fingerprint on the long hand. Ten minutes fast."`), and **let the tiny wall clock in `piet-classroom-1.jpg` give way** by painting its minute hand to 2 (4:10) at run time in `chapter4-sets.js`, exactly as `late-chalk` is overlaid onto the empty blackboard. That way arrival time, spoken words, room wall clock and close-up card all agree at once.
  2. **If no overlay is added to the room painting:** `# way:` on line 27 would have to give way to `Wednesday, ten to four. School is over.` and line 29 to `"You're on time. No, the clock's fast. You're early, I think."` At 3:50 real time the fast wall clock reads **4:00** (`piet-classroom-1.jpg`), and ten minutes later, after two dance rounds, the close-up card reads **4:10** (`fast-clock-1.jpg`). The one snag is that the static background painting still shows 4:00 behind the 4:10 card when inspected.
- **Line 594 (`looks at the clock` in `bark_school_hall`) must give way** to the fixed hall painting (`looks at the ceiling`).
- **`story/bible.md` line 265 (`two counts fast`) should give way** to chapter four's `ten minutes fast`: 1.6 seconds is invisible on a clock with no second hand and would not leave Piet sitting in his car worrying.

---

### 3. The reading rug (2.1 by 1.8 m in the picture): every line, and whether it fits

**Every line that mentions the rug, its size, or what happens on it:**

- `play/src/chapter4-sets.js` (lines 12 to 13, 17 to 19): measured from `piet-classroom-1.jpg`, the painted rug is **2.1 m wide and 1.8 m deep** (`at(625, 825)` to `at(1083, 825)`, rows 825 to 967). Round two starts at col 892 on row 862; her front foot stops at the desk's near leg and both hands on its left edge, with the paint cupboard beyond it.
- `design/chapter4/pictures.md` (lines 44 and 48): asked for `"one big flat plain reading rug, dull blue, worn, five metres long and more than two deep"`, with the cupboard at its right end.
- `design/chapter4/plan.md` (lines 135, 182, 183, 226 and 265): planned for `"a big flat reading rug in front, 5 m by 2.2 m"`; round one (`mooring-sit`) places **Piet (scaled to 1.92 m) 1.5 m to Berit's left** side by side; round two (`mooring-wait`) runs right to `"both hands on the paint cupboard"`; says Berit takes `"2.4 m across"` with arms and legs.
- `repo/story/chapter4.ink`:
  - **Line 67:** `Piet: I sit on the floor with my arms round my head. Do it with me. It's only four counts. # learn: mooring-sit kind=phrase with=piet at=reading-rug` (spoken text says `"on the floor"`, not `"on the rug"`, while `# learn:` puts both at `reading-rug`).
  - **Line 98:** `Berit: When he bangs, I count two and I go. # learn: mooring-wait kind=phrase with=bruno at=reading-rug` (Berit alone at `reading-rug`; Bruno on the plank at its left end).
  - **Lines 103 and 105:** `Berit: You've run out of classroom.` / `Piet: I usually stop at that cupboard.`
  - **Line 526 (`classroom-door`, `learn`):** `Piet: That's as far as the cupboard. There's more floor over here.`

**Does it fit? No, not on the rug itself.**

Measured directly from `repo/motion/motion.json` (with the +1.82 m, -0.17 m join at frame 2280):

- **Round one (`mooring-sit`, frames 2183 to 2279, two people side by side):** Berit (1.68 m) takes **1.29 m across** (`-0.75` to `+0.54 m` from her pelvis) and **1.18 m deep** (`-0.48` to `+0.69 m`). Piet at 1.92 m (`1.143x` scale) takes about **1.47 m across** (`-0.86` to `+0.62 m`) and **1.35 m deep**. Placed **1.5 m apart** as `plan.md` asks, the two of them span **2.90 m across** (`0.86 + 1.50 + 0.54 m`). Even packed as tightly as their swinging arms allow (~1.37 m centre to centre), they still need **2.75 m across**, far wider than the **2.1 m** rug. They fit inside the **1.8 m** depth, not the width. In staging, either Piet sits near the middle of the rug (`HANDOFF.md`: `"The teacher is in the middle"`) with Berit spilling onto the bare floorboards between the rug and the desk, or Piet sits slightly to the left of the rug's left edge toward the plank. Because line 67 already says `"on the floor"` rather than `"on the rug"`, line 67 itself does not need changing for the rug's width.
- **Round two (`mooring-wait`, frames 2278 to 2371, Berit alone):** Berit's body spans **2.29 m across** (`-0.94` to `+1.34 m` from folded pelvis at 2279) and **1.36 m deep** (`-0.60` to `+0.76 m`). Even one person alone starts on the rug and runs off its right edge onto the bare boards, stopping with her hands on the **desk's left edge** (`chapter4-sets.js`, line 18). That actually makes Berit's `"You've run out of classroom."` (line 103) ring true, while **lines 105 and 526 must give way** from `"cupboard"` to the desk and the plank.
- As a passing sanity check: `bark_piet_classroom` line 507 mentions `"thirty books"`, and thirty ten-year-olds would get 0.13 square metres each on a 2.1 by 1.8 m reading rug (around six to eight children fit). The ink never says the class sits on the rug, so no line breaks on that point.

---

### 4. Other numbers, days, counts and facts that disagree

1. **Threes against fours (line 56 vs `story/bible.md` line 73 and `chapter3.ink` line 108):** `bible.md` says `"Noor counted threes, Piet counted fours, and they met every twelve"`, and `chapter3.ink` line 108 has Noor say `"It goes in threes."` Yet on line 56 Piet says `"We count in fours."` (mended to `"My half's in fours"`). Bruno's pattern math on lines 111 to 113 and 348 holds exactly: starting on 1, every third square red (`1, 4, 7, 10, 13`) and every fourth square blue (`1, 5, 9, 13`) meet again on **13** (`1 + lcm(3, 4)`). Two counts of waiting plus sixteen of Piet's half make 18 counts = 36 pulses = 3 rounds of 12, so his landing on his count 11 (her 13, pulse 25) is the start of the third round of 12. Note one quiet design wrinkle in `plan.md` line 35: Noor puts her foot down on `1, 5, 9, 13, 17` (fours, not her own threes), which is why line 284 works best as `"I'll mark the fours with my foot."`
2. **Nineteen years against twenty years (line 243 vs `story/bible.md` lines 7, 131, `chapter3.ink` line 383 and `chapter4.ink` line 396):** `bible.md` says Noor left Piet the week of opening night, twenty years ago, and both Noor (chapter three) and Berit (chapter four, line 396) say `"twenty years"`. Nothing explains a meeting one year later. Line 243 should give way to `"twenty years"`.
3. **Two pairs of feet against landing on one leg (line 54 and `late-drawing-1.jpg` vs line 278, `chapter3.ink` line 97 and `plan.md` line 17):** Piet's blackboard drawing (`late-drawing-1.jpg`) shows two pairs of flat bare footprints (`9` and `11`), while line 278 (`"He comes down on one leg"`), chapter three (`"lands on one leg like a stork"`), and `motion.json` (right foot down at frame 2420) all show a one-legged landing. Because `late-drawing-1.jpg` is fixed, line 54 stays true to the painting; worth noting that a teacher's schematic diagram of where he stands does not quite match the stork landing.
4. **Piet watching Berit's lips against all seven lying face down (lines 27, 170 to 182 vs `chapter7.ink` lines 107, 319 and 493):** Chapter four (with `chapter3.ink` lines 225 and 502) has Piet looking straight past Noor at Berit in the wing and reading her lips. `chapter7.ink` (and `MAILBOX.md` line 63) has all seven sitting folded over with their faces on the boards, and even Emeric five steps away can see only her left foot and free hand because `"The rest of you is curtain."` Because `chapter6.ink` (line 383) and `chapter8.ink` (line 134) both rely on Piet seeing Berit's lips, chapter four's lines are left intact here for the developer to settle across chapters three, four, six, seven and eight together.
5. **Classroom painting mismatches (lines 105, 154, 507, 514 to 518, 526 vs `piet-classroom-1.jpg`):** In the fixed painting, the desk blocks round two while the handprint cupboard is on the far right wall beyond it (lines 105, 526); there are two adult chairs and the desk chair faces the class, not the window (line 154); the stack of exercise books on the desk holds roughly eight to ten books, not thirty (line 507); and there is no shelf and no confiscated jar anywhere in the room (lines 514 to 518, already noted in `MAILBOX.md` line 1248).
6. **Hall painting mismatch (line 594 vs `school-hall-1.jpg`):** No clock appears anywhere in `school-hall-1.jpg`.
7. **Bible lines superseded by chapter four (no ink change needed):** `story/bible.md` line 256 has Piet looking across the river at `"a tall building whose top light goes off at eleven"` (superseded by Noor's crane in `outline-eight.md` line 681, chapter three and chapter four), and `bible.md` line 269 has Piet dancing Noor's part late (settled by the developer in `MAILBOX.md` line 544 in favour of chapter four's version).
8. **Calendar across chapters one to four (holds):** Chapter one opens Friday (Day 1) and goes to the Weighhouse Monday (Day 4); chapter two is Tuesday (Day 5) and Sunday (Day 10); chapter three is Tuesday (Day 12); chapter four is Wednesday (Day 13) and Saturday (Day 16). Pell's `"for a fortnight"` on line 465 (15 days from Day 1) holds, and Piet's age (49, line 381), ten-year-olds (line 27), four pages (line 202), twelve-year-old stamp (line 249), and Noor's chipped egg cup against Piet's whole one (`egg-cup-a.jpg` vs `chalk-egg-cup-1.jpg`, line 138) all agree.

---

## Full table of mends

Every line number is from `repo/story/chapter4.ink`. Every `# ...` tag, variable, choice mark, gather mark and id is kept verbatim. No rewritten line contains a dash.

| Line | As it is | Fault | Rewrite |
|---:|---|---|---|
| 29 | `Piet: You're early. No, the clock's fast. You're exactly on time, I think.` | other | `Piet: You're late. No, the clock's fast. You're exactly on time, I think.` |
| 56 | `Piet: That's me, coming down from my big jump. We count in fours. The strong ones are one, five, nine.` | 1, other | `Piet: That's me, coming down from my jump. My half's in fours, so the strong ones are one, five, nine.` |
| 98 | `Berit: When he bangs, I count two and I go. # learn: mooring-wait kind=phrase with=bruno at=reading-rug # aim: Stay folded till Bruno's plank bangs. Count two, and then hands, up, and run.` | 1 | `Berit: Ready when you are, Bruno. Give me a bang. # learn: mooring-wait kind=phrase with=bruno at=reading-rug # aim: Stay folded till Bruno's plank bangs. Count two, and then hands, up, and run.` |
| 105 | `Piet: I usually stop at that cupboard. You see, though? She was two late.` | 2, other | `Piet: I usually stop at the desk. See, Bruno? She started two late.` |
| 109 | `Piet: That's a plank, Bruno. # beat` | 2 | `Piet: That's a plank, Bruno, not a foot. # beat` |
| 111 | `Piet: Sit down and finish your pattern. Every third square red, and every fourth square blue. Start them both on one.` | 1 | `Piet: Sit down and finish your pattern. All of it. Every third square red, every fourth blue, from one.` |
| 138 | `Piet: I got the one with the chip. No, she did. I've been cross about nothing. # aim: Look at one more thing.` | 2 | `Piet: I got the one with the chip. No, Noor did. I've been cross about nothing. # aim: Look at one more thing.` |
| 143 | `It's ten minutes fast. # object: fast-clock` | 2, other | `Ten past four, with a fingerprint on the long hand. Ten minutes fast. # object: fast-clock` |
| 154 | `It's the only big chair, and it faces the window and not the class. A long way off, across the river, there's a crane with a light in it. # object: big-chair` | other | `His chair sits behind the desk, right under the window. Across the river, there's a crane with a light in it. # object: big-chair` |
| 168 | `* [Noor says that you were looking at me. # say]` | 2 | `* [Noor says you were looking at me, that night. # say]` |
| 170 | `- Piet: I was counting for you. The band had five notes, and they played them round and round till you came on. I thought you'd want to know how many times.` | 1 | `- Piet: I was counting for you. The band's five notes, round and round while we waited. I thought you'd want to know how many times.` |
| 178 | `Piet: I looked at you. Your lips were moving. You were counting too, and I got yours mixed up with mine.` | other | `Piet: I kept looking at you. Your lips were moving. You were counting too, and I got yours mixed up with mine.` |
| 208 | `Berit: Noor's got something to tell you. It's three words.` | 2 | `Berit: Noor's got something to tell you too. Three words.` |
| 212 | `Berit: She says you'll want a drawing.` | 2 | `Berit: She says you'll want a drawing.`<br>`Piet: I probably will.` |
| 216 | `Berit: I need the rest of your half, and a floor that you can jump on. # aim: Find a bigger floor.` | 2 | `Berit: Anyway, I need the rest of your half, and a floor you can jump on. # aim: Find a bigger floor.` |
| 224 | `* [Leave him to his marking. # at: classroom-door]` | 2, other | `* [Leave him to his {envelope == "taken":marking\|schoolbooks}. # at: classroom-door]` |
| 243 | `Noor is at one end of the hall, and Piet's at the other. They haven't been in one room for nineteen years, and they're both talking to you.` | 2, other | `Noor is at one end of the hall, and Piet's at the other. They haven't been in one room for twenty years, and neither looks at the other.` |
| 270 | `Bruno: Shoes off in the hall!` | 2 | `From the bench, Bruno eyes their wet boots.`<br>`Bruno: Shoes off in the hall!` |
| 284 | `Noor: I'll put my foot down on the strong ones. It was always my foot.` | 1, other | `Noor: I'll mark the fours with my foot. You need it for the landing.` |
| 287 | `Piet: Run, and run, get low, and go up. When you hear her foot, be on the floor. # learn: mooring-leap kind=phrase with=piet at=hall-floor # aim: Run and jump with Piet. Land when Noor puts her foot down.` | 1 | `Piet: Two runs, drop low, and jump. Come down when you hear her foot. # learn: mooring-leap kind=phrase with=piet at=hall-floor # aim: Run and jump with Piet. Land when Noor puts her foot down.` |
| 310 | `HANDS: This is how we'd do it.` | other | `HANDS: Good grip. This is how we'd do it.` |
| 336 | `Noor: All of it, then. Bang. # learn: mooring-piet kind=phrase writes=sure_mooring_piet most=0.9 with=piet at=hall-floor # aim: Dance all of Piet's half beside him. Start two counts after Noor's foot, and land with it.` | 1, 2 | `Berit: I'll do it with you, Piet.`<br>`Noor: All of it, then. Five, six, seven, eight. # learn: mooring-piet kind=phrase writes=sure_mooring_piet most=0.9 with=piet at=hall-floor # aim: Dance all of Piet's half beside him. Start two counts after Noor's foot, and land with it.` |
| 383 | `* [Restore it. Piet listens for Noor's foot, and jumps, and never says sorry. # decision # voice: SPINE # at: hall-floor # do: stand]` | other | `* [Restore it. Piet {mooring_noor == "leave":counts alone\|listens for Noor's {mooring_noor == "remake":rope\|foot}}, and jumps, and never says sorry. # decision # voice: SPINE # at: hall-floor # do: stand]` |
| 386 | `    Berit: You do it as it was. You wait, and you jump, and she catches you.` | other | `    Berit: You do it as it was. You wait, and you jump{mooring_noor == "leave":, with Noor out.\|, and she catches you.}` |
| 399 | `* [Remake it. Piet holds one end of a long rope, and goes when it falls slack. # decision # voice: HANDS # at: tug-rope # do: hold]` | other | `* [Remake it. Piet holds one end of a long rope, and goes when {mooring_noor == "leave":he drops it\|it falls slack}. # decision # voice: HANDS # at: tug-rope # do: hold]` |
| 402 | `    Berit: You hold one end of the rope. When it goes slack, you count two, and you go.` | other | `    Berit: You hold one end of the rope. {mooring_noor == "leave":Noor's out, so drop it\|When it goes slack}, count two, and go.` |
| 405 | `    Piet: And at the end, when she catches my wrist?` | other | `    Piet: And at the end, {mooring_noor == "leave":nobody catches my wrist?\|when she catches my wrist?}` |
| 456 | `Noor goes out by one door, and Piet goes out by another. One's a cupboard and one's the kitchen. # act: wrong-doors # aim: Ask Pell how long they all waited for you.` | 2 | `Barefoot, Noor goes out by one door, and Piet goes out by another. One's a cupboard and one's the kitchen. # act: wrong-doors # aim: Ask Pell how long they all waited for you.` |
| 461 | `They get to it together, and Bruno runs after them with the wet shoes.` | 2 | `They get to it together, Bruno running after with the wet shoes. Pell stays on the bench.` |
| 463 | `* [How long did you all wait for me, that night? # say]` | 2 | `* [Pell, how long did you all wait for me, that night? # say]` |
| 507 | `    The same pattern in thirty books, in red and blue. Somebody has done theirs in green.` | 2, other | `    A pile of exercise books, full of red and blue squares. Somebody has done theirs in green.` |
| 522 | `    Bruno: You're too heavy. You'd break the lever.` | other | `    { c04_stage == "talk":`<br>`        KNEE: Don't try it.`<br>`    - else:`<br>`        Bruno: You're too heavy. You'd break the lever.`<br>`    }` |
| 526 | `    - "learn": Piet: That's as far as the cupboard. There's more floor over here.` | other | `    - "learn": Piet: Don't go yet. Bruno's got the plank ready over here.` |
| 527 | `    - else: Piet: You haven't asked me yet. I've been getting ready.` | other | `    - "things": Piet: Wait. Bruno's still colouring.`<br>`    - else: Piet: You haven't asked me yet. I've been getting ready.` |
| 530 | `    Piet: You've seen that one. I should dust it.` | other | `    Piet: Later. I should dust it first anyway.` |
| 540 | `    Bruno: I haven't banged yet!` | other | `    Bruno: Too soon! Wait two after my bang.` |
| 556 | `    SPINE: He'd never have to find out.` | other | `    SPINE: He would never have to prove it in public.` |
| 564 | `    Noor: We'd have loved those. We had one radiator.` | other | `    { c04_stage == "end":`<br>`        HANDS: Worn shiny.`<br>`    - else:`<br>`        Noor: We'd have loved those. We had one radiator.`<br>`    }` |
| 569 | `    Piet: The boat sinks at the wrong time, too. It's very popular.` | other | `    { c04_stage == "end":`<br>`        Ready to sink.`<br>`    - else:`<br>`        Piet: The boat sinks at the wrong time, too. It's very popular.`<br>`    }` |
| 580 | `    Bruno: That's for Monday. You're not allowed.` | other | `    { c04_stage == "end":`<br>`        HANDS: Leave it.`<br>`    - else:`<br>`        Bruno: That's for Monday. You're not allowed.`<br>`    }` |
| 582 | `    Piet: Get low before you go up. Down, and then up.` | other | `    Piet: Bend your knees before you jump. Low, and then up.` |
| 590 | `    Noor: Not yet. I haven't put it down.` | 2, other | `    Noor: Too soon. Wait two after my foot.` |
| 594 | `    Noor stands with her arm out behind you, and looks at the clock.` | other | `    Noor stands with her arm out behind you, and looks at the ceiling.` |
| 598 | `    Bruno: You went before the bang!` | other | `    Bruno: Too early! Wait two after her foot.` |
| 600 | `    Noor: I've put it down. Off you go.` | 2 | `    Noor: My foot's down. Off you go.` |
| 602 | `    Piet stays down there with you, and doesn't look at anybody.` | other | `    Piet waits beside you, and doesn't look at anybody.` |
| 604 | `    BREATH: bang, and two, and go, and bang, and two` | other | `    BREATH: foot, and two, and go, and foot, and two` |

### Brief reasons for lines not in the top five

- **Line 56:** `"We count in fours."` disagrees with `story/bible.md` line 73 and `chapter3.ink` line 108 (Noor counts threes, Piet counts fours), and explaining basic counts to a fellow dancer from the same show sounds told for the player.
- **Line 168:** Opening night has not been mentioned for 110 lines, so `"you were looking at me"` needs `", that night"` to anchor the question.
- **Line 170:** `"The band had five notes, and they played them round and round till you came on."` explains Inward's own music to a company member and says `"till you came on"` when she never came on; `"The band's five notes, round and round while we waited."` treats it as shared memory and trims six words.
- **Line 178:** At round 61 (pulse 305) the solo is entering phrase 25, not `"one, and then one, two"`; `"I kept looking at you."` shows he watched her lips from early in the wait and finally lost count at 61.
- **Lines 208, 212, 216 and 224 (`no_letter` and `bigger_floor`):** On the `envelope != "taken"` branch there is no letter-handing choice between line 186 and line 208, so `"too"` links back to Piet's `"I should have told you"`. Without a reply from Piet on line 212, Berit speaks twice in a row straight into line 216's subject change. On line 224, `"Leave him to his marking."` assumes `"red pencil"` from `give_letter`; the inline branch gives `"schoolbooks"` when she did not bring the letter.
- **Line 310:** `"This is how we'd do it."` is slightly clipped and misses HANDS's tactile diction (`"Good grip."` anchors it to Noor holding the wrist).
- **Line 507 (`exercise-books`):** `"The same pattern"` has no antecedent if the player looks at the desk before line 111, and `piet-classroom-1.jpg` shows a modest stack of books rather than thirty.
- **Line 522 (`see-saw`):** No `c04_stage == "talk"` guard, so Bruno speaks from the empty room after his mother's car collects him on line 166.
- **Lines 526 and 527 (`classroom-door`, `early`):** In `"learn"`, the door (`col 1812`) is already past the cupboard (`col 1700`), and Piet's line should point Berit back to Bruno's plank. Worse, `"things"` falls into `else`, making Piet say `"You haven't asked me yet."` while Bruno is still colouring and the aim is to inspect two things.
- **Line 530 (`thing`, `early`):** Fires when touching an object out of order before seeing it, so `"You've seen that one."` is untrue.
- **Line 540 (`mooring-wait`, `off1`):** `chapter4-phrase.js` (lines 5 and 48) fires `off1` both before the bang and between the bang and count two, so `"I haven't banged yet!"` is false right after Bruno bangs the plank.
- **Line 556 (`leave`, `try`):** `"He'd never have to find out."` drops SPINE's formal diction and is untrue: Piet already found out he was never late on line 359.
- **Lines 564, 569 and 580 (`wall-bars`, `hall-stage`, `thing` early in `bark_school_hall`):** None has a `c04_stage == "end"` guard, so Noor, Piet and Bruno all speak in the empty school hall after walking out on lines 456 to 461.
- **Line 582 (`mooring-leap`, `off1`):** `"Down, and then up."` actively misleads the player's hands: in `mooring-leap`, `low` is still `hold →`, while `↓` is the landing *after* `↑` (`plan.md`, lines 123 to 126 and 137).
- **Line 590 (`mooring-back`, `off1`):** Missing noun for `"it"` and untrue whenever `off1` fires between Noor's foot and count two.
- **Line 594 (`mooring-back`, `off3`):** There is no clock anywhere in `school-hall-1.jpg`.
- **Line 598 (`mooring-piet`, `off1`):** Mixes up Bruno's classroom plank (`"the bang"`) with Noor's foot in the hall, and is untrue between her foot and count two.
- **Line 600 (`mooring-piet`, `off2`):** Standalone bark with a dangling `"it"` (`"My foot's down."` gives it its noun).
- **Line 602 (`mooring-piet`, `off3`):** `mooring-piet` runs through all sixteen counts; `"stays down there with you"` is untrue from count 6 to count 16 when they are running, leaping or balancing.
- **Line 604 (`mooring-piet`, `help`):** Replaces `"bang"` with `"foot"` to match the hall.

---

## Word count

Spoken and narrated words only (excluding `# ...` tags, speaker labels and ink syntax; contractions counted as one word):

- **Across all 47 mends in the file** (every mandatory line, every conditional branch and every bark together): **87 words added** on lines that grow, **27 words taken away** on lines that shrink, for a net change of **+60 words** (556 words become 616).
- **Main mandatory path:** +38 added, 22 taken away, net **+16 words**.
- **Conditional and decision branches:** +26 added, 0 taken away, net **+26 words** across all alternate branches combined (only one branch plays on any path).
- **Asides (`bark_` functions):** +23 added, 5 taken away, net **+18 words**.
- **Single playthrough path across all 216 combinations (excluding barks):** **+5 words** minimum to **+27 words** maximum (shortest path 1392 becomes 1417; longest 1448 becomes 1456).
- **Checked on `words.cjs`'s standard paths** (in a scratch copy, `repo/` untouched, 0 compile messages, 1500 of 1500 walks, 0 bark problems, 0 long dashes): Restore 1417 becomes 1433 (**+16**; classroom 637 to 634, hall 780 to 799), Leave 1412 becomes 1428 (**+16**), Remake 1427 becomes 1441 (**+14**).

---

## Jokes: what works at once, and what needs the reader to go back

### Jokes that work at once

- **Line 34:** `He holds out his hand, just after you've put yours down.`
- **Lines 36 to 38:** `It was my fault, that night. I can show you where. I've drawn it.` / `Can I take my coat off first?` (Pays off Noor's warning from the end of chapter three straight away.)
- **Line 40:** `His mother comes at four, by which she means half past.`
- **Lines 42 to 50:** `Are you the one who didn't come on?` / `Bruno!` / `Did you get told off?` / `No. Nobody said anything. It was worse.`
- **Lines 60 to 62:** `I watched that jump every day for months. I'd have noticed.` / `You were too polite to say.`
- **Lines 72 to 76:** `KNEE: Getting down is easy. Ask him about getting up.` / `What are you doing down here?` / `Being ashamed, I've always thought.`
- **Lines 93 to 95:** `That's for learning about levers, Bruno.` / `I'm learning.`
- **Line 107:** `She wasn't late. She was waiting for me.` (Both funny and the whole chapter's key.)
- **Lines 113 to 115:** `They meet again on thirteen.` / `Don't tell me. Colour it in, and show me.`
- **Lines 145 to 149:** `That's so that I'm never late.` / `And are you?` / `I'm always early. I sit in the car and worry.`
- **Lines 198 to 204:** Piet sinking onto a very small chair / `Four pages. She says it's wrong.` / `I'll get my red pencil.`
- **Lines 220 to 222:** `You know that Noor's coming to that?` / `Oh, yes. I'm on the other end.`
- **Lines 233 to 235:** `he crossed the school yard on his knees.` / `Pell: One minute and fifty seconds. I'm only here for the stopwatch.`
- **Lines 247 to 251:** `Would you tell her I've marked her letter?` / `Seven out of ten. It was very clear, and it was twelve years late.` / `That's where she lost the three.` (The sharpest exchange in the chapter.)
- **Lines 260 to 264:** `I've told everybody that it was you.` / `The man from the other crane has a boy in my class.` / `Frank.`
- **Lines 276 to 278:** `I'll say sorry now, in case there isn't time.` / `He comes down on one leg, without a sound, and says sorry.`
- **Line 291:** `KNEE: I'd like to have been told about that.`
- **Lines 361 to 367:** `I don't know what I'll do with my evenings.` / `You could stop looking at my crane.` / `How do you know that I look at your crane?` / `I've got binoculars.`
- **Lines 377 to 381:** `Couldn't you just give me a mark for it? Out of ten?` / `I don't give marks.` / `I'm forty-nine. I only mention it.`
- **Lines 423 to 424:** `You didn't say sorry.` / `I was going to say hello.`
- **Lines 432 to 435:** `When does he come on?` / `He doesn't. He's having an evening off.` / `Is that allowed?` / `Yes.`
- **Lines 481 to 486:** `Fuses.` / `Fuses?` / `This hall wants new ones. Goodnight, Lome.`
- **Line 493:** `KNEE: Don't look at me.`
- **Barks that land at once:** lines 503 (`No. Not one of those.`), 508 (`He's going to be a poet.`), 513 (`The class gave it to me. I have to kneel.`), 518 (`Those are mine. They took them off me.`, if the jar ever gets a place in the room), 532 (`Bow first, and then the arm. No. Yes. That's right.`), 564 (`We'd have loved those. We had one radiator.`), 569 (`The boat sinks at the wrong time, too. It's very popular.`), 571 (`That's a proper bench. I'm only saying.`), 574 (`Don't leave me in here with him.`), and 588 (`Keep running while you jump. I shut my eyes.`).

### Jokes that need the reader to go back

- **Line 29 (`You're early. No, the clock's fast. You're exactly on time, I think.`):** Anyone checking the clock math stops and notices a fast clock runs the other way (`early` should be `late`). Mended in the table.
- **Line 109 (`That's a plank, Bruno.`):** Too clipped after `"She wasn't late. She was waiting for me."`; the reader pauses to supply `"not Noor's foot"`. Mended in the table (`not a foot`).
- **Line 138 (`I got the one with the chip. No, she did. I've been cross about nothing.`):** Great Piet line, tripped up when `"she"` has no noun in the exchange (worse when `saw_eggcup` is false). Mended in the table (`No, Noor did.`).
- **Line 210 (`Noor's got something to tell you. It's three words.` / `I can think of several.`):** Mildly elliptical (`several` three-word things Noor might say, not several words); a quick reader smiles at once, a slower one rereads `"three words"`. Left untouched because spelling it out would blunt the line.
- **Line 238 (`Your door's very good. He pulled eleven people over, and then he helped them up.`):** Lands instantly straight after chapter three's closing line (`And bring your door on Saturday.`), though a player returning after a break may blink at `"Your door"` before remembering Oskar. Left untouched because the next sentence explains it at once.
- **Line 310 (`HANDS: This is how we'd do it.`):** Needs a quick glance back at line 308 (`and she isn't letting go`) to see what `"it"` refers to. Mended in the table (`Good grip.`).
- **Line 456 (Piet opening a cupboard or kitchen door in his own school):** Funny farce, though a reader may pause to ask why a teacher mistakes his own school hall's doors; adding `"Barefoot"` helps sell that both of them are flustered enough to bolt without looking.

---

## What I was not sure of

- **"From the top" and "by heart" in `chapter4.ink`:** `HANDOFF.md` (lines 136 and 141) makes `"From the top"`, `"once more"` and `"by heart"` standard after every rehearsal from chapter two on, and Pell is sitting right there on the bench in the hall (`MAILBOX.md` line 86 notes a helper is building them). As `chapter4.ink` stands on main, `mooring-piet` goes straight to Bruno's `"thirteen"` and `piet_decision` with no `pell_asks` or `piet_asks` knot yet. Adding a new knot would change the ink structure, so I left it for the build branch.
- **The classroom wall clock (`piet-classroom-1.jpg` at 4:00) vs `# way: Wednesday, four o'clock.` (line 27):** Per the rule keeping every `# ...` tag verbatim, the table keeps line 27 untouched and mends line 29 to `"You're late."`, recommending a tiny run-time overlay on the room clock's minute hand to 4:10. If the developer prefers not to touch the room clock at all, the alternative in "The sums and clocks" (`# way: Wednesday, ten to four.` and `"You're on time. No, the clock's fast. You're early, I think."`) works instead, leaving only the static background clock at 4:00 behind the 4:10 close-up card.
- **`confiscated-jar` (lines 514 to 518):** There is no shelf and no jar in `piet-classroom-1.jpg`, and `chapter4-sets.js` omits it from `spots`. The joke (`"Those are mine. They took them off me."`) is worth keeping if the jar moves onto the desk or the cupboard; otherwise those five lines are dead bark code.
- **The small chairs in `piet-classroom-1.jpg` (line 198):** On `give_letter`, Piet `"sits down on a very small chair."` In `piet-classroom-1.jpg`, every small wooden chair is stacked upside down on the low tables at the far left. `plan.md` line 108 has Bruno sit at a table to colour in, which explains one chair being down if `bruno-off` leaves it there; worth checking when the act `letter-given` is built.
- **Coat-hook height (lines 512 to 513):** In `piet-classroom-1.jpg`, the row of six coat hooks sits above the stacked tables at roughly 1.25 m from the floor (between Berit's elbow and shoulder, not strictly elbow height, and with no painted `P` yet). Piet's `"I have to kneel."` still reads cleanly as dry exaggeration from a 1.92 m man, so I left lines 512 and 513 intact.
- **`mooring-wait` `off3` (`KNEE: You're half way up. Don't stop there.`, line 544):** True on count 6 (rising through one knee), though `chapter4-phrase.js` line 50 also routes late/early holds on counts 7 and 8 (when she is already upright and running) to `off3`. Left intact in ink since the line is great for count 6; tightening `chapter4-phrase.js` line 50 to `n === 6` (or keeping a separate cue for counts 7 and 8) would fix the timing without losing KNEE's line.
- **Piet seeing Berit's lips against chapter seven's face-down Holding (lines 27, 170 to 182):** Flagged in "The sums and clocks" and left untouched here because chapters three, six and eight depend on it; settling it is a cross-chapter call.
- **`chapter4-alone.ink`:** Compiles cleanly and has no spoken lines of its own. Two tiny notes: `~ letter = "taken"` (line 6) is never read by `chapter4.ink`, and `c04_oskar` is not set there (defaulting to `false` in `chapter4.ink` line 17), so standalone testing never shows Noor's Oskar line (line 238) unless varied.
