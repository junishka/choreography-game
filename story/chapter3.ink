// MARKING
// Chapter 3: Mooring, her half
//
// It follows chapter2.ink and is written to be included after it, in marking.ink. The state it reads and writes is in
// state.ink, which only chapter1.ink includes. To run this chapter by itself compile chapter3-alone.ink.
// Variables starting with c03_ matter only inside this chapter.
//
// The dance is frames 1590 to 2182 of motion/motion.json: twenty-four counts of 24.7 frames, which is eight threes.
// The counts, the moves, what each learning place asks for and what each dance id shows are in design/chapter3/plan.md.
//
// "NEW:" in a comment names something the line under it needs that neither play/README.md nor chapter two's plan offers yet.
// The bark_ functions at the end hold what is said in passing. Nothing in them may be needed.

VAR c03_objects = 0
VAR c03_saw_envelope = false
VAR c03_saw_window = false
VAR c03_oskar = false
VAR c03_tops = 0
// Where the chapter has got to, for the doors: "rope", "learn", "ship", "cab", "talk", "floor", "asks", "post", "decide", "end"
VAR c03_stage = "rope"

-> dock_road ->

// ------------------------------------------------------------------
=== dock_road ===

// NEW: scene dock-road
The tram doesn't come out this far, so you've walked from the bridge. # chapter: Mooring, her half # scene: dock-road # way: The Tuesday after, at about eight. # music: rain-square # auto # aim: Follow the road to the quay, and find Noor Haddix.

You have two parts of Inward now. The third is called Mooring. It's for two people, and they don't speak.

* [Go on to the quay. # at: road-end]

- -> long_quay

// ------------------------------------------------------------------
=== long_quay ===

// NEW: scene long-quay. The ship is at the next berth and isn't Noor's
Noor Haddix danced the first half of Mooring. Now she works here, under the red crane or on top of it. # scene: long-quay # music: rain-square # way: Round the end of the stacks, and out on to the quay. # aim: Walk along the quay to the red crane.

KNEE: Under it. I vote for under.

* [Go in under the crane. # at: under-crane]

- -> crane_quay

// ------------------------------------------------------------------
=== crane_quay ===

// NEW: scene crane-quay, and act flat-hand
Noor: Stop there. That's where things land. # scene: crane-quay # way: Round the crane's leg, and in out of the rain. # music: off # until: Walk in under the crane. # aim: Get Noor to show you her half of the dance. # act: flat-hand

Berit: Hello, Noor.

Noor: You want Mooring. I've got every step of it, and I've got a ship at nine. How heavy are you?

SPINE: One is not cargo.

Berit: Why?

Noor: There's a tug-of-war on Saturday, us against the west bank. The man at the end of my rope has hurt his back.

Berit: I teach people how not to do that.

Noor: Then you'll be good at it. Pick up that end.

Berit: I came about the dance.

// NEW: learn kind=rope. She runs, and the rope between them has to stay straight
Noor: You can have the dance when I've seen you on a rope. I move, you move, and it stays off the ground. # learn: mooring-rope kind=rope with=noor # aim: Keep the rope straight between you and Noor. When she stops, lean back on it.

+ [Go on. # learned]
~ c03_stage = "learn"

- Noor: You leaned. You didn't pull. Everybody pulls. Are you free on Saturday?

* [I'll think about it. # say]
    Noor: People who think about it are always at a wedding.
* [I know a man the size of a door. # say]
    ~ c03_oskar = true
    Noor: Does he fall over?
    Berit: He's a hospital porter. He's very careful.
    Noor: Bring him.

- Berit: You said I could have the dance.

// NEW: act helmet-off, the first time: nobody dances in a hard hat. It goes on again at ship-horn
Noor: Let me get the hat off first. # act: helmet-off

Noor: You've just done it. One of us is the post, and stands still with an arm out. The other's the boat, and goes out on the end of it. I'm the boat first.

Piet Sorley danced the other half. He and Noor lived together then.

Berit: How is Piet?

Noor: Across the river. That's how I like him.

* [Watch Noor's half. # at: watch]

// NEW: dance mooring-short, frames 1590 to 1836, held on one leg until her foot comes down
- Noor: Reach, kick, turn. Step, spring, and a long one. Then he's got my wrist, and I lean. # dance: mooring-short memory=0.1 at=belt # aim: Watch what Noor does, and where she ends up.

EAR: Ten.

Noor: And then it's Piet. He sits down, he gets up, he runs, he jumps, and he lands on one leg like a stork.

Berit: That's his half. You stopped at ten, and your music goes on to twenty-four.

Noor: That's to give me something to listen to. I'm waiting for him.

Berit: For fourteen counts?

Noor: You've met Piet.

EAR: Fourteen short.

Noor: Your turn. Stay on the old coal belt. It's dry, and it's softer than it looks.

// NEW: act coat-off. In sight, and it lies there for as long as it is off
You take your coat off. # act: coat-off

// NEW: counts 1 to 6, with this chapter's own keys
Noor: It goes in threes. Do it with me. # learn: mooring-out kind=phrase with=noor at=belt # aim: Learn the way out. Reach, kick, turn, then step, spring, and a long step.

+ [Go on. # learned]

- Noor: You kicked my crane.

Berit: It was in the way.

Noor: It was here first.

// NEW: counts 7 to 12, wrist to wrist
Noor: Now I'm Piet. Give me your wrist, and lean till there's only me keeping you up. # learn: mooring-lean kind=phrase with=noor at=belt # aim: Lean on Noor's wrist. She opens her hand on eight. Stay up on one leg.

+ [Go on. # learned]
~ c03_stage = "ship"

- Berit: You dropped me. # music: off

Noor: Piet dropped you. That's what he does. He lets go on eight, and leaves you standing on one leg.

KNEE: On me, she means.

// NEW: act ship-horn
A ship sounds its horn, and Noor goes for the ladder. # act: ship-horn # aim: Go up after Noor.

Noor: Forty boxes. You can come up and watch, unless you're frightened.

KNEE: Nobody has asked me about ladders.

* [Climb up after her. # at: crane-ladder # do: hold]

- -> cab

// ------------------------------------------------------------------
=== cab ===
~ c03_stage = "cab"

// NEW: scene crane-cab
The cab has a glass floor. Noor sits with the whole harbour between her boots, and a red box coming up at her on four ropes. # scene: crane-cab # way: Up the ladder, forty metres. # aim: Look at two things in the cab while Noor works.

Noor: Stand behind me, and don't touch anything. You can talk. I don't promise to listen.

-> things

= things
{ c03_objects >= 2: -> swing }

* [Look at the egg cup. # at: egg-cup]
    -> eggcup
* [Look at the envelope under the lamp. # at: noor-envelope]
    -> envelope_
* [Look through the binoculars. # at: binoculars]
    -> window

= eggcup
One good china egg cup, with three pencils standing in it. # object: egg-cup

HANDS: They sell those in twos.

Noor: There were two. Piet's got the other one. We divided everything very fairly.

Berit: Who got the spoons?

Noor: We don't discuss the spoons. # aim: Look at one more thing.
~ saw_eggcup = true
~ c03_objects++
-> things

= envelope_
It's addressed to Piet Sorley. The stamp is the kind they stopped selling twelve years ago. # object: noor-envelope

Berit: You never posted this.

Noor: The postbox is down there.

Berit: You go down there every night.

Noor: It's shut by then. # aim: Look at one more thing.
~ c03_saw_envelope = true
~ c03_objects++
-> things

= window
Across the river there's one lit window. There are very small chairs in it, upside down on the tables. # object: binoculars

Berit: Whose window is that?

Noor: It goes off at eleven.

SPINE: One asked who, and was told when. # aim: Look at one more thing.
~ c03_saw_window = true
~ c03_objects++
-> things

= swing
~ c03_stage = "talk"

// NEW: act box-swings, the load under the glass floor
The box begins to swing, and Noor takes both her hands off the levers. # act: box-swings # aim: Ask Noor about opening night.

Berit: Shouldn't you stop it?

Noor: If I chase it, it swings more. I leave it alone, and it stops.

Berit: Is that what you did about Piet?

Noor: Yes. He stopped, too.

* [Pell says you were next to me on opening night. Was I frightened? # say]

- Noor: You were upset. Piet and I were having an argument, in whispers, and you were in the middle, holding our coats.

HANDS: What coats? We weren't there.

Noor: It was about which of us would give up dancing first. You heard every word, and then you couldn't go on. So I left him that week, and I was right.

Berit: Did I look upset?

Noor: No. I was trying to leave a man, and you were humming.

* [Humming what? # say]
    Noor: It wasn't even a tune.
* [Sorry. Was it loud? # say]
    Noor: I had to whisper round it.

- Noor: It was a little bit, and then the same bit and a bit more, on and on. You sounded like somebody checking that they'd packed. # beat

BREATH: but you can't hum if you're frightened, there isn't the air for it

Berit: That was my solo. I was going over it. I never heard a word you said.

Noor: You must have. I said terrible things.

Berit: In whispers?

Noor: They were terrible whispers.

Berit: So I wasn't frightened, and I wasn't upset. It wasn't you.

Noor: Then what did I leave him for? # beat

Berit: I don't know. I thought I'd lost the count. Didn't you see?

Noor: When you were meant to come on, I had my back to you. We waited as long as it takes to read a letter twice.

Berit: Casimir says it was ninety seconds.

Noor: Casimir only reads the beginning.

{ herring:
- "leave": Berit: He counted to the end on Sunday, in the dark.
- "remake": Berit: He gets to the end now. It takes him longer.
- else: Berit: He got to the end on Sunday, and waited for somebody.
}

// NEW: music table-tap is in the score. act knuckles: she knocks on the lever, in threes
Her knuckles are knocking on the lever, in threes. She doesn't seem to know. # act: knuckles # music: table-tap # aim: See what your hand does with Noor's threes.

HANDS: We know this. We did everybody's part, at the back, small.

* [Let two fingers dance it on the window sill. # voice: HANDS # at: cab-sill # do: hold]
    ~ heed_hands++

// NEW: act fingers-fall, the tram's finger picture with a new walk
- Your fingers lean, and let go, and spin. Then they fall down on the sill, kick one leg in the air, and get up. They do it all again. # act: fingers-fall

EAR: Twenty-four. # music: off

Noor: What's that?

Berit: That's your other fourteen counts. You don't wait for Piet. You fall down.

Noor: I've never fallen down in my life. Ask Frank, in the other crane.

Berit: You did it twice, every time we ran it.

Noor: I'll bet you. If I fall down, you're off my rope. If I don't, you pull on Saturday.

KNEE: Take the bet.

Noor: On the ground, when the ship's empty.

* [Climb down with her. # at: cab-hatch]

- -> floor

// ------------------------------------------------------------------
=== floor ===
~ c03_stage = "floor"

Noor: Forty boxes, and I went through it in my head with every one. Nobody falls down. You're on my rope. # scene: crane-quay # way: Down again. It's ten, and the ship has gone. # aim: Show Noor the part she has forgotten.

Berit: You had splinters in your hands, every Friday. Somebody took them out with a needle.

Noor: Piet had the splinters.

Berit: Piet had the needle.

// NEW: act palms
She takes her gloves off, and has a look at her hands. # act: palms # beat

HANDS: Heel of the palm. That's where a floor gets in.

Noor: Boots off, then. Show me. Wind yourself up in the rope, and I'll pull.

// NEW: counts 13 to 18. She winds in first: hold left, and the spin runs backwards
Berit: Not too hard. Spin, hands down, a leg up, and over. # learn: mooring-down kind=phrase with=noor at=belt # aim: Wind yourself in. Then spin, down, leg, over your arm, and up.

+ [Go on. # learned]

- KNEE: We've met the floor now. It's rubber.

Noor: And what does Piet do, while I'm down there?

Berit: Nothing. He's the post.

Noor: He drops me, and then he stands there. That's Piet all over. # beat

// NEW: act helmet-off
Noor: Move over. So far that's only you falling down. # act: helmet-off

// NEW: counts 19 to 24, Noor beside her and a little behind
Berit: The second one's lower. You come up by one knee, turning. # learn: mooring-again kind=phrase with=noor at=belt # aim: Fall the second time, with Noor. Spin, right down, leg, over, one knee, and up.

+ [Go on. # learned]

- Noor gets up with black hands, and she's laughing.

Noor: Twice! All right, you're off my rope. And nobody helped me up?

Berit: Nobody had to. I used to watch it from the side. It was the best thing in Mooring.

Noor: Falling down?

Berit: Getting up.

// NEW: counts 1 to 24 at the dance's own speed
Noor: I'll be Piet. You do the lot. # learn: mooring-noor kind=phrase writes=sure_mooring_noor most=0.7 with=noor at=belt # aim: Dance all of Noor's half, eight threes, with Noor for the post.

+ [Go on. # learned]
- -> noor_asks

// ------------------------------------------------------------------
// Noor asks what Pell asks in chapter two, and again after every run. "mooring-top" is in play/src/chapter3-top.js. Going on leads to the arm held out, as it always did
=== noor_asks ===
~ c03_stage = "asks"
Noor: {That's all of mine. What comes before it? I only ever saw it from the wings.|Again? I've got no ship till six.|You don't get tired, do you? Again?|Again?} # music: off # aim: Answer Noor.

+ [{I'll show you. From the top.|From the top.} # say]
    Noor: {All of it? Mind the crane, then.|Mind the crane.} # learn: mooring-top kind=top with=noor at=belt # aim: Dance all of it, from the beginning to the end of Noor's half.
    ++ [Go on. # learned]
    ~ c03_tops++
    { c03_tops:
    - 1: Noor: I'd forgotten Casimir's bit. Does he still kick like that?
        Berit: Lower.
    - 2: Noor: It's longer than I thought. I was always waiting for my turn.
    }
+ [{Let me do yours again first.|Your half once more.} # say]
    Noor: {Go on, then. I'll be Piet.|Same post. Off you go.} # learn: mooring-noor kind=phrase writes=sure_mooring_noor most=0.7 with=noor at=belt # aim: Dance Noor's half once more, eight threes.
    ++ [Go on. # learned]
// By heart (play/src/heart.js): one key held and nothing to read, so that the dance is seen. All of it only once it has been danced with its keys
+ [{Once more, by heart. Just your half.|Your half, by heart.} # say]
    Noor: {Go on, then. I'll keep quiet.|I'll keep quiet.} # learn: mooring-noor-heart kind=heart with=noor at=belt # aim: Dance Noor's half by heart. Hold space, and watch.
    ++ [Go on. # learned]
+ {c03_tops > 0} [All of it, by heart. # say]
    Noor: {Good. I'll be here when you get to Mooring.|I'll be here.} # learn: mooring-top-heart kind=heart with=noor at=belt # aim: Dance all of it by heart. Hold space, and watch.
    ++ [Go on. # learned]
+ [{Another night.|That'll do.} # say]
    -> post_

- -> noor_asks

// ------------------------------------------------------------------
=== post_ ===
~ c03_stage = "post"

Noor: Not yet. I want my lean. Stand here, put your arm out, and be Piet. You let go on eight.

// NEW: learn kind=post. Noor dances counts 1 to 12. The player holds her wrist, and it goes before the player can let go
Berit: I'm not very good at letting go. # learn: mooring-post kind=post writes=sure_mooring_noor most=0.9 with=noor at=belt # aim: Hold Noor's wrist when she gives it to you. Let go on eight.

+ [Go on. # learned]

- Noor stops there, on one leg, and puts her foot down. Your hand is still shut. # music: off

Noor: You see? You let go, the same as he did.

* [I didn't. You'd already gone. # say]
    Noor: You let go. I felt it.
    Berit: Then look at my hand. It's still shut, and there's nothing in it.
* [Hold her wrist again, and don't let go at all. # voice: HANDS # at: noor # do: hold]
    ~ heed_hands++
    On eight her hand comes out of yours again. You never opened yours.
    HANDS: That wasn't us.

- Noor looks at her own hand, as if somebody had left it there. # beat

Noor: For twenty years I've told everybody that he let go.

Berit: Who's everybody?

Noor: Frank. He's been very kind about it.

{ c03_saw_envelope:
    Noor: And it's what the letter's about. It's four pages long, and it's wrong. # aim: Decide what to do about Noor's letter.
- else:
    Noor: And I wrote Piet a letter about it, that I never posted. Four pages, and it's wrong. # aim: Decide what to do about Noor's letter.
}

{ letter == "left":
    Berit: Casimir sat on a letter to me for twenty years. Don't wait that long.
- else:
    Berit: I got a letter last week, twenty years late. Don't wait that long.
}

Noor: Mine's only twelve. What do I do with it?

// NEW: act letter-over
* [Give it to me, and I'll take it to him. # say]
    ~ envelope = "taken"
    Noor: It's in my jacket. I brought it down for you. That was when I was right.
    Berit: Then he can correct it.
    Noor: He'd like that. He's a teacher. # act: letter-over
* [Write him a shorter one. # say]
    ~ envelope = "left"
    Noor: How short?
    Berit: "It was me."
    Noor: He'll want more than that. He'll want a drawing.

- -> mooring_decision

// ------------------------------------------------------------------
=== mooring_decision ===
~ c03_stage = "decide"

Berit: So how do we do your half, on the stage? # aim: Decide how Noor's half of Mooring will be done.

Noor: We stop at ten. Nobody needs to see me on the floor.

Berit: It's twenty-four.

Noor: I've got the bruises. Who says we have to do them all?

SPINE: One looks round for whoever is in charge. One finds a crane.

Berit: I do, I think.

Noor: Go on, then. I'll tell you if you're wrong. # try: mooring

* [Restore it. Noor dances it as it was, and Piet holds her wrist. # decision # voice: SPINE # at: belt # do: stand]
    ~ mooring_noor = "restore"
    ~ heed_spine++
    Berit: You do it with Piet. He holds on, and you let go.
    Noor: In front of all those people?
    Berit: In front of Piet.
    Noor: That's worse.
    Berit: I know. You'll fall down twice, and he'll have to watch you get up.
* [Leave it empty. Somebody stands with an arm out for twenty-four counts, and nobody takes it. # decision # voice: BREATH # at: empty-belt # do: stand]
    ~ mooring_noor = "leave"
    ~ heed_breath++
    Berit: The post stands there all the way through, and nobody comes.
    Noor: So I don't have to be in a room with him.
    Berit: No.
    Noor: People will think that somebody's late.
    Berit: They'll be right.
* [Remake it. Noor dances it on a rope, with the other end tied to an iron post. # decision # voice: HANDS # at: long-rope # do: hold]
    ~ mooring_noor = "remake"
    ~ heed_hands++
    Berit: You do it on this rope, tied to that bollard.
    Noor: You can hang a ship on a bollard.
    Berit: So it'll hold you.
    Noor: It won't let go, though. I'd have to do that myself.
    Berit: You always did.

-
{
- mooring_noor == "restore":
    // NEW: dance mooring-noor-restored
    You put your arm out for Piet, until there's a Piet. Noor goes back along the belt, and for the first time she does all of it. # dance: mooring-noor-restored memory=0.1 at=belt # music: mooring-noor-certain # aim: Watch Noor's half, as it was.
    She falls down at your feet, and you keep yours where they are. # beat
    Noor: You wanted to help me up.
    Berit: It's my job.
    Noor: I know. I saw you not doing it. # music: off
- mooring_noor == "leave":
    // NEW: dance mooring-noor-left
    You stand on the belt with your arm out, and Noor goes and stands where the audience would be. # dance: mooring-noor-left memory=1 at=belt # music: off # aim: Hold your arm out, for nobody.
    By sixteen your arm is shaking. She doesn't come and take it. # beat
    HANDS: Still nobody.
    Noor: That's horrible.
    Berit: Shall I stop?
    Noor: No. Finish it. I want to see how long it is.
- else:
    // NEW: dance mooring-noor-remade
    One end is tied to the bollard already. She doesn't look at the knot, and takes the other end out along the belt. # dance: mooring-noor-remade memory=0.1 at=belt # music: mooring-noor-remade # aim: Watch Noor's half, on a rope.
    On eight she drops the rope, and it lies there while she falls down and gets up. # beat
    Noor: It's a bit lonely.
    Berit: Is it wrong?
    Noor: No. It's just a bit lonely. # music: off
}

-> far_bank

// ------------------------------------------------------------------
=== far_bank ===
~ c03_stage = "end"

// NEW: the second look through Noor's binoculars (play/src/chapter3-farbank.js). What she sees there is in bark_crane_quay, under far-
Noor: It's nearly eleven. I'm usually up there for this. # act: glasses-out # aim: Take the binoculars from Noor.

{ c03_saw_window:
    Berit: The window that goes off?
- else:
    Berit: For what?
}

Noor: It's not much. Have a look.

* [Take the binoculars. # at: noor]

- Noor: Look round first. The school's the one with one light on. # act: glasses-take # learn: far-bank kind=far with=noor # aim: Look along the far bank. At eleven, be on the lit window in the school.

+ [Go on. # learned]

- Noor: I've never waved. # act: glasses-back

-> lights_out

// ------------------------------------------------------------------
=== lights_out ===
~ c03_stage = "end"

// NEW: act lights-out. The lamp under the crane. The window across the river has just gone off
Then the lamp under the crane goes off by itself. # act: lights-out # aim: Find out who could see you that night.

Noor: Goodnight.

Berit: Who are you talking to?

Noor: The crane.

* [You had your back to me, that night. Who was looking my way? # say]

- Noor: Piet was. I was looking at him, and he was looking straight past me, at you.

Berit: Where do I find him?

Noor: Behind that window. He marks schoolbooks there till eleven. He'll tell you that night was all his fault, so have something to eat first.

Berit: You told me it was yours.

Noor: I said it first.

{ c03_oskar:
    Noor: You're off my rope. A bet's a bet. But send me your door on Saturday. # aim: Go home along the quay.
- else:
    Noor: You're off my rope. A bet's a bet.
    Berit: I'll be there on Saturday. I know how to lean. # aim: Go home along the quay.
}

* [Walk home. # at: quay-end]

- -> quay_home

// ------------------------------------------------------------------
=== quay_home ===

// NEW: scene long-quay again, from the other end
It's still raining. Somebody on the ship is washing up. # scene: long-quay # music: rain-square # way: Out past the red leg, and back along the quay. # auto # aim: Go home along the quay.

// NEW: by, a line that waits until she has got that far. Act hum
You're halfway along the quay before you notice that you're humming. # by: halfway # until: Walk home, along the quay. # act: hum # beat

EAR: You do that when you're about to go on.

->->

// ------------------------------------------------------------------
// Said in passing. One function for each scene id. how: near, pass, touch, run, back, early, name, look, try, help, off1, off2, off3.

=== function bark_dock_road(what, how) ===
{
- what == "road" && (how == "near" || how == "pass"):
    SPINE: One walks as though sent for.
- what == "gate-hut" && how == "name":
    Look in at the gate hut.
- what == "gate-hut" && how == "look":
    In the hut there's a kettle, a one-bar heater, and a tide table with somebody's birthday ringed. Tonight's list has you down as B. LOAM.
- what == "stacks" && how == "name":
    Look at the stacks.
- what == "stacks" && how == "look":
    The red container at the bottom says SUGAR, small, in three languages. Somebody has scratched it in a fourth.
- what == "cranes" && how == "name":
    Look up at the far cranes.
- what == "cranes" && how == "look":
    In the nearer crane, as high as a church, a man has the light on and his boots up on the window.
}

=== function bark_long_quay(what, how) ===
{
- what == "coil" && c03_stage != "end" && (how == "near" || how == "pass"):
    HANDS: Whoever coiled that is left-handed.
- what == "ship" && how == "name":
    Look at the ship.
- what == "ship" && how == "look":
    There's nobody on deck. Somebody inside is frying onions.
- what == "far-bank" && how == "name":
    Look across the river.
- what == "far-bank" && how == "look":
    That's the west bank. The offices have gone home, and there's one window still lit.
- what == "red-ladder" && how == "name":
    Look up the ladder.
- what == "red-ladder" && how == "look":
    The ladder goes up inside a cage, and then it goes on going up.
    KNEE: No.
}

=== function bark_crane_quay(what, how) ===
{
- what == "restore" && how == "try":
    SPINE: She'd have to be seen getting up.
    HANDS: He'd have to hold on till she went.
- what == "leave" && how == "try":
    BREATH: one arm out, and nobody, and
    SPINE: One would be asked who was missing.
- what == "remake" && how == "try":
    HANDS: It's good rope. It isn't a wrist.
    KNEE: A rope never dropped anybody.
- what == "bollard" && how == "near":
    HANDS: Iron. Worn shiny, just on one side.
- what == "bollard" && how == "name":
    Look at the bollard.
- what == "bollard" && how == "look":
    Noor: That's two hundred years old. It's never been late.
- what == "belt" && how == "near":
    HANDS: A conveyor belt. It used to move coal.
- what == "belt" && how == "run":
    Noor: Run on the belt all you like. Not off the edge of it.
- what == "water" && how == "near":
    KNEE: That's the edge.
- what == "score-board" && how == "name":
    Look at what's chalked on the crane's leg.
- what == "score-board" && how == "look":
    East bank, five. West bank, twenty-six.
    Noor: They've got a school. There's no end to them.
- what == "flask" && how == "name":
    Look at the flask.
- what == "flask" && how == "look":
    Noor: Soup. Have the lid. I had the lid last time.
- what == "crane-ladder" && how == "early":
    Noor: Not up there. It's cold, and there's no room to kick.
- what == "quay-end" && how == "early":
    { c03_stage:
    - "rope": Noor: Wrong way. The rope's over here.
    - "decide": Noor: You can't leave that with me. What do we do with my half?
    - "end": Noor: Hold on. What else did you want to ask me?
    - "ship": SPINE: One has been invited up.
    - else: Noor: Stay where I can see you. We haven't finished.
    }
- what == "far-bridge" && how == "look":
    There's another bridge, a long way off. It's up for the night.
- what == "far-tram" && how == "look":
    The tram has stopped on the bridge. Everybody in it is looking at a telephone.
- what == "far-ferry" && how == "look":
    That's the last ferry, with its lights on a string. Somebody will tie it up on the other side.
    HANDS: We know how, now.
- what == "far-fox" && how == "look":
    A fox is standing under the street lamp. It looks as if it's about to begin.
- what == "far-hospital" && how == "look":
    An ambulance has come in at the hospital. You'll probably meet whoever it is next week.
- what == "far-window" && how == "look":
    There's a man at the lit window. He's looking up at the crane.
- what == "far-window" && how == "eleven":
    It's eleven. The window goes dark, and you can't tell if he's still there.
- what == "far-bank" && how == "early":
    Noor: It isn't eleven yet.
- what == "thing" && how == "early":
    { c03_stage == "ship":
        HANDS: Not that. The ladder.
    - else:
        Noor: Leave that. Look at me.
    }
- what == "mooring-rope" && how == "off1":
    Noor: It's on the ground. Go away from me.
- what == "mooring-rope" && how == "off2":
    Noor: Now you're pulling. Come in a bit.
- what == "mooring-rope" && how == "off3":
    Noor holds up a flat hand, waits for you, and starts again.
- what == "mooring-rope" && how == "help":
    Noor: When I come at you, go backwards. That's all it is.
- what == "mooring-out" && how == "off1":
    Noor: You kicked before you reached. Reach first.
- what == "mooring-out" && how == "off2":
    EAR: Three, and then three.
- what == "mooring-out" && how == "off3":
    Noor: Reach, kick, turn. Keep with me.
- what == "mooring-out" && how == "help":
    Noor: Go when my hand goes.
- what == "mooring-lean" && how == "off1":
    Noor: Don't put that foot down yet. Stay up.
- what == "mooring-lean" && how == "off2":
    EAR: That's eight. Let go.
- what == "mooring-lean" && how == "off3":
    Noor waits, with her arm out, till you lean on it.
- what == "mooring-lean" && how == "help":
    Noor: Be as heavy as you are.
- what == "mooring-down" && how == "off1":
    Noor: You've stopped halfway down. That's the worst place.
- what == "mooring-down" && how == "off2":
    HANDS: Flat. Fingers wide. We've got it.
- what == "mooring-down" && how == "off3":
    Noor bangs the belt with her hand, where your hands should go.
- what == "mooring-down" && how == "help":
    BREATH: round, and down, and leg, and over, and
- what == "mooring-again" && how == "off1":
    Noor: Is the knee before you go over, or after? It's after.
- what == "mooring-again" && how == "off2":
    KNEE: That was me. You're welcome.
- what == "mooring-again" && how == "off3":
    Noor is still down there, and she's in no hurry either.
- what == "mooring-again" && how == "help":
    Noor: Go on. I'm right behind you.
- what == "mooring-noor" && how == "off1":
    Noor: Don't stop there. The leg goes up.
- what == "mooring-noor" && how == "off2":
    EAR: Eight threes. Keep going.
- what == "mooring-noor" && how == "off3":
    Noor says it with her hands, forty metres big.
- what == "mooring-noor" && how == "help":
    Noor: Out, lean, stay up. Down, and up. Down, and up.
- what == "mooring-post" && how == "off1":
    Noor: Not yet! I'm not leaning yet.
- what == "mooring-post" && how == "off2":
    Noor: You've stepped after me. Posts don't.
- what == "mooring-post" && how == "off3":
    SPINE: One stands. That is all one does.
- what == "mooring-post" && how == "help":
    Noor: Arm out. Hold on when I get there.
}

=== function bark_crane_cab(what, how) ===
{
- what == "glass-floor" && how == "near":
    KNEE: I'm not standing on that.
- what == "seat-cushion" && how == "name":
    Look at the cushion on her seat.
- what == "seat-cushion" && how == "look":
    It's worn flat on the left side. She's been leaning on nobody for years.
    Noor: It's the levers.
- what == "radio" && how == "near":
    A voice on the radio: Noor, who's that up there with you?
- what == "levers" && how == "touch":
    Noor: No.
- what == "cab-hatch" && how == "early":
    Noor: Don't open that while I've got a box up.
- what == "thing" && how == "early":
    Noor: Leave that. And mind your elbows.
}
