# Chapter two: Herring

Everything here is a spoiler. The script is `story/chapter2.ink`, a path as it is read is `words.md`, the pictures are in `pictures.md`.

**The chapter in one line.** Casimir dances Herring in twelve counts and ends in a bow. In a square full of people going home Berit finds the thirteenth count, where you come up out of the bow and look back for whoever is still on the way.

## What the game now does that this plan did not have (30 December)

The script and `words.md` are right where this file differs.

- **It begins in the street.** `vold-street`: the tram goes off in the rain, and she walks along to the door under Casimir's lit window. The studio is one flight up.
- **Sunday begins in the lobby.** `weighhouse-lobby`: the porters' eight pairs of clogs by the radiator, and then two steps down to the stage.
- **Up and down, the turn and the kick (`herring-far-side`) are learned on the square**, after the crowd has gone, and not in the studio.
- **After the practice Pell asks**: from the top, or Herring once more? The answers are `from-the-top` (frames 161 to 1589, everything learned so far), `herring-again` (with the porters), `herring-heart`, and, once she has been from the top, `top-heart`. By heart is one key held and nothing to read. Pell asks again after every run; "That will do. Go on." leads to the decision.
- **She watches from the side.** After the decision everybody walks to their places while she is walked to the side by the player. In Leave the porters stand along the back as an unlit crowd, with the seven lamps' pools on the empty floor in front of them.
- **The strip is under her feet** while she dances, over her head in the studio, and not at the top of the picture.
- **The closing card has "Watch the dance again"**: the form that was decided on.
- **The way to go is marked** in every place: named on the slip, a ring on the floor, a paper arrow at the edge when the place is out of the picture.

The tables of scenes below keep the plan's own numbering and estimates. The words of a path are now about 1,500 to 1,560, not 1,400.

## 0. Before Herring: getting up off the floor

The chapter's frames are **981 to 1589**. The first of them, 981 to 1164, are the round `herring-rise` in the studio, before he shows her anything: five counts of 36.8 frames, hold down for two, up, down, up. Chapter one leaves her sitting beside Ambrose, and this is how the company got up. It ends in the lunge that Herring starts in, and Casimir goes straight on from there into `herring-warped`. The counts are in `../dance-score/mapping.md`, the code is `play/src/rise.js`. **Since 30 December the porters no longer dance in canon, the far side is learned on the square, and the watched dances are shorter: `watched-and-danced.md` is right where this file differs.** Everything below is about the rest, 1165 to 1589, whose numbers stay 1 to 13.

## 1. What the real frames say

Measured in `motion/motion.json`, frames 1165 to 1589: 425 frames, 14.2 s.

**Twelve and one more holds.** Thirteen counts of 32.7 frames fill the passage, and the last of them is the mapping's sixth move, 1556 to 1589. Twelve counts run from the first frame to 1555.

| Count | Frames | What the body does |
|---|---|---|
| 1 | 1165 to 1197 | out of the deep step, arms whipping overhead, turning |
| 2 | 1198 to 1229 | the turn ends, she stands, left forearm in front |
| 3 | 1230 to 1262 | sets off to the right |
| 4 | 1263 to 1294 | walking, a step to about half a count |
| 5 | 1295 to 1327 | walking |
| 6 | 1328 to 1359 | arrives, the feet close (left foot down at 1330, right at 1332) |
| 7 | 1360 to 1392 | up on both feet, the arms change places |
| 8 | 1393 to 1425 | down, bent forward, winding up |
| 9 | 1426 to 1457 | turns on the right foot with the left knee up, and drops low |
| 10 | 1458 to 1490 | the high kick (foot at 1.3 m, frame 1467), and the first step back |
| 11 | 1491 to 1522 | goes back to the left |
| 12 | 1523 to 1555 | the hop (in the air 1521 to 1528), a deep landing, folding |
| 13 | 1556 to 1589 | the lowest point of the fold is at 1557 to 1560. She comes up out of it and ends upright, looking back to the right, right arm out |

Three accents fall on the grid without help: the arrival on 6, the hop on 12, the bottom of the fold on 13. The others fall inside their counts. The steps of the walk are about 18 frames, so they drift up to a quarter of a count against it and are back together on 6. The end of the passage, 1589, is the mapping's choice; the dancer goes straight on into the next move. So the thirteen is a good reading, and a dancer's ear should confirm it.

Two things in the frames that nobody had written down, and the chapter stands on them:

- **Frame 1556 is a bow.** Folded forward, both arms wide. A dance that stops there ends in a bow. That is what Casimir's famous version does.
- **The way back is danced backwards.** From 1491 to 1589 she travels left and her body faces right, towards where she has been. On 13 she stands and is still looking there. So Herring is: you go over, you turn, you go home without taking your eyes off the place you left, and on the last count you look back for whoever is not there yet. It says what all of Inward says, about somebody who is late.

### How long a count is

A count is **three pulses of the music**, not two.

- At the dance's own speed it is 1.09 s. The score's three pulses are 1.2 s, so the two differ by a tenth.
- **While she learns**, the dance runs at 0.907 of its speed, a count is 1.2 s, and the score keeps its home speed of 150. Slower is right for learning.
- **From the first time the whole phrase is danced** (`herring`, in the square) and in everything watched, the dance runs at its own speed and the cue at 1.101 of its. In `score.js` every layer already carries its own pulse length (`pd`), so this is a `rate` on a cue.
- Counting it out: thirteen counts of three are 39 pulses, which is three rounds of the clarinet's thirteen. Casimir's squared version is three rounds of twelve, which is 36 pulses, which is twelve counts. Both fit, and neither had to be bent. The clarinet and the feet agree only at the very end.

The bible's six and seven also survives: six counts to arrive, seven to do everything else.

`bible.md` says "a dancer's count is two pulses" from Herring on. For Herring that line should be changed to three.

## 2. The crowd and the phrase

**Decision: the square is not dancing. It is where the dance came from, and it is the same shape.**

Forty people get off a tram and cross the square to the last one home. The driver shouts that it goes from where they were. All of them turn, nobody says go, and they hurry back, many of them backwards, looking for friends. Then they stand at the open doors and look back, because an old man with a cake box is still halfway over. That is over, turn, back, and look: the tracked phrase, done by people who want to go home. No crowd does the knee, the kick or the hop. Those are Casimir's, and hers.

Reasons:

- The tracked passage is one person crossing and coming back. Forty people doing it in unison in the street would be a musical, and forty people running in curves would be another dance.
- Chapter one already taught this way of finding things: Laying Out was found on the steps where it came from.
- It gives the thirteenth count a meaning that can be seen without a word: the tram waits.

On the stage many people do **one phrase**, starting three counts apart, each at their own place in depth. That is the canon the bible asks for, and the tracked take can be given to all of them. What is lost is the outline's running between each other, and the turn passing to whoever is on the edge.

The canon also explains the losing of the count. When everybody near her is on a different number, there is nothing to catch.

## 3. Scene by scene

Minutes are estimates by adding up, not timed. Reading is reckoned at 200 words a minute. Doing includes walking, watching, and one spoilt round in three.

| | Scene | Words | Reading | Doing |
|---|---|---|---|---|
| 1 | The studio | 280 | 1:25 | 2:10 |
| 2 | Behind the mirror | 105 | 0:30 | 1:00 |
| 3 | The studio again | 105 | 0:30 | 0:20 |
| 4 | The square | 220 | 1:05 | 3:00 |
| 5 | The bench | 290 | 1:25 | 0:25 |
| 6 | Sunday, the porters | 225 | 1:10 | 2:20 |
| 7 | The decision and the end | 195 | 1:00 | 1:15 |
| | **Whole** | **about 1,400** | **7:00** | **10:30** |

### 1. The studio, Tuesday evening

- **Place:** `vold-studio`, one flight up from the street, one wall of mirror. **There:** Casimir.
- **She does:** walks in along the mirror. Watches him dance to twelve (13 s). Answers aloud, or counts on her fingers. Learns the way across, counts 1 to 6. Walks to the store.
- **She comes out knowing:** the first two moves of the six; that he ends it in a bow; that he uses it in Shoal, the dance he is famous for; that EAR makes it one short of what she remembers.
- **Answers chapter one's end:** one clause depends on `laying_out`.

### 2. Behind the mirror

- **Place:** `vold-store`. The mirror is a window from here. **There:** nobody; Casimir, through the glass.
- **She does:** looks at two of three things (thirteen shirts, the poster, the envelope with her name). Watches him dance the end again alone (4 s), and this time he goes on to thirteen.
- **She comes out knowing:** he knows about the thirteenth count, and he cut it.

### 3. The studio again

- **She does:** gives him the shirt, asks why, and goes. The telephone rings. He leaves the mirror walking backwards, which is how the way back is danced; nobody points it out.
- **She comes out knowing:** he cut it because people clap at a bow.

### 4. The square

- **Place:** `tram-terminus`, night, wet stone. **There:** Casimir, forty people, a driver, an old man with a cake box.
- **She does:** runs over in the crowd. Runs back in it, backwards, and lets go of everything on thirteen. Then the crowd is seen to get on, and both trams go. On the empty square she learns the far side, counts 7 to 10, and dances all thirteen counts with Casimir at full speed.
- **She comes out knowing:** the whole section, and what its last count is for. Also that on that count seven people always had their backs to the place where she stood. The game says so once and draws no conclusion. (It is true of the frames: they end at the audience's left, facing right, and she waited at the left.)

### 5. The bench

- **She does:** asks him about opening night. Decides about the envelope: opens it, pockets it shut, or gives it back (`letter`).
- **She comes out knowing:** ninety seconds, he says, and nerves, because he told her a director was in row F. But what she answered was "That's nice", and then she asked after a sock. And the eighth pair was pointing the right way, so Ambrose is wrong about his own mistake.
- **Uses** `told` and `facing`.

### 6. Sunday, the porters

- **Place:** `weighhouse-stage`. **There:** Casimir, Pell, eight porters in socks; Wen, Mags and Oskar speak.
- **She does:** quotes Odile, or lets Wen read out what Casimir really did. Leads three porters to their starting marks. Dances in the middle of them and loses the count, whatever the player does. Is taken by the elbow and finishes with Oskar.
- **She comes out believing:** that this is what happened that night (`theory = "count"`). BREATH says it. EAR says only that it still had the count and couldn't say where she was, which leaves the wrong answer standing until chapter six.

### 7. The decision and the end

- **She does:** decides, with Casimir already giving orders. Watches the form chosen (15 to 28 s). Asks Pell about Noor. Then, alone on the stage, does the thirteenth count once more and looks the other way, at the curtain where she stood.
- **What carries the player on:** did she lose the count that night? Noor was next to her in the dark, and will know if she looked frightened. The curtain moves a little, as it did that night when she let go of it; KNEE says it is a draught.

### What was cut from the outline, and why

The dented roller (an optional look), the fishing net, the tram ride, and running the porters twice. His mother stays, because she turns out to have noticed the missing count.

## 4. The learning ladder

Six moves, two holds and two taps. The first two moves are one hold of five and the last three are one hold of four, as in chapter one, so the hands have less to remember than the feet.

| Move | Frames | Counts | First met | Who shows it | What the hands do |
|---|---|---|---|---|---|
| 1. The turn in | 1165 to 1229 | 1, 2 | studio | Casimir | hold **right** from 1 |
| 2. The long walk | 1230 to 1359 | 3 to 6 | studio | Casimir | the same hold; let go on 6 |
| 3. Up and down | 1360 to 1425 | 7, 8 | square, empty | Casimir | tap **Up**, tap **Down** |
| 4. The turn and the kick | 1426 to 1490 | 9, 10 | square, empty | Casimir | hold **left** from 9 |
| 5. The way back, backwards | 1491 to 1555 | 11, 12 | square | the crowd, then Casimir | the same hold (pressed on 11 when the round begins there); she goes left and keeps facing right; the hop comes by itself |
| 6. Up, and look back | 1556 to 1589 | 13 | seen through the glass; done in the square | Casimir when alone; the crowd | **nothing**. Hands off the keys for one count |

| Round | Where | What is asked | What is new in it |
|---|---|---|---|
| `herring-rise` | studio | getting up, its own 1 to 5 | the floor; two keys, one of them always held |
| `herring-across` | studio | 1 to 6 | moves 1 and 2, beside Casimir |
| `herring-over` | square | cross in the crowd | people; keeping their pace |
| `herring-back` | square | back in the crowd, and stop | moves 5 and 6; the middle; Casimir trying to get past |
| `herring-far-side` | square, empty | 7 to 10 | moves 3 and 4 |
| `herring` | square, empty | 1 to 13 | the first time it is one thing; full speed; no mirror |
| `herring-places` | stage | lead three porters to their marks | she is the one who places people; it shows what "three counts apart" looks like |
| `herring-middle` | stage | the phrase from the second mark | everybody near her is on another number; then it falls apart |
| `herring-elbow` | stage | 11 to 13 | a partner has her by the elbow; she comes back in at the end, not the start |

### The learning kind `phrase`

One bout plays a run of counts from one tracked clip. The clip is the figure: the player's keys drive it, they do not replace it.

- **Before it starts** she stands on the first frame. The first right key starts count one on the music's next group of three pulses. Nobody has to come in on a moving count.
- **The strip** shows the numbers of this round only, and under them the keys: a hold is one long bar, a tap is one key. A number is lit for its whole length. N hides the numbers. The words: turn in, walk, turn, kick, back, look.
- **Right** is the right key at any time within half a count either side. The clip runs on without a hitch.
- **Not pressed:** at the end of that half count the clip slows to a tenth and she hangs in the shape she is in while the music goes on. When the key comes, it goes on from the next group of three pulses. So being late costs a wait and never a restart.
- **Held too long** (6): she hangs there. A hold may be let go of while its last count is lit, as in chapter one, or on the number after it. **Let go early:** she stops in mid-stride and hangs. Either way somebody says so once (`off1` to `off3`).
- **13:** if anything is held, she stays down in the bow. That is his version, and he says so. As soon as everything is let go she comes up.
- **How sure:** the share of counts that did not hang. `herring` writes up to 0.7, `herring-elbow` up to 0.9.
- **It ends** after the round is done once, however many times she hung. Nothing is repeated. M dances it for her.
- `herring-across` and `herring-far-side`: Casimir does it a quarter of a count ahead, to be copied.
- `herring-middle`: counts 1 to 6 as learned. From 7 the numbers on the strip stop agreeing (each shows the number of the nearest porter), then go out; no key is wrong and none helps; the clip slows and stops at 1409, bent over. It ends by itself after about 15 s in all. Then the dance `count-lost`: she straightens and turns to look for somebody (walking and looking, no new clip) while the porters go on round her.
- `herring-elbow`: Oskar is the last to start, so his eleven comes ten counts after hers went by. He has her elbow. Hold left for two, and let go.

## 5. New for the hands: running in a crowd (`kind=flock`)

She is moved by the arrows as anywhere, and while the arrow is held she keeps the pace of the people round her: there is no key for running. The crowd is not an obstacle and not a score. It is a place to be in.

**The people.** 40 in all, about 25 in the picture at once. Each has a lane (depth, 6 to 8 lanes over 2.5 m), a wished speed, and a place in the crowd. Speeds 1.3 to 1.9 m/s. Each keeps 0.55 m from the one in front by slowing, and leans a little towards the middle of the crowd. They stay in their lanes, so nobody walks through anybody. She gets a lane too, and Up and Down change it.

**Close enough.** Count the people within 1.7 m of her. Two or more, with somebody on each side along the way they are going, is *in*. She is drawn painted and everyone near her is; the feet around her sound close; the clarinet locks. Fewer is *out*: the paint thins and the music drops notes, the same as an uncertain count.

**Too close.** Under 0.35 m for half a second, that person steps aside to the next lane and leaves a gap. The more she shoves, the emptier it is round her.

**In front.** If nobody is ahead of her for 2 s, the crowd takes its direction from her: if she turns, they turn. Nothing says so. Casimir says "That's mine. That's very good."

**`herring-over`, about 20 s.** The square is about 16 m wide. She begins at the edge of the crowd by the tram on the left. Casimir is ahead and drifts towards the shop window at the back. It ends when the crowd is over at the right-hand stop: they stand, go up on their toes to look for the tram (move 3, small), and the driver shouts.

**`herring-back`, about 20 s.** They turn, from one edge to the other within a second, each a tenth of a second after the neighbour who turned first. She is in the middle now. Holding left takes her left with her face to the right. About one in three of the crowd goes backwards too. Casimir tries to get to the front: he comes past in the next lane twice, and if she keeps beside him he gives up. Near the tram the count is called, 11 and 12, and all of them stop inside half a second. If she lets go with them, everyone within reach turns the head to the right with her on 13. If not, she runs into a back, and the hand on her back stops her.

**Nothing can be failed.** At 35 s either stretch ends wherever she is; the crowd takes her along. M runs it for her. Time *in* is kept for one thing only: how sure the clarinet is when `herring` begins.

**In the save:** which stretch, and that it is done. A stretch broken off begins again from its start.

**Cheapest first version:** everyone the flat figure, dark coats, on the walking cycle, drawn 12 times a second; twelve people instead of forty. If that is fun, dress it.

## 6. What is watched

| Dance id | Frames | Speed | Who | Seconds |
|---|---|---|---|---|
| `herring-warped` | 1165 to 1555, holding the last | own | Casimir | 13, and 1 held |
| `herring-alone` | 1472 to 1589 | own | Casimir, through the glass | 4, and 1 held |
| `count-lost` | porters 1165 to 1589; Berit stands and looks | own | Berit, Wen, Mags, Oskar | about 7, then until the page goes on |
| `herring-restored` | 1165 to 1589 | own | four starts, three counts apart: Wen's group, Oskar's, Casimir with two porters, then Mags's. Each group holds 13 until the last is up, so Casimir is looking back at Mags | 24 |
| `herring-left` | none | own | seven lamps: each comes on at the left, its light goes over in counts 3 to 6, stays, comes back in 11 and 12, and stays lit for 13 | 21 |
| `herring-remade` | 1165 to 1589 | two thirds, but 1515 to 1535 (the hop) at own speed | Casimir, Mags, Oskar, Wen, together; 13 is held for four counts | 21, and 6 held |
| `herring-last` | 1556 to 1589, turned half round | own | Berit | 1, held |

The passage needs 3.3 m of floor for the travel and 1 m more at each end.

In every one the dance has the tracked order and the tracked direction, over to the audience's right and back to the left, except `herring-last`, where she turns round on purpose.

## 7. The decision

Casimir assumes that he decides. Berit's sentence is the one the chapter was going towards: "It's not your dance. You're only the one who remembers it."

| | What happens | What it costs |
|---|---|---|
| **Restore** (`herring = "restore"`) | He dances it third of four, in the middle, to thirteen. The programme says where Shoal came from. | He has to say so in public. He has never been in the middle and doesn't know where to look. |
| **Leave** (`"leave"`) | A lamp for each of the seven goes over and comes back, in silence. | Shoal stays the only Herring there is. He is let off, and knows that she knows. |
| **Remake** (`"remake"`) | He makes it again at two thirds of the speed, for these bodies, and everybody has to stay in the last count. | It is his best work for years, and his name is on it again. |

The branches are 68, 74 and 74 words. None is said to be right.

## 8. What the finale gets

- `herring`: on the stage and in the music, the clarinet or its silence.
- `sure_herring`: how solid the remembered figures are.
- `letter`: read, taken, left. Used in chapter seven, when her own letter comes out of the bag.
- `theory = "count"`: what chapters three to six take away.
- `saw_shirt`: whether a thirteenth shirt can be named at his dressing-room door.
- Eight porters who can do one phrase of Inward, and Oskar's elbow.
- The way back is the part the Flood needs: played backwards, she goes over backwards and comes home facing forwards.
- For the player's hands: in chapter eight, "run on with the crowd as they pass the wing" is `herring-back` again, five seconds, with thirteen at the end of it.

## 9. For the engine: what `play/README.md` does not offer yet

**Chapters**
- Run `chapter2.ink` after `chapter1.ink` (`marking.ink`), and a `?from=` for `studio`, `square`, `porters` and `herring-decision`. `story/chapter2-alone.ink` stands in for chapter one's decisions.
- Two functions in chapter one have fixed names. Ask first for the chapter's own: `c02_bark_weighhouse_stage`, then `bark_weighhouse_stage`. `aim_now()` still answers for chapter one and returns nothing here.
- `# voice: EAR` on a choice, and its ink.

**Places** (`rooms.js`)
- `vold-studio`, with a **mirror**: whoever is in the room is drawn a second time inside the glass's outline, from behind, a tenth smaller and paler. A flat grey smear moving with them will do for a first version.
- `vold-store`: the back wall is a window, and Casimir is drawn in it at 0.7 of his size, under the glass's own tint.
- `tram-terminus`, 3000 wide: the view follows her; two trams are separate pieces that slide in and out.
- New spots: `store-door`, `studio-door`, `mirror`, `glass`, `thirteen-shirts`, `shoal-poster`, `letter`, `square-edge`, `square`, `wen`, `work-light` on the stage as a place for a choice.

**Learning kinds**
- `phrase`: section 4. The largest piece of work, and every later chapter can use it.
- `flock`: section 5.
- `place` with people: `laying-out-places` with a porter walking behind her in place of a pair in her hands. Marks 1, 7 and 10 are to be filled, 4 stays empty for her. Press space there once and they stay. The number asked for is lit. A press anywhere else is answered on the slip. Two more porters follow each of Mags and Oskar, and one follows Wen.

**Dances**
- The tracked clip on any figure from any frame to any frame, at a speed, starting late by so many counts: `remembered.js` does nearly all of it now.
- The eight ids in section 6. `try: herring` at the decision.
- The clip crosses a cut at 1302, where the place on the floor jumps 0.2 m. Move everything after it.

**Figures**
- Casimir now (grey clothes, silver hair, barefoot); Casimir at twenty-six is there already.
- Wen, Oskar (much the biggest), Mags, and five more, in hospital tunics and socks.
- The crowd: one figure, eight coats, four hats or hoods, three bags, and the walk forwards and backwards.
- The old man with a cake box. The driver is a voice only.

**Gestures** (`# act:`)
- `coat-off`, `out-backwards`, `phone-ring`, `phone-up`, `last-man`, `tram-goes`, `envelope-out`, `elbow`, `curtain-moves`; `sit` on the bench is new here as well.
- `# hold: grey-shirt`.

**Sound**
- A telephone buzzing on boards. Forty people's feet on wet stone, near and far. A tram arriving, standing with its doors open, leaving. Socks on boards. One curtain moving.

**Music**
- `shoal`, `learn-herring`, `herring-certain`, `count-lost` are in the score. `herring-remade` too; its thirteenth should be a silence of four counts.
- A `rate` for a cue (1.101), and counts of three pulses for Herring (`onCount`).
- `flock` turns the clarinet's certainty up and down as `setMemory` does now.

**The page**
- Lines in `how.js` for each of the eight bout ids, the key marks under the numbers, and "take your hands off the keys".
