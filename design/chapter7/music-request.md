# Request to the score side: the music of chapter seven, The Holding

For the teammate who has the score. In the manner of `design/chapter5/music-request.md`; what is said there about the band's sounds, about being one piece and about the sketches holds here too and isn't repeated. Nothing is built into `score/` until the developer has heard sketches and chosen.

## The short of it

The Holding is the second organ's five, one note to a pulse, that turns in place and never grows. The score has a phrase for it and the cues `the-five`, `learn-holding`, `holding-certain`, `holding-remade`. Nobody chose them by ear. The dance has now been measured (`design/chapter7/plan.md`, section 1).

**Four things are new:**

1. The dance is **six fives, 30 pulses, 12.0 s** at 150 a minute. The score's phrase is 40 pulses, four chords of ten.
2. The body does everything in the first sixteen pulses and nothing in the last fourteen. **The music must be able to stay**: after pulse 30 it goes round for as long as somebody is on the floor.
3. The player's hands never leave a gap: the next key goes down before the last one comes up. **So the music has no gaps either.** Each note is still sounding when the next begins, just, as the bars on the strip overlap.
4. It is the last part before the solo. It must leave a place open and not close.

## Read and hear first

- `design/chapter7/plan.md`, sections 1 to 3 and 7. `story/chapter7.ink`.
- `story/bible.md`: the lines about the Holding, "The score", the table of cues, and the rule about remade sections under "The ending".
- `score/README.md`: the five, and the phrase as it stands.
- Render `the-five`, `learn-holding`, `holding-certain`, `holding-remade`, and hear them after `ebb-certain` and whatever chapter six has asked for.

## The dance the music is for

| Five | Pulses | What the body does | For the music |
|---|---|---|---|
| 1 | 1 to 5 | a leg up; a low run; a turn with the arms up | it is already going round when she sets off. The run is hers and not the organ's |
| 2 | 6 to 10 | stops; bows; sinks very slowly | on **6** something arrives that lasts: a low note, held under everything to the end of 14. It is the hand on the back |
| 3 | 11 to 15 | round, all at one height; tall for one pulse; straight down | on **14** the one high note of the phrase. On **15** the low note is let go of |
| 4 | 16 to 20 | folds, and stays | from here only the five |
| 5, 6 | 21 to 30 | nothing | on **21** and **26** the five is taken over by the other hand of the organ: the same notes, a hair's breadth different in colour. A listener needn't know. The player will feel it |

**The five doesn't hurry when she runs and doesn't slow when she stops.**

**Thirty or forty.** We propose that the phrase of the tune has its forty pulses all the same: thirty with the dance, and ten in which everybody is on the floor and the tune finishes over them. So the tune of 625 pulses needn't be cut again. In `learn-holding` those ten aren't there. If you hear a better way, say so.

## The cues wanted

| Cue | Where | Length | What should be heard |
|---|---|---|---|
| `the-five` | in the cabin if it is wanted; the talk behind the curtain, if it is wanted (the story asks for neither) | 5, going round | The five alone, far off, one player |
| `learn-holding` | rounds 2 to 6 | 30, going round | From pulse 0, no introduction. At `rate` 0.667 for the learning, 1 for the whole. It must be able to start at 1, 4, 9 and 14. **It must be able to stay on any pulse:** when the hands are late, that note goes on sounding, held, and doesn't come again. When there is a gap it thins at once to almost nothing, and comes back when a key does. In round 5 (`holding-stay`) it is so soft that the water is louder |
| `holding-certain` | round 7; the restored form | 30, then the five for at least 15 more, then on until it is stopped | The five, the low note, and the phrase of the tune over them, on the second organ. After 30 the tune stops and only the five is left, and it does not fade. It is stopped by the story and not by an ending |
| `holding-remade` | the remade form | 35, with the four pulses 7 to 10 half as long again | See below |
| `top-holding` | from the top, frames 160 to 3611 | chapter six's run and these 30 after it | One tempo map, following `score.wait()` and `score.go()` |
| `heart-holding` | by heart | that last stretch alone | |
| nothing | the wheel, the bag, what Emeric saw, the empty form, the end | | Silence. When he tells her what he saw there is no music under it. In the empty form there is only a big room |

### The remade one: made again, not turned down

The developer's rule, of every remade section: it is a variation with a tune of its own, as full as the restored one, and one could hum it. Never the restored one with notes taken out, quieter, or thinner.

What is new in the dance is that at the end one of the seven looks round, on purpose, and it is a sign: come. So the music may be **about somebody being called**:

- The five goes on underneath, whole, as it was.
- Over it, from pulse 1, a tune in longer notes that the restored one doesn't have, shared between the second organ and one other player who has not been heard in this section (the clarinet or the voice), who hand it to each other: one takes the note while the other is still on it. **It should be as loud as the restored one.**
- It rises through the stay, where the restored one has nothing. Pulses 16 to 35 are where it sings most.
- On the last pulse, when he turns his head, it stops on a note that asks for one more. It must sound like somebody holding a door, and not like an ending or a mistake.

And two sounds that are not music and have to sit with it:

- **The lock:** water through a sluice, two gates on a motor for the 17 pulses of `holding-stay`, a chain, footsteps on the other side. The gates come to rest on the last pulse.
- **The twitch:** when a wrong key is touched in the stay, cloth on wood, once, small.

## What cannot change

- It is one piece. Somebody who has heard Ebb and Reeds must hear that this comes out of them, and the solo has to be able to begin out of it on a single note with no accent.
- 150 pulses a minute, exactly, here above all, and the five notes of the five in one order. The band's room and tuning.
- The five never grows.
- **Nothing of the solo is heard:** no figure that gets longer by one, not even as a hint. That is the last chapter's.
- **It must be original.** Do not quote or imitate any existing piece, and do not name or lean on any composer, singer, band or style. If a line reminds you of something that exists, change it and say so.

## What may change

The phrase (nobody chose it by ear), which five notes, who plays the low note, and how much of the band is there. In the whole piece everybody plays in the Holding; here, with one man at night by the sea, it may be two players until the porters come.

## What to send back

1. Two or three versions that really differ, as tables that can be typed in: pulses 1 to 30, notes with octave numbers and lengths, whoever else plays, and how it goes round after 30.
2. For each: a sketch of about a minute (the first five at the learning speed; all six; the stay going on for forty pulses; one note held for three seconds as if the player were late; a gap), and the piece so far end to end.
3. For each, the remade version, with its tune written out by itself so that it can be hummed.
4. Which one you would use, and what it asks of `score/score.js`.

Check, and show the check: every table adds up to 30 (35 for the remade one) with no gaps; no silence longer than 20 ms anywhere between pulse 1 and the end; the low note is there from 6 and gone at 15; the tune makes no accidental seconds, sevenths or tritones with what sounds under it; the remade one is within 1 dB of the restored one; nothing clips; each within 2 dB of `ebb-certain`.
