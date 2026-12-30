// MARKING
// Chapter 2: Herring
//
// It follows chapter1.ink and is written to be included after it, in marking.ink. The state it reads and writes is in
// state.ink, which only chapter1.ink includes. To run this chapter by itself compile chapter2-alone.ink.
// Variables starting with c02_ matter only inside this chapter.
//
// The dance is frames 1165 to 1589 of motion/motion.json, thirteen counts of 32.6 frames. The counts, the moves, what
// each learning place asks for and what each dance id shows are in design/chapter2/plan.md.
//
// "NEW:" in a comment names something the line under it needs that play/README.md does not offer yet.
// The bark_ functions at the end hold what is said in passing. Nothing in them may be needed.
// Two functions have c02_ in front of the name, because chapter one already has functions with the plain names.

VAR c02_objects = 0
VAR c02_saw_poster = false
VAR c02_saw_envelope = false
// Where the chapter has got to, for the doors: "learn", "store", "argue", "over", "back", "whole", "bench", "places", "middle", "decide"
VAR c02_stage = "learn"

-> vold_street ->

// ------------------------------------------------------------------
=== vold_street ===

// NEW: scene vold-street. The tram she came on goes off, and a shadow goes up and down behind the lit window
The tram goes off, and the rails hum for a while after it. # chapter: Herring # scene: vold-street # way: Tuesday evening, in the rain. # music: rain-square # auto # aim: Go in to Casimir Vold, under the lit window.

Pell wants Inward back on the stage before they pull the theatre down. So you are collecting it, one part at a time, from the people who danced it.

* [Go in. # at: street-door]

- -> vold_studio

// ------------------------------------------------------------------
=== vold_studio ===

// NEW: scene vold-studio, with a mirror that shows whoever is in the room
You have Ambrose's part, {laying_out == "restore":floor and all|{laying_out == "leave":with nobody in it|at the height of a bench}}. The second part is called Herring, and Casimir Vold has it. He judges dancers on television now. # scene: vold-studio # way: In out of the rain, and up one flight. # music: off # until: Walk in to Casimir, at the mirror. # aim: Get Casimir to show you his part of the dance.

SPINE: A whole wall of mirror. One is forty-four from end to end.

// NEW: act coat-off. He takes her coat and bag, behind a held picture
Casimir: Give me the coat. And the bag, or you'll stand there holding it. # act: coat-off

Berit: Hello, Casimir.

Casimir: You want Herring, and you want to be home for supper. I remember all of it. We'll need ten minutes.

Berit: Ambrose told me he'd forgotten his.

Casimir: Ambrose is modest. I had mine out when I was small.

* [Ask him to show you. # at: casimir]

- Casimir: Where did Ambrose leave you?

Berit: Sitting on the floor. He rolled away after that.

Casimir: Ambrose rolled. The rest of us got up. Sit down next to me. # act: to-floor # aim: Go and sit down next to Casimir.

* [Sit down next to him. # at: floor]

// learn kind=rise: frames 981 to 1164, five counts. He dances it beside her, and both of them stay in the lunge it ends in
- Casimir: Down for two. Then up, and down, and up. # learn: herring-rise kind=rise with=casimir at=mirror # aim: Get up off the floor with Casimir. Down for two, up, down, up.

+ [Go on. # learned]

// NEW: dance herring-warped, counts 8 to 12 (frames 1394 to 1556) and no further, held on the last. They both get up out of the lunge, he walks to his place, and begins on eight
- Casimir: That's where Herring starts. Stand up, and watch the end, from eight. # dance: herring-warped memory=0.1 at=mirror # music: shoal

It ends in a bow. You don't remember a bow. # music: off

EAR: Twelve.

Your ear is the newest of the parts that talk to you. It only counts.

* [It was thirteen. # say]
    Casimir: You weren't in Herring. Did you buy a ticket?
* [Count it again on your fingers, where he can see. # voice: HANDS # at: casimir # do: hold]
    ~ heed_hands++
    HANDS: Twelve. We ran out at ten, and started again.
    Casimir: You used to do that behind me. I could see you in the mirror.
    Berit: Then you saw me get to thirteen.

- Casimir: I put Herring into Shoal, the one I'm famous for. It's been twelve in eleven countries.

Berit: And in Inward?

Casimir: In Inward we were very young. Learn it first, and then tell me I'm wrong.

Casimir: Turn in for two, walk for four, and stop on six.

// NEW: learn kind=phrase. Counts 1 to 6: the turn in, and the long walk
Casimir: Next to me, please. Not behind. # learn: herring-across kind=phrase with=casimir at=mirror # aim: Learn the way across, and stop on six.

+ [Go on. # learned]

- Berit: You look at the mirror the whole way over. # music: off

Casimir: Somebody has to.

Casimir: Then it's only the far side, and back again, and the bow. Fetch me a dry shirt first. They're in the store, behind the mirror.

Berit: You want me to fetch you a shirt?

Casimir: I want you not to see me out of breath.

* [Go and fetch the shirt. # at: store-door]

- -> store

// ------------------------------------------------------------------
=== store ===
~ c02_stage = "store"

// NEW: scene vold-store. The mirror is its back wall, and the studio is seen through it
From this side the mirror is a window. He can't see you. # scene: vold-store # way: Round behind the mirror. # aim: Find the shirts. Look at two things.

-> shelves

= shelves
{ c02_objects >= 2: -> glass }

* [Look in the box of grey shirts. # at: thirteen-shirts]
    -> shirts
* [Look at the poster. # at: shoal-poster]
    -> poster
* [Look at the envelope on the shelf. # at: letter]
    -> envelope_

= shirts
Thirteen grey shirts. One of them is darker than the rest, and still has the pins in. # object: thirteen-shirts

HANDS: Twelve washed soft. One never worn.

So he bought for thirteen dancers, and then he cut one. # aim: Look at one more thing.
~ saw_shirt = true
~ c02_objects++
-> shelves

= poster
SHOAL, by Casimir Vold. All twelve people on it are doing Herring. # object: shoal-poster

SPINE: One looks for Odile's name on it. One looks twice. # aim: Look at one more thing.
~ c02_saw_poster = true
~ c02_objects++
-> shelves

= envelope_
It has your name on it. The paper has gone yellow, and it's still stuck down. # object: letter

HANDS: It's ours. It says so.

You put it back. You'd like to see if he mentions it. # aim: Look at one more thing.
~ c02_saw_envelope = true
~ c02_objects++
-> shelves

= glass
You take a grey shirt from the box, and stop. He's dancing the end again, for nobody. # hold: grey-shirt # aim: Go to the glass, and watch him.

* [Watch him through the glass. # at: glass]

// NEW: dance herring-alone, frames 1472 to 1589, seen through the glass
- There's the bow. Then he comes up out of it, and looks back the way he came, with one arm out. # dance: herring-alone memory=0.1 at=glass

EAR: And one.

* [Take him the shirt, and tell him. # at: store-door]

- -> argue

// ------------------------------------------------------------------
=== argue ===
~ c02_stage = "argue"

Berit: You did thirteen. Just now, when you thought nobody was looking. # scene: vold-studio # way: Back round the mirror. # hold: none # aim: Find out why Casimir cut the last count.

Casimir: I was stretching.

Berit: On the count?

Casimir: I'm very well trained.

Berit: Why did you cut it?

Casimir: People clap at a bow. Nobody ever clapped at a man looking over his shoulder.

{ c02_saw_poster:
    Berit: You cut Odile's name, too. I saw the poster.
    Casimir: It was a small poster.
}

// NEW: act phone-ring. A telephone, face down on the floor, rings and shakes
A telephone is ringing, face down on the floor. # act: phone-ring

Berit: Aren't you going to answer that?

Casimir: It's my mother. Get your coat. I'll walk you to your tram, and you can be wrong on the way.

// NEW: act out-backwards
He goes to the door backwards. He has had practice. # act: out-backwards

* [Go down to the square with him. # at: studio-door]

- -> square

// ------------------------------------------------------------------
=== square ===
~ c02_stage = "over"

// NEW: scene tram-terminus, with a crowd
Forty people are getting off one tram and making for another. It's the last one home, on the far side of the square. # scene: tram-terminus # music: rain-square # way: Down the stairs, and round the corner to the square. # aim: Find out what Casimir knows about this square.

Casimir: Odile brought us here to learn Herring. We stood in the rain and watched people miss trams.

Berit: Did you watch them?

Casimir: There was a very good shop window.

// NEW: learn kind=flock. She runs among the crowd
Berit: Then watch them now. In the middle, with me. # learn: herring-over kind=flock with=casimir # aim: Cross the square with the crowd. Stay in among them.

+ [Go on. # learned]
~ c02_stage = "back"

- Driver: Not this one! The last one goes from where you were!

BREATH: and they've all turned, did you feel it, nobody said go

// NEW: the same, going back, backwards, and ending with nothing pressed on thirteen
Casimir: Backwards, Berit! That's how the way back goes. You look at where you've been. # learn: herring-back kind=flock with=casimir # aim: Run back with the crowd. When they all stop, take your hands off the keys.

+ [Go on. # learned]
~ c02_stage = "whole"

// NEW: act last-man. An old man with a cake box is still crossing
- The tram has its doors open, and nobody gets on. An old man is still halfway over, with a cake box. # act: last-man # beat

EAR: There's thirteen.

Casimir: What are they all looking at?

Berit: Whoever's last. That's your thirteenth count, Casimir. You all got across, and then you looked back for the one who hadn't.

Casimir: I put a bow there.

Berit: You did. It's a good bow.

Casimir: It's a very good bow. # beat

// Counts 7 to 10: up, down, the turn with the knee, the kick. The one piece she has not had: the way over and the way back she has run with the crowd. The square empties first, so that there is room for the kick
Casimir: So there's only the far side. Up on seven, down on eight, turn on nine, and kick. # act: tram-goes # learn: herring-far-side kind=phrase with=casimir at=square # aim: Learn the far side. Up, down, turn, and kick.

+ [Go on. # learned]

- KNEE: That kick goes on the timesheet. # music: rain-square

// NEW: the whole phrase, counts 1 to 13, at the dance's own speed, across the empty square
Casimir: From the top, then. All of it. # learn: herring kind=phrase writes=sure_herring most=0.7 with=casimir at=square # aim: Dance the whole of Herring with Casimir, to thirteen.

+ [Go on. # learned]

// NEW: act to-bench: Casimir sets off for the bench by himself, and sits down there. It is on two lines: the second time he is on his way already
- The seven of them used to start together, and there was always somebody still on the way. # act: to-bench # aim: none # music: rain-square

You weren't in Herring. You stood at the side, waiting for your solo. On thirteen they all looked back, away from you, and you saw seven backs. # music: rain-square

-> bench

// ------------------------------------------------------------------
=== bench ===
~ c02_stage = "bench"

The last tram has gone without you both. Casimir walks to the bench and sits down. # act: to-bench # aim: Go and sit down next to Casimir.

* [Sit down next to him. # at: bench]

- He's out of breath, and he lets you see it. # pace: still # aim: Ask Casimir about opening night.

* [What do you remember about opening night? # say]

- Casimir: Ninety seconds. We stood there, you didn't come on, and Pell brought the curtain down. It was nerves.

{ told == "knee":
    Berit: I tell people it was my knee.
    Casimir: And what does the knee say?
    It doesn't say anything.
- else:
    Berit: Ambrose says you all stood there for ten minutes.
    Casimir: Ambrose was looking at shoes. It feels longer.
}

Berit: Nervous of what?

Casimir: That was me, I'm afraid. Just before we started, I told you a famous director was in row F. He'd come to look at you.

Casimir: I meant it as a present. It was too much for you.

Berit: What did I say to my present?

Casimir: You said, "That's nice." Then you asked me if I'd seen your other sock. # beat

Berit: That doesn't sound like nerves.

Casimir: I've always thought it was very brave, about the sock.

Berit: Ambrose thinks it was his fault. He thinks he put my shoes out pointing the wrong way.

Casimir: They were pointing in, at the stage. Straight at me. I took it personally.

So Ambrose had it right that night. {facing == "home":You set them the same way on Monday.|{facing == "out":On Monday you set them pointing out.|He has been sorry for twenty years about nothing.}}

{ c02_saw_envelope:
    Berit: What's in the envelope with my name on it? # aim: Ask Casimir about the envelope.
- else:
    Berit: What's that you've got there? # aim: Find out what Casimir is holding.
}

// NEW: act envelope-out
Casimir: A year's work abroad. The director gave it to me for you, the morning after. # act: envelope-out

{ c02_saw_envelope:
    HANDS: Ours. He went back for it.
- else:
    It's an envelope, gone yellow and still stuck down. Your name is on it.
}

Berit: Why didn't you pass it on?

Casimir: You'd gone. Then it had been a week. Then it had been twenty years. # aim: Decide what to do with the envelope.

* [Open it. # at: letter # do: hold]
    ~ letter = "read"
    It's one page. “Dear Miss Lome, I did not see you dance last night. I would still like to.” # object: letter
    Casimir: I steamed it open once. I thought that it might be for me.
* [Put it in your pocket, shut. # at: coat # do: hold]
    ~ letter = "taken"
    Casimir: Don't you want to know if you'd have gone?
    Berit: I'd have had to find the other sock.
* [Give it back to him. # at: casimir # do: hold]
    ~ letter = "left"
    Casimir: What am I supposed to do with it?
    Berit: What you've been doing.

- His telephone rings again. # act: phone-ring

Berit: Answer your mother.

Casimir: Mama. Yes. No, I've put the last count back. # act: phone-up # beat

Berit: What does she say?

Casimir: She says she wondered where it had gone.

Berit: Sunday, at the Weighhouse. Bring a dry shirt. # pace: walk # aim: Go home, and get some people for Sunday.

* [Walk home. # at: square-edge]

- -> weighhouse_lobby

// ------------------------------------------------------------------
=== weighhouse_lobby ===

// NEW: chapter one's lobby, with the porters' clogs in it
Herring needs a crowd, and you teach one to lift patients. All eight of them said yes before you told them what it was. # scene: weighhouse-lobby # music: off # way: Sunday, at the Weighhouse. # aim: Go through to the stage.

* [Go through to the stage. # at: pass-door]

- -> porters

// ------------------------------------------------------------------
=== porters ===
~ c02_stage = "places"

// NEW: the porters: Wen, Oskar and Mags, and five more who are not named
Eight hospital porters are on the stage in their socks, and Casimir has just danced it for them. # scene: weighhouse-stage # music: off # way: Down two steps, in the dark. # aim: Get the porters started.

Mags: Is there a certificate?

Pell: There's tea.

Casimir: Twelve counts, everybody. And then we bow.

Wen: You did thirteen. I wrote it down.

Casimir: Who is this?

Berit: That's Wen. Wen writes things down.

* [Tell them what Odile used to say. # voice: SPINE # say]
    ~ heed_spine++
    Berit: Odile made this dance. She used to say that eight counts are for people who want to get home.
    Mags: What time does it finish, then?
    SPINE: One had hoped for more.
* [Let Wen read it out. # voice: EAR # at: wen]
    ~ heed_ear++
    Wen: Twelve, arms out, everybody's down. Thirteen, up you get, and look who's missing.
    EAR: I like this one.
    Casimir: It's a figure of speech, twelve.

- Berit: It's thirteen. You go over, you come back, and you look for whoever's last.

Oskar: That'll be me.

// NEW: the kind place, with people instead of shoes. Each of the three follows her to a number chalked on the floor, and the eight end as a loose shoal round the mark that is hers
Oskar is the size of a door, and he's afraid of being in the way. # learn: herring-places kind=place with=wen # aim: Lead Wen, Mags and Oskar each to a chalk mark. The others go with them.

+ [Go on. # learned]
~ c02_stage = "middle"

- Casimir: And you, Berit? Where do you go?

* [Stand on the mark that's left, in the middle of them. # at: bare-stage]

// NEW: the phrase, in the middle of the porters. She counts three and they do it with her, not well. It goes wrong by itself after count six, and they go on without her
- Berit: Five, six, seven, eight. # learn: herring-middle kind=phrase with=wen at=bare-stage # aim: Hold the count for the porters. Dance Herring in the middle of them.

+ [Go on. # learned]

// NEW: dance count-lost: she stops, and they are all on ten, round her
- Wen is on ten, and Mags is on ten, and you aren't on anything. # dance: count-lost memory=1 # music: count-lost # aim: Find the count.

BREATH: and it's gone, it's all going round, and in, and in, and

// NEW: act elbow
A hand takes your elbow and goes on walking, so you do too. # act: elbow

// NEW: counts 11 to 13 only, with Oskar holding her elbow, and everybody else on the same count
Oskar: Eleven. # music: off # learn: herring-elbow kind=phrase writes=sure_herring most=0.9 with=oskar at=bare-stage # aim: Finish it with Oskar: back for two, and then look.

+ [Go on. # learned]
~ theory = "count"

- Berit: How did you know I was lost?

Oskar: You'd stopped looking at anybody. You told us that's when a patient falls.

BREATH: and that's how it was, that night, we lost count, and nobody had our elbow

EAR: I had the count. I couldn't tell you where you were in it.

Oskar still has your elbow. You let him keep it for a count. # beat

-> pell_asks

// ------------------------------------------------------------------
// NEW: Pell asks after the practice, and again after every run. "herring-again" and "from-the-top" are in play/src/top.js. Going on leads to the decision, as it always did
=== pell_asks ===
Pell: {From the top, Lome? Or Herring once more?|Again? From the top, or Herring?|The tea's cold. From the top, or Herring?|From the top, or Herring?} # music: off # aim: Answer Pell.

+ [From the top. # say]
    {The porters stand back to the wall and look at you.|The porters stand back to the wall. Wen has a pencil.|The porters stand back to the wall.} # learn: from-the-top kind=top at=bare-stage # aim: Dance all of it, from the beginning to the end of Herring.
    ++ (topped) [Go on. # learned]
+ [Herring once more. # say]
    Wen: {Places. I've written them down.|Same places.} # learn: herring-again kind=phrase at=bare-stage # aim: Dance Herring once more, with the porters round you.
    ++ [Go on. # learned]
+ [Herring once more, by heart. # say]
    Pell: {Go on, then. No counting.|No counting.} # learn: herring-heart kind=heart at=bare-stage # aim: Dance Herring by heart. Hold space, and watch.
    ++ [Go on. # learned]
+ {topped} [All of it, by heart. # say]
    Pell: {Good. This time I'll look up from the book.|I'm looking.} # learn: top-heart kind=heart at=bare-stage # aim: Dance all of it by heart. Hold space, and watch.
    ++ [Go on. # learned]
+ [That will do. Go on. # say]
    -> herring_decision

- -> pell_asks


// ------------------------------------------------------------------
=== herring_decision ===
~ c02_stage = "decide"

Casimir: Lovely. So I'm in front, the big one's at the back, and nobody kicks but me. # aim: Decide how Herring will be done on the stage.

Berit: That isn't decided.

Casimir: I just decided it.

Berit: I heard you. It's not your dance. You're only the one who remembers it.

Casimir: And if we do it to thirteen, everybody will see where I got Shoal. # beat

Berit: Yes.

Casimir: You could at least pretend to think about it. # try: herring

* [Restore it. Casimir dances it in the middle of the porters, and the programme says that Shoal came from here. # decision # voice: SPINE # at: bare-stage # do: stand]
    ~ herring = "restore"
    ~ heed_spine++
    Berit: You're in the middle. And it goes in the programme.
    Casimir: In small letters?
    Berit: The same size as your name.
    Casimir: I've never been in the middle. What do you look at?
    Berit: Whoever's in front of you. # act: places # aim: Go to the side of the stage, and watch.
* [Leave it empty. A light comes on for each dancer, and nobody dances. # decision # voice: BREATH # at: work-light # do: stand]
    ~ herring = "leave"
    ~ heed_breath++
    Berit: Nobody dances it. A light for each of the seven, over and back.
    Casimir: Then Shoal's the only Herring there is. Nobody will ever know.
    Berit: No.
    Casimir: You're letting me off.
    Berit: I'm letting you know that I know. # act: places # aim: Go to the side of the stage, and watch.
* [Remake it. Casimir makes it again, slower, for the people who are here. # decision # voice: HANDS # at: casimir # do: hold]
    ~ herring = "remake"
    ~ heed_hands++
    Berit: Make it again. For Mags, and Oskar, and you.
    Casimir: Slower?
    Berit: How's your breath?
    Casimir: Slower. It'll have my name on it again, you know.
    Berit: I know. That's what's wrong with it. # act: places # aim: Go to the side of the stage, and watch.

// NEW: act places: the porters and Casimir walk to where the showing begins, while she walks to the side
-
* [Stand at the side and watch. # at: stage-side]

-
{
- herring == "restore":
    // NEW: dance herring-restored
    Casimir starts in the middle. For the first time since you've known him, there's somebody in his way. # dance: herring-restored memory=0.1 # music: herring-certain # aim: Watch Herring with Casimir in the middle.
    On thirteen he looks back, and Mags is still coming. # beat
    Casimir: She's very slow.
    Berit: So wait for her. # music: off
- herring == "leave":
    // NEW: dance herring-left, lamps only
    The lights go over all together, and come back. There isn't any music. # dance: herring-left memory=1 # music: off # aim: Watch the lights, and nobody there.
    Beside you in the dark somebody is counting under his breath. He gets to thirteen. # beat
    Casimir: It's beautiful. I'd hoped that it would be worse.
- else:
    // NEW: dance herring-remade
    It takes them half as long again. On thirteen they all look back, and Casimir doesn't let them stop. # dance: herring-remade memory=0.1 # music: herring-remade # aim: Watch Casimir's new Herring.
    Mags: Is that the end?
    Casimir: Not yet. # beat
    Casimir: It's the best thing I've made for six years, and one of them has a hole in his sock. # music: off
}

-> after

// ------------------------------------------------------------------
=== after ===

Pell: That's two. Noor Haddix is next. She drives a crane in the harbour. # move: casimir to=off # aim: Ask Pell about Noor.

* [Where was Noor that night? # say]

- Pell: Next to you, in the dark, till she went on. If you looked frightened, she'll know.

The porters go to find their shoes. You have the stage to yourself. # move: pell to=off # aim: Do the last count once more, by yourself.

* [Do the last count again, and look the other way. # at: bare-stage # do: hold]

// NEW: dance herring-last, frames 1557 to 1589, turned round so that she faces the left curtains
- Everybody always looked away from the second curtain. That's where you stood, that night. # dance: herring-last memory=0.1 # light: stage-right-wing # aim: none

// NEW: act curtain-moves
It's moving, a little. # act: curtain-moves # beat

KNEE: Draughty.

EAR: Thirteen.

->->

// ------------------------------------------------------------------
// Said in passing. One function for each scene id. how: near, pass, touch, run, back, early, name, look, try, help, off1, off2, off3.

=== function bark_vold_street(what, how) ===
{
- what == "street-door" && how == "near":
    KNEE: One flight. I counted the windows.
- what == "bicycle" && how == "name":
    Look at the bicycle.
- what == "bicycle" && how == "look":
    The bicycle isn't locked. The notice on the wall says that bicycles will be taken away.
- what == "lit-window" && how == "name":
    Look up at the lit window.
- what == "lit-window" && how == "look":
    Somebody walks across, turns, and walks back. It's Casimir, finding out where to stand when you come in.
- what == "brass-plate" && how == "name":
    Read the brass plate.
- what == "brass-plate" && how == "look":
    VOLD, DANCE. It's been polished so hard that the V is going. In a year or two it'll say OLD.
- what == "bin" && how == "name":
    Look in the bin.
- what == "bin" && how == "look":
    The bin's full of satin shoes, all worn through at the same toe. They've had the same teacher.
}

=== function bark_vold_studio(what, how) ===
{
- what == "mirror" && how == "near":
    SPINE: Shoulders. Thank you.
- what == "mirror" && how == "back":
    HANDS: He's cleaned our finger marks off already.
- what == "mirror" && how == "run":
    Casimir: Slower. I can't see myself.
- what == "roller" && how == "name":
    Look at the foam roller.
- what == "roller" && how == "look":
    It has a dent in it the shape of his back.
    Casimir: That's a design feature.
- what == "window" && how == "name":
    Look out of the window.
- what == "window" && how == "look":
    One floor down is the street, and the rain. Round the corner you can hear the trams turning in the square.
- what == "telephone" && how == "near":
    HANDS: Face down, on the floor. Kicked there.
- what == "store-door" && how == "early":
    Casimir: In a minute. Dance first, laundry afterwards.
- what == "studio-door" && how == "early":
    { c02_stage == "argue": Casimir: Wait for me. I haven't won yet. | Casimir: You've only just come. Stand here, next to me. }
- what == "thing" && how == "early":
    Casimir: Don't look at that. Look at me.
- what == "herring-rise" && how == "off1":
    Casimir: You stopped. Nobody told you to stop.
- what == "herring-rise" && how == "off2":
    KNEE: Which way? One at a time, please.
- what == "herring-rise" && how == "help":
    Casimir: Down is the floor. Up is up.
- what == "herring-across" && how == "off1":
    Casimir: You stopped early. Six, and then you stop.
- what == "herring-across" && how == "off2":
    EAR: Four of them are walking.
- what == "herring-across" && how == "off3":
    Casimir puts his foot down where yours should stop.
- what == "herring-across" && how == "help":
    Casimir: Go when I go. Everybody does.
}

=== function bark_vold_store(what, how) ===
{
- what == "glass" && how == "near":
    BREATH: he can't see us, and he's fixing his hair
- what == "costumes" && how == "near":
    HANDS: Sequins. We don't ask.
- what == "awards" && how == "name":
    Look at the box marked HEAVY.
- what == "awards" && how == "look":
    It's full of prizes. One of them is holding the door open.
- what == "store-door" && how == "early":
    HANDS: No shirt yet. He'll only send us back.
- what == "thing" && how == "early":
    HANDS: We've had that out already.
}

=== function bark_tram_terminus(what, how) ===
{
- what == "crowd" && how == "near":
    BREATH: wool, and chips, and somebody's cold
- what == "crowd" && how == "run":
    KNEE: Wet stone. Mind the rails.
- what == "window" && how == "pass":
    Casimir slows down for the shop window.
- what == "square-edge" && how == "early":
    { c02_stage == "bench": Casimir: Stay a minute. I haven't told you my part. | Casimir: Not yet. We're in the middle of something. }
- what == "thing" && how == "early":
    Casimir: Leave that. Everybody's going.
- what == "herring-over" && how == "off1":
    Casimir: You're in front. That's mine. That's very good.
- what == "herring-over" && how == "off2":
    BREATH: they've left a hole round us, it's cold
- what == "herring-over" && how == "off3":
    A woman with shopping gives you a push from behind.
- what == "herring-over" && how == "help":
    Casimir: Find somebody's coat, and stay next to it.
- what == "herring-back" && how == "off1":
    Casimir: Now I'm in front. It's a habit.
- what == "herring-back" && how == "off2":
    EAR: They stopped. You didn't.
- what == "herring-back" && how == "off3":
    Somebody puts a hand flat on your back, and you stop.
- what == "herring-back" && how == "help":
    Casimir: Keep your face to where you've been.
- what == "herring-far-side" && how == "off1":
    Casimir: That was a kick. I asked for a turn.
- what == "herring-far-side" && how == "off2":
    BREATH: up, and down, and round, and
- what == "herring-far-side" && how == "off3":
    Casimir says the four words again, slowly, to the shop window.
- what == "herring-far-side" && how == "help":
    Casimir: Up, down, turn, kick. It's a recipe.
- what == "herring" && how == "off1":
    Casimir: That's twelve. One more. I can't believe I'm saying it.
- what == "herring" && how == "off2":
    EAR: You had the first ten.
- what == "herring" && how == "off3":
    Casimir holds an arm out in front of you, until thirteen.
- what == "herring" && how == "help":
    Casimir: Over, up, down, turn, kick, back. And look.
}

// NEW: chapter one has bark_weighhouse_lobby already, as it has the stage's
=== function c02_bark_weighhouse_lobby(what, how) ===
{
- what == "pass-door" && how == "near":
    Through the door you can hear one person dancing, and eight people keeping quiet.
- what == "umbrella" && how == "name":
    Look at the umbrella.
- what == "umbrella" && how == "look":
    An umbrella, rolled as thin as a stick. Nobody from the hospital brought that.
- what == "clogs" && how == "name":
    Look at the clogs.
- what == "clogs" && how == "look":
    Hospital clogs, eight pairs, put to dry by the radiator. You could bath a baby in the last pair.
- what == "notice-board" && how == "name":
    Read the notice board.
- what == "notice-board" && how == "look":
    There's a new card next to the demolition order. ONE HEAVY PERSON WANTED, SATURDAY. ROPE PROVIDED.
}

// NEW: chapter one has bark_weighhouse_stage already. The world should ask for c02_ and the name first
=== function c02_bark_weighhouse_stage(what, how) ===
{
- what == "restore" && how == "try":
    SPINE: He would have to say whose it is. Aloud.
    HANDS: He'd have to not push.
- what == "leave" && how == "try":
    BREATH: seven lamps, and nobody under them, and
    SPINE: One would be asked who had been spared.
- what == "remake" && how == "try":
    HANDS: He's good at making things. We forget.
    EAR: Slower. Still thirteen.
- what == "wen" && how == "near":
    Wen: How do you spell herring?
- what == "mags" && how == "near":
    Mags: I was a bus driver. Then a baker. Then a wife. This is my fourth.
- what == "oskar" && how == "near":
    Oskar: Am I in the way here?
- what == "ambrose-pairs" && how == "near":
    HANDS: Ambrose's pattens, all in a row. He's dusted them.
- what == "prompt-desk" && how == "near":
    Pell: He used to call the show from there as well. From the stage.
- what == "thing" && how == "early":
    Pell: Porters first, Lome.
- what == "stage" && how == "run":
    Mags: Are we running? Nobody said running.
- what == "herring-places" && how == "off1":
    Wen: That one's taken. I've written it down.
- what == "herring-places" && how == "off2":
    Mags: Not there, love. I'd hit the big one.
- what == "herring-places" && how == "off3":
    Oskar: Is it the one at the back? It's usually the one at the back.
- what == "herring-places" && how == "help":
    Casimir: One of them at each number. It isn't surgery.
- what == "herring-elbow" && how == "off1":
    Oskar: I've got you. Go on, back.
- what == "herring-elbow" && how == "off2":
    Oskar: And stop. Now look.
- what == "herring-elbow" && how == "help":
    Oskar: Lean, if you want.
}
