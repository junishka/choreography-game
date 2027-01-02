// MARKING
// Chapter 7: The Holding
//
// It follows chapter6.ink and is written to be included after it, in marking.ink. The state it reads and writes is in
// state.ink, which only chapter1.ink includes. To run this chapter by itself compile chapter7-alone.ink.
// Variables starting with c07_ matter only inside this chapter.
//
// The dance is frames 3248 to 3611 of motion/motion.json: thirty pulses, which is six fives, at very nearly the speed it was filmed at.
// The pulses, the moves, what each learning place asks for and what each dance id shows are in design/chapter7/plan.md.
//
// "NEW:" in a comment names something the line under it needs that no earlier chapter has.
// KNEE does not speak in this chapter. Its story ended in chapter five, and it comes back only in the last one.
// "Have you got it?" and "I've got it" are the chapter's own words for handing something over. Emeric never lets go of anything until he has heard them.
// The bark_ functions at the end hold what is said in passing. Nothing in them may be needed.

VAR c07_objects = 0
VAR c07_tops = 0
// Where the chapter has got to, for the doors: "wheel", "learn", "things", "bag", "slack", "stage", "asks", "curtain", "decide", "end"
VAR c07_stage = "wheel"

-> sea_lock ->

// ------------------------------------------------------------------
=== sea_lock ===

// NEW: scene sea-lock. Emeric is at the wheel from the first frame, with both hands on it and his back half turned
A tall man in a yellow coat is holding an iron wheel with both hands. He doesn't turn round. # chapter: The Holding # scene: sea-lock # way: The sea lock, Saturday night, at twenty past two. # music: off # until: Walk along the lock to the man at the wheel. # aim: Get to Emeric.

Emeric Dahl was the youngest of you. He danced the Holding, which comes last before your solo.

* [Go to him. # at: gate-wheel]

// NEW: act bag-down. She has an old canvas bag on her shoulder, and she stands it against the cabin wall
- Emeric: Don't say hello yet. Put your bag down, and put your hands on this. # act: bag-down

Berit: What is it?

Emeric: It lets the water out. There was a motor, but it burned out in October. If I let go now, it all runs back.

// NEW: act radio-calls. A small radio on his chest
Control: Lock, this is Control. Are you there? # act: radio-calls

Emeric: I've needed a third hand for ten minutes. Have you got it?

* [I've got it. # say]

// NEW: learn kind=wheel. Hand over hand, and never both hands off
- Emeric: Then it's yours. Wind it till I get the pin in. One hand on, before the other one comes off. # learn: holding-wheel kind=wheel with=emeric # aim: Turn the wheel hand over hand. Press the next arrow before you let go of the last one.

+ [Go on. # learned]

// NEW: act wheel-pin. He drops an iron pin through the wheel, and it stays
- He puts a pin through the wheel, and it stays where it is. # act: wheel-pin # aim: none

Emeric: Control, this is the lock. I'll open at three thirty-five.

Control: Received.

Emeric: You didn't drop it.

Berit: I teach people to do that with patients. Nobody lets go until the next one says, "I've got him."

Emeric: And if the next one doesn't say it?

Berit: Then you stand there and hold him.

Emeric: Yes. # beat

Berit: You let go of Pell, though. She rang you about the dance, and you put the telephone down.

Emeric: The gates were opening. I needed the hand.

Berit: I've been to all the others. Have you still got the Holding?

Emeric: Yes.

Berit: All of it?

Emeric: I do it every night. I'm sorry. Ambrose writes to me, and he says everybody else has had to look for theirs.

Berit: Well, yours is only keeping still.

Emeric: There isn't any keeping still in it. # aim: Watch Emeric's part.

* [Stand back, and watch him. # at: watch-boards]

// NEW: dance holding-short, frames 3248 to 3357, and held there for as long as they talk
- One leg goes up, and the rest of him goes after it. Then he bows, and he doesn't come up. # dance: holding-short memory=0.1 at=lock-boards

Berit: There's a run in it.

Emeric: Everybody forgets the run.

He's saying it to his own knees. # beat

Berit: You can come up now.

Emeric: Not till somebody's got it.

* [I've got it. # say]

// Everybody is down with one cheek on the boards, and not the face: so Noor can look at Piet, and Piet past her at Berit (chapters three and four), and nobody's head turns
// NEW: act emeric-up
- He comes up at once. # act: emeric-up # aim: Find out what everybody did while they waited for you.

Berit: And then you all stood there and waited for me, for four minutes and ten seconds.

Emeric: Nobody stood. We were down on the floor, the same as every day, folded over, with one cheek on the boards. Somebody had just oiled them.

Berit: Casimir told me himself that you stood.

Emeric: Casimir was next to me. I could see his ear.

Berit: You weren't on the floor that night. When I saw you, you were on your feet.

Emeric: Did you?

* [Yes. I'd swear that you were all standing. # say]
    Emeric: Then one of us had our eyes shut.
* [I don't remember anybody sitting down. # say]
    Emeric: No. I don't suppose you would.

- Berit: What does that mean?

Emeric: Learn it, and see where you end up. Come over here, on the boards. I've swept them.
~ c07_stage = "learn"

// NEW: pulses 1 to 5
Emeric: It's all in fives. Your right leg goes up, and you run after it, and turn. It's the same as the wheel. Nothing stops until the next thing has started. # learn: holding-go kind=phrase with=emeric at=lock-boards # aim: Learn the first five with Emeric. Leg, run, and turn, with no gap between them.

+ [Go on. # learned]

- Berit: That's not holding. That's running away. # aim: none

Emeric: You have to be going somewhere. If you aren't, there's nothing to stop. # beat

// NEW: pulses 4 to 10. Space goes down under the arrows and stays there
Emeric: Now you stop. Your left hand goes on your back, and it stays there. The rest of you goes down over it. # learn: holding-stop kind=phrase with=emeric at=lock-boards # aim: Learn the stop. Hold space for the hand on your back, and bow over it.

+ [Go on. # learned]

- Berit: I'm still going down. # aim: none

Emeric: Yes. It never really stops. It's only so slow that nobody says anything.

HANDS: One of us is on our back, and it's staying there. We've been told.

// NEW: act emeric-in. He walks to the cabin door and goes in, and the light goes on over the table
Emeric: The tide's got an hour to go, and you're cold. Come in. The kettle's on. # act: emeric-in # aim: Go into the cabin with Emeric.

* [Take your bag, and go in after him. # at: cabin-door]

- -> lock_cabin

// ------------------------------------------------------------------
=== lock_cabin ===
~ c07_stage = "things"

// NEW: scene lock-cabin, and act bag-table. The bag comes in with her and goes on the table
Emeric: Sit on that one. Nobody's sat on it yet. # scene: lock-cabin # way: In at the cabin door. # aim: Get warm. # act: bag-table

Berit: What did you get it for, then?

Emeric: Somebody might have come.

Berit: Who are we going to wake up?

Emeric: Nobody. Why?

Berit: You're whispering.

Emeric: Oh. I had four small brothers, and one of them was always asleep on my arm. You learn to whisper, and you learn to get the arm out.

Berit: How do you do that?

Emeric: You put something else in first. On the tour bus Hedda went to sleep on me, and I got out from under her with Casimir's coat.

Emeric: Odile was across the aisle. The next morning she gave me the Holding. # beat

// NEW: act emeric-gauge. He goes out by the door, and can be seen on the screen
Emeric: I have to go and read the water. Don't let the kettle boil over. # act: emeric-gauge # aim: Look at two things in the cabin until Emeric comes back.

-> things

= things
{ c07_objects >= 2: -> back_again }

* [Look at the big book on the table. # at: lock-log]
    -> log
* [Look at the wooden shoes on the shelf. # at: left-pattens]
    -> pattens
* [Look at the letter on the wall. # at: board-notice]
    -> notice_
* [Look at the screen. # at: lock-screen]
    -> screen

= log
Every tide for eleven years, with the time. The last column is called SEEN. For last night it says: "One seal." # object: lock-log

SPINE: One approves of a ruled line. # aim: Look at one more thing.
~ saw_logbook = true
~ c07_objects++
-> things

= pattens
Eleven pattens, all the same size, in a row. Every one of them is for the left foot. # object: left-pattens

HANDS: We know that stitching. That's Ambrose. # aim: Look at one more thing.
~ c07_objects++
-> things

= notice_
It's from the Water Board. From the first of next month, somebody will open the gates from a desk in town. # object: board-notice

BREATH: and then nobody has to be here, do they, not anybody # aim: Look at one more thing.
~ c07_objects++
-> things

= screen
Four small grey pictures of the lock. In one of them a man in a long coat is reading a number off a wall, and writing it on his hand. # object: lock-screen

EAR: One man. Four cameras. # aim: Look at one more thing.
~ c07_objects++
-> things

= back_again
~ c07_stage = "bag"

// NEW: act emeric-back
Emeric: Forty minutes to go. # act: emeric-back # aim: Talk to Emeric while the tide goes out.

{ pattens:
    Berit: I've been looking at your shelf. Why are all those wooden shoes for the left foot?
- else:
    Berit: What are all those wooden shoes on your shelf?
}

Emeric: Ambrose sends me one every New Year. That's eleven. He says that I can have the right ones when I come and see him.

Berit: Why don't you go?

Emeric: He'd be nice to me. # beat

Emeric: You put that bag down very carefully. What's in it?

Berit: I don't know. It's what I had with me that night. I left it behind, and Pell sent it on.

Emeric: And you've never looked?

Berit: I've been busy.

Emeric: For twenty years.

Berit: My son found it on Thursday, in the hall cupboard. Emil's fifteen, and he didn't know that I'd ever danced. I've carried it about ever since, so that I needn't open it in front of him.

Emeric: He isn't here now. # aim: Open your old bag.

* [Open the bag. # at: old-bag # do: hold]

- The zip sticks, and then it doesn't. There's a towel, a jumper, a lot of hairpins, and a letter in your own handwriting. # object: old-bag

HANDS: We folded that jumper. We never fold anything.

Berit: It's to Odile. I never gave it to her.

* [Read it out. # at: old-bag # do: hold]

- "Dear Odile, I would like to stop when we get to the end of the run. I'm not unhappy. I can do it when nobody's looking, and I don't think that's what you need." # object: stop-letter # aim: none

Berit: It's got the date on it. I wrote it that afternoon.

SPINE: I wrote it. I packed the bag, and I put my hair up. # beat

Berit: So that's what it was. I wasn't ill, and I wasn't frightened. I'd made up my mind.

Emeric: To do what?

Berit: Not to come on.

Emeric: It doesn't say that. It says the end of the run.

Berit: The run was twelve nights.

Emeric: And that was the first one. # beat

Berit: Then what was I doing behind that curtain, for four minutes and ten seconds?

Emeric: Are you asking me?

* [Yes. What did you see? # say]
    Emeric: You're the first one who's asked.
* [I don't know if I want to hear it. # say]
    Emeric: No. But it's yours. I've only been looking after it.

- Emeric: I'll tell you on that stage, where I saw it from. If I tell you sitting here in the warm, I'll start making bits up.

Berit: You've had twenty years, and you want to wait till the morning?

Emeric: It's ten past three. It is the morning.

Berit: Ten o'clock, then, at the Weighhouse. I've got six porters coming to learn the Holding. Everybody else comes at two.

Emeric: I'm off at six. # beat

// NEW: act letter-pocket. The letter goes into her coat
You put the letter in your pocket. A buzzer goes off over the door. # act: letter-pocket

// NEW: act emeric-out
Emeric: That's the tide nearly out. There's time to learn the next bit. # act: emeric-out # aim: Go out to the boards again.

* [Take your bag, and go out after him. # at: cabin-out]

- -> slack

// ------------------------------------------------------------------
=== slack ===
~ c07_stage = "slack"

// NEW: pulses 9 to 15. The quickest changes in the chapter. act bag-out: she stands the bag by the cabin door before she takes her place
Emeric: From the bow. You go round with your back flat, as if there was a full glass on it. Then you stand up, once, and you go straight down. # scene: sea-lock # way: Out on the lock again. The wind has dropped. # act: bag-out # learn: holding-round kind=phrase with=emeric at=lock-boards # aim: Go round in the bow with Emeric. Keep space down until you've stood up tall, and then sit.

+ [Go on. # learned]

- Berit: That's very quick, at the end. And now I'm on the floor. # aim: none

Emeric: So were we. You get one look at everybody, and then you're down, and all you get is Casimir's ear.

Berit: And then what?

Emeric: Then you fold up, with one cheek on the boards, and you stay there till somebody comes.

Berit: I still say that you were standing.

Emeric: Ask Pell. Pell writes everything down. # beat

// NEW: act gates-open. He presses a button, and the two gates begin to open by themselves. It takes the whole of the next round
Emeric: There. The tide isn't going out any more, and it isn't coming in. The gates do the next bit by themselves, and nobody's allowed to touch anything. # act: gates-open

Berit: So what do you do?

Emeric: This. Every time the five comes round, you take hold again. Nothing else moves, not even if it itches.

Berit: Not even my head?

// What ended it that night is said here first, and it agrees with Ruth in chapter six: her cue was Berit's foot, and she stopped one round too soon, for a head
// NEW: pulses 14 to 30. Fourteen of them without a move
Emeric: Your head least of all. We only turned our heads when you'd come on. That's how Ruth knew that she could stop. # learn: holding-stay kind=phrase with=emeric at=lock-boards # aim: Fold over, and stay. Change hands each time the five comes round, and touch no other key.

+ [Go on. # learned]

- The gates are open, and you didn't hear them stop. # aim: none

Berit: I thought that it'd be dull.

Emeric: What did you hear?

Berit: Water. You. Somebody on the other side, walking about.

Emeric: Then you were doing it.

// NEW: act ship-through. The whole side of a ship slides past behind the boards. He turns round to see it, feet first
A ship goes through, so close that you could write on it. Emeric turns round to look at it, all of him, feet first. # act: ship-through

Berit: Have you hurt your neck?

Emeric: No. # beat

// NEW: pulses 1 to 30 at the dance's own speed
Emeric: All six fives now. You pick it up at the beginning, and you don't put it down once. # learn: holding kind=phrase writes=sure_holding most=0.7 with=emeric at=lock-boards # aim: Dance the whole of the Holding with Emeric, six fives, at its own speed.

+ [Go on. # learned]

- Berit: I've got it. You can get up. # aim: none

Emeric: Thank you. # beat

Berit: I'll stay till six. Who takes over from you?

Emeric: A camera. I say, "The lock's yours," and Control says, "Received."

Berit: That's not the same.

Emeric: No.

// NEW: act log-written. He has the book with him, on the rail
{ saw_logbook:
    He writes the time in his book. Then he thinks about it, and under SEEN he puts: "Berit Lome." # act: log-written # object: log-seen # aim: Go to the Weighhouse with Emeric.
- else:
    He's brought a big book out with him, and he writes the time in it. The last column is called SEEN. Last night it was one seal. Tonight he puts: "Berit Lome." # act: log-written # object: log-seen # aim: Go to the Weighhouse with Emeric.
}

// The bag has stood by the door since bag-out
* [At six, pick up your bag and go with him. # at: lock-path]

- -> stage_

// ------------------------------------------------------------------
=== stage_ ===
~ c07_stage = "stage"

// NEW: act stage-edge. Emeric stops where the boards begin. Her bag goes down beside Pell's desk
The porters are there already. Emeric stops at the edge of the stage, as if it was cold water. # scene: weighhouse-stage # way: The Weighhouse, Sunday, at ten. # act: stage-edge # aim: Get everybody ready to learn the Holding.

Pell: You put the telephone down on me.

Emeric: The gates were opening.

Pell: They've had a month to shut. # beat

// NEW: act right-pattens. A laundry bag with eleven wooden shoes in it
Pell: Ambrose left you this. He got tired of waiting. # act: right-pattens

It's a laundry bag, and it knocks. Emeric looks in. Eleven pattens, all for the right foot. # beat

Berit: Pell, when they were all waiting for me, that night, were they standing up, or were they down on the floor?

// NEW: act report-look. One page, out of the desk
Pell: "All seven down. Good." I wrote it at the time. # act: report-look

Berit: Then why does everybody tell me that they stood there?

Pell: They stood up when I'd brought the curtain in. I expect that's the bit they remember.

SPINE: One saw them on their feet. One never asked when. # beat

Emeric doesn't say anything. He's looking at the second curtain. # aim: Teach the porters the Holding.

Berit: Right, everybody. What do you say when you hand over a patient?

Mags: "Have you got him?"

Oskar: "I've got him."

Wen: And if he hasn't got him, you don't let go.

Berit: That's all this is. A leg, a run, a bow, and none of them lets go till the next one's got it. Then you're down on the floor, with one cheek on the boards, and nobody's head moves.

Mags: On the floor doing what?

Berit: Listening for somebody.

* [Stand close, in two rows. # say]
    ~ holding_shape = "close"
    Oskar: I'd better go at the back, or nobody else will see.
* [Spread out, all over the stage. # say]
    ~ holding_shape = "scattered"
    Mags: That's a mercy. I've had onions.

// NEW: act places-learn. They walk to where they stand
- Berit: Watch me. Five, six, seven, eight. # act: places-learn # learn: holding-six kind=phrase writes=sure_holding most=0.9 with=wen at=bare-stage # aim: Teach the porters the Holding. Hold the count for them, all the way to the end.

+ [Go on. # learned]

- Nobody gets up. They're waiting for you to say it. # beat # aim: none

Berit: I've got it. Up you get.

Oskar: I kept thinking that somebody was going to come in.

Emeric: Yes. That's right.

Wen: Mags was asleep.

Mags: I was not. I was listening. # beat
-> pell_asks_again

// ------------------------------------------------------------------
// Pell asks, as in chapter two, and again after every run
=== pell_asks_again ===
~ c07_stage = "asks"
Pell: {From the top, Lome? Or the Holding once more?|Again? From the top, or just the Holding?|I've got all day. From the top, or the Holding?|From the top, or the Holding?} # music: off # aim: Answer Pell.

+ [From the top. # say]
    Pell: {From Ambrose's first pair of shoes, then. Everybody else, back to the wall.|Backs to the wall, everybody.} # learn: holding-top kind=top with=emeric at=bare-stage # aim: Dance all of it, from the beginning to the end of the Holding.
    ++ [Go on. # learned]
    ~ c07_tops++
    { c07_tops:
    - 1: Pell: That's everything there is, up to you.
    - 2: Pell: That's seven people, and you never once looked at the book.
    }
+ [The Holding once more. # say]
    Mags: {I'll go and listen again, shall I?|Down we go.} # learn: holding-again kind=phrase writes=sure_holding most=0.9 with=wen at=bare-stage # aim: Dance the Holding once more, with the porters.
    ++ [Go on. # learned]
+ [The Holding, by heart. # say]
    Emeric: {Just go. You've got it.|You've got it.} # learn: holding-heart kind=heart with=emeric at=bare-stage # aim: Dance the Holding by heart. Hold space, and watch.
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

The porters go. Pell stays at the desk and looks for her pencil.

Emeric: Go and stand where you stood. I'll go where I was.

* [Stand behind the second curtain, and take hold of it. # at: stage-right-wing # do: hold]

// NEW: dance holding-place, all of it, from beside her curtain. He ends five steps away from her, folded over, and stays there until emeric-up
- His leg just misses your curtain. Then he runs, and turns, and goes down on the floor, five steps away from you. # dance: holding-place memory=0.1 at=bare-stage

Emeric: With my cheek down I can see under my arm. There's your left foot, and the hand that isn't holding on. The rest of you is curtain. # aim: Ask Emeric what he saw.

* [What did you see that night? # say]

- Emeric: We were all down. The band was going round on the five, and it was your turn. And your hand started. # aim: none

Berit: Started what?

Emeric: One small thing. Then the same thing, and one more. Then the same two, and one more.

Berit: That's only how I caught the count. Every day I did the start of my solo in here, up to three or four, and then I came on.

Emeric: I know. That night you went on to five. And then to six. # beat

EAR: That's my little one. It went up.

Emeric: It was all very small. Where your arm goes up, it was just your wrist. Where you look round, your foot turned.

Berit: How far did I get?

Emeric: All the way up, and all the way back down. To the end.

Berit: I didn't do it, Emeric. Ask anybody.

Emeric: What did they see?

Berit: Noor heard me humming. Piet saw my lips move. One, and then one, two. # beat

Emeric: And I saw your hand. You did your solo, Berit. You did all of it, in there, with one hand on the curtain. # beat

EAR: And it came back down, and it finished. I did say.

* [Look at your other hand. # voice: HANDS # at: stage-right-wing # do: hold]
    ~ heed_hands++
    It hangs there. It looks like somebody who has been asked a question.
* [I'd have known. # say]
    Emeric: You thought that we were standing.

- HANDS: We said that we were only holding on. One of us was. # beat

Berit: I had my eyes shut. I always did, for the count. That's why I never saw you on the floor.

Emeric: I didn't know that. I couldn't see your face.

Berit: And then what? I just stood here?

Emeric: No. You let go of the curtain, and it swung. After a moment your left foot came out, over the line where the stage starts.

Berit: Which way was it pointing?

Emeric: At me.

Berit: So I was coming on.

Emeric: You'd finished it, and you were coming on to do it. # beat
~ theory = "danced"

Berit: Then why did Pell bring the curtain down?

Emeric: That was me. When your curtain swung, I wanted to see your face. So I turned my head.

Berit: And nobody turns their head till I'm on.

Emeric: Ruth saw my head go, and she thought that you were on. She took her hands off the keys.

Berit: One too soon. She told me. # beat

Emeric: So there was no music, and nobody in the middle, and Pell brought the curtain in. And then your foot came out, under it.

At the desk, Pell has stopped looking for the pencil. # beat

* [Twenty years, Emeric! You could have rung me. # say]
    ~ emeric = "angry"
    Emeric: Yes. I could.
    Berit: I went about with a bad knee for twenty years! There was nothing wrong with it!
    Emeric: Ambrose wrote and told me. I'm sorry.
* [Thank you for looking. # say]
    ~ emeric = "thanked"
    Emeric: It's the best thing that I've ever seen. Since then it's mostly been seals.
* [Say nothing, and hold on to the curtain. # at: stage-right-wing # do: hold]
    ~ emeric = "quiet"
    You hold on. He stays where he is, with his cheek on the boards. He's good at it. # beat

- Berit: Why didn't you tell anybody?

Emeric: They were all busy telling each other what they'd done. And I thought that you knew. You were there.

Berit: I wasn't looking.

Emeric: No. I'm sorry about my head. There's another thing, and I'm not sorry about that one.

Berit: What is it?

Emeric: I was the nearest. I could have said your name, quietly, any time I liked. I didn't want it to stop. # beat

Berit: You can get up now, Emeric.

Emeric: Not till somebody's got it. # aim: Let Emeric get up.

* [I've got it. # say]

// NEW: act emeric-up again, and he turns only his head
- He gets up. He looks round at you, and this time it's only his head that turns. # act: emeric-up # beat

-> holding_decision

// ------------------------------------------------------------------
=== holding_decision ===
~ c07_stage = "decide"

Emeric: I've done it every night since. May I stop now? # aim: Decide how the Holding will be done on the stage.

Berit: Do you want to?

Emeric: I don't know. I've never had it off me before. # try: holding

* [Restore it. Emeric goes down and holds, as it was, and stays there until Berit comes on. # decision # voice: SPINE # at: bare-stage # do: stand]
    ~ holding = "restore"
    ~ heed_spine++
    Berit: Not yet. You go down, and you hold it till I come on.
    Emeric: That's what they told me last time.
    Berit: I know. This time I'm telling you.
    Emeric: Is that a promise?
    Berit: Write it in your book.
* [Leave it empty. A light comes on, on the bare boards, and nobody has to hold anything. # decision # voice: BREATH # at: work-light # do: stand]
    ~ holding = "leave"
    ~ heed_breath++
    Berit: Yes. The light comes on, and nobody's there. You can go and sit down.
    Emeric: Then who keeps your place?
    Berit: Nobody. I'll have to find it by myself.
    Emeric: I don't know what I'll do with my arms.
    Berit: Nobody does, at first.
* [Remake it. Emeric holds, and at the end he turns his head, and that's how Berit knows when to come. # decision # voice: HANDS # at: emeric # do: hold]
    ~ holding = "remake"
    ~ heed_hands++
    Berit: Do it once more, and at the end, turn your head and look for me. Then I'll know.
    Emeric: That's the thing that I did wrong.
    Berit: This time it's in the dance.
    Emeric: It was the only part where nobody moved. We'd lose that.
    Berit: Yes. We would.

// NEW: act places-holding. The porters walk in from the lobby with their cups, put them down along the wall, and stand where they are wanted
- The porters come back with their tea, and Pell tells them where she wants them. # act: places-holding # aim: Go back behind the second curtain, and watch.

* [Stand behind the second curtain. # at: stage-right-wing]

-
{
- holding == "restore":
    // NEW: dance holding-restored. Emeric and six porters: seven people
    Seven people run, and stop, and go down. After that there's only the five, going round. # dance: holding-restored memory=0.1 at=bare-stage # music: holding-certain # aim: Watch the Holding, as it was.
    Nobody's head turns. They've left a space in the middle, and they're listening for you. # beat
    Your left foot is on the line. You leave it there, for today. # music: off
- holding == "leave":
    // NEW: dance holding-left
    The light comes on, and it's a very big floor. # dance: holding-left memory=1 at=bare-stage # music: off # aim: Watch the light, and nobody there.
    Emeric sits on Pell's stool. He folds his arms, and he unfolds them. In the end he looks after Oskar's tea. # beat
    Emeric: I keep listening for you.
    Berit: You can stop.
- else:
    // NEW: dance holding-remade
    Seven people run, and stop, and go down, and the five goes round. # dance: holding-remade memory=0.1 at=bare-stage # music: holding-remade # aim: Watch the Holding, and watch Emeric's head.
    Then Emeric turns his head on the floor, and looks straight at you. You very nearly go. # beat
    Emeric: Did you see me?
    Berit: I saw you. # music: off
}

-> door

// ------------------------------------------------------------------
=== door ===
~ c07_stage = "end"

// NEW: act pell-looks. Pell gets up from the desk and looks across the whole stage at her
Pell: That's all seven, then. # act: pell-looks # aim: Answer Pell.

You've got the curtain in one hand. In front of you there's nobody in the way.

Pell: So what comes after the Holding, Lome?

* [Let go of the curtain. # at: stage-right-wing # do: hold]

// NEW: act curtain-swings. She lets go, it swings, and she stays where she is
- It swings, a little, and then it stops. # act: curtain-swings # beat

Berit: Me.

->->

// ------------------------------------------------------------------
// Said in passing. One function for each scene id. how: near, pass, touch, run, back, early, name, look, try, help, off1, off2, off3.
// The stage has functions in chapters one and two already, so this chapter's has c07_ in front, as chapter two's has c02_.

=== function bark_sea_lock(what, how) ===
{
- what == "lock-edge" && how == "near":
    SPINE: One keeps away from the edge.
- what == "lock-edge" && how == "run":
    Emeric: Don't run there. I'd have to write it down.
- what == "lock-lamps" && how == "name":
    Look at the two lamps.
- what == "lock-lamps" && how == "look":
    { c07_stage == "slack":
        The green one's on. If you're a ship, that means go.
    - else:
        A red one and a green one. The red one's on.
    }
- what == "life-ring" && how == "name":
    Look at the life ring.
- what == "life-ring" && how == "look":
    It's new. The rope on it isn't, and it has been wound up by somebody who had all night.
- what == "lock-bucket" && how == "name":
    Look in the bucket.
- what == "lock-bucket" && how == "look":
    Sand, for the ice. There's a broom beside it, and the boards have been swept.
    HANDS: He's swept them for somebody.
- what == "gate-wheel" && c07_stage == "learn" && how == "touch":
    Emeric: It's pinned. It won't go anywhere.
- what == "lock-path" && how == "early":
    { c07_stage:
    - "wheel": HANDS: The other way. He's waiting for us.
    - "slack": Emeric: Not yet. You haven't got the end of it.
    - else: Emeric: The last tram went at one. You may as well learn it.
    }
- what == "cabin-door" && how == "early":
    Emeric: Not in there yet. Out here first.
- what == "thing" && how == "early":
    Emeric: That's all right where it is.
- what == "holding-wheel" && how == "off1":
    Emeric: One on, and then one off. In that order.
- what == "holding-wheel" && how == "off2":
    It runs back a quarter of a turn, and he catches it with his knee.
- what == "holding-wheel" && how == "off3":
    HANDS: Both of us, for a moment. Then the other one.
- what == "holding-wheel" && how == "help":
    Emeric: Say it if you like. "I've got it." It helps.
- what == "holding-go" && how == "off1":
    Emeric: There was a hole in that. Start the run before the leg's finished.
- what == "holding-go" && how == "off2":
    SPINE: One was in the air, and holding nothing.
- what == "holding-go" && how == "off3":
    Emeric stands there on one leg and waits for you.
- what == "holding-go" && how == "help":
    Emeric: The arms take it from the legs. Give it to them.
- what == "holding-stop" && how == "off1":
    Emeric: Your hand came off your back.
- what == "holding-stop" && how == "off2":
    BREATH: it's all right, it's slow, there's a lot of it
- what == "holding-stop" && how == "off3":
    Emeric is bent over beside you. He could do this till Tuesday.
- what == "holding-stop" && how == "help":
    Emeric: Hand first. Then bow. Keep them both.
- what == "holding-round" && how == "off1":
    Emeric: You've spilled the glass.
- what == "holding-round" && how == "off2":
    EAR: Up on four. Down on five.
- what == "holding-round" && how == "off3":
    Emeric waits halfway round, with his back flat.
- what == "holding-round" && how == "help":
    Emeric: The hand on your back does the holding. The rest can go where it likes.
- what == "holding-stay" && how == "off1":
    Emeric: That was an itch.
- what == "holding-stay" && how == "off2":
    Emeric: That was a boat. You looked.
- what == "holding-stay" && how == "off3":
    HANDS: We only wanted to see what the other one was doing.
- what == "holding-stay" && how == "help":
    Emeric: When the five comes round, take hold again. Then leave it alone.
- what == "holding" && how == "off1":
    Emeric: You put it down.
- what == "holding" && how == "off2":
    EAR: Same five. It'll keep.
- what == "holding" && how == "off3":
    Emeric keeps hold of his, and waits for yours.
- what == "holding" && how == "help":
    Emeric: One on, one off. The same as the wheel.
}

=== function bark_lock_cabin(what, how) ===
{
- what == "second-stool" && how == "name":
    Look at the second stool.
- what == "second-stool" && how == "look":
    It still has the price on it.
- what == "lock-kettle" && how == "near":
    HANDS: Warm. Let us stay here.
- what == "brothers-photo" && how == "name":
    Look at the photograph.
- what == "brothers-photo" && how == "look":
    Four enormous men with beards, on a beach. The one in the middle is asleep.
- what == "lock-window" && how == "name":
    Look out of the window.
- what == "lock-window" && how == "look":
    { c07_stage == "things":
        Black water, with one lamp in it. The yellow coat goes past, and stops, and bends down.
    - else:
        Emeric: You can see the barrier from here in the daytime. It's coming along.
    }
- what == "old-bag" && c07_stage == "things" && how == "touch":
    SPINE: One isn't ready for that.
- what == "cabin-out" && how == "early":
    { c07_stage:
    - "things": It's cold out there, and he said to mind the kettle.
    - else: Emeric: Stay in the warm. The tide isn't ready yet.
    }
- what == "thing" && how == "early":
    HANDS: Leave that for now.
}

=== function c07_bark_weighhouse_stage(what, how) ===
{
- what == "restore" && how == "try":
    SPINE: One would have to keep one's word.
    BREATH: and they'd all be down there, listening
- what == "leave" && how == "try":
    BREATH: he could just go home, he could sleep at night
    HANDS: Nobody to hand it to us.
- what == "remake" && how == "try":
    HANDS: He'd look. We'd be looked at.
    SPINE: One liked it that nobody moved.
- what == "tape-cross" && c07_stage == "stage" && how == "near":
    HANDS: That's where the last pair goes.
- what == "right-pattens" && how == "touch":
    HANDS: Eleven. He's oiled them all.
- what == "radiator" && how == "near":
    BREATH: it's on, somebody's paid for it, it's nearly warm
- what == "bricked-door" && how == "name":
    Look at the bricked-up door.
- what == "bricked-door" && how == "look":
    Pell: The carts came in there, off the river. Odile said it let ideas out.
- what == "stage-right-wing" && c07_stage == "stage" && how == "near":
    HANDS: Later.
- what == "prompt-desk" && how == "name":
    Look at Pell's desk.
- what == "prompt-desk" && how == "look":
    A lamp, a stopwatch, one page in pencil, and a rubber that has hardly been used.
- what == "pass-door" && how == "early":
    { c07_stage:
    - "curtain": Pell: Not yet, Lome. He wants you behind the curtain.
    - "decide": Emeric: You haven't told me if I can stop.
    - "end": Pell: I asked you a question.
    - else: Mags: You can't go. You've got the count.
    }
- what == "thing" && how == "early":
    Pell: Leave that, Lome. Not now.
- what == "holding-six" && how == "off1":
    Oskar: Have you still got it? I've still got it.
- what == "holding-six" && how == "off2":
    EAR: Same five. They're waiting on you.
- what == "holding-six" && how == "off3":
    Six people stay exactly where they are, and don't mention it.
- what == "holding-six" && how == "help":
    Wen: The next one's on before the last one's off. I wrote it on my hand.
- what == "holding-again" && how == "off1":
    Mags: Was that us or you?
- what == "holding-again" && how == "off2":
    EAR: Still on that five.
- what == "holding-again" && how == "off3":
    Nobody lets go. You taught them that.
- what == "holding-again" && how == "help":
    Emeric: Hand on your back. Then everything else.
}
