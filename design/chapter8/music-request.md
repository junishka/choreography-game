# Request to the score side: the music of chapter eight, Inward

For the teammate who has the score. In the manner of `design/chapter7/music-request.md`; what is said there and in chapter five's about the band's sounds, about being one piece and about the sketches holds here too and isn't repeated. Nothing is built into `score/` until the developer has heard sketches and chosen.

## The short of it

The solo is one note, then one and two, and so on up, and then down again. **Five things are new:**

1. The dance has been measured: **25 pulses, five fives**. The game's solo goes up to five fives and back: 125 pulses, 50 s at 150 a minute. The 625 of the story is five times that.
2. **The music follows the player.** Nobody counts in. It starts on the first key, runs between 0.85 and 1.15 of the tempo, and holds any note for as long as it is asked to.
3. The whole evening has to run as one piece, in any of its forms, with silences of the right length where something was left.
4. The Flood: all of it backwards and overlapping, about 30 s.
5. After that there is no music at all.

## Read and hear first

- `design/chapter8/plan.md`, sections 1 to 4. `story/chapter8.ink`.
- `story/bible.md`: "The score", the table of cues, and the rule about remade sections under "The ending".
- Render whatever has been chosen for chapters one to seven, end to end, restored, and then `learn-inward` and `inward-solo` as they stand.

## The dance the music is for

| Five | Pulses | What the body does | For the music |
|---|---|---|---|
| 1 | 1 to 5 | folded over; the head comes up | begins out of the Holding on a single note, no accent. Low |
| 2 | 6 to 10 | the back unrolls; the arms come in, and lift | rises. On 8 a small breath in the line |
| 3 | 11 to 15 | one arm high, and then the other one low | two voices for the first time, on 11 and on 12 |
| 4 | 16 to 20 | looks at the curtain; nothing else moves | one of the two stops. The other stays |
| 5 | 21 to 25 | the head comes round to the front; no key is held | nothing new sounds. What is there rings on by itself |

**A pass always begins from 1.** So these are five pieces that must follow one another 1 / 1 2 / 1 2 3 / 1 2 3 4 / 1 2 3 4 5 and back down to 1, and every pass must be able to end after any of the five and go straight into 1 again. After the last 1 there is nothing left over: it should sound finished without a closing chord.

## The cues wanted

| Cue | Where | Length | What should be heard |
|---|---|---|---|
| `learn-inward` | the stairs; Wednesday | fives 1 to 5 in passes | One player, or only the hum. From the first key. `rate` from the player, evened over five pulses. **Any note can be held for as long as is wanted**, without coming again. On a wrong key the line leans that way for a pulse and comes back; no wrong-note sound |
| `inward-all` | Friday | the same, up and down | the same line with thirteen people breathing in it. Two or three more players come in, a shade late |
| `performance` | from Go to the end of the Holding | each part in the length of its form | one tempo map for the whole evening. Restored: its own instrument. Remade: its own new tune, as chosen in its chapter. **Left: silence of the right length**, only a big room with three hundred people in it. It never waits for the player |
| `inward-solo` | the solo, all three forms | 125 pulses, following | The full thing. Restored: near and warm, and the band may come in under the top pass. Left: the same music, full, over an empty light. Remade: see below |
| `flood` | after the solo | about 30 s | The parts from the Holding back to Laying Out, each begun before the last is done, their tunes laid over each other. **Only if nothing was left is the whole tune heard**, once, and it can be hummed. A left part is a hole in it that everybody can hear |
| `top-inward`, `heart-inward`, `heart-all` | from the top, and by heart | 160 to 3904 and its last stretch | chapter seven's run and these 25 after it, following `score.wait()` and `score.go()` |
| nothing | the first page, the stairs until round 1, the wing until Go, the lobby, the end | | Silence, and the place |
| `water` | her street | until the end | not music: still water, and one pair of wooden shoes |

### The remade one: made again, not turned down

The developer's rule, of every remade section. Here she is standing where she stood, small, in full view, with the curtains gone. **The dance is small and the music isn't.** It may be about somebody who is listened to: the line she only hummed that night, now sung or played out by the player who has been nearest to her in the piece, with a second line that answers it. As full as the restored one, and one could hum it.

## What cannot change

- It is one piece. 150 a minute where nobody leads it, the band's room and tuning.
- The solo grows by one and shrinks by one.
- Ruth wrote something that hides its counts and has no tune to go home with. The tune is only in the Flood, and she is a little embarrassed by it.
- **It must be original.** Do not quote or imitate any existing piece, and do not name or lean on any composer, singer, band or style. If a line reminds you of something that exists, change it and say so.

## What may change

Who plays the solo, the notes, how much of the band comes in, and the length of the Flood within ten seconds.

## What to send back

1. Two or three versions of the five fives that really differ, as tables that can be typed in.
2. For each: a sketch of the whole climb and the way down; one with the speed wandering between 0.85 and 1.15; one with a note held for four seconds.
3. The remade version, with its tune written out by itself.
4. The Flood twice: nothing left, and with the Holding and Ebb left.
5. The evening end to end, all restored.
6. Which you would use, and what it asks of `score/score.js`.

Check, and show the check: every table adds up to 25; every five can be followed by five 1; no silence longer than 20 ms inside a pass; the change from the Holding to the solo has no accent; the silences are as long as the parts they stand for, to the pulse; the remade one is within 1 dB of the restored one; nothing clips.
