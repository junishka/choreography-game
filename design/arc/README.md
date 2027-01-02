# The climb: the music more intense as the chapters go, until the finale

2 January 2027. The developer: "I think as chapter goes music should be more intense, until the finale", and then a recording of the music the dance was originally made to, "for you understand progress". **Sketches and a plan for the developer's ear. Nothing here is built.**

## The game as built does not climb (measured from renders of the built cues)

| chapter | form | dB | notes/s | voices | centre Hz |
|---|---|---|---|---|---|
| 1 Laying Out | stage | -21.8 | 3.8 | 6 | 593 |
| 2 Herring | stage | -23.3 | 7.2 | 6 | 669 |
| 3 Mooring, hers | stage | -23.4 | 1.7 | 2 | 485 |
| 4 Mooring, his | stage | -22.8 | 3.9 | 2 | 245 |
| 5 Ebb | stage | -23.5 | 3.5 | 3 | 239 |

From three on, a chapter's showing is its learning round again: the same notes at the same level.

## The shape of the original (measured from the recording; the recording is not in the repository and was not given to Gemini, which got these numbers only and no name)

113 s, cut where the dance's seven sections fall (frames from `chapter8-night.js`, the music beginning at about frame 161; moving the cuts 2 s either way does not change the shape).

| section | seconds | level dB | loudest 3 s | attacks/s | centre Hz | under 250 Hz | over 2 kHz | reaches |
|---|---|---|---|---|---|---|---|---|
| 1 Laying Out | 0-33 | -32.5 | -27.9 | 2.2 | 290 | 54% | 0.0% | 1.1 kHz |
| 2 Herring | 33-48 | -32.0 | -29.1 | 2.3 | 240 | 69% | 0.1% | 2.7 kHz |
| 3 Mooring, hers | 48-67 | -32.3 | -28.5 | 2.1 | 250 | 65% | 0.2% | 2.7 kHz |
| 4 Mooring, his | 67-80 | -32.5 | -31.5 | 3.7 | 330 | 52% | 1.3% | 4.0 kHz |
| 5 Ebb | 80-92 | -32.4 | -32.0 | 2.4 | 550 | 44% | 7.6% | 5.3 kHz |
| 6 Reeds | 92-103 | -32.3 | -31.9 | 3.2 | 630 | 37% | 8.7% | 6.0 kHz |
| 7 Holding | 103-113 | -36.8 | -35.2 | 1.3 | 310 | 38% | 0.5% | 4.8 kHz |

Dark, low and surging in one to three; the motion arrives in four; the top opens in five and six; seven falls away. It does not build by level (the recording may itself have flattened that). The game ran the other way.

## The two sketches (Gemini, Neon XHigh, rendered with the engine in a scratch copy; `gemini-plan.md`, `gemini-answer.md`)

- **X, the gathering band:** the earlier chapters' players come back in under and over each new chapter's colour.
- **Y, the widening pattern:** each chapter keeps to its own colours and climbs by doubling, faster subdivision and register.
- **Both thin chapter one** (its viola and wordless voice go; -2.5 dB) and darken two, so that there is somewhere to climb to. One and two are open to players.
- **Both leave every learning round as it is**, five's included (the breath).
- Gemini's choice is X; it would make seven the held breath before eight.

Measured here from its renders (stage forms):

| | now | X | Y |
|---|---|---|---|
| 1: dB / notes/s / centre / over 2 kHz | -21.8 / 3.8 / 593 / 1.9% | -24.3 / 3.9 / 354 / 0.1% | as X |
| 2 | -23.3 / 7.2 / 669 / 1.1% | -23.5 / 7.2 / 438 / 0.1% | -23.4 / 5.0 / 439 / 0.1% |
| 3 | -23.4 / 1.7 / 485 / 0.0% | -22.6 / 2.5 / 413 / 0.0% | -22.8 / 3.0 / 467 / 0.0% |
| 4 | -22.8 / 3.9 / 245 / 0.3% | -21.9 / 8.5 / 334 / 1.2% | -21.8 / 9.0 / 319 / 0.7% |
| 5 | -23.5 / 3.5 / 239 / 0.0% | -20.8 / 8.7 / 507 / 3.9% | -20.2 / 9.7 / 414 / 0.8% |

The chosen tunes: in X the horn line of three and the hum, marimba and flute of five are there note for note, and four has one note more in the viola and cello; in Y the chapter's own voices keep every old note and add to them (10 in three, 37 in four, 20 in five). Learning rounds: the same notes and levels as built. Loudest peak 0.56.

## Files

`reels/`: 20 s of each chapter's showing, one to five, as they are, X and Y, cut alike. `steps/`: learning, with the others, showing, for three, four and five in X and Y, and five as it is.

## Open, for the developer's ear

X or Y; whether chapter one may be thinned; whether seven is the held breath before eight.
