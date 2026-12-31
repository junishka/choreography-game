# Request to the score side: the music of chapter five, Ebb

For the teammate who has the score. In the manner of `design/chapter3/music-request.md`; what is said there about the band's sounds, about being one piece and about the sketches holds here too and isn't repeated. Nothing is built into `score/` until the developer has heard sketches and chosen.

## The short of it

Ebb is a woman's voice, without words, in nines: a tone goes out over five pulses, and for four the air comes back. The score has a phrase for it and four cues (`ebb-hum`, `ebb-certain`, `ebb-remade`, `learn-ebb`), and nobody chose them by ear. The dance has now been measured (`design/chapter5/plan.md`, section 1), and it doesn't quite fit them.

**Three things are new:**

1. The dance is **five nines, 45 pulses**, 18.0 s at 150 a minute. The phrase has four, 36.
2. The player's own key is the breath: down for the four, up for the five. So **the music has to breathe where they do.** It is the first section where the player can hear that they are the one doing it.
3. By now the piece has the marimba, the first organ, the clarinets, the French horn and the viola. After Mooring's two instruments leaning on each other, this is one person alone.

## Read and hear first

- `design/chapter5/plan.md`, sections 1 to 4 and 7. `story/chapter5.ink`.
- `story/bible.md`: the lines about Ebb and Sunniva, "The score", and the table of cues.
- `score/README.md`: the voice's phrase as it stands, A5 3, G5 2, rest 4 | E5 5, rest 4 | F♯5 3, E5 2, rest 4 | D5 3, B4 2, rest 4, over Am9, Fmaj7, D6/9, G6/9.
- Render `ebb-hum`, `learn-ebb`, `ebb-certain`, `ebb-remade` and hear them beside `mooring-noor-certain` and `mooring-together`.

## The dance the music is for

| Nine | Pulses | Out, five | In, four |
|---|---|---|---|
| 1 | 1 to 9 | low and wide to one side, and to the other | two turns, rising |
| 2 | 10 to 18 | folds, one arm shoots up on the third, and folds again. **Nearly still at the end** | one arm floats up on the spot. The slowest |
| 3 | 19 to 27 | sits back, down to the lowest she can be standing | rises, and is carried across |
| 4 | 28 to 36 | bends to the floor, two low steps, winds up | **runs and jumps.** The top of the jump is on the last pulse: the fullest point |
| 5 | 37 to 45 | falls on the first, on her hands by the third, and stays there, empty | comes up, opening. It stops there, open |

The breath never changes speed. The body does, all the time. That is what the player finds hard, so **the music keeps the nine and must not follow the body's hurry**: the run in nine 4 has the same four pulses as the arm in nine 2.

**The fifth nine.** We propose that it has no phrase of the tune. On pulse 37 the last note has just been let go of; there are five pulses with almost nothing (the low note, and the sound of somebody with no air), and then four in which something comes back that isn't yet a tune. The whole tune of 625 pulses keeps its 36 for Ebb and needn't be cut again. When the sections are played end to end that nine is a breath between Ebb and Reeds, or lies under the beginning of Reeds. If you hear a better way, say so.

## The cues wanted

| Cue | Where | What should be heard |
|---|---|---|
| `ebb-hum` | page 2, the corridor at one at night | One woman humming, a long way along, who doesn't know that she is. Nearer as Berit walks. It stops in the middle of a phrase when a door opens. **She hums it the wrong way round:** the tone lasts four and the breath five. Nobody says so |
| `learn-ebb` | rounds 2 to 7 | From pulse 0, no introduction, going round for as long as she takes. At `rate` 0.75 for the learning, 1 for the whole. It must be able to start at pulse 1, 10, 15 or 24, and to loop one nine by itself. For the lying down (`ebb-held`): the voice alone, very low, one nine, over and over |
| `ebb-certain` | the restored form; round 8 | 45 pulses. The voice, and up to two others. It ends open, on a breath in, with her standing: not a close |
| `ebb-remade` | the remade form | Two voices, one a pulse behind the other: the one who breathes and the one who is told. **By the developer's rule it is a variation with a tune of its own, as full as the restored one, and one could hum it.** Never the first with notes taken out. Nines 2 and 5 go at two thirds of the speed |
| `top-ebb` | from the top, frames 160 to 2932 | The run of chapter four with Ebb's 45 pulses after it, one tempo map, following `score.wait()` and `score.go()` |
| `heart-ebb` | by heart | That last stretch alone |
| nothing | Odile's scene, the talk on the corridor floor, the left form | Silence. In the left form there is only the sound of six people breathing |

And two sounds that are not music and have to sit with it:

- **The breath.** Out over five, getting thinner; in over four, opening. A woman of forty-four, near, not acted, no voice in it. It is the count of the chapter and it is heard over the music. It has to be able to stop at the top (held) and at the bottom (empty) for as long as the player waits, and go on from there. A second one, older and slower, for Sunniva, and a soft one for six people.
- **A baby's first breath and first cry**, behind a door, once. The breath is heard. No sweetness.

## What cannot change

- It is one piece. Somebody who has heard Mooring must hear that Ebb comes out of it: the horn's and the viola's last note, taken up by a voice, would be one way. And it has to leave Reeds something.
- 150 pulses a minute, the band's room and tuning.
- The voice has no words, no vowels that make a word, and no show. It is a person at work, not a singer.
- **It must be original.** Do not quote or imitate any existing piece, and do not name or lean on any composer, singer, band or style. If a line reminds you of something that exists, change it and say so.

## What may change

The phrase (nobody chose it by ear, and A5 is high for somebody who hums to women in labour: an octave down may be truer), who plays beside the voice, and how the four pulses of the in are filled: they are rests today, and perhaps something should come *in*.

## What to send back

1. Two or three versions that really differ, as tables that can be typed in: pulses 1 to 45, notes with octave numbers and lengths, whoever else plays, and how the last pulse goes back to the first.
2. For each: a sketch of about a minute (one nine alone; all five twice; the ending; the first nine at the learning speed), and the piece so far end to end, Laying Out to Ebb.
3. For each, the remade version.
4. The breath by itself, as a short file, and stretched and held.
5. Which one you would use, and what it asks of `score/score.js`.

Check, and show the check: every table adds up to 45 with no gaps; the tone goes out on 1, 10, 19 and 28 and is gone by 6, 15, 24 and 33; the voice makes no accidental seconds, sevenths or tritones with what sounds under it; nothing clips; each within 2 dB of `mooring-noor-certain`.

## What went to Gemini, 31 December

The developer, asked whether the later chapters' music should start again after the pause for quota: "let's get to work". The request above went to Gemini (Neon XHigh) through the Antigravity command line, in the conversation that wrote the music of chapters three and four, with a copy of the repository and with what chapter five can play today rendered from the game's engine (`now5/`: the jobs are in `design/chapter5/music/jobs-what-plays-now.json` once the answer is filed). It was sent with what has been learned since it was written put first: the manner the developer chose with version T of Piet's half (pattern, not illustration), a colour of its own for each chapter, and the remade rule. Nothing is built into `score/` until the developer has heard the sketches and chosen. Paths are those of the scratch folder the job ran in: `repo/` is the repository, `out5/` becomes `design/chapter5/music/`.

    You wrote Laying Out, Noor's half of Mooring (version D, the French horn) and Piet's half (version T: a solo viola with one figure of eight pulses against a plucked cello walking a figure of six). The developer chose T by ear: "T sounds great to me". T is built into the game now and the run from the top plays without a break from Laying Out to the end of his half. Chapter five needs the next section: Ebb.

    WHERE THINGS ARE
    - repo/ : a fresh copy of the repository as it is today. Your earlier rounds are filed in it: repo/design/gemini-music/ (Laying Out), repo/design/chapter3/music/ (Noor's half), repo/design/chapter4/music/ (Piet's half: versions.json, sketch/ with your programs instruments4.py and render_mooring4.py, and build/ for how T went into the engine). The folders out3/, out4/ and now4/ you wrote to before are gone; everything of them that mattered is in those places.
    - now5/ : what chapter five can play today, rendered from the game's own engine as mp3, f32 (stereo float, 44100) and the notes as json: ebb-hum (the corridor), learn-ebb-slow (the learning cue at three quarters speed), stage-ebb-certain, stage-ebb-remade; and three things to hold yours against: ref-noor-certain, ref-mooring-together (T with Noor there, the last thing heard before Ebb), and ref-from-the-top-to-the-end-of-his-half (81.3 s: everything the player has got back before Ebb begins; his half starts at 66.9 s and its last pulse ends at 81.3 s). Listen to all of them before you write a note.
    - Write everything into out5/ and nowhere else. Change nothing under repo/ or now5/. This is a request for sketches: nothing is built into score/ until the developer has heard them and chosen.
    - If you want to render anything from the game's engine yourself: cd repo/score/tools && BROWSER_WS=ws://127.0.0.1:9333/marking node render-ws.cjs ../score.js <out prefix> <jobs.json> (plain node commands; the jobs for now5 are in now5.json beside this folder's now5/). Never start a browser and never open a window.

    THE REQUEST
    Read repo/design/chapter5/music-request.md first and whole: it is the request, written by the people who built the chapter, and everything in it holds (the dance in five nines, the cues by name, the two sounds that are not music, what cannot change, what may). Then repo/design/chapter5/plan.md sections 1 to 4 and 7, repo/story/chapter5.ink, and the lines about Ebb and Sunniva in repo/story/bible.md. What follows here is what has been learned since that request was written, and it comes first where the two differ.

    1. The manner. Your first three versions of Piet's half (P, Q, R) acted the dance out, and the developer heard them as music for a film and not as this piece. They chose T, which is pattern music: a steady pulse, short figures that repeat and change a little at a time, cycles of different length running against each other, and the places that matter marked by where the patterns have got to, not by a gesture. Ebb must be written that way from the start. That is harder here than anywhere so far, because Ebb is long tones and breath: a tone goes out over five pulses and for four the air comes back. So say how the pulse stays alive under a voice that holds. The music must not follow the body: not the run in the fourth nine, not the jump at its end, not the fall on pulse 37. The nine (five and four) is the pattern, and it is the first metre in the piece that is not made of twos, threes and fours: let that be heard as what is new.

    2. One piece. Somebody who has heard Mooring must hear Ebb come out of it. T's last sounds are in ref-mooring-together and in repo/design/chapter4/music/versions.json: use what is really there. And Ebb has to leave Reeds something (repo/design/chapter6/music-request.md says what Reeds is; read it only for that).

    3. A new colour, and it is the voice. The developer: "can we change some instrument, of course music have to harmonious, but the same instrument all the time is not the way as well". By now the player has heard the marimba, the first organ, the clarinet, the bass clarinet, the French horn, the solo viola and the plucked cello, and the voice only in two short entries. Ebb is one woman's voice without words, in front for the first time. Everything stands or falls with that sound. The band's voice (band-voice in repo/score/samples/, made by make-band.py) was built for short entries behind other things. Hear it alone first, across the range you mean to use, on tones of three and five pulses, and say honestly whether it holds as one near person humming at work or needs to be made again, as you made the viola again for Piet's half. If you remake it: your own program, nothing from outside, no words and no vowels that make a word, no vibrato put on for show, and no choir. A hum that sounds like a machine saying "ooh" is the thing to get away from; if you cannot get away from it, say so plainly and say what would. What stands beside the voice (the request allows up to two others) is yours, and the versions should differ in it; anything new must be something a pit band of seven could have had with one player doubling, nothing electronic.

    4. The remade form. The developer's rule: a remade section is a variation with a tune of its own, as full as the restored one, never the first with notes taken out or turned down. Two voices, one a pulse behind the other; nines 2 and 5 at two thirds of the speed (so 21.6 s in all).

    5. The fifth nine. The request proposes that it has no phrase of the tune: almost nothing for five pulses, and for four something that is not yet a tune. In the manner asked for here that cannot be a dramatic silence. Say what the patterns do there so that the emptiness is heard as where the pattern has got to, and give at least one version in which something keeps going through it.

    GIVE ME
    A. What you hear now, plainly: what the four recordings of today's Ebb in now5/ do and fail to do against the dance and against this request.

    B. The voice alone: instrument-voice.mp3 (the band's voice as it is: single tones across the range, then a nine), and if you remake it instrument-voice-remade.mp3 the same way, with an honest word on how near it came to a person. Any other new sound alone the same way.

    C. Ebb in three versions that really differ, called U, V and W (in how the pattern is built, what stands beside the voice, how low the voice lies, what fills the four pulses of the breath in, what the fifth nine is), not three dressings of one idea. For each, so that it can be typed into code: every part pulse by pulse over the 45, notes as names with octave numbers and lengths in pulses, with the nine and the out or in beside it; how pulse 45 goes back to pulse 1 in the learning rounds; how one nine loops by itself; how it ends on the stage (open, on a breath in, not a close); how it follows the last pulse of his half in the run from the top; what it hands to Reeds; what becomes of the whole tune's 625 pulses, where Ebb has 36; what goes first as memory fails and what never goes; the hum in the corridor (the wrong way round: the tone four and the breath five); the lying down (the voice alone, very low, one nine over and over); and the remade form. All of it also as one file, versions5.json, in the layout of repo/design/chapter4/music/versions.json (forms: certain, loop, hum, held, remade).

    D. A sketch of each version as sound, all laid out alike so they can be compared by ear, rendered by your program from versions5.json with the band's own notes, room and levels (ebb-U.mp3, ebb-V.mp3, ebb-W.mp3):
       0:00  all 45 pulses once as on the stage, with the breath, and its ending
       0:26  twice round without a break, as in the learning rounds, so the join is heard
       1:06  the first nine alone, three times round, at the learning speed (three quarters)
       1:24  the hum as in the corridor, two nines, and it stops in the middle of a phrase
       For each version also ebb-remade-U.mp3 (the remade form as on the stage), and piece-so-far-5-U.mp3: now5/ref-from-the-top-to-the-end-of-his-half as it is and then your Ebb straight on from 81.3 s without a break, in the same room and at the same level, with its ending. Keep the programs that render them, and make them run from inside out5/.

    E. The breath. The game makes it today outside the score, from the browser's own noise (repo/play/src/chapter5-air.js). Say what it should be against your music: level, colour, whether it belongs in the band's room, and how it stops and goes on when the player holds full or stays empty. As short files: breath-berit.mp3 (out over five, in over four, twice, at full speed), breath-held.mp3 (the same with a hold at the top and a wait at the bottom), breath-sunniva.mp3 (older, slower), breath-six.mp3 (six people, soft), first-breath.mp3 (a baby's first breath and first cry behind a door, once, no sweetness). Use the breath in the sketches.

    F. Which version you would put in the game and why, and what your choice asks of repo/score/score.js and of the game's own files (the cues must say of themselves pulses: 45 for the game to use them; new notes from make-band.py; the stretch for the run from the top, top-ebb and heart-ebb; anything the engine cannot do yet, such as a breath that waits with the player).

    CHECK BEFORE YOU ANSWER, AND SHOW THE CHECK (check5.py)
    Every table adds up to 45 pulses with no gaps. The voice goes out on pulses 1, 10, 19 and 28 and is gone by 6, 15, 24 and 33. The voice makes no accidental seconds, sevenths or tritones with what sounds under it. Count, for each version, on how many of the 45 pulses a new note begins somewhere (Laying Out has one on 62 of 68, Herring on 36 of 38, T on 35 of 36), and if yours is much lower say why that is right here. Nothing clips. Each certain form is within 2 dB of the loudness of ref-noor-certain. Listen to your own sketches when they are rendered and say what you heard, not what the tables say.

    RULES
    It must be original. Do not quote or imitate any existing piece. Do not name any real composer, singer, band, piece, film or style anywhere: not in your answer, not in any file, not in a file name; describe by what is heard. Download nothing. Do not start a browser or open any window. Write only under out5/.

    Your full answer goes in out5/answer-5.md (the tables, the checks, what you listened to and what you did not do). Your last message here must be a short summary: the three versions in a sentence each, the state of the voice in your own honest words, and which you would choose.
