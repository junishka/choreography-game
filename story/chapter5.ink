// MARKING
// Chapter 5: Ebb
//
// It follows chapter4.ink and is written to be included after it, in marking.ink. The state it reads and writes is in
// state.ink, which only chapter1.ink includes. To run this chapter by itself compile chapter5-alone.ink.
// Variables starting with c05_ matter only inside this chapter.
//
// The dance is frames 2562 to 2932 of motion/motion.json: five breaths, each of them nine pulses, out for five and in for four.
// The pulses, the moves, what each learning place asks for and what each dance id shows are in design/chapter5/plan.md.
//
// "NEW:" in a comment names something the line under it needs that no earlier chapter has.
// KNEE does not speak after Berit lies down in midwives_room. That is the end of its story here, and it must stay so.
// The bark_ functions at the end hold what is said in passing. Nothing in them may be needed.

VAR c05_objects = 0
VAR c05_tin = false
VAR c05_tops = 0
// Where the chapter has got to, for the doors: "night", "bed", "room", "things", "held", "learn", "corridor", "talk", "six", "asks", "decide", "end"
VAR c05_stage = "night"

-> hospital_street ->

// ------------------------------------------------------------------
=== hospital_street ===

// NEW: scene hospital-street. What there is to look at on the way is in bark_hospital_street
Sunniva Krall danced Ebb, the fourth part of Inward. She's a midwife here, on nights. You've worked in the same building for eleven years, and you've never once met her in the lift. # chapter: Ebb # scene: hospital-street # way: The hospital, Wednesday night, at twenty to one. # music: rain-square # auto # aim: Go in at the night entrance.

KNEE: We could ask her another night. # auto

// NEW: she goes in while the up arrow is held (play/src/chapter5-walk.js)
* [Go in. # at: night-door # do: hold]

- -> lift_hall

// ------------------------------------------------------------------
=== lift_hall ===

// NEW: scene lift-hall, and act lift-opens. Sunniva is in the lift from the first frame that the doors are open
The lift comes down by itself, and opens. There's a woman in it with a cup of tea in each hand. # scene: lift-hall # way: The hospital, Wednesday night, at ten to one. # music: off # act: lift-opens # aim: Find Sunniva, who danced Ebb.

Sunniva: Oh, no.

Berit: Sunniva! Hold the door!

// NEW: act lift-shuts. She presses the button with her elbow
Sunniva: I can't. I've got my hands full. # act: lift-shuts

HANDS: She did that with her elbow.

Maternity is three floors up, and there's another lift. # aim: Take the other lift, and go up to Sunniva.

* [Take the other lift. # at: lift-two]

- -> maternity

// ------------------------------------------------------------------
=== maternity ===
~ c05_stage = "bed"

// NEW: scene maternity-corridor
All the lamps are turned down. Somebody is humming, a long way along. # scene: maternity-corridor # way: Up to maternity, in the other lift. # music: ebb-hum # auto # aim: Follow the humming.

* [Go along to the humming. # at: ward-door]

// NEW: act bed-out. Sunniva comes out of a door backwards, pulling a bed with Ines in it
- Sunniva comes out of a door backwards, with a bed. # act: bed-out # music: off # aim: Help Sunniva with the bed.

Sunniva: Take that end. You're the one who teaches people to push beds.

Berit: You shut the lift on me.

Sunniva: I'd have spilled the tea.

Ines: Is this a bad time?

Sunniva: This is Ines. She's having a baby, so it's a very good time. Last door along, and don't bump her.

Berit: How long have you been hiding from me?

Sunniva: Eleven years. There are two lifts. It's not hard. # beat

// NEW: learn kind=bed. The bed rolls only on the breath out
Berit: Shoulders down, Sunniva, and breathe out when we go. # learn: ebb-bed kind=bed with=sunniva # aim: Push the bed with Sunniva. It only moves when you breathe out.

+ [Go on. # learned]

- Berit: It only rolled when I breathed out. You held your breath the whole way. # aim: none

Sunniva: I did not.

Ines: You did, you know. I was in the bed. # beat

// NEW: act ines-in. The bed goes in at the last door with Ines, and a second midwife takes the other end from inside
Sunniva: Marit's got you now, Ines. Ring if you want me, and ring if you don't. # act: ines-in # aim: Go with Sunniva to the midwives' room.

* [Go in with Sunniva. # at: midwives-door]

- -> midwives_room

// ------------------------------------------------------------------
=== midwives_room ===
~ c05_stage = "room"

// NEW: scene midwives-room, and act sideways. She sits with both legs over one arm of the chair
Sunniva: Not the armchair. That's mine. # scene: midwives-room # way: In at the lit door. # aim: Get Sunniva to show you Ebb. # act: sideways

Berit: I've come about Ebb.

Sunniva: I know. Piet rang. He talked for an hour about {mooring_piet == "leave":his evening off|{mooring_piet == "remake":a long rope|being on time}}, and he didn't say sorry once.

Sunniva: I'll do you a swap. Ebb, for a look at that knee.

KNEE: No.

* [What do you want with my knee? # say]
    Sunniva: I've watched you walk to the tram for eleven years. You go down steps like a table.
* [You gave me something for it, that night. # say]
    Sunniva: Did I?
    She puts her hand flat on the wall, and it's a moment before she speaks.
    Sunniva: Ebb first. Then the knee.

- Berit: All right, a swap. Four people have told me that night was their fault, and it wasn't. So it was my knee.

Sunniva: It wasn't your knee.

Berit: You haven't looked at it yet.

Sunniva: I will. It still won't be your knee.

KNEE: I like her.

Sunniva: Ebb, then. And don't stare. I used to have six people round me who never looked. Mind the lamp. # act: sunniva-up

* [Watch Ebb. # at: watch-ebb]

// NEW: dance ebb-warped, frames 2562 to 2611 and held there. She breathes in as she goes down, and stays gripped
- She stands on the bare lino and takes a big breath in. # dance: ebb-warped memory=0.1 at=lino # aim: Watch what Sunniva does with her breath.

She goes low to one side, and low to the other, and there she sticks. The watch pinned to her chest is up by her chin.

BREATH: and she's still got all of it, she hasn't let go

Sunniva: There's more, but I can never get out of that bit. It's meant to hurt. # aim: none

Berit: It never used to. From the side it looked like somebody putting down heavy shopping.

Sunniva: Shopping! # beat

// NEW: act call-bell. A buzzer, and a small red lamp over the door
A bell rings, and a red lamp comes on over the door. # act: call-bell

// NEW: act sunniva-out
Sunniva: That's not Ines, that's number four. Sit anywhere. And don't touch the. # act: sunniva-out # aim: Look at two things in the room until Sunniva comes back.

~ c05_stage = "things"

-> things

= things
{ c05_objects >= 2: -> back_again }

* [Look at the tin on the shelf. # at: peppermint-tin]
    -> tin
* [Look at the wall of photographs. # at: baby-wall]
    -> wall_
* [Look at the back of the menu. # at: shift-menu]
    -> menu
* [Look at the stopwatch. # at: pell-stopwatch]
    -> stopwatch

= tin
A peppermint tin, right at the back. The lid is taped down, and on the tape it says NO. # object: peppermint-tin

HANDS: It rattles. # aim: Look at one more thing.
~ c05_tin = true
~ c05_objects++
-> things

= wall_
The wall is covered with babies, in rows. In the third row there's a gap the size of one photograph. # object: baby-wall

HANDS: The pin's still in it. # aim: Look at one more thing.
~ saw_wall = true
~ c05_objects++
-> things

= menu
Somebody has written eleven dates on the back of a lunch menu. Eight of them are crossed out. # object: shift-menu

SPINE: One knows a last week when one sees it. # aim: Look at one more thing.
~ c05_objects++
-> things

= stopwatch
It's a good stopwatch. On the back somebody has scratched: SIT DOWN SOMETIMES. PELL. # object: pell-stopwatch

EAR: It's still running, and so is she. # aim: Look at one more thing.
~ c05_objects++
-> things

= back_again
~ c05_stage = "held"

// NEW: act sunniva-back
Sunniva: Ice. She wanted ice. Where was I? # act: sunniva-back # aim: Find out what is wrong with Sunniva's Ebb.

Berit: You said, "Don't touch the."

Sunniva: Did you?

{ c05_tin:
    Berit: I picked it up. I put it back.
    Sunniva: It's a tin. # beat
- else:
    Berit: Touch what?
    Sunniva: Good. # beat
}

Sunniva: My turn. Lie on the bed, on your side, and I'll have a look at that knee.

KNEE: She's got cold hands.

* [Lie down. # at: exam-bed # do: lie]

- Sunniva: You're holding yourself up.

Berit: I'm lying down.

Sunniva: There's a bed under you. It's paid for.

// NEW: learn kind=breathe. Nothing moves but her back, and each long breath out lets her further down into Sunniva's hands
Sunniva: Breathe in. And out, for longer, and let me take your weight. # learn: ebb-held kind=breathe with=sunniva # aim: Lie still and breathe with Sunniva. Let go for longer than you hold.

+ [Go on. # learned]

- One of her hands has gone to your knee. It bends it, and straightens it, and stops. # aim: Lie still, and let Sunniva look at your knee.

Sunniva: Hm.

Berit: What's "hm"?

Sunniva: Later. And out.

Berit: You keep saying that, and you don't do it. When you showed me Ebb, you breathed in to go down. # aim: Show Sunniva what is wrong with her Ebb.

Sunniva: I did not. I say "and out" forty times a night.

* [Show her. Go down on one breath in. # voice: BREATH # at: exam-bed # do: hold]
    ~ heed_breath++
    You sit up, take a big breath in, and try to curl over it. You can't.
    BREATH: and there's no room, is there, you have to let it out first
* [Which way round do you teach breathing? # say]
    Sunniva: Out when it hurts. In when it lets go of you. Everybody gets it the wrong way round. They're frightened.

// NEW: act palm-wall
- She puts her hand flat on the wall, and starts to go down, to prove it. The watch on her chest goes up. # act: palm-wall # beat

Berit: Look at your watch.

Sunniva: It's five to two. Why is it under my chin? # beat

Sunniva: Oh, for heaven's sake. I've been breathing it backwards for twenty years. # aim: none

Sunniva: Get up. Get up, quick.
~ c05_stage = "learn"

// NEW: pulses 1 to 9
Sunniva: Out for five, and you go over low, and back. In for four, and it turns you round. # learn: ebb-one kind=phrase with=sunniva at=lino # aim: Learn the first breath with Sunniva. Out for five, and in for four.

+ [Go on. # learned]

- Sunniva: Shopping! That's a lot easier. # beat # aim: none

// NEW: pulses 10 to 18. The slowest in of the five
Sunniva: Next one. You fold up, one arm gets away from you, and you fold again. Then wait. The air comes back by itself. # learn: ebb-two kind=phrase with=sunniva at=lino # aim: Learn the second breath. Fold, one arm up, and close. Then let the breath in slowly.

+ [Go on. # learned]

- The bell rings. # act: call-bell # aim: none

Sunniva: Four again. The next bit runs, so I'll see you in the corridor. Give her an hour. # act: sunniva-out # aim: Go out to the corridor.

* [Take your shoes off, and go out. # at: midwives-out]

- -> corridor

// ------------------------------------------------------------------
=== corridor ===
~ c05_stage = "corridor"

Sunniva: Quietly. If you wake one, you wake nineteen. # scene: maternity-corridor # way: Out in the corridor. It's ten past three. # music: off # aim: Learn the rest of Ebb with Sunniva.

Berit: There's a jump in it.

Sunniva: Then jump quietly.

// NEW: pulses 15 to 27. It starts from the breath in that she knows
Sunniva: This time you sit back, right down, till there's nothing left. And the breath in walks you out of it. # learn: ebb-three kind=phrase with=sunniva at=corridor-floor # aim: Learn the third breath. Sit back on the out, and let the in carry you up.

+ [Go on. # learned]

- Sunniva: Now it's the run, and the jump, and you come down on your hands. I can't show you the hands. # aim: none

Berit: Why not?

She lifts her right arm. It goes as high as her ear, and it stops. # act: shoulder

Sunniva: Two thousand babies. They all come out on the same side.

Sunniva: You run on the breath out, the way you push a bed.

Berit: Then what do I come down on?

Sunniva: Oh. # beat

Sunniva: You run on the breath in. It's as if somebody had opened a window.

// NEW: pulses 24 to 45. Everything is let go of at the top of the jump
Berit: Then at the top of the jump I breathe out, and drop. # learn: ebb-four kind=phrase with=sunniva at=corridor-floor # aim: Run and jump on the breath in. At the top of the jump, let go of everything.

+ [Go on. # learned]

- Sunniva: You're on your hands with nothing in you, and it still isn't over. # aim: none

Berit: What could you see of the others, from down there?

Sunniva: Lino. # beat

// NEW: pulses 1 to 45 at the dance's own speed, with Sunniva
Sunniva: All five, then. I'll come with you as far as my arm does. # learn: ebb kind=phrase writes=sure_ebb most=0.7 with=sunniva at=corridor-floor # aim: Dance all of Ebb with Sunniva, five breaths, at its own speed.

+ [Go on. # learned]
~ c05_stage = "talk"

// NEW: act baby-cries. A gasp, and then the cry, behind the last door along
- Behind the last door somebody takes a breath, and yells. # act: baby-cries # music: off # beat # aim: none

Sunniva: They breathe in first. Everybody only hears the yell. Marit's with Ines. Sit down a minute. # aim: Sit down with Sunniva, and ask about your knee.

* [Sit down on the floor beside her. # at: corridor-wall # do: sit]

- Berit: What was "hm"?

Sunniva: It's a good knee.

Berit: It's stiff.

Sunniva: You hold it stiff. You've just sat right down on it, and jumped off it, and you never said a word.

Berit: I forgot.

Sunniva: There's nothing wrong with it, and there never was. # beat

* [Ask your knee. # voice: KNEE # at: corridor-wall # do: hold]
    ~ heed_knee++
    You wait. It has always had something to say. # beat
* [It hurt that night. # say]
    Sunniva: It was cold that night. We were all stiff.
    You listen for your knee. It has nothing to add. # beat

// NEW: act tin-out. Out of her uniform pocket
- She's brought {c05_tin == true:the tin with her, the one that says NO.|a peppermint tin out with her. It has tape round it, and on the tape it says NO.} # act: tin-out # aim: Find out what is in Sunniva's tin.

Sunniva: It wasn't the knee. It was me. You wanted something for it, that night, and I gave you two tablets out of here.

Berit: I remember. They were very nice.

Sunniva: They were my mother's, for her back. I never asked if you'd eaten. I put you to sleep on your feet.

Berit: I wasn't asleep. Noor heard me humming, and Piet saw my lips move.

Sunniva: So you were talking in your sleep.

Berit: Is that why you're a midwife?

Sunniva: It's why I ask everybody everything twice. # beat

Sunniva: What do you mean, they were very nice?

Berit: They tasted of mint.

* [Take the tape off. # at: tin-lid # do: hold]

- They're white and round, and the whole corridor smells of peppermint. # object: tin-open # beat # aim: Find out which tin you were given that night.

Berit: So you gave me two peppermints.

Sunniva: No. I had two tins. This was the one with the tablets in.

Berit: Did you look?

Sunniva: I didn't have to look. I knew what was in it.

Berit: You ask everybody everything twice.

Sunniva: Everybody else. # beat

Berit: So where's the other tin?

Sunniva: I finished it that night, to cheer myself up. # beat

Berit: How did you sleep?

Sunniva: Till four the next afternoon. I thought it was grief. # beat

Sunniva: So I had the tablets. And I've been guarding peppermints for twenty years. # aim: none

HANDS: Have one. They're still good.

Berit: So it wasn't you, either. How long did you all wait for me? # aim: Find out what else could have stopped you that night.

Sunniva: As long as a contraction. That's a minute.

Berit: It was four minutes and ten seconds. Pell wrote it down.

Sunniva: Nobody has a contraction for four minutes.

You both watch the hand on her watch go once round. It takes a long time.

EAR: That's one. There were three more, and a bit.

Sunniva: What were you doing, all that time?

* [I was counting something. It wasn't the fives. # say]
* [I don't know. I haven't got anything left to blame. # say]

- Sunniva: You say that as if it was worse than the knee.

Berit: The knee was somebody else.
~ theory = "count"

{ not saw_wall: -> need_six }

* [Is there one missing from the photographs? # say]
    Sunniva: Yes. # beat
    She doesn't say anything else, and you don't ask her twice.
* [Leave the gap in the photographs alone. # at: corridor-wall # do: sit]
    You nearly ask. She looks at you as if she'd heard it, and she pats your knee. # beat

- -> need_six

= need_six
Berit: I need to try Ebb with six people who won't look at me.

Sunniva: In this place? Go and stand by the lifts at six. # aim: Go down to the lifts.

* [Go down to the hall. # at: corridor-end]

- -> six

// ------------------------------------------------------------------
=== six ===
~ c05_stage = "six"

// NEW: scene lift-hall in the morning, with six porters in front of the lifts and Odile in a wheelchair, all of them with their backs to us
Six of your porters are waiting for the lifts, with their backs to you. # scene: lift-hall # way: Down in the hall, at six in the morning. # music: off # aim: Get the porters to help you with Ebb.

Mags: If that's Berit, we're on the clock. Nobody else stands behind people and looks at their feet.

Oskar: One lift's stuck, and the other one's thinking about it. I've got a lady here for the eye clinic, at eight.

Berit: It's six.

Oskar: She doesn't like to be late.

Berit: Then you've got time for a dance. Don't turn round. You only have to breathe.

Wen: How many?

Berit: Out for five, and in for four. When I breathe out, you go low.

Oskar: You told us to keep looking, in case somebody falls.

Berit: This time you listen.

Mags: I can do that. I've been married. # beat

* [Stand round me, with your backs to me. # say]
    ~ ebb_backs = "ring"
    Wen: Like cows in the rain.
* [Stay in your line, just as you are. # say]
    ~ ebb_backs = "line"
    Mags: This one I like.

// NEW: act backs. They walk to where they stand. Oskar puts the brake on the wheelchair first
- Berit: Five, six, seven, eight. # act: backs # learn: ebb-six kind=phrase writes=sure_ebb most=0.9 with=wen at=hall-floor # aim: Dance Ebb for the porters. They breathe when you breathe.

+ [Go on. # learned]

- Oskar: I felt that in my back. When you let go. # aim: none

Wen: It's forty-five. Five nines. I didn't look.

Sunniva gets out of the lift, and nobody gets in. # beat
-> sunniva_asks

// ------------------------------------------------------------------
// Sunniva asks what Pell asks in chapter two and Noor in chapter three, and again after every run. She has her coat over one arm: she walks in from the lift during ebb-six
=== sunniva_asks ===
~ c05_stage = "asks"
Sunniva: {I'm off shift, and I'm not tired. From the top, or this once more?|Again? From the top, or just mine?|You've gone a good colour. Again?|Again?} # music: off # aim: Answer Sunniva.

+ [From the top. # say]
    Sunniva: {From Ambrose on, then. I'll mind the coats.|Out before you start.} # learn: ebb-top kind=top with=sunniva at=hall-floor # aim: Dance all of it, from the beginning to the end of Ebb.
    ++ [Go on. # learned]
    ~ c05_tops++
    { c05_tops:
    - 1: Sunniva: I never saw Noor and Piet. I was always round the back, being sick. # aim: none
        Berit: At rehearsals?
        Sunniva: I was very punctual.
    - 2: Sunniva: That's most of a dance, you know. # aim: none
    }
+ [{This once more.|Ebb once more.} # say]
    Mags: {Backs, everybody.|Backs.} # learn: ebb-again kind=phrase writes=sure_ebb most=0.9 with=wen at=hall-floor # aim: Dance Ebb once more, with the porters round you.
    ++ [Go on. # learned]
+ [{This, by heart.|Ebb, by heart.} # say]
    Sunniva: {Good. Don't count. Your ribs know.|Don't count.} # learn: ebb-heart kind=heart with=sunniva at=hall-floor # aim: Dance Ebb by heart. Hold space, and watch.
    ++ [Go on. # learned]
+ {c05_tops > 0} [All of it, by heart. # say]
    Sunniva: {Then I'll sit down for it.|I'm sitting.} # learn: ebb-top-heart kind=heart with=sunniva at=hall-floor # aim: Dance all of it by heart. Hold space, and watch.
    ++ [Go on. # learned]
+ [{That'll do for now.|That'll do.} # say]
    -> odile

- -> sunniva_asks

// ------------------------------------------------------------------
=== odile ===
~ c05_stage = "decide"

// NEW: act odile-speaks. She doesn't turn the chair, only her head
Odile: One of you is a dancer, or a very careful burglar. # act: odile-speaks # aim: Find out who is in the wheelchair.

It's the lady for the eye clinic. She hasn't turned round. # beat

Berit: Odile?

Odile: I was told it was your knee. I've been listening since six, and that's two good knees.

Odile Rask made Inward. She's eighty-three now, and she can hardly see. # aim: Ask Odile if you are doing it right.

SPINE: One has stood up straight for her all the same.

* [You heard us. Am I doing it right? # say]

- Odile: Right for what? # aim: none

Berit: For you.

Odile: I'm not in it. I only made it. Ask somebody who has to do it.

Sunniva: Well, don't look at me. I've got two nights left before I retire, and a shoulder that won't go into a coat. # aim: Decide how Ebb will be done on the stage.

Sunniva: {mooring_piet == "leave":You let Piet off. |{mooring_noor == "leave":You let Noor off. }}Tell me I needn't dance it.

Berit: You've been dancing it since two o'clock.

Sunniva: In the dark. Go on, say it. I want to hear what it sounds like. # try: ebb

* [Restore it. Sunniva dances it as it was, and comes down on her hands. # decision # voice: SPINE # at: hall-floor # do: stand]
    ~ ebb = "restore"
    ~ heed_spine++
    Berit: You dance it. All five breaths, and the hands at the end. # aim: none
    Sunniva: On this shoulder?
    Berit: On the other one.
    Sunniva: People will hear me land.
    Berit: Yes. They will.
    Sunniva: I've told two thousand women that they could do it. It's a horrible thing to say to somebody.
* [Leave it empty. Six people stand with their backs to a light, and nobody is in it. # decision # voice: BREATH # at: hall-rail # do: stand]
    ~ ebb = "leave"
    ~ heed_breath++
    Berit: You needn't. # aim: none
    Sunniva: Say it again.
    Berit: You needn't. The light comes on, and six people don't look at it. That's all.
    Sunniva: And if somebody asks who the light was for?
    Berit: I don't think that they will.
    Sunniva: No. They don't, as a rule.
* [Remake it. Sunniva stands behind Berit with her hands on her back, and breathes first. # decision # voice: HANDS # at: sunniva # do: hold]
    ~ ebb = "remake"
    ~ heed_hands++
    Berit: You don't dance it. You stand behind me and breathe, and I go when you go. # aim: none
    Sunniva: That's only what I do all night.
    Berit: I know.
    Sunniva: You're terrible at it. You don't let anybody hold you.
    Berit: I was terrible at it at two o'clock this morning.
    Sunniva: You were a bit better by three.

// NEW: act places-ebb. The porters turn their backs, and whoever is not in it walks to the side
-
{
- ebb == "restore":
    // NEW: dance ebb-restored
    The porters turn their backs, and Sunniva walks into the middle. # act: places-ebb # dance: ebb-restored memory=0.1 at=hall-floor # music: ebb-certain # aim: Watch Ebb, as it was.
    She does all five breaths, and comes down on her left hand, and then on her right. # beat # aim: none
    Odile: One of your hands came down before the other, Sunniva.
    Sunniva: The other one's retiring. # music: off
- ebb == "leave":
    // NEW: dance ebb-left
    The porters turn their backs on a piece of clean floor. You can hear them breathe. # act: places-ebb # dance: ebb-left memory=1 at=hall-floor # music: off # aim: Watch the light, and nobody there.
    Sunniva is the only one who looks. She looks at it all the way through. # beat # aim: none
    Odile: Who's dancing?
    Berit: Nobody.
    Odile: It's very well attended.
- else:
    // NEW: dance ebb-remade
    Sunniva stands behind you, and puts both hands flat on your back. # act: places-ebb # dance: ebb-remade memory=0.1 at=hall-floor # music: ebb-remade # aim: Watch Ebb, with Sunniva's hands on your back.
    She breathes, and a moment later so do you. When you run she doesn't come with you, and her hands stay up where your back was. # beat # aim: none
    Odile: There are two of them, and one's late.
    Sunniva: That's her. She's meant to be. # music: off
}

-> ten_o_clock

// ------------------------------------------------------------------
=== ten_o_clock ===
~ c05_stage = "end"

Berit: It was a pity that you cancelled Inward, Odile. # aim: Ask Odile why she stopped Inward.

Odile: I didn't. You all did.

Berit: You told everybody, "It's had its night."

Odile: So it had. And then I said, "Ten o'clock tomorrow."

Sunniva: You never did. I was there.

Odile: I said it to seven backs. Then I stood on that stage in this coat till noon, and nobody came. # beat # aim: none

Sunniva: I was asleep. I'd had the wrong tin.

* [I didn't know. None of us knew. # say]
    Odile: No. Well. I might have rung somebody.
* [Why didn't you ring us? # say]
    Odile: Why didn't you?

// NEW: act lift-opens again, on the other lift. Oskar takes the brake off
- The lift opens. Oskar turns her round to go in backwards. # act: lift-for-odile # aim: Talk to Odile before the lift goes.

Odile: Did you use my note, at least?

Berit: I never understood it. I used it anyway. "Take it inward."

Odile: Nobody listened to the rest of it. "The way you do it when you're by yourself."

BREATH: and it's dark, and nobody's looking, and

Berit: You made me that solo, and I didn't even do it.

Odile: I didn't make that one. I saw it.

* [Where did you see it? # say]

// NEW: act lift-goes. The doors shut on Odile and Oskar
- Oskar: Sorry, it's shutting. Mind your fingers. # act: lift-goes # beat # aim: none

Sunniva: Somebody will have to tell the others about ten o'clock. And your knee. # aim: Go home.

Berit: Yes.

Sunniva: Well, not me. I'm off shift. # act: sunniva-to-door

The other porters take the stairs. Sunniva is at the front door, and this time she's holding it. # act: porters-stairs

* [Go out with her. # at: front-door]

- -> way_out

// ------------------------------------------------------------------
=== way_out ===

// NEW: by, as in chapter three. She has walked the whole length of the rail by then
There's a handrail all along the hall. You're at the end of it before you notice that you haven't touched it. # by: rail-end # until: Walk to the front door. # music: off # beat

HANDS: We forgot.

->->

// ------------------------------------------------------------------
// Said in passing. One function for each scene id. how: near, pass, touch, run, back, early, name, look, try, help, off1, off2, off3.

=== function bark_hospital_street(what, how) ===
{
- what == "lit-windows" && how == "name":
    Look up at the lit windows.
- what == "lit-windows" && how == "look":
    One row is lit, and all the rest are dark. Somebody walks past every window of it, in no hurry, and then walks back.
- what == "ambulance" && how == "name":
    Look at the ambulance.
- what == "ambulance" && how == "look":
    The ambulance has its back doors open, and nobody in it.
    HANDS: Somebody left in a hurry. Or arrived in one.
- what == "night-sign" && how == "name":
    Read the night sign.
- what == "night-sign" && how == "look":
    “Night entrance. Ring once.” Under it somebody has added, “We heard you.”
    HANDS: We only want to ring it twice now.
}

=== function bark_lift_hall(what, how) ===
{
- what == "hall-rail" && c05_stage == "night" && how == "near":
    HANDS: A rail. We like a rail.
- what == "floor-board" && how == "name":
    Look at the board by the lifts.
- what == "floor-board" && how == "look":
    It's been wiped clean. You know the way without it. The training room is at the bottom, under Laundry.
- what == "drinks-machine" && how == "name":
    Look at the drinks machine.
- what == "drinks-machine" && how == "look":
    Water, juice, and something orange in a can. Nothing in it is hot.
    HANDS: One button's worn. It isn't the water.
- what == "night-desk" && how == "name":
    Look at the desk.
- what == "night-desk" && how == "look":
    There's a card on it that says BACK IN FIVE MINUTES. It has gone brown at the edges.
- what == "wheelchairs" && how == "name":
    Look at the wheelchairs.
- what == "wheelchairs" && how == "look":
    {c05_stage == "night":Five of them in a row, all facing the same way. There's room at the end for a sixth.|There are five of them. {c05_stage == "decide" || c05_stage == "end":Odile has the sixth.|The sixth is by the lifts, with a coat in it.}}
- what == "lift-one" && how == "near" && c05_stage == "night":
    KNEE: We're not taking the stairs.
- what == "restore" && how == "try":
    SPINE: She'd be seen to land.
    HANDS: And then it all comes down on the hands.
- what == "leave" && how == "try":
    BREATH: a light, and six backs, and nobody asks
    SPINE: One would want to turn round.
- what == "remake" && how == "try":
    HANDS: It would be her hands, and not us.
    SPINE: One would have to be held in public.
- what == "front-door" && how == "early":
    { c05_stage:
    - "night": HANDS: That's the wrong way. The lifts are over there.
    - "decide": Sunniva: You can't go now. You haven't told me what I'm doing.
    - "end": Sunniva: Ask her. She might bite. She hasn't had breakfast.
    - "asks": Sunniva: Wait. Again, or not?
    - else: Mags: Oi. You've left us standing here backwards.
    }
- what == "thing" && how == "early":
    { c05_stage:
    - "night": HANDS: We want the other lift.
    - "end": Sunniva: Leave that. Some of us have been up all night.
    - else: Mags: Leave that. We're concentrating.
    }
- what == "ebb-six" && how == "off1":
    Mags: Are we in or out?
- what == "ebb-six" && how == "off2":
    EAR: It's five out and four in.
- what == "ebb-six" && how == "off3":
    Six backs have stopped, and they're waiting for yours.
- what == "ebb-six" && how == "help":
    Wen: Out's the long one.
- what == "ebb-again" && how == "off1":
    Oskar: I'm still in. Am I meant to be in?
- what == "ebb-again" && how == "off2":
    EAR: It's four in, and then you let go.
- what == "ebb-again" && how == "off3":
    Nobody turns round. You can see that they'd like to.
- what == "ebb-again" && how == "help":
    Sunniva: Let go first. The rest comes after.
}

=== function bark_maternity_corridor(what, how) ===
{
- what == "corridor-rail" && c05_stage == "bed" && how == "near":
    HANDS: There's a rail here too.
- what == "night-lamp" && how == "near":
    BREATH: everybody's asleep, and they're all doing it, in and out
- what == "tea-cups" && how == "name":
    Look at the two cups of tea.
- what == "tea-cups" && how == "look":
    They're on the window sill, side by side. She hasn't touched either of them.
- what == "harbour-window" && how == "name":
    Look out of the window.
- what == "harbour-window" && how == "look":
    You can see the harbour from here. The cranes are dark. The water has all the lights.
- what == "slippers" && how == "name":
    Look at the slippers.
- what == "slippers" && how == "look":
    Two pairs, outside two doors. They both point home.
- what == "corridor-end" && how == "early":
    { c05_stage:
    - "bed": HANDS: That's too far. Go back a bit.
    - "talk": Sunniva: Sit down. I haven't told you yet.
    - else: Sunniva: Come back. We've only got till the next bell.
    }
- what == "thing" && how == "early":
    { c05_stage == "bed":
        HANDS: Not now.
    - else:
        Sunniva: Leave that. Look at me.
    }
- what == "ebb-bed" && how == "off1":
    Berit: Don't hold your breath. It stops when you do.
- what == "ebb-bed" && how == "off2":
    KNEE: It's the brakes. It's not me.
- what == "ebb-bed" && how == "off3":
    Ines: Are we there?
- what == "ebb-bed" && how == "help":
    Berit: Breathe out, and lean. It wants to roll.
- what == "ebb-three" && how == "off1":
    Sunniva: Not yet. You've still got some left.
- what == "ebb-three" && how == "off2":
    HANDS: Something's holding on. It might be us.
- what == "ebb-three" && how == "off3":
    Sunniva waits, right down there, as if she had all night.
- what == "ebb-three" && how == "help":
    Sunniva: Sit back, as if there was a chair. There isn't one.
- what == "ebb-four" && how == "off1":
    Sunniva: And out. All of it.
- what == "ebb-four" && how == "off2":
    BREATH: up, and up, and now you have to give it back
- what == "ebb-four" && how == "off3":
    Sunniva looks along the doors. Nobody has woken up.
- what == "ebb-four" && how == "help":
    Sunniva: Run on the breath in. When you're full, let it go.
- what == "ebb" && how == "off1":
    Sunniva: Not yet. Let go.
- what == "ebb" && how == "off2":
    EAR: It's always nine. Only the legs change.
- what == "ebb" && how == "off3":
    Sunniva hangs there with you. She's used to waiting.
- what == "ebb" && how == "help":
    Sunniva: Out's five. In's four. The rest is only where you happen to be.
}

=== function bark_midwives_room(what, how) ===
{
- what == "sideways-chair" && how == "name":
    Look at Sunniva's chair.
- what == "sideways-chair" && how == "look":
    One of the arms is worn right down, where her knees go. The rest isn't far behind.
- what == "knitted-uterus" && how == "name":
    Look at the pink knitted thing.
- what == "knitted-uterus" && how == "look":
    It's a bag in pink wool, washed soft, with a drawstring at one end.
    { c05_stage == "things":
        HANDS: It's a hat. It isn't a hat.
    - else:
        Sunniva: It's a womb. Everybody tries it on. Don't.
    }
- what == "night-kettle" && how == "near":
    HANDS: It's still hot. It's always still hot.
- what == "exam-bed" && how == "near" && c05_stage == "room":
    KNEE: We don't need a lie-down.
- what == "peppermint-tin" && how == "touch" && c05_stage != "things":
    Sunniva: Not that one. There's a biscuit tin.
- what == "midwives-out" && how == "early":
    { c05_stage:
    - "room": Sunniva: Sit down. Nobody's having anything for five minutes.
    - "things": You can hear her clogs, a long way off. She said to stay here.
    - "held": Sunniva: Oh no you don't. We had a swap.
    - else: Sunniva: You're not going out there with half of it.
    }
- what == "thing" && how == "early":
    { c05_stage == "things" || c05_stage == "learn":
        HANDS: Not that one.
    - else:
        Sunniva: Leave that.
    }
- what == "ebb-held" && how == "off1":
    Sunniva: Not yet. Let go.
- what == "ebb-held" && how == "off2":
    HANDS: We're not holding anything. All right. We are.
- what == "ebb-held" && how == "off3":
    Her hands don't push. They only wait there.
- what == "ebb-held" && how == "help":
    Sunniva: You don't have to do the out. You only have to stop doing the in.
- what == "ebb-one" && how == "off1":
    Sunniva: You're holding your breath. I should know.
- what == "ebb-one" && how == "off2":
    EAR: It's five, and then it's four.
- what == "ebb-one" && how == "off3":
    Sunniva stays down there, breathing out, till you come.
- what == "ebb-one" && how == "help":
    Sunniva: Breathe out first. Then go low with it.
- what == "ebb-two" && how == "off1":
    Sunniva: Wait for it. It's coming.
- what == "ebb-two" && how == "off2":
    BREATH: slowly, there's lots, there's no hurry at all
- what == "ebb-two" && how == "off3":
    Sunniva's arm goes up by itself, to show you when.
- what == "ebb-two" && how == "help":
    Sunniva: Only the one arm goes up. The rest of you stays folded.
}
