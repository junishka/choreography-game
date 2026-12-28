# Marking: game design

For the people building it. It has been reconciled with `story/outline.md`, `story/bible.md`, `story/dance-list.md` and `art-direction.md` as they stood on 28 December 2026. This file decides what the player does. How things look and sound goes to the art direction. What is said and what is true goes to the story. Disagreements are listed near the end, one list for the writer and one for the art direction. Every number is a starting value. Nothing here has been playtested.

## The design in one page

Berit learns the dance by moving through places, and the player moves her. There is one set of controls for the street, the shop and the dance, so walking about is already practice, and learning a section never feels like being handed another game.

There are three verbs: go, hold, let go. Go is walking, running, and getting down on the floor. Hold is taking a handle, a sleeve, a curtain, a count, somebody's weight. Let go is setting a thing down, breathing out, ending a phrase, falling a little. They are the piece's own verbs, so the player spends five hours practising its subject with one hand.

Walking is marking: half strength, in pencil line. A dance is full out: paint. I take that rule from the art direction and it governs everything here.

One secret runs under it. When nobody presses anything, Berit's hand begins the solo. That night she danced it while everyone waited for her to start, and every player will do the same, probably while making tea.

### Rulings on the frame

- Kept: a stage set seen from the audience, side-on, three depths. Added: the view turns round once in chapter 13, when we stand in the wing and look out, and again in 16 and 18. Nowhere else.
- Kept: explore, learn, rehearse. Changed: they are not modes. No title card, no separate screen, no other controls.
- Changed: 50,000 words is too many. See the budget.
- Cut: following a demonstration by picking direction, level and quality in time. It is a row of prompts with a reaction window. Following is done by running beside the person.
- Added: whoever Berit attends to is the one who is painted, and everyone else is line. This turns the limit of one painted figure into something the player does, and it gives the performance a control.

## Controls

| Act | Keys | Mouse or trackpad |
|---|---|---|
| Go | arrows or WASD | click a place |
| Run | Shift, or keep going for 1.5 seconds outdoors | double click |
| Go down, get up | keep Down for half a second; Up | click the floor at her feet |
| Change depth | tap Up or Down | click there |
| Touch, take, set down | tap Space near a thing | click it |
| Hold, let go | keep Space, release it | keep the button, release it |
| Next thing in reach | Tab, then Space to walk there and touch it | |
| Pell's card | C | her coat pocket |
| Mark it | M | in the menu |
| Pause | Esc | |

- A tap picks up and a tap puts down. Nobody carries a boathook across a room with a key held. The sustained hold is for weight, counts, breath and contact.
- In press mode, each hold is one press to begin and one to end. Trackpad play starts in it.
- Nothing asks for two keys at once. Shift is never required. Everything can be moved to one side of the keyboard.
- Tab and Space alone finish the game. Tab goes round what is in reach, left to right, and gives its name to a screen reader.
- Down is not taught. Nobody mentions it in Ambrose's shop. The first section is about a man who has lost the floor, and the player should find that they have one.

### One clock

`score.js` has one tempo, 150 pulses to the minute, and the feet use it.

| Gait | Steps a minute | Against the music | Speed |
|---|---|---|---|
| Carry, and the walk of Laying Out | 75 | one step to a count | 0.8 m/s |
| Walk | 112.5 | three steps to two counts | 1.4 m/s |
| Run | 150 | two steps to a count | 3.3 m/s |

In a silent room she answers a key within a tenth of a second and nothing is quantised. When a cue plays, a footfall may slide by up to 0.2 s to sit on the pulse. Nobody is told. They will only notice that it feels good to run when there is music.

A run leans before it starts and takes two steps to stop. A room is 9 to 12 metres wide, so three seconds at a run. A city strip is about 40 metres, twelve seconds. If a crossing takes more than 15 seconds, put something in it or shorten it.

The gait changes with the story and nobody says so. Until chapter 8 she saves the left knee, and takes the rail. From the end of 8 she doesn't. After 13 her head is up.

## The core loop

1. Look in, and then have to go in. See the section done wrong by the person who carries it.
2. Handle things. Some of them change a condition of the dance: its floor, its height, its partner, its hour.
3. Do it with them until the picture stops slipping.
4. Try all three futures on the floor. Write one in the book.
5. In the theatre, put bodies in it and find out whether you were right.

### Explore, minute by minute

The hands walk, take and turn things over. The eyes follow Berit, and then whatever she has turned her head to. The reward is that things answer, and that they stay changed: handled things are painted in and left where you left them.

In the first minute you cross the room and somebody speaks. By the second you have something in your hands. By the fourth you have moved something the owner minds about, and they have moved it back. By the sixth you may go on, and there is still something you haven't touched.

It is fun because the place is physical and people are touchy about their things. It is serene because nothing in it runs out.

### Learn, minute by minute

The hands go, hold and let go. The eyes follow one body, and the floor under it, where the counts are written in footprints. The reward is a person coming out of the smear: that there is somebody, then where the weight is, then which way the palm faces. It happens while your hand is doing it, with no pause to tell you so.

The first visible gain comes within 40 seconds. A bout is 45 seconds to 3 minutes. Never more than 4 minutes without somebody saying something human.

It is fun because it has a groove and a body that responds to it. It is serene because the phrase comes round again whatever you do, and being off is interesting.

### Rehearse and decide, minute by minute

The hands lay tape, walk other people's parts for them, turn someone by the shoulders, and get out of the way. The eyes follow the gaps between people. The reward is that something which was only yours starts to run without you, and somebody does a thing you hadn't planned.

It opens in the middle of work. By the second minute something collides. By the sixth it runs. In the last two Pell writes it down.

It is fun because it is a slightly unruly crowd that more or less obeys you. It is serene because every arrangement settles down in the end.

## How certainty works

The writer's `sure_` variables are the one lasting number for each section, from 0 to 1. Memory, which drives the paint and the score, is 1 minus it. Nothing else stores certainty.

| `sure_` | What you see | What you hear |
|---|---|---|
| 0 to 0.2 | somebody is there | a pulse with most of its notes gone |
| 0.2 to 0.4 | where the weight is | the figure, dropping notes |
| 0.4 to 0.75 | which side of a limb is front, except in the doubtful part | nearly all of it, drifting |
| 0.8 | all of it. Where a finished bout ends | locked |
| 0.9 and up | as sharp as it gets. Rehearsal, or staying on for its own sake | locked, full |

- Within a bout the world drives memory live with `setMemory`, and may let it wobble by 0.15 either way. At the end it reports once. The stored number only goes up.
- Memory applies to the doubtful part of the body, by the doubt map in the art direction (F3). In chapter 1 only what is below Ambrose's hip is missing.
- Uncertainty never shows as a rebuke. It wobbles where two ways of doing something disagree, and the picture shows both.
- For every kind of learning, one sentence says what raises it. If you can't write the sentence, the interaction is wrong.

### Being off is a version

When the player does something other than what was made, the game asks whose version it is.

Let go on five where the piece has six, and she does a five. EAR says "Five," or in chapter 1 nobody does. Do it twice running and the figure settles into it, a little clearer, and somebody knows it: "That's how Casimir did it when he had a train." The music goes on for one more note, and on the floor there is one empty footprint. The player corrects because they can see it, or doesn't, and it is still a dance.

Each bout needs three to five lines of this kind, in order, and a thing that somebody does the third time. They are the only feedback text it has.

### Two ways out of any bout

- Mark it. M, at any time. Berit does the rest at half strength, hands for feet, in about 20 seconds. It reports 0.8, the same as playing it well, and nothing later knows the difference. Marking is proper practice and the bible says nobody should talk as if it were laziness. It is the skip button, the access floor, and the way out of a bug.
- Walk away. It reports nothing. The number stays where it was, the figure stays smeared, and the story goes on. Rehearsals can raise it later.

Help also arrives as a person. After four rounds without a gain, or 20 seconds with nothing pressed, whoever is in the room gets up and does it alongside you. Their prints go down first and yours fill them. In chapter 16, where she is alone, it is a voice.

## The learning interactions

The writer and the art direction each say that every section should have its own thing for the hands. I agree, and so there are eight kinds, which match the `kind=` words that the writer proposed. They share one engine: position, one button, the score's clock. No two can be described in the same sentence.

| Kind | What the hands do | Section | What raises certainty |
|---|---|---|---|
| `count` | hold through a phrase, let go at its end | Laying Out | phrases that match a count somebody really used |
| `flock` | run among people and keep your distance | Herring | seconds spent with them and not ahead of them |
| `lean` | give your weight, and don't steer | Mooring, both halves | both of you leaning far at once |
| `breathe` | let go for five, hold for four | Ebb | long letting go |
| `join` | touch in time, and each round touch less | Reeds | going on with less than last time |
| `still` | nothing, and one touch in each five | The Holding | rounds renewed once |
| `string` | she does all she knows, and you add the newest | Inward | rounds completed |
| `place` | be each person in turn, and each one stays | every rehearsal | places filled |

A ninth, `run`, orders fragments, and is used twice. See below.

### Shared parts

The floor is the notation. Footfalls leave a mark that belongs to the place: sawdust in the shop, wet prints on the steps, dust on the stage, chalk in the classroom, frost at the lock. The end of a phrase leaves a deeper one with the heel turned. They fade over three rounds. When a section is certain its counts are also pencilled at the foot of the picture, as the art direction has it. There are no bars, rings, meters or approaching targets.

Each place has one thing that shows the pulse without sound: soles knocking on a beam, a tram strap, a drip, a lamp on a hook. It moves when a cue plays, near enough to Berit to be seen with her.

She starts it. Pink tape means that a body goes here. Standing on it and holding is the go, for every bout and every dance. The things that start without her are listed: the hoist rolling, the half-tide bell, the bell in chapter 8, her hands in chapter 11, the curtain that night.

Line becomes paint in place, with her feet where they were. The player keeps control across the change. While they hold, the clip runs with the clock. When they let go it moves to the next phrase. A jump between phrases happens inside the renderer's cut, so any phrase can follow any other.

Rounds change by one thing. A section is never practised twice in the same form. The lists below are written that way.

Nobody has to go back to the beginning. The music comes round and you may get on again at the start of any phrase.

### count: Laying Out

Press and keep. She breathes in and starts on the next count. Let go to end the phrase, and she finishes: sets the pair, breathes out, tips the wrist.

- A phrase is as long as the count you let go in. Anywhere from half a count before six to half a count after is a six. That is 0.8 s wide, there is no early or late inside it, and nothing measures milliseconds.
- Phrases come from a list, such as `7,4` or `5,6`. A round is one pass through it.
- A true layer is any count that somebody in the piece really kept. Five and six is as good as seven and four. Each matching round adds 0.2. A steady count that is nobody's adds 0.04, once, and gets its line.
- Two matching rounds in a row at 0.8 end it.
- Nothing that the player times is shorter than 5 pulses, two seconds. A phrase of one pulse lasts 0.4 s and would be a twitch.

In the shop the four is not there. She lets go at seven and the music goes on for four with nothing on the page. If the player keeps Down in that time, she goes to the floor beside the bench, by herself, and nobody says anything for a moment. That is allowed to happen 20 minutes early. On the steps the four is down: hold for the seven and she walks, let go, hold again for the four and she goes down, let go, and the hand sets the pair. The Down key does the same as the second hold there. In the shop only Down finds the floor, and a second hold just stands and waits.

Rounds on the steps: one pair, with him. One pair, without his arm. Two pairs. Two pairs, and the second person enters. Three, and the organ's five and six come up under the feet, and both arrive on the eleven.

Score: `cue(id, { from: 0, now: true })` on her first press, so the music starts with her. `setEleven('both')` when the second layer arrives.

Without sound: prints, and empty prints where the music goes on.

It comes back in 1 on the tram (hands only; a child copies each phrase you do, whatever length it is), in 3, and in 11 by the knock of pattens in the dark.

Weakness: it is the nearest thing here to a rhythm game. If the body's answer isn't legible within two rounds it is only a key being pressed. It is the first risk.

### flock: Herring

This is where the running lives. Go. Hold to stay low. That is all.

- A comfortable distance is 1.6 m, give or take 0.6, from the nearest few. It is averaged over two seconds, so a stumble costs nothing. Thirty to sixty line figures run by the same rule and part round you. You can't bump anyone.
- The group goes six pulses one way and seven another. On a turn the lead passes to whoever is on that edge. If that is you, they go where you go. The player finds this out by turning and having forty people turn with them. Don't explain it.
- On the thirteenth everybody hangs. Whichever way you go then, they go. Do nothing, and somebody else decides.
- If you get in front and stay there, the picture goes clean, flat and frontal, which is Casimir's version and quite handsome. It adds nothing.
- Each second with them, moving, adds 0.03. Fall behind, and the next turn comes back through you.

Rounds: at the edge. In the middle. With the lamps out on one side. With Casimir overtaking. With Casimir not overtaking.

Score: Herring with memory live, and `setFocus` on its voice while the lead is yours, so being followed can be heard.

Without sound: when you are with them, your prints and theirs make one texture on the stone.

It comes back in 3 indoors with eight porters, in 9 with a hole at the edge where Casimir was, in 11 reversed (you have the torch and they come with you), and in 12 as Emil doing whatever you do two seconds later, to be annoying. That last is a replay of input and costs nothing.

Weakness: following a set path alone is dull. Never one leader for more than 30 seconds.

### lean: Mooring

Hold to give your weight away. Let go to bring it back. Left and right shift the feet, and steering makes it worse.

- Your lean goes from 0 to 1, out at 0.5 a second and back at 0.7. The partner follows after a lag that is their character. Within 0.2 of each other you are steady and can go deeper. More than 0.35 apart for a second, and somebody takes a step. The pair turns by a third and goes on. Nobody falls.
- Each correction of the feet resets a second of steadiness. Hands off the arrows is the skill.
- The aim is both deep at the twelfth count, and then a second and a half of quiet. Each adds 0.2.
- Keep your weight and they keep theirs, and you stand there like people at a bus stop. It is comfortable, it can go on for ever, and Noor says what she thinks of it.

Noor's half is in the crane, and the load on the hook outside swings with you. When it hangs still, she stops giving instructions. The writer's idea, and it is the best feedback in the game. Lag 0.3 s: she is quick, and notices every kindness.

Piet's half adds the landing. He is deep, and coming up, and you let go to land him. Early is safe, and gives you his guilty version. On the twelfth is where he always was. The see-saw comes first: load it with the brick, the books, the jar and then Bruno, and take the far end yourself. Weight is where you sit, so you walk along the plank.

Record the player's lean as a curve in each chapter. In chapter 6 the player's own Noor leans on the player's own Piet. Then Berit's first note, don't help each other, is played with the feet: the nearer she stands, the more they look to her, and the worse it goes. Walk away, and it holds.

It comes back with Ambrose on the steps (lag 1.6 s; you must give before he will), with a lock gate, with Odile on the stairs (her pace, and pulling makes her stop), and with Sunniva, where there is no lean to match and the only rule is not to take it back.

Without sound: the load, the rope, the wrist.

Weakness: two leaning numbers are abstract. It lives by the drawing of a wrist and by partners with opinions.

### breathe: Ebb

Hold is the in-breath, four counts. Letting go is the out-breath, five counts, and that is where the body empties. The writer had the press on the way out. I follow the art direction in turning it round, because in every other section holding is the work, and here the hand's own habit is Sunniva's mistake.

- Any length is accepted. Long letting go empties and adds 0.1 a round. Pressing again before the fourth count of it grips, the shoulders come up, and nothing is taken away.
- First round her way, reversed, which feels right in the finger and looks wrong in the picture.
- The bell takes it away five times. When she comes back you start lower than you left off.

Rounds: standing. Leaning on the bed. Lying, with her hands on your back. With the hum in the corridor. With nobody saying five.

Score: `ebb` live. Film and music fit at two rounds of music to one of breath; see engine notes.

Without sound: Sunniva's hands on the back rise and settle.

### join: Reeds

Ruth is playing the table. The beat comes through the wood into a cup, and Berit has a finger on the cup.

- Rest there. After about ten seconds of hold, the rim shows the beat.
- Then touch with it. A round is ten seconds. Do as many touches as you like in the first. In each round after that do fewer: five, three, two, one, none. In the last, nothing is pressed and it goes on.
- Touches needn't be exact. More than last round, or faster than four a second, and the cup chatters and drowns it, and you rest again.
- Each round with less than the last adds 0.16.
- It is over when Hedda says so, which is after the empty round, and not at once.

This is the solo's process backwards, and the players who notice will be pleased later. It keeps the player away from acting out a tremor. The hand that shakes is Hedda's, and it is never under anyone's control. The hall comes before it: she freezes at the kitchen door, and you lay strips of tape on the floor at her stride, and she steps over them. People do this. It isn't a trick or a cure.

Without sound: the ring in the tea.

### still: the Holding

Stand on the tape. Touch nothing. Once in each five, one touch to renew it, anywhere in the two seconds.

- A round renewed once adds 0.06. None, and the edges of the picture go. Two or more is a fidget: the lamp swings, somebody coughs.
- Fifteen fives, thirty seconds. Then Emeric says you can stop, and you may stay for all forty. Nobody says anything about it if you do.
- Berit's attention rests to the right. Left turns it away.

Rounds: with him. Without him. With the lamp out. With the water making a noise.

If one touch every two seconds feels like labour in testing, ask for one in every third five and let the body do the others. Don't make it easier by hiding it.

### string: Inward

She does everything she already has. The player does only the newest thing. This is what stops it from being a memory test, which a growing string would otherwise be.

- Hold, and she goes through the round. Let go at the end, and the new movement happens.
- Rounds one to four are already under way when you get on, and at the end the last four finish by themselves. You can't jump on to it from outside, and it ends without being told to. It also keeps everything the player times above two seconds.
- Let go early and she does the new one early, and waits. Lose it, and EAR gives the number and she takes it from two rounds before.
- On the way down the player chooses what goes: Left takes from the beginning, Right from the end. The clips allow either.

| Chapter | How much | What is different |
|---|---|---|
| 10 | to seven | Hedda shows it, Ruth's fingers give the numbers |
| 11 | to eleven | nothing is asked. Her hands go whatever the player does |
| 13 | to eleven, after Emeric's hands | then the cloth. See below |
| 15 | to fourteen, small | on a kitchen floor for someone who can only hear. Only sounds are drawn |
| 16 | all of it, in five stretches | each new movement is in a place on the stage and she has to go and get it. In the wing it is easier, and the player will notice |
| 18 | all of it, without stopping | if she goes on, or marks it |

### place: every rehearsal

Berit used to stand at the back and do everybody's part at once with her fingers. This is that, with legs. It is the main verb of rehearsal and I expect it to be what people remember.

Walk to a piece of tape. Hold, and you are that person for one round: go where they go, and let go to leave them there.

- A round is 8.8 s for Laying Out, 5.2 s for Herring, 9.6 s for Mooring, 7.2 s for Ebb.
- What you did stays and repeats, as a line figure in that person's coat, and you step out of it and are Berit again. The next one enters the section's number of counts later.
- You need do only three. Then the others look at each other and fill in. Porters copy the nearest one of yours, slightly wrong.
- Do anyone again by standing on their tape. The earlier one steps aside with some dignity. The old track stays on the floor as a rubbed line.
- If two would meet, one gives way by half a metre and keeps that bend for good. After three or four rounds any arrangement at all runs clean, and looks like people who have learned to live together. That is why nobody can lay it out badly.
- People can also be turned by the shoulders or walked by the sleeve: hold, walk, let go. They face the way you were going.
- Each place filled adds 0.05.

You may walk about inside it while it runs. Whoever you are near is painted.

The tracks are saved, and they are the tracks in the final performance. The writer's five words (`row_gap`, `wrists_at`, `ebb_backs`, `dark_place`, `holding_shape`) are worked out from them, so the script has something to say and the picture has what the player really did.

| Section | What the arrangement decides |
|---|---|
| Laying Out | how long the shoes stand before somebody comes for them |
| Herring | tight is a shoal and loose is a town |
| Mooring | where the shared centre is, and who can see |
| Ebb | who has their back to her |
| Reeds | the shake passes at an arm's length and not beyond |
| The Holding | whether there is a way in from stage right |
| Flood | which of these overlap |

Plan view. The stage from above, as Pell draws it, is a page in the book and opens at the prompt desk. In it you can move tape. Then you have to go down and stand on it. It is for changing a layout that exists. The first one is always walked.

Getting lost, in chapter 3, is a rehearsal and not a bout. At the sixth entrance the prints under Berit stop matching any of the nine. Holding and letting go still work, and each time she comes in on somebody else's number. Nothing helps, for 20 seconds. Then Oskar takes her elbow. It happens to everyone, and is over before anyone wonders if it was their fault.

### run: twice

Fragments lie on the floor as chalk marks, and the order you run them is the order they are danced. A join holds if one ends on the foot that the next leaves from. Otherwise it slips each time you pass, and any order still plays. If a mark is empty, you have to come at it from known ground: speed carries you over as many gaps as you had marks behind you, less one. Start too near and she arrives, and stands there. That is Odile's rule, and it is funnier in legs than in words.

Chapter 5, collecting Piet's chalk marks into a phrase, and chapter 16, going from place to place. It replaces the pinned drawings in the art direction. No timing in it at all. First thing to cut.

### The cloth, chapter 13

This happens once and has no kind. After Emeric has shown her with his hands and she has done it after him to eleven, he asks her to stand in the dark between the sheds. The view turns round. There is cloth by her hand. Hold.

The solo runs for 4:10, sharp for the first time. All that the player has is the cloth. If they let go, her hand slips a little, and finds it again when they do. At the last count, letting go is what happens: the drape swings and her left foot goes out. If they are still holding, it waits for them.

For four minutes the player holds on in the dark and watches, and that is what she was doing. Nothing says how long it will be. Press mode applies, and it may be skipped like any dance.

### The idle hand

Adopted from the art direction, which came to it independently. After 12 seconds with nothing pressed (they have 25; I want it to begin while people are reading), her free hand starts the solo from one, at half strength, in line. Left alone it does all 625 pulses, lets go, puts the left foot out and stops. The next key ends it at once. It makes no sound. It isn't stored, counted, rewarded or mentioned, by HANDS or EAR or anyone. It doesn't run during a bout or when both hands are full.

### Looked at and dropped

- Timed choices of direction, level and quality.
- Fragments as tiles or pins to be sorted. It is an editing program, however nicely drawn.
- Tapping every beat.
- Drawing gestures. Bad on a trackpad, impossible on keys, and the recogniser becomes the opponent.
- Posing limbs. It would show off the renderer and nobody learns a dance that way.
- Repeating a growing string from memory.
- Keeping placed porters from drifting. It is herding, and they are porters. They drift until you have walked their part, and then they hold.
- Making a shake with the fingers.

### Access

| Kind | One hand, keys only | Reduced motion | Slow hands, or tired |
|---|---|---|---|
| `count`, `string` | one key | one held picture for each count, and prints that appear in place | long counts: within one is right |
| `flock` | direction keys, or Tab to a person and she keeps with them | three fixed views of the square, thinner crowd | keeping with is automatic; you choose the way on thirteen |
| `lean` | one key | five still degrees of lean | lag and tolerance doubled |
| `breathe` | one key | four pictures to a breath | any length |
| `join`, `still` | one key | almost still already | half as many touches |
| `place`, `run` | direction keys, or Tab to tape | bodies move one step to a count | choose one of three tracks and she walks it |

- Everything is playable without sound, because the floor always has the count. "Show the count" pencils it at the foot at all times.
- With reduced motion, uncertainty is a still picture redrawn less finished, and never a moving smear.
- Three switches on the training-room wall in the first scene: hands (keep or press), sound (heard or shown), stillness (full or less). They are in the menu afterwards.
- Nothing is told by colour alone.

## Exploration

### What a room is as a play space

Adopted from the art direction: you look in through a near edge at somebody who hasn't noticed, and then you have to go in past it. One place in the room belongs to the person, with the section's colour under it, and that is where the dance happens. Things are outlines until handled, and then they are painted in for good. The person puts right what they care about.

Added: every room has a smaller room in it that you can get inside. The kettle curtain, the gap behind the mirror, the crane cab, under the teacher's desk, the linen cupboard, the back of the piano, the airing cupboard, the dark between two sheds. When she goes in the rest falls away, and the outside is heard through cloth. It has the thing that the person hasn't mentioned. Nobody is told to look there, except at the lock.

### Handling things

There is no inventory screen. Three levels:

- Pass. A thing may move, or a voice may speak. No input.
- Touch. She stops, reaches or bends to its real height, and does one small drawn thing. One to four lines.
- Take. She walks about with it. It changes her gait. It goes down wherever you put it, straight, crooked or facing the wall, and stays there.

Hold turns it over. The back always has something.

In the hands, a thing can be put where the dance needs it, shown to somebody, or put in her coat. The coat takes paper and nothing else. Everything else stays in its house.

For each room: seven things, four that can be carried, two seen close, one that fights back (a zip, a clasp), one that makes a noise you can't take back, one cell. Going over this is how a small team loses a month.

### Voices that fire from where you are

| Voice | What it notices | Triggers |
|---|---|---|
| KNEE | height and ground | stairs, kerbs, kneeling, wet stone, ten seconds of running |
| SPINE | being seen, thresholds | walking into somebody's sight, mirrors, stooping |
| BREATH | air | coming indoors, stopping after a run, standing still |
| HANDS | touch and nearness | anything worn, mended, soft or sharp within 0.7 m |
| EAR | repetition | the third time anything happens. From chapter 3 |

- On the set a remark is eight words or fewer, lettered by the part that says it. One at a time, at most one every 12 seconds, none in a bout unless written for it. If she runs past, it is cut off. That is a joke we can use often.
- Two seconds near something is attention. Four gets a second line.
- A voice that has been listened to notices from further off and speaks first. One that hasn't gets there late, or says that everything is lovely. That is what a check is.
- The heed counters keep the writer's rule: only choices tagged `# voice:` count. Many of those choices are now acts (`# at:` with `# do:`), so following a voice with her feet is following it.

### Always knowing where to go

- Pell's card, on one key. It is always true and never says more than a person would write.
- Her head. When she stands still for three seconds it turns toward the way on. It is the turn of the head from the Holding.
- Lamps. The next place has one lit.
- People say where they are going, go there, and can be walked with.
- After a minute and a half of nothing useful, somebody says something, in character.
- Tab always gives the ways out.

If testers ask where to go, move a lamp. Don't add a marker.

### When people are talking

Up to four lines, she can move, and moving doesn't stop them. Walk 3 metres off and they notice once, and can be picked up where they left off. For anything longer the book opens, and her feet are still because she is listening. A direction key closes it at the end of the line. Only one of the two ever wants something.

### Vessen

One long drawing in seven stretches, each about 40 metres, joined by tram, ferry or steps. One to three minutes of it in a chapter. Walk a way once and the tram will do it afterwards.

| Stretch | What's there | Ground |
|---|---|---|
| The hill | the General, Berit's street | always dry |
| The market | Casimir's block, the square and terminus | dry |
| The lower streets | Patten Row, the tide steps, Odile's stairs | floods |
| The front | the Weighhouse, the barrier getting higher | floods at the edge |
| West bank | ferry landing, the school | half floods |
| East bank | container port, Noor's tower | dry and windy |
| The sea wall | a long walk with nothing on it, the lock | dry |

The tide moves when the story moves and never on a clock. Each state that shuts a way opens another.

- Low: anywhere, and a short way along the mud under the front.
- Half: gutters running, a bell, doors opening, everybody out to do the step. The streets at their most sociable.
- High: in pattens you go through it, three fingers higher, slower and loud. Without them you go round by the top. The ferry comes right up to the tide steps.
- Slack: nothing moves and reflections are exact. Only at the ends of 1, 6 and 13.

Springs are in chapters 1, 6, 11, 17 and 18. Other chapters use low and half.

Running about should have small answers: gulls going up, a loose drain cover that knocks in the same place, a dog that keeps pace along a wall, a skid on wet stone. Each time she crosses a stretch again, one thing has changed. On spring evenings there may be a pair still in a doorway, and she can carry it to the dry step. Nothing counts it. In chapter 18, among the people hunting for their shoes, that pair has an owner.

### Two places that break the pattern

- Odile's kitchen, 7 and 15. Nearly black. What makes a sound is drawn while it sounds. Odile says where Berit's weight is, and is right, because she is reading the player's input. When she asks you to cross without being heard, you can't be. She always names the foot.
- Berit's flat, 12. No section, no colour. Emil is in every doorway. The zip sticks: hold, and it gives a little each time.

## Rehearsal and decision

### The shape of a rehearsal

1. In the middle of work.
2. Something collides.
3. Walk the places for the section that is new.
4. Run it. Walk about in it. Move somebody. Run it again.
5. The last decision, on its feet, kept or changed.
6. Pell writes. The Flood is one section longer.

The stage is 14 metres by 8, with up to twelve people, one of them painted. The house is there too, and you can go and sit in it.

### Trying the three, and writing one

I adopt the art direction's sequence, with the acts made specific. All three are tried on the floor first, in any order, and each is 15 to 40 seconds of play:

- Restore: do it beside them, and go to the floor where it goes to the floor.
- Leave: set out the things, turn down the light, go and sit. You have to walk away from it and then watch it, for as long as it is.
- Remake: bring on what has got into it since (the bench, the thirteenth shirt, the rope, the plank), put it in the middle and see what they do.

What each voice thinks is said where its act is, and not in a row of four opinions.

Then the book: three panels side by side, equal, each with the picture of what you just tried. Hold for one five while the pencil goes over it. Let go, and the line stays half drawn. A panel that hasn't been tried is still open. Nobody is made to rehearse a thing they already know they want.

Leave must get as much time, drawing and doing as the others. If we can't afford to make it good, we can't afford the other two.

Changes, in 3, 6, 9, 11 and 14, are made the same way. The old one is rubbed out badly and stays legible. After 14 Pell goes over the seven in ink, and reads them aloud first.

### Changes of scene

Adopted: five short ones that grow by one. The stage in plan, the lamp on. She carries on what was carried on last time, in the same order, along the same path, and one new thing. Porters take the earlier things a few steps apart, so it turns into a canon. A left section is carried on by someone with empty hands, carefully.

Amended: they come after 3, 7, 10, 13 and 16, and not after 17. Chapter 17 ends with Berit saying go. Nothing may stand between that word and the light.

About 75 seconds each. KNEE counts the first two. In the third and fourth its places are ruled and empty and take as long. In the fifth, the night after chapter 16, it counts all of them. One path, go and let go. M works. If testers are restless by the third, shorten the path and keep the count.

### The final performance

It is the rehearsal system, run in order with the player's own decisions, tracks, `facing`, credit, and Odile where they put her. Certainty is as the ledger has it, with 0.2 taken off the smear. A section that was walked away from and never raised goes on half remembered, and somebody says so. I expect that to be rare.

Attention. Berit is in the wing and can walk from place to place in the dark. Left and right move her look from one body to the next, and hold stays with one. Whoever she attends to is painted, and `setFocus` brings their voice forward. So the piece each player sees is partly made of whom they looked at. With no input her attention moves by itself, and the evening is complete.

One small thing for each section, on the person she attends to, and always something already known: set a pair, keep the distance as they come past the wing, take the end of a rope, breathe with her, hold a hand. Nothing asks for it.

The solo:

- Restore: she walks on and the player dances it with her, `string`, all 4:10. Let go wherever you let go. The picture doesn't smear, and where your phrase differs she finishes it her way. With no input she dances it. The low place on eighteen is long, and the finger has to wait through it with her.
- Leave: the light is empty for 4:10. You sit by Odile and she asks what is happening. Hold, and Berit tells her a phrase of it. Let go, and there is quiet. How much is said is up to the player, and nothing is allowed.
- Remake: the same string in the hand, and in the picture small, eyes open, everybody looking.

In the Flood there is no control but attention, and line figures cross in front of paint for the first time. As the pairs are picked up everyone is line again, and the player can run: out through the lobby, over the scale, among people in socks, and home.

## How story and play interleave

### Who owns what

Ink owns what is said, every choice, all state that the story reads, and the order of things. The world owns where everything is, movement, bouts, live memory, saved tracks, where things were put down, and the tide's drawing. The score owns the clock. The world asks Ink by taking a choice or calling a function. Ink tells the world by tags. If you are about to add a third way, don't.

### The tag contract

One list for `shell/` and `play/`. The shell already handles the ones marked with a star. Everything must still play as text when a runtime ignores it, and I keep that rule: it gives us a text build for proofreading, for screen readers, and for the day the set isn't finished.

On a choice:

| Tag | Meaning | Ruling |
|---|---|---|
| `# at: id` * | taken by going to that thing or person | agreed. If the id isn't in the scene, the choice is shown as an ordinary one, so nothing is stranded |
| `# do: word` | with `# at:`, how: `touch` (default), `hold`, `carry`, `sit`, `kneel`, `lie`, `stand` (stay there three seconds), `hang` | new |
| `# near: id` * | taken by itself when she comes close. Once only, returns to the same place | accepted, for at most three in a room and only when it matters if it was heard. All other passing remarks are barks |
| `# away` * | taken by walking off from whoever is talking | accepted. Only when walking off has a consequence. Otherwise the world handles it |
| `# learned` * | taken by the runtime when the bout ends | accepted as written. The variable is set first |
| `# voice: NAME` *, `# decision` * | as before | unchanged |

On a line:

| Tag | Meaning | Ruling |
|---|---|---|
| `# learn: id kind=... writes=... most=...` * | start a bout | accepted. Kinds: `count`, `flock`, `lean`, `breathe`, `join`, `still`, `string`, `place`, `run`. Optional: `most=` (highest value it may write), `with=` (who helps), `at=` (which tape). Without `writes` it is played and reports nothing. The numbers live in a data file under the id, and not in the tag |
| `# try: section` | open the three acts. The next `# decision` choices belong to it | new |
| `# pace: word` * | `walk`, `slow`, `wade`, `carry`, `still` | accepted. `still` is for under ten seconds, or while she is sitting. Taking the feet away is the most expensive thing a writer can do |
| `# hold: id` or `none` * | what is in her hands | accepted. It is about things. The act of holding is `# do: hold` |
| `# move: name to=id` * | somebody goes somewhere | accepted. `to=berit` means that they walk with her. `to=off` means that they leave |
| `# tide: word` | `low`, `half`, `high`, `slack` | new |
| `# light: id` | which lamp is lit, and so where to go | new |
| `# dance: id memory=n at=id` * | as before, danced at that tape | `at=` is new, and `parseDance` in the shell drops anything that isn't a number, so it needs a line changed |
| `# scene:`, `# chapter:`, `# music:`, `# object:`, `# beat` * | as before | `# object:` opens the close view |

The order at a bout: the line with `# learn`; the text of that line is read; the world waits for her to stand on the tape; the bout; the runtime calls `shell.learned(value)`, or `shell.learned(null)` if she walked away. That function sets the variable, never lower, and then takes the choice. An `# away` choice may sit beside `# learned`. There may be no untagged choice beside it.

Barks are ink functions, one for each scene, and the world shows what they return with `shell.say`:

```
=== function bark_tull_shop(what, how) ===
{
- what == "stove" && how == "near":
    BREATH: warm on the one side, and
- what == "bench" && how == "run":
    KNEE: Mind.
}
```

`how` is `pass`, `near`, `touch`, `run`, `back` or, for a bout, `off1`, `off2`, `off3`. No choices or diverts inside. A text build never calls them, so nothing necessary may be in one. Ten or more for each room. I ran this and the bout form through the inkjs in `shell/vendor`: tags arrive on choices and lines, a function returns its lines without disturbing the choices that are waiting, it survives a reload, and the values of tags can depend on variables.

A bout as data:

```json
{ "id": "laying-out", "kind": "count", "phrases": [7, 4], "unit": 2,
  "layers": [[7, 4], [5, 6]], "cue": "learn-laying-out", "clip": "laying-out",
  "rounds": ["one-pair", "no-arm", "two-pairs", "second-person", "both-counts"] }
```

The world's own save is `shell.setWorldState`: tracks, lean curves, where things are, what is painted. If it is lost the story runs on defaults.

### Things in the engine that need attention

- Every `-certain` cue has fixed memory, so `setMemory` does nothing to it. Bouts need live ones: `score.defineCue('learn-laying-out', { like: 'laying-out-certain', memory: null })`, and so on.
- The bible's voice numbers and `score.js` disagree. The score runs in section order: 0 Laying Out, 1 Herring, 2 Noor, 3 Piet, 4 Ebb, 5 Reeds, 6 the Holding. Code follows the score. The bible's table has 0, 2, 4, 3, 5, 1, 6, and different instruments, and should change, as the art direction also says.
- The film list counts Mooring and Ebb at 75 to the minute, and the score plays their threes, fours and nines in pulses at 150. One danced round is two rounds of music. They do meet, every 24 pulses and every 18.
- The renderer needs an outside playhead, a jump to a marker, a starting position and size, and memory by part of the body. The first bout is blocked on these. Until then, mask at hip height.
- One painted figure at a time is a rule of this design. In Mooring one is painted and the other is line until the quiet, when both may be a held picture.

### The five hours

The writer has explore 55, learn 49, rehearse 49, read 165. Reading is still half, and at 250 words a minute (with clicks; 300 is fast for prose this dense) 49,500 words would be 198 minutes and the game would be nearly six hours. That is not what was asked for.

My split: a third reading and two thirds playing or watching bodies.

- 26,250 words that stop play. 105 minutes at 250.
- About 8,000 more that are heard while moving and cost no time. So 34,000 on a path, and the difference from the writer's figure comes out of narration, not talk.

"Watch" is dance with the hands free, or holding on and nothing else. The writer counts that as rehearse.

| No. | Title | Explore | Learn | Rehearse, decide | Watch | Read | Total | Words that stop play |
|---|---|---|---|---|---|---|---|---|
| 1 | Laying Out | 7 | 6 | 4 | 1 | 8 | 26 | 2,000 |
| 2 | Herring | 5 | 7 | 1 | 1 | 8 | 22 | 2,000 |
| 3 | Thirteen | 1 | 4 | 7 | 1 | 4 | 17 | 1,000 |
| 4 | Mooring, east bank | 5 | 6 | 1 | 1 | 7 | 20 | 1,750 |
| 5 | Mooring, west bank | 5 | 5 | 1 | 1 | 7 | 19 | 1,750 |
| 6 | Two wrists | 1 | 3 | 7 | 1 | 4 | 16 | 1,000 |
| 7 | Ten o'clock | 3 | 1 | 0 | 0 | 8 | 12 | 2,000 |
| 8 | Ebb | 5 | 5 | 1 | 1 | 8 | 20 | 2,000 |
| 9 | Nothing wrong with it | 2 | 2 | 6 | 1 | 5 | 16 | 1,250 |
| 10 | Reeds | 5 | 6 | 1 | 1 | 8 | 21 | 2,000 |
| 11 | Springs | 3 | 6 | 3 | 1 | 3 | 16 | 750 |
| 12 | Number eight | 6 | 2 | 0 | 0 | 7 | 15 | 1,750 |
| 13 | The Holding | 3 | 4 | 1 | 5 | 6 | 19 | 1,500 |
| 14 | Who says | 1 | 1 | 8 | 1 | 5 | 16 | 1,250 |
| 15 | Goods inward | 3 | 2 | 1 | 0 | 7 | 13 | 1,750 |
| 16 | Inward | 2 | 9 | 2 | 1 | 3 | 17 | 750 |
| 17 | The half | 6 | 0 | 2 | 0 | 5 | 13 | 1,250 |
| 18 | Flood | 1 | 4 | 0 | 11 | 2 | 18 | 500 |
| | Five changes of scene | 0 | 0 | 6 | 0 | 0 | 6 | 0 |
| | Total | 64 | 73 | 52 | 28 | 105 | 322 | 26,250 |

Five hours and twenty-two minutes. If it runs long, the changes of scene and the city give first.

Where the new play comes from, chapter against chapter with the writer's table: 60 minutes fewer of reading, 9 more of exploring, and 49 more of learning, rehearsing and watching. Of those 49, 22 are in the seven rooms (trying all three decisions on the floor, handling that feeds the dance, a second and third thing to do with each section), 16 are in the five rehearsals (walking each part, and running it twice), 5 are the performance, and 6 are spread over the rest. The changes of scene add 6 more.

## Chapter one as play

26 minutes. Knots, choices, variables and heed points stay as in `chapter1.ink` unless it says so. All five places that want a tag are given here, including the three that were left open. Each `# learn` line is followed by `+ [Go on. # learned]`, shown in full once, on the steps.

### 1. The training room, 3.5 minutes

Twelve metres. From the left: door, poster, eight porters on plastic chairs, bare lino, hoist, skeleton, the wall with three switches. Berit is standing. Nothing happens until she is moved. The poster's line is on the poster.

- Walking across teaches go. The porters' heads follow her.
- Pell lies down in three stages on `lino`. Four ways to begin, each a place and an act: kneel at her shoulder (`# at: pell # do: kneel`), stand where the porters can see (`# at: poster # do: stand`), lie down (`# at: lino # do: lie`), fetch the hoist (`# at: hoist # do: hold`). The second has no `# at:` at present and needs one.
- Getting her up is half a minute of lean, untagged: she comes as you come.
- The commission is said walking toward the door. Pell stops at the skeleton, the switches and the door, and each is one of her questions. Two may be asked, as now.
- `index-card`. C works from here.

Words that stop play: 550.

### 2. The tram and the row, 3 minutes

The car in section, nine metres, with the city going past as a long drawn roll. She can walk its length, hold a strap, or sit over the wheel. Sitting brings the hands. I agree with the writer that they should then be the only thing that moves.

First tag, on "They are doing it small, in your lap":

```
# learn: tram-hands kind=count
```

Phrases of five and six, 40 seconds, no `writes`. The child does each phrase after you, whatever length it is. When a five and a six have been done she adds the pat, and Berit's hand has the pat from then on.

Asking her body: left and right move her attention from knee to back to chest to hands, and hold asks.

Then Patten Row at half tide, forty metres, and the player is let out to run. Lamps, gutters, the drain cover, KNEE on a kerb. `# tide: half # light: tull-shop`.

Words that stop play: 250.

### 3. The shop, 8 minutes

Ten metres. The near edge is the hanging soles by the door, and between them Ambrose, working, not looking up. From the left: `shop-door`, `boathook` and `joris-pattens`; the window with the `eighth-pair`, seen from inside; the bench, with the `rehearsal-tape` and a swept dark space under it; `boots`; the `stove` with the `eight-lasts` above; the `green-kneeler` at eye level; the kettle curtain. Sawdust.

Go in, 1 minute. He talks while you walk about.

See it wrong, 1.5 minutes. `laying-out-warped`. Drawn down to the bench, and then bare ground. Walk with him along the front of it if you like.

Second tag. In `the_tape`, in place of the paragraph where he tries it again on top of the tape:

```
# learn: laying-out-tape kind=count with=ambrose
```

Phrase of seven, no `writes`, three rounds, about a minute. You walk it beside him with a pair. She sets it on the bench at seven, the piano goes on, and four empty prints come up in the sawdust one at a time with nobody in them. Second round, two pairs. Third, he stops and listens. Anyone who goes down in the four finds the floor under the bench, and HANDS say, "There's a floor here." It changes nothing else, and the player has earned being ahead of him.

Then the voice that has been heeded says what it sees. The football.

Handle things, 3.5 minutes. `# light: stove`. Five in any order, and the bench again after three.

| Thing | What the hand does | What stays |
|---|---|---|
| `eight-lasts` | reach up, turn one over, thumb in the arch. Any can be carried | stand them where you like. He puts Hedda's back next to his |
| `eighth-pair` | take it. Pink tape underneath | leave it any way round. When you next look he has put it straight |
| `programme-stuffing` | bend, pull, unfold. Coat or boot | `kept_programme` |
| `green-kneeler` | hold to tear. It is loud for as long as you hold | `opened_kneeler`. Bare and green |
| `boathook` | taller than she is, and swings when she turns. The soles are in danger | the worn places show below the height of the bench |
| behind the curtain | squeeze in beside the kettle. Two mugs, one with its chip turned to the wall | nothing is said |

The way in, 1 minute. The three choices as acts: stand by him and hold while he counts (`# at: ambrose # do: hold`); go to the lasts and ask about the others (`# at: eight-lasts`); take a pair and hold it low (`# at: nail-pair # do: carry`). The bell.

Words that stop play: 550.

### 4. The tide steps, 4 minutes

Six steps going up to the road. Water on the bottom two, a couple of dozen pairs along the top, one gap. People come and set down and go in all through the scene. `# move: ambrose to=berit`. She has the lamp.

- Four ways to get him to put down the pole: hold the lamp still (`# at: lamp # do: stand`), hold and count and let go before two (`# at: ambrose # do: hold`), go down yourself (`# at: top-step # do: lie`), a hand on the pole (`# at: boathook # do: hold`).
- Going down. Third tag, on KNEE's "I've got the inside leg":

```
# learn: ambrose-down kind=lean with=ambrose
```

Thirty seconds, no `writes`. Hold, and Berit gives first. He comes after. Take it back, and he stops where he is, and there is some swearing.

- The eleven. Fourth tag, on "He breathes out on the seven":

```
He breathes out on the seven, and the four is all downhill. # learn: laying-out kind=count writes=sure_laying_out most=0.8 with=ambrose at=top-step
+ [Go on. # learned]
- Seven people come on with the walk. # dance: laying-out memory={sure_laying_out >= 0.4:{1 - sure_laying_out}|0.6}
```

Seven walking, four going down, let go to set the pair. Wet prints. The runtime starts `learn-laying-out` on her first press, so there is no music tag. Line figures enter behind her, one for each round. Five rounds as listed under `count`, about 1 minute 45. Then once without you. The 0.6 is there so that a player who walked away still sees the thing once.

- He sets Joris's pair and his hand stays. Nothing prompts. When the player moves, he goes on.
- The question. Sitting, the book open, all words, water coming up. The longest still scene in the chapter, and it has earned it.
- Up again, wrist to wrist: hold and sit back. A second and a half of quiet. KNEE: "Got him."

Words that stop play: 600.

### 5. The stove, 2 minutes

`# try: laying-out`. The shop at night, felt along the door.

- Restore (`# at: boathook # do: hang`): hang the pole up high, and the two of you go down once on the shop floor.
- Leave (`# at: stove # do: sit`): two mugs and the sugar in a row, the lamp turned down, and sit away from it for one eleven.
- Remake (`# at: ambrose # do: carry`): pass him a mug at the height of the bench, along to the sugar, and the last one down on the hook.

Then the page, three panels, hold for a five. He lends her thirty-eights. She walks home along the Row at slack water in pattens. Twenty-five seconds, no text, her own feet on wood. `# tide: slack`.

Words that stop play: 150.

### 6. The Weighhouse, 5.5 minutes

Lobby. The platform of the scale is in the way. Cross it or go round. It doesn't move. KNEE remarks only if you cross.

Stage. Shoes off at the edge. `# do: lie` on the floor, hold and let go, and a bone goes each time and the dust keeps her shape. Leave when you like. The leg that goes to where it used to go is one drawn moment.

Walk the places, 2 minutes. Fifth tag, on "You walk everyone who isn't here":

```
# learn: laying-out-places kind=place writes=sure_laying_out most=0.9 with=ambrose
```

He does his own. You do Hedda, Sunniva and Casimir, or any three, seven and four, each entering four counts after the last. Berit steps back to look, and "Take it inward a bit" comes out of her mouth.

Then the decision at full size: he goes to the floor; or he sets the pairs, and you sit, and the three you walked are there for one round and then not; or your three turn into a line and the pair comes to you, hold to take it, let go to give it. 45 seconds each, and equal. Pell writes. The tracks are kept.

The eighth pair. A change: he puts it in her hands. Berit carries it downstage right to half a cross of tape, sets it down and turns it, or gives it back to him and turns away. `facing`.

The wing. `stage-right-wing # do: hold`. The drape. EAR talks for as long as you hold on. When you let go, her hand stays a moment longer. Nobody says go. Her hands start, and it is what they have been doing whenever you stopped. One. One, two. One, two, three.

Words that stop play: 400, much of it EAR. The chapter's total is 2,500 at this count and the target is 2,000. Cut the shop first, after it has been walked.

## What must be filmed

For the dancer who will film it. `story/dance-list.md` stands: the 24 everyday clips, the 28 dances, and everything about light, clothes and camera. The first evening is the one it gives. What follows is only what play needs on top. You are going to the shops in most of these. Do them plainly.

Changes to what is there:

- Click for the everyday clips: walk at 112, run at 150. In `berit-carry`, do the light thing at 75, with shoes held low at the ribs, seven steps. It is the walk of Laying Out and has to match it.
- In `berit-stairs-up` and `berit-stairs-down`, do them once with a hand on the rail and once without looking for it. The second is after chapter 8.
- `inward-wing`: right hand on the cloth, and the left clear of the body so it can be used close. It is also the idle hand. A second phone at a right angle, if there is one.
- For each dance take, one slate with the counts called aloud. We turn that into markers, one for each count and one for each end of a phrase.

### Everyday Berit, added

| Id | Length | How | Asked for by |
|---|---|---|---|
| `berit-set-floor` | 0:06 | sets a pair down on the floor from standing, and again from kneeling. Hand arrives last | shop, steps |
| `berit-head` | 0:06 | only the head, left and right, as if someone had come in | everywhere |
| `berit-run-turn` | 0:06 | running, turn, running back. Both ways | Herring, streets |
| `berit-run-stop` | 0:06 | a run that stops in two steps, and one that drops to a low walk | Herring |
| `berit-crouch` | 0:06 | down to look under something, and up | shop |
| `berit-floor-sit` | 0:10 | sit down on a step or the floor, stay, get up | steps, 16 |
| `berit-pass` | 0:08 | takes something from behind at waist height and gives it on in front | remake, 14 |
| `berit-sleeve` | 0:10 | takes someone by the sleeve and walks them three steps, and turns someone by the shoulders | rehearsals |
| `berit-support` | 0:20 | hip to hip with someone, arm across the back, down to the floor with them. Then wrist to wrist and sit back. Her side only | steps |
| `berit-arm` | 0:12 | walking with somebody slower on your arm, and down four stairs | 15 |
| `berit-cloth` | 0:20 | right hand on a hanging sheet, standing. Then let go | wing |
| `berit-pole` | 0:10 | walks with a boathook or broom, turns with it, lets something down on the end | shop |
| `berit-torch` | 0:08 | walks in the dark with a light, the other hand out | 11 |
| `berit-ladder` | 0:08 | five rungs, up and down | crane |
| `berit-wheel` | 0:10 | winds a heavy wheel, and pushes a beam with her back. A wall will do | lock |
| `berit-door` | 0:06 | opens, goes through, closes behind her | everywhere |
| `berit-wade-turn` | 0:08 | in water or pattens: turn, stop, one step up | 1, 11, 17 |

That is about 2:40 more.

### Other people

Film three walks with stand, turn, sit and get up, and we will share them out with different coats: heavy, weight in the heels (Ambrose, Oskar); upright and quick (Casimir, Noor, Wen); careful, short steps, eyes on the floor (Hedda, Odile). About 0:30 each. Then the ones who need their own: Ambrose working at a bench (0:20) and his hand shooting out to take hold of it (0:03); going down with somebody at his left (0:20, his side); Odile at a sink with her back to us (0:20); Hedda stopping at a line as if stuck and then stepping over it (0:10); Emeric standing at a wheel (0:10).

### For the learning

| Id | Length | How | For |
|---|---|---|---|
| `laying-out-pauses` | 0:27 | `laying-out` with a clear second of stillness at the end of the seven and of the four | `count` |
| `laying-out-ends` | 0:30 | walk and set the pair down after two, three, four, five and six steps. Each is somebody's version, so do them as if they were right | `count` |
| `herring-find-out` | 0:20 | the thirteenth alone. Running, hang, look, go on, in four directions | `flock` |
| `mooring-noor-lean`, `mooring-piet-lean` | 0:23 each | on the towel: out as far as you honestly can over ten seconds, stay for three, back over ten. Evenly. The player slides up and down this take | `lean` |
| `mooring-step` | 0:12 | one step to recover, each side. Not a stumble. A decision | `lean` |
| `mooring-land` | 0:12 | Piet's landing early, and on twelve | `lean` |
| `ebb-breath` | 0:58 | one breath, five out and four in, eight times at the same level. The take that goes down is the reward | `breathe` |
| `reeds-hand` | 0:20 | one hand on a cup, close. Still, one finger touching, less, none | `join` |
| `holding-renew` | 0:20 | from `holding`: ten fives where the renewing can only just be seen, and two where you have drifted and come back | `still` |
| `inward-pieces` | 1:15 | each of the twenty-five alone, stillness to stillness, in order, full out | `string`, `run` |

About 5:20. If you only have an hour: `berit-set-floor`, `berit-support`, `laying-out-pauses` and `laying-out-ends`. Put a five-second walk through the whole process before filming the rest.

## Scope

### First playable

It should feel finished for ten minutes, and it answers whether this is a game.

1. Berit in line: walk, run, stop, turn, go down, get up.
2. The shop, with lasts, kneeler and boathook that can be carried, and barks for four voices.
3. The steps, with `laying-out` as `count`, live against the score, line turning into paint and back.
4. `place` on a bare stage, line figures only, three people.
5. The idle hand.
6. The tags `at`, `do`, `near`, `learn`, `learned`, `move`, and barks.

Stand-ins are fine for Ambrose's movement, the street, close views and decisions.

### Chapter one complete

7. Training room, tram, the Row at half tide, the lobby.
8. `lean`, for Pell and Ambrose.
9. Trying the three, the page, Pell's book.
10. The three versions of Laying Out as playable.
11. Access settings, press mode, reduced motion, M.
12. Text down to about 2,000 words that stop play.
13. Saving both halves.

Don't start chapter 2 until a stranger has played this to the end and wanted to go on.

### Full game

14. `flock`, and the crowd.
15. `breathe`, `join`, `still`, `string`. They share nearly everything with `count`.
16. The other rooms, Odile's kitchen in the dark, the flat, the lock.
17. Tracks and lean curves carried into the performance. Attention as paint.
18. The rest of Vessen and the tides.
19. The solo in three forms, and the Flood.
20. The changes of scene.

### What to cut, in order

1. `run`, in both places.
2. Plan view with tape to move. Keep it as a picture in the book.
3. Low tide, and pairs left in doorways.
4. Cells in chapters 5, 8 and 10.
5. The small things to keep in each section of chapter 18. Attention is enough.
6. East and west bank as streets. The ferry and the view from the crane do the work.
7. The climb to the crane.
8. Changes of scene two and four, if they drag. One, three and five still grow.
9. Chapter 9 folded into 10, as the bible allows.
10. The city, except Patten Row, the square and the walk home.

Never cut: the feel of the walk, going down, `count`, `place`, the idle hand, the cloth, M, leave being as good as the others.

### The three biggest risks

1. Keeping the count is a chore, or nobody connects their hand with the picture. It carries chapter 1, and four other kinds are built on it.
   Test: a page with one key, one cue and the existing renderer on Laying Out. No story, no set. Five people who don't play music, some with the sound off. Say only "hold, and let go." After two minutes ask what they were doing. It passes if four of them talk about the figure, and three go on after being told that they may stop. If it fails, make the change in the body larger and sooner. If it fails again, let the hold drive the body directly, so that she moves only while held.
2. Walking is a slower menu. If things only talk when touched, legs are a tax on reading.
   Test: the shop in grey boxes with three things to carry, against the same content as a list of choices. Count how often people run for no reason, carry something somewhere useless, or go back to something they have finished with. It passes if most do two of those and prefer the room. If it fails, add things that react to being passed, and take words away. Don't add objects.
3. The line woman and the painted woman are not the same person, so the dance turns back into a film that you unlock.
   Test: 20 seconds, made by hand if need be. She walks seven steps in line, goes down in four as the paint comes, and gets up in line, under one unbroken control. Ask three people who know nothing how many women were in it. It passes if they say one.

Watch as well: whether `place` is as funny and as moving as I think. It can be tried this week with dots on a blank page. All five rehearsals and the ending stand on it.

The person this is for should play the first playable before anything is added. Ask them what they would like to pick up.

## For the writer: agreements and disagreements

Agreed and adopted as you have them: `sure_` and its rules; the tags, with the changes in the contract; text as a full fallback; the hub pattern; the load on the hook; own Noor against own Piet; telling the company by walking; the tape in Hedda's hall; the wing being easier in 16; Odile hearing everything; places as words in the ledger; one thing in each chapter that has nothing to do with the theme.

Please act on these:

1. Budget. 26,250 words that stop play and about 8,000 overheard, against your 49,500. The table gives a figure for each chapter. Take it out of narration of what can be seen or done. The talk stays.
2. Reading speed. Use 250 a minute with clicks, until someone is timed.
3. Chapter 1. Tags for all five bouts are above. The three you left open are the tape (`laying-out-tape`, writes nothing), the steps (`laying-out`, writes `sure_laying_out`, most 0.8) and the rehearsal (`laying-out-places`, may raise it to 0.9). I added the tram and going down with Ambrose, which write nothing. Four spoken choices need `# at:` and `# do:`: standing up for the porters, letting him do it his way, saying the count, and the bench count.
4. Your line "she stops at seven and the music goes on without her" is the whole of the shop bout. In the shop, please write nothing that says down. HANDS get one line if she finds it.
5. Ebb. The button is the other way round from yours: let go for five, hold for four. The words don't change, except that Sunniva should say "let go" and never "push."
6. Reeds. Kept as yours, matching with less and less, made exact: fewer touches each round, down to none. She needs a line for "that's it," said a little late.
7. Mooring. Kept: steering spoils it. In 6, playing each half is followed by the note as an act: she has to walk away from them. Please let "don't help each other" be sayable before or after the player has found it.
8. Chapter 3. Porters don't have to be kept from drifting. They drift until the player has walked their part. Shoes and tape runs are not needed to fill time.
9. Inward. The string is never a memory test. The body does what it knows and the player does the newest. In 13 please move Emeric's showing before the dark: he shows her at the lamp, she does it after him to eleven, and then he asks her to stand between the sheds. There she only holds the cloth. She can't copy and hold on at once, and holding on is the point.
10. Letting a bout go by. Two different things: marking it (M) reports 0.8 like anyone else. Walking away reports nothing. A section that goes on stage half remembered should only come from walking away, every time.
11. `# near:` is for at most three in a room, where it matters. Put the other ten lines in the bark function for the scene. They must not be needed, since a text build won't show them. On the set, eight words or fewer.
12. Your sixty words at most beside a scene is right. Beyond four lines the book opens and she stands still, so give her a reason to.
13. Chapter 17. The calls for the half, the quarter and the five follow the doors she has been to. No clock. Keep "found again a little further on."
14. Chapter 18. If the solo is left, she sits by Odile as in the bible, and holding is telling. "Holds still for 4:10" is what happens if the player says nothing.
15. Five changes of scene are coming, after 3, 7, 10, 13 and 16. They need a few words for KNEE in 1, 2 and 5, and nothing for anyone else. The writer of 16 should leave KNEE able to count.
16. The four opinions that end each room are now said one at a time, where each act is. Each branch gets the same length, within a fifth.
17. The ledger needs no new variables from me.
18. For each bout, three lines for being off, in order, and what somebody does the third time.
19. The table for filming is in this document under "What must be filmed," in your columns, if you want to paste it into "Room for more."

## For the art direction: rulings and disagreements

Adopted: walking as marking; each section with its own action; two right counts for one eleven; rounds that change by one item; looking in and then going in; things painted by being handled and people putting them back; the three tried, then written, and never cleanly rubbed out; steps that make the count, at 112; going down, untaught; the doubt map; the idle hand; stand by and go; no collecting; staying put as an act; line and paint sharing the stage only in the Flood; the optional deep section with no reward.

Amended:

- The idle hand starts at 12 seconds. At 25 it will hardly be seen by people who read.
- Changes of scene come after 3, 7, 10, 13 and 16. After 17 there is a cue, and it must be answered by the performance.
- A decision may be written without trying all three. The untried panel is drawn emptier.

Disagreements to settle:

1. L2, a window of 140 thousandths of a second. Mine is 400 either side, because a phrase counts as the count you let go in. Evenness is then judged in whole counts. I think any millisecond judgement will be felt as a test. The music may still lean toward her.
2. L3, taken back two phrases. Only in the string, where it is true to the story. Elsewhere the round simply comes again.
3. L7, drawings on pins. I'd cut it. It is good to look at and it is still sorting. The rule behind it, that each has to be falling into the next, is kept in `run`. If `run` is cut, nothing replaces it.
4. L8, placing in plan. I put walking first and plan second. The developers asked for running about, and a plan is a planning game. "Right in plan and wrong on the floor" stays for changes of layout.
5. The solo's table entry, a new movement chosen from two or three. The film is one take of twenty-five in a fixed order, and it is what Emeric saw. The choice is in what is taken away on the way down.
6. Reeds, any rhythm refused. There is a beat, and it is Ruth's. The player joins it and then stops needing to press. A finger kept alive as small as possible can't be read from a key.
7. The Holding, missed renewals. The edges go, and they come back with the next one.
8. X1, the paint is dry and always sharp. With the writer, I let a section that was walked away from three times stay unsure on the night. In practice it is sharp for nearly everybody.
9. X2, hands off in the solo when it is restored. After five hours of doing, the player should be allowed to do this one. It is complete without them, so your check still passes: the 4:10 is whole, and can't go badly.
10. I1, one of the two asking. Agreed for the book. Up to four lines may be spoken while she walks.
11. A cell inside each room (a cupboard, a cab, a gap behind a mirror) is new here. Your near edge is the first gap and this is the second. If it reads as a quotation, tell me and I'll take it out of the rooms where it isn't needed.
12. Attention as paint needs a look: what it is like when paint leaves one body and arrives in another. I'd like it to take one five.
