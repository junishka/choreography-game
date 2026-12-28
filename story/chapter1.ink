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
=== patten_row ===

On spring tides the harbour comes up through the drains, twice a day for three days, and nobody has been surprised by it since 1611. # scene: patten-row # tide: half # light: tull-shop

* [The shop with wooden soles in the window. # at: shop-door]

- He doesn't get up. A pair of palms goes down an apron, one, then the other. # scene: tull-shop

Ambrose: You're in the wrong shoes.

Berit: Hello, Ambrose.

Ambrose: Thirty-eight. You've gone up a half. Everyone does.

Ambrose: It was my uncle's, this. My daughter thinks I've got a thing about shoes, because of what happened. I haven't. I've got a lease.

KNEE: Fair.

Ambrose: I told Pell I haven't got it. Then I found I'd shut the shop.

He is a man at a workbench, and then his weight drops an inch into his heels and he isn't. # dance: laying-out-warped memory=0.85 at=bench

Ambrose: Six minutes, there were seven of us at it, and that's what I've got left. I'm sure of the sevens.

SPINE: One would swear to it.

BREATH: it isn't, though, it's one short and one long, like stairs in somebody else's house

They were both there. They were about a foot apart.

Ambrose: Well. She did us a tape.

-> the_tape

// ------------------------------------------------------------------
=== the_tape ===

The cassette says LAYING OUT, FOR FEET, in green ink. # object: rehearsal-tape

HANDS: Someone's mended that with nail varnish. Somebody loved that, or trod on it.

A chair creaks in a room twenty years ago. Then a piano with the damp in it, five notes going up, the same five and one more. A woman calls over the top, bored and exact. Five, and six. # music: tape-laying-out

Ambrose: Ruth. She used to say, if you want a tune, go home and whistle.

Ambrose: Take a pair. Come on. Seven, and set. # learn: laying-out-tape kind=count with=ambrose

+ [Go on. # learned]

- Ambrose: She's got ahead of me. # beat

He finishes, and turns away, and the piano goes on for four notes with nobody in them.

{
- heed_hands >= 2:
    HANDS: It's the bench. Everything he does stops at the bench.
    Berit: Did it always happen up here?
    Ambrose moves a pot of glue off it.
    Ambrose: Where else would it happen?
- heed_spine >= 2:
    SPINE: The tape is at fault. The carriage is flawless. One would change nothing.
    You have known your spine for forty-four years. It only gushes when it is hiding something.
    Ambrose does up a button that was undone when you came.
- heed_breath >= 2:
    BREATH: and he holds it, did you hear, seven, and he puts them on the bench and holds it and doesn't let go till he's turned away
    Berit: You're holding your breath at the end of the seven.
    Ambrose: Am I? I'll be blowed.
- else:
    HANDS: It's fine. It's nice. Have you seen the leather on these?
    You have sat in enough waiting rooms to know what that means.
}

The piano comes round again, and a crowd of forty thousand people roars and somebody scores. # music: off

Ambrose: Joris taped the match over it. # beat

Ambrose: It was a good match. I'll put the kettle on. # move: ambrose to=kettle-curtain # light: stove

-> shop

// ------------------------------------------------------------------
=== shop ===
{ c01_objects >= 5: -> shop_done }
{ c01_objects == 3: There is tea at your elbow, black. You take it with milk now. }

* [The wooden feet on the shelf over the stove # at: eight-lasts]
    -> lasts
* [The pair in the window, by itself # at: eighth-pair]
    -> pair
* [The paper stuffed in the toes of a boot # at: programme-stuffing]
    -> programme
* [The green thing in plastic, on a hook # at: green-kneeler]
    -> kneeler
* [The long pole by the door # at: boathook]
    -> hook
* { c01_objects >= 3 } [Go back to the bench. Ask him again. # at: ambrose]
    -> shop_done

= lasts
Eight pairs of beech feet with names on the ankles. LOME is much the darkest. # object: eight-lasts

KNEE: I liked that arch. That arch did its share.

Ambrose: Half the women in Vessen are a thirty-seven and a half. You've been very good for business.

So your foot, aged twenty-four, has been going about the lower streets for twenty years. You have stood behind it in queues. # beat
~ saw_lasts = true
~ c01_objects++
-> shop

= pair
NOT FOR SALE, in the handwriting of a man who has been asked. Under the sole there's a strip of pink tape with the stick gone out of it. # object: eighth-pair

Seven people each put down a pair, and then one man walked out alone and put down the eighth.

{
- asked == "hands":
    HANDS: Never seen them before.
    You weren't asking.
- heed_spine >= 1:
    SPINE: One would have seen them clearly from the wings.
    HANDS: We never saw them. # beat
- else:
    You were as close as the width of this shop. You can remember the smell of the curtain.
}

Ambrose: Those aren't for sale. # beat

Behind the curtain he dries something. You can hear that it was dry already. # move: ambrose to=kettle-curtain
~ saw_pair = true
~ c01_objects++
-> shop

= programme
INWARD. A new work by Odile Rask. Laying Out. Herring. Mooring. Ebb. Reeds. The Holding. Inward. Flood. # object: programme-stuffing

Ambrose: They were going in the skip, six hundred of them. It's lovely stock, that. Absorbent.

Beside the seventh title there is one name, and it has been inside a size forty-four boot since Tuesday.

* * [Keep it. # voice: HANDS # at: coat]
    ~ heed_hands++
    ~ kept_programme = true
    HANDS: He saw. He's decided not to have seen.
* * [Put it back in the boot. It's working. # voice: KNEE # at: boots]
    ~ heed_knee++
    KNEE: Good. Useful. Best review it ever had.
- -
~ saw_programme = true
~ c01_objects++
-> shop

= kneeler
A gardener's kneeler, with the price on. There isn't a plant in the place. # object: green-kneeler

Ambrose: That's from Femke. That's from my daughter. I had the hip done, two years ago. It's better than the other one, it's Swiss.

Ambrose: They said, off you go, Mr Tull, you can kneel, you can do what you like. As if I'd been asking.

{
- heed_knee >= 2:
    KNEE: It's not pain, what he's got. Ask me how I know. # beat
    KNEE: No, don't.
- else:
    KNEE: You don't kneel because a man with a clipboard says so.
}

* * [Take the plastic off. # voice: HANDS # at: green-kneeler # do: hold]
    ~ heed_hands++
    ~ opened_kneeler = true
    It makes a tremendous noise. Neither of you mentions it.
    Ambrose: Femke'll think I've met someone.
* * [Leave it wrapped. # voice: KNEE # away]
    ~ heed_knee++
    Ambrose lets out a little air through his nose. It could be thanks.
- -
~ saw_kneeler = true
~ c01_objects++
-> shop

= hook
Ambrose: That's Joris's. Off the ferry. He said they'd given it to him. I never saw a letter. # object: boathook

Ambrose: Four years in March. His heart. He was doing a crossword.

Ambrose: I still put his out on the tide steps, when it's springs. I don't think he's coming. It's only that the row looks wrong with a gap in it.
~ saw_hook = true
~ c01_objects++
-> shop

// ------------------------------------------------------------------
=== shop_done ===

Berit: Show me again. # light: bench

Ambrose: It'll be the same.

Nobody can begin at the bit they've forgotten. You go back to where you were sure, and take a run at it. That was Odile's rule.

* [Have him count it aloud, all eleven. # voice: SPINE # at: ambrose # do: hold]
    ~ heed_spine++
    ~ c01_way_in = "count"
    Ambrose: Five, six, seven. And then there's a four. There is. Seven to get there and four to. # beat
    He goes back and does it with a knuckle on the wood. Partway through the four his right hand hits the bench, and he looks at it.
    Ambrose: The bench is early. I'm still going when I get there.
* [Ask what the others did with the four. # voice: BREATH # at: eight-lasts]
    ~ heed_breath++
    ~ c01_way_in = "others"
    Ambrose: Sunniva? Like a coin settling. Casimir left it till the last one, so you'd worry. Hedda did it on one hand, as if she'd seen a sixpence.
    BREATH: where, though, he's telling us where and he can't hear it
    Berit: And you?
    Ambrose: I'd have been next to Hedda. # beat
* [Take a pair off the nail and hold them low, where he'll have to come and get them. # voice: HANDS # at: nail-pair # do: carry]
    ~ heed_hands++
    ~ c01_way_in = "pair"
    HANDS: Don't help. Just be where the weight's going to be.
    He leans over for them. He leans further. Then his left hand shoots out and takes hold of the bench.
    Ambrose: That's new. No. That's old, isn't it.

- He looks at the floor of his own shop for longer than you'd look at a floor.

A bell starts up along the harbour, flat and unhurried.

Ambrose: I've got to do the step. You can hold the lamp. # hold: lamp # move: ambrose to=berit # light: tide-steps

-> tide_steps

// ------------------------------------------------------------------
=== tide_steps ===

If someone of yours is out when the water comes, you put their pattens on the top step, so they can walk home through it. # scene: tide-steps

You were in a dance about it. You have never stood here with a lamp.

{ not saw_hook: Ambrose has a boathook and a pair of forty-sixes. He says they're Joris's. He says it's four years in March. He says it to the boathook. }

{ opened_kneeler: He has brought the kneeler too, under one arm, and appears to be as surprised by it as you are. }

He hangs the pair on the hook and feeds the pole out in front of him, chin up.

* [Let him do it his way. # voice: KNEE # at: lamp # do: stand]
    ~ heed_knee++
    KNEE: He's got a system. Leave him his system.
    He tries to turn the pair with the hook. It goes over on its side.
    Ambrose: It usually works.
    He leans the pole on the railing.
* [Give him the count. # voice: SPINE # at: ambrose # do: hold]
    ~ heed_spine++
    You tap it on the lamp glass with a fingernail, and stop short of the end.
    SPINE: Good. One need not always finish.
    The hook has stopped moving. He leans the pole on the railing.
* [Get down there first, so he can see that it holds. # voice: BREATH # at: top-step # do: lie]
    ~ heed_breath++
    KNEE: Oh, you're joking.
    BREATH: and ha, and it's further than it was, and the whole harbour's up on its edge from here
    Berit: It's still here, Ambrose. It's cold. But it's here.
    The laugh gets into his hips. He leans the pole on the railing.
* [Put your hand on the pole, next to his. # voice: HANDS # at: boathook # do: hold]
    ~ heed_hands++
    You can feel him through it. He's been holding himself off the ground for two years.
    HANDS: He's so tired.
    You let your end get heavy. After a while he lets his. Neither of you is holding it up, so you lean it on the railing.

- Ambrose: If I get down there I may be some time.

Berit: I do this for a living.

{ opened_kneeler: The kneeler goes down on the stone. It is a ridiculous green. | Your coat goes down on the stone, lining up. }

KNEE: I've got the inside leg. Go on. I've got it. # learn: ambrose-down kind=lean with=ambrose

+ [Go on. # learned]

- He breathes out on the seven, and the four is all downhill. # learn: laying-out kind=count writes=sure_laying_out most=0.8 with=ambrose at=top-step

+ [Go on. # learned]

- Seven people come on with the walk. Then ankle, shin, hip. The hand gets there last. # dance: laying-out memory={sure_laying_out >= 0.4:{1 - sure_laying_out}|0.6} at=top-step

And under it the notes go their own way, short and long, and on the eleven the feet and the notes come out together. They were both right, your spine and your breath. # music: laying-out-certain

You had thought it was a dance about shoes. You get all the way down on the floor for somebody who isn't there, and then you do it again.

{
- c01_way_in == "count": Ambrose: That's the four. I was still going, because it was down here.
- c01_way_in == "others": Ambrose: Next to Hedda. I was down here next to Hedda.
- else: Ambrose: I kept thinking the bench had been in it. There wasn't any bench.
}

He sets Joris's pair in the gap, quick, without looking, like a man doing up his own top button. His hand stays there.

You count it, because somebody should. He's well past eleven. # music: off

-> the_question

// ------------------------------------------------------------------
=== the_question ===

You sit down on the step beside him. The water takes another stair with a small kissing sound. # pace: still # tide: high

Ambrose: Can I ask you something, while I'm down here?

Ambrose: Was it the shoes?

{ not saw_pair: In his window there's one pair standing by itself. }

Ambrose: I had the eighth pair. I walked out with it, I put it on the mark, I went back to my place, and we held. And you didn't come on.

You had been wondering how you would break it to them, and of course they all know. They were there. # beat

Ambrose: And I look at them, and they're the wrong way round. I'd set them toes out. To the wings. As if they were for somebody leaving.

Ambrose: And the band's going round and round on that five, because they can't move on till you do. Ten minutes, it was. I stood and looked at those shoes telling you to go.

{
- asked == "spine": SPINE: One did leave. One's bag was packed. It would be quite reasonable to let him have the shoes.
- asked == "breath": BREATH: and five and five and five, and it wasn't ten, was it, it wasn't anything like
- asked == "hands": HANDS: We told you. We weren't there. We never saw any shoes.
- else: You wait for your knee. You leave it a clear space to speak in.
}

Twenty years he's had that. It hadn't crossed your mind that anyone but you had anything.

* [It was my knee.]
    ~ told = "knee"
    Berit: It was my knee, Ambrose. It went, in the wings. It wasn't anything to do with you.
    It comes out smooth. You've said it to a husband, two doctors and a mortgage adviser.
    He looks at it, the knee, folded right under you on the wet stone. You've been sitting on it for some minutes. # beat
* [I don't know what it was.]
    ~ told = "unknown"
    Berit: I don't know what it was. I've always said it was my knee.
    You have never said those two sentences one after the other before.
    Ambrose: I thought you'd know. All this time I thought, well, at least she knows.
    Berit: I thought one of you would.
* [It wasn't the shoes.]
    ~ told = "shoes"
    Berit: It wasn't the shoes. I promise you.
    Ambrose: How do you know?
    Berit: Because I never saw them.
    Ambrose: They were as near as that wall.
    HANDS: Change the subject.

- Ambrose: Well. I've asked it now.

He pats the forty-sixes, twice, as you would a dog that was staying behind.

Ambrose: How did I use to get up from this?

Berit: You didn't. You rolled out of the way, and Casimir jumped over you.

* [Take him wrist to wrist, and sit back. # at: ambrose # do: hold]

- It holds. His watch strap digs in. For a second there's no telling which of you is being lifted. # beat # pace: walk

KNEE: Got him.

-> decision

// ------------------------------------------------------------------
=== decision ===

Ambrose: So that's where the four went. Two years I've been stepping over it. # scene: tull-shop # light: stove

Ambrose: You find a bit, and then what?

Then somebody has to say what goes on the stage. There used to be a somebody. She sat in row D with her coat on.

Ambrose: I had the first pair and the eighth. So that's down twice, every time you run it. I can do it. I'm only saying what it is. # try: laying-out

* [Restore it. Down to the floor, in the four, as it was made. # decision # voice: SPINE # at: boathook # do: hang]
    ~ laying_out = "restore"
    ~ heed_spine++
    Berit: As it was. I'll stand next to you till you don't want me.
    Ambrose: She made that on me when I was forty. I complained then. It'll hurt.
    Berit: Yes. Some days.
    Ambrose: No, I'm agreeing with you.
* [Leave it. The pairs already set, and nobody seen to set them. # decision # voice: BREATH # at: stove # do: sit]
    ~ laying_out = "leave"
    ~ heed_breath++
    Berit: The lights come up and they're already there. The full six minutes, and nobody comes.
    Ambrose: So you'd see it's been done, but not who by. That's housekeeping, that is.
    Ambrose: I could carry them on, though? Beforehand. Then I'd know.
* [Remake it. Hand to hand, at the height of a bench. # decision # voice: HANDS # at: ambrose # do: carry]
    ~ laying_out = "remake"
    ~ heed_hands++
    Berit: You've done it at that height for years. We could let it stay.
    Ambrose: That isn't what she made. She'll throw a shoe.
    Berit: She'll throw it at waist height.
    Ambrose: I did like it down there, though. Once I was there.

- He has lent you a pair of thirty-eights. You go home three fingers above the harbour. # scene: patten-row # tide: slack # hold: none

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
    KNEE: Kerb.
- what == "row" && how == "back":
    BREATH: ha, and where, and what for
- what == "drain-cover" && how == "pass":
    KNEE: Loose, that.
- what == "drain-cover" && how == "back":
    KNEE: Still loose.
- what == "gutter" && how == "near":
    BREATH: harbour, that's harbour, that is
- what == "lamp" && how == "near":
    HANDS: Someone's painted over a bee.
- what == "window" && how == "pass":
    SPINE: A reflection. It'll do.
- what == "neighbour" && how == "near":
    A neighbour: He's in. He's shut, but he's in.
- what == "dog" && how == "run":
    A dog keeps pace with you as far as its wall.
- what == "tull-shop" && how == "near":
    BREATH: glue, and
}

=== function bark_tull_shop(what, how) ===
{
- what == "restore" && how == "try":
    SPINE: It was made a certain way.
    KNEE: Twice a run. For six weeks.
- what == "leave" && how == "try":
    BREATH: just how long it is, and nobody, and
    SPINE: One would be asked where the dancers were.
- what == "remake" && how == "try":
    HANDS: Everyone would get to touch one.
    SPINE: One would hardly call it the same piece.
- what == "stove" && how == "near":
    BREATH: warm on the one side, and
- what == "bench" && how == "run":
    KNEE: Mind.
- what == "bench" && how == "near" && heed_hands >= 2:
    HANDS: Swept underneath. Feel. Who sweeps under there?
- what == "bench" && how == "near":
    HANDS: Lovely bench.
- what == "soles" && how == "pass":
    SPINE: Duck.
- what == "soles" && how == "run":
    Ambrose: They're all right. They've had worse.
- what == "calendar" && how == "near":
    SPINE: It's been March for two years.
- what == "joris-pattens" && how == "near":
    HANDS: New straps. Nobody's walked in those.
- what == "kettle-curtain" && how == "near":
    HANDS: Two mugs. One's facing the wall.
- what == "eighth-pair" && how == "touch":
    HANDS: Stage tape. That's half a mark.
- what == "eighth-pair" && how == "back":
    HANDS: He's put it straight again.
- what == "boathook" && how == "touch":
    HANDS: Worn here, and there. He's holding it off.
- what == "boathook" && how == "run":
    Ambrose: Point down, if you're going to do that.
- what == "eight-lasts" && how == "back":
    HANDS: That's the arch we had. Thumb. There.
- what == "eight-lasts" && how == "near":
    KNEE: One of those is ours.
- what == "key-machine" && how == "touch":
    Ambrose: Don't. It starts.
- what == "floor" && how == "touch":
    HANDS: There's a floor here.
- what == "laying-out-tape" && how == "off1":
    Ambrose: That's Casimir's. He always had a train.
- what == "laying-out-tape" && how == "off2":
    Ambrose: Hedda went on like that. She'd be talking.
- what == "laying-out-tape" && how == "off3":
    Ambrose puts his foot down next to yours and leaves it there till seven.
- what == "laying-out-tape" && how == "help":
    Ambrose: I'll go in front. You be late.
}

=== function bark_tide_steps(what, how) ===
{
- what == "row-of-pattens" && how == "near":
    HANDS: Those straps are string.
- what == "row-of-pattens" && how == "back":
    BREATH: more of them now, and it's quiet, and
- what == "step" && how == "run":
    KNEE: Wet stone. Wet stone.
- what == "railing" && how == "touch":
    HANDS: Cold. Barnacle.
- what == "water" && how == "near":
    BREATH: in, and it stops, and in
- what == "neighbour" && how == "near":
    A neighbour: Evening. Is she with you, Ambrose?
- what == "lamp" && how == "run":
    Ambrose: I can't see what I'm doing, now.
- what == "chip-fork" && how == "near":
    KNEE: Don't slip on that.
- what == "ambrose-down" && how == "off1":
    Ambrose: No, go on. I was coming.
- what == "ambrose-down" && how == "off2":
    KNEE: He goes when we go.
- what == "ambrose-down" && how == "off3":
    Ambrose gets a good hold of your belt.
- what == "laying-out" && how == "off1":
    Ambrose: That's Noor's. Noor wanted to be home by five.
- what == "laying-out" && how == "off2":
    Ambrose: Piet did that. He'd wait to see you were all right.
- what == "laying-out" && how == "off3":
    A woman setting her husband's pair down says seven, not to you, and goes in.
- what == "laying-out" && how == "help":
    Ambrose: Go when I go. I'm slow, you can't miss it.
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
