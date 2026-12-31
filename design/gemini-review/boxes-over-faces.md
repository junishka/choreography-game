# Speech boxes over faces, chapters four to seven

## How this was checked

Each chapter was played once from start to finish with the flat figure (`?figure=plain&chapter=N`) through `node run.mjs tool`, using the stock answers (`Restore` in chapter four; `Stand round me,Remake` in chapter five; `Stand close,Restore` in chapters six and seven).

The stock drivers (`drive4-whole.cjs`, `drive5.cjs`, `drive6.cjs`, `drive7.cjs`) only take stills at scene arrivals, round starts and closing cards, which is too few to catch individual spoken lines. I wrote a small companion script, `out/boxes-scan.cjs` (nothing inside `play/src` or `story` was touched), which drives each chapter the same way and runs a check after every `render()` frame:

- It reads `getBoundingClientRect()` on the speech box (`#said`) and the cue strip (`#how`), and also reads the canvas body-voice slips (`w.said`, drawn in `world.js`).
- It computes the projected screen rectangle of every visible character's head from the same depth transform (`w.at(b.z)` and `w.toScreen`) used to draw figures in `figure.js` and `body.js`.
- Whenever a speech box changes or overlaps a head, it logs the exact overlap in pixels (`width x height px`, and percentage of the head box) and saves a still.
- Every still listed below was opened and checked by eye.

In chapter six's `weighhouse-stage`, Ambrose is held on `w.amb` rather than in `w.people`, so the script did not log Ambrose's pixel box. Visual inspection of the stage stills caught ten lines by Berit that completely cover Ambrose's head; all ten are included below.

### Threshold used for the list

A line is counted when visual inspection confirms a clear overlap of at least 5 px on both axes and at least 5% of the head area, lasting more than one frame. Tiny 1 to 4 px hairline touches and one-frame transition jumps are noted briefly at the end of each chapter rather than inflating the list. When a single spoken line covers two or more heads (at once or as figures walk), it is counted once as one moment and every covered head is named.

### Why boxes land on faces (root patterns seen in `play/src`)

1. **Foreground perspective mismatch (`main.js`)**: `placeStrip` places `#said` using the flat view `w.view()` rather than the character's depth transform `w.at(b.z)` used by `drawWalker`. When a speaker stands in the foreground (such as Sunniva in `maternity-corridor` and `midwives-room`, or Mags in `life-class`), the drawn head sits higher and larger than `V.y`, so `#said` lands straight on the speaker's own head.
2. **Top-edge clamping on tall speeches (`main.js`)**: `Y = Math.max(top, y - H - 46)` pushes tall multi-line boxes down from the top margin onto the speaker's own head (seen severely on Ruth and Hedda in `brill-kitchen`, and on Emeric in `sea-lock`).
3. **Other heads ignored**: `placeStrip` checks only the speaker's anchor, never Berit's head or nearby standing heads. Whenever a seated, kneeling or foreground speaker talks next to someone standing behind or beside them (Piet near Bruno and Noor; Sunniva near Berit; Odile near Oskar and Porter3; Berit near Ambrose, Oskar and Emeric; Hedda near Berit, Casimir and Porter3), the box lands squarely on the neighbour's face.
4. **Offstage clamping**: When Pell speaks from offstage right in chapter seven's `weighhouse-stage`, the clamped box lands across Emeric's and Porter3's heads beside the curtain.
5. **The cue strip (`#how`)**: During every dance round across all four chapters, `#how` stayed cleanly below Berit's feet and caused **zero** direct head covers. Once, in chapter six (`brill-kitchen`, `c6-120`), the top choice help bar pushed Ruth's speech box down onto her own crown and glasses.

Twelve of the clearest stills (covering all four chapters and every failure type, with no chapter first page) are kept in `design/gemini-review/boxes/` at 1100 px wide under 300 KB each, marked **[kept in out/boxes/]** below.

---

## Chapter 4

Worst first. Twelve visually verified lines (plus two body-voice slips logged in pixels without stills).

1. **Scene**: `piet-classroom`
   - **Line**: Piet (`#said`): "I sit on the floor with my arms round my head. Do it with me. It's only four counts."
   - **Head covered**: **Bruno's head**, **all** (61x63 px, 100%); earlier as Piet sits down, **Piet's own head**, **the crown only** (54x14 px, 22%).
   - **Still**: `c4-024-piet-classroom-said-bruno.jpg` **[kept in out/boxes/]** (and `c4-021-piet-classroom-said-piet.jpg` for Piet's crown).
   - **Where it could go instead**: The other side (to the right of Piet over the empty blue mat and blackboard).

2. **Scene**: `school-hall`
   - **Line**: Piet (`#said`): "From the run, then. I'll say sorry now, in case there isn't time."
   - **Head covered**: **Bruno's head**, **all** (35x42 px, 100%).
   - **Still**: `c4-084-school-hall-said-bruno.jpg`.
   - **Where it could go instead**: Above (higher over the open gym wall) or shifted left toward the hall centre.

3. **Scene**: `piet-classroom`
   - **Line**: Berit (`#said`): "Ready when you are, Bruno. Give me a bang."
   - **Head covered**: **Piet's head**, **over half** (37x37 px, 69%).
   - **Still**: `c4-036-piet-classroom-said-piet.jpg`.
   - **Where it could go instead**: Above (higher over the blackboard) or the other side (to the right of Berit).

4. **Scene**: `school-hall`
   - **Line**: Piet (`#said`): "Couldn't you just give me a mark for it? Out of ten?"
   - **Head covered**: **Noor's head**, **over half** (24x44 px, 65%, right half and face).
   - **Still**: `c4-131-school-hall-said-noor.jpg`.
   - **Where it could go instead**: Above (higher over the open wall bars) or the other side (shifted right of Piet).

5. **Scene**: `school-hall`
   - **Line**: Piet (`#said`): "I've never seen what comes before me. From the top, or this once more?"
   - **Head covered**: **Noor's head**, **half** (20x44 px, 54%).
   - **Still**: `c4-127-school-hall-said-noor.jpg`.
   - **Where it could go instead**: Above (higher over the wall bars) or the other side (shifted right of Piet).

6. **Scene**: `school-hall`
   - **Line**: Piet (`#said`): "I'm forty-nine. I only mention it."
   - **Head covered**: **Noor's head**, **half** (all of the face below the hairline, 40x22 px, 49%).
   - **Still**: `c4-138-school-hall-said-noor.jpg` **[kept in out/boxes/]**.
   - **Where it could go instead**: Above (higher above Noor's head, clear space on the wall) or the other side (to the right of Piet).

7. **Scene**: `school-hall`
   - **Line**: Piet (`#said`): "I set that pattern every year. Every year somebody tells me it's thirteen."
   - **Head covered**: **Noor's head**, **nearly half** (right side and face, 15x44 px, 41%).
   - **Still**: `c4-113-school-hall-said-noor.jpg`.
   - **Where it could go instead**: The other side (shifted right of Piet) or above.

8. **Scene**: `school-hall`
   - **Line**: Bruno (`#said`): "I'll count. I'll start when she starts."
   - **Head covered**: **Piet's head**, **upper third (crown and brow)** (43x18 px, 38%).
   - **Still**: `c4-105-school-hall-said-piet.jpg`.
   - **Where it could go instead**: Above (higher over the empty wall) or the other side (shifted left of Bruno).

9. **Scene**: `school-hall`
   - **Line**: Piet (`#said`): "How do you know that I look at your crane?"
   - **Head covered**: **Noor's head**, **the right side (about a third)** (14x44 px, 38%).
   - **Still**: `c4-122-school-hall-said-noor.jpg`.
   - **Where it could go instead**: The other side (shifted right of Piet) or above.

10. **Scene**: `school-hall`
    - **Line**: Piet (`#said`): "I don't know what I'll do with my evenings."
    - **Head covered**: **Noor's head**, **the right side (about a third)** (13x44 px, 35%).
    - **Still**: `c4-118-school-hall-said-noor.jpg`.
    - **Where it could go instead**: The other side (shifted right of Piet) or above.

11. **Scene**: `school-hall`
    - **Line**: Bruno (`#said`): "Shoes off in the hall!"
    - **Head covered**: **Piet's head**, **the crown only** (39x13 px, 32%).
    - **Still**: `c4-080-school-hall-said-piet.jpg`.
    - **Where it could go instead**: Above (higher over the wall).

12. **Scene**: `piet-classroom`
    - **Line**: Piet (`#said`): "That's for learning about levers, Bruno."
    - **Head covered**: **Bruno's head**, **the crown and left temple** (22x31 px, 24%).
    - **Still**: `c4-032-piet-classroom-said-bruno.jpg` (settled pose in `c4-033-line-piet-classroom-piet.jpg`).
    - **Where it could go instead**: The other side (to the right of Piet over the blackboard).

*Chapter 4 notes*:
- Two body-voice slips were logged in pixels during chapter four before voice-slip screenshots were switched on for chapters five to seven: `EAR` ("Her count, thirteen. His, eleven. Same floor.") over **Noor's crown and brow** (37x17 px, 39%, 11 frames, `school-hall`) and `BREATH` ("it's dark in here, and warm, and you can hear everybody") over **Piet's chin** (52x13 px, 23%, 10 frames, `piet-classroom`). Because no stills were saved for those two slips, they are noted here rather than in the visually verified list above.
- Minor touches excluded from the count: two 3 to 4 px hairline grazes on Piet's crown in `piet-classroom` (`c4-013`, `c4-017`) and one single-frame 3 px graze on Pell (`HANDS` in `school-hall`).

---

## Chapter 5

Worst first. Thirty-eight visually verified lines.

1. **Scene**: `midwives-room`
   - **Line**: `BREATH` (canvas voice slip): "and there's no room, is there, you have to let it out first"
   - **Head covered**: **Sunniva's head**, **all** (50x55 px, 100%), and **Berit's head**, **over half** (45x31 px, 58%), at the same time.
   - **Still**: `c5-074-midwives-room-voice-berit.jpg` **[kept in out/boxes/]**.
   - **Where it could go instead**: Above (over the empty wall above both figures) or lower (beside the bed).

2. **Scene**: `lift-hall`
   - **Line**: Odile (`#said`): "One of you is a dancer, or a very careful burglar."
   - **Head covered**: **Oskar's head**, **all** (33x35 px, 100%), **Porter3's head**, **over half** (43x24 px, 57%), and **Porter1's head**, **the crown only** (32x9 px, 24%).
   - **Still**: `c5-168-lift-hall-said-oskar.jpg`.
   - **Where it could go instead**: Above (there is wide empty wall above the lift doors) or the other side (right, over the open lift alcove).

3. **Scene**: `lift-hall`
   - **Line**: Odile (`#said`): "That's only half of it."
   - **Head covered**: **Oskar's head**, **all** (35x42 px, 100%), and **Porter3's head**, **over half** (43x24 px, 57%).
   - **Still**: `c5-227-lift-hall-said-oskar.jpg` **[kept in out/boxes/]**.
   - **Where it could go instead**: Above (higher over the upper lift wall).

4. **Scene**: `lift-hall`
   - **Line**: Odile (`#said`): "\"The way you do it when you're by yourself.\""
   - **Head covered**: **Oskar's head**, **all** (36x34 px, 100%), **Porter3's head**, **over half** (43x27 px, 64%), and **Porter1's head**, **the crown only** (13x10 px, 11%).
   - **Still**: `c5-231-lift-hall-said-oskar.jpg`.
   - **Where it could go instead**: Above (higher over the upper lift wall).

5. **Scene**: `maternity-corridor`
   - **Line**: Sunniva (`#said`): "I'd have spilled the tea."
   - **Head covered**: **Sunniva's own head**, **all** (43x43 px, 96%).
   - **Still**: `c5-007-maternity-corridor-said-sunniva.jpg` **[kept in out/boxes/]**.
   - **Where it could go instead**: Above (fixing the `w.at(b.z)` height projection puts it cleanly above her head in open corridor wall).

6. **Scene**: `lift-hall`
   - **Line**: Sunniva (`#said`): "Somebody will have to tell the others about ten o'clock. And your knee."
   - **Head covered**: **Porter1's head**, **nearly all** (32x35 px, 92%), and **Sunniva's own head**, **the crown only** (40x9 px, 23%).
   - **Still**: `c5-241-lift-hall-said-porter1.jpg`.
   - **Where it could go instead**: Above (higher over the blank corridor wall above the vending machine).

7. **Scene**: `lift-hall`
   - **Line**: `BREATH` (canvas voice slip): "and it's dark, and nobody's looking, and"
   - **Head covered**: **Wen's head**, **nearly all** (32x28 px, 90%).
   - **Still**: `c5-234-lift-hall-voice-wen.jpg`.
   - **Where it could go instead**: Above (higher above Berit's head) or the other side (shifted left into the open wall above the reception hatch).

8. **Scene**: `lift-hall`
   - **Line**: Sunniva (`#said`): "That's her. She's meant to be."
   - **Head covered**: **Porter1's head**, **nearly all** (31x34 px, 87%), **Oskar's head**, **over half** (32x20 px, 59%), and **Sunniva's own head**, **the crown only** (39x8 px, 20%).
   - **Still**: `c5-196-lift-hall-said-porter1.jpg`.
   - **Where it could go instead**: Above (higher over the blank wall above the vending machine).

9. **Scene**: `lift-hall`
   - **Line**: Sunniva (`#said`): "I was asleep. I'd had the wrong tin."
   - **Head covered**: **Porter1's head**, **nearly all** (32x32 px, 84%), **Oskar's head**, **over half** (32x23 px, 68%), and **Sunniva's own head**, **the crown only** (38x9 px, 22%).
   - **Still**: `c5-216-lift-hall-said-porter1.jpg`.
   - **Where it could go instead**: Above (higher over the blank wall above the vending machine).

10. **Scene**: `lift-hall`
    - **Line**: Sunniva (`#said`): "We thought that you'd sent us home."
    - **Head covered**: **Porter1's head**, **nearly all** (32x32 px, 84%), **Oskar's head**, **over half** (32x22 px, 65%), and **Sunniva's own head**, **the crown only** (39x8 px, 20%).
    - **Still**: `c5-210-lift-hall-said-porter1.jpg`.
    - **Where it could go instead**: Above (higher over the blank wall above the vending machine).

11. **Scene**: `maternity-corridor`
    - **Line**: Sunniva (`#said`): "This is Ines. She's having a baby, so it's a very good time. Last door along, and don't bump her."
    - **Head covered**: **Sunniva's own head**, **nearly all** (42x38 px, 81%).
    - **Still**: `c5-010-maternity-corridor-said-sunniva.jpg`.
    - **Where it could go instead**: Above (higher over the empty upper corridor wall).

12. **Scene**: `midwives-room`
    - **Line**: Sunniva (`#said`): "I've been watching you walk to the tram since you started here. You go down the steps like a table."
    - **Head covered**: **Berit's head**, **over two-thirds** (42x29 px, 69%).
    - **Still**: `c5-032-midwives-room-said-berit.jpg` **[kept in out/boxes/]**.
    - **Where it could go instead**: Above (higher over the blank upper wall) or the other side (to the right of Sunniva's armchair).

13. **Scene**: `midwives-room`
    - **Line**: Sunniva (`#said`): "I'll do you a swap. You can have Ebb, if I can have a look at that knee."
    - **Head covered**: **Berit's head**, **over two-thirds** (39x29 px, 69%).
    - **Still**: `c5-029-midwives-room-said-berit.jpg`.
    - **Where it could go instead**: Above or the other side (right of Sunniva's armchair).

14. **Scene**: `maternity-corridor`
    - **Line**: Sunniva (`#said`): "Marit's in there. Sit down a minute."
    - **Head covered**: **Berit's head**, **over two-thirds (most of the face)** (24x42 px, 69%).
    - **Still**: `c5-113-maternity-corridor-said-berit.jpg`.
    - **Where it could go instead**: Above (higher over the blank corridor wall) or the other side (to the right of Sunniva).

15. **Scene**: `midwives-room`
    - **Line**: Sunniva (`#said`): "I know. Piet rang. He talked for an hour, and he didn't say sorry once."
    - **Head covered**: **Berit's head**, **over two-thirds** (39x29 px, 67%).
    - **Still**: `c5-026-midwives-room-said-berit.jpg`.
    - **Where it could go instead**: Above or the other side (right of Sunniva's armchair).

16. **Scene**: `lift-hall`
    - **Line**: Odile (`#said`): "There are two of them, and one's late."
    - **Head covered**: **Porter3's head**, **over half** (43x27 px, 64%), and **Porter1's head**, **the crown only** (32x11 px, 29%).
    - **Still**: `c5-193-lift-hall-said-porter3.jpg`.
    - **Where it could go instead**: Above (higher over the upper lift wall).

17. **Scene**: `midwives-room`
    - **Line**: Sunniva (`#said`): "If it was, I'll say so. And don't stare. It's only me breathing, with six people round me who don't look. Mind the lamp."
    - **Head covered**: **Berit's head**, **nearly two-thirds** (38x27 px, 63%).
    - **Still**: `c5-036-midwives-room-said-berit.jpg`.
    - **Where it could go instead**: Above or the other side (right of Sunniva).

18. **Scene**: `lift-hall`
    - **Line**: Odile (`#said`): "That I did what?"
    - **Head covered**: **Porter3's head**, **over half** (43x26 px, 62%).
    - **Still**: `c5-200-lift-hall-said-porter3.jpg`.
    - **Where it could go instead**: Above (higher over the upper lift wall).

19. **Scene**: `lift-hall`
    - **Line**: Odile (`#said`): "So it had. And then I said, \"Ten o'clock tomorrow.\""
    - **Head covered**: **Porter3's head**, **over half** (43x26 px, 62%), and **Porter1's head**, **corner of crown** (10x9 px, 7%).
    - **Still**: `c5-204-lift-hall-said-porter3.jpg`.
    - **Where it could go instead**: Above (higher over the upper lift wall).

20. **Scene**: `midwives-room`
    - **Line**: Sunniva (`#said`): "Not the armchair. That's mine."
    - **Head covered**: **Berit's head**, **over half** (35x30 px, 61%).
    - **Still**: `c5-022-midwives-room-said-berit.jpg`.
    - **Where it could go instead**: Above or the other side (right of Sunniva's armchair).

21. **Scene**: `lift-hall`
    - **Line**: Berit (`#said`): "Five, six, seven, eight."
    - **Head covered**: **Oskar's head**, **over half** (33x22 px, 61%, while Berit walks across the front).
    - **Still**: `c5-161-lift-hall-said-oskar.jpg` (peak during walk in `c5-162-lift-hall-said-oskar.jpg`).
    - **Where it could go instead**: Above (higher over the blank upper wall).

22. **Scene**: `lift-hall`
    - **Line**: Odile (`#said`): "I'm not in it. I only made it. Ask somebody who has to do it."
    - **Head covered**: **Porter3's head**, **over half** (43x25 px, 60%), and **Porter1's head**, **corner of crown** (7x9 px, 5%).
    - **Still**: `c5-179-lift-hall-said-porter3.jpg`.
    - **Where it could go instead**: Above (higher over the upper lift wall).

23. **Scene**: `lift-hall`
    - **Line**: Odile (`#said`): "I stood on that stage in my coat till noon. Nobody came."
    - **Head covered**: **Porter3's head**, **over half** (43x25 px, 60%), and **Porter1's head**, **corner of crown** (9x9 px, 7%).
    - **Still**: `c5-207-lift-hall-said-porter3.jpg`.
    - **Where it could go instead**: Above (higher over the upper lift wall).

24. **Scene**: `lift-hall`
    - **Line**: Odile (`#said`): "I had. For the night."
    - **Head covered**: **Porter3's head**, **over half** (43x24 px, 57%).
    - **Still**: `c5-213-lift-hall-said-porter3.jpg`.
    - **Where it could go instead**: Above (higher over the upper lift wall).

25. **Scene**: `lift-hall`
    - **Line**: Odile (`#said`): "No. Well. I might have rung somebody."
    - **Head covered**: **Porter3's head**, **over half** (43x24 px, 57%).
    - **Still**: `c5-219-lift-hall-said-porter3.jpg`.
    - **Where it could go instead**: Above (higher over the upper lift wall).

26. **Scene**: `lift-hall`
    - **Line**: Sunniva (`#said`): "Well, not me. I'm off shift."
    - **Head covered**: **Porter1's head**, **half** (21x32 px, 55%, as Sunniva walks left), and **Sunniva's own head**, **the crown only** (39x9 px, 22%).
    - **Still**: `c5-245-lift-hall-said-porter1.jpg` (settled crown cover in `c5-246-lift-hall-said-sunniva.jpg`).
    - **Where it could go instead**: Above (higher over the empty upper corridor wall).

27. **Scene**: `lift-hall`
    - **Line**: Odile (`#said`): "I was told that it was your knee. I've been listening to you since six, and that's two good knees."
    - **Head covered**: **Porter3's head**, **half** (43x23 px, 55%), and **Porter1's head**, **corner of crown** (7x9 px, 5%).
    - **Still**: `c5-172-lift-hall-said-porter3.jpg`.
    - **Where it could go instead**: Above (higher over the upper lift wall).

28. **Scene**: `lift-hall`
    - **Line**: Odile (`#said`): "Did you use my note, at least?"
    - **Head covered**: **Porter3's head**, **half** (43x23 px, 55%), and **Oskar's head**, **back edge** (10x36 px, 23%, as he turns the wheelchair).
    - **Still**: `c5-224-line-lift-hall-odile.jpg` (also `c5-222-lift-hall-said-porter3.jpg`).
    - **Where it could go instead**: Above (higher over the upper lift wall).

29. **Scene**: `midwives-room`
    - **Line**: Sunniva (`#said`): "And then there's more. I can never get out of that bit."
    - **Head covered**: **Sunniva's own head**, **nearly half (upper half)** (45x20 px, 44%).
    - **Still**: `c5-039-midwives-room-said-sunniva.jpg`.
    - **Where it could go instead**: Above (using `w.at(b.z)` lifts it clear onto the blank wall above her).

30. **Scene**: `lift-hall`
    - **Line**: Odile (`#said`): "I didn't make that one. I saw it."
    - **Head covered**: **Oskar's head**, **nearly half (crown and upper face)** (24x13 px, 43%).
    - **Still**: `c5-237-lift-hall-said-oskar.jpg`.
    - **Where it could go instead**: Above (higher over the lift header).

31. **Scene**: `midwives-room`
    - **Line**: Sunniva (`#said`): "It's meant to hurt. Isn't it?"
    - **Head covered**: **Sunniva's own head**, **nearly half (upper face and crown)** (46x18 px, 41%).
    - **Still**: `c5-043-midwives-room-said-sunniva.jpg`.
    - **Where it could go instead**: Above (higher over the blank upper wall).

32. **Scene**: `midwives-room`
    - **Line**: Berit (`#said`): "Then say the other thing again. What you said when I got heavy."
    - **Head covered**: **Sunniva's head**, **nearly half (front half of face)** (20x56 px, 40%).
    - **Still**: `c5-066-midwives-room-said-sunniva.jpg`.
    - **Where it could go instead**: The other side (shifted left over Berit's chest and the open wall to the left of the exam bed) or above.

33. **Scene**: `midwives-room`
    - **Line**: Berit (`#said`): "When you showed me Ebb, you breathed in to go down."
    - **Head covered**: **Sunniva's head**, **nearly half (front half of face)** (20x56 px, 40%).
    - **Still**: `c5-070-midwives-room-said-sunniva.jpg`.
    - **Where it could go instead**: The other side (shifted left over the exam bed) or above.

34. **Scene**: `midwives-room`
    - **Line**: Sunniva (`#said`): "That's not Ines, that's number four. Sit anywhere. Don't touch the."
    - **Head covered**: **Sunniva's own head**, **nearly half (crown and brow)** (44x19 px, 40%).
    - **Still**: `c5-047-midwives-room-said-sunniva.jpg`.
    - **Where it could go instead**: Above (higher over the blank upper wall).

35. **Scene**: `lift-hall`
    - **Line**: Odile (`#said`): "Right for what?"
    - **Head covered**: **Porter3's head**, **about a third (right crown and temple)** (24x24 px, 32%).
    - **Still**: `c5-175-lift-hall-said-porter3.jpg`.
    - **Where it could go instead**: Above (higher over the upper lift wall).

36. **Scene**: `maternity-corridor`
    - **Line**: Sunniva (`#said`): "Marit's got you now, Ines. Ring if you want me, and ring if you don't."
    - **Head covered**: **Marit's head**, **upper third (crown and brow)** (21x7 px, 31% of Marit's distant head in the doorway).
    - **Still**: `c5-018-maternity-corridor-said-marit.jpg`.
    - **Where it could go instead**: Above (higher in the corridor) or the other side (shifted left).

37. **Scene**: `midwives-room`
    - **Line**: Berit (`#said`): "It nearly stops."
    - **Head covered**: **Berit's own head**, **the crown only** (42x15 px, 30%).
    - **Still**: `c5-083-midwives-room-said-berit.jpg`.
    - **Where it could go instead**: Above (higher over the blank wall).

38. **Scene**: `maternity-corridor`
    - **Line**: Berit (`#said`): "Wait. If it's out to go down, do you run on the breath in?"
    - **Head covered**: **Berit's own head**, **the crown only** (53x16 px, 27%).
    - **Still**: `c5-096-maternity-corridor-said-berit.jpg`.
    - **Where it could go instead**: Above (higher over the upper corridor wall).

*Chapter 5 notes*: Minor touches excluded from the count: two 2 px hairline crown touches on Berit in `maternity-corridor` (`c5-103`, `c5-109`), one fading 2 px graze on Wen (`c5-248`), and one 3 px two-frame touch on Porter3 during Odile's line already listed at #30.

---

## Chapter 6

Worst first. Forty visually verified lines (thirty-nine logged in pixels plus `c6-241` caught by eye over Ambrose, whose figure lives on `w.amb` rather than `w.people`).

1. **Scene**: `brill-kitchen`
   - **Line**: Ruth (`#said`): "You did. I'll bet your feet didn't. When a dancer's lost, her feet go and look for the count. I was watching your curtain for a foot, that night, because a foot was my cue. There wasn't one."
   - **Head covered**: **Ruth's own head**, **all** (55x65 px, 100%, long box clamped at the top edge).
   - **Still**: `c6-136-brill-kitchen-said-ruth.jpg` **[kept in out/boxes/]**.
   - **Where it could go instead**: Lower (over the empty table/floor below the counter) or the other side (shifted right into the empty wall past Ruth, and wider so it wraps to fewer lines).

2. **Scene**: `weighhouse-stage`
   - **Line**: Berit (`#said`): "And that's not all. Odile never cancelled Inward. She told us ten o'clock the next morning, and she stood here till noon, and nobody came."
   - **Head covered**: **Ambrose's head**, **all** (100%, verified by eye), **Oskar's head**, **all** (30x35 px, 100%), and **Porter1's head**, **the crown only** (30x8 px, 23%).
   - **Still**: `c6-192-weighhouse-stage-said-oskar.jpg` **[kept in out/boxes/]**.
   - **Where it could go instead**: Above (vast empty brick wall above the standing line).

3. **Scene**: `weighhouse-stage`
   - **Line**: Berit (`#said`): "It wasn't row F, Casimir. It wasn't any of you."
   - **Head covered**: **Ambrose's head**, **all** (100%, verified by eye), **Oskar's head**, **all** (30x35 px, 100%), **Porter1's head**, **the crown only** (30x8 px, 22%), and **Casimir's head**, **left edge** (13x17 px, 20%).
   - **Still**: `c6-198-weighhouse-stage-said-oskar.jpg`.
   - **Where it could go instead**: Above (higher over the open brick wall).

4. **Scene**: `weighhouse-stage`
   - **Line**: Berit (`#said`): "You dance it. All five, as far down as you go. And then you put your hand up."
   - **Head covered**: **Ambrose's head**, **all** (100%, verified by eye), **Oskar's head**, **all** (30x36 px, 100%), and **Porter1's head**, **over half** (34x24 px, 58%).
   - **Still**: `c6-225-weighhouse-stage-said-oskar.jpg`.
   - **Where it could go instead**: Above (higher over the open brick wall).

5. **Scene**: `weighhouse-stage`
   - **Line**: Berit (`#said`): "Casimir. There was nothing wrong with it that night, either."
   - **Head covered**: **Ambrose's head**, **all** (100%, verified by eye), **Oskar's head**, **all** (30x35 px, 100%), and **Porter1's head**, **upper third** (34x10 px, 31%).
   - **Still**: `c6-189-weighhouse-stage-said-oskar.jpg`.
   - **Where it could go instead**: Above (higher over the open brick wall).

6. **Scene**: `weighhouse-stage`
   - **Line**: Berit (`#said`): "They won't know which is which. You needn't tell them."
   - **Head covered**: **Ambrose's head**, **all** (100%, verified by eye), **Oskar's head**, **all** (29x35 px, 100%), and **Porter1's head**, **the crown only** (30x10 px, 29%).
   - **Still**: `c6-235-weighhouse-stage-said-oskar.jpg`.
   - **Where it could go instead**: Above (higher over the open brick wall).

7. **Scene**: `weighhouse-stage`
   - **Line**: Hedda (`#said`): "He's very rude, but it's a good question. Who does say?"
   - **Head covered**: **Casimir's head**, **all** (33x37 px, 100%, as he walks out), and **Porter3's head**, **all** (33x34 px, 100%).
   - **Still**: `c6-210-weighhouse-stage-said-casimir.jpg` (and `c6-208-weighhouse-stage-said-porter3.jpg`).
   - **Where it could go instead**: Above (higher over the open brick wall above Hedda's chair).

8. **Scene**: `weighhouse-stage`
   - **Line**: Hedda (`#said`): "Then I will. I'll stand there with my hands put away, and that's all they get. Write that down, Pell."
   - **Head covered**: **Casimir's head**, **all** (32x36 px, 100%), and **Porter3's head**, **all** (33x33 px, 100%).
   - **Still**: `c6-215-weighhouse-stage-said-casimir.jpg`.
   - **Where it could go instead**: Above (higher over the open brick wall).

9. **Scene**: `life-class`
   - **Line**: `HANDS` (canvas voice slip): "Her left sleeve's moving. Only the sleeve."
   - **Head covered**: **Mags's head**, **all** (42x44 px, 100%).
   - **Still**: `c6-018-life-class-voice-mags.jpg`.
   - **Where it could go instead**: Above (higher over the upper studio wall) or the other side (shifted right over Berit's easel).

10. **Scene**: `brill-hall`
    - **Line**: Berit (`#said`): "I was looking at your foot."
    - **Head covered**: **Hedda's head**, **all** (34x42 px, 100%).
    - **Still**: `c6-047-brill-hall-said-hedda.jpg` **[kept in out/boxes/]**.
    - **Where it could go instead**: Above (wide open wall above the hallway coat rail) or the other side (shifted right of Berit).

11. **Scene**: `weighhouse-stage`
    - **Line**: Hedda (`#said`): "You never asked. You asked me if I was warm enough."
    - **Head covered**: **Berit's head**, **all** (33x36 px, 97%).
    - **Still**: `c6-154-weighhouse-stage-said-berit.jpg` **[kept in out/boxes/]**.
    - **Where it could go instead**: Above (wide open brick wall above Hedda's chair) or the other side (shifted right).

12. **Scene**: `weighhouse-stage`
    - **Line**: Hedda (`#said`): "Which one of you is frightened?"
    - **Head covered**: **Berit's head**, **all** (33x36 px, 97%).
    - **Still**: `c6-157-weighhouse-stage-said-berit.jpg`.
    - **Where it could go instead**: Above or the other side (shifted right).

13. **Scene**: `weighhouse-stage`
    - **Line**: Hedda (`#said`): "Good. Stand where I can see you."
    - **Head covered**: **Berit's head**, **all** (33x36 px, 97%).
    - **Still**: `c6-163-weighhouse-stage-said-berit.jpg`.
    - **Where it could go instead**: Above or the other side (shifted right).

14. **Scene**: `weighhouse-stage`
    - **Line**: Berit (`#said`): "I don't know."
    - **Head covered**: **Ambrose's head**, **all** (100%, verified by eye), and **Porter1's head**, **the crown only** (29x8 px, 22%).
    - **Still**: `c6-213-weighhouse-stage-said-porter1.jpg`.
    - **Where it could go instead**: Above (higher over the open brick wall).

15. **Scene**: `weighhouse-stage`
    - **Line**: Berit (`#said`): "Is that an order?"
    - **Head covered**: **Ambrose's head**, **all** (100%, verified by eye), and **Porter1's head**, **the crown only** (30x7 px, 20%).
    - **Still**: `c6-218-weighhouse-stage-said-porter1.jpg`.
    - **Where it could go instead**: Above (higher over the open brick wall).

16. **Scene**: `weighhouse-stage`
    - **Line**: Berit (`#said`): "I heard you."
    - **Head covered**: **Ambrose's head**, **all** (100%, verified by eye), and **Porter1's head**, **corner of crown** (14x10 px, 13%).
    - **Still**: `c6-229-weighhouse-stage-said-porter1.jpg`.
    - **Where it could go instead**: Above (higher over the open brick wall).

17. **Scene**: `weighhouse-stage`
    - **Line**: Berit (`#said`): "I'm sorry."
    - **Head covered**: **Ambrose's head**, **all** (100%, verified by eye), and **Porter1's head**, **corner of crown** (13x8 px, 10%).
    - **Still**: `c6-202-weighhouse-stage-said-porter1.jpg`.
    - **Where it could go instead**: Above (higher over the open brick wall).

18. **Scene**: `weighhouse-stage`
    - **Line**: Berit (`#said`): "You do."
    - **Head covered**: **Ambrose's head**, **all** (100%, verified by eye).
    - **Still**: `c6-241-line-weighhouse-stage-berit.jpg`.
    - **Where it could go instead**: Above (higher over the open brick wall).

19. **Scene**: `weighhouse-stage`
    - **Line**: Hedda (`#said`): "Of course it is. You needn't take it. Nobody ever does."
    - **Head covered**: **Porter3's head**, **all** (34x36 px, 100%).
    - **Still**: `c6-221-weighhouse-stage-said-porter3.jpg`.
    - **Where it could go instead**: Above (higher over the open brick wall).

20. **Scene**: `weighhouse-stage`
    - **Line**: Hedda (`#said`): "It'll shake, and they'll think that it's part of the dance."
    - **Head covered**: **Porter3's head**, **all** (32x34 px, 100%).
    - **Still**: `c6-232-weighhouse-stage-said-porter3.jpg`.
    - **Where it could go instead**: Above (higher over the open brick wall).

21. **Scene**: `brill-kitchen`
    - **Line**: Hedda (`#said`): "I had that dress on under my costume, that night. I stood in the corridor and I said, \"I hope she doesn't go on.\" I said it aloud, to a fire extinguisher."
    - **Head covered**: **Hedda's own head**, **nearly all** (56x53 px, 81%, tall box clamped at the top edge).
    - **Still**: `c6-112-brill-kitchen-said-hedda.jpg`.
    - **Where it could go instead**: Lower (over the empty table front) or wider and shifted left over the empty wall between Berit and Hedda.

22. **Scene**: `weighhouse-stage`
    - **Line**: Mags (`#said`): "All of them."
    - **Head covered**: **Porter1's head**, **nearly all** (44x42 px, 81%).
    - **Still**: `c6-255-weighhouse-stage-said-porter1.jpg`.
    - **Where it could go instead**: Above (wide open brick wall above the standing line).

23. **Scene**: `weighhouse-stage`
    - **Line**: `SPINE` (canvas voice slip): "One has been meaning to."
    - **Head covered**: **Ruth's head**, **over half** (32x22 px, 65%, as Ruth walks past), and **Hedda's head**, **chin and lower edge** (32x7 px, 20%).
    - **Still**: `c6-266-weighhouse-stage-voice-ruth.jpg`.
    - **Where it could go instead**: Above (higher over the open brick wall).

24. **Scene**: `weighhouse-stage`
    - **Line**: Berit (`#said`): "We don't. You watch me. When I go, you go."
    - **Head covered**: **Porter3's head**, **over half** (30x22 px, 65%).
    - **Still**: `c6-172-weighhouse-stage-said-porter3.jpg`.
    - **Where it could go instead**: Above (higher over the open brick wall).

25. **Scene**: `weighhouse-stage`
    - **Line**: Berit (`#said`): "This one's called Reeds. A wind comes, five times. Your head goes with it, and one foot stays where it is. At the end a hand goes up, and stays up till Hedda says."
    - **Head covered**: **Porter3's head**, **over half** (30x21 px, 62%).
    - **Still**: `c6-166-weighhouse-stage-said-porter3.jpg`.
    - **Where it could go instead**: Above (higher over the open brick wall).

26. **Scene**: `weighhouse-stage`
    - **Line**: Berit (`#said`): "I'll give you four, so that you know how fast it is. After that it's weather."
    - **Head covered**: **Porter3's head**, **half** (29x19 px, 54%).
    - **Still**: `c6-176-weighhouse-stage-said-porter3.jpg`.
    - **Where it could go instead**: Above (higher over the open brick wall).

27. **Scene**: `brill-kitchen`
    - **Line**: Ruth (`#said`): "Rounds. I had five notes, and the band went round and round them, waiting for you. Then I took my hands off. One too soon, I've always thought."
    - **Head covered**: **Ruth's own head**, **half (upper half and glasses)** (55x35 px, 54%).
    - **Still**: `c6-126-brill-kitchen-said-ruth.jpg`.
    - **Where it could go instead**: Lower (over the table front) or wider and shifted right into the blank wall.

28. **Scene**: `life-class`
    - **Line**: Mags (`#said`): "Fridays. It was this or Italian."
    - **Head covered**: **Mags's own head**, **nearly half (crown and upper face)** (52x24 px, 45%).
    - **Still**: `c6-007-life-class-said-mags.jpg`.
    - **Where it could go instead**: Above (using `w.at(b.z)` lifts it cleanly into the open wall above Mags).

29. **Scene**: `weighhouse-stage`
    - **Line**: Ruth (`#said`): "My music finished a long time ago."
    - **Head covered**: **Berit's head**, **nearly half (front of face)** (14x36 px, 44%).
    - **Still**: `c6-243-weighhouse-stage-said-berit.jpg`.
    - **Where it could go instead**: Above (higher above Ruth's chair) or the other side (shifted right over the curtain).

30. **Scene**: `brill-kitchen`
    - **Line**: Hedda (`#said`): "And then you didn't. I've wished for a great many things, and that's the only one I ever got."
    - **Head covered**: **Hedda's own head**, **nearly half (crown and brow)** (56x28 px, 43%).
    - **Still**: `c6-116-brill-kitchen-said-hedda.jpg`.
    - **Where it could go instead**: Lower (over the table front) or wider so it wraps to fewer lines.

31. **Scene**: `life-class`
    - **Line**: Mags (`#said`): "Start anywhere. She'll tell you it's wrong."
    - **Head covered**: **Mags's own head**, **nearly half (crown and brow)** (49x22 px, 41%).
    - **Still**: `c6-014-life-class-said-mags.jpg`.
    - **Where it could go instead**: Above (using `w.at(b.z)` clears her head completely).

32. **Scene**: `weighhouse-stage`
    - **Line**: Wen (`#said`): "It comes after four, and four, and seven, and eleven. I'm sorry. I couldn't help it."
    - **Head covered**: **Oskar's head**, **nearly half (crown and brow)** (31x14 px, 40%).
    - **Still**: `c6-185-weighhouse-stage-said-oskar.jpg`.
    - **Where it could go instead**: Above (higher over the open brick wall).

33. **Scene**: `brill-kitchen`
    - **Line**: Hedda (`#said`): "It was going to be my solo. They'd made me the dress, and then Odile gave it to you."
    - **Head covered**: **Hedda's own head**, **upper third (crown and brow)** (55x26 px, 39%).
    - **Still**: `c6-105-brill-kitchen-said-hedda.jpg`.
    - **Where it could go instead**: Lower (over the table front) or wider so it wraps to two lines instead of three.

34. **Scene**: `weighhouse-stage`
    - **Line**: Berit (`#said`): "Five, six, seven, eight."
    - **Head covered**: **Oskar's head**, **the crown only** (34x9 px, 23%).
    - **Still**: `c6-180-weighhouse-stage-said-oskar.jpg`.
    - **Where it could go instead**: Above (higher over the open brick wall).

35. **Scene**: `life-class`
    - **Line**: Mags (`#said`): "I couldn't get it to stay put."
    - **Head covered**: **Mags's own head**, **the crown only** (42x10 px, 23%).
    - **Still**: `c6-026-life-class-said-mags.jpg`.
    - **Where it could go instead**: Above (using `w.at(b.z)` clears her head).

36. **Scene**: `life-class`
    - **Line**: Mags (`#said`): "Is that you, Berit? Sit by me, love."
    - **Head covered**: **Mags's own head**, **the crown only** (41x10 px, 22%).
    - **Still**: `c6-003-life-class-said-mags.jpg`.
    - **Where it could go instead**: Above (using `w.at(b.z)` clears her head).

37. **Scene**: `life-class`
    - **Line**: Mags (`#said`): "That's half past eight, everybody."
    - **Head covered**: **Mags's own head**, **the crown only** (41x10 px, 22%).
    - **Still**: `c6-022-life-class-said-mags.jpg`.
    - **Where it could go instead**: Above (using `w.at(b.z)` clears her head).

38. **Scene**: `weighhouse-stage`
    - **Line**: Hedda (`#said`): "And who says when it's over?"
    - **Head covered**: **Porter3's head**, **the crown and right temple** (15x14 px, 19%).
    - **Still**: `c6-238-weighhouse-stage-said-porter3.jpg`.
    - **Where it could go instead**: Above (higher over the open brick wall).

39. **Scene**: `brill-kitchen`
    - **Line**: `EAR` (canvas voice slip): "Six hundred and twenty-five."
    - **Head covered**: **Ruth's head**, **the crown and top of her glasses** (56x10 px, 15%).
    - **Still**: `c6-140-brill-kitchen-voice-ruth.jpg`.
    - **Where it could go instead**: Lower (over the empty table front) or the other side (shifted left over the empty wall above Berit).

40. **Scene**: `brill-kitchen`
    - **Line**: Ruth (`#said`): "She's rather proud of it."
    - **Head covered**: **Ruth's own head**, **the crown and top of her glasses** (22x15 px, 9%, pushed down because the `#how` choice help bar occupies the top margin).
    - **Still**: `c6-120-brill-kitchen-said-ruth.jpg`.
    - **Where it could go instead**: The other side (shifted right into the empty wall past Ruth) or lower (over the table front), or move the choice help bar to the bottom.

*Chapter 6 notes*: Minor touches excluded from the count: one single-frame transition jump (`c6-122`), one 4 px crown touch on Berit in `life-class` (`c6-032`), six 2 px hairline touches on Hedda in `brill-kitchen` (`c6-109`, `c6-129`, `c6-133`, `c6-142`, `c6-145`, `c6-148`), two 2% corner clips on Porter2 (`c6-251`, `c6-258`), one 3 px clip on Oskar (`c6-169`), one 1 px touch on Porter3 (`c6-261`), and one single-frame 4 px clip on Berit during Mags's line at #31.

---

## Chapter 7

Worst first. Eighteen visually verified lines.

1. **Scene**: `weighhouse-stage`
   - **Line**: Berit (`#said`): "Pell, that night, when they were waiting for me. Did they stand, or did they sit?"
   - **Head covered**: **Emeric's head**, **all** (50x49 px, 100%).
   - **Still**: `c7-125-weighhouse-stage-said-emeric.jpg` **[kept in out/boxes/]**.
   - **Where it could go instead**: Above (wide open brick wall above Berit and Emeric) or the other side (shifted left).

2. **Scene**: `weighhouse-stage`
   - **Line**: Berit (`#said`): "Then why does everybody tell me that they stood there?"
   - **Head covered**: **Emeric's head**, **all** (50x49 px, 100%).
   - **Still**: `c7-129-weighhouse-stage-said-emeric.jpg`.
   - **Where it could go instead**: Above or the other side (shifted left).

3. **Scene**: `weighhouse-stage`
   - **Line**: Berit (`#said`): "That's all this is. A leg, a run, a bow, and none of them lets go till the next one's got it. Then you're on the floor, and you stay there."
   - **Head covered**: **Emeric's head**, **all** (50x49 px, 100%).
   - **Still**: `c7-143-weighhouse-stage-said-emeric.jpg`.
   - **Where it could go instead**: Above (higher over the empty brick wall) or the other side (shifted left).

4. **Scene**: `weighhouse-stage`
   - **Line**: Berit (`#said`): "Right, everybody. What do you say when you hand over a patient?"
   - **Head covered**: **Emeric's head**, **all** (49x49 px, 100%).
   - **Still**: `c7-133-weighhouse-stage-said-emeric.jpg`.
   - **Where it could go instead**: Above or the other side (shifted left).

5. **Scene**: `weighhouse-stage`
   - **Line**: Berit (`#said`): "Watch me. Five, six, seven, eight."
   - **Head covered**: **Oskar's head**, **all** (43x48 px, 100%, as Berit walks left), **Emeric's head**, **nearly all** (43x47 px, 98%, at the start of the walk), and **Porter1's head**, **the crown only** (43x6 px, 11%, in passing).
   - **Still**: `c7-160-weighhouse-stage-said-oskar.jpg` (Oskar), `c7-153-weighhouse-stage-said-emeric.jpg` (Emeric), and `c7-156-weighhouse-stage-said-porter1.jpg` (Porter1).
   - **Where it could go instead**: Above (higher over the open brick wall so it clears the back row while walking).

6. **Scene**: `weighhouse-stage`
   - **Line**: Pell (`#said`): "Tea, in the lobby. Ten minutes."
   - **Head covered**: **Emeric's head**, **all** (31x32 px, 100%), and **Porter3's head**, **nearly all** (29x24 px, 80%), because Pell is offstage right and the clamped box sits over the figures near the curtain.
   - **Still**: `c7-171-weighhouse-stage-said-emeric.jpg`.
   - **Where it could go instead**: Above (high over the curtain edge, well clear of the standing heads).

7. **Scene**: `weighhouse-stage`
   - **Line**: Pell (`#said`): "From the top, Lome? Or the Holding once more?"
   - **Head covered**: **Emeric's head**, **all** (28x33 px, 100%), and **Porter3's head**, **over two-thirds** (33x22 px, 71%).
   - **Still**: `c7-168-weighhouse-stage-said-emeric.jpg` **[kept in out/boxes/]**.
   - **Where it could go instead**: Above (high over the curtain edge).

8. **Scene**: `weighhouse-stage`
   - **Line**: Berit (`#said`): "Listening for somebody."
   - **Head covered**: **Emeric's head**, **three-quarters (all of the face, cap crown only visible)** (49x37 px, 76%).
   - **Still**: `c7-149-weighhouse-stage-said-emeric.jpg`.
   - **Where it could go instead**: Above or the other side (shifted left).

9. **Scene**: `weighhouse-stage`
   - **Line**: Berit (`#said`): "I've got it. Up you get."
   - **Head covered**: **Oskar's head**, **nearly three-quarters (crown and upper face)** (27x24 px, 73%).
   - **Still**: `c7-161-weighhouse-stage-said-oskar.jpg`.
   - **Where it could go instead**: Above (higher over the open brick wall) or the other side (shifted left).

10. **Scene**: `weighhouse-stage`
    - **Line**: Wen (`#said`): "And if he hasn't got him, you don't let go."
    - **Head covered**: **Oskar's head**, **half (upper half)** (42x23 px, 48%), and **Porter3's head**, **the crown only** (41x12 px, 26%).
    - **Still**: `c7-140-weighhouse-stage-said-oskar.jpg`.
    - **Where it could go instead**: Above (higher over the open brick wall).

11. **Scene**: `sea-lock`
    - **Line**: Emeric (`#said`): "From the bow. You go round with your back flat, as if there was a full glass on it. Then you stand up, once, and you go straight down."
    - **Head covered**: **Emeric's own head**, **half (upper half and cap)** (49x22 px, 46%, tall box clamped at the top edge).
    - **Still**: `c7-093-sea-lock-said-emeric.jpg`.
    - **Where it could go instead**: The other side (to the right of Emeric over the dark night sky) or wider so it wraps to fewer lines.

12. **Scene**: `sea-lock`
    - **Line**: Berit (`#said`): "That's not holding. That's running away."
    - **Head covered**: **Emeric's head**, **a quarter (front side of cap and face)** (14x26 px, 25%).
    - **Still**: `c7-037-sea-lock-said-emeric.jpg`.
    - **Where it could go instead**: The other side (shifted left over the empty lock gate) or above.

13. **Scene**: `weighhouse-stage`
    - **Line**: Mags (`#said`): "On the floor doing what?"
    - **Head covered**: **Porter3's head**, **the crown only** (41x11 px, 24%), and **Oskar's head**, **left edge of face** (14x22 px, 15%).
    - **Still**: `c7-146-weighhouse-stage-said-porter3.jpg`.
    - **Where it could go instead**: Above (higher over the open brick wall).

14. **Scene**: `weighhouse-stage`
    - **Line**: Mags (`#said`): "\"Have you got him?\""
    - **Head covered**: **Porter3's head**, **the crown only** (40x11 px, 23%).
    - **Still**: `c7-136-weighhouse-stage-said-porter3.jpg`.
    - **Where it could go instead**: Above (higher over the open brick wall).

15. **Scene**: `sea-lock`
    - **Line**: Berit (`#said`): "Have you hurt your neck?"
    - **Head covered**: **Emeric's head**, **the crown only (left side of cap)** (10x10 px, 14%).
    - **Still**: `c7-109-sea-lock-said-emeric.jpg`.
    - **Where it could go instead**: The other side (shifted left over the night sky) or above.

16. **Scene**: `lock-cabin`
    - **Line**: Berit (`#said`): "You've got a second stool, and nobody has ever sat on it?"
    - **Head covered**: **Emeric's head**, **the crown only (right half of cap and brow)** (21x15 px, 11%).
    - **Still**: `c7-047-lock-cabin-said-emeric.jpg`.
    - **Where it could go instead**: The other side (shifted right over Berit's own side of the cabin) or above.

17. **Scene**: `weighhouse-stage`
    - **Line**: `EAR` (canvas voice slip): "And it came back down, and it finished. I did say."
    - **Head covered**: **Berit's own head**, **the crown only (upper right corner of forehead)** (12x8 px, 9%).
    - **Still**: `c7-186-weighhouse-stage-voice-berit.jpg`.
    - **Where it could go instead**: Above (higher over the brick wall) or the other side (shifted right away from the curtain).

18. **Scene**: `sea-lock`
    - **Line**: Emeric (`#said`): "Then it's yours. Wind it till I get the pin in. One hand on, before the other one comes off."
    - **Head covered**: **Emeric's own head**, **back edge of cap and cheek** (5x45 px, 7%, held across the whole wheel round).
    - **Still**: `c7-005-sea-lock-said-emeric.jpg`.
    - **Where it could go instead**: The other side (shifted slightly right over the empty night sky above the bucket).

*Chapter 7 notes*: Minor touch excluded from the count: one 3 px cap-brim graze on Emeric in `sea-lock` (`c7-105`).

---

## Count per chapter

| Chapter | Verified lines with head covered | Speaker's own head or Berit's head | Other named speaker's head | Silent porter only (`Porter1` / `Porter3`) | Direct strip (`#how`) covers |
|---|---:|---:|---:|---:|---:|
| Chapter 4 | 12 (+ 2 unpictured voice slips = 14) | 1 | 11 (+ 2 voice slips) | 0 | 0 |
| Chapter 5 | 38 | 19 | 10 | 9 | 0 |
| Chapter 6 | 40 | 15 | 18 | 7 | 0 (1 indirect push at `c6-120`) |
| Chapter 7 | 18 | 3 | 14 | 1 | 0 |
| **Total** | **108** (**110** with Ch 4 voice slips) | **38** | **53** (**55**) | **17** | **0** |

*Note*: In the table above, each line is placed in the highest column it hits (for example, a line that covers both Sunniva's own crown and Porter1 is counted under "Speaker's own head or Berit's head", and a line that covers both Ambrose and Porter1 is counted under "Other named speaker's head").

---

## The three scenes with most

Counted per chapter and scene (all visually verified lines):

1. **Chapter 6, `weighhouse-stage`**: **26** lines (19 covering a named speaker or Berit; 7 covering silent porters only).
2. **Chapter 5, `lift-hall`**: **21** lines (12 covering a named speaker or Berit; 9 covering silent porters only).
3. **Chapter 7, `weighhouse-stage`**: **13** lines (12 covering a named speaker or Berit; 1 covering a silent porter only).

Chapter 5's `midwives-room` is close behind in fourth place with **12** lines (all 12 covering Berit's head or Sunniva's head). If `weighhouse-stage` is grouped across chapters six and seven as a single room, the three worst places are `weighhouse-stage` (39), `lift-hall` (21) and `midwives-room` (12).

---

## What you did not see

- **Other figure modes and screen sizes**: Only the flat figure (`?figure=plain`) at the default 1440x860 viewport was played. The painted figures and narrower viewports (such as 1100x660, where boxes wrap taller and clamp earlier) were not run.
- **Unpictured chapter four voice slips**: As noted above, `EAR` over Noor and `BREATH` over Piet in chapter four were logged in pixels before voice-slip screenshot capture was enabled for chapters five to seven, so those two slips were not inspected as stills.
- **Chapter 4 branches not reached**:
  - Endings not taken: **Leave** (`mooring-piet-left`) and **Remake** (`mooring-piet-remade`).
  - Replay rounds not chosen: `From the top` (`piet-top`, `piet-top-heart`) and `This once more` (`piet-again`, `piet-heart`), plus `Watch the dance again` on the closing card.
  - Classroom object not inspected: `big-chair` (only two of three objects can be examined before moving on).
  - Prior-chapter carryover branches not active on a standalone `?chapter=4` start: `NOOR` set to `leave` or `remake`, `c04_oskar = true`, and `envelope` not taken (`no_letter` / `note-over`).
  - Optional `L` look-barks (`exercise-books`, `coat-hook`, `confiscated-jar`, `wall-bars`, `hall-stage`) and late or rough off-beat barks.
- **Chapter 5 branches not reached**:
  - Endings not taken: **Restore** (`ebb-restored`) and **Leave** (`ebb-left`).
  - Formation not taken: `Stay in your line`.
  - Replay rounds not chosen: `From the top` (`ebb-top`, `ebb-top-heart`) and `Once more` (`ebb-again`, `ebb-heart`), plus `Watch the dance again` on the closing card.
  - Midwives' room objects not inspected: two of the four (`peppermint-tin`, `baby-wall`, `shift-menu`, `pell-stopwatch`).
  - Dialogue choices not picked: `You gave me something for it`, `Which way round do you teach breathing?`, `It hurt that night.`, `I don't know. I've never done it the other way.`, `Leave the gap...` / `Is there one missing...`, and `Why didn't you ring us?`.
  - Optional `L` look-barks and off-beat barks.
- **Chapter 6 branches not reached**:
  - Endings not taken: **Leave** (`reeds-left`) and **Remake** (`reeds-remade`).
  - Formation not taken: `Stand an arm's length apart`.
  - Replay rounds not chosen: `From the top` (`reeds-top`, `reeds-top-heart`) and `Reeds once more` (`reeds-again`, `reeds-heart`), plus `Watch the dance again` on the closing card.
  - Unpicked choices: `Draw her hands`, `How do you keep so still?`, one of the three kitchen objects, `Then how do I teach it to anybody?`, `Fold it up, and put it in your pocket.`, and the other two tea confessions (`joke`, `late`).
  - Optional `L` look-barks and off-beat barks.
- **Chapter 7 branches not reached**:
  - Endings not taken: **Leave** (`holding-left`) and **Remake** (`holding-remade`).
  - Formation not taken: `Spread out, all over the stage.`.
  - Replay rounds not chosen: `From the top` (`holding-top`, `holding-top-heart`) and `The Holding once more` (`holding-again`, `holding-heart`), plus `Watch the dance again` on the closing card.
  - Unpicked choices: `I don't remember anybody sitting down.`, two of the four cabin objects, `I don't know if I want to hear it.`, `I'd have known.`, and `Thank you for looking.` / `Say nothing, and hold on to the curtain.`.
  - Optional `L` look-barks and off-beat barks.
