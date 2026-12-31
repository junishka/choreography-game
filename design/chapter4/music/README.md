# Chapter four's music: Gemini's two rounds

**Chosen, 31 December: version T.** The developer heard P, Q, S and T: "T sounds great to me". T is being built into `score/` and its tune checked against existing music; until that is on main the game still plays what it played.

The answer to [`../music-request.md`](../music-request.md), from Gemini (Neon XHigh) through the Antigravity command line, 31 December, in the conversation that wrote chapter three's music. It had a copy of the repository, what chapter four plays today rendered as the game asks for it, and the game's own renderer. It listened to those and to its own sketches. Nothing here is built into the game: **the developer chooses a version by ear first**, as with Laying Out and with Noor's half.

## Files

- `gemini-answer-2.md` and the files ending `-S` and `-T`: the second round, below ("Round two").
- `gemini-answer.md`: the first round's answer as it came. Every table, what each version asks of `score/score.js` and of the game's files, its own checks, what it listened to and what it did not do. Paths in it beginning `out4/`, `now4/` and `repo/` point into a scratch folder: `out4/` is this folder, `repo/` the repository.
- `versions.json`: the exact notes of the three versions in five forms each (`alone`, `loop`, `together_wrist`, `together_empty`, `remade`). The sketches are rendered from this file.
- `sketch/mooring-piet-P.mp3`, `-Q`, `-R`: each version, 81.5 s, all laid out alike (below).
- `sketch/mooring-piet-remade-P.mp3`, `-Q`, `-R`: the remade form as on the stage, 19.5 s.
- `sketch/piece-so-far-4-P.mp3`, `-Q`, `-R`: the game's run from the top as it plays now, and then this version of his half straight on, 85.9 s.
- `sketch/instrument-viola.mp3` (the band's viola as it is), `instrument-viola-remade.mp3`, `instrument-chime-bars.mp3`, `instrument-pizz-cello.mp3`, `instrument-guitar.mp3`: each sound alone, single notes and then a phrase.
- `sketch/foot.mp3`, `sketch/rope.mp3`: Noor's bare foot, and the rope that falls in its place in the remade forms.
- `sketch/instruments4.py`, `render_instruments4.py`, `render_mooring4.py`: the programs (python with numpy and scipy, and ffmpeg), run from inside `sketch/`. They use the band's note makers from `design/gemini-music/sketch/render_laying_out_v2.py`.
- `check.py`: Gemini's checks. `measured-from-the-mac/`: the two programs these notes were checked with from here.
- `jobs-what-plays-now.json`: the render jobs for what the chapter plays today and for the two references. The piece-so-far sketches and `check.py` want two of those renders (`ref-from-the-top-to-the-end-of-her-half.f32`, 25 MB, and `ref-noor-certain.f32`), which are not filed: make them with `score/tools/render.cjs` and name them in `REF_TOP_F32` and `REF_NOOR_F32`.

## How to listen

**Each version** (`mooring-piet-*.mp3`):

| From | What |
|---|---|
| 0:00 | his half alone as on the stage, no foot (Noor's half was left), his hand out at the end and nobody takes it |
| 0:20 | the same with Noor: her foot on pulses 1, 9, 17, 25 and 33, the horn, and her hand round his wrist at the end |
| 0:40 | twice round without a break, as in the learning rounds; the join is at 0:54.4 |
| 1:12 | the foot, two counts, and his first four at the learning speed |

In each pass: her foot at 0, he sits at 1.6 s, folds at 4.0 s, leaves the floor at 8.8 s and lands with her foot at 9.6 s; the last turn ends at 14.4 s.

**The piece so far** (`piece-so-far-4-*.mp3`): Laying Out from 0:00, the getting up and Herring from 0:17.6, Noor's half from 0:47.7, **his half from 1:06.9**.

**The remade form** (`mooring-piet-remade-*.mp3`): the rope falls at 0:00; from 11.2 s (his count 13) the last four counts go at two thirds of the speed; it ends at 16 s with his hand empty.

## The three versions

All three are 36 pulses from Noor's foot, with no introduction, and his line comes in on pulse 5, where he sits. All three use a solo viola that Gemini made anew for this (see below).

- **P, "Red and Blue Squares".** The viola has his line (A3 to E5). **Chime bars** on wooden boxes answer in its gaps: the classroom's own instrument, the one a child plays his line on in the story. Three chords, twelve pulses each (Am9, Fmaj7, D6/9); the fourth is held back, because the dance stops with his hand held out. One chime bar rings through the two counts of listening. At the landing the viola comes down a fifth on to A4 and the chime strikes D5; with Noor there, her horn has D4 under them.
- **Q, "The Weight of the Floor".** The viola has his line, lower and darker (F3 to B4). A **cello plucked with the thumb** is the floor under him: it stops when he folds, it is gone for the two pulses he is in the air, and it comes back on its lowest D exactly at the landing, with her foot and her horn. All four chords, the last two six pulses each. Two pulses with nothing at all after her first foot. **Gemini would put this one in the game.**
- **R, "Hands Behind His Back".** A **nylon-string guitar** has his line, with its own thumb for a bass, and the viola only breathes at three places (the fold, one foot, the landing). Three chords, leaving out the second. Gemini's own word on what the story loses: the viola is Piet's chair in the band of seven and would then never lead anywhere in the game, and the bible, `score/README.md` and `score.js` would have to say that the viola player puts the bow down for a guitar.

**The end, with and without a hand.** Alone, everything but his last rising two notes stops, and the top note hangs. With her hand on his wrist, the horn comes down under it and holds (P: A3 under his E5. Q: G3, with the cello's G2. R: G4, with the viola and the guitar's bass).

**The remade forms** have tunes of their own: by my count the remade line has the same pitch as the plain one on 1 of 32 sounding pulses in P, 4 of 31 in Q and 3 of 31 in R.

**The whole tune's 625 pulses**, where his phrase is 48 and this music is 36. P: the missing twelve are the fourth chord, a quiet twelve with the wrist held, before Ebb. Q: the last two chords go back from six pulses each to twelve. R: the second chord comes back as twelve pulses in which the horn recalls her lean while he stays folded.

**Gemini's order:** Q, then P, then R.

## The viola, the new instruments, the foot

- **The band's viola does not hold as a solo voice**, by Gemini's ear (`instrument-viola.mp3`): its slow swell swallows notes of one and two pulses, two slightly detuned oscillators make it sound like a section, and it thins above E5. It built a single player's viola with a quick bow attack (`instrument-viola-remade.mp3`) and all three versions use it. Its own word: much nearer, and still short of a real bow on long notes above D5; Q stays under that.
- **Chime bars:** "very close", the strongest of the new sounds. **Plucked cello:** "very close" in the range Q uses; a first attempt sounded like a bass guitar and was thrown away. **Guitar:** "close"; the lowest open string still sounds a little uniform.
- **Each of the three could sit in a pit band of seven** with one player doubling: the percussionist on chime bars, the viola player or a string double on the cello, the viola player on the guitar.
- **The foot** today (`play/src/chapter4-people.js`, `noise4`) is a falling sine with noise, sent straight to the loudspeakers. Gemini hears it as a small drum, and outside the band's room. Its `foot.mp3` has no pitch at all on purpose (two flat slaps of skin on varnished wood 5 ms apart and a damped thud of boards, in the band's room). `rope.mp3` is softer and longer: seven uneven falls of coils over half a second and a dry slither.
- **Round two**, learned off the boy's plank in the dark of his own arms: Gemini would keep it without music, so that the viola coming back in the hall is felt.

## What Gemini found in the music the chapter plays now

- **`mooring-piet-certain` has 9.6 s of Laying Out's organ and bass clarinet before the viola plays a note**, under a dance in which he has landed by then. Seen from here in the notes of the render, with one correction to its words: the viola is not silent in that time, it plays a low figure with the organ; the first note of his line, C5, comes at 9.67 s.
- **`mooring-together` is Noor's whole 48-pulse horn line over his**, with nothing else, 3.8 dB louder than her own half on the stage (its measure), though she stands still in his half.
- **The remade cue is the same line thickened**, at full speed to the end, with no rope.
- **The learning cue goes round in 48 pulses under a dance of 36**, and the whole-half round asks for `from: 44`, which is a place in the old 48.

## Checked from here

- **The notes** (`measured-from-the-mac/chk4.py`, written apart from Gemini's check): in all three versions and all five forms, every instrument's notes lie inside the 36 pulses without overlapping; every note belongs to the chord named under it (chords as in `score/README.md`); the leading line against the horn, and every pair of instruments, makes no second, seventh or tritone on any pulse where both are written to sound; the lead comes in on pulse 5 in every form; the plain, loop and together forms have the same leading line.
- **The recordings** (`measured-from-the-mac/aud4.py`): 81.5, 19.5 and 85.9 s; -20.8 to -21.1 LUFS, against -21.5 for Noor's half on the stage by the same measure; no sample over 0.45. At the landing the pitches that should sound are the strongest (P: A4, D5 and, with Noor, D4. Q: F sharp 4, D2 and, with Noor, D4. R: G in three octaves with B4 and D). On the last pulse the top note is alone when alone, and has the horn's note under it with Noor. The learning speed keeps the pitch. In the remade files the slow stretch begins at 11.2 s and the last note is the table's. In the piece-so-far files the first 66.8 s are the reference itself (the difference is 33 dB under it, an mp3 made twice) and his half comes in at the level of hers, within 0.1 dB.
- **The programs** give all sixteen recordings again from where they are filed, byte for byte (three lines added from here so that they find their files, marked in the code).
- No real composer, player, piece or style is named in any file here.

**Where the measure does not bear out the words:**

- Q's "complete silence in every instrument" on pulse 12 is the notes stopping: the level there is 4 dB under the pulse before, because the room and the plucked notes ring on. The two pulses in the air are 6 dB under the landing. Whether that reads as the floor going is for the ear.
- **In R the foot does not stand out by measure.** Between 2.5 and 7 kHz the guitar's own plucks are as strong as the foot (within 3 dB), where in Q the foot is 6 to 13 dB over everything else at its five places. The request asks for a foot that is told from everything else.
- In R the guitar's low A has a fifth partial (a C sharp) as strong as its fundamental at the learning speed, under music in A minor. Worth an ear at 1:12.

## Round two: S and T, the pulse and the figure

The developer heard P, Q and R and said that P and Q sound good, but more like music for a film than like this piece. Counted in the notes they were right, and the first request had asked for it (`../music-request.md`, "Round two"): P and Q have a new note on 22 of 36 pulses where Laying Out has one on 62 of 68, no figure comes back, and the music acts the dance out. So the same conversation was asked for the same two colours written as the piece is written. The answer is `gemini-answer-2.md`. P, Q and R are unchanged beside them (the notes, and all sixteen recordings byte for byte).

- **S, "Additive Cell: Three Against Four".** P's colour. The chime bars tick a figure of three pulses without stopping (high, low, middle), and one note of it moves at each change of chord. The viola has a cell of four pulses that grows by adding on: one held note, then two, then three with a long middle note, then all four from the leap on, and one short again at the end. Three chords. Three, four, her foot's eight and the twelve all begin together on pulse 25 and nowhere else after the start.
- **T, "Phased Cycles: Six Against Eight".** Q's colour. The plucked cello walks a figure of six pulses on every pulse (root, third, fifth, third, root, fifth) through all four chords. The viola has one whole figure of eight pulses, long short short, long short and a rest, four times over, with one or two notes moved each time; its top note climbs E, F, A, B. The horn, with Noor there, has two notes across every sixth pulse. On pulse 25 the cello's six, her foot and the chord begin together while the viola is at the half of its own figure. **Gemini would put this one in the game.**
- **The end without a hand is one note short** in both: the figure stops on pulse 35. With her hand on his wrist the horn (and the cello or the chime) plays the note that was missing, on 36.
- **The fold and the listening** are where the figure has a rest or has not yet grown; nothing stops for them.
- **Gemini's own word on what is lost:** in Q the floor going and coming back is felt in the stomach; in S and T the landing is "a lock clicking into place rather than a floor hitting your feet". It hears S and T as belonging to chapters one and two and P and Q as another kind of score arriving halfway. If one of the first round is kept beside them, it would keep Q.
- **After Noor's half in the run from the top** (which has a new note on 24 of 47 pulses): the pulse comes back quietly and in one instrument for the four pulses of listening, on her last pitch. In T the horn touches her E4 again and the cello starts under it; in S the chime takes the E an octave up, which Gemini hears as brighter and more abrupt.
- **Its first S was thrown away:** four equal notes in the viola sounded "square and mechanical" by the third bar against the chimes.

**Checked from here,** with the same two programs:

- **The notes:** in S and T every note is in its chord and no two parts make a second, seventh or tritone. A new note on 35 of 36 pulses alone and remade, 36 of 36 going round and with Noor. The viola's rhythm in T is the same in each of its four eights; in S each four is the one before with a note added or moved.
- **The recordings:** 81.5, 19.5 and 85.9 s; -20.8 to -21.1 LUFS; no sample over 0.52. The pitches at the landing and on the last pulse are the tables'; the piece-so-far files are the reference for their first 66.8 s and his half comes in at the level of hers. The programs give all twenty-two recordings again from where they are filed, byte for byte.
- **T is even, pulse by pulse:** every pulse of the half is between -20 and -27 dB, the leap and the landing no different from the rest (-23.4 and -23.2 dB alone).
- **In S the pulse is written but faint.** The chime bars are 8 to 13 dB under the viola, so wherever the viola rests the level falls: -34 to -37 dB for the four pulses of listening and on pulses 8, 12, 16 and 20, against about -23 with the viola. By ear that may still be a gap.
- **The foot:** in T it stands out as in Q (the foot's five pulses are 7 to 11 dB over the middle of the others between 2.5 and 7 kHz). In S, as in P, single chime strikes reach the foot's level in that band.
- **T's remade form shares more with the plain one than the others do:** the viola has the same pitch on 12 of 28 sounding pulses (S: 5 of 25), with the rhythm turned round. Whether that is a tune of its own is for the ear.

## Not checked

- **Nobody but Gemini has listened.** Which version is right is the developer's ear: P, Q, S and T are the candidates.
- **Whether it is original** rests on what Gemini knows. The chosen version gets a search like `design/chapter3/music/tune-check/` before it is built.
- The forgetting order is written out, not rendered. The form for "her rope falls, and she still takes his wrist" is not rendered apart. Nothing was heard against the picture.

## Next

When the developer has chosen, the next round builds that version into `score/`. By Gemini's list it asks for: the remade viola in `make-band.py` with short notes of its own, and the new instrument's notes (for Q, eight plucked cello notes and one new horn note); a stretch `mooring-piet` of 18 counts and the cues `top-mooring-piet` and `heart-mooring-piet`; the four cues rewritten as 36 pulses with no introduction, the remade one with its slow last eight pulses; an ending with and without the wrist; the foot and the rope played by the score, in the band's room. And in `play/src/` (the cloud session's files, as lines to apply): the rounds asking for `from` on the new 36, his count n beginning on pulse 2n + 2 counted from 0; `HisHeart4` the same; the run from the top going on into his half with its music; the foot and the rope asked of the score.
