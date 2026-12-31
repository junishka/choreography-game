# Chapter five's music: Gemini's first round (Ebb)

**Chosen, 1 January: version V.** The developer heard U, V and W: "Build V". V is being built into `score/`; until that is on main the chapter goes on playing to the breath alone.

The answer to [`../music-request.md`](../music-request.md) (its last section is what was sent), from Gemini (Neon XHigh) through the Antigravity command line, 31 December to 1 January, in the conversation that wrote the music of chapters three and four. It had a copy of the repository and what chapter five can play today rendered from the game's engine. Nothing here is built into the game: **the developer chooses a version by ear first.**

## Files

- `gemini-answer.md`: the answer as it came. Every table, what each version asks of `score/score.js` and of the game's files, its own checks, what it listened to and what it did not do. Paths beginning `out5/`, `now5/` and `repo/` point into the scratch folder the job ran in: `out5/` is this folder, `repo/` the repository.
- `versions5.json`: the exact notes of the three versions in five forms each (`certain`, `loop`, `hum`, `held`, `remade`). The sketches are rendered from this file.
- `sketch/ebb-U.mp3`, `-V`, `-W`: each version, 92.5 s, all laid out alike (below). `sketch/ebb-remade-*.mp3`: the remade form as on the stage. `sketch/piece-so-far-5-*.mp3`: the game's run from the top to the end of Piet's half as it plays now, then this version of Ebb straight on.
- `sketch/instrument-voice.mp3` (the band's voice as it is), `instrument-voice-remade.mp3` (the hum all three versions use), `instrument-harp.mp3`, `instrument-alto-flute.mp3`, `instrument-bowed-cello.mp3`: each sound alone.
- `sketch/breath-berit.mp3`, `breath-held.mp3`, `breath-sunniva.mp3`, `breath-six.mp3`, `first-breath.mp3`: the sounds that are not music.
- `sketch/instruments5.py`, `build_versions5.py`, `render_instruments5.py`, `render_ebb5.py`: the programs (python with numpy and scipy, and ffmpeg). They were written to run in a folder that has the repository beside it as `../repo/` and the renders of `jobs-what-plays-now.json` beside it as `../now5/` (make those with `score/tools/render.cjs`); here they sit one folder deeper, so copy them out with `versions5.json` to run them.
- `check5.py`: Gemini's checks. `measured-from-the-mac/`: the three programs the notes below were measured with.
- `jobs-what-plays-now.json`: the render jobs for what the chapter can play today and for the three references.

## How to listen

**Each version** (`ebb-*.mp3`):

| From | What |
|---|---|
| 0:00 | all 45 pulses once as on the stage, with the breath, and the ending |
| 0:26 | twice round without a break, as in the learning rounds; the join is at 0:44 |
| 1:06 | the first nine alone, three times round, at the learning speed |
| 1:24 | the hum as in the corridor (the tone four, the breath five); it stops in the middle of a phrase at 1:28.8 |

In each pass a nine is 3.6 s: the voice goes out for 2 s and the air comes back for 1.6 s. The fifth nine, with no voice, is from 14.4 s to 18 s.

**The piece so far** (`piece-so-far-5-*.mp3`): Laying Out from 0:00, Herring from 0:17.6, Noor's half from 0:47.7, Piet's half from 1:06.9, **Ebb from 1:21.3**.

**The remade form** (`ebb-remade-*.mp3`): 21.6 s; nines 2 (3.6 to 9 s) and 5 (16.2 to 21.6 s) go at two thirds of the speed.

## The three versions

All three are 45 pulses with no introduction, in the piece's four chords, with one woman's hum in front that Gemini made anew (below). In all three the voice sings in the first four nines only.

- **U, "Three Against Nine".** The voice has two notes to a breath, three pulses and two (E4 C4 | C4 A3 | D4 A3 | B3 D4). A **small harp** plays on every pulse in threes; chapter four's plucked cello rises through the four pulses of each breath in. In the fifth nine the harp goes on, on bare fifths.
- **V, "Five Against Nine".** The voice has one tone to a breath, five pulses long (C4 | A3 | A3 | G3): four notes in all. A **low marimba** plays on every pulse in fives, so its figure starts one pulse later in each nine and comes round after exactly 45; a **wooden alto flute** rises through each breath in. In the fifth nine the marimba goes on because its round is not finished. **Gemini would put this one in the game.**
- **W, "Four Against Nine".** The voice lowest (E3 to B3), two pulses and three. A **bowed cello** walks in fours, which comes round after 36 pulses, so it has finished when the fifth nine begins and holds one fading note there; the clarinet answers in each breath in.

**The remade forms** have tunes of their own and a second voice that comes in one pulse after the first, with its own notes (it is not the first voice repeated a pulse late, though Gemini's description of U calls it a canon).

**The whole tune's 625 pulses.** Gemini's answer makes Ebb 45 there too, which makes the whole 634. The request said the whole tune keeps its 36 for Ebb and the fifth nine lies between Ebb and Reeds; that is not settled by this round and has to be before anything is built.

## The voice, the new instruments, the breath (Gemini's own words, shortened)

- **The band's voice does not hold in front:** alone it sounds like a reed organ or a pad saying an open vowel. The remade one is a closed-lips hum, one throat, no vibrato. Gemini: from E3 to C4 it is "close to one tired woman quietly humming through closed lips"; on long notes above C4 an attentive ear still hears something smoother than a throat, and only a real recording of one woman humming would mend that. V and W stay in the good range; U goes up to E4.
- **Harp, alto flute, bowed cello:** each "convincing" in the range used, by its own ear. Each could be a double in a pit band of seven.
- **The breath** as the game makes it now reads as filtered hiss, by Gemini's ear. Its own is made of narrower bands, drier than the band and in the same room, and silent while the player holds full or stays empty.

## Checked from here (the Mac, 1 January)

Run once, with `measured-from-the-mac/chk5.py` (notes), `aud5.py` (the mp3s) and `stems5.py` (Gemini's renderer with the parts taken apart). Nobody but Gemini has listened to any of it.

- **The notes.** In every version and form: nothing outside its length, no overlaps, every note in the chord named for its pulse, no seconds, sevenths or tritones between any two parts sounding together. The voice goes out on pulses 1, 10, 19 and 28 and is gone by 6, 15, 24 and 33, and is silent in the fifth nine. A new note begins on 45 of 45 pulses in U and V and on 39 of 45 in W.
- **The remade forms.** The first remade voice has the plain voice's pitch on 6 of 20 sounding pulses in U, 6 of 20 in V and 4 of 20 in W; what plays under it is changed too (35 of 65 notes shared in U, 19 of 60 in V, 15 of 47 in W).
- **Lengths and levels.** Each `ebb-*.mp3` is 92.5 s, each remade 24.8 s, each piece-so-far 102.5 s; nothing clips (peak at most 0.55). The stage section of each is within 0.3 dB of `mooring-noor-certain` as the game plays it, the remade within 0.6. In the piece so far the first 80 s are the game's own render (what differs is 54 dB under it), and Ebb is 0.7 dB under Piet's half.
- **The programs reproduce all 19 mp3s byte for byte** from `versions5.json`.
- **No real composer, performer or work is named** in the answer or the programs.

Three things measured that the ear should judge:

1. **The voice stands far in front of the pattern.** While the voice sounds it is 12 dB above everything else in U, 19 dB in V and 11 dB in W. So the figure that runs on every pulse is there, but quiet under her; in V most of all. (In T the viola and the cello were about even.)
2. **The fifth nine is 6 to 11 dB quieter than the others** in all three, because the voice is gone and what goes on is at its own low level.
3. **The breath is hard to hear in the sketches:** about 21 to 25 dB under the instruments in the four pulses of the breath in. The request says the breath is the chapter's count and is heard over the music.

And one at the join: in V and W the first pulse of Ebb is 4 and 7 dB louder than Piet's last pulse before it; in U it is even.
