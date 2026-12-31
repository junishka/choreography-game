# G30: all eight chapters read against the text rules

A line by line read of `story/chapter1.ink` to `story/chapter8.ink`, plus `chapter2-alone.ink` to `chapter8-alone.ink` and `chapter4-asks.ink`. Nothing in `` was changed. The `-alone` files hold only setup variables and `INCLUDE` lines, with no player text. Every quoted line was grepped against `play/src/chapter*.js` and `story/check/later.cjs` first. Lines matched by code are marked "matched in code: listed, not reworded". No em dashes, en dashes or spaced dashes were found anywhere in the eight chapters.

Rules cited below come from `HANDOFF.md` (lines 47, 48, 142, 155, 163), `story/bible.md` (lines 27, 356, 370, 373, 384, 566 to 571, 580 to 584), `story/outline.md` (lines 53, 54, 56, 70, 72) and `MAILBOX.md` (line 1006).

## 1. The worst twenty, worst first

1. **`story/chapter4.ink`, line 336**
   * Exact line: `Noor: You too, Berit. All of it, then. Five, six, seven, eight. # learn: mooring-piet kind=phrase writes=sure_mooring_piet most=0.9 with=piet at=hall-floor # aim: Dance all of Piet's half beside him. Start two counts after Noor's foot, and land with it.`
   * Rule broken: "People talk as they would, where they are" (`HANDOFF.md` line 142). A dancer does not call five, six, seven, eight into a round whose cue is her own foot stamp, as the line's own aim states.
   * Rewording: `Noor: You too, Berit. All of it, then. Wait for my foot. # learn: mooring-piet kind=phrase writes=sure_mooring_piet most=0.9 with=piet at=hall-floor # aim: Dance all of Piet's half beside him. Start two counts after Noor's foot, and land with it.`

2. **`story/chapter8.ink`, line 473**
   * Exact line: `Berit: One more each time. Five, six, seven, eight. # act: all-fold # learn: inward-all kind=add writes=sure_inward most=0.9 with=wen at=bare-stage # aim: Teach everybody your solo. They start when you start. One more each time.`
   * Rule broken: "People talk as they would, where they are" (`HANDOFF.md` line 142). The solo has no count in (`chapter8.ink` lines 215, 288 and 923 all say nobody counts you in), and this line's own aim says "They start when you start."
   * Rewording: `Berit: One more each time. No count. Go when I go. # act: all-fold # learn: inward-all kind=add writes=sure_inward most=0.9 with=wen at=bare-stage # aim: Teach everybody your solo. They start when you start. One more each time.`

3. **`story/chapter1.ink`, line 677**
   * Exact line: `Ambrose: And me? What do I do, while nobody comes? # aim: Watch the stage with the pairs set out, and nobody there.`
   * Rule broken: "And a cut never leaves an answer without its question: when a line goes, the lines on each side are read aloud together and mended." (`HANDOFF.md` line 142). On the `leave` branch, Berit answers this at line 682 with "Take it inward a bit.", which fits line 679 ("Somebody has to tell me how it should go.") and makes no sense after "What do I do, while nobody comes?"
   * Rewording: `Ambrose: And me? If nobody comes, how am I meant to stand? # aim: Watch the stage with the pairs set out, and nobody there.`

4. **`story/chapter6.ink`, line 379**
   * Exact line: `Ruth: You did. I'll bet your feet didn't. When a dancer's lost, her feet go and look for the count. I was watching your curtain for a foot, that night, because a foot was my cue. There wasn't one. # beat`
   * Rule broken: "A line of speech is one thought. About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583) and "Nobody says what both of them can see or already know only so that the player hears it." (`HANDOFF.md` line 142). Thirty eight words in five sentences, lecturing a dancer on what lost feet do and telling Berit what Ruth's cue was.
   * Rewording: `Ruth: Not your feet. Lost feet hunt for the count, and I watched your curtain for my cue. Nothing came out. # beat`

5. **`story/chapter3.ink`, line 86**
   * Exact line: `Noor: Same as the rope. One of us is the post, and stands still with an arm out. The other one's the boat, and goes out on the end of it. I'm the boat first, and then Piet is.`
   * Rule broken: "A line of speech is one thought. About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583) and "Nobody says what both of them can see or already know only so that the player hears it." (`HANDOFF.md` line 142). Thirty eight words in four sentences, explaining Mooring's basic image to Berit, who watched every rehearsal.
   * Rewording: `Noor: Same as the rope. One's the post, one's the boat, me first and then Piet.`

6. **`story/chapter2.ink`, line 318**
   * Exact line: `Berit: What's that you've got there? # aim: Find out what Casimir is holding.`
   * Rule broken: "to make the dialogue simpler I think you did omit some context and bridges, at times it sounds choppy" (`HANDOFF.md` line 142) and "Every 'it', 'she', 'that' and 'them' has its noun inside the same exchange." (`bible.md` line 568). On the `else` branch, Berit asks about "that" four lines before `# act: envelope-out` at line 322 brings the envelope into sight.
   * Rewording: `Berit: You keep touching your coat pocket. What's in it? # aim: Find out what Casimir is holding.`

7. **`story/chapter6.ink`, line 290**
   * Exact line: `Hedda: You come up with one hand in the air, and it stays there, and nothing moves. That's why Reeds was mine. The young ones could all be blown about. I was the only one who could stop.`
   * Rule broken: "A line of speech is one thought. About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583) and "the story a little dense to read continuously" (`HANDOFF.md` line 163). Thirty seven words in four sentences, far too wordy for Hedda.
   * Rewording: `Hedda: One hand up, and nothing moves. Anyone young could blow about, but only I could stop.`

8. **`story/chapter7.ink`, line 249**
   * Exact line: `Berit: My son found it on Thursday, at the back of a cupboard. Emil's fifteen, and nobody had ever told him that I was a dancer. I've been carrying it about ever since. # aim: Open your old bag.`
   * Rule broken: "A line of speech is one thought. About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583) and "No line exists only to inform." (`bible.md` line 580). Thirty two words dumping three new biographical facts about Emil in a single speech.
   * Rewording: `Berit: My son Emil found it on Thursday. He's fifteen, never knew I danced, and I've carried it since. # aim: Open your old bag.`

9. **`story/chapter2.ink`, line 39**
   * Exact line: `You have Ambrose's part, {laying_out == "restore":floor and all|{laying_out == "leave":with nobody in it|at the height of a bench}}. The second part is called Herring, and Casimir Vold has it. He judges dancers on television now. # scene: vold-studio # way: In out of the rain, and up one flight. # music: off # until: Walk in to Casimir, at the mirror. # aim: Get Casimir to show you his part of the dance.`
   * Rule broken: "No line exists only to inform. ... Two lines in a row that only hand over facts is the limit." (`bible.md` line 580) and "the story a little dense to read continuously" (`HANDOFF.md` line 163). Thirty six words of pure recap stacked straight onto another twenty nine word recap at line 29.
   * Rewording: `Ambrose's part is set, {laying_out == "restore":floor and all|{laying_out == "leave":empty|at bench height}}. Next is Herring, and Casimir Vold, who judges on television now. # scene: vold-studio # way: In out of the rain, and up one flight. # music: off # until: Walk in to Casimir, at the mirror. # aim: Get Casimir to show you his part of the dance.`

10. **`story/chapter6.ink`, line 220**
    * Exact line: `Ruth: I wrote the tide coming in, Hedda. How else do you get to the Flood, at the end, when it all goes backwards?`
    * Rule broken: "Nobody says what both of them can see or already know only so that the player hears it." (`HANDOFF.md` line 142). Ruth explains to Hedda, who danced in Inward and has lived with her for twenty years, that the Flood comes at the end and goes backwards.
    * Rewording: `Ruth: I wrote the tide coming in, Hedda. How else do you reverse the whole piece into the Flood?`

11. **`story/chapter7.ink`, line 548**
    * Exact line: `Emeric: Once we're down, nobody moves. If a head turns, it's over. So the music stopped, and Pell's curtain started to come in. And then your foot came out, under it.`
    * Rule broken: "A line of speech is one thought. About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583) and "Nobody says what both of them can see or already know only so that the player hears it." (`HANDOFF.md` line 142). Thirty words in four sentences, lecturing Berit on the Holding's own staging rule.
    * Rewording: `Emeric: A head turns, so the music stops and Pell's curtain comes in. Then your foot came out under it.`

12. **`story/chapter1.ink`, line 194**
    * Exact line: `BREATH: and we lost count, that's all, it was five and five and five, and they were waiting, and it went in and in and in`
    * Rule broken: "Present tense whatever the date. ... In the game as built it learns the past tense in chapter six (Reeds)." (`bible.md` lines 370 and 373). Four past tense verbs (`lost`, `was`, `were`, `went`) spoil BREATH's rule five chapters early.
    * Rewording: `BREATH: and we lose count, that's all, it's five and five and five, and they're waiting, and it goes in and in and in`

13. **`story/chapter5.ink`, line 112**
    * Exact line: `Sunniva: If it was, I'll say so. And don't stare. It's only me breathing, with six people round me who don't look. Mind the lamp. # act: sunniva-up`
    * Rule broken: "Nobody says what both of them can see or already know only so that the player hears it." (`HANDOFF.md` line 142) and "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty four words in four sentences, explaining Ebb's staging to Berit, who watched it daily.
    * matched in code: listed, not reworded (`play/src/chapter5.js` line 89 matches `/Mind the lamp|Get up\. Get up/`).

14. **`story/chapter6.ink`, line 623**
    * Exact line: `Hedda gets Ruth to hold up the telephone for her. # act: hedda-phone # aim: Find out who Hedda is ringing.`
    * Rule broken: "The game is set in the present day (the developer, 30 December: 'this is current time, remember'). ... Nothing in a picture or a line should be 'corrected' towards a period." (`bible.md` line 27). Calling a mobile phone taken from a jacket pocket "the telephone" sounds dated.
    * Rewording: `Hedda gets Ruth to hold her phone to her ear. # act: hedda-phone # aim: Find out who Hedda is ringing.`

15. **`story/chapter6.ink`, line 435**
    * Exact line: `Berit: This one's called Reeds. A wind comes, five times. Your head goes with it, and one foot stays where it is. At the end a hand goes up, and stays up till Hedda says.`
    * Rule broken: "A line of speech is one thought. About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583) and "the story a little dense to read continuously" (`HANDOFF.md` line 163). Thirty four words in four sentences.
    * Rewording: `Berit: Reeds is five winds, head moving, one foot still. At the end a hand stays up till Hedda says.`

16. **`story/chapter1.ink`, line 265**
    * Exact line: `- Ambrose: We each put a pair down for somebody who was late, so they could walk home through the water.`
    * Rule broken: "Nobody says what both of them can see or already know only so that the player hears it." (`HANDOFF.md` line 142). Ambrose explains Vessen's local patten custom and Laying Out to Berit, who lives in Vessen and danced in Inward.
    * Rewording: `- Ambrose: Seven of us, one pair each, out by the water.`

17. **`story/chapter4.ink`, line 243**
    * Exact line: `Noor is at one end of the hall, and Piet's at the other. They haven't been in one room for twenty years, and neither of them is looking at the other.`
    * Rule broken: "Narration that repeats the picture is cut." (`bible.md` line 582) and "No line exists only to inform." (`bible.md` line 580). Thirty one words restating both the picture and their twenty year break.
    * Rewording: `Twenty years since they shared a room, and neither will look across it.`

18. **`story/chapter7.ink`, line 231**
    * Exact line: `Berit: I've been looking at your shelf. Why are all those wooden shoes for the left foot?`
    * Rule broken: "People talk as they would, where they are" and "you did omit some context and bridges, at times it sounds choppy" (`HANDOFF.md` line 142). The player inspects only two of four objects in the cabin; if she skipped the pattens, claiming she looked at the shelf breaks context.
    * Rewording: `Berit: Those wooden shoes on your shelf. Why are they all for the left foot?`

19. **`story/chapter1.ink`, line 522**
    * Exact line: `The feet wait two, then go five and four. The music goes five and six. Both come to eleven. Your spine and your breath were both right. # music: laying-out-certain`
    * Rule broken: "No line exists only to inform. ... Two lines in a row that only hand over facts is the limit." (`bible.md` line 580) and "No line that sums up what a scene meant." (`outline.md` line 54). Four flat explanatory sentences sandwiched between two other narration lines (520 and 524).
    * Rewording: `Two, five and four on the stone, against five and six in the music. Both land on eleven. # music: laying-out-certain`

20. **`story/chapter6.ink`, line 686**
    * Exact line: `HANDS: Six pencils. One of them's a biro.`
    * Rule broken: "Common words, short sentences, no idiom that needs a particular country. A fluent reader of English as a second language never has to guess." (`bible.md` line 571) and "nobody real named" (`HOWTO.md` line 18). The word is a country specific British term taken from a real company name.
    * Rewording: `HANDS: Six pencils. One's a ballpoint.`

## 2. Everything else found, chapter by chapter

### Chapter 1 (`story/chapter1.ink`)

* **Line 76**: `Pell: They're knocking the Weighhouse down. Our theatre is standing where the flood barrier goes.`
  Rule: "Nobody says what both of them can see or already know only so that the player hears it." (`HANDOFF.md` line 142). Pell tells Berit that the Weighhouse was their theatre.
  Rewording: `Pell: They're knocking the Weighhouse down. The flood barrier goes straight through the stage.`

* **Line 88**: `Pell: Odile made the dance, and then she sold the video camera to pay for a better floor.`
  Rule: "Nobody says what both of them can see or already know only so that the player hears it." (`HANDOFF.md` line 142). Berit knows Odile made the dance.
  Rewording: `Pell: Odile never wanted it filmed. She sold the camera to pay for a better floor.`

* **Line 118**: `Pell: Emeric, the youngest, picked up. I could hear water. Then he put the telephone down, very gently.`
  Rule: "Nobody says what both of them can see or already know" (`HANDOFF.md` line 142) and "present day" (`bible.md` line 27). Appositive bio tag ("the youngest") plus "put the telephone down".
  Rewording: `Pell: Emeric picked up. I could hear water, and then he put the phone down, very gently.`

* **Line 152**: `They are doing the dance small, on your knee, with fingers for feet. Dancers call it marking. # dance: inward-marked memory=0.95`
  Rule: "No line exists only to inform." (`bible.md` line 580). Textbook glossary sentence ("Dancers call it marking.").
  Rewording: `Your fingers are marking the steps on your knee, small, without asking you. # dance: inward-marked memory=0.95`

* **Lines 214, 218, 220, 226, 228 (`slice_opening`)**: Five narration blocks in eight lines (137 words with no choice, used for `?test=shop`): `You are Berit Lome. You were a dancer once. Now you teach hospital porters to lift people. # aim: Find Ambrose Tull's shop.` through `So you have to ask the other seven what they remember. The first is Ambrose Tull. # auto`
  Rule: "No four lines of facts in a row." (`MAILBOX.md` line 1006) and "Two lines in a row that only hand over facts is the limit." (`bible.md` line 580).
  Rewording (line 220, the densest of the five): `Pell's card is in your pocket. Six weeks till the Weighhouse comes down, and she wants Inward back on first. # walk: 3 # auto`

* **Line 255**: `Berit: It was seven people putting out pattens. You make pattens.`
  Rule: "Nobody says what both of them can see or already know only so that the player hears it." (`HANDOFF.md` line 142). Said inside his patten shop.
  Rewording: `Berit: You've been making pattens for twenty years, Ambrose. You can't have forgotten Laying Out.`

* **Line 273**: `BREATH: no, the five came first, the music went five and then six, a short one and a long one`
  Rule: "starts in the middle, usually with 'and'... Present tense whatever the date." (`bible.md` line 370). Past tense (`came`, `went`) before chapter six.
  Rewording: `BREATH: and no, the five comes first, the music goes five and then six, a short one and a long one`

* **Line 275**: `Ambrose: You don't look sure. Ruth wrote the music, and she made us a tape.`
  Rule: "Nobody says what both of them can see or already know only so that the player hears it." (`HANDOFF.md` line 142). Berit knows Ruth wrote the music.
  Rewording: `Ambrose: You don't look sure. I've still got Ruth's rehearsal tape, from when she played for us.`

* **Line 308**: `BREATH: and he holds it, did you hear, he puts them on the bench and stops breathing`
  Rule: "Present tense whatever the date." (`bible.md` line 370). Past tense (`did you hear`) before chapter six.
  Rewording: `BREATH: and he holds it, do you hear, he puts them on the bench and stops breathing`

* **Line 445**: `Ambrose: Casimir, the fast one, left everything till the last count, so we'd worry. Hedda, the oldest, did it on one hand.`
  Rule: "Nobody says what both of them can see or already know only so that the player hears it." (`HANDOFF.md` line 142). Awkward explanatory labels ("the fast one", "the oldest") spoken to a colleague.
  Rewording: `Ambrose: Casimir left everything till the last count, just to worry us. Hedda did it on one hand, at fifty-nine.`

* **Line 470**: `{ not saw_hook: Ambrose: These pattens were Joris's. My husband. He died four years ago, and I still put them out. # auto }`
  Rule: "Nobody says what both of them can see or already know" (`HANDOFF.md` line 142). Ambrose already said "That's Joris, my husband" at line 315.
  Rewording: `{ not saw_hook: Ambrose: These were Joris's. He died four years ago, and I still put them out. # auto }`

* **Line 506**: `- Ambrose: Wait. I know this. We sat down here, for four. Get me up. What came before it?`
  Rule: "A line of speech is one thought. ... two short sentences as a rule." (`bible.md` line 583). Five choppy fragments jammed onto one line.
  Rewording: `- Ambrose: Wait, we sat down here for four. Get me up, what came before it?`

* **Line 563**: `- asked == "breath": BREATH: and five and five and five, and it wasn't ten minutes, was it`
  Rule: "Present tense whatever the date." (`bible.md` line 370). Past tense (`wasn't`, `was`) before chapter six.
  Rewording: `- asked == "breath": BREATH: and five and five and five, and it isn't ten minutes, is it`

* **Line 572**: `He looks at the knee. It has been folded under you for some minutes. # beat`
  Rule: "Minutes and seconds belong to Pell, the report and Emeric's log. Everyone else has counts, kettles and tides." (`outline.md` line 72).
  Rewording: `He looks at the knee. It has been folded under you the whole time. # beat`

* **Line 608**: `Berit: Then somebody has to say how it goes on the stage. It used to be Odile.`
  Rule: "Nobody says what both of them can see or already know only so that the player hears it." (`HANDOFF.md` line 142). Ambrose knows Odile ran the stage.
  Rewording: `Berit: Then somebody has to say how it goes on the stage. Odile won't.`

* **Line 659**: `At twenty-four that took a minute. Now it takes nine, and the left shoulder won't.`
  Rule: "Minutes and seconds belong to Pell, the report and Emeric's log." (`outline.md` line 72).
  Rewording: `At twenty-four it gave at once. Now it takes half a kettle, and the left shoulder won't.`

* **Line 862**: `BREATH: ha, and what were we running for`
  Rule: "Present tense whatever the date." (`bible.md` line 370). Past tense (`were`).
  Rewording: `BREATH: ha, and what are we running for`

* **Line 1038**: `SPINE: They've spelled demolition correctly.`
  Rule: British spelling consistency (`spelt` alongside `burnt` and `spilt`, though `spelled` is accepted; see section 5).
  Rewording: `SPINE: They've spelt demolition correctly.`

* **Line 1044**: `BREATH: coffee, no, where coffee was, and`
  Rule: "Present tense whatever the date." (`bible.md` line 370). Past tense (`was`).
  Rewording: `BREATH: coffee, no, just the smell of it, and`

* **Line 1075**: `BREATH: and it's big, I'd forgotten, and it's all`
  Rule: "Present tense whatever the date." (`bible.md` line 370). Past tense (`I'd forgotten`).
  Rewording: `BREATH: and it's big, bigger than we remember, and`

### Chapter 2 (`story/chapter2.ink`)

* **Line 29**: `Pell wants Inward back on the stage before they pull the theatre down. So you are collecting it, one part at a time, from the people who danced it.`
  Rule: "No line exists only to inform." (`bible.md` line 580). Twenty nine words recapping chapter one before another recap at line 39.
  Rewording: `Ambrose's part is in Pell's book. Six more to find before the theatre comes down.`

* **Line 103**: `Casimir: Then it's only the far side, and back again, and the bow. Fetch me a dry shirt first. They're in the store, behind the mirror.`
  Rule: "A line of speech is one thought. About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty five words, three sentences.
  Rewording: `Casimir: Fetch me a dry shirt from the store behind the mirror. Then I'll show you the far side.`

* **Line 137**: `So he bought for thirteen dancers, and then he cut one. # aim: Look at one more thing.`
  Rule: "No line that sums up what a scene meant." (`outline.md` line 54). Explains the deduction line 135 just handed the player.
  Rewording: `One spare shirt, still pinned. # aim: Look at one more thing.`

* **Line 230**: `BREATH: and they've all turned, did you feel it, nobody said go`
  Rule: "Present tense whatever the date." (`bible.md` line 370). Past tense (`did`, `said`) before chapter six.
  Rewording: `BREATH: and they all turn, feel it, nobody says go`

* **Line 245**: `Berit: Whoever's last. That's your thirteenth count, Casimir. You all got across, and then you looked back for the one who hadn't.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583) and "No line that sums up what a scene meant." (`outline.md` line 54).
  Rewording: `Berit: Whoever's last. That was your thirteen, Casimir.`

* **Line 268**: `You weren't in Herring. You stood at the side, waiting for your solo. On thirteen they all looked back, away from you, and you saw seven backs. # music: rain-square`
  Rule: "No line exists only to inform." (`bible.md` line 580). Twenty seven words; line 79 already said "You weren't in Herring."
  Rewording: `From the side, on thirteen, you only ever saw seven backs. # music: rain-square`

* **Line 276**: `The last tram has gone without you both. Casimir walks to the bench and sits down. # act: to-bench # aim: Go and sit down next to Casimir.`
  Rule: "Narration that repeats the picture is cut." (`bible.md` line 582). Repeats `# act: to-bench`.
  Rewording: `The last tram has gone without you both. # act: to-bench # aim: Go and sit down next to Casimir.`

* **Line 297**: `Casimir: That was me, I'm afraid. Just before we started, I told you a famous director was in row F. He'd come to look at you.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty five words, three sentences.
  Rewording: `Casimir: My fault, I'm afraid. Right before curtain I told you a famous director was in row F for you.`

* **Line 313**: `So Ambrose had it right that night. {facing == "home":You set them the same way on Monday.|{facing == "out":On Monday you set them pointing out.|He has been sorry for twenty years about nothing.}}`
  Rule: "No line that sums up what a scene meant." (`outline.md` line 54).
  Rewording: `Ambrose had it right. {facing == "home":The same way you set them on Monday.|{facing == "out":On Monday you turned them out.|Twenty years sorry for nothing.}}`

* **Line 325**: `HANDS: Ours. He went back for it.`
  Rule: "People talk as they would, where they are" (`HANDOFF.md` line 142). Contradicts line 203, where Casimir walked straight out backwards with her.
  Rewording: `HANDS: Ours. He had it on him.`

* **Line 347**: `- His telephone rings again. # act: phone-ring`
  Rule: "The game is set in the present day" (`bible.md` line 27). They are outside on a bench in the rain; calling a mobile "His telephone" feels period.
  Rewording: `- His phone rings again. # act: phone-ring`

* **Line 367**: `Herring needs a crowd, and you teach one to lift patients. All eight of them said yes before you told them what it was. # scene: weighhouse-lobby # music: off # way: Sunday, at the Weighhouse. # aim: Go through to the stage.`
  Rule: "No line exists only to inform." (`bible.md` line 580). Twenty four words of pure narration bridge.
  Rewording: `All eight of your porters said yes before you told them what it was. # scene: weighhouse-lobby # music: off # way: Sunday, at the Weighhouse. # aim: Go through to the stage.`

* **Line 408**: `Oskar is the size of a door, and he's afraid of being in the way. # learn: herring-places kind=place with=wen # aim: Lead Wen, Mags and Oskar each to a chalk mark. The others go with them.`
  Rule: "to make the dialogue simpler I think you did omit some context and bridges, at times it sounds choppy" (`HANDOFF.md` line 142). Chalk marks appear in the aim without any mention in the scene text.
  Rewording: `Pell has chalked numbers on the floor. Oskar is the size of a door, and afraid of being in the way. # learn: herring-places kind=place with=wen # aim: Lead Wen, Mags and Oskar each to a chalk mark. The others go with them.`

* **Line 440**: `BREATH: and that's how it was, that night, we lost count, and nobody had our elbow`
  Rule: "Present tense whatever the date. ... In the game as built it learns the past tense in chapter six (Reeds)." (`bible.md` lines 370 and 373). Three past tense verbs (`was`, `lost`, `had`) four chapters early.
  Rewording: `BREATH: and it's that night again, we lose count, and nobody has our elbow`

* **Line 635**: `BREATH: he can't see us, and he's fixing his hair`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Nine words.
  Rewording: `BREATH: he can't see us, fixing his hair`

* **Line 717**: `SPINE: He would have to say whose it is. Aloud.`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Nine words.
  Rewording: `SPINE: He would have to name Odile. Aloud.`

* **Line 732**: `HANDS: Ambrose's pattens, all in a row. He's dusted them.`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Nine words.
  Rewording: `HANDS: Ambrose's pattens, lined up and dusted.`

### Chapter 3 (`story/chapter3.ink`)

* **Line 29**: `You have two parts of Inward now. The third is called Mooring, and it's for two people.`
  Rule: "No line exists only to inform." (`bible.md` line 580). Pure chapter opening recap.
  Rewording: `Mooring is the third part, and it takes two.`

* **Line 39**: `Noor Haddix danced the first half of Mooring. Now she works here, under the red crane or on top of it. # scene: long-quay # music: rain-square # way: Round the end of the stacks, and out on to the quay. # aim: Walk along the quay to the red crane.`
  Rule: "No line exists only to inform." (`bible.md` line 580). Repeats Pell's line from chapter two (line 544) right after line 29.
  Rewording: `Noor works at the red crane, under it or on top of it. # scene: long-quay # music: rain-square # way: Round the end of the stacks, and out on to the quay. # aim: Walk along the quay to the red crane.`

* **Line 88**: `Piet Sorley danced the other half. He and Noor lived together then, and they don't now.`
  Rule: "No line exists only to inform." (`bible.md` line 580). Flat biographical line dropped straight after line 86.
  Rewording: `Piet Sorley was her other half then, on stage and at home.`

* **Line 108**: `You take your coat off, and put it down out of the rain. # act: coat-off`
  Rule: "Narration that repeats the picture is cut. If the figure can do it, the figure does it, with an `# act:` tag if it needs one." (`bible.md` line 582).
  Rewording: `Cold air hits your arms once the coat goes down. # act: coat-off`

* **Line 202**: `- Noor: You? You were holding our coats. Piet and I were having an argument, in whispers, and you were in the middle of it.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty three words, three sentences.
  Rewording: `- Noor: You? You held our coats while Piet and I argued in whispers round you.`

* **Line 210**: `Noor: Don't worry, I don't feel bad about it. We upset you, you couldn't go on, and I've thought it through. I think it through most nights.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty six words, three sentences.
  Rewording: `Noor: I don't feel bad about it. We upset you, and I've thought it through. Most nights.`

* **Line 218**: `Noor: It wasn't a tune. It was a little bit, and then the same bit and a bit more, on and on. I had to whisper round it.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty seven words, three sentences.
  Rewording: `Noor: Not a tune. A little bit, then the same bit and one more. I had to whisper round it.`

* **Line 226**: `Berit: So I wasn't frightened. On Sunday I lost the count in Herring, and I thought that was what happened, that night.`
  Rule: "People talk as they would, where they are" (`HANDOFF.md` line 142) and `bible.md` line 583. Recaps Sunday's rehearsal to Noor, who was not there.
  Rewording: `Berit: So I wasn't frightened. I thought I might have lost the count.`

* **Line 253**: `HANDS: We know this. We did everybody's part, at the back, small.`
  Rule: "the story a little dense to read continuously" (`HANDOFF.md` line 163). Repeats chapter one (lines 108 and 508) nearly word for word.
  Rewording: `HANDS: We know this one. Give us the sill.`

* **Line 259**: `- Your fingers lean, and let go, and spin. Then they fall down on the sill, kick one leg in the air, and get up. They do it all again. # act: fingers-fall`
  Rule: "Narration that repeats the picture is cut." (`bible.md` line 582). Twenty nine words narrating `# act: fingers-fall`.
  Rewording: `- Your fingers spin, fall on the sill, kick, and get up. Twice. # act: fingers-fall`

* **Line 365**: `Noor: Not yet. Let me lean, once. Stand here, put your arm out, and be Piet. You let go on eight.`
  Rule: "two short sentences as a rule." (`bible.md` line 583). Four clipped sentences on one line.
  Rewording: `Noor: Stand here and be Piet. Arm out, and let go on eight.`

* **Line 424**: `Berit: So how do we do your half, on the stage? # aim: Decide how Noor's half of Mooring will be done.`
  Rule: "at times it sounds choppy" (`HANDOFF.md` line 142). Jumps straight from Noor's letter (lines 411 and 416) into the decision without a bridge.
  Rewording: `Berit: Right. So how do we do your half, on the stage? # aim: Decide how Noor's half of Mooring will be done.`

* **Line 467**: `You put your arm out for Piet, until there's a Piet. Noor goes back along the belt, and for the first time she does all of it. # dance: mooring-noor-restored memory=0.1 at=belt # music: mooring-noor-certain # aim: Watch Noor's half, as it was.`
  Rule: "Narration that repeats the picture is cut." (`bible.md` line 582). Twenty seven words describing what `# dance: mooring-noor-restored` shows.
  Rewording: `You stand in for Piet, arm out. Noor takes all of it from the top. # dance: mooring-noor-restored memory=0.1 at=belt # music: mooring-noor-certain # aim: Watch Noor's half, as it was.`

* **Line 509**: `Noor: Behind that window. He marks schoolbooks there till eleven. He'll tell you that night was all his fault, so have something to eat first.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty four words, three sentences.
  Rewording: `Noor: Behind that window, marking books till eleven. Eat first, or you'll starve while he blames himself.`

* **Line 530**: `EAR: You do that when you're about to go on.`
  Rule: "EAR: Diction: numbers first. Dry, small, courteous, no adjectives. Two or three words to a line." (`bible.md` line 384). Nine words, no numbers.
  Rewording: `EAR: One, then two. Always before you go on.`

* **Line 544**: `In the hut there's a kettle, a one-bar heater, and a tide table with somebody's birthday ringed. Tonight's list has you down as B. LOAM.`
  Rule: "The game is set in the present day" (`bible.md` line 27). A one bar electric heater feels mid century in a working container port.
  Rewording: `In the hut there's a kettle, a fan heater, and a tide table with a birthday ringed. Tonight's list says B. LOAM.`

* **Line 687**: `It's worn flat on the left side. She's been leaning on nobody for years.`
  Rule: "No line that sums up what a scene meant." (`outline.md` line 54) and "Neat symbols get roughened." (`outline.md` line 56). Spells out the symbol right before Noor's dry "It's the levers."
  Rewording: `It's worn flat on the left side, and nowhere else.`

### Chapter 4 (`story/chapter4.ink` and `story/chapter4-asks.ink`)

* **Line 27**: `Piet Sorley danced the other half of Mooring, and he was looking straight at you that night. He teaches ten-year-olds now, on the far side of the river. # chapter: Mooring, his half # scene: piet-classroom # way: Wednesday, four o'clock. School is over. # music: off # until: Go in to the classroom. # aim: Find out what Piet saw that night.`
  Rule: "No line exists only to inform." (`bible.md` line 580). Twenty eight words recapping chapter three's closing lines.
  Rewording: `Piet Sorley's classroom, across the river. He was looking straight at you that night. # chapter: Mooring, his half # scene: piet-classroom # way: Wednesday, four o'clock. School is over. # music: off # until: Go in to the classroom. # aim: Find out what Piet saw that night.`

* **Line 170**: `- Piet: I was counting for you. The band had five notes, round and round, while we waited. I thought you'd want to know how many times.`
  Rule: "Nobody says what both of them can see or already know only so that the player hears it." (`HANDOFF.md` line 142) and `bible.md` line 583. Twenty five words, explaining the Holding's five notes to Berit.
  Rewording: `- Piet: I was counting the band's fives for you. I thought you'd want the number.`

* **Line 235**: `Pell: One minute and fifty seconds. I'm only here for the stopwatch.`
  Rule: "At every moment the player can answer three questions... where am I, who is this, what am I trying to do." (`bible.md` line 566) and "you did omit some context and bridges" (`HANDOFF.md` line 142). Pell speaks in the school hall with no hint of why she was there.
  Rewording: `Pell: One minute and fifty seconds. They borrowed me for the stopwatch.`

* **Line 270**: `Bruno: Shoes off in the hall!`
  Rule: "to make the dialogue simpler I think you did omit some context and bridges, at times it sounds choppy" (`HANDOFF.md` line 142). Cuts straight across Piet's twenty year confession (line 268) into floor practice with no bridge.
  matched in code: listed, not reworded (`play/src/chapter4.js` line 147 matches `/^Shoes off in the hall/`).

* **Line 375**: `Berit: So how do we do your half, on the stage? # aim: Decide how Piet's half of Mooring will be done.`
  Rule: "at times it sounds choppy" (`HANDOFF.md` line 142). Jumps abruptly after Noor's binoculars line (367), or after `piet_asks`.
  matched in code: listed, not reworded (`play/src/chapter4.js` line 139 and `story/check/later.cjs` line 9 match this line).

* **Line 465**: `- Pell: My report's been in my bag for a fortnight, Lome. I was waiting for you to ask.`
  Rule: "Common words, short sentences, no idiom that needs a particular country. A fluent reader of English as a second language never has to guess." (`bible.md` line 571).
  Rewording: `- Pell: My report's been in my bag for two weeks, Lome. I was waiting for you to ask.`

* **Line 475**: `EAR: Four minutes ten. Sixty-one doesn't get you half way.`
  Rule: Spelling consistency ("halfway" is one word everywhere else in the game) and EAR's terse diction (`bible.md` line 384).
  Rewording: `EAR: Four minutes ten. Sixty-one isn't halfway.`

* **Line 488**: `It wasn't the shoes, or the man in row F, or the argument, or Piet. You're running out of other people.`
  Rule: "No line that sums up what a scene meant." (`outline.md` line 54). Recites the four cleared suspects like a checklist.
  Rewording: `You're running out of other people.`

* **Line 544**: `KNEE: You're half way up. Don't stop there.`
  Rule: Spelling consistency ("halfway" is one word in all other chapters).
  Rewording: `KNEE: You're halfway up. Don't stop there.`

* **Line 555**: `BREATH: the light on, and the floor, and no sorry`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Nine words.
  Rewording: `BREATH: just the light, the floor, no sorry`

* **Line 604**: `BREATH: foot, and two, and go, and foot, and two`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Nine words.
  Rewording: `BREATH: foot, two, go, and foot, two`

* **`story/chapter4-asks.ink`, line 8**: `Piet: {I've never seen what comes before me. From the top, or this once more?|Again? I'm all right. I've got my shoes off already.|You can stop when you like. I never know how to.|Again?} # music: off # aim: Answer Piet.`
  Rule: "at times it sounds choppy" (`HANDOFF.md` line 142). Arriving straight off Noor's `"I've got binoculars."` (`chapter4.ink` line 367), the first branch needs a small pivot word.
  Rewording: `Piet: {Well. I've never seen what comes before me. From the top, or this once more?|Again? I'm all right. I've got my shoes off already.|You can stop when you like. I never know how to.|Again?} # music: off # aim: Answer Piet.`

### Chapter 5 (`story/chapter5.ink`)

* **Line 38**: `You work in the basement here, and Sunniva Krall is a midwife, three floors up. She danced Ebb, the fourth part of Inward. # aim: Take the other lift, and find Sunniva.`
  Rule: "No line exists only to inform." (`bible.md` line 580). Twenty three words of pure bio recap.
  Rewording: `Sunniva Krall works three floors above your training room. She danced Ebb. # aim: Take the other lift, and find Sunniva.`

* **Line 60**: `Sunniva: I'd have spilled the tea.`
  Rule: British spelling consistency (`spilt`, though `spilled` is accepted; see section 5).
  Rewording: `Sunniva: I'd have spilt the tea.`

* **Line 235**: `- She puts her hand flat on the wall, and waits. # act: palm-wall # beat`
  Rule: "Narration that repeats the picture is cut." (`bible.md` line 582). Repeats `# act: palm-wall`.
  matched in code: listed, not reworded (`play/src/chapter5.js` line 111 matches `/puts her hand flat on the wall/`).

* **Line 250**: `Sunniva: Next one. You fold up, one arm gets away from you, and you fold again. Then wait. The air comes back by itself. # learn: ebb-two kind=phrase with=sunniva at=lino # aim: Learn the second breath. Fold, one arm up, and close. Then let the breath in slowly.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty three words, four sentences.
  Rewording: `Sunniva: Fold up, let one arm go, and fold again. Then wait for the air. # learn: ebb-two kind=phrase with=sunniva at=lino # aim: Learn the second breath. Fold, one arm up, and close. Then let the breath in slowly.`

* **Line 260**: `Sunniva: Four again. The next bit runs, and there's no room for it in here. I'll see you in the corridor, once she's settled. # act: sunniva-out # aim: Go out to the corridor.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty three words, three sentences.
  Rewording: `Sunniva: Room four again. Meet me in the corridor when she's settled, we need room to run. # act: sunniva-out # aim: Go out to the corridor.`

* **Line 281**: `- Sunniva: Now it's the run, and the jump, and you come down on your hands. I'll show you all of it but the hands.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty three words.
  Rewording: `- Sunniva: Next is the run and jump, down to your hands. I'll show all of it except the landing.`

* **Line 339**: `- She's brought {c05_tin == true:that|a} peppermint tin out with her, in her pocket. It has tape round it, and on the tape it says NO. # act: tin-out # aim: Find out what is in Sunniva's tin.`
  Rule: "the story a little dense to read continuously" (`HANDOFF.md` line 163). Repeats line 149 word for word when `c05_tin` is true.
  Rewording: `- She pulls {c05_tin == true:the taped peppermint tin|a peppermint tin with NO on the tape} from her pocket. # act: tin-out # aim: Find out what is in Sunniva's tin.`

* **Line 345**: `Sunniva: They were strong. My mother had them for her back. I never asked you what else you'd taken, or if you'd eaten.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty two words, three sentences.
  Rewording: `Sunniva: My mother's back pills, strong ones. I never asked what else you'd taken.`

* **Line 404**: `Berit: I need to try Ebb with six people who won't look at me.`
  Rule: "at times it sounds choppy" (`HANDOFF.md` line 142). On the `not saw_wall` path this jumps straight off line 390 ("worse than the knee") with no beat or bridge.
  matched in code: listed, not reworded (`play/src/chapter5.js` line 108 matches `/try Ebb with six people/`).

* **Line 435**: `Berit: Out for five, and in for four. I'll do it behind you, and you'll hear me. When I breathe out, you go low.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty three words, three sentences.
  Rewording: `Berit: Five out, four in, behind you. Go low when you hear me breathe out.`

* **Line 503**: `Odile Rask made Inward. She's eighty-three now, and she can hardly see. # aim: Ask Odile if you are doing it right.`
  Rule: "No line exists only to inform." (`bible.md` line 580). Chapters one and two already established who Odile is and her age.
  Rewording: `Odile is eighty-three now, and can hardly see. # aim: Ask Odile if you are doing it right.`

* **Line 579**: `Berit: It was a pity that you cancelled Inward, Odile. # aim: Ask Odile why she stopped Inward.`
  Rule: "at times it sounds choppy" (`HANDOFF.md` line 142). Pivots abruptly from Sunniva's Ebb showing to opening night.
  matched in code: listed, not reworded (`play/src/chapter5.js` line 88 matches `/Berit: It was a pity/` and `t.aim === 'Ask Odile why she stopped Inward.'`).

* **Line 674**: `HANDS: And then it all comes down on the hands.`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70) and HANDS diction "we" (`bible.md` line 377). Nine words and speaks of "the hands" in the third person.
  Rewording: `HANDS: Then everything comes down on us.`

* **Line 718**: `BREATH: everybody's asleep, and they're all doing it, in and out`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Ten words.
  Rewording: `BREATH: all asleep, all going in and out`

* **Line 762**: `BREATH: up, and up, and now you have to give it back`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Eleven words.
  Rewording: `BREATH: up, up, now give it all back`

### Chapter 6 (`story/chapter6.ink`)

* **Line 28**: `An old woman in a velvet jacket is standing on a wooden box, with her hands under her arms. Six people are drawing her, and she isn't moving at all. # chapter: Reeds # scene: life-class # way: Friday evening, at the evening school, up three flights. # music: off # act: pose # aim: Find out how to talk to Hedda Brill.`
  Rule: "Narration that repeats the picture is cut." (`bible.md` line 582). Thirty words describing `# act: pose`.
  Rewording: `Six people are drawing an old woman on a wooden box. She isn't moving at all. # chapter: Reeds # scene: life-class # way: Friday evening, at the evening school, up three flights. # music: off # act: pose # aim: Find out how to talk to Hedda Brill.`

* **Line 36**: `Hedda Brill danced Reeds, the fifth part of Inward. She was fifty-nine that night, and still being paid for it. # aim: Sit down, and draw Hedda.`
  Rule: "No line exists only to inform." (`bible.md` line 580). Pure bio card.
  Rewording: `Hedda Brill danced Reeds at fifty-nine, still paid for it. # aim: Sit down, and draw Hedda.`

* **Line 92**: `Hedda shares a ground-floor flat with Ruth Ebeling, who wrote the music for Inward. There's white tape across the hall floor, one strip for every step. # scene: brill-hall # way: Round the corner, and in at her street door. # aim: Follow Hedda to the kitchen.`
  Rule: "No line exists only to inform." (`bible.md` line 580). Repeats who Ruth is (told in chapter one) and explains the tape before Hedda's feet show it.
  Rewording: `Hedda lives here with Ruth Ebeling. White tape crosses the hall floor, a strip to a step. # scene: brill-hall # way: Round the corner, and in at her street door. # aim: Follow Hedda to the kitchen.`

* **Line 214**: `Hedda: Oh, I can still be blown about. Anybody can do that. It's the end that I can't do, so I don't do any of it.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty five words, three sentences.
  Rewording: `Hedda: Anyone can be blown about. It's the end I can't do, so I won't touch the rest.`

* **Line 249**: `Ruth: You don't. I saw to that. There's a beat in it, but there isn't a count. The man on the marimba used to cry.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty four words, four sentences.
  Rewording: `Ruth: You don't, there's a beat and no count. The marimba player used to cry.`

* **Line 255**: `Hedda: This time it's both hands, and it throws you out long, and you hang there. Then there's a slow one. I never liked the slow one. # learn: reeds-two kind=phrase with=hedda at=kitchen-floor # aim: Learn the next two. Both hands down, and out long. Wait for it. Then the slow one, and up tall.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty six words, three sentences.
  Rewording: `Hedda: Both hands down, thrown out long, and hang there. Then the slow one I never liked. # learn: reeds-two kind=phrase with=hedda at=kitchen-floor # aim: Learn the next two. Both hands down, and out long. Wait for it. Then the slow one, and up tall.`

* **Line 318**: `Hedda: Now you. The feet, and the last one, and then you put your hand up and keep it there. I'll tell you when it's over. # learn: reeds-three kind=phrase with=hedda at=kitchen-floor # aim: Learn the end. Foot, foot, down, and one hand up. Keep it up till Hedda says that you can stop.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty five words, three sentences.
  Rewording: `Hedda: Now you. The feet, the last wind, then one hand up till I stop you. # learn: reeds-three kind=phrase with=hedda at=kitchen-floor # aim: Learn the end. Foot, foot, down, and one hand up. Keep it up till Hedda says that you can stop.`

* **Line 355**: `Hedda: I had that dress on under my costume, that night. I stood in the corridor and I said, "I hope she doesn't go on." I said it aloud, to a fire extinguisher. # beat`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Thirty two words, three sentences.
  Rewording: `Hedda: I wore it under my costume that night. "I hope she doesn't go on," I told a fire extinguisher. # beat`

* **Line 371**: `Ruth: Rounds. I had five notes, and the band went round and round them, waiting for you. Then I took my hands off. One too soon, I've always thought.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583) and "Nobody says what both of them can see or already know" (`HANDOFF.md` line 142). Twenty eight words, four sentences.
  Rewording: `Ruth: Rounds of those five notes, waiting for you. Then I lifted my hands, one round too soon.`

* **Line 399**: `- Berit: So I wasn't hurt, and I wasn't frightened, and I wasn't lost.`
  Rule: "No line that sums up what a scene meant." (`outline.md` line 54). Recaps the cleared excuses from chapters one to six.
  Rewording: `- Berit: Not hurt, not frightened, not lost.`

* **Line 406**: `Berit: I've got to teach Reeds to six porters on Sunday, at the Weighhouse.`
  Rule: "at times it sounds choppy" (`HANDOFF.md` line 142). Cuts straight from Berit losing her last excuse (lines 399 to 404) into rehearsal scheduling.
  Rewording: `Berit: Well. Sunday's still coming, and six porters need Reeds.`

* **Line 419**: `The porters are on the stage in their socks. Ambrose, Casimir and Ruth have come to watch. Hedda has the only good chair, and she's having a look at them. # scene: weighhouse-stage # way: Sunday afternoon, at the Weighhouse. # music: off # aim: Get the porters ready for Reeds.`
  Rule: "Narration that repeats the picture is cut." (`bible.md` line 582). Thirty words listing who is on screen.
  Rewording: `Ambrose, Casimir and Ruth sit out front. Hedda has the only good chair, sizing up the porters. # scene: weighhouse-stage # way: Sunday afternoon, at the Weighhouse. # music: off # aim: Get the porters ready for Reeds.`

* **Line 516**: `- Berit: And that's not all. Odile never cancelled Inward. She told us ten o'clock the next morning, and she stood here till noon, and nobody came.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty five words, three sentences.
  Rewording: `- Berit: And Odile never cancelled Inward. She called ten the next morning, waited till noon, and nobody came.`

* **Line 522**: `For about four seconds he looks very happy.`
  Rule: "Minutes and seconds belong to Pell, the report and Emeric's log." (`outline.md` line 72).
  Rewording: `For a moment he looks very happy.`

* **Line 596**: `She goes only as far down as she can come up from, five times, with her right hand on the back of the chair. Then she puts the left one up. # act: places-reeds # dance: reeds-restored memory=0.1 at=bare-stage # music: reeds-certain # aim: Watch Hedda dance Reeds.`
  Rule: "Narration that repeats the picture is cut." (`bible.md` line 582). Thirty one words describing `# dance: reeds-restored`.
  Rewording: `Right hand on the chair back, she dips five times, only as far as she can leave. Then the left hand rises. # act: places-reeds # dance: reeds-restored memory=0.1 at=bare-stage # music: reeds-certain # aim: Watch Hedda dance Reeds.`

* **Line 633**: `She nods, and Ruth puts the telephone back in the velvet pocket.`
  Rule: "The game is set in the present day" (`bible.md` line 27). Calling a pocket mobile "the telephone".
  matched in code: listed, not reworded (`play/src/chapter6.js` line 117 matches `/puts the telephone back/`).

* **Line 654**: `Pell: There's something I've wondered about, Lome. You left your bag in the dressing room that night, and I sent it round to you. Did you ever get it?`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583) and "Nobody says what both of them can see or already know" (`HANDOFF.md` line 142). Twenty eight words, three sentences.
  Rewording: `Pell: That bag I sent round from the dressing room, Lome. Did you ever get it?`

* **Line 684**: `A small electric fire, pointed at the box. Somebody has written on it: FOR HEDDA. NOT FOR FEET.`
  Rule: "The game is set in the present day" (`bible.md` line 27) and `bible.md` line 571. "Electric fire" is dated British; line 682 already calls it "the heater".
  Rewording: `A small electric heater, pointed at the box. Somebody has written on it: FOR HEDDA. NOT FOR FEET.`

* **Line 794**: `SPINE: She'd be looked at. She'd have to let them.`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70) and SPINE diction ("Calls itself and her 'one'", `bible.md` line 363). Nine words.
  Rewording: `SPINE: One would have to let them look.`

* **Line 797**: `BREATH: she'd hold it, all the way, and nobody would know`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Ten words.
  Rewording: `BREATH: holding it all the way, nobody knows`

* **Line 800**: `HANDS: She'd have to take that hand out in front of people.`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Eleven words.
  Rewording: `HANDS: That hand, out in front of everyone.`

* **Line 811**: `HANDS: Hedda's pair is next to Ambrose's. It always was.`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Nine words.
  Rewording: `HANDS: Hedda's pair, beside Ambrose's. Always there.`

### Chapter 7 (`story/chapter7.ink`)

* **Line 29**: `Emeric Dahl was the youngest of you. He danced the Holding, which comes last before your solo.`
  Rule: "No line exists only to inform." (`bible.md` line 580). Pure bio card repeating chapter one line 118.
  Rewording: `Emeric Dahl. He danced the Holding, right before your solo.`

* **Line 38**: `Emeric: It lets the water out. There was a motor, but it burned out in October. If I let go now, it all runs back.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583) and British spelling (`burnt`). Twenty four words, three sentences.
  Rewording: `Emeric: Lets the water out. The motor burnt out in October, so if I let go it all runs back.`

* **Line 53**: `- He puts a pin through the wheel, and it stays where it is. # act: wheel-pin`
  Rule: "Narration that repeats the picture is cut." (`bible.md` line 582). Repeats `# act: wheel-pin`.
  Rewording: `- Iron hits iron, and the weight leaves your arms. # act: wheel-pin`

* **Line 69**: `Berit: Pell rang you up about the dance, and you put the telephone down.`
  Rule: "The game is set in the present day" (`bible.md` line 27). "Rang you up" and "put the telephone down" read dated.
  Rewording: `Berit: Pell rang you about the dance, and you put the phone down.`

* **Line 128**: `Emeric: Your right leg goes up, and you run after it, and turn. It's the same as the wheel. Nothing stops until the next thing has started. # learn: holding-go kind=phrase with=emeric at=lock-boards # aim: Learn the first five with Emeric. Leg, run, and turn, with no gap between them.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty six words, three sentences.
  Rewording: `Emeric: Right leg up, run after it, turn. Like the wheel, nothing stops till the next bit starts. # learn: holding-go kind=phrase with=emeric at=lock-boards # aim: Learn the first five with Emeric. Leg, run, and turn, with no gap between them.`

* **Line 171**: `Emeric: Oh. I had four small brothers, and one of them was always asleep on my arm. You learn to whisper, and you learn to get the arm out.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty eight words, three sentences.
  Rewording: `Emeric: Four small brothers, always asleep on my arm. You learn to whisper, and to slide out.`

* **Line 313**: `Emeric: From the bow. You go round with your back flat, as if there was a full glass on it. Then you stand up, once, and you go straight down. # scene: sea-lock # way: Out on the lock again. The wind has dropped. # act: bag-out # learn: holding-round kind=phrase with=emeric at=lock-boards # aim: Go round in the bow with Emeric. Keep space down until you've stood up tall, and then sit.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty nine words, three sentences. Keeps the glass so line 732 still works.
  Rewording: `Emeric: Round from the bow, back flat for a full glass. Up once, then straight down. # scene: sea-lock # way: Out on the lock again. The wind has dropped. # act: bag-out # learn: holding-round kind=phrase with=emeric at=lock-boards # aim: Go round in the bow with Emeric. Keep space down until you've stood up tall, and then sit.`

* **Line 326**: `Emeric: There. It isn't going out any more, and it isn't coming in. The gates do the next bit by themselves, and nobody's allowed to touch anything. # act: gates-open`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty six words, three sentences.
  Rewording: `Emeric: Slack water. The gates open by themselves now, and nobody touches a thing. # act: gates-open`

* **Line 386**: `Pell: You put the telephone down on me.`
  Rule: "The game is set in the present day" (`bible.md` line 27).
  Rewording: `Pell: You put the phone down on me.`

* **Line 397**: `Berit: Pell, that night, when they were waiting for me. Did they stand, or did they sit?`
  Rule: "at times it sounds choppy" (`HANDOFF.md` line 142). Cuts straight across Emeric opening Ambrose's bag of eleven right pattens (line 395) with no bridge.
  Rewording: `Berit: While he counts them, Pell. That night, while you all waited, were they standing or sitting?`

* **Line 418**: `Berit: That's all this is. A leg, a run, a bow, and none of them lets go till the next one's got it. Then you're on the floor, and you stay there.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Thirty one words, three sentences.
  Rewording: `Berit: Leg, run, bow, each caught before the last lets go. Then down on the floor, and stay.`

* **Line 493**: `Emeric: Now I can see under my arm. I can see your left foot, and the hand that isn't holding on. That's all that there is. The rest of you is curtain. # aim: Ask Emeric what he saw.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Thirty one words, four sentences.
  Rewording: `Emeric: Under my arm I see your left foot and your free hand. The rest of you is curtain. # aim: Ask Emeric what he saw.`

* **Line 533**: `Emeric: No. You let go of the curtain, and it swung. After a moment your left foot came out, over the line where the stage starts.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty five words, three sentences.
  Rewording: `Emeric: No, you let go and the curtain swung. Then your left foot came out over the line.`

* **Line 712**: `HANDS: Both of us, for a moment. Then the other one.`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Ten words.
  Rewording: `HANDS: Both on, then let one go.`

* **Line 726**: `BREATH: it's all right, it's slow, there's a lot of it`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Ten words.
  Rewording: `BREATH: all right, slow, plenty of air`

* **Line 732**: `Emeric: You've spilled the glass.`
  Rule: British spelling consistency (`spilt`, see section 5).
  Rewording: `Emeric: You've spilt the glass.`

* **Line 744**: `HANDS: We only wanted to see what the other one was doing.`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Eleven words.
  Rewording: `HANDS: We just checked on each other.`

* **Line 794**: `BREATH: he could just go home, he could sleep at night`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Ten words.
  Rewording: `BREATH: he goes home, sleeps at night`

* **Line 804**: `BREATH: it's on, somebody's paid for it, it's nearly warm`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Nine words.
  Rewording: `BREATH: it's on, paid for, nearly warm`

### Chapter 8 (`story/chapter8.ink`)

* **Line 32**: `All seven of them are here. Ambrose has been nice to Emeric for ten minutes, and Emeric's still on his feet.`
  Rule: "Minutes and seconds belong to Pell, the report and Emeric's log. Everyone else has counts, kettles and tides." (`outline.md` line 72).
  Rewording: `All seven are here. Ambrose has been nice to Emeric since the kettle boiled, and Emeric's still upright.`

* **Line 49**: `Emeric: That's what she did, that night, with her eyes shut. All of it. We were waiting for it, and she was in there doing it.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty five words, three sentences.
  Rewording: `Emeric: All of it, behind that curtain with her eyes shut. We waited while she danced it.`

* **Line 175**: `Odile: You did. I'd got everybody down on the floor for the Holding, and I couldn't think what came next. I came out here to be cross.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583) and Odile's short notes (`bible.md` line 154). Twenty six words, three sentences.
  Rewording: `Odile: I'd got them down for the Holding and didn't know what came next. I came out here to be cross.`

* **Line 183**: `Odile: You did one thing. The next day you did it again, from the beginning, and there was one more. It went on for weeks. He had a lot of hair.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Thirty words, four sentences.
  Rewording: `Odile: One thing, then the same plus one more, for weeks. Casimir had a lot of hair.`

* **Line 246**: `Pell: The printer's on the telephone. Inward, by whom? # act: pell-door # aim: Tell Pell whose name goes in the programme.`
  Rule: "The game is set in the present day" (`bible.md` line 27).
  Rewording: `Pell: The printer's on the phone. Inward, by whom? # act: pell-door # aim: Tell Pell whose name goes in the programme.`

* **Line 265**: `Berit: Yes. On the right, behind the second curtain.`
  Rule: "Nobody says what both of them can see or already know only so that the player hears it." (`HANDOFF.md` line 142). Odile blocked the piece and knows which side Berit stood on.
  Rewording: `Berit: Yes. Behind the second curtain.`

* **Line 334**: `HANDS: One of us goes up, and the other one goes over there. # learn: inward-open kind=add at=bare-stage # aim: Go from the beginning to the end. Open, look at the curtain, and then let go of every key.`
  Rule: "Two never speak back to back unless they disagree." (`bible.md` line 584). Follows `KNEE: I can do that.` (line 331) with no disagreement.
  Rewording: `One hand rises, and the other reaches towards the wing. # learn: inward-open kind=add at=bare-stage # aim: Go from the beginning to the end. Open, look at the curtain, and then let go of every key.`

* **Line 357**: `EAR: One more each time. Then one less each time. I won't say it out loud. # learn: inward kind=add writes=sure_inward most=0.7 at=bare-stage # aim: Dance your whole solo. Go up, one more each time, and then come down again.`
  Rule: "EAR: Diction: numbers first. Dry, small, courteous, no adjectives. Two or three words to a line." (`bible.md` line 384). Fifteen words duplicating the aim tag.
  Rewording: `EAR: Up by one. Down by one. Quietly. # learn: inward kind=add writes=sure_inward most=0.7 at=bare-stage # aim: Dance your whole solo. Go up, one more each time, and then come down again.`

* **Line 450**: `Berit: Sit down, everybody, on the floor or on a chair, and fold up. You've got as far as the Holding. I'd like you to have the next bit.`
  Rule: "About fourteen words where it can be, two short sentences as a rule." (`bible.md` line 583). Twenty eight words, three sentences.
  Rewording: `Berit: Sit down and fold up, floor or chair. You've got the Holding, now take the next bit.`

* **Line 503**: `Your son Emil is on the door tonight, with the programmes. He's fifteen, and he's reading one. # scene: dressing-rooms # way: Down to the dressing rooms, at five to seven. # act: emil-programme # aim: Talk to Emil.`
  Rule: "No line exists only to inform." (`bible.md` line 580) and `bible.md` line 582. Repeats "He's fifteen" from chapter seven line 249.
  Rewording: `Your son Emil is on the door with the programmes, reading one. # scene: dressing-rooms # way: Down to the dressing rooms, at five to seven. # act: emil-programme # aim: Talk to Emil.`

* **Line 707**: `Pell goes round to the desk, on the far side. You keep an eye on the lamp. # act: pell-crosses # beat`
  Rule: "Narration that repeats the picture is cut." (`bible.md` line 582). Repeats `# act: pell-crosses`.
  Rewording: `You keep an eye on the cue lamp until she reaches her desk. # act: pell-crosses # beat`

* **Line 1185**: `Somebody on the telephone says: Yes, Mama. Row F.`
  Rule: "The game is set in the present day" (`bible.md` line 27). Casimir is on his mobile in his dressing room.
  Rewording: `Somebody on a phone says: Yes, Mama. Row F.`

* **Line 1187**: `BREATH: it's so quiet in there, you'd think that somebody was asleep`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Eleven words.
  Rewording: `BREATH: so quiet in there, like someone asleep`

* **Line 1225**: `BREATH: and we'll go on, shall we, and you come when you can`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Twelve words.
  Rewording: `BREATH: we'll go on, come when you can`

* **Line 1241**: `BREATH: not in socks, it's freezing, look on the step`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Nine words.
  Rewording: `BREATH: freezing in socks, look on the step`

* **Line 1265**: `SPINE: I'd like to be seen. There. I've said it.`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Nine words.
  Rewording: `SPINE: I want to be seen. There.`

* **Line 1266**: `BREATH: and all those faces, and nobody to be behind`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Nine words.
  Rewording: `BREATH: all those faces, nobody to stand behind`

* **Line 1268**: `BREATH: a light, and we'd know, and we could breathe`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Nine words.
  Rewording: `BREATH: just a light, and we can breathe`

* **Line 1327**: `HANDS: From the fold. We'll remember when we get there.`
  Rule: "On the set, a remark by a voice is eight words or fewer." (`outline.md` line 70). Nine words.
  Rewording: `HANDS: From the fold. We'll know it.`

## 3. Density per chapter, and what to thin first

1. **Chapter 1**: Medium to high density (about 2,620 words on a typical path, 11.3 words a line); thin first `commission`, lines 76 to 100 (13 unbroken lines and 131 words where Pell hands over facts both already know).
2. **Chapter 2**: Light to medium density (about 1,505 words on a typical path, brisk in the studio and square, heavier on the bench); thin first `bench`, lines 284 to 332 (23 unbroken lines and 281 words with no choice).
3. **Chapter 3**: Light to medium overall (about 1,500 words on a typical path), but heavy in the cab; thin first `cab` (`swing`), lines 202 to 253 (26 unbroken lines and 291 words between choices, with Noor's longest speeches).
4. **Chapter 4**: Lightest of the eight (about 1,430 words on a typical path, crisp comic pace); thin first `hall`, lines 233 to 270 (20 unbroken lines and 251 words of talk after the tug of war before any floor work).
5. **Chapter 5**: Medium density (about 1,880 words on a typical path, broken up well by bells and rounds); thin first `corridor`, lines 335 to 385 (25 lines and 282 words across the knee and peppermint tin confession, with only one tap to open the tin).
6. **Chapter 6**: Densest of the eight (about 2,350 words on a typical path, 1,163 in the kitchen alone, and the longest speeches in the game); thin first `at_the_table`, lines 343 to 409 (five 25 to 38 word speeches packing the dress, the 125 rounds, the cue and the gas bill into one stretch).
7. **Chapter 7**: High density (about 2,296 words on a typical path, 11.3 words a line, long explanations in the cabin and wing); thin first `stage_`, lines 384 to 422 (19 unbroken lines and 218 words of arrivals, pattens, report checking and instructions before the porters move).
8. **Chapter 8**: Long but airy (about 2,340 words on a typical path, lowest average at 9.5 words a line, well paced once the night begins); thin first `who_says`, lines 47 to 109 (31 unbroken lines and 292 words without a choice while the cast works through the confession, the sum and the Flood).

## 4. Lines I would not change, and why

1. **`story/chapter1.ink`, line 557** (`Ambrose: Ten minutes, I stood and looked at those shoes telling you to go.`): Uses minutes outside Pell, the report and Emeric's log, but `outline.md` line 72 explicitly allows Ambrose's ten minutes because his memory is wrong.
2. **`story/chapter1.ink`, lines 271 and 273** (`SPINE: Five, after one has stood still for two...` followed by `BREATH: no, the five came first...`): Two body voices speak back to back, which `bible.md` line 584 permits when they disagree; their clash sets up the shop puzzle. (Only BREATH's past tense on 273 needs mending.)
3. **`story/chapter1.ink`, lines 748, 752 and 760** (`EAR: Drips...` / `EAR: I don't do how long...` / `EAR: The little one went up...`): Longer than EAR's usual two or three words and uses "big" and "little", against `bible.md` line 384, but EAR is introducing itself for the first time, and "little one" and "big one" pay off in chapters seven (line 507) and eight (line 1095).
4. **`story/chapter2.ink`, line 86** (`- Casimir: I put Herring into Shoal, the one I'm famous for. It's been twelve in eleven countries.`): Tells Berit something she already knows about Shoal, against `HANDOFF.md` line 142, but bragging about his fame is pure Casimir vanity rather than writer exposition.
5. **`story/chapter2.ink`, line 530** (`Casimir: It's beautiful. I'd hoped that it would be worse.`): Uses "beautiful" and praises a showing (`outline.md` lines 62 and 73), but it is spoken by Casimir about an empty lit stage rather than by narration about a body, and the second sentence dryly undercuts it.
6. **`story/chapter3.ink`, line 97** (`Noor: And then Piet sits down with his arms round his head. He gets up, he runs, he jumps, and he lands on one leg like a stork.`): Twenty seven words describing Piet's steps to Berit, who already watched them, but Noor remembering Piet's part while forgetting her own is her chapter's core distortion (`bible.md` line 248).
7. **`story/chapter4.ink`, lines 52 and 130** (`* [Look at what Piet has drawn on the blackboard. # at: blackboard]` and `One good china egg cup, with chalk in it.`): A blackboard and chalk can read slightly period against `bible.md` line 27, but the same rule allows old things kept in old buildings, the chalk egg cup is a core bible object (`bible.md` line 264), and the classroom picture is fixed (`HANDOFF.md` line 49).
8. **`story/chapter4.ink`, line 182** (`Piet: Not fives. It was one, and then one, two. I thought, she's starting again. She keeps on starting again.`): Four sentences in one speech against `bible.md` line 583, but Piet's habit is flustered over explaining (`outline.md` line 85) and the rhythm echoes Berit's additive count.
9. **`story/chapter5.ink`, line 449** (`- Berit: Five, six, seven, eight.`): Ebb is counted in nines, not eights, yet `HANDOFF.md` line 142 explicitly requires dancers to count people in with "five, six, seven, eight", whatever the phrase's own length. The same holds for `chapter6.ink` line 452 and `chapter7.ink` line 432.
10. **`story/chapter7.ink`, line 265** (`SPINE: I wrote it. I packed the bag, and I put my hair up.`): SPINE drops "one" and uses "I", against its usual voice, because `bible.md` line 366 explicitly calls for SPINE to say "I" when the letter comes out of the bag.
11. **`story/chapter8.ink`, line 306** (`KNEE: You said I did. That night, to Pell, at the tram stop.`): Twelve words against `bible.md` line 356 ("Rarely more than eight words at a time"), but this is KNEE's one confession, and "to Pell" supplies a concrete fact never stated on screen before.
12. **`story/chapter8.ink`, line 1091** (`BREATH: And out. # by: halfway-home`): Breaks `bible.md` line 370 ("No capital, no final full stop.") on purpose: on the final line of the game, BREATH finishes a sentence at last.

## 5. What I was not sure of

* **"Telephone" versus "phone" across the game**: `bible.md` line 27 itself writes "mobile telephones" and "Casimir's desk telephone", so "telephone" may be an intentional dry narrator preference. I flagged it where a mobile goes into a pocket (`chapter6.ink` lines 623 and 633) or rings outdoors on a bench (`chapter2.ink` line 347), and lightly on calls in chapters one, seven and eight (`chapter1.ink` line 118, `chapter7.ink` lines 69 and 386, `chapter8.ink` lines 246 and 1185); a house call on whether "telephone" stays for landlines would settle all of them at once.
* **British verb endings (`-ed` versus `-t`)**: `chapter1.ink` line 1038 (`spelled`), `chapter5.ink` line 60 and `chapter7.ink` line 732 (`spilled`), and `chapter7.ink` line 38 (`burned`) are valid in modern British English alongside `spelt`, `spilt` and `burnt`, and `learned` is used throughout all eight chapters. I noted them lightly in section 2, unsure whether house style wants `-t` or accepts `-ed`.
* **Chapter one's cassette tape (`chapter1.ink` lines 284 to 315) and video camera (line 88)**: Twenty years before 2026 is 2006. A video camera fits 2006, while recording a football match on audio cassette over a rehearsal tape feels older, though `bible.md` line 27 allows old things people kept and `bible.md` line 84 makes the tape central to Ambrose's shop.
* **First mention introductions in dialogue (`chapter1.ink` lines 76, 88, 118, 275 and 445)**: There is a tension between `bible.md` line 567 ("The first time a name appears, the same passage says who that person is to Berit") and `HANDOFF.md` line 142 ("Nobody says what both of them can see or already know only so that the player hears it"). My rewordings try to carry the role sideways, but some plain reminders may still help a first time player keep the cast straight.
* **SPINE returning to "One" at `chapter8.ink` line 283**: After using "I" in `chapter7.ink` line 265, SPINE reverts to `"One is alone. One has been looking forward to it."` at `chapter8.ink` line 283, then switches back to `"me"` and `"I"` nine lines later at line 292 and keeps `"I"` to the end (lines 393, 1089, 1265 and 1300). That may be a deliberate last try at formality before the solo unbends it, or a small slip.
* **Back to back voices at `chapter2.ink` lines 560 and 562**: `KNEE: Draughty.` is followed straight by `EAR: Thirteen.` If EAR is contradicting KNEE (not a draught, it is the thirteenth count), it obeys `bible.md` line 584; if not, it breaks it.
* **Voice barks over eight words in chapters two to eight**: `story/check/rules.cjs` line 58 enforces the eight word bark cap (`outline.md` line 70) on chapter one only (zero over eight words there), while `later.cjs` does not check it and chapters two to eight have twenty one voice barks of nine to twelve words. I listed them in section 2, unsure whether the cap was intentionally relaxed after chapter one or merely unchecked.
* **British vocabulary for second language readers**: `bible.md` line 571 asks for British tone and dry restraint while avoiding "idiom that needs a particular country". I flagged `"biro"` (`chapter6.ink` line 686) and `"fortnight"` (`chapter4.ink` line 465), and left `"lino"`, `"jumper"`, `"nought"`, `"supper"`, `"Oi"` and `"a man at the bank"` (`chapter1.ink` line 571) alone, unsure where the developer draws the line.
* **Simile caps in chapters five and six**: `outline.md` line 53 caps similes at six in a room chapter. Chapter five has ten `"like"` or `"as if"` comparisons and chapter six has seven, though several are ordinary idioms (`"It looks as if it hurts"`, `"as if there was a chair"`) rather than literary similes.
* **Continuity items outside wording rules**: While reading I also saw `chapter8.ink` line 1036's `# way:` time tag (`ten past nine` after a fifty one minute piece starting at half past seven, already noted for G29) and `"doing the dishes"` (`chapter1.ink` line 702) beside `"washing up"` (`chapter3.ink` line 525). I left both out of the rewordings because they sit outside the text rules.
