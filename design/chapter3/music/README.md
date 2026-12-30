# Chapter three's music: Gemini's three rounds

The answer to [`../music-request.md`](../music-request.md), from Gemini (Neon XHigh) through the Antigravity command line, 30 December, one round. It had a copy of the repository, the four cues the chapter plays now rendered as the game asks for them, and the game's own renderer. It listened to those and to its own sketches. Nothing here is built into the game: **the developer chooses a version by ear first**, as Laying Out's tune was chosen.

The developer's two sentences that the request stands on: "We are going to create new music for chapter 3", and "Remember music from chapter 1 to all the way till end should be connected, they are one piece one way or the other".

## Files

- `gemini-answer.md`: the answer as it came. Every table, the layout of the sketches, what each version asks of `score/score.js`, its own checks and what it did not do. Paths in it beginning `out/`, `now/` and `repo/` point into a scratch folder: `out/` is this folder, `repo/` the repository.
- `versions.json`: the exact notes of the three versions, for a machine. The sketches are rendered from this file.
- `sketch/mooring-A.mp3`, `-B`, `-C`: each version alone, 89 s, all laid out alike.
- `sketch/piece-so-far-A.mp3`, `-B`, `-C`: Laying Out's phrase, Herring's phrase and then this Mooring, end to end, 60 s.
- `gemini-answer-2.md`, and in `sketch/` the files ending `-D`, `-E`, `-F` and `instrument-*.mp3`: the second round, below.
- `sketch/horn.mp3`, `sketch/hum.mp3`: the ship's horn and Berit's hum.
- `sketch/render_mooring.py`, `sketch/render_sounds.py`, `sketch/instruments.py`, `sketch/render_instruments.py`: the programs (python with numpy and scipy, and ffmpeg). Run from inside `sketch/`. They use the band's note makers from `design/gemini-music/sketch/render_laying_out_v2.py`. One line was added from here so that the first finds that file from where it is filed.
- `check.py`: Gemini's checks. It also wants a render of `laying-out-certain` (`ref_b_certain.f32`, 40 MB, not filed) for the loudness part.

## How to listen

**The piece so far** (`piece-so-far-*.mp3`), no break anywhere:

| From | What |
|---|---|
| 0:00 | Laying Out, 44 pulses |
| 0:17.6 | Herring, 52 pulses |
| 0:38.4 | Mooring, her half, in this version, with its ending |

**Each version alone** (`mooring-*.mp3`):

| From | What |
|---|---|
| 0:00 | the knuckles alone: the rhythm of her line, as Noor knocks it in the cab |
| 0:20.4 | the whole half at full speed |
| 0:39.6 | again without a break, so the join is heard |
| 0:58.8 | a third time, with the ending as on the stage |
| 1:20.4 | the first two threes at the learning speed |

In each pass the lean (count 7) is 4.8 s in and the hand goes at 5.6 s; the first fall begins at 9.6 s with the hands down at 11.2 s; the second fall begins at 14.4 s with the lowest point at 16 s.

## The three versions

- **A, "The Counterweight".** Bass clarinet and the first organ, on the piece's four chords. The bass clarinet has everything, from its lowest notes to its singing ones (G2 to A4). The organ holds a quiet chord like a post, and on count 8, where the hand goes, both stop for one pulse; she comes back alone. At each fall the organ steps away and the line goes down to the floor, D3 the first time and G2 the second. **Gemini would put this one in the game.**
- **B, "The Count Held Upright".** Bass clarinet and marimba, no organ, on the four chords. The line stays up (A3 to B4), as Noor says she never fell. After the lean there are three pulses with nothing at all. When her hands reach the floor the bass clarinet is silent, one low marimba bar sounds, and the line rebounds upward.
- **C, "The Turning Bollard".** A harmony of its own: the bass walks down A, G, F sharp, E (Am9, Am7 over G, D6/9 over F sharp, Em11) where the rest of the piece goes A, F, D, G. The bass clarinet stays low (E2 to C4) and rocks in steps of a pulse and a half. Herring's clarinet answers twice from far off, holds one note on the lean, and from count 8 is gone for good. How it stays in the piece, by Gemini: it begins on the same chord as everything else, straight off Herring's last note; it uses chapter two's instrument as the absent partner; the note A is in all four of its chords, so the solo's one note still holds over it; and Piet's viola line as it stands goes with it unchanged.

Every version leaves rests where Piet's viola can come in (at three, five and one of his twelve entries) and comes with a knuckle rhythm, a way round, an ending, a remade form, an order in which it is forgotten, and Gemini's account of how it follows Herring's last note. All of that is in `gemini-answer.md`.

## Round two: D, E and F, a new instrument

After A, B and C went out the developer said: "can we change some instrument, of course music have to harmonious, but the same instrument all the time is not the way as well". By the end of chapter two the player has heard nearly the whole band, and A, B and C use only that band. So the same conversation was asked for three more versions, each bringing a colour that chapters one and two have not used (`../music-request.md`, "Round two"). The answer is `gemini-answer-2.md`. The recordings are laid out exactly like the first round's.

Each new instrument is made by Gemini's own program (`sketch/instruments.py`), nothing from outside, and comes alone in `sketch/instrument-<name>.mp3` (21 s: single notes across its range, then a phrase). It first tried a cello and an accordion and dropped both: the cello's upper notes read as a synthesiser and it is too near Piet's viola, the accordion too near the first organ.

- **D, "The Brass Counterweight".** A French horn has Noor's line, with the first organ as in A. The notes are A's, unchanged: only the colour is new. Noor's instrument in the bible would become the horn. **Gemini's choice of all six.**
- **E, "Rope Over Wood".** The bass clarinet keeps her line, so the bible stands, and a nylon-string guitar is beside it. New notes for both; two pulses with nothing at all on count 8.
- **F, "Harbour Light on Steel".** A vibraphone, its motor off, has her line over a few low bass clarinet notes. New notes; the bars are damped dead on count 8.

All three keep the four chords. In the piece-so-far files Mooring now comes in level with Herring; in A and B it was 3 dB under.

**Gemini's own word on the new sounds** is that the horn is "very close", the guitar "uncannily close" and the vibraphone "indistinguishable" from the instruments. That is the judgement of the program's author about its own work and nobody else has heard them: the three `instrument-` files are there so that the developer can judge the sound before the music.

**The colours of the whole piece,** as Gemini would have them (its table is section 4 of `gemini-answer-2.md`): woodwind over marimba and organ in chapters one and two; the new colour in three; the viola to the front for the first time in four; the voice in five; the marimba alone in six; the second organ, held back until then, in seven; everything together in the solo and the Flood. If asked, it would take the short entries of viola and voice out of Laying Out's cue in chapter one and the viola out of Herring's, so that neither is heard before its own chapter. Nothing of that is done; chapter one is as the developer chose it.

**What a new instrument costs the game,** by Gemini: a note maker for it in `score/samples/make-band.py` and 13 to 27 new notes (about 120 to 210 KB), on top of what A asked.

**Checked from here, as for the first round:** A, B and C are unchanged, in `versions.json` and byte for byte in the eight recordings. D's notes are A's. In D, E and F every note of every instrument belongs to its chord, the line that leads makes no second, seventh or tritone against Piet's, the knuckles are the onsets of the line that leads, and the endings stop at pulse 48. (The chords and bass notes beside the line do touch Piet's notes by a second here and there, as chords with a ninth do; the request asked only about the line.) The recordings: 89.0 and 60.0 s, -19.8 and -19.9 LUFS, no sample over 0.51; the pitches at chosen moments are the tables'; on count 8 the level falls 12 to 15 dB in all three; the learning speed keeps the pitch; in the piece so far the first 38 s are the same Laying Out and Herring as in round one, and Mooring comes in within 1.6 dB of Herring. The programs give all seventeen recordings again from where they are filed, byte for byte (the same one line added to two of them).

## Round three: G, the piano

The developer, on hearing of the horn: "French horn is pretty cool, but why not piano ?". It had not been offered because the request asked for a colour chapters one and two have not used, and the piano is heard in chapter one, on the cassette in the shop. The answer is `gemini-answer-3.md`.

- **G, "The Upright Counterweight".** One upright piano, two hands, no organ. The right hand has Noor's line: 23 of the horn's 24 notes as they were, and one note moved a pulse later (the C after count 8, so that count 8 gets two pulses of nothing). The left hand does what the organ did, always below the right. On the first fall both hands come down on D together; on the second the left hand is off the keys and the right goes down to the low G alone.
- **The sound is not synthesised.** `sketch/piano_sampler.py` plays the game's own recorded upright (`score/samples/piano-*.mp3`, CC0, already loaded for chapter one) by the engine's rules: nearest recorded note, repitched by two semitones at most. Gemini hears the four notes that are moved two semitones (the Gs and one B) as a touch brighter and shorter when alone, not in a phrase.
- **A piano note dies away.** Measured in the sketch, the lean's A falls 4 dB within its second pulse. Gemini's answer is a left-hand chord under it held with the pedal, and then the pedal lifted on count 8.
- **What it costs the game:** no new notes at all. In `score.js`: Mooring sent to the piano inside the band's room, and a left-hand table.
- **What it costs the story, which is the developer's to weigh:** the piano is not in the band of seven (`story/bible.md`, "seven amplified players"). It is Ruth's: once on the tape in chapter one, later turned to the wall, and "a piano part with no piano" on a table. Gemini hears G after the shop tape as a return and not as something new, and says the turned piano loses some of its force if a piano has been playing with the band since chapter three, unless the story takes that up. It lists the lines of the bible, `score/README.md`, `score.js` and `design/chapter3/plan.md` that name Noor's instrument.
- **Gemini's order of the seven:** D first for the game as a whole, G a close second and first by ear alone, then E, F, A, B, C.

**Checked from here:** A to F unchanged (notes and all twenty earlier recordings, byte for byte); G's notes in their chords, the right hand clear of Piet's line, the left hand never at or above the right, the knuckles on the right hand's 24 onsets; 89.0 and 60.0 s, -19.9 and -19.8 LUFS, peak 0.69; count 8 is 23 dB under the lean; the low D and G are there at the falls; in the piece so far Mooring comes in 0.6 dB under Herring. The programs give all twenty recordings again from where they are filed (path lines added, as before). One thing for the ear: at the very first pulse the right hand's A3 measures well under the left hand's notes, so whether the line is heard to begin there is worth listening for.

## What Gemini found in the music the chapter plays now

- **The dance on the stage gets the wrong half of its music.** `mooring-noor-certain` plays 24 pulses of introduction before her line begins, and the dance lasts 48. Checked from here in the notes the engine plays: the first note of the line is on pulse 24, 10.1 s in, and the dance is over at 19.2 s.
- **The learning rounds have music at the wrong speed** (full speed under a dance at three quarters). Read in the code from here too.
- **The knuckles knock an accompaniment figure, not her line,** and very quietly: -46.7 LUFS by Gemini; from here, a peak of 0.07.
- **The remade cue gets thicker, not thinner** (a second bass clarinet a third below), and keeps full speed while the remade dance slows. Gemini's reading; not checked from here.
- **The horn and the hum go straight to the loudspeakers** and not through the score, so by Gemini's reading the sound key, a pause and a hidden tab do not reach them. In `play/src/chapter3.js`; the direct connection was seen from here, its consequence not tried.

## Checked from here

- **The notes,** with a separate program and chord tables written from `score/README.md`: in all three versions, looped and with the stage ending, every note belongs to the chord named under it; her line against Piet's makes no second, seventh or tritone at any half pulse; the knuckle rhythm is exactly the onsets of her line; the stage endings stop at pulse 48.
- **The recordings,** measured: 89.0 s and 60.0 s; loudness -19.8 and -19.9 LUFS against -19.5 for `laying-out-certain`; no sample over 0.44. At moments picked from the tables the pitch that should sound is the strongest in the low register (A: G2, D3, C4 and A4; B: A4 alone on the lean, B4 after the first fall; C: E2 at the lowest point, G2 with the clarinet's E5 on the lean). The silences are there: in A the level falls 12 dB for the pulse where the hand goes, in B 17 dB for the three pulses after the lean; what remains is the room. The learning speed keeps the pitch.
- **The piece so far:** the three sections begin at 0, 17.6 and 38.4 s with the right first notes (E5 of Laying Out's tune, C5 then D5 of Herring's, A3 of Mooring A), and Herring's thirteenth pulse is empty. Mooring A and B come in about 3 dB under Herring and 5 under Laying Out; C is level with Herring.
- **The programs** run from where they are filed and give all eight recordings again, byte for byte.
- **The hum** is one pitch, A3, in one, two and three pulses: the solo's count and not the tune. The horn sits a little flat of G2, off the band's tuning on purpose.
- No real composer, player, piece or style is named in any file here.

## Not checked

- **Nobody but Gemini has listened.** Which version is right is the developer's ear.
- **Whether it is original** rests on what Gemini knows. The chosen version gets a search like `design/tune-check/` before it is built.
- Her line together with Piet's was computed, not heard. The remade form and the forgetting are written out, not rendered.

## Next

When the developer has chosen among the seven, the next round builds that version into `score/`. If it is D, the bible, `score/README.md` and any line that names Noor's instrument follow (Gemini lists them); E leaves them as they are. By Gemini's list it asks for: her new line in place of `TUNE_SEVEN[2]` (which also changes that phrase of the whole tune); a thin accompaniment of its own for Mooring; the cues mended (no introduction, an ending after 48 pulses, the learning cue at three quarters, the knuckles on her line and louder); a way for one cue to change speed in the middle, if the remade dance keeps its slow middle; the horn and the hum made by the score; some new lengths of the band's notes. And in `play/src/`: the learning rounds asking for the slower cue, and the watched dances going by the music's count.
