# Request to the outside musician: the music of chapter three, Mooring, her half

The developer, 30 December: "We are going to create new music for chapter 3", and then: "Remember music from chapter 1 to all the way till end should be connected, they are one piece one way or the other". This is the request that went to Gemini (Neon XHigh) through the Antigravity command line, with a copy of the repository. It follows `design/gemini-music-request.md`, which is how Laying Out got its tune. Nothing is built into `score/` until the developer has heard the sketches and chosen.

## Request

You wrote the music of Laying Out for this game (`design/gemini-music/answer.md`; your second sketch is what the band plays in chapter one). Chapter three needs its music now. It is the third section of the piece, Mooring, and only its first half: the half that Noor Haddix danced.

What plays in the chapter today was never composed for it. It is one line cut out of the whole tune and given to a bass clarinet, a ship's horn made of three sawtooth waves, and a hum made the same way. Nobody has listened to the chapter.

### Read and hear first

- `design/chapter3/plan.md`: the chapter. Section 1 is the dance, measured count by count. Section 4 is how it is taught.
- `story/chapter3.ink`: the words. `story/bible.md`, the lines about Mooring, Noor and Piet, and the table of cues near its end.
- `score/README.md` and `score/HANDOFF.md`: the band, the clock, the cues, and how to render and measure.
- `design/gemini-music/answer.md` and `design/review/sound-gemini.md`: what you wrote, and what you heard in chapters one and two.
- Render what the chapter plays now and listen to it before you write a note: `learn-mooring-noor`, `mooring-noor-certain`, `mooring-noor-remade`, `table-tap`, and for comparison `laying-out-certain` and `herring-certain` (`score/tools/render.cjs`, `jobs.json`; the `six_` jobs are the later sections). `score/preview/4-mooring-two-together.mp3` is the two halves together as they stand.

### The dance the music is for

Twenty-four counts in eight threes, 19.2 seconds, frames 1590 to 2182 (the table in `plan.md`, section 1). In words, one to a count:

| Three | Counts | What she does |
|---|---|---|
| 1 | 1 to 3 | reach, kick, turn |
| 2 | 4 to 6 | step, spring, a long step out into a lunge |
| 3 | 7 to 9 | **the lean:** nearly still for the whole of 7, held by one wrist. On 8 the hand is gone. She stays. |
| 4 | 10 to 12 | a leg rises behind her, she is up on one foot, the foot comes down and a spin begins |
| 5 | 13 to 15 | **the first fall:** spins, drops into a deep lunge, both hands go down |
| 6 | 16 to 18 | on her hands, a leg up behind, over her own arm, and she springs up |
| 7 | 19 to 21 | **the second fall:** spins again, goes down lower |
| 8 | 22 to 24 | over the arm again, a knee on the floor, and up to a bent stand with both arms high |

What the chapter says with it: Mooring is a dance for two, and this is one half danced alone. The lean, which everybody remembers as the whole of it, is one count of twenty-four. Noor thinks that after it she waits for fourteen counts; in the body she falls down twice and gets up twice, and nobody helps. The place is a container quay at night, under a crane, with a rope.

### What cannot change

- **It is one piece.** The developer: "music from chapter 1 to all the way till end should be connected, they are one piece one way or the other". Laying Out, Herring, the two halves of Mooring, Ebb, Reeds, the Holding and the solo at the end are sections of one work, and the player gets it back a section at a time. Somebody who has played chapters one and two must hear in chapter three that the same piece is going on, and what you write now must leave the sections after it something to take up. How it is bound is yours: the chords, a note that stays, the pulse, a figure or a turn of the tune that comes back changed, the way one section's end is the next one's beginning. But it has to be something a listener hears, and not only something that is true on paper.
- **The clock.** 150 pulses a minute. A dancer's count is two pulses, 0.8 s. The whole half is 48 pulses. While she learns it the music goes at three quarters of that speed (a count of 1.067 s); the notes keep their pitch.
- **No introduction.** The dance's count 1 is the cue's first pulse.
- **It goes round, and it ends.** In the learning rounds the 48 pulses repeat for as long as she takes, so the last pulse must lead back to the first. On the stage it is played once and stops at 24, with her standing, both arms high.
- **Noor's instrument is the bass clarinet, and she counts in threes.** In the bible: "The bass clarinet has the threes, long on one." Piet's is the viola, in fours; the two lines meet every twelve pulses. His half is chapter four. Hers alone is meant to sound like half of something: it leaves room where another line should answer, and when the viola arrives in a later chapter the gaps turn out to fit. Write her half so that his can still be written against it. His line as it stands is in `score/README.md` ("The other six"); say whether yours still goes with it, and if not, what his would have to become.
- **The band's sounds.** The instruments are the ones your second sketch made: marimba, first organ, bass clarinet, clarinet, viola, a wordless voice, a second organ (`score/samples/make-band.py` makes each note). By chapter three the player has recovered Laying Out and Herring, so the marimba, the first organ and the clarinet may be there, quietly. Who plays beside the bass clarinet, and how little, is yours to decide; the bible gives Noor's half "bass clarinet and up to one other".
- **The knuckles.** In the crane's cab Noor knocks her line on a window frame without knowing it (`table-tap`), and Berit's fingers dance the falls to it. So the rhythm of her line, with no pitch at all, must be a thing a hand can knock and a player can know again when the bass clarinet plays it.
- **It must be original.** Do not quote or imitate any existing piece, and do not name or lean on any composer, band or style. If a line you write reminds you of something that exists, change it and say so.

### What may change

- **The four chords.** Until now Am9, Fmaj7, D6/9 and G6/9 lie under everything, twelve pulses each in Mooring, and all seven sections end to end make one tune of 625 pulses over which the solo's single note A can stand still (`score/README.md`, "The tune and the chords"). Two of your versions keep that. One may leave it, if you think Mooring needs a harmony of its own: then it must be bound to the rest of the piece in another way that is heard, and you say which, and what becomes of the whole tune and of the solo's A. No version may stand apart from the rest.
- **Noor's phrase of the tune** as it stands (E4 3, G4 3, A4 6 | G4 6, E4 6 | F sharp 4 3, D4 3, A3 3, B3 3 | B3 3, G4 6, B4 3) was cut to fit and nobody chose it by ear. Keep it, bend it or replace it.

### Give me five things

1. **What you hear now.** Plainly: what the chapter's present music does and fails to do, against the dance above.

2. **Mooring, her half, in two or three versions that really differ** (in what leads, how much is left out, where the weight falls, how the falls are met), not three dressings of one idea. For each, so that it can be typed into code:
   - the bass clarinet's line, pulse by pulse over the 48, notes as names with octave numbers and lengths in pulses, in a table, with the count of the dance beside it;
   - whatever else plays, the same way;
   - the rhythm the knuckles knock;
   - how the 48th pulse goes back to the first, and how the last one ends on the stage;
   - what the music does at 7 and 8 (the lean, and the hand going), and at the two falls;
   - how it is bound to Laying Out and to Herring, and what it hands on to Piet's half and the sections after it, note by note where you can;
   - how the remade version differs. In the chapter Noor dances it on a rope tied to a bollard, and from count 9 to count 18 the dance goes at two thirds of its speed (23 s in all). Either write a cue that takes those ten counts slower, or say that the dance should keep the music's time and why.
   - what goes first as memory fails (the learning cue comes apart as `setMemory` rises: which notes may be lost, and which never).

3. **A sketch of each version as sound**, all laid out the same way so that they can be compared by ear: the knuckles alone; then the whole half at full speed twice through without a break, so the join is heard; then once more with its ending; then the first two threes at the learning speed. Use the band's own notes (`make-band.py`), the room and the levels of your Laying Out sketch. About a minute each. And for each version a second file, the piece so far: Laying Out's phrase of the tune, Herring's, and then your Mooring, end to end without a break as they come in the whole tune (44, 52 and 48 pulses, all at 150 a minute), so that the developer can hear whether it is one piece. Keep the programs that render them.

4. **The two sounds that are not music.** A ship's horn, near, heard once on the quay ("A ship sounds its horn, and Noor is already on the ladder"). And Berit humming on the way home, four seconds, no words, under her breath: it is the solo's count, one, one two, one two three, and it must not be the tune. Say what each should be (pitch, length, how it is made, whether the horn's note has anything to do with the music), and put both in the sketches' folder as short files.

5. **Which version you would put in the game,** and what it asks of `score/score.js`: new notes or lengths from `make-band.py`, a new kind of cue, anything the engine cannot do yet.

Check before you answer, and show the check: every table adds up to 48 pulses with no gaps; every note belongs to the chord named beside it, or you say why it does not; her line against Piet's makes no seconds, sevenths or tritones where they sound together; no sketch clips; each is within 2 dB of the loudness of `laying-out-certain`.

Everything else is yours.

## Round two: a new colour

After the first round's three versions went out (all on the band's instruments as they stood), the developer: "can we change some instrument, of course music have to harmonious, but the same instrument all the time is not the way as well".

So two things under "What cannot change" were loosened in a second message to the same conversation: the band's sounds, and Noor's line belonging to the bass clarinet. By the end of chapter two the player has heard the marimba, the first organ, the bass clarinet and the clarinet, and in Laying Out the viola and the voice too, so a third chapter on the same band sounds like more of the same. Asked for:

- three more versions, D, E and F, each bringing a colour that chapters one and two have not used: in at least one the new instrument carries Noor's line, in at least one the bass clarinet keeps it and the new instrument stands beside it;
- each new instrument built by Gemini in its sketch program in the manner of its band (nothing from outside), heard alone before it is written for, with a short file of it alone and an honest word on how near it came to the instrument;
- still one piece: the same tuning, room and consonance, and an instrument a small pit band could have had, nothing electronic;
- one table of the colours of the whole piece, section by section, so that no chapter sounds like the one before it. Chapters one and two are built and chosen and are not to be redesigned;
- the same sketches, laid out the same way, and the same checks.

## Round three: the piano

The developer: "French horn is pretty cool, but why not piano ?". One more version, G, asked of the same conversation: the piano carries Noor's line, starting from D's notes so that the colour is compared and not the tune; the sound built from the game's recorded upright (`score/samples/piano-*.mp3`) and not synthesised; what a dying note does to the lean, to count 8 and to the falls; and Gemini's view, not its decision, on what a piano here does to the story, where the piano is Ruth's and not the band's.

## What comes back

Filed in `design/chapter3/music/`: the answer as it came, the sketches, the programs that render them, and what was checked from here.
