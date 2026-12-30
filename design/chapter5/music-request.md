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
