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

-> training_room ->

// ------------------------------------------------------------------
=== training_room ===

The hospital porters go off for their break. You have spent an hour teaching them to lift people without getting hurt, and one of them is still on the floor. # chapter: Laying Out # scene: training-room # music: off # aim: Find out who is still on the floor.

It isn't a porter. It is a woman of seventy or so, waiting to be collected. # move: pell to=lino

KNEE: It's Pell. Leave her there.

That was your knee. Parts of your body talk to you, and nobody else hears them.

Pell: I've had a fall. I'm a dead weight and I have opinions. Carry on, Lome.

Nobody has called you Lome since you were a dancer. Here you are Berit. # beat

Pell was the stage manager then, and you haven't seen her for twenty years. # aim: Choose a way to get Pell up off the floor.

* [Kneel beside her and ask where it hurts. # voice: HANDS # at: pell # do: kneel]
    ~ heed_hands++
    Berit: Does anything hurt?
    Pell: Only the lighting.
    HANDS: She still bites her nails. Right hand only.
    She was waiting to see if you would grab. You don't, so she gets up.
* [Stand at the whiteboard, and talk her up. # voice: SPINE # at: whiteboard # do: stand]
    ~ heed_spine++
    Berit: Nobody is going to lift this lady. She is going to get up, and I am going to stand here and be in favour of it.
    Berit: Hands and knees. Now you're a table.
    Outside the door, a porter who has come back for something writes down the word table and underlines it.
* [Lie down on the floor next to her. # voice: BREATH # at: lino # do: lie]
    ~ heed_breath++
    BREATH: and it's cool down here, and the ceiling's miles off
    Berit: This is what the patients look at, when I lift them. Ceiling tiles, and the inside of my nose.
    Pell: You always did go down early. Up we get.
* [Fetch the hoist. # voice: KNEE # at: hoist # do: hold]
    ~ heed_knee++
    KNEE: Hoist. That's what it's for.
    She leaves the ground with her ankles crossed, turning slightly, like a piano going out of an upstairs window.
    Pell: I have hung scenery with less ceremony than this.

- Pell: You were always good at where the weight was. # aim: Find out what Pell wants. # move: pell to=whiteboard

Berit: You could have telephoned.

Pell: You'd have been out. How's the knee?

You wait for it. Your knee has a view on most things by nine in the morning. It has nothing to say to Pell. # beat

Berit: It gets me to work.

-> commission

// ------------------------------------------------------------------
=== commission ===

Pell: They're knocking the Weighhouse down. The flood barrier has to go somewhere, and it turns out our theatre is standing on it.

Berit: You came to tell me that?

Pell: I came because I've got it for six weeks first. I want to put Inward back on.

The hoist, which you haven't locked, rolls a hand's width by itself and stops. # beat

KNEE: No.

Berit: There isn't an Inward. Nobody wrote it down.

Pell: We had a video camera. Odile made the dance, and then she sold the camera to pay for a better floor.

Berit: It stopped halfway through its first night, Pell.

Pell: I know. I was there.

Pell: So it's in the seven people who danced it, or it's nowhere. I've got addresses.

Berit: Eight people. # beat

Pell: Eight. Yes. I wondered which of us would say it. # aim: Ask Pell two things before you answer her.

-> pell_questions

= pell_questions
{ c01_questions >= 2: -> pell_list }

* [Why me? # say]
    Pell: You stood at the back and did everybody's part with your fingers. The other dancers hated it. Casimir most of all.
    HANDS: We were nosy.
    ~ c01_questions++
    -> pell_questions
* [Is Odile alive? # say]
    Pell: She's eighty-three, and she shouts at the radio. She says she only made the dance, so she's the last person to ask.
    Pell: Then she said, start with whoever danced first, and shut the door, there's a draught.
    ~ c01_questions++
    -> pell_questions
* [What did the others say? # say]
    Pell: Six of them said they'd forgotten it. Then they said, ask Berit.
    Pell: Emeric was the youngest. He picked up, and I could hear water. Then he put the telephone down, very gently.
    ~ c01_questions++
    -> pell_questions

= pell_list
She holds out a card. Seven names, seven addresses. The eighth was you. There she has ruled a line, and written nothing on it. # aim: Give Pell some kind of answer. # act: card-out

Pell: You get me those seven. The middle was your solo. I'll ask for that last, and you can say no to my face.

* [Take the card. # at: index-card]
    SPINE: It may be observed that one has not said no.
    KNEE: I said no. I said it first.
* [Say you'll look at the card. Only look. # voice: KNEE]
    ~ heed_knee++
    Berit: I'm not saying anything. I'm looking at it.
    Pell: That's all a rehearsal is.
* [Ask what happens if they really have forgotten. # voice: BREATH]
    ~ heed_breath++
    Pell: Then I'll light an empty stage for fifty-one minutes. I've lit worse.
    BREATH: and that would be, actually that would be

- Pell: Ambrose Tull goes first, because he went first. He's got a shop in Patten Row. The tide's big tonight, so he'll be in. # hold: index-card

She looks down at your feet.

Pell: You'll want better shoes. # aim: Go out of the door, and catch the tram to Patten Row.

* [Go and catch the tram. # at: training-door]

- -> tram

// ------------------------------------------------------------------
=== tram ===

The wheels knock over the joints in the rails. Five, and then a gap, and then six. Your hands have joined in. # scene: tram-nine # music: pulse-lost # pace: still # aim: Ride the tram to Patten Row.

They are doing the dance small, on your knee, with fingers for feet. Dancers call it marking. It's how you keep your place. # dance: inward-marked memory=0.95

HANDS: We do this most days. You're usually reading.

A child on the opposite seat takes a mitten out of her mouth, and gets two fingers ready on her own knee. # learn: tram-hands kind=count # aim: Do it again on your knee, so the child can copy it.

+ [Go on. # learned]

- She has it now. # beat # aim: Ride the tram to Patten Row.

Child: What is it?

Berit: It's somebody putting some shoes down.

Child: Why?

* [For somebody who's late. # say]
    The child does it again, more carefully, and pats the place afterwards.
    HANDS: It's better with the pat.
* [I've forgotten. I'm on my way to ask a man. # say]
    Child: Write it down this time.
    SPINE: One has been given a note by the director.

- Something happened to you the night Inward stopped, and you have never known what. But all the parts of you were there, and one of them ought to be able to say. # music: off # aim: Ask a part of you what happened that night.

* [Ask your knee. # at: knee # do: hold]
    ~ asked = "knee"
    ~ heed_knee++
    KNEE: Next stop's ours.
    It isn't. There are four more.
    KNEE: Then we'll stand.
    You stand, the whole way to the harbour, with empty seats all round you. # pace: walk
* [Ask your spine. # at: back # do: hold]
    ~ asked = "spine"
    ~ heed_spine++
    SPINE: One withdrew. There were artistic differences.
    You were twenty-four. You had an opinion about soup.
    SPINE: One left by the stage door, with one's bag packed.
    There was a bag. You remember the zip.
* [Ask your breath. # at: chest # do: hold]
    ~ asked = "breath"
    ~ heed_breath++
    BREATH: and we lost count, that's all, it was five and five and five, and they were waiting, and it went in and in and in
    You make the breath go out. There's rain in this memory, you're nearly sure. A wet coat, a street.
* [Ask your hands. # at: hands # do: hold]
    ~ asked = "hands"
    ~ heed_hands++
    HANDS: We weren't there.
    You look at them. One thumb is going round and round the other.
    HANDS: It was dark and we were holding a curtain. Ask someone who was doing something.

- The driver calls the harbour stop, for Patten Row, and warns the whole tram that it's wet. # pace: walk # aim: Get off the tram.

* [Get off at the harbour. # at: tram-door]

- -> patten_row

// ------------------------------------------------------------------
// Only for trying the shop by itself (?test=shop). It says in short what the two scenes above play out.
// The whole chapter goes from the tram to patten_row and never passes through this knot.
=== slice_opening ===

You are Berit Lome. You were a dancer once. Now you teach hospital porters to lift people. # aim: Find Ambrose Tull's shop.

KNEE: Long way to go for a favour. # walk: 1 # auto

That was your knee. Parts of your body talk to you, and nobody else hears them. # auto

In your pocket is a card with an address on it, from Pell, who was the stage manager. The theatre comes down in six weeks, and Pell wants to put Inward on there first. # walk: 3 # auto

SPINE: One hasn't said yes. # auto

HANDS: We brought the card. # auto

Inward stopped halfway on its opening night, twenty years ago, and the eight of you never danced it again. Nobody wrote it down. # walk: 3 # auto

So you have to ask the other seven what they remember. The first is Ambrose Tull. # auto

-> patten_row

// ------------------------------------------------------------------
=== patten_row ===

The sea is coming up through the drains in Patten Row. It has done that at the biggest tides since 1611, and nobody is surprised. # scene: patten-row # tide: half # light: tull-shop # aim: Find Ambrose Tull's shop. # walk: 3 # auto

Everybody here owns a pair of pattens, wooden soles for wet streets. You have come in your hospital shoes. # walk: 3 # auto

KNEE: There'll be a tram back. # walk: 3 # auto

* [Go into the shop with the wooden soles in the window. # at: shop-door]

- A man at a workbench wipes one palm down his apron, then the other. He doesn't come to meet you. This is Ambrose. # scene: tull-shop # until: Walk in to Ambrose, at the workbench. # aim: Get Ambrose to show you his part of the dance.

Ambrose: You're wearing the wrong shoes for this street.

Berit: Hello, Ambrose. Pell sent me.

Ambrose: Pell told us when to walk on, in every show. Twenty years later, she's still telling us.

Berit: She says you had the first part. Laying Out.

Ambrose: I told her I'd forgotten it.

Berit: It was seven people putting out pattens, Ambrose. You make pattens.

Ambrose: My daughter thinks I make shoes because of what happened to us on that stage. I make them because I've got a lease.

Berit: So you've forgotten it.

Ambrose: I closed the shop last week and tried to do it. # beat

* [Ask him to show you.]

- Ambrose: We each put a pair down for somebody who was late, so they could walk home through the water.

Ambrose: Six minutes, it took. This is all I've got left. # dance: laying-out-warped memory=0.85 at=bench

Ambrose: I'm sure of the seven steps.

SPINE: Seven. One remembers it exactly.

BREATH: no, the music went five and then six, a short one and a long one

Ambrose: You don't look sure. Ruth wrote the music, and she made us a tape to practise with. Ask her.

* [Play the tape. # at: rehearsal-tape]

- -> the_tape

// ------------------------------------------------------------------
=== the_tape ===

The label says LAYING OUT, FOR FEET. Somebody has mended the case with nail polish. # object: rehearsal-tape

A piano plays, in a room twenty years ago. Over it a woman calls the counts. She sounds bored. # music: tape-laying-out

~ c01_stage = "dance"
Ambrose: That's Ruth. Walk it with me. Seven steps, then put your pair on the bench. # learn: laying-out-tape kind=count with=ambrose # aim: Walk the seven steps with Ambrose.

+ [Go on. # learned]

- Ambrose: I've finished, and she's still playing. # beat

Berit: Four more. She counts to eleven. What did you all do in the last four? # aim: Find out what you all did in the last four counts.

Ambrose: Nothing. We'd put the pair on the bench by then.

{
- heed_hands >= 2:
    HANDS: It's the bench. Everything he does stops at the bench.
    Berit: Was there always a bench?
    Ambrose: Where else would I put them?
- heed_spine >= 2:
    SPINE: The tape is at fault. The man's posture is flawless.
    Your spine only praises people like this when it is hiding something.
- heed_breath >= 2:
    BREATH: and he holds it, did you hear, he puts them on the bench and stops breathing
    Berit: You hold your breath after the seven.
    Ambrose: Do I? Nobody ever told me.
}

The piano is cut off. A football crowd roars, and somebody scores. # music: off

Ambrose: That's Joris, my husband. He recorded a match over the rest of it. # beat

Ambrose: It was a good match. I'll make us some tea. Have a look round. # move: ambrose to=kettle-curtain # light: stove
~ c01_stage = "look"

-> shop

// ------------------------------------------------------------------
// Five things, and three are enough. What is worth telling but not needed is in bark_tull_shop under "look".
=== shop ===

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
Eight wooden feet, for building shoes around, one for each dancer. Yours says LOME, and it is much the darkest. # object: eight-lasts

Ambrose: Half the women in this town are your old size. You've been very good for business.

So your foot, aged twenty-four, has been walking about this town for twenty years. You have stood behind it in queues. # beat
~ saw_lasts = true
~ c01_objects++
-> shop

= pair
A pair of pattens. The card says NOT FOR SALE, written by a man who has been asked. # object: eighth-pair

Ambrose: Those aren't for sale. # beat

At the end of Laying Out Ambrose put out one more pair, for the dancer who came on last. That was you. This is the eighth pair.

{
- asked == "hands":
    HANDS: Never seen them before.
- heed_spine >= 1:
    SPINE: One would have seen them clearly from the side of the stage.
    HANDS: We never saw them. # beat
- else:
    On opening night you stood as near to them as this. You remember only the smell of the curtain.
}

Ambrose turns his back and dries a cup. You can hear that it was dry already. # move: ambrose to=kettle-curtain
~ saw_pair = true
~ c01_objects++
-> shop

= programme
It is a programme. INWARD, a new work by Odile Rask. The seventh part has one name beside it, yours. It was your solo. # object: programme-stuffing

Ambrose: The theatre was throwing out six hundred. It's lovely paper. It dries a boot in one night.

Your name has been inside a size forty-four boot since Tuesday.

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
A green pad for kneeling on in a garden, never opened. There isn't a plant in the place. # object: green-kneeler

Ambrose: My daughter Femke gave me that, when I had my new hip. It's Swiss, the hip.

Ambrose: The hospital said, off you go, Mr Tull, you can kneel. I hadn't asked.

{
- heed_knee >= 2:
    KNEE: That hip doesn't hurt him. It's something else. # beat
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

Ambrose: That was Joris's, off his ferry. He said they'd given it to him. I never saw a letter.

Ambrose: He died four years ago. When the tide's this big I still put his pattens out on the harbour steps.

Ambrose: I don't think he's coming home. It's only that the row looks wrong with a gap in it.
~ saw_hook = true
~ c01_objects++
-> shop

// ------------------------------------------------------------------
=== shop_done ===
~ c01_stage = "help"

Ambrose: I can show you again. It'll be the same as before. # light: bench # aim: Choose a way to help Ambrose find the last four counts.

He has made you black tea, the way you used to drink it. You take milk now.

Odile had a rule, when she was making the dance. If you forget a step, go back to the last thing you were sure of, and start from there.

* [Ask Ambrose to count all eleven aloud. # voice: SPINE # at: ambrose # do: hold]
    ~ heed_spine++
    ~ c01_way_in = "count"
    Ambrose: Five, six, seven. And then there's four more. There are. Seven to get there, and four to. # beat
    His hand finishes it for him, sinking a little on each count. Halfway, it hits the bench.
    Ambrose: The bench is in the way. I'm still going when I get to it.
* [Ask Ambrose what the other dancers did in the last four. # voice: BREATH # at: eight-lasts]
    ~ heed_breath++
    ~ c01_way_in = "others"
    Ambrose: Casimir, the fast one, left everything till the last count, so we'd worry. Hedda, the oldest, did it on one hand.
    Berit: And where were you?
    Ambrose: Next to Hedda. # beat
    He puts out a hand to show you where. It is lower than the bench.
* [Take a pair of pattens down, and hold it low, so that Ambrose has to reach. # voice: HANDS # at: nail-pair # do: carry]
    ~ heed_hands++
    ~ c01_way_in = "pair"
    Ambrose leans over the bench for the pair, starts to fall, and grabs the edge.
    Ambrose: I know that. The moment before you catch yourself. We had that in the dance.

- He looks past the bench, at the floor, for a long time. Then a bell rings along the harbour.

Ambrose: That's the tide. I have to put my husband's pattens out before the water comes.

Ambrose: Come and hold the lamp for me. # hold: lamp # move: ambrose to=berit # light: tide-steps # aim: Go out of the shop door with Ambrose.

-> tide_steps

// ------------------------------------------------------------------
=== tide_steps ===

These are the tide steps. Every house with somebody still out has put out a pair of pattens. # scene: tide-steps # aim: Follow Ambrose along to the steps. # auto

Laying Out was made from this. You must have watched it a hundred times, and you have never stood here with a lamp. # auto

{ not saw_hook: Ambrose: These pattens were Joris's. My husband. He died four years ago, and I still put them out. # auto }

The empty place at the end of the row is for Joris's pair. Ambrose doesn't want to kneel to fill it, so he is trying with {saw_hook:the boathook|the long hooked pole from his shop}. # act: pole-out # until: Follow Ambrose along to the steps. # aim: Choose a way to help Ambrose set the pair down.

* [Let him do it his way. # voice: KNEE # at: lamp # do: stand]
    ~ heed_knee++
    The pair lands, and goes over on its side.
    Ambrose: It usually works. # act: pole-down
* [Tap the count for him on the lamp, seven and then four. # voice: SPINE # at: ambrose # do: hold]
    ~ heed_spine++
    You tap the glass with a fingernail, seven and then four.
    On the four his hands go down, and the pole is too long to go with them. # act: pole-down
* [Get down on the step first, to show him that it is safe. # voice: BREATH # at: top-step # do: lie]
    ~ heed_breath++
    KNEE: Oh, you're joking.
    Berit: The ground's still here, Ambrose. It's cold. But it's here.
    He laughs so much that he can't hold the pole steady. # act: pole-down
* [Put your hand on the pole, next to his. # voice: HANDS # at: boathook # do: hold]
    ~ heed_hands++
    He isn't steering the pole. He's leaning on it.
    HANDS: He's so tired. # act: pole-down

- Ambrose: It'll have to be done by hand, then. If I get down there, I may not get up.

Berit: I teach people how to lift people. I'll get you up.

{
- opened_kneeler:
    Ambrose has brought the green pad, and looks as surprised by it as you are. You put it on the stone for him. # act: kneeler-down
- else:
    You put your coat on the stone for him, with the good side down. # act: coat-down
}

KNEE: Lean on me, both of you. I've got it. # learn: ambrose-down kind=lean with=ambrose # aim: Help Ambrose kneel on the step.

+ [Go on. # learned]

- Ambrose: Wait. I know this. Seven steps, and then down here, for four. Get me up, and we'll do it from the start. # learn: laying-out kind=count writes=sure_laying_out most=0.8 with=ambrose at=top-step # aim: Dance it with Ambrose: seven steps, then four counts down.

+ [Go on. # learned]

- You remember all seven of them now, each with a pair for somebody else's feet. They walk on, and go down, and the hand sets the pair on the ground last. # dance: laying-out memory={sure_laying_out >= 0.4:{1 - sure_laying_out}|0.6} at=top-step # aim: Watch Laying Out as it used to be.

The feet go seven and four. The music goes five and six. On the eleventh count they come out together. Your spine and your breath were both right. # music: laying-out-certain

You had thought it was a dance about shoes. You get all the way down on the floor for somebody who isn't there, and then you do it again.

{
- c01_way_in == "count": Ambrose: That's the four. I was still going, because the ground was down here.
- c01_way_in == "others": Ambrose: That's the four. I was down here, next to Hedda.
- else: Ambrose: That's the four. There wasn't any bench. We went to the ground.
}

He sets Joris's pair in the empty place at the end of the row, quickly, without looking. His hand stays on it. # act: joris-set

You count how long, because somebody should. He's well past eleven. # music: off

-> the_question

// ------------------------------------------------------------------
=== the_question ===

Ambrose: Can I ask you something about opening night, while I'm down here? # act: sit # pace: still # tide: high # aim: Hear what Ambrose wants to ask.

Ambrose: Was it because of the shoes?

Berit: Which shoes?

Ambrose: The eighth pair, the one in my window. I put it out for you, at the end of Laying Out.

Ambrose: Then it was your solo, and we all stood and waited. You didn't come on.

You had wondered how to tell the seven that Inward stopped because of you. Of course they know. They were there. # beat

Ambrose: I'd set it the wrong way round. It was pointing off the stage, as if it was for somebody leaving.

Berit: Ambrose.

Ambrose: Ten minutes, the band went round the same five notes. I stood and looked at those shoes telling you to go. # aim: Tell Ambrose why you didn't come on.

For twenty years he has thought it was his fault. You have always said it was your knee.

{
- asked == "spine": SPINE: One did leave. One's bag was packed. It would be quite reasonable to let him blame the shoes.
- asked == "breath": BREATH: and five and five and five, and it wasn't ten minutes, was it
- asked == "hands": HANDS: We told you. We weren't there. We never saw any shoes.
- else: You wait for your knee to say so now, and it says nothing.
}

* [It was my knee. # say]
    ~ told = "knee"
    Berit: It gave way. It wasn't anything to do with you, Ambrose.
    It comes out smooth. You've said it to a husband, two doctors and a man at the bank.
    He looks at the knee. It is folded under you on the wet stone, and it has been for some minutes. # beat
* [I don't know what it was. # say]
    ~ told = "unknown"
    Ambrose: I thought you'd know. All this time I thought, well, at least she knows.
    Berit: I thought one of you would.
* [It wasn't the shoes. # say]
    ~ told = "shoes"
    Berit: I promise you.
    Ambrose: How do you know?
    Berit: Because I never saw them.
    Ambrose: They were as near to you as that wall.
    HANDS: Change the subject.

- Ambrose: Well. I've asked you now.

Ambrose: How did I use to get up from this, in the dance? # aim: Help Ambrose stand up.

Berit: You didn't. You rolled out of the way, and the next dancer jumped over you.

* [Take him wrist to wrist, and lean back. # at: ambrose # do: hold]

- For a second there's no telling which of you is being lifted. # act: stand # beat # pace: walk

KNEE: Got him.

-> decision

// ------------------------------------------------------------------
=== decision ===
~ c01_stage = "decide"

You walk Ambrose back to the shop. He goes straight to his bench, and stands looking at it. # scene: tull-shop # light: stove # aim: Decide how Laying Out will be done on the stage.

Ambrose: So that's where the last four counts went. Down to the ground. I'd put a bench there instead.

Ambrose: You find a part, and then what?

Berit: Then somebody has to say how it goes on the stage. It used to be Odile.

Ambrose: Well, she's not here. You are.

Ambrose: I had the first pair and the eighth. So I'm down on the floor twice, every time.

Ambrose: I can do it. I'm only telling you what it takes. # try: laying-out

* [Restore it. He goes down to the floor in the last four counts, as it was made. # decision # voice: SPINE # at: boathook # do: hang]
    ~ laying_out = "restore"
    ~ heed_spine++
    Berit: We do it as it was. I'll stand next to you till you don't want me.
    Ambrose: I complained when Odile made it, and I was forty. It'll hurt.
    Berit: Yes. Some days.
    Ambrose: No, I'm agreeing with you.
* [Leave it empty. The pairs are already set, and nobody is seen to set them. # decision # voice: BREATH # at: stove # do: sit]
    ~ laying_out = "leave"
    ~ heed_breath++
    Berit: The lights come up and the pairs are already there. Six minutes, and nobody comes.
    Ambrose: So you'd see that it's been done, but not who by. That's housework.
    Ambrose: I could carry them on, though? Before the audience comes. Then I'd know.
* [Remake it. The pairs go from hand to hand, at the height of the bench. # decision # voice: HANDS # at: ambrose # do: carry]
    ~ laying_out = "remake"
    ~ heed_hands++
    Berit: You've done it at that height for years. We could let it stay.
    Ambrose: That isn't what Odile made. She'll throw a shoe.
    Berit: She'll throw it at bench height.
    Ambrose: I did like it down there, though. Once I was there.

- Berit: Have your weekend. Then come to the Weighhouse on Monday, and we'll try it.

Ambrose: Then take these home, and bring them back on Monday. Size thirty-eight.

You walk home through the flood, and your feet stay dry. # scene: patten-row # tide: slack # hold: none # aim: Go home, and meet Ambrose at the Weighhouse on Monday.

-> weighhouse

// ------------------------------------------------------------------
=== weighhouse ===

It is Monday morning. The city used to weigh its goods here, and it still says GOODS INWARD over the street door. # scene: weighhouse-lobby # way: Monday, across the bridge. # tide: low # light: pass-door # aim: Go through the lobby to the stage door, behind the red curtain.

Odile got her title from that. She let the critics think it was something deeper.

* [Go through to the stage. # at: pass-door]

- Your feet took the steps before you could warn them. You have changed in the old dressing room, which is as cold as ever. # scene: weighhouse-stage # aim: none

Pell: When you're ready. Or not. Ambrose has brought eight pairs in a laundry bag, and I've brought tea. # aim: Warm up, or start with Ambrose.

* [Lie on your back and let the floor have you. # at: bare-stage # do: lie]
    A bone at a time. At twenty-four that took a minute. Now it takes nine, and the left shoulder won't.
    A leg goes out to the side, only to see. It goes to where it used to go. When you look, it's a good foot and a half lower than that. # beat
    BREATH: and it's up, though, and it's ours, and it's up
* [Start with Ambrose. # at: ambrose]
    KNEE: No warm-up. I'm writing that down.

- Ambrose: It was made for seven of us. I'm only one.

Ambrose: Hedda danced next to me. Here, this is her pair. She's late.

Berit: She's twenty years late.

Ambrose: Then it'll be dark, and she'll want something on her feet.

Berit: I'll walk where she walked, and leave it where she stopped. Then I'll do the others. # learn: laying-out-places kind=place writes=sure_laying_out most=0.9 with=ambrose # aim: Set a pair down for each dancer who isn't here.

+ [Go on. # learned]

- {
- laying_out == "leave":
    Ambrose: And me? What do I do, while nobody comes? # aim: Watch the stage with the pairs set out, and nobody there.
- else:
    Ambrose: And me? Somebody has to tell me how it should go. # aim: Watch Ambrose try his part.
}

Berit: Take it inward a bit.

It was the only note Odile ever gave. It could mean smaller, or slower, or stop showing me your neck.

Ambrose: Which sort?

You haven't the least idea. There's nobody behind you to look round at. # beat

{
- laying_out == "restore":
    The first time he does it, you're beside him. The second time you have moved off a little, and he hasn't noticed. # dance: laying-out-restored memory=0.1 # music: laying-out-certain
    He goes down like a man getting into cold water, by stages, with his eyes open. It takes him three tries to get up.
    Ambrose: Twenty years ago that was easy, and I was thinking about my supper. # music: off
- laying_out == "leave":
    The pairs stand where the two of you set them. He waits by Pell's desk, and nobody walks on. # dance: laying-out-left memory=1 # music: off
    One pair has its left toe turned in. You'd know whose feet those are anywhere.
    Ambrose has his arms folded. His right foot is doing the walk.
- else:
    He hands you the pair at the height of the bench. Your weight goes into his palm, and he gives it back. # dance: laying-out-remade memory=0.1 # music: laying-out-remade
    There's nobody down on the floor. You miss the floor, and you do it again.
    Ambrose: It's like doing the dishes with a lot of people. # music: off
}

That leaves the eighth pair. He puts it in your hands. There is one tape cross left, the pale one by the curtain. # hold: eighth-pair # light: tape-cross # aim: Put the eighth pair on the pale cross by the curtain.

Ambrose: I got it wrong last time. Which way round?

* [Toes facing in, towards the stage. # at: tape-cross-home # do: carry]
    ~ facing = "home"
    Berit: In. So whoever it is can walk on.
    He checks them, and checks them once more.
* [Toes facing out, towards the curtain. # at: tape-cross-wing # do: carry]
    ~ facing = "out"
    Berit: Out. Whoever it is might want to leave. They ought to have shoes for that as well.
    He thinks about it, and his shoulders come down.
* [You do it. I'll look the other way. # say # at: ambrose # do: carry]
    ~ facing = "his"
    You turn your back. You hear the wood touch down, once, and stay down.

- Pell: Ambrose, come and hold a light. I've lost a fuse. # move: ambrose to=off

Pell: Lome, stand where you used to wait. Tell me if the lamp there comes on. # hold: none # light: stage-right-wing # aim: Stand where you waited that night, behind the second curtain.

* [Stand behind the second curtain, and take hold of it. # at: stage-right-wing # do: hold]

- The floor has a seam here. Your left foot finds it before you do.

HANDS: We're all right. We're only holding this.

At the height of your hip the cloth is worn smooth, in a patch the size of a palm. Eleven weeks of somebody standing here. It fits.

{
- told == "knee": On Friday you told a kind man that it was your knee. Your knee let you, and it has nothing to say now.
- told == "unknown": You told Ambrose on Friday that you didn't know. You said it again on Saturday, to the kettle.
- else: You told Ambrose on Friday that you never saw the shoes. You look now. From here you couldn't miss them.
}

There is no lamp yet. Across the stage Pell calls what she always called, before anybody went on.

Pell: Standing by?

Nobody says go. # beat

EAR: That's nine. # aim: Listen.

You don't know this one.

EAR: Drips. There's a bucket up there somewhere. Carry on, don't mind me.

You ask, without moving your lips, how long it has been there.

EAR: I don't do how long. I do counts. There's a big one I've had going twenty years.

EAR: And there's the little one, from that night.

You thought you had all lost count that night.

EAR: You might have. I didn't. # beat

EAR: The little one went up, and it came back down, and it finished. It's the only one I've ever got to close.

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
    SPINE: A poster about posture. Nobody in it.
- what == "poster" && how == "name":
    Look at the poster.
- what == "poster" && how == "look":
    It says that lifting is easy, in four colours. Whoever made it had not met anybody.
- what == "hoist" && how == "near":
    KNEE: Lock the wheels.
- what == "hoist" && how == "back":
    KNEE: You didn't lock the wheels.
- what == "whiteboard" && how == "name":
    Look at the whiteboard.
- what == "whiteboard" && how == "look":
    It is perfectly clean. Nobody has ever learned to lift from a whiteboard.
- what == "bed" && how == "near":
    KNEE: That bed. Five minutes. Nobody would know.
- what == "bed" && how == "name":
    Look at the bed.
- what == "bed" && how == "look":
    Pell: I tried that first. One of them tucked me in.
- what == "smocks" && how == "near":
    HANDS: Two smocks. Someone's ironed one.
- what == "wheelchair" && how == "near":
    KNEE: Not yet, thank you.
- what == "chairs" && how == "near":
    HANDS: Nine hundred chairs we've stacked, about.
- what == "cabinet" && how == "near":
    HANDS: The cabinet door sticks. Lift it.
- what == "basin" && how == "name":
    Wash your hands.
- what == "basin" && how == "look":
    HANDS: Again?
    It is a rule. You have washed them eleven times since breakfast.
- what == "lino" && how == "near":
    BREATH: it's always cooler by the floor, and
- what == "training-door" && how == "near":
    BREATH: soup, and wet coats, and
- what == "training-door" && how == "early":
    Pell: I haven't finished, Lome. Come back here.
- what == "thing" && how == "early":
    Pell: Leave that. I'm over here.
- what == "room" && how == "run":
    KNEE: It's a classroom. Where are we going?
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
- what == "window" && how == "near":
    BREATH: ships, and cranes, and the sky going, and
- what == "window" && how == "name":
    Look out of the window.
- what == "window" && how == "look":
    One of the cranes still has a light in its cab. There is always somebody up there who hasn't gone home.
- what == "driver-door" && how == "near":
    KNEE: He takes that bend too fast.
- what == "child" && how == "near":
    HANDS: That mitten's been mended twice.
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
- (how == "look" || how == "name") && c01_stage != "look" && c01_stage != "help":
    ~ return ""
- what == "calendar" && how == "name":
    Look at the calendar.
- what == "calendar" && how == "look":
    The calendar still says March.
    Ambrose: Joris died in March. His heart. He was doing a crossword.
- what == "joris-pattens" && how == "name":
    Look at the big pattens by the door.
- what == "joris-pattens" && how == "look":
    Ambrose: Those are Joris's. Size forty-six. Careful, or you'll fall in.
- what == "stove" && how == "name":
    Warm your hands at the stove.
- what == "stove" && how == "look":
    Ambrose: Don't sit on that. People do.
- what == "rehearsal-tape" && how == "name":
    Look at the tape player.
- what == "rehearsal-tape" && how == "look":
    Ambrose: Ruth used to say, if you want a tune, go home and whistle.
- what == "nail-pair" && how == "name":
    Look at the tools on the wall.
- what == "nail-pair" && how == "look":
    Ambrose: This was my uncle's shop. He left me the tools and the lease.
- what == "stove" && how == "near":
    BREATH: warm from the stove, just the one side
- what == "bench" && how == "run":
    KNEE: Watch the bench.
- what == "bench" && how == "near" && heed_hands >= 2:
    HANDS: Swept underneath. Who sweeps under a bench?
- what == "bench" && how == "near":
    HANDS: Lovely bench.
- what == "soles" && how == "pass":
    SPINE: Wooden soles overhead. One ducks.
- what == "soles" && how == "run":
    Ambrose: Those soles are all right. They've had worse.
- what == "calendar" && how == "near":
    SPINE: This calendar has said March for four years.
- what == "joris-pattens" && how == "near":
    HANDS: Big pattens. New straps. Nobody's walked in them.
- what == "kettle-curtain" && how == "near":
    HANDS: Two cups. One's facing the wall.
- what == "eighth-pair" && how == "touch":
    HANDS: The window pair has stage tape underneath.
- what == "eighth-pair" && how == "back":
    HANDS: He's put the window pair straight again.
- what == "boathook" && how == "touch":
    HANDS: His hands have worn it, here and here.
- what == "boathook" && how == "run":
    Ambrose: Point that down, if you're going to run.
- what == "eight-lasts" && how == "back":
    HANDS: That wooden foot has our old arch.
- what == "eight-lasts" && how == "near":
    KNEE: One of those wooden feet is ours.
- what == "key-machine" && how == "touch":
    Ambrose: Don't touch that. It starts.
- what == "floor" && how == "touch":
    HANDS: There's a floor here.
- what == "laying-out-tape" && how == "off1":
    Ambrose: That wasn't seven. I put mine down on seven.
- what == "laying-out-tape" && how == "off2":
    Ambrose: Not seven yet. One of us used to talk all through this, and she never got it either.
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
- what == "thing" && how == "early":
    Ambrose: Leave that. Come back here, next to me.
- what == "water" && how == "near":
    BREATH: the water comes in, and it stops, and
- what == "neighbour" && how == "near":
    A neighbour: Evening, Ambrose. Is she with you?
- what == "lamp" && how == "run":
    Ambrose: Bring the lamp back. I can't see what I'm doing.
- what == "chip-fork" && how == "near":
    KNEE: Someone's dropped a wooden fork. Don't slip.
- what == "ambrose-down" && how == "off1":
    Ambrose: No, go on. I was coming down with you.
- what == "ambrose-down" && how == "off2":
    KNEE: He goes down when we go down.
- what == "ambrose-down" && how == "off3":
    Ambrose gets a good hold of your belt.
- what == "laying-out" && how == "off1":
    Ambrose: One of the others danced it that way. Mine's seven, then four down.
- what == "laying-out" && how == "off2":
    Ambrose: That's another of the others. Mine's seven, and then four.
- what == "laying-out" && how == "off3":
    A woman setting her husband's pair down says seven, not to you, and goes in.
- what == "laying-out" && how == "help":
    Ambrose: Go when I go. I'm slow, you can't miss it.
}

// The aim while the player is free to choose, when it changes with what she has done. "" leaves the last # aim: as it was.
=== function aim_now() ===
{ c01_stage == "in" && c01_questions == 1: Ask Pell one more thing before you answer her. }
{ c01_stage == "look":
    { c01_objects:
    - 0: Look at three things in the shop, while Ambrose makes the tea.
    - 1: Look at two more things in the shop.
    - 2: Look at one more thing in the shop.
    - else: Go back to Ambrose at the bench, and ask him to show you again.
    }
}

=== function bark_weighhouse_lobby(what, how) ===
{
- what == "scale" && how == "pass":
    KNEE: Didn't feel a thing.
- what == "scale" && how == "back":
    HANDS: No works in it. It can't tell.
- what == "scale" && how == "run":
    SPINE: One used to go round.
- what == "scale" && how == "name":
    Look at the scale.
- what == "scale" && how == "look":
    Odile had the works taken out, so that no dancer would ever cross her lobby and be told a number.
- what == "notice" && how == "near":
    SPINE: They've spelled demolition correctly.
- what == "notice" && how == "name":
    Read the notice board.
- what == "notice" && how == "look":
    The demolition order has the best place. Next to it, somebody is still selling a bicycle.
- what == "bar" && how == "near":
    BREATH: coffee, no, where coffee was, and
- what == "bar" && how == "name":
    Look at the coffee bar.
- what == "bar" && how == "look":
    The buns under the glass are painted wood. They are left over from a play.
    HANDS: We've checked.
- what == "box-office" && how == "name":
    Look at the box office.
- what == "box-office" && how == "look":
    The night Inward stopped, people queued at that window for their money back. One of them asked if they could pay again.
}

=== function bark_weighhouse_stage(what, how) ===
{
- what == "prompt-desk" && how == "near":
    Pell: Don't lean on that. I'm holding it up.
- what == "prompt-desk" && how == "name":
    Look at Pell's desk.
- what == "prompt-desk" && how == "look":
    Pell: I called every show from there. Don't move the pencil.
- what == "work-light" && how == "near":
    SPINE: One bulb. One has been lit worse.
- what == "bricked-door" && how == "near":
    HANDS: There was a door here.
- what == "bricked-door" && how == "name":
    Look at the bricked-up doorway.
- what == "bricked-door" && how == "look":
    Pell: That's where the carts came in. It was bricked up before any of us. People still walk into it.
- what == "radiator" && how == "near":
    BREATH: cold, and it ticks anyway, and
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
    Ambrose: Noor and Piet? Always within reach of each other.
- what == "laying-out-places" && how == "help":
    Ambrose: There's Sunniva. You never had to look for her.
}

