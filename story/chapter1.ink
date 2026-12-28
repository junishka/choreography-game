// MARKING
// Chapter 1: Laying Out
//
// Durable state lives in state.ink and is described in outline.md.
// Variables starting with c01_ matter only inside this chapter.
//
// The tags are listed in outline.md under "Tags for play". The five learning places are
// tram-hands, laying-out-tape, ambrose-down, laying-out and laying-out-places.
// The bark_ functions at the end hold what is said in passing. The world calls them and a
// text build never does, so nothing in them may be needed.
// A count that comes back comes back changed. See the handmade rules in outline.md.
// The sentence that comes back grown by one is the last three lines of the chapter.

INCLUDE state.ink

VAR c01_objects = 0
VAR c01_questions = 0
VAR c01_way_in = ""
// Where the shop has got to: "in", "dance", "look", "help", "decide". The door and Ambrose answer by it.
VAR c01_stage = "in"
VAR c01_met_any = false
VAR c01_met_knee = false
VAR c01_met_spine = false
VAR c01_met_breath = false
VAR c01_met_hands = false

-> training_room ->

// ------------------------------------------------------------------
=== training_room ===

The poster says to bend your knees. It is the least useful sentence in the building. # chapter: Laying Out # scene: training-room # music: off

Berit: You won't get hurt lifting. You'll get hurt lifting while thinking about lunch.

KNEE: Nine hours standing yesterday. I've made a note of it.

You ask for a volunteer. A hand goes up behind the porters, a good deal older than the other hands.

She folds her arms on her chest and waits to be collected. # move: pell to=lino

HANDS: Bitten nails, right hand only. That hand used to hold a pencil and a stopwatch at the same time.

Pell: I've had a fall. I'm a dead weight and I have opinions. Carry on, Lome.

Nobody here calls you Lome. # beat

* [Kneel beside her and ask where it hurts. # voice: HANDS # at: pell # do: kneel]
    ~ heed_hands++
    Berit: Does anything hurt?
    Pell: Only the lighting.
    HANDS: Waxed cotton. A pencil in the lining, gone through the pocket. She eats standing up.
    She was waiting to see if you would grab.
* [Stand where they can all see, and talk her up. # voice: SPINE # at: poster # do: stand]
    ~ heed_spine++
    Berit: Nobody is going to lift this lady. She is going to get up, and I am going to stand here and be in favour of it.
    Berit: Hands and knees. Now you're a table.
    A porter at the front writes down the word table and underlines it.
* [Lie down on the floor next to her. # voice: BREATH # at: lino # do: lie]
    ~ heed_breath++
    BREATH: and it's cool down here, and the ceiling's miles off, and when did we last
    Berit: This is what they're looking at. Eleven ceiling tiles and the inside of your nose.
    Pell: You always did go down early.
* [Fetch the hoist. # voice: KNEE # at: hoist # do: hold]
    ~ heed_knee++
    KNEE: Hoist. That's what it's for.
    She leaves the ground with her ankles crossed, revolving slightly, like a piano going out of an upstairs window.
    Pell: I have called flying cues with less ceremony than this.

- The porters clap, because they are nice. You send them for coffee. # move: porters to=off

Pell: You were always good at where the weight was.

Berit: You could have telephoned.

Pell: You'd have been out. How's the knee?

You wait. Your knee has a view on most things by nine in the morning. It has nothing to say to Pell. # beat

Berit: It gets me about.

-> commission

// ------------------------------------------------------------------
=== commission ===

Pell: They're knocking the Weighhouse down. The flood barrier has to go somewhere, and it turns out we're standing on it. # move: pell to=skeleton

Pell: So I have it for six weeks. Lights, heating in one dressing room, and a last night that nobody has thought to ask me about. I want to put Inward back on.

The hoist, which you haven't locked, rolls a hand's width by itself and stops. # beat

KNEE: No.

Berit: There isn't an Inward. It was never written down.

Pell: We had a video camera, and Odile sold it to pay for the wood. It got in front of an audience once, as far as the middle.

Pell: So it's in the seven people who did it, or it's nowhere. I've got addresses.

Berit: Eight people. # beat

Pell: Eight. Yes. I wondered which of us would say it.

-> pell_questions

= pell_questions
{ c01_questions >= 2: -> pell_list }

* [Why me? # at: skeleton]
    Pell: You knew everyone's part. You used to stand at the back and do all of them at once with your fingers. It drove Casimir up the wall.
    HANDS: We were nosy.
    ~ c01_questions++
    -> pell_questions
* [Is Odile alive? # at: wall-switches]
    Pell: Odile is eighty-three, she can't see her own hand, and she shouts at the radio. She said she only made it, so she's the last person to ask.
    Pell: Then she said, start with Ambrose, and shut the door, there's a draught.
    ~ c01_questions++
    -> pell_questions
* [What did the others say? # at: training-door]
    Pell: Six of them told me they've forgotten it, and then said, ask Berit. Emeric picked up. I could hear water. Then he put it down again, very gently.
    Pell: Not one of them asked me how I was.
    ~ c01_questions++
    -> pell_questions

= pell_list
She gives you an index card. Seven names, seven addresses. Where the eighth would be she has ruled a line and written nothing on it.

Pell: You get me those seven. The middle was yours. I'll ask you for the middle last, and you can say no to my face.

* [Take the card. # at: index-card]
    There's a phone number on the back for a boiler man.
    SPINE: It may be observed that one has not said no.
    KNEE: I said no. I said it first.
* [Say you'll look at the card. Only look. # voice: KNEE]
    ~ heed_knee++
    Berit: I'm not saying anything, I'm looking at it.
    Pell: That's all a rehearsal is.
* [Ask what happens if it's gone from all of them. # voice: BREATH]
    ~ heed_breath++
    Pell: Then I'll light an empty stage for fifty-one minutes. I've lit worse.
    BREATH: and that would be, actually that would be

- Pell: Ambrose Tull. Eleven, Patten Row. He goes first because he went first. It's a spring tide tonight, so he'll be in. # hold: index-card

She looks down at your feet.

Pell: You'll want better shoes. # move: pell to=off

-> tram

// ------------------------------------------------------------------
=== tram ===

The wheel knocks over the rail joints. Five, and then a gap, and then six. Your hands have joined in. # scene: tram-nine # music: pulse-lost # pace: still

They are doing it small, in your lap, over the handbag. Fingers for feet. Dancers call it marking. It's how you keep your place. # dance: inward-marked memory=0.95

You haven't danced since you were twenty-four.

HANDS: We do this most days. You're usually reading.

A child on the opposite seat takes a mitten out of her mouth, and walks two fingers along her own knee. # learn: tram-hands kind=count

+ [Go on. # learned]

- She has had it from you in one go, across an aisle, on a tram. # beat

Child: What is it?

Berit: It's somebody putting some shoes down.

Child: Why?

* [For somebody who's late.]
    Berit: Because somebody's late, and they'll need them.
    The child does it again, more carefully, and pats the place afterwards.
    HANDS: It's better with the pat.
* [I've forgotten. I'm on my way to ask.]
    Berit: I've forgotten. I'm on my way to ask a man.
    Child: Write it down this time.
    SPINE: One feels one has been given a note by the director.

- They were all there that night, all the parts of you. They ought to be able to say what happened. # music: off

* [Ask your knee. # at: knee # do: hold]
    ~ asked = "knee"
    ~ heed_knee++
    KNEE: Next stop's ours.
    It isn't. There are four more.
    KNEE: Then we'll stand.
    You stand, the whole way to the harbour, with empty seats on both sides. # pace: walk
* [Ask your spine. # at: back # do: hold]
    ~ asked = "spine"
    ~ heed_spine++
    SPINE: One withdrew. There were artistic differences. One left by the stage door with one's bag packed and one's hair still up.
    You were twenty-four. You had an opinion about soup.
    There was a bag. You remember the zip.
* [Ask your breath. # at: chest # do: hold]
    ~ asked = "breath"
    ~ heed_breath++
    BREATH: and we lost count, that's all, it was fives, it was five and five and five with no edge on it anywhere, and they were waiting, and it went in and in and in
    You make it go out. There's rain in this memory, you're nearly sure. A wet coat, a street. You asked about a theatre.
* [Ask your hands. # at: hands # do: hold]
    ~ asked = "hands"
    ~ heed_hands++
    HANDS: We weren't there.
    You look at them. One thumb is going round and round the other.
    HANDS: It was dark and we were holding a curtain. Ask someone who was doing something.

- Harbour, says the driver. Mind the water. # pace: walk

-> patten_row

// ------------------------------------------------------------------
// The walking game starts here until the two scenes above can be played. The whole chapter, read
// as text, goes from the tram to patten_row and never passes through this knot.
=== slice_opening ===

You are Berit Lome, once a dancer. Now you teach hospital porters to lift people.

Twenty years ago you were the eighth dancer in a piece called Inward. On its opening night it stopped halfway, and it was never shown again.

In six weeks the theatre will be pulled down. Pell, who was the stage manager, wants to show Inward there first.

Nobody wrote it down. The other seven dancers each remember one part. The first is Ambrose Tull, who makes pattens, wooden soles for wet streets. # aim: Find Ambrose Tull's shop.

-> patten_row

// ------------------------------------------------------------------
=== patten_row ===

This is Patten Row, beside the harbour. When the tides are at their biggest, the sea comes up through the drains, twice a day for three days. It has done so since 1611, and nobody is surprised. # scene: patten-row # tide: half # light: tull-shop # aim: Find Ambrose Tull's shop.

* [Go into the shop with the wooden soles in the window. # at: shop-door]

- A man wipes one palm down his apron, then the other. He is busy at his workbench, and he doesn't come to meet you. This is Ambrose Tull, the first of the seven. # scene: tull-shop # until: Walk in to Ambrose, at the workbench. # aim: Listen to Ambrose. He remembers the first part.

Ambrose: You're wearing the wrong shoes for this street.

Berit: Hello, Ambrose. Pell sent me.

Ambrose: Pell told us when to walk on, every night for years. We're still doing it.

Ambrose: Your shoes used to be size thirty-seven and a half. Those are thirty-eight. Everyone's feet grow.

Ambrose: This was my uncle's shop. My daughter thinks I make shoes because of what happened to us on that stage. I make them because I've got a lease.

KNEE: Good answer.

Berit: Pell says you had the first part. Laying Out.

Ambrose: I told Pell I'd forgotten it. Then I found I had closed the shop and was trying to do it.

Ambrose: Seven of us walked on, one behind another. Each of us put out a pair of pattens for somebody who was late, so they could walk home through the water. It took six minutes. This is all I've got left.

He puts down his knife. His weight settles into his heels, and he is a dancer again. He walks seven steps and puts a pair of pattens on the bench. # dance: laying-out-warped memory=0.85 at=bench

Ambrose: I'm sure of the seven.

SPINE: He is right. One remembers it exactly.

BREATH: but the music didn't go in sevens, it went a short one and then a long one, like stairs in somebody else's house

Your spine remembers the steps. Your breath remembers the music. They don't agree.

Ambrose: Well. Ruth, who wrote the music, made us a tape to practise with. Listen.

-> the_tape

// ------------------------------------------------------------------
=== the_tape ===

He puts a cassette in the player on the bench. The label says LAYING OUT, FOR FEET, in green ink. # object: rehearsal-tape

HANDS: Mended with nail polish. Somebody loved this tape, or stood on it.

On the tape a chair creaks, in a room twenty years ago. A piano plays five notes going up, then the same five and one more. Over it a woman calls the counts. She sounds bored. # music: tape-laying-out

Ambrose: That's Ruth. She lives with Hedda now, one of the seven. She used to say, if you want a tune, go home and whistle.

~ c01_stage = "dance"
Ambrose: Take a pair of pattens and walk it with me. Seven steps, then put them on the bench. # learn: laying-out-tape kind=count with=ambrose # aim: Walk the seven steps with Ambrose.

+ [Go on. # learned]

- Ambrose: I've finished, and she's still playing. # beat

He has put his pair on the bench and turned away. The piano goes on for four more notes, and nobody is moving.

Berit: Your seven, and then four more. The music is eleven counts long. What did you all do in the last four? # aim: Find out what you all did in the last four counts.

Ambrose: Nothing. We'd put the pair on the bench by then.

{
- heed_hands >= 2:
    HANDS: It's the bench. Everything he does stops at the bench.
    Berit: Was there always a bench?
    Ambrose moves a pot of glue off it.
    Ambrose: Where else would I put them?
- heed_spine >= 2:
    SPINE: The tape is at fault. The man's posture is flawless. One would change nothing.
    You have known your spine for forty-four years. It only praises people like this when it is hiding something.
    Ambrose does up a button that was undone when you came in.
- heed_breath >= 2:
    BREATH: and he holds it, did you hear, he puts them on the bench and stops breathing, and he doesn't start again till he's turned away
    Berit: You hold your breath after the seven.
    Ambrose: Do I? Nobody ever told me.
- else:
    HANDS: It's fine. It's nice. Feel the leather on these.
    Your hands are changing the subject. They do that when something is missing.
}

The piano starts again. Then it is cut off, and a football crowd roars, and somebody scores. # music: off

Ambrose: That's Joris, my husband. He recorded a match over the rest of it. # beat

Ambrose: It was a good match. I'll make us some tea. Have a look round. # move: ambrose to=kettle-curtain # light: stove
~ c01_stage = "look"

-> shop

// ------------------------------------------------------------------
=== shop ===
{ c01_objects >= 5: -> shop_done }
{
- c01_objects == 3:
    Ambrose has put a cup of black tea beside you, the way you used to drink it. You take milk now.
}

* [Look at the wooden feet on the long shelf. # at: eight-lasts]
    -> lasts
* [Look at the pair of pattens in the window. # at: eighth-pair]
    -> pair
* [Look at the paper in the toe of a boot. # at: programme-stuffing]
    -> programme
* [Look at the green thing in plastic, on a hook. # at: green-kneeler]
    -> kneeler
* [Look at the long pole by the door. # at: boathook]
    -> hook
* { c01_objects >= 3 } [Go back to the bench. Ask Ambrose to show you again. # at: ambrose]
    -> shop_done

= lasts
Eight wooden feet, for building shoes around. Each has a dancer's name on the ankle, one for each of the eight in Inward. Yours says LOME, and it is much the darkest. # object: eight-lasts

KNEE: I liked that foot. It did its share.

Ambrose: Half the women in this town are your old size, so I use yours for all of them. You've been very good for business.

So your foot, aged twenty-four, has been walking about this town for twenty years. You have stood behind it in queues. # beat
~ saw_lasts = true
~ c01_objects++
-> shop

= pair
A pair of pattens, and a card that says NOT FOR SALE, written by a man who has been asked. Under one sole is a strip of the pink tape that marks places on a stage. # object: eighth-pair

In Laying Out seven people each put out a pair. Then Ambrose walked out alone and put out one more, for the dancer who came on last. That was you. This is the eighth pair.

{
- asked == "hands":
    HANDS: Never seen them before.
    You hadn't asked your hands.
- heed_spine >= 1:
    SPINE: One would have seen them clearly from the side of the stage.
    HANDS: We never saw them. # beat
- else:
    On opening night you stood at the side of the stage, as near to them as the width of this shop. You remember only the smell of the curtain.
}

Ambrose: Those aren't for sale. # beat

He turns his back and dries a cup. You can hear that it was dry already. # move: ambrose to=kettle-curtain
~ saw_pair = true
~ c01_objects++
-> shop

= programme
It is a programme. INWARD, a new work by Odile Rask, who made the dance and told you all how to do it. Its eight parts: Laying Out. Herring. Mooring. Ebb. Reeds. The Holding. Inward. Flood. # object: programme-stuffing

Ambrose: The theatre was throwing those away, six hundred of them. It's lovely paper. It dries a boot in one night.

The seventh part has one name beside it, yours. It was your solo. Your name has been inside a size forty-four boot since Tuesday.

* * [Keep the programme. # voice: HANDS # at: coat]
    ~ heed_hands++
    ~ kept_programme = true
    HANDS: He saw us take it. He's decided he didn't.
* * [Put it back in the boot. It's working. # voice: KNEE # at: boots]
    ~ heed_knee++
    KNEE: Good. Useful. Best review that show ever had.
- -
~ saw_programme = true
~ c01_objects++
-> shop

= kneeler
A thick green pad for kneeling on in a garden, never opened, with the price on. There isn't a plant in the place. # object: green-kneeler

Ambrose: My daughter gave me that. Femke. I had a new hip put in two years ago. It's better than the other one. It's Swiss.

Ambrose: The hospital said, off you go, Mr Tull, you can kneel, you can do what you like. I hadn't asked.

{
- heed_knee >= 2:
    KNEE: That hip doesn't hurt him. It's something else. # beat
    KNEE: Don't ask me how I know.
- else:
    KNEE: So he can. And he doesn't.
}

* * [Take the plastic off the pad. # voice: HANDS # at: green-kneeler # do: hold]
    ~ heed_hands++
    ~ opened_kneeler = true
    The plastic makes a tremendous noise. Neither of you mentions it.
    Ambrose: Femke will think I've met someone.
* * [Leave it wrapped, and walk away. # voice: KNEE # away]
    ~ heed_knee++
    Ambrose lets out a little air through his nose. It could be thanks.
- -
~ saw_kneeler = true
~ c01_objects++
-> shop

= hook
A boathook: a long pole with a brass hook, for pulling boats in. # object: boathook

Ambrose: That was Joris's, off the ferry he worked on. He said they'd given it to him. I never saw a letter.

Ambrose: He died four years ago, in March. His heart. He was doing a crossword.

Ambrose: When the tide's this big I still put his pattens out on the harbour steps. I don't think he's coming home. It's only that the row looks wrong with a gap in it.
~ saw_hook = true
~ c01_objects++
-> shop

// ------------------------------------------------------------------
=== shop_done ===
~ c01_stage = "help"

Berit: Show me Laying Out again. We'll look for the last four counts. # light: bench # aim: Choose a way to help Ambrose find the last four counts.

Ambrose: It'll be the same as before.

Odile, who made the dance, is eighty-three, and she has refused to help. But she had a rule. If you forget a step, go back to the last thing you were sure of, and start from there.

* [Ask Ambrose to count all eleven aloud. # voice: SPINE # at: ambrose # do: hold]
    ~ heed_spine++
    ~ c01_way_in = "count"
    Ambrose: Five, six, seven. And then there's four more. There are. Seven to get there, and four to. # beat
    He can't finish the sentence, so he does it with his hand, letting it sink a little on each count. Halfway through the four it hits the bench.
    Ambrose: The bench is in the way. I'm still going when I get to it.
* [Ask Ambrose what the other dancers did in the last four. # voice: BREATH # at: eight-lasts]
    ~ heed_breath++
    ~ c01_way_in = "others"
    He reads three of the names on the wooden feet.
    Ambrose: Sunniva went slowly, like a coin settling. Casimir left it till the last count, so we'd worry. Hedda did it on one hand, as if she'd dropped some money.
    BREATH: but where, he's telling us how they went and not where they went to, and
    Berit: And where were you?
    Ambrose: Next to Hedda. # beat
    He puts out a hand to show you where. It is lower than the bench.
* [Take a pair of pattens down from the wall. Hold it low, so he has to reach. # voice: HANDS # at: nail-pair # do: carry]
    ~ heed_hands++
    ~ c01_way_in = "pair"
    HANDS: Don't help him. Just be where the weight's going.
    He leans over the bench for the pair. It is further than he expected. He starts to fall, and his left hand grabs the edge.
    Ambrose: I know that. The moment before you catch yourself. We had that in the dance.

- He looks past the bench, at the floor, for a long time. He is working something out.

A bell starts up along the harbour. It means that the water is rising.

Ambrose: That's the tide. I have to put my husband's pattens out before the water comes. We'll finish this after. Come and hold the lamp for me. # hold: lamp # move: ambrose to=berit # light: tide-steps # aim: Go out of the shop door with Ambrose.

-> tide_steps

// ------------------------------------------------------------------
=== tide_steps ===

These are the tide steps, where the street goes down into the harbour. Every house with somebody still out has put a pair on the top step. Laying Out was made from this. # scene: tide-steps # aim: Follow Ambrose along to the steps.

You have danced it, and you have never stood here with a lamp.

{ not saw_hook: Ambrose has a boathook, a long pole for pulling boats in, and a pair of pattens, size forty-six. They were his husband's. He says that Joris died four years ago, in March. He says it to the pole. }

{ opened_kneeler: He has brought the green kneeling pad too, under one arm, and appears to be as surprised by it as you are. }

There is a gap in the row for Joris's pair. Ambrose doesn't want to kneel to fill it. He hangs the pair on the boathook and tries to lower it from where he stands. It swings, and won't land straight. # act: pole-out # until: Follow Ambrose along to the steps. # aim: Choose a way to help Ambrose set the pair down.

* [Let him do it his way. # voice: KNEE # at: lamp # do: stand]
    ~ heed_knee++
    KNEE: He's got a system. Leave him his system.
    The pair lands, and goes over on its side.
    Ambrose: It usually works.
    He gives up, and leans the pole on the railing. # act: pole-down
* [Tap the count for him on the lamp, seven and then four. # voice: SPINE # at: ambrose # do: hold]
    ~ heed_spine++
    You tap the glass with a fingernail, and stop before the end of the four.
    SPINE: Good. One need not always finish.
    On the four his hands went down, and the pole was too long to go with them. He leans it on the railing. # act: pole-down
* [Get down on the step first, to show him that it is safe. # voice: BREATH # at: top-step # do: lie]
    ~ heed_breath++
    KNEE: Oh, you're joking.
    BREATH: and ha, the ground's further away than it was, and the whole harbour's up on its edge from here
    Berit: The ground's still here, Ambrose. It's cold. But it's here.
    He laughs so much that he can't hold the pole steady. He leans it on the railing. # act: pole-down
* [Put your hand on the pole, next to his. # voice: HANDS # at: boathook # do: hold]
    ~ heed_hands++
    You can feel his weight in it. He isn't steering the pole. He's leaning on it.
    HANDS: He's so tired.
    You take his weight, and he lets you. Now he doesn't need the pole, so you lean it on the railing. # act: pole-down

- Ambrose: It'll have to be done by hand, then. If I get down there, I may not get up.

Berit: I teach people how to lift people. I'll get you up.

{
- opened_kneeler:
    You put the green pad on the stone for him. It is a ridiculous green. # act: kneeler-down
- else:
    You put your coat on the stone for him, with the good side down. # act: coat-down
}

KNEE: Lean on me, both of you. I've got it. # learn: ambrose-down kind=lean with=ambrose # aim: Help Ambrose kneel on the step.

+ [Go on. # learned]

- Ambrose: Wait. I know this. Seven steps, and then down here, for four. Get me up, and we'll do it from the start. # learn: laying-out kind=count writes=sure_laying_out most=0.8 with=ambrose at=top-step # aim: Dance it with Ambrose: seven steps, then four counts down.

+ [Go on. # learned]

- Now you can see all seven of them. They come on with the walk. Then they go down, ankle, shin, hip, and the hand sets the pair on the ground last. # dance: laying-out memory={sure_laying_out >= 0.4:{1 - sure_laying_out}|0.6} at=top-step # aim: Watch Laying Out as it used to be.

Under it the music goes its own way, a short five and a long six. On the eleventh count the feet and the notes come out together. They were both right, your spine and your breath. # music: laying-out-certain

You had thought it was a dance about shoes. You get all the way down on the floor for somebody who isn't there, and then you do it again.

{
- c01_way_in == "count": Ambrose: That's the four. I was still going, because the ground was down here.
- c01_way_in == "others": Ambrose: That's the four. I was down here, next to Hedda.
- else: Ambrose: That's the four. I kept thinking the bench had been in it. There wasn't any bench. We went to the ground.
}

He sets Joris's pair in the gap in the row, quickly, without looking. His hand stays on it. # act: joris-set

You count how long, because somebody should. He's well past eleven. # music: off

-> the_question

// ------------------------------------------------------------------
=== the_question ===

You sit down on the step beside him. The water takes another stair with a small kissing sound. # act: sit # pace: still # tide: high # aim: Hear what Ambrose wants to ask.

Ambrose: Can I ask you something about opening night, while I'm down here?

Ambrose: Was it because of the shoes?

{ not saw_pair: He means a pair of pattens. It stands by itself in his shop window. }

Ambrose: I had the eighth pair, the one we put out for you. I walked out with it, I put it on the mark, I went back to my place. When it was time for your solo the seven of us stood still and waited. And you didn't come on.

So he has said it. Inward stopped because of you. You had wondered how you would tell the seven that, and of course they know. They were there. # beat

Ambrose: And I looked at that pair, and it was the wrong way round. I'd set it toes out, pointing off the stage. As if it was for somebody leaving.

Ambrose: The band played the same five notes round and round, because they couldn't move on till you did. Ten minutes, it was. I stood and looked at those shoes telling you to go.

{
- asked == "spine": SPINE: One did leave. One's bag was packed. It would be quite reasonable to let him blame the shoes.
- asked == "breath": BREATH: and five and five and five, and it wasn't ten minutes, was it, it wasn't anything like
- asked == "hands": HANDS: We told you. We weren't there. We never saw any shoes.
- else: You have always told people it was your knee. You wait for your knee to say so now. It says nothing. If it wasn't your knee, then you don't know what it was.
}

For twenty years Ambrose has thought it was his fault. It hadn't crossed your mind that anyone but you blamed themselves. # aim: Tell Ambrose why you didn't come on.

* [It was my knee.]
    ~ told = "knee"
    Berit: It was my knee, Ambrose. It gave way, at the side of the stage. It wasn't anything to do with you.
    It comes out smooth. You've said it to a husband, two doctors and a man at the bank.
    He looks at the knee. It is folded right under you on the wet stone, and you've been sitting on it for some minutes. # beat
* [I don't know what it was.]
    ~ told = "unknown"
    Berit: I don't know why I didn't. I've always said it was my knee.
    You have never said those two sentences one after the other before.
    Ambrose: I thought you'd know. All this time I thought, well, at least she knows.
    Berit: I thought one of you would.
* [It wasn't the shoes.]
    ~ told = "shoes"
    Berit: It wasn't the shoes. I promise you.
    Ambrose: How do you know?
    Berit: Because I never saw them.
    Ambrose: They were as near to you as that wall.
    HANDS: Change the subject.

- Ambrose: Well. I've asked you now.

He pats Joris's pattens, twice, as you would a dog that was staying behind. # aim: Help Ambrose stand up.

Ambrose: How did I use to get up from this, in the dance?

Berit: You didn't. You rolled out of the way, and the next dancer jumped over you. Casimir, usually.

* [Take him wrist to wrist, and lean back. # at: ambrose # do: hold]

- The grip holds. His watch strap digs in. For a second there's no telling which of you is being lifted. # act: stand # beat # pace: walk

KNEE: Got him.

-> decision

// ------------------------------------------------------------------
=== decision ===
~ c01_stage = "decide"

You are back in the shop, and the stove is lit. # scene: tull-shop # light: stove # aim: Decide how Laying Out will be done on the stage.

Ambrose: So that's where the last four counts went. Down to the ground. I'd put a bench there instead.

Ambrose: You find a part, and then what?

Then somebody has to say how it goes on the stage. That used to be Odile, sitting among the empty seats with her coat on. Now it is you.

Ambrose: I had the first pair and the eighth. So I'm down on the floor twice, every time we dance it. I can do it. I'm only telling you what it takes. # try: laying-out

* [Restore it. He goes down to the floor in the four, as it was made. # decision # voice: SPINE # at: boathook # do: hang]
    ~ laying_out = "restore"
    ~ heed_spine++
    Berit: We do it as it was. I'll stand next to you till you don't want me.
    Ambrose: Odile made that on me when I was forty. I complained then. It'll hurt.
    Berit: Yes. Some days.
    Ambrose: No, I'm agreeing with you.
* [Leave it empty. The pairs are already set, and nobody is seen to set them. # decision # voice: BREATH # at: stove # do: sit]
    ~ laying_out = "leave"
    ~ heed_breath++
    Berit: The lights come up and the pairs are already there. The full six minutes, and nobody comes.
    Ambrose: So you'd see that it's been done, but not who by. That's housework, that is.
    Ambrose: I could carry them on, though? Before the audience comes. Then I'd know.
* [Remake it. The pairs go from hand to hand, at the height of the bench. # decision # voice: HANDS # at: ambrose # do: carry]
    ~ laying_out = "remake"
    ~ heed_hands++
    Berit: You've done it at that height for years. We could let it stay.
    Ambrose: That isn't what Odile made. She'll throw a shoe.
    Berit: She'll throw it at bench height.
    Ambrose: I did like it down there, though. Once I was there.

- Ambrose lends you a pair of pattens, size thirty-eight. You walk home in them through the flood, with dry feet. # scene: patten-row # tide: slack # hold: none # aim: none

-> weighhouse

// ------------------------------------------------------------------
=== weighhouse ===

GOODS INWARD, it says over the door. Odile got her title from it. She let the critics think it was something deeper. # scene: weighhouse-lobby # tide: low # light: pass-door

* [Through the pass door, in the dark. # at: pass-door]

- Your feet do the two steps down before you can warn them. It smells of dust and rope. # scene: weighhouse-stage

Pell: When you're ready. Or not. He's brought eight pairs in a laundry bag and I've got a flask.

* [Lie on your back and let the floor have you. # at: bare-stage # do: lie]
    A bone at a time. At twenty-four that took a minute. Now it takes nine, and the left shoulder won't.
    A leg goes out to the side, only to see. It goes to where it used to go. When you look, it's a good foot and a half lower than that. # beat
    BREATH: and it's up, though, and it's ours, and it's up
* [Start with Ambrose. # at: ambrose]
    KNEE: No warm-up. I'm writing that down.

- You walk everyone who isn't here. # learn: laying-out-places kind=place writes=sure_laying_out most=0.9 with=ambrose

+ [Go on. # learned]

- Berit: Take it inward a bit.

It was the only note Odile ever gave. It could mean smaller, or slower, or stop showing me your neck.

Ambrose: Which sort?

You haven't the least idea. There's nobody behind you to look round at. # beat

{
- laying_out == "restore":
    For the first pair you're beside him. For the second you have moved off a little, and he hasn't noticed. # dance: laying-out-restored memory=0.1 # music: laying-out-certain
    He goes down like a man getting into cold water, by stages, with his eyes open. It takes him three goes to get up.
    Ambrose: Twenty years ago that was easy, and I was thinking about my supper. # music: off
- laying_out == "leave":
    He sets seven pairs, and goes and sits in row C. Nobody comes. # dance: laying-out-left memory=1
    You could swear to one of the people. It's in the way the pairs stand, a little pigeon-toed on the left.
    Ambrose has his arms folded. His right foot, on the carpet, is doing the walk.
- else:
    There's a place in the turn where your weight goes into his palm and he gives it back. # dance: laying-out-remade memory=0.1 # music: laying-out-remade
    The last pair goes down on the hook, and it swings. There's nobody on the floor. You miss them, and you do it again.
    Ambrose: It's like doing the washing-up with a lot of people. # music: off
}

That leaves the eighth pair. He puts it in your hands. The boards still have half a cross in pink tape. # hold: eighth-pair # light: tape-cross

Ambrose: Which way?

* [Toes facing home. # at: tape-cross-home # do: carry]
    ~ facing = "home"
    Berit: Home. So whoever it is can walk in.
    He checks them, and checks them once more.
* [Toes facing out. # at: tape-cross-wing # do: carry]
    ~ facing = "out"
    Berit: Out. Whoever it is might want to leave. They ought to have shoes for that as well.
    He thinks about it, and his shoulders come down.
* [You do it. I'll look the other way. # at: ambrose # do: carry]
    ~ facing = "his"
    You turn your back. You hear the wood touch down, once, and stay down.

- Ambrose goes off to help Pell find a fuse. # move: ambrose to=off # hold: none # light: stage-right-wing

* [Stand in the wing, stage right, second one back. # at: stage-right-wing # do: hold]

- The floor has a seam here. Your left foot finds it before you do.

HANDS: We're all right. We're only holding this.

At the height of your hip the nap has gone from the drape, in a patch the size of a palm. Eleven weeks of somebody standing here. It fits.

{
- told == "knee": KNEE has said nothing since the lobby. On Friday you told a kind man that it was to blame, and it let you.
- told == "unknown": You said on Friday that you didn't know. You said it again on Saturday, to the kettle.
- else: You told Ambrose on Friday that you never saw the shoes. You look now. From here you couldn't miss them.
}

Pell: Standing by?

Nobody says go. # beat

EAR: That's nine.

You don't know this one.

EAR: Drips. There's a bucket up there somewhere. Carry on, don't mind me.

Berit: How long have you been there?

EAR: I don't do how long. I do counts. There's the big one. I've had that going twenty years, it's enormous. And there's the little one, from that night.

Berit: I thought we lost count that night.

EAR: You might have. I didn't. # beat

EAR: It went up, and it came back down, and it finished. It's the only one I've ever got to close.

{ facing == "his": From here you can see quite well which way he set the eighth pair. You don't say. }

Down at your sides, so small that Pell couldn't see it, your hands have started. # dance: inward-marked memory=0.9 # music: short-count

EAR: One.

EAR: One, two.

EAR: One, two, three.

->->

// ------------------------------------------------------------------
// Said in passing. One function for each scene id, named bark_ and the id with _ for -, called by the world.
// how: near, pass, touch, run, back, try, help, or off1, off2, off3 inside a bout.
// off1 and off2 say whose version she has just danced. off3 is what somebody does the third time.
// help is for four rounds without a gain, or twenty seconds with nothing pressed.

=== function bark_training_room(what, how) ===
{
- what == "poster" && how == "near":
    SPINE: Badly drawn. Look at that lumbar curve.
- what == "skeleton" && how == "near":
    HANDS: Someone's put a glove on it.
- what == "skeleton" && how == "touch":
    KNEE: His are lovely. Never used.
- what == "hoist" && how == "near":
    KNEE: Lock the wheels.
- what == "hoist" && how == "back":
    KNEE: You didn't lock the wheels.
- what == "porters" && how == "pass":
    SPINE: Eight people looking. Chin.
- what == "porters" && how == "back":
    HANDS: The tall one's got odd socks.
- what == "lino" && how == "near":
    BREATH: it's always cooler by the floor, and
- what == "door" && how == "near":
    BREATH: canteen, and wet coats, and
- what == "room" && how == "run":
    KNEE: It's a basement. Where are we going?
- what == "pell" && how == "off1":
    Pell: I'm not a sack. I'm coming when you come.
- what == "pell" && how == "off2":
    Pell: That's how Odile did it. She just waited.
- what == "pell" && how == "off3":
    Pell takes hold of your sleeve.
}

=== function bark_tram_nine(what, how) ===
{
- what == "strap" && how == "touch":
    SPINE: One rises to it.
- what == "aisle" && how == "run":
    KNEE: On a tram.
- what == "wheel-seat" && how == "near":
    KNEE: There. It's warm, that one.
- what == "window" && how == "near":
    BREATH: sugar works, and it's all gone sweet, and
- what == "child" && how == "near":
    HANDS: That mitten's been darned twice.
- what == "tram-hands" && how == "off1":
    The child does that one too.
- what == "tram-hands" && how == "off2":
    HANDS: She's got yours. Now you've got hers.
- what == "tram-hands" && how == "off3":
    The child holds up her own hand and shows you where the wait goes.
}

=== function bark_patten_row(what, how) ===
{
- what == "row" && how == "run":
    KNEE: Slow down. There's a kerb.
- what == "row" && how == "back":
    BREATH: ha, and what were we running for
- what == "drain-cover" && how == "pass":
    KNEE: That drain cover's loose.
- what == "drain-cover" && how == "back":
    KNEE: That drain cover's still loose.
- what == "gutter" && how == "near":
    BREATH: that smell in the gutter, that's the harbour
- what == "lamp" && how == "near":
    HANDS: Someone's painted this lamp post, bee and all.
- what == "window" && how == "pass":
    SPINE: One's reflection. It will do.
- what == "neighbour" && how == "near":
    A neighbour: Ambrose is in. The shop's shut, but he's in.
- what == "dog" && how == "run":
    A dog keeps pace with you as far as its wall.
- what == "tull-shop" && how == "near":
    BREATH: glue, and leather, so this is his shop
}

=== function bark_tull_shop(what, how) ===
{
- what == "restore" && how == "try":
    SPINE: It was made to touch the floor.
    KNEE: He'd kneel twice, every time we dance it.
- what == "leave" && how == "try":
    BREATH: six minutes of shoes, and nobody, and
    SPINE: One would be asked where the dancers were.
- what == "remake" && how == "try":
    HANDS: Everyone would get to hold a pair.
    SPINE: One would hardly call it the same piece.
- what == "shop-door" && how == "early":
    { c01_stage:
    - "in": Ambrose: Come in, come in. I'm over here, at the bench.
    - "dance": Ambrose: Don't go yet. Walk the seven steps with me first, over here.
    - "look": { c01_objects >= 3: Ambrose: The water isn't up yet. Come back to the bench, and I'll show you again. | Ambrose: The water isn't up yet. Have a look round the shop first. }
    - "help": Ambrose: Before you go, help me with those last four counts.
    - "decide": Ambrose: Don't go home till you've decided about Laying Out.
    }
- what == "thing" && how == "early":
    { c01_stage:
    - "in": Ambrose: Come in, come in. I'm over here, at the bench.
    - "dance": Ambrose: That can wait. Come and walk the seven steps with me, by the bench.
    - "look": { c01_objects >= 3: Ambrose: Come back to the bench when you're ready, and I'll show you again. | Ambrose: You've seen that one. Look at something else. }
    - "help": Ambrose: Leave that. What did we do in the last four counts?
    - "decide": Ambrose: Leave that. What do we do with Laying Out?
    }
- what == "stove" && how == "near":
    BREATH: warm from the stove, just the one side
- what == "bench" && how == "run":
    KNEE: Mind the bench.
- what == "bench" && how == "near" && heed_hands >= 2:
    HANDS: Swept underneath. Who sweeps under a bench?
- what == "bench" && how == "near":
    HANDS: Lovely bench.
- what == "soles" && how == "pass":
    SPINE: Wooden soles overhead. One ducks.
- what == "soles" && how == "run":
    Ambrose: Those soles are all right. They've had worse.
- what == "calendar" && how == "near":
    SPINE: This calendar has said March for two years.
- what == "joris-pattens" && how == "near":
    HANDS: Big pattens. New straps. Nobody's walked in them.
- what == "kettle-curtain" && how == "near":
    HANDS: Two cups. One's facing the wall.
- what == "eighth-pair" && how == "touch":
    HANDS: Stage tape. It marked where these stood.
- what == "eighth-pair" && how == "back":
    HANDS: He's put that pair straight again.
- what == "boathook" && how == "touch":
    HANDS: His hands have worn it, here and here.
- what == "boathook" && how == "run":
    Ambrose: Point that down, if you're going to run.
- what == "eight-lasts" && how == "back":
    HANDS: That's the arch we had. Feel it.
- what == "eight-lasts" && how == "near":
    KNEE: One of those wooden feet is ours.
- what == "key-machine" && how == "touch":
    Ambrose: Don't touch that. It starts.
- what == "floor" && how == "touch":
    HANDS: There's a floor here.
- what == "laying-out-tape" && how == "off1":
    Ambrose: Casimir did it like that. He was one of the seven. I stop on seven.
- what == "laying-out-tape" && how == "off2":
    Ambrose: Hedda did that. She'd be talking. I stop on seven.
- what == "laying-out-tape" && how == "off3":
    Ambrose puts his foot down next to yours and leaves it there till seven.
- what == "laying-out-tape" && how == "help":
    Ambrose: I'll go in front. You follow me.
}

=== function bark_tide_steps(what, how) ===
{
- what == "row-of-pattens" && how == "near":
    HANDS: One pair a house. Some straps are string.
- what == "row-of-pattens" && how == "back":
    BREATH: more pairs in the row, and it's quiet
- what == "step" && how == "run":
    KNEE: Wet stone. Wet stone.
- what == "railing" && how == "touch":
    HANDS: Cold railing. There's a barnacle on it.
- what == "water" && how == "near":
    BREATH: the water comes in, and it stops, and
- what == "neighbour" && how == "near":
    A neighbour: Evening, Ambrose. Is she with you?
- what == "lamp" && how == "run":
    Ambrose: Bring the lamp back. I can't see what I'm doing.
- what == "chip-fork" && how == "near":
    KNEE: Someone's dropped a chip fork. Don't slip.
- what == "ambrose-down" && how == "off1":
    Ambrose: No, go on. I was coming down with you.
- what == "ambrose-down" && how == "off2":
    KNEE: He goes down when we go down.
- what == "ambrose-down" && how == "off3":
    Ambrose gets a good hold of your belt.
- what == "laying-out" && how == "off1":
    Ambrose: Noor did it like that. She was one of the seven. I walk seven, then four down.
- what == "laying-out" && how == "off2":
    Ambrose: Piet did that. He danced with Noor. Mine's seven, and then four.
- what == "laying-out" && how == "off3":
    A woman setting her husband's pair down says seven, not to you, and goes in.
- what == "laying-out" && how == "help":
    Ambrose: Go when I go. I'm slow, you can't miss it.
}

// The aim while the player is free to choose, when it changes with what she has done. "" leaves the last # aim: as it was.
=== function aim_now() ===
{ c01_stage == "look":
    { c01_objects:
    - 0: Look at three things in the shop, for a clue.
    - 1: Look at two more things in the shop.
    - 2: Look at one more thing in the shop.
    - else: Go back to Ambrose at the bench, and ask him to show you again.
    }
}

// The first time a part of her speaks, the reader is told what it is, once. The world calls this
// before a voice's first line, spoken or in passing. "" means it has been introduced already.
=== function meet(who) ===
{
- who == "KNEE" && not c01_met_knee:
    ~ c01_met_knee = true
    {meet_first()}KNEE is your left knee. It complains.
- who == "SPINE" && not c01_met_spine:
    ~ c01_met_spine = true
    {meet_first()}SPINE is your back. It minds how you look, and calls you "one".
- who == "BREATH" && not c01_met_breath:
    ~ c01_met_breath = true
    {meet_first()}BREATH is your breathing. It never quite finishes a sentence.
- who == "HANDS" && not c01_met_hands:
    ~ c01_met_hands = true
    {meet_first()}HANDS are your own two hands. They notice what things are made of.
}

=== function meet_first() ===
{ not c01_met_any:
    ~ c01_met_any = true
    Parts of your body talk to you. Nobody else hears them. <>
}

=== function bark_weighhouse_lobby(what, how) ===
{
- what == "scale" && how == "pass":
    KNEE: Didn't feel a thing.
- what == "scale" && how == "back":
    HANDS: No works in it. It can't tell.
- what == "scale" && how == "run":
    SPINE: One used to go round.
- what == "notice" && how == "near":
    SPINE: They've spelled demolition correctly.
}

=== function bark_weighhouse_stage(what, how) ===
{
- what == "seats" && how == "near":
    HANDS: Bed sheets. Those are bed sheets.
- what == "row-d" && how == "pass":
    SPINE: Shoulders.
- what == "prompt-desk" && how == "near":
    Pell: Don't lean on that. It's only paint holding it.
- what == "stage" && how == "run":
    BREATH: and it's big, I'd forgotten, and it's all
- what == "stage" && how == "back":
    HANDS: That's your back, in the dust.
- what == "tape-cross" && how == "near":
    HANDS: They haven't mopped.
- what == "stage-right-wing" && how == "pass":
    KNEE: Draughty.
- what == "restore" && how == "try":
    KNEE: That's one.
- what == "leave" && how == "try":
    BREATH: and it's still going, it's still
- what == "remake" && how == "try":
    HANDS: Next. Next. Ooh, next.
- what == "laying-out-places" && how == "off1":
    Ambrose: Hedda never stood there. She'd have had to look at me.
- what == "laying-out-places" && how == "off2":
    Pell: Casimir went round that. He said it was damp.
- what == "laying-out-places" && how == "off3":
    Pell comes out with her pencil and stands on the tape herself.
- what == "laying-out-places" && how == "help":
    Ambrose: Do Sunniva. She's easy. She just turned up.
}
