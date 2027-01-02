// MARKING
// Chapter 6: Reeds
//
// It follows chapter5.ink and is written to be included after it, in marking.ink. The state it reads and writes is in
// state.ink, which only chapter1.ink includes. To run this chapter by itself compile chapter6-alone.ink.
// Variables starting with c06_ matter only inside this chapter.
//
// The dance is frames 2933 to 3247 of motion/motion.json: thirty-five pulses, and the wind comes on 1, 5, 9, 16 and 27.
// The pulses, the moves, what each learning place asks for and what each dance id shows are in design/chapter6/plan.md.
//
// "NEW:" in a comment names something the line under it needs that no earlier chapter has.
// KNEE does not speak in this chapter at all, and nobody remarks on it.
// Nobody says that the shaking is beautiful, that it is part of the dance, or that the beat cures it. Hedda would have them put out.
// The bark_ functions at the end hold what is said in passing. Nothing in them may be needed.

VAR c06_objects = 0
VAR c06_dress = false
VAR c06_tops = 0
// Where the chapter has got to, for the doors: "class", "hall", "kitchen", "things", "learn", "talk", "stage", "asks", "tell", "decide", "end"
VAR c06_stage = "class"

-> life_class ->

// ------------------------------------------------------------------
=== life_class ===

// NEW: scene life-class, and act pose. Hedda is on the box from the first frame, near and whole, with six people drawing her
An old woman in a velvet jacket is standing on a wooden box, with her arms folded. Six people are drawing her, and she isn't moving at all. # chapter: Reeds # scene: life-class # way: Friday evening, at the evening school, up three flights. # music: off # act: pose # until: Go in at the lit door. # aim: Find out how to talk to Hedda Brill.

Hedda: Come away from the door, Berit. They're meant to be looking at me.

Berit: Hello, Hedda. Pell told me that you were here on Fridays. I thought you taught.

Hedda: I'm the model. They pay me to keep still. Take a board and sit down, or you'll put them off.

Hedda Brill danced Reeds, the fifth part of Inward. She was fifty-nine that night, and still being paid for it. # aim: Sit down, and draw Hedda.

Mags: Is that you, Berit? Sit by me, love.

Berit: Mags! What are you doing here?

Mags: Fridays. It was this or Italian.

* [Sit down next to Mags, and take a pencil. # at: empty-easel # do: sit]

- Mags: Start anywhere. She'll tell you it's wrong.

// NEW: the pencil on the paper, as the finger picture of the tram was: one held key, and a few lines come
* [Draw her face. # at: empty-easel # do: hold]
    You draw a nose. It's a very good nose, and it isn't hers.
    Hedda: I can hear that it's wrong.
* [Draw her hands. # at: empty-easel # do: hold]
    You look for her hands, and you only find one. It's lying on her sleeve. She's got the other one shut away under her arm, so you draw the jacket instead.

// The painted sleeve does move, from when Berit sits down: trembles6 in play/src/chapter6-sets.js
- HANDS: Her left sleeve's moving. Only the sleeve.

Hedda: You've stopped drawing, Berit. It's Parkinson's. You can draw it, or you can stop looking at it.

* [I'm drawing it. # say]
* [How do you keep so still? # say]
    Hedda: I don't. I put the bad hand away. The rest of me is jacket.

- Hedda: Nobody here ever draws the shaking. They leave it out, to be kind.

// NEW: act off-box. She gets down by herself, and goes along the easels, pointing at each drawing with her chin
Mags: That's half past nine, everybody. # act: off-box # beat # aim: Get Hedda to talk about Reeds.

Hedda: Berit's is all wrong, and it isn't kind. It's quite like me.

Mags has drawn the left sleeve four times, one on top of the other. # object: mags-drawing

Mags: I couldn't get it to stay put.

Hedda looks at that one for longer than she looked at yours. # beat

Berit: I've come about Reeds.

Hedda: I know. Sunniva rang me. She asked me everything twice.

Hedda: You can walk me home. Don't take my arm, and don't tell me I'm marvellous.

Berit: I wouldn't dare.

* [Go out with her. # at: class-door]

- -> brill_hall

// ------------------------------------------------------------------
=== brill_hall ===
~ c06_stage = "hall"

// NEW: scene brill-hall. Hedda is a few steps in front, on the tape
Hedda shares a ground-floor flat with Ruth Ebeling, who wrote the music for Inward. There's white tape across the hall floor, one strip for every step. # scene: brill-hall # way: Round the corner, and in at her street door. # aim: Follow Hedda to the kitchen.

// NEW: act over-tape. She goes over strip after strip, briskly, as far as the middle of the hall
Hedda: Mind the tape. I only walk on it to please Ruth. # act: over-tape

// NEW: act freeze. Her feet stop dead and the rest of her is still going, a little
Halfway along the hall the floor's still wet. The tape stops there, and so does she. # act: freeze # beat

Berit: Is this to please her, too?

Hedda: My feet are stuck. Don't push me, and don't say "come on".

Berit: I teach people not to. I'll count you in.

Hedda: I've been counted in all my life. I want a line to step over. There were four more of them this morning. # aim: Give Hedda something to step over.

Ruth: I washed the floor!

Hedda: That's Ruth. She's washed away my kitchen. The tape's on the nail, by the coats.

// NEW: act tape-down. The roll hangs on a nail by the coats
* [Put down four new strips of tape, a step apart. # at: tape-gap # do: hold]

- HANDS: Four. As far apart as her steps, not ours. # act: tape-down

Hedda: Now step over them with me. I'll go when you go. Ruth! Make a noise!

// NEW: act table-knock, unseen
In the kitchen Ruth starts to knock on something, very evenly. # act: table-knock # music: table-keys

// NEW: the feet alone. Space up is a foot in the air, space down is a foot on the floor
Berit: Me first, then. On Ruth's beat. # learn: reeds-tape kind=phrase with=hedda at=hall-tape # aim: Step over the tape next to Hedda. Let go of space, and a foot comes up. Hold it, and the foot goes down.

+ [Go on. # learned]

- Hedda: There. You needn't look so pleased with yourself. # music: off # aim: Go in to the kitchen.

Berit: I was looking at your foot.

* [Go in. # at: kitchen-door]

- -> brill_kitchen

// ------------------------------------------------------------------
=== brill_kitchen ===
~ c06_stage = "kitchen"

// NEW: scene brill-kitchen. Ruth is at the table
Ruth: She'll have told you that I don't play any more. I don't. # scene: brill-kitchen # way: In at the kitchen door. # aim: Get Hedda to show you Reeds.

Berit: I heard you, just now.

Ruth: That was a table. And there's no tune in it, if you've come for a tune.

She has drawn a row of piano keys along the kitchen table, in ink, and she plays them from the wrong side. The real piano has been turned to face the wall.

// NEW: act pill-alarm. A telephone in the pocket of the velvet jacket. Ruth holds out a tablet and a glass
Hedda's jacket starts to ring. # act: pill-alarm

Hedda: Ten o'clock. That's my tablet. Give it half an hour. Look at what you like, and don't admire anything. # aim: Look at two things while Hedda's tablet starts to work.
~ c06_stage = "things"

-> things

= things
{ c06_objects >= 2: -> working }

* [Look at the cup on the shelf. # at: two-handled-cup]
    -> cup
* [Look in the silver case. # at: cigarette-case]
    -> case_
* [Look at the dress by the door. # at: solo-costume]
    -> dress

= cup
It's a cup with two handles, right at the front of the shelf. Somebody wants it to be seen. # object: two-handled-cup

Hedda: That was a present from the hospital. I'd sooner drink out of my shoe.

Ruth: I like it. It's warm on both sides. # aim: Look at one more thing.
~ c06_objects++
-> things

= case_
It's a cigarette case with one cigarette in it. The paper has gone brown. # object: cigarette-case

Hedda: That was for after the show.

Berit: It's twenty years old.

Hedda: Well, we never finished, did we? # aim: Look at one more thing.
~ saw_cigarette = true
~ c06_objects++
-> things

= dress
It's grey, and very plain. You had one just like it, for your solo. This one's too long for you. # object: solo-costume

SPINE: One was told that there was only one. # aim: Look at one more thing.
~ c06_dress = true
~ c06_objects++
-> things

= working
~ c06_stage = "learn"

// NEW: act hedda-middle
Half an hour goes by, and nobody drinks the tea.

Hedda: That's better. You want Reeds, so stand over there and watch. # act: hedda-middle # aim: Watch Hedda do Reeds.

* [Watch Reeds. # at: kitchen-watch]

// NEW: dance reeds-warped. She stands as she stood on the box, and that is all
- She stands there with her arms folded, and she doesn't move. # dance: reeds-warped memory=0.1 at=kitchen-floor

Berit: That's what you do on the box.

Hedda: And that's all that anybody's getting. # aim: Find out what has happened to the rest of Reeds.

Berit: But you were blown about in it, five times. I used to stand at the side and feel cold.

Hedda: Oh, I can still be blown about. Anybody can. It's the end that I can't do, so I don't do any of it.

Ruth: It wasn't wind. It was water.

Hedda: It was wind.

Ruth: I wrote the tide coming in, Hedda.

Hedda: You wrote it, and I stood in it. It was wind. # beat

* [When it gets to you, Hedda, what moves first? # say]

- Hedda opens her mouth, and shuts it again. # beat

Hedda: My head. My head goes, and there's always one foot that stays exactly where it is.

Berit: Show me that. Never mind about the end.

Hedda: No. If I start it, I'll have to finish it. # aim: Find out how Reeds begins.

Ruth: I can tell you how long it is. What it is, you'd have to ask her.

Hedda: Don't.

* [Then I'll try things, Hedda, and you tell me when I'm wrong. # say]

- Hedda: Oh, I can do that. How did Sunniva leave you?

Berit: On my feet, with my arms open.

// NEW: kind=find. Ruth taps four on the table, and Berit looks for what comes next (play/src/chapter6-find.js). What is said in it is in bark_brill_kitchen, under find-one, find-two and find-three
Ruth: Start from there, then. It's four. Listen. # learn: find-one kind=find with=hedda at=kitchen-floor # aim: Find out what comes next. Ruth is tapping how long it is.

+ [Go on. # learned]

- Berit: One hand goes down, and it turns me round. So then it must be the other hand, and up. # aim: Learn the first two winds.

Ruth: That's another four.

// NEW: pulses 1 to 8. The wind is seen and heard coming, passes Hedda, and gets to Berit
Hedda: Now do it properly. Wait till the wind gets to you. Don't go to meet it. # learn: reeds-one kind=phrase with=hedda at=kitchen-floor # aim: Keep a foot on the floor with space. When the wind gets to you, go down with it, and then come up.

+ [Go on. # learned]

- Berit: How do I know when the next one's coming? # aim: Find out when the next wind comes.

Ruth: You don't. I saw to that. There's a beat in it, but there isn't a count. The man on the marimba used to cry.

// NEW: act table-play. She plays the inked keys, and rings come in every cup on the table
She plays the table with two fingers. In all the cups, the tea starts to shiver. # act: table-play # music: table-keys

Ruth: You see? Water.

Hedda: It does that if you blow on it.

Ruth: The next one's longer. It's seven. # learn: find-two kind=find with=hedda at=kitchen-floor # aim: Find the third wind. Ruth is tapping seven.

+ [Go on. # learned]

- Berit: Both hands, and it throws me out long, and I hang there. # aim: Find out what comes after that.

Ruth: And after that there's a slow one. She never liked the slow one.

Berit: It must go over my front leg. There's nowhere else to go from here.

// NEW: pulses 5 to 22. It starts from the second wind, which she knows
Hedda: Nobody likes the slow one. It gives people time to look at you. # learn: reeds-two kind=phrase with=hedda at=kitchen-floor # aim: Learn the next two. Both hands down, and out long. Wait for it. Then the slow one, and up tall.

+ [Go on. # learned]

- EAR: That's four. # aim: Find out how Reeds ends.

// NEW: act right-hand. The right hand has come out by itself, and beats time on the edge of the table
Hedda has gone to lean on the table. Her right hand's out, and it's beating time on the edge. # act: right-hand # beat

Berit: And then there's one more.

Ruth: There's a bit before it. It's only four.

// She stays at the table for this one, and her right hand goes on beating time there
Hedda: It's a silly bit. You won't get it. # learn: find-three kind=find with=hedda at=kitchen-floor # aim: Find the silly bit. Ruth is tapping four.

+ [Go on. # learned]

- Berit: But that's the tape! You showed me that in the hall. # aim: Find out how Reeds ends.

Hedda: I did not.

Berit: The tape's still on the floor. A foot up, and over, and down, and then the other one. You do it all the way in from the street.

Hedda: That's from the physiotherapist.

Ruth: That's from me. It's the tide. It comes in under you, and it lifts your feet. # beat

Berit: My head never moved, that time. So that one's water, and the other four were wind.

Ruth: Thank you.

Hedda: Four to one.

Berit: And the last one's both at once, isn't it?

They both nod, and then they both look sorry that they did. # beat

Berit: What comes after the last one?

Hedda: You come up with one hand in the air, and it stays there, and nothing moves. That's why Reeds was mine. I was the only one who could stop.

Berit: Show me.

Hedda: No.

* [I won't be kind about it. # say]
    Hedda: No. I've seen your drawing. All right.
* [Then how do I teach it to anybody? # say]
    Hedda: That's blackmail.
    Berit: It's a question.

// NEW: act left-hand. It is quite still for as long as the line stays
- She takes her left hand out, and puts it up beside her head. It's quite still. Ruth looks at the clock. # act: left-hand # music: off # beat

// NEW: act left-hand-shakes. Small, and only the hand. Never the player's doing
Then it starts to shake. # act: left-hand-shakes # beat

Ruth: Eleven seconds.

Hedda: It was fourteen in the summer. If you tell me that it looks like a reed, I'll have you put out.

Berit: It looks like a hand.

// NEW: act hand-away
Hedda: Thank you. # act: hand-away

// NEW: pulses 19 to 35. The steps of the hall, the last wind, and the hand, which stays up till Hedda says
Hedda: Now you. The feet, and the last one, and then you put your hand up and keep it there. I'll tell you when it's over. # learn: reeds-three kind=phrase with=hedda at=kitchen-floor # aim: Learn the end. Foot, foot, down, and one hand up. Keep it up till Hedda says that you can stop.

+ [Go on. # learned]

- Hedda: Put it down now. You could have stopped a while ago. I was looking. # aim: none

Berit: My arm's shaking.

Hedda: So it is. # beat

// NEW: pulses 1 to 35 at the dance's own speed, with Ruth at the table
Ruth: All of it, then. I've got two fingers that still do as they're told. # learn: reeds kind=phrase writes=sure_reeds most=0.7 with=hedda at=kitchen-floor # aim: Dance all of Reeds for Hedda, at its own speed. Five winds, and then your hand.

+ [Go on. # learned]
~ c06_stage = "talk"

- Hedda: You've gone red. Sit down, before you fall on the piano. # aim: Sit down at the table with them. # music: off

* [Sit down at the table. # at: kitchen-chair # do: sit]

- -> at_the_table

// ------------------------------------------------------------------
=== at_the_table ===

{ c06_dress:
    Berit: Why have you got the dress for my solo behind your door? # aim: Ask Hedda about the dress.
- else:
    Berit: There's a grey dress by the door. I had one just like it, for my solo. # aim: Ask Hedda about the dress.
}

Hedda: Yours was the second one. That's the first. Look how long it is. # act: look-dress

Berit: It's your size.

Hedda: It was going to be my solo. Then Odile gave it to you.

Berit: Nobody ever told me that.

Hedda: Nobody told me, either. I read it on the notice board.

Hedda: I had that dress on under my costume, that night. I said, "I hope she doesn't go on." Aloud, in the corridor, to a fire extinguisher. # beat

Berit: And then I didn't.

Hedda: And then you didn't. I've wished for a great many things, and that's the only one I ever got.

Ruth: She's rather proud of it. # aim: Ask them how long they waited for you.

* [How long did you all wait for me, that night? # say]

- Hedda: As long as a cigarette.

{ saw_cigarette:
    Ruth: You never lit it. It's still in that silver case.
- else:
    Ruth: You had one ready for after the show, and you never lit it. It's still in your silver case.
}

Hedda: I know how long one takes.

Ruth: It was a hundred and twenty-five times.

Berit: A hundred and twenty-five what?

Ruth: Rounds. I had five notes, and the band went round and round them, waiting for you. Then I took my hands off. One too soon, I've always thought.

Berit: It wouldn't have helped. I wasn't on your fives. I was lost somewhere else.

Ruth: You weren't lost.

Berit: I was lost again the other week, in front of the porters.

Ruth: Then sit there, and listen.

// NEW: act table-five. Her own foot settles it. Ruth taps five, and then five with the fourth left out, round and round. Berit's foot slides forward on the one that is missing
She plays her five notes on the table, round and round. Then she leaves one out, and your foot goes feeling about for it. # act: table-five # beat

Ruth: That's lost. The foot goes and looks. # beat

Ruth: I was watching the bottom of your curtain, that night, because your foot was my cue. Nothing came out to look.

BREATH: and the panting, that was afterwards, that was outside, in the rain

* [Piet saw my lips moving. One, and then one, two. How far does my solo go? # say]

// NEW: act bill. Ruth turns over a gas bill and writes on it, slowly, with her good fingers
- Ruth: Up, and up. One. Then one, two. Then one, two, three. # act: bill

She writes the numbers on the back of the gas bill, up to twenty-five, and down again to one. # object: gas-bill

* [Add it all up. # voice: EAR # at: gas-bill # do: hold]
    ~ heed_ear++
    ~ sum_done = true
    EAR: Six hundred and twenty-five.
    EAR: A hundred and twenty-five fives. Also six hundred and twenty-five.
    You add it up again, and it's still the same. You don't say anything about it. # beat
* [Fold it up, and put it in your pocket. # at: bill-pocket # do: stand]
    Ruth: Keep it. It's only the gas. # beat

- Berit: So I wasn't lost. That was the last excuse I had.

Hedda: Then you didn't want to go on. People don't, you know. It's allowed.
~ theory = "left"

SPINE: One would rather have had the knee. # beat

Berit: I've got to teach Reeds to six porters on Sunday, at the Weighhouse.

Hedda: I'll come. I'll want a chair, and nobody's to be polite. # aim: Go home, and get the porters for Sunday.

* [Say goodnight, and mind the tape. # at: kitchen-out]

- -> sunday

// ------------------------------------------------------------------
=== sunday ===
~ c06_stage = "stage"

// NEW: Hedda and Ruth on two chairs at the front corner of the stage. Casimir against the wall with his coat on, Ambrose with his pairs, Pell at the desk: all there from the first frame
The porters are on the stage in their socks. Ambrose, Casimir and Ruth have come to watch. Hedda has the chair that's nearest to the porters, and she's having a look at them. # scene: weighhouse-stage # way: Sunday afternoon, at the Weighhouse. # music: off # aim: Get the porters ready for Reeds.

Mags: You never told us that you were a dancer.

Hedda: You never asked. You asked me if I was warm enough.

Hedda: Which one of you is frightened?

Oskar: I am.

Hedda: What of?

Oskar: You, mostly.

Hedda: Good. Stand where I can see you. # beat

Berit: This one's called Reeds. A wind comes, five times. Your head goes, and one foot stays. At the end you put a hand up, and keep it up till Hedda says.

Wen: What do we count?

Berit: We don't. You watch me. When I go, you go.

Wen puts the pencil away. It takes a moment to find a pocket for it.

* [Stand close together, like reeds. # say]
    Mags: I've driven buses like this.
* [Stand an arm's length apart. # say]
    Oskar: Whose arm?

// NEW: act reeds-places. They walk to where they stand, round her and a little behind, with her in the middle
- Berit: I'll count you in. After that it's weather. # act: reeds-places

// NEW: pulses 1 to 35. Six people go when she goes, smaller, and a shade late
Berit: Five, six, seven, eight. # learn: reeds-six kind=phrase writes=sure_reeds most=0.9 with=wen at=bare-stage # aim: Dance Reeds for the porters. They go when you go. Keep your hand up till Hedda says.

+ [Go on. # learned]

- Hedda: You can all put your hands down. It's been over for some time. # aim: none

Oskar: My hand was shaking.

Hedda: So was everybody's. I looked. # beat

Wen: It comes after four, and four, and seven, and eleven. I'm sorry. I couldn't help it.
-> pell_asks_reeds

// ------------------------------------------------------------------
// Pell asks what Pell asked in chapter two, and again after every run
=== pell_asks_reeds ===
~ c06_stage = "asks"
Pell: {From the top, Lome? Or Reeds once more?|Again? From the top, or Reeds?|I've got the stage till six. From the top, or Reeds?|From the top, or Reeds?} # music: off # aim: Answer Pell.

+ [From the top. # say]
    Hedda: {All of it? Then somebody bring me a cushion.|I've got my cushion.} # learn: reeds-top kind=top with=wen at=bare-stage # aim: Dance all of it, from the beginning to the end of Reeds.
    ++ [Go on. # learned]
    ~ c06_tops++
    { c06_tops:
    - 1: Hedda: I didn't know that there was so much of it before me. # aim: none
        Berit: You were in it. You were next to Ambrose.
        Hedda: I had my eyes shut. He breathes through his mouth.
    - 2: Ruth: You're lighter than the last time. I can hear it from here. # aim: none
    }
+ [Reeds once more. # say]
    Hedda: {Big one, bend your knees.|Better. I nearly looked at somebody else.} # learn: reeds-again kind=phrase writes=sure_reeds most=0.9 with=wen at=bare-stage # aim: Dance Reeds once more, with the porters round you.
    ++ [Go on. # learned]
+ [{Reeds, by heart.|Reeds once more, by heart.} # say]
    Ruth: {Good. Don't think about it. Just go.|Just go.} # learn: reeds-heart kind=heart with=wen at=bare-stage # aim: Dance Reeds by heart. Hold space, and watch.
    ++ [Go on. # learned]
+ {c06_tops > 0} [All of it, by heart. # say]
    Pell: {I'll put the book down, then.|The book's down.} # learn: reeds-top-heart kind=heart with=wen at=bare-stage # aim: Dance all of it by heart. Hold space, and watch.
    ++ [Go on. # learned]
+ [That'll do. Tea. # say]
    -> tea

- -> pell_asks_reeds

// ------------------------------------------------------------------
=== tea ===
~ c06_stage = "tell"

// NEW: act tea. They walk to the desk, where the cups are. Casimir comes away from the wall
Pell pours. Casimir and Ambrose have come over for theirs, and this is as many people as you're going to get. # act: tea # aim: Tell them what you found out at the hospital.

* [There was never anything wrong with my knee. # say]
    ~ confession = "plain"
    Casimir: That's nice. Is there any sugar?
    Berit: Casimir. There was nothing wrong with it that night, either.
* [I've got some bad news. I'm perfectly healthy. # say]
    ~ confession = "joke"
    Mags is the only one who laughs, and she knew already.
    Berit: It's about my knee. There was never anything wrong with it. Not that night, either.
* [Drink your tea, and wait till somebody asks. # at: tea-cup # do: hold]
    ~ confession = "late"
    Mags: Haven't you told them about your knee yet?
    Casimir: What about her knee?
    Berit: There's nothing wrong with it. There never was. Not that night, either.

- Berit: And that's not all. Odile never cancelled Inward. She told us ten o'clock the next morning, and she stood here till noon, and nobody came.

Ambrose: I was up at six that day. I sat beside the telephone with my shoes on. # beat

Ambrose: So she wasn't cross with us.

For about four seconds he looks very happy.

Casimir: One moment. If it wasn't the knee, then it was me. It was what I told you about row F.

Berit: It wasn't row F, Casimir. It wasn't any of you.

Casimir: I've talked about row F on television. I cried. I've done it twice.

Berit: I'm sorry.

Casimir: For twenty years I've been the man who frightened Berit Lome. What am I now?

Hedda: An acquaintance. # beat

Casimir: I was asking Berit. Who says that it wasn't me, Berit? Who says what's right in here? You?

You open your mouth to tell him, and there's nothing in it. # beat

// NEW: act casimir-goes. Across the stage and out through the lobby door, in sight all the way, and forwards
He puts down his cup and goes. For once he doesn't do it backwards. # act: casimir-goes # beat

-> reeds_decision

// ------------------------------------------------------------------
=== reeds_decision ===
~ c06_stage = "decide"

Hedda: He's very rude, but it's a good question. Who does say? # aim: Decide how Reeds will be done on the stage.

Berit: I don't know.

Hedda: Then I will. I'll stand there with my hands put away, and that's all they get. Write that down, Pell.

// NEW: act pencil-ready. Pell holds the pencil over the paper, quite still, until Lome is said
Pell has a pencil ready, and doesn't write anything. # act: pencil-ready # beat

Hedda: What are you waiting for?

Pell: Lome. # try: reeds

* [Restore it. Hedda dances it, as far down as she can go, and at the end she puts her left hand up. # decision # voice: SPINE # at: bare-stage # do: stand]
    ~ reeds = "restore"
    ~ heed_spine++
    Berit: You dance it. All five, as far down as you go. And then you put your hand up.
    Hedda: I told you to leave it out.
    Berit: I heard you.
    Hedda: It'll shake, and they'll think that it's part of the dance.
    Berit: They won't know which is which. You needn't tell them.
    Hedda: And who says when it's over?
    Berit: You do.
* [Leave it still. The wind comes five times, and Hedda stands there with her hands put away. # decision # voice: BREATH # at: work-light # do: stand]
    ~ reeds = "leave"
    ~ heed_breath++
    Berit: All right. You stand there. The wind comes five times, and you don't go.
    Hedda: For how long?
    Berit: For as long as it was.
    Hedda: You do know that's harder than dancing it?
    Berit: Yes. I tried to draw it.
    Hedda: Nobody else will know.
    Berit: No.
* [Remake it. Hedda sits in the middle with her hand up, and everybody goes when it goes. # decision # voice: HANDS # at: hedda # do: hold]
    ~ reeds = "remake"
    ~ heed_hands++
    Berit: You sit in the middle, and you put your hand up first. When it goes, we go.
    Hedda: You want me to be the wind.
    Berit: Yes.
    Hedda: I've spent eight years making sure that nobody saw that hand shake.
    Berit: I know. You're very good at it.
    Hedda: That's the rudest thing that anybody's said to me all week. Fetch my chair.

// NEW: act places-reeds. Whoever is in it walks to where it begins, and the others walk to the side
-
{
- reeds == "restore":
    // NEW: dance reeds-restored
    She goes only as far down as she can come up from, five times, with her right hand on the back of the chair. Then she puts the left one up. # act: places-reeds # dance: reeds-restored memory=0.1 at=bare-stage # music: reeds-certain # aim: Watch Hedda dance Reeds.
    It's still, and then it isn't. Nobody coughs. # beat
    Hedda: That's enough. # music: off
    Ruth: My music stopped a long time ago.
    Hedda: It always did.
- reeds == "leave":
    // NEW: dance reeds-left. The one left form that has somebody in it
    There's no music. Five times you can see the wind get to her, and five times she doesn't go. # act: places-reeds # dance: reeds-left memory=1 at=bare-stage # music: off # aim: Watch Hedda keep still.
    By the end both of her sleeves are moving, very small. # beat
    Oskar: Is she all right?
    Berit: She's working.
    Hedda: She can hear you, too.
- else:
    // NEW: dance reeds-remade
    She puts her hand up, and it's still, and then it starts. Seven people go over like grass. # act: places-reeds # dance: reeds-remade memory=0.1 at=bare-stage # music: reeds-remade # aim: Go when Hedda's hand goes.
    She takes a good long look at all of you, and she doesn't put it down until she's finished. # beat
    Ruth: So it was wind.
    Hedda: It was me. # music: off
}

-> the_bag

// ------------------------------------------------------------------
=== the_bag ===
~ c06_stage = "end"

// NEW: act hedda-phone. Ruth holds the telephone to her ear
Hedda gets Ruth to hold up the telephone for her. # act: hedda-phone # aim: Find out who Hedda is ringing.

Berit: Who are you ringing?

Hedda: The acquaintance. # beat

He picks up at once.

Hedda: You weren't that important.

She nods, and Ruth puts the telephone back in the velvet pocket.

Berit: What did he say?

Hedda: Nothing. He'll be here next Sunday. It's the kindest thing anybody's told him for twenty years.

// NEW: act drawing-given
Mags: I brought you your sleeve. # act: drawing-given

Hedda: Which one of the four?

Mags: All of them.

Hedda: It can hang over the piano. That'll give it something to look at. # beat

// NEW: act hedda-goes. Over the tape crosses on the stage, one after another, with Ruth behind her
Hedda goes out over the tape crosses on the floor, as if somebody had put them there for her. # act: hedda-goes

// NEW: act porters-go
The porters go to look for their shoes, and Ambrose goes with them. Pell is wiping the cups. # act: porters-go # aim: Find out what Pell wants to ask you.

Pell: You left your bag in the dressing room that night, Lome. I sent it round to you. Did you ever get it?

Berit: Yes. It's in the hall cupboard.

Pell: I never looked. What was in it?

* [I don't know. I've never opened it. # say]

- Pell: Not in twenty years?

SPINE: One has been meaning to.

->->

// ------------------------------------------------------------------
// Said in passing. One function for each scene id. how: near, pass, touch, run, back, early, name, look, try, help, off1, off2, off3.

=== function bark_school_landing(what, how) ===
{
- what == "coats" && how == "name":
    Look at the coats.
- what == "coats" && how == "look":
    Three wet coats, and two umbrellas in a tray. One of the coats smells of buses.
- what == "drawings" && how == "name":
    Look at the drawings.
- what == "drawings" && how == "look":
    Eight drawings of one old woman, by eight different people. She's keeping perfectly still in all of them.
    Three of them drew her from behind, and you've seen that back before.
- what == "mop" && how == "name":
    Look at the mop.
- what == "mop" && how == "look":
    A mop and a bucket, waiting for half past nine. That's when everybody has to be out.
}

=== function bark_life_class(what, how) ===
{
- what == "plaster-foot" && how == "name":
    Look at the plaster foot.
- what == "plaster-foot" && how == "look":
    It's a foot as long as your arm, in white plaster. The toes were made by somebody who hates toes.
- what == "school-board" && how == "name":
    Look at the notices.
- what == "school-board" && how == "look":
    Italian, Welding, Life Drawing, Bees. Welding is full.
- what == "heater" && how == "name":
    Look at the heater.
- what == "heater" && how == "look":
    An electric fire, pointed at the people who are drawing.
    Hedda: It's for them. They need their fingers more than I need mine.
- what == "easels" && how == "near":
    HANDS: Six pencils. One of them's a biro.
- what == "class-window" && how == "name":
    Look out of the window.
- what == "class-window" && how == "look":
    It's raining on the roof of the tram depot. They're putting the trams to bed.
- what == "class-door" && how == "early":
    Hedda: You've only just got here. Sit.
- what == "thing" && how == "early":
    Mags: Eyes front, love. She can tell.
}

=== function bark_brill_hall(what, how) ===
{
- what == "coat-pegs" && how == "name":
    Look at the coats.
- what == "coat-pegs" && how == "look":
    Two coats, two sticks, and one roll of white tape on a nail. The sticks have dust on them.
- what == "hall-mirror" && how == "name":
    Look at the mirror.
- what == "hall-mirror" && how == "look":
    It's a long mirror, and you can see all of yourself in it. In this hall you look at your feet.
- what == "mop" && how == "name":
    Look in the bucket.
- what == "mop" && how == "look":
    Grey water, and four strips of tape, very clean.
- what == "hall-tape" && how == "near":
    HANDS: Cloth tape. The stage kind.
- what == "street-door" && how == "early":
    Hedda: That's the way out. I asked you in.
- what == "kitchen-door" && how == "early":
    Hedda: Don't you dare go round me.
- what == "thing" && how == "early":
    Hedda: Admire the hall later. I'm stuck in it.
- what == "reeds-tape" && how == "off1":
    Hedda: Don't stop halfway over. I go when you go.
- what == "reeds-tape" && how == "off2":
    HANDS: Not us. Feet. One at a time.
- what == "reeds-tape" && how == "off3":
    In the kitchen the knocking goes on. It isn't in any hurry.
- what == "reeds-tape" && how == "help":
    Hedda: Pick your foot up, put it over the tape, and stand on it.
}

=== function bark_brill_kitchen(what, how) ===
{
- what == "turned-piano" && how == "name":
    Look at the piano.
- what == "turned-piano" && how == "look":
    Its face is to the wall, and there's a cactus on its back.
    Ruth: It knows what it did.
- what == "drawn-keyboard" && how == "name":
    Look at the table.
- what == "drawn-keyboard" && how == "look":
    The keys in the middle have been worn away, and drawn in again.
    Ruth: If I sat on the right side of them, I'd be playing.
- what == "kitchen-radio" && how == "name":
    Look at the radio.
- what == "kitchen-radio" && how == "look":
    An old radio with two knobs.
    Ruth: One knob's mine, and the other one's Hedda's. I find the music, and she turns it down.
- what == "kitchen-clock" && how == "near":
    EAR: One a second. Nothing to it.
- what == "kitchen-window" && how == "near":
    BREATH: wet leaves, and somebody's supper, and the river
- what == "kitchen-out" && how == "early":
    { c06_stage:
    - "things": Ruth: Stay. She's worse if there's nobody to be rude to.
    - "talk": Ruth: Sit down. I haven't told you mine.
    - else: Hedda: Out already? I haven't said that it's over.
    }
- what == "thing" && how == "early":
    Hedda: I said don't admire it.
- what == "find-one" && how == "leg1":
    Hedda: I would never move like that. That's Ambrose. He had his feet together for it, and look at yours.
- what == "find-one" && how == "leg2":
    Hedda: It's still Ambrose. He's sixty, and he does it better.
- what == "find-one" && how == "right":
    Hedda doesn't say anything. She points at you with her chin.
- what == "find-one" && how == "hint":
    Hedda's chin goes down, and a little to one side. She'd say that it hadn't.
- what == "find-one" && how == "hint2":
    Ruth: She's looking at the floor, Berit.
- what == "find-two" && how == "lean1":
    Hedda: That's Noor. She's leaning on somebody. I never had anybody to lean on.
- what == "find-two" && how == "lean2":
    Hedda: Noor again. There's still nobody there.
- what == "find-two" && how == "leap1":
    Ruth: That was only three.
    Hedda: And it was Piet. He left the floor whenever he could. I always had a foot on it.
- what == "find-two" && how == "leap2":
    Ruth: Three again. It has to last me seven.
- what == "find-two" && how == "right":
    Hedda: I suppose you can keep that.
- what == "find-two" && how == "hint":
    Ruth taps seven. The last three are so quiet that you can hardly hear them.
- what == "find-two" && how == "hint2":
    Ruth puts both her hands flat on the table, and looks at you.
- what == "find-three" && how == "walk1":
    Ruth: I stopped at four. You're still walking.
    Hedda: That's Casimir, crossing a room so that people look up. It began all right.
- what == "find-three" && how == "walk2":
    Ruth: That's six again. You went straight past me.
- what == "find-three" && how == "shut1":
    Hedda: That's Sunniva, shutting herself like a handbag. It starts in the stomach, and there's no stomach in this.
- what == "find-three" && how == "shut2":
    Hedda: Sunniva. Breathe out, and try something else.
- what == "find-three" && how == "right":
    Hedda: Yes, all right. Anybody would have got it.
- what == "find-three" && how == "hint":
    Ruth stops at four, and lifts her hands right off the table.
- what == "find-three" && how == "hint2":
    Under the table Ruth's slippers are going. One, and then the other.
- what == "reeds-one" && how == "off1":
    Hedda: You went before it got to you. Don't be keen.
- what == "reeds-one" && how == "off2":
    Hedda: It's been and gone. Never mind. There'll be another.
- what == "reeds-one" && how == "off3":
    Hedda looks at the window, as if there were more coming from there.
- what == "reeds-one" && how == "help":
    Hedda: Watch the curtain. It moves before you have to.
- what == "reeds-two" && how == "off1":
    Hedda: Wait. You're only hanging there. That's the nice part.
- what == "reeds-two" && how == "off2":
    HANDS: Keep the foot down. We had it.
- what == "reeds-two" && how == "off3":
    Ruth holds one finger up off the table, until you're there.
- what == "reeds-two" && how == "help":
    Ruth: Listen for it. It's louder on the way in.
- what == "reeds-three" && how == "off1":
    Hedda: Up, and over, and down. You put the tape there yourself.
- what == "reeds-three" && how == "off2":
    Hedda: I haven't said so yet. Leave it up.
- what == "reeds-three" && how == "off3":
    Ruth looks from your hand to the clock, and back again.
- what == "reeds-three" && how == "help":
    Hedda: The foot goes down, and it hits you. Both at once.
- what == "reeds" && how == "off1":
    Hedda: Not yet. Let it come to you.
- what == "reeds" && how == "off2":
    EAR: Five in all. Not five yet.
- what == "reeds" && how == "off3":
    Ruth goes round the same two keys until you're ready.
- what == "reeds" && how == "help":
    Hedda: Four for the head, two for the feet, and then everything at once.
}

// Chapters one and two have a bark_ function for the stage already. The world should ask for c06_ and the name first
=== function c06_bark_weighhouse_stage(what, how) ===
{
- what == "restore" && how == "try":
    SPINE: She'd be looked at. She'd have to let them.
    HANDS: One of us, up there, on its own.
- what == "leave" && how == "try":
    BREATH: she'd hold it, all the way, and nobody would know
    SPINE: One does admire it. One mustn't say so.
- what == "remake" && how == "try":
    HANDS: She'd have to take that hand out in front of people.
    BREATH: and everybody goes when it goes, and
- what == "hedda" && how == "near":
    Hedda: You're in my light.
- what == "ruth" && how == "near":
    Ruth: I wrote them an hour of music. They gave me a cushion.
- what == "casimir" && how == "near" && c06_stage == "stage":
    Casimir: Don't mind me. I'm only holding up the wall.
- what == "oskar" && how == "near" && c06_stage == "stage":
    Oskar: She hasn't blinked. I've been watching.
- what == "ambrose-pairs" && how == "near":
    HANDS: Hedda's pair is next to Ambrose's. It always was.
- what == "tape-cross" && how == "near":
    HANDS: The same tape. It's the same tape.
- what == "thing" && how == "early":
    Pell: Not now, Lome.
- what == "reeds-six" && how == "off1":
    Mags: Was that wind, or was that you?
- what == "reeds-six" && how == "off2":
    Hedda: They can't go till you go. Look at them.
- what == "reeds-six" && how == "off3":
    Six people have one foot on the floor, and they're looking at yours.
- what == "reeds-six" && how == "help":
    Ruth: It gets to you, and then it gets to them.
- what == "reeds-again" && how == "off1":
    Oskar: I went. Should I have gone?
- what == "reeds-again" && how == "off2":
    Hedda: It hasn't got here yet. Patience.
- what == "reeds-again" && how == "off3":
    Nobody moves. One of the lamps ticks.
- what == "reeds-again" && how == "help":
    Wen: Four, four, seven, eleven. I'm not counting. I'm only saying.
}
