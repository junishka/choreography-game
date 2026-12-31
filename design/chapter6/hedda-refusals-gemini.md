# Chapter six: Hedda's refusals (G40)

Drafted for chapter six's new kitchen form (`MAILBOX.md`, 2026-12-31, 14:09 UTC and 15:42 UTC). This is a read only: nothing in `` has been changed. Every refusal and acceptance line below obeys the text rules in `story/bible.md` ("Plain telling") and `HANDOFF.md`: plain words, short sentences, British spelling, no dashes in the story text, present day, nobody explains themselves, no mention of Hedda's illness, no cruelty about Berit's age or body, no real person quoted or named.

---

## 1. The true facts about the right move

Everything below comes directly from `story/chapter6.ink` (there is no separate `chapter6-asks.ink`; `pell_asks_reeds` is inside `story/chapter6.ink`, lines 467 to 493). The refusals below give away nothing outside this list.

1. **Starts standing open, where Sunniva's Ebb left her.** On her feet, with her arms open (`chapter6.ink` lines 236 to 240; `chapter6-top.js` lines 2, 17).
2. **You wait for the weather; you do not start it or act it.** You stand still and let the wind get to you, never going early or going to meet it; it is weather happening to a body, not acting or pretending to look like a reed (`chapter6.ink` lines 212, 222, 240, 310 to 312, 449, 757, 781, 827; `chapter6-phrase.js` lines 1, 5 to 6, 83).
3. **The head goes first.** Four times, the wind takes the head before the rest follows (`chapter6.ink` lines 232, 278, 435, 787; `chapter6-phrase.js` line 151).
4. **One foot stays where it is on the floor.** Through the going down and the waiting, one foot remains planted in the same spot (`chapter6.ink` lines 232, 243, 435, 767; `chapter6-phrase.js` lines 1, 25 to 27, 98).
5. **Five winds in all, on a beat with no count.** The wind comes five times over thirty five pulses, with uneven gaps of four, four, seven, and eleven pulses (on pulses 1, 5, 9, 16, and 27); there is a steady pulse, never a regular count (`chapter6.ink` lines 8, 212, 249, 439, 462, 783, 831; `chapter6-clip.js` lines 10 to 11; `chapter6-phrase.js` lines 25 to 27, 182).
6. **Winds one and two: one hand goes down and turns you round, then the other hand goes down and you come up.** First one hand goes down and it turns you round (the one moment the floor lets go of your foot); then the other hand goes down and you come up again (`chapter6.ink` line 243; `chapter6-phrase.js` lines 25, 173).
7. **Wind three: both hands go down, it throws you out long, and you hang still.** After going down with both hands and opening out long, you wait there doing nothing (`chapter6.ink` lines 255, 765; `chapter6-phrase.js` lines 26, 176).
8. **Wind four: the slow one, then up tall.** The fourth wind is slower than the rest (three pulses down instead of two), and from it you come up tall and wait quietly (`chapter6.ink` line 255; `chapter6-phrase.js` line 26).
9. **Before the fifth wind, two lifted steps with the feet alone.** Only the feet move: one foot comes up, over, and down, then the other, as when stepping over tape or when water lifts the feet (`chapter6.ink` lines 266, 272, 276, 278, 726, 773; `chapter6-phrase.js` lines 27, 222 to 223).
10. **Wind five: straight down on the spot the instant the second foot lands.** The foot goes down and the fifth wind hits straight away, both at once and quick (one pulse down), then straight back up (`chapter6.ink` lines 284, 318, 779, 787; `chapter6-phrase.js` line 27).
11. **The end: the left hand up beside the head, and nothing moves.** You come up with one hand, the left one, beside your head and stop completely; stopping, not being blown about, is why Reeds was Hedda's (`chapter6.ink` lines 290, 303, 318, 435, 561, 596; `chapter6-clip.js` line 28; `chapter6-phrase.js` line 27; `chapter6-watched.js` lines 27 to 28).
12. **It ends only when Hedda says so.** The hand stays up with no count and past the end of the music until Hedda tells you to put it down (`chapter6.ink` lines 318, 322, 435, 456, 569 to 570, 599, 775; `chapter6-phrase.js` lines 33, 35, 136, 175, 214).

### What the player does in `play/src/chapter6*.js`

- **Hall (`reeds-tape`, `chapter6-phrase.js` lines 222 to 257):** Space alone, four even steps over tape next to Hedda. Letting go of space lifts a foot; holding space sets it over and down.
- **Kitchen (`reeds-one`, `reeds-two`, `reeds-three`, `reeds`, `chapter6-phrase.js` lines 24 to 34, 83, 98 to 99, 182):** Holding space keeps one foot on the floor; arrows answer where each wind takes her (`←`, `→`, `↓`) and `↑` brings her back up. Pressing an arrow more than half a pulse early makes her lean slightly and come back with nothing counted. Letting go of space when the foot should stay makes her wobble and stalls the round. Space is lifted only for the turn on pulses 3 to 4 and the two steps on pulses 23 to 26. On pulses 13 to 15 and 21 to 22 she holds space with no arrow pressed (`wait`). In `reeds-three` and `reeds-six`, `↑` and space stay held for four extra pulses (`Until Hedda says.`), and letting go of `↑` early lets the left hand sink (`chapter6-clip.js` lines 27 to 28). At full speed (`reeds`, 0.4 s a pulse, 14 s total), the wind marks disappear from the strip and the player answers by ear and by watching the room.

---

## 2. Ten refusals for a move that is too big

1. "Where are you going? One foot stays where you put it." [Fact 4: one foot stays where it is on the floor]
2. "Mind the furniture. One hand goes down, and it turns you round." [Fact 6: wind one, one hand goes down and turns you round]
3. "You aren't climbing stairs. One foot comes up, over, and down." [Fact 9: the feet, two plain lifted steps up, over, and down]
4. "You are doing twice the work. Stand on your feet, arms open, and wait." [Fact 1: starts standing open on her feet]
5. "Who pushed you? Nothing moves until the wind gets to you." [Fact 2: wait for the weather, do not start it]
6. "You've thrown your whole body into it. The head goes first." [Fact 3: the head goes first]
7. "Stop swinging those arms. Both hands go down, out long, and you hang there." [Fact 7: wind three, both hands down, out long, hang still]
8. "The fourth wind isn't a storm. It's slow, and it brings you up tall." [Fact 8: wind four, the slow one, then up tall]
9. "You took three steps to get down. The last wind hits straight down as your foot lands." [Fact 10: wind five, straight down as the second foot lands]
10. "Both arms in the air? Just the left hand beside your head, and everything stops." [Fact 11: the end, left hand up beside the head, nothing moves]

---

## 3. Ten refusals for a move that is too pretty

1. "That's a very sweet lean. It's wind, and it takes your head first." [Fact 3: the head goes first]
2. "How very neat. There is a beat in it, Berit, never a count." [Fact 5: a beat with no count]
3. "Point your toe somewhere else. Keep one foot on the floor." [Fact 4: one foot stays where it is on the floor]
4. "Nobody is clapping yet. You leave that hand up until I tell you to stop." [Fact 12: ends only when Hedda says so]
5. "Stop arranging your fingers. The wind throws you out long, and you do nothing at all." [Fact 7: wind three, throws you out long, hang still]
6. "You are tiptoeing. Pick the foot up, put it over, and put it down." [Fact 9: the feet, two plain lifted steps up, over, and down]
7. "You are looking at your own hand. Put it beside your head and stop moving." [Fact 11: the end, one hand up beside the head, nothing moves]
8. "Don't drop gently. When that second foot lands, the last wind hits you straight away." [Fact 10: wind five, straight down as the second foot lands]
9. "Stop acting. The fourth wind is just slow, and then you stand tall." [Fact 8: wind four, the slow one, then up tall]
10. "You're floating. One hand goes down to turn you, and the other brings you up." [Fact 6: winds one and two, one hand down turns you, then the other goes down and brings you up]

---

## 4. Ten refusals for a move from somebody else's section

### Ambrose's kneeling (chapter one, Laying Out)

1. "That's Ambrose, kneeling for somebody's shoes. Mine begins on your feet, with your arms open." [Fact 1: starts standing open on her feet]
2. "You're kneeling like Ambrose, counting elevens. Mine has five winds and no count at all." [Fact 5: five winds, on a beat with no count]

### Casimir's turning (chapter two, Herring)

3. "Casimir turns like that for the mirror. One hand goes down, and that is what turns you." [Fact 6: wind one, one hand goes down and turns you round]
4. "Casimir turns before anybody asks him to. In mine you wait until the wind gets to you." [Fact 2: wait for the weather, do not start it]

### Noor's rope hands (chapter three, Mooring, her half)

5. "Noor wants a rope and a partner. Both hands go down, and you hang there." [Fact 7: wind three, both hands down, hang still]
6. "Save the rope grip for Noor. The left hand goes beside your head, and nothing moves." [Fact 11: the end, left hand up beside the head, nothing moves]

### Piet's leap (chapter four, Mooring, his half)

7. "That's Piet's leap, and you forgot to say sorry. One foot stays exactly where it is." [Fact 4: one foot stays where it is on the floor]
8. "Piet always liked the air up there. In mine, a foot comes up, over, and down." [Fact 9: the feet, two plain lifted steps up, over, and down]

### Sunniva's breath (chapter five, Ebb)

9. "Stop breathing at me like Sunniva. Wind hits from outside, head first." [Fact 3: the head goes first]
10. "That's Sunniva's long breath out. Only the fourth wind is slow, before you come up tall." [Fact 8: wind four, the slow one, then up tall]

---

## 5. Ten lines for when Berit gets it right

1. "You didn't count that time. Keep to the beat, and don't expect thanks." [Fact 5: a beat with no count]
2. "You finally did nothing at the right time. Wait for the wind like that." [Fact 2: wait for the weather, do not start it]
3. "That's the first sensible thing you've done all evening. Yes, the head goes first." [Fact 3: the head goes first]
4. "Your foot stayed where it belongs. That's one miracle for a Friday." [Fact 4: one foot stays where it is on the floor]
5. "I suppose you can keep that. One hand goes down to turn you, then the other." [Fact 6: winds one and two, one hand down turns you, then the other]
6. "It looks awful, so you've got it. Both hands down, out long, and hang there." [Fact 7: wind three, both hands down, out long, hang still]
7. "Unfortunately you found the fourth wind. Slow, up tall, and I still dislike it." [Fact 8: wind four, the slow one, then up tall]
8. "Yes, that silly bit with the feet. Up, over, and down, and get on with it." [Fact 9: the feet, two plain lifted steps up, over, and down]
9. "That's quick enough, for once. Straight down as the second foot lands." [Fact 10: wind five, straight down as the second foot lands]
10. "Don't put your hand down just because you got it right. It stays up until I say." [Fact 12: ends only when Hedda says so]

---

## 6. The eight to use first, and why

These eight cover all three kitchen rounds (`reeds-one`, `reeds-two`, `reeds-three`), all four categories above, and eight different facts from part 1 with no duplication.

1. **Too big 1 (for round one):** "Where are you going? One foot stays where you put it."
   *Why:* Eleven plain words that establish the spacebar rule (the planted foot) straight away, with Hedda's exact dry rhythm.
2. **Sunniva 1 (for round one):** "Stop breathing at me like Sunniva. Wind hits from outside, head first."
   *Why:* Bridges directly out of chapter five's Ebb, gives away that the wind moves the head from outside, and sounds unmistakably like Hedda.
3. **Gets it right 2 (for round one):** "You finally did nothing at the right time. Wait for the wind like that."
   *Why:* Turns acceptance into a backhanded scolding and reinforces the chapter's main timing lesson (do not go early).
4. **Noor 1 (for round two):** "Noor wants a rope and a partner. Both hands go down, and you hang there."
   *Why:* Calls back chapter three cleanly and tells the player what wind three feels like (alone, hanging still after both hands go down).
5. **Too pretty 2 (for round two):** "How very neat. There is a beat in it, Berit, never a count."
   *Why:* Kills tidy counting with dry sarcasm and sets up Ruth's uneven pulse right where `chapter6.ink` introduces it.
6. **Gets it right 7 (for round two):** "Unfortunately you found the fourth wind. Slow, up tall, and I still dislike it."
   *Why:* Keeps Hedda's distaste for the slow fourth wind from `chapter6.ink` line 255 while making her confirmation sound like bad news.
7. **Piet 2 (for round three):** "Piet always liked the air up there. In mine, a foot comes up, over, and down."
   *Why:* Contrasts Piet's chapter four leap against the plain lifted steps before wind five, without leaning on Hedda's hall freeze.
8. **Gets it right 10 (for round three):** "Don't put your hand down just because you got it right. It stays up until I say."
   *Why:* Sets up the chapter's closing rule (holding the hand up until Hedda ends it) while sounding nearly as sharp as a refusal.

---

## 7. What I was not sure of

1. **Chin point versus spoken line on the right move.** `MAILBOX.md` (14:09 UTC) says that when Berit gets it right, "Hedda only points with her chin", while `MAILBOX.md` (15:42 UTC) asks for ten spoken lines when Berit gets it right. If she stays silent and points with her chin on the first two kitchen rounds, section 5 may work best either on the third round only or as an alternative to the silent chin point.
2. **Overlap with `chapter6.ink`'s existing kitchen lines.** Today `chapter6.ink` lines 232, 243, 255, 290, and 318 already have Hedda explain the head, the anchored foot, the hands, the slow fourth wind, and the raised hand straight out. Once the guessing rounds sit before `reeds-one`, `reeds-two`, and `reeds-three`, those lines will either need trimming so she does not repeat herself, or the refusals should avoid phrases that appear verbatim two lines later.
3. **`chapter6.ink` line 266 ("I've forgotten how it goes").** The 14:09 UTC entry states that Hedda "has not forgotten anything, and nothing may suggest the illness takes memory". None of the forty lines above suggest forgetting, and line 266 in `chapter6.ink` will probably want rewording when `claude/six-found` lands.
4. **Per round pools versus one shared pool.** Several lines give away facts belonging to a later kitchen round (the slow fourth wind, the feet, and especially the ending hand, which Hedda refuses to show until line 303). If wrong offers draw from a single shared pool across all three rounds, a round one refusal could spoil the ending hand too early. Splitting the lines by round keeps the reveal of the raised hand intact.
5. **Whether "too big" and "too pretty" are separate wrong offers or earlier dancers' moves.** The 14:09 UTC entry says the wrong offers are moves from chapters one to five, while 15:42 UTC asks for separate sets for "too big", "too pretty", and the five earlier dancers. Sections 2 and 3 name no other dancer, so they work either for separate exaggerated offers or as general refusals paired with chapters one to five.
6. **Naming "the left hand" before line 303.** The left hand is the true hand of the choreography (`chapter6.ink` lines 303, 561, 596; `chapter6-clip.js` line 28; `chapter6-watched.js` line 27), and naming it does not mention Parkinson's. Even so, if the kitchen scene wants to keep which hand goes up as a quiet visual reveal at line 303, the two refusals that name it (section 2 line 10, section 4 line 6) can read "one hand" instead of "the left hand".
7. **Hedda knowing about Noor's rope.** In `Inward`, Mooring was wrist to wrist (`chapter3.ink` line 87), and the rope comes from Noor's harbour job and chapter three's training and remake (`chapter3.ink` lines 67, 456). Section 4 lines 5 and 6 mention a rope to match the prompt ("Noor's rope hands") without claiming Hedda visited the docks; if Hedda would only know Noor's Mooring as wrist work, "rope" can swap cleanly to "wrist" in line 5 and "rope grip" to "wrist grip" in line 6.
8. **The wind and water argument.** Because Hedda insists it was wind and rejects Ruth's "water" until line 282 ("Four to one"), I kept Hedda calling it "wind" or "weather" and never "water" across all forty lines.
