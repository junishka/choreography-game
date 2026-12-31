# Request to the outside musician: the music of chapter four, Mooring, his half

The developer, 31 December, asked whether to start chapter four's music: "Let's do that". This is the request that went to Gemini (Neon XHigh) through the Antigravity command line, in the conversation that wrote chapter three's music, with a copy of the repository. It follows `design/chapter3/music-request.md`. Nothing is built into `score/` until the developer has heard the sketches and chosen.

Three things the developer has said that every version must keep:

- "Remember music from chapter 1 to all the way till end should be connected, they are one piece one way or the other".
- "can we change some instrument, of course music have to harmonious, but the same instrument all the time is not the way as well". Each chapter brings a colour of its own.
- A remade section is a variation with a tune of its own, not the same tune turned down or slowed.

## Request

You wrote Laying Out, and Noor's half of Mooring. Your version D is in the game: a French horn has her line, the first organ stands under it as sparse posts, and in the run from the top the piece now plays without a break from Laying Out through Herring to the end of her half (`top-mooring-noor`). Chapter four needs the other half now: the one Piet Sorley danced.

What plays in the chapter today was never composed for it. The viola has twelve notes of four pulses each, cut out of the whole tune, over Laying Out's organ and bass clarinet; `mooring-together` lays that line over the whole of Noor's 48 pulses, though she does not dance in his half; the remade cue is the same line with more notes; and all of it is 48 pulses long under a dance of 36. Nobody has listened to it.

### Read and hear first

- `design/chapter4/plan.md`: the chapter. Section 1 is the dance, measured; 2 is Noor's foot; 5 and 6 are how it is taught; 7 and 8 are the forms on the stage; 11 ends with what the music is asked for.
- `story/chapter4.ink`: the words. `story/bible.md`, the lines about Mooring, Piet and Noor.
- `score/README.md` and `score/HANDOFF.md`: the band as it is now, the clock, the stretches, waiting and going on.
- `design/chapter3/music/`: your own three rounds, and `engine/` for how D was built in.
- `now4/` beside the repository: what chapter four plays today, rendered as the game asks for it (`learn-first-four-slow`, `learn-whole-half-full-speed`, `stage-piet-certain`, `stage-together`, `stage-piet-remade`), and two things to hold yours against: `ref-noor-certain` (her half on the stage) and `ref-from-the-top-to-the-end-of-her-half` (67 s: everything the player has got back before his half begins). Listen to all of them before you write a note.

### The dance the music is for

Sixteen counts in four fours, 12.6 s, frames 2183 to 2561, and two counts before them that the film does not have. In those two, Noor has got up from her second fall and puts her bare foot down flat on the floor. Piet, sitting with his arms round his head, hears it, counts two, and goes. So the music is **36 pulses, 14.4 s: three rounds of twelve**, and its first pulse is her foot.

Her foot comes down on every fourth count of her own: pulses 1, 9, 17, 25 and 33. His fours begin two counts after a foot: pulses 5, 13, 21 and 29. There is one exception and it is the chapter: he **lands** with her foot, on pulse 25, the first pulse of the third twelve.

| Pulses | Her count | His count | The word | What the body does |
|---|---|---|---|---|
| 1 to 4 | 1, 2 | | (foot, two) | her foot; he is folded and still, listening |
| 5, 6 | 3 | 1 | sit | from both arms up, straight down to sitting |
| 7, 8 | 4 | 2 | bow | bows |
| 9, 10 | 5, **foot** | 3 | arm | one arm |
| 11, 12 | 6 | 4 | fold | arms round his head. He cannot see. He can hear |
| 13, 14 | 7 | 5 | hands | tips on to his hands (the first pulse of the second twelve) |
| 15, 16 | 8 | 6 | up | up through one knee, standing |
| 17, 18 | 9, **foot** | 7 | run | runs, with a half turn |
| 19, 20 | 10 | 8 | run | runs |
| 21, 22 | 11 | 9 | low | gets low |
| 23, 24 | 12 | 10 | jump | leaves the floor |
| 25, 26 | 13, **foot** | 11 | **land** | down on one leg, folded over, exactly with her foot (the first pulse of the third twelve) |
| 27, 28 | 14 | 12 | on | unrolls and walks on |
| 29, 30 | 15 | 13 | arms | both arms fly up |
| 31, 32 | 16 | 14 | leg | a leg flicks behind; he starts back towards her |
| 33, 34 | 17, **foot** | 15 | spin | turning |
| 35, 36 | 18 | 16 | spin | two turns and more, and he stops on one leg with his right hand out behind him |

What the chapter says with it. For twenty years Piet has believed that he landed two counts late and ruined the night. He was counting from himself. On Noor's count he lands on thirteen, which is a strong count in his fours and in her threes, and exactly where he should. He apologises in the middle of his own dance for being right. And he had forgotten how it ends: he comes back to her and puts his hand out behind him, where somebody could take it.

At the end, in the form the player chose: Noor has him by the wrist; or his hand is out and nobody takes it; or (remade) he went when a rope fell slack, from the far side of the stage, and she cannot reach him.

### What the game asks of the cues

- **`learn-mooring-piet`**, for the rounds. It goes round for as long as she takes, so pulse 36 must lead back to pulse 1, and it must be able to start at any of his fours and at the foot before one (`from`). The rounds: his 1 to 4 (a classroom, Piet beside her, counted in for four counts); 7 to 12 (the school hall: the run, the leap, the landing with Noor's foot); 13 to 16 (begins from Noor's foot and two counts of nothing); and all sixteen at full speed from her first foot. The first three go at three quarters of the speed (a count of 1.067 s) and the notes keep their pitch. It comes apart as `setMemory` rises. Round two, his 5 to 8, is learned off a boy jumping on a plank, in the dark of his own arms, and has no music today: say whether it should.
- **`mooring-piet-certain`**: his half alone on the stage, once, 36 pulses and an ending. Played when Noor's half was left (no foot at all: he listens for it all the same, counts two and goes; nobody takes his hand) and when hers was remade (her rope falls in place of the foot; she walks in and takes his wrist).
- **`mooring-together`**: the same with Noor there. Her foot, and at the end her hand round his wrist. What the horn does in his half is yours to write. She is a post here, not a dancer: a foot every eight pulses. `plan.md`: "The landing is on 25, where the viola and the French horn meet: let it be heard that they do."
- **`mooring-piet-remade`**: on the stage, once. The dance goes at its own speed to his count 12 and at two thirds of it from 13 to 16 (pulses 29 to 36 take 4.8 s instead of 3.2; about 16 s in all, and his hand is empty at the end). By the developer's rule it is a variation with a tune of its own, and it must sound made again, not turned down.
- **The run from the top.** In chapter four the player dances everything so far in one run. The music stops today at the end of Noor's half and his is danced in silence, because the score has no stretch for it. It needs one (`mooring-piet`, two counts of rest and sixteen of dance, with the waits that the other stretches have) and a cue `top-mooring-piet`. So your pulse 1 is heard straight after the last pulse of her half, where she stands with both arms high: say how that join goes.
- **No introduction** in any of them. Pulse 1 is the foot.

### What cannot change

- **It is one piece**, and by now the player knows three sections of it. His half must be heard to belong to hers above all: it is the same dance. How it is bound is yours, but it has to be something a listener hears.
- **The clock.** 150 pulses a minute; a count is two pulses, 0.8 s.
- **The horn is Noor's.** The piano is Ruth's and is not in the band.
- **A new colour.** By chapter four the player has heard the marimba, the first organ, the clarinet, the bass clarinet and the French horn at the front, the viola and the voice in short entries (Laying Out, Herring), and a piano on a tape. The bible gives Piet the viola. It has never led. Every version must bring something to the ear that chapters one to three did not have, and the versions should differ in what that is. In at least one the viola has his line. In at least one a new instrument is there, beside the viola or with his line; if it takes his line, say what the story loses. A new instrument must be one that a pit band of seven players could have had, with one of them doubling (as the reed player doubles now); nothing electronic; built by your own program in the manner of the band (`score/samples/make-band.py`), nothing from outside, and heard alone before you write for it. The school is in the story (a classroom of ten-year-olds, chime bars that a child plays his line on in `exercise-book`, a hall with wall bars), if that is any use to you.
- **The viola itself.** Hear the band's viola alone, at the front, before you trust it with a whole section: `instrument-viola.mp3`, and an honest word on whether it holds as a solo voice or needs remaking.
- **The whole tune.** The seven sections end to end are 312 pulses, and twice round and one more is 625: four minutes ten, which is a fact of the story. His phrase there is 48 pulses. This chapter's music is 36. Say what becomes of the other twelve and keep the 625.
- **It must be original.** Do not quote or imitate any existing piece, and do not name or lean on any composer, band or style. If a line you write reminds you of something that exists, change it and say so.

### What may change

- **His line as it stands** (C5 4, D5 4, E5 4 | E5 4, C5 4, A4 4 | D5 4, F sharp 5 4, E5 4 | D5 4, E5 4, G5 4) was cut to fit and nobody chose it. Keep it, bend it or replace it. It was written in fours of pulses; his fours in the dance are fours of counts, eight pulses, beginning on pulses 5, 13, 21 and 29.
- **What stands under him.** In her half it is the organ's posts. In his it need not be.
- **The four chords** (Am9, Fmaj7, D6/9, G6/9, twelve pulses each in Mooring). Thirty-six pulses are three of them, and the dance ends with a hand held out. Keep them or not, on the terms of chapter three's request: no version may stand apart from the rest.

### Give me six things

1. **What you hear now**, plainly: what the five recordings in `now4/` do and fail to do against the dance above.

2. **His half in three versions that really differ** (in what leads, how much is left out, where the weight falls, what the foot is to the music, how the landing is met), not three dressings of one idea. For each, so that it can be typed into code:
   - the leading line, pulse by pulse over the 36, notes as names with octave numbers and lengths in pulses, in a table with his count and her foot beside it;
   - whatever else plays, the same way;
   - the horn's part in `mooring-together`, and what is different at the end when a hand takes his wrist and when none does;
   - what the music does on pulses 1 to 4 (the foot and two counts of listening), at 11 and 12 (folded, hearing), at 23 to 26 (in the air, and the landing with her foot), and on the last two pulses;
   - how pulse 36 goes back to pulse 1, and how it ends on the stage;
   - how it follows the last pulse of her half in the run from the top, and what it hands on to Ebb;
   - the remade form: its own tune, and the last eight pulses at two thirds speed;
   - what goes first as memory fails, and what never goes.

3. **A sketch of each version as sound**, all laid out alike so that they can be compared by ear (`mooring-piet-P.mp3`, `-Q`, `-R`):

   | From | What |
   |---|---|
   | 0:00 | his half alone as on the stage, with its ending |
   | 0:20 | the same with Noor: her foot, the horn, the wrist |
   | 0:40 | twice round without a break, as in the learning rounds, so the join is heard |
   | 1:12 | pulses 1 to 12 at the learning speed |

   For each version also `mooring-piet-remade-P.mp3` (the remade form as on the stage), and `piece-so-far-4-P.mp3`: `now4/ref-from-the-top-to-the-end-of-her-half` as it is, and then your half straight on without a break, in the same room and at the same level, with its ending. Use the band's own notes, the room and the levels of the game's band. Keep the programs that render them.

4. **Each new instrument alone** (`instrument-<name>.mp3`: single notes across its range, then a phrase), with an honest word on how near it came.

5. **The foot.** A bare foot put down flat on a hall floor, which has to be told from every other footstep and be heard over the music. The game makes it today outside the score, from filtered noise and a falling sine (128 to 54 Hz, 0.22 s). Say what it should be against your music (level, length, whether it has a pitch and whether that pitch has anything to do with the piece), and what the falling rope is that takes its place in the remade forms. Put both in the sketches' folder as short files, and use them in the sketches.

6. **Which version you would put in the game**, a table of the colours of the whole piece as it now stands and as you would carry it on (chapters one to three are built and chosen), and what your choice asks of `score/score.js` and of the game's own files: new notes from `make-band.py`, the stretch, the `from` the rounds must ask for now that the cue is 36 pulses and begins with the foot, anything the engine cannot do yet.

Check before you answer, and show the check: every table adds up to 36 pulses with no gaps; every note belongs to the chord named beside it, or you say why it does not; the leading line against the horn makes no seconds, sevenths or tritones where they sound together; no sketch clips; each is within 2 dB of the loudness of `ref-noor-certain`.

Everything else is yours.

## Round two: the pulse and the figure

The developer heard P, Q and R and said that P and Q sound good, but more like music for a film than like this piece. (Their words named a film composer on one side and a minimalist one on the other; no real names are kept in this repository.)

Counted in the notes from here, the ear is right. In the run from the top as the game plays it, Laying Out has a new note on 62 of its 68 pulses and Herring on 36 of 38; P and Q have one on 22 of 36. His line in both is a tune that goes somewhere new in every twelve, and no figure comes back. And the music acts the dance out: the floor taken away for the leap, a low hit on the landing, a silence for the fold. The first request asked for exactly that, pulse by pulse, so the fault began there.

So a second message went to the same conversation, asking for two more versions, S (P's colour: viola and chime bars) and T (Q's: viola and plucked cello), written as `design/gemini-music-request.md` says the piece is written: "a steady pulse, short repeating figures, patterns that grow by adding on", and still with something to sing.

- The pulse does not stop: a new note somewhere on nearly every pulse, through the leap, the landing and the fold.
- His line is a short figure that repeats and changes a little at a time, in audible fours, and can be hummed.
- The music does not act the dance out. Pulse 25 is the landing because patterns of different lengths come round together there: his fours, her threes, the twelve, her foot every eight.
- The listening, the fold and the end are marked by where the pattern has got to, not by a gesture.
- The horn in `together` has a figure of its own length that runs against his and meets it on 25. The end with a hand and without differ in the same manner.
- The remade form is a figure of its own in the same manner, the last eight pulses at two thirds.
- S and T differ in how the pattern is built, not only in colour.
- Three short answers: how a half with the pulse back in it follows Noor's (24 of 47 pulses) in the run from the top; whether this manner serves the chapter worse in any way; which it would choose.

P, Q and R stay as they are beside the new ones.

## What comes back

Filed in `design/chapter4/music/`: the answer as it came, the sketches, the programs that render them, and what was checked from here.
