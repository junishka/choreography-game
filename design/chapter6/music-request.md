# Request to the score side: the music of chapter six, Reeds

For the teammate who has the score. In the manner of `design/chapter5/music-request.md`; what is said there about the band's sounds, about being one piece and about the sketches holds here too and isn't repeated. Nothing is built into `score/` until the developer has heard sketches and chosen.

## The short of it

Reeds is the marimba. It has a pulse and no count: "The man on the marimba used to cry." The score has a phrase for it and four cues (`table-keys`, `reeds-certain`, `reeds-remade`, `learn-reeds`), and nobody chose them by ear. The dance has now been measured (`design/chapter6/plan.md`, section 1), and the phrase doesn't fit it.

**Three things are new:**

1. The dance is **35 pulses**, 14.0 s at 150 a minute. The phrase has 44, in four elevens.
2. **Something arrives, five times, and never when one expects it:** on pulses 1, 5, 9, 16 and 27. The player answers it. In the later rounds it isn't marked on the screen, so **the music has to let it be heard two pulses ahead.**
3. **The end is a hand in the air, and somebody else says when it's over.** The music has to be able to stay there.

## Read and hear first

- `design/chapter6/plan.md`, sections 1 to 4 and 7. `story/chapter6.ink`.
- `story/bible.md`: the lines about Reeds, Hedda and Ruth, "The score", and the table of cues.
- `score/README.md`: the marimba's phrase as it stands, over Am9, Fmaj7, D6/9, G6/9.
- Render `table-keys`, `learn-reeds`, `reeds-certain`, `reeds-remade` and hear them beside `ebb-certain`. **`reeds-remade` is today the certain tune with a quiet lower note under it.** That is exactly what the developer has asked not to have: see below.

## The dance the music is for

| | Pulses | How many | The body |
|---|---|---|---|
| Wind 1 | 1 to 4 | 4 | down to one side for two; whips round and up for two |
| Wind 2 | 5 to 8 | 4 | down to the other side; up |
| Wind 3 | 9 to 15 | 7 | both hands to the floor for two; up and out long for two; **hangs for three** |
| Wind 4 | 16 to 26 | 11 | **slowly** down for three; up tall for two; an arm sinks for two; then foot, foot, two pulses each |
| Wind 5 | 27 to 35 | 9 | straight down in one; up for two; **one hand in the air for six, nearly still** |

4 + 4 + 7 + 11 + 9 = 35. The pulse never changes. Only the distance does, and it grows.

- Ruth says that the thing that arrives is the tide coming in. Hedda says that it's wind. **The music mustn't decide.**
- Pulses 23 to 26, the feet, are the one place where it goes evenly. It is what Ruth knocked on the table for the tape in the hall. It should be known again.

**The whole tune.** Its 625 pulses give Reeds 44. We propose to leave that and to make the dance's 35 a cut of its own, as with Ebb's extra nine. If you hear a better way, say so.

## The cues wanted

| Cue | Where | What should be heard |
|---|---|---|
| `table-keys` | the hall, and the kitchen before `reeds-two` | No instrument: knuckles, and then two fingertips, on a wooden table. In the hall an even knock, 8 pulses, going round, that can wait for a step. In the kitchen the tune's rhythm with no notes in it, and four cups that answer very softly |
| `learn-reeds` | `reeds-one`, `-two`, `-three`, and `reeds` | From pulse 0, no introduction. At `rate` 0.75 for the learning, 1 for the whole. It must start at pulse 1, 5 or 19. **Before every wind it must be able to go round the same two pulses** for as long as the player needs. The table and one marimba, no more |
| `reeds-certain` | round 6 and the restored form | 35 pulses. The marimba and up to two others. After 35 it holds, quietly, on two pulses that go round, and stops within one pulse when Hedda speaks. In the restored form at `rate` 0.67 |
| `reeds-remade` | the remade form | The seven people take the wind from Hedda's hand, so here the winds come when they come: five short pieces, each started by the game, and something under them that can last. **By the developer's rule it is a variation with a tune of its own, as full as the restored one, and one could hum it. It has to sound made again, not turned down:** never the first with notes taken out or one added. One way: the marimba, which has been answering, now asks, and everybody else has the tune |
| `top-reeds` | from the top, frames 160 to 3247 | The run of chapter five with Reeds's 35 pulses after it, one tempo map, following `score.wait()` and `score.go()` |
| `heart-reeds` | by heart | That last stretch alone |
| nothing | the drawing class, the talk at the table, the tea, the left form | Silence. In the left form only the wind is heard, five times, at 1, 5, 9, 16 and 27, and nothing answers it |

And one sound that isn't music and has to sit with it:

- **The wind.** Two pulses of coming, one of being there, one of going. It has to say *now* clearly, without a click. Wind in dry reeds and water running in over stones should both be possible. Three or four that differ a little, and one long one for wind 4. It must be heard over the music on a laptop's own speakers.

**Please don't make Hedda's hand into a sound.** No tremolo that starts when it does. Nothing in the music may comment on it.

## What cannot change

- It is one piece. Reeds comes out of Ebb's last breath in, and must leave something to the string trio of the next section, which begins with a leg going up.
- 150 pulses a minute, the band's room and tuning.
- The five places, and that they are heard two pulses ahead.
- **It must be original.** Do not quote or imitate any existing piece, and do not name or lean on any composer, singer, band or style. If a line reminds you of something that exists, change it and say so.

## What may change

The phrase (nobody chose it by ear), who plays beside the marimba, and whether the winds are in the marimba or in something under it.

## What to send back

1. Two or three versions that really differ, as tables that can be typed in: pulses 1 to 35, notes with octave numbers and lengths, whoever else plays, the two pulses that go round before each wind, and what is held after 35.
2. For each: a sketch of about a minute (winds 1 and 2 at the learning speed, with one wind missed; all five; the end held for ten seconds and stopped), and the piece so far end to end, Laying Out to Reeds.
3. For each, the remade version.
4. The wind by itself, as short files.
5. Which one you would use, and what it asks of `score/score.js`.

Check, and show the check: every table adds up to 35 with no gaps; each wind can be told by ear two pulses ahead by somebody who hasn't seen the table; no accidental clashes with what sounds underneath; nothing clips; each within 2 dB of `ebb-certain`.
