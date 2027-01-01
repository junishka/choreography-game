// MARKING
// Chapter 4: Mooring, his half
//
// It follows chapter3.ink and is written to be included after it, in marking.ink. The state it reads and writes is in
// state.ink, which only chapter1.ink includes. To run this chapter by itself compile chapter4-alone.ink.
// Variables starting with c04_ matter only inside this chapter.
//
// The dance is frames 2183 to 2561 of motion/motion.json: sixteen counts of 23.7 frames, which is four fours.
// He starts two counts after Noor's foot, so on her count he lands on thirteen and on his own he lands on eleven.
// The counts, the moves, what each learning place asks for and what each dance id shows are in design/chapter4/plan.md.
//
// "NEW:" in a comment names something the line under it needs that no earlier chapter has.
// The bark_ functions at the end hold what is said in passing. Nothing in them may be needed.

VAR c04_objects = 0
// Whether Berit offered Oskar for the tug-of-war. The game copies c03_oskar into it before this chapter starts.
VAR c04_oskar = false
// Whether she saw the lit window through Noor's binoculars. The game copies c03_saw_window into it in the same way
VAR c04_saw_window = false
// Where the chapter has got to, for the doors: "drawing", "learn", "things", "talk", "meet", "floor", "decide", "end"
VAR c04_stage = "drawing"

-> school_street ->

// ------------------------------------------------------------------
=== school_street ===

// NEW: scene school-street. What there is to look at on the way is in bark_school_street
Piet Sorley danced the other half of Mooring, and he was looking straight at you that night. He teaches ten-year-olds now, on the far side of the river. # chapter: Mooring, his half # scene: school-street # way: Wednesday, ten to four. School is over. # music: rain-square # auto # aim: Find the way in to Piet's school.

// NEW: she goes in while the up arrow is held (play/src/chapter4-walk.js)
* [Go in at the gate. # at: school-gate # do: hold]

- -> piet_classroom

// ------------------------------------------------------------------
=== piet_classroom ===

// NEW: scene piet-classroom
Piet: You're late. No, the clock's fast. You're exactly on time, I think. # scene: piet-classroom # way: In at the gate, and up the stairs. # music: off # until: Go in to the classroom. # aim: Find out what Piet saw that night.

Berit: Hello, Piet.

// NEW: act late-hand
He holds out his hand, just after you've put yours down. # act: late-hand

Piet: It was my fault, that night. I can show you where. I've drawn it.

Berit: You're the fourth person who's told me that.

Piet: Did the others draw theirs?

Berit: Can I take my coat off?

Piet: Of course. That's Bruno. His mother comes at four, by which she means half past.

Bruno: Are you the one who didn't come on? My dad told me.

Piet: Bruno!

Berit: Yes, that's me.

Bruno: Did you get told off?

Berit: No. Nobody said anything. It was worse.

* [Look at what Piet has drawn on the blackboard. # at: blackboard]

- It's two pairs of feet and an arrow. One pair is marked nine, and the other eleven. # object: late-drawing

Piet: That's me, coming down from my big jump. I count in fours, one, five, nine. I ought to land on nine. I land on eleven.

Berit: I watched that jump every day. You weren't late.

Piet: I was. You were too polite to say so. So was Noor, and then she left me.

Berit: She says she left you over an argument.

Piet: What argument? # beat

SPINE: So one wasn't the only person who missed it.

Berit: What do you do before the jump?

// NEW: counts 1 to 4, side by side
Piet: I sit on the floor with my arms round my head. Do it with me. # learn: mooring-sit kind=phrase with=piet at=reading-rug # aim: Learn the first four with Piet. Sit, bow, one arm, and fold.

+ [Go on. # learned]
~ c04_stage = "learn"

- KNEE: Getting down is easy. Ask him about getting up. # aim: Learn how Piet gets up.

Berit: What are you doing down here?

Piet: Being ashamed, I've always thought.

Berit: So how do you know when to get up?

Piet: Noor puts her foot down. Bang. I count two, and I go.

BREATH: it's dark in here, and warm, and you can hear everybody

Berit: Then you aren't ashamed. You're listening.

Piet: I can do both.

Bruno: I can do the bang.

// NEW: act plank-up
Bruno is standing on a plank with a brick under the middle. # act: plank-up

Piet: That's for learning about levers, Bruno.

Bruno: I'm learning.

// NEW: counts 5 to 8, and the first time she comes in off somebody else's count
Berit: Give me a bang, then, Bruno. # learn: mooring-wait kind=phrase with=bruno at=reading-rug # aim: Stay folded till Bruno's plank bangs. Count two, and then hands, up, and run.

+ [Go on. # learned]
~ c04_stage = "things"

- Piet: You see, Bruno? She started two late. # aim: none

Bruno: She wasn't late. She was waiting for me. # beat

Piet: Sit down and finish your pattern. Not in your head. Every third red, every fourth blue, from one.

Bruno: They meet again on thirteen.

Piet: Don't tell me. Colour it in. # aim: Look at two things in the classroom while Bruno colours in.

-> things

= things
{ c04_objects >= 2: -> account }

* [Look at the egg cup. # at: chalk-egg-cup]
    -> eggcup
* [Look at the clock. # at: fast-clock]
    -> clock
* [Look at Piet's chair. # at: big-chair]
    -> chair

= eggcup
One good china egg cup, with chalk in it. # object: chalk-egg-cup

{ saw_eggcup:
    HANDS: Here's the other one.
    Berit: Noor won't discuss the spoons.
    Piet: No. I've got them. I keep meaning to say. # aim: {c04_objects == 0:Look at one more thing.|none}
- else:
    HANDS: They sell those in twos.
    Piet: I got the one with the chip. No, Noor did. I've been cross about nothing. # aim: {c04_objects == 0:Look at one more thing.|none}
}
~ c04_objects++
-> things

= clock
Ten past four now, with a fingerprint on the long hand. Ten minutes fast. # object: fast-clock

Piet: That's so that I'm never late.

Berit: And are you?

Piet: I'm always early. I sit in the car and worry. # aim: {c04_objects == 0:Look at one more thing.|none}
~ c04_objects++
-> things

= chair
From his chair you can see right across the river, to a crane with a light in it. # object: big-chair

Berit: That's Noor's crane.

Piet: Is it? It goes off at eleven. # aim: {c04_objects == 0:Look at one more thing.|none}
~ c04_objects++
-> things

= account
~ c04_stage = "talk"

// NEW: act bruno-off. A car's horn, and he goes out by the door with his coat on one arm
A car sounds its horn outside. Bruno folds his pattern into his pocket and goes. # act: bruno-off # aim: Ask Piet what he saw that night.

* [Noor says that you were looking at me, that night. # say]

- Piet: I wasn't looking. Not at first. I was counting those five notes, and I thought you'd want to know how many times they went round. # aim: none

Berit: I was the one who lost the count.

Piet: No, I was. At sixty-one. And that one was your fault.

Berit: Mine?

Piet: Your lips were moving, and it wasn't fives. It was one, and then one, two. I thought, she keeps on starting again. And then I'd lost mine. # beat

EAR: He's right. Not fives.

Piet: I should have told you, but I'd been late.

{ envelope == "taken":
    -> give_letter
- else:
    -> no_letter
}

= give_letter
* [Give Piet the letter from Noor. # at: piet]

// NEW: act letter-given
- He looks at the stamp, and sits down under the clock. # act: letter-given # aim: none

Piet: Is it long?

Berit: Four pages. She says it's wrong.

Piet: I'll get my red pencil.
-> bigger_floor

= no_letter
Berit: Noor's got something to tell you, too. It's three words.

Piet: I can think of several.

Berit: She says you'll want a drawing.

Piet: I would. And I'd mark it.
-> bigger_floor

= bigger_floor
Berit: Now I need a floor that you can jump on. # aim: Find a bigger floor.

Piet: The school hall's free on Saturday, after the tug-of-war.

Berit: Noor's pulling in that.

Piet: I know. I'm on the other end. # beat # aim: Leave the classroom.

* [Leave him to his marking. # at: classroom-door]

- -> hall

// ------------------------------------------------------------------
=== hall ===
~ c04_stage = "meet"

// NEW: scene school-hall
The east bank won. Piet wouldn't let go of the rope, so he crossed the school yard on his knees, and Pell timed him. She's on the bench now, with her bag. # scene: school-hall # way: Saturday, in the school hall, out of the rain. # aim: Learn the rest of Piet's half.

{ c04_oskar:
    Noor: Your door's very good. He pulled eleven people over, and then he helped them up.
- else:
    Noor: You leaned, Berit.
}

Noor and Piet haven't been in one room for twenty years. They've each taken a side.

{ envelope == "taken":
    // NEW: act letter-back
    Piet: Would you tell her I've marked her letter? # act: letter-back
    Noor: Marked it?
    Piet: Seven out of ten. Very clear, and twelve years late.
    Noor: It's wrong, though. It says that he let go of me. I let go.
    Piet: I know. That's where she lost the three.
- else:
    // NEW: act note-over
    Noor crosses the floor and gives Piet a piece of paper. She's drawn two people and a wrist. # act: note-over
    Piet: "It was me."
    Noor: I let go. It wasn't you. I did a drawing.
    Piet: It's a good drawing. I knew that it was you, though. I was on the other end.
}

Noor: You knew? I've told everybody that it was you.

Bruno: My dad says he dropped you.

Noor: Who's your dad?

Bruno: Frank. # beat

Piet: He's been very kind about it.

Noor: So why didn't you say?

Piet: You'd left me. I thought it was for being late.

Noor: It was for what you said! I said that one of us had to stop dancing, and you said, "After you." Berit, you were standing between us. Tell him. # aim: Tell them what you heard that night.

* [I was humming. # say]
    Piet: You were. I couldn't hear a word she said.
* [I was holding the coats. # say]
    Noor: You were no help then, either.
    Piet: She was humming. I couldn't hear a word you said.

- Noor: Then what did you think I'd said? # aim: none

Piet: I thought it was time to go on. I was being polite. # beat

HANDS: Between those two, and no coats. We'd remember coats.

Noor: And what were you late for?

Piet: The jump. Two counts, every night.

Noor: You were late for your own birthday. You were never late for that.

Piet: I've got a diagram, upstairs on the board.

Bruno: Shoes off in the hall! # aim: Ask Piet to show you the jump.

* [Ask Piet to show you the jump. # at: hall-floor]
~ c04_stage = "floor"

// NEW: dance mooring-sorry, frames 2325 to 2443
- Piet: From the run, then. I'll say sorry now, in case there isn't time. # dance: mooring-sorry memory=0.1 at=hall-floor # aim: Watch Piet's jump.

He comes down on one leg, without a sound, and says sorry. # beat # aim: none

Piet: Eleven. You see?

Berit: Teach me, and I'll tell you who's right.

Noor: He's left me out. I'll mark the fours with my foot.

// NEW: a run-up on 7 and 8, then counts 9 to 12
Piet: Two runs, get low, and jump. When you hear her foot, be on the floor. # learn: mooring-leap kind=phrase with=piet at=hall-floor # aim: Run and jump with Piet. Land when Noor puts her foot down.

+ [Go on. # learned]

- KNEE: I'd like to have been told about that. # aim: Find out what comes after the landing.

Berit: And after you land?

Piet: I say sorry, and that's the end of it.

Noor: No, it isn't. You came back, and I had you by the wrist.

Piet: I'd remember that.

Noor: I didn't remember that I fell down. You might have told me.

Piet: I took the splinters out. I thought you'd noticed. # beat

// NEW: counts 13 to 16. Noor's wrist work of chapter three the other way round
Noor: Berit, be Piet. Go over there, and wait for my foot. # learn: mooring-back kind=phrase with=noor at=hall-floor # aim: Noor's foot, count two, and go: arms, leg, spin, spin. She catches your wrist.

+ [Go on. # learned]

- She has you by the wrist, and she isn't letting go. # aim: none

HANDS: This is how we'd do it. Good grip.

Piet: I kept the wrong bit.

// NEW: dance mooring-help, frames 2373 to 2443, once with everybody being kind
Berit: Now you two. # dance: mooring-help memory=0.1 at=hall-floor # aim: Watch Piet and Noor try it.

Piet lands too soon. He's already looking round when Noor's foot comes down.

Noor: I was waiting for him. # aim: Give Piet and Noor a note.

Piet: I was hurrying for her.

* [Don't help each other. # say]

- Berit: Noor, put your foot down when it's time, wherever he is. Piet, don't go till you hear it. # aim: none

Piet: Was that one of Odile's?

Berit: No. That's one of mine.

SPINE: One said that without looking round.

Bruno: I'll count. I'll start when she starts.

Piet: You start when I start, Bruno.

Bruno: But she's first.

// NEW: counts 1 to 16 at the dance's own speed, off Noor's foot, with Piet beside her
Noor: You too, Berit. All of it. # learn: mooring-piet kind=phrase writes=sure_mooring_piet most=0.9 with=piet at=hall-floor # aim: Dance all of Piet's half beside him. Start two counts after Noor's foot, and land with it.

+ [Go on. # learned]

- Bruno: You both landed on thirteen. # aim: none

Piet: Eleven.

Bruno: Thirteen. I started when she did.

EAR: Her count, thirteen. His, eleven. Same floor.

Bruno unfolds his pattern on the floor. Every third square is red, and every fourth is blue. # object: bruno-pattern

Bruno: That's where the red and the blue meet. # beat

Berit: You've been counting from yourself, Piet.

// NEW: act piet-sits
Piet sits down on the floor, and doesn't fold up. # act: piet-sits

Piet: I set that pattern every year, and somebody always tells me it's thirteen.

Noor: I put my foot down, and there you were. That night, too.

Piet: Then it wasn't me. # beat

BREATH: and out, and out, twenty years of it

Piet: I don't know what I'll do with my evenings.

Noor: You could stop looking at my crane.

Piet: Who says I look at it?

Noor: I've got binoculars.

Piet: Then you've seen me wave.

Noor: When?

Piet: At eleven. As soon as I've put the light out. # beat

-> piet_asks

// ------------------------------------------------------------------
=== piet_decision ===
~ c04_stage = "decide"

Berit: So how do we do your half, on the stage? # aim: Decide how Piet's half of Mooring will be done.

Piet: Couldn't you just give me a mark? Out of ten?

Berit: I don't give marks.

Bruno: Seven. Right answer, wrong working.

Piet: I'm forty-nine. I only mention it. # try: mooring

* [Restore it. Piet listens for {mooring_noor == "remake":Noor's rope|Noor's foot}, and jumps, and never says sorry. # decision # voice: SPINE # at: hall-floor # do: stand]
    ~ mooring_piet = "restore"
    ~ heed_spine++
    Berit: You wait, and you jump, {mooring_noor == "leave":and you hold your hand out|and she catches you}. # aim: none
    Piet: What do I do with my face?
    Berit: Nothing. That's the hard part.
* [Leave it empty. The light stays on for sixteen counts, and Piet doesn't come. # decision # voice: BREATH # at: wall-bars # do: stand]
    ~ mooring_piet = "leave"
    ~ heed_breath++
    Berit: The floor's lit, and you sit in row D. # aim: none
    Piet: I needn't jump?
    Berit: You've been sorry for twenty years. Have an evening off.
    Piet: They'll think I'm late.
    Berit: You and I will know that you aren't.
* [Remake it. Piet holds one end of a long rope, and goes when {mooring_noor == "leave":he lets it fall|it falls slack}. # decision # voice: HANDS # at: tug-rope # do: hold]
    ~ mooring_piet = "remake"
    ~ heed_hands++
    Berit: You hold the rope. {mooring_noor == "leave":Let go|When it falls}, count two, and go. # aim: none
    Piet: Then I don't have to listen for her. And at the end, {mooring_noor == "leave":where she used to catch|when she catches} my wrist?
    Berit: You'd have to give that up.
    Piet: I've only just got it back.

-
{
- mooring_piet == "restore":
    // NEW: dance mooring-piet-restored. Who or what is the post depends on mooring_noor
    { mooring_noor:
    - "leave": Noor isn't dancing hers, so there's no foot. Piet listens for it all the same, and counts two, and goes. # dance: mooring-piet-restored memory=0.1 at=hall-floor # music: mooring-piet-certain # aim: Watch Piet's half, as it was.
    - "remake": Noor drops her end of the rope. It makes less noise than a foot, and Piet hears it. # dance: mooring-piet-restored memory=0.1 at=hall-floor # music: mooring-piet-certain # aim: Watch Piet's half, as it was.
    - else: Noor puts her foot down, and you can see Piet hear it. # dance: mooring-piet-restored memory=0.1 at=hall-floor # music: mooring-together # aim: Watch Piet's half, as it was.
    }
    { mooring_noor == "leave":
        He lands, and opens his mouth, and shuts it. At the end he puts his hand out for Noor, and nobody takes it. # beat # aim: none
    - else:
        He lands, and opens his mouth, and shuts it. At the end Noor has him by the wrist. # beat # aim: none
    }
    Noor: You didn't say sorry.
    Piet: I was going to say hello. # music: off
- mooring_piet == "leave":
    // NEW: dance mooring-piet-left
    { mooring_noor:
    - "leave": They stand one on each side of the light, and nobody's in it. # dance: mooring-piet-left memory=1 at=hall-floor # music: off # aim: Watch the light, and nobody there.
    - "remake": Noor drops her end of the rope, and nobody goes. # dance: mooring-piet-left memory=1 at=hall-floor # music: off # aim: Watch the light, and nobody there.
    - else: Noor puts her foot down, and nobody goes. # dance: mooring-piet-left memory=1 at=hall-floor # music: off # aim: Watch the light, and nobody there.
    }
    Bruno: When does he come on? # aim: none
    Piet: He doesn't. He's having an evening off.
    Bruno: Is that allowed?
    Berit: Yes.
    Piet counts all sixteen, though. You can see his lips. # beat
- else:
    // NEW: dance mooring-piet-remade
    { mooring_noor:
    - "leave": Noor isn't dancing hers, so the far end is tied to the wall bars. Piet has to let it fall by himself. # dance: mooring-piet-remade memory=0.1 at=hall-floor # music: mooring-piet-remade # aim: Watch Piet's half, on a rope.
    - "remake": One rope goes right across the hall, from her hand to his. Noor drops her end. # dance: mooring-piet-remade memory=0.1 at=hall-floor # music: mooring-piet-remade # aim: Watch Piet's half, on a rope.
    - else: Noor takes the far end, a long way off, and lets it drop. # dance: mooring-piet-remade memory=0.1 at=hall-floor # music: mooring-piet-remade # aim: Watch Piet's half, on a rope.
    }
    At the end his hand goes out behind him, and there's only air in it. # beat # aim: none
    Noor: I could have reached that.
    Piet: I know. I heard you not doing it. # music: off
}

-> report

// ------------------------------------------------------------------
=== report ===
~ c04_stage = "end"

// NEW: act wrong-doors
Barefoot, Noor goes out by one door, and Piet by another. One's a cupboard and one's the kitchen. # act: wrong-doors # aim: Ask Pell how long they all waited for you.

// NEW: act right-door
Piet: It's this one. After you. # act: right-door

They get to it together, because Noor won't go first, and Bruno runs after them with the wet shoes. Pell stays on the bench.

* [How long did you all wait for me, that night? # say]

- Pell: My report's been in my bag for a fortnight, Lome. I was waiting for you to ask. # aim: Read Pell's report.

// NEW: act report-out
~ report_early = true
It's one page, in pencil. "Eighth pair set, good." And lower down, "Wait: 4:10." # act: report-out # object: show-report

Berit: Good? Ambrose thinks he set them wrong.

Pell: Then somebody had better read it to him.

EAR: Four minutes ten. Sixty-one doesn't get you half way.

Under that, something has been rubbed out. # aim: Ask Pell what was rubbed out.

* [What was here? # say]

- Pell: Fuses. # aim: none

Berit: Fuses?

// NEW: act pell-goes
Pell: This hall wants new ones. Goodnight, Lome. # act: pell-goes # aim: Go home.

It wasn't the shoes, or the man in row F, or the argument, or Piet. You're running out of other people.
~ theory = "knee"

* [Put your coat on. # at: hall-door]

- KNEE: Don't look at me.

->->

// ------------------------------------------------------------------
// Said in passing. One function for each scene id. how: near, pass, touch, run, back, early, name, look, try, help, off1, off2, off3.

=== function bark_school_street(what, how) ===
{
- what == "hopscotch" && how == "name":
    Look at the chalk.
- what == "hopscotch" && how == "look":
    Somebody chalked a hopscotch on the pavement. The rain has taken most of it.
    KNEE: Don't.
- what == "glove" && how == "name":
    Look at the red glove.
- what == "glove" && how == "look":
    A red glove on a railing spike. Somebody kind put it there. It looks as if it's waving.
- what == "bikes" && how == "name":
    Look at the bicycles.
- what == "bikes" && how == "look":
    Two bicycles and a scooter are still in the rack. Somebody is being kept in.
- what == "lit-window" && how == "name":
    Look up at the lit window.
- what == "lit-window" && how == "look":
    One window is lit, upstairs. {c04_saw_window:From the crane it was the only one.|That will be him.}
}

=== function bark_piet_classroom(what, how) ===
{
- what == "small-chairs" && how == "near":
    KNEE: No. Not one of those.
- what == "exercise-books" && how == "name":
    Look at the exercise books.
- what == "exercise-books" && how == "look":
    A pile of exercise books, full of red and blue squares. Somebody has done theirs in green.
    Piet: He's going to be a poet.
    The one underneath is sums. “A street is 22 metres wide. Its houses are 22 metres tall. It is 220 metres long.”
    In red pencil: “Correct. Where is this street?” And in the child's hand: “My gran says dancers live on it.”
- what == "coat-hook" && how == "name":
    Look at the coat hooks.
- what == "coat-hook" && how == "look":
    One of them has a P on it. It's as high as your elbow.
    Piet: The class gave it to me. I have to kneel.
- what == "window" && how == "name":
    Look out of the window.
- what == "window" && how == "look":
    Rain on the glass. Down there is the quay, and a street you never noticed from the ground.
// NEW: the view from the window (play/src/chapter4-window.js). What is said when it rests on a thing, once each
- what == "window-crane" && how == "look":
    Noor's crane, across the water. {c04_saw_window:From up there, this window was the only one lit.|There's a light on in the cab.}
- what == "window-crane" && how == "light":
    The light in the cab goes off, and on again.
    KNEE: That's either Noor or the fuse.
- what == "window-street" && how == "look":
    A straight street between two long yellow houses, exactly alike. It looks as wide as they are tall.
    EAR: Twenty-two metres. Somebody measured.
- what == "window-studio" && how == "look":
    One row of tall windows is lit. Somebody in there has a hand on a rail, and is being told to do it again.
    SPINE: I'm standing up straight. I don't know why.
- what == "window-theatre" && how == "look":
    The street ends at the back of a theatre. It's a short walk to work.
    KNEE: Two hundred and twenty metres.
- what == "window-away" && how == "look":
    Piet: The children think the crane's a giraffe. I've stopped correcting them.
- what == "confiscated-jar" && how == "name":
    Look at the jar on the shelf.
- what == "confiscated-jar" && how == "look":
    Whistles, a rubber spider, and a set of false teeth.
    Piet: Those are mine. They took them off me.
- what == "paint-cupboard" && how == "near":
    HANDS: Paint. Two sizes of handprint on the door.
- what == "see-saw" && how == "touch":
    { c04_stage == "talk":
        KNEE: There's nobody on the other end.
    - else:
        Bruno: You're too heavy. You'd break the lever.
    }
- what == "classroom-door" && how == "early":
    { c04_stage:
    - "drawing": Piet: Don't go. I've drawn it.
    - "learn": Piet: Don't go yet. There's more floor over here.
    - else: Piet: Not yet. I haven't got to the part I practised.
    }
- what == "thing" && how == "early":
    Piet: Later. I should dust it first.
- what == "mooring-sit" && how == "off1":
    Piet: Bow first, and then the arm. No. Yes. That's right.
- what == "mooring-sit" && how == "off2":
    EAR: One four. That's all.
- what == "mooring-sit" && how == "off3":
    Piet waits, bowed over his own feet, for you to come down.
- what == "mooring-sit" && how == "help":
    Piet: I'm going down. Come down when I do.
- what == "mooring-wait" && how == "off1":
    Bruno: Too soon! It's two after the bang.
- what == "mooring-wait" && how == "off2":
    Bruno: You missed it. I'll do another one.
- what == "mooring-wait" && how == "off3":
    KNEE: You're half way up. Don't stop there.
- what == "mooring-wait" && how == "help":
    Piet: Bang, two, and then you.
}

=== function bark_school_hall(what, how) ===
{
- what == "restore" && how == "try":
    SPINE: One would be on time, in public.
    KNEE: He'd come down on that ankle every night.
- what == "leave" && how == "try":
    BREATH: the light on, and the floor, and no sorry
    SPINE: He would never have to prove it.
- what == "remake" && how == "try":
    HANDS: A rope hasn't got a wrist.
- what == "tug-rope" && how == "near":
    HANDS: Wet. It's still warm at one end.
- what == "wall-bars" && how == "name":
    Look at the wall bars.
- what == "wall-bars" && how == "look":
    { c04_stage == "end":
        SPINE: One could hang from those. One won't.
    - else:
        Noor: We'd have loved those. We had one radiator.
    }
- what == "hall-stage" && how == "name":
    Look at the little stage.
- what == "hall-stage" && how == "look":
    There's a cardboard boat on it, and a cardboard sea.
    { c04_stage == "end":
        HANDS: Somebody small did those waves.
    - else:
        Piet: The boat sinks at the wrong time, too. It's very popular.
    }
- what == "bench" && how == "near":
    KNEE: That's a proper bench. I'm only saying.
- what == "hall-door" && how == "early":
    { c04_stage:
    - "meet": Noor: Don't leave me in here with him.
    - "decide": Piet: You haven't said what I got.
    - "end": Pell: You were going to ask me something, Lome.
    - else: Bruno: You haven't got your shoes on!
    }
- what == "thing" && how == "early":
    { c04_stage == "end":
        HANDS: Leave that. Ask Pell.
    - else:
        Bruno: That's for Monday. You're not allowed.
    }
- what == "mooring-leap" && how == "off1":
    Piet: Bend your knees before you jump. Low, and then up.
- what == "mooring-leap" && how == "off2":
    Noor: That was my foot. Where were you?
- what == "mooring-leap" && how == "off3":
    Piet hangs back for you at the end of the run, and goes again.
- what == "mooring-leap" && how == "help":
    Piet: Keep running while you jump. I shut my eyes.
- what == "mooring-back" && how == "off1":
    Noor: Too soon. Wait two after my foot.
- what == "mooring-back" && how == "off2":
    EAR: Foot. Two. You.
- what == "mooring-back" && how == "off3":
    Noor stands with her arm out behind you, and looks at the ceiling.
- what == "mooring-back" && how == "help":
    Noor: Come back to me, and turn. I'll do the catching.
- what == "mooring-piet" && how == "off1":
    Bruno: Too early! It's two after her foot.
- what == "mooring-piet" && how == "off2":
    Noor: My foot's down. Off you go.
- what == "mooring-piet" && how == "off3":
    Piet waits beside you, and doesn't look at anybody.
- what == "mooring-piet" && how == "help":
    BREATH: foot, and two, and go, and foot, and two
}
