// MARKING
// Chapter 8: Inward
//
// It follows chapter7.ink and is written to be included after it, in marking.ink. The state it reads and writes is in
// state.ink, which only chapter1.ink includes. To run this chapter by itself compile chapter8-alone.ink.
// Variables starting with c08_ matter only inside this chapter.
//
// The dance is frames 3612 to 3904 of motion/motion.json: twenty-five pulses, which is five fives. Then all of it, 160 to 3904.
// The pulses, the moves, what each learning place asks for and what each dance id shows are in design/chapter8/plan.md.
//
// "NEW:" in a comment names something the line under it needs that no earlier chapter has.
// KNEE comes back in this chapter, once Berit is on the floor by herself. Before that it does not speak, and nobody remarks on it.
// Nobody says that she was brave, or that it was beautiful, or what the dance means. Nobody says how the two halves of the note fit together.
// A line with both "dance:" and "learn:" is the night itself: the dance is on the stage, and the hands are hers, small, in the wing.
// The bark_ functions at the end hold what is said in passing. Nothing in them may be needed.

VAR c08_tops = 0
VAR c08_doors = 0
VAR c08_lefts = 0
VAR c08_named = 0
// Where the chapter has got to, for the doors: "tell", "stairs", "alone", "decide", "friday", "half", "wing", "night", "shoes", "lobby", "street"
VAR c08_stage = "tell"

-> who_says ->

// ------------------------------------------------------------------
=== who_says ===

// NEW: act all-seven. Berit alone in the middle, near and whole, seen from the seats. Round her in a wide half ring, sitting on chairs and steps: the seven, Ruth, Pell at the desk, and Wen, Mags and Oskar
A woman of forty-four is standing in the middle of a stage, in her socks. Everybody's looking at her. It's you. # chapter: Inward # scene: weighhouse-stage # way: The Weighhouse, the same Sunday, at two. # music: off # act: all-seven # aim: Tell them what happened that night.

All seven of them are here. Ambrose has been nice to Emeric for ten minutes, and Emeric's still on his feet.

Casimir: Hedda says that I wasn't important. I've come to hear who was.

* [I did my solo that night. All of it. # say]
    ~ who_told = "berit"
    Ambrose: When?
    Berit: While you were waiting for it. Behind that curtain, very small, with my eyes shut. Emeric saw me, from the floor.
* [You tell them, Emeric. # say]
    ~ who_told = "emeric"
    Emeric: She did her solo that night. Behind that curtain, with her eyes shut. I saw one hand.
    Ambrose: When?
    Emeric: While we were waiting for it.
* [Show them. Stand behind the second curtain, and put one hand out. # at: stage-right-wing # do: hold]
    ~ who_told = "shown"
    You turn your wrist, the way Emeric said. One small thing, and then the same thing and one more.
    Noor: The same bit, and a bit more. That's what you were humming!
    Emeric: That's what she did, that night, with her eyes shut. All of it. We were waiting for it, and she was in there doing it.

- Casimir: To the end?

Berit: To the end. Then I came out to do it, and there was a curtain in the way. # beat

// NEW: act piet-laughs. He goes down on to the floor, and stays there
Piet starts to laugh, and he has to sit down on the floor. # act: piet-laughs

Piet: I drew diagrams!

Noor: He did. In red and blue.

Sunniva: You saw that, Emeric, and you never told us? I've delivered two thousand babies because of that night!

Emeric: I'm sorry.

Sunniva: Don't be sorry. I liked it. # beat

Ruth: I saw you turn your head, Emeric, and I stopped the band. One too soon. I've always said so.

Emeric: It wasn't too soon. She'd finished.

Ruth: It was one too soon. I was there. # beat

Wen: How many times did you go round?

Ruth: A hundred and twenty-five. Five notes each time.

Wen: And how long's the solo?

Ruth: One. Then one, two. It goes up to twenty-five, and it comes down again.

// NEW: act wen-sum. Wen sits on the steps with the pencil and does two sums
Wen does it on the back of a hand, twice. # act: wen-sum

Wen: It's the same number. Six hundred and twenty-five. Did nobody check?

{ sum_done:
    EAR: I did. I was being tactful.
- else:
    EAR: Thank you, Wen.
}

Ruth: So I didn't stop too soon.

Wen: You stopped when she did. # beat

Hedda: Then did we do the piece that night, or didn't we?

Noor: We did. She danced it, and we were all on the stage.

Piet: We didn't. Nobody could see her.

Ambrose: And we never got to the Flood.

Mags: What's the Flood?

Ambrose: It's the end. It all goes backwards, and everybody picks up some shoes and goes home. I'd forgotten that there was an end. # beat

Casimir: What would Odile say?

Berit: I don't know.

You really don't. It's quite restful.

Casimir: Then who says? # aim: Answer Casimir.

* [I do. # say]

- Berit: We did half of it. We'll do all of it on Friday.

Casimir: Thank you. Was that so hard?

Berit: Yes. # beat

Hedda: Go on, then. You've had all of ours. Let's see yours. # aim: Show them your solo.

* [Begin your solo. # at: bare-stage # do: stand]

// NEW: act nothing-comes. She stands in the middle, and her hands open and shut once
- You know how all seven of them begin. You stand there, and nothing comes. # act: nothing-comes # beat

Berit: I haven't got it.

Sunniva: You had it for four minutes!

Berit: I had my eyes shut.

Noor: I know what you hum.

Piet: I know what it looks like on your mouth. I wasn't meant to be looking.

Emeric: I've got one hand and one foot.

Casimir: So that's a hum, a mouth, a hand and a foot. Has nobody seen the whole thing?

Berit: Odile has. She told me so, by the lifts. I asked her where, and the doors shut.

Pell: Ask her again, then. She's on the back stairs.

Berit: What's she doing on the back stairs?

Oskar: I carried her up. She said to put her down at the top, and go away. # aim: Find Odile, on the back stairs.

* [Go and find Odile. # at: pass-door]

- -> back_stairs

// ------------------------------------------------------------------
=== back_stairs ===
~ c08_stage = "stairs"

// NEW: scene back-stairs. Odile is on the third landing from the first frame, with one hand on the rail. Berit comes in at the bottom, by the bathroom door
Odile: That's you. Don't come up yet. You'll only miss out the fourth step. # scene: back-stairs # way: The back stairs, behind the stage. # aim: Find out where Odile saw your solo.

Berit: It squeaks.

Odile: I know it squeaks. I paid for it.

Berit: You owe me the end of a sentence. The lift doors shut on it.

* [Where did you see my solo? # say]

- Odile: Here. Where are you now?

Berit: At the bottom, by the bathroom.

Odile: That's where you were. There was one bathroom for eight of you, and Casimir was always in it.

Berit: I used to wait for him.

Odile: You did. I'd got everybody down on the floor for the Holding, and I couldn't think what came next. I came out here to be cross.

Odile: And you were down there with your eyes shut, going over the Holding. You got to the end of what I'd given you, and you went on.

Berit: What did I go on with?

Odile: That's what I wanted to know. # beat

Odile: You did one thing. The next day you did it again, from the beginning, and there was one more. It went on for weeks. He had a lot of hair.

Berit: I was only waiting.

Odile: Yes. That's what it looked like. # beat

* [You never told me that it was mine. # say]
    Odile: No. I taught it to you as if I'd made it. You said that it felt quite natural.
* [I thought that it was the best thing you ever made. # say]
    Odile: So did everybody. It was very annoying.

- Odile: Then you didn't come on, and I thought, quite right. I'd sold tickets for it.

Berit: But I did it, Odile. That night, in the wing, right to the end. Emeric saw my hand.

Odile: The way you do it when you're by yourself?

Berit: Yes. # beat

Odile: Then it was a good note.

Berit: I can't do it now. I've just tried, with everybody looking. What comes first? # aim: Get your solo started.

Odile: I'm not telling you. You'd do it like me, and I've seen me.

Berit: Then how do I learn it?

Odile: How did you learn it last time? Wait for the bathroom.

* [Stand by the bathroom door, and shut your eyes. # at: bathroom-door # do: stand]

// NEW: learn kind=add. Pulses 1 to 10, small, standing up, with her eyes shut. Nobody counts her in: it begins when the player does
- BREATH: and nobody's counting, it doesn't start till we start # learn: inward-stairs kind=add with=odile at=bathroom-door # aim: Begin when you like. Hold space, and then do it again with one more. Nobody will count for you.

+ [Go on. # learned]

- Odile: There. I heard a sleeve. And that was the other one.

Berit: And then it stops.

Odile: That's about when he used to come out.

Berit: So where do I get the rest of it?

Odile: Where did you get that?

Berit: Here. By myself.

Odile: Well, then. # beat

Berit: Before you come down, I've got a letter for you, in my coat. It's twenty years late. # aim: Give Odile your letter.

Odile: Read it to me. I can't see it.

* [Read it out. # at: coat # do: hold]

- "Dear Odile, I would like to stop when we get to the end of the run." # object: stop-letter

"I'm not unhappy. I can do it when nobody's looking, and I don't think that's what you need." # beat

Odile: It was exactly what I needed. I'd have talked you out of it.

Berit: I know. That's why it stayed in the bag.

Odile: Well. Accepted. # beat

// NEW: act pell-door. Pell looks in at the bottom door, with a pencil
Pell: The printer's on the telephone. Inward, by whom? # act: pell-door # aim: Tell Pell whose name goes in the programme.

Odile: Don't look at me. I can hear you looking at me.

* [By Odile Rask. # say]
    ~ credit = "odile"
    Odile: Seven eighths of it.
    Berit: You saw the other eighth. I didn't.
* [After Odile Rask, by Berit Lome. # say]
    ~ credit = "after"
    Odile: "After." Yes. I've been feeling a bit after.
    Berit: Both the same size, Pell.
* [Everybody who made it, in the order of the alphabet. # say]
    ~ credit = "company"
    Pell: That puts Hedda at the top.
    Odile: Oh, she'll be unbearable.

- Odile: Were you where you always stood, that night?

Berit: Yes. On the right, behind the second curtain.

Odile: Put a chair there for me on Friday. I'd like to hear it from where you were. # aim: Help Odile down the stairs.

* [Go up and give her your arm. # at: third-landing # do: hold]

// NEW: act stairs-down. The two of them come down together, at Odile's pace
- She treads on the fourth step on purpose. # act: stairs-down

-> alone

// ------------------------------------------------------------------
=== alone ===
~ c08_stage = "alone"

// NEW: act lamp-lit. One work lamp, on the floor. The curtains and the seats are dark
There's nobody in the building. You've checked twice. The Holding stops on the floor, so that's where you start. # scene: weighhouse-stage # way: Wednesday night, at half past eleven. Pell has lent you the key. # music: off # act: lamp-lit # aim: Find the rest of your solo.

SPINE: One is alone. One has been looking forward to it.

* [Sit down in the middle, and fold up. # at: bare-stage # do: sit]

// NEW: pulses 1 to 15, at its full size, sitting down
- The boards smell of oil. Nobody says five, six, seven, eight. # learn: inward-floor kind=add at=bare-stage # aim: Start again from the beginning, and add one more: open both your arms.

+ [Go on. # learned]

- SPINE: That was me, coming up. I thought that you'd like to know.

Your left knee is folded under you. It hasn't said a word for two weeks. # aim: Talk to your knee.

Berit: Are you still there?

KNEE: Yes. # beat

Berit: Sunniva says that there was never anything wrong with you.

KNEE: I know. I was there.

Berit: Then why did you hurt?

KNEE: You said I did. That night, to Pell, outside in the rain.

Berit: I had to say something.

KNEE: I was nearest. # beat

KNEE: So I kept it up. Somebody had to.

* [Thank you. # say # voice: KNEE]
    ~ knee_peace = "thanked"
    ~ heed_knee++
    KNEE: Twenty years. No holidays.
* [You were terrible at it. You kept changing sides. # say # voice: KNEE]
    ~ knee_peace = "teased"
    ~ heed_knee++
    KNEE: Once. On the ferry. Nobody saw.
* [Put your hand on it. # at: own-knee # do: hold # voice: HANDS]
    ~ knee_peace = "quiet"
    ~ heed_hands++
    It's warm, and it's only a knee. # beat

- KNEE: What do I do now?

Berit: You stay folded. I'll do the arms.

KNEE: I can do that. # aim: Find the end of your solo.

// NEW: pulses 1 to 25. The last two fives are new
HANDS: One of us goes up, and the other one goes over there. # learn: inward-open kind=add at=bare-stage # aim: Go from the beginning to the end. Open, look at the curtain, and then let go of every key.

+ [Go on. # learned]

- Your right hand's still pointing at the second curtain.

HANDS: That's where we were.

But your head has come round to the front. Six hundred seats. # beat

Berit: So that's the end of it. I look round.

SPINE: Is that all?

Berit: That's all. # beat

Berit: Ear? That little count, the one that finished. Who were you counting?

EAR: You. # beat

EAR: I thought you knew.

// NEW: up and down again: one five, two fives, up to five, and back to one
EAR: One more each time. Then one less each time. I won't say it out loud. # learn: inward kind=add writes=sure_inward most=0.7 at=bare-stage # aim: Dance your whole solo. Go up, one more each time, and then come down again.

+ [Go on. # learned]

- You come back down to one, and there's nothing left over. # beat

BREATH: and nobody saw, and it's all right, it's still done

-> asks

// ------------------------------------------------------------------
// By herself on Wednesday it is her ear that asks. On Friday it is Pell. Again after every run
=== asks ===
{ c08_stage == "alone":
    EAR: {From the top? Or yours again?|Top, or yours?} # music: off # aim: Dance again, or decide.
- else:
    Pell: {The doors open at seven. From the top, Lome? Or yours once more?|From the top, or yours?} # music: off # aim: Answer Pell.
}

+ [From the top. # say]
    {c08_stage == "alone":You walk to where Ambrose begins.|Everybody steps back to the wall. Nobody has to be told.} # learn: inward-top kind=top at=bare-stage # aim: Dance all of it, from the first step to the last.
    ++ [Go on. # learned]
    ~ c08_tops++
    { c08_tops:
    - 1:
        That's all eight of them, and they were all in one person. # beat
    - 2:
        EAR: Nothing left over.
    }
+ [Mine once more. # say]
    {c08_stage == "alone":HANDS: Good. We weren't finished.|Mags: Good. I'll watch, this time. I was pointing at a radiator.} # learn: inward-again kind=add writes=sure_inward most=0.9 at=bare-stage # aim: Dance your solo once more.
    ++ [Go on. # learned]
+ [Mine, by heart. # say]
    {c08_stage == "alone":BREATH: and we only have to watch|Pell: No counting.} # learn: inward-heart kind=heart at=bare-stage # aim: Dance your solo by heart. Hold space, and watch.
    ++ [Go on. # learned]
+ {c08_tops > 0} [All of it, by heart. # say]
    {c08_stage == "alone":SPINE: I shall enjoy this.|Pell: Then I'll shut the book.} # learn: inward-top-heart kind=heart at=bare-stage # aim: Dance all of it by heart. Hold space, and watch.
    ++ [Go on. # learned]
+ [That'll do. # say]
    { c08_stage == "alone":
        -> inward_decision
    - else:
        -> the_half
    }

- -> asks

// ------------------------------------------------------------------
=== inward_decision ===
~ c08_stage = "decide"

Berit: So how do I do mine, on the stage? # aim: Decide how your solo will be done on the stage.

Nobody answers. There's only you. # beat # try: inward

* [Restore it. You go on, and you dance it in the middle, at its full size. # decision # voice: SPINE # at: bare-stage # do: stand]
    ~ inward = "restore"
    ~ heed_spine++
    Berit: I go on.
    BREATH: and it was only ever any good when nobody was looking
    Berit: I know. They'll be looking.
    KNEE: I'll come.
* [Leave it empty. The light comes on in the middle, and you sit down next to Odile. # decision # voice: BREATH # at: work-light # do: stand]
    ~ inward = "leave"
    ~ heed_breath++
    Berit: I've done it. They can have the light.
    SPINE: Then nobody will ever have seen it.
    Berit: No. But this time the seven of them will know what's in it.
    BREATH: and we can sit down
* [Remake it. The black curtains go up, and you do it small, where you stood, with your eyes open. # decision # voice: HANDS # at: stage-right-wing # do: stand]
    ~ inward = "remake"
    ~ heed_hands++
    Berit: I do it small. Over there, with the curtains taken away.
    HANDS: They'll see us.
    Berit: They'll see a woman moving one hand.
    SPINE: They'll never know how big it was.

// NEW: act lamp-off. She puts the lamp out with her foot, and walks off in the dark
- You put the lamp out with your foot, and walk off in the dark, without counting the steps. # act: lamp-off

EAR: Fourteen.

-> friday

// ------------------------------------------------------------------
=== friday ===
~ c08_stage = "friday"

// NEW: act all-on-stage. Seven dancers and six porters, standing about in socks. Ruth at an electric organ at the side, with six musicians behind her in the dark
There are fourteen of you on the stage, and one of you is going to be sick. # scene: weighhouse-stage # way: Friday, at five. High water's at nine. # music: off # act: all-on-stage # aim: Teach everybody your solo.

Oskar: It's me. I'm only mentioning it.

Berit: Sit down, everybody, on the floor or on a chair, and fold up. You've got as far as the Holding. I'd like you to have the next bit.

Casimir: The next bit's your solo. We had the whole of yesterday to learn the Flood, and you want to teach us that today?

Berit: I was the only one who had it. If I'd gone under a tram, that would have been that.

{ inward == "leave":
    Hedda: Who's doing it tonight?
    Berit: Nobody. That's why you've all got to know it.
- else:
    Hedda: So are we all doing it tonight?
    Berit: No, I am. You're only looking after it.
}

Casimir: And who counts us in?

Berit: Nobody. You start when I start.

Casimir: Thirteen people can't start without a count, Berit. It'll be soup.

Mags: What if we do it wrong?

Berit: Do it the way you do it when you're by yourself.

Casimir: Is that a note?

Berit: It's half of one.

// NEW: act all-fold. They all sit and fold, with her in the middle. Then one to five, and no way down: they take it from her, smaller and a shade late, and it ends at the top, with everybody pointing and looking to the front. They stay so until "Whoever's come" has been said
Berit: Watch me. We do one thing, and we fold up again. Then we do it again, and one more. # act: all-fold # learn: inward-all kind=add writes=sure_inward most=0.9 with=wen at=bare-stage # aim: Teach everybody your solo. They start when you start. One more each time.

+ [Go on. # learned]

- Thirteen people are pointing at the second curtain, and thirteen heads have come round to the front.

Oskar: Who are we looking at?

Berit: Whoever's come. # beat

Casimir: I did try to count it. I had to stop, or I'd have been late.

Emeric: I only ever had the hand. # beat

{ holding == "restore" && inward == "leave":
    Emeric: You promised me that you'd come on. I wrote it down.
    Berit: I will. At the very end, to get my shoes.
    Emeric: That's a long time to hold it.
    Berit: Yes. Can you?
    Emeric: Yes.
}

Oskar: Ruth, is there a tune in this? I'd like to hum something.

Ruth: No.
-> asks

// ------------------------------------------------------------------
=== the_half ===
~ c08_stage = "half"

// NEW: scene dressing-rooms, and act emil-programme. Emil comes along the corridor with a box of programmes, reading one
Your son Emil is on the door tonight, with the programmes. He's fifteen, and he's reading one. # scene: dressing-rooms # way: Down to the dressing rooms, at five to seven. # act: emil-programme # aim: Talk to Emil.

Emil: You're in it.

Berit: Yes.

{ kept_programme:
    Emil: You're in the old one, too. It was in your coat.
- else:
    Emil: You're in the old one, too. Pell showed me.
}

// NEW: object programme. The game letters it from the decisions
{ credit:
- "odile":
    It says, "Inward, by Odile Rask." # object: programme
- "after":
    It says, "Inward. After Odile Rask, by Berit Lome." # object: programme
- else:
    It says, "Inward," and then ten names, and the first of them is Hedda Brill. # object: programme
}

Emil: Are you nervous?

Berit: No. Have you seen my other sock?

Emil: It's in your hand. # beat

// NEW: act emil-goes
Odile used to come round at the half, with one note for everybody. # act: emil-goes # aim: Go to three of the doors, with one note for each.

-> doors

= doors
* [Knock at Ambrose's door. # at: door-ambrose]
    -> ambrose_
* [Knock at Casimir's door. # at: door-casimir]
    -> casimir_
* [Knock at Noor and Piet's door. # at: door-noor-piet]
    -> noor_piet
* [Knock at Sunniva's door. # at: door-sunniva]
    -> sunniva_
* [Knock at Hedda's door. # at: door-hedda]
    -> hedda_
* [Knock at Emeric's door. # at: door-emeric]
    -> emeric_
* {c08_doors >= 3} [Go up to the wing. # at: wing-stairs]
    -> wing

= next
~ c08_doors++
{ c08_doors:
- 1:
    Pell: Half an hour, please. # auto # aim: Go to two more doors.
- 2:
    Pell: Quarter of an hour, please. # auto # aim: Go to one more door.
- 3:
    Pell: Five minutes, please. # auto # aim: Go up to the wing, or knock at another door.
}
-> doors

= ambrose_
{ laying_out:
- "restore":
    Ambrose: I've told the hip. It's taken it quite well.
    Berit: Don't hurry getting up. Let them wait for you.
- "leave":
    Ambrose: I've put them all out. They look very nice. I don't know what to do with my evening.
    Berit: Stand where you can see people look at them.
- else:
    Ambrose: I've put chalk on everybody's hands, so that nobody drops a shoe.
    Berit: If somebody does, go down and get it.
    Ambrose: Down on the floor? # beat
    He looks quite hopeful.
}
-> next

= casimir_
{ herring:
- "restore":
    Casimir: The programme says, "Shoal came from here." It's the same size as my name. I measured it.
    Berit: On thirteen, don't look for the audience. Look for Mags.
- "leave":
    Casimir: I've got nothing to do, so I'm doing my hair.
    Berit: Count it for me, from the side. All the way to thirteen.
    Casimir: You know that I will.
- else:
    Casimir: Somebody's darned the sock. I'd got used to the hole.
    Berit: When you hear them out there, you'll want to go faster. Don't.
}
-> next

= noor_piet
They've got one kettle and two egg cups, and they're being very polite. # beat
{ mooring_noor:
- "restore":
    Noor: I'm going to fall down twice, in front of everybody.
- "leave":
    Noor: Oskar's standing there with his arm out for me. He's been practising on the coat stand.
- else:
    Noor: {mooring_piet == "remake":We've got one rope between us|I've tied my rope to the radiator on the stage}. I've had a word with it.
}
{ mooring_piet:
- "restore":
    Piet: I'm not going to say sorry. I've written it on my hand.
- "leave":
    Piet: I'm in row D. I've brought sandwiches.
- else:
    Piet: I've measured {mooring_noor == "remake":it|my rope}. Twice. Three times.
}
Berit: Stop being polite. One of you have the first cup.
Noor: He can have it.
Piet: No, no.
Berit: You've had my note. Don't help each other.
-> next

= sunniva_
{ ebb:
- "restore":
    Sunniva: I've strapped the shoulder. It's its last night, too.
    Berit: If it hurts, breathe out.
    Sunniva: That's mine.
    Berit: I know.
- "leave":
    Sunniva: I keep listening for a bell. What do I do?
    Berit: Come and stand with me, and we'll look at your light.
- else:
    Sunniva: I've had my hands round a cup for an hour. Feel.
    Berit: If I hold myself up, wait.
    Sunniva: I've got all night.
}
-> next

= hedda_
Oskar's putting on Hedda's lipstick for her. He's holding his breath. # beat
{ reeds:
- "restore":
    Hedda: If I shake, I shake. I won't have anybody being moved.
    Berit: Then don't let them clap until you say so.
- "leave":
    Hedda: I'm about to do the hardest thing I've ever done, and they'll think I've forgotten my steps.
    Berit: I'll be looking at your sleeve.
- else:
    Hedda: They're all going to look at this hand, so I've had the nails done.
    Berit: Take as long as you like. We can't go till you do.
}
-> next

= emeric_
{ holding:
- "restore":
    Emeric: I've written it in the book. "Till she comes on."
    Berit: And after that?
    Emeric: I've left it blank.
- "leave":
    Emeric: I've been holding the front door for people. It's something to do with my arms.
    Berit: Hold it till the last one's in.
- else:
    Emeric: What if I turn my head, and you're not there?
    Berit: I'll be there. I was there last time.
}
-> next

// ------------------------------------------------------------------
=== wing ===
~ c08_stage = "wing"

// NEW: scene weighhouse-wings, and act odile-chair. Odile in her coat on a chair at the seam, by the second curtain, from the first frame
Odile's on her chair, in her coat, where you stood that night. # scene: weighhouse-wings # way: Up to the wing, at twenty-five past seven. # act: odile-chair # aim: Get ready to begin.

Odile: About three hundred of them, and they've all left their wooden shoes in the lobby. It sounded like horses.

// NEW: act lamp-check. Pell on a small ladder, or on tiptoe, with one hand on the cue lamp over the curtain
Pell's looking at the little lamp over your head. # act: lamp-check # aim: Find out what is wrong with the lamp.

Berit: Is it broken?

Pell: No. # beat

Pell: You asked me what I'd rubbed out of my report, Lome.

Berit: You said that it was fuses.

Pell: It was a foot. A bare left one. It came out under the curtain, into the light.

Berit: That was mine.

Pell: I know whose it was. I could have stopped the curtain. It was still a metre off the floor.

Berit: There wasn't time.

Pell: There was time for one breath. I used it looking at your foot. # beat

Pell: I've called four thousand shows. That's the only cue that I'd like back.

* [It wasn't your fault, Pell. # say]
    ~ pell = "told"
    Pell: You've been saying that to people for weeks.
    Berit: I know. I'm getting better at it.
* [Stand there with her, and look at the lamp. # at: cue-lamp # do: stand]
    ~ pell = "let_be"
    You both look at the lamp. There's nothing the matter with it. # beat
    Pell: Thank you.

- Pell: Tonight the curtain stays up till you tell me.

// NEW: act pell-crosses. She walks across behind the back cloth to her desk on the far side, in sight between the curtains. Then act cue-red: the lamp comes on
Pell goes round to the desk, on the far side. You keep an eye on the lamp. # act: pell-crosses # beat

// NEW: act cue-red
Pell: Standing by? # act: cue-red # aim: Answer Pell.

* [Go. # say]

- -> night

// ------------------------------------------------------------------
// The night. Each part in the form that was chosen for it, one after another, without a stop. The hands are hers in the wing.
=== night ===
~ c08_stage = "night"

HANDS: We'll do it too. At the back, small. We always did.

// NEW: learn kind=night. The keys each part was learned with, and no strip. The dance ids are the forms of chapters one to seven, on the stage, seen from the wing
{ laying_out:
- "restore":
    Seven people lay out shoes for somebody who's late. # dance: laying-out-restored memory=0.1 at=bare-stage # music: performance # learn: night-laying-out kind=night with=ambrose at=stage-right-wing # aim: Do everybody's part with them, from the wing. There's nothing to read. If you lose it, hold space.
- "leave":
    The light comes up on eight pairs of shoes, and nobody comes. # dance: laying-out-left memory=1 at=bare-stage # music: performance # learn: night-laying-out kind=night with=ambrose at=stage-right-wing # aim: Do everybody's part from the wing. There's nothing to read. If you lose it, hold space.
- else:
    The shoes go from hand to hand across the stage, at the height of a bench. # dance: laying-out-remade memory=0.1 at=bare-stage # music: performance # learn: night-laying-out kind=night with=ambrose at=stage-right-wing # aim: Do everybody's part with them, from the wing. There's nothing to read. If you lose it, hold space.
}

+ [Go on. # learned]

-
{ laying_out:
- "restore":
    Odile: I heard Ambrose go down to the floor. # beat
    Odile: And I heard him get up.
- "leave":
    Odile: Who was that?
    Berit: Nobody. It's been done already.
    Odile: It generally has.
- else:
    Odile: Nobody went down to the floor.
    Berit: No. They passed them along.
    Odile: It sounded like a kitchen. I liked it.
}
{ facing:
- "out":
    The eighth pair is on the pale cross, pointing out, where you put it.
- "his":
    And there's the eighth pair, the one that you didn't watch him set. It's pointing in. It always was.
- else:
    The eighth pair is on the pale cross, pointing in, where you put it.
}

{ herring:
- "restore":
    Casimir runs in the middle, with porters all round him. # dance: herring-restored memory=0.1 at=bare-stage # learn: night-herring kind=night with=casimir at=stage-right-wing # aim: Herring, with all of them.
- "leave":
    Seven lights go over, all together, and there's nobody in them. # dance: herring-left memory=1 at=bare-stage # learn: night-herring kind=night with=casimir at=stage-right-wing # aim: Herring, with the lights.
- else:
    They go over slowly, all together, like people with shopping. # dance: herring-remade memory=0.1 at=bare-stage # learn: night-herring kind=night with=casimir at=stage-right-wing # aim: Casimir's new Herring, with all of them.
}

+ [Go on. # learned]

-
{ herring:
- "restore":
    On twelve somebody clapped, all alone. On thirteen Casimir looked back, and waited for Mags.
    Odile: He's put my thirteen back.
- "leave":
    Casimir stood next to you all the way through it, with his arms folded, and counted. He got to thirteen. # beat
    Casimir: Nobody noticed.
    Odile: I did.
- else:
    On thirteen they all looked back, and they didn't stop.
    Odile: That isn't mine.
    Berit: No. It's his.
    Odile: It's good. Don't tell him.
}

{ mooring_noor:
- "restore":
    {mooring_piet == "leave":Oskar steps in where Piet would stand. Noor takes him by the wrist, and leans out.|Noor takes Piet by the wrist, and leans out.} # dance: mooring-noor-restored memory=0.1 at=bare-stage # learn: night-mooring-noor kind=night with=noor at=stage-right-wing # aim: Mooring, her half.
- "leave":
    Oskar stands there with his arm out for Noor, and Noor's next to you. # dance: mooring-noor-left memory=1 at=bare-stage # learn: night-mooring-noor kind=night with=oskar at=stage-right-wing # aim: Mooring, her half, for Oskar's arm.
- else:
    Noor picks up {mooring_piet == "remake":the|her} rope, and goes out on the end of it. # dance: mooring-noor-remade memory=0.1 at=bare-stage # learn: night-mooring-noor kind=night with=noor at=stage-right-wing # aim: Mooring, her half, on a rope.
}

+ [Go on. # learned]

-
{ mooring_noor == "leave":
    Somebody in the front row very nearly went up and took his arm.
- else:
    Odile: That was Noor, on the floor.
    Berit: Twice.
    Odile: I should hope so.
}

{ mooring_piet:
- "restore":
    Then it's Piet. {mooring_noor == "leave":There's no foot for him to listen for, and he listens for it all the same.|He's listening for {mooring_noor == "remake":the end of a rope|Noor's foot}.} # dance: mooring-piet-restored memory=0.1 at=bare-stage # learn: night-mooring-piet kind=night with=piet at=stage-right-wing # aim: Mooring, his half.
- "leave":
    Then there's a lit floor, for sixteen counts. # dance: mooring-piet-left memory=1 at=bare-stage # learn: night-mooring-piet kind=night at=stage-right-wing # aim: Mooring, his half, in an empty light.
- else:
    {mooring_noor == "leave":Then it's Piet. He lets his rope fall, and counts two, and goes.|Then the rope goes slack, and Piet counts two, and goes.} # dance: mooring-piet-remade memory=0.1 at=bare-stage # learn: night-mooring-piet kind=night with=piet at=stage-right-wing # aim: Mooring, his half, on a rope.
}

+ [Go on. # learned]

-
{ mooring_piet:
- "restore":
    { mooring_noor == "leave":
        At the end he puts his hand out for Noor. She's standing next to you, and hers goes out too.
    - else:
        At the end Noor's got him by the wrist, and neither of them looks at it.
    }
    Odile: That's Piet. When did he stop apologising?
- "leave":
    Odile: Somebody's late.
    Berit: No, he isn't. He's in row D, with a sandwich.
- else:
    At the end his hand goes out, and there's only air in it.
    Odile: That's Piet. He's listening for somebody.
}

{ ebb:
- "restore":
    Six people turn their backs, and Sunniva breathes out. # dance: ebb-restored memory=0.1 at=bare-stage # learn: night-ebb kind=night with=sunniva at=stage-right-wing # aim: Ebb, with Sunniva. Breathe.
- "leave":
    Six people turn their backs on a light. # dance: ebb-left memory=1 at=bare-stage # learn: night-ebb kind=night with=sunniva at=stage-right-wing # aim: Ebb, in an empty light. Breathe.
- else:
    Sunniva's out there in the light with both her hands up. They're for your back. # dance: ebb-remade memory=0.1 at=bare-stage # learn: night-ebb kind=night with=sunniva at=bare-stage # aim: Ebb, with Sunniva's hands on your back. Breathe.
}

+ [Go on. # learned]

-
{ ebb:
- "restore":
    One hand came down, and then the other. You can hear three hundred people breathing out.
- "leave":
    Sunniva looked at it all the way through. This time you looked too. # beat
    Neither of you says anything.
- else:
    You're back in the wing before you notice that you've been on.
    Sunniva: You were heavy. Well done.
}

{ reeds:
- "restore":
    Hedda stands beside her chair, and waits for the wind. # dance: reeds-restored memory=0.1 at=bare-stage # learn: night-reeds kind=night with=hedda at=stage-right-wing # aim: Reeds, with Hedda. Wait for the wind.
- "leave":
    The band stops. Hedda stands there with her hands put away. # dance: reeds-left memory=1 at=bare-stage # learn: night-reeds kind=night with=hedda at=stage-right-wing # aim: Reeds. Go, where Hedda doesn't.
- else:
    Hedda sits in the middle, and puts her hand up in front of everybody. # dance: reeds-remade memory=0.1 at=bare-stage # learn: night-reeds kind=night with=hedda at=stage-right-wing # aim: Reeds. Go when Hedda's hand goes.
}

+ [Go on. # learned]

-
{ reeds:
- "restore":
    Her left hand's up, and it isn't quite still. Nobody makes a sound until she says so.
    Odile: She always did finish after everybody else.
- "leave":
    Odile: She's standing still. I can hear her doing it.
- else:
    Odile: Who was leading that?
    Berit: Hedda's left hand.
    Odile: About time.
}

{ holding:
- "restore":
    Seven people run, and stop, and go down. There's a space in the middle, and the five goes round. # dance: holding-restored memory=0.1 at=bare-stage # learn: night-holding kind=night with=emeric at=stage-right-wing # aim: The Holding. Don't let go of anything until the next thing's got it.
- "leave":
    The music stops dead, and a light comes on over the bare boards. Emeric stands by the wall, and looks at it. # dance: holding-left memory=1 at=bare-stage # learn: night-holding kind=night with=emeric at=stage-right-wing # aim: The Holding, by yourself. Don't let go of anything until the next thing's got it.
- else:
    Seven people run, and stop, and go down, and the five goes round. # dance: holding-remade memory=0.1 at=bare-stage # learn: night-holding kind=night with=emeric at=stage-right-wing # aim: The Holding. Don't let go of anything until the next thing's got it.
}

+ [Go on. # learned]

- -> solo

// ------------------------------------------------------------------
=== solo ===

{ holding:
- "restore":
    Nobody's head turns. They're down there with one cheek on the boards, listening for you. # beat
- "leave":
    Nobody's keeping your place. You can see it quite well from here. # beat
- else:
    Emeric turns his head on the boards, and looks straight at you. # beat
}

// NEW: act cue-green. The lamp over her head changes
The lamp over your head goes green. # act: cue-green # aim: {inward == "restore":Go on.|{inward == "leave":Sit down with Odile.|Stand where you stood.}}

{ inward:
- "restore":
    -> go_on
- "leave":
    -> sit_down
- else:
    -> stand_there
}

= go_on
// The player walks her on, with the arrow. Unless Ebb was remade, it is the first time in the game that she crosses that line with somebody watching
* [Go on. # at: solo-place]

// NEW: act left-foot. Near, on the seam: her left foot goes over the line and into the light, and then the rest of her
- Your left foot went first, over the seam in the floor and into the light. Then the rest of you did. # act: left-foot

{ knee_peace == "teased":
    KNEE: That was the left one. I checked.
- else:
    KNEE: Got you.
}

// NEW: dance inward-restored, all of it, up and down. The player plays it, and it is complete without
You sit down in the middle, and fold up. Nobody counts you in. # dance: inward-restored memory=0.1 at=solo-place # music: inward-solo # learn: inward-night kind=add at=solo-place # aim: Dance your solo. It doesn't start till you do.

+ [Go on. # learned]

- Your left arm didn't get as high as it used to. It stayed there all the same.

Your head comes up. Behind the second curtain there's nobody left but an old lady in a coat.

And out in front, they're all there. # beat
-> flood

= sit_down
* [Sit down on the floor, next to Odile's chair. # at: odile-chair # do: sit]

// NEW: dance inward-left. An empty light in the middle for the whole length of the solo. The keys are the same, and what they play is what Berit tells Odile
- Odile: What's happening?

Berit: The light's on, and there's nobody in it. Listen to my sleeves. # dance: inward-left memory=1 at=solo-place # music: inward-solo # learn: inward-night kind=add with=odile at=odile-chair # aim: Tell Odile the solo, with your hands. It doesn't start till you do.

+ [Go on. # learned]

- Odile: I heard both your sleeves. What was she doing?

Berit: She had both her arms open, and she was pointing at us.

Odile: And then it went quiet.

Berit: That was when she looked at them.

Odile: Was she any good? # beat

Berit: Yes.
-> flood

= stand_there
// NEW: act curtains-up. All the black curtains rise at once. The wings are bare to the brick, with Odile on her chair in full view
* [Stand where you stood, with your eyes open. # at: floor-seam # do: stand]

- The black curtains go up, all of them. There's brick, and a bucket, and a radiator, and the two of you. # act: curtains-up

Odile: What was that?

Berit: The curtains have gone. They can see you.

Odile: What am I doing?

Berit: Listening.

Odile: Good. # beat

// NEW: dance inward-remade. The same moves standing up, at a third of the size, by the seam
Your hand turns over. # dance: inward-remade memory=0.1 at=floor-seam # music: inward-solo # learn: inward-night kind=add with=odile at=floor-seam # aim: Do your solo, small, where you stood. It doesn't start till you do.

+ [Go on. # learned]

- {mooring_piet == "leave":In row D somebody has stopped eating a sandwich.|It was a woman moving one hand. Nobody coughed.}

And out in front, they're all there. # beat
-> flood

// ------------------------------------------------------------------
=== flood ===
~ c08_lefts = (laying_out == "leave") + (herring == "leave") + (mooring_noor == "leave") + (mooring_piet == "leave") + (ebb == "leave") + (reeds == "leave") + (holding == "leave")
~ c08_named = 0

// Restored, she has been on. For the Flood she is beside the chair again, where she can hear what Odile says
// NEW: dance flood. The last move of each part, in its chosen form, played backwards, from the Holding to Laying Out, each begun before the last is done
{inward == "restore":You're back beside Odile's chair, and then|Then} {c08_lefts == 7:the lights|they} all set off, and the whole evening goes home backwards. # dance: flood memory=0.1 at=bare-stage # music: flood # aim: Watch the Flood. No audience has ever seen it.

{ c08_lefts == 0:
    There wasn't one gap in it.
- else:
    Where {c08_gaps()} should have been, it went quiet, and only the light went over.
}

{c08_lefts == 7:Odile listened for feet, all the way through. There weren't any, and she named them all the same. She got one name wrong. She said, "Oskar."|Each time somebody landed, Odile said a name. She got one name wrong. She said, "Oskar."} # beat

{
- c08_lefts == 0:
    Oskar: That wasn't me. That was a tune, though!
    Ruth: I'd hoped that nobody would notice.
- c08_lefts == 7:
    Oskar: That wasn't me. Was there a tune in that?
    Ruth: There wasn't a note in it. You'll have to hum the whole thing.
- else:
    Oskar: That wasn't me. Was there a tune in that?
    Ruth: It's got some holes in it. You'll have to hum those.
}

~ c08_stage = "shoes"
{ mooring_piet == "leave":
    // NEW: act piet-climbs. He comes out of row D, up the steps at the front of the stage, with a sandwich in his pocket
    Piet climbs up out of row D to get his shoes, with half a sandwich in his pocket. # act: piet-climbs
}
// NEW: act pairs-up. One after another, all seven pick up a pair and stand with it. Emeric waits by the last one
The seven pick up their shoes, one pair after another. Then there's only one pair left, and Emeric's standing next to it. # act: pairs-up # aim: Go and get your shoes.

* [Go and get your shoes. # at: tape-cross-home]

- Emeric: Have you got it?

* [I've got it. # say]

// NEW: act pair-in-hand. She picks up the eighth pair. It stays in her hand until the last page
- They're half a size too small. # act: pair-in-hand # beat

The curtain's still up. Pell's looking at you, across the whole stage. # aim: Tell Pell when it's over.

* [Curtain, Pell. # say]

// NEW: act curtain-in. The front curtain comes in very slowly, and the last thing seen under it is fourteen pairs of feet
- It comes in slowly, and nobody's foot is in the way. # act: curtain-in # music: off

BREATH: and it's raining, no, it isn't, that's them # beat

-> lobby

// ------------------------------------------------------------------
=== lobby ===
~ c08_stage = "lobby"

// NEW: act shoe-hunt. The big scale is covered with wooden shoes, and the lobby is full of people in socks
Three hundred people in socks are still looking for their own shoes on the big scale. The needle says nought. # scene: weighhouse-lobby # way: The lobby, at half past eight. Nearly high water. # music: off # act: shoe-hunt # aim: Find the others.

// The child from the tram in chapter one
Child: You're the lady from the tram. You did the shoes on your knee. Did the last one ever come?

* [Yes. # say]
    Child: Why was she so late?
    Berit: She wasn't. She'd started without us.
* [She's just come. # say]
    The child has a good look at you, and at the shoes in your hand, and pats them.

// NEW: act seven-in-socks. Pell and six of the seven by the foot of the scale, with Odile in the middle of them. Hedda and Ruth are on the steps, seen through the open street door
- Hedda's on the steps outside, with a very old cigarette. Ruth's holding the match. # act: seven-in-socks

Odile: Well. It's had its night. # beat

Nobody goes. They all stand there in their socks, and wait for the other half.

Odile: What? Ten o'clock tomorrow.

Sunniva: I'll set two alarms. # beat

// NEW: act emil-ahead
Emil: The water's up. I'm going on ahead. # act: emil-ahead # aim: Go home.

Berit: What for?

Emil: Nothing.

* [Go home. # at: street-door]

- -> home

// ------------------------------------------------------------------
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

// ------------------------------------------------------------------
// The parts that were left empty, in the order in which the Flood comes to them: "a, b and c"
=== function c08_gaps() ===
{holding == "leave":{c08_gap("the waiting")}}{reeds == "leave":{c08_gap("the wind")}}{ebb == "leave":{c08_gap("the breath")}}{mooring_piet == "leave":{c08_gap("Piet")}}{mooring_noor == "leave":{c08_gap("Noor")}}{herring == "leave":{c08_gap("the crowd")}}{laying_out == "leave":{c08_gap("the hands with the shoes")}}

=== function c08_gap(what) ===
~ c08_named++
{c08_named == 1:{what}|{c08_named == c08_lefts: and {what}|, {what}}}

// The voice that was followed most, if it is two ahead of every other. If it's close, EAR
=== function c08_loudest() ===
{
- c08_leads(heed_knee, heed_spine, heed_breath, heed_hands, heed_ear):
    ~ return "knee"
- c08_leads(heed_spine, heed_knee, heed_breath, heed_hands, heed_ear):
    ~ return "spine"
- c08_leads(heed_breath, heed_knee, heed_spine, heed_hands, heed_ear):
    ~ return "breath"
- c08_leads(heed_hands, heed_knee, heed_spine, heed_breath, heed_ear):
    ~ return "hands"
}
~ return "ear"

=== function c08_leads(a, b, c, d, e) ===
~ return a >= b + 2 && a >= c + 2 && a >= d + 2 && a >= e + 2

// ------------------------------------------------------------------
// Said in passing. One function for each scene id. how: near, pass, touch, run, back, early, name, look, try, help, off1, off2, off3.
// The stage and the lobby have functions in chapter one already, so this chapter's have c08_ in front.
// In "add" nobody is ever late. off1 is a wrong key, off2 is a second one, off3 is a long wait. None of them stops anything.

=== function bark_back_stairs(what, how) ===
{
- what == "fourth-step" && how == "near":
    EAR: Fourth. It squeaks.
- what == "bathroom-door" && how == "name":
    Look at the bathroom door.
- what == "bathroom-door" && how == "look":
    There's a comb on the shelf beside it. It's been there for twenty years, and it's a good one.
- what == "stair-window" && how == "name":
    Look out of the window.
- what == "stair-window" && how == "look":
    You can see the new barrier from here. It comes right up to the wall.
- what == "stair-rail" && how == "near":
    HANDS: A rail. We'll just look at it.
- what == "pass-door" && how == "early":
    Odile: You're not going, are you? I've only just got up here.
- what == "thing" && how == "early":
    Odile: What are you fiddling with?
- what == "inward-stairs" && how == "off1":
    Odile: That was a thought. Don't have those.
- what == "inward-stairs" && how == "off2":
    BREATH: from the beginning, it's all right, it's short
- what == "inward-stairs" && how == "off3":
    Odile doesn't say anything. She used to stand here for half an hour.
- what == "inward-stairs" && how == "help":
    HANDS: Head first. Then the back. Then us.
}

=== function bark_dressing_rooms(what, how) ===
{
- what == "door-porters" && how == "name":
    Look in at the porters.
- what == "door-porters" && how == "look":
    { inward == "leave":
        Mags: In or out, love. We're all being sick in turn.
    - else:
        Mags: Shut the door, love. We're all being sick in turn.
    }
- what == "door-eight" && how == "name":
    Look at the last door.
- what == "door-eight" && how == "look":
    It was yours. It's full of music stands now, and a man with his own box of tissues.
    Ruth: He's the marimba. He came back.
- what == "notice-board" && how == "name":
    Look at the notice board.
- what == "notice-board" && how == "look":
    THE HALF IS AT FIVE TO SEVEN. Somebody has written under it: AND THE OTHER HALF?
- what == "door-ambrose" && how == "near":
    HANDS: {laying_out == "leave":Quiet in there. They're all out already.|Wood on wood. He's lining them up.}
- what == "door-casimir" && how == "near":
    Somebody on the telephone says: Yes, Mama. Row F.
- what == "door-emeric" && how == "near":
    BREATH: it's so quiet in there, you'd think that somebody was asleep
- what == "wing-stairs" && how == "early":
    HANDS: They're waiting for their notes.
- what == "thing" && how == "early":
    HANDS: Later. We've got notes to give.
}

=== function bark_weighhouse_wings(what, how) ===
{
- what == "floor-seam" && how == "near":
    KNEE: Left foot knows this one.
- what == "drape-edge" && how == "name":
    Look at the edge of the curtain.
- what == "drape-edge" && how == "look":
    There's a worn place, the size of a palm. You leave it alone.
- what == "shirt-hook" && how == "name":
    Look at the hook on the wall.
- what == "shirt-hook" && how == "look":
    A grey shirt with the pins still in it. Casimir's brought {saw_shirt:the thirteenth one|one too many}.
- what == "odile-chair" && how == "near":
    Odile: You're standing on both feet. I noticed.
- what == "wing-stairs" && how == "early":
    Odile: Not that way. You did that last time.
- what == "thing" && how == "early":
    Odile: Leave it, whatever it is.
- what == "night" && how == "off1":
    HANDS: They've got it. Come in when you like.
- what == "night" && how == "off2":
    EAR: They're on the next one. I'll nod.
- what == "night" && how == "off3":
    You've stopped to look. Nobody out there has noticed.
- what == "night" && how == "help":
    HANDS: Hold on to us. We'll take you along.
- what == "inward-night" && how == "off1":
    HANDS: Not that one yet.
- what == "inward-night" && how == "off2":
    EAR: It's still your turn.
- what == "inward-night" && how == "off3":
    BREATH: and we'll go on, shall we, and you come when you can
- what == "inward-night" && how == "help":
    HANDS: We've got it. We had it last time.
}

=== function bark_own_street(what, how) ===
{
- what == "lit-window" && how == "name":
    Look up at the window.
- what == "lit-window" && how == "look":
    Emil's light goes off, very quickly.
- what == "doorsteps" && how == "near":
    HANDS: Everybody else's have gone in.
- what == "drain-cover" && how == "near":
    EAR: It turned at nine. It's going out.
- what == "own-door" && how == "early":
    BREATH: not in socks, it's freezing, look on the step
- what == "thing" && how == "early":
    KNEE: Leave that. I want to go home.
}

=== function c08_bark_weighhouse_lobby(what, how) ===
{
- what == "scale" && how == "near":
    EAR: Six hundred shoes. Nought.
- what == "bar" && how == "near":
    Somebody's left a comb on the bar. It's a good one.
- what == "box-office" && how == "near":
    BREATH: they're all talking, about their feet, mostly
- what == "pass-door" && how == "early":
    Pell: I've locked up, Lome. Go home.
- what == "street-door" && how == "early":
    Emil: Mum! Over here!
- what == "thing" && how == "early":
    HANDS: That's somebody's left one. Put it back.
}

=== function c08_bark_weighhouse_stage(what, how) ===
{
- what == "restore" && how == "try":
    SPINE: I'd like to be seen. There. I've said it.
    BREATH: and all those faces, and nobody to be behind
- what == "leave" && how == "try":
    BREATH: a light, and we'd know, and we could breathe
    HANDS: We'd have nothing to do.
- what == "remake" && how == "try":
    HANDS: Just us. In front of everybody.
    SPINE: It'd be very small, from the back.
- what == "stage-right-wing" && c08_stage == "tell" && how == "near":
    HANDS: That's ours.
- what == "work-light" && c08_stage == "alone" && how == "near":
    HANDS: It's warm. It's nearly company.
- what == "tape-cross" && how == "near":
    { facing == "his":
        You know which way he put them. You still haven't said.
    - else:
        HANDS: They're where we put them.
    }
- what == "stage" && c08_stage == "alone" && how == "near":
    BREATH: six hundred seats, all of them breathing in
- what == "prompt-desk" && how == "name":
    Look at Pell's desk.
- what == "prompt-desk" && how == "look":
    A new report, with the date on it, and nothing else. The rubber's gone.
- what == "bricked-door" && how == "name":
    Look at the bricked-up door.
- what == "bricked-door" && how == "look":
    They'll knock it through next week. Then they'll knock down the wall that it's in.
- what == "pass-door" && how == "early":
    { c08_stage:
    - "tell":
        Casimir: Don't you dare. We've only just sat down.
    - "friday":
        Oskar: If I'm not allowed to go, you're not.
    - else:
        SPINE: Not yet. I've only just begun.
    }
- what == "thing" && how == "early":
    { c08_stage == "alone" || c08_stage == "decide":
        HANDS: Later. Us first.
    - else:
        Mags: Leave that, love. They're all looking at you.
    }
- what == "inward-floor" && how == "off1":
    HANDS: That comes later.
- what == "inward-floor" && how == "off2":
    BREATH: fold up again, it only takes a moment
- what == "inward-floor" && how == "off3":
    Nothing happens. Nobody minds.
- what == "inward-floor" && how == "help":
    SPINE: The back comes up before the arms do.
- what == "inward-open" && how == "off1":
    HANDS: Not yet. We're both still out here.
- what == "inward-open" && how == "off2":
    KNEE: I haven't moved. Start from me.
- what == "inward-open" && how == "off3":
    The lamp hums. You've got till morning.
- what == "inward-open" && how == "help":
    HANDS: At the end, let go of everything.
- what == "inward" && how == "off1":
    EAR: Not that one.
- what == "inward" && how == "off2":
    HANDS: From the fold. We'll remember when we get there.
- what == "inward" && how == "off3":
    EAR: I'm still on that one. So are you.
- what == "inward" && how == "help":
    EAR: Up to five moves. Then down.
- what == "inward-all" && how == "off1":
    Oskar: Was that in it? I did it too.
- what == "inward-all" && how == "off2":
    Wen: That's not what I wrote down. I'll change it.
- what == "inward-all" && how == "off3":
    Thirteen people stay folded up. They don't start till you do.
- what == "inward-all" && how == "help":
    Emeric: Fold, up, then the hand. I know the hand.
- what == "inward-again" && how == "off1":
    HANDS: Something else first.
- what == "inward-again" && how == "off2":
    EAR: Again from one. It's never far.
- what == "inward-again" && how == "off3":
    BREATH: whenever you like, it isn't going anywhere
- what == "inward-again" && how == "help":
    HANDS: Fold, back, arms, look, let go.
}
